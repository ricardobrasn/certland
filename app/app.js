(() => {
"use strict";
const CHAVE = "guia-aws-v1";
const $ = (s) => document.querySelector(s);
const QS = window.QUESTOES, CERTS = window.CERTS;
const porId = new Map(QS.map((q) => [q.id, q]));

/* ---------- Estado ---------- */
const vazio = () => ({ cert: "sap", topicos: {}, q: {}, flag: {}, sim: {}, hist: [] });
const ehObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// Aceita só o formato conhecido, para que um backup estranho não quebre o app.
function sanear(d) {
  const e = vazio();
  if (!ehObj(d)) return e;
  if (Object.hasOwn(CERTS, d.cert)) e.cert = d.cert;
  if (ehObj(d.topicos)) for (const k in d.topicos) if (/^(dop|sap):\d\.\d:\d+$/.test(k) && d.topicos[k]) e.topicos[k] = 1;
  if (ehObj(d.q)) for (const k in d.q) if (porId.has(k) && ehObj(d.q[k])) e.q[k] = { n: Number(d.q[k].n) || 1, ok: !!d.q[k].ok };
  if (ehObj(d.flag)) for (const k in d.flag) if (porId.has(k) && d.flag[k]) e.flag[k] = 1;
  const provaOk = (p) => ehObj(p) && Array.isArray(p.ids) && p.ids.length > 0 && p.ids.every((i) => porId.has(i)) && ehObj(p.resp) &&
    Object.entries(p.resp).every(([i, r]) => porId.has(i) && Array.isArray(r) && r.every(Number.isInteger)) && Number.isFinite(p.semente) && Number.isFinite(p.inicio) && Number.isFinite(p.fim);
  if (ehObj(d.sim)) for (const c in CERTS) if (provaOk(d.sim[c])) {
    const p = d.sim[c];
    e.sim[c] = { ids: p.ids, resp: p.resp, flag: ehObj(p.flag) ? p.flag : {}, i: Math.min(Math.max(0, p.i | 0), p.ids.length - 1), semente: p.semente, inicio: p.inicio, fim: p.fim };
  }
  if (Array.isArray(d.hist)) e.hist = d.hist.filter((h) => provaOk(h) && Object.hasOwn(CERTS, h.cert))
    .map((h) => ({ cert: h.cert, ids: h.ids, resp: h.resp, semente: h.semente, inicio: h.inicio, fim: h.fim }));
  return e;
}
function carregar() {
  try { return sanear(JSON.parse(localStorage.getItem(CHAVE))); } catch { return vazio(); }
}
let E = carregar();
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(E)); }
  catch { avisar("O navegador não permitiu salvar o progresso. Verifique se não está em uma janela anônima."); }
}
// Outra aba alterou o progresso: usa o mais recente em vez de sobrescrever.
addEventListener("storage", (ev) => { if (ev.key === CHAVE) { E = carregar(); render(false); } });

