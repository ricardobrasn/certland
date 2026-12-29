(() => {
"use strict";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const txt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const porId = new Map(QUESTOES.map((q) => [q.id, q]));

/* ---------- Regras de crédito e pontos (ajuste aqui) ---------- */
const REGRAS = { bonus: 40, lab: 8, simulado: 15, tutor: 1, tutorGratis: 3, descontoDiag: 0.5, retorno: 0.2, metaRetorno: 0.8,
  xpCerta: 10, xpComPista: 5, xpLab: 50, xpSimulado: 30, xpVitoria: 40, xpDerrota: 10, dueloGratis: 3, duelo: 2, minutosDuelo: 10, questoesDuelo: 5, xpCert: 200, creditosCert: 50 };
const SIMULADOS = { curto: { nome: "Simulado rápido", n: 10, min: 20, preco: REGRAS.simulado, xp: REGRAS.xpSimulado }, completo: { nome: "Simulado completo", n: 75, min: 180, preco: 40, xp: 150 } };
const PACOTES = [{ c: 100, r: 29, d: "Um curso completo" }, { c: 300, r: 79, d: "Três cursos, ou um com muitos laboratórios e simulados" }, { c: 800, r: 179, d: "Para quem vai atrás de várias certificações" }];

/* ---------- Estado ---------- */
const CHAVE = "cumulo-prototipo-v1";
const novo = () => ({ ativo: false, curso: "sap", modelo: "constante", saldo: 0, extrato: [], mods: {}, desc: {}, ret: {}, q: {}, xp: 0, dias: [], labs: {}, sims: [], aberto: null, ia: { d: "", n: 0 }, duelos: { d: "", n: 0, v: 0, t: 0 }, certs: {}, veic: "carro", perfil: { nome: "", bio: "", linkedin: "", instagram: "", email: "" } });
let E;
try { const d = JSON.parse(localStorage.getItem(CHAVE)); E = d && typeof d === "object" && CERTS[d.curso] ? { ...novo(), ...d } : novo(); } catch { E = novo(); }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch { avisar("Não foi possível salvar neste navegador."); } };
const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const diaAntes = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dia(d); };
function mover(v, d) { E.saldo += v; E.extrato.unshift({ t: Date.now(), v, d }); }
function pontuar(n) { const antes = nivel(); E.xp += n; if (!E.dias.includes(dia())) E.dias.push(dia()); return nivel() > antes; }
const nivel = (x = E.xp) => Math.floor(Math.sqrt(x / 40)) + 1;
const xpNivel = (n) => 40 * (n - 1) ** 2;
function sequencia() { let n = 0, i = E.dias.includes(dia()) ? 0 : 1; while (E.dias.includes(diaAntes(i++))) n++; return n; }

/* ---------- Cursos ---------- */
const info = (id) => { const c = CURSOS.find((x) => x.id === id); return { ...c, ...(CERTS[id] || {}), pronto: !!CERTS[id] }; };
const qsDe = (c, f = () => true) => QUESTOES.filter((q) => q.cert === c && f(q));
const modulos = (c) => CERTS[c].dominios.map((d) => ({ ...d, id: `${c}-${d.n}`, curso: c, qs: qsDe(c, (q) => q.dominio === d.n), aulas: d.tarefas.map(([cod, nome]) => ({ cod, nome, qs: qsDe(c, (q) => q.tarefa === cod) })) }));
const preco = (m) => (E.desc[m.id] ? Math.ceil(m.peso * (1 - REGRAS.descontoDiag)) : m.peso);
const certa = (id) => !!E.q[id]?.ok;
const dominio = (qs) => (qs.length ? qs.filter((q) => certa(q.id)).length / qs.length : 0);
const prontidao = (c) => Math.round(modulos(c).reduce((s, m) => s + m.peso * dominio(m.qs), 0));
const acertou = (q, sel) => sel.length === q.nCorretas && sel.every((i) => i < q.nCorretas);
const pct = (x) => Math.round(x * 100) + "%";
const cr = (n, risco) => `<span class="cr">${n} ${n === 1 ? "crédito" : "créditos"}${risco ? `<span class="risco">${risco}</span>` : ""}</span>`;
function misturar(v) { v = [...v]; for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; }
// Próxima missão: módulo liberado com menor domínio e, nele, a primeira aula incompleta.
function missao() {
  const abertos = modulos(E.curso).filter((m) => E.mods[m.id] && dominio(m.qs) < 1).sort((a, b) => dominio(a.qs) - dominio(b.qs));
  if (abertos[0]) { const m = abertos[0], a = m.aulas.find((x) => dominio(x.qs) < 1); return { t: a.nome, d: `${m.nome}. ${((k) => k + (k === 1 ? " exercício" : " exercícios"))(a.qs.filter((q) => !certa(q.id)).length)} por acertar.`, h: `#/aula/${E.curso}/${a.cod}`, b: "Começar aula" }; }
  const f = modulos(E.curso).filter((m) => !E.mods[m.id]).sort((a, b) => b.peso / preco(b) - a.peso / preco(a) || b.peso - a.peso)[0];
  if (f) return { t: `Liberar ${f.nome}`, d: `Vale ${f.peso}% da prova.`, h: `#/curso/${E.curso}`, b: "Ver módulos" };
  return { t: "Fazer um simulado", d: "Você acertou todos os exercícios do curso.", h: "#/simulado", b: "Ir para o simulado" };
}

/* ---------- Cidade isométrica ---------- */
const CORES = [["#ffd45c", "#e0a51f", "#f3bb35"], ["#ff8fb8", "#c93b74", "#e65b92"], ["#7fd8f5", "#2585ad", "#46abd3"], ["#8be0b0", "#23875a", "#44b27d"], ["#ffb07c", "#cc5f22", "#ea7f3f"], ["#b7a6f5", "#6450bd", "#8672d8"]];
let ultima = null; // questão recém-acertada, para animar o prédio
function cidade(pecas, titulo) {
  const col = Math.ceil(Math.sqrt(pecas.length * 1.25)), lin = Math.ceil(pecas.length / col), W = 32, H = 16;
  const minX = -lin * W - 70, larg = (col + lin) * W + 140, alt = (col + lin) * H + 190;
  const cy = ((col + lin) * H) / 2, rx = ((col + lin) * W) / 2, mx = ((col - lin) * W) / 2;
  const bolhas = [[-.95, .15, .3], [-.68, .55, .34], [-.32, .82, .36], [.08, .92, .36], [.46, .74, .36], [.8, .4, .34], [1, .08, .27], [-.55, -.35, .3], [.55, -.38, .3], [0, -.72, .34]];
  const nuvem = `<g fill="#fff"><ellipse cx="${mx}" cy="${cy + 14}" rx="${rx * .98}" ry="${cy * 1.02}"/>${bolhas.map(([x, y, r]) => `<ellipse cx="${mx + x * rx * .86}" cy="${cy + 20 + y * cy * .86}" rx="${rx * r}" ry="${rx * r * .56}"/>`).join("")}</g>`;
  const corpo = pecas.map((p, i) => {
    const c = i % col, l = Math.floor(i / col), x = (c - l) * W, y = (c + l) * H, w = W - 3, h = H - 1.5, a = p.feito ? p.alt : 0, k = CORES[p.cor % 6];
    const topo = `M${x} ${y - a}l${w} ${h}l${-w} ${h}l${-w} ${-h}z`;
    let s = p.feito ? `<path d="M${x - w} ${y + h - a}l${w} ${h}v${a}l${-w} ${-h}z" fill="${k[1]}"/><path d="M${x + w} ${y + h - a}l${-w} ${h}v${a}l${w} ${-h}z" fill="${k[2]}"/><path class="piso" d="${topo}" fill="${k[0]}"/>`
      : `<path class="piso" d="${topo}" fill="${p.aberto ? "#d9eefa" : "#f0f4f9"}" stroke="${p.aberto ? "#7fb9da" : "#cfd9e6"}" stroke-width="1.5"/>`;
    if (p.feito) for (let f = 0; f < Math.floor(a / 16) - 0; f++) for (const dx of [.3, .66]) { const wx = x - w + w * dx, wy = y + h - a + h * dx + 6 + f * 15; s += `<path d="M${wx} ${wy}l7 3.5v6l-7 -3.5z" fill="#fff" opacity=".6"/>`; }
    s = `<g class="${p.novo ? "novo" : ""}">${s}</g>`;
    return p.href ? `<a href="${p.href}" aria-label="${esc(p.nome)}"><title>${esc(p.nome)}</title>${s}</a>` : s;
  }).join("");
  return `<svg class="cidade" viewBox="${minX} -95 ${larg} ${alt}" ${pecas[0]?.href ? `role="group"` : `role="img"`} aria-label="${esc(titulo)}">${nuvem}${corpo}</svg>`;
}
const altura = (id) => 20 + ([...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7) % 5) * 13;
const cidadeDe = (c) => cidade(modulos(c).flatMap((m) => m.aulas.flatMap((a) => a.qs.map((q) => ({ cor: m.n - 1, alt: altura(q.id), feito: certa(q.id), aberto: E.mods[m.id], novo: q.id === ultima, href: E.mods[m.id] ? `#/aula/${c}/${a.cod}` : `#/curso/${c}`, nome: `${a.nome}: ${certa(q.id) ? "prédio construído" : E.mods[m.id] ? "terreno livre" : "módulo não liberado"}` })))), "Sua cidade");

