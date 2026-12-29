// Banco, conteúdo e utilitários compartilhados.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { randomBytes, createHmac, createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { carregar, FORNECEDORES } from "./conteudo.mjs";

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
export const PRIVADO = process.env.CUMULO_PRIVADO || join(RAIZ, "privado");
mkdirSync(PRIVADO, { recursive: true });

const arqEnv = join(PRIVADO, "config.env");
if (!existsSync(arqEnv)) writeFileSync(arqEnv, `# Configuração da Certland. Não compartilhe este arquivo.
# Reinicie o servidor depois de alterar.

# Stripe: painel > Desenvolvedores > Chaves de API (comece com a chave de teste, sk_test_...)
STRIPE_SECRET_KEY=
# Stripe: segredo do webhook (whsec_...) apontando para https://SEU-ENDERECO/api/stripe/webhook
STRIPE_WEBHOOK_SECRET=

# Entrar com Google: ID e chave secreta do cliente OAuth. Retorno autorizado: https://SEU-ENDERECO/api/google/volta
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Endereço fixo do site, se houver (ex.: https://certland.seudominio.com.br). Vazio: usa o endereço do acesso.
URL_PUBLICA=

# Aparecem na política de privacidade
RESPONSAVEL=
CONTATO=
`);
process.loadEnvFile(arqEnv);

const arqSeg = join(PRIVADO, "segredo.bin");
if (!existsSync(arqSeg)) writeFileSync(arqSeg, randomBytes(32));
const SEGREDO = readFileSync(arqSeg);

export class Falha extends Error { constructor(msg, status = 400, codigo = "") { super(msg); this.status = status; this.codigo = codigo; } }
export const idNovo = (n = 9) => randomBytes(n).toString("base64url");
export const dia = (t = Date.now()) => new Date(t).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

/* ---------- Regras (créditos, pontos e preços) ---------- */
export const REGRAS = { bonus: 40, lab: 8, treino: 1, treinoLote: 10, questoesAula: 12, tutor: 1, tutorGratis: 3, descontoDiag: 0.5, retorno: 0.2, metaRetorno: 0.8,
  xpCerta: 10, xpComPista: 5, xpRevisao: 2, xpLab: 50, xpSimulado: 30, xpVitoria: 40, xpDerrota: 10, xpTreinoVitoria: 10, xpTreinoDerrota: 3,
  dueloGratis: 3, duelo: 2, minutosDuelo: 10, questoesDuelo: 5, diasDuelo: 7, xpCert: 200, creditosCert: 50 };
// O simulado copia a prova oficial em número de questões e tempo. Com pelo menos `minimo` questões, o curso fica disponível.
export const SIMULADO = { preco: 40, xp: 150, versoes: 5, minimo: 60 };
export const PACOTES = [{ c: 100, r: 29, d: "Um curso completo" }, { c: 300, r: 79, d: "Três cursos, ou um com muitos laboratórios e simulados" }, { c: 800, r: 179, d: "Para quem vai atrás de várias certificações" }];
export const VEICULOS = ["carro", "dirigivel", "balao"], TOPOS = ["piramide", "caixa", "antena", "jardim"], CORES = 6;

/* ---------- Conteúdo: carregado só no servidor ---------- */
export const { CERTS, CURSOS, RESUMO, porId, recusadas, SERVICOS, SERVICOS_POR_QUESTAO, LABS, MODELOS } = carregar(RAIZ, PRIVADO);
export const sha = (s) => createHash("sha256").update(s).digest("hex");
export const NUVENS = Object.fromEntries(Object.entries(FORNECEDORES).map(([k, v]) => [k, v[0]])), CORES_F = Object.fromEntries(Object.entries(FORNECEDORES).map(([k, v]) => [k, v[1]]));
export const curso = (id) => CURSOS.find((c) => c.id === id);
export const codigo = (id) => CERTS[id]?.codigo;
const estudo = new Map(Object.keys(CERTS).map((c) => [c, []])); for (const q of RESUMO) if (q.uso !== "simulado") estudo.get(q.cert)?.push(q);
export const qsDe = (c, f) => (f ? estudo.get(c).filter(f) : estudo.get(c));
const mods = new Map(Object.keys(CERTS).map((c) => [c, CERTS[c].dominios.map((d) => ({ n: d.n, nome: d.nome, peso: d.peso, id: `${c}-${d.n}`, qs: qsDe(c, (q) => q.dominio === d.n) }))]));
export const modulos = (c) => mods.get(c);
export const modulo = (id) => { const c = String(id).split("-")[0]; return Object.hasOwn(CERTS, c) ? modulos(c).find((m) => m.id === id) : undefined; };