/* ---------- Utilidades ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const txt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
function sorteio(semente) { // gerador determinístico: mesma semente, mesma ordem
  let a = semente >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function embaralhar(lista, semente) {
  const r = sorteio(semente), v = [...lista];
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
  return v;
}
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
const ordemAlt = (q, semente) => embaralhar(q.alternativas.map((_, i) => i), hash(q.id) ^ semente);
const acertou = (q, sel) => sel.length === q.nCorretas && sel.every((i) => i < q.nCorretas);
const C = () => CERTS[E.cert];
const daCert = () => QS.filter((q) => q.cert === E.cert);
const tarefasDe = (d) => d.tarefas.map(([cod, nome, topicos]) => ({ cod, nome, topicos, d }));
const todasTarefas = () => C().dominios.flatMap(tarefasDe);
const status = (id) => (E.q[id] ? (E.q[id].ok ? "certa" : "errada") : "nova");
const NOME_ST = { certa: "Certa", errada: "Para rever", nova: "Não vista" };
const chaveTop = (cod, i) => `${E.cert}:${cod}:${i}`;
function progTarefa(t) {
  const qs = daCert().filter((q) => q.tarefa === t.cod);
  const top = t.topicos.filter((_, i) => E.topicos[chaveTop(t.cod, i)]).length;
  const certas = qs.filter((q) => status(q.id) === "certa").length, vistas = qs.filter((q) => E.q[q.id]).length;
  const fim = top === t.topicos.length && certas === qs.length;
  return { qs, top, certas, fim, nome: fim ? "Concluída" : top + vistas ? "Em andamento" : "Não iniciada" };
}
let relAviso;
function avisar(m) { $("#aviso").textContent = m; clearTimeout(relAviso); relAviso = setTimeout(() => ($("#aviso").textContent = ""), 5000); }
function confirmar(titulo, texto, sim) {
  const d = $("#dialogo");
  $("#dlg-titulo").textContent = titulo; $("#dlg-texto").textContent = texto; $("#dlg-sim").textContent = sim;
  return new Promise((ok) => {
    $("#dlg-sim").onclick = () => { d.close(); ok(true); };
    $("#dlg-nao").onclick = () => { d.close(); ok(false); };
    d.oncancel = () => ok(false); // tecla Esc
    d.showModal();
  });
}

/* ---------- Plano ---------- */
function celula(q, i) {
  const s = status(q.id), f = E.flag[q.id];
  return `<a class="cel ${s}${f ? " flag" : ""}" href="#/questao/${q.id}" title="Questão ${i + 1}, tarefa ${q.tarefa}: ${NOME_ST[s]}${f ? ", marcada" : ""}" aria-label="Questão ${i + 1}, tarefa ${q.tarefa}: ${NOME_ST[s]}${f ? ", marcada" : ""}">${s === "errada" ? "×" : ""}</a>`;
}
function vPlano() {
  const qs = daCert(), certas = qs.filter((q) => status(q.id) === "certa").length, erradas = qs.filter((q) => status(q.id) === "errada").length;
  const ts = todasTarefas(), feitas = ts.filter((t) => progTarefa(t).fim).length, prox = ts.find((t) => !progTarefa(t).fim);
  let resumo = `${certas} de ${qs.length} questões certas, ${feitas} de ${ts.length} tarefas concluídas.`;
  if (erradas) resumo += ` ${plural(erradas, "questão", "questões")} para rever.`;
  return `<section class="mapa"><div>
    <div class="abertura"><div><h1 tabindex="-1">${C().nome} ${C().codigo}</h1><p>${resumo}</p></div>
    ${prox ? `<a class="btn" href="#/tarefa/${prox.cod}">${certas + erradas ? "Continuar" : "Começar"} pela tarefa ${prox.cod}</a>` : `<a class="btn" href="#/simulado">Fazer um simulado</a>`}</div>
    <div class="colunas">${C().dominios.map((d) => `<div class="coluna" style="--peso:${d.peso}"><h2><b>${d.peso}%</b>${d.nome}</h2><div class="celulas">${qs.filter((q) => q.dominio === d.n).map(celula).join("")}</div></div>`).join("")}</div>
    <div class="legenda"><span><i class="cel"></i>Não vista</span><span><i class="cel certa"></i>Certa</span><span><i class="cel errada">×</i>Para rever</span><span><i class="cel flag"></i>Marcada por você</span></div>
  </div></section>
  <div class="miolo">${C().dominios.map((d) => `<section class="dominio"><h2>${d.n}. ${d.nome} <span>(${d.peso}% da prova)</span></h2>
    ${tarefasDe(d).map((t) => { const p = progTarefa(t); return `<a class="tarefa" href="#/tarefa/${t.cod}"><span>${t.cod}</span><strong>${t.nome}</strong><span>${p.top}/${t.topicos.length} tópicos</span><span>${p.certas}/${p.qs.length} questões</span><span class="${p.fim ? "ok" : ""}">${p.nome}</span></a>`; }).join("")}</section>`).join("")}
    <p class="secao lead">Domínios, pesos e tarefas seguem o <a href="${C().guia}" target="_blank" rel="noopener">guia oficial da ${C().codigo}</a>, consultado em 22/12/2026. As questões são autorais e não reproduzem a prova.</p></div>`;
}

