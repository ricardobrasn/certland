/* Motor 3D da arena: WebGL2 puro, sem bibliotecas. Formas instanciadas, sombra projetada e janelas acesas.
   Cena3D(canvas, { quadro(f, t), rotulos: [{ el, pos() }], camera, raio, aoClicar(x, y, projetar) }) devolve { mirar, fim } ou null sem WebGL2. */
(() => {
"use strict";
const rgb = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), cache = {};
const cor = (h) => (cache[h] ||= rgb(h));

/* ---------- Matrizes (coluna a coluna) ---------- */
const mul = (a, b) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) r[c * 4 + l] += a[k * 4 + l] * b[c * 4 + k]; return r; };
const persp = (f, a, n, z) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, (2 * z * n) / (n - z), 0]); };
const orto = (r, z) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / z, 0, 0, 0, -1, 1]);
const uni = (v) => { const m = Math.hypot(...v) || 1; return v.map((x) => x / m); };
const vet = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const esc = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function olhar(o, a) { const z = uni([o[0] - a[0], o[1] - a[1], o[2] - a[2]]), x = uni(vet([0, 1, 0], z)), y = vet(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -esc(x, o), -esc(y, o), -esc(z, o), 1]); }

/* ---------- Formas: posição + normal ---------- */
function formas() {
  const cubo = [], esfera = [], cone = [], cil = [], tri = (d, ...v) => v.forEach(([p, n]) => d.push(...p, ...n));
  for (const [n, u, v] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]]]) {
    const p = (a, b) => [[0, 1, 2].map((i) => (n[i] + u[i] * a + v[i] * b) / 2 + (i === 1 ? .5 : 0)), n];
    tri(cubo, p(-1, -1), p(1, -1), p(1, 1), p(-1, -1), p(1, 1), p(-1, 1));
  }
  const N = 18, M = 12, e = (i, j) => { const a = (i / N) * 2 * Math.PI, b = (j / M) * Math.PI, n = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)]; return [n.map((x) => x / 2), n]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) tri(esfera, e(i, j), e(i + 1, j), e(i + 1, j + 1), e(i, j), e(i + 1, j + 1), e(i, j + 1));
  const c = (i, k, y) => { const a = (i / k) * 2 * Math.PI; return [Math.cos(a) / 2, y, Math.sin(a) / 2]; };
  for (let i = 0; i < 6; i++) { const n = c(i + .5, 6, .25).map((x) => x * 2); tri(cone, [c(i, 6, 0), n], [c(i + 1, 6, 0), n], [[0, 1, 0], n]); }
  for (let i = 0; i < 40; i++) { const na = c(i, 40, 0), nb = c(i + 1, 40, 0), A = c(i, 40, 1), B = c(i + 1, 40, 1), up = [0, 1, 0]; tri(cil, [na, na], [nb, nb], [B, nb], [na, na], [B, nb], [A, na], [A, up], [B, up], [up, up]); }
  return { cubo, esfera, cone, cil };
}

const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 ip; layout(location=3) in vec3 is; layout(location=4) in vec3 ic; layout(location=5) in vec4 ix;
uniform mat4 vp, luz; out vec3 vc, vn, vl, vnl, vs, vw; out vec4 vx, vsh;
void main(){ float c=cos(ix.z), s=sin(ix.z); mat2 r=mat2(c,s,-s,c);
  vec3 q=p*is; vl=q; q.xz=r*q.xz; vec3 m=normalize(n/is); m.xz=r*m.xz; vec3 w=q+ip;
  vc=ic; vn=m; vnl=n; vs=is; vx=ix; vw=w; vsh=luz*vec4(w,1.); gl_Position=vp*vec4(w,1.); }`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vc, vn, vl, vnl, vs, vw; in vec4 vx, vsh; uniform sampler2DShadow mapa; uniform vec3 sol, olho; uniform vec2 nev; out vec4 o;
float h(vec2 a){ return fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec3 n=normalize(vn); float d=max(dot(n,sol),0.), s=0.; vec3 q=vsh.xyz*.5+.5;
  for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) s+=texture(mapa, vec3(q.xy+vec2(i,j)/2048., q.z-.0022));
  s/=9.; vec3 c=vc, brilho=vec3(0.);
  if(vx.x>.5 && abs(vnl.y)<.5){ float u=abs(vnl.x)>.5?vl.z:vl.x, m=(abs(vnl.x)>.5?vs.z:vs.x)*.5; vec2 g=vec2(u/.36+.5, vl.y/.46), f=fract(g), k=floor(g);
    vec2 e=fwidth(g)*.7; float w=smoothstep(.2-e.x,.2+e.x,f.x)*smoothstep(.8+e.x,.8-e.x,f.x)*smoothstep(.25-e.y,.25+e.y,f.y)*smoothstep(.78+e.y,.78-e.y,f.y);
    w*=step(abs((k.x)*.36)+.15,m)*step(vl.y,vs.y-.1); float a=step(.42,h(k+vx.y+vnl.xz*7.));
    c=mix(c, vec3(.03,.03,.12), w*(1.-a)*.8); brilho=vec3(1.,.62,.2)*1.15*w*a; c*=1.-w*a; }
  vec3 amb=mix(vec3(.30,.17,.36), vec3(.36,.36,.72), n.y*.5+.5);
  vec3 r=c*(amb+vec3(1.55,1.0,.66)*d*s)+brilho+c*vx.w;
  float nb=smoothstep(nev.x,nev.y,distance(vw,olho)); r=mix(r, vec3(.62,.27,.42), nb*.75);
  r=r/(1.+r*.22); o=vec4(pow(r,vec3(1./2.2)),1.); }`;
