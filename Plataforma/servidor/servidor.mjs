// Servidor HTTP da Certland: contas, sessões, pagamento e arquivos do site. Uso: node servidor/servidor.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { randomBytes, randomInt, scrypt, timingSafeEqual, createHmac } from "node:crypto";
import { promisify } from "node:util";
import { join, extname } from "node:path";
import { RAIZ, Falha, PACOTES, catalogo, db, sql, tx, pegar, lancar, sha, idNovo, copiaDiaria, AJUSTES, amostra } from "./base.mjs";
import { VER_ADMIN, VER_DONO, ACOES_ADMIN, ACOES_DONO, ehAdmin, podeMexer, conferirDono, tornarDono, avisarCodigo } from "./admin.mjs";
import { criarGoogle } from "./google.mjs";
import { ACOES, ADMIN, cursoDe, painel, visaoEu, visaoSim, aula, verDuelo, cidade, liga, perfilPublico, lerNome, varrer } from "./jogo.mjs";
import { rede, conversa, pendencias, exportarRede } from "./rede.mjs";

const PORTA = Number(process.env.PORT || 8770), HOST = process.env.HOST || "127.0.0.1", HTTPS = /^https:/.test(process.env.URL_PUBLICA || ""), kdf = promisify(scrypt), DIAS = 30 * 864e5;

/* ---------- Senhas e sessões ---------- */
const seguro = (rq) => HTTPS || rq.headers["x-forwarded-proto"] === "https";
const CUSTO = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
async function cifrar(s) { const sal = randomBytes(16); return `${sal.toString("hex")}:${(await kdf(s, sal, 32, CUSTO)).toString("hex")}`; }
async function confere(s, g) { const [sal, h] = g.split(":"); return timingSafeEqual(await kdf(s, Buffer.from(sal, "hex"), 32, CUSTO), Buffer.from(h, "hex")); }
const FALSA = await cifrar(randomBytes(9).toString("hex")); // iguala o tempo de resposta quando o e-mail não existe
const lerSenha = (s) => { if (typeof s !== "string" || s.length < 10 || s.length > 200) throw new Falha("A senha precisa ter pelo menos 10 caracteres."); return s; };
const lerEmail = (s) => { const e = String(s ?? "").trim().toLowerCase(); if (e.length > 120 || !/^[^\s@<>?&"']+@[^\s@<>?&"']+\.[^\s@<>?&"']+$/.test(e)) throw new Falha("Confira o e-mail."); return e; };
const cookie = (rq, v, idade) => `cumulo=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${idade}${seguro(rq) ? "; Secure" : ""}`;
function abrirSessao(rq, rs, id) { const t = randomBytes(32).toString("base64url"); sql("INSERT INTO sessoes VALUES(?,?,?)").run(sha(t), id, Date.now() + DIAS); rs.appendHeader("Set-Cookie", cookie(rq, t, DIAS / 1000)); }
const tokenDe = (rq) => /(?:^|;\s*)cumulo=([\w-]{43})/.exec(rq.headers.cookie || "")?.[1];
function quem(rq) { const t = tokenDe(rq); if (!t) return null; return sql("SELECT u.id,u.papel FROM sessoes s JOIN usuarios u ON u.id=s.usuario WHERE s.token=? AND s.expira>? AND u.bloqueado=0").get(sha(t), Date.now()) || null; }

/* ---------- Limite de tentativas (memória) ---------- */
const baldes = new Map();
// No Docker Swarm, visitantes diferentes podem chegar com o mesmo IP interno: o limite por IP fica mais folgado e o limite por conta continua igual.
const COLETIVO = process.env.REDE_INTERNA === "sim";
function limitar(chave, max, ms) { if (chave.includes(":interno:")) max *= 50; const a = Date.now(), b = baldes.get(chave); if (!b || b.ate < a) { baldes.set(chave, { n: 1, ate: a + ms }); return; } if (++b.n > max) throw new Falha("Muitas tentativas. Aguarde alguns minutos.", 429); }
// Quem chega de fora passa pelo túnel ou por um proxy, que informa o IP real no cabeçalho escolhido.
// Em x-forwarded-for vale o último item: é o que o proxy da frente acrescentou; os anteriores podem ser inventados pelo visitante.
const IP_CAB = (process.env.IP_CABECALHO || "cf-connecting-ip").toLowerCase();
const ipDe = (rq) => { const ip = (String(rq.headers[IP_CAB] || "").split(",").pop().trim() || rq.socket.remoteAddress).replace(/^::ffff:/, ""); return COLETIVO && /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(ip) ? "interno:" + ip : ip; };