/* ---------- Tarefa ---------- */
function itemLista(q, base) {
  const s = status(q.id);
  return `<li><a href="#/questao/${q.id}${base ? "/" + base : ""}"><span class="st-${s}">${NOME_ST[s]}</span><span>${q.tarefa}</span><span class="trecho">${E.flag[q.id] ? "[Marcada] " : ""}${esc(q.enunciado.replace(/`/g, ""))}</span></a></li>`;
}
function vTarefa(cod) {
  const t = todasTarefas().find((x) => x.cod === cod);
  if (!t) return naoAchou();
  const p = progTarefa(t), prox = p.qs.find((q) => status(q.id) !== "certa") || p.qs[0];
  return `<div class="miolo estreito"><a class="voltar" href="#/plano">Voltar ao plano</a>
    <h1 tabindex="-1">${t.cod} ${t.nome}</h1><p class="lead">Domínio ${t.d.n}: ${t.d.nome}, ${t.d.peso}% da prova.</p>
    <section class="secao"><h2>O que estudar</h2><p class="lead">Marque o que você já domina.</p><ul class="lista-check">
    ${t.topicos.map((x, i) => `<li><label><input type="checkbox" data-topico="${chaveTop(cod, i)}" ${E.topicos[chaveTop(cod, i)] ? "checked" : ""}><span>${esc(x)}</span></label></li>`).join("")}</ul></section>
    <section class="secao"><h2>Questões da tarefa</h2><ul class="lista-q">${p.qs.map((q) => itemLista(q)).join("")}</ul>
    <div class="acoes"><a class="btn principal" href="#/questao/${prox.id}">Praticar esta tarefa</a></div></section></div>`;
}

/* ---------- Questões ---------- */
const filtro = { dom: "", st: "" };
function filtradas() {
  return daCert().filter((q) => (!filtro.dom || q.dominio === +filtro.dom) && (!filtro.st || (filtro.st === "flag" ? E.flag[q.id] : status(q.id) === filtro.st)));
}
let fila = []; // sequência fixada ao abrir a lista, para que responder não mude a ordem
function vQuestoes() {
  fila = filtradas().map((q) => q.id);
  const op = (v, n, atual) => `<option value="${v}" ${String(atual) === String(v) ? "selected" : ""}>${n}</option>`;
  return `<div class="miolo"><h1 tabindex="-1">Questões</h1><div class="filtros">
    <label>Domínio<select data-filtro="dom" id="f-dom">${op("", "Todos", filtro.dom)}${C().dominios.map((d) => op(d.n, `${d.n}. ${d.nome}`, filtro.dom)).join("")}</select></label>
    <label>Situação<select data-filtro="st" id="f-st">${op("", "Todas", filtro.st)}${op("nova", "Não vistas", filtro.st)}${op("errada", "Para rever", filtro.st)}${op("certa", "Certas", filtro.st)}${op("flag", "Marcadas por você", filtro.st)}</select></label>
    ${fila.length ? `<a class="btn principal" href="#/questao/${fila[0]}/lista">Praticar ${plural(fila.length, "questão", "questões")}</a>` : ""}</div>
    ${fila.length ? `<ul class="lista-q">${fila.map((id) => itemLista(porId.get(id), "lista")).join("")}</ul>` : `<p class="secao">Nenhuma questão com esses filtros. Escolha outra situação ou outro domínio.</p>`}</div>`;
}

const LETRAS = "ABCDEFGH";
function altForm(q, semente, sel) {
  const tipo = q.nCorretas > 1 ? "checkbox" : "radio";
  return `<p class="dica-n">${q.nCorretas > 1 ? `Marque ${q.nCorretas} alternativas` : "Marque uma alternativa"}</p><fieldset aria-label="Alternativas">
    ${ordemAlt(q, semente).map((o, i) => `<label class="alt"><input type="${tipo}" name="alt" value="${o}" ${sel.includes(o) ? "checked" : ""}><b>${LETRAS[i]}</b><span>${txt(q.alternativas[o][0])}</span></label>`).join("")}</fieldset>`;
}
function altCorrigida(q, semente, sel) {
  return ordemAlt(q, semente).map((o, i) => {
    const boa = o < q.nCorretas, esc_ = sel.includes(o), rot = boa ? (esc_ ? "Correta, você marcou" : "Correta, você não marcou") : esc_ ? "Incorreta, você marcou" : "";
    return `<div class="alt fixa ${boa ? "boa" : esc_ ? "ruim" : ""}"><b>${LETRAS[i]}</b><span>${rot ? `<em>${rot}</em>` : ""}${txt(q.alternativas[o][0])}<small>${txt(q.alternativas[o][1])}</small></span></div>`;
  }).join("");
}
function fichas(q) {
  const s = (window.SERVICOS_POR_QUESTAO[q.id] || []).map((k) => window.SERVICOS[k]).filter(Boolean);
  if (!s.length) return "";
  return `<section class="guia"><h2>Entenda o que foi usado na resposta</h2>${s.map(([nome, oque, funcoes, valor, confunde]) => `<article class="ficha"><h3>${txt(nome)}</h3><p>${txt(oque)}</p>
    <h4>Principais funções</h4><ul>${funcoes.map((f) => `<li>${txt(f)}</li>`).join("")}</ul>
    <h4>O que proporciona</h4><p>${txt(valor)}</p><h4>Não confunda</h4><p>${txt(confunde)}</p></article>`).join("")}</section>`;
}
const guia = (q) => `<section class="guia"><h2>Como resolver</h2><p>${txt(q.resolver)}</p></section>${fichas(q)}
  <section class="guia"><h2>Como executar na AWS</h2><ol>${q.executar.map((x) => `<li>${txt(x)}</li>`).join("")}</ol></section>`;

let treino = null; // { id, semente, sel, feito }
function vQuestao(id, base) {
  const q = porId.get(id);
  if (!q) return naoAchou();
  if (q.cert !== E.cert) { E.cert = q.cert; salvar(); }
  if (!treino || treino.id !== id) treino = { id, semente: (Math.random() * 2 ** 31) | 0, sel: [], feito: false };
  const naLista = base === "lista" && fila.includes(id);
  const seq = naLista ? fila : daCert().filter((x) => x.tarefa === q.tarefa).map((x) => x.id);
  const pos = seq.indexOf(id), prox = seq[pos + 1], fim = naLista ? "#/questoes" : `#/tarefa/${q.tarefa}`;
  const nomeT = todasTarefas().find((t) => t.cod === q.tarefa).nome;
  const ok = treino.feito && acertou(q, treino.sel);
  return `<div class="miolo estreito"><a class="voltar" href="${fim}">Voltar ${naLista ? "às questões" : "à tarefa"}</a>
    <div class="q-topo"><span>Tarefa ${q.tarefa}: ${nomeT}</span><span class="num">${pos + 1} de ${seq.length}</span></div>
    <h1 class="enunciado" tabindex="-1">${txt(q.enunciado)}</h1>
    ${treino.feito ? `<h2 class="veredito ${ok ? "sim" : "nao"}" tabindex="-1" id="veredito">${ok ? "Você acertou" : "Você errou; a questão ficou para rever"}</h2>${altCorrigida(q, treino.semente, treino.sel)}${guia(q)}` : altForm(q, treino.semente, treino.sel)}
    <div class="acoes">${treino.feito
      ? `<a class="btn principal" href="${prox ? `#/questao/${prox}${naLista ? "/lista" : ""}` : fim}">${prox ? "Próxima questão" : naLista ? "Voltar às questões" : "Voltar à tarefa"}</a><button class="btn" data-acao="refazer">Refazer</button>`
      : `<button class="btn principal" data-acao="responder">Responder</button>`}
      <button class="btn" data-acao="marcar" data-id="${id}" aria-pressed="${!!E.flag[id]}">${E.flag[id] ? "Desmarcar" : "Marcar para depois"}</button></div></div>`;
}