const FS0 = `#version 300 es
precision mediump float; void main(){}`;

window.Cena3D = (canvas, op) => {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true }); if (!gl) return null;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const prog = (fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); return p; };
  const P = prog(FS), P0 = prog(FS0), U = (p, n) => gl.getUniformLocation(p, n), TAM = 13;
  const malhas = Object.entries(formas()).map(([nome, d]) => {
    const vao = gl.createVertexArray(), b = gl.createBuffer(), inst = gl.createBuffer(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
    [0, 1].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); });
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); [[2, 3, 0], [3, 3, 12], [4, 3, 24], [5, 4, 36]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, TAM * 4, o); gl.vertexAttribDivisor(l, 1); });
    return { nome, vao, inst, n: d.length / 6 };
  });
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, 2048, 2048);
  for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  gl.enable(gl.DEPTH_TEST);

  const sol = uni([-.62, .62, .5]), R = op.raio, luz = mul(orto(R, R * 4), olhar(sol.map((x) => x * R * 2), [0, 0, 0]));
  const cam = { ...op.camera, alvo: [...op.camera.alvo] }, meta = { ...op.camera, alvo: [...op.camera.alvo] };
  if (!calmo && op.entrada) { cam.dist *= 1.5; cam.giro -= .7; }
  let vivo = true, vp, antes = 0, arr = null;
  const projetar = (p) => { const c = [0, 1, 3].map((l) => vp[l] * p[0] + vp[4 + l] * p[1] + vp[8 + l] * p[2] + vp[12 + l]); return [(c[0] / c[2] * .5 + .5) * canvas.clientWidth, (.5 - c[1] / c[2] * .5) * canvas.clientHeight]; };

  canvas.style.touchAction = "pan-y";
  canvas.onpointerdown = (e) => { arr = { x: e.clientX, y: e.clientY, m: 0 }; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = (e) => { if (!arr) return; const dx = e.clientX - arr.x, dy = e.clientY - arr.y; arr.m += Math.abs(dx) + Math.abs(dy); arr.x = e.clientX; arr.y = e.clientY; meta.giro -= dx * .006; meta.altura = Math.min(1.2, Math.max(.12, meta.altura + dy * .004)); };
  canvas.onpointercancel = () => (arr = null);
  canvas.onpointerup = (e) => { if (arr && arr.m < 8 && vp) { const r = canvas.getBoundingClientRect(); op.aoClicar?.(e.clientX - r.left, e.clientY - r.top, projetar); } arr = null; };

  function desenhar(ms) {
    if (!vivo) return; if (!canvas.isConnected) return fim();
    requestAnimationFrame(desenhar);
    const t = ms / 1000, dt = Math.min(.1, t - antes), k = calmo ? 1 : 1 - Math.exp(-dt * 3.2); antes = t; if (op.girar && !arr && !calmo) meta.giro += dt * op.girar;
    for (const c of ["giro", "altura", "dist"]) cam[c] += (meta[c] - cam[c]) * k; cam.alvo = cam.alvo.map((x, i) => x + (meta.alvo[i] - x) * k);
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr); if (!W || !H) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const D = cam.dist * Math.max(1, 1.35 / (W / H)), ca = Math.cos(cam.altura), olho = [cam.alvo[0] + Math.sin(cam.giro) * ca * D, cam.alvo[1] + Math.sin(cam.altura) * D, cam.alvo[2] + Math.cos(cam.giro) * ca * D];
    vp = mul(persp(.62, W / H, .5, 260), olhar(olho, cam.alvo));
    const L = { cubo: [], esfera: [], cone: [], cil: [] };
    // forma, posição da base, tamanho, cor, { janelas, semente, giro, brilho }
    op.quadro((f, x, y, z, w, h, d, c, o = {}) => L[f].push(x, y, z, w, h, d, ...cor(c), o.j ? 1 : 0, o.s || 0, o.g || 0, o.b || 0), calmo ? 0 : t);
    for (const m of malhas) { m.q = L[m.nome].length / TAM; gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(L[m.nome]), gl.DYNAMIC_DRAW); }
    const todas = () => malhas.forEach((m) => { if (m.q) { gl.bindVertexArray(m.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, m.n, m.q); } });
    gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, 2048, 2048); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(P0); gl.uniformMatrix4fv(U(P0, "vp"), false, luz); todas();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(P); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniformMatrix4fv(U(P, "vp"), false, vp); gl.uniformMatrix4fv(U(P, "luz"), false, luz); gl.uniform3fv(U(P, "sol"), sol); gl.uniform3fv(U(P, "olho"), olho); gl.uniform2f(U(P, "nev"), D * 1.05, D * 2.4); todas();
    // Rótulos: os que se encostam sobem, do mais baixo para o mais alto.
    const postos = [];
    for (const [r, [x, y0]] of (op.rotulos || []).filter((r) => !r.el.hidden).map((r) => [r, projetar(r.pos())]).sort((a, b) => b[1][1] - a[1][1])) {
      let y = y0; if (r.txt !== r.el.textContent) { r.txt = r.el.textContent; r.larg = r.el.offsetWidth + 8; }
      for (const p of postos) if (Math.abs(p.x - x) < (p.w + r.larg) / 2 && Math.abs(p.y - y) < 33) y = p.y - 33;
      postos.push({ x, y, w: r.larg }); r.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; }
  }
  function fim() { if (!vivo) return; vivo = false; gl.getExtension("WEBGL_lose_context")?.loseContext(); }
  requestAnimationFrame(desenhar);
  return { mirar: (c) => Object.assign(meta, c), meta, fim };
};
})();
