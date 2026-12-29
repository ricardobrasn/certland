/* Cenas da arena: o arquipélago da liga e as torres do duelo. */
(() => {
"use strict";
const PAL = ["#ffc845", "#f0528f", "#3bb0dc", "#3fbf7f", "#f58238", "#8a72e8"];
const ac = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const CEL = [...Array(9 * 9).keys()].map((i) => [(i % 9) - 4, Math.floor(i / 9) - 4]).sort((a, b) => Math.hypot(a[0] + .1, a[1] + .2) - Math.hypot(b[0] + .1, b[1] + .2));
const PASSO = 1.55, MARCOS = [[0, 0], [-2, 0], [2, 0], [0, -2]];

function nuvem(f, x, y, z, r, s) {
  for (let i = 0; i < 13; i++) { const a = (i / 13) * 2 * Math.PI, t = r * (.62 + ac(i, s) * .28); f("esfera", x + Math.cos(a) * r * .95, y - .45 - t * .3 - ac(s, i) * .3, z + Math.sin(a) * r * .95, t, t * .6, t, "#fff4f8"); }
  f("esfera", x, y - .45 - r * .37, z, r * 1.9, r * .74, r * 1.9, "#fff4f8");
}
function diamante(f, x, y, z, t) { f("cone", x, y, z, 1.5, 1.2, 1.5, "#ffc933", { g: t * .9, b: .7 }); f("cone", x, y, z, 1.5, -1.2, 1.5, "#ffc933", { g: t * .9, b: .5 }); }

/* ---------- Prêmios de quem confirmou a certificação ---------- */
// Prédio-marco: um desenho por nuvem, mais alto que os vizinhos e com um halo dourado girando.
function marco(f, x, y, z, nv, H, e, t) {
  const L = 1.4 * e;
  if (nv === "aws") { [[1, 0, .5], [.76, .5, .28], [.5, .78, .2]].forEach(([w, a, h], i) => f("cubo", x, y + a * H, z, L * w, h * H, L * w, "#ffcf4d", { j: 1, s: i + 3, b: .3 })); f("cone", x, y + H * .98, z, L * .42, 1.8 * e, L * .42, "#fff3c4", { b: .9 }); }
  else if (nv === "azure") { [[-.27, 1], [.27, .84]].forEach(([d, h], i) => { f("cubo", x + d * L, y, z, L * .44, H * h, L * .8, "#4fa8ff", { j: 1, s: i + 8, b: .3 }); f("cone", x + d * L, y + H * h, z, L * .5, 1.1 * e, L * .5, "#d8efff", { b: .9 }); }); f("cubo", x, y + H * .6, z, L * .5, .35 * e, L * .5, "#ffffff", { b: .5 }); }
  else if (nv !== "google") { const cor = (window.CORES_F || {})[nv] || "#8a72e8"; [[1, 0, .62], [.72, .62, .3]].forEach(([w, a, h], i) => f("cubo", x, y + a * H, z, L * w, h * H, L * w, cor, { j: 1, s: i + 5, b: .3 })); f("cubo", x, y + H * .6, z, L * 1.12, .22 * e, L * 1.12, "#fff3c4", { b: .7 }); f("esfera", x, y + H * .9, z, L * .62, L * .62, L * .62, "#fff3c4", { b: .9 }); }
  else { f("cil", x, y, z, L * .9, H, L * .9, "#ffffff", { b: .12 }); ["#4285f4", "#ea4335", "#fbbc05", "#34a853"].forEach((c, i) => f("cil", x, y + H * (.16 + i * .21), z, L * 1.08, H * .07, L * 1.08, c, { b: .7 })); f("esfera", x, y + H, z, L * .9, L * .9, L * .9, "#fff3c4", { b: .9 }); }
  for (let k = 0; k < 16; k++) { const a = (k / 16) * 2 * Math.PI + t * .8; f("esfera", x + Math.cos(a) * L * .95, y + H * .88 + Math.sin(a * 2 + t) * .12, z + Math.sin(a) * L * .95, .17 * e, .17 * e, .17 * e, "#ffc933", { b: 1.8 }); }
}
// Veículo em órbita (cx, cz, raio r, altura y). A frente aponta para a tangente.
function veiculo(f, tipo, cx, y, cz, r, a, e, t) {
  const g = a + Math.PI / 2, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, by = y + Math.sin(t * 1.3 + r) * .2, c = Math.cos(g), s = Math.sin(g);
  const p = (fo, dx, dy, dz, w, h, d, cor, b = 0) => f(fo, x + (c * dx - s * dz) * e, by + dy * e, z + (s * dx + c * dz) * e, w * e, h * e, d * e, cor, { g, b });
  if (tipo === "carro") {
    p("cubo", 0, 0, 0, 2, .38, .95, "#e0245e", .25); p("cubo", -.12, .38, 0, 1, .34, .78, "#bfe9ff", .5); p("cubo", -.92, .4, 0, .22, .2, 1.05, "#e0245e", .25);
    [-.32, .32].forEach((d) => { p("esfera", 1, .2, d, .18, .18, .18, "#fff6cf", 2.5); p("cubo", -1.02, .14, d, .08, .13, .24, "#ff3b3b", 2); }); [[.6, .5], [.6, -.5], [-.6, .5], [-.6, -.5]].forEach(([dx, dz]) => p("cil", dx, -.12, dz, .5, .12, .5, "#6fe3ff", 1.8));
    for (let k = 1; k < 6; k++) p("esfera", -1.1 - k * .42, .18, 0, .24 - k * .035, .24 - k * .035, .24 - k * .035, "#6fe3ff", 1.6);
  } else if (tipo === "dirigivel") {
    p("esfera", 0, .9, 0, 3.4, 1.35, 1.35, "#ffc933", .3); p("esfera", 0, .9, 0, 3.0, 1.42, 1.1, "#ffffff", .1); p("cubo", .1, -.12, 0, .95, .34, .42, "#5b3fb8", .3); p("cubo", -1.5, .6, 0, .5, 1, .08, "#e0245e", .3); p("cubo", -1.5, .85, 0, .5, .08, 1.1, "#e0245e", .3);
  } else {
    p("esfera", 0, 1.5, 0, 1.9, 2.1, 1.9, "#e0245e", .3); p("esfera", 0, 1.5, 0, 1.97, 1.2, 1.97, "#ffc933", .35); p("cone", 0, .8, 0, 1.1, -.85, 1.1, "#e0245e", .3); p("cubo", 0, -.45, 0, .5, .38, .5, "#8a5a33", .2); p("esfera", 0, .1, 0, .22, .3, .22, "#ffd27a", 2.5);
  }
}

function telhado(f, x, y, z, w, tipo) {
  if (tipo === "piramide") f("cone", x, y, z, w, .8, w, "#fff0d8", { g: .5 });
  else if (tipo === "caixa") f("cubo", x + w * .15, y, z - w * .12, w * .37, .4, w * .37, "#6d648f");
  else if (tipo === "jardim") { f("cubo", x, y, z, w * .9, .1, w * .9, "#5fbf8a"); [[-.22, -.2], [.24, .05], [-.05, .26]].forEach(([a, b]) => f("cone", x + a * w, y + .1, z + b * w, w * .3, .6, w * .3, "#2f9465")); }
  else f("cubo", x, y, z, .08, 1.2, .08, "#e8e2ff");
}
const TERRENO = "#d9d3e6", ANONIMO = "#a9a3c4";

/* Cidade da plataforma: gente [{ id, nome, eu, pontos, codigo, certs, cor, topo, veic }], em ordem de pontos. Cresce com o número de moradores; terreno vazio vira praça. */
window.Metropole = (canvas, camada, gente, aoEscolher, minimo = 21) => {
  const G = 3.1, todos = []; for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) todos.push([i, j]);
  todos.sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  const rr = Math.hypot(...todos[Math.min(todos.length, Math.max(gente.length, minimo)) - 1]), lotes = todos.filter((c) => Math.hypot(...c) <= rr + .01).map(([i, j]) => [i * G, j * G]), R = rr * G + 2.3, teto = Math.max(300, ...gente.map((p) => p.pontos));
  const casas = gente.slice(0, lotes.length).map((p, k) => { const [x, z] = lotes[k], cert = p.certs[0]; return { ...p, k, x, z, nuvem: cert?.nuvem, rotuloCod: cert ? cert.codigo : p.codigo, h: cert ? 6.6 + ac(k, 9) * 1.6 : 1.3 + (p.pontos / teto) * 4 }; }), praca = lotes.slice(casas.length);
  const el = (cls, tx) => { const e = document.createElement("span"); e.className = "rot " + cls; e.textContent = tx; camada.append(e); return e; };
  const comRot = []; for (const c of casas) if ((c.nuvem || c.eu) && (c.eu || comRot.length < 6) && !comRot.some((o) => !c.eu && Math.hypot(o.x - c.x, o.z - c.z) < 5)) comRot.push(c);
  const rot = comRot.map((c) => { const b = document.createElement("button"); b.className = "rot " + (c.nuvem ? "cert" : "eu"); b.textContent = c.nuvem ? `${c.nome}, ${c.rotuloCod}` : c.nome; b.onclick = () => escolher(c); camada.append(b); return { el: b, pos: () => [c.x, c.h + (c.nuvem ? 2.9 : 1.9), c.z] }; });
  let foco = null; const elFoco = el("eu", ""); elFoco.hidden = true; rot.push({ el: elFoco, pos: () => (foco ? [foco.x, foco.h + (foco.nuvem ? 2.9 : 1.6), foco.z] : [0, 0, 0]) });
  // Só quem é certificado tem cartão; quem ainda estuda mostra apenas o rótulo.
  function escolher(m) { foco = m && !comRot.includes(m) ? m : null; elFoco.hidden = !foco; if (foco) elFoco.textContent = m.nuvem ? `${m.nome}, ${m.rotuloCod}` : `${m.nome}, estudando para ${m.rotuloCod}`; aoEscolher?.(m && m.id ? m : null); }
  const frota = casas.filter((c) => c.nuvem && c.veic).slice(0, 10), K = Math.floor(rr), ruas = [...Array(2 * K).keys()].map((i) => (i - K + .5) * G), carros = ruas.length ? Math.min(40, 14 + Math.floor(gente.length / 10)) : 0;
  const cen = Cena3D(canvas, { raio: Math.max(11, R * 1.55), camera: { giro: .5, altura: .46, dist: R < 5 ? (casas[0]?.nuvem ? 25 : 14) : 14 + R * 2.4, alvo: [0, R < 5 ? 2.6 + (casas[0]?.nuvem ? 2 : 0) : 2.2, 0] }, entrada: true, girar: .045, rotulos: rot,
    quadro(f, t) {
      nuvem(f, 0, 0, 0, R, 5); f("cil", 0, -.35, 0, R * 2, .5, R * 2, "#5fbf8a"); f("cil", 0, .1, 0, R * 2 - 1.3, .08, R * 2 - 1.3, "#8f86b5");
      const na = Math.round(R * 2.24); for (let k = 0; k < na; k++) { const a = (k / na) * 2 * Math.PI; f("cone", Math.cos(a) * (R - .33), .15, Math.sin(a) * (R - .33), .6, 1.1, .6, "#2f9465"); }
      praca.forEach(([x, z], k) => { f("cubo", x, .18, z, 2.35, .1, 2.35, k % 3 ? "#7ccb9f" : TERRENO); if (k % 3) for (let q = 0; q < 3; q++) f("cone", x + (ac(k, q) - .5) * 1.5, .28, z + (ac(q, k) - .5) * 1.5, .6, 1 + ac(k, q + 5) * .5, .6, "#2f9465"); });
      for (const c of casas) {
        f("cubo", c.x, .18, c.z, 2.35, .1, 2.35, c.nuvem ? "#ffe39a" : c.eu ? "#ffc933" : "#dcd4ee");
        if (c.nuvem) { marco(f, c.x, .28, c.z, c.nuvem, c.h, 1.25, t); continue; }
        const w = 1.35 + ac(c.k, 2) * .45; f("cubo", c.x, .28, c.z, w, c.h, w, PAL[c.cor] || ANONIMO, { j: 1, s: c.k * 7 }); telhado(f, c.x, .28 + c.h, c.z, w, c.topo);
      }
      for (let k = 0; k < carros; k++) { const ln = ruas[k % ruas.length] + (k % 2 ? .3 : -.3), m = Math.sqrt(Math.max(0, R * R - ln * ln)) - 1.4; if (m < 1) continue; const d = k % 2 ? 1 : -1, u = (((t * (1.1 + ac(k, 6)) * d + ac(k, 8) * 2 * m) % (2 * m)) + 2 * m) % (2 * m) - m, eixo = k % 4 < 2, x = eixo ? u : ln, z = eixo ? ln : u, w = eixo ? .72 : .36, p = eixo ? .36 : .72; f("cubo", x, .24, z, w, .22, p, PAL[k % 6]); f("cubo", x, .46, z, w * .6, .16, p * .8, "#e9f6ff"); f("esfera", x + (eixo ? d * .38 : 0), .34, z + (eixo ? 0 : d * .38), .16, .12, .16, "#fff2b8", { b: 2.4 }); }
      frota.forEach((c, k) => veiculo(f, c.veic, 0, (R < 5 ? 5.5 : 9.4) + k * 1.5, 0, (R < 5 ? 4 : R * .7) + (k % 2) * 3, t * (.16 + k * .025) + k * 2.1, 1.15, t));
    },
    aoClicar(px, py, proj) { let m = null, md = 70; for (const c of casas) { const [a, b] = proj([c.x, c.h * .6, c.z]), d = Math.hypot(a - px, b - py); if (d < md) { md = d; m = c; } } escolher(m); } });
  return cen && { fim: cen.fim, escolher: (i) => escolher(casas[i] || null) };
};

/* jogadores: [{ nome, pontos, eu, certs: [{ nuvem, codigo }], veic }] já em ordem. Posição na liga vira altitude da ilha. */
window.Arena = (canvas, camada, jogs, aoEscolher) => {
  const n = jogs.length, eu = Math.max(0, jogs.findIndex((j) => j.eu));
  const ilhas = jogs.map((j, i) => {
    const q = Math.max(3, Math.min(37, Math.round(j.pontos / 15))), a = ((i - eu) / n) * 2 * Math.PI, m = MARCOS.slice(0, (j.certs || []).length);
    // Os marcos ficam em lotes afastados para um não esconder o outro.
    const cels = [...m, ...CEL.filter((c) => !m.some((d) => d[0] === c[0] && d[1] === c[1]))].slice(0, q), r = Math.max(...cels.map((c) => Math.hypot(...c))) * PASSO + 1.7;
    return { ...j, i, q, r, cels, x: Math.sin(a) * 15, z: Math.cos(a) * 15, y: ((n - 1) / 2 - i) * 1.7, alto: 0 };
  });
  const y = (s, t) => s.y + Math.sin(t * .7 + s.i * 1.9) * .18; let agora = 0;
  const nc = (s) => (s.certs || []).slice(0, 4).length, base = (s) => 4.6 + s.q * .1;
  const pr = (s, k) => { const c = s.cels[k], d = Math.hypot(...c), h = k < nc(s) ? base(s) + 2.4 - k * .9 : 1 + ac(k, s.i + 3) * 1.3 + Math.max(0, 1 - d / 3.6) * (1.6 + s.q * .085); return [c, h]; };
  ilhas.forEach((s) => { for (let k = 0; k < s.q; k++) s.alto = Math.max(s.alto, pr(s, k)[1] + (k < nc(s) ? 1.5 : 0)); });
  const rot = ilhas.map((s) => { const el = document.createElement("span"); el.className = "rot" + (nc(s) ? " cert" : s.eu ? " eu" : ""); el.textContent = `${n > 1 ? `${s.pos}º ` : ""}${s.nome}${nc(s) ? `, ${s.certs[0].codigo}` : ""}`; camada.append(el); return { el, pos: () => [s.x, y(s, agora) + s.alto + (s.i || n < 2 ? 1 : 3.4), s.z] }; });
  const geral = { giro: 0, altura: .4, dist: 62, alvo: [0, 1.5, 0] };
  const c = Cena3D(canvas, { raio: 30, camera: geral, entrada: true, rotulos: rot,
    quadro(f, t) {
      agora = t;
      for (const s of ilhas) {
        const by = y(s, t); nuvem(f, s.x, by, s.z, s.r, s.i);
        f("cil", s.x, by - .35, s.z, s.r * 2, .5, s.r * 2, "#5fbf8a"); f("cil", s.x, by + .1, s.z, s.r * 2 - 1, .08, s.r * 2 - 1, "#cfc6e6");
        for (let k = 0; k < s.q; k++) {
          const [[cx, cz], h] = pr(s, k), px = s.x + cx * PASSO, pz = s.z + cz * PASSO, v = ac(k * 3, s.i);
          if (k < nc(s)) { marco(f, px, by + .15, pz, s.certs[k].nuvem, h, 1, t); continue; }
          f("cubo", px, by + .15, pz, 1.12, h, 1.12, s.cor < 0 ? ANONIMO : PAL[(s.cor + (k % 3 ? k : 0)) % 6], { j: 1, s: k + s.i * 40 });
          if (v > .45) telhado(f, px, by + .15 + h, pz, 1.1, s.topo);
        }
        for (let k = 0; k < 9; k++) { const a = k * .7 + s.i, d = s.r - .38; f("cone", s.x + Math.cos(a) * d, by + .15, s.z + Math.sin(a) * d, .55, .95, .55, "#2f9465"); }
        if (nc(s) && s.veic) veiculo(f, s.veic, s.x, by + s.alto * .62, s.z, s.r * .98, t * .4 + s.i, .8, t);
        if (!s.i && n > 1) diamante(f, s.x, by + s.alto + 1.9, s.z, t);
      }
    },
    aoClicar(px, py, proj) { let m = null, md = 110; for (const s of ilhas) { const [a, b] = proj([s.x, s.y + 1.5, s.z]), d = Math.hypot(a - px, b - py); if (d < md) { md = d; m = s; } } if (m) aoEscolher?.(m.chave); } });
  return c && { fim: c.fim, mirar(chave) { const s = ilhas.find((x) => x.chave === chave); if (!s) return c.mirar({ ...geral, alvo: [...geral.alvo] }); let g = Math.atan2(s.x, s.z); g += Math.round((c.meta.giro - g) / (2 * Math.PI)) * 2 * Math.PI; c.mirar({ giro: g + .35, altura: .34, dist: Math.max(28, (s.alto + 9) * 1.75), alvo: [s.x, s.y + s.alto * .4, s.z] }); } };
};

/* Duelo: cada acerto solta um andar. andares() devolve [meus, dele] com os instantes (Date.now) de cada um. */
window.Torres = (canvas, camada, nomes, total, andares, venceu) => {
  const A = 1.25, X = [-3.6, 3.6], COR = ["#ffc845", "#f0528f"];
  const rot = nomes.map((nm, i) => { const el = document.createElement("span"); el.className = "rot" + (i ? "" : " eu"); el.textContent = nm; camada.append(el); return { el, pos: () => [X[i], -2.9, 2] }; });
  return Cena3D(canvas, { raio: 15, camera: { giro: .35, altura: .2, dist: 22, alvo: [0, 3.2, 0] }, entrada: true, rotulos: rot,
    quadro(f, t) {
      const ag = Date.now(), v = venceu();
      X.forEach((x, i) => {
        nuvem(f, x, 0, 0, 3.1, i + 2); f("cil", x, -.3, 0, 5.9, .5, 5.9, "#5fbf8a"); f("cil", x, .2, 0, 4.2, .5, 4.2, "#cfc6e6");
        for (let k = 0; k < 7; k++) { const a = k * .9 + i; f("cone", x + Math.cos(a) * 2.5, .2, Math.sin(a) * 2.5, .55, 1, .55, "#2f9465"); }
        f("cubo", x + 1.75, .7, 0, .1, total * A + .3, .1, "#fff0d8"); for (let k = 1; k <= total; k++) f("cubo", x + 1.6, .62 + k * A, 0, .4, .08, .1, "#fff0d8");
        andares()[i].forEach((quando, k) => { const s = (ag - quando) / 1000; if (s < 0) return; const q = t ? Math.min(1, s / .55) : 1, y = (1 - q * q) * 9 + (q === 1 && s < .85 ? Math.sin(((s - .55) / .3) * Math.PI) * .22 : 0); f("cubo", x, .7 + k * A + y, 0, 2.6, A - .06, 2.6, COR[i], { j: 1, s: k * 5 + i }); if (k === total - 1) f("cone", x, .7 + total * A + y, 0, 2.8, 1.1, 2.8, "#fff0d8", { g: .5 }); });
      });
      if (v >= 0) { const x = X[v]; diamante(f, x, .9 + total * A + 2.7, 0, t); if (t) for (let k = 0; k < 36; k++) { const c = (t * .55 + ac(k, 1) * .25) % 1, a = k * 2.4, r = c * (2 + ac(k, 2) * 3.5); f("esfera", x + Math.cos(a) * r, 8.5 + Math.sin(k * 1.7) * r * .7 - c * c * 3, Math.sin(a) * r, .2 * (1 - c), .2 * (1 - c), .2 * (1 - c), PAL[k % 6], { b: 1.5 }); } }
    } });
};
})();
