// Estudo, laboratórios, simulados, duelos, tutor, cidade e perfil. Tudo aqui roda dentro de uma transação.
import { Falha, REGRAS, SIMULADO, VERSOES, prog, anotar, VEICULOS, TOPOS, CORES, CERTS, SERVICOS, SERVICOS_POR_QUESTAO, LABS, MODELOS, CURSOS, porId, curso, codigo, qsDe, modulos, modulo, misturar, questaoAberta, correcao, acertou, lerSel,
  sql, pegar, saldo, lancar, cobrar, pontuar, certsDe, dia, idNovo, texto, bloqueio } from "./base.mjs";
import { personagens, personagem } from "./personagens.mjs";
import { podeMexer } from "./admin.mjs";
import { REDE, pendencias, relacao, recadosDe, trecho } from "./rede.mjs";

export function lerNome(s) { const n = texto(s, 40).replace(/\s+/g, " "); if (n.length < 2) throw new Falha("Informe um nome com pelo menos 2 letras."); return n; }
const temCert = (c) => typeof c === "string" && Object.hasOwn(CERTS, c) && curso(c).pronto;
const certo = (u, q) => !!prog(u, q.cert).get(q.id)?.ok;
const dominio = (u, qs) => qs.filter((q) => certo(u, q)).length / qs.length;
const precoMod = (u, m) => (u.E.desc[m.id] ? Math.ceil(m.peso * (1 - REGRAS.descontoDiag)) : m.peso);

/* ---------- Visão do próprio aluno ---------- */
export function visaoEu(u) {
  const { E } = u, cs = sql("SELECT curso,data,status,motivo FROM certificados WHERE usuario=? ORDER BY id").all(u.id);
  const t = sql("SELECT COUNT(*) t, COALESCE(SUM(CASE WHEN venc=(CASE WHEN a=?1 THEN 'a' ELSE 'b' END) THEN 1 ELSE 0 END),0) v FROM duelos WHERE status='fim' AND b IS NOT NULL AND (a=?1 OR b=?1)").get(u.id);
  return { logado: true, pub: u.pub, papel: u.papel, conta: u.email, temSenha: !!sql("SELECT senha s FROM usuarios WHERE id=?").get(u.id).s, google: !!sql("SELECT 1 FROM google WHERE usuario=?").get(u.id), nome: u.nome, visivel: !!u.visivel, ativo: !!u.ativo, curso: u.curso, modelo: E.modelo, xp: u.xp, cor: u.cor, topo: u.topo, veic: u.veic, perfil: { ...PRO, linkedin: "", instagram: "", email: "", ...u.P },
    saldo: saldo(u.id), extrato: sql("SELECT t,v,d FROM extrato WHERE usuario=? ORDER BY id DESC LIMIT 100").all(u.id),
    mods: E.mods, desc: E.desc, diag: E.diag, ret: E.ret, certas: sql("SELECT COUNT(*) n FROM progresso WHERE usuario=? AND ok=1").get(u.id).n, treino: { resta: E.treino?.resta || 0, feitas: E.treino?.feitas || 0 }, dias: E.dias, labs: E.labs, sims: E.sims, ia: E.ia, duelos: { ...E.du, ...t },
    certs: Object.fromEntries(cs.map((c) => [c.curso, { data: c.data, ok: c.status === "ok", recusado: c.status === "recusado", motivo: c.motivo }])), convites: sql("SELECT COUNT(*) n FROM duelos WHERE b=? AND status='b'").get(u.id).n, rede: pendencias(u.id) };
}

