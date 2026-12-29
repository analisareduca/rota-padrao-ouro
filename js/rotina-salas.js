/* Salas da Rotina do dia: a pessoa começa no laboratório pequeno e cresce conforme completa plantões. */
(function () {
const fer = { uaL: -.7, uaR: -.75, faL: -1, faR: -.95, sp: .1, hd: .25, mov: 'R' };
const V = {
G: { nome: 'Aurora Apoio Diagnóstico · grande porte', sala: 'G', ini: [-2.5, 3.2], carroTR: [-2.2, 6.24], carroPOC: [-2.98, 6.24], NPC: { livia: { x: -3.3, z: -1.5, ang: -1.57, id: 'LAB_F03', pose: fer } }, LUG: {
  bioq: { n: 'Bioquímica', b: 'Ver o analisador', p: [-2.0, -2.55], m: [-.8, -2.55], h: 1.6, cam: { a: [-.82, 2.55, 1.0], d: [-1, 0, .8], w: 1.1, h: .7 } },
  sistema: { n: 'Computador', b: 'Abrir o sistema', p: [-3.35, -.02], m: [-4.15, -.02], h: 1.5, cam: { a: [-4.17, .02, 1.2], d: [1, .035, .06], w: .62, h: .38 } },
  gelo: { n: 'Reagentes', b: 'Conferir os reagentes', p: [3.25, 1.4], m: [4.1, 1.4], h: 2.15, cam: { a: [3.82, -1.40, 1.42], d: [-1, .06, .04], w: 1.3, h: 1.42, max: 2.35 } },
  hemato: { n: 'Hematologia', b: 'Ver a hematologia', p: [-3.2, -2.45], m: [-4.1, -2.45], h: 1.75, cam: { a: [-4.02, 2.45, 1.2], d: [1, .12, .32], w: .8, h: .6 } },
  coag: { n: 'Coagulação', b: 'Ver a coagulação', p: [3.2, -2.85], m: [4.15, -2.85], h: 1.6, cam: { a: [4.05, 2.85, 1.12], d: [-1, 0, .45], w: .8, h: .55 } },
  tri: { n: 'Entrada', b: 'Ver a amostra', p: [1.95, 3.2], m: [.8, 3.2], h: 1.55, cam: { a: [.68, -3.2, 1.0], d: [1, 0, .75], w: 1.0, h: .5 } },
  uri: { n: 'Urina', b: 'Ver a leitora de urina', p: [3.2, -1.05], m: [4.1, -1.05], h: 1.4, cam: { a: [4.1, 1.05, 1.0], d: [-1, .1, .8], w: .62, h: .4 } },
  tr: { n: 'Testes rápidos', b: 'Ver os testes rápidos', p: [-2.2, 5.46], m: [-2.2, 6.24], h: 1.25, cam: { a: [-2.2, -6.23, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  poc: { n: 'Point of care', b: 'Ver o point of care', p: [-2.98, 5.46], m: [-2.98, 6.24], h: 1.25, cam: { a: [-2.98, -6.23, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  livia: { n: 'Lívia', b: 'Falar com Lívia', p: [-2.65, -1.1], m: [-3.3, -1.5], h: 1.78 } } },
P: { nome: 'Laboratório Vitta · pequeno porte', sala: 'P', ini: [.6, 2.6], carroTR: [-.12, 3.65], carroPOC: [0.35, 0.6], NPC: { livia: { x: 1.46, z: -.98, ang: 2.0, id: 'LAB_F03', pose: fer } }, LUG: {
  bioq: { n: 'Bioquímica', b: 'Ver o analisador', p: [-1.28, -.55], m: [-2.17, -.55], h: 1.75, cam: { a: [-2.17, .55, 1.22], d: [1, 0, 1.1], w: .95, h: .62 } },
  sistema: { n: 'Computador', b: 'Abrir o sistema', p: [-1.02, .42], m: [-2.24, .38], h: 1.5, cam: { a: [-2.24, -.38, 1.2], d: [1, .07, .06], w: .62, h: .38 } },
  gelo: { n: 'Reagentes', b: 'Conferir os reagentes', p: [1.42, 2.12], m: [2.1, 2.12], h: 2.15, cam: { a: [1.82, -2.12, 1.42], d: [-1, .08, .04], w: .74, h: 1.42 } },
  hemato: { n: 'Hematologia', b: 'Ver a hematologia', p: [.02, -1.18], m: [.02, -1.94], h: 1.6, cam: { a: [.02, 1.86, 1.16], d: [.12, -1, .32], w: .66, h: .56 } },
  coag: { n: 'Coagulação', b: 'Ver a coagulação', p: [1.3, -.42], m: [2.17, -.55], h: 1.45, cam: { a: [2.17, .55, 1.02], d: [-1, 0, .75], w: .62, h: .4 } },
  tri: { n: 'Triagem', b: 'Ver a amostra', p: [-.95, -1.2], m: [-1.15, -1.9], h: 1.35, cam: { a: [-1.15, 1.88, .96], d: [0, -1, .9], w: .56, h: .28 } },
  uri: { n: 'Urina', b: 'Ver a leitora de urina', p: [-1.55, -1.12], m: [-2.12, -1.92], h: 1.4, cam: { a: [-2.08, 1.90, 1.0], d: [.35, -1, .8], w: .62, h: .4 } },
  tr: { n: 'Testes rápidos', b: 'Ver os testes rápidos', p: [-.12, 2.88], m: [-.12, 3.65], h: 1.25, cam: { a: [-.12, -3.64, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  poc: { n: 'Point of care', b: 'Ver o point of care', p: [0.35, -0.18], m: [0.35, 0.6], h: 1.25, cam: { a: [0.35, -0.59, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  livia: { n: 'Lívia', b: 'Falar com Lívia', p: [.92, -.42], m: [1.46, -.98], h: 1.78 } } },
M: { nome: 'Lab Express 24h · médio porte', sala: 'M', ini: [1.5, 3.9], carroTR: [-.32, 4.75], carroPOC: [1.3, 2.55], NPC: { livia: { x: 2.12, z: -.95, ang: 1.57, id: 'LAB_F03', pose: fer } }, LUG: {
  bioq: { n: 'Bioquímica', b: 'Ver o analisador', p: [-1.55, -.55], m: [-2.8, -.55], h: 1.6, cam: { a: [-2.76, .55, 1.0], d: [1, 0, .8], w: 1.1, h: .7 } },
  sistema: { n: 'Computador', b: 'Abrir o sistema', p: [-.12, -1.36], m: [-.12, -2.28], h: 1.5, cam: { a: [-.12, 2.28, 1.2], d: [.07, -1, .06], w: .62, h: .38, max: 1.42 } },
  gelo: { n: 'Reagentes', b: 'Conferir os reagentes', p: [1.95, 1.55], m: [2.75, 1.55], h: 2.15, cam: { a: [2.52, -1.98, 1.42], d: [-1, .06, .04], w: 1.3, h: 1.42 } },
  hemato: { n: 'Hematologia', b: 'Ver a hematologia', p: [-1.5, -1.32], m: [-1.55, -2.2], h: 1.75, cam: { a: [-1.55, 2.12, 1.2], d: [.12, -1, .32], w: .8, h: .6 } },
  coag: { n: 'Coagulação', b: 'Ver a coagulação', p: [.86, -1.34], m: [.82, -2.24], h: 1.6, cam: { a: [.82, 2.2, 1.12], d: [0, -1, .45], w: .8, h: .55 } },
  tri: { n: 'Triagem', b: 'Ver a amostra', p: [-1.02, .62], m: [-.2, .5], h: 1.35, cam: { a: [-.3, -.45, .95], d: [-1, 0, .9], w: .7, h: .36 } },
  uri: { n: 'Urina', b: 'Ver a leitora de urina', p: [-2.2, -1.42], m: [-2.75, -2.24], h: 1.4, cam: { a: [-2.76, 2.2, 1.0], d: [.3, -1, .8], w: .62, h: .4 } },
  tr: { n: 'Testes rápidos', b: 'Ver os testes rápidos', p: [-.32, 3.98], m: [-.32, 4.75], h: 1.25, cam: { a: [-.32, -4.74, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  poc: { n: 'Point of care', b: 'Ver o point of care', p: [1.3, 1.77], m: [1.3, 2.55], h: 1.25, cam: { a: [1.3, -2.54, .87], d: [0, 1, 1.15], w: .60, h: .40 } },
  livia: { n: 'Lívia', b: 'Falar com Lívia', p: [1.55, -.55], m: [2.12, -.95], h: 1.78 } } }
};
let e = {}; try { e = JSON.parse(localStorage.getItem('rpo3.sim.rotina')) || {}; } catch (x) {}
const u = new URLSearchParams(location.search).get('sala'), k = V[u] ? u : (e.n || 0) >= 8 && (navigator.deviceMemory || 8) > 4 ? 'G' : (e.n || 0) >= 3 ? 'M' : 'P', v = V[k];
window.SIMCFG = { sala: v.sala, chave: 'rotina', av: 'LAB_F01', ini: v.ini, giro: Math.PI, LUG: v.LUG, NPC: v.NPC, carroTR: v.carroTR, carroPOC: v.carroPOC };
document.getElementById('iL').textContent = v.nome;
})();
