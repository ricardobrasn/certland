// Rede entre alunos: amizade com aceite, conversa só entre amigos e recados que o dono do perfil aprova. Roda dentro de uma transação.
import { Falha, sql, texto, certsDe, codigo, bloqueio } from "./base.mjs";

const DIA = 864e5, LIM = { convites: 20, recados: 10, porMinuto: 20, mensagem: 1000, recado: 280 };
const par = (a, b) => (a < b ? [a, b] : [b, a]);
const laco = (a, b) => sql("SELECT * FROM amizades WHERE a=? AND b=?").get(...par(a, b));
const amigos = (a, b) => laco(a, b)?.status === "ok" && !bloqueio(a, b);
const contar = (s, ...p) => sql(s).get(...p).n;
function pessoa(u, pub) {
  const r = sql("SELECT id,pub,nome,visivel FROM usuarios WHERE pub=? AND ativo=1 AND bloqueado=0").get(String(pub ?? "")); if (!r || (!r.visivel && !laco(u.id, r.id))) throw new Falha("Pessoa não encontrada.", 404); if (r.id === u.id) throw new Falha("Escolha outra pessoa."); return r;
}
const resumo = (r) => ({ id: r.pub, nome: r.nome, codigo: codigo(r.curso), pontos: r.xp, certs: certsDe(r.id) });
const exigirAmigo = (u, r) => { if (!amigos(u.id, r.id)) throw new Falha("Isso só funciona entre amigos.", 403, "amigo"); };

// O que espera por você: convites, recados para aprovar e mensagens não lidas.
export const pendencias = (id) => contar("SELECT COUNT(*) n FROM amizades m JOIN usuarios x ON x.id=m.de WHERE (m.a=?1 OR m.b=?1) AND m.de<>?1 AND m.status='pendente' AND x.bloqueado=0", id) + contar("SELECT COUNT(*) n FROM recados r JOIN usuarios x ON x.id=r.de WHERE r.para=? AND r.status='pendente' AND x.bloqueado=0", id)
  + contar("SELECT COUNT(*) n FROM mensagens m JOIN usuarios x ON x.id=m.de WHERE m.para=? AND m.lida=0 AND x.bloqueado=0", id);

/* Um convite recusado continua aparecendo como enviado para quem convidou. */
export function relacao(uid, id) {
  if (!uid || uid === id) return ""; if (sql("SELECT 1 FROM bloqueios WHERE de=? AND para=?").get(uid, id)) return "bloqueado"; const l = laco(uid, id); if (!l) return "nenhuma"; return l.status === "ok" ? "amigo" : l.de === uid ? "enviado" : l.status === "pendente" ? "recebido" : "nenhuma";
}
export const recadosDe = (id) => sql("SELECT r.id,r.texto,r.t,u.pub,u.nome,u.id uid FROM recados r JOIN usuarios u ON u.id=r.de WHERE r.para=? AND r.status='ok' AND u.visivel=1 AND u.bloqueado=0 ORDER BY r.id DESC LIMIT 30").all(id).map((r) => ({ id: r.id, texto: r.texto, t: r.t, de: { id: r.pub, nome: r.nome, certs: certsDe(r.uid) } }));