/* ---------- Estudo ---------- */
function abrirDiag(u, { curso: c }) {
  if (!temCert(c)) throw new Falha("Certificação indisponível."); if (u.E.diag[c]) throw new Falha("Você já fez o diagnóstico desta certificação.", 409, "diag");
  const id = idNovo(), qs = modulos(c).map((m) => misturar(m.qs.filter((q) => q.nCorretas === 1))[0]); u.E.diagAberto = { id, c, qs: qs.map((q) => q.id) };
  return { qs: qs.map((q) => questaoAberta(porId.get(q.id), id)) };
}
function entrar(u, { curso: c, modelo, respostas }) {
  if (!temCert(c)) throw new Falha("Certificação indisponível."); if (!MODELOS.some((m) => m.id === modelo)) throw new Falha("Modelo inválido.");
  const d = u.E.diagAberto; let sabe = [];
  if (!u.E.diag[c]) {
    if (!d || d.c !== c || !Array.isArray(respostas)) throw new Falha("Refaça o diagnóstico.");
    d.qs.forEach((id, i) => { const q = porId.get(id); if (acertou(q, d.id, lerSel(q, respostas[i] || []))) sabe.push(`${c}-${q.dominio}`); });
    u.E.diag[c] = 1; sabe.forEach((m) => { if (!u.E.mods[m]) u.E.desc[m] = 1; });
  }
  u.E.diagAberto = null; u.curso = c; u.E.modelo = modelo; if (!u.ativo) { u.ativo = 1; lancar(u.id, REGRAS.bonus, "Boas-vindas", `bonus:${u.id}`); }
  return { sabe };
}
function liberar(u, { id, ate }) { const m = modulo(id); if (!m) throw new Falha("Módulo não encontrado."); if (u.E.mods[id]) return {}; const p = precoMod(u, m); cobrar(u, p, `Módulo ${m.nome}`, ate); u.E.mods[id] = p; return {}; }
export function aula(u, c, cod) {
  if (!temCert(c)) throw new Falha("Aula não encontrada.", 404); const qs = qsDe(c, (q) => q.tarefa === cod); if (!qs.length) throw new Falha("Aula não encontrada.", 404);
  if (!u.E.mods[`${c}-${qs[0].dominio}`]) throw new Falha("Libere o módulo para abrir esta aula.", 403); const sem = idNovo(), g = prog(u, c), ps = (q) => (g.has(q.id) ? (g.get(q.id).ult ? 2 : 0) : 1), lote = misturar(qs).sort((a, b) => ps(a) - ps(b)).slice(0, REGRAS.questoesAula);
  return { id: c + cod, sem, fichas: [...new Set(qs.flatMap((q) => SERVICOS_POR_QUESTAO[q.id] || []))].map((k) => SERVICOS[k]), qs: lote.map((q) => questaoAberta(porId.get(q.id), `${u.id}:${sem}`)) };
}
export const cursoDe = (u, c) => { if (typeof c !== "string" || !Object.hasOwn(CERTS, c)) throw new Falha("Certificação não encontrada.", 404); return { c, qs: qsDe(c).map((q) => [q.id, q.dominio, q.tarefa]), q: Object.fromEntries([...prog(u, c)].map(([k, v]) => [k, v.ok])) }; };
const qLiberada = (u, id) => { const q = porId.get(id); if (!q) throw new Falha("Exercício não encontrado.", 404); if (!u.E.mods[`${q.cert}-${q.dominio}`]) throw new Falha("Libere o módulo para praticar.", 403); return q; };
function pista(u, { id }) { const q = qLiberada(u, id); if (!certo(u, q)) u.E.pistas[id] = 1; return { pista: q.resolver }; }
function conferirRetorno(u, q) {
  let retorno = 0; const m = modulo(`${q.cert}-${q.dominio}`); if (!u.E.mods[m.id]) return 0; const g = prog(u, q.cert);
  if (!u.E.ret[m.id] && m.qs.every((x) => g.has(x.id)) && dominio(u, m.qs) >= REGRAS.metaRetorno) { const v = Math.floor(u.E.mods[m.id] * REGRAS.retorno); if (v > 0 && lancar(u.id, v, `Retorno por domínio: ${m.nome}`, `ret:${u.id}:${m.id}`)) { u.E.ret[m.id] = v; retorno = v; } }
  return retorno;
}
function responder(u, { id, sem, sel }) {
  const q = qLiberada(u, id), s = `${u.id}:${texto(sem, 40)}`; sel = lerSel(q, sel); if (sel.length !== q.nCorretas) throw new Falha(`Marque ${q.nCorretas}.`);
  const ok = acertou(q, s, sel), nova = ok && !certo(u, q), antes = prog(u, q.cert).has(q.id), xp = nova ? (u.E.pistas[id] || antes ? REGRAS.xpComPista : REGRAS.xpCerta) : 0;
  anotar(u, q, ok); if (ok) pontuar(u, xp);
  const retorno = conferirRetorno(u, q);
  return { ok, xp, nova, retorno, q: [q.cert, id], c: { ...correcao(q, s, sel), resolver: q.resolver, executar: q.executar, servs: (SERVICOS_POR_QUESTAO[id] || []).slice(0, 2).map((k) => SERVICOS[k][0]) } };
}

/* ---------- Treino: sorteio sem fim, com 1 crédito a cada bloco ---------- */
// Erradas e inéditas saem mais; as já dominadas voltam de vez em quando. Questões de módulos liberados não gastam o bloco.
function treinar(u, { foco, ate }) {
  const c = u.curso, T = (u.E.treino ||= { resta: 0, feitas: 0, atual: null, rec: [] }), f = Number.isInteger(foco) ? foco : 0, a = T.atual && porId.get(T.atual.id);
  if (a && a.cert === c && (!f || a.dominio === f)) return { t: visaoT(T, a) };
  if (!curso(c).pronto) throw new Falha("Esta certificação ainda está em produção."); const qs = qsDe(c, (q) => !f || q.dominio === f); if (!qs.length) throw new Falha("Domínio não encontrado.");
  const g = prog(u, c), rec = new Set(T.rec.slice(-Math.min(30, Math.floor(qs.length / 2)))), v = qs.filter((q) => !rec.has(q.id)), pesos = v.map((q) => { const r = g.get(q.id); return !r ? 4 : !r.ult ? 6 : Math.min(3, .5 + (Date.now() - r.t) / 864e5 / 5); });
  let x = Math.random() * pesos.reduce((s, p) => s + p, 0), i = 0; while (i < v.length - 1 && (x -= pesos[i]) > 0) i++;
  const q = porId.get(v[i].id); if (!u.E.mods[`${c}-${q.dominio}`]) { if (!T.resta) { cobrar(u, REGRAS.treino, `Treino ${codigo(c)}, ${REGRAS.treinoLote} questões`, ate); T.resta = REGRAS.treinoLote; } T.resta--; }
  T.atual = { id: q.id, sem: idNovo() }; T.rec = [...T.rec, q.id].slice(-30); return { t: visaoT(T, q) };
}
const visaoT = (T, q) => ({ ...questaoAberta(q, T.atual.sem), dominio: q.dominio, curso: q.cert });
function responderT(u, { sel }) {
  const T = u.E.treino, q = T?.atual && porId.get(T.atual.id); if (!q) throw new Falha("Peça uma questão primeiro.", 409); sel = lerSel(q, sel); if (sel.length !== q.nCorretas) throw new Falha(`Marque ${q.nCorretas}.`);
  const sem = T.atual.sem, ok = acertou(q, sem, sel), nova = ok && !certo(u, q), xp = !ok ? 0 : nova ? (prog(u, q.cert).has(q.id) ? REGRAS.xpComPista : REGRAS.xpCerta) : REGRAS.xpRevisao; anotar(u, q, ok); if (ok) pontuar(u, xp); T.atual = null; T.feitas++;
  return { ok, xp, nova, retorno: conferirRetorno(u, q), q: [q.cert, q.id], c: { ...correcao(q, sem, sel), resolver: q.resolver, executar: q.executar, servs: (SERVICOS_POR_QUESTAO[q.id] || []).slice(0, 2).map((k) => SERVICOS[k][0]) } };
}

