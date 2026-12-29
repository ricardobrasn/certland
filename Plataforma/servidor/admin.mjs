// Painel do dono e dos administradores. Papéis: dono (tudo) > admin (dia a dia) > aluno.
// Conversas particulares não aparecem aqui de propósito: a política de privacidade promete isso. Só o trecho enviado em uma denúncia é visível.
import { randomBytes, timingSafeEqual } from "node:crypto";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { Falha, PRIVADO, REGRAS, SIMULADO, PACOTES, CURSOS, CERTS, RESUMO, AJUSTES, porId, curso, codigo, modulos, modulo, qsDe, sql, saldo, lancar, pegar, dia, sha, texto, aplicarAjustes } from "./base.mjs";
import { lerNome } from "./jogo.mjs";
import { contarPersonagens, criarPersonagens, retirarPersonagens } from "./personagens.mjs";

const INICIO = Date.now(), DIA = 864e5, POR = 50, n1 = (s, ...p) => Object.values(sql(s).get(...p))[0] ?? 0;
export const DONO = String(process.env.DONO_EMAIL || "").trim().toLowerCase();
export const ehAdmin = (e) => e?.papel === "admin" || e?.papel === "dono";

/* ---------- Como o dono recebe o acesso ----------
   O cadastro comum não confirma e-mail, então o endereço do dono sozinho não prova nada. Vale uma destas provas:
   entrar com o Google usando esse e-mail, ou informar o código que aparece no log do servidor. */
const temDono = () => !!n1("SELECT COUNT(*) FROM usuarios WHERE papel='dono'");
const CODIGO = randomBytes(8).toString("hex").toUpperCase();
export function avisarCodigo() { if (DONO && !temDono()) console.log(`Código do dono para ${DONO}: ${CODIGO} (use em #/cadastro/codigo; vale até o servidor reiniciar ou o dono entrar)`); }
export function tornarDono(id, email) { if (DONO && email === DONO && !temDono()) { sql("UPDATE usuarios SET papel='dono' WHERE id=?").run(id); sql("INSERT INTO registro(t,admin,acao) VALUES(?,?,?)").run(Date.now(), String(id), "assumiu como dono"); } }
// Quem não tem o código recebe a mesma resposta de um e-mail já cadastrado: nada pode indicar que o endereço é especial.
export function conferirDono(email, informado) {
  if (!DONO || email !== DONO || temDono()) return ""; const a = Buffer.from(sha(String(informado ?? "").trim().toUpperCase())), b = Buffer.from(sha(CODIGO));
  return informado && timingSafeEqual(a, b) ? "dono" : "reservado";
}

