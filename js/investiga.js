/* Investigação por etapas (28/dez/2026, pedido da Luma): a pessoa recebe só o problema, escolhe o que verificar,
   vê o dado cru (muita coisa vem normal), conclui cada etapa e só então avança: amostra, lote e reagentes, equipamento, paciente.
   Nada aqui diz se a conclusão está certa. A resposta volta depois, como na rotina. */
(function () {
'use strict';
const S = window.SIM, { F, J, SONS, esc } = S, $ = s => document.querySelector(s);
const PERG = [['A amostra está adequada para este exame?', ['Adequada', 'Inadequada']], ['Reagentes, calibração e controles estão conformes?', ['Conformes', 'Não conformes']], ['A leitura do equipamento é confiável?', ['Confiável', 'Não confiável']], ['O resultado é compatível com o quadro clínico e o histórico?', ['Compatível', 'Incompatível']]];
const AGORA = ['Comece pela amostra, na triagem', 'Siga para reagentes e controles', 'Siga para o equipamento', 'Siga para o histórico e o contato, no computador'];
document.head.insertAdjacentHTML('beforeend', '<style>.inv{display:grid;gap:8px}.inv button{display:flex;justify-content:space-between;gap:12px;align-items:baseline;width:100%;text-align:left;min-height:44px;padding:10px 14px;border:1px solid rgba(28,26,23,.22);background:#fff}.inv button u{flex:none;text-decoration:none;font-size:13px}.inv>div{padding:10px 14px;border:1px solid #EFE7DA;border-radius:7px;background:#FAF8F4}.inv>div b{display:block;font-weight:500;font-size:14px}.inv>div p{margin-top:3px}.inv>div table{margin-top:6px}.inv>div.novo{border-color:#C4A157;background:#EFE7DA}.op .esc{border-color:#C4A157;background:#EFE7DA}</style>');
/* escolha sem certo ou errado na tela */
function Q(h, ops, bt = 'Continuar', mist = true) { return new Promise(ok => { const or = ops.map((_, i) => i); if (mist) or.sort(() => Math.random() - .5); S.abre(h + '<div class="op"></div>'); const o = $('#fic .op'); let v = -1; const c = document.createElement('button'); c.className = 'b'; c.textContent = bt; c.disabled = true; c.style.opacity = .45; or.forEach(i => { const b = document.createElement('button'); b.className = 'g'; b.textContent = ops[i]; b.dataset.i = i; b.onclick = () => { SONS.toque(); v = i; o.querySelectorAll('button').forEach(q => { q.classList.toggle('esc', q === b); q.setAttribute('aria-pressed', q === b); }); c.disabled = false; c.style.opacity = 1; }; o.append(b); }); c.onclick = () => { SONS.toque(); ok(v); }; S.barra(c); S.medeFicha(); }); }
/* I: { k: [listas de verificações por etapa], certo: [0|1|null por etapa], tit: [títulos], perg: [perguntas próprias], ao: função(i) } ; verificação: [id, rótulo, minutos, texto ou html, alterado] */
function nova(I) {
  const N = { v: [{}, {}, {}, {}], c: [null, null, null, null] };
  const perg = i => (I.perg && I.perg[i]) || PERG[i];
  window.INVESTIGA.I = I; Object.defineProperty(N, 'e', { get: () => { const i = N.c.indexOf(null); return i < 0 ? 4 : i; } });
  /* a missão diz o lugar com o mesmo nome da plaquinha da sala (Triagem ou Entrada) */
  N.agora = () => N.e < 4 ? ((I.agora && I.agora[N.e]) || AGORA[N.e]).replace('na triagem', 'na ' + (S.LUG.tri ? S.LUG.tri.n.toLowerCase() : 'triagem')) : 'Volte ao computador e decida';
  /* uma etapa: devolve true se a pessoa fechou a etapa */
  N.etapa = async i => {
    const L = I.k[i]; let ult = '';
    if (i > N.e && !Object.keys(N.v[i]).length) { const g = await F('<p class="q">Antes de seguir</p><h2>Etapa em aberto</h2><p>Ainda sem conclusão: ' + S.LET[N.e].toLowerCase() + '. Olhar aqui primeiro custa tempo, porque você pode ter que voltar.</p>', ['Voltar e fechar aquela etapa', 'Olhar aqui mesmo assim']); if (g === 0) return false; S.gasta(5); }
    for (;;) {
      const ab = L.filter(x => N.v[i][x[0]]).length;
      const r = await new Promise(ok => {
        S.abre('<p class="q">' + I.tit[i][0] + '</p><h2>' + I.tit[i][1] + '</h2>' + (ab ? '' : '<p>O que você quer verificar?</p>') + '<div class="inv"></div><div class="bt"></div>');
        const d = $('#fic .inv'), bt = $('#fic .bt'); let foco = null;
        L.forEach(x => { if (N.v[i][x[0]]) { const o = document.createElement('div'); o.className = x[0] === ult ? 'novo' : ''; o.innerHTML = '<b>' + x[1] + '</b>' + (/^</.test(N.v[i][x[0]]) ? N.v[i][x[0]] : '<p>' + N.v[i][x[0]] + '</p>'); d.append(o); if (x[0] === ult) foco = o; } else { const b = document.createElement('button'); b.className = 'g'; b.dataset.k = x[0]; b.innerHTML = '<span>' + x[1] + '</span><u>' + x[2] + ' min</u>'; b.onclick = () => { SONS.toque(); ok(x); }; d.append(b); } });
        const f = document.createElement('button'); f.className = 'b'; f.dataset.f = 1; f.textContent = N.c[i] === null ? 'Concluir etapa' : 'Rever a conclusão'; f.disabled = !ab; f.style.opacity = ab ? 1 : .45; f.onclick = () => { SONS.toque(); ok(1); }; const v = document.createElement('button'); v.className = 'g'; v.textContent = 'Voltar à sala'; v.onclick = () => { SONS.toque(); ok(0); }; bt.append(f, v); S.medeFicha(); if (foco) { const q = $('#fic'); q.scrollTop = Math.max(0, foco.offsetTop - q.offsetTop - 60); }
      });
      if (r === 0) return false;
      if (r === 1) {
        const p = perg(i), z = await Q('<p class="q">' + I.tit[i][0] + '</p><h2>' + p[0] + '</h2><p>Decida com o que você viu até aqui.</p>', [p[1][0], p[1][1], 'Ainda não sei'], 'Registrar', false);
        N.c[i] = z; S.conclui(i, [p[1][0], p[1][1], 'Ainda não sei'][z]); return true;
      }
      const t = typeof r[3] === 'function' ? r[3]() : r[3]; N.v[i][r[0]] = t; ult = r[0]; S.gasta(r[2]); S.anotaMudo(i, r[1] + ': ' + (/^</.test(t) ? 'conferido na tela' : t)); if (I.ao) I.ao(r[0], i); SONS.pista();
    }
  };
  /* etapa bem feita: conclusão certa e apoiada no que a pessoa abriu */
  N.ok = i => { const z = I.certo[i], ab = I.k[i].filter(x => N.v[i][x[0]]); if (z === null) return ab.length > 0 && N.c[i] !== null && N.c[i] !== 2; if (N.c[i] !== z) return false; return z ? ab.some(x => x[4]) : ab.length > 1; };
  N.pontos = () => [0, 1, 2, 3].reduce((s, i) => s + (N.ok(i) ? 1 : 0), 0);
  /* decidir no escuro: menos de três etapas concluídas não passa de 50 na nota */
  N.teto = v => N.c.filter(z => z === null || z === 2).length > 1 ? Math.min(50, v) : v;
  N.faltam = () => S.LET.filter((_, i) => N.c[i] === null);
  return N;
}
window.INVESTIGA = { nova, Q };
})();