/* ---------- Simulado ---------- */
const TAM = { completo: 75, meio: 38, curto: 20 };
const minutosDe = (n) => Math.round((n * C().minutos) / C().questoes);
function montarProva(n) {
  const qs = daCert(), total = Math.min(n, qs.length);
  // Distribui pelos pesos oficiais; as sobras vão para as maiores frações.
  const cotas = C().dominios.map((d) => { const x = (total * d.peso) / 100; return { d, n: Math.floor(x), f: x % 1, max: qs.filter((q) => q.dominio === d.n).length }; });
  cotas.forEach((c) => (c.n = Math.min(c.n, c.max)));
  const ordem = [...cotas].sort((a, b) => b.f - a.f);
  for (let falta = total - cotas.reduce((s, c) => s + c.n, 0); falta > 0; ) for (const c of ordem) if (falta > 0 && c.n < c.max) { c.n++; falta--; }
  const semente = (Math.random() * 2 ** 31) | 0;
  const ids = cotas.flatMap((c, i) => embaralhar(qs.filter((q) => q.dominio === c.d.n), semente + i).slice(0, c.n)).map((q) => q.id);
  const agora = Date.now();
  return { ids: embaralhar(ids, semente), semente, resp: {}, flag: {}, i: 0, inicio: agora, fim: agora + minutosDe(total) * 60000 };
}
function apurar(p, cert) {
  const certas = p.ids.filter((id) => acertou(porId.get(id), p.resp[id] || []));
  const pct = certas.length / p.ids.length;
  return { certas: certas.length, total: p.ids.length, nota: Math.round(100 + 900 * pct), passou: Math.round(100 + 900 * pct) >= CERTS[cert].corte,
    dominios: CERTS[cert].dominios.map((d) => { const ids = p.ids.filter((id) => porId.get(id).dominio === d.n); return { d, total: ids.length, certas: ids.filter((i) => certas.includes(i)).length }; }) };
}
const data = (ms) => new Date(ms).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const hora = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)), p = (x) => String(x).padStart(2, "0"); return `${Math.floor(s / 3600)}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`; };