/* ---------- Stripe ---------- */
// Só a chave secreta (sk_ ou rk_) serve aqui; a publicável (pk_) é ignorada.
const CHAVE = /^[sr]k_/.test(process.env.STRIPE_SECRET_KEY || "") ? process.env.STRIPE_SECRET_KEY : "";
const S_API = process.env.STRIPE_API_TESTE || "https://api.stripe.com";
async function stripe(caminho, corpo, idem) {
  const k = CHAVE; if (!k) throw new Falha("As compras ainda não foram ativadas.", 503, "pagamento");
  const r = await fetch(S_API + caminho, { method: corpo ? "POST" : "GET", headers: { Authorization: `Bearer ${k}`, ...(corpo && { "Content-Type": "application/x-www-form-urlencoded" }), ...(idem && { "Idempotency-Key": idem }) }, body: corpo && new URLSearchParams(corpo), signal: AbortSignal.timeout(15000) });
  const j = await r.json(); if (!r.ok) { console.error("Stripe", r.status, j.error?.type, j.error?.code); throw new Falha("O pagamento não pôde ser iniciado. Tente de novo em instantes.", 502); } return j;
}
// Confere valor, moeda e pedido antes de creditar. Pode ser chamada várias vezes: só credita uma.
function creditar(s) {
  if (s.payment_status !== "paid") return false;
  return tx(() => {
    const p = sql("SELECT * FROM pedidos WHERE id=? AND sessao=?").get(String(s.metadata?.pedido), s.id); if (!p || s.amount_total !== p.centavos || s.currency !== "brl") { console.error("Sessão Stripe não confere com o pedido", s.id); return false; }
    if (p.status === "aberto") { sql("UPDATE pedidos SET status='pago',pago=?,pagamento=? WHERE id=?").run(Date.now(), typeof s.payment_intent === "string" ? s.payment_intent : null, p.id); if (p.usuario) lancar(p.usuario, p.creditos, `Compra de ${p.creditos} créditos`, `pedido:${p.id}`); }
    return true;
  });
}
function estornar(c) { // estorno total no painel do Stripe retira os créditos
  if (!c.payment_intent || c.amount_refunded < c.amount) return;
  tx(() => { const p = sql("SELECT * FROM pedidos WHERE pagamento=? AND status='pago'").get(c.payment_intent); if (!p) return; sql("UPDATE pedidos SET status='estornado' WHERE id=?").run(p.id); if (p.usuario) lancar(p.usuario, -p.creditos, "Compra estornada", `estorno:${p.id}`); });
}
async function comprar(eu, { pacote }, rq) {
  const p = Number.isInteger(pacote) && PACOTES[pacote]; if (!p) throw new Falha("Pacote inválido."); if (!CHAVE || !AJUSTES.compras) throw new Falha("As compras estão desativadas no momento.", 503, "pagamento");
  let base = process.env.URL_PUBLICA; if (!base) { const o = rq.headers.origin || ""; if (!/^https:\/\/[\w.-]+$|^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o)) throw new Falha("Endereço inválido."); base = o; }
  const id = idNovo(12), centavos = p.r * 100, email = sql("SELECT email FROM usuarios WHERE id=?").get(eu.id).email;
  sql("INSERT INTO pedidos(id,usuario,creditos,centavos,status,criado) VALUES(?,?,?,?,'aberto',?)").run(id, eu.id, p.c, centavos, Date.now());
  const s = await stripe("/v1/checkout/sessions", { mode: "payment", locale: "pt-BR", client_reference_id: id, customer_email: email, "metadata[pedido]": id, "payment_intent_data[metadata][pedido]": id, "line_items[0][quantity]": "1", "line_items[0][price_data][currency]": "brl", "line_items[0][price_data][unit_amount]": String(centavos), "line_items[0][price_data][product_data][name]": `${p.c} créditos Certland`,
    success_url: `${base}/?pago={CHECKOUT_SESSION_ID}#/carteira`, cancel_url: `${base}/#/carteira` }, id);
  sql("UPDATE pedidos SET sessao=? WHERE id=?").run(s.id, id); return { url: s.url };
}
// Rede de segurança para quando o webhook atrasa ou o endereço do túnel mudou.
async function confirmarPedido(eu, { sessao }) {
  if (!/^cs_[\w]+$/.test(sessao || "") || !sql("SELECT 1 FROM pedidos WHERE sessao=? AND usuario=?").get(sessao, eu.id)) throw new Falha("Pedido não encontrado.", 404);
  return { pago: creditar(await stripe(`/v1/checkout/sessions/${sessao}`)), eu: tx(() => visaoEu(pegar(eu.id))) };
}
// Credita mesmo que a pessoa não volte do Stripe e que não haja webhook: pedidos novos a cada 15 s; os antigos (boleto), a cada 30 min.
let conciliando = false;
async function conciliar(de, ate) {
  if (conciliando || !CHAVE) return; conciliando = true;
  try { const a = Date.now(); for (const { sessao } of sql("SELECT sessao FROM pedidos WHERE status='aberto' AND sessao IS NOT NULL AND criado<=? AND criado>? ORDER BY criado DESC LIMIT 50").all(a - de, a - ate)) { try { creditar(await stripe(`/v1/checkout/sessions/${sessao}`)); } catch (e) { console.error("conciliação", e.message); } } } finally { conciliando = false; }
}
function webhook(rq, corpo) {
  const seg = process.env.STRIPE_WEBHOOK_SECRET, h = String(rq.headers["stripe-signature"] || ""), t = /(?:^|,)t=(\d+)/.exec(h)?.[1]; if (!seg || !t || Math.abs(Date.now() / 1000 - t) > 300) throw new Falha("Assinatura inválida.");
  const certo = createHmac("sha256", seg).update(`${t}.`).update(corpo).digest(); if (![...h.matchAll(/v1=([0-9a-f]{64})/g)].some((m) => timingSafeEqual(Buffer.from(m[1], "hex"), certo))) throw new Falha("Assinatura inválida.");
  const e = JSON.parse(corpo); if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(e.type)) creditar(e.data.object); else if (e.type === "charge.refunded") estornar(e.data.object); return { recebido: true };
}

