/* Carreira na assessoria (28/dez/2026): quatro fases de três expedientes, com promoção no fim de cada fase.
   Cada expediente traz três chamados e um momento da vida na assessoria. Banco em chamados-vivos.js. */
(function () {
'use strict';
const S = window.SIM, { F, E, ir, sai, gasta, aviso, LS, SONS, esc, J } = S, $ = s => document.querySelector(s), C = window.CHAMADOS_VIVOS, K = window.CARREIRA_ASS, FS = Object.keys(C), POR = 3, NF = K.fases.length, TOTAL = FS.reduce((n, f) => n + Object.keys(C[f].c).length, 0);
const um = L => L[Math.floor(Math.random() * L.length)], mist = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const q = t => '<p class="q">' + t + '</p>', h = t => '<h2>' + t + '</h2>', p = t => '<p>' + t + '</p>', pt = t => '<div class="pt"><p>' + t + '</p></div>', min1 = t => t.replace(/^[A-ZÀ-Ú](?![A-Z])/, c => c.toLowerCase());
const tabela = (L, col) => { const tem = L.some(r => r[2]); return '<table><tr><th>Exame</th><th>Resultado</th>' + (tem ? '<th>' + (col || 'Valor de referência') + '</th>' : '') + '</tr>' + L.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td>' + (tem ? '<td>' + (r[2] || '') + '</td>' : '') + '</tr>').join('') + '</table>'; };
/* cada causa é um chamado com cara própria (regra da Luma, 29/12): começo, números e situação da causa; o texto das verificações e das alternativas alterna
   entre a primeira e a segunda versão conforme quantas causas do mesmo tema a pessoa já viu */
const comeco = (f, c) => Object.assign({}, C[f], C[f].c[c].ab);
const rodada = (f, c) => { const v = EST().vistos || {}; return Object.keys(C[f].c).filter(k => k !== c && v[f + k]).length % 2; };
const alt = (f, k, q, r) => { const M = C[f].c[k]; return r && M.b ? M.b[q] : q === 'teste' ? M.teste[0] : M[q]; };
const EST = () => LS.get('carreira') || {}, grava = o => LS.set('carreira', Object.assign(EST(), o));
const P = { tipo: '', ordem: [], i: 0, res: [], pac: 0 };
document.head.insertAdjacentHTML('beforeend', '<style>.fx{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:4px 0}.fx i{height:6px;border-radius:9px;background:#EFE7DA;overflow:hidden;display:block}.fx i b{display:block;height:100%;background:var(--o)}.fx span{font-size:13px;line-height:1.25}.fx .on{font-weight:500}#ini .fx{margin:12px 0 4px}</style>');
/* ---- onde a pessoa está ---- */
const fase = n => Math.min(NF - 1, Math.floor(n / POR));
/* cada expediente guarda a melhor nota; o reforço substitui a mais baixa da fase */
const media = (nts, f) => { const L = nts.slice(f * POR, f * POR + POR); return L.length ? Math.round(L.reduce((s, x) => s + x, 0) / L.length) : 0; };
function situacao(e) { const nts = e.notas || [], n = nts.length, f = e.fase || 0, feitos = Math.max(0, Math.min(POR, n - f * POR)); return { nts, n, f, feitos, fim: f >= NF - 1 && feitos >= POR && e.concluiu, reforco: feitos >= POR && !(f >= NF - 1 && e.concluiu) }; }
function trilho(e) { const s = situacao(e); return '<div class="fx">' + K.fases.map((x, i) => '<i><b style="width:' + (i < s.f || s.fim ? 100 : i === s.f ? Math.round(100 * s.feitos / POR) : 0) + '%"></b></i>').join('') + K.fases.map((x, i) => '<span class="' + (i === s.f && !s.fim ? 'on' : '') + '">' + x.n.replace('Assessoria ', '').replace(/^./, c => c.toUpperCase()) + '</span>').join('') + '</div>'; }
/* a causa de cada chamado é sorteada uma vez por pessoa e fica guardada */
function sorte(e) { let o = e.ordem; if (!o) o = {}; let mudou = 0; FS.forEach(f => { const ks = Object.keys(C[f].c); if (!o[f] || o[f].length !== ks.length) { const tem = (o[f] || []).filter(k => ks.includes(k)); o[f] = tem.concat(mist(ks.filter(k => !tem.includes(k)))); mudou = 1; } }); if (mudou) grava({ ordem: o }); return o; }
/* em que expediente cada tema apareceu pela última vez; quem jogou antes de 29/12 não tem a data, e ela sai da lista antiga */
const visto1 = (e, f) => { const v = e.vistos || {}, n = e.n || 0; let u = -99; Object.keys(C[f].c).forEach(c => { const x = v[f + c]; if (!x) return; let q = x.n; if (q == null) { q = n - 3; for (let i = Math.min(n, K.exp.length) - 1; i >= 0; i--) if (K.exp[i].includes(f)) { q = i; break; } } u = Math.max(u, q); }); return u; };
/* escolhe três temas: longe da última vez, de setores diferentes e que ainda não vieram juntos. Com 16 temas ou mais, o mesmo só volta depois de 4 expedientes; até lá, depois de 3 */
function mistura(e, temas, sorteia) {
  const n = e.n || 0, U = {}, par = {}, H = e.hist || [], N = POR; temas.forEach(f => { U[f] = visto1(e, f); }); H.forEach(L => (L || []).forEach((x, a) => L.forEach((y, b) => { if (a < b) { const k = [x[0], y[0]].sort().join(); par[k] = (par[k] || 0) + 1; } })));
  for (let g = FS.length >= 16 ? 4 : 3; g >= 0; g--) { const el = temas.filter(f => n - U[f] >= g); let best = null; const vai = (i, L) => { if (L.length === N) { let p = 0; for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) p += par[[L[a], L[b]].sort().join()] || 0; const v = -p * 1000 + L.reduce((s, f) => s + Math.min(12, n - U[f]) * 2 + el.filter(x => C[x].set === C[f].set).length * 3, 0) + Math.random() * 6; if (!best || v > best.v) best = { v, L: L.slice() }; return; } for (let k = i; k < el.length; k++) if (!L.some(x => C[x].set === C[el[k]].set)) { L.push(el[k]); vai(k + 1, L); L.pop(); } }; vai(0, []); if (best) return mist(best.L).map(sorteia); }
  return mist(temas).slice(0, N).map(sorteia);
}
function monta() {
  const e = EST(), s = situacao(e), o = sorte(e), v = e.vistos || {};
  if (window.__ordem) return { tipo: 'normal', ordem: window.__ordem };
  const falta = f => o[f].filter(c => !v[f + c]), nota = (f, c) => v[f + c] ? v[f + c].v : -1, comEv = (L, i) => [L[0], L[1], ['ev', i], L[2]];
  /* carreira completa: primeiro o que ainda não apareceu, depois o que saiu mais baixo */
  if (s.fim) { const novos = FS.filter(f => falta(f).length); return { tipo: 'livre', ordem: comEv(mistura(e, novos.length >= POR ? novos : FS, f => ['c', f, falta(f)[0] || o[f].slice().sort((a, b) => nota(f, a) - nota(f, b))[0]]), Math.floor(Math.random() * K.ev.length)) }; }
  /* reforço: os chamados da fase que saíram mais baixo */
  if (s.reforco) { const H = e.hist || [], antigo = i => K.exp[i].map(f => { const vez = K.exp.slice(0, i).flat().filter(x => x === f).length; return [f, o[f][vez % o[f].length]]; }), L = []; for (let i = s.f * POR; i < s.f * POR + POR; i++) (H[i] || antigo(i)).forEach(x => { if (C[x[0]] && C[x[0]].c[x[1]]) L.push(x); }); const out = []; L.sort((a, b) => nota(a[0], a[1]) - nota(b[0], b[1])).forEach(x => { if (out.length < POR && !out.some(y => y[1] === x[0])) out.push(['c', x[0], x[1]]); }); return { tipo: 'reforco', ordem: out }; }
  /* a dificuldade sobe com a fase; dentro do mesmo nível, vale a ordem sorteada para a pessoa */
  const alvo = [1, 2, 2, 3][s.f], causa = f => { const L = falta(f).length ? falta(f) : o[f]; return ['c', f, L.slice().sort((a, b) => Math.abs((C[f].c[a].nv || 2) - alvo) - Math.abs((C[f].c[b].nv || 2) - alvo) || (C[f].c[a].nv || 2) - (C[f].c[b].nv || 2))[0]]; };
  const novos = FS.filter(f => falta(f).length), L = s.n || (e.n || 0) ? mistura(e, novos.length >= POR ? novos : FS, causa) : K.exp[0].map(causa);
  return { tipo: 'normal', ordem: comEv(L, s.n % K.ev.length) };
}
const soma = n => { P.pac += n; $('#nP').textContent = P.pac; $('#tP').textContent = P.pac === 1 ? 'paciente protegido' : 'pacientes protegidos'; };
/* ---- monitores da sala ---- */
function tela(n, t, L) { S.tela(n, (g, w, hh) => { g.fillStyle = '#F7F6F1'; g.fillRect(0, 0, w, hh); g.fillStyle = '#E9DFC9'; g.fillRect(0, 0, w, hh * .12); g.fillStyle = '#1c1a17'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '500 ' + hh * .055 + 'px Jost'; g.fillText(t, w * .03, hh * .063); const a = (hh * .84) / Math.max(4, L.length); L.forEach((r, i) => { const y = hh * .15 + i * a; g.fillStyle = '#fff'; g.fillRect(w * .02, y, w * .96, a * .88); g.fillStyle = '#C4A157'; g.fillRect(w * .02, y, w * .008, a * .88); g.fillStyle = '#1c1a17'; g.font = '500 ' + hh * .05 + 'px Jost'; g.fillText(r[0], w * .05, y + a * .30); g.font = '400 ' + hh * .043 + 'px Jost'; g.fillText(r[1], w * .05, y + a * .64); }); }); }
/* ================= o chamado em cena (29/dez/2026) ================= */
const liso = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/* o escritório ao vivo: a pessoa com o telefone; fala: 1 quando é ela quem fala */
const planoFone = (fala, chega) => ({ sobe: fala || chega ? 0 : innerWidth / innerHeight < .8 ? .34 : .12, de: chega ? [.95, 1.52, 1.55, -.55, 1.44, -.2] : [.42, 1.52, 1.02, -.55, 1.45, -.2], ate: [.30, 1.52, .86, -.55, 1.46, -.2], fm: 41, fd: 31, v: .3, so: 1, eu: [-.55, -.2, .75], pose: t => ({ fone: 'R', fk: chega ? liso((t - 1.7) / .85) : 1, hd: chega ? .30 - .24 * liso((t - 1.5) / .9) : .06 + .02 * Math.sin(t * 1.7), hy: -.08 + .05 * Math.sin(t * .9) }) });
const passa = (L, cli) => L.map(c => { const x = s => String(s).replace('@cli', cli[1]).replace('@lab', cli[0]); return Object.assign({}, c, { lugar: c.lugar && x(c.lugar), hora: c.hora && (typeof c.hora === 'string' ? x(c.hora) : S.hora(J.min + c.hora[0]) + ' · ' + c.hora[1].replace('@espera', J.min - (J.iniCh || J.min) + ' min de espera')), falas: (c.falas || []).map(f => [x(f[0]), f[1], f[2]]) }); });
async function abertura(cn, cli, X) {
  J.posto = 'cena'; await CENAS.toca(passa(cn.abre, cli).concat([{ plano: planoFone(0, 1), lugar: 'Valmira Diagnóstica', hora: S.hora(J.min) + ' · assessoria científica', som: 'fone', pausa: 2900, dur: 300, falas: [] }]).concat(passa([{ clip: cn.fala, falas: [['@cli', '“' + X.fala + '”']] }], cli)));
  return conversa(cn, cn.primeira, cli);
}
/* uma pergunta dentro da conversa: a pessoa escolhe o que dizer, o cliente reage, e a confiança dele muda */
async function conversa(cn, o, cli) { if (o.antes) { J.posto = 'cena'; await CENAS.toca(passa(o.antes, cli)); } J.plano = planoFone(0); J.dorme = 0; CENAS.fundo(); const r = await CENAS.escolha('Você, para ' + cli[1], o.q, o.ops); await CENAS.toca(passa([{ clip: o.v[r] > 0 ? cn.fala : cn.ouve, falas: [['@cli', o.r[r]]] }], cli)); await CENAS.fecha(); return o.v[r]; }
/* ================= um chamado ================= */
async function chamado(f, c, k) {
  S.zeraCad(); const X = comeco(f, c), rd = rodada(f, c), M = X.c[c], e0 = EST(), Fz = K.fases[situacao(e0).f], cli = Fz.cli[(EST().n || 0) * 3 + k & 3], fab = situacao(e0).f === NF - 1, num = 2000 + ((e0.n || 0) * 7 + k * 3 + 41), ini = J.min, nomes = Object.keys(X.c).filter(x => x !== c);
  tela('SCR_NB', 'Chamado ' + num + ' · ' + cli[0], X.dados.map(r => [r[0] + ': ' + r[1], r[2] ? (X.col || 'Valor de referência') + ': ' + r[2] : X.set]));
  tela('SCR_RA', Fz.n + ' · carteira', Fz.cli.map(x => [x[0], x[0] === cli[0] ? X.t : 'Sem chamado aberto']));
  /* o chamado chega por telefone, por mensagem ou pelas mãos do Caio */
  const via = M.via || 'fone', cn = window.CENAS && CENAS.liga && M.cena ? M.cena : null; let conf = 0;   /* conf: confiança do cliente, que as falas aumentam ou diminuem */
  J.iniCh = ini; if (cn) conf = await abertura(cn, cli, X);
  else if (via === 'fone') SONS.fone(); else SONS.toque();
  if (cn) { J.posto = 'fone'; } else await (via === 'msg' ? ir('mesa', 'Mensagem de ' + cli[0] + ': leia no computador') : via === 'caio' ? ir('caio', 'Caio tem um chamado para você') : ir('fone', cli[0] + ' na linha: atenda o telefone'));
  await F(q(via === 'msg' ? 'Mensagem · ' + cli[1] + ', ' + cli[0] : via === 'caio' ? 'Caio, assessoria · chamado de ' + cli[0] : 'Telefone · ' + cli[1] + ', ' + cli[0]) + (fab && via !== 'caio' ? p(cli[1] + (via === 'msg' ? ' repassa a mensagem do laboratório:' : ' repassa o que ouviu do laboratório:')) : '') + h('“' + X.fala + '”') + tabela(X.dados, X.col) + p('É tudo o que você tem por enquanto.'), ['Abrir o chamado']); gasta(3); sai();
  /* sem marca de achado numa etapa que deveria ter: o dado comum já mostra que o resultado é incompatível */
  const kk = X.base.map((b, i) => { const L = Object.keys(b).map(id => { let [r, m, t] = b[id], x = 0; const o = M.ov[id]; if (o !== undefined) { if (Array.isArray(o)) { t = o[0]; x = o[1]; } else t = o; } return [id, rd && X.rb && X.rb[id] || r, m, t, x]; }); /* a investigação também muda: numa etapa cheia, uma verificação que não decide fica de fora, e a ordem gira */ const dec = L.some(x => x[4]); if (L.length > 3) { const sai = L.filter(x => !x[4]), k = (f + c).split('').reduce((s, z) => s + z.charCodeAt(0), i + rd); if (sai.length) L.splice(L.indexOf(sai[k % sai.length]), 1); } if (rd) L.push(L.shift()); if (M.certo[i] === 1 && !dec) L.forEach(x => { x[4] = 1; }); if (cn && cn.foto && i === 0) L.forEach(x => { if (x[0] === cn.foto[0]) { const tx = x[3]; x[3] = () => { S.tubos(cn.foto[1]); return tx; }; } }); return L; });
  const quem = 'Telefone · ' + cli[1], N = INVESTIGA.nova({ k: kk, certo: M.certo, agora: X.agora || ['Comece pela amostra, no telefone', 'Siga para reagentes e controles, nos materiais', 'Siga para o equipamento do cliente, no computador', 'Siga para os dados clínicos, no telefone'],
    perg: [f === 'ep' ? ['O item do controle externo foi bem preparado?', ['Adequado', 'Inadequado']] : null, null, ['A leitura do equipamento do cliente é confiável?', ['Confiável', 'Não confiável']], f === 'ep' ? ['Os pacientes estão fora de risco?', ['Estão', 'Não estão']] : ['O resultado é compatível com o quadro clínico?', ['Compatível', 'Incompatível']]].map((x, i) => (X.perg && X.perg[i]) || x),
    tit: X.tit ? X.tit.map((x, i) => i % 3 ? x : [quem + ', ' + x[0], x[1]]) : [[quem + ', sobre a amostra', f === 'ep' ? 'O <em>item</em> do controle externo' : 'A <em>amostra</em>'], ['Materiais e registros', 'Reagentes e <em>controles</em>'], ['Telas enviadas pelo cliente', 'O <em>equipamento</em>'], [quem + ', sobre os pacientes', f === 'ep' ? 'Os <em>pacientes</em>' : 'O <em>paciente</em>']] });
  let ck = 0; P.N = N;
  let pr = 0;
  for (;;) {
    if (cn && !pr && N.e >= cn.pressao.depois) { pr = 1; SONS.fone(); await S.espera(900); conf += await conversa(cn, cn.pressao, cli); J.posto = null; gasta(3); }
    const onde = await S.livreJa({ fone: 1, mesa: 1, estante: 1, caio: 1 }, N.e < 4 ? N.agora() : 'Passe a orientação técnica, pelo telefone');
    if (onde === 'mesa') { await N.etapa(2); sai(); continue; }
    if (onde === 'estante') { await N.etapa(1); sai(); continue; }
    if (onde === 'caio') { await F(q('Caio, assessoria') + p(ck ? 'Você já tem o caminho. Agora é fechar as etapas.' : N.e < 2 ? 'Não me conta o que você acha. Me conta o que você já olhou.' : 'É um caso só ou é a rotina inteira? Isso muda tudo.'), ['Boa pergunta']); ck = 1; gasta(2); sai(); continue; }
    const v = await F(q(quem) + h('Qual é o <em>assunto da ligação?</em>'), [f === 'ep' ? 'O preparo do item' : X.ass || 'Dados da amostra', 'Dados do paciente e dos outros resultados', 'Passar a orientação técnica', 'Encerrar a ligação']);
    if (v === 3) { sai(); continue; } if (v < 2) { await N.etapa(v ? 3 : 0); sai(); continue; }
    const falta = N.faltam(), w = await F(q('Antes de orientar') + h('Registro da <em>investigação</em>') + (falta.length ? p('Etapas sem conclusão: ' + falta.join(', ').toLowerCase() + '. Sem investigar, a orientação vira palpite.') : '') + S.htmlCad(), falta.length ? ['Investigar mais', 'Orientar mesmo assim'] : ['Passar a orientação', 'Investigar mais']); if (w === (falta.length ? 0 : 1)) { sai(); continue; }
    const Q = INVESTIGA.Q, ord = mist(nomes);
    const c1 = await Q(q('Conclusão da investigação') + h('Qual é a <em>causa raiz?</em>'), [alt(f, c, 'n', rd)].concat(nomes.map(x => alt(f, x, 'n', rd))), 'Testar a hipótese');
    const c2 = await Q(q('Teste da hipótese') + h('Qual teste <em>confirma a causa?</em>'), [alt(f, c, 'teste', rd)].concat(nomes.map(x => alt(f, x, 'teste', rd))), 'Ver o resultado'); gasta(12);
    await F(q('Resultado do teste') + (c2 === 0 ? h(M.teste[1]) + p(M.teste[2]) : h('Nada <em>mudou</em>') + p('O teste não separou as hipóteses, e ' + cli[1] + ' quer uma orientação.')), ['Definir a orientação']);
    let c3; if (cn) { $('#fic').hidden = true; J.posto = 'cena'; await CENAS.toca(passa([{ clip: cn.ouve, falas: [['@cli', cn.pede]] }], cli)); J.plano = planoFone(0); J.dorme = 0; CENAS.fundo(); c3 = await CENAS.escolha('Você, para ' + cli[1], 'Qual é a sua orientação?', [cn.diz[c]].concat(ord.map(x => cn.diz[x]))); await CENAS.fecha(); J.posto = 'fone'; } else
    c3 = await Q(q(cli[0]) + h('Qual é a <em>orientação técnica?</em>'), [alt(f, c, 'cond', rd)].concat(ord.map(x => alt(f, x, 'cond', rd))), 'Registrar o atendimento');
    const c4 = await Q(q('Relatório técnico · chamado ' + num) + h('Qual ação <em>corretiva ou preventiva</em> você recomenda?'), [alt(f, c, 'dep', rd)].concat(nomes.map(x => alt(f, x, 'dep', rd))), 'Encerrar o chamado'); gasta(8); sai();
    const imp = c3 === 0 ? null : M.imp[ord[c3 - 1]], et = N.pontos(), v1 = N.teto((c1 === 0 ? 25 : 0) + (c2 === 0 ? 15 : 0) + (c3 === 0 ? 30 : 0) + (c4 === 0 ? 10 : 0) + et * 5), pac = c3 === 0 ? M.pac : 0;
    P.N = null; S.marca('chamado ' + (k + 1) + ' de ' + P.ordem.filter(y => y[0] === 'c').length + ' · ' + f + c + ' · nota ' + v1 + ' · etapas ' + [0, 1, 2, 3].map(j => N.ok(j) ? 1 : 0).join('') + ' · causa ' + (c1 ? 0 : 1) + ' · conduta ' + (c3 ? 0 : 1) + ' · ' + (J.min - ini) + ' min');
    P.res.push({ k: f + c, f, c, v: v1, pac, ok: c3 === 0, et: [0, 1, 2, 3].map(j => N.ok(j) ? 1 : 0), c1, c2, c4, imp: imp ? imp[1] : '', t: J.min - ini, cli: cli[0], rd }); soma(pac);
    const vs = EST().vistos || {}, an = vs[f + c]; vs[f + c] = { ok: (c3 === 0 || (an && an.ok)) ? 1 : 0, v: Math.max(v1, an ? an.v : 0), n: EST().n || 0 }; const g = { vistos: vs }; if (imp && imp[0] === 'd') g.volta = { t: imp[1], cli: cli[0], s: X.t, n: EST().n || 0 }; grava(g);
    if (cn) { const ok = c3 === 0, L = ok ? cn.bom : cn.ruim[ord[c3 - 1]]; await S.espera(700); J.posto = 'cena'; await CENAS.toca(passa(L, cli)); await CENAS.final({ bom: ok, titulo: ok ? 'Chamado <em>encerrado</em>' : 'O chamado <em>voltou</em>', linhas: [[pac === 1 ? 'Paciente protegido' : 'Pacientes protegidos', pac], ['Tempo do chamado', J.min - ini, ' min'], ['Confiança do cliente', conf > 0 && ok ? 'Subiu' : conf < 0 || !ok ? 'Caiu' : 'Igual'], ['Nota', v1]], bt: 'Voltar ao escritório' }); J.posto = null; sai(); }
    else if (imp && imp[0] === 'h') { await S.espera(1600); SONS.fone(); J.posto = 'fone'; gasta(14); await F(q('Mais tarde, no mesmo expediente') + h('O cliente <em>ligou de novo</em>') + pt(imp[1]) + p('A causa raiz aparece no fechamento do expediente.'), ['Seguir com a agenda']); sai(); }
    else aviso(c3 === 0 ? (pac ? (pac === 1 ? '1 paciente protegido' : pac + ' pacientes protegidos') : 'Orientação registrada') : 'Chamado encerrado', c3 === 0 ? 'O retorno do cliente chega no fim do expediente' : 'O cliente seguiu a sua orientação');
    return;
  }
}
/* ================= momentos da assessoria ================= */
async function momento(n) { const e = K.ev[n]; SONS.toque(); await ir('caio', 'Caio trouxe um assunto da agenda'); const r = await E(q(e.q) + h(e.t) + p(e.p), e.o, 'Continuar', e.c); gasta(r === 0 ? 10 : 25); sai(); P.res.push({ k: e.id, ev: 1, v: r === 0 ? 100 : 0, pac: 0, ok: r === 0 }); }
function detalhe(r) { const f = S.LET.filter((_, i) => !r.et[i]).map(x => x.toLowerCase()), L = []; if (f.length) L.push((f.length > 1 ? 'Etapas com falha na investigação: ' : 'Etapa com falha na investigação: ') + f.join(', ') + '.'); if (r.ok && r.c1 !== 0) L.push('A orientação foi boa, mas a causa raiz registrada era outra.'); if (r.c2 !== 0) L.push('O teste escolhido não confirmava a causa.'); if (r.c4 !== 0) L.push('A ação recomendada não evita que o problema se repita.'); return L.length ? '<p>' + L.join(' ') + '</p>' : ''; }
/* ================= fechamento e avaliação ================= */
async function fim() {
  const cs = P.res.filter(r => !r.ev), ev = P.res.filter(r => r.ev), v = Math.round(.9 * cs.reduce((s, r) => s + r.v, 0) / cs.length + .1 * (ev.length ? ev.reduce((s, r) => s + r.v, 0) / ev.length : 100)), rc = P.res.map(r => S.recibo('assessoria', r.k, r.v, r.pac)), novos = rc.reduce((s, r) => s + r.n, 0);
  let e = EST(), av = P.av;
  if (!P.fim) {
    P.fim = 1; const s = situacao(e), nts = s.nts.slice(); av = null;
    if (P.tipo === 'normal') nts.push(v); else if (P.tipo === 'reforco') { let m = s.f * POR; for (let i = m; i < m + POR; i++) if (nts[i] < nts[m]) m = i; nts[m] = Math.max(nts[m], v); }
    const g = { n: (e.n || 0) + 1, notas: nts, P: null }; if (P.tipo === 'normal') { g.hist = (e.hist || []).slice(); g.hist[nts.length - 1] = cs.map(r => [r.f, r.c]); } const cheio = P.tipo !== 'livre' && nts.length - s.f * POR >= POR;
    if (cheio) { const ref = P.tipo === 'reforco' ? (e.ref || 0) + 1 : 0, md = media(nts, s.f), passa = md >= 60 || ref >= 2; g.ref = passa ? 0 : ref; av = { md, passa, f: s.f, aco: md < 60 }; if (passa) { if (s.f < NF - 1) g.fase = s.f + 1; else g.concluiu = 1; } }
    P.av = av; grava(g); e = EST(); S.marca('terminou · nota ' + v + ' · expediente ' + g.n + ' · fase ' + (s.f + 1)); SONS.certo();
  }
  J.posto = 'fim'; const st = situacao(e), vistos = Object.values(e.vistos || {}).filter(x => x.ok).length;
  const volta = cs.map(r => '<div class="cd"><b>' + esc(comeco(r.f, r.c).t) + ' · ' + esc(r.cli) + '</b><p>' + (r.ok ? C[r.f].c[r.c].volta : (r.imp ? r.imp + ' ' : '') + 'A causa era: ' + min1(alt(r.f, r.c, 'n', r.rd)) + '.') + '</p>' + detalhe(r) + '</div>').join('');
  const bom = rc[0].conta ? (novos ? (novos === 1 ? '1 paciente novo entra' : novos + ' pacientes novos entram') + ' no seu ranking quando você voltar para a Rota.' : 'No ranking vale o seu melhor resultado em cada causa. Desta vez, ele continua o mesmo.') : 'Crie o seu crachá na Rota para guardar este resultado e entrar no ranking.';
  await F(q('Expediente encerrado às ' + S.hora(J.min)) + '<div class="nota"><b>' + v + '</b><span>de 100</span></div>' + h(P.pac + ' ' + (P.pac === 1 ? 'paciente <em>protegido</em>' : 'pacientes <em>protegidos</em>')) + p('O retorno dos clientes de hoje:') + volta, [av ? 'Ir para a avaliação de desempenho' : 'Ver a minha carreira']);
  if (av && !P.avOk) {
    P.avOk = 1; const fz = K.fases[av.f], fraco = S.LET.map((n, i) => [cs.filter(r => !r.et[i]).length, n]).sort((a, b) => b[0] - a[0])[0];
    const dica = fraco[0] ? 'Ponto a desenvolver: ' + fraco[1].toLowerCase() + '. Foi a etapa que mais ficou para trás hoje.' : 'As quatro etapas ficaram bem fechadas hoje.';
    await F(q('Avaliação de desempenho · ' + fz.n) + '<div class="nota"><b>' + av.md + '</b><span>de 100 na fase</span></div>' + h(av.passa ? (av.f < NF - 1 ? 'Promoção <em>aprovada</em>' : 'Carreira <em>completa</em>') : 'Ainda <em>não foi desta vez</em>') + p(av.passa ? (av.f < NF - 1 ? (av.aco ? 'A nota ainda está abaixo de 60, mas você refez o que faltava. A promoção vem com acompanhamento de Caio.' : 'Os clientes pediram para continuar com você, e a coordenação concordou.') : 'Da primeira ligação à reclamação de lote, você passou por todas as fases da assessoria.') : 'A promoção pede média de 60 na fase. Caio separou um expediente de reforço com os chamados que ficaram em aberto.') + pt(dica), ['Continuar']);
    if (av.passa && av.f < NF - 1) { const nx = K.fases[av.f + 1]; SONS.certo(); await S.cartela('Fase ' + (av.f + 2) + ' de ' + NF, nx.n, nx.emp); J.posto = 'fim'; await F(q(nx.emp) + h(nx.n.replace(/(\S+(?: de \S+)?)$/, '<em>$1</em>')) + p(nx.tx) + p('A sua nova carteira:') + '<table>' + nx.cli.map(x => '<tr><td>' + x[0] + '</td><td>' + x[1] + '</td></tr>').join('') + '</table>', ['Assumir a carteira']); }
  }
  const e2 = EST(), s2 = situacao(e2), prox = s2.fim ? 'Você completou as quatro fases. Os próximos expedientes trazem primeiro o que você ainda não viu e o que saiu mais baixo. Chamados novos entram aos poucos.' : s2.reforco ? 'Falta um expediente de reforço para a promoção.' : 'Faltam ' + (POR - s2.feitos) + (POR - s2.feitos === 1 ? ' expediente' : ' expedientes') + ' para a próxima avaliação.';
  const r = await F(q('A sua carreira') + h(s2.fim ? 'Carreira na assessoria <em>completa</em>' : K.fases[s2.f].n.replace(/(\S+(?: de \S+)?)$/, '<em>$1</em>') + ' · fase ' + (s2.f + 1) + ' de ' + NF) + trilho(e2) + p(prox.replace('Faltam 1 ', 'Falta 1 ')) + pt('Você já resolveu ' + vistos + ' das ' + TOTAL + ' causas da assessoria.') + '<div class="cons">' + bom + '</div>', [s2.reforco ? 'Fazer o reforço' : 'Próximo expediente', rc[0].bt, 'Desafiar um colega']);
  if (r === 0) location.href = '/simulador/carreira.html'; else if (r === 1) location.href = rc[0].url; else { const t = 'Fiz ' + v + ' de 100 num expediente de assessoria científica na Rota Padrão Ouro. Estou na fase ' + (s2.f + 1) + ' de ' + NF + ' da carreira. Consegue chegar mais longe? ' + S.linkC('https://rotapadraoouro.analisareduca.lumaclara.com.br/simulador/carreira.html'); try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); aviso('Texto copiado', 'Cole na conversa com o seu colega'); } } catch (x) {} await fim(); }
}
async function voltou() { const v = EST().volta; if (!v || P.i > 0 || v.n >= (EST().n || 0)) return; grava({ volta: null }); SONS.fone(); await ir('fone', v.cli + ' na linha: atenda o telefone'); await F(q('De outro expediente · ' + v.cli) + h('Aquele chamado <em>voltou</em>') + p(v.s + '.') + pt(v.t), ['Registrar e começar o dia']); gasta(6); sai(); }
async function roda() {
  soma(0); const s = situacao(EST()), Fz = K.fases[s.f]; if (P.i === 0) await S.cartela(P.tipo === 'reforco' ? 'Expediente de reforço' : P.tipo === 'livre' ? 'Carreira completa' : 'Fase ' + (s.f + 1) + ' · expediente ' + (s.feitos + 1) + ' de ' + POR, Fz.n, Fz.emp);
  await voltou(); const N = P.ordem.filter(x => x[0] === 'c').length;
  for (; P.i < P.ordem.length; P.i++) { grava({ P: { tipo: P.tipo, ordem: P.ordem, i: P.i, res: P.res, pac: P.pac, min: J.min } }); const x = P.ordem[P.i]; if (x[0] === 'c') { const k = P.ordem.slice(0, P.i + 1).filter(y => y[0] === 'c').length; await S.cartela('Chamado ' + k + ' de ' + N, comeco(x[1], x[2]).t, C[x[1]].set); await chamado(x[1], x[2], k - 1); } else await momento(x[1]); await S.espera(1400); }
  await fim();
}
window.PLANTAO = { P, C, monta, situacao, abre() {
  if (S.EU.id) LS.set('carr', { av: S.EU.id }); const e = EST(), s = situacao(e), Fz = K.fases[s.f], ok = e.P && e.P.ordem && e.P.ordem.every(x => x[0] === 'ev' ? K.ev[x[1]] : C[x[1]] && C[x[1]].c[x[2]]), b = $('#bI'), c = $('#bR');
  $('#ini p').textContent = s.fim ? 'Carreira completa' : 'Fase ' + (s.f + 1) + ' de ' + NF + ' · ' + Fz.emp; $('#ini h1').innerHTML = Fz.n.replace(/(\S+(?: de \S+)?)$/, '<em>$1</em>'); $('#iT').insertAdjacentHTML('afterend', trilho(e));
  $('#iT').textContent = ok ? 'Você parou no meio do expediente. O que já resolveu continua guardado.' : s.fim ? 'Você passou pelas quatro fases. Continue com os chamados que ainda não viu.' : s.reforco ? 'Um expediente de reforço com os chamados que ficaram em aberto. Depois dele, uma nova avaliação.' : Fz.tx + ' Expediente ' + (s.feitos + 1) + ' de ' + POR + ' desta fase.';
  const ponto = () => { const x = P.ordem[P.i] || [], n = P.ordem.slice(0, P.i + 1).filter(y => y[0] === 'c').length; return P.fim ? '' : 'chamado ' + n + ' de ' + P.ordem.filter(y => y[0] === 'c').length + (P.N ? ' · ' + x.slice(1).join('') + ' · ' + P.N.e + ' etapas fechadas' : ' · na sala'); };
  const vai = nv => { S.marca(nv ? 'começou · expediente ' + ((e.n || 0) + 1) : 'continuou'); S.ponto(ponto); if (nv) { Object.assign(P, monta()); J.min = 480; } else { Object.assign(P, e.P); J.min = e.P.min; } $('#ini').style.opacity = 0; setTimeout(() => { $('#ini').hidden = true; }, 450); $('#hud').hidden = false; J.on = true; S.passo(.016, 0); $('#hr').textContent = S.hora(J.min); roda(); };
  b.hidden = false; b.textContent = ok ? 'Continuar de onde parei' : 'Começar o expediente'; b.onclick = () => vai(!ok); if (ok) { c.hidden = false; c.textContent = 'Recomeçar este expediente'; c.onclick = () => { P.res = []; P.pac = 0; Object.assign(P, { tipo: e.P.tipo, ordem: e.P.ordem, i: 0 }); grava({ P: null }); J.min = 480; $('#ini').style.opacity = 0; setTimeout(() => { $('#ini').hidden = true; }, 450); $('#hud').hidden = false; J.on = true; S.passo(.016, 0); $('#hr').textContent = S.hora(J.min); roda(); }; }
} };
})();