/* ---------- Mensagens ---------- */
let tAviso; function avisar(m) { $("#aviso").textContent = m; clearTimeout(tAviso); tAviso = setTimeout(() => ($("#aviso").textContent = ""), 4200); }
function perguntar(t, html, sim) { const d = $("#dlg"); $("#dlg-t").textContent = t; $("#dlg-c").innerHTML = html; $("#dlg-s").textContent = sim; return new Promise((r) => { $("#dlg-s").onclick = () => { d.close(); r(true); }; $("#dlg-n").onclick = () => { d.close(); r(false); }; d.oncancel = () => r(false); d.showModal(); }); }
async function gastar(v, oque) {
  if (E.saldo < v) { if (await perguntar("Faltam créditos", `<p>${esc(oque)} custa ${v} créditos e você tem ${E.saldo}.</p>`, "Comprar créditos")) location.hash = "#/carteira"; return false; }
  if (!(await perguntar(oque, `<p>Custa ${v} ${v === 1 ? "crédito" : "créditos"}. Seu saldo passa de ${E.saldo} para ${E.saldo - v}.</p>`, `Usar ${v} ${v === 1 ? "crédito" : "créditos"}`))) return false;
  mover(-v, oque); return true;
}

/* ---------- Certificação confirmada (verificação simulada no protótipo) ---------- */
const VEICULOS = { carro: ["Carro voador", "Rápido, com rastro de luz"], dirigivel: ["Dirigível", "Grande e fácil de ver de longe"], balao: ["Balão", "Sobe devagar, com chama acesa"] };
const MARCOS = { aws: "Torre dourada", azure: "Torres gêmeas azuis", google: "Farol das quatro cores" };
const curso = (id) => CURSOS.find((c) => c.id === id);
const minhasCerts = () => Object.entries(E.certs).filter(([, c]) => c.ok).map(([id]) => ({ id, codigo: info(id).codigo, nuvem: curso(id).nuvem }));
const euJogador = () => ({ nome: "Você", pontos: E.xp, eu: true, certs: minhasCerts(), veic: E.veic });
let dadosCert = null, dadosPerfil = null; // rascunhos dos formulários
/* Perfil público: só existe para quem tem certificação confirmada. Todos os campos são opcionais. */
const BIOS = ["Trabalho com migração de sistemas legados. Pode me chamar para trocar ideia sobre a prova.", "Estudei uma hora por dia durante três meses. Os simulados fizeram a diferença.", "Procuro novas oportunidades na área de infraestrutura.", "Agora estou estudando para a próxima. Topo formar grupo de estudos."];
function perfilFicticio(nome) { const s = nome.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").trim().replace(/ /g, "-"), k = [...nome].reduce((a, c) => a + c.charCodeAt(0), 0); return { bio: BIOS[k % 4], linkedin: s + "-exemplo", instagram: k % 3 ? s.replace("-", ".") + ".exemplo" : "", email: k % 2 ? s.replace("-", ".") + "@exemplo.com" : "" }; }
function cartao(j) {
  const p = j.eu ? E.perfil : perfilFicticio(j.nome), l = (rot, tx, url) => tx ? `<dt>${rot}</dt><dd>${j.eu ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(tx)}</a>` : esc(tx)}</dd>` : "";
  const cts = l("LinkedIn", p.linkedin, `https://www.linkedin.com/in/${encodeURIComponent(p.linkedin)}`) + l("Instagram", p.instagram && "@" + p.instagram, `https://www.instagram.com/${encodeURIComponent(p.instagram)}`) + l("E-mail", p.email, `mailto:${encodeURIComponent(p.email).replace("%40", "@")}`);
  return `<h3>${esc((j.eu && p.nome) || j.nome)}</h3><p style="margin-top:.35rem">${j.certs.map((c) => `<em class="selo-cert" style="margin:0 .35rem 0 0">${c.codigo}</em>`).join("")}${j.certs.length > 1 ? "Certificações confirmadas" : "Certificação confirmada"}</p>${p.bio ? `<p class="bio">${esc(p.bio)}</p>` : ""}${cts ? `<dl>${cts}</dl>` : ""}${j.eu ? `${p.bio || cts ? "" : `<p>Seu perfil está vazio.</p>`}<p><a href="#/certificado">Editar meu perfil</a></p>` : `<p class="suave">Perfil fictício, para demonstração.</p>`}`;
}
function mostrarCartao(m) { const c = $("#cartao"); if (!c) return; c.hidden = !m; c.innerHTML = m ? `<button class="fechar" data-a="fechar-cartao">Fechar</button>${cartao({ ...m, certs: m.eu ? minhasCerts() : [{ codigo: m.codigo }] })}` : ""; }
function formPerfil() {
  const p = dadosPerfil || E.perfil, campo = (id, rot, dica, max) => `<label>${rot}<input type="text" id="p-${id}" value="${esc(p[id])}" maxlength="${max}" placeholder="${dica}" autocomplete="off"></label>`;
  return `<h2 id="perfil" style="margin-top:2.5rem">Seu perfil público</h2><p class="suave">Aparece quando alguém clica na sua cidade. Preencha só o que quiser mostrar: na versão online, qualquer visitante poderá ver. No protótipo, fica apenas neste navegador.</p><form class="ficha form-perfil" data-f="perfil">${campo("nome", "Nome exibido", "Como quer aparecer", 40)}${campo("linkedin", "LinkedIn", "Usuário ou link do perfil", 200)}${campo("instagram", "Instagram", "@usuario", 200)}${campo("email", "E-mail", "voce@exemplo.com", 120)}<label class="largo">Sobre você<textarea id="p-bio" rows="3" maxlength="240" placeholder="O que faz, o que procura, dicas da prova">${esc(p.bio)}</textarea></label><button class="b forte">Salvar perfil</button></form>`;
}
function vCertificado() {
  const ok = minhasCerts(), pend = Object.entries(E.certs).filter(([, c]) => !c.ok), livres = CURSOS.filter((c) => !E.certs[c.id]), c = E.curso, d = dadosCert || { id: livres.some((x) => x.id === c) ? c : livres[0]?.id, data: "", cod: "" };
  const etapas = CERTS[c] ? [["Fazer o curso", prontidao(c) >= 80, `${prontidao(c)}% de prontidão`], ["Fazer o simulado", E.sims.some((s) => s.c === c), E.sims.some((s) => s.c === c) ? "Entregue" : "Ainda não entregue"], ["Passar na certificação", !!E.certs[c]?.ok, E.certs[c]?.ok ? "Confirmada" : E.certs[c] ? "Em verificação" : "A confirmar"]] : [];
  return `<section class="faixa cert"><div class="cert-topo"><div><h1 tabindex="-1">${ok.length ? `Você é certificado em ${ok.map((x) => x.codigo).join(", ")}` : "Passou na prova? Confirme aqui"}</h1><p>${ok.length ? "Todo mundo vê na arena: seu prédio-marco, o halo dourado e o veículo são exclusivos de quem confirmou." : `Quem confirma a certificação ganha um prédio-marco exclusivo, um veículo voador, um perfil público com seus contatos, ${REGRAS.creditosCert} créditos e ${REGRAS.xpCert} pontos.`}</p>
    <h2 style="margin-top:2rem">Sua trajetória em ${info(c).codigo}</h2><ol class="passos">${etapas.map(([n, f, t]) => `<li class="${f ? "ok" : ""}"><b>${n}</b><br>${t}</li>`).join("")}</ol></div>
    <div class="ceu3d premio" id="premio"><canvas id="c3d" role="img" aria-label="${ok.length ? "Sua cidade com o prédio-marco e o veículo" : "Prévia da sua cidade com o prêmio"}"></canvas><div class="rots" id="rots" aria-hidden="true"></div>${ok.length ? "" : `<p class="dica3d">Prévia do seu prêmio</p>`}</div></div>
  ${ok.length ? formPerfil() : ""}<h2 style="margin-top:2.5rem">Escolha seu veículo</h2><div class="veics">${Object.entries(VEICULOS).map(([k, [n, t]]) => `<button data-a="veiculo" data-id="${k}" aria-pressed="${E.veic === k}"><b>${n}</b>${t}</button>`).join("")}</div>
  ${pend.map(([id, x]) => `<div class="modulo"><header><div><h3>${info(id).codigo} em verificação</h3><span class="suave">Prova em ${x.data.split("-").reverse().join("/")}. Na versão real, a equipe confere o registro no site oficial antes de liberar.</span></div><div class="linha" style="margin:0"><button class="b forte" data-a="cert-aprovar" data-id="${id}">Simular aprovação</button><button class="b" data-a="cert-cancelar" data-id="${id}">Cancelar pedido</button></div></header></div>`).join("")}
  ${livres.length ? `<h2 style="margin-top:2.5rem">Confirmar ${Object.keys(E.certs).length ? "outra" : "uma"} certificação</h2><p class="suave">Protótipo: use um código inventado. Nada é enviado nem conferido de verdade.</p><form class="ficha form-cert" data-f="cert"><label>Certificação<select id="cert-id">${livres.map((x) => `<option value="${x.id}" ${x.id === d.id ? "selected" : ""}>${info(x.id).codigo}, ${info(x.id).nome}</option>`).join("")}</select></label><label>Data da prova<input type="date" id="cert-data" max="${dia()}" value="${esc(d.data)}" required></label><label>Código ou link de verificação<input type="text" id="cert-cod" value="${esc(d.cod)}" maxlength="200" minlength="6" autocomplete="off" required></label><button class="b forte">Enviar para verificação</button></form>` : ""}</section>`;
}

