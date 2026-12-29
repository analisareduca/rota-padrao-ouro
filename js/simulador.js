/* Rota Padrão Ouro · plantão em tempo real (piloto do simulador)
   A sala e a luz vêm de lab3d.js; os avatares, de av.js. Aqui ficam o corpo, a câmera, o relógio, as cenas e os casos. */
(function () {
'use strict';
const T = THREE, $ = s => document.querySelector(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), CALMO = matchMedia('(prefers-reduced-motion:reduce)').matches, TOQUE = matchMedia('(pointer:coarse)').matches;
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, adif = (a, b) => { let d = (a - b) % 6.28319; if (d > Math.PI) d -= 6.28319; if (d < -Math.PI) d += 6.28319; return d; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const P3 = (x, y, z) => new T.Vector3(x, z, -y), espera = ms => new Promise(r => setTimeout(r, window.__para ? 0 : ms));
const LS = { get(k) { try { return JSON.parse(localStorage.getItem('rpo3.sim.' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('rpo3.sim.' + k, JSON.stringify(v)); } catch (e) {} } };
/* ---- 29/dez/2026: em que ponto do simulador cada aparelho chega e para. É o mesmo registro do Caso do dia: só o número do aparelho, sem nome nem e-mail, e só no endereço oficial ---- */
const MEDE = /(^|\.)lumaclara\.com\.br$/.test(location.hostname), MED = { p: 'sim:' + (location.pathname.replace(/^\/simulador\/?|index\.html$|\.html$/g, '') || 'plantao'), t: Date.now(), u: '', f: null }, APIM = 'https://script.google.com/macros/s/AKfycbx_AjubTX_oTmWlU4FnQbWMIc67lS-gXa0B_xMkGQGPyPQYJ13tB1PleR_y2w4GaQrTGA/exec';
function marca(d) {
  const t = (MED.p + ' · ' + d + ' · ' + Math.round((Date.now() - MED.t) / 1000) + ' s').slice(0, 170); if (window.__marca) window.__marca(t); if (!MEDE) return;
  try {
    const le = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }; let ap = le('rpo3.ap'); if (!ap) { ap = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); localStorage.setItem('rpo3.ap', JSON.stringify(ap)); }
    const m = le('rpo3.sessao') || le('rpo3.ultimo'), c = m && (le('rpo3.contas') || {})[m], b = JSON.stringify({ acao: 'eventos', v: 2, ap, tk: (c && c.tk) || '', ev: [[Date.now(), 'abriu', t + ' · ap:' + ap, '', '']] });
    if (navigator.sendBeacon && navigator.sendBeacon(APIM, new Blob([b], { type: 'text/plain' }))) return; fetch(APIM, { method: 'POST', body: b, keepalive: true, credentials: 'omit' }).catch(() => {});
  } catch (e) {}
}
/* quem fecha ou troca de aplicativo no meio: guarda onde parou, uma vez em cada ponto */
function parou() { const o = MED.f ? MED.f() : ''; if (o && o !== MED.u) { MED.u = o; marca('saiu · ' + o); } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') parou(); }); addEventListener('pagehide', parou);
/* ---- som ---- */
let AC = null, SOM = true;
const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} };
function nota(f, d = .12, v = .05, q = 0, tp = 'sine') { if (!AC || !SOM) return; const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + q; o.type = tp; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .05); }
let rBuf = null; function passoSom() { if (!AC || !SOM) return; if (!rBuf) { rBuf = AC.createBuffer(1, 2400, AC.sampleRate); const d = rBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); } const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = rBuf; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = .11; s.connect(f).connect(g).connect(AC.destination); s.start(); }
const SONS = { toque: () => nota(620, .08, .035), pista: () => [660, 880, 1175].forEach((f, i) => nota(f, .3, .045, i * .09)), certo: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, .5, .05, i * .11)), erro: () => [330, 262].forEach((f, i) => nota(f, .35, .045, i * .16)), fone: () => [0, .16, .32, .9, 1.06, 1.22].forEach(q => nota(880, .12, .04, q, 'triangle')), alarme: () => [0, .3, .6].forEach(q => nota(740, .2, .045, q, 'square')) };
/* 29/dez/2026: aparelho sem 3D, ou 3D que para no meio: a pessoa sabe o que houve e tem saída. O que ela já resolveu continua guardado */
function semSala(t) { $('#iT').textContent = t; $('.ba').hidden = true; const b = $('#bI'); b.hidden = false; b.textContent = 'Voltar para a Rota'; b.onclick = () => { location.href = '/jogar/'; }; }
/* ---- 3D ---- */
const canvas = $('#gl'), LEVE = (navigator.deviceMemory || 8) <= 4, R = (() => { try { return new T.WebGLRenderer({ canvas, antialias: !LEVE, powerPreference: 'high-performance' }); } catch (e) { marca('não abriu · sem 3D no navegador'); semSala('Este navegador não consegue abrir a sala. Tente em outro navegador ou em outro aparelho.'); throw e; } })(), cena = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, .03, 40);
R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .70; cena.background = new T.Color(0xcfe0ec); let DPR = Math.min(devicePixelRatio || 1, LEVE ? 1.25 : TOQUE ? 1.6 : 2); R.setPixelRatio(DPR);
let W3 = null;
/* ---- cinema: a mesma luz da abertura no simulador inteiro ---- */
const CN = window.CINE ? CINE.cria(R, cena, cam, { leve: LEVE || /[?&]semcinema/.test(location.search) }) : null; let POE = null;
const desenha = () => { if (CN) CN.desenha(); else R.render(cena, cam); };
const FOCOS = { ini: { d: 2.7, folga: 1.2, faixa: 6, max: .6 }, anda: { d: 2.4, folga: 2.2, faixa: 7, max: .5 } };
/* ---- lugares da sala: p = onde a pessoa para; m = marcador; cam = enquadramento de perto ---- */
const CFG = window.SIMCFG || {}, SALA = CFG.sala || 'P', CH = CFG.chave || 'estado';
const LUG = CFG.LUG || {
  bioq: { n: 'Bioquímica', b: 'Ver o analisador', p: [-1.28, -.55], m: [-2.17, -.55], h: 1.75, cam: { a: [-2.17, .55, 1.22], d: [1, 0, 1.1], w: .95, h: .62 } },
  sistema: { n: 'Computador', b: 'Abrir o sistema', p: [-1.02, .42], m: [-2.24, .38], h: 1.5, cam: { a: [-2.24, -.38, 1.2], d: [1, .07, .06], w: .62, h: .38 } },
  imuno: { n: 'Imunoensaio', b: 'Ver o imunoensaio', p: [-1.28, 1.18], m: [-2.17, 1.18], h: 1.55, cam: { a: [-2.17, -1.18, 1.14], d: [1, 0, .5], w: .7, h: .56 } },
  agua: { n: 'Água reagente', b: 'Conferir a água', p: [-.85, 2.85], m: [-.9, 3.75], h: 1.95, cam: { a: [-.92, -3.8, 1.38], d: [0, 1, .02], w: .95, h: 1.0 } },
  gelo: { n: 'Geladeira', b: 'Conferir a geladeira', p: [1.42, 2.12], m: [2.1, 2.12], h: 2.15, cam: { a: [1.82, -2.12, 1.42], d: [-1, .08, .04], w: .74, h: 1.42 } },
  hemato: { n: 'Hematologia', b: 'Ver a hematologia', p: [.02, -1.18], m: [.02, -1.94], h: 1.6, cam: { a: [.02, 1.86, 1.16], d: [.12, -1, .32], w: .66, h: .56 } },
  coag: { n: 'Coagulação', b: 'Ver a coagulação', p: [1.3, -.42], m: [2.17, -.55], h: 1.45, cam: { a: [2.17, .55, 1.02], d: [-1, 0, .75], w: .62, h: .4 } },
  tri: { n: 'Triagem', b: 'Ver as amostras', p: [-1.15, -1.2], m: [-1.15, -1.9], h: 1.35, cam: { a: [-1.15, 1.88, .96], d: [0, -1, .9], w: .56, h: .28 } },
  rafael: { n: 'Rafael', b: 'Falar com Rafael', p: [.28, 1.32], m: [.85, 1.0], h: 1.88 },
  marina: { n: 'Marina', b: 'Falar com Marina', p: [.28, 1.32], m: [.85, 1.0], h: 1.8 },
  livia: { n: 'Lívia', b: 'Falar com Lívia', p: [.92, -.42], m: [1.46, -.98], h: 1.78 }
};
const EU = { x: (CFG.ini || [.6, 2.6])[0], z: (CFG.ini || [.6, 2.6])[1], ang: CFG.giro || Math.PI, A: null, vel: 0, root: null }, NPC = CFG.NPC || { rafael: { x: .85, z: 1.0, ang: -2.2, id: 'LAB_M01' }, livia: { x: 1.46, z: -.98, ang: 2.0, id: 'LAB_F03', fora: 1 }, marina: { x: .85, z: 1.0, ang: -2.2, id: 'LAB_F08', fora: 1 } };
const J = { on: false, yaw: CFG.giro || Math.PI, pit: 0, posto: null, alvo: null, perto: null, volta: 0, mao: 0, min: 410, livres: null, obj: null }, IN = { x: 0, y: 0 }, RAIO = .24;
let CAIXAS = [], LIM = [0, 0, 0, 0], CAML = [0, 0, 0, 0];
const livre = (x, z) => { for (const c of CAIXAS) { const dx = x - clamp(x, c.x0, c.x1), dz = z - clamp(z, c.z0, c.z1); if (dx * dx + dz * dz < RAIO * RAIO) return false; } for (const k in NPC) { const n = NPC[k]; if (n.A && !n.fora && Math.hypot(x - n.x, z - n.z) < .44) return false; } return x > LIM[0] && x < LIM[1] && z > LIM[2] && z < LIM[3]; };
/* ---- marcadores ---- */
const MK = {};
function fazMarcas() { const an = new T.MeshBasicMaterial({ color: 0xb07a14, transparent: true, opacity: .6, depthWrite: false, side: T.DoubleSide }); for (const k in LUG) { const l = LUG[k], r = new T.Mesh(new T.RingGeometry(.25, .3, 48), an.clone()); r.rotation.x = -Math.PI / 2; r.position.set(l.p[0], .012, l.p[1]); cena.add(r); const b = document.createElement('button'); b.className = 'mk'; b.textContent = l.n; b.setAttribute('aria-label', 'Ir até: ' + l.n); b.onclick = () => { ac(); SONS.toque(); J.alvo = { k, t: 0 }; dicaFora(); }; $('#mks').append(b); MK[k] = { r, b }; } }
/* ---- plano de abertura: a pessoa contra a janela, como na abertura da Rota ---- */
const ABER = CFG.aber || { P: { p: [-.35, -1.05], g: 3.75, c: [-.62, 1.30] }, M: { p: [-.55, -1.32], g: 3.75, c: [-.9, .85] }, G: { p: [-2.45, -3.0], g: 3.75, c: [-2.7, -.75] }, E: { p: [-.95, -.15], g: -1.05, c: [1.45, .25] } }[SALA];
function poseAber(t) { if (!ABER) return; EU.root.visible = true; EU.root.position.set(ABER.p[0], 0, ABER.p[1]); EU.root.rotation.y = ABER.g; EU.A.pose({ hd: -.05 }, t); EU.root.updateMatrixWorld(true); }
/* ---- câmera ---- */
let ENTRA = 0; /* 0 = tela de abertura; depois, segundos desde que o plantão começou */
const CAM = { p: new T.Vector3(), l: new T.Vector3(), f: 58, ox: 0, oy: 0 }, V1 = new T.Vector3(), V2 = new T.Vector3(); let folga = { x: 0, y: 0 };
function camAndar() {
  const em = innerWidth / innerHeight < .8, ab = J.on ? 0 : 1, lenta = CALMO ? 0 : Math.sin(rel.elapsedTime * .16), d = (em ? 2.45 : 2.35) + ab * (em ? .75 : .2) - ab * .5 * (CALMO ? 0 : 1 - Math.exp(-rel.elapsedTime * .09)), h = (em ? 1.76 : 1.60) + J.pit * 1.1 - ab * .1, fx = Math.sin(J.yaw), fz = Math.cos(J.yaw); let k = 1;
  const cheio = (x, z) => { if (x < CAML[0] || x > CAML[1] || z < CAML[2] || z > CAML[3]) return true; for (const c of CAIXAS) if (c.alto && x > c.x0 - .12 && x < c.x1 + .12 && z > c.z0 - .12 && z < c.z1 + .12) return true; return false; };
  for (; k > .25; k -= .05) if (!cheio(EU.x - fx * d * k, EU.z - fz * d * k)) break;
  const lado = ((em ? .36 : .20) + ab * (em ? .12 : .12) + ab * lenta * .1) * k; V1.set(EU.x - fx * d * k - fz * lado, h + (1 - k) * .28, EU.z - fz * d * k + fx * lado); V2.set(EU.x + fx * .9 - fz * lado, 1.2 + folga.y * .55 - J.pit * .35 - (1 - k) * .1, EU.z + fz * .9 + fx * lado); EU.root.visible = k > .42; return ab ? (em ? 62 : 42) : em ? 60 : 49;
}
const LARGO = () => innerWidth >= 640 && innerWidth >= innerHeight;   // ficha ao lado; em pé, a ficha sobe de baixo (inclusive no tablet)
function camPosto(c) { const as = innerWidth / innerHeight, f = 34, tv = Math.tan(f * Math.PI / 360), th = tv * as, D = Math.max(c.w / 2 / (th * (1 - folga.x)), c.h / 2 / (tv * (1 - folga.y))) * 1.05; V2.copy(P3(...c.a)); V1.copy(V2).addScaledVector(P3(...c.d).normalize(), Math.min(D, c.max || 99)); if (V1.y > 2.6) V1.y = 2.6; V1.x = clamp(V1.x, CAML[0] + .05, CAML[1] - .05); V1.z = clamp(V1.z, CAML[2] - .3, CAML[3] + .1); const dr = V1.distanceTo(V2); return Math.min(62, 2 * Math.atan(tv * Math.max(1, D / dr)) * 180 / Math.PI); }
function camConversa(n) { const a = Math.atan2(n.x - EU.x, n.z - EU.z), em = innerWidth / innerHeight < .8; V2.set(n.x, 1.50 + folga.y * .12, n.z); V1.set(EU.x - Math.sin(a) * .15 + Math.cos(a) * .30, 1.58, EU.z - Math.cos(a) * .15 - Math.sin(a) * .30); return em ? 50 + 16 * folga.y : 38; }
function camera(dt, ja) {
  if (!J.on && ABER) { const em = !LARGO(), t = rel.elapsedTime, k = CALMO ? .5 : 1 - Math.exp(-t * .07), A = ABER, q = CALMO ? 0 : Math.sin(t * .16) * .05; const f0 = em ? 47 : 40; V1.set(A.c[0], 1.5, A.c[1]); V2.set(A.p[0], 1.36, A.p[1]); V1.lerp(V2, k * .14); V1.y = 1.5; const an = Math.atan2(V2.x - V1.x, V2.z - V1.z) + Math.atan((em ? .24 : .10) * Math.tan(f0 * Math.PI / 360) * innerWidth / innerHeight) + q * .35, D0 = Math.hypot(V2.x - V1.x, V2.z - V1.z); V2.set(V1.x + Math.sin(an) * D0, 1.40, V1.z + Math.cos(an) * D0); CAM.p.copy(V1); CAM.l.copy(V2); CAM.f = f0; CAM.ox = em ? 0 : -.34; CAM.oy = em ? (innerHeight < 700 ? .37 : .27) : 0; cam.fov = f0; cam.position.copy(V1); cam.lookAt(V2); cam.setViewOffset(innerWidth, innerHeight, innerWidth * CAM.ox / 2, innerHeight * CAM.oy / 2, innerWidth, innerHeight); cam.updateMatrixWorld(); if (CN) CN.foco({ d: 2.3, folga: .5, faixa: 3, max: .8 }, 1); return; }
  if (J.on && !ENTRA) { ENTRA = .01; ja = true; }
  let f; const c = J.posto && LUG[J.posto] && LUG[J.posto].cam, n = J.posto && NPC[J.posto];
  if (c) { f = camPosto(c); EU.root.visible = false; } else if (n && n.A) { f = camConversa(n); EU.root.visible = false; } else f = camAndar();
  /* movimento de grua: entra devagar em cada plano, sem corte seco */
  if (J.on && ENTRA < 9) ENTRA += dt; const s = ja ? 1 : 1 - Math.exp(-dt * (ENTRA > 0 && ENTRA < 3 ? 1.5 + ENTRA * 1.6 : c || n || J.volta > 0 ? 4.2 : 9)); if (J.volta > 0) J.volta -= dt;
  const ab = J.on ? 0 : 1, em = !LARGO(), fx = ab ? (em ? 0 : -.34) : folga.x, fy = ab ? (em ? .30 : 0) : folga.y; CAM.p.lerp(V1, s); CAM.l.lerp(V2, s); CAM.f += (f - CAM.f) * s; CAM.ox += (fx - CAM.ox) * s; CAM.oy += (fy - CAM.oy) * s;
  if (CN) { const D = CAM.p.distanceTo(V2); CN.foco(ab ? FOCOS.ini : c ? { d: D, folga: .55, faixa: 2.6, max: .95 } : n && n.A ? { d: D, folga: .55, faixa: 3, max: .95 } : FOCOS.anda, ja ? 1 : Math.min(1, dt * 3)); }
  cam.fov = CAM.f; cam.position.copy(CAM.p); cam.lookAt(CAM.l);
  /* respiração da câmera na mão, quase imperceptível */
  if (!CALMO) { const t = rel.elapsedTime, q = c ? .35 : 1; cam.rotateX(Math.sin(t * .83) * .0011 * q); cam.rotateY(Math.sin(t * .61 + 1.3) * .0014 * q); } cam.setViewOffset(innerWidth, innerHeight, innerWidth * CAM.ox / 2, innerHeight * CAM.oy / 2, innerWidth, innerHeight); cam.updateMatrixWorld();
}
function redim() { R.setSize(innerWidth, innerHeight, false); if (CN) CN.redim(); cam.aspect = innerWidth / innerHeight; medeFicha(); }
/* ---- tubo na mão ---- */
const TB = { L: [] };
const mm = (c, r, x) => new T.MeshStandardMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear(), roughness: r, metalness: 0 }, x || {})), torno = (p, s = 40) => new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), s);
function texEtq(k, tx) { const c = document.createElement('canvas'); c.width = 384; c.height = 640; const g = c.getContext('2d'); g.fillStyle = '#FDFCF8'; g.fillRect(0, 0, 384, 640); g.fillStyle = '#17150f'; let s = 7 + k * 13; for (let y = 46; y < 592;) { s = (s * 73 + 41) % 101; const h = [6, 6, 12, 18][s % 4], e = [6, 8, 12][(s >> 2) % 3]; if (y + h > 594) break; g.fillRect(118, y, 208, h); y += h + e; } g.save(); g.translate(66, 594); g.rotate(-Math.PI / 2); g.textBaseline = 'middle'; g.font = '500 46px Jost'; g.fillText(String(k).padStart(4, '0') + '   ' + (tx || 'SORO'), 0, 0); g.restore(); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
function fazTubo(k, soro, sangue, tx, nv) {
  const g = new T.Group(), r = .0066, h = .076, el = (a, b, o) => { const x = new T.Mesh(a, b); if (o) x.renderOrder = o; g.add(x); return x; };
  if (sangue) { const y = .050 * (nv || 1); el(torno([[0, .0006], [.0035, .0013], [.0056, .004], [.0061, .007], [.0061, y], [0, y - .0006]]), mm(typeof sangue === 'string' ? sangue : '#5E0F14', .22)); if (soro) el(torno([[0, y - .0004], [.0061, y], [.0061, .0545], [.0052, .0538], [0, .0537]]), mm(soro, .12, { transparent: true, opacity: .94 }), 1); }
  else { el(torno([[0, .0006], [.0035, .0013], [.0056, .004], [.0061, .007], [.0061, .0262], [0, .0262]]), mm('#4c090d', .22)); el(torno([[0, .0262], [.0061, .0262], [.0061, .0315], [0, .0328]]), mm('#E7DFC9', .3)); el(torno([[0, .0328], [.0061, .0316], [.0061, .0545], [.0052, .0538], [0, .0537]]), mm(soro, .1, { transparent: true, opacity: .9, emissive: new T.Color(soro).convertSRGBToLinear(), emissiveIntensity: .16 }), 1); }
  el(torno([[0, 0], [.004, .0006], [.0062, .0036], [r, .007], [r, h], [.0058, h], [.0058, h - .002]], 48), new T.MeshStandardMaterial({ color: 0xf2f8fa, roughness: .04, transparent: true, opacity: .2, envMapIntensity: 1.7, depthWrite: false }), 2);
  el(new T.CylinderGeometry(r + .0002, r + .0002, .040, 40, 1, true, -1.25, 2.5), new T.MeshStandardMaterial({ map: texEtq(k, tx), roughness: .7, side: T.DoubleSide, envMapIntensity: .7 }), 3).position.y = .0275; if (CN && CN.ligado) { const k = CINE.perto(new T.CylinderGeometry(r, r * .8, h, 24)); k.position.y = h / 2; g.add(k); } return g;
}
function tubos(L) { TB.L.forEach(o => { cena.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material && !(m.material.defines && m.material.defines.FOCO_Z && m.renderOrder === -5)) m.material.dispose(); }); }); TB.L = (L || []).map(a => { const o = fazTubo(...a); cena.add(o); return o; }); TB.k = 0; TB.gir = .1; J.mao = TB.L.length; }
function tuboQuadro(dt, t) { if (!J.mao) return; TB.k = Math.min(1, TB.k + dt / .5); const n = TB.L.length, alt = 2 * Math.tan(cam.fov * Math.PI / 360) * .30, s = Math.min(alt * (1 - CAM.oy) * .72 / .076, alt * cam.aspect * (1 - CAM.ox) * .8 / (.024 * n + .01)); TB.L.forEach((o, i) => { o.position.copy(V1.set((i - (n - 1) / 2) * s * .025, -.038 * s, -.30).applyMatrix4(cam.matrixWorld)); o.quaternion.copy(cam.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(.05, TB.gir + (CALMO ? 0 : Math.sin(t * .9) * .08), 0))); o.scale.setScalar(s * Math.max(.001, suave(TB.k))); }); }
/* ---- fichas ---- */
const fic = $('#fic');
function medeFicha() { ZONA = null; if (fic.hidden || !J.posto) { folga = { x: 0, y: 0 }; return; } const r = fic.getBoundingClientRect(), z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1; if (LARGO()) folga = { x: Math.min(.62, (fic.offsetWidth + 20) * (fic.offsetWidth * z > r.width * 1.05 || z === 1 ? z : r.width / fic.offsetWidth) / innerWidth), y: 0 }; else folga = { x: 0, y: Math.min(.7, r.height * (innerWidth / (r.width || innerWidth)) / innerHeight) }; }
let ZONA = null, zq = 0;   // caixas do painel: nenhuma plaquinha pode ficar por cima delas
function zonas() { if (!ZONA || ++zq > 30) { zq = 0; ZONA = ['#map', '#mis', '#rel', '#pro', '#som', '#dica'].map(q => { const e = $(q); if (!e || e.hidden || e.classList.contains('f')) return null; const r = e.getBoundingClientRect(); return r.width ? { a: r.left - 6, b: r.right + 6, c: r.top - 6, d: r.bottom + 6 } : null; }).filter(Boolean).sort((p, q) => p.c - q.c); } return ZONA; }
function abre(h) { fic.innerHTML = h; fic.hidden = false; fic.scrollTop = 0; $('#hud').classList.add('foco'); $('#mks').hidden = $('#acao').hidden = $('#dica').hidden = true; medeFicha(); }
function F(h, bot) { return new Promise(ok => { abre(h + '<div class="bt"></div>'); const d = fic.querySelector('.bt'); bot.forEach((t, i) => { const b = document.createElement('button'); b.className = i ? 'g' : 'b'; b.textContent = t; b.onclick = () => { ac(); SONS.toque(); ok(i); }; d.append(b); }); medeFicha(); const x = fic.querySelector('.bt button'); if (x && !TOQUE) x.focus({ preventScroll: true }); }); }
/* 29/dez/2026: o botão que segue fica numa barra presa embaixo da ficha (cinema.css), sempre à vista */
function barra(b) { const d = document.createElement('div'); d.className = 'bt'; d.append(b); fic.append(d); }
/* escolha com consequência: opções em ordem sorteada, a certa é sempre a primeira da lista escrita */
function E(h, ops, bt = 'Continuar', cons) { return new Promise(ok => { const or = ops.map((_, i) => i).sort(() => Math.random() - .5); abre(h + '<div class="op"></div>'); const o = fic.querySelector('.op'); or.forEach(i => { const b = document.createElement('button'); b.className = 'g'; b.textContent = ops[i]; b.dataset.i = i; b.onclick = () => { ac(); o.querySelectorAll('button').forEach(q => { q.disabled = true; if (+q.dataset.i === 0 && (!cons || i === 0)) q.classList.add('ce'); else if (+q.dataset.i === i) q.classList.add('er'); }); i ? SONS.erro() : SONS.certo(); if (cons) { const p = document.createElement('p'); p.className = 'cons'; p.textContent = cons[i]; fic.append(p); } const c = document.createElement('button'); c.className = 'b'; c.textContent = bt; c.onclick = () => { SONS.toque(); ok(i); }; barra(c); medeFicha(); fic.scrollTop = 1e4; if (!TOQUE) c.focus({ preventScroll: true }); }; o.append(b); }); medeFicha(); }); }
function sai() { tubos(); J.volta = .9; J.posto = null; fic.hidden = true; $('#hud').classList.remove('foco'); $('#mks').hidden = false; $('#dica').hidden = false; folga = { x: 0, y: 0 }; }
let avT; function aviso(a, b = '') { const e = $('#av'); e.querySelector('b').textContent = a; e.querySelector('span').textContent = b; e.classList.add('on'); clearTimeout(avT); avT = setTimeout(() => e.classList.remove('on'), 2600); }
/* ---- letreiro de cena: o quadro fecha em faixas, como na abertura, e o título entra ---- */
let salaTom = null; function ambiente() { if (!AC || salaTom) return; try { const n = AC.sampleRate * 3, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); let u = 0; for (let i = 0; i < n; i++) { u = (u + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = u * 3; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); } const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / AC.sampleRate; f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = SOM ? .035 : 0; s.connect(f).connect(g).connect(AC.destination); s.start(); salaTom = g; } catch (e) {} }
function cartela(k, t, s) { return new Promise(ok => { const e = document.createElement('div'); e.className = 'cart'; e.innerHTML = '<i></i><i></i><div><p>' + esc(k) + '</p><u></u><h2>' + esc(t) + '</h2>' + (s ? '<span>' + esc(s) + '</span>' : '') + '</div>'; document.body.append(e); const ant = J.posto; J.posto = 'cart'; $('#hud').classList.add('foco'); ambiente(); [196, 294].forEach((f, i) => nota(f, 1.6, .03, i * .12)); let fim = 0; const vai = () => { if (fim) return; fim = 1; e.classList.add('sai'); if (J.posto === 'cart') J.posto = ant; if (fic.hidden) $('#hud').classList.remove('foco'); setTimeout(() => e.remove(), window.__para ? 0 : 520); ok(); }; e.onclick = vai; setTimeout(vai, window.__para ? 0 : CALMO ? 1800 : 2700); }); }
/* ---- 29/dez/2026: entrada no laboratório. A pessoa chega da porta com roupa de rua, pega o jaleco no cabide, veste e entra (js/jaleco.js). Um toque pula ---- */
let JAL = null, RUA = null, RUAP = null; const temJal = () => !!(window.JALECO && JALECO.LUG[SALA] && /^LAB_/.test(EU.id || ''));
async function entrada(k, t, s) {
  if (!temJal() || !W3 || window.__para) return; if (CALMO) return cartela(k, t, s); const C = JALECO.cabide(W3, SALA); if (RUAP && !RUA) await Promise.race([RUAP, espera(1500)]);
  return new Promise(ok => {
    const e = document.createElement('div'); e.className = 'cart'; e.innerHTML = '<i></i><i></i><div><p>' + esc(k) + '</p><u></u><h2>' + esc(t) + '</h2>' + (s ? '<span>' + esc(s) + '</span>' : '') + '</div>'; document.body.append(e); const ant = J.posto; J.posto = 'cart'; $('#hud').classList.add('foco'); $('#dica').hidden = true; ambiente(); [196, 294].forEach((f, i) => nota(f, 1.6, .03, i * .12));
    const veste = q => { const r = q === 'rua' && RUA; if (RUA) RUA.root.visible = !!r; EU.root.visible = !r; return r ? RUA : EU.A; }, carro = SALA === 'P' && window.SIM.carTR, cs = JALECO.cena({ M: W3, p: SALA, cam, rua: C.meu ? RUA : null, lab: EU.A, estreita: !LARGO(), topo: .17, dur: 4.4, luz: .46, troca: veste }); let fim = 0; C.vazio(false); if (carro) carro.visible = false;   // o carrinho de testes rápidos só encosta ali depois que a equipe se veste
    const vai = () => { if (fim) return; fim = 1; cs.fim(); JAL = null; if (carro) { carro.visible = true; C.vazio(true); } if (RUA) RUA.root.visible = false; EU.root.visible = true; ENTRA = 0; e.classList.add('sai'); if (J.posto === 'cart') J.posto = ant; if (fic.hidden) { $('#hud').classList.remove('foco'); $('#dica').hidden = false; } setTimeout(() => e.remove(), 520); ok(); };
    JAL = { cs, vai, t: 0, ps: 0 }; e.onclick = () => { if (JAL && JAL.t > .8) vai(); };
  });
}
function entradaQuadro(dt) { const q = JAL; q.t += dt; if (q.t < .95 && (q.ps += dt * 2.2) > 1) { q.ps -= 1; passoSom(); } cam.clearViewOffset(); const f = q.cs.quadro(dt); cam.updateMatrixWorld(true); CAM.p.copy(cam.position); if (CN) CN.foco({ d: 2.1, folga: .7, faixa: 3, max: .6 }, 1); if (f) q.vai(); }
/* ---- relógio do plantão ---- */
const hora = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(Math.floor(m) % 60).padStart(2, '0');
function pintaHora() { $('#hr').textContent = hora(J.min); }
function gasta(n) { J.min += n; pintaHora(); const e = $('#hrM'); e.textContent = '+' + n + ' min'; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
/* ---- caderno da investigação ---- */
const LET = ['Amostra', 'Reagentes e controles', 'Equipamento', 'Dados clínicos']; let CAD = [[], [], [], []], PASSOS = [];
function anota(i, t) { if (CAD[i].includes(t)) return; CAD[i].push(t); PASSOS.push(i); SONS.pista(); aviso(LET[i], t); pintaCad(); }
function pintaCad() { $('#cad').querySelectorAll('i').forEach((e, i) => e.classList.toggle('on', CAD[i].length > 0)); }
let CONC = ['', '', '', '']; function anotaMudo(i, t) { if (CAD[i].includes(t)) return; CAD[i].push(t); PASSOS.push(i); pintaCad(); }
function conclui(i, t) { CONC[i] = t; pintaCad(); }
const htmlCad = () => LET.map((n, i) => '<div class="cd"><b>' + n + (CONC[i] ? ' · ' + esc(CONC[i].toLowerCase()) : '') + '</b>' + (CAD[i].length ? CAD[i].map(t => '<p>' + esc(t) + '</p>').join('') : '<p class="vz">Ainda não investigado</p>') + '</div>').join('');
$('#cad').onclick = () => { if (J.posto || !J.on) return; ac(); SONS.toque(); J.posto = 'cad'; F('<p class="q">Registro da investigação</p>' + htmlCad(), ['Voltar']).then(sai); };
/* ---- missão e espera de chegada ---- */
function missao(t, k) { ZONA = null; $('#mT').textContent = t; J.obj = k || null; }
let CHEGA = null;
function ir(k, t) { missao(t, k); J.livres = { [k]: 1 }; return new Promise(ok => { CHEGA = q => { if (q === k) { CHEGA = null; ok(); } }; }); }
function entra(k) { if (!J.livres || !J.livres[k] || !CHEGA) return; J.alvo = null; J.posto = k; EU.vel = 0; IN.x = IN.y = 0; soltaJoy(); SONS.toque(); const n = NPC[k]; if (n) { EU.ang = Math.atan2(n.x - EU.x, n.z - EU.z); EU.root.rotation.y = EU.ang; } CHEGA(k); }
$('#acao').onclick = () => { ac(); if (J.perto) entra(J.perto); };
$('#som').onclick = () => { SOM = !SOM; ac(); if (salaTom) salaTom.gain.value = SOM ? .035 : 0; $('#sO').setAttribute('d', SOM ? 'M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12' : 'M17 9l5 6M22 9l-5 6'); $('#som').setAttribute('aria-label', SOM ? 'Desligar o som' : 'Ligar o som'); };
/* ---- controles ---- */
const joy = { id: null }, arr = { id: null }, tec = {}; let dicaOn = true;
function dicaFora() { if (dicaOn) { dicaOn = false; $('#dica').classList.add('f'); } } function soltaJoy() { joy.id = null; IN.x = IN.y = 0; $('#joy').style.display = 'none'; }
canvas.addEventListener('pointerdown', e => { if (!J.on) return; ac(); if (!J.posto && e.pointerType !== 'mouse' && e.clientX < innerWidth * .5 && joy.id === null) { joy.id = e.pointerId; joy.x = e.clientX; joy.y = e.clientY; const j = $('#joy'); j.style.display = 'block'; j.style.left = joy.x + 'px'; j.style.top = joy.y + 'px'; j.firstChild.style.transform = ''; dicaFora(); } else if (arr.id === null) { arr.id = e.pointerId; arr.x = e.clientX; arr.y = e.clientY; } try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
canvas.addEventListener('pointermove', e => { if (e.pointerId === joy.id) { let dx = e.clientX - joy.x, dy = e.clientY - joy.y; const d = Math.hypot(dx, dy), m = 52; if (d > m) { dx *= m / d; dy *= m / d; } $('#joy').firstChild.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; IN.x = dx / m; IN.y = -dy / m; J.alvo = null; } else if (e.pointerId === arr.id) { const dx = e.clientX - arr.x, dy = e.clientY - arr.y; arr.x = e.clientX; arr.y = e.clientY; if (J.mao) TB.gir += dx * .012; else if (!J.posto) { J.yaw -= dx * .0055; J.pit = clamp(J.pit + dy * .003, -.45, .55); } } });
const solta = e => { if (e.pointerId === joy.id) soltaJoy(); if (e.pointerId === arr.id) arr.id = null; }; canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
addEventListener('keydown', e => { if (!J.on) return; const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { if (!J.posto) { tec[k] = 1; J.alvo = null; dicaFora(); e.preventDefault(); } } else if ((k === 'e' || k === 'enter') && !J.posto && J.perto && !(document.activeElement || {}).onclick) { ac(); entra(J.perto); } });
addEventListener('keyup', e => { delete tec[e.key.toLowerCase()]; }); addEventListener('blur', () => { for (const k in tec) delete tec[k]; soltaJoy(); });
/* ponto livre mais perto: nenhum lugar de parada pode ficar em cima de um móvel, e ninguém fica preso */
function solto(x, z) { if (livre(x, z)) return [x, z]; for (let r = .04; r < 1.4; r += .04) for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, u = x + Math.sin(a) * r, v = z + Math.cos(a) * r; if (livre(u, v)) return [u, v]; } return [x, z]; }
function reto(p, q) { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(d / .03); for (let i = 1; i < n; i++) if (!livre(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n)) return false; return true; }
function rota(fim) {
  const P = .12, X0 = LIM[0], Z0 = LIM[2], NX = Math.ceil((LIM[1] - X0) / P) + 1, NZ = Math.ceil((LIM[3] - Z0) / P) + 1, X = i => X0 + i * P, Z = j => Z0 + j * P, id = (x, z) => clamp(Math.round((x - X0) / P), 0, NX - 1) + NX * clamp(Math.round((z - Z0) / P), 0, NZ - 1), a = id(EU.x, EU.z), b = id(fim[0], fim[1]), de = new Int32Array(NX * NZ).fill(-1), cu = new Float32Array(NX * NZ).fill(1e9), ab = [a]; cu[a] = 0;
  while (ab.length) { let m = 0; for (let q = 1; q < ab.length; q++) if (cu[ab[q]] < cu[ab[m]]) m = q; const c = ab.splice(m, 1)[0]; if (c === b) break; const i = c % NX, j = c / NX | 0; for (let di = -1; di < 2; di++) for (let dj = -1; dj < 2; dj++) { const u = i + di, v = j + dj, n = u + v * NX; if ((!di && !dj) || u < 0 || v < 0 || u >= NX || v >= NZ || (n !== b && !livre(X(u), Z(v)))) continue; const k = cu[c] + Math.hypot(di, dj); if (k < cu[n]) { cu[n] = k; de[n] = c; if (!ab.includes(n)) ab.push(n); } } }
  if (de[b] < 0) return [fim]; const c = [fim]; for (let n = de[b]; n >= 0 && n !== a; n = de[n]) c.unshift([X(n % NX), Z(n / NX | 0)]);
  const o = []; let p = [EU.x, EU.z]; for (let i = 0; i < c.length;) { let k = c.length - 1; while (k > i && !reto(p, c[k])) k--; o.push(p = c[k]); i = k + 1; } return o;
}
let passoAc = 0;
function anda(dt) {
  if (!J.posto && !livre(EU.x, EU.z)) [EU.x, EU.z] = solto(EU.x, EU.z);
  let ex = IN.x + ((tec.d || tec.arrowright) ? 1 : 0) - ((tec.a || tec.arrowleft) ? 1 : 0), ey = IN.y + ((tec.w || tec.arrowup) ? 1 : 0) - ((tec.s || tec.arrowdown) ? 1 : 0); if (J.posto) ex = ey = 0;
  let mx = Math.sin(J.yaw) * ey - Math.cos(J.yaw) * ex, mz = Math.cos(J.yaw) * ey + Math.sin(J.yaw) * ex, h = Math.hypot(mx, mz), mag = Math.min(1, h), v = 0;
  if (J.alvo && !J.posto) { const al = J.alvo; if (!al.c) al.c = rota(LUG[al.k].p); al.t += dt; let p = al.c[0]; while (al.c.length > 1 && (Math.hypot(p[0] - EU.x, p[1] - EU.z) < .03 || (Math.hypot(p[0] - EU.x, p[1] - EU.z) < .3 && reto([EU.x, EU.z], al.c[1])))) { al.c.shift(); p = al.c[0]; } const f = LUG[al.k].p, d = Math.hypot(f[0] - EU.x, f[1] - EU.z); if (d < .16 || al.t > 9 || (al.c.length === 1 && Math.hypot(p[0] - EU.x, p[1] - EU.z) < .05)) { J.alvo = null; if (d < .7) entra(al.k); } else { mx = p[0] - EU.x; mz = p[1] - EU.z; h = Math.hypot(mx, mz) || 1; mag = Math.min(1, d * 2.2 + .25); } }
  if (mag > .06 && h > .001 && !J.posto) { v = J.alvo ? Math.min(mag * 1.85, h / dt) : mag * 1.85; EU.ang = Math.atan2(mx, mz); const nx = EU.x + mx / h * v * dt, nz = EU.z + mz / h * v * dt; let and = 0; if (livre(nx, nz)) { EU.x = nx; EU.z = nz; and = 2; } if (and < 2 && livre(nx, EU.z)) { EU.x = nx; and = 1; } if (and < 2 && livre(EU.x, nz)) { EU.z = nz; and = 1; } if (!and) v *= .15; if (J.alvo && and < 2 && (J.alvo.pr = (J.alvo.pr || 0) + dt) > .15) { J.alvo.pr = 0; J.alvo.c = rota(LUG[J.alvo.k].p); } const dd = adif(EU.ang, J.yaw); if (Math.abs(dd) < 2.3 && arr.id === null) J.yaw += dd * Math.min(1, dt * 1.7 * mag); }
  EU.vel += (v - EU.vel) * Math.min(1, dt * 10); EU.root.position.set(EU.x, 0, EU.z); EU.root.rotation.y += adif(EU.ang, EU.root.rotation.y) * Math.min(1, dt * 11); EU.A.passo(dt, EU.vel); if (EU.vel > .4) { passoAc += dt * 2 * (EU.A.cad || 1.1); if (passoAc > 1) { passoAc -= 1; passoSom(); } }
}
const gm = $('#map canvas').getContext('2d');
function mapa(t) { const g = gm, W = 184, H = 208, M = W3, s = Math.min((W - 12) / M.mw, (H - 12) / M.mh), X = x => W / 2 + (x - M.mx0 - M.mw / 2) * s, Y = z => H / 2 + (z - M.mz0 - M.mh / 2) * s; g.clearRect(0, 0, W, H); g.fillStyle = '#F1E9DB'; g.fillRect(X(M.mx0), Y(M.mz0), M.mw * s, M.mh * s); g.strokeStyle = '#C4A157'; g.lineWidth = 3; g.strokeRect(X(M.mx0), Y(M.mz0), M.mw * s, M.mh * s); g.fillStyle = '#D5C8AE'; CAIXAS.forEach(c => g.fillRect(X(Math.max(M.mx0, c.x0)), Y(Math.max(M.mz0, c.z0)), (Math.min(M.mx0 + M.mw, c.x1) - Math.max(M.mx0, c.x0)) * s, (Math.min(M.mz0 + M.mh, c.z1) - Math.max(M.mz0, c.z0)) * s));
  const los = (l, r) => { g.save(); g.translate(X(l.p[0]), Y(l.p[1])); g.rotate(Math.PI / 4); g.fillStyle = '#C4A157'; g.fillRect(-r / 1.4, -r / 1.4, r * 1.4, r * 1.4); g.restore(); }; if (J.obj) los(LUG[J.obj], 8 + 2.5 * Math.sin(t * 4)); else if (J.livres) for (const k in J.livres) los(LUG[k], 5.5); g.save(); g.translate(X(EU.x), Y(EU.z)); g.rotate(Math.PI - EU.root.rotation.y); g.fillStyle = '#5b4a22'; g.beginPath(); g.moveTo(0, -12); g.lineTo(9, 9); g.lineTo(0, 4); g.lineTo(-9, 9); g.fill(); g.restore(); }
function marcas(t) {
  let pt = null, pd = .62, nE = 0, nD = 0; const o = J.obj, postas = [];
  for (const k in LUG) { const l = LUG[k], m = MK[k], ok = J.livres && J.livres[k] && !(NPC[k] && NPC[k].fora), ob = k === o, some = !!J.posto || !ok; m.r.visible = !some; if (some) { m.b.style.visibility = 'hidden'; continue; } m.r.material.opacity = ob ? .7 + .25 * Math.sin(t * 3.4) : .34; const s = ob ? 1 + .07 * Math.sin(t * 3.4) : .8; m.r.scale.set(s, s, 1); const d = Math.hypot(EU.x - l.p[0], EU.z - l.p[1]); if (d < pd) { pd = d; pt = k; }
    V1.set(l.m[0], NPC[k] ? 1.02 : l.h + .06, l.m[1]).project(cam); let vis = V1.z < 1 && Math.abs(V1.x) < .98, seta = ''; if (!vis) { const a = adif(Math.atan2(l.m[0] - EU.x, l.m[1] - EU.z), J.yaw); V1.x = a > 0 ? -1 : 1; V1.y = .1 - .13 * (a > 0 ? nE++ : nD++); vis = true; seta = a > 0 ? '‹ ' : ' ›'; } if (m.seta !== seta) { m.seta = seta; m.b.textContent = seta === '‹ ' ? seta + l.n : l.n + seta; } m.b.style.visibility = vis ? '' : 'hidden'; if (vis) { const w = m.b.offsetWidth, h = m.b.offsetHeight, x = clamp((V1.x + 1) / 2 * innerWidth - w / 2, 8, innerWidth - w - 8), bx = innerHeight - h - (innerHeight < 500 ? 14 : 120); let y = clamp((1 - V1.y) / 2 * innerHeight, 8, bx); for (const z of [...zonas(), ...postas]) if (x < z.b && x + w > z.a && y < z.d && y + h > z.c) y = z.d + 1; y = Math.min(y, bx); postas.push({ a: x - 4, b: x + w + 4, c: y - 4, d: y + h + 4 }); m.b.style.transform = 'translate(' + (x | 0) + 'px,' + (y | 0) + 'px)'; } m.b.classList.toggle('ob', ob); }
  if (pt !== J.perto || J.posto) { J.perto = J.posto ? null : pt; $('#acao').hidden = !J.perto; if (J.perto) $('#acao').textContent = LUG[pt].b; }
}
const rel = new T.Clock(); let lento = 0, qd = 0, segs = 0;
function passo(dt, t) {
  if (J.on && !J.posto) { segs += dt; if (segs > 4) { segs = 0; J.min += 1; pintaHora(); } }
  if (!JAL) anda(dt); const roots = [JAL && RUA && RUA.root.visible ? RUA.root : EU.root]; for (const k in NPC) { const n = NPC[k]; if (!n.A) continue; const r = n.A.root; r.visible = !n.fora && J.on && (J.posto === k || !J.posto || !(LUG[J.posto] && LUG[J.posto].cam)) && Math.hypot(CAM.p.x - n.x, CAM.p.z - n.z) > .4; if (n.fora) continue; const d = Math.hypot(EU.x - n.x, EU.z - n.z), al = d < 2.2 ? Math.atan2(EU.x - n.x, EU.z - n.z) : n.ang; r.rotation.y += adif(al, r.rotation.y) * Math.min(1, dt * 3); n.A.pose(J.posto === k ? { mov: 'R', uaR: -.32, faR: -1.0 } : (n.pose || {}), t + n.x * 3); r.position.set(n.x, 0, n.z); r.updateMatrixWorld(true); roots.push(r); }
  if (!J.on) { poseAber(t); EU.root.updateMatrixWorld(true); }
  if (JAL) entradaQuadro(dt); W3.esteira(t); W3.sombras(roots); if (!JAL) camera(dt); tuboQuadro(dt, t); marcas(t); if (!(qd++ % 4)) mapa(t);
}
function quadro() { requestAnimationFrame(quadro); if (window.__para) return; const bruto = rel.getDelta(), dt = Math.min(bruto, .05); if (document.hidden || !EU.root) return; passo(dt, rel.elapsedTime); desenha(); if (POE) POE.userData.anda(dt, rel.elapsedTime); lento = lento * .96 + (bruto > .034 ? .04 : 0); if (lento > .6 && qd > 120 && DPR <= .8 && CN && CN.ligado) { CN.desliga(); lento = 0; qd = 0; } if (lento > .6 && qd > 90 && DPR > .8) { DPR = Math.max(.8, DPR - .2); R.setPixelRatio(DPR); redim(); lento = 0; qd = 0; } }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (window.__para) return; window.__para = 1; marca('3D perdido' + (MED.f ? ' · ' + MED.f() : '')); MED.f = null; const bt = () => { location.reload(); }; if (!J.on) { $('#iT').textContent = 'A sala parou neste aparelho. Toque para abrir de novo.'; $('#bR').hidden = true; const b = $('#bI'); b.hidden = false; b.textContent = 'Abrir a sala de novo'; b.onclick = bt; return; } abre('<p class="q">Sala</p><h2>A sala <em>parou</em> neste aparelho</h2><p>Os casos que você já encerrou estão guardados. Abra a sala de novo para continuar.</p><div class="bt"><button class="b">Abrir a sala de novo</button></div>'); fic.querySelector('.b').onclick = bt; });
/* recibo do plantão: fica no aparelho até a pessoa abrir a Rota, que soma os pontos na conta dela */
const lsR = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const contaR = () => { const cs = lsR('rpo3.contas', {}), m = lsR('rpo3.sessao', '') || lsR('rpo3.ultimo', ''); return m && cs[m] ? cs[m] : null; };
const recF = {};
/* 28/dez/2026: o desafio leva o código de quem chamou (vale pontos de convite), e quem chega por ele entra na equipe */
const linkC = u => { const C = contaR(); return C && C.codigo ? u + (u.includes('?') ? '&' : '?') + 'c=' + C.codigo : u; };
try { const m = location.search.match(/[?&]c=([A-Za-z0-9]{4,12})/), C = contaR(); if (m && !C) localStorage.setItem('rpo3.convite', JSON.stringify(m[1].toUpperCase())); } catch (e) {}
function recibo(t, c, v, pac) { const C = contaR(); if (recF[t + c]) return recF[t + c]; if (/plantao|assessoria/.test(MED.p)) { marca('terminou · nota ' + v); MED.f = null; } { try { const L = lsR('rpo3.simFeitos', []); L.push({ t, c, v, p: pac, e: C ? C.email : '', em: Date.now() }); localStorage.setItem('rpo3.simFeitos', JSON.stringify(L.slice(-60))); } catch (e) {} }
  let ja = C && C.sim && C.sim[t + ':' + c] ? C.sim[t + ':' + c].p || 0 : 0; lsR('rpo3.simFeitos', []).slice(0, -1).forEach(x => { if (x.t === t && x.c === c && (!x.e || (C && x.e === C.email))) ja = Math.max(ja, x.p); });
  const n = Math.max(0, pac - ja); return recF[t + c] = { n, conta: !!C, bt: C ? 'Levar para o ranking' : 'Criar meu crachá', url: C ? '/jogar/' : '/jogar/?cadastro', tx: !C ? 'Crie o seu crachá na Rota para guardar este resultado e entrar no ranking.' : n ? (n === 1 ? '1 paciente novo entra' : n + ' pacientes novos entram') + ' no seu ranking quando você voltar para a Rota.' : 'No ranking vale o seu melhor resultado em cada causa. Desta vez, ele continua o mesmo.' }; }
