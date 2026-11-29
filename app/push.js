/* Rota Padrão Ouro · notificações no celular (OneSignal), 29/nov/2026.
   - Nunca pede permissão sozinho: primeiro aparece um cartão na marca, só depois de um momento bom
     (acertou o Caso do dia ou terminou um plantão). "Agora não" esconde por 7 dias.
   - No iPhone, só funciona com o app instalado na tela de início (regra da Apple).
   - Liga a pessoa ao cadastro do jogo (external_id = ID do jogador) e avisa o servidor, que corta os
     e-mails do jogo que a notificação já faz (plantão pela metade, fim de semana, casos novos).
   - Etiquetas usadas pelas jornadas da OneSignal: hora (7, 12, 18 ou 21), metade (1 = plantão pela metade),
     metade_ts (quando o plantão começou). */
(function () {
  var APP = 'e7ff43b2-6ce0-4db1-b536-d46d0075d926', API = 'https://script.google.com/macros/s/AKfycbx_AjubTX_oTmWlU4FnQbWMIc67lS-gXa0B_xMkGQGPyPQYJ13tB1PleR_y2w4GaQrTGA/exec';
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua);
  var app = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var pode = 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window && !(ios && !app);
  var fila = [], OS = null;
  function comOS(f) { if (OS) { try { f(OS); } catch (e) { } } else fila.push(f); }
  function conta() {
    try { var s = JSON.parse(localStorage.getItem('rpo3.sessao') || 'null'), cs = JSON.parse(localStorage.getItem('rpo3.contas') || '{}'); return s && cs[s] ? cs[s] : null; } catch (e) { return null; }
  }
  function ativo() { return OS && OS.Notifications && OS.Notifications.permission && OS.User && OS.User.PushSubscription && OS.User.PushSubscription.optedIn; }
  function avisaServidor(on) {
    var c = conta(); if (!API || API.indexOf('http') !== 0 || !c || !c.tk) return;
    var dia = new Date().toISOString().slice(0, 10), k = 'rpo_push_srv';
    if (ls(k) === (on ? '1|' : '0|') + dia) return;   // no máximo 1 aviso por dia
    fetch(API, { method: 'POST', body: JSON.stringify({ acao: 'push', v: 2, tk: c.tk, on: !!on }), credentials: 'omit', keepalive: true })
      .then(function () { ls(k, (on ? '1|' : '0|') + dia); }).catch(function () { });
  }
  function liga() {
    comOS(function (o) {
      var c = conta(); if (c && c.id) o.login(String(c.id)); else if (o.User.externalId) o.logout();
      var h = ls('rpo_hora'); o.User.addTags({ hora: h ? String(parseInt(h, 10)) : '12' });
      avisaServidor(ativo());
    });
  }
  if (pode) {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(function (o) {
      return o.init({ appId: APP, serviceWorkerPath: 'sw.js', serviceWorkerParam: { scope: '/' }, notifyButton: { enable: false },
        welcomeNotification: { disable: true }, promptOptions: { autoPrompt: false, slidedown: { prompts: [] } } }).then(function () {
        OS = o; fila.splice(0).forEach(function (f) { try { f(o); } catch (e) { } });
        mostraAvisoCaso();
        o.User.PushSubscription.addEventListener('change', function () { liga(); });
        if (ativo()) liga();
      });
    });
    var s = document.createElement('script'); s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; s.defer = true; document.head.appendChild(s);
  }
  /* jogo: quem já terminou um plantão vê o convite 45 s depois de abrir, se o convite de instalar não estiver na tela */
  if (pode && ls('rpo_push_quer') === '1' && /^\/jogar\//.test(location.pathname)) (function tenta(n) { setTimeout(function () { var J = window.__rpo && __rpo.J; if (J && J.tela === 'jogo' && n < 30) return tenta(n + 1); if (!(J && J.tela === 'jogo')) oferta('jogo'); }, n ? 20000 : 45000); })(0);   // nunca no meio de um plantão
  var css = '#rpoPush{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483001;background:#FAF8F4;color:#0B0B0C;border:1px solid #E3CC97;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.35);padding:16px 16px 14px;font-family:Jost,"Helvetica Neue",Arial,sans-serif;transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.8,.2,1);max-width:460px;margin:0 auto}'
    + '#rpoPush.on{transform:none}#rpoPush .h{display:flex;gap:12px;align-items:center}#rpoPush img{width:54px;height:54px;border-radius:12px;flex:0 0 54px}'
    + '#rpoPush b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:21px;line-height:1.15}#rpoPush b em{color:#C4A157}'
    + '#rpoPush p{margin:2px 0 0;font-size:13.5px;line-height:1.4}#rpoPush .bt{display:block;width:100%;margin-top:12px;border:0;border-radius:8px;padding:12px;font:500 15.5px Jost,Arial,sans-serif;color:#0B0B0C;background:linear-gradient(180deg,#D0B06C,#C4A157 55%,#B38F46);cursor:pointer}'
    + '#rpoPush .no{display:block;width:100%;margin-top:6px;border:0;background:none;font:400 14px Jost,Arial,sans-serif;color:#0B0B0C;padding:6px;cursor:pointer}';
  /* o cartão na marca, antes do pedido do navegador */
  function oferta(onde) {
    if (!pode || document.getElementById('rpoPush') || document.getElementById('rpoApp')) return;
    if (Notification.permission !== 'default' || ls('rpo_push') === 'sim') return;
    if (Date.now() - (+ls('rpo_push_adiado') || 0) < 7 * 864e5) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'rpoPush';
    var txt = onde === 'caso' ? 'Receba o caso novo no celular, na hora do almoço. No máximo um aviso por dia, e só quando você ainda não jogou.'
      : 'Receba o caso do dia e um aviso quando um plantão ficar pela metade. No máximo um aviso por dia, e só quando você ainda não jogou.';
    d.innerHTML = '<div class="h"><img src="/app/icone-192.png" alt=""><div><b>Amanhã tem <em>caso novo</em></b><p>' + txt + '</p></div></div>'
      + '<button class="bt" type="button">Quero receber</button><button class="no" type="button">Agora não</button>';
    document.body.appendChild(d); requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    var fecha = function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 500); };
    d.querySelector('.no').onclick = function () { ls('rpo_push_adiado', String(Date.now())); fecha(); };
    d.querySelector('.bt').onclick = function () {
      fecha();
      comOS(function (o) { o.Notifications.requestPermission().then(function () { if (ativo()) { ls('rpo_push', 'sim'); ls('rpo_push_quer', '0'); liga(); mostraAvisoCaso(); } else ls('rpo_push_adiado', String(Date.now())); }); });
    };
  }
  function mostraAvisoCaso() {
    var v = document.getElementById('volta'); if (!v || !ativo()) return;
    v.innerHTML = '<h3>Até <em>amanhã</em></h3><p class="peq">O caso novo chega no seu celular na hora do almoço, só se você ainda não tiver jogado.</p>';
  }
  /* acontecimentos do jogo: plantão começou / terminou */
  function ev(tipo) {
    if (!pode) return;
    if (tipo === 'plantao_inicio') comOS(function (o) { if (ativo()) o.User.addTags({ metade: '1', metade_ts: String(Math.floor(Date.now() / 1000)) }); });
    else if (tipo === 'plantao_fim') {
      comOS(function (o) { if (ativo()) o.User.addTags({ metade: '0' }); });
      ls('rpo_push_quer', '1');   // o convite aparece na próxima visita, sem atrapalhar o fim do plantão
    }
  }
  window.rpoPush = { oferta: oferta, ev: ev, hora: function () { if (ativo()) comOS(function (o) { var h = ls('rpo_hora'); o.User.addTags({ hora: h ? String(parseInt(h, 10)) : '12' }); }); } };
})();