/* ---------- Página inicial pública ---------- */
// Moradores fictícios da metrópole. Os certificados ganham prédio-marco; alguns, veículo.
const MORADORES = (() => {
  const nomes = "Marina Caio Dandara Igor Lívia Renata Tiago Bianca Otávio Júlia Rafael Iara Bruno Helena Davi Cecília André Yasmin Paulo Noemi Vítor Lara Samuel Aline Hugo Tainá Enzo Carla Murilo Rosa Fábio Inês Leandro Clara Jonas Mirela Nilo Sônia Edu Paula Gil Teresa Ravi Elisa Ciro".split(" "), cods = Object.keys(CERTS);
  const marcos = { 5: ["az104", "dirigivel"], 13: ["sap", "carro"], 18: ["ace"], 24: ["dop", ""], 29: ["az104"], 34: ["ace", "balao"], 41: ["sap"] }, comRotulo = [5, 13, 24, 34];
  return nomes.map((n, k) => { const m = marcos[k], id = m ? m[0] : cods[(k * 3) % cods.length]; return { nome: `${n} ${"TRSMPLAC"[k % 8]}.`, pontos: 80 + ((k * 173) % 620), codigo: CERTS[id].codigo, nuvem: m && curso(id).nuvem, veic: m && m[1], rotulo: comRotulo.includes(k) }; });
})();
let calcCurso = "sap", calcSei = new Set();
function calculadora() {
  const ms = modulos(calcCurso), total = ms.reduce((s, m) => s + (calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso), 0);
  return `<div><label for="calc-curso">Certificação</label><br><select id="calc-curso">${Object.keys(CERTS).map((c) => `<option value="${c}" ${c === calcCurso ? "selected" : ""}>${CERTS[c].codigo}, ${CERTS[c].nome}</option>`).join("")}</select>
    <p>Clique nos domínios que você já conhece:</p><div class="pesos">${ms.map((m) => `<button data-a="sei" data-id="${m.id}" style="--p:${m.peso}" aria-pressed="${calcSei.has(m.id)}">${calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso}<span>${m.nome}</span></button>`).join("")}</div></div>
    <div aria-live="polite"><div class="total">${total}</div><h3>créditos pelo curso completo</h3><p>Ao terminar cada módulo com 80% de acertos, 20% do que você pagou volta. Neste curso, até ${ms.reduce((s, m) => s + Math.floor((calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso) * REGRAS.retorno), 0)} créditos.</p></div>`;
}
const semana = (s) => `<div class="semana" aria-hidden="true">${[...s].map((c) => `<i class="${c === "-" ? "" : c}"></i>`).join("")}</div>`;
const modeloHtml = (m, sel) => `<button class="modelo" data-a="modelo" data-id="${m.id}" aria-pressed="${sel}">${semana(m.semana)}<h3>${m.nome}</h3><small>${m.dias} dias, ${m.min} min por dia de estudo</small><p>${m.para}</p></button>`;
const legenda = `<div class="legenda"><span><i style="background:#1c2050"></i>Aula</span><span><i style="background:#e0347d"></i>Laboratório</span><span><i style="background:#ffc933"></i>Revisão</span><span><i style="background:#1fa463"></i>Simulado</span></div>`;
function vPublica() {
  return `<section class="ceu3d vitrine" id="metropole"><canvas id="c3d" role="img" aria-label="Cidade 3D sobre uma nuvem. Cada prédio é um aluno; os certificados têm prédios dourados e veículos voadores."></canvas><div class="rots" id="rots"></div><div class="cartao" id="cartao" aria-live="polite" hidden></div><div class="chamada"><h1 tabindex="-1">Estude para a nuvem. Construa a sua.</h1><p>Simulados no nível da prova e preparação completa para certificações AWS, Azure e Google Cloud. Cada acerto ergue um prédio na sua cidade.</p><p>Você paga com créditos que não expiram. Sem mensalidade.</p>
    <div class="linha"><a class="b forte" href="#/comecar">${E.ativo ? "Trocar de certificação" : `Ganhar ${REGRAS.bonus} créditos e começar`}</a></div></div><p class="dica3d">Clique em um prédio. Quem é certificado mostra o perfil. Moradores fictícios, para demonstração.</p></section>
  <section class="faixa clara"><h2>Do primeiro exercício ao prédio que todo mundo vê</h2><ol class="trilha"><li><h3>Faça o curso</h3><p>Cada acerto ergue um prédio e soma pontos.</p></li><li><h3>Encare o simulado</h3><p>Teste seu nível e suba na liga, desafiando outros alunos em duelos.</p></li><li><h3>Passe e confirme</h3><p>Depois de verificada, sua certificação vira um prédio-marco com halo dourado, um veículo voador, um perfil com seus contatos e ${REGRAS.creditosCert} créditos para a próxima.</p></li></ol></section>
  <section class="faixa"><h2>Escolha como se preparar</h2><div class="rolavel"><table class="oferta"><thead><tr><th>Certificação</th><th>Preparação completa</th><th>Simulado rápido</th><th>Simulado completo</th></tr></thead><tbody>${Object.keys(CERTS).map((c) => `<tr><td><b>${CERTS[c].codigo}</b> ${CERTS[c].nome}</td><td>${cr(100)}</td><td>${cr(SIMULADOS.curto.preco)}</td><td>${temCompleto(c) ? cr(SIMULADOS.completo.preco) : `<span class="suave">Em produção</span>`}</td></tr>`).join("")}</tbody></table></div><p>O simulado completo tem ${SIMULADOS.completo.n} questões em ${SIMULADOS.completo.min / 60} horas, com correção comentada no final.</p></section>
  <section class="faixa"><h2>Pague pelo que falta aprender</h2><p>Todo curso custa 100 créditos, divididos pelo peso de cada domínio na prova. O diagnóstico inicial corta pela metade o que você já sabe.</p><div class="calc" id="calc">${calculadora()}</div></section>
  <section class="faixa clara"><div class="trio"><div class="term"><pre><span class="cmd">$ aws s3api get-public-access-block --bucket notas-fiscais</span>
"BlockPublicPolicy": <span class="ruim">false</span>
<span class="cmd">$ aws s3api put-public-access-block --bucket notas-fiscais ...</span>
<span class="bom">Acesso público bloqueado. Falta 1 passo.</span></pre></div><div><h2>Laboratórios que começam com algo quebrado</h2><p>Um bucket exposto, uma porta aberta, um deploy que derrubou a loja. Você conserta pelo terminal, sem risco de fatura na sua conta.</p></div>
    <div><h2>Um plano pronto para a sua rotina</h2><p>Escolha um modelo e receba a semana montada, com aula, laboratório, revisão e simulado nos dias certos.</p>${legenda}</div><div>${semana("aalaars")}</div></div></section>
  <section class="faixa"><h2>Pacotes de créditos</h2><p class="suave">Valores de exemplo do protótipo.</p>${pacotes(false)}</section>`;
}
const pacotes = (comprar) => `<div class="precos">${PACOTES.map((p, i) => `<div class="preco"><strong>${p.c}</strong>créditos por R$ ${p.r}<p>${p.d}</p>${comprar ? `<div class="linha"><button class="b forte" data-a="comprar" data-i="${i}">Comprar ${p.c}</button></div>` : ""}</div>`).join("")}</div>`;

/* ---------- Boas-vindas e diagnóstico ---------- */
let B = null;
function vComecar() {
  B ||= { passo: 1, curso: null, modelo: null };
  if (B.passo === 1) return `<section class="faixa"><h1 tabindex="-1">Qual certificação você quer?</h1><p class="suave">Passo 1 de 3</p>${CURSOS.map((c) => { const x = info(c.id); return `<div class="curso"><i class="${c.nuvem}"></i><div><h3>${x.codigo} ${x.nome}</h3><span class="suave">${NUVENS[c.nuvem]}, nível ${c.nivel.toLowerCase()}</span></div><span></span>${x.pronto ? `<button class="b" data-a="escolher" data-id="${c.id}" aria-label="Escolher ${x.codigo}">Escolher</button>` : `<span class="suave">Em produção</span>`}</div>`; }).join("")}</section>`;
  if (B.passo === 2) return `<section class="faixa"><h1 tabindex="-1">Como é a sua rotina?</h1><p class="suave">Passo 2 de 3. Você pode trocar de modelo quando quiser.</p>${legenda}<div class="modelos">${MODELOS.map((m) => modeloHtml(m, false)).join("")}</div></section>`;
  if (B.passo === 3) { const q = B.qs[B.i]; return `<section class="faixa curto"><p class="suave">Passo 3 de 3. Diagnóstico, pergunta ${B.i + 1} de ${B.qs.length}</p><h1 class="enun" tabindex="-1">${txt(q.enunciado)}</h1>${opcoes(q, B.ordem)}<div class="linha"><button class="b forte" data-a="diag">Responder</button><button class="b" data-a="naosei">Não sei</button></div></section>`; }
  const ms = modulos(B.curso), sabe = ms.filter((m) => B.sabe.includes(m.id)), tot = ms.reduce((s, m) => s + (sabe.includes(m) ? Math.ceil(m.peso / 2) : m.peso), 0);
  return `<section class="faixa curto"><h1 tabindex="-1">Seu curso ficou em ${tot} créditos</h1><p>${sabe.length ? `Você acertou ${sabe.length} de ${ms.length} perguntas. Os módulos correspondentes custam metade.` : "O diagnóstico não encontrou módulos para dar desconto. O curso cobre tudo desde o início."}</p>${ms.map((m) => `<div class="curso" style="grid-template-columns:minmax(0,1fr) auto"><span>${m.nome}</span>${sabe.includes(m) ? cr(Math.ceil(m.peso / 2), m.peso) : cr(m.peso)}</div>`).join("")}<div class="linha"><button class="b forte" data-a="entrar">${E.ativo ? "Ir para a minha cidade" : `Receber ${REGRAS.bonus} créditos e entrar`}</button></div></section>`;
}
const novaOrdem = (q) => misturar(q.alternativas.map((_, i) => i));
const opcoes = (q, ordem, sel = []) => `<p><b>${q.nCorretas > 1 ? `Marque ${q.nCorretas}` : "Marque uma"}</b></p><fieldset aria-label="Alternativas">${ordem.map((o) => `<label class="op"><input type="${q.nCorretas > 1 ? "checkbox" : "radio"}" name="op" value="${o}" ${sel.includes(o) ? "checked" : ""}><span>${txt(q.alternativas[o][0])}</span></label>`).join("")}</fieldset>`;
const corrigidas = (q, ordem, sel) => ordem.map((o) => `<div class="op fixa ${o < q.nCorretas ? "boa" : sel.includes(o) ? "ma" : ""}"><span>${o < q.nCorretas ? `<b class="bom">Correta. </b>` : sel.includes(o) ? `<b class="ruim">Sua resposta. </b>` : ""}${txt(q.alternativas[o][0])}<small>${txt(q.alternativas[o][1])}</small></span></div>`).join("");
const marcadas = () => $$("[name=op]:checked").map((x) => +x.value);
const ficha = (k) => { const f = SERVICOS[k]; return `<article class="ficha"><h3>${f[0]}</h3><p>${txt(f[1])}</p><ul>${f[2].map((x) => `<li>${txt(x)}</li>`).join("")}</ul><b>O que proporciona</b>${txt(f[3])}<b>Não confunda</b>${txt(f[4])}</article>`; };