export function rede(u) {
  const l = sql("SELECT m.de,m.status,m.t,x.id,x.pub,x.nome,x.curso,x.xp FROM amizades m JOIN usuarios x ON x.id=CASE WHEN m.a=?1 THEN m.b ELSE m.a END WHERE (m.a=?1 OR m.b=?1) AND x.bloqueado=0 ORDER BY m.t DESC").all(u.id);
  const am = l.filter((r) => r.status === "ok").map((r) => { const m = sql("SELECT de,texto,t FROM mensagens WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1) ORDER BY id DESC LIMIT 1").get(u.id, r.id); return { ...resumo(r), novas: contar("SELECT COUNT(*) n FROM mensagens WHERE de=? AND para=? AND lida=0", r.id, u.id), ultima: m ? { meu: m.de === u.id, texto: m.texto.slice(0, 80), t: m.t } : null }; }).sort((a, b) => (b.ultima?.t || 0) - (a.ultima?.t || 0));
  return { rede: pendencias(u.id), amigos: am, recebidos: l.filter((r) => r.status === "pendente" && r.de !== u.id).map(resumo), enviados: l.filter((r) => r.status !== "ok" && r.de === u.id).map(resumo),
    recados: sql("SELECT r.id,r.texto,r.t,x.pub,x.nome FROM recados r JOIN usuarios x ON x.id=r.de WHERE r.para=? AND r.status='pendente' AND x.bloqueado=0 ORDER BY r.id").all(u.id).map((r) => ({ id: r.id, texto: r.texto, t: r.t, de: { id: r.pub, nome: r.nome } })),
    bloqueados: sql("SELECT x.pub id,x.nome FROM bloqueios b JOIN usuarios x ON x.id=b.para WHERE b.de=? ORDER BY x.nome").all(u.id) };
}
export function conversa(u, pub, desde) {
  const r = pessoa(u, pub); exigirAmigo(u, r); const d = Number(desde) || 0;
  const v = sql("SELECT id,de,texto,t FROM mensagens WHERE ((de=?1 AND para=?2) OR (de=?2 AND para=?1)) AND id>?3 ORDER BY id DESC LIMIT 100").all(u.id, r.id, d).reverse(); if (v.some((m) => m.de === r.id)) sql("UPDATE mensagens SET lida=1 WHERE de=? AND para=? AND lida=0").run(r.id, u.id);
  return { rede: pendencias(u.id), com: resumo(sql("SELECT * FROM usuarios WHERE id=?").get(r.id)), msgs: v.map((m) => ({ id: m.id, meu: m.de === u.id, texto: m.texto, t: m.t })) };
}