/* Versões do simulado: divididas pelo peso dos domínios e sem repetir questão enquanto o banco permitir. */
const partes = (c) => { const { questoes: n, dominios } = CERTS[c], v = dominios.map((d) => [d.n, (n * d.peso) / 100]), r = new Map(v.map(([k, x]) => [k, Math.floor(x)])); let f = n - [...r.values()].reduce((a, b) => a + b, 0); for (const [k] of v.sort((a, b) => (b[1] % 1) - (a[1] % 1))) { if (f-- <= 0) break; r.set(k, r.get(k) + 1); } return r; };
export const VERSOES = {};
for (const c in CERTS) {
  const banco = RESUMO.filter((q) => q.cert === c && q.uso !== "estudo"), n = CERTS[c].questoes, qtd = Math.min(SIMULADO.versoes, Math.floor(banco.length / (n * .5))), usos = new Map(banco.map((q) => [q.id, 0])), cota = partes(c); VERSOES[c] = [];
  if (banco.length < n) continue; const ord = new Map(banco.map((q) => [q.id, (q.uso === "simulado" ? "0" : "1") + sha("versao" + q.id)]));
  for (let v = 0; v < qtd; v++) {
    // Quando as inéditas acabam, a ordem muda a cada versão: assim a repetição se espalha e nenhum simulado sai igual a outro.
    const chave = (q) => (usos.get(q.id) ? sha(`versao${v}:${q.id}`) : ord.get(q.id)), tomar = (lista, k) => { const e = lista.map((q) => [usos.get(q.id), chave(q), q]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map((x) => x[2]).slice(0, k); e.forEach((q) => usos.set(q.id, usos.get(q.id) + 1)); return e.map((q) => q.id); };
    const ids = CERTS[c].dominios.flatMap((d) => tomar(banco.filter((q) => q.dominio === d.n), cota.get(d.n))), tem = new Set(ids); VERSOES[c].push([...ids, ...tomar(banco.filter((q) => !tem.has(q.id)), n - ids.length)]);
  }
}
// Provas listadas em conteudo/em-revisao.json continuam "em produção" mesmo com questões gravadas.
const arqRev = join(RAIZ, "conteudo", "em-revisao.json"), EM_REVISAO = new Set(existsSync(arqRev) ? JSON.parse(readFileSync(arqRev, "utf8")) : []);
// Assuntos para quem ainda não sabe o nome da prova. Uma certificação pode estar em mais de um.
export const AREAS = [
  ["nuvem", "Nuvem", "clf saa soa sap az900 az104 az305 ab650 cdl ace pca cloudplus ocifound ociarch vcpvcf"], ["dev", "Desenvolvimento e DevOps", "dva dop ai200 pcd pcdoe tfa va kcna kcsa"],
  ["ia", "Inteligência artificial", "aif aib aip mla ai901 ai103 ai200 sc500 ab650 gail pmle"], ["dados", "Dados", "dea dp900 dp600 dp700 pl300 adp pde dbdea cof"],
  ["seg", "Segurança", "secplus sc900 isc2cc cysaplus cissp ccsp cisa cism scs sc200 sc300 sc500 pcse kcsa va"], ["redes", "Redes e infraestrutura", "netplus ccna encor az700 pcne aplus1 linuxplus cloudplus vcpvcf"], ["gestao", "Gestão e agilidade", "pmp psm1 itil"]
].map(([id, nome, v]) => ({ id, nome, certs: v.split(" ").filter((c) => Object.hasOwn(CERTS, c)) }));
for (const c of CURSOS) { c.total = qsDe(c.id).length; c.versoes = VERSOES[c.id].length; c.pronto = !EM_REVISAO.has(c.id) && c.total >= SIMULADO.minimo && modulos(c.id).every((m) => m.qs.length); c.base = c.pronto; c.porDominio = modulos(c.id).map((m) => m.qs.length); }

// O navegador só recebe a estrutura: sem enunciados, alternativas, gabaritos ou comandos dos laboratórios.
export const catalogo = () => ({ CERTS: Object.fromEntries(Object.entries(CERTS).map(([k, c]) => [k, { ...c, dominios: c.dominios.map((d) => ({ ...d, tarefas: d.tarefas.map((x) => x.slice(0, 2)) })) }])), CURSOS, NUVENS, CORES_F, AREAS, MODELOS, REGRAS, SIMULADO, PACOTES,
  LABS: LABS.map(({ passos, ...l }) => ({ ...l, passos: passos.map((p) => ({ o: p.o })) })),
  PAGAMENTO: AJUSTES.compras && /^[sr]k_/.test(process.env.STRIPE_SECRET_KEY || ""), GOOGLE: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET), RESPONSAVEL: AJUSTES.responsavel, CONTATO: AJUSTES.contato, AVISO: AJUSTES.aviso, CADASTRO: AJUSTES.cadastro });