window.SIM = { marca, ponto: f => { MED.f = f; }, cartela, entrada, desenha, CN, recibo, linkC, J, LUG, NPC, EU, F, E, ir, sai, entra, missao, anota, gasta, aviso, tubos, htmlCad, espera, LS, SONS, hora, esc, LET, get W3() { return W3; }, tela: (n, f) => { const x = W3.telas[n]; if (x) x.pinta(f); }, agua: (e, v) => W3.estadoRO(e, v), passo, R, cena, cam, livreJa: (L, t) => { J.livres = L; missao(t); return new Promise(ok => { CHEGA = q => { CHEGA = null; ok(q); }; }); }, cad: () => CAD, passos: () => PASSOS, anotaMudo, conclui, zeraCad: () => { CONC = ['', '', '', '']; CAD = [[], [], [], []]; PASSOS = []; pintaCad(); }, medeFicha, abre, barra };
/* ---- início ---- */
(async () => {
  const ba = $('.ba i'), pr = k => { ba.style.width = k * 100 + '%'; };
  try {
    pr(.12); const s = LS.get(CH) || {}, av = id => new Promise(ok => AV3.carrega(id, '/av/', ok));
    const ok = await LAB3D.prepara(SALA); if (!ok) throw Error('sem sala'); pr(.6); W3 = LAB3D.cria(SALA, R); cena.add(W3.G); cena.environment = W3.env; if (CN && CN.ligado) W3.G.traverse(o => { const m = o.material; if (m && m.name === 'EXT_cidade' && !m.userData.cn) { m.userData.cn = 1; m.color.setRGB(4.2, 3.8, 3.2); } }); if (window.CINE && !CALMO && !LEVE) { POE = CINE.poeira(W3.lim, 90); cena.add(POE); } CAIXAS = W3.col; LIM = W3.lim; CAML = W3.camLim; CAIXAS.forEach(c => { c.alto = c.z0 === 1.76 || (c.x1 - c.x0 < .72 && c.z1 - c.z0 > 3); });
    EU.id = s.av || new URLSearchParams(location.search).get('av') || CFG.av || 'LAB_F01'; EU.A = await av(EU.id); if (!EU.A) throw Error('sem avatar'); EU.root = EU.A.root; cena.add(EU.root); EU.root.rotation.y = EU.ang; pr(.8);
    { const res = { LAB_M01: 'LAB_M16', LAB_F03: 'LAB_F01', LAB_F08: 'LAB_F15', ASS_M01: 'ASS_M16', ASS_F03: 'ASS_F15', ASS_F08: 'ASS_F01' }; for (const k in NPC) if (NPC[k].id === EU.id) NPC[k].id = res[EU.id] || NPC[k].id; } for (const k in NPC) { const n = NPC[k]; n.A = await av(n.id); if (n.A) { cena.add(n.A.root); n.A.root.rotation.y = n.ang; n.A.pose({}, 0); } }
    if (temJal()) { try { if (!LEVE) JALECO.busca(); JALECO.cabide(W3, SALA); } catch (e) {} }
    for (const k in LUG) LUG[k].p = solto(...LUG[k].p); fazMarcas(); if (!TOQUE) { const d = $('#dica'); d.textContent = 'W, A, S, D ou setas para andar. Arraste para girar.'; d.classList.add('pc'); }
    redim(); addEventListener('resize', redim); pintaHora(); if (ABER) poseAber(0); camera(0, true); R.compile(cena, cam); pr(1); quadro(); $('#ini').classList.remove('car'); $('.ba').hidden = true; MED.f = () => J.on ? 'no meio' : 'na abertura'; while (!window.PLANTAO) await new Promise(r => setTimeout(r, 40)); window.PLANTAO.abre(); marca('abriu'); window.__pronto = 1; if (temJal() && !LEVE) RUAP = av('ASS_' + EU.id.slice(4)).then(A => { if (A) { RUA = A; A.root.visible = false; cena.add(A.root); } return A; }).catch(() => null);
  } catch (e) { console.error(e); marca('não abriu · ' + String((e && e.message) || e).slice(0, 60)); semSala('A sala não abriu neste aparelho. Confira a internet e tente de novo.'); }
})();
})();
