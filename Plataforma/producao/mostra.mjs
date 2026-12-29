// uso: mostra.mjs lote n n ... [-c]  (-c mostra a questão inteira)
import {readFileSync as R} from "node:fs";const M=import.meta.dirname,[l,...ns]=process.argv.slice(2),full=ns.includes("-c"),g=JSON.parse(R(M+"/gabarito/"+l+".json"));
for(const n of ns.filter(x=>x!=="-c")){const x=g[n],q=JSON.parse(R(`conteudo/questoes/${x.c}/${x.f}`))[x.i];console.log(`#${n} ${x.f}[${x.i}] ${full?JSON.stringify({e:q.enunciado,n:q.nCorretas,a:q.alternativas,r:q.resolver,x:q.executar}):q.enunciado+" => "+q.alternativas.slice(0,q.nCorretas).map(a=>a[0]).join(" | ")}`)}
