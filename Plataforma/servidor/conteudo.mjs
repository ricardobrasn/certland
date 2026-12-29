// Banco de conteúdo (privado/conteudo.db): provas e questões. É refeito sozinho quando algum arquivo de conteudo/ muda.
// Provas:   conteudo/provas/*.json    [{ id, codigo, nome, fornecedor, nivel, questoes, minutos, corte, fonte, conferido, dominios: [{ nome, peso }] }]
// Questões: conteudo/questoes/<prova>/*.json  [{ dominio, tarefa?, enunciado, nCorretas, alternativas: [[texto, comentário], ...], resolver, executar: [], uso? }]
//           As alternativas corretas vêm primeiro; o site embaralha. uso "simulado" reserva a questão para os simulados.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative } from "node:path";
import vm from "node:vm";

const VERSAO = "2";
export const FORNECEDORES = { aws: ["AWS", "#f58a2c"], azure: ["Microsoft", "#2f7de1"], google: ["Google Cloud", "#1fa463"], hashicorp: ["HashiCorp", "#7b42bc"], cncf: ["CNCF", "#326ce5"], databricks: ["Databricks", "#e8452c"], snowflake: ["Snowflake", "#29a9dc"],
  comptia: ["CompTIA", "#c8202f"], cisco: ["Cisco", "#0d8bb8"], isc2: ["ISC2", "#2f7d4f"], isaca: ["ISACA", "#1d5fa8"], oracle: ["Oracle", "#b8412b"], pmi: ["PMI", "#6a3fa0"], peoplecert: ["PeopleCert", "#3f3d8f"], scrumorg: ["Scrum.org", "#1a7f8e"], vmware: ["VMware", "#5f8f1f"] };
const sha = (s) => createHash("sha256").update(s).digest("hex"), norma = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " ").trim();
const lista = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lista(join(d, e.name)) : [join(d, e.name)])) : []).sort();

export function validar(q, prova) {
  const e = [], t = (s) => typeof s === "string" && s.trim().length > 0;
  if (!prova) return ["prova desconhecida"]; if (!prova.dominios.some((d) => d.n === q.dominio)) e.push("domínio inexistente"); if (!t(q.enunciado) || q.enunciado.length < 30) e.push("enunciado curto");
  if (!Array.isArray(q.alternativas) || q.alternativas.length < 4 || q.alternativas.length > 6 || q.alternativas.some((a) => !Array.isArray(a) || !t(a[0]) || !t(a[1]))) e.push("alternativas incompletas"); else if (new Set(q.alternativas.map((a) => norma(a[0]) || a[0])).size !== q.alternativas.length) e.push("alternativas repetidas");
  if (!Number.isInteger(q.nCorretas) || q.nCorretas < 1 || q.nCorretas > 3 || q.nCorretas >= (q.alternativas?.length || 0)) e.push("nCorretas inválido"); if (!t(q.resolver)) e.push("sem resolver"); if (!Array.isArray(q.executar) || !q.executar.every(t)) e.push("executar inválido"); if (q.uso && !["estudo", "simulado"].includes(q.uso)) e.push("uso inválido");
  if (q.tarefa && prova.dominios.find((d) => d.n === q.dominio)?.tarefas.every((x) => x[0] !== q.tarefa)) e.push("tarefa inexistente"); return e;
}