function vSimulado() {
  const p = E.sim[E.cert], h = E.hist.map((x, i) => ({ x, i })).filter((o) => o.x.cert === E.cert).reverse();
  const op = (v, nome, desc) => `<label class="alt"><input type="radio" name="tam" value="${v}" ${v === "completo" ? "checked" : ""}><span>${nome}<span>${desc}</span></span></label>`;
  return `<div class="miolo estreito"><h1 tabindex="-1">Simulado ${C().codigo}</h1>
    ${p ? `<p class="lead">Você tem um simulado em andamento, com ${plural(Object.values(p.resp).filter((r) => r.length).length, "resposta", "respostas")} de ${p.ids.length}. O tempo continua correndo.</p><div class="acoes"><a class="btn principal" href="#/prova">Continuar simulado</a><button class="btn" data-acao="descartar">Descartar simulado</button></div>`
    : `<p class="lead">As questões são sorteadas de acordo com o peso de cada domínio, com o mesmo tempo por questão da prova real. O gabarito aparece só no final.</p>
    <fieldset class="opcoes" aria-label="Tamanho do simulado">${op("completo", "Completo", `75 questões em ${minutosDe(75)} minutos, como na prova`)}${op("meio", "Metade", `38 questões em ${minutosDe(38)} minutos`)}${op("curto", "Rápido", `20 questões em ${minutosDe(20)} minutos`)}</fieldset>
    <div class="acoes"><button class="btn principal" data-acao="iniciar">Iniciar simulado</button></div>`}
    ${h.length ? `<section class="secao"><h2>Simulados anteriores</h2><div class="rolavel"><table class="num"><thead><tr><th>Data</th><th>Acertos</th><th>Nota estimada</th><th>Resultado</th><th></th></tr></thead><tbody>${h.map(({ x, i }) => { const r = apurar(x, x.cert); return `<tr><td>${data(x.inicio)}</td><td>${r.certas} de ${r.total}</td><td>${r.nota}</td><td class="${r.passou ? "st-certa" : "st-errada"}">${r.passou ? "Acima do corte" : "Abaixo do corte"}</td><td><a href="#/resultado/${i}">Ver correção</a></td></tr>`; }).join("")}</tbody></table></div></section>` : ""}</div>`;
}
function vProva() {
  const p = E.sim[E.cert];
  if (!p) return vSimulado();
  const id = p.ids[p.i], q = porId.get(id);
  return `<div class="miolo estreito"><div class="barra-prova"><span class="num">Questão ${p.i + 1} de ${p.ids.length}</span><span class="relogio" id="relogio" role="timer" aria-label="Tempo restante">${hora(p.fim - Date.now())}</span><button class="btn" data-acao="entregar">Entregar simulado</button></div>
    <h1 class="enunciado" tabindex="-1">${txt(q.enunciado)}</h1>${altForm(q, p.semente, p.resp[id] || [])}
    <div class="acoes"><button class="btn" data-acao="ir" data-i="${p.i - 1}" ${p.i ? "" : "disabled"}>Anterior</button><button class="btn principal" data-acao="ir" data-i="${p.i + 1}" ${p.i < p.ids.length - 1 ? "" : "disabled"}>Próxima</button>
    <button class="btn" data-acao="marcar-prova" aria-pressed="${!!p.flag[id]}">${p.flag[id] ? "Desmarcar" : "Marcar para revisão"}</button></div>
    <section class="secao"><h2>Todas as questões</h2><div class="navega">${p.ids.map((x, i) => { const r = (p.resp[x] || []).length; return `<button data-acao="ir" data-i="${i}" class="${r ? "resp" : ""}${p.flag[x] ? " flag" : ""}" ${i === p.i ? 'aria-current="true"' : ""} aria-label="Questão ${i + 1}, ${r ? "respondida" : "em branco"}${p.flag[x] ? ", marcada" : ""}">${i + 1}</button>`; }).join("")}</div></section></div>`;
}
function vResultado(i) {
  const h = E.hist[+i];
  if (!h) return naoAchou();
  const r = apurar(h, h.cert), pior = r.dominios.filter((d) => d.total).sort((a, b) => a.certas / a.total - b.certas / b.total)[0];
  return `<div class="miolo estreito"><a class="voltar" href="#/simulado">Voltar aos simulados</a>
    <h1 tabindex="-1">${r.passou ? "Acima da nota de corte" : "Abaixo da nota de corte"}</h1>
    <p class="nota">${r.nota} <small>de 1.000, corte ${CERTS[h.cert].corte}</small></p>
    <p class="lead">${r.certas} de ${r.total} questões certas em ${Math.max(1, Math.round((h.fim - h.inicio) / 60000))} min. A nota é uma estimativa proporcional aos acertos: a AWS não divulga o cálculo oficial.</p>
    <section class="secao"><h2>Desempenho por domínio</h2><p class="lead">O traço vertical indica o percentual de acertos equivalente ao corte (72%).</p>
    ${r.dominios.map((d) => { const pc = d.total ? Math.round((100 * d.certas) / d.total) : 0; return `<div class="linha-dom"><span>${d.d.n}. ${d.d.nome}</span><div class="trilho" aria-hidden="true"><i style="width:${pc}%"></i></div><span class="num">${d.certas} de ${d.total} (${pc}%)</span></div>`; }).join("")}
    ${r.certas < r.total ? `<div class="acoes"><button class="btn principal" data-acao="treinar" data-dom="${pior.d.n}">Estudar o domínio ${pior.d.n}, seu ponto mais fraco</button></div>` : ""}</section>
    <section class="secao"><h2>Correção</h2>${h.ids.map((id, n) => { const q = porId.get(id), sel = h.resp[id] || [], ok = acertou(q, sel);
      return `<details class="correcao"><summary><span class="st-${ok ? "certa" : "errada"}">${n + 1}. ${ok ? "Certa" : sel.length ? "Errada" : "Em branco"}</span> <span>${esc(q.enunciado.replace(/`/g, "").slice(0, 110))}…</span></summary><p class="enunciado">${txt(q.enunciado)}</p>${altCorrigida(q, h.semente, sel)}${guia(q)}</details>`; }).join("")}</section></div>`;
}
function encerrar(cert) {
  const p = E.sim[cert];
  if (!p) return;
  delete E.sim[cert];
  E.hist.push({ cert, ids: p.ids, resp: p.resp, semente: p.semente, inicio: p.inicio, fim: Math.min(Date.now(), p.fim) });
  for (const id of p.ids) if ((p.resp[id] || []).length) registrar(id, acertou(porId.get(id), p.resp[id]));
  salvar();
  if (cert === E.cert) location.hash = `#/resultado/${E.hist.length - 1}`;
}
const registrar = (id, ok) => (E.q[id] = { n: (E.q[id]?.n || 0) + 1, ok });
function tique() {
  for (const c in CERTS) if (E.sim[c] && Date.now() >= E.sim[c].fim) { encerrar(c); avisar(`O tempo do simulado ${CERTS[c].codigo} acabou e ele foi corrigido.`); }
  const r = $("#relogio"), p = E.sim[E.cert];
  if (r && p) { r.textContent = hora(p.fim - Date.now()); r.classList.toggle("pouco", p.fim - Date.now() < 600000); }
}
setInterval(tique, 1000);