/* ---------- Sorteio e questões embaralhadas ---------- */
export function misturar(v, semente) {
  v = [...v]; const h = semente === undefined ? randomBytes(4 * v.length + 4) : null; let bloco = h, p = 0, k = 0;
  const prox = () => { if (!h && (!bloco || p + 4 > bloco.length)) { bloco = createHmac("sha256", SEGREDO).update(`${semente}#${k++}`).digest(); p = 0; } const x = bloco.readUInt32BE(p); p += 4; return x / 2 ** 32; };
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(prox() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v;
}
const perm = (q, sem) => misturar(q.alternativas.map((_, i) => i), `${sem}|${q.id}`); // corretas são as primeiras no banco; a ordem enviada depende do segredo
export const questaoAberta = (q, sem) => ({ id: q.id, enunciado: q.enunciado, nCorretas: q.nCorretas, alts: perm(q, sem).map((i) => q.alternativas[i][0]) });
export const correcao = (q, sem, sel) => { const p = perm(q, sem); return { ...questaoAberta(q, sem), sel, corretas: p.flatMap((o, i) => (o < q.nCorretas ? [i] : [])), coment: p.map((i) => q.alternativas[i][1]) }; };
export const acertou = (q, sem, sel) => { const p = perm(q, sem); return sel.length === q.nCorretas && sel.every((i) => p[i] < q.nCorretas); };
export function lerSel(q, sel) { if (!Array.isArray(sel) || sel.length > q.alternativas.length || sel.some((i) => !Number.isInteger(i) || i < 0 || i >= q.alternativas.length)) throw new Falha("Resposta inválida."); return [...new Set(sel)]; }

// Três questões abertas por certificação, sempre as mesmas, para quem ainda não tem conta experimentar.
export function amostra(c) {
  if (!Object.hasOwn(CERTS, c) || !curso(c).pronto) throw new Falha("Certificação indisponível.", 404);
  const ds = new Set(), v = qsDe(c).filter((q) => q.nCorretas === 1).sort((a, b) => (sha("amostra" + a.id) < sha("amostra" + b.id) ? -1 : 1)).filter((q) => !ds.has(q.dominio) && ds.add(q.dominio)).slice(0, 3);
  return { c, qs: v.map((x) => porId.get(x.id)).map((q) => ({ ...correcao(q, "amostra", []), resolver: q.resolver })) };
}

/* ---------- Banco ---------- */
export const db = new DatabaseSync(join(PRIVADO, "cumulo.db"));
// Toda partida, inclusive depois de atualizar a stack, guarda o banco como estava antes de qualquer mudança nas tabelas. Ficam as 5 últimas.
if (db.prepare("SELECT 1 FROM sqlite_master WHERE name='usuarios'").get() && db.prepare("SELECT 1 FROM usuarios LIMIT 1").get()) {
  const d = join(PRIVADO, "copias"), n = `partida-${new Date().toISOString().replace(/[:.]/g, "-")}.db`; mkdirSync(d, { recursive: true }); db.prepare("VACUUM INTO ?").run(join(d, n));
  for (const v of readdirSync(d).filter((x) => /^partida-[\dTZ-]+\.db$/.test(x)).sort().slice(0, -5)) unlinkSync(join(d, v));
}
db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=4000;
CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY, pub TEXT UNIQUE NOT NULL, email TEXT UNIQUE NOT NULL, senha TEXT NOT NULL, papel TEXT NOT NULL DEFAULT 'aluno', criado INTEGER NOT NULL, aceite INTEGER NOT NULL,
  nome TEXT NOT NULL, visivel INTEGER NOT NULL DEFAULT 1, ativo INTEGER NOT NULL DEFAULT 0, bloqueado INTEGER NOT NULL DEFAULT 0, curso TEXT NOT NULL DEFAULT 'sap', xp INTEGER NOT NULL DEFAULT 0,
  cor INTEGER NOT NULL DEFAULT 0, topo TEXT NOT NULL DEFAULT 'piramide', veic TEXT NOT NULL DEFAULT 'carro', perfil TEXT NOT NULL DEFAULT '{}', estado TEXT NOT NULL DEFAULT '{}');