/* ---------- Início ---------- */
function vInicio() {
  const c = info(E.curso), qs = qsDe(E.curso), feitos = qs.filter((q) => certa(q.id)).length, m = missao(), mod = MODELOS.find((x) => x.id === E.modelo), hoje = (new Date().getDay() + 6) % 7, n = nivel(), s = sequencia();
  const nomeAt = { a: "Aula", l: "Lab", r: "Rever", s: "Prova", "-": "Livre" };
  const h = `<section class="palco inicio"><div><div><h1 tabindex="-1">${feitos ? `Sua cidade tem ${feitos} ${feitos === 1 ? "prédio" : "prédios"}` : "Sua cidade começa aqui"}</h1><p>${c.codigo} ${c.nome}. ${qs.length - feitos} terrenos ainda livres: cada exercício certo ergue um prédio.</p>
    <h2 style="margin-top:1.75rem">Próxima missão</h2><h3 style="margin-top:.5rem">${m.t}</h3><p>${m.d}</p><div class="linha"><a class="b forte" href="${m.h}">${m.b}</a><a class="b" href="#/certificado">${minhasCerts().length ? "Ver meu prêmio" : "Passei na prova"}</a></div></div>${cidadeDe(E.curso)}</div></section>
  <section class="faixa"><div class="painel"><div><h2>Prontidão: ${prontidao(E.curso)}%</h2><p class="suave">Seus acertos, ponderados pelo peso de cada domínio.</p>${modulos(E.curso).map((x) => `<p style="margin-top:.8rem">${x.nome}, ${pct(dominio(x.qs))}</p><div class="barra"><i style="width:${pct(dominio(x.qs))}"></i></div>`).join("")}</div>
    <div><h2>Sua semana</h2><p class="suave">Modelo ${mod.nome}, ${mod.min} min por dia de estudo. <a href="#/planos">Trocar modelo</a></p><div class="dias">${["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => `<div class="${i === hoje ? "hoje " : ""}${i <= hoje && E.dias.includes(diaAntes(hoje - i)) ? "foi" : ""}">${d}<br>${nomeAt[mod.semana[i]]}</div>`).join("")}</div><p class="suave">Amarelo marca os dias em que você estudou.</p></div>
    <div><h2>Nível ${n}</h2><p class="suave">${E.xp} pontos. Faltam ${xpNivel(n + 1) - E.xp} para o nível ${n + 1}.</p><div class="barra" style="margin-top:.8rem"><i style="width:${pct((E.xp - xpNivel(n)) / (xpNivel(n + 1) - xpNivel(n)))}"></i></div><h3 style="margin-top:1.5rem">${s ? `${s} ${s === 1 ? "dia seguido" : "dias seguidos"}` : "Comece uma sequência hoje"}</h3><p class="suave">Acerte um exercício por dia para manter.</p><div class="linha"><a class="b" href="#/conquistas">Ver conquistas</a></div></div></div></section>`;
  ultima = null; return h;
}

/* ---------- Cursos e aulas ---------- */
let filtroN = "";
function vCursos() {
  return `<section class="faixa"><h1 tabindex="-1">Cursos</h1><div class="linha"><button class="b ${filtroN ? "" : "forte"}" data-a="nuvem" data-id="" aria-pressed="${!filtroN}">Todas</button>${Object.entries(NUVENS).map(([k, n]) => `<button class="b ${filtroN === k ? "forte" : ""}" data-a="nuvem" data-id="${k}" aria-pressed="${filtroN === k}">${n}</button>`).join("")}</div>
  ${CURSOS.filter((c) => !filtroN || c.nuvem === filtroN).map((c) => { const x = info(c.id); return `<div class="curso"><i class="${c.nuvem}"></i><div><h3>${x.codigo} ${x.nome}</h3><span class="suave">${NUVENS[c.nuvem]}, nível ${c.nivel.toLowerCase()}${x.pronto ? `, ${qsDe(c.id).length} exercícios` : ""}</span></div>${x.pronto ? cr(modulos(c.id).reduce((s, m) => s + preco(m), 0)) : "<span></span>"}${x.pronto ? `<a class="b" href="#/curso/${c.id}" aria-label="Ver ${x.codigo}">Ver curso</a>` : `<span class="suave">Em produção</span>`}</div>`; }).join("")}</section>`;
}
function vCurso(id) {
  if (!CERTS[id]) return vNada();
  const c = info(id);
  return `<section class="faixa"><a href="#/cursos">Voltar aos cursos</a><h1 tabindex="-1" style="margin-top:1rem">${c.codigo} ${c.nome}</h1><p class="suave">Libere só os módulos de que precisa. O preço é o peso do domínio na prova${c.nuvem === "aws" ? "" : ", em valor aproximado"}.</p>${id !== E.curso ? `<div class="linha"><button class="b" data-a="focar" data-id="${id}">Tornar meu curso principal</button></div>` : ""}
  ${modulos(id).map((m) => { const ab = E.mods[m.id], p = preco(m); return `<div class="modulo"><header><div><h3>${m.nome}</h3><span class="suave">${m.peso}% da prova, ${m.qs.length} exercícios${ab ? `, ${pct(dominio(m.qs))} certos` : ""}${E.ret[m.id] ? `, ${E.ret[m.id]} créditos devolvidos` : ""}</span></div>${ab ? "" : `<div class="linha" style="margin:0">${E.desc[m.id] ? cr(p, m.peso) : cr(p)}<button class="b" data-a="liberar" data-id="${m.id}" aria-label="Liberar ${m.nome}">Liberar</button></div>`}</header>
  ${ab ? `<ul class="aulas">${m.aulas.map((a) => `<li><a href="#/aula/${id}/${a.cod}"><span>${a.nome}</span><span class="suave">${a.qs.filter((q) => certa(q.id)).length} de ${a.qs.length}</span></a></li>`).join("")}</ul>` : ""}</div>`; }).join("")}</section>`;
}
let A = null;
function vAula(c, cod) {
  const m = CERTS[c] && modulos(c).find((x) => x.aulas.some((a) => a.cod === cod)); if (!m) return vNada();
  if (!E.mods[m.id]) return vCurso(c);
  const a = m.aulas.find((x) => x.cod === cod), fs = [...new Set(a.qs.flatMap((q) => SERVICOS_POR_QUESTAO[q.id] || []))];
  if (!A || A.id !== c + cod) A = { id: c + cod, i: -1, qs: a.qs };
  const volta = `<a href="#/curso/${c}">Voltar ao curso</a>`;
  if (A.i < 0) return `<section class="faixa curto">${volta}<h1 tabindex="-1" style="margin-top:1rem">${a.nome}</h1><p class="suave">${m.nome}. Leia as fichas e pratique com ${a.qs.length} exercícios. Você pode voltar às fichas quando quiser.</p>${fs.map(ficha).join("")}<div class="linha"><button class="b forte" data-a="praticar">Praticar</button></div></section>`;
  if (A.i >= A.qs.length) return `<section class="faixa curto"><h1 tabindex="-1">Aula praticada</h1><p>${a.qs.filter((q) => certa(q.id)).length} de ${a.qs.length} exercícios certos. O módulo está em ${pct(dominio(m.qs))}.</p>${E.ret[m.id] ? `<p><b>Você já recebeu ${E.ret[m.id]} créditos de volta por este módulo.</b></p>` : `<p>Com todos os exercícios respondidos e 80% de acertos no módulo, ${Math.floor((E.mods[m.id] || 0) * REGRAS.retorno)} créditos voltam para você.</p>`}<div class="linha"><a class="b forte" href="#/inicio">Ver minha cidade</a><button class="b" data-a="praticar">Praticar de novo</button><a class="b" href="#/curso/${c}">Outras aulas</a></div></section>`;
  const q = A.qs[A.i]; A.ordem ||= novaOrdem(q);
  return `<section class="faixa curto">${volta}<p class="suave">Exercício ${A.i + 1} de ${A.qs.length}</p><h1 class="enun" tabindex="-1">${txt(q.enunciado)}</h1>
  ${A.sel ? `<h2 id="ver" tabindex="-1" class="${A.ok ? "bom" : "ruim"}" style="margin-top:1.5rem">${A.ok ? `Certo, +${A.xp} pontos` : "Ainda não"}</h2>${corrigidas(q, A.ordem, A.sel)}<div class="ficha"><h3>Como resolver</h3><p>${txt(q.resolver)}</p><b>Como executar</b><ol style="margin:.3rem 0;padding-left:1.3rem">${q.executar.map((x) => `<li>${txt(x)}</li>`).join("")}</ol></div><div class="linha"><button class="b forte" data-a="seguir">${A.i + 1 < A.qs.length ? "Próximo exercício" : "Concluir aula"}</button><button class="b" data-a="tutor">Perguntar ao tutor</button></div>`
  : `${opcoes(q, A.ordem)}${A.pista ? `<div class="ficha"><h3>Pista</h3><p>${txt(q.resolver)}</p></div>` : ""}<div class="linha"><button class="b forte" data-a="responder">Responder</button>${A.pista ? "" : `<button class="b" data-a="pista">Ver pista (vale metade dos pontos)</button>`}</div>`}</section>`;
}
function conferirRetorno(c) { for (const m of modulos(c)) if (E.mods[m.id] && !E.ret[m.id] && m.qs.every((q) => E.q[q.id]) && dominio(m.qs) >= REGRAS.metaRetorno) { const v = Math.floor(E.mods[m.id] * REGRAS.retorno); if (v > 0) { E.ret[m.id] = v; mover(v, `Retorno por domínio: ${m.nome}`); return v; } } return 0; }

