// Confere os arquivos de questões: ferramentas\node.exe servidor\conferir-questoes.mjs [prova]
import { carregar } from "./conteudo.mjs"; import { mkdtempSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path";
const raiz = join(import.meta.dirname, ".."), c = carregar(raiz, mkdtempSync(join(tmpdir(), "cumulo-"))), alvo = process.argv[2];
console.log(c.recusadas.length ? "RECUSADAS:\n" + c.recusadas.join("\n") : "Nenhuma questão recusada.");
for (const { id } of c.CURSOS) {
  const v = c.RESUMO.filter((q) => q.cert === id); if (!v.length || (alvo && alvo !== id)) continue; let maior = 0, menor = 0;
  for (const q of v) { const a = c.porId.get(q.id).alternativas.map((x) => x[0].length); if (Math.min(...a.slice(0, q.nCorretas)) > Math.max(...a.slice(q.nCorretas))) maior++; if (Math.max(...a.slice(0, q.nCorretas)) < Math.min(...a.slice(q.nCorretas))) menor++; }
  console.log(`${id}: ${v.length} questões; por domínio ${c.CERTS[id].dominios.map((d) => `${d.n}=${v.filter((q) => q.dominio === d.n).length}`).join(" ")}; só simulado ${v.filter((q) => q.uso === "simulado").length}; correta é a alternativa mais longa em ${Math.round((100 * maior) / v.length)}% e a mais curta em ${Math.round((100 * menor) / v.length)}% (ideal: até 35% em cada)`);
}
// Com um domínio no fim (ex.: sap 3), lista os enunciados que já existem nele.
if (process.argv[3]) for (const q of c.RESUMO.filter((q) => q.cert === alvo && q.dominio === Number(process.argv[3]))) { const x = c.porId.get(q.id); console.log(`[${q.tarefa}] ${x.enunciado}\n   R: ${x.alternativas.slice(0, x.nCorretas).map((a) => a[0]).join(" + ")}`); }