/* ---------- Conta ---------- */
const comVisao = (id, fn = () => ({})) => tx(() => { const u = pegar(id), r = fn(u); return { ...r, eu: visaoEu(u) }; });
const LIVRES = {
  async cadastro(rq, rs, b) {
    limitar("cad:" + ipDe(rq), 8, 36e5); const email = lerEmail(b.email), senha = lerSenha(b.senha), nome = lerNome(b.nome); if (b.aceite !== true) throw new Falha("Aceite os termos e a política de privacidade para criar a conta."); const dono = conferirDono(email, b.codigo); if (!AJUSTES.cadastro && dono !== "dono") throw new Falha("Os cadastros estão fechados no momento.", 403);
    const h = await cifrar(senha), a = Date.now(), repetido = () => new Falha("Já existe uma conta com esse e-mail.", 409); let id; if (dono === "reservado") throw repetido();
    try { id = Number(sql("INSERT INTO usuarios(pub,email,senha,criado,aceite,nome,visivel,cor) VALUES(?,?,?,?,?,?,?,?)").run(idNovo(), email, h, a, a, nome, b.visivel === false ? 0 : 1, randomInt(6)).lastInsertRowid); } catch (e) { if (/UNIQUE/.test(e.message)) throw repetido(); throw e; }
    if (dono === "dono") tornarDono(id, email); abrirSessao(rq, rs, id); return comVisao(id);
  },
  async entrar(rq, rs, b) {
    const email = lerEmail(b.email); limitar("ent:" + ipDe(rq), 30, 9e5); limitar("ent:" + email, 10, 9e5); const u = sql("SELECT id,senha,bloqueado FROM usuarios WHERE email=?").get(email);
    if (!(await confere(String(b.senha ?? "").slice(0, 200), u?.senha || FALSA)) || !u) throw new Falha("E-mail ou senha incorretos.", 401, "login"); if (u.bloqueado) throw new Falha("Esta conta está bloqueada. Fale com o suporte.", 403); abrirSessao(rq, rs, u.id); return comVisao(u.id);
  },
  async redefinir(rq, rs, b) {
    const email = lerEmail(b.email); limitar("red:" + ipDe(rq), 10, 9e5); limitar("red:" + email, 5, 9e5); const senha = lerSenha(b.senha), h = await cifrar(senha);
    const c = sql("SELECT c.usuario FROM codigos c JOIN usuarios u ON u.id=c.usuario WHERE u.email=? AND c.codigo=? AND c.expira>?").get(email, sha(String(b.codigo ?? "").trim().toUpperCase()), Date.now()); if (!c) throw new Falha("Código inválido ou vencido.");
    trocarSenha(c.usuario, h); abrirSessao(rq, rs, c.usuario); return comVisao(c.usuario);
  },
  sair(rq, rs) { const t = tokenDe(rq); if (t) sql("DELETE FROM sessoes WHERE token=?").run(sha(t)); rs.setHeader("Set-Cookie", cookie(rq, "", 0)); return {}; }
};
const trocarSenha = (id, h) => { sql("UPDATE usuarios SET senha=? WHERE id=?").run(h, id); sql("DELETE FROM sessoes WHERE usuario=?").run(id); sql("DELETE FROM codigos WHERE usuario=?").run(id); };
// Quem só usa o Google não tem senha: vale ter entrado há menos de 10 minutos neste aparelho.
async function exigirSenha(id, s, rq) {
  limitar("sen:" + id, 8, 9e5); const g = sql("SELECT senha FROM usuarios WHERE id=?").get(id).senha;
  if (g) { if (!(await confere(String(s ?? "").slice(0, 200), g))) throw new Falha("Senha atual incorreta.", 403); return; }
  if (!(sql("SELECT expira FROM sessoes WHERE token=?").get(sha(tokenDe(rq)))?.expira - DIAS > Date.now() - 6e5)) throw new Falha("Por segurança, saia, entre de novo com o Google e repita em até 10 minutos.", 403);
}
const google = criarGoogle({ base: process.env.URL_PUBLICA || `http://localhost:${PORTA}`, seguro, limitar, ipDe, abrirSessao, comVisao, confere, lerEmail });
const CONTA = {
  comprar, "pedido/confirmar": confirmarPedido,
  async "conta/senha"(eu, b, rq, rs) { await exigirSenha(eu.id, b.atual, rq); const h = await cifrar(lerSenha(b.senha)); trocarSenha(eu.id, h); abrirSessao(rq, rs, eu.id); return comVisao(eu.id); },
  async "conta/excluir"(eu, b, rq, rs) { await exigirSenha(eu.id, b.atual, rq); sql("DELETE FROM usuarios WHERE id=?").run(eu.id); rs.setHeader("Set-Cookie", cookie(rq, "", 0)); return {}; }
};