/* ---------- Laboratórios ---------- */
let Lb = null;
function vLabs() { return `<section class="faixa"><h1 tabindex="-1">Laboratórios</h1><p class="suave">Cada um começa com um incidente. O ambiente é simulado: nada é criado em uma conta real.</p>${LABS.map((l) => `<div class="curso"><i class="${l.nuvem}"></i><div><h3>${l.nome}</h3><span class="suave">${NUVENS[l.nuvem]}, ${l.tempo}${E.labs[l.id]?.fim ? ", resolvido" : ""}</span></div>${E.labs[l.id] ? "<span></span>" : cr(REGRAS.lab)}<button class="b" data-a="lab" data-id="${l.id}" aria-label="${E.labs[l.id] ? "Abrir" : "Iniciar"} ${l.nome}">${E.labs[l.id] ? "Abrir" : "Iniciar"}</button></div>`).join("")}</section>`; }
function vLab(id) {
  const l = LABS.find((x) => x.id === id); if (!l) return vNada(); if (!E.labs[id]) return vLabs();
  if (!Lb || Lb.id !== id) Lb = { id, p: 0, ajuda: 0, usou: false, log: [["", "Terminal simulado. Digite o comando e tecle Enter. Use `ajuda` para uma dica."]] };
  const fim = Lb.p >= l.passos.length;
  return `<section class="faixa"><a href="#/labs">Voltar aos laboratórios</a><h1 tabindex="-1" style="margin-top:1rem">${l.nome}</h1><p>${txt(l.historia)}</p><div class="lab"><div><div class="estado ${Lb.p >= 2 ? "ok" : ""}"><b>${l.alvo}</b><span>${l.estados[Lb.p]}</span></div><ol class="passos">${l.passos.map((s, i) => `<li class="${i < Lb.p ? "ok" : i === Lb.p ? "atual" : ""}">${txt(s.o)}</li>`).join("")}</ol>${fim ? `<h2 class="bom" style="margin-top:1.25rem">Incidente resolvido</h2><p>${txt(l.fim)}</p><div class="linha"><button class="b" data-a="lab-de-novo">Repetir</button><a class="b forte" href="#/inicio">Ver minha cidade</a></div>` : `<div class="linha"><button class="b" data-a="dica">${Lb.ajuda ? "Mostrar o comando" : "Pedir uma dica"}</button></div>`}</div>
  <div><div class="term" id="term" tabindex="0" role="log" aria-label="Terminal">${Lb.log.map(([k, t]) => `<pre class="${k}">${k === "cmd" ? "$ " + esc(t) : txt(t)}</pre>`).join("")}</div>${fim ? "" : `<form class="entrada" data-f="cmd"><input type="text" id="cmd" aria-label="Comando" autocomplete="off" spellcheck="false" autocapitalize="off"><button class="b forte">Executar</button></form>`}</div></div></section>`;
}
function dica() { const s = LABS.find((x) => x.id === Lb.id).passos[Lb.p]; Lb.log.push(["", Lb.ajuda ? "Comando: `" + s.c + "`" : "Dica: " + s.d]); if (Lb.ajuda) Lb.usou = true; Lb.ajuda = 1; }
function comando(t) {
  const l = LABS.find((x) => x.id === Lb.id), s = l.passos[Lb.p], n = t.trim().replace(/\s+/g, " ").replace(/=(?=\S)/g, "=").replace(/["']/g, "");
  if (!n) return; Lb.log.push(["cmd", t.trim()]);
  if (/^(ajuda|help)$/i.test(n)) return dica();
  if (/^clear$/i.test(n)) { Lb.log = []; return; }
  if (s.tem.every((x) => (" " + n.replace(/(--[\w-]+)=/g, "$1 ") + " ").includes(x))) {
    if (s.s) Lb.log.push(["", s.s]); Lb.p++; Lb.ajuda = 0;
    if (Lb.p < l.passos.length) Lb.log.push(["bom", "Passo concluído."]);
    else { const primeira = !E.labs[l.id].fim; E.labs[l.id].fim = true; const xp = primeira ? (Lb.usou ? REGRAS.xpLab / 2 : REGRAS.xpLab) : 0; Lb.log.push(["bom", `Incidente resolvido.${xp ? ` +${xp} pontos.` : ""}`]); if (xp) pontuar(xp); salvar(); }
  } else Lb.log.push(["ruim", l.passos.slice(0, Lb.p).some((x) => x.tem.every((y) => n.includes(y))) ? "Esse passo já foi feito. Veja o próximo objetivo." : n.split(" ")[0] === s.c.split(" ")[0] ? "O comando não cumpre o objetivo atual. Confira a ação, os nomes e as opções, ou digite `ajuda`." : `Aqui funciona só a CLI deste laboratório: \`${s.c.split(" ")[0]}\`.`]);
}

/* ---------- Arena: liga e duelos (rivais fictícios, simulados no navegador) ---------- */
const RIVAIS = [["Marina T.", 640, "sap", "carro"], ["Caio R.", 480], ["Dandara S.", 350, "az104", "dirigivel"], ["Igor M.", 210], ["Lívia P.", 120]];
const liga = () => [...RIVAIS.map(([nome, pontos, c, veic]) => ({ nome, pontos, veic, certs: c ? [{ id: c, codigo: CERTS[c].codigo, nuvem: curso(c).nuvem }] : [] })), euJogador()].sort((a, b) => b.pontos - a.pontos);
let D = null, cena = null, alvoArena = null;
const duelosGratis = () => Math.max(0, REGRAS.dueloGratis - (E.duelos.d === dia() ? E.duelos.n : 0));
function painelArena() {
  const l = liga(), p = l.findIndex((j) => j.eu), s = l.find((j) => j.nome === alvoArena), g = duelosGratis();
  const falta = p ? `Faltam ${l[p - 1].pontos - l[p].pontos + 1} pontos para passar ${l[p - 1].nome}` : "Você lidera a liga";
  return `<h1 tabindex="-1">${p + 1}º lugar</h1><p>${falta.replace(/\.?$/, ".")}</p><ol class="liga">${l.map((j) => `<li><button data-a="ver-ilha" data-id="${esc(j.nome)}" aria-pressed="${j.nome === alvoArena}" class="${j.eu ? "eu" : ""}"><span>${j.nome}${j.certs.map((x) => ` <em class="selo-cert">${x.codigo}</em>`).join("")}</span><b>${j.pontos}</b></button></li>`).join("")}</ol>
  ${s && s.certs.length ? `<div class="ficha perfil-arena">${cartao(s)}</div>` : ""}
  ${s && !s.eu ? `<button class="b forte" data-a="duelar" data-id="${esc(s.nome)}">Desafiar ${s.nome}</button><p class="suave">${REGRAS.questoesDuelo} questões. Vitória vale ${REGRAS.xpVitoria} pontos. ${g ? `${g} ${g === 1 ? "duelo grátis" : "duelos grátis"} hoje.` : `Custa ${REGRAS.duelo} créditos.`}</p>` : `<p><b>Escolha um rival para duelar.</b></p>`}
  ${s ? `<button class="b" data-a="ver-ilha" data-id="">Ver a liga inteira</button>` : ""}<p class="suave">${E.duelos.t ? `${E.duelos.v} ${E.duelos.v === 1 ? "vitória" : "vitórias"} em ${E.duelos.t} ${E.duelos.t === 1 ? "duelo" : "duelos"}. ` : ""}Rivais fictícios, para demonstração.</p>`;
}
const placar = () => { const a = Date.now(), n = (v) => v.filter((t) => t <= a).length; return [n(D.meus), n(D.dele)]; };
function perguntaDuelo() {
  if (D.fim) { const [m, r] = [D.meus.length, D.dele.length]; return `<h1 tabindex="-1">${D.venci ? "Vitória" : "Derrota"} por ${m} a ${r}</h1><p>${m === r ? `Empate em acertos, decidido pelo tempo. ` : ""}Você ganhou ${D.venci ? REGRAS.xpVitoria : REGRAS.xpDerrota} pontos e está em ${liga().findIndex((j) => j.eu) + 1}º lugar.</p><div class="linha"><button class="b forte" data-a="duelo-sair">Voltar à arena</button></div>${D.qs.map((q, i) => `<div style="margin-top:2.5rem"><h2 class="enun">${i + 1}. ${txt(q.enunciado)}</h2>${corrigidas(q, D.o[i], D.r[i] || [])}</div>`).join("")}`; }
  const q = D.qs[D.i]; return `<div class="linha" style="justify-content:space-between;margin:0"><span>Questão ${D.i + 1} de ${D.qs.length}${D.i ? `. A anterior: ${D.ult ? `<b class="bom">certa</b>` : `<b class="ruim">errada</b>`}` : ""}</span><b id="rel-d" role="timer"></b></div><h1 class="enun" tabindex="-1" style="margin-top:1rem">${txt(q.enunciado)}</h1>${opcoes(q, D.o[D.i])}<div class="linha"><button class="b forte" data-a="duelo-responder">Responder</button></div>`;
}
const vArena = () => D ? `<section class="arena duelo"><div class="ceu3d"><canvas id="c3d" role="img" aria-label="Duas torres, uma por participante. Cada acerto soma um andar."></canvas><div class="rots" id="rots" aria-hidden="true"></div><div class="placar" id="placar" aria-live="polite"></div></div><div class="duelo-q" id="duelo-q">${perguntaDuelo()}</div></section>`
  : `<section class="arena"><div class="ceu3d"><canvas id="c3d" role="img" aria-label="Cidades da liga em nuvens. A melhor colocada voa mais alto."></canvas><div class="rots" id="rots" aria-hidden="true"></div><p class="dica3d">Arraste para girar. Clique em uma cidade para se aproximar.</p></div><div class="painel-arena" id="painel-arena">${painelArena()}</div></section>`;
const textoPlacar = () => { const [m, r] = placar(); return `<b>${m}</b> Você <span>contra</span> ${D.rival.nome} <b>${r}</b>`; };
function montarCena() {
  cena?.fim(); cena = null; const c = $("#c3d"); if (!c) return;
  if ($("#placar")) { cena = Torres(c, $("#rots"), ["Você", D.rival.nome], D.qs.length, () => [D.meus, D.dele], () => (D && D.fim ? (D.venci ? 0 : 1) : -1)); $("#placar").innerHTML = textoPlacar(); }
  else if ($("#metropole")) { const eu = minhasCerts(), g = [...MORADORES]; if (eu.length) g[22] = { nome: "Você", eu: true, pontos: E.xp, codigo: eu[0].codigo, nuvem: eu[0].nuvem, veic: E.veic, rotulo: true }; cena = Metropole(c, $("#rots"), g, mostrarCartao); }
  else if ($("#premio")) { const eu = euJogador(); if (!eu.certs.length) eu.certs = [{ codigo: info(E.curso).codigo, nuvem: curso(E.curso).nuvem }]; eu.pontos = Math.max(eu.pontos, 180); cena = Arena(c, $("#rots"), [eu]); cena?.mirar("Você"); }
  else { cena = Arena(c, $("#rots"), liga(), $("#painel-arena") ? verIlha : null); if (alvoArena && $("#painel-arena")) cena?.mirar(alvoArena); }
  if (!cena) c.parentElement.classList.add("sem3d");
}
function verIlha(nome) { alvoArena = nome || null; $("#painel-arena").innerHTML = painelArena(); cena?.mirar(alvoArena); }
function fecharDuelo() {
  if (!D || D.fim) return; D.fim = true; const ag = Date.now(), fimMeu = ag - D.ini, prazo = REGRAS.minutosDuelo * 60000;
  const total = D.dele.length; let k = 0; D.dele = D.dele.map((t) => (t > ag ? ag + ++k * 350 : t));
  D.venci = D.meus.length > total || (D.meus.length === total && fimMeu < Math.min(D.fimDele, prazo));
  E.duelos.t++; if (D.venci) E.duelos.v++; const subiu = pontuar(D.venci ? REGRAS.xpVitoria : REGRAS.xpDerrota); salvar();
  if ($("#duelo-q")) { $("#duelo-q").innerHTML = perguntaDuelo(); $("#duelo-q h1").focus({ preventScroll: true }); scrollTo(0, 0); topo(); } if (subiu) avisar(`Nível ${nivel()} alcançado`);
}
setInterval(() => { if (!D) return; const p = $("#placar"), h = textoPlacar(); if (p && p.dataset.h !== h) { p.dataset.h = h; p.innerHTML = h; } if (D.fim) return; const f = D.ini + REGRAS.minutosDuelo * 60000 - Date.now(); if (f <= 0) return fecharDuelo(); const r = $("#rel-d"), s = Math.ceil(f / 1000); if (r) r.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }, 300);
// Questões do duelo: módulos liberados mais uma amostra grátis de duas por domínio.
function questoesDuelo(c) { const m = modulos(c).flatMap((x) => { const u = x.qs.filter((q) => q.nCorretas === 1); return E.mods[x.id] ? u : u.slice(0, 2); }); return misturar(m).slice(0, REGRAS.questoesDuelo); }

/* ---------- Simulado ---------- */
let S = null;
const temCompleto = (c) => qsDe(c).length >= SIMULADOS.completo.n;
const guardarS = () => { E.aberto = S && !S.fim ? { ...S, qs: S.qs.map((q) => q.id) } : null; salvar(); };
if (E.aberto && E.aberto.qs.every((id) => porId.has(id))) S = { ...E.aberto, qs: E.aberto.qs.map((id) => porId.get(id)) };
function vSimulado() {
  const c = info(E.curso);
  if (!S) return `<section class="faixa curto"><h1 tabindex="-1">Simulados ${c.codigo}</h1><p>Questões de todos os domínios, com correção comentada no final. Se fechar a página, o simulado continua de onde parou, com o relógio correndo.</p>${Object.entries(SIMULADOS).map(([k, t]) => `<div class="modulo"><header><div><h2>${t.nome}</h2><span class="suave">${t.n} questões em ${t.min >= 60 ? t.min / 60 + " horas, como na prova" : t.min + " minutos"}. Vale ${t.xp} pontos.</span></div>${k === "curto" || temCompleto(E.curso) ? `<div class="linha" style="margin:0">${cr(t.preco)}<button class="b forte" data-a="simular" data-t="${k}" aria-label="Iniciar ${t.nome}">Iniciar</button></div>` : `<span class="suave">Em produção para ${c.codigo}</span>`}</header></div>`).join("")}${E.sims.length ? `<h2 style="margin-top:2.5rem">Resultados</h2><table><thead><tr><th>Data</th><th>Certificação</th><th>Acertos</th></tr></thead><tbody>${E.sims.map((s) => `<tr><td>${new Date(s.t).toLocaleDateString("pt-BR")}</td><td>${CERTS[s.c].codigo}</td><td>${s.ok} de ${s.n}</td></tr>`).join("")}</tbody></table>` : ""}</section>`;
  if (S.fim) { const ok = S.qs.filter((q, i) => acertou(q, S.r[i] || [])).length; return `<section class="faixa curto"><h1 tabindex="-1">${ok} de ${S.qs.length} certas</h1><p>${ok / S.qs.length >= .72 ? "Você passou da faixa de 72%, referência usada neste protótipo." : "Você ficou abaixo da faixa de 72%, referência usada neste protótipo. A próxima missão mira seu ponto mais fraco."}</p><div class="linha"><a class="b forte" href="#/inicio">Ver minha cidade</a><button class="b" data-a="sim-sair">Voltar aos simulados</button></div>${S.qs.map((q, i) => `<div style="margin-top:2.5rem"><h2 class="enun">${i + 1}. ${txt(q.enunciado)}</h2>${corrigidas(q, S.o[i], S.r[i] || [])}</div>`).join("")}</section>`; }
  const q = S.qs[S.i];
  return `<section class="faixa curto"><div class="linha" style="justify-content:space-between;margin:0"><span>Questão ${S.i + 1} de ${S.qs.length}</span><b id="rel" role="timer"></b></div><h1 class="enun" tabindex="-1" style="margin-top:1rem">${txt(q.enunciado)}</h1>${opcoes(q, S.o[S.i], S.r[S.i] || [])}<div class="linha"><button class="b" data-a="sim-ir" data-n="-1" ${S.i ? "" : "disabled"}>Anterior</button>${S.i + 1 < S.qs.length ? `<button class="b forte" data-a="sim-ir" data-n="1">Próxima</button>` : `<button class="b forte" data-a="sim-fim">Entregar simulado</button>`}</div></section>`;
}
function fecharSim() {
  if (!S || S.fim) return; S.fim = true; const ok = S.qs.filter((q, i) => acertou(q, S.r[i] || []));
  E.sims.unshift({ t: Date.now(), c: S.curso, ok: ok.length, n: S.qs.length }); const xpS = SIMULADOS[S.tipo].xp, subiu = pontuar(xpS); guardarS();
  if (location.hash === "#/simulado") render(); avisar(subiu ? `Nível ${nivel()} alcançado` : `+${xpS} pontos pelo simulado`);
}
setInterval(() => { if (S && !S.fim) { const f = S.ate - Date.now(); if (f <= 0) return fecharSim(); const r = $("#rel"), s = Math.ceil(f / 1000); if (r) r.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; } }, 500);

/* ---------- Planos, carteira, conquistas ---------- */
const vPlanos = () => `<section class="faixa"><h1 tabindex="-1">Modelos de plano</h1><p class="suave">Cada coluna é um dia, de segunda a domingo. Clique para adotar o modelo.</p>${legenda}<div class="modelos">${MODELOS.map((m) => modeloHtml(m, m.id === E.modelo)).join("")}</div></section>`;
const vCarteira = () => `<section class="faixa"><h1 tabindex="-1">Você tem ${E.saldo} ${E.saldo === 1 ? "crédito" : "créditos"}</h1><p>Créditos não expiram. Módulos custam o peso do domínio na prova, laboratórios custam ${REGRAS.lab}, simulados de ${SIMULADOS.curto.preco} a ${SIMULADOS.completo.preco}, e o tutor responde ${REGRAS.tutorGratis} perguntas grátis por dia; depois, ${REGRAS.tutor} crédito cada.</p><h2 style="margin-top:2rem">Comprar créditos</h2><p class="suave">Protótipo: os valores são exemplos e nenhuma cobrança é feita.</p>${pacotes(true)}<h2 style="margin-top:2.5rem">Extrato</h2><div class="rolavel"><table><thead><tr><th>Data</th><th>Movimento</th><th>Créditos</th></tr></thead><tbody>${E.extrato.map((x) => `<tr><td>${new Date(x.t).toLocaleDateString("pt-BR")}</td><td>${esc(x.d)}</td><td class="${x.v > 0 ? "bom" : ""}">${x.v > 0 ? "+" : "−"}${Math.abs(x.v)}</td></tr>`).join("")}</tbody></table></div><div class="linha" style="margin-top:2.5rem"><button class="b" data-a="zerar">Recomeçar a demonstração</button></div></section>`;
const SELOS = () => { const n = Object.values(E.q).filter((x) => x.ok).length, l = Object.values(E.labs).filter((x) => x.fim).length; return [["Primeiro tijolo", "Acerte um exercício", n >= 1], ["Quarteirão", "Construa 10 prédios", n >= 10], ["Metrópole", "Construa 50 prédios", n >= 50], ["Plantonista", "Resolva um incidente", l >= 1], ["Multinuvem", "Resolva um incidente em cada nuvem", l >= LABS.length], ["Bom investimento", "Receba créditos de volta", Object.keys(E.ret).length >= 1], ["Ritmo", "Estude 7 dias seguidos", sequencia() >= 7], ["Ensaio geral", "Entregue um simulado", E.sims.length >= 1], ["Prova de fogo", "Entregue um simulado completo", E.sims.some((s) => s.n >= SIMULADOS.completo.n)], ["Certificado", "Confirme uma certificação", minhasCerts().length >= 1], ["Trajetória completa", "Curso, simulado e certificação na mesma prova", minhasCerts().some((x) => CERTS[x.id] && prontidao(x.id) >= 80 && E.sims.some((s) => s.c === x.id))], ["Desafiante", "Vença um duelo", E.duelos.v >= 1], ["Invicto", "Vença 10 duelos", E.duelos.v >= 10], ["Topo da nuvem", "Lidere a liga", liga()[0].eu === true]]; };
function vConquistas() {
  const k = (i) => CORES[i % 6];
  return `<section class="faixa"><h1 tabindex="-1">Conquistas</h1><div class="selos">${SELOS().map(([n, d, ok], i) => `<div class="selo ${ok ? "" : "nao"}"><svg viewBox="-24 -4 48 56" aria-hidden="true"><path d="M0 0l22 11-22 11-22-11z" fill="${k(i)[0]}"/><path d="M-22 11L0 22v28l-22-11z" fill="${k(i)[1]}"/><path d="M22 11L0 22v28l22-11z" fill="${k(i)[2]}"/></svg><div><h3>${n}</h3>${d}${ok ? ". Conquistada" : ""}</div></div>`).join("")}</div><div class="linha" style="margin-top:2.5rem"><a class="b forte" href="#/arena">Ir para a arena</a><a class="b" href="#/certificado">Confirmar certificação</a></div></section>`;
}
const vNada = () => `<section class="faixa"><h1 tabindex="-1">Página não encontrada</h1><div class="linha"><a class="b forte" href="#/inicio">Ir para o início</a></div></section>`;

/* ---------- Tutor (simulado: busca nas fichas, sem modelo de IA) ---------- */
let papo = [["", "Pergunte sobre um serviço ou peça a diferença entre dois. Exemplo: qual a diferença entre SQS e SNS?"]];
const plano = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const VAZIAS = new Set("qual quais que para com uma uns como entre diferenca serve servico servicos aws azure amazon google cloud sobre isso esse essa explique faz fazer the quando usar uso mais dos das por funciona me fale do da de em os as um no na ou vs versus".split(" "));
function buscar(p) {
  const ts = plano(p).split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !VAZIAS.has(t));
  return Object.entries(SERVICOS).map(([k, f]) => { const nome = plano(f[0]).split(/[^a-z0-9]+/).concat(k), corpo = plano(f.flat().join(" ")); return [f, ts.reduce((s, t) => s + (nome.includes(t) ? 10 : t.length > 3 && corpo.includes(t) ? 1 : 0), 0)]; }).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
}
function resposta(p) {
  const r = buscar(p), fortes = r.filter((x) => x[1] >= 10).map((x) => x[0]), lim = (s) => s.replace(/`/g, "");
  if (/diferenca|versus|\bvs\b| ou /.test(plano(p)) && fortes.length > 1) return fortes.slice(0, 2).map((f) => `${f[0]}: ${lim(f[1])}\nUse para: ${lim(f[3])}`).join("\n\n") + `\n\n${lim(fortes[0][4])}`;
  const f = fortes[0] || r[0]?.[0];
  return f ? `${f[0]}: ${lim(f[1])}\n\nO que faz:\n${f[2].map((x) => "• " + lim(x)).join("\n")}\n\n${lim(f[4])}` : "Não encontrei isso no material. Tente o nome do serviço, como Lambda, Azure Policy ou Cloud Run.";
}
const gratis = () => Math.max(0, REGRAS.tutorGratis - (E.ia.d === dia() ? E.ia.n : 0));
function qAtual() { const [n] = rota(); return n === "aula" && A && A.i >= 0 && A.i < A.qs.length && A.sel ? A.qs[A.i] : null; }
function desenharTutor() {
  const q = qAtual(), g = gratis(), sug = q ? (SERVICOS_POR_QUESTAO[q.id] || []).slice(0, 2).map((k) => `O que é ${SERVICOS[k][0].replace(/^(AWS|Amazon) /, "").replace(/ \(.*/, "")}?`) : ["Diferença entre SQS e SNS", "O que é Cloud Run?"];
  $("#tutor").innerHTML = `<header><div><h3>Tutor</h3><p>Versão simulada. ${g ? `${g} ${g === 1 ? "pergunta grátis" : "perguntas grátis"} hoje` : `${REGRAS.tutor} crédito por pergunta`}</p></div><button data-a="tutor">Fechar</button></header><div class="papo" role="log">${papo.map(([k, t]) => `<div class="${k}">${esc(t)}</div>`).join("")}</div><div class="rapidas">${sug.map((s) => `<button data-a="sugestao">${esc(s)}</button>`).join("")}</div><form data-f="ia"><input type="text" id="ia" aria-label="Pergunta" autocomplete="off" maxlength="200"><button class="b forte">Enviar</button></form>`;
  const p = $(".papo"); p.scrollTop = p.scrollHeight;
}
async function perguntarTutor(p) {
  p = p.trim(); if (!p) return;
  if (!E.ativo) return avisar("Crie sua cidade para conversar com o tutor.");
  if (!gratis() && !(await gastar(REGRAS.tutor, "Pergunta ao tutor"))) return;
  if (E.ia.d !== dia()) E.ia = { d: dia(), n: 0 }; E.ia.n++; salvar();
  papo.push(["meu", p], ["", resposta(p)]); desenharTutor(); topo(); $("#ia").focus();
}

/* ---------- Rotas ---------- */
const ROTAS = { "": vPublica, comecar: vComecar, inicio: vInicio, cursos: vCursos, curso: vCurso, aula: vAula, labs: vLabs, lab: vLab, arena: vArena, certificado: vCertificado, simulado: vSimulado, planos: vPlanos, carteira: vCarteira, conquistas: vConquistas };
const rota = () => { const [n, ...a] = location.hash.replace(/^#\/?/, "").split("/"); return [n, a]; };
function topo() {
  const [n] = rota(), it = [["inicio", "Minha cidade", ["inicio"]], ["cursos", "Cursos", ["cursos", "curso", "aula"]], ["labs", "Laboratórios", ["labs", "lab"]], ["simulado", "Simulado", ["simulado"]], ["arena", "Arena", ["arena"]], ["conquistas", "Conquistas", ["conquistas", "certificado"]]];
  $("#topo").innerHTML = `<a class="marca" href="#/">Cúmulo</a>` + (E.ativo ? `<nav aria-label="Principal">${it.map(([h, t, r]) => `<a href="#/${h}" ${r.includes(n) ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><a class="pilula" href="#/carteira" aria-label="Carteira: ${E.saldo} créditos">${cr(E.saldo)}</a><button class="b" data-a="tutor">Tutor</button>` : `<nav></nav><a class="b" href="#/comecar">Começar</a>`);
}
function render(foco = true) {
  let [n, a] = rota(); if (!E.ativo && n && n !== "comecar" && ROTAS[n]) { location.replace("#/comecar"); return; }
  if (n !== "comecar") B = null; if (n !== "aula") A = null; if (n !== "lab") Lb = null; if (n !== "certificado") dadosCert = dadosPerfil = null; if (n !== "arena" && D?.fim) D = null;
  $("#tela").innerHTML = (Object.hasOwn(ROTAS, n) ? ROTAS[n] : vNada)(...a); topo(); montarCena(); if (!$("#tutor").hidden) desenharTutor();
  if (foco) { scrollTo(0, 0); $("#tela h1")?.focus({ preventScroll: true }); }
  const t = $("#term"); if (t) t.scrollTop = t.scrollHeight;
}
addEventListener("hashchange", () => render());

/* ---------- Ações ---------- */
const lerPerfil = () => Object.fromEntries(["nome", "bio", "linkedin", "instagram", "email"].map((k) => [k, $("#p-" + k).value.trim()]));
function salvarPerfil() {
  if (!minhasCerts().length) return; const p = lerPerfil();
  p.linkedin = p.linkedin.replace(/^.*linkedin\.com\/in\//i, "").replace(/[/?#].*$/, ""); try { p.linkedin = decodeURIComponent(p.linkedin); } catch {}
  p.instagram = p.instagram.replace(/^.*instagram\.com\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "");
  const erro = (id, m) => { $("#p-" + id).focus(); avisar(m); };
  if (p.linkedin && !/^[\p{L}\p{N}-]{3,100}$/u.test(p.linkedin)) return erro("linkedin", "Confira o LinkedIn: use o link do perfil ou só o usuário.");
  if (p.instagram && !/^[\w.]{1,30}$/.test(p.instagram)) return erro("instagram", "Confira o Instagram: use só o usuário.");
  if (p.email && !/^[^\s@<>?&]+@[^\s@<>?&]+\.[^\s@<>?&]+$/.test(p.email)) return erro("email", "Confira o e-mail.");
  E.perfil = p; dadosPerfil = null; salvar(); for (const k in p) $("#p-" + k).value = p[k]; avisar("Perfil salvo");
}
function lerCert() { if ($("#p-bio")) dadosPerfil = lerPerfil(); if ($("#cert-id")) dadosCert = { id: $("#cert-id").value, data: $("#cert-data").value, cod: $("#cert-cod").value }; }
function enviarCert() {
  lerCert(); const { id, data, cod } = dadosCert; if (!data || data > dia()) return avisar("Informe a data em que você fez a prova."); if (cod.trim().length < 6) return avisar("Informe o código ou link de verificação.");
  E.certs[id] = { data, cod: cod.trim(), ok: false }; dadosCert = null; salvar(); render(); avisar("Pedido enviado para verificação");
}
const acharMod = (id) => modulos(id.split("-")[0]).find((m) => m.id === id);
function avancarDiag(ok) { const q = B.qs[B.i]; if (ok) B.sabe.push(`${B.curso}-${q.dominio}`); if (++B.i >= B.qs.length) B.passo = 4; else B.ordem = novaOrdem(B.qs[B.i]); render(); }
const ACOES = {
  sei(b) { const id = b.dataset.id; calcSei.has(id) ? calcSei.delete(id) : calcSei.add(id); $("#calc").innerHTML = calculadora(); $(`[data-id="${id}"]`).focus(); },
  escolher(b) { B.curso = b.dataset.id; B.passo = 2; render(); },
  modelo(b) {
    if (rota()[0] === "comecar") { B.modelo = b.dataset.id; B.passo = 3; B.i = 0; B.sabe = []; B.qs = modulos(B.curso).map((m) => misturar(m.qs.filter((q) => q.nCorretas === 1))[0]); B.ordem = novaOrdem(B.qs[0]); return render(); }
    E.modelo = b.dataset.id; salvar(); render(false); $(`[data-id="${E.modelo}"]`).focus(); avisar("Modelo adotado. Sua semana foi atualizada.");
  },
  diag() { const s = marcadas(); if (!s.length) return avisar("Marque uma alternativa ou escolha Não sei."); avancarDiag(acertou(B.qs[B.i], s)); },
  naosei() { avancarDiag(false); },
  entrar() { E.curso = B.curso; E.modelo = B.modelo; B.sabe.forEach((id) => { if (!E.mods[id]) E.desc[id] = 1; }); if (!E.ativo) { E.ativo = true; mover(REGRAS.bonus, "Boas-vindas"); } salvar(); location.hash = "#/inicio"; },
  nuvem(b) { filtroN = b.dataset.id; render(false); $(`[data-a=nuvem][data-id="${filtroN}"]`).focus(); },
  focar(b) { E.curso = b.dataset.id; salvar(); location.hash = "#/inicio"; },
  async liberar(b) { const m = acharMod(b.dataset.id), p = preco(m); if (await gastar(p, `Módulo ${m.nome}`)) { E.mods[m.id] = p; salvar(); render(false); avisar("Módulo liberado"); } },
  praticar() { A = { id: A.id, qs: A.qs, i: 0 }; render(); },
  pista() { const s = marcadas(); A.pista = true; render(false); s.forEach((v) => ($(`[name=op][value="${v}"]`).checked = true)); },
  responder() {
    const q = A.qs[A.i], s = marcadas(); if (s.length !== q.nCorretas) return avisar(q.nCorretas > 1 ? `Marque ${q.nCorretas} alternativas.` : "Marque uma alternativa.");
    A.sel = s; A.ok = acertou(q, s); const nova = A.ok && !certa(q.id); A.xp = nova ? (A.pista ? REGRAS.xpComPista : REGRAS.xpCerta) : 0;
    E.q[q.id] = { ok: A.ok || certa(q.id) }; let subiu = false; if (A.ok) { subiu = pontuar(A.xp); if (nova) ultima = q.id; }
    const v = conferirRetorno(q.cert); salvar(); render(false); $("#ver").focus({ preventScroll: true }); $("#ver").scrollIntoView({ block: "center" });
    if (v) avisar(`${v} ${v === 1 ? "crédito voltou" : "créditos voltaram"} para você`); else if (subiu) avisar(`Nível ${nivel()} alcançado`); else if (nova) avisar("Um prédio novo na sua cidade");
  },
  seguir() { A = { id: A.id, qs: A.qs, i: A.i + 1 }; render(); },
  async lab(b) { const id = b.dataset.id, l = LABS.find((x) => x.id === id); if (!E.labs[id]) { if (!(await gastar(REGRAS.lab, `Laboratório ${l.nome}`))) return; E.labs[id] = {}; salvar(); } location.hash = "#/lab/" + id; },
  dica() { dica(); render(false); $("#cmd").focus(); },
  "lab-de-novo"() { Lb = null; render(); },
  async simular(b) { const tipo = b.dataset.t, T = SIMULADOS[tipo]; if (!(await gastar(T.preco, `${T.nome} ${CERTS[E.curso].codigo}`))) return; const ms = modulos(E.curso).map((m) => misturar(m.qs)), qs = []; for (let i = 0; qs.length < T.n && i < 99; i++) for (const m of ms) if (m[i] && qs.length < T.n) qs.push(m[i]); S = { tipo, curso: E.curso, qs: misturar(qs), i: 0, r: {}, ate: Date.now() + T.min * 60000 }; S.o = S.qs.map(novaOrdem); guardarS(); render(); },
  "sim-ir"(b) { S.i += +b.dataset.n; guardarS(); render(); },
  "fechar-cartao"() { mostrarCartao(null); $("#c3d").focus?.(); },
  veiculo(b) { lerCert(); E.veic = b.dataset.id; salvar(); const y = scrollY; render(false); scrollTo(0, y); $(`[data-a=veiculo][data-id="${E.veic}"]`).focus({ preventScroll: true }); },
  "cert-aprovar"(b) { const id = b.dataset.id; if (!E.certs[id] || E.certs[id].ok) return; E.certs[id].ok = true; pontuar(REGRAS.xpCert); mover(REGRAS.creditosCert, `Prêmio pela certificação ${info(id).codigo}`); salvar(); render(); avisar(`${MARCOS[curso(id).nuvem]} construída. +${REGRAS.creditosCert} créditos e +${REGRAS.xpCert} pontos`); },
  "cert-cancelar"(b) { if (E.certs[b.dataset.id]?.ok) return; delete E.certs[b.dataset.id]; salvar(); render(); },
  "ver-ilha"(b) { verIlha(b.dataset.id); ($(`#painel-arena [data-a=ver-ilha][data-id="${b.dataset.id}"]`) || $("#painel-arena h1")).focus({ preventScroll: true }); },
  async duelar(b) {
    if (!duelosGratis() && !(await gastar(REGRAS.duelo, "Duelo na arena"))) return;
    const rival = liga().find((j) => j.nome === b.dataset.id), qs = questoesDuelo(E.curso), ini = Date.now(), nota = .4 + rival.pontos / 1600; let t = ini; const dele = [];
    for (const _ of qs) { t += (30 + Math.random() * 45) * 1000; if (Math.random() < nota) dele.push(t); }
    D = { rival, qs, i: 0, r: [], o: qs.map(novaOrdem), meus: [], dele, ini, fimDele: t - ini };
    E.duelos = { ...E.duelos, d: dia(), n: (E.duelos.d === dia() ? E.duelos.n : 0) + 1 }; salvar(); render();
  },
  "duelo-responder"() { const s = marcadas(); if (!s.length) return avisar("Marque uma alternativa."); D.r[D.i] = s; D.ult = acertou(D.qs[D.i], s); if (D.ult) D.meus.push(Date.now()); if (++D.i >= D.qs.length) return fecharDuelo(); $("#duelo-q").innerHTML = perguntaDuelo(); $("#duelo-q h1").focus({ preventScroll: true }); $("#duelo-q").scrollTop = 0; },
  "duelo-sair"() { D = null; render(); },
  async "sim-fim"() { const v = S.qs.length - Object.values(S.r).filter((x) => x.length).length; if (await perguntar("Entregar o simulado?", `<p>${v ? `${v} em branco, que ${v === 1 ? "conta" : "contam"} como erro.` : "Todas as questões foram respondidas."}</p>`, "Entregar")) fecharSim(); },
  "sim-sair"() { S = null; render(); },
  async comprar(b) { const p = PACOTES[b.dataset.i]; if (await perguntar(`Comprar ${p.c} créditos`, `<p>Na versão real, aqui apareceria o pagamento de R$ ${p.r} por Pix ou cartão. No protótipo, os créditos entram sem cobrança.</p>`, "Simular pagamento")) { mover(p.c, `Compra simulada de ${p.c} créditos`); salvar(); render(false); avisar(`${p.c} créditos adicionados`); } },
  async zerar() { if (await perguntar("Recomeçar a demonstração?", "<p>Apaga cidade, créditos e histórico deste protótipo. Não pode ser desfeito.</p>", "Apagar e recomeçar")) { E = novo(); S = null; D = null; alvoArena = null; papo = papo.slice(0, 1); $("#tutor").hidden = true; salvar(); location.hash = "#/"; } },
  tutor() { const t = $("#tutor"); t.hidden = !t.hidden; if (!t.hidden) { desenharTutor(); $("#ia").focus(); } else $("#topo [data-a=tutor]")?.focus(); },
  sugestao(b) { perguntarTutor(b.textContent); }
};
document.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) { $("#aviso").textContent = ""; ACOES[b.dataset.a](b); } });
document.addEventListener("submit", (e) => { const f = e.target.dataset.f; if (!f) return; e.preventDefault(); if (f === "perfil") salvarPerfil(); else if (f === "cert") enviarCert(); else if (f === "cmd") { comando($("#cmd").value); render(false); $("#cmd")?.focus(); } else perguntarTutor($("#ia").value); });
document.addEventListener("change", (e) => { if (e.target.id === "calc-curso") { calcCurso = e.target.value; calcSei.clear(); $("#calc").innerHTML = calculadora(); $("#calc-curso").focus(); } else if (e.target.name === "op" && S && !S.fim && rota()[0] === "simulado") { S.r[S.i] = marcadas(); guardarS(); } });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#tutor").hidden && !$("#dlg").open) ACOES.tutor(); });
render(false);
})();