export function carregar(raiz, privado) {
  const dir = join(raiz, "conteudo"), ctx = vm.createContext({}); ctx.window = ctx;
  const js = ["certificacoes.js", ...readdirSync(dir).filter((f) => /^(dop|sap)-.*\.js$/.test(f)).sort(), "servicos.js", "conteudo.js"]; for (const f of js) vm.runInContext(readFileSync(join(dir, f), "utf8"), ctx, { filename: f });
  // Provas: o JSON traz os números oficiais; provas antigas mantêm a divisão em tarefas quando os domínios batem.
  const CERTS = {}, CURSOS = [], velhas = JSON.parse(JSON.stringify(ctx.CERTS));
  for (const f of lista(join(dir, "provas")).filter((f) => f.endsWith(".json"))) for (const p of JSON.parse(readFileSync(f, "utf8"))) {
    if (!/^[a-z0-9]{2,20}$/.test(p.id) || CERTS[p.id] || !FORNECEDORES[p.fornecedor] || !(p.questoes > 0) || !(p.minutos > 0) || p.dominios.reduce((s, d) => s + d.peso, 0) !== 100) { console.error("Prova recusada:", f, p.id); continue; }
    const v = velhas[p.id], igual = v && v.dominios.length === p.dominios.length;
    CERTS[p.id] = { nome: p.nome, codigo: p.codigo, questoes: p.questoes, minutos: p.minutos, corte: p.corte || "", nota: p.questoes_nota || "", fonte: p.fonte || "", conferido: !!p.conferido, dominios: igual ? v.dominios.map((d, i) => ({ ...d, peso: p.dominios[i].peso })) : p.dominios.map((d, i) => ({ n: i + 1, nome: d.nome, peso: d.peso, tarefas: d.tarefas || [[`${i + 1}.1`, d.nome, []]] })) };
    CURSOS.push({ id: p.id, nuvem: p.fornecedor, nivel: p.nivel });
  }
  for (const c of ctx.CURSOS) if (velhas[c.id] && !CERTS[c.id]) { CERTS[c.id] = { questoes: 50, minutos: 120, corte: "", nota: "", fonte: "", conferido: false, ...velhas[c.id] }; CURSOS.push(c); }
  // Questões
  const arqs = [...js.map((f) => join(dir, f)), ...lista(join(dir, "provas")), ...lista(join(dir, "questoes"))], marca = VERSAO + sha(arqs.map((f) => { const s = statSync(f); return relative(dir, f) + s.size + s.mtimeMs; }).join("|"));
  const db = new DatabaseSync(join(privado, "conteudo.db")); db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=4000; CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT)");
  if (db.prepare("SELECT v FROM meta WHERE k='marca'").get()?.v !== marca) {
    const vistos = new Set(), recusadas = [];
    db.exec("BEGIN IMMEDIATE; DROP TABLE IF EXISTS questoes; CREATE TABLE questoes(id TEXT PRIMARY KEY, cert TEXT NOT NULL, dominio INTEGER NOT NULL, tarefa TEXT NOT NULL, n INTEGER NOT NULL, uso TEXT NOT NULL, corpo TEXT NOT NULL) WITHOUT ROWID");
    const ins = db.prepare("INSERT OR IGNORE INTO questoes VALUES(?,?,?,?,?,?,?)");
    const por = (q, cert, id, origem) => { const e = validar(q, CERTS[cert]), k = cert + norma(q.enunciado || ""); if (!e.length && vistos.has(k)) e.push("enunciado repetido"); if (e.length) { recusadas.push(`${origem} ${id}: ${e.join(", ")}`); return; } vistos.add(k);
      if (!ins.run(id, cert, q.dominio, q.tarefa || CERTS[cert].dominios.find((d) => d.n === q.dominio).tarefas[0][0], q.nCorretas, q.uso || "ambos", JSON.stringify([q.enunciado, q.alternativas, q.resolver, q.executar])).changes) recusadas.push(`${origem} ${id}: id repetido`); };
    for (const q of ctx.QUESTOES) por(q, q.cert, q.id, "js");
    for (const f of lista(join(dir, "questoes")).filter((f) => f.endsWith(".json"))) { const cert = relative(join(dir, "questoes"), f).split(/[\\/]/)[0]; let v; try { v = JSON.parse(readFileSync(f, "utf8")); } catch (e) { recusadas.push(`${f}: JSON inválido`); continue; } for (const q of v) por(q, cert, q.id || `${cert}-${sha(norma(q.enunciado || "")).slice(0, 10)}`, relative(dir, f)); }
    db.prepare("INSERT OR REPLACE INTO meta VALUES('marca',?)").run(marca); db.prepare("INSERT OR REPLACE INTO meta VALUES('recusadas',?)").run(JSON.stringify(recusadas)); db.exec("COMMIT"); if (recusadas.length) console.error(`${recusadas.length} questões recusadas:\n` + recusadas.slice(0, 20).join("\n"));
  }
  const RESUMO = db.prepare("SELECT id,cert,dominio,tarefa,n nCorretas,uso FROM questoes ORDER BY cert,dominio,id").all().map((q) => ({ ...q })), ler = db.prepare("SELECT * FROM questoes WHERE id=?"), cache = new Map();
  const porId = { get(id) { let q = cache.get(id); if (q) return q; const r = ler.get(String(id)); if (!r) return undefined; const [enunciado, alternativas, resolver, executar] = JSON.parse(r.corpo); q = { id: r.id, cert: r.cert, dominio: r.dominio, tarefa: r.tarefa, nCorretas: r.n, enunciado, alternativas, resolver, executar }; if (cache.size > 4000) cache.clear(); cache.set(id, q); return q; } };
  return { CERTS, CURSOS, RESUMO, porId, recusadas: JSON.parse(db.prepare("SELECT v FROM meta WHERE k='recusadas'").get()?.v || "[]"), SERVICOS: ctx.SERVICOS, SERVICOS_POR_QUESTAO: ctx.SERVICOS_POR_QUESTAO, LABS: ctx.LABS, MODELOS: ctx.MODELOS };
}