/* ---------- Rotas ---------- */
const VER = {
  eu: (e) => (e ? comVisao(e.id) : { eu: null }), catalogo: () => catalogo(), cidade: (e) => cidade(e?.id), amostra: (e, q) => amostra(String(q.get("c"))), perfil: (e, q) => perfilPublico(q.get("id"), e?.id)
};
const VER_LOGADO = { novos: (e) => ({ rede: pendencias(e.id) }), rede: (e) => rede(pegar(e.id)), conversa: (e, q) => conversa(pegar(e.id), q.get("id"), q.get("desde")), curso: (e, q) => cursoDe(pegar(e.id), q.get("c")), aula: (e, q) => aula(pegar(e.id), q.get("c"), q.get("t")), simulado: (e) => ({ sim: visaoSim(pegar(e.id)) }), duelo: (e, q) => ({ d: verDuelo(pegar(e.id), q.get("id")) }), liga: (e) => liga(e.id),
  exportar: (e) => { const u = pegar(e.id); return { ...visaoEu(u), id: undefined, estudo: u.E, extrato: sql("SELECT t,v,d FROM extrato WHERE usuario=?").all(u.id), pedidos: sql("SELECT creditos,centavos,status,criado,pago FROM pedidos WHERE usuario=?").all(u.id), certificados: sql("SELECT curso,data,codigo,status,criado FROM certificados WHERE usuario=?").all(u.id), ...exportarRede(u.id), criada: u.criado }; } };
