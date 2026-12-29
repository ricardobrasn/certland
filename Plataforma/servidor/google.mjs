// Entrar com Google (OpenID Connect, código de autorização com PKCE). Só pede nome e e-mail.
// Liga quando GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET existem. Endereço de retorno: URL_PUBLICA + /api/google/volta
import { randomBytes, randomInt } from "node:crypto";
import { Falha, sql, tx, sha, idNovo, AJUSTES } from "./base.mjs";
import { DONO, tornarDono } from "./admin.mjs";
import { lerNome } from "./jogo.mjs";

const ID = process.env.GOOGLE_CLIENT_ID || "", SEGREDO = process.env.GOOGLE_CLIENT_SECRET || "", TOKEN = (process.env.GOOGLE_API_TESTE || "https://oauth2.googleapis.com") + "/token";
export const GOOGLE = !!(ID && SEGREDO);
const novo = () => randomBytes(32).toString("base64url"), MIN = 6e4, MAX = 5000;
const pedidos = new Map(), pendentes = new Map(); // em memória, por poucos minutos: ida ao Google e cadastro a concluir
const guardar = (m, v, ms) => { const a = Date.now(); for (const [k, x] of m) if (x.ate < a) m.delete(k); if (m.size >= MAX) m.delete(m.keys().next().value); const t = novo(); m.set(sha(t), { ...v, ate: a + ms }); return t; };
const ler = (m, t) => { const x = t && m.get(sha(t)); return x && x.ate > Date.now() ? x : null; };
const biscoito = (rq, n) => new RegExp(`(?:^|;\\s*)${n}=([\\w-]{43})(?:;|$)`).exec(rq.headers.cookie || "")?.[1];