/* ---------- Progresso ---------- */
function vDados() {
  return `<div class="miolo estreito"><h1 tabindex="-1">Seu progresso</h1><p class="lead">Tudo fica salvo neste navegador, neste computador. Baixe uma cópia para não perder seu histórico se limpar os dados do navegador ou trocar de máquina.</p>
    <div class="acoes"><button class="btn principal" data-acao="exportar">Baixar cópia</button><button class="btn" data-acao="importar">Restaurar cópia</button><input type="file" id="arquivo" accept="application/json,.json" hidden></div>
    <section class="secao"><h2>Recomeçar do zero</h2><p class="lead">Apaga tópicos, respostas e simulados da ${C().codigo}. A outra certificação não muda.</p><div class="acoes"><button class="btn" data-acao="zerar">Apagar progresso da ${C().codigo}</button></div></section></div>`;
}
const naoAchou = () => `<div class="miolo"><h1 tabindex="-1">Página não encontrada</h1><p class="lead">O endereço não corresponde a nenhuma tarefa ou questão desta certificação.</p><div class="acoes"><a class="btn principal" href="#/plano">Ir para o plano</a></div></div>`;

/* ---------- Rotas ---------- */
const ROTAS = { plano: vPlano, tarefa: vTarefa, questoes: vQuestoes, questao: vQuestao, simulado: vSimulado, prova: vProva, resultado: vResultado, progresso: vDados };
const MENU = [["plano", "Plano de estudos", ["plano", "tarefa"]], ["questoes", "Questões", ["questoes", "questao"]], ["simulado", "Simulado", ["simulado", "prova", "resultado"]], ["progresso", "Progresso", ["progresso"]]];
const rota = () => { const [n, ...a] = location.hash.replace(/^#\/?/, "").split("/"); return [n || "plano", a]; };
function render(nova = true) {
  const [n, a] = rota();
  if (n !== "questao") treino = null;
  $("#conteudo").innerHTML = (Object.hasOwn(ROTAS, n) ? ROTAS[n] : naoAchou)(...a);
  $("#troca-cert").innerHTML = Object.entries(CERTS).map(([k, c]) => `<button type="button" data-cert="${k}" aria-pressed="${k === E.cert}" title="${c.nome}">${k === "sap" ? "Solutions Architect" : "DevOps Engineer"}</button>`).join("");
  $("#menu").innerHTML = MENU.map(([k, t, r]) => `<a href="#/${k}" ${r.includes(n) ? 'aria-current="page"' : ""}>${t}</a>`).join("");
  if (nova) { scrollTo(0, 0); $("#conteudo h1")?.focus({ preventScroll: true }); }
}
addEventListener("hashchange", () => render());
$(".pular").addEventListener("click", (ev) => { ev.preventDefault(); $("#conteudo").focus(); });

/* ---------- Ações ---------- */
const ACOES = {
  responder() {
    const q = porId.get(treino.id);
    if (treino.sel.length !== q.nCorretas) return avisar(q.nCorretas > 1 ? `Marque ${q.nCorretas} alternativas antes de responder.` : "Marque uma alternativa antes de responder.");
    treino.feito = true;
    registrar(q.id, acertou(q, treino.sel)); salvar(); render(false);
    $("#veredito").focus({ preventScroll: true }); $("#veredito").scrollIntoView({ block: "start" });
  },
  refazer() { treino = null; render(); },
  marcar(b) { const id = b.dataset.id; if (E.flag[id]) delete E.flag[id]; else E.flag[id] = 1; salvar(); render(false); $('[data-acao="marcar"]').focus(); },
  iniciar() { E.sim[E.cert] = montarProva(TAM[$("[name=tam]:checked").value]); salvar(); location.hash = "#/prova"; },
  async descartar() {
    if (await confirmar("Descartar o simulado?", "As respostas serão perdidas e nada entra no histórico.", "Descartar simulado")) { delete E.sim[E.cert]; salvar(); render(); }
  },
  ir(b) { E.sim[E.cert].i = +b.dataset.i; salvar(); render(); },
  "marcar-prova"() { const p = E.sim[E.cert], id = p.ids[p.i]; if (p.flag[id]) delete p.flag[id]; else p.flag[id] = 1; salvar(); render(false); $('[data-acao="marcar-prova"]').focus(); },
  async entregar() {
    const p = E.sim[E.cert], b = p.ids.filter((i) => !(p.resp[i] || []).length).length;
    if (await confirmar("Entregar o simulado?", b ? `${plural(b, "questão está", "questões estão")} em branco e ${b === 1 ? "contará" : "contarão"} como erro.` : "Todas as questões foram respondidas.", "Entregar simulado")) encerrar(E.cert);
  },
  treinar(b) { filtro.dom = b.dataset.dom; filtro.st = ""; location.hash = "#/questoes"; },
  exportar() {
    const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: "application/json" }));
    a.href = u; a.download = `guia-aws-progresso-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  },
  importar() { $("#arquivo").click(); },
  async zerar() {
    if (!(await confirmar(`Apagar o progresso da ${C().codigo}?`, "Isso não pode ser desfeito. Baixe uma cópia antes se quiser guardar o histórico.", "Apagar progresso"))) return;
    const c = E.cert;
    for (const q of daCert()) { delete E.q[q.id]; delete E.flag[q.id]; }
    for (const k in E.topicos) if (k.startsWith(c + ":")) delete E.topicos[k];
    delete E.sim[c]; E.hist = E.hist.filter((h) => h.cert !== c);
    salvar(); avisar("Progresso apagado."); render();
  }
};
document.addEventListener("click", (ev) => {
  $("#aviso").textContent = ""; // a próxima ação já responde ao aviso anterior
  const b = ev.target.closest("[data-acao]"), c = ev.target.closest("[data-cert]");
  if (b) ACOES[b.dataset.acao](b);
  if (c && c.dataset.cert !== E.cert) {
    E.cert = c.dataset.cert; filtro.dom = ""; salvar();
    const n = rota()[0], destino = { tarefa: "plano", questao: "questoes", prova: "simulado", resultado: "simulado" }[n];
    if (destino) location.hash = "#/" + destino; else render(false);
    $(`[data-cert="${E.cert}"]`).focus();
  }
});
document.addEventListener("change", async (ev) => {
  const t = ev.target;
  if (t.dataset.topico) { if (t.checked) E.topicos[t.dataset.topico] = 1; else delete E.topicos[t.dataset.topico]; salvar(); }
  else if (t.dataset.filtro) { filtro[t.dataset.filtro] = t.value; const id = t.id; render(false); $("#" + id).focus(); }
  else if (t.name === "alt") {
    const sel = [...document.querySelectorAll("[name=alt]:checked")].map((x) => +x.value);
    if (rota()[0] === "prova") {
      const p = E.sim[E.cert]; p.resp[p.ids[p.i]] = sel; salvar();
      document.querySelectorAll(".navega button")[p.i].classList.toggle("resp", sel.length > 0);
    } else treino.sel = sel;
  } else if (t.id === "arquivo" && t.files[0]) {
    let d;
    try { d = JSON.parse(await t.files[0].text()); } catch { d = null; }
    t.value = "";
    if (!ehObj(d) || !ehObj(d.q) || !ehObj(d.topicos)) return avisar("Esse arquivo não é uma cópia de progresso deste aplicativo. Escolha o arquivo guia-aws-progresso.");
    if (await confirmar("Restaurar esta cópia?", "O progresso atual das duas certificações será substituído.", "Restaurar cópia")) { E = sanear(d); salvar(); render(); avisar("Cópia restaurada."); }
  }
});

tique();
render(false);
})();
