(() => {
"use strict";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const txt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

/* ---------- Servidor: a conta, o saldo e as questões vivem lá; aqui fica só a tela ---------- */
const VAZIO = { logado: false, ativo: false, papel: "aluno", curso: "sap", modelo: "constante", saldo: 0, extrato: [], mods: {}, desc: {}, diag: {}, ret: {}, certas: 0, treino: { resta: 0, feitas: 0 }, xp: 0, dias: [], labs: {}, sims: [], ia: { d: "", n: 0 }, duelos: { d: "", n: 0, v: 0, t: 0 }, certs: {}, veic: "carro", topo: "piramide", cor: 0, perfil: {}, convites: 0, rede: 0 };
let E = VAZIO, QS = {}; // QS: por certificação, a lista de questões (só o código) e o que já foi acertado
class Erro extends Error { constructor(m, codigo) { super(m); this.codigo = codigo; } }
async function pedir(url, op) {
  let r; try { r = await fetch(url, op); } catch { throw new Erro("Sem conexão com o servidor. Confira a internet e tente de novo.", "rede"); }
  const j = await r.json().catch(() => ({ erro: "O servidor não respondeu como esperado. Tente de novo." })); if (!r.ok) throw new Erro(j.erro || "Tente de novo.", j.codigo);
  if (j.eu?.logado) E = { ...VAZIO, ...j.eu }; if (j.rede !== undefined) E.rede = j.rede; if (Array.isArray(j.q) && QS[j.q[0]]) QS[j.q[0]].q[j.q[1]] = j.ok || QS[j.q[0]].q[j.q[1]] ? 1 : 0; return j;
}
const ver = (n, q = {}) => pedir(`/api/${n}?${new URLSearchParams(q)}`);
const api = (n, corpo = {}) => pedir("/api/" + n, { method: "POST", headers: { "Content-Type": "application/json", "X-Cumulo": "1" }, body: JSON.stringify(corpo) });
function falhou(e) {
  if (!(e instanceof Erro)) console.error(e); avisar(e instanceof Erro ? e.message : "Algo deu errado. Recarregue a página.");
  if (e.codigo === "sessao") { E = VAZIO; location.hash = "#/entrar"; }
}
const dia = (d = new Date()) => d.toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
const diaAntes = (n) => dia(new Date(Date.now() - n * 864e5));
const dataBr = (t) => new Date(t).toLocaleDateString("pt-BR");
const reais = (c) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const nivel = (x = E.xp) => Math.floor(Math.sqrt(x / 40)) + 1;
const xpNivel = (n) => 40 * (n - 1) ** 2;
function sequencia() { let n = 0, i = E.dias.includes(dia()) ? 0 : 1; while (E.dias.includes(diaAntes(i++))) n++; return n; }

/* ---------- Cursos ---------- */
const info = (id) => ({ ...CERTS[id], ...CURSOS.find((x) => x.id === id) });
const prontos = () => CURSOS.filter((c) => c.pronto), tempo = (m) => (m % 60 ? (m > 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} minutos`) : m === 60 ? "1 hora" : `${m / 60} horas`), faixaF = (c) => `<i style="background:${CORES_F[c.nuvem]}"></i>`;
const lerCurso = async (c) => { if (!CERTS[c]) return; const r = await ver("curso", { c }); QS[c] = { qs: r.qs.map(([id, dominio, tarefa]) => ({ id, dominio, tarefa })), q: r.q }; };
const qsDe = (c, f) => { const v = QS[c]?.qs || []; return f ? v.filter(f) : v; };
const modulos = (c) => CERTS[c].dominios.map((d) => ({ ...d, id: `${c}-${d.n}`, curso: c, qs: qsDe(c, (q) => q.dominio === d.n), aulas: d.tarefas.map(([cod, nome]) => ({ cod, nome, qs: qsDe(c, (q) => q.tarefa === cod) })) }));
const preco = (m) => (E.desc[m.id] ? Math.ceil(m.peso * (1 - REGRAS.descontoDiag)) : m.peso);
const certa = (id, c) => { if (c) return !!QS[c]?.q[id]; for (const k in QS) if (QS[k].q[id]) return true; return false; };
const dominio = (qs) => (qs.length ? qs.filter((q) => certa(q.id)).length / qs.length : 0);
const prontidao = (c) => Math.round(modulos(c).reduce((s, m) => s + m.peso * dominio(m.qs), 0));
const pct = (x) => Math.round(x * 100) + "%";
const cr = (n, risco) => `<span class="cr">${n} ${n === 1 ? "crédito" : "créditos"}${risco ? `<span class="risco">${risco}</span>` : ""}</span>`;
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
// Confirma o gasto. Quem cobra é o servidor, e só até o preço mostrado aqui.
async function gastar(v, oque) {
  if (E.saldo < v) { if (await perguntar("Faltam créditos", `<p>${esc(oque)} custa ${v} créditos e você tem ${E.saldo}.</p>`, "Comprar créditos")) location.hash = "#/carteira"; return false; }
  return perguntar(oque, `<p>Custa ${v} ${v === 1 ? "crédito" : "créditos"}. Seu saldo passa de ${E.saldo} para ${E.saldo - v}.</p>`, `Usar ${v} ${v === 1 ? "crédito" : "créditos"}`);
}

/* ---------- Conta ---------- */
const campo = (id, rot, extra = "", tipo = "text") => `<label>${rot}<input type="${tipo}" id="${id}" ${extra}></label>`;
const SENHA = `minlength="10" maxlength="200" required`;
const suporte = () => (CONTATO ? `Escreva para ${esc(CONTATO)}` : "Fale com o suporte da Certland");
const comGoogle = () => GOOGLE ? `<div class="com-google"><a class="b" href="/api/google/entrar"><img src="/google.svg" alt="" width="20" height="20">Continuar com Google</a><p class="ou"><span>ou use seu e-mail</span></p></div>` : "";
const marcasCad = () => `<label class="marca-op"><input type="checkbox" id="c-visivel" checked><span>Mostrar meu nome na cidade e na liga. Sem isso, você aparece como Anônimo.</span></label><label class="marca-op"><input type="checkbox" id="c-aceite" required><span>Li e aceito os <a href="#/termos" target="_blank">termos de uso</a> e a <a href="#/privacidade" target="_blank">política de privacidade</a>.</span></label>`;
const FALHA_G = { cancelado: "Você cancelou a entrada com o Google.", vencido: "A tentativa venceu ou foi aberta em outro navegador.", email: "Esse e-mail do Google ainda não foi confirmado.", bloqueada: "Esta conta está bloqueada. Fale com o suporte.", muitas: "Muitas tentativas. Aguarde alguns minutos.", erro: "O Google não respondeu como esperado." };
let Pg = null; // cadastro com Google a concluir
const vGoogle = (f) => f || !Pg ? `<section class="faixa estreito"><h1 tabindex="-1">Não deu para entrar com o Google</h1><p>${FALHA_G[f] && Object.hasOwn(FALHA_G, f) ? FALHA_G[f] : FALHA_G.vencido}</p>${comGoogle().replace(/<p class="ou">.*?<\/p>/, "")}<p><a href="#/entrar">Entrar com e-mail e senha</a></p></section>`
  : Pg.existe ? `<section class="faixa estreito"><h1 tabindex="-1">Ligue o Google à sua conta</h1><p>Já existe uma conta com ${esc(Pg.email)}. Digite a senha dela só desta vez; depois você entra direto com o Google.</p><form class="conta" data-f="googleligar">${campo("c-senha", "Senha", `maxlength="200" required autocomplete="current-password"`, "password")}<button class="b forte">Ligar e entrar</button></form><p><a href="#/redefinir">Esqueci a senha</a></p><p>Não reconhece essa conta? ${suporte()}.</p></section>`
  : `<section class="faixa estreito"><h1 tabindex="-1">Falta só confirmar</h1><p>Sua conta será criada com ${esc(Pg.email)}. Você ganha ${REGRAS.bonus} créditos e um prédio na cidade.</p><form class="conta" data-f="googlecriar">${campo("c-nome", "Nome na cidade", `maxlength="40" minlength="2" required autocomplete="nickname" value="${esc(Pg.nome)}"`)}${marcasCad()}<button class="b forte">Criar conta</button></form></section>`;
const vCadastro = (x) => !CADASTRO && x !== "codigo" ? `<section class="faixa estreito"><h1 tabindex="-1">Cadastros fechados</h1><p>Não estamos aceitando contas novas agora. Volte em breve.</p><p>Já tem conta? <a href="#/entrar">Entrar</a></p></section>` : `<section class="faixa estreito"><h1 tabindex="-1">Crie sua conta</h1><p>Você ganha ${REGRAS.bonus} créditos e um prédio na cidade.</p>${comGoogle()}<form class="conta" data-f="cadastro">${campo("c-nome", "Nome na cidade", `maxlength="40" minlength="2" required autocomplete="nickname"`)}${campo("c-email", "E-mail", `maxlength="120" required autocomplete="email"`, "email")}${campo("c-senha", "Senha, com 10 caracteres ou mais", SENHA + ` autocomplete="new-password"`, "password")}
  ${x === "codigo" ? campo("c-codigo", "Código de acesso", `maxlength="40" required autocomplete="off"`) : ""}${marcasCad()}<button class="b forte">Criar conta</button></form><p>Já tem conta? <a href="#/entrar">Entrar</a></p></section>`;
const vEntrar = () => `<section class="faixa estreito"><h1 tabindex="-1">Entre na sua conta</h1>${comGoogle()}<form class="conta" data-f="entrar">${campo("c-email", "E-mail", `maxlength="120" required autocomplete="email"`, "email")}${campo("c-senha", "Senha", `maxlength="200" required autocomplete="current-password"`, "password")}<button class="b forte">Entrar</button></form><p>Ainda não tem conta? <a href="#/cadastro">Criar conta</a></p><p><a href="#/redefinir">Esqueci a senha</a></p></section>`;
const vRedefinir = () => `<section class="faixa estreito"><h1 tabindex="-1">Criar uma senha nova</h1><p>${suporte()} e peça um código. Ele vale por uma hora.</p><form class="conta" data-f="redefinir">${campo("c-email", "E-mail", `maxlength="120" required autocomplete="email"`, "email")}${campo("c-codigo", "Código", `maxlength="20" required autocomplete="one-time-code"`)}${campo("c-senha", "Senha nova, com 10 caracteres ou mais", SENHA + ` autocomplete="new-password"`, "password")}<button class="b forte">Salvar senha nova</button></form></section>`;
const vTermos = () => `<section class="faixa curto texto"><h1 tabindex="-1">Termos de uso</h1><h2>O serviço</h2><p>A Certland oferece exercícios, laboratórios simulados e simulados para estudo. As questões são originais e não reproduzem provas reais. A Certland não tem vínculo com AWS, Microsoft, Google nem com as demais empresas que aplicam as provas, e estudar aqui não garante aprovação.</p><h2>Créditos</h2><p>Créditos liberam conteúdo, não expiram e não podem ser trocados por dinheiro nem transferidos. O preço aparece antes de cada uso.</p><h2>Arrependimento</h2><p>Você pode desistir de uma compra em até 7 dias e receber o valor de volta, como prevê o Código de Defesa do Consumidor. ${suporte()}.</p><h2>Convivência</h2><p>Use nome, texto e contatos seus. Perfis ofensivos ou falsos podem ser limpos ou bloqueados. Certificações são conferidas antes de aparecer.</p><h2>Amigos, conversas e recados</h2><p>Conversas só existem entre pessoas que aceitaram a amizade. Trate todos com respeito: não envie propaganda, ofensas nem conteúdo de provas reais. Você pode bloquear ou denunciar a qualquer momento.</p></section>`;
const vPrivacidade = () => `<section class="faixa curto texto"><h1 tabindex="-1">Política de privacidade</h1><p>Responsável pelos dados: ${esc(RESPONSAVEL) || "ainda não informado"}. Contato: ${esc(CONTATO) || "ainda não informado"}.</p><h2>O que guardamos</h2><p>Nome, e-mail, senha cifrada, progresso de estudo, extrato, pedidos, os certificados que você envia, suas amizades, mensagens e recados. Se você entra com o Google, recebemos dele só seu nome, seu e-mail e o identificador da sua conta, e não pedimos acesso a mais nada. O pagamento é feito no Stripe: não recebemos o número do seu cartão.</p><h2>O que outras pessoas veem</h2><p>Seu prédio, seus pontos e a certificação que você estuda aparecem na cidade. Seu nome só aparece se você permitir. O perfil profissional que você preencher (título, cidade, texto, experiência, formação e habilidades) é público, mesmo para quem não tem conta. Certificações confirmadas aparecem com o mês da prova. Contatos só aparecem se você tiver uma certificação confirmada, e apenas para quem entrou na conta. Recados que você aprova ficam públicos no seu perfil.</p><h2>Conversas</h2><p>Só você e a outra pessoa veem a conversa no site. Ela fica guardada no nosso banco sem criptografia de ponta a ponta. Quando alguém denuncia uma conversa, as últimas 20 mensagens são enviadas à administração. Desfazer a amizade ou bloquear apaga a conversa para os dois.</p><h2>Com quem compartilhamos</h2><p>Stripe, para pagamentos. Se você escolher entrar com o Google, ele sabe que você acessou o site. As fontes de texto vêm do Google Fonts, que recebe o endereço IP do seu navegador.</p><h2>Cookies</h2><p>Usamos um cookie que mantém você conectado por até 30 dias e, só durante a entrada com o Google, dois cookies que duram até 15 minutos.</p><h2>Seus direitos</h2><p>Em Meu perfil você corrige, baixa ou exclui seus dados. Ao excluir a conta, os registros de pagamento ficam sem ligação com você no nosso banco. Cópias de segurança são apagadas em cerca de uma semana.</p></section>`;

/* ---------- Perfil e aparência ---------- */
const VEICULOS = { carro: ["Carro voador", "Rápido, com rastro de luz"], dirigivel: ["Dirigível", "Grande e fácil de ver de longe"], balao: ["Balão", "Sobe devagar, com chama acesa"] };
const TOPOS = { piramide: "Pirâmide", caixa: "Caixa d'água", antena: "Antena", jardim: "Jardim" }, NOMES_COR = ["Amarelo", "Rosa", "Azul", "Verde", "Laranja", "Roxo"];
const MARCOS = { aws: "Torre dourada", azure: "Torres gêmeas azuis", google: "Farol das quatro cores" };
const curso = (id) => CURSOS.find((c) => c.id === id);
const minhasCerts = () => Object.entries(E.certs).filter(([, c]) => c.ok).map(([id]) => ({ id, codigo: info(id).codigo, nuvem: curso(id).nuvem }));
const euMorador = () => ({ id: E.pub, nome: "Você", eu: true, pontos: E.xp, codigo: info(E.curso).codigo, certs: minhasCerts(), cor: E.cor, topo: E.topo, veic: E.veic });
let rascunho = null; // o que está digitado no perfil, para não perder ao trocar a aparência
const lerPerfil = () => Object.fromEntries(["linkedin", "instagram", "email"].map((k) => [k, $("#p-" + k).value.trim()]));
const guardarRascunho = () => { if ($("#p-linkedin")) rascunho = lerPerfil(); };
function contatos(p) {
  const l = (rot, tx, url) => tx ? `<dt>${rot}</dt><dd><a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow">${esc(tx)}</a></dd>` : "", c = p.contatos;
  const v = c ? l("LinkedIn", c.linkedin, `https://www.linkedin.com/in/${encodeURIComponent(c.linkedin)}`) + l("Instagram", c.instagram && "@" + c.instagram, `https://www.instagram.com/${encodeURIComponent(c.instagram)}`) + l("E-mail", c.email, `mailto:${encodeURIComponent(c.email).replace("%40", "@")}`) : "";
  return v ? `<dl>${v}</dl>` : !c && p.temContatos ? `<p><a href="#/entrar">Entre para ver os contatos</a></p>` : "";
}
const curto = (x, n) => (x.length > n ? x.slice(0, n).replace(/\s+\S*$/, "") + "…" : x);
function cartao(p) {
  if (p.resumo) return `<h3>${esc(p.nome)}</h3><p>Estudando para ${p.codigo}</p><p class="suave">${p.pontos} pontos</p>`;
  return `<h3>${esc(p.nome)}</h3>${p.titulo ? `<p style="margin-top:.2rem">${esc(p.titulo)}</p>` : ""}<p style="margin-top:.35rem">${p.certs.length ? p.certs.map((x) => `<em class="selo-cert" style="margin:0 .35rem 0 0">${x.codigo}</em>`).join("") + (p.certs.length > 1 ? "Certificações confirmadas" : "Certificação confirmada") : `Estudando para ${p.codigo}`}</p><p class="suave">${p.pontos} pontos</p>${p.bio ? `<p class="bio">${esc(curto(p.bio, 160))}</p>` : ""}${contatos(p)}<div class="linha">${p.eu ? `<a class="b" href="#/curriculo">Editar meu perfil</a>` : botaoAmigo(p)}<a class="b" href="#/pessoa/${p.id}">Ver perfil</a></div>`;
}
const botaoAmigo = (p) => !E.logado ? `<a class="b forte" href="#/entrar">Entrar para adicionar</a>` : { nenhuma: `<button class="b forte" data-a="convidar" data-id="${p.id}">Adicionar amigo</button>`, enviado: `<span class="suave">Convite enviado</span>`, recebido: `<button class="b forte" data-a="amigo-aceitar" data-id="${p.id}">Aceitar convite</button>`, amigo: `<a class="b forte" href="#/conversa/${p.id}">Conversar</a>`, bloqueado: `<button class="b" data-a="desbloquear" data-id="${p.id}">Desbloquear</button>` }[p.relacao] || "";

/* ---------- Rede: amigos, conversa e recados ---------- */
let Am = null, Cv = null, Ps = null;
const quando = (t) => { const d = new Date(t); return dia(d) === dia() ? d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }); };
const selos = (v) => v.map((x) => ` <em class="selo-cert">${x.codigo}</em>`).join(""), linkPessoa = (p) => `<a href="#/pessoa/${p.id}"><b>${esc(p.nome)}</b></a>${selos(p.certs || [])}`;
function vAmigos() {
  const { amigos: a, recebidos: r, enviados: en, recados: rc, bloqueados: bl } = Am;
  return `<section class="faixa curto"><h1 tabindex="-1">Amigos</h1>${E.visivel ? "" : `<p><b>Seu nome está oculto.</b> Para convidar pessoas, <a href="#/perfil">mostre seu nome no perfil</a>.</p>`}
  ${r.length ? `<h2>Convites</h2><ul class="pessoas">${r.map((p) => `<li><div>${linkPessoa(p)}<br><span class="suave">Estudando para ${p.codigo}</span></div><div class="linha"><button class="b forte" data-a="amigo-aceitar" data-id="${p.id}" aria-label="Aceitar ${esc(p.nome)}">Aceitar</button><button class="b" data-a="amigo-recusar" data-id="${p.id}" aria-label="Recusar ${esc(p.nome)}">Recusar</button></div></li>`).join("")}</ul>` : ""}
  ${rc.length ? `<h2>Recados para aprovar</h2><p class="suave">Só aparecem no seu perfil se você publicar.</p><ul class="pessoas">${rc.map((x) => `<li><div>${linkPessoa(x.de)}<p class="bio">${esc(x.texto)}</p></div><div class="linha"><button class="b forte" data-a="recado-aprovar" data-id="${x.id}">Publicar</button><button class="b" data-a="recado-apagar" data-id="${x.id}">Apagar</button></div></li>`).join("")}</ul>` : ""}
  ${r.length || rc.length ? "<h2>Seus amigos</h2>" : ""}${a.length ? `<ul class="pessoas">${a.map((p) => `<li><div>${linkPessoa(p)}${p.novas ? ` <em class="conta-n" aria-label="${p.novas} não lidas">${p.novas}</em>` : ""}<br><span class="suave">${p.ultima ? `${p.ultima.meu ? "Você: " : ""}${esc(p.ultima.texto)} (${quando(p.ultima.t)})` : `Estudando para ${p.codigo}, ${p.pontos} pontos`}</span></div><a class="b ${p.novas ? "forte" : ""}" href="#/conversa/${p.id}" aria-label="Conversar com ${esc(p.nome)}">Conversar</a></li>`).join("")}</ul>` : `<p>Você ainda não tem amigos aqui. Clique em um prédio da cidade e envie um convite.</p><div class="linha"><a class="b forte" href="#/cidade">Encontrar pessoas</a></div>`}
  ${en.length ? `<details><summary>Convites enviados (${en.length})</summary><ul class="pessoas">${en.map((p) => `<li><div>${linkPessoa(p)}</div><span class="suave">Aguardando</span></li>`).join("")}</ul></details>` : ""}${bl.length ? `<details><summary>Pessoas bloqueadas (${bl.length})</summary><ul class="pessoas">${bl.map((p) => `<li><b>${esc(p.nome)}</b><button class="b" data-a="desbloquear" data-id="${p.id}">Desbloquear</button></li>`).join("")}</ul></details>` : ""}</section>`;
}
const balao = (m) => `<div class="${m.meu ? "meu" : ""}">${esc(m.texto)}<time datetime="${new Date(m.t).toISOString()}">${quando(m.t)}</time></div>`;
const vConversa = () => `<section class="faixa curto conversa"><a href="#/amigos">Voltar aos amigos</a><h1 tabindex="-1">${esc(Cv.com.nome)}</h1><p class="suave">Estudando para ${Cv.com.codigo}. <a href="#/pessoa/${Cv.com.id}">Ver perfil</a></p><div class="papo" id="papo-c" role="log" tabindex="0" aria-label="Mensagens">${Cv.msgs.length ? Cv.msgs.map(balao).join("") : `<p class="suave" id="sem-msg">Nenhuma mensagem ainda. Que tal combinar um estudo ou um duelo?</p>`}</div><form data-f="conversa"><textarea id="msg" rows="2" maxlength="1000" aria-label="Mensagem" placeholder="Escreva uma mensagem" required></textarea><button class="b forte">Enviar</button></form><p><button class="lig" data-a="denunciar" data-id="${Cv.com.id}" data-conversa="1">Denunciar conversa</button><button class="lig" data-a="bloquear" data-id="${Cv.com.id}">Bloquear</button></p></section>`;
let lendo = false;
async function novasMsgs() { // busca só o que chegou depois da última mensagem
  if (!Cv || lendo) return; lendo = true; const c = Cv;
  try { const antes = E.rede, r = await ver("conversa", { id: c.com.id, desde: c.msgs.at(-1)?.id || 0 }); if (Cv !== c || !$("#papo-c")) return; if (r.msgs.length) { const p = $("#papo-c"), fim = p.scrollHeight - p.scrollTop - p.clientHeight < 80 || r.msgs.some((m) => m.meu); $("#sem-msg")?.remove(); c.msgs.push(...r.msgs); p.insertAdjacentHTML("beforeend", r.msgs.map(balao).join("")); if (fim) p.scrollTop = p.scrollHeight; } if (E.rede !== antes) topo(); } finally { lendo = false; }
}
setInterval(() => { if (Cv && !document.hidden && rota()[0] === "conversa") novasMsgs().catch((e) => { if (e.codigo !== "rede") { Cv = null; falhou(e); if (e.codigo === "amigo") location.hash = "#/amigos"; } }); }, 4000);
setInterval(() => { if (!E.ativo || document.hidden || Cv) return; const a = E.rede; ver("novos").then(() => { if (E.rede !== a) topo(); }).catch(() => {}); }, 30000);
const ABERTO = { trabalho: "Aberto a oportunidades", ajudar: "Disponível para ajudar quem estuda" }, mesAno = (d) => { const [y, m] = d.split("-"); return new Date(+y, +m - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" }); };
function vPessoa() {
  if (Ps.resumo) return `<section class="faixa curto pessoa">${cartao(Ps)}<div class="linha"><a class="b" href="#/cidade">Voltar para a cidade</a></div></section>`;
  const p = Ps, meu = p.recados.some((r) => r.de.id === E.pub), vazio = p.eu && !p.titulo && !p.bio && !p.experiencias.length;
  return `<section class="faixa curto pessoa"><h1 tabindex="-1">${esc(p.nome)}</h1>${p.titulo ? `<p class="titulo-p">${esc(p.titulo)}</p>` : ""}<p class="suave">${p.cidade ? `${esc(p.cidade)}. ` : ""}Nível ${p.nivel}, ${p.pontos} pontos. Estudando para ${p.codigo}.</p>${p.aberto.length ? `<p>${p.aberto.map((k) => `<span class="etiq forte">${ABERTO[k]}</span>`).join("")}</p>` : ""}
  <div class="linha">${p.eu ? `<a class="b forte" href="#/curriculo">${vazio ? "Preencher meu perfil" : "Editar meu perfil"}</a>` : botaoAmigo(p)}</div>${p.eu && !E.visivel ? `<p><b>Seu nome está oculto, então só você vê esta página.</b> <a href="#/perfil">Mostrar meu nome</a></p>` : ""}
  <h2>Certificações</h2>${p.certificacoes.length ? `<ul class="certs-p">${p.certificacoes.map((c) => `<li>${faixaF(c)}<div><b>${esc(c.nome)}</b> <em class="selo-cert">${c.codigo}</em><br><span class="suave">${NUVENS[c.nuvem]}, ${mesAno(c.data)}. Confirmada pela Certland.</span></div></li>`).join("")}</ul>` : `<p class="suave">${p.eu ? `Nenhuma confirmada. <a href="#/certificado">Confirmar uma certificação</a>` : "Nenhuma confirmada ainda."}</p>`}
  ${p.bio ? `<h2>Sobre</h2><p class="bio">${esc(p.bio)}</p>` : ""}
  ${p.experiencias.length ? `<h2>Experiência</h2>${p.experiencias.map((x) => `<div class="exp"><b>${esc(x.cargo)}</b><br><span class="suave">${x.empresa ? `${esc(x.empresa)}, ` : ""}${x.fim === x.ini ? x.ini : `${x.ini} até ${x.fim || "hoje"}`}</span>${x.texto ? `<p class="bio">${esc(x.texto)}</p>` : ""}</div>`).join("")}` : ""}
  ${p.formacao.length ? `<h2>Formação</h2>${p.formacao.map((x) => `<div class="exp"><b>${esc(x.curso)}</b><br><span class="suave">${[x.escola && esc(x.escola), x.ano].filter(Boolean).join(", ")}</span></div>`).join("")}` : ""}
  ${p.habilidades.length ? `<h2>Habilidades</h2><p>${p.habilidades.map((h) => `<span class="etiq">${esc(h)}</span>`).join("")}</p>` : ""}${((c) => (c ? `<h2>Contatos</h2>${c}` : ""))(contatos(p))}
  <h2>Recados</h2>${p.recados.length ? p.recados.map((r) => `<blockquote>${esc(r.texto)}<footer>${linkPessoa(r.de)}, ${dataBr(r.t)}${p.eu || r.de.id === E.pub ? ` <button class="lig" data-a="recado-apagar" data-id="${r.id}">Apagar</button>` : ""}</footer></blockquote>`).join("") : `<p class="suave">${p.eu ? "Recados de amigos aparecem aqui depois que você publica." : "Nenhum recado publicado."}</p>`}
  ${p.relacao === "amigo" && !meu ? `<form class="conta" data-f="recado"><label>Deixar um recado público<textarea id="rec" rows="3" maxlength="280" required placeholder="Como foi estudar ou trabalhar com esta pessoa"></textarea></label><p class="suave">${esc(p.nome)} precisa aprovar antes de aparecer aqui.</p><button class="b forte">Enviar recado</button></form>` : ""}
  ${p.eu || !E.logado ? "" : `<p class="acoes-p">${p.relacao === "amigo" ? `<button class="lig" data-a="desfazer" data-id="${p.id}">Desfazer amizade</button>` : ""}${p.relacao === "bloqueado" ? "" : `<button class="lig" data-a="bloquear" data-id="${p.id}">Bloquear</button>`}<button class="lig" data-a="denunciar" data-id="${p.id}">Denunciar perfil</button></p>`}</section>`;
}

/* Edição do perfil profissional. As linhas entram e saem sem redesenhar a página, para não perder o que foi digitado. */
const cx = (k, rot, val = "", extra = "") => `<label>${rot}<input type="text" data-k="${k}" value="${esc(val ?? "")}" autocomplete="off" ${extra}></label>`, ANO = `inputmode="numeric" maxlength="4" pattern="[0-9]{4}" title="Ano com 4 números"`;
const LINHAS = {
  exp: (x = {}) => `<fieldset class="linha-p"><legend class="oculto">Experiência</legend>${cx("cargo", "Cargo", x.cargo, 'maxlength="80" required')}${cx("empresa", "Empresa", x.empresa, 'maxlength="80"')}${cx("ini", "Ano de início", x.ini, ANO + " required")}${cx("fim", "Ano de saída (vazio se é o atual)", x.fim, ANO)}<label class="largo">O que você fez<textarea data-k="texto" rows="2" maxlength="400">${esc(x.texto || "")}</textarea></label><button type="button" class="lig" data-a="menos-linha">Remover experiência</button></fieldset>`,
  form: (x = {}) => `<fieldset class="linha-p"><legend class="oculto">Formação</legend>${cx("curso", "Curso", x.curso, 'maxlength="100" required')}${cx("escola", "Instituição", x.escola, 'maxlength="80"')}${cx("ano", "Ano de conclusão", x.ano, ANO)}<button type="button" class="lig" data-a="menos-linha">Remover formação</button></fieldset>`
}, MAXL = { exp: 10, form: 6 };
function vCurriculo() {
  const p = E.perfil;
  return `<section class="faixa curto"><a href="#/perfil">Voltar ao perfil</a><h1 tabindex="-1" style="margin-top:1rem">Perfil profissional</h1><p>Tudo aqui é opcional e público. Suas certificações confirmadas entram sozinhas, no topo.</p><form class="form-perfil" data-f="curriculo">
  <label class="largo">Título profissional<input type="text" id="c-titulo" maxlength="100" value="${esc(p.titulo)}" placeholder="Engenheira de nuvem na Empresa X" autocomplete="off"></label><label class="largo">Cidade<input type="text" id="c-cidade" maxlength="60" value="${esc(p.cidade)}" placeholder="Recife, PE" autocomplete="off"></label>
  <label class="largo">Sobre você<textarea id="c-bio" rows="4" maxlength="600" placeholder="O que faz, o que procura, dicas da prova">${esc(p.bio)}</textarea></label>
  <div class="largo">${Object.entries(ABERTO).map(([k, n]) => `<label class="marca-op"><input type="checkbox" name="aberto" value="${k}" ${p.aberto.includes(k) ? "checked" : ""}><span>${n}</span></label>`).join("")}</div>
  <label class="largo">Habilidades, separadas por vírgula (até 15)<input type="text" id="c-hab" maxlength="500" value="${esc(p.habilidades.join(", "))}" placeholder="Terraform, Kubernetes, redes" autocomplete="off"></label>
  <h2 class="largo">Experiência</h2><div class="largo" id="l-exp">${p.experiencias.map(LINHAS.exp).join("")}</div><button type="button" class="b" data-a="mais-linha" data-id="exp">Adicionar experiência</button>
  <h2 class="largo">Formação</h2><div class="largo" id="l-form">${p.formacao.map(LINHAS.form).join("")}</div><button type="button" class="b" data-a="mais-linha" data-id="form">Adicionar formação</button>
  <div class="largo linha"><button class="b forte">Salvar perfil</button><a class="b" href="#/pessoa/${E.pub}">Cancelar</a></div></form></section>`;
}
// Refaz a tela atual depois de uma ação de amizade, na página ou no cartão da cidade.
async function atualizarRede(id) { const n = rota()[0]; if (n === "amigos" || n === "pessoa") { const y = scrollY; await abrir(false); scrollTo(0, y); } else { topo(); if ($("#cartao") && !$("#cartao").hidden) await mostrarCartao({ id }); } }
let pedidoCartao = 0;
async function mostrarCartao(m) {
  const c = $("#cartao"), n = ++pedidoCartao; if (!c) return; if (!m || !m.id) { c.hidden = true; c.innerHTML = ""; return; }
  try { const p = await ver("perfil", { id: m.id }); if (n !== pedidoCartao || !c.isConnected) return; c.hidden = false; c.innerHTML = `<button class="fechar" data-a="fechar-cartao">Fechar</button>${cartao(p)}`; } catch (e) { falhou(e); }
}
function vPerfil() {
  const ok = minhasCerts().length, p = rascunho || E.perfil, cp = (id, rot, dica, max) => `<label>${rot}<input type="text" id="p-${id}" value="${esc(p[id] || "")}" maxlength="${max}" placeholder="${dica}" autocomplete="off"></label>`;
  return `<section class="faixa cert"><div class="cert-topo"><div><h1 tabindex="-1">${esc(E.nome)}</h1><p>${E.xp} pontos, nível ${nivel()}. Estudando para ${info(E.curso).codigo}.</p>
    <form class="conta" data-f="nome">${campo("p-nome", "Nome na cidade", `value="${esc(E.nome)}" maxlength="40" minlength="2" required autocomplete="off"`)}<label class="marca-op"><input type="checkbox" id="p-visivel" ${E.visivel ? "checked" : ""}><span>Mostrar meu nome na cidade e na liga</span></label><button class="b forte">Salvar nome</button></form></div>
    <div class="ceu3d premio" id="premio"><canvas id="c3d" role="img" aria-label="Seu prédio na cidade"></canvas><div class="rots" id="rots" aria-hidden="true"></div></div></div>
  <h2 style="margin-top:2.5rem">Perfil profissional</h2><p>Mostre sua experiência, formação e habilidades junto das suas certificações.</p><div class="linha"><a class="b forte" href="#/curriculo">Editar perfil profissional</a><a class="b" href="#/pessoa/${E.pub}">Ver como os outros veem</a></div>
  <h2 style="margin-top:2.5rem">Seu prédio</h2>${ok ? `<p class="suave">Quem tem certificação confirmada aparece com o prédio-marco. Cor e topo valem para a sua ilha na arena.</p>` : ""}<div class="cores" role="group" aria-label="Cor">${NOMES_COR.map((n, i) => `<button data-a="cor" data-id="${i}" aria-pressed="${E.cor === i}" aria-label="${n}" title="${n}" style="background:${CORES[[0, 1, 2, 3, 4, 5][i]][0]}"></button>`).join("")}</div>
  <div class="veics quatro" role="group" aria-label="Topo">${Object.entries(TOPOS).map(([k, n]) => `<button data-a="topo" data-id="${k}" aria-pressed="${E.topo === k}"><b>${n}</b></button>`).join("")}</div>
  ${ok ? `<h2 style="margin-top:2.5rem">Seu veículo</h2><div class="veics">${Object.entries(VEICULOS).map(([k, [n, t]]) => `<button data-a="veiculo" data-id="${k}" aria-pressed="${E.veic === k}"><b>${n}</b>${t}</button>`).join("")}</div>
  <h2 style="margin-top:2.5rem">Seus contatos</h2><p class="suave">Aparecem no seu perfil só para quem entrou na conta. Preencha o que quiser mostrar.</p>${E.visivel ? "" : `<p><b>Seu nome está oculto, então ninguém vê seus contatos.</b></p>`}<form class="ficha form-perfil" data-f="perfil">${cp("linkedin", "LinkedIn", "Usuário ou link do perfil", 200)}${cp("instagram", "Instagram", "@usuario", 200)}${cp("email", "E-mail de contato", "voce@exemplo.com", 120)}<button class="b forte">Salvar contatos</button></form>`
    : `<h2 style="margin-top:2.5rem">Contatos e veículo</h2><p>Quem confirma uma certificação ganha um prédio-marco, um veículo voador e pode mostrar LinkedIn, Instagram e e-mail no perfil.</p><div class="linha"><a class="b" href="#/certificado">Confirmar certificação</a></div>`}
  <h2 style="margin-top:2.5rem">Conta</h2><p>${esc(E.conta)}</p><div class="linha"><button class="b" data-a="sair">Sair</button><a class="b" href="/api/exportar" download="meus-dados-certland.json">Baixar meus dados</a>${ehAdm() ? `<a class="b forte" href="#/admin">Painel da Certland</a>` : ""}</div>
  <p class="suave">${E.google ? "Você entra com o Google." : ""}${E.google && E.temSenha ? " A senha também funciona." : ""}</p>
  <details><summary>${E.temSenha ? "Trocar a senha" : "Criar uma senha"}</summary>${E.temSenha ? "" : "<p>Assim você também entra com e-mail e senha.</p>"}<form class="conta" data-f="senha">${!E.temSenha ? "" : campo("s-atual", "Senha atual", `required autocomplete="current-password"`, "password")}${campo("s-nova", "Senha nova, com 10 caracteres ou mais", SENHA + ` autocomplete="new-password"`, "password")}<button class="b forte">${E.temSenha ? "Trocar" : "Criar"} senha</button></form></details>
  <details><summary>Excluir a conta</summary><p>Apaga perfil, progresso, certificados e os ${E.saldo} créditos que restam. Não pode ser desfeito.</p><form class="conta" data-f="excluir">${!E.temSenha ? "" : campo("s-excluir", "Senha atual", `required autocomplete="current-password"`, "password")}<button class="b">Excluir minha conta</button></form></details></section>`;
}
function vCertificado() {
  const ok = minhasCerts(), pend = Object.entries(E.certs).filter(([, c]) => !c.ok && !c.recusado), rec = Object.entries(E.certs).filter(([, c]) => c.recusado), livres = CURSOS.filter((c) => !E.certs[c.id] || E.certs[c.id].recusado), c = E.curso;
  const etapas = [["Fazer o curso", prontidao(c) >= 80, `${prontidao(c)}% de prontidão`], ["Fazer o simulado", E.sims.some((s) => s.c === c), E.sims.some((s) => s.c === c) ? "Entregue" : "Ainda não entregue"], ["Passar na certificação", !!E.certs[c]?.ok, E.certs[c]?.ok ? "Confirmada" : E.certs[c] && !E.certs[c].recusado ? "Em verificação" : "A confirmar"]];
  return `<section class="faixa cert"><div class="cert-topo"><div><h1 tabindex="-1">${ok.length ? `Você é certificado em ${ok.map((x) => x.codigo).join(", ")}` : "Passou na prova? Confirme aqui"}</h1><p>${ok.length ? "Todo mundo vê na cidade: seu prédio-marco, o halo dourado e o veículo são exclusivos de quem confirmou." : `Quem confirma a certificação ganha um prédio-marco exclusivo, um veículo voador, um cartão com seus contatos, ${REGRAS.creditosCert} créditos e ${REGRAS.xpCert} pontos.`}</p>${ok.length ? `<div class="linha"><a class="b forte" href="#/perfil">Editar meu perfil</a></div>` : ""}
    <h2 style="margin-top:2rem">Sua trajetória em ${info(c).codigo}</h2><ol class="passos">${etapas.map(([n, f, t]) => `<li class="${f ? "ok" : ""}"><b>${n}</b><br>${t}</li>`).join("")}</ol></div>
    <div class="ceu3d premio" id="premio" data-previa="1"><canvas id="c3d" role="img" aria-label="${ok.length ? "Sua ilha com o prédio-marco e o veículo" : "Prévia da sua ilha com o prêmio"}"></canvas><div class="rots" id="rots" aria-hidden="true"></div>${ok.length ? "" : `<p class="dica3d">Prévia do seu prêmio</p>`}</div></div>
  ${pend.map(([id, x]) => `<div class="modulo"><header><div><h3>${info(id).codigo} em verificação</h3><span class="suave">Prova em ${x.data.split("-").reverse().join("/")}. Vamos conferir o registro antes de liberar o prêmio.</span></div><button class="b" data-a="cert-cancelar" data-id="${id}">Cancelar pedido</button></header></div>`).join("")}${rec.map(([id, x]) => `<div class="modulo"><h3>${info(id).codigo} não foi confirmada</h3><p>${esc(x.motivo)}. Corrija os dados e envie de novo.</p></div>`).join("")}
  ${livres.length ? `<h2 style="margin-top:2.5rem">Confirmar ${ok.length || pend.length ? "outra" : "uma"} certificação</h2><form class="ficha form-cert" data-f="cert"><label>Certificação<select id="cert-id">${livres.map((x) => `<option value="${x.id}" ${x.id === c ? "selected" : ""}>${info(x.id).codigo}, ${info(x.id).nome}</option>`).join("")}</select></label><label>Data da prova<input type="date" id="cert-data" max="${dia()}" required></label><label>Código ou link de verificação<input type="text" id="cert-cod" maxlength="200" minlength="6" autocomplete="off" required></label><button class="b forte">Enviar para verificação</button></form>` : ""}</section>`;
}

/* ---------- Página inicial e cidade: prédios de alunos de verdade ---------- */
let Cid = { total: 0, gente: [] };
const cena3d = (rotulo) => `<canvas id="c3d" role="img" aria-label="${rotulo}"></canvas><div class="rots" id="rots"></div><div class="cartao" id="cartao" aria-live="polite" hidden></div>`;
const moradores = (n) => (n === 1 ? "1 morador" : `${n} moradores`);
function vCidade() {
  const cs = Cid.gente.filter((g) => g.certs.length).length;
  return `<section class="ceu3d vitrine" id="metropole">${cena3d("Cidade 3D com um prédio para cada aluno")}<div class="chamada"><h1 tabindex="-1">${Cid.total ? `A cidade tem ${moradores(Cid.total)}` : "A cidade está começando"}</h1><p>${cs ? `${cs} com certificação confirmada. ` : ""}Quem soma mais pontos mora mais perto do centro.</p></div><p class="dica3d">Arraste para girar. Clique em um prédio.</p></section>
  <section class="faixa"><h2>Moradores</h2>${Cid.total > Cid.gente.length ? `<p class="suave">Os ${Cid.gente.length} com mais pontos.</p>` : ""}<ol class="liga moradores">${Cid.gente.map((g, i) => `<li><button data-a="morador" data-i="${i}" class="${g.eu ? "eu" : ""}"><span>${esc(g.nome)}${g.certs.map((x) => ` <em class="selo-cert">${x.codigo}</em>`).join("")}</span><b>${g.pontos}</b></button></li>`).join("")}</ol></section>`;
}
let calcCurso = "sap", calcSei = new Set();
function calculadora() {
  const ms = modulos(calcCurso), total = ms.reduce((s, m) => s + (calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso), 0);
  return `<div><label for="calc-curso">Certificação</label><br><select id="calc-curso">${prontos().map(({ id: c }) => `<option value="${c}" ${c === calcCurso ? "selected" : ""}>${CERTS[c].codigo}, ${CERTS[c].nome}</option>`).join("")}</select>
    <p>Clique nos domínios que você já conhece:</p><div class="pesos">${ms.map((m) => `<button data-a="sei" data-id="${m.id}" style="--p:${m.peso}" aria-pressed="${calcSei.has(m.id)}">${calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso}<span>${m.nome}</span></button>`).join("")}</div></div>
    <div aria-live="polite"><div class="total">${total}</div><h3>créditos pelo curso completo</h3><p>Ao terminar cada módulo com 80% de acertos, 20% do que você pagou volta. Neste curso, até ${ms.reduce((s, m) => s + Math.floor((calcSei.has(m.id) ? Math.ceil(m.peso / 2) : m.peso) * REGRAS.retorno), 0)} créditos.</p></div>`;
}
const semana = (s) => `<div class="semana" aria-hidden="true">${[...s].map((c) => `<i class="${c === "-" ? "" : c}"></i>`).join("")}</div>`;
const modeloHtml = (m, sel) => `<button class="modelo" data-a="modelo" data-id="${m.id}" aria-pressed="${sel}">${semana(m.semana)}<h3>${m.nome}</h3><small>${m.dias} dias, ${m.min} min por dia de estudo</small><p>${m.para}</p></button>`;
const legenda = `<div class="legenda"><span><i style="background:#1c2050"></i>Aula</span><span><i style="background:#e0347d"></i>Laboratório</span><span><i style="background:#ffc933"></i>Revisão</span><span><i style="background:#1fa463"></i>Simulado</span></div>`;
function vPublica() {
  return `<section class="ceu3d vitrine" id="metropole">${cena3d("Cidade 3D sobre uma nuvem, com um prédio para cada aluno")}<div class="chamada"><h1 tabindex="-1">Certland, mundo das certificações</h1><p>Simulados no nível da prova e preparação completa para certificações AWS, Azure, Google Cloud, CompTIA e outras. Cada acerto ergue um prédio na sua cidade.</p><p>Você paga com créditos que não expiram. Sem mensalidade.</p>
    <div class="linha">${E.ativo ? `<a class="b forte" href="#/inicio">Ir para a minha cidade</a>` : E.logado ? `<a class="b forte" href="#/comecar">Escolher certificação</a>` : `<a class="b forte" href="#/cadastro">Ganhar ${REGRAS.bonus} créditos e começar</a>`}<button class="b" data-a="ir-explorar">Ver certificações</button></div></div><p class="dica3d">${Cid.gente.length ? "Clique em um prédio para ver de quem é." : "Os primeiros terrenos estão livres."}</p></section>
  <section class="faixa" id="explorar"><h2 tabindex="-1">Encontre a sua certificação</h2><p>${CURSOS.length} certificações de ${new Set(CURSOS.map((c) => c.nuvem)).size} fornecedores. Abra uma para ver o conteúdo e responder questões de amostra, sem criar conta.</p>${explorador(8)}</section>
  <section class="faixa clara"><h2>Do primeiro exercício ao prédio que todo mundo vê</h2><ol class="trilha"><li><h3>Faça o curso</h3><p>Cada acerto ergue um prédio e soma pontos.</p></li><li><h3>Encare o simulado</h3><p>Teste seu nível e suba na liga, desafiando outros alunos em duelos.</p></li><li><h3>Passe e confirme</h3><p>Depois de verificada, sua certificação vira um prédio-marco com halo dourado, um veículo voador, um perfil com seus contatos e ${REGRAS.creditosCert} créditos para a próxima.</p></li></ol></section>
  <section class="faixa"><h2>Quanto custa se preparar</h2><ul class="custos"><li><b>${cr(100)}</b> Curso completo de uma certificação, com todos os exercícios.</li><li><b>${cr(REGRAS.treino)}</b> Cada bloco de ${REGRAS.treinoLote} questões de treino.</li><li><b>${cr(SIMULADO.preco)}</b> Um simulado com o mesmo número de questões e o mesmo tempo da prova oficial, corrigido no final.</li></ul></section>
  <section class="faixa clara"><h2>Pague pelo que falta aprender</h2><p>Todo curso custa 100 créditos, divididos pelo peso de cada domínio na prova. O diagnóstico inicial corta pela metade o que você já sabe.</p><div class="calc" id="calc">${calculadora()}</div></section>
  <section class="faixa"><div class="trio"><div class="term"><pre><span class="cmd">$ aws s3api get-public-access-block --bucket notas-fiscais</span>
"BlockPublicPolicy": <span class="ruim">false</span>
<span class="cmd">$ aws s3api put-public-access-block --bucket notas-fiscais ...</span>
<span class="bom">Acesso público bloqueado. Falta 1 passo.</span></pre></div><div><h2>Laboratórios que começam com algo quebrado</h2><p>Um bucket exposto, uma porta aberta, um deploy que derrubou a loja. Você conserta pelo terminal, sem risco de fatura na sua conta.</p></div>
    <div><h2>Um plano pronto para a sua rotina</h2><p>Escolha um modelo e receba a semana montada, com aula, laboratório, revisão e simulado nos dias certos.</p>${legenda}</div><div>${semana("aalaars")}</div></div></section>
  <section class="faixa clara"><h2>Pacotes de créditos</h2>${pacotes(false)}</section>`;
}
const pacotes = (comprar) => `<div class="precos">${PACOTES.map((p, i) => `<div class="preco"><strong>${p.c}</strong>créditos por R$ ${p.r}<p>${p.d}</p>${comprar ? `<div class="linha"><button class="b forte" data-a="comprar" data-i="${i}" ${PAGAMENTO ? "" : "disabled"}>Comprar ${p.c}</button></div>` : ""}</div>`).join("")}</div>`;

/* ---------- Boas-vindas e diagnóstico ---------- */
let B = null;
function vComecar() {
  B ||= quero && info(quero).pronto ? { passo: 2, curso: quero, modelo: null } : { passo: 1, curso: null, modelo: null };
  if (B.passo === 1) return `<section class="faixa"><h1 tabindex="-1">Qual certificação você quer?</h1><p class="suave">Passo 1 de 3. Depois você pode estudar outras.</p>${prontos().map((c) => { const x = info(c.id); return `<div class="curso">${faixaF(c)}<div><h3>${x.codigo} ${x.nome}</h3><span class="suave">${NUVENS[c.nuvem]}, nível ${c.nivel.toLowerCase()}</span></div><span></span>${x.pronto ? `<button class="b" data-a="escolher" data-id="${c.id}" aria-label="Escolher ${x.codigo}">Escolher</button>` : `<span class="suave">Em produção</span>`}</div>`; }).join("")}</section>`;
  if (B.passo === 2) return `<section class="faixa"><h1 tabindex="-1">Como é a sua rotina?</h1><p class="suave">Passo 2 de 3. Certificação escolhida: ${info(B.curso).codigo}. <button class="lig" data-a="outra-cert">Trocar</button> Você pode mudar de modelo quando quiser.</p>${legenda}<div class="modelos">${MODELOS.map((m) => modeloHtml(m, false)).join("")}</div></section>`;
  if (B.passo === 3) { const q = B.qs[B.i]; return `<section class="faixa curto"><p class="suave">Passo 3 de 3. Diagnóstico, pergunta ${B.i + 1} de ${B.qs.length}</p><h1 class="enun" tabindex="-1">${txt(q.enunciado)}</h1>${opcoes(q)}<div class="linha"><button class="b forte" data-a="diag">Responder</button><button class="b" data-a="naosei">Não sei</button></div></section>`; }
  const ms = modulos(B.curso), sabe = ms.filter((m) => B.sabe.includes(m.id)), tot = ms.reduce((s, m) => s + preco(m), 0);
  return `<section class="faixa curto"><h1 tabindex="-1">Seu curso ficou em ${tot} créditos</h1><p>${sabe.length ? `Você acertou ${sabe.length} de ${ms.length} perguntas. Os módulos correspondentes custam metade.` : "O diagnóstico não encontrou módulos para dar desconto. O curso cobre tudo desde o início."}</p>${ms.map((m) => `<div class="curso" style="grid-template-columns:minmax(0,1fr) auto"><span>${m.nome}</span>${E.desc[m.id] ? cr(preco(m), m.peso) : cr(m.peso)}</div>`).join("")}<p>Seu saldo é de ${E.saldo} créditos.</p><div class="linha"><a class="b forte" href="#/inicio">Ir para a minha cidade</a></div></section>`;
}
async function concluirComeco(respostas) { const r = await api("comecar", { curso: B.curso, modelo: B.modelo, respostas }); if (!respostas) { location.hash = "#/inicio"; return; } B.sabe = r.sabe; B.passo = 4; render(); }
// Questão vinda do servidor: { id, enunciado, nCorretas, alts }, já embaralhada. A correção chega só depois da resposta.
const opcoes = (q, sel = []) => `<p><b>${q.nCorretas > 1 ? `Marque ${q.nCorretas}` : "Marque uma"}</b></p><fieldset aria-label="Alternativas">${q.alts.map((a, i) => `<label class="op"><input type="${q.nCorretas > 1 ? "checkbox" : "radio"}" name="op" value="${i}" ${sel.includes(i) ? "checked" : ""}><span>${txt(a)}</span></label>`).join("")}</fieldset>`;
const corrigidas = (c) => c.alts.map((a, i) => { const boa = c.corretas.includes(i), minha = c.sel.includes(i); return `<div class="op fixa ${boa ? "boa" : minha ? "ma" : ""}"><span>${boa ? `<b class="bom">Correta. </b>` : minha ? `<b class="ruim">Sua resposta. </b>` : ""}${txt(a)}<small>${txt(c.coment[i])}</small></span></div>`; }).join("");
const correcoes = (qs) => qs.map((q, i) => `<div style="margin-top:2.5rem"><h2 class="enun">${i + 1}. ${txt(q.enunciado)}</h2>${corrigidas(q)}</div>`).join("");
const marcadas = () => $$("[name=op]:checked").map((x) => +x.value);
const ficha = (f) => `<article class="ficha"><h3>${f[0]}</h3><p>${txt(f[1])}</p><ul>${f[2].map((x) => `<li>${txt(x)}</li>`).join("")}</ul><b>O que proporciona</b>${txt(f[3])}<b>Não confunda</b>${txt(f[4])}</article>`;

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
let filtroN = "", buscaC = "", areaC = "", nivelC = "", limiteC = 0;
const semAcento = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const NIVEIS = ["Fundamentos", "Associado", "Profissional", "Especialista"];
function filtrados() {
  const b = semAcento(buscaC.trim()).split(/\s+/).filter(Boolean), da = areaC && AREAS.find((a) => a.id === areaC).certs, areasDe = (id) => AREAS.filter((a) => a.certs.includes(id)).map((a) => a.nome).join(" ");
  return CURSOS.filter((c) => { if ((filtroN && c.nuvem !== filtroN) || (nivelC && c.nivel !== nivelC) || (da && !da.includes(c.id))) return false; const t = semAcento(`${CERTS[c.id].codigo} ${CERTS[c.id].nome} ${NUVENS[c.nuvem]} ${areasDe(c.id)}`); return b.every((p) => t.includes(p) || t.replace(/-/g, "").includes(p)); })
    .sort((x, y) => y.pronto - x.pronto || NIVEIS.indexOf(x.nivel) - NIVEIS.indexOf(y.nivel));
}
function listaCursos() {
  const v = filtrados(), m = limiteC ? v.slice(0, limiteC) : v;
  if (!v.length) return `<p>Nenhuma certificação com esses filtros.</p><div class="linha"><button class="b" data-a="limpar-filtros">Limpar filtros</button></div>`;
  return `<p class="suave" role="status">${v.length === 1 ? "1 certificação" : `${v.length} certificações`}</p>` + m.map((c) => { const x = info(c.id); return `<div class="curso">${faixaF(c)}<div><h3>${x.codigo} ${x.nome}</h3><span class="suave">${NUVENS[c.nuvem]}, nível ${c.nivel.toLowerCase()}. Prova de ${x.questoes} questões em ${tempo(x.minutos)}${c.pronto ? `. ${c.total} exercícios e ${c.versoes} simulados` : ""}</span></div>${c.pronto ? cr(E.ativo ? modulos(c.id).reduce((s, d) => s + preco(d), 0) : 100) : `<span class="suave">Em produção</span>`}<a class="b" href="#/curso/${c.id}" aria-label="Ver ${x.codigo}">${c.pronto ? "Ver curso" : "Ver prova"}</a></div>`; }).join("") + (m.length < v.length ? `<div class="linha"><a class="b forte" href="#/cursos">Ver todas as ${v.length}</a></div>` : "");
}
const opcao = (k, n, sel) => `<option value="${k}" ${k === sel ? "selected" : ""}>${n}</option>`;
function explorador(limite = 0) {
  limiteC = limite;
  return `<div class="areas" role="group" aria-label="Assunto">${[{ id: "", nome: "Todos os assuntos" }, ...AREAS].map((a) => `<button class="area" data-a="area" data-id="${a.id}" aria-pressed="${a.id === areaC}">${a.nome}</button>`).join("")}</div>
  <div class="linha filtros"><label>Buscar<input type="text" id="busca-c" value="${esc(buscaC)}" placeholder="Código, nome ou assunto" autocomplete="off"></label><label>Fornecedor<select id="filtro-c">${opcao("", "Todos", filtroN)}${Object.keys(NUVENS).filter((k) => CURSOS.some((c) => c.nuvem === k)).map((k) => opcao(k, NUVENS[k], filtroN)).join("")}</select></label><label>Nível<select id="nivel-c">${opcao("", "Todos", nivelC)}${NIVEIS.map((n) => opcao(n, n, nivelC)).join("")}</select></label></div><div id="lista-c">${listaCursos()}</div>`;
}
const vCursos = () => `<section class="faixa"><h1 tabindex="-1">Certificações</h1><p>${CURSOS.length} certificações, ${prontos().length} com curso e simulados disponíveis agora.</p>${explorador()}</section>`;
/* Curso visto por quem ainda não tem conta: conteúdo, preço e questões de amostra. */
let Amo = null, quero = "";
function questaoAmostra() {
  const q = Amo.qs[Amo.i], r = Amo.sel !== null;
  if (!r) return `<p class="suave">Questão ${Amo.i + 1} de ${Amo.qs.length}</p><h3 class="enun">${txt(q.enunciado)}</h3>${opcoes(q)}<div class="linha"><button class="b forte" data-a="amostra-responder">Responder</button></div>`;
  const ok = q.corretas.includes(Amo.sel);
  return `<p class="suave">Questão ${Amo.i + 1} de ${Amo.qs.length}</p><h3 class="enun">${txt(q.enunciado)}</h3><h3 id="ver" tabindex="-1" class="${ok ? "bom" : "ruim"}">${ok ? "Certo" : "Ainda não"}</h3>${corrigidas({ ...q, sel: [Amo.sel] })}<p>${txt(q.resolver)}</p><div class="linha">${Amo.i + 1 < Amo.qs.length ? `<button class="b forte" data-a="amostra-seguir">Próxima questão</button>` : `<a class="b forte" href="#/cadastro">Criar conta e continuar</a>`}</div>`;
}
function vVitrine(id) {
  const c = info(id), ds = CERTS[id].dominios;
  return `<section class="faixa"><a href="#/cursos">Voltar às certificações</a><h1 tabindex="-1" style="margin-top:1rem">${c.codigo} ${c.nome}</h1><p>${NUVENS[c.nuvem]}, nível ${c.nivel.toLowerCase()}.${c.pronto ? ` ${c.total} exercícios comentados e ${c.versoes} simulados completos.` : ""}</p>${provaOficial(id)}
  ${c.pronto ? `<div class="linha"><a class="b forte" href="${E.logado ? "#/comecar" : "#/cadastro"}">${E.logado ? "Continuar" : `Criar conta e ganhar ${REGRAS.bonus} créditos`}</a>${cr(100)}<span class="suave">pelo curso completo, ou só os módulos que quiser</span></div>` : `<p><b>Em produção.</b> As questões desta certificação ainda estão sendo preparadas.</p>`}
  <h2 style="margin-top:2.5rem">O que cai na prova</h2>${ds.map((d, i) => `<details class="dominio-v"><summary><span>${esc(d.nome)}</span><span class="suave">${d.peso}% da prova${c.pronto ? `, ${c.porDominio[i]} exercícios` : ""}</span></summary><ul>${d.tarefas.map((x) => `<li>${esc(x[1])}</li>`).join("")}</ul></details>`).join("")}</section>
  ${Amo?.qs.length ? `<section class="faixa clara"><div class="curto-e"><h2>Experimente uma questão</h2><div id="amostra">${questaoAmostra()}</div></div></section>` : ""}`;
}
function provaOficial(c) { const x = CERTS[c]; return `<p><b>Prova oficial:</b> ${x.questoes} questões em ${tempo(x.minutos)}${x.corte ? `, corte: ${esc(x.corte)}` : ""}. ${x.fonte ? `<a href="${esc(x.fonte)}" target="_blank" rel="noopener noreferrer">Ver fonte</a>` : ""}</p>${x.nota ? `<p class="suave">${esc(x.nota)}</p>` : ""}`; }
function vCurso(id) {
  if (!Object.hasOwn(CERTS, id)) return vNada(); if (!E.ativo) return vVitrine(id);
  const c = info(id), topoC = `<a href="#/cursos">Voltar às certificações</a><h1 tabindex="-1" style="margin-top:1rem">${c.codigo} ${c.nome}</h1>${provaOficial(id)}`;
  if (!c.pronto) return `<section class="faixa">${topoC}<h2 style="margin-top:2rem">Em produção</h2><p>As questões desta certificação ainda estão sendo preparadas. Estes são os domínios da prova:</p>${modulos(id).map((m) => `<div class="curso" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(m.nome)}</span><b>${m.peso}%</b></div>`).join("")}</section>`;
  return `<section class="faixa">${topoC}<div class="linha">${id === E.curso ? `<a class="b forte" href="#/treino">Treinar questões</a><a class="b" href="#/simulado">Fazer simulado</a>` : `<button class="b" data-a="focar" data-id="${id}">Tornar meu curso principal</button>`}</div><h2 style="margin-top:2.5rem">Módulos</h2><p class="suave">Libere só os módulos de que precisa. O preço é o peso do domínio na prova, e o módulo liberado não gasta créditos no treino.</p>
  ${modulos(id).map((m) => { const ab = E.mods[m.id], p = preco(m); return `<div class="modulo"><header><div><h3>${esc(m.nome)}</h3><span class="suave">${m.peso}% da prova, ${m.qs.length} exercícios${ab ? `, ${pct(dominio(m.qs))} certos` : ""}${E.ret[m.id] ? `, ${E.ret[m.id]} créditos devolvidos` : ""}</span></div>${ab ? "" : `<div class="linha" style="margin:0">${E.desc[m.id] ? cr(p, m.peso) : cr(p)}<button class="b" data-a="liberar" data-id="${m.id}" aria-label="Liberar ${esc(m.nome)}">Liberar</button></div>`}</header>
  ${ab ? `<ul class="aulas">${m.aulas.filter((a) => a.qs.length).map((a) => `<li><a href="#/aula/${id}/${a.cod}"><span>${esc(a.nome)}</span><span class="suave">${a.qs.filter((q) => certa(q.id)).length} de ${a.qs.length}</span></a></li>`).join("")}</ul>` : ""}</div>`; }).join("")}</section>`;
}

/* ---------- Treino: questões sorteadas, sem fim ---------- */
let Tr = null, focoT = 0;
const resultado = (r) => `<h2 id="ver" tabindex="-1" class="${r.ok ? "bom" : "ruim"}" style="margin-top:1.5rem">${r.ok ? `Certo, +${r.xp} pontos` : "Ainda não"}</h2>${corrigidas(r.c)}<div class="ficha"><h3>Como resolver</h3><p>${txt(r.c.resolver)}</p>${r.c.executar.length ? `<b>Como executar</b><ol style="margin:.3rem 0;padding-left:1.3rem">${r.c.executar.map((x) => `<li>${txt(x)}</li>`).join("")}</ol>` : ""}</div>`;
function vTreino() {
  const c = info(E.curso), qs = qsDe(E.curso), n = qs.filter((q) => certa(q.id)).length, r = Tr?.res, livre = Tr && E.mods[`${Tr.curso}-${Tr.dominio}`];
  const foco = `<label class="foco">Domínio<select id="foco-t"><option value="0">Todos, sorteados</option>${modulos(E.curso).map((m) => `<option value="${m.n}" ${m.n === focoT ? "selected" : ""}>${esc(m.nome)}${E.mods[m.id] ? " (sem gasto)" : ""}</option>`).join("")}</select></label>`;
  if (!Tr) return `<section class="faixa curto"><h1 tabindex="-1">Treino ${c.codigo}</h1><p>Questões sorteadas entre ${qs.length}, com correção comentada na hora. As que você errou voltam mais vezes; as que já domina aparecem de vez em quando.</p><p><b>${REGRAS.treino} crédito a cada ${REGRAS.treinoLote} questões.</b> ${E.treino.resta ? `Você ainda tem ${E.treino.resta} pagas.` : ""} Questões de módulos liberados não gastam nada.</p>${foco}<div class="linha"><button class="b forte" data-a="treinar">${E.treino.feitas ? "Continuar treinando" : "Começar treino"}</button></div><p class="suave">${n} de ${qs.length} já acertadas. ${E.treino.feitas ? `${E.treino.feitas} respondidas em treino.` : ""}</p></section>`;
  return `<section class="faixa curto"><div class="linha topo-t"><span class="suave">${livre ? "Módulo liberado: não gasta créditos" : E.treino.resta ? `${E.treino.resta} ${E.treino.resta === 1 ? "questão paga restante" : "questões pagas restantes"}` : `A próxima questão paga gasta ${REGRAS.treino} crédito`}</span>${foco}</div><h1 class="enun" tabindex="-1">${txt(Tr.enunciado)}</h1>${r ? `${resultado(r)}<div class="linha"><button class="b forte" data-a="treinar">Próxima questão</button><button class="b" data-a="tutor">Perguntar ao tutor</button><button class="b" data-a="treino-sair">Parar</button></div>` : `${opcoes(Tr)}<div class="linha"><button class="b forte" data-a="treino-responder">Responder</button><button class="b" data-a="treino-sair">Parar</button></div>`}</section>`;
}
let A = null;
function vAula(c, cod) {
  const m = CERTS[c] && modulos(c).find((x) => x.aulas.some((a) => a.cod === cod)); if (!m) return vNada();
  if (!E.mods[m.id] || !A) return vCurso(c);
  const a = m.aulas.find((x) => x.cod === cod), volta = `<a href="#/curso/${c}">Voltar ao curso</a>`;
  if (A.i < 0) return `<section class="faixa curto">${volta}<h1 tabindex="-1" style="margin-top:1rem">${a.nome}</h1><p class="suave">${m.nome}. ${A.fichas.length ? "Leia as fichas e pratique. " : ""}${a.qs.length > REGRAS.questoesAula ? `Cada rodada sorteia ${REGRAS.questoesAula} dos ${a.qs.length} exercícios, começando pelos que você errou.` : `São ${a.qs.length} exercícios.`}</p>${A.fichas.map(ficha).join("")}<div class="linha"><button class="b forte" data-a="praticar">Praticar</button></div></section>`;
  if (A.i >= A.qs.length) return `<section class="faixa curto"><h1 tabindex="-1">Aula praticada</h1><p>${a.qs.filter((q) => certa(q.id)).length} de ${a.qs.length} exercícios certos. O módulo está em ${pct(dominio(m.qs))}.</p>${E.ret[m.id] ? `<p><b>Você já recebeu ${E.ret[m.id]} créditos de volta por este módulo.</b></p>` : `<p>Com todos os exercícios respondidos e 80% de acertos no módulo, ${Math.floor(E.mods[m.id] * REGRAS.retorno)} créditos voltam para você.</p>`}<div class="linha"><a class="b forte" href="#/inicio">Ver minha cidade</a><button class="b" data-a="praticar">Praticar de novo</button><a class="b" href="#/curso/${c}">Outras aulas</a></div></section>`;
  const q = A.qs[A.i], r = A.res;
  return `<section class="faixa curto">${volta}<p class="suave">Exercício ${A.i + 1} de ${A.qs.length}</p><h1 class="enun" tabindex="-1">${txt(q.enunciado)}</h1>
  ${r ? `${resultado(r)}<div class="linha"><button class="b forte" data-a="seguir">${A.i + 1 < A.qs.length ? "Próximo exercício" : "Concluir aula"}</button><button class="b" data-a="tutor">Perguntar ao tutor</button></div>`
  : `${opcoes(q)}${A.pista ? `<div class="ficha"><h3>Pista</h3><p>${txt(A.pista)}</p></div>` : ""}<div class="linha"><button class="b forte" data-a="responder">Responder</button>${A.pista ? "" : `<button class="b" data-a="pista">Ver pista (vale metade dos pontos)</button>`}</div>`}</section>`;
}

/* ---------- Laboratórios ---------- */
let Lb = null;
function vLabs() { return `<section class="faixa"><h1 tabindex="-1">Laboratórios</h1><p class="suave">Cada um começa com um incidente. O ambiente é simulado: nada é criado em uma conta real.</p>${LABS.map((l) => `<div class="curso">${faixaF(l)}<div><h3>${l.nome}</h3><span class="suave">${NUVENS[l.nuvem]}, ${l.tempo}${E.labs[l.id]?.fim ? ", resolvido" : ""}</span></div>${E.labs[l.id] ? "<span></span>" : cr(REGRAS.lab)}<button class="b" data-a="lab" data-id="${l.id}" aria-label="${E.labs[l.id] ? "Abrir" : "Iniciar"} ${l.nome}">${E.labs[l.id] ? "Abrir" : "Iniciar"}</button></div>`).join("")}</section>`; }
function vLab(id) {
  const l = LABS.find((x) => x.id === id); if (!l) return vNada(); if (!E.labs[id]) return vLabs();
  if (!Lb || Lb.id !== id) Lb = { id, log: [["", "Terminal simulado. Digite o comando e tecle Enter. Use `ajuda` para uma dica."]] };
  const e = E.labs[id], fim = e.p >= l.passos.length;
  return `<section class="faixa"><a href="#/labs">Voltar aos laboratórios</a><h1 tabindex="-1" style="margin-top:1rem">${l.nome}</h1><p>${txt(l.historia)}</p><div class="lab"><div><div class="estado ${e.p >= 2 ? "ok" : ""}"><b>${l.alvo}</b><span>${l.estados[e.p]}</span></div><ol class="passos">${l.passos.map((s, i) => `<li class="${i < e.p ? "ok" : i === e.p ? "atual" : ""}">${txt(s.o)}</li>`).join("")}</ol>${fim ? `<h2 class="bom" style="margin-top:1.25rem">Incidente resolvido</h2><p>${txt(l.fim)}</p><div class="linha"><button class="b" data-a="lab-de-novo">Repetir</button><a class="b forte" href="#/inicio">Ver minha cidade</a></div>` : `<div class="linha"><button class="b" data-a="dica">${e.ajuda ? "Mostrar o comando" : "Pedir uma dica"}</button></div>`}</div>
  <div><div class="term" id="term" tabindex="0" role="log" aria-label="Terminal">${Lb.log.map(([k, t]) => `<pre class="${k}">${k === "cmd" ? "$ " + esc(t) : txt(t)}</pre>`).join("")}</div>${fim ? "" : `<form class="entrada" data-f="cmd"><input type="text" id="cmd" aria-label="Comando" autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="500"><button class="b forte">Executar</button></form>`}</div></div></section>`;
}
async function comando(t) {
  t = t.trim(); if (!t) return; if (/^clear$/i.test(t)) Lb.log = []; else { const r = await api("lab/comando", { id: Lb.id, texto: t }); Lb.log.push(["cmd", t], ...r.log); }
  render(false); $("#cmd")?.focus();
}

/* ---------- Arena: liga e duelos entre alunos ---------- */
let L = { total: 0, jogs: [], duelos: [] }, D = null, cena = null, alvoArena = null;
const duelosGratis = () => Math.max(0, REGRAS.dueloGratis - (E.duelos.d === dia() ? E.duelos.n : 0));
const custoDuelo = () => { const g = duelosGratis(); return g ? `${g} ${g === 1 ? "duelo grátis" : "duelos grátis"} hoje.` : `Custa ${REGRAS.duelo} créditos.`; };
const RES = { convite: "Aceitar", jogando: "Continuar", espera: "Ver", fim: "Ver" };
const linhaDuelo = (d) => { const r = esc(d.rival), t = d.estado === "convite" ? `<b>${r} desafiou você</b>` : d.estado === "jogando" ? `Em andamento contra ${r}` : d.estado === "espera" ? `Você fez ${d.meu}. Falta ${r} jogar` : `${d.venci ? `<b class="bom">Vitória</b>` : `<b class="ruim">Derrota</b>`} por ${d.meu} a ${d.dele}, ${r}`; return `<li><span>${t}</span><a href="#/duelo/${d.id}" aria-label="${RES[d.estado]} duelo contra ${r}">${RES[d.estado]}</a></li>`; };
function painelArena() {
  const l = L.jogs, eu = l.findIndex((j) => j.eu), s = l.find((j) => j.chave === alvoArena), p = l[eu], cima = eu > 0 && l[eu - 1].pos === p.pos - 1 ? l[eu - 1] : null, pode = s && !s.eu && s.id && s.curso === E.curso;
  return `<h1 tabindex="-1">${p.pos}º lugar</h1><p>${cima ? `${((k) => (k === 1 ? "Falta 1 ponto" : `Faltam ${k} pontos`))(cima.pontos - p.pontos + 1)} para passar ${esc(cima.nome.replace(/\.$/, ""))}.` : l.length > 1 ? "Você lidera a liga." : "Você é o primeiro da liga. Convide colegas para competir."}</p><ol class="liga">${l.map((j) => `<li><button data-pos="${j.pos}º" data-a="ver-ilha" data-id="${j.chave}" aria-pressed="${j.chave === alvoArena}" class="${j.eu ? "eu" : ""}"><span>${esc(j.nome)}${j.certs.map((x) => ` <em class="selo-cert">${x.codigo}</em>`).join("")}</span><b>${j.pontos}</b></button></li>`).join("")}</ol>
  ${pode ? `<button class="b forte" data-a="duelar" data-id="${s.id}">Desafiar ${esc(s.nome)}</button><p class="suave">${REGRAS.questoesDuelo} questões de ${s.codigo}. Você joga agora e ${esc(s.nome)} tem ${REGRAS.diasDuelo} dias para responder. Vitória vale ${REGRAS.xpVitoria} pontos. ${custoDuelo()}</p>` : s && !s.eu ? `<p>${s.id ? `${esc(s.nome)} estuda para ${s.codigo}. Só dá para duelar com quem estuda para a mesma prova.` : "Quem está anônimo não recebe desafios."}</p>` : ""}
  ${s?.id && !s.eu ? `<div class="linha"><button class="b" data-a="cartao-arena" data-id="${s.id}">Ver perfil</button></div>` : ""}<div class="ficha perfil-arena" id="cartao" hidden></div>
  <button class="b" data-a="duelar" data-id="">Treinar contra o robô</button><p class="suave">Treino vale ${REGRAS.xpTreinoVitoria} pontos. ${custoDuelo()}</p>${s ? `<button class="b" data-a="ver-ilha" data-id="">Ver a liga inteira</button>` : ""}
  ${L.duelos.length ? `<h2 style="margin-top:2rem">Seus duelos</h2><ul class="duelos">${L.duelos.map(linhaDuelo).join("")}</ul>` : ""}`;
}
const vArena = () => `<section class="arena"><div class="ceu3d"><canvas id="c3d" role="img" aria-label="Ilhas da liga em nuvens. A melhor colocada voa mais alto."></canvas><div class="rots" id="rots" aria-hidden="true"></div><p class="dica3d">Arraste para girar. Clique em uma ilha para se aproximar.</p></div><div class="painel-arena" id="painel-arena">${painelArena()}</div></section>`;
// Os tempos chegam contados do início; aqui viram horário, para as torres subirem no ritmo gravado do rival.
function porDuelo(d) { const ini = Date.now() - d.passou, ag = Date.now(); let k = 0; const abs = (v) => v.map((t) => (d.acabei && ini + t > ag ? ag + ++k * 350 : ini + t)); D = { ...d, ini, meus: abs(d.meus), dele: abs(d.dele) }; }
const placar = () => { const a = Date.now(), n = (v) => v.filter((t) => t <= a).length; return [n(D.meus), n(D.dele)]; };
const textoPlacar = () => { const [m, r] = placar(); return `<b>${m}</b> Você <span>contra</span> ${esc(D.rival)} <b>${r}</b>`; };
function perguntaDuelo() {
  if (D.status === "exp") return `<h1 tabindex="-1">Este convite venceu</h1><div class="linha"><a class="b forte" href="#/arena">Voltar à arena</a></div>`;
  if (!D.comecou) return `<h1 tabindex="-1">${esc(D.rival)} desafiou você</h1><p>São ${D.n} questões em até ${REGRAS.minutosDuelo} minutos. O relógio começa quando você aceitar. Vitória vale ${REGRAS.xpVitoria} pontos; derrota, ${REGRAS.xpDerrota}. Aceitar é grátis.</p><div class="linha"><button class="b forte" data-a="duelo-aceitar">Aceitar e começar</button><a class="b" href="#/arena">Agora não</a></div>`;
  if (D.acabei) { const [m, r] = [D.meus.length, D.dele.length], g = D.treino ? [REGRAS.xpTreinoVitoria, REGRAS.xpTreinoDerrota] : [REGRAS.xpVitoria, REGRAS.xpDerrota];
    return `<h1 tabindex="-1">${D.venci === null ? `Você acertou ${m} de ${D.n}` : `${D.venci ? "Vitória" : "Derrota"} por ${m} a ${r}`}</h1><p>${D.venci === null ? `Agora falta ${esc(D.rival)} jogar. O resultado aparece na arena.` : `${D.empate ? "Empate em acertos, decidido pelo tempo. " : ""}Você ganhou ${g[D.venci ? 0 : 1]} pontos.`}</p><div class="linha"><a class="b forte" href="#/arena">Voltar à arena</a></div>${correcoes(D.correcoes)}`; }
  return `<div class="linha" style="justify-content:space-between;margin:0"><span>Questão ${D.i + 1} de ${D.n}${D.i ? `. A anterior: ${D.ult ? `<b class="bom">certa</b>` : `<b class="ruim">errada</b>`}` : ""}</span><b id="rel-d" role="timer"></b></div><h1 class="enun" tabindex="-1" style="margin-top:1rem">${txt(D.q.enunciado)}</h1>${opcoes(D.q)}<div class="linha"><button class="b forte" data-a="duelo-responder">Responder</button></div>`;
}
const vDuelo = () => `<section class="arena duelo"><div class="ceu3d"><canvas id="c3d" role="img" aria-label="Duas torres, uma por participante. Cada acerto soma um andar."></canvas><div class="rots" id="rots" aria-hidden="true"></div><div class="placar" id="placar" aria-live="polite">${textoPlacar()}</div></div><div class="duelo-q" id="duelo-q">${perguntaDuelo()}</div></section>`;
function montarCena() {
  cena?.fim(); cena = null; const c = $("#c3d"), r = $("#rots"); if (!c) return;
  if ($("#placar")) cena = Torres(c, r, ["Você", D.rival], D.n, () => [D.meus, D.dele], () => (D && D.venci !== null ? (D.venci ? 0 : 1) : -1));
  else if ($("#metropole")) cena = Metropole(c, r, Cid.gente, mostrarCartao);
  else if ($("#premio")) {
    const eu = euMorador(); if ($("#premio").dataset.previa) { if (!eu.certs.length) eu.certs = [{ codigo: info(E.curso).codigo, nuvem: curso(E.curso).nuvem }]; eu.pontos = Math.max(eu.pontos, 180); cena = Arena(c, r, [{ ...eu, chave: "eu", pos: 1 }]); cena?.mirar("eu"); }
    else cena = Metropole(c, r, [eu], null, 1);
  } else { cena = Arena(c, r, L.jogs, verIlha); if (alvoArena) cena?.mirar(alvoArena); }
  if (!cena) c.parentElement.classList.add("sem3d");
}
function verIlha(k) { alvoArena = k || null; $("#painel-arena").innerHTML = painelArena(); cena?.mirar(alvoArena); }
function trocarDuelo(d) { const antes = nivelVisto; porDuelo(d); if (!$("#duelo-q")) return; $("#duelo-q").innerHTML = perguntaDuelo(); $("#duelo-q h1").focus({ preventScroll: true }); $("#duelo-q").scrollTop = 0; if (D.acabei) { scrollTo(0, 0); topo(); } if (nivel() > antes) avisar(`Nível ${nivel()} alcançado`); nivelVisto = nivel(); }
let nivelVisto = 1, enviandoD = false;
async function enviarDuelo(sel) { if (enviandoD) return; enviandoD = true; const id = D.id; try { const r = await api("duelo/responder", { id, i: D.i, sel }); if (D?.id === id) trocarDuelo(r.d); } finally { enviandoD = false; } }
const relogio = (f) => { const s = Math.max(0, Math.ceil(f / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
setInterval(() => {
  if (!D) return; const p = $("#placar"), h = textoPlacar(); if (p && p.dataset.h !== h) { p.dataset.h = h; p.innerHTML = h; }
  const r = $("#rel-d"); if (!r) return; const f = D.ini + REGRAS.minutosDuelo * 60000 - Date.now(); r.textContent = relogio(f); if (f <= 0) enviarDuelo([]).catch(falhou);
}, 300);

/* ---------- Simulado ---------- */
let S = null, fila = Promise.resolve();

function porSim(s) { if (!s) { S = null; return; } S = { ...s, ate: Date.now() + s.resta, i: S?.qs?.[0]?.id === s.qs[0].id && !s.fim ? S.i : 0 }; if (!s.fim && !S.i) S.i = Math.max(0, S.qs.findIndex((_, i) => !S.r[i]?.length)); }
function vSimulado() {
  const c = info(E.curso);
  if (!S) { const vs = CURSOS.find((x) => x.id === E.curso).versoes, feitos = (k) => E.sims.filter((s) => s.c === E.curso && s.v === k); return `<section class="faixa curto"><h1 tabindex="-1">Simulados ${c.codigo}</h1>${provaOficial(E.curso)}<p>Cada simulado tem ${c.questoes} questões e ${tempo(c.minutos)}, como na prova. A correção comentada sai no final. Se fechar a página, ele continua de onde parou, com o relógio correndo.</p>${Array.from({ length: vs }, (_, i) => i + 1).map((k) => { const f = feitos(k), m = f.length ? Math.max(...f.map((s) => s.ok)) : 0; return `<div class="modulo"><header><div><h2>Simulado ${k}</h2><span class="suave">${f.length ? `Melhor resultado: ${m} de ${f[0].n}` : "Ainda não feito"}. Vale ${SIMULADO.xp} pontos.</span></div><div class="linha" style="margin:0">${cr(SIMULADO.preco)}<button class="b ${f.length ? "" : "forte"}" data-a="simular" data-v="${k}" aria-label="Iniciar simulado ${k}">${f.length ? "Refazer" : "Iniciar"}</button></div></header></div>`; }).join("")}${vs < SIMULADO.versoes ? `<p class="suave">${vs ? `Mais ${SIMULADO.versoes - vs} em produção.` : `Os simulados de ${c.codigo} estão em produção.`}</p>` : ""}${E.sims.length ? `<h2 style="margin-top:2.5rem">Resultados</h2><table><thead><tr><th>Data</th><th>Certificação</th><th>Acertos</th></tr></thead><tbody>${E.sims.map((s) => `<tr><td>${dataBr(s.t)}</td><td>${CERTS[s.c].codigo}${s.v ? `, simulado ${s.v}` : ""}</td><td>${s.ok} de ${s.n}</td></tr>`).join("")}</tbody></table>` : ""}</section>`; }
  if (S.fim) return `<section class="faixa curto"><h1 tabindex="-1">${S.ok} de ${S.n} certas</h1><p>${S.ok / S.n >= .72 ? "Você passou da faixa de 72%, nossa referência de estudo." : "Você ficou abaixo da faixa de 72%, nossa referência de estudo. A próxima missão mira seu ponto mais fraco."}</p><div class="linha"><a class="b forte" href="#/inicio">Ver minha cidade</a><button class="b" data-a="sim-sair">Voltar aos simulados</button></div><h2 style="margin-top:2.5rem">Por domínio</h2>${S.dominios.filter((d) => d[2]).map(([n, k, m]) => `<p style="margin-top:.8rem">${esc(n)}: ${k} de ${m}</p><div class="barra"><i style="width:${pct(k / m)}"></i></div>`).join("")}${correcoes(S.qs)}</section>`;
  const q = S.qs[S.i];
  return `<section class="faixa curto"><div class="linha" style="justify-content:space-between;margin:0"><span>Questão ${S.i + 1} de ${S.n}</span><b id="rel" role="timer"></b></div><h1 class="enun" tabindex="-1" style="margin-top:1rem">${txt(q.enunciado)}</h1>${opcoes(q, S.r[S.i] || [])}<div class="linha"><button class="b" data-a="sim-ir" data-n="-1" ${S.i ? "" : "disabled"}>Anterior</button>${S.i + 1 < S.n ? `<button class="b forte" data-a="sim-ir" data-n="1">Próxima</button>` : `<button class="b forte" data-a="sim-fim">Entregar simulado</button>`}</div></section>`;
}
// Cada resposta é gravada em ordem; se a rede falhar, tenta de novo antes de entregar.
const pendentes = new Set();
function marcarSim() { const i = S.i; S.r[i] = marcadas(); pendentes.add(i); fila = fila.then(enviarPendentes).catch(falhou); }
async function enviarPendentes() { for (const i of [...pendentes]) { if (!S || S.fim) return pendentes.clear(); const r = await api("simulado/marcar", { i, sel: S.r[i] }); pendentes.delete(i); if (r.sim) { porSim(r.sim); if (rota()[0] === "simulado") render(); } } }
let entregando = false;
async function entregarSim() {
  if (entregando || !S || S.fim) return; entregando = true;
  try { await fila; await enviarPendentes(); if (S && !S.fim) { porSim((await api("simulado/entregar")).sim); if (rota()[0] === "simulado") render(); avisar("Simulado entregue"); } } finally { entregando = false; }
}
setInterval(() => { if (!S || S.fim) return; const f = S.ate - Date.now(), r = $("#rel"); if (r) r.textContent = relogio(f); if (f <= 0 && !entregando) { S.ate = Date.now() + 5000; entregarSim().catch(falhou); } }, 500);

/* ---------- Planos, carteira, conquistas ---------- */
const vPlanos = () => `<section class="faixa"><h1 tabindex="-1">Modelos de plano</h1><p class="suave">Cada coluna é um dia, de segunda a domingo. Clique para adotar o modelo.</p>${legenda}<div class="modelos">${MODELOS.map((m) => modeloHtml(m, m.id === E.modelo)).join("")}</div></section>`;
const vCarteira = () => `<section class="faixa"><h1 tabindex="-1">Você tem ${E.saldo} ${E.saldo === 1 ? "crédito" : "créditos"}</h1><p>Créditos não expiram. Módulos custam o peso do domínio na prova, laboratórios custam ${REGRAS.lab}, simulados custam ${SIMULADO.preco}, o treino gasta ${REGRAS.treino} crédito a cada ${REGRAS.treinoLote} questões e o tutor responde ${REGRAS.tutorGratis} perguntas grátis por dia; depois, ${REGRAS.tutor} crédito cada.</p><h2 style="margin-top:2rem">Comprar créditos</h2><p class="suave">${PAGAMENTO ? "O pagamento é feito na página segura do Stripe. Os créditos entram assim que ele confirmar." : "As compras ainda não foram ativadas."}</p>${pacotes(true)}<h2 style="margin-top:2.5rem">Extrato</h2><div class="rolavel"><table><thead><tr><th>Data</th><th>Movimento</th><th>Créditos</th></tr></thead><tbody>${E.extrato.map((x) => `<tr><td>${dataBr(x.t)}</td><td>${esc(x.d)}</td><td class="${x.v > 0 ? "bom" : ""}">${x.v > 0 ? "+" : "−"}${Math.abs(x.v)}</td></tr>`).join("")}</tbody></table></div></section>`;
const SELOS = () => { const n = E.certas, l = Object.values(E.labs).filter((x) => x.fim).length; return [["Primeiro tijolo", "Acerte um exercício", n >= 1], ["Quarteirão", "Construa 10 prédios", n >= 10], ["Metrópole", "Construa 50 prédios", n >= 50], ["Plantonista", "Resolva um incidente", l >= 1], ["Multinuvem", "Resolva um incidente em cada nuvem", l >= LABS.length], ["Bom investimento", "Receba créditos de volta", Object.keys(E.ret).length >= 1], ["Ritmo", "Estude 7 dias seguidos", sequencia() >= 7], ["Ensaio geral", "Entregue um simulado", E.sims.length >= 1], ["Prova de fogo", "Entregue cinco simulados", E.sims.length >= 5], ["Maratonista", "Responda 200 questões em treino", E.treino.feitas >= 200], ["Certificado", "Confirme uma certificação", minhasCerts().length >= 1], ["Trajetória completa", "Curso, simulado e certificação na mesma prova", minhasCerts().some((x) => CERTS[x.id] && prontidao(x.id) >= 80 && E.sims.some((s) => s.c === x.id))], ["Desafiante", "Vença um duelo", E.duelos.v >= 1], ["Invicto", "Vença 10 duelos", E.duelos.v >= 10], ["Topo da nuvem", "Lidere a liga", !!L.jogs[0]?.eu && L.total > 1]]; };
function vConquistas() {
  const k = (i) => CORES[i % 6];
  return `<section class="faixa"><h1 tabindex="-1">Conquistas</h1><div class="selos">${SELOS().map(([n, d, ok], i) => `<div class="selo ${ok ? "" : "nao"}"><svg viewBox="-24 -4 48 56" aria-hidden="true"><path d="M0 0l22 11-22 11-22-11z" fill="${k(i)[0]}"/><path d="M-22 11L0 22v28l-22-11z" fill="${k(i)[1]}"/><path d="M22 11L0 22v28l22-11z" fill="${k(i)[2]}"/></svg><div><h3>${n}</h3>${d}${ok ? ". Conquistada" : ""}</div></div>`).join("")}</div><div class="linha" style="margin-top:2.5rem"><a class="b forte" href="#/arena">Ir para a arena</a><a class="b" href="#/certificado">Confirmar certificação</a></div></section>`;
}
const vNada = () => `<section class="faixa"><h1 tabindex="-1">Página não encontrada</h1><div class="linha"><a class="b forte" href="#/inicio">Ir para o início</a></div></section>`;

/* ---------- Tutor: busca nas fichas, feita no servidor ---------- */
let papo = [["", "Pergunte sobre um serviço ou peça a diferença entre dois. Exemplo: qual a diferença entre SQS e SNS?"]];
const gratis = () => Math.max(0, REGRAS.tutorGratis - (E.ia.d === dia() ? E.ia.n : 0));
function desenharTutor() {
  const s = rota()[0] === "aula" ? A?.res?.c.servs : rota()[0] === "treino" && Tr?.res?.c.servs, g = gratis(), sug = s?.length ? s.map((k) => `O que é ${k.replace(/^(AWS|Amazon) /, "").replace(/ \(.*/, "")}?`) : ["Diferença entre SQS e SNS", "O que é Cloud Run?"];
  $("#tutor").innerHTML = `<header><div><h3>Tutor</h3><p>Responde com as fichas do curso. ${g ? `${g} ${g === 1 ? "pergunta grátis" : "perguntas grátis"} hoje` : `${REGRAS.tutor} crédito por pergunta`}</p></div><button data-a="tutor">Fechar</button></header><div class="papo" role="log">${papo.map(([k, t]) => `<div class="${k}">${esc(t)}</div>`).join("")}</div><div class="rapidas">${sug.map((x) => `<button data-a="sugestao">${esc(x)}</button>`).join("")}</div><form data-f="ia"><input type="text" id="ia" aria-label="Pergunta" autocomplete="off" maxlength="200"><button class="b forte">Enviar</button></form>`;
  const p = $(".papo"); p.scrollTop = p.scrollHeight;
}
async function perguntarTutor(p) {
  p = p.trim(); if (!p) return; const g = gratis(); if (!g && !(await gastar(REGRAS.tutor, "Pergunta ao tutor"))) return;
  const { r } = await api("tutor", { p, ate: g ? 0 : REGRAS.tutor }); papo.push(["meu", p], ["", r]); desenharTutor(); topo(); $("#ia").focus();
}

/* ---------- Administração ---------- */
let Adm = null, Pn = null, fA = {}; // Pn: dados da aba aberta; fA: busca, filtro e página de cada aba
const ehAdm = () => E.papel === "admin" || E.papel === "dono", ehDono = () => E.papel === "dono";
const STATUS = { aberto: "Não pago", pago: "Pago", estornado: "Estornado" }, PAPEL = { dono: "Dono", admin: "Administrador", aluno: "" };
const ABAS = [["", "Visão geral"], ["pessoas", "Pessoas"], ["vendas", "Vendas"], ["certificados", "Certificações"], ["denuncias", "Denúncias"], ["cursos", "Cursos"], ["ajustes", "Ajustes", 1], ["equipe", "Administradores", 1], ["registro", "Histórico", 1]];
const dataHora = (x) => new Date(x).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }), num = (x) => Number(x || 0).toLocaleString("pt-BR"), pl = (n, um, mais) => num(n) + " " + (n === 1 ? um : mais);
const tabela = (cab, lin, vazio) => lin.length ? '<div class="rolavel"><table class="painel-t"><thead><tr>' + cab.map((c) => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>" + lin.map((l) => "<tr>" + l.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>" : "<p>" + vazio + "</p>";
const numeros = (v) => '<dl class="numeros">' + v.map(([n, r, x]) => "<div><dt>" + r + "</dt><dd>" + n + "</dd>" + (x ? '<dd class="suave">' + x + "</dd>" : "") + "</div>").join("") + "</dl>";
const paginas = (aba) => { const p = fA[aba]?.p || 0, m = Math.ceil(Pn.total / Pn.por); return m > 1 ? '<div class="linha">' + (p ? '<button class="b" data-a="adm-pag" data-v="-1">Anterior</button>' : "") + '<span class="suave">Página ' + (p + 1) + " de " + m + "</span>" + (p + 1 < m ? '<button class="b" data-a="adm-pag" data-v="1">Próxima</button>' : "") + "</div>" : ""; };
const buscaA = (aba, rot, filtros) => '<form class="busca-a" data-f="buscaadm"><label>' + rot + '<input type="search" id="adm-q" value="' + esc(fA[aba]?.q || "") + '" autocomplete="off"></label>' + (filtros ? '<label>Mostrar<select id="adm-f">' + filtros.map(([v, n]) => '<option value="' + v + '"' + ((fA[aba]?.f || "") === v ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>" : "") + '<button class="b">Buscar</button></form>';
const linkP = (u) => u.pub ? '<a href="#/admin/pessoa/' + u.pub + '">' + esc(u.nome) + '</a><br><span class="suave">' + esc(u.email) + "</span>" : "Conta excluída";
const btA = (a, rot, id, x = "") => '<button class="b" data-a="adm-' + a + '" data-id="' + esc(id) + '" ' + x + ">" + rot + "</button>";
const TELAS_ADM = {
  ""() {
    const { contas: c, vendas: v, creditos: k, estudo: e, sistema: x, pendentes: p, serie } = Pn, alerta = [];
    if (p.certificados) alerta.push('<a href="#/admin/certificados">' + pl(p.certificados, "certificação para conferir", "certificações para conferir") + "</a>");
    if (p.denuncias) alerta.push('<a href="#/admin/denuncias">' + pl(p.denuncias, "denúncia aberta", "denúncias abertas") + "</a>");
    if (!x.stripe) alerta.push("Compras desligadas: falta a chave secreta do Stripe."); if (x.stripe === "teste") alerta.push("O Stripe está em modo de teste: nenhuma cobrança é real.");
    if (x.stripe && x.webhook !== "ok") alerta.push((x.webhook ? "O segredo do webhook do Stripe está errado: ele começa com whsec_." : "Falta o segredo do webhook do Stripe.") + " As compras entram, mas os estornos não retiram os créditos.");
    return (alerta.length ? '<div class="alerta"><h2>Precisa de você</h2><ul>' + alerta.map((a) => "<li>" + a + "</li>").join("") + "</ul></div>" : "") +
      "<h2>Vendas</h2>" + numeros([[reais(v.hoje), "Hoje"], [reais(v.semana), "Últimos 7 dias"], [reais(v.mes), "Últimos 30 dias"], [reais(v.total), "Desde o início", pl(v.compras, "compra", "compras") + ", " + pl(v.estornos, "estorno", "estornos")]]) +
      "<h2>Pessoas</h2>" + numeros([[num(c.total), "Contas", num(c.google) + " com Google"], [num(c.hoje), "Novas hoje"], [num(c.mes), "Novas em 30 dias"], [num(c.ativas), "Estudaram em 7 dias"]]) +
      "<h2>Estudo e créditos</h2>" + numeros([[num(e.respostas), "Respostas", e.acerto + "% certas na última vez"], [num(e.simulados), "Simulados entregues"], [num(k.vendidos), "Créditos vendidos"], [num(k.gastos), "Créditos gastos", num(k.circulando) + " ainda nas carteiras"]]) +
      "<h2>Últimos 14 dias</h2>" + tabela(["Dia", "Contas novas", "Vendas"], [...serie].reverse().map((d) => [d.d.split("-").reverse().join("/"), num(d.contas), reais(d.centavos)]), "") +
      "<h2>Sistema</h2>" + tabela(["Item", "Situação"], [["Certificações abertas", x.abertas + " de " + x.provas], ["Questões no banco", num(x.questoes)], ["Stripe", { real: "Ligado, com cobranças reais", teste: "Modo de teste", "": "Desligado" }[x.stripe]], ["Aviso de pagamento (webhook)", { ok: "Configurado", errado: "Segredo com formato errado", "": "Falta configurar" }[x.webhook]], ["Entrar com Google", x.google ? "Ligado" : "Falta configurar"], ["Última cópia de segurança", x.copia ? x.copia.split("-").reverse().join("/") : "Nenhuma ainda"], ["Tamanho do banco", (x.banco / 1048576).toFixed(1).replace(".", ",") + " MB"], ["No ar desde", dataHora(x.desde)]], "");
  },
  pessoas: () => buscaA("pessoas", "Nome ou e-mail", [["", "Todas"], ["compradores", "Quem comprou"], ["certificados", "Quem tem certificação"], ["equipe", "Administradores"], ["bloqueadas", "Bloqueadas"]]) + '<p class="suave">' + pl(Pn.total, "pessoa", "pessoas") + "</p>" + tabela(["Pessoa", "Estuda", "Créditos", "Pontos", "Desde"], Pn.lista.map((u) => [linkP(u) + (PAPEL[u.papel] ? " <b>" + PAPEL[u.papel] + "</b>" : "") + (u.bloqueado ? ' <b class="ruim">Bloqueada</b>' : ""), u.curso, num(u.saldo), num(u.xp), dataBr(u.criado)]), "Ninguém encontrado.") + paginas("pessoas"),
  pessoa() {
    const u = Pn, meu = u.pub === E.pub, pode = meu || (u.papel !== "dono" && (u.papel !== "admin" || ehDono()));
    return '<p><a href="#/admin/pessoas">Voltar para pessoas</a></p><h2>' + esc(u.nome) + "</h2><p>" + esc(u.email) + (PAPEL[u.papel] ? ". <b>" + PAPEL[u.papel] + "</b>" : "") + (u.bloqueado ? '. <b class="ruim">Conta bloqueada</b>' : "") + "</p>" + (u.titulo ? '<p class="suave">' + esc(u.titulo) + "</p>" : "") +
      numeros([[num(u.saldo), "Créditos"], [num(u.xp), "Pontos"], [u.curso, "Estuda agora"], [u.ultimo ? dataBr(u.ultimo) : "Nunca", "Última resposta"]]) +
      '<p class="suave">Conta criada em ' + dataHora(u.criado) + ". Entra com " + ([u.senha && "senha", u.google && "Google"].filter(Boolean).join(" e ") || "nenhum método") + ". " + pl(u.sessoes, "aparelho conectado", "aparelhos conectados") + ". Nome " + (u.visivel ? "visível" : "oculto") + " na cidade. " + pl(u.denuncias, "denúncia recebida", "denúncias recebidas") + ".</p>" +
      (pode ? '<div class="linha acoes-a">' + btA("creditos", "Ajustar créditos", u.pub) + btA("liberar", "Liberar um curso", u.pub) + btA("nome", "Mudar nome", u.pub) + btA("codigo", "Gerar código de senha", u.pub) + btA("desconectar", "Desconectar aparelhos", u.pub) + btA("limpar", "Limpar perfil", u.pub) + (meu ? "" : btA("bloquear", u.bloqueado ? "Desbloquear" : "Bloquear", u.pub, u.bloqueado ? "" : 'data-v="1"')) + (ehDono() && !meu ? btA("equipe", u.papel === "admin" ? "Retirar administração" : "Tornar administrador", u.email, u.papel === "admin" ? "" : 'data-v="1"') + btA("excluir", "Excluir conta", u.pub) : "") + '<a class="b" href="#/pessoa/' + u.pub + '">Ver perfil público</a></div>' : "<p>Só o dono altera contas da equipe.</p>") +
      "<h3>Estudo</h3>" + tabela(["Certificação", "Questões vistas", "Acertadas", "Última vez"], u.progresso.map((p) => [p.codigo, num(p.vistas) + " de " + num(p.total), num(p.ok), dataBr(p.t)]), "Ainda não respondeu questões.") +
      "<h3>Módulos liberados</h3>" + (u.modulos.length ? "<ul>" + u.modulos.map((m) => "<li>" + esc(m.nome) + "</li>").join("") + "</ul>" : "<p>Nenhum.</p>") +
      "<h3>Simulados</h3>" + tabela(["Data", "Certificação", "Acertos"], u.sims.map((x) => [dataBr(x.t), x.c, x.ok + " de " + x.n]), "Nenhum entregue.") +
      "<h3>Pedidos</h3>" + tabela(["Data", "Créditos", "Situação", "Valor"], u.pedidos.map((p) => [dataHora(p.criado), num(p.creditos), STATUS[p.status], reais(p.centavos)]), "Nenhum pedido.") +
      "<h3>Certificações enviadas</h3>" + tabela(["Certificação", "Data da prova", "Código", "Situação"], u.certificados.map((c) => [c.curso, c.data.split("-").reverse().join("/"), '<span class="quebra">' + esc(c.codigo) + "</span>", { ok: "Confirmada", recusado: "Recusada", pendente: "Aguardando" }[c.status]]), "Nenhuma.") +
      "<h3>Extrato de créditos</h3>" + tabela(["Data", "Motivo", "Créditos"], u.extrato.map((x) => [dataHora(x.t), esc(x.d), (x.v > 0 ? "+" : "") + num(x.v)]), "Sem lançamentos.");
  },
  vendas: () => buscaA("vendas", "Nome ou e-mail", [["", "Todos"], ["pago", "Pagos"], ["aberto", "Não pagos"], ["estornado", "Estornados"]]) + '<p class="suave">' + pl(Pn.total, "pedido", "pedidos") + ", " + reais(Pn.centavos) + ". Para devolver um pagamento, use o painel do Stripe: os créditos saem sozinhos quando o webhook está configurado.</p>" + tabela(["Data", "Pessoa", "Créditos", "Situação", "Valor"], Pn.lista.map((p) => [dataHora(p.pago || p.criado), linkP(p), num(p.creditos), STATUS[p.status] + (p.pagamento ? '<br><a class="suave" href="https://dashboard.stripe.com/payments/' + encodeURIComponent(p.pagamento) + '" target="_blank" rel="noopener noreferrer">Abrir no Stripe</a>' : ""), reais(p.centavos)]), "Nenhum pedido encontrado.") + paginas("vendas"),
  certificados() { const link = (c) => (/^https:\/\/[^\s"<>]+$/.test(c) ? '<a href="' + esc(c) + '" target="_blank" rel="noopener noreferrer nofollow">' + esc(c) + "</a>" : esc(c)); return Adm.certs.map((c) => '<div class="modulo"><header><div><h3>' + c.curso + ", " + esc(c.nome) + '</h3><span class="suave">' + esc(c.email) + ". Prova em " + c.data.split("-").reverse().join("/") + '.</span><p class="quebra">' + link(c.codigo) + "</p>" + (c.repetido ? '<p class="ruim"><b>Este código já foi usado em outro pedido.</b></p>' : "") + '</div><div class="linha" style="margin:0"><button class="b forte" data-a="adm-cert" data-id="' + c.id + '" data-v="1">Confirmar</button><button class="b" data-a="adm-cert" data-id="' + c.id + '">Recusar</button></div></header></div>').join("") || "<p>Nenhuma certificação para conferir.</p>"; },
  denuncias: () => Adm.denuncias.map((d) => '<div class="modulo"><header><div><h3><a href="#/admin/pessoa/' + d.pub + '">' + esc(d.nome) + '</a></h3><span class="suave">' + esc(d.email) + ", " + dataBr(d.criado) + "</span><p>" + esc(d.motivo) + "</p>" + (d.bio ? '<p class="suave">Texto do perfil: ' + esc(d.bio) + "</p>" : "") + (d.prova ? '<details><summary>Trecho da conversa</summary><p class="bio">' + esc(d.prova) + "</p></details>" : "") + '</div><div class="linha" style="margin:0">' + btA("limpar", "Limpar perfil", d.pub) + '<button class="b forte" data-a="adm-denuncia" data-id="' + d.id + '">Encerrar</button></div></header></div>').join("") || "<p>Nenhuma denúncia aberta.</p>",
  cursos: () => '<p class="suave">' + Pn.cursos.filter((c) => c.pronto).length + " de " + Pn.cursos.length + " certificações abertas ao público.</p>" + tabela(["Certificação", "Questões", "Simulados", "Alunos", "Acerto", "Situação"], [...Pn.cursos].sort((a, b) => b.pronto - a.pronto || b.alunos - a.alunos || a.codigo.localeCompare(b.codigo)).map((c) => ["<b>" + c.codigo + '</b><br><span class="suave">' + esc(c.nome) + "</span>", c.total ? '<a href="#/admin/questoes/' + c.id + '">' + num(c.total) + "</a>" : "0", c.versoes, num(c.alunos), c.acerto === null ? "" : c.acerto + "%", (c.pronto ? "Aberta" : c.fechado ? "Fechada por você" : "Em produção") + (ehDono() && c.completo ? "<br>" + '<button class="lig" data-a="adm-curso" data-id="' + c.id + '" data-v="' + (c.fechado ? "" : 1) + '">' + (c.fechado ? "Abrir" : "Fechar") + "</button>" : "")]), ""),
  questoes: () => '<p><a href="#/admin/cursos">Voltar para cursos</a></p><h2>Questões da ' + Pn.codigo + '</h2><p class="suave">' + Pn.dominios.map((d) => esc(d.nome) + ": " + d.total).join(". ") + ".</p>" + buscaA("questoes", "Texto ou código da questão", [["", "Todas"], ["dificeis", "Mais erradas"]]) + '<p class="suave">' + pl(Pn.total, "questão", "questões") + "</p>" + Pn.lista.map((q) => '<details class="questao-a"><summary>' + esc(q.enunciado) + '</summary><p class="suave">Código ' + esc(q.id) + ", domínio " + q.dominio + ". " + (q.vistas ? pl(q.vistas, "resposta", "respostas") + ", " + q.acerto + "% certas." : "Ainda sem respostas.") + "</p><ul>" + q.alternativas.map((a, i) => "<li" + (i < q.nCorretas ? ' class="certa-a"' : "") + "><b>" + (i < q.nCorretas ? "Correta: " : "") + esc(a[0]) + "</b><br>" + esc(a[1]) + "</li>").join("") + "</ul><p>" + esc(q.resolver) + "</p></details>").join("") + paginas("questoes"),
  ajustes() {
    const r = Pn.regras, n = (k, rot) => '<label>' + rot + '<input type="number" id="aj-' + k + '" min="0" step="1" required value="' + r[k] + '"></label>', m = (id, on, rot) => '<label class="marca-op"><input type="checkbox" id="' + id + '" ' + (on ? "checked" : "") + "><span>" + rot + "</span></label>";
    return '<form class="form-perfil ajustes" data-f="ajustes"><h2 class="largo">Site</h2><label class="largo">Aviso no topo de todas as páginas (vazio esconde)<input type="text" id="aj-aviso" maxlength="240" value="' + esc(Pn.aviso) + '"></label><div class="largo">' + m("aj-cadastro", Pn.cadastro, "Aceitar contas novas") + m("aj-compras", Pn.compras, "Aceitar compras de créditos") + '</div><label>Responsável, na política de privacidade<input type="text" id="aj-responsavel" maxlength="120" value="' + esc(Pn.responsavel) + '"></label><label>Contato público de suporte<input type="text" id="aj-contato" maxlength="120" value="' + esc(Pn.contato) + '"></label><h2 class="largo">Pacotes de créditos</h2>' + Pn.pacotes.map((p, i) => '<fieldset class="largo linha-p"><legend>Pacote ' + (i + 1) + '</legend><label>Créditos<input type="number" id="pk-c' + i + '" min="1" step="1" required value="' + p.c + '"></label><label>Preço em reais<input type="number" id="pk-r' + i + '" min="5" step="1" required value="' + p.r + '"></label><label class="largo">Descrição<input type="text" id="pk-d' + i + '" maxlength="120" value="' + esc(p.d) + '"></label></fieldset>').join("") + '<h2 class="largo">Regras em créditos</h2>' + n("bonus", "Presente de boas-vindas") + n("simulado", "Preço de um simulado") + n("treino", "Preço de um bloco de treino") + n("treinoLote", "Questões em cada bloco") + n("lab", "Preço de um laboratório") + n("tutor", "Preço de uma pergunta ao tutor") + n("tutorGratis", "Perguntas grátis por dia") + n("creditosCert", "Prêmio por certificação confirmada") + '<button class="b forte">Salvar ajustes</button></form>' + Pn.extra.html;
  },
  equipe: () => "<p>Administradores cuidam de pessoas, vendas, certificações e denúncias. Só você muda preços, fecha cursos, exclui contas e escolhe administradores.</p>" + tabela(["Pessoa", "Papel", ""], Pn.lista.map((u) => [linkP(u), PAPEL[u.papel], u.papel === "admin" ? btA("equipe", "Retirar", u.email) : ""]), "") + '<h2>Adicionar administrador</h2><p>A pessoa precisa ter uma conta na Certland.</p><form class="conta" data-f="equipe">' + campo("eq-email", "E-mail da conta", 'maxlength="120" required autocomplete="off"', "email") + '<button class="b forte">Adicionar</button></form>',
  registro: () => "<p>Tudo o que a equipe fez pelo painel.</p>" + tabela(["Quando", "Quem", "O que fez"], Pn.lista.map((r) => [dataHora(r.t), esc(r.nome) + '<br><span class="suave">' + esc(r.email) + "</span>", esc(r.acao)]), "Nada ainda.") + paginas("registro")
};
async function lerAdm(aba = "", id) {
  if (!Object.hasOwn(TELAS_ADM, aba)) aba = ""; if (aba === "certificados" || aba === "denuncias") { Adm = await ver("admin"); Pn = null; return; }
  const f = fA[aba] || {}; Pn = await ver("admin/" + (aba || "geral"), { ...(id && (aba === "questoes" ? { c: id } : { id })), ...(f.q && { q: f.q }), ...(f.f && { f: f.f }), ...(f.p && { p: f.p }) });
}
const abaAdm = () => { const a = rota()[1][0] || ""; return Object.hasOwn(TELAS_ADM, a) ? a : ""; };
function vAdmin() {
  const a = abaAdm(), ativa = { pessoa: "pessoas", questoes: "cursos" }[a] || a;
  return '<section class="faixa painel-a"><h1 tabindex="-1">Painel da Certland</h1><nav class="abas-a" aria-label="Painel">' + ABAS.filter((x) => !x[2] || ehDono()).map(([h, n]) => '<a href="#/admin' + (h ? "/" + h : "") + '"' + (h === ativa ? ' aria-current="page"' : "") + ">" + n + "</a>").join("") + "</nav>" + TELAS_ADM[a]() + "</section>";
}
async function recarregarAdm() { const y = scrollY, [, a] = rota(); await lerAdm(...a); render(false); scrollTo(0, y); }
async function admin(acao, corpo, ok) { await api("admin/" + acao, corpo); await recarregarAdm(); avisar(ok); }

/* ---------- Rotas ---------- */
const ROTAS = { "": vPublica, cadastro: vCadastro, entrar: vEntrar, google: vGoogle, redefinir: vRedefinir, termos: vTermos, privacidade: vPrivacidade, cidade: vCidade, comecar: vComecar, inicio: vInicio, cursos: vCursos, curso: vCurso, aula: vAula, treino: vTreino, labs: vLabs, lab: vLab, arena: vArena, duelo: vDuelo, perfil: vPerfil, certificado: vCertificado, simulado: vSimulado, planos: vPlanos, carteira: vCarteira, conquistas: vConquistas, admin: vAdmin, amigos: vAmigos, conversa: vConversa, pessoa: vPessoa, curriculo: vCurriculo };
const LIVRES = ["", "cadastro", "entrar", "google", "redefinir", "termos", "privacidade", "cidade", "pessoa", "cursos", "curso"];
const lerLiga = async () => { L = await ver("liga"); L.jogs.forEach((j) => (j.chave = j.eu ? "eu" : j.id || "p" + j.pos)); if (!L.jogs.some((j) => j.chave === alvoArena)) alvoArena = null; };
const lerCidade = async () => { Cid = await ver("cidade"); };
const CARREGAR = { google: async (f) => { Pg = null; if (!f) Pg = await ver("google/pendente").catch((e) => { if (e.codigo !== "google") throw e; return null; }); }, curriculo: () => ver("eu"), amigos: async () => { Am = await ver("rede"); }, conversa: async (id) => { Cv = await ver("conversa", { id }); }, pessoa: async (id) => { Ps = await ver("perfil", { id }); }, "": lerCidade, cidade: lerCidade, inicio: async () => { await ver("eu"); await lerCurso(E.curso); }, treino: () => lerCurso(E.curso), curso: async (c) => { if (E.ativo) return lerCurso(c); if (!Object.hasOwn(CERTS, c)) return; Amo = null; if (!info(c).pronto) return; quero = c; Amo = { ...(await ver("amostra", { c })), i: 0, sel: null }; }, carteira: () => ver("eu"), perfil: () => ver("eu"), certificado: async () => { await ver("eu"); await lerCurso(E.curso); }, arena: async () => { await Promise.all([lerLiga(), ver("eu")]); }, conquistas: async () => { await Promise.all([lerLiga(), lerCurso(E.curso), ...minhasCerts().filter((x) => info(x.id).pronto).map((x) => lerCurso(x.id))]); }, admin: lerAdm,
  duelo: async (id) => { porDuelo((await ver("duelo", { id })).d); }, simulado: async () => { if (!S || S.fim) porSim((await ver("simulado")).sim); },
  aula: async (c, t) => { await lerCurso(c); const m = CERTS[c] && modulos(c).find((x) => x.aulas.some((a) => a.cod === t)); if (m && E.mods[m.id] && A?.id !== c + t) A = { ...(await ver("aula", { c, t })), i: -1 }; } };
const rota = () => { const [n, ...a] = location.hash.replace(/^#\/?/, "").split("/"); return [n, a]; };
function mostrarAviso() { let a = $("#aviso-geral"); if (!AVISO) return a?.remove(); if (!a) { a = document.createElement("p"); a.id = "aviso-geral"; $("#topo").after(a); } a.textContent = AVISO; }
function topo() {
  const [n] = rota(), it = [["inicio", "Minha cidade", ["inicio"]], ["amigos", `Amigos${E.rede ? ` <em class="conta-n" aria-label="${E.rede} ${E.rede === 1 ? "novidade" : "novidades"}">${E.rede}</em>` : ""}`, ["amigos", "conversa", "pessoa"]], ["cidade", "Metrópole", ["cidade"]], ["cursos", "Certificações", ["cursos", "curso", "aula"]], ["treino", "Treino", ["treino"]], ["labs", "Laboratórios", ["labs", "lab"]], ["simulado", "Simulado", ["simulado"]], ["arena", `Arena${E.convites ? ` <em class="conta-n" aria-label="${E.convites} ${E.convites === 1 ? "convite" : "convites"}">${E.convites}</em>` : ""}`, ["arena", "duelo"]], ["conquistas", "Conquistas", ["conquistas", "certificado"]]];
  $("#topo").innerHTML = `<a class="marca" href="#/"><img src="/logo.svg" alt="" width="40" height="40">Certland</a>` + (E.ativo ? `<nav aria-label="Principal">${it.map(([h, t, r]) => `<a href="#/${h}" ${r.includes(n) ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><a class="pilula" href="#/carteira" aria-label="Carteira: ${E.saldo} créditos">${cr(E.saldo)}</a><button class="b" data-a="tutor">Tutor</button>${ehAdm() ? `<a class="b" href="#/admin">Painel</a>` : ""}<a class="b" href="#/perfil">Perfil</a>` : E.logado ? `<nav></nav><button class="b" data-a="sair">Sair</button>${ehAdm() ? `<a class="b" href="#/admin">Painel</a>` : ""}<a class="b" href="#/comecar">${ehAdm() ? "Começar a estudar" : "Continuar"}</a>` : `<nav aria-label="Principal"><a href="#/cursos" ${n === "cursos" || n === "curso" ? 'aria-current="page"' : ""}>Certificações</a><a href="#/cidade" ${n === "cidade" ? 'aria-current="page"' : ""}>Metrópole</a></nav><a class="b" href="#/entrar">Entrar</a><a class="b" href="#/cadastro">Criar conta</a>`);
}
let navega = 0;
async function abrir(foco = true) {
  const id = ++navega, [n, a] = rota();
  if (Object.hasOwn(ROTAS, n)) {
    if (!E.logado && !LIVRES.includes(n)) return location.replace("#/entrar");
    if (E.logado && (n === "entrar" || n === "cadastro" || n === "google")) return location.replace(E.ativo ? "#/inicio" : ehAdm() ? "#/admin" : "#/comecar");
    if (E.logado && !E.ativo && n !== "comecar" && n !== "perfil" && n !== "curriculo" && n !== "admin" && !LIVRES.includes(n)) return location.replace("#/comecar");
  }
  if (n !== "aula") A = null; if (n !== "conversa") Cv = null;
  try { if (Object.hasOwn(CARREGAR, n)) await CARREGAR[n](...a); } catch (e) { if (id !== navega) return; if (e.codigo === "sessao") return falhou(e); cena?.fim(); cena = null; $("#tela").innerHTML = `<section class="faixa"><h1 tabindex="-1">Não deu para abrir esta página</h1><p>${esc(e.message)}</p><div class="linha"><button class="b forte" data-a="recarregar">Tentar de novo</button><a class="b" href="#/">Ir para a página inicial</a></div></section>`; topo(); return; }
  if (id === navega) render(foco);
}
function render(foco = true) {
  const [n, a] = rota(); if (n !== "comecar") B = null; if (n !== "lab") Lb = null; if (n !== "treino") Tr = null; if (n !== "perfil") rascunho = null; if (n !== "duelo") D = null; if (n !== "simulado" && S?.fim) S = null; nivelVisto = nivel();
  $("#tela").innerHTML = (Object.hasOwn(ROTAS, n) ? ROTAS[n] : vNada)(...a) + RODAPE; topo(); montarCena(); if (!$("#tutor").hidden) desenharTutor();
  if (foco) { scrollTo(0, 0); $("#tela h1")?.focus({ preventScroll: true }); }
  for (const t of $$("#term, #papo-c")) t.scrollTop = t.scrollHeight;
}
const RODAPE = `<footer class="rodape"><span>Certland, mundo das certificações</span><a href="#/cursos">Certificações</a><a href="#/cidade">Cidade</a><a href="#/termos">Termos de uso</a><a href="#/privacidade">Privacidade</a></footer>`;
addEventListener("hashchange", () => abrir());

/* ---------- Ações ---------- */
const acharMod = (id) => modulos(id.split("-")[0]).find((m) => m.id === id);
async function avancarDiag(sel) { B.resp.push(sel); if (++B.i >= B.qs.length) return concluirComeco(B.resp); render(); }
async function preferir(p, seletor) { guardarRascunho(); await api("preferencias", p); const y = scrollY; render(false); scrollTo(0, y); $(seletor)?.focus({ preventScroll: true }); }
const valor = () => $("#dlg-v").value.trim();
function depoisDeResponder(r, n) { if (r.nova) ultima = r.q[1]; render(false); $("#ver").focus({ preventScroll: true }); $("#ver").scrollIntoView({ block: "center" });
    if (r.retorno) avisar(`${r.retorno} ${r.retorno === 1 ? "crédito voltou" : "créditos voltaram"} para você`); else if (nivel() > n) avisar(`Nível ${nivel()} alcançado`); else if (r.nova) avisar("Um prédio novo na sua cidade"); }
const ACOES = {
  area(b) { areaC = b.dataset.id; $$(".area").forEach((x) => x.setAttribute("aria-pressed", x === b)); $("#lista-c").innerHTML = listaCursos(); },
  "limpar-filtros"() { filtroN = buscaC = areaC = nivelC = ""; $("#busca-c").value = $("#filtro-c").value = $("#nivel-c").value = ""; ACOES.area($(".area")); $("#busca-c").focus(); },
  "ir-explorar"() { $("#explorar").scrollIntoView({ block: "start" }); $("#explorar h2").focus({ preventScroll: true }); },
  "outra-cert"() { quero = ""; B = null; render(); },
  "amostra-responder"() { const s = marcadas(); if (!s.length) return avisar("Marque uma alternativa."); Amo.sel = s[0]; $("#amostra").innerHTML = questaoAmostra(); $("#ver").focus({ preventScroll: true }); $("#ver").scrollIntoView({ block: "center" }); },
  "amostra-seguir"() { Amo.i++; Amo.sel = null; $("#amostra").innerHTML = questaoAmostra(); $("#amostra").scrollIntoView({ block: "center" }); $("[name=op]").focus({ preventScroll: true }); },
  async "adm-extra"(b) { const x = Pn.extra[b.dataset.v ? "sim" : "nao"]; if (await perguntar(x.titulo, x.texto, x.botao)) await admin(Pn.extra.acao, { sim: !!b.dataset.v }, x.feito); },
  recarregar: () => abrir(),
  sei(b) { const id = b.dataset.id; calcSei.has(id) ? calcSei.delete(id) : calcSei.add(id); $("#calc").innerHTML = calculadora(); $(`[data-id="${id}"]`).focus(); },
  escolher(b) { B.curso = b.dataset.id; B.passo = 2; render(); },
  async modelo(b) {
    if (rota()[0] === "comecar") { B.modelo = b.dataset.id; if (E.diag[B.curso]) return concluirComeco(); B.qs = (await api("diagnostico", { curso: B.curso })).qs; B.passo = 3; B.i = 0; B.resp = []; return render(); }
    await preferir({ modelo: b.dataset.id }, `[data-id="${b.dataset.id}"]`); avisar("Modelo adotado. Sua semana foi atualizada.");
  },
  diag() { const s = marcadas(); if (!s.length) return avisar("Marque uma alternativa ou escolha Não sei."); return avancarDiag(s); },
  naosei: () => avancarDiag([]),

  async focar(b) { await api("preferencias", { curso: b.dataset.id }); location.hash = "#/inicio"; },
  async liberar(b) { const m = acharMod(b.dataset.id), p = preco(m); if (await gastar(p, `Módulo ${m.nome}`)) { await api("modulo", { id: m.id, ate: p }); render(false); avisar("Módulo liberado"); } },
  async praticar() { if (A.i >= 0) { const [, [c, t]] = rota(); A = await ver("aula", { c, t }); } A.i = 0; A.res = A.pista = null; render(); },
  async pista() { const { pista } = await api("pista", { id: A.qs[A.i].id }), s = marcadas(); A.pista = pista; render(false); s.forEach((v) => ($(`[name=op][value="${v}"]`).checked = true)); },
  async responder() {
    const q = A.qs[A.i], s = marcadas(), n = nivel(); if (s.length !== q.nCorretas) return avisar(q.nCorretas > 1 ? `Marque ${q.nCorretas} alternativas.` : "Marque uma alternativa.");
    const r = await api("responder", { id: q.id, sem: A.sem, sel: s }); if (!A) return; A.res = r; if (r.nova) ultima = q.id; depoisDeResponder(r, n);
  },
  seguir() { A.i++; A.res = A.pista = null; render(); },
  async lab(b) { const id = b.dataset.id, l = LABS.find((x) => x.id === id); if (!E.labs[id]) { if (!(await gastar(REGRAS.lab, `Laboratório ${l.nome}`))) return; await api("lab/iniciar", { id, ate: REGRAS.lab }); } location.hash = "#/lab/" + id; },
  async dica() { Lb.log.push(...(await api("lab/dica", { id: Lb.id })).log); render(false); $("#cmd").focus(); },
  async "lab-de-novo"() { await api("lab/reiniciar", { id: Lb.id }); Lb = null; render(); },
  async simular(b) { const v = +b.dataset.v; if (!(await gastar(SIMULADO.preco, `Simulado ${v} ${CERTS[E.curso].codigo}`))) return; porSim((await api("simulado/iniciar", { v, ate: SIMULADO.preco })).sim); render(); },
  async treinar() {
    if (!E.treino.resta && E.saldo < REGRAS.treino && !Object.keys(E.mods).some((m) => m.startsWith(E.curso + "-"))) { if (await perguntar("Faltam créditos", "<p>Seu saldo acabou. Compre créditos para continuar treinando.</p>", "Comprar créditos")) location.hash = "#/carteira"; return; }
    const antes = E.saldo; Tr = (await api("treino/proxima", { foco: focoT, ate: REGRAS.treino })).t; render(); if (E.saldo < antes) avisar(`${antes - E.saldo} ${antes - E.saldo === 1 ? "crédito usado" : "créditos usados"}: mais ${REGRAS.treinoLote} questões`);
  },
  async "treino-responder"() { const s = marcadas(), n = nivel(); if (s.length !== Tr.nCorretas) return avisar(Tr.nCorretas > 1 ? `Marque ${Tr.nCorretas} alternativas.` : "Marque uma alternativa."); const r = await api("treino/responder", { sel: s }); if (Tr) { Tr.res = r; depoisDeResponder(r, n); } },
  "treino-sair"() { Tr = null; render(); },
  "sim-ir"(b) { S.i += +b.dataset.n; render(); },
  async "sim-fim"() { const v = S.n - Object.values(S.r).filter((x) => x.length).length; if (await perguntar("Entregar o simulado?", `<p>${v ? `${v} em branco, que ${v === 1 ? "conta" : "contam"} como erro.` : "Todas as questões foram respondidas."}</p>`, "Entregar")) await entregarSim(); },
  async "sim-sair"() { await api("simulado/fechar"); S = null; render(); },
  "fechar-cartao"() { mostrarCartao(null); },
  morador(b) { const g = Cid.gente[b.dataset.i]; $("#metropole").scrollIntoView({ block: "start" }); cena?.escolher(+b.dataset.i); if (!cena) mostrarCartao(g); },
  cor: (b) => preferir({ cor: +b.dataset.id }, `[data-a=cor][data-id="${b.dataset.id}"]`), topo: (b) => preferir({ topo: b.dataset.id }, `[data-a=topo][data-id="${b.dataset.id}"]`), veiculo: (b) => preferir({ veic: b.dataset.id }, `[data-a=veiculo][data-id="${b.dataset.id}"]`),
  async "cert-cancelar"(b) { await api("certificado/cancelar", { id: b.dataset.id }); render(); },
  async denunciar(b) { if (await perguntar("Denunciar perfil", `<label class="busca">O que aconteceu?<input type="text" id="dlg-v" maxlength="300"></label>${b.dataset.conversa ? "<p>As últimas 20 mensagens desta conversa vão junto, para a administração avaliar.</p>" : ""}`, "Enviar denúncia")) { await api("denunciar", { id: b.dataset.id, motivo: valor(), conversa: !!b.dataset.conversa }); avisar("Denúncia enviada"); } },
  async convidar(b) { await api("amigos/convidar", { id: b.dataset.id }); await atualizarRede(b.dataset.id); avisar("Convite enviado"); },
  async "amigo-aceitar"(b) { await api("amigos/aceitar", { id: b.dataset.id }); await atualizarRede(b.dataset.id); avisar("Vocês agora são amigos"); },
  async "amigo-recusar"(b) { await api("amigos/recusar", { id: b.dataset.id }); await atualizarRede(b.dataset.id); avisar("Convite recusado"); },
  async desfazer(b) { if (await perguntar("Desfazer amizade?", "<p>A conversa e os recados entre vocês serão apagados para os dois.</p>", "Desfazer amizade")) { await api("amigos/desfazer", { id: b.dataset.id }); await atualizarRede(b.dataset.id); avisar("Amizade desfeita"); } },
  async bloquear(b) { if (await perguntar("Bloquear esta pessoa?", "<p>Ela não poderá convidar, escrever nem desafiar você. A conversa e os recados entre vocês serão apagados. Se quiser denunciar, denuncie antes.</p>", "Bloquear")) { await api("amigos/bloquear", { id: b.dataset.id, sim: true }); Cv = null; if (rota()[0] === "amigos") abrir(); else location.hash = "#/amigos"; avisar("Pessoa bloqueada"); } },
  async desbloquear(b) { await api("amigos/bloquear", { id: b.dataset.id, sim: false }); await atualizarRede(b.dataset.id); avisar("Pessoa desbloqueada"); },
  async "recado-aprovar"(b) { await api("recado/aprovar", { id: +b.dataset.id }); await atualizarRede(); avisar("Recado publicado no seu perfil"); },
  async "recado-apagar"(b) { if (await perguntar("Apagar o recado?", "<p>Ele será apagado de vez.</p>", "Apagar")) { await api("recado/apagar", { id: +b.dataset.id }); await atualizarRede(); avisar("Recado apagado"); } },
  "mais-linha"(b) { const k = b.dataset.id, l = $("#l-" + k); if (l.children.length >= MAXL[k]) return avisar(`Até ${MAXL[k]} itens.`); l.insertAdjacentHTML("beforeend", LINHAS[k]()); l.lastElementChild.querySelector("input").focus(); },
  "menos-linha"(b) { const l = b.closest("fieldset").parentElement; b.closest("fieldset").remove(); l.nextElementSibling.focus(); },
  "ver-ilha"(b) { verIlha(b.dataset.id); ($(`#painel-arena [data-a=ver-ilha][data-id="${b.dataset.id}"]`) || $("#painel-arena h1")).focus({ preventScroll: true }); },
  "cartao-arena": (b) => mostrarCartao({ id: b.dataset.id }),
  async duelar(b) { const g = duelosGratis(); if (!g && !(await gastar(REGRAS.duelo, "Duelo na arena"))) return; const { id } = await api("duelo/desafiar", { pub: b.dataset.id, ate: g ? 0 : REGRAS.duelo }); location.hash = "#/duelo/" + id; },
  async "duelo-aceitar"() { trocarDuelo((await api("duelo/aceitar", { id: D.id })).d); topo(); },
  "duelo-responder"() { const s = marcadas(); if (!s.length) return avisar("Marque uma alternativa."); return enviarDuelo(s); },
  async comprar(b) { const { url } = await api("comprar", { pacote: +b.dataset.i }); location.href = url; },
  async sair() { await api("sair"); E = VAZIO; S = null; papo = papo.slice(0, 1); $("#tutor").hidden = true; if (rota()[0]) location.hash = "#/"; else abrir(); },
  tutor() { const t = $("#tutor"); t.hidden = !t.hidden; if (!t.hidden) { desenharTutor(); $("#ia").focus(); } else $("#topo [data-a=tutor]")?.focus(); },
  sugestao: (b) => perguntarTutor(b.textContent),
  async "adm-cert"(b) {
    const id = +b.dataset.id; if (b.dataset.v) { if (await perguntar("Confirmar certificação?", `<p>Confirme só depois de conferir o código no site oficial. A pessoa recebe ${REGRAS.creditosCert} créditos e o prédio-marco.</p>`, "Confirmar")) await admin("certificado", { id, ok: true }, "Certificação confirmada"); }
    else if (await perguntar("Recusar certificação", `<label class="busca">Motivo, que a pessoa vai ler<input type="text" id="dlg-v" maxlength="200"></label>`, "Recusar")) await admin("certificado", { id, ok: false, motivo: valor() }, "Certificação recusada");
  },
  async "adm-creditos"(b) { const u = Pn; if (await perguntar("Ajustar créditos", `<p>${esc(u.nome)} tem ${num(u.saldo)} créditos.</p><label class="busca">Quantidade (use − para retirar)<input type="number" id="dlg-n1" step="1"></label><label class="busca">Motivo, que aparece no extrato<input type="text" id="dlg-v" maxlength="100"></label>`, "Lançar")) await admin("creditos", { pub: u.pub, v: Number($("#dlg-n1").value), motivo: valor() }, "Créditos lançados"); },
  async "adm-codigo"() { const u = Pn; if (!(await perguntar("Gerar código de senha?", `<p>Confirme antes que o pedido veio mesmo de ${esc(u.email)}. Quem tiver o código troca a senha da conta.</p>`, "Gerar código"))) return; const r = await api("admin/codigo", { pub: u.pub }); await perguntar("Código de senha", `<p>Envie para ${esc(r.email)}. Vale por uma hora e aparece só agora.</p><p class="codigo">${r.codigo}</p>`, "Pronto"); },
  async "adm-bloquear"(b) { const sim = !!b.dataset.v; if (await perguntar(sim ? "Bloquear conta?" : "Desbloquear conta?", `<p>${sim ? "A pessoa sai da conta e some da cidade." : "A pessoa volta a entrar normalmente."}</p>`, sim ? "Bloquear" : "Desbloquear")) await admin("bloquear", { pub: b.dataset.id, sim }, sim ? "Conta bloqueada" : "Conta desbloqueada"); },
  async "adm-liberar"(b) { if (await perguntar("Liberar um curso", '<p>Todos os módulos ficam liberados de graça.</p><label class="busca">Certificação<select id="dlg-v">' + Pn.cursos.map(([id, c]) => '<option value="' + id + '">' + c + "</option>").join("") + "</select></label>", "Liberar curso")) await admin("liberar", { pub: b.dataset.id, c: valor() }, "Curso liberado"); },
  async "adm-nome"(b) { if (await perguntar("Mudar nome", '<label class="busca">Nome na cidade<input type="text" id="dlg-v" maxlength="40" value="' + esc(Pn.nome) + '"></label>', "Salvar nome")) await admin("nome", { pub: b.dataset.id, nome: valor() }, "Nome salvo"); },
  async "adm-desconectar"(b) { if (await perguntar("Desconectar aparelhos?", "<p>A pessoa precisa entrar de novo em todos os aparelhos.</p>", "Desconectar")) await admin("desconectar", { pub: b.dataset.id }, "Aparelhos desconectados"); },
  async "adm-excluir"(b) { if (await perguntar("Excluir conta?", "<p>Apaga perfil, progresso e créditos. Não pode ser desfeito.</p><label class=\"busca\">Digite " + esc(Pn.email) + ' para confirmar<input type="text" id="dlg-v" maxlength="120" autocomplete="off"></label>', "Excluir para sempre")) { await api("admin/excluir", { pub: b.dataset.id, confirma: valor() }); location.hash = "#/admin/pessoas"; avisar("Conta excluída"); } },
  async "adm-equipe"(b) { const sim = !!b.dataset.v; if (await perguntar(sim ? "Tornar administrador?" : "Retirar administração?", "<p>" + esc(b.dataset.id) + (sim ? " passa a ver todas as contas, vendas e denúncias." : " deixa de ter acesso ao painel.") + "</p>", sim ? "Tornar administrador" : "Retirar")) await admin("equipe", { email: b.dataset.id, admin: sim }, sim ? "Administrador adicionado" : "Administrador retirado"); },
  async "adm-curso"(b) { const f = !!b.dataset.v; if (await perguntar(f ? "Fechar certificação?" : "Abrir certificação?", f ? "<p>Ninguém estuda, treina ou faz simulado dela enquanto estiver fechada, nem quem já pagou. O progresso fica guardado.</p>" : "<p>Ela volta a aparecer para todos.</p>", f ? "Fechar" : "Abrir")) { await admin("curso", { c: b.dataset.id, fechado: f }, f ? "Certificação fechada" : "Certificação aberta"); Object.assign(window, await ver("catalogo")); } },
  async "adm-pag"(b) { const a = abaAdm(); fA[a] = { ...fA[a], p: Math.max(0, (fA[a]?.p || 0) + Number(b.dataset.v)) }; await recarregarAdm(); scrollTo(0, 0); },
  async "adm-limpar"(b) { if (await perguntar("Limpar perfil?", "<p>Apaga o perfil profissional, os contatos e os recados da pessoa, enviados e recebidos.</p>", "Limpar perfil")) await admin("limpar-perfil", { pub: b.dataset.id }, "Perfil limpo"); },
  "adm-denuncia": (b) => admin("denuncia", { id: +b.dataset.id }, "Denúncia encerrada")
};
const v = (id) => $("#" + id).value;
const entrou = () => { S = null; QS = {}; location.hash = E.ativo ? "#/inicio" : ehAdm() ? "#/admin" : "#/comecar"; };
const FORMS = {
  async cadastro() {
    const d = { nome: v("c-nome"), email: v("c-email"), senha: v("c-senha"), visivel: $("#c-visivel").checked, aceite: $("#c-aceite").checked };
    if ($("#c-codigo")) d.codigo = v("c-codigo"); await api("cadastro", d); entrou();
  },
  async buscaadm() { const a = abaAdm(); fA[a] = { q: v("adm-q").trim(), f: $("#adm-f")?.value || "", p: 0 }; await recarregarAdm(); },
  async equipe() { const email = v("eq-email").trim(); if (await perguntar("Tornar administrador?", "<p>" + esc(email) + " passa a ver todas as contas, vendas e denúncias.</p>", "Tornar administrador")) await admin("equipe", { email, admin: true }, "Administrador adicionado"); },
  async ajustes() { const n = (id) => Number(v(id)); await admin("ajustes", { aviso: v("aj-aviso"), cadastro: $("#aj-cadastro").checked, compras: $("#aj-compras").checked, responsavel: v("aj-responsavel"), contato: v("aj-contato"), pacotes: Pn.pacotes.map((_, i) => ({ c: n("pk-c" + i), r: n("pk-r" + i), d: v("pk-d" + i) })), regras: Object.fromEntries(Object.keys(Pn.regras).map((k) => [k, n("aj-" + k)])) }, "Ajustes salvos"); Object.assign(window, await ver("catalogo")); mostrarAviso(); },
  async entrar() { await api("entrar", { email: v("c-email"), senha: v("c-senha") }); entrou(); },
  async googlecriar() { await api("google/criar", { nome: v("c-nome"), visivel: $("#c-visivel").checked, aceite: $("#c-aceite").checked }); entrou(); },
  async googleligar() { await api("google/ligar", { senha: v("c-senha") }); entrou(); },
  async redefinir() { await api("redefinir", { email: v("c-email"), codigo: v("c-codigo"), senha: v("c-senha") }); entrou(); avisar("Senha nova salva"); },
  async nome() { guardarRascunho(); await api("preferencias", { nome: v("p-nome"), visivel: $("#p-visivel").checked }); render(false); avisar("Nome salvo"); },
  async perfil() { try { await api("perfil", lerPerfil()); } catch (e) { if (["linkedin", "instagram", "email"].includes(e.codigo)) $("#p-" + e.codigo).focus(); throw e; } rascunho = null; for (const k of ["linkedin", "instagram", "email"]) $("#p-" + k).value = E.perfil[k]; avisar("Contatos salvos"); },
  async senha() { const tinha = E.temSenha; await api("conta/senha", { atual: tinha ? v("s-atual") : "", senha: v("s-nova") }); render(false); avisar(`Senha ${tinha ? "trocada" : "criada"}. Os outros aparelhos foram desconectados.`); },
  async excluir() { const atual = E.temSenha ? v("s-excluir") : ""; if (!(await perguntar("Excluir a conta?", "<p>Tudo será apagado agora. Não pode ser desfeito.</p>", "Excluir para sempre"))) return; await api("conta/excluir", { atual }); E = VAZIO; location.hash = "#/"; avisar("Conta excluída"); },
  async cert() { await api("certificado", { id: v("cert-id"), data: v("cert-data"), cod: v("cert-cod") }); render(); avisar("Pedido enviado para verificação"); },
  async conversa() { const c = Cv, x = v("msg"); if (!c || !x.trim()) return; await api("conversa/enviar", { id: c.com.id, texto: x }); if (Cv !== c) return; $("#msg").value = ""; await novasMsgs(); $("#msg").focus(); },
  async curriculo() {
    const lin = (id) => [...$(id).children].map((f) => Object.fromEntries([...f.querySelectorAll("[data-k]")].map((i) => [i.dataset.k, i.value.trim()])));
    await api("perfil/profissional", { titulo: v("c-titulo"), cidade: v("c-cidade"), bio: v("c-bio"), aberto: $$("[name=aberto]:checked").map((i) => i.value), habilidades: v("c-hab").split(",").map((x) => x.trim()).filter(Boolean), experiencias: lin("#l-exp"), formacao: lin("#l-form") }); location.hash = "#/pessoa/" + E.pub; avisar("Perfil salvo");
  },
  async recado() { await api("recado/deixar", { id: Ps.id, texto: v("rec") }); $("#rec").value = ""; avisar(`Recado enviado. Ele aparece quando ${Ps.nome} publicar.`); },
  cmd: () => comando(v("cmd")), ia: () => perguntarTutor(v("ia"))
};
let ocupado = false; // um pedido por vez: clique duplo não repete compra nem resposta
async function fazer(fn) { if (ocupado) return; ocupado = true; $("#aviso").textContent = ""; try { await fn(); } catch (e) { falhou(e); if (e.codigo === "preco") { await ver("eu").catch(() => {}); render(false); } } finally { ocupado = false; } }
document.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) fazer(() => ACOES[b.dataset.a](b)); });
document.addEventListener("submit", (e) => { const f = e.target.dataset.f; if (!f) return; e.preventDefault(); fazer(() => FORMS[f]()); });
document.addEventListener("change", (e) => { if (e.target.id === "calc-curso") { calcCurso = e.target.value; calcSei.clear(); $("#calc").innerHTML = calculadora(); $("#calc-curso").focus(); } else if (e.target.id === "filtro-c") { filtroN = e.target.value; $("#lista-c").innerHTML = listaCursos(); } else if (e.target.id === "nivel-c") { nivelC = e.target.value; $("#lista-c").innerHTML = listaCursos(); } else if (e.target.id === "foco-t") { focoT = +e.target.value; if (Tr && !Tr.res) fazer(ACOES.treinar); } else if (e.target.name === "op" && S && !S.fim && rota()[0] === "simulado") marcarSim(); });
document.addEventListener("input", (e) => { if (e.target.id === "busca-c") { buscaC = e.target.value; $("#lista-c").innerHTML = listaCursos(); } });
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.target.id === "msg") { e.preventDefault(); e.target.form.requestSubmit(); } if (e.key === "Escape" && !$("#tutor").hidden && !$("#dlg").open) ACOES.tutor(); });

/* ---------- Início ---------- */
async function confirmarCompra(sessao) {
  history.replaceState(null, "", "/#/carteira"); if (!E.logado) return;
  for (let i = 0; i < 4; i++) { try { if ((await api("pedido/confirmar", { sessao })).pago) { if (rota()[0] === "carteira") render(false); topo(); return avisar("Pagamento confirmado. Seus créditos entraram."); } } catch (e) { return falhou(e); } await new Promise((r) => setTimeout(r, 2500)); }
  avisar("O pagamento ainda está em análise. Os créditos entram assim que ele for confirmado.");
}
(async () => {
  try { const [c] = await Promise.all([ver("catalogo"), ver("eu")]); Object.assign(window, c); mostrarAviso(); } catch (e) { $("#tela").innerHTML = `<section class="faixa"><h1>A Certland não respondeu</h1><p>${esc(e.message)}</p><p><a href="/">Tentar de novo</a></p></section>`; return; }
  const pago = new URLSearchParams(location.search).get("pago"); if (pago) { const p = confirmarCompra(pago); abrir(false); await p; } else abrir(false);
})();
})();