const exigir = (e) => { if (!e) throw new Falha("Entre na sua conta para continuar.", 401, "sessao"); return e; };
const adm = (e) => { if (!ehAdmin(exigir(e))) throw new Falha("Não encontrado.", 404); return e; };
const lerCorpo = (rq, max) => new Promise((ok, erro) => { const v = []; let n = 0; rq.on("data", (d) => { n += d.length; if (n > max) { v.length = 0; erro(new Falha("Conteúdo grande demais.", 413)); } else v.push(d); }).on("end", () => ok(Buffer.concat(v))).on("error", erro); });
async function api(rq, rs, nome, q) {
  if (rq.method === "GET") {
    limitar("get:" + ipDe(rq), 600, 6e4); const e = quem(rq);
    if (nome === "admin") { adm(e); return painel(); } if (nome.startsWith("admin/")) { adm(e); const a = nome.slice(6); if (Object.hasOwn(VER_ADMIN, a)) return VER_ADMIN[a](q); if (e.papel === "dono" && Object.hasOwn(VER_DONO, a)) return VER_DONO[a](q); throw new Falha("Não encontrado.", 404); } if (nome === "google/pendente") return google.pendente(rq); if (Object.hasOwn(VER, nome)) return VER[nome](e, q); if (Object.hasOwn(VER_LOGADO, nome)) { exigir(e); return tx(() => VER_LOGADO[nome](e, q)); } throw new Falha("Não encontrado.", 404);
  }
  if (rq.method !== "POST") throw new Falha("Método não permitido.", 405);
  if (nome === "stripe/webhook") return webhook(rq, await lerCorpo(rq, 1e6));
  if (rq.headers["x-cumulo"] !== "1") throw new Falha("Requisição recusada.", 403); // cabeçalho próprio: outro site não consegue enviá-lo (CSRF)
  limitar("post:" + ipDe(rq), 300, 6e4); let b; try { b = JSON.parse((await lerCorpo(rq, 32768)).toString() || "{}"); } catch (x) { throw x instanceof Falha ? x : new Falha("Dados inválidos."); } if (!b || typeof b !== "object" || Array.isArray(b)) throw new Falha("Dados inválidos.");
  if (Object.hasOwn(LIVRES, nome)) return LIVRES[nome](rq, rs, b); if (nome === "google/criar" || nome === "google/ligar") return google[nome](rq, rs, b); const e = exigir(quem(rq));
  if (Object.hasOwn(CONTA, nome)) return CONTA[nome](e, b, rq, rs); if (Object.hasOwn(ACOES, nome)) return comVisao(e.id, (u) => ACOES[nome](u, b));
  if (nome === "admin/codigo") { adm(e); podeMexer(e, b.pub); const u = sql("SELECT id,email FROM usuarios WHERE pub=?").get(String(b.pub)); if (!u) throw new Falha("Usuário não encontrado.", 404); const c = randomBytes(5).toString("hex").toUpperCase(); sql("INSERT OR REPLACE INTO codigos VALUES(?,?,?)").run(u.id, sha(c), Date.now() + 36e5); registrar(e, `codigo de senha para ${b.pub}`); return { codigo: c, email: u.email }; }
  const a = nome.startsWith("admin/") && nome.slice(6), nova = a && (Object.hasOwn(ACOES_ADMIN, a) ? ACOES_ADMIN[a] : e.papel === "dono" && Object.hasOwn(ACOES_DONO, a) ? ACOES_DONO[a] : null);
  if (nova) { adm(e); registrar(e, tx(() => nova(e, b))); return { feito: true }; } if (a && Object.hasOwn(ADMIN, a)) { adm(e); registrar(e, tx(() => ADMIN[a](pegar(e.id), b))); return painel(); } throw new Falha("Não encontrado.", 404);
}
const registrar = (e, acao) => sql("INSERT INTO registro(t,admin,acao) VALUES(?,?,?)").run(Date.now(), String(e.id), acao);

