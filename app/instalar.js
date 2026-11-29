/* Rota Padrão Ouro · convite para instalar o app (na marca). Aparece no celular a partir da 2ª visita ou depois de 4 minutos jogando; "Agora não" esconde por 5 dias. */
(function () {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () { });
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua), android = /Android/.test(ua);
  var safari = ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|Instagram|FBAN|FBAV|Line|WhatsApp/.test(ua);
  var app = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  if (app) { ls('rpo_app', '1'); return; }
  if (!ios && !android) return;
  var hoje = new Date().toISOString().slice(0, 10);
  if (ls('rpo_vdia') !== hoje) { ls('rpo_vdia', hoje); ls('rpo_visitas', String((+ls('rpo_visitas') || 0) + 1)); }
  var adiado = +ls('rpo_adiado') || 0;
  if (Date.now() - adiado < 5 * 864e5) return;
  var pedido = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pedido = e; });
  var css = '#rpoApp{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;background:#FAF8F4;color:#0B0B0C;border:1px solid #E3CC97;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.35);padding:16px 16px 14px;font-family:Jost,"Helvetica Neue",Arial,sans-serif;transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.8,.2,1);max-width:460px;margin:0 auto}'
    + '#rpoApp.on{transform:none}#rpoApp .h{display:flex;gap:12px;align-items:center}#rpoApp img{width:54px;height:54px;border-radius:12px;flex:0 0 54px}'
    + '#rpoApp b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:21px;line-height:1.15}#rpoApp b em{color:#C4A157}'
    + '#rpoApp p{margin:2px 0 0;font-size:13.5px;line-height:1.4}#rpoApp .bt{display:block;width:100%;margin-top:12px;border:0;border-radius:8px;padding:12px;font:500 15.5px Jost,Arial,sans-serif;color:#0B0B0C;background:linear-gradient(180deg,#D0B06C,#C4A157 55%,#B38F46);cursor:pointer}'
    + '#rpoApp .no{display:block;width:100%;margin-top:6px;border:0;background:none;font:400 14px Jost,Arial,sans-serif;color:#0B0B0C;padding:6px;cursor:pointer}'
    + '#rpoApp ol{margin:10px 0 0;padding-left:20px;font-size:14px;line-height:1.55}#rpoApp ol span{display:inline-block;border:1px solid #E3CC97;border-radius:6px;padding:0 6px;margin:0 2px}';
  function mostra() {
    if (document.getElementById('rpoApp') || document.getElementById('rpoPush') || (!pedido && !safari)) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'rpoApp';
    d.innerHTML = '<div class="h"><img src="/app/icone-192.png" alt=""><div><b>Rota <em>Padrão Ouro</em></b><p>Instale o app e volte ao plantão com um toque, direto da tela do celular.</p></div></div>'
      + (pedido ? '<button class="bt" type="button">Instalar o app</button>' : '<ol><li>Toque em <span>Compartilhar</span> na barra do Safari.</li><li>Escolha <span>Adicionar à Tela de Início</span>.</li><li>Toque em <span>Adicionar</span>.</li></ol>')
      + '<button class="no" type="button">Agora não</button>';
    document.body.appendChild(d); requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    var fecha = function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 500); };
    d.querySelector('.no').onclick = function () { ls('rpo_adiado', String(Date.now())); fecha(); };
    var bt = d.querySelector('.bt');
    if (bt) bt.onclick = function () { pedido.prompt(); pedido.userChoice.then(function (r) { if (r && r.outcome === 'accepted') ls('rpo_app', '1'); else ls('rpo_adiado', String(Date.now())); fecha(); pedido = null; }); };
  }
  window.addEventListener('appinstalled', function () { ls('rpo_app', '1'); var d = document.getElementById('rpoApp'); if (d) d.remove(); });
  /* convite para instalar desligado a pedido da Luma (29/nov/2026): o app vai para as lojas depois */
  var CONVIDA = false, visitas = +ls('rpo_visitas') || 0;
  if (CONVIDA) setTimeout(mostra, visitas >= 2 ? 25000 : 240000);
})();