function convidar(u, { id }) {
  const r = pessoa(u, id); if (!u.visivel) throw new Falha("Para fazer amigos, ative a opção de mostrar seu nome no Perfil.", 400, "visivel"); if (bloqueio(u.id, r.id)) throw new Falha("Não é possível convidar esta pessoa.", 403);
  const l = laco(u.id, r.id); if (l?.status === "ok" || (l && l.de === u.id)) return {}; if (l?.status === "pendente") return aceitar(u, { id });
  if (contar("SELECT COUNT(*) n FROM amizades WHERE de=? AND t>?", u.id, Date.now() - DIA) >= LIM.convites) throw new Falha("Limite de convites de hoje atingido.", 429);
  sql("INSERT OR REPLACE INTO amizades(a,b,de,status,t) VALUES(?,?,?,'pendente',?)").run(...par(u.id, r.id), u.id, Date.now()); return {};
}
function aceitar(u, { id }) { const r = pessoa(u, id), l = laco(u.id, r.id); if (!l || l.de === u.id || l.status === "recusado") throw new Falha("Convite não encontrado.", 404); sql("UPDATE amizades SET status='ok',t=? WHERE a=? AND b=?").run(Date.now(), l.a, l.b); return {}; }
function recusar(u, { id }) { const r = pessoa(u, id), l = laco(u.id, r.id); if (!l || l.de === u.id || l.status !== "pendente") throw new Falha("Convite não encontrado.", 404); sql("UPDATE amizades SET status='recusado' WHERE a=? AND b=?").run(l.a, l.b); return {}; }
function romper(a, b) { sql("DELETE FROM amizades WHERE a=? AND b=?").run(...par(a, b)); for (const t of ["mensagens", "recados"]) sql(`DELETE FROM ${t} WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)`).run(a, b); }
function desfazer(u, { id }) { const r = pessoa(u, id), l = laco(u.id, r.id); if (l?.status === "ok") romper(u.id, r.id); return {}; } // convite enviado não é cancelável: evita reenviar sem fim
function bloquear(u, { id, sim }) { const r = sql("SELECT id FROM usuarios WHERE pub=?").get(String(id ?? "")); if (!r || r.id === u.id) throw new Falha("Pessoa não encontrada.", 404); if (sim) { romper(u.id, r.id); sql("INSERT OR IGNORE INTO bloqueios(de,para,t) VALUES(?,?,?)").run(u.id, r.id, Date.now()); } else sql("DELETE FROM bloqueios WHERE de=? AND para=?").run(u.id, r.id); return {}; }
function enviar(u, { id, texto: x }) {
  const r = pessoa(u, id); exigirAmigo(u, r); if (String(x ?? "").length > LIM.mensagem) throw new Falha(`A mensagem pode ter até ${LIM.mensagem} caracteres.`); const m = texto(x, LIM.mensagem); if (!m) throw new Falha("Escreva a mensagem.");
  if (contar("SELECT COUNT(*) n FROM mensagens WHERE de=? AND t>?", u.id, Date.now() - 6e4) >= LIM.porMinuto) throw new Falha("Muitas mensagens seguidas. Espere um minuto.", 429);
  sql("INSERT INTO mensagens(de,para,texto,t) VALUES(?,?,?,?)").run(u.id, r.id, m, Date.now()); return {};
}
function recado(u, { id, texto: x }) {
  const r = pessoa(u, id); exigirAmigo(u, r); if (!u.visivel) throw new Falha("Para deixar recados, ative a opção de mostrar seu nome no Perfil.", 400, "visivel"); const m = texto(x, LIM.recado); if (m.length < 3) throw new Falha("Escreva o recado.");
  if (sql("SELECT 1 FROM recados WHERE de=? AND para=?").get(u.id, r.id)) throw new Falha("Você já deixou um recado para esta pessoa.", 409); if (contar("SELECT COUNT(*) n FROM recados WHERE de=? AND t>?", u.id, Date.now() - DIA) >= LIM.recados) throw new Falha("Limite de recados de hoje atingido.", 429);
  sql("INSERT INTO recados(de,para,texto,status,t) VALUES(?,?,?,'pendente',?)").run(u.id, r.id, m, Date.now()); return {};
}
const aprovar = (u, { id }) => { if (!sql("UPDATE recados SET status='ok' WHERE id=? AND para=? AND status='pendente'").run(Number(id) || 0, u.id).changes) throw new Falha("Recado não encontrado.", 404); return {}; };
const apagar = (u, { id }) => { sql("DELETE FROM recados WHERE id=?1 AND (para=?2 OR de=?2)").run(Number(id) || 0, u.id); return {}; };

// Trecho da conversa que acompanha uma denúncia feita de dentro dela.
export const trecho = (u, alvo) => sql("SELECT de,texto,t FROM mensagens WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1) ORDER BY id DESC LIMIT 20").all(u.id, alvo).reverse().map((m) => `${m.de === u.id ? "Quem denunciou" : "Denunciado"}: ${m.texto}`).join("\n");
export const exportarRede = (id) => ({ amigos: sql("SELECT x.nome,m.status,m.t FROM amizades m JOIN usuarios x ON x.id=CASE WHEN m.a=?1 THEN m.b ELSE m.a END WHERE (m.a=?1 OR m.b=?1) AND (m.status='ok' OR m.de=?1)").all(id).map((x) => ({ ...x, status: x.status === "ok" ? "amigo" : "enviado" })),
  mensagens: sql("SELECT m.t,a.nome de,b.nome para,m.texto FROM mensagens m JOIN usuarios a ON a.id=m.de JOIN usuarios b ON b.id=m.para WHERE m.de=?1 OR m.para=?1 ORDER BY m.id").all(id), recados: sql("SELECT r.t,a.nome de,b.nome para,r.texto,r.status FROM recados r JOIN usuarios a ON a.id=r.de JOIN usuarios b ON b.id=r.para WHERE r.de=?1 OR r.para=?1 ORDER BY r.id").all(id) });
export const REDE = { "amigos/convidar": convidar, "amigos/aceitar": aceitar, "amigos/recusar": recusar, "amigos/desfazer": desfazer, "amigos/bloquear": bloquear, "conversa/enviar": enviar, "recado/deixar": recado, "recado/aprovar": aprovar, "recado/apagar": apagar };