/* ---------- Laboratórios ---------- */
const labDe = (u, id) => { const l = LABS.find((x) => x.id === id); if (!l) throw new Falha("Laboratório não encontrado.", 404); if (!u.E.labs[id]) throw new Falha("Inicie o laboratório primeiro.", 403); return [l, u.E.labs[id]]; };
function iniciarLab(u, { id, ate }) { const l = LABS.find((x) => x.id === id); if (!l) throw new Falha("Laboratório não encontrado.", 404); if (!u.E.labs[id]) { cobrar(u, REGRAS.lab, `Laboratório ${l.nome}`, ate); u.E.labs[id] = { p: 0 }; } return {}; }
function dicaLab(u, { id }) { const [l, e] = labDe(u, id), s = l.passos[e.p]; if (!s) throw new Falha("Laboratório concluído."); const log = [["", e.ajuda ? "Comando: `" + s.c + "`" : "Dica: " + s.d]]; if (e.ajuda) e.usou = 1; e.ajuda = 1; return { log }; }
function comandoLab(u, { id, texto: t }) {
  const [l, e] = labDe(u, id), s = l.passos[e.p]; if (!s) throw new Falha("Laboratório concluído.");
  const n = texto(t, 500).replace(/\s+/g, " ").replace(/["']/g, ""); if (/^(ajuda|help)$/i.test(n)) return dicaLab(u, { id });
  const alvo = " " + n.replace(/(--[\w-]+)=/g, "$1 ") + " ", cli = s.c.split(" ")[0];
  if (!s.tem.every((x) => alvo.includes(x))) return { log: [["ruim", l.passos.slice(0, e.p).some((x) => x.tem.every((y) => alvo.includes(y))) ? "Esse passo já foi feito. Veja o próximo objetivo." : n.split(" ")[0] === cli ? "O comando não cumpre o objetivo atual. Confira a ação, os nomes e as opções, ou digite `ajuda`." : `Aqui funciona só a CLI deste laboratório: \`${cli}\`.`]] };
  const log = s.s ? [["", s.s]] : []; e.p++; e.ajuda = 0;
  if (e.p < l.passos.length) log.push(["bom", "Passo concluído."]);
  else { const xp = e.fim ? 0 : e.usou ? REGRAS.xpLab / 2 : REGRAS.xpLab; e.fim = true; if (xp) pontuar(u, xp); log.push(["bom", `Incidente resolvido.${xp ? ` +${xp} pontos.` : ""}`]); }
  return { log };
}
function reiniciarLab(u, { id }) { const [, e] = labDe(u, id); e.p = 0; e.ajuda = 0; e.usou = 0; return {}; }

/* ---------- Simulado: mesma quantidade de questões e mesmo tempo da prova oficial ---------- */
export function visaoSim(u) {
  const s = u.E.sim; if (!s) return null; if (!s.fim && Date.now() > s.ate + 3000) fecharSim(u);
  const qs = s.ids.map((id) => porId.get(id)), b = { v: s.v || 0, curso: s.curso, resta: Math.max(0, s.ate - Date.now()), fim: !!s.fim, n: qs.length };
  if (qs.some((q) => !q)) { u.E.sim = null; return null; } // questão retirada do banco
  return s.fim ? { ...b, ok: s.ok, dominios: CERTS[s.curso].dominios.map((d) => { const v = qs.map((q, i) => [q, i]).filter(([q]) => q.dominio === d.n); return [d.nome, v.filter(([q, i]) => acertou(q, s.id, s.r[i] || [])).length, v.length]; }), qs: qs.map((q, i) => correcao(q, s.id, s.r[i] || [])) } : { ...b, r: s.r, qs: qs.map((q) => questaoAberta(q, s.id)) };
}
function iniciarSim(u, { v, ate }) {
  const c = u.curso, ids = Number.isInteger(v) && VERSOES[c]?.[v - 1]; if (!ids || !curso(c).pronto) throw new Falha("Simulado indisponível."); if (u.E.sim && !u.E.sim.fim) throw new Falha("Você já tem um simulado aberto.", 409);
  cobrar(u, SIMULADO.preco, `Simulado ${v} ${codigo(c)}`, ate); u.E.sim = { id: idNovo(), v, curso: c, ids: misturar(ids), r: {}, ate: Date.now() + CERTS[c].minutos * 60000 }; return { sim: visaoSim(u) };
}
function marcarSim(u, { i, sel }) { const s = u.E.sim; if (!s || s.fim) throw new Falha("Não há simulado aberto.", 409); if (Date.now() > s.ate + 3000) { fecharSim(u); return { sim: visaoSim(u) }; } if (!Number.isInteger(i) || !s.ids[i]) throw new Falha("Questão inválida."); s.r[i] = lerSel(porId.get(s.ids[i]), sel); return {}; }
function fecharSim(u) { const s = u.E.sim; if (!s || s.fim) return; s.ok = s.ids.filter((id, i) => acertou(porId.get(id), s.id, s.r[i] || [])).length; s.fim = 1; u.E.sims.unshift({ t: Date.now(), c: s.curso, ok: s.ok, n: s.ids.length, v: s.v || 0 }); u.E.sims.length = Math.min(u.E.sims.length, 50); pontuar(u, SIMULADO.xp); s.ids.forEach((id, i) => { if (s.r[i]?.length) anotar(u, porId.get(id), acertou(porId.get(id), s.id, s.r[i])); }); }

/* ---------- Duelos: cada um joga na sua hora; quem joga depois vê o ritmo gravado do outro ---------- */
const lado = (d, id) => (d.a === id ? "a" : d.b === id ? "b" : null);
const lerD = (id) => { const d = sql("SELECT * FROM duelos WHERE id=?").get(String(id)); if (d) { d.qs = JSON.parse(d.qs); d.ra = d.ra && JSON.parse(d.ra); d.rb = d.rb && JSON.parse(d.rb); } return d; };
const gravarD = (d) => sql("UPDATE duelos SET ra=?,rb=?,status=?,venc=? WHERE id=?").run(d.ra && JSON.stringify(d.ra), d.rb && JSON.stringify(d.rb), d.status, d.venc, d.id);
const certasD = (r) => r.resp.filter((x) => x.ok).length;
const PRAZO = REGRAS.minutosDuelo * 60000;
function encerrarLado(d, l) {
  const r = d["r" + l]; if (r.fim) return; r.fim = Math.min(Date.now() - r.ini, PRAZO);
  if (d.b && l === "a") d.status = "b";
  else { const x = certasD(d.ra), y = certasD(d.rb); d.venc = x > y || (x === y && d.ra.fim <= d.rb.fim) ? "a" : "b"; d.status = "fim";
    const [g, p] = d.b ? [REGRAS.xpVitoria, REGRAS.xpDerrota] : [REGRAS.xpTreinoVitoria, REGRAS.xpTreinoDerrota]; pontuar(pegar(d.a), d.venc === "a" ? g : p); if (d.b) pontuar(pegar(d.b), d.venc === "b" ? g : p); }
  gravarD(d);
}
export function visaoD(d, uid) {
  const l = lado(d, uid); if (!l) throw new Falha("Duelo não encontrado.", 404); const eu = d["r" + l], o = d[l === "a" ? "rb" : "ra"], rival = d.b ? sql("SELECT nome,visivel FROM usuarios WHERE id=?").get(l === "a" ? d.b : d.a) : { nome: "Robô de treino", visivel: 1 };
  const tempos = (r) => (r?.resp || []).filter((x) => x.ok).map((x) => x.t), qs = d.qs.map((id) => porId.get(id)), acabei = !!eu?.fim, mostra = l === "b" || !d.b || d.status === "fim";
  return { id: d.id, rival: rival.visivel ? rival.nome : "Anônimo", treino: !d.b, status: d.status, comecou: !!eu, passou: eu ? Date.now() - eu.ini : 0, n: qs.length, i: eu?.resp.length || 0, ult: eu?.resp.at(-1)?.ok ?? null, meus: tempos(eu), dele: mostra && eu ? tempos(o) : [], acabei, venci: d.status === "fim" ? d.venc === l : null, empate: d.status === "fim" && certasD(d.ra) === certasD(d.rb),
    q: eu && !acabei ? questaoAberta(qs[eu.resp.length], d.id) : null, correcoes: acabei ? qs.map((q, i) => correcao(q, d.id, eu.resp[i]?.s || [])) : null };
}
function desafiar(u, { pub, ate }) {
  if (!u.ativo) throw new Falha("Comece uma certificação primeiro."); const h = dia(); let rival = null;
  if (pub) {
    const r = sql("SELECT id FROM usuarios WHERE pub=? AND ativo=1 AND bloqueado=0 AND visivel=1").get(String(pub)); rival = r && pegar(r.id); if (!rival || rival.id === u.id || bloqueio(u.id, rival.id)) throw new Falha("Rival indisponível.");
    if (rival.curso !== u.curso) throw new Falha(`${rival.nome} estuda para ${codigo(rival.curso)}. Só dá para duelar com quem estuda para a mesma prova.`);
    if (sql("SELECT 1 FROM duelos WHERE ((a=?1 AND b=?2) OR (a=?2 AND b=?1)) AND (status IN ('a','b','bj') OR criado>?3)").get(u.id, rival.id, Date.now() - 864e5)) throw new Falha("Vocês já têm um duelo aberto ou jogado nas últimas 24 horas.");
  } else if (sql("SELECT 1 FROM duelos WHERE a=? AND b IS NULL AND status='a'").get(u.id)) throw new Falha("Termine o treino que está aberto.", 409);
  if (u.E.du.d !== h) u.E.du = { d: h, n: 0 }; if (u.E.du.n >= REGRAS.dueloGratis) cobrar(u, REGRAS.duelo, "Duelo na arena", ate); u.E.du.n++;
  const qs = misturar(modulos(u.curso).flatMap((m) => { const v = m.qs.filter((q) => q.nCorretas === 1); return u.E.mods[m.id] && (!rival || rival.E.mods[m.id]) ? v : v.slice(0, 2); })).slice(0, REGRAS.questoesDuelo).map((q) => q.id);
  let rb = null; if (!rival) { let t = 0; const resp = qs.map(() => ({ s: [], t: (t += Math.round((30 + Math.random() * 45) * 1000)), ok: Math.random() < .6 })); rb = { ini: 0, resp, fim: t }; }
  const d = { id: idNovo(), ra: { ini: Date.now(), resp: [] } }; sql("INSERT INTO duelos(id,a,b,curso,qs,ra,rb,status,criado) VALUES(?,?,?,?,?,?,?,'a',?)").run(d.id, u.id, rival && rival.id, u.curso, JSON.stringify(qs), JSON.stringify(d.ra), rb && JSON.stringify(rb), Date.now());
  return { id: d.id };
}
const meuD = (u, id) => { const d = lerD(id), l = d && lado(d, u.id); if (!l) throw new Falha("Duelo não encontrado.", 404); return [d, l]; };
function aceitar(u, { id }) { const [d, l] = meuD(u, id); if (l === "b" && d.status === "b") { d.rb = { ini: Date.now(), resp: [] }; d.status = "bj"; gravarD(d); } return { d: visaoD(d, u.id) }; }
function responderD(u, { id, i, sel }) {
  const [d, l] = meuD(u, id), r = d["r" + l]; if (!r || r.fim) throw new Falha("Este duelo já terminou para você.", 409); const t = Date.now() - r.ini;
  if (t > PRAZO) encerrarLado(d, l); else { if (i !== r.resp.length) throw new Falha("Questão já respondida.", 409); const q = porId.get(d.qs[r.resp.length]), s = lerSel(q, sel); r.resp.push({ s, t, ok: acertou(q, d.id, s) }); if (r.resp.length >= d.qs.length) encerrarLado(d, l); else gravarD(d); }
  return { d: visaoD(d, u.id) };
}
export const verDuelo = (u, id) => visaoD(meuD(u, id)[0], u.id);
export function varrer() { // encerra quem abandonou e expira convites antigos
  for (const { id } of sql("SELECT id FROM duelos WHERE status IN ('a','bj')").all()) { const d = lerD(id), l = d.status === "a" ? "a" : "b"; if (Date.now() - d["r" + l].ini > PRAZO + 5000) encerrarLado(d, l); }
  sql("UPDATE duelos SET status='exp' WHERE status='b' AND criado<?").run(Date.now() - REGRAS.diasDuelo * 864e5); sql("DELETE FROM sessoes WHERE expira<?").run(Date.now());
}

/* ---------- Tutor: busca nas fichas de serviços ---------- */
const plano = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), lim = (s) => s.replace(/`/g, "");
const VAZIAS = new Set("qual quais que para com uma uns como entre diferenca serve servico servicos aws azure amazon google cloud sobre isso esse essa explique faz fazer the quando usar uso mais dos das por funciona me fale do da de em os as um no na ou vs versus".split(" "));
function tutor(u, { p, ate }) {
  p = texto(p, 200); if (!p) throw new Falha("Escreva uma pergunta."); const h = dia(); if (u.E.ia.d !== h) u.E.ia = { d: h, n: 0 };
  const ts = plano(p).split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !VAZIAS.has(t));
  const r = Object.entries(SERVICOS).map(([k, f]) => { const nome = plano(f[0]).split(/[^a-z0-9]+/).concat(k), corpo = plano(f.flat().join(" ")); return [f, ts.reduce((s, t) => s + (nome.includes(t) ? 10 : t.length > 3 && corpo.includes(t) ? 1 : 0), 0)]; }).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  if (!r.length) return { r: "Não encontrei isso no material, então a pergunta não foi contada. Tente o nome do serviço, como Lambda, Azure Policy ou Cloud Run." };
  if (u.E.ia.n >= REGRAS.tutorGratis) cobrar(u, REGRAS.tutor, "Pergunta ao tutor", ate); u.E.ia.n++;
  const fortes = r.filter((x) => x[1] >= 10).map((x) => x[0]);
  if (/diferenca|versus|\bvs\b| ou /.test(plano(p)) && fortes.length > 1) return { r: fortes.slice(0, 2).map((f) => `${f[0]}: ${lim(f[1])}\nUse para: ${lim(f[3])}`).join("\n\n") + `\n\n${lim(fortes[0][4])}` };
  const f = fortes[0] || r[0][0]; return { r: `${f[0]}: ${lim(f[1])}\n\nO que faz:\n${f[2].map((x) => "• " + lim(x)).join("\n")}\n\n${lim(f[4])}` };
}

/* ---------- Cidade, liga e perfis públicos ---------- */
const certsTodos = () => { const m = new Map(); for (const { usuario, curso: c } of sql("SELECT usuario,curso FROM certificados WHERE status='ok' ORDER BY id").all()) { if (!m.has(usuario)) m.set(usuario, []); m.get(usuario).push({ id: c, codigo: codigo(c), nuvem: curso(c).nuvem }); } return m; };
const publico = (u, cs, uid) => { const eu = u.id === uid, v = u.visivel || eu, c = (v && cs.get(u.id)) || []; return { id: v ? u.pub : null, nome: eu ? "Você" : v ? u.nome : "Anônimo", eu, pontos: u.xp, curso: u.curso, codigo: codigo(u.curso), certs: c, cor: v ? u.cor : -1, topo: v ? u.topo : "caixa", veic: c.length ? u.veic : "" }; };
export function cidade(uid) {
  const cs = certsTodos(), total = sql("SELECT COUNT(*) n FROM usuarios WHERE ativo=1 AND bloqueado=0").get().n, l = sql("SELECT * FROM usuarios WHERE ativo=1 AND bloqueado=0 ORDER BY xp DESC,id LIMIT 300").all();
  if (uid && !l.some((u) => u.id === uid)) { const e = sql("SELECT * FROM usuarios WHERE id=? AND ativo=1").get(uid); if (e) l.push(e); }
  const fic = personagens(); // os personagens também contam como moradores
  return { total: total + fic.length, gente: [...l.map((u) => publico(u, cs, uid)), ...fic] };
}
export function liga(uid) { // o líder e os cinco mais próximos de você
  const cs = certsTodos(), l = sql("SELECT id,pub,nome,visivel,xp,curso,cor,topo,veic FROM usuarios WHERE ativo=1 AND bloqueado=0 ORDER BY xp DESC,id").all(), p = l.findIndex((u) => u.id === uid), ini = Math.max(1, Math.min(p - 2, l.length - 5));
  const d = sql("SELECT id FROM duelos WHERE (a=?1 OR b=?1) AND status<>'exp' ORDER BY criado DESC LIMIT 12").all(uid).map(({ id }) => { const x = lerD(id), v = visaoD(x, uid); return { id, rival: v.rival, treino: v.treino, meu: v.acabei ? v.meus.length : null, dele: x.status === "fim" ? v.dele.length : null, venci: v.venci, estado: x.status === "fim" ? "fim" : v.acabei ? "espera" : v.comecou ? "jogando" : "convite" }; });
  return { total: l.length, jogs: l.map((u, i) => ({ u, i })).filter(({ i }) => i === 0 || (i >= ini && i < ini + 5)).map(({ u, i }) => ({ ...publico(u, cs, uid), pos: i + 1 })), duelos: d };
}
// O perfil profissional é público e aberto a todos; contatos só existem para certificados e só aparecem para quem está logado.
const PRO = { titulo: "", cidade: "", bio: "", aberto: [], habilidades: [], experiencias: [], formacao: [] }, proDe = (p) => Object.fromEntries(Object.keys(PRO).map((k) => [k, p[k] ?? PRO[k]]));
export function perfilPublico(pub, uid) {
  const f = personagem(String(pub)); if (f) return f;
  const u = sql("SELECT * FROM usuarios WHERE pub=? AND ativo=1 AND bloqueado=0").get(String(pub)); if (!u || (!u.visivel && u.id !== uid)) throw new Falha("Perfil não encontrado.", 404);
  const certs = certsDe(u.id), P = JSON.parse(u.perfil), p = certs.length ? P : {}, tem = !!(p.linkedin || p.instagram || p.email);
  return { id: u.pub, nome: u.nome, eu: u.id === uid, pontos: u.xp, codigo: codigo(u.curso), certs, ...proDe(P), nivel: Math.floor(Math.sqrt(u.xp / 40)) + 1, certificacoes: sql("SELECT curso,data FROM certificados WHERE usuario=? AND status='ok' ORDER BY data DESC").all(u.id).map((c) => ({ codigo: codigo(c.curso), nome: CERTS[c.curso].nome, nuvem: curso(c.curso).nuvem, data: c.data.slice(0, 7) })), contatos: uid ? { linkedin: p.linkedin || "", instagram: p.instagram || "", email: p.email || "" } : null, temContatos: tem, relacao: relacao(uid, u.id), recados: recadosDe(u.id) };
}
function preferencias(u, b) {
  if (b.curso !== undefined) { if (!temCert(b.curso)) throw new Falha("Certificação indisponível."); if (u.E.sim && !u.E.sim.fim) throw new Falha("Termine o simulado aberto antes de trocar de curso."); u.curso = b.curso; }
  if (b.modelo !== undefined) { if (!MODELOS.some((m) => m.id === b.modelo)) throw new Falha("Modelo inválido."); u.E.modelo = b.modelo; }
  if (b.veic !== undefined) { if (!VEICULOS.includes(b.veic)) throw new Falha("Veículo inválido."); u.veic = b.veic; }
  if (b.topo !== undefined) { if (!TOPOS.includes(b.topo)) throw new Falha("Topo inválido."); u.topo = b.topo; }
  if (b.cor !== undefined) { if (!Number.isInteger(b.cor) || b.cor < 0 || b.cor >= CORES) throw new Falha("Cor inválida."); u.cor = b.cor; }
  if (b.visivel !== undefined) u.visivel = b.visivel ? 1 : 0; if (b.nome !== undefined) u.nome = lerNome(b.nome); return {};
}
function salvarPerfil(u, b) {
  if (!certsDe(u.id).length) throw new Falha("O perfil com contatos é exclusivo de quem confirmou uma certificação.", 403);
  let li = texto(b.linkedin, 200).replace(/^.*linkedin\.com\/in\//i, "").replace(/[/?#].*$/, ""); try { li = decodeURIComponent(li); } catch {}
  const ig = texto(b.instagram, 200).replace(/^.*instagram\.com\//i, "").replace(/^@/, "").replace(/[/?#].*$/, ""), em = texto(b.email, 120);
  if (li && !/^[\p{L}\p{N}-]{3,100}$/u.test(li)) throw new Falha("Confira o LinkedIn: use o link do perfil ou só o usuário.", 400, "linkedin");
  if (ig && !/^[\w.]{1,30}$/.test(ig)) throw new Falha("Confira o Instagram: use só o usuário.", 400, "instagram");
  if (em && !/^[^\s@<>?&]+@[^\s@<>?&]+\.[^\s@<>?&]+$/.test(em)) throw new Falha("Confira o e-mail.", 400, "email");
  u.P = { ...u.P, linkedin: li, instagram: ig, email: em }; return {};
}
const lista = (v, max) => { if (v === undefined) return []; if (!Array.isArray(v) || v.length > max) throw new Falha(`Use até ${max} itens por lista.`); return v; }, linhaU = (s, max) => texto(s, max).replace(/\s+/g, " ");
function lerAno(a, nome) { if (a === "" || a === null || a === undefined) return null; const n = Number(a), h = new Date().getFullYear(); if (!Number.isInteger(n) || n < 1950 || n > h + 8) throw new Falha(`Confira o ano de ${nome}.`); return n; }
function salvarPro(u, b) {
  const experiencias = lista(b.experiencias, 10).map((x) => { const e = { cargo: linhaU(x?.cargo, 80), empresa: linhaU(x?.empresa, 80), ini: lerAno(x?.ini, "início"), fim: lerAno(x?.fim, "saída"), texto: texto(x?.texto, 400) }; if (!e.cargo || !e.ini) throw new Falha("Em cada experiência, informe o cargo e o ano de início."); if (e.fim && e.fim < e.ini) throw new Falha("Em uma experiência, o ano de saída vem antes do início."); return e; }).sort((x, y) => (y.fim ?? 9999) - (x.fim ?? 9999) || y.ini - x.ini);
  const formacao = lista(b.formacao, 6).map((x) => { const f = { curso: linhaU(x?.curso, 100), escola: linhaU(x?.escola, 80), ano: lerAno(x?.ano, "conclusão") }; if (!f.curso) throw new Falha("Em cada formação, informe o curso."); return f; }).sort((x, y) => (y.ano ?? 9999) - (x.ano ?? 9999));
  const vistos = new Set(), habilidades = lista(b.habilidades, 15).map((h) => linhaU(h, 30)).filter((h) => h && !vistos.has(h.toLowerCase()) && vistos.add(h.toLowerCase()));
  u.P = { ...u.P, titulo: linhaU(b.titulo, 100), cidade: linhaU(b.cidade, 60), bio: texto(b.bio, 600), aberto: ["trabalho", "ajudar"].filter((k) => lista(b.aberto, 2).includes(k)), habilidades, experiencias, formacao }; return {};
}
function pedirCert(u, { id, data, cod }) {
  if (!CURSOS.some((c) => c.id === id)) throw new Falha("Certificação inválida."); if (!/^\d{4}-\d\d-\d\d$/.test(data) || isNaN(Date.parse(data)) || data > dia() || data < "2010-01-01") throw new Falha("Informe a data em que você fez a prova.");
  cod = texto(cod, 200); if (cod.length < 6) throw new Falha("Informe o código ou link de verificação."); const x = sql("SELECT status FROM certificados WHERE usuario=? AND curso=?").get(u.id, id); if (x && x.status !== "recusado") throw new Falha("Esta certificação já foi enviada.", 409);
  sql("INSERT INTO certificados(usuario,curso,data,codigo,status,criado) VALUES(?,?,?,?,'pendente',?) ON CONFLICT(usuario,curso) DO UPDATE SET data=excluded.data,codigo=excluded.codigo,status='pendente',motivo='',criado=excluded.criado").run(u.id, id, data, cod, Date.now()); return {};
}
const cancelarCert = (u, { id }) => { sql("DELETE FROM certificados WHERE usuario=? AND curso=? AND status<>'ok'").run(u.id, String(id)); return {}; };
function denunciar(u, { id, motivo, conversa }) {
  const a = sql("SELECT id FROM usuarios WHERE pub=?").get(String(id)), m = texto(motivo, 300); if (!a || a.id === u.id) throw new Falha("Perfil não encontrado."); if (m.length < 5) throw new Falha("Conte em poucas palavras o que aconteceu.");
  if (sql("SELECT COUNT(*) n FROM denuncias WHERE autor=? AND criado>?").get(u.id, Date.now() - 864e5).n >= 5) throw new Falha("Limite diário de denúncias atingido.", 429); sql("INSERT INTO denuncias(autor,alvo,motivo,criado,prova) VALUES(?,?,?,?,?)").run(u.id, a.id, m, Date.now(), conversa === true ? trecho(u, a.id) : ""); return {};
}

export const ACOES = { "diagnostico": abrirDiag, "comecar": entrar, "modulo": liberar, "pista": pista, "responder": responder, "treino/proxima": treinar, "treino/responder": responderT, "lab/iniciar": iniciarLab, "lab/comando": comandoLab, "lab/dica": dicaLab, "lab/reiniciar": reiniciarLab,
  "simulado/iniciar": iniciarSim, "simulado/marcar": marcarSim, "simulado/entregar": (u) => { fecharSim(u); return { sim: visaoSim(u) }; }, "simulado/fechar": (u) => { if (u.E.sim?.fim) u.E.sim = null; return {}; },
  "duelo/desafiar": desafiar, "duelo/aceitar": aceitar, "duelo/responder": responderD, "tutor": tutor, "preferencias": preferencias, "perfil": salvarPerfil, "perfil/profissional": salvarPro, "certificado": pedirCert, "certificado/cancelar": cancelarCert, "denunciar": denunciar, ...REDE };

/* ---------- Administração ---------- */
export const painel = () => ({
  numeros: { alunos: sql("SELECT COUNT(*) n FROM usuarios").get().n, pagos: sql("SELECT COUNT(*) n, COALESCE(SUM(centavos),0) c FROM pedidos WHERE status='pago'").get() },
  certs: sql("SELECT c.id,c.curso,c.data,c.codigo,c.criado,u.nome,u.email,(SELECT COUNT(*) FROM certificados x WHERE x.codigo=c.codigo AND x.id<>c.id) repetido FROM certificados c JOIN usuarios u ON u.id=c.usuario WHERE c.status='pendente' ORDER BY c.criado").all().map((c) => ({ ...c, curso: codigo(c.curso) })),
  denuncias: sql("SELECT d.id,d.motivo,d.prova,d.criado,u.nome,u.email,u.pub,u.perfil FROM denuncias d JOIN usuarios u ON u.id=d.alvo WHERE d.aberta=1 ORDER BY d.criado").all().map((d) => ({ ...d, perfil: undefined, bio: ((p) => [p.titulo, p.cidade, p.bio, ...p.habilidades, ...p.experiencias.flatMap((e) => [e.cargo, e.empresa, e.texto]), ...p.formacao.flatMap((f) => [f.curso, f.escola])].filter(Boolean).join("\n"))(proDe(JSON.parse(d.perfil))) })),
  usuarios: sql("SELECT pub,nome,email,papel,bloqueado,xp,criado,(SELECT COALESCE(SUM(v),0) FROM extrato e WHERE e.usuario=u.id) saldo FROM usuarios u ORDER BY id DESC LIMIT 200").all(),
  pedidos: sql("SELECT p.id,p.creditos,p.centavos,p.status,p.criado,u.email FROM pedidos p LEFT JOIN usuarios u ON u.id=p.usuario ORDER BY p.criado DESC LIMIT 50").all() });
const alvo = (pub) => { const r = sql("SELECT id FROM usuarios WHERE pub=?").get(String(pub)); if (!r) throw new Falha("Usuário não encontrado.", 404); return pegar(r.id); };
export const ADMIN = {
  certificado(a, { id, ok, motivo }) {
    const c = sql("SELECT * FROM certificados WHERE id=? AND status='pendente'").get(Number(id)); if (!c) throw new Falha("Pedido já decidido.", 409); if (!ok && texto(motivo, 200).length < 3) throw new Falha("Explique o motivo da recusa.");
    sql("UPDATE certificados SET status=?,motivo=? WHERE id=?").run(ok ? "ok" : "recusado", ok ? "" : texto(motivo, 200), c.id);
    if (ok && lancar(c.usuario, REGRAS.creditosCert, `Prêmio pela certificação ${codigo(c.curso)}`, `cert:${c.usuario}:${c.curso}`)) pegar(c.usuario).xp += REGRAS.xpCert; return `certificado ${c.id} ${ok ? "aprovado" : "recusado"}`;
  },
  creditos(a, { pub, v, motivo }) { podeMexer(a, pub); const u = alvo(pub), m = texto(motivo, 100); if (!Number.isInteger(v) || !v || Math.abs(v) > 5000) throw new Falha("Informe um número inteiro de créditos."); if (m.length < 3) throw new Falha("Informe o motivo."); if (saldo(u.id) + v < 0) throw new Falha("O saldo ficaria negativo."); lancar(u.id, v, `Ajuste: ${m}`); return `creditos ${v} para ${u.pub}: ${m}`; },
  bloquear(a, { pub, sim }) { podeMexer(a, pub); const u = alvo(pub); if (u.id === a.id) throw new Falha("Você não pode bloquear a própria conta."); sql("UPDATE usuarios SET bloqueado=? WHERE id=?").run(sim ? 1 : 0, u.id); if (sim) sql("DELETE FROM sessoes WHERE usuario=?").run(u.id); return `${sim ? "bloqueou" : "desbloqueou"} ${u.pub}`; },
  denuncia(a, { id }) { sql("UPDATE denuncias SET aberta=0 WHERE id=?").run(Number(id)); return `encerrou denuncia ${Number(id)}`; },
  "limpar-perfil"(a, { pub }) { podeMexer(a, pub); const u = alvo(pub); u.P = {}; sql("DELETE FROM recados WHERE de=?1 OR para=?1").run(u.id); return `limpou perfil ${u.pub}`; }
};
