// Personagens da cidade: moradores fictícios que ocupam os terrenos enquanto o site é novo.
// Ficam em tabela própria, nunca em `usuarios`: não entram na liga, nas vendas nem na contagem de alunos, e saem todos com um DELETE.
// Nunca lhes dê depoimento, avaliação ou certificação confirmada: passar gente inventada por cliente é propaganda enganosa (CDC, art. 37).
// De propósito, só têm primeiro nome, certificação que estudam, pontos e prédio: nada de biografia, contatos ou certificação confirmada.
import { db, sql, sha, codigo, TOPOS, CORES, CERTS } from "./base.mjs";

const NOMES = "Aurora Benício Clarice Davi Elis Fábio Gael Helena Iara Joaquim Kira Lauro Maitê Nilo Olívia Pilar Quirino Rosa Saulo Tainá Ulisses Valentina Wagner Xênia Yuri Zoé Amélia Bento Cora Dante Estela Francisco Glória Heitor Isis Jonas Laís Miguel Nina Otávio".split(" ");
const CURSOS_P = ["clf", "saa", "az900", "secplus", "az104", "ace", "dop", "ccna", "sap", "ai901", "dva", "tfa"].filter((c) => Object.hasOwn(CERTS, c));

db.exec(`CREATE TABLE IF NOT EXISTS personagens(id INTEGER PRIMARY KEY, nome TEXT NOT NULL, curso TEXT NOT NULL, xp INTEGER NOT NULL, cor INTEGER NOT NULL, topo TEXT NOT NULL, ativo INTEGER NOT NULL DEFAULT 1, saiu INTEGER);
CREATE TRIGGER IF NOT EXISTS sai_personagem AFTER INSERT ON usuarios BEGIN
  UPDATE personagens SET ativo=0, saiu=unixepoch()*1000 WHERE id=(SELECT id FROM personagens WHERE ativo=1 ORDER BY id LIMIT 1); END;`);

export function criarPersonagens() { // um a menos para cada pessoa que já tem conta
  sql("DELETE FROM personagens").run(); const reais = sql("SELECT COUNT(*) n FROM usuarios").get().n, n = (s, m) => parseInt(sha(s).slice(0, 8), 16) % m;
  NOMES.forEach((nome, i) => sql("INSERT INTO personagens VALUES(?,?,?,?,?,?,?,NULL)").run(i + 1, nome, CURSOS_P[i % CURSOS_P.length], 40 + n("xp" + nome, 900), n("cor" + nome, CORES), TOPOS[n("topo" + nome, TOPOS.length)], i < reais ? 0 : 1));
}
export const contarPersonagens = () => sql("SELECT COUNT(*) total, COALESCE(SUM(ativo),0) ativos FROM personagens").get();
export const retirarPersonagens = () => { sql("DELETE FROM personagens").run(); };

// Para o visitante nada indica que é personagem, nem no endereço nem nos dados: pedido do dono (29/12/2026). Só o Painel do dono e o banco dizem.
const pubDe = (p) => Buffer.from(sha(`morador:${p.id}:${p.nome}:${p.xp}`), "hex").subarray(0, 9).toString("base64url");
const visao = (p) => ({ id: pubDe(p), resumo: true, nome: p.nome, eu: false, pontos: p.xp, curso: p.curso, codigo: codigo(p.curso), certs: [], cor: p.cor, topo: p.topo, veic: "" });
export const personagens = () => sql("SELECT * FROM personagens WHERE ativo=1 ORDER BY xp DESC, id").all().map(visao);
export const personagem = (pub) => { const p = sql("SELECT * FROM personagens WHERE ativo=1").all().find((x) => pubDe(x) === pub); return p ? visao(p) : null; };

// Só na primeira partida. Depois que o dono retira, não voltam sozinhos.
if (!sql("SELECT 1 FROM ajustes WHERE k='personagens'").get()) { criarPersonagens(); sql("INSERT INTO ajustes VALUES('personagens','true')").run(); }