/* ---------- Consultas ---------- */
const PAGINA = (q) => Math.max(0, Math.min(1e5, Number.parseInt(q.get("p"), 10) || 0));
const busca = (q) => `%${texto(q.get("q"), 80).toLowerCase().replace(/[\\%_]/g, "\\$&")}%`;
const pago = (desde) => n1("SELECT COALESCE(SUM(centavos),0) FROM pedidos WHERE status='pago' AND pago>=?", desde);
function geral() {
  const a = Date.now(), hoje = Date.parse(dia() + "T00:00:00-03:00"), dias = Array.from({ length: 14 }, (_, i) => dia(new Date(hoje + 12 * 36e5 - (13 - i) * DIA))), serie = new Map(dias.map((d) => [d, { d, contas: 0, centavos: 0 }])), desde = hoje - 13 * DIA;
  for (const { criado } of sql("SELECT criado FROM usuarios WHERE criado>=?").all(desde)) { const s = serie.get(dia(new Date(criado))); if (s) s.contas++; }
  for (const p of sql("SELECT pago,centavos FROM pedidos WHERE status='pago' AND pago>=?").all(desde)) { const s = serie.get(dia(new Date(p.pago))); if (s) s.centavos += p.centavos; }
  const copias = existsSync(join(PRIVADO, "copias")) ? readdirSync(join(PRIVADO, "copias")).filter((f) => /^cumulo-[\d-]+\.db$/.test(f)).sort() : [], W = process.env.STRIPE_WEBHOOK_SECRET || "";
  return {
    contas: { total: n1("SELECT COUNT(*) FROM usuarios"), hoje: n1("SELECT COUNT(*) FROM usuarios WHERE criado>=?", hoje), mes: n1("SELECT COUNT(*) FROM usuarios WHERE criado>=?", a - 30 * DIA), ativas: n1("SELECT COUNT(DISTINCT usuario) FROM progresso WHERE t>=?", a - 7 * DIA), bloqueadas: n1("SELECT COUNT(*) FROM usuarios WHERE bloqueado=1"), google: n1("SELECT COUNT(*) FROM google") },
    vendas: { hoje: pago(hoje), semana: pago(a - 7 * DIA), mes: pago(a - 30 * DIA), total: pago(0), compras: n1("SELECT COUNT(*) FROM pedidos WHERE status='pago'"), estornos: n1("SELECT COUNT(*) FROM pedidos WHERE status='estornado'"), abertos: n1("SELECT COUNT(*) FROM pedidos WHERE status='aberto' AND criado>=?", a - 7 * DIA) },
    creditos: { vendidos: n1("SELECT COALESCE(SUM(creditos),0) FROM pedidos WHERE status='pago'"), gastos: -n1("SELECT COALESCE(SUM(v),0) FROM extrato WHERE v<0"), circulando: n1("SELECT COALESCE(SUM(v),0) FROM extrato") },
    estudo: { respostas: n1("SELECT COALESCE(SUM(vistas),0) FROM progresso"), acerto: Math.round(100 * n1("SELECT COALESCE(AVG(ult),0) FROM progresso")), simulados: n1("SELECT COALESCE(SUM(json_array_length(estado,'$.sims')),0) FROM usuarios") },
    pendentes: { certificados: n1("SELECT COUNT(*) FROM certificados WHERE status='pendente'"), denuncias: n1("SELECT COUNT(*) FROM denuncias WHERE aberta=1") }, serie: [...serie.values()],
    sistema: { stripe: /^[sr]k_live_/.test(process.env.STRIPE_SECRET_KEY || "") ? "real" : /^[sr]k_/.test(process.env.STRIPE_SECRET_KEY || "") ? "teste" : "", webhook: W.startsWith("whsec_") ? "ok" : W ? "errado" : "", google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET), copia: copias.at(-1)?.slice(7, 17) || "", banco: statSync(join(PRIVADO, "cumulo.db")).size, questoes: RESUMO.length, abertas: CURSOS.filter((c) => c.pronto).length, provas: CURSOS.length, desde: INICIO }
  };
}
const COLUNAS = "u.pub,u.nome,u.email,u.papel,u.bloqueado,u.xp,u.criado,u.curso,(SELECT COALESCE(SUM(v),0) FROM extrato e WHERE e.usuario=u.id) saldo";
function pessoas(q) {
  const b = busca(q), f = { bloqueadas: "AND u.bloqueado=1", compradores: "AND EXISTS(SELECT 1 FROM pedidos p WHERE p.usuario=u.id AND p.status='pago')", equipe: "AND u.papel<>'aluno'", certificados: "AND EXISTS(SELECT 1 FROM certificados c WHERE c.usuario=u.id AND c.status='ok')" }[q.get("f")] || "", onde = `WHERE (lower(u.nome) LIKE ?1 ESCAPE '\\' OR u.email LIKE ?1 ESCAPE '\\') ${f}`;
  return { total: n1(`SELECT COUNT(*) FROM usuarios u ${onde}`, b), por: POR, lista: sql(`SELECT ${COLUNAS} FROM usuarios u ${onde} ORDER BY u.id DESC LIMIT ${POR} OFFSET ?2`).all(b, PAGINA(q) * POR).map((u) => ({ ...u, curso: codigo(u.curso) })) };
}
function pessoa(q) {
  const u = sql("SELECT * FROM usuarios WHERE pub=?").get(String(q.get("id"))); if (!u) throw new Falha("Pessoa não encontrada.", 404); const E = JSON.parse(u.estado), P = JSON.parse(u.perfil), nomeM = (id) => { const m = modulo(id); return m ? `${codigo(id.split("-")[0])}: ${m.nome}` : id; };
  return { pub: u.pub, nome: u.nome, email: u.email, papel: u.papel, bloqueado: !!u.bloqueado, visivel: !!u.visivel, ativo: !!u.ativo, criado: u.criado, xp: u.xp, saldo: saldo(u.id), senha: !!u.senha, google: !!sql("SELECT 1 FROM google WHERE usuario=?").get(u.id), sessoes: n1("SELECT COUNT(*) FROM sessoes WHERE usuario=? AND expira>?", u.id, Date.now()), ultimo: n1("SELECT MAX(t) FROM progresso WHERE usuario=?", u.id), curso: codigo(u.curso),
    contatos: { linkedin: P.linkedin || "", instagram: P.instagram || "", email: P.email || "" }, titulo: P.titulo || "", modulos: Object.entries(E.mods || {}).map(([id, v]) => ({ id, nome: nomeM(id), v })), sims: (E.sims || []).slice(0, 20).map((s) => ({ ...s, c: codigo(s.c) || s.c })),
    progresso: sql("SELECT cert,COUNT(*) vistas,SUM(ok) ok,MAX(t) t FROM progresso WHERE usuario=? GROUP BY cert ORDER BY t DESC").all(u.id).map((p) => ({ ...p, codigo: codigo(p.cert), total: qsDe(p.cert)?.length || 0 })), extrato: sql("SELECT t,v,d FROM extrato WHERE usuario=? ORDER BY id DESC LIMIT 100").all(u.id), pedidos: sql("SELECT id,creditos,centavos,status,criado,pago FROM pedidos WHERE usuario=? ORDER BY criado DESC").all(u.id),
    certificados: sql("SELECT curso,data,codigo,status,motivo FROM certificados WHERE usuario=?").all(u.id).map((c) => ({ ...c, curso: codigo(c.curso) })), denuncias: n1("SELECT COUNT(*) FROM denuncias WHERE alvo=?", u.id), cursos: CURSOS.filter((c) => c.pronto).map((c) => [c.id, codigo(c.id)]) };
}
function vendas(q) {
  const s = ["pago", "aberto", "estornado"].includes(q.get("f")) ? q.get("f") : "%", b = busca(q), onde = "FROM pedidos p LEFT JOIN usuarios u ON u.id=p.usuario WHERE p.status LIKE ?1 AND (COALESCE(u.email,'') LIKE ?2 ESCAPE '\\' OR lower(COALESCE(u.nome,'')) LIKE ?2 ESCAPE '\\')";
  return { ...sql(`SELECT COUNT(*) total,COALESCE(SUM(p.centavos),0) centavos ${onde}`).get(s, b), por: POR, lista: sql(`SELECT p.id,p.creditos,p.centavos,p.status,p.criado,p.pago,p.pagamento,u.nome,u.email,u.pub ${onde} ORDER BY p.criado DESC LIMIT ${POR} OFFSET ?3`).all(s, b, PAGINA(q) * POR) };
}
function cursos() {
  const uso = new Map(sql("SELECT cert,COUNT(DISTINCT usuario) alunos,SUM(vistas) respostas,AVG(ult) acerto FROM progresso GROUP BY cert").all().map((r) => [r.cert, r]));
  return { cursos: CURSOS.map((c) => { const r = uso.get(c.id); return { id: c.id, codigo: codigo(c.id), nome: CERTS[c.id].nome, total: c.total, versoes: c.versoes, pronto: c.pronto, completo: c.base, fechado: AJUSTES.fechados.includes(c.id), alunos: r?.alunos || 0, respostas: r?.respostas || 0, acerto: r ? Math.round(r.acerto * 100) : null }; }) };
}
function questoes(q) {
  const c = String(q.get("c")); if (!Object.hasOwn(CERTS, c)) throw new Falha("Certificação não encontrada.", 404); const t = texto(q.get("q"), 80).toLowerCase(), r = new Map(sql("SELECT q,SUM(vistas) vistas,AVG(ult) acerto FROM progresso WHERE cert=? GROUP BY q").all(c).map((x) => [x.q, x]));
  let v = RESUMO.filter((x) => x.cert === c).map((x) => ({ x: porId.get(x.id), r: r.get(x.id) })); if (t) v = v.filter(({ x }) => x.id.toLowerCase() === t || x.enunciado.toLowerCase().includes(t) || x.alternativas.some((a) => a[0].toLowerCase().includes(t)));
  if (q.get("f") === "dificeis") v = v.filter(({ r }) => r?.vistas >= 3).sort((a, b) => a.r.acerto - b.r.acerto);
  return { c, codigo: codigo(c), dominios: modulos(c).map((m) => ({ n: m.n, nome: m.nome, total: m.qs.length })), total: v.length, por: 20, lista: v.slice(PAGINA(q) * 20, PAGINA(q) * 20 + 20).map(({ x, r }) => ({ id: x.id, dominio: x.dominio, enunciado: x.enunciado, nCorretas: x.nCorretas, alternativas: x.alternativas, resolver: x.resolver, executar: x.executar, vistas: r?.vistas || 0, acerto: r ? Math.round(r.acerto * 100) : null })) };
}
const registro = (q) => ({ total: n1("SELECT COUNT(*) FROM registro"), por: POR, lista: sql(`SELECT r.t,r.acao,COALESCE(u.nome,'Conta excluída') nome,COALESCE(u.email,'') email FROM registro r LEFT JOIN usuarios u ON u.id=CAST(r.admin AS INTEGER) ORDER BY r.id DESC LIMIT ${POR} OFFSET ?`).all(PAGINA(q) * POR) });
const equipe = () => ({ lista: sql("SELECT pub,nome,email,papel,criado FROM usuarios WHERE papel<>'aluno' ORDER BY papel='dono' DESC,nome").all() });
// O texto vem daqui, e não do app.js, porque o app.js é público.
const blocoPersonagens = () => { const n = contarPersonagens().ativos; return { acao: "personagens",
  html: `<h2>Personagens da cidade</h2><p>Moradores fictícios que guardam os terrenos. Só este painel mostra que são fictícios. Um sai a cada conta nova. Contam como moradores na cidade, mas não entram na liga, nas vendas nem no número de contas.</p><p><b>${n === 1 ? "1 personagem ativo" : n + " personagens ativos"}</b></p><div class="linha"><button class="b" data-a="adm-extra" data-v="1">Recriar personagens</button><button class="b" data-a="adm-extra">Retirar todos</button></div>`,
  sim: { titulo: "Recriar personagens?", texto: "<p>Eles voltam a ocupar a cidade, já descontando quem tem conta.</p>", botao: "Recriar", feito: "Personagens recriados" },
  nao: { titulo: "Retirar todos os personagens?", texto: "<p>Todos são apagados do banco. As contas de pessoas não mudam.</p>", botao: "Retirar todos", feito: "Personagens retirados" } }; };