/* ---------- Site ---------- */
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" }, SITE = { "/": "index.html", ...Object.fromEntries(["app.js", "telas.js", "arena.js", "cidade3d.js", "estilo.css", "logo.svg", "icone.svg", "google.svg"].map((f) => ["/" + f, f])) };
const CAB = { "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "strict-origin-when-cross-origin", ...(process.env.INDEXAR !== "sim" && { "X-Robots-Tag": "noindex" }), ...(HTTPS && { "Strict-Transport-Security": "max-age=31536000" }), "Cache-Control": "no-cache",
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; base-uri 'none'; form-action 'self'; frame-ancestors 'none'" };
const srv = createServer(async (rq, rs) => {
  for (const k in CAB) rs.setHeader(k, CAB[k]);
  try {
    const u = new URL(rq.url, "http://x");
    if (u.pathname.startsWith("/api/google/") && await google.pagina(rq, rs, u)) return;
    if (u.pathname.startsWith("/api/")) { const r = JSON.stringify(await api(rq, rs, u.pathname.slice(5), u.searchParams)); rs.setHeader("Cache-Control", "no-store"); rs.writeHead(200, { "Content-Type": "application/json; charset=utf-8" }).end(r); return; }
    const f = Object.hasOwn(SITE, u.pathname) && SITE[u.pathname]; if (!f || !["GET", "HEAD"].includes(rq.method)) throw new Falha("Não encontrado.", 404); rs.writeHead(200, { "Content-Type": TIPOS[extname(f)] }).end(rq.method === "HEAD" ? "" : await readFile(join(RAIZ, "publico", f)));
  } catch (e) {
    const c = e instanceof Falha; if (c && e.status === 413) rs.setHeader("Connection", "close"); if (!c) console.error(new Date().toISOString(), rq.method, rq.url.split("?")[0], e); if (rs.headersSent) return rs.end();
    rs.writeHead(c ? e.status : 500, { "Content-Type": "application/json; charset=utf-8" }).end(JSON.stringify({ erro: c ? e.message : "Algo deu errado aqui. Tente de novo.", codigo: c ? e.codigo : "" }));
  }
});
srv.headersTimeout = 15000; srv.requestTimeout = 30000;
setInterval(() => { try { tx(varrer); const a = Date.now(); for (const [k, b] of baldes) if (b.ate < a) baldes.delete(k); } catch (e) { console.error("varredura", e); } }, 20000);
copiaDiaria(); setInterval(copiaDiaria, 6 * 36e5);
setInterval(() => conciliar(0, 36e5), process.env.STRIPE_API_TESTE ? 500 : 15000); setInterval(() => conciliar(36e5, 12 * 864e5), 18e5); conciliar(0, 12 * 864e5);
srv.listen(PORTA, HOST, () => { console.log(`Certland em http://localhost:${PORTA}. Compras: ${CHAVE ? "ativas" : "desativadas (falta a chave secreta do Stripe, que começa com sk_)"}`); avisarCodigo(); });
// Desligamento limpo (docker stop): termina o que está em andamento e fecha o banco.
let saindo = false; for (const sinal of ["SIGTERM", "SIGINT"]) process.on(sinal, () => { if (saindo) return; saindo = true; const fim = () => { try { db.close(); } catch {} process.exit(0); }; srv.close(fim); srv.closeIdleConnections(); setTimeout(fim, 8000).unref(); });
