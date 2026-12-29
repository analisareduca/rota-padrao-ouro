/* Medição simples das páginas (29/dez/2026): visita e toque nos botões.
   Vai para a aba "Cliques" da planilha da Elo: data, página e botão. Não guarda nome, e-mail, telefone nem código de aparelho.
   Uso: <script src="/js/medir.js?v=1" data-p="nome-da-pagina" defer></script>. Com ?teste=1 no endereço, não conta. */
(function(){
var s=document.currentScript,P=(s&&s.getAttribute('data-p'))||'',q=new URLSearchParams(location.search);
if(!P||q.get('teste')||navigator.webdriver)return;
var API='https://script.google.com/macros/s/AKfycbwkbEDjWtOnrT55gYFAqnMmpivQeTH1z53q8yHrNMFq_eDzCZBUn5HJSxZLjSQpDp2bTg/exec',ja={};
function envia(t){if(ja[t])return;ja[t]=1;var c=JSON.stringify({acao:'rpc',fn:'registrarClique',args:[P,t]});
 try{if(navigator.sendBeacon&&navigator.sendBeacon(API,new Blob([c],{type:'text/plain;charset=UTF-8'})))return}catch(e){}
 try{fetch(API,{method:'POST',mode:'no-cors',body:c,keepalive:true})}catch(e){}}
/* só a origem do link (utm ou site de onde veio), nunca outros dados do endereço */
var o=[q.get('utm_source')||q.get('origem')||q.get('o'),q.get('utm_medium'),q.get('utm_campaign')||q.get('m')].filter(Boolean).join('/').replace(/[^\w\/.-]/g,'').slice(0,40);
if(!o){try{o=document.referrer?new URL(document.referrer).hostname:'direto'}catch(e){o='direto'}}
var v='medir.'+P,novo=true;try{novo=!sessionStorage.getItem(v);sessionStorage.setItem(v,'1')}catch(e){}
if(novo)envia('visita · '+o+' · '+(innerWidth<760?'celular':'computador'));
if(s.getAttribute('data-so')!=='visita')document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('a[href],button');if(!b)return;
 var t=(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,60);if(t)envia('clique: '+t)},true);
})();