const ajustes = () => ({ ...AJUSTES, extra: blocoPersonagens(), pacotes: PACOTES, regras: Object.fromEntries(Object.keys(LIMITES).map((k) => [k, k === "simulado" ? SIMULADO.preco : REGRAS[k]])) });
export const VER_ADMIN = { geral, pessoas, pessoa, vendas, cursos, questoes }, VER_DONO = { registro, equipe, ajustes };

/* ---------- Ações ---------- */
const achar = (pub) => { const u = sql("SELECT id,pub,papel,email,nome FROM usuarios WHERE pub=?").get(String(pub)); if (!u) throw new Falha("Pessoa não encontrada.", 404); return u; };
// Administrador comum não mexe em quem é da equipe; só o dono mexe.
export function podeMexer(a, pub) { const u = achar(pub); if (u.papel === "dono" && u.id !== a.id) throw new Falha("Só o próprio dono altera esta conta.", 403); if (u.papel === "admin" && a.papel !== "dono" && u.id !== a.id) throw new Falha("Só o dono altera contas de administradores.", 403); return u; }
export const ACOES_ADMIN = {
  desconectar(a, { pub }) { const u = podeMexer(a, pub); sql("DELETE FROM sessoes WHERE usuario=?").run(u.id); return `desconectou ${u.email}`; },
  nome(a, { pub, nome }) { const u = podeMexer(a, pub), n = lerNome(nome); pegar(u.id).nome = n; return `mudou o nome de ${u.email} para ${n}`; },
  liberar(a, { pub, c }) { const u = podeMexer(a, pub); if (!Object.hasOwn(CERTS, String(c)) || !curso(c).pronto) throw new Falha("Certificação indisponível."); const x = pegar(u.id); for (const m of modulos(c)) x.E.mods[m.id] ||= 1; // 1 crédito simbólico: vale como liberado e não gera retorno
    return `liberou ${codigo(c)} de graça para ${u.email}`; }
};
const LIMITES = { bonus: [0, 1000], treino: [0, 100], treinoLote: [1, 100], lab: [0, 1000], simulado: [0, 1000], tutor: [0, 100], tutorGratis: [0, 100], creditosCert: [0, 1000] };
const sim = (v) => v === true;
export const ACOES_DONO = {
  equipe(a, { email, admin }) {
    const u = sql("SELECT id,email,papel,bloqueado FROM usuarios WHERE email=?").get(texto(email, 120).toLowerCase()); if (!u) throw new Falha("Não há conta com esse e-mail. Peça para a pessoa criar a conta primeiro.", 404); if (u.papel === "dono") throw new Falha("O dono já tem acesso total."); if (admin && u.bloqueado) throw new Falha("Desbloqueie a conta antes.");
    sql("UPDATE usuarios SET papel=? WHERE id=?").run(admin ? "admin" : "aluno", u.id); return `${admin ? "deu" : "retirou"} acesso de administrador ${admin ? "a" : "de"} ${u.email}`;
  },
  excluir(a, { pub, confirma }) { const u = achar(pub); if (u.papel === "dono") throw new Falha("A conta do dono não pode ser excluída por aqui."); if (String(confirma ?? "").trim().toLowerCase() !== u.email) throw new Falha("Digite o e-mail da conta para confirmar."); sql("DELETE FROM usuarios WHERE id=?").run(u.id); return `excluiu a conta ${u.email}`; },
  curso(a, { c, fechado }) { if (!Object.hasOwn(CERTS, String(c))) throw new Falha("Certificação não encontrada.", 404); const f = new Set(AJUSTES.fechados); if (sim(fechado)) f.add(c); else f.delete(c); guardar({ fechados: [...f] }); return `${sim(fechado) ? "fechou" : "abriu"} ${codigo(c)}`; },
  personagens(a, { sim: s }) { if (sim(s)) criarPersonagens(); else retirarPersonagens(); return sim(s) ? "recriou os personagens da cidade" : "retirou todos os personagens da cidade"; },
  ajustes(a, b) {
    const n = {}; if (b.aviso !== undefined) n.aviso = texto(b.aviso, 240).replace(/\s+/g, " "); for (const k of ["cadastro", "compras"]) if (b[k] !== undefined) n[k] = sim(b[k]);
    for (const [k, max] of [["responsavel", 120], ["contato", 120]]) if (b[k] !== undefined) n[k] = texto(b[k], max).replace(/\s+/g, " ");
    if (b.regras !== undefined) { n.regras = { ...AJUSTES.regras }; for (const [k, [min, max]] of Object.entries(LIMITES)) if (b.regras?.[k] !== undefined) { const v = b.regras[k]; if (!Number.isInteger(v) || v < min || v > max) throw new Falha(`Confira os valores: use números inteiros de ${min} a ${max}.`); n.regras[k] = v; } }
    if (b.pacotes !== undefined) { if (!Array.isArray(b.pacotes) || b.pacotes.length !== PACOTES.length) throw new Falha("Confira os pacotes."); n.pacotes = b.pacotes.map((p) => { const c = p?.c, r = p?.r, d = texto(p?.d, 120); if (!Number.isInteger(c) || c < 1 || c > 100000 || !Number.isInteger(r) || r < 5 || r > 10000) throw new Falha("Nos pacotes, use créditos inteiros e preço em reais inteiros, a partir de R$ 5."); return { c, r, d }; }); }
    guardar(n); return `mudou ajustes: ${Object.keys(n).join(", ")}`;
  }
};
function guardar(n) { for (const [k, v] of Object.entries(n)) sql("INSERT INTO ajustes VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").run(k, JSON.stringify(v)); aplicarAjustes(); }