CREATE TABLE IF NOT EXISTS sessoes(token TEXT PRIMARY KEY, usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS google(sub TEXT PRIMARY KEY, usuario INTEGER UNIQUE NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, criado INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS codigos(usuario INTEGER PRIMARY KEY REFERENCES usuarios(id) ON DELETE CASCADE, codigo TEXT NOT NULL, expira INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS extrato(id INTEGER PRIMARY KEY, usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, t INTEGER NOT NULL, v INTEGER NOT NULL, d TEXT NOT NULL, ref TEXT UNIQUE);
CREATE INDEX IF NOT EXISTS i_extrato ON extrato(usuario, id);
CREATE TABLE IF NOT EXISTS pedidos(id TEXT PRIMARY KEY, usuario INTEGER REFERENCES usuarios(id) ON DELETE SET NULL, creditos INTEGER NOT NULL, centavos INTEGER NOT NULL, status TEXT NOT NULL, sessao TEXT UNIQUE, pagamento TEXT, criado INTEGER NOT NULL, pago INTEGER);
CREATE TABLE IF NOT EXISTS certificados(id INTEGER PRIMARY KEY, usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, curso TEXT NOT NULL, data TEXT NOT NULL, codigo TEXT NOT NULL, status TEXT NOT NULL, motivo TEXT NOT NULL DEFAULT '', criado INTEGER NOT NULL, UNIQUE(usuario, curso));
CREATE TABLE IF NOT EXISTS duelos(id TEXT PRIMARY KEY, a INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, b INTEGER REFERENCES usuarios(id) ON DELETE CASCADE, curso TEXT NOT NULL, qs TEXT NOT NULL, ra TEXT, rb TEXT, status TEXT NOT NULL, venc TEXT, criado INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS i_duelo_a ON duelos(a, criado); CREATE INDEX IF NOT EXISTS i_duelo_b ON duelos(b, criado);
CREATE TABLE IF NOT EXISTS denuncias(id INTEGER PRIMARY KEY, autor INTEGER REFERENCES usuarios(id) ON DELETE SET NULL, alvo INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, motivo TEXT NOT NULL, criado INTEGER NOT NULL, aberta INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS progresso(usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, cert TEXT NOT NULL, q TEXT NOT NULL, ok INTEGER NOT NULL, ult INTEGER NOT NULL, vistas INTEGER NOT NULL, t INTEGER NOT NULL, PRIMARY KEY(usuario, cert, q)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS amizades(a INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, b INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, de INTEGER NOT NULL, status TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY(a, b)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS i_amizade_b ON amizades(b);
CREATE TABLE IF NOT EXISTS mensagens(id INTEGER PRIMARY KEY, de INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, para INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, texto TEXT NOT NULL, t INTEGER NOT NULL, lida INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS i_msg ON mensagens(de, para, id); CREATE INDEX IF NOT EXISTS i_msg_para ON mensagens(para, lida);
CREATE TABLE IF NOT EXISTS recados(id INTEGER PRIMARY KEY, de INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, para INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, texto TEXT NOT NULL, status TEXT NOT NULL, t INTEGER NOT NULL, UNIQUE(de, para));
CREATE INDEX IF NOT EXISTS i_recado ON recados(para, status);
CREATE TABLE IF NOT EXISTS bloqueios(de INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, para INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, t INTEGER NOT NULL, PRIMARY KEY(de, para)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS ajustes(k TEXT PRIMARY KEY, v TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS registro(id INTEGER PRIMARY KEY, t INTEGER NOT NULL, admin TEXT NOT NULL, acao TEXT NOT NULL);`);
if (!db.prepare("PRAGMA table_info(denuncias)").all().some((c) => c.name === "prova")) db.exec("ALTER TABLE denuncias ADD COLUMN prova TEXT NOT NULL DEFAULT ''");
const prep = new Map();
export const sql = (s) => { let p = prep.get(s); if (!p) prep.set(s, (p = db.prepare(s))); return p; };

export const texto = (s, max) => String(s ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, max);
export const bloqueio = (a, b) => !!sql("SELECT 1 FROM bloqueios WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)").get(a, b);
let us = null; // usuários carregados na transação atual, gravados no final
export function tx(fn) {
  db.exec("BEGIN IMMEDIATE"); us = new Map();
  try { const r = fn(); for (const u of us.values()) gravar(u); db.exec("COMMIT"); return r; } catch (e) { db.exec("ROLLBACK"); throw e; } finally { us = null; }
}
const estadoNovo = () => ({ modelo: "constante", mods: {}, desc: {}, diag: {}, diagAberto: null, ret: {}, pistas: {}, treino: null, dias: [], labs: {}, sims: [], sim: null, ia: { d: "", n: 0 }, du: { d: "", n: 0 } });
export function pegar(id) { if (us.has(id)) return us.get(id); const u = sql("SELECT * FROM usuarios WHERE id=?").get(id); if (!u) return null; u.E = { ...estadoNovo(), ...JSON.parse(u.estado) }; u.P = JSON.parse(u.perfil); us.set(id, u); return u; }
/* Progresso por questão, em tabela própria: ok = já acertou alguma vez; ult = acertou na última. */
export function prog(u, c) { u.G ??= new Map(); let m = u.G.get(c); if (!m) u.G.set(c, (m = new Map(sql("SELECT q,ok,ult,vistas,t FROM progresso WHERE usuario=? AND cert=?").all(u.id, c).map((r) => [r.q, r])))); return m; }
export function anotar(u, q, certo) { const m = prog(u, q.cert), a = m.get(q.id), r = { q: q.id, ok: certo || a?.ok ? 1 : 0, ult: certo ? 1 : 0, vistas: (a?.vistas || 0) + 1, t: Date.now() }; sql("INSERT OR REPLACE INTO progresso VALUES(?,?,?,?,?,?,?)").run(u.id, q.cert, q.id, r.ok, r.ult, r.vistas, r.t); m.set(q.id, r); return a; }
{ // contas criadas antes da tabela de progresso
  const v = db.prepare("SELECT id,estado FROM usuarios WHERE json_type(estado,'$.q')='object'").all(); if (v.length) { db.exec("BEGIN IMMEDIATE"); for (const u of v) { const E = JSON.parse(u.estado); for (const [q, r] of Object.entries(E.q)) { const x = porId.get(q); if (x) db.prepare("INSERT OR IGNORE INTO progresso VALUES(?,?,?,?,?,1,?)").run(u.id, x.cert, q, r.ok ? 1 : 0, r.ok ? 1 : 0, Date.now()); } delete E.q; db.prepare("UPDATE usuarios SET estado=? WHERE id=?").run(JSON.stringify(E), u.id); } db.exec("COMMIT"); }
}
function gravar(u) { sql("UPDATE usuarios SET nome=?,visivel=?,ativo=?,curso=?,xp=?,cor=?,topo=?,veic=?,perfil=?,estado=? WHERE id=?").run(u.nome, u.visivel, u.ativo, u.curso, u.xp, u.cor, u.topo, u.veic, JSON.stringify(u.P), JSON.stringify(u.E), u.id); }

/* ---------- Créditos: livro-caixa. `ref` única impede lançar duas vezes ---------- */
export const saldo = (id) => sql("SELECT COALESCE(SUM(v),0) s FROM extrato WHERE usuario=?").get(id).s;
export const lancar = (id, v, d, ref = null) => sql("INSERT OR IGNORE INTO extrato(usuario,t,v,d,ref) VALUES(?,?,?,?,?)").run(id, Date.now(), v, d, ref).changes > 0;
// `ate` é o preço que a pessoa viu e aceitou; se mudou, nada é cobrado.
export function cobrar(u, v, d, ate) { if (!Number.isInteger(ate) || ate < v) throw new Falha(`O preço é ${v} créditos. Atualize a página e confirme de novo.`, 409, "preco"); if (saldo(u.id) < v) throw new Falha("Faltam créditos.", 402, "saldo"); lancar(u.id, -v, d); }
export function pontuar(u, n) { u.xp += n; const h = dia(); if (!u.E.dias.includes(h)) u.E.dias.push(h); }
export const certsDe = (id) => sql("SELECT curso FROM certificados WHERE usuario=? AND status='ok' ORDER BY id").all(id).map(({ curso: c }) => ({ id: c, codigo: codigo(c), nuvem: curso(c).nuvem }));

export function copiaDiaria() {
  const d = join(PRIVADO, "copias"); mkdirSync(d, { recursive: true }); const f = join(d, `cumulo-${dia()}.db`);
  if (!existsSync(f)) db.prepare("VACUUM INTO ?").run(f);
  for (const v of readdirSync(d).filter((x) => /^cumulo-[\d-]+\.db$/.test(x)).sort().slice(0, -7)) unlinkSync(join(d, v));
}

/* ---------- Ajustes que o dono muda pelo painel, sem reiniciar ---------- */
export const AJUSTES = {};
const PADRAO = { regras: { ...REGRAS, simulado: SIMULADO.preco }, pacotes: PACOTES.map((p) => ({ ...p })) };
export function aplicarAjustes() {
  const v = Object.fromEntries(db.prepare("SELECT k,v FROM ajustes").all().map((r) => [r.k, JSON.parse(r.v)]));
  Object.assign(AJUSTES, { aviso: "", cadastro: true, compras: true, responsavel: process.env.RESPONSAVEL || "", contato: process.env.CONTATO || "", fechados: [], regras: {} }, v); delete AJUSTES.pacotes;
  const { simulado, ...r } = { ...PADRAO.regras, ...AJUSTES.regras }; Object.assign(REGRAS, r); SIMULADO.preco = simulado; PACOTES.splice(0, PACOTES.length, ...(v.pacotes || PADRAO.pacotes));
  for (const c of CURSOS) c.pronto = c.base && !AJUSTES.fechados.includes(c.id);
}
aplicarAjustes();