export function criarGoogle({ base, seguro, limitar, ipDe, abrirSessao, comVisao, confere, lerEmail }) {
  const VOLTA = base + "/api/google/volta", por = (rq, rs, n, v, s) => rs.appendHeader("Set-Cookie", `${n}=${v}; Path=/api/google; HttpOnly; SameSite=Lax; Max-Age=${s}${seguro(rq) ? "; Secure" : ""}`);
  const ir = (rs, para) => rs.writeHead(302, { Location: para, "Cache-Control": "no-store" }).end();
  const entrar = (rq, rs, id) => { if (sql("SELECT bloqueado FROM usuarios WHERE id=?").get(id).bloqueado) return false; abrirSessao(rq, rs, id); return true; };

  async function identidade(code, p) {
    const r = await fetch(TOKEN, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: ID, client_secret: SEGREDO, code, code_verifier: p.verificador, grant_type: "authorization_code", redirect_uri: VOLTA }), signal: AbortSignal.timeout(15000) });
    const j = await r.json().catch(() => ({})); if (!r.ok || !j.id_token) throw new Error("Google recusou o código: " + String(j.error || r.status));
    // O token vem direto do Google por HTTPS, então a origem já está garantida; falta conferir se é para nós, desta ida e válido.
    const c = JSON.parse(Buffer.from(String(j.id_token).split(".")[1], "base64url"));
    if (!["https://accounts.google.com", "accounts.google.com"].includes(c.iss) || c.aud !== ID || c.nonce !== p.nonce || !(c.exp * 1000 > Date.now()) || !c.sub) throw new Error("Identidade do Google inválida.");
    return c;
  }

  const paginas = {
    "/api/google/entrar"(rq, rs) {
      limitar("goo:" + ipDe(rq), 30, 15 * MIN); const verificador = novo(), nonce = novo(), estado = guardar(pedidos, { verificador, nonce }, 10 * MIN); por(rq, rs, "g_estado", estado, 600);
      ir(rs, "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({ client_id: ID, redirect_uri: VOLTA, response_type: "code", scope: "openid email profile", state: estado, nonce, code_challenge: Buffer.from(sha(verificador), "hex").toString("base64url"), code_challenge_method: "S256", prompt: "select_account" }));
    },
    async "/api/google/volta"(rq, rs, q) {
      limitar("goo:" + ipDe(rq), 30, 15 * MIN); const estado = q.get("state") || "", p = biscoito(rq, "g_estado") === estado && ler(pedidos, estado); if (estado) pedidos.delete(sha(estado)); por(rq, rs, "g_estado", "", 0);
      if (q.get("error")) return ir(rs, "/#/google/cancelado"); if (!p || !q.get("code")) return ir(rs, "/#/google/vencido");
      const c = await identidade(q.get("code"), p); if (c.email_verified !== true) return ir(rs, "/#/google/email");
      const email = lerEmail(c.email), v = sql("SELECT usuario FROM google WHERE sub=?").get(c.sub);
      if (v) { if (sql("SELECT email FROM usuarios WHERE id=?").get(v.usuario).email === email) tornarDono(v.usuario, email); } if (v) return ir(rs, entrar(rq, rs, v.usuario) ? "/#/entrar" : "/#/google/bloqueada");
      // Conta já criada com senha: só é ligada depois que a pessoa digita a senha, porque o e-mail do cadastro comum não é confirmado.
      por(rq, rs, "g_pend", guardar(pendentes, { sub: String(c.sub), email, nome: String(c.name || "").replace(/[<>\p{C}]/gu, "").trim().slice(0, 40), existe: !!sql("SELECT 1 FROM usuarios WHERE email=?").get(email) }, 15 * MIN), 900); ir(rs, "/#/google");
    }
  };

  const pendente = (rq) => { const t = biscoito(rq, "g_pend"), p = ler(pendentes, t); if (!p) throw new Falha("O tempo para concluir acabou. Comece de novo com o Google.", 410, "google"); return [t, p]; };
  const ligar = (sub, id) => { try { sql("INSERT INTO google VALUES(?,?,?)").run(sub, id, Date.now()); } catch (e) { if (/UNIQUE/.test(e.message)) throw new Falha("Esta conta já está ligada a outro login do Google.", 409); throw e; } };
  const terminar = (rq, rs, t, id) => { pendentes.delete(sha(t)); if (!entrar(rq, rs, id)) throw new Falha("Esta conta está bloqueada. Fale com o suporte.", 403); por(rq, rs, "g_pend", "", 0); return comVisao(id); };
  return {
    async pagina(rq, rs, u) { if (!GOOGLE || !Object.hasOwn(paginas, u.pathname) || rq.method !== "GET") return false; try { await paginas[u.pathname](rq, rs, u.searchParams); } catch (e) { if (!(e instanceof Falha)) console.error(new Date().toISOString(), "google", e.message); if (!rs.headersSent) ir(rs, e.status === 429 ? "/#/google/muitas" : "/#/google/erro"); } return true; },
    pendente: (rq) => { const [, p] = pendente(rq); return { email: p.email, nome: p.nome, existe: p.existe }; },
    async "google/criar"(rq, rs, b) {
      const [t, p] = pendente(rq); if (!AJUSTES.cadastro && p.email !== DONO) throw new Falha("Os cadastros estão fechados no momento.", 403); limitar("cad:" + ipDe(rq), 8, 60 * MIN); const nome = lerNome(b.nome); if (b.aceite !== true) throw new Falha("Aceite os termos e a política de privacidade para criar a conta."); const a = Date.now(); let id;
      try { id = tx(() => { const n = Number(sql("INSERT INTO usuarios(pub,email,senha,criado,aceite,nome,visivel,cor) VALUES(?,?,'',?,?,?,?,?)").run(idNovo(), p.email, a, a, nome, b.visivel === false ? 0 : 1, randomInt(6)).lastInsertRowid); ligar(p.sub, n); tornarDono(n, p.email); return n; }); } catch (e) { if (/UNIQUE/.test(e.message)) throw new Falha("Já existe uma conta com esse e-mail. Comece de novo com o Google.", 409); throw e; }
      return terminar(rq, rs, t, id);
    },
    async "google/ligar"(rq, rs, b) {
      const [t, p] = pendente(rq); limitar("ent:" + ipDe(rq), 30, 15 * MIN); limitar("ent:" + p.email, 10, 15 * MIN); const u = sql("SELECT id,senha FROM usuarios WHERE email=?").get(p.email);
      if (!u?.senha || !(await confere(String(b.senha ?? "").slice(0, 200), u.senha))) throw new Falha("Senha incorreta.", 403); ligar(p.sub, u.id); tornarDono(u.id, p.email); return terminar(rq, rs, t, u.id);
    }
  };
}
