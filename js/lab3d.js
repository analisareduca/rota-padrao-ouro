/* Salas em 3D com a luz já calculada (Rota Padrão Ouro). Mesma interface de dados do labportes.js.
   Se o aparelho for fraco ou o arquivo não chegar, o jogo continua com a sala anterior. */
(function(){
'use strict';
var T=window.THREE,R=null,BASE='/lab3d/',V='?v=1',K_LUZ=5,K_ENV=14,CH={},MOB=Math.min(innerWidth,innerHeight)<700,
 FRACO=/[?&#]sem3d/.test(location.href)||(navigator.deviceMemory||8)<=2||(function(){try{var c=document.createElement('canvas').getContext('webgl2');return !c}catch(e){return true}})(),
 LEVE=(navigator.deviceMemory||8)<=4,AN=4;
var P3=function(x,y,z){return new T.Vector3(x,z,-y)};
/* ---------- telas dos equipamentos ---------- */
function tela(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.flipY=false;t.anisotropy=AN;return{t:t,g:c.getContext('2d'),w:w,h:h,pinta:function(f){f(this.g,w,h);t.needsUpdate=true}}}
function F(g,p,s){g.font=p+' '+s+'px Jost'}
function fundo(g,w,h,tt,dr){g.fillStyle='#F7F6F1';g.fillRect(0,0,w,h);g.fillStyle='#E9DFC9';g.fillRect(0,0,w,h*.11);g.textBaseline='middle';g.textAlign='left';g.fillStyle='#1c1a17';F(g,500,h*.052);g.fillText(tt,w*.03,h*.057);if(dr){F(g,400,h*.042);g.textAlign='right';g.fillText(dr,w*.97,h*.057);g.textAlign='left'}}
function tabela(g,x,y,w,cab,L,lh,cols){F(g,500,lh*.42);g.fillStyle='#EFE7DA';g.fillRect(x,y,w,lh);g.fillStyle='#1c1a17';cab.forEach(function(c,i){g.fillText(c,x+12+cols[i]*w,y+lh/2)});F(g,400,lh*.42);L.forEach(function(r,k){var yy=y+lh*(k+1);if(k%2){g.fillStyle='#FBFAF6';g.fillRect(x,yy,w,lh)}g.strokeStyle='#E4DCCB';g.lineWidth=1.5;g.beginPath();g.moveTo(x,yy+lh);g.lineTo(x+w,yy+lh);g.stroke();r.forEach(function(c,i){g.fillStyle=c==='Repetir'||c==='Em revisão'?'#8A4B16':(c==='Liberado'||c==='Dentro'?'#2F6B4F':'#1c1a17');g.fillText(c,x+12+cols[i]*w,yy+lh/2)})})}
function curva(g,x,y,w,h,f,cor,n){n=n||90;g.beginPath();for(var i=0;i<=n;i++){var u=i/n,v=f(u);g[i?'lineTo':'moveTo'](x+u*w,y+h-v*h)}g.strokeStyle=cor;g.lineWidth=3;g.stroke()}
var gs=function(u,m,s){return Math.exp(-.5*Math.pow((u-m)/s,2))};
var PINT={
 SCR_LIS:[1100,620,function(g,w,h){fundo(g,w,h,'Resultados para liberar','Rotina da manhã');tabela(g,30,96,w-60,['Amostra','Exame','Resultado','Valor de referência','Situação'],[['0412','Creatinina','0,9 mg/dL','0,6 a 1,1','Liberado'],['0413','Glicose','92 mg/dL','70 a 99','Liberado'],['0414','Hemoglobina','13,2 g/dL','12,0 a 16,0','Liberado'],['0415','TSH','2,1 µUI/mL','0,4 a 4,3','Em análise'],['0416','Ureia','31 mg/dL','15 a 45','Liberado'],['0417','INR','1,02','0,90 a 1,20','Em análise']],70,[0,.12,.36,.56,.83])}],
 SCR_BQ:[1100,620,function(g,w,h){fundo(g,w,h,'Bioquímica · controle do dia','Nível 1');var x=70,y=130,W=w-140,H=330;[['+3 DP',0,'#B98A5A'],['+2 DP',1,'#C9B48A'],['média',3,'#1c1a17'],['-2 DP',5,'#C9B48A'],['-3 DP',6,'#B98A5A']].forEach(function(l){var yy=y+l[1]*H/6;g.strokeStyle=l[2];g.lineWidth=l[1]===3?2.5:1.5;g.beginPath();g.moveTo(x+70,yy);g.lineTo(x+W,yy);g.stroke();g.fillStyle='#1c1a17';F(g,400,22);g.fillText(l[0],x-14,yy)});
  var p=[.2,-.6,.5,.1,-.9,.7,-.2,.4,-1.1,.3,.8,-.4,.1,-.3,.6,-.7,.2,.5,-.1,.3];g.strokeStyle='#A98238';g.lineWidth=2.5;g.beginPath();p.forEach(function(v,i){g[i?'lineTo':'moveTo'](x+95+i*(W-110)/19,y+H/2-v*H/6)});g.stroke();g.fillStyle='#A98238';p.forEach(function(v,i){g.beginPath();g.arc(x+95+i*(W-110)/19,y+H/2-v*H/6,6,0,7);g.fill()});F(g,400,26);g.fillStyle='#1c1a17';g.fillText('Glicose · últimas 20 corridas · todas dentro de 2 DP',70,h-104);F(g,500,26);g.fillStyle='#2F6B4F';g.fillText('Controle aprovado',70,h-56)}],
 SCR_RT:[1100,620,function(g,w,h){fundo(g,w,h,'Recepção de amostras','Entrega das 7h');tabela(g,30,96,w-60,['Amostra','Tubo','Setor','Coleta','Chegada'],[['0418','Soro com gel','Bioquímica','06:42','07:05'],['0419','EDTA','Hematologia','06:42','07:05'],['0420','Citrato','Coagulação','06:48','07:05'],['0421','Soro com gel','Imunologia','06:50','07:05'],['0422','Urina','Uroanálise','06:55','07:05'],['0423','EDTA','Hematologia','06:58','07:05']],70,[0,.15,.4,.66,.83])}],
 SCR_HE:[640,480,function(g,w,h){fundo(g,w,h,'Hemograma','0414');F(g,400,25);[['Leucócitos','6,8','10³/µL'],['Hemácias','4,52','10⁶/µL'],['Hemoglobina','13,2','g/dL'],['Hematócrito','39,8','%'],['VCM','88,1','fL'],['Plaquetas','236','10³/µL']].forEach(function(r,i){var y=92+i*60;g.fillStyle='#1c1a17';g.fillText(r[0],22,y);F(g,500,28);g.fillText(r[1],176,y);F(g,400,20);g.fillText(r[2],248,y);F(g,400,25)});
  [['WBC',function(u){return .5*gs(u,.2,.05)+.12*gs(u,.36,.05)+.85*gs(u,.62,.12)}],['RBC',function(u){return .92*gs(u,.42,.07)}],['PLT',function(u){return .85*Math.pow(Math.max(0,u*6),1.4)*Math.exp(1.4*(1-u*6))*.9}]].forEach(function(c,i){var y=72+i*132;g.strokeStyle='#8b8577';g.lineWidth=1.5;g.beginPath();g.moveTo(350,y);g.lineTo(350,y+104);g.lineTo(620,y+104);g.stroke();curva(g,350,y+4,270,100,c[1],['#A98238','#8C3A34','#4C6E86'][i]);F(g,500,20);g.fillStyle='#1c1a17';g.fillText(c[0],572,y+12)})}],
 SCR_CO:[640,464,function(g,w,h){fundo(g,w,h,'Coagulação','Pronto');tabela(g,16,66,w-32,['Teste','Resultado','Referência'],[['TP','12,1 s','11,0 a 13,5'],['INR','1,02','0,90 a 1,20'],['TTPa','29,8 s','25,0 a 35,0']],46,[0,.3,.6]);g.strokeStyle='#8b8577';g.lineWidth=1.5;g.beginPath();g.moveTo(40,280);g.lineTo(40,430);g.lineTo(610,430);g.stroke();curva(g,40,284,570,140,function(u){return .06+.86/(1+Math.exp(-(u-.42)*26))},'#A98238')}],
 SCR_UR:[560,424,function(g,w,h){fundo(g,w,h,'Tiras de urina','0422');F(g,400,25);[['Densidade','1.020'],['pH','6,0'],['Proteínas','negativo'],['Glicose','negativo'],['Nitrito','negativo'],['Leucócitos','negativo']].forEach(function(r,i){var y=84+i*54;g.fillStyle='#1c1a17';g.fillText(r[0],30,y);F(g,500,26);g.fillText(r[1],300,y);F(g,400,25)})}],
 SCR_IM:[560,340,function(g,w,h){fundo(g,w,h,'Imunoensaio','Em andamento');tabela(g,14,48,w-28,['Amostra','Teste','Tempo'],[['0415','TSH','12 min'],['0421','T4 livre','15 min'],['0424','Ferritina','18 min'],['0425','Vitamina B12','21 min']],52,[0,.3,.68])}],
 SCR_CS:[480,360,function(g,w,h){fundo(g,w,h,'Coagulação','37,0 °C');F(g,400,28);[['Canal 1','TP','pronto'],['Canal 2','TP','pronto'],['Canal 3','TTPa','pronto'],['Canal 4','TTPa','pronto']].forEach(function(r,i){var y=92+i*62;g.fillStyle='#1c1a17';g.fillText(r[0],24,y);F(g,500,28);g.fillText(r[1],190,y);F(g,400,28);g.fillText(r[2],320,y)})}],
 SCR_BA:[256,92,function(g,w,h){g.fillStyle='#E8EFEA';g.fillRect(0,0,w,h);g.fillStyle='#1c1a17';g.textAlign='center';g.textBaseline='middle';F(g,500,56);g.fillText('37,0 °C',w/2,h/2)}],
 SCR_RA:[1340,754,function(g,w,h){fundo(g,w,h,'Agenda do dia','Valmira Diagnóstica')}],
 SCR_NB:[930,588,function(g,w,h){fundo(g,w,h,'Chamados','')}],
 SCR_TEL:[128,68,function(g,w,h){g.fillStyle='#d5e6dc';g.fillRect(0,0,w,h)}],
 SCR_AN:[512,308,function(g,w,h){fundo(g,w,h,'Hematologia','');F(g,400,30);g.fillText('Pronto para a próxima amostra',30,112)}],
 SCR_CF:[256,136,function(g,w,h){g.fillStyle='#E8EFEA';g.fillRect(0,0,w,h);g.fillStyle='#1c1a17';g.textAlign='center';g.textBaseline='middle';F(g,500,56);g.fillText('00:00',w/2,h/2)}],
 SCR_CE:[320,148,function(g,w,h){g.fillStyle='#E8EFEA';g.fillRect(0,0,w,h);g.fillStyle='#1c1a17';g.textAlign='center';g.textBaseline='middle';F(g,500,50);g.fillText('00:00 min',w/2,h*.36);F(g,400,30);g.fillText('20 °C · tampa aberta',w/2,h*.74);g.textAlign='left'}],
 SCR_GE:[256,86,function(g,w,h){g.fillStyle='#E8EFEA';g.fillRect(0,0,w,h);g.fillStyle='#1c1a17';g.textAlign='center';g.textBaseline='middle';F(g,500,52);g.fillText('4,6 °C',w/2,h/2)}],
 SCR_AG:[420,194,function(g,w,h){agua(g,w,h,'ok')}]
};
function agua(g,w,h,est,v){var al=est==='vazio',alta=est==='alta';g.fillStyle=al||alta?'#F6E3D3':'#E8EFEA';g.fillRect(0,0,w,h);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#1c1a17';F(g,400,26);g.fillText(al?'Bomba desligada':'Condutividade na saída',22,36);F(g,500,58);g.fillStyle=al||alta?'#8A3A16':'#1c1a17';g.fillText(al?'Reservatório 0%':(alta?(v||'2,4'):'0,06')+' µS/cm',22,100);F(g,400,24);g.fillStyle='#1c1a17';g.fillText(alta?'Acima do limite de 0,1 µS/cm':(al?'Desde 03:12':'25 °C'),22,160)}
/* ---------- materiais ---------- */
var MAPAS={granito:'granito.jpg',numeros:'numeros.jpg',grav_o4:'grav_o4.jpg',grav_o10:'grav_o10.jpg',grav_o40:'grav_o40.jpg',grav_o100:'grav_o100.jpg',pl_ass:'pl_ass.jpg',quadro:'quadro.jpg',pisoM:'madeira.jpg',piso:'piso.jpg',madeira:'madeira.jpg',rotulos:'rotulos.jpg',rotulosL:'rotulos2.jpg',hm:'hm.jpg',relogio:'relogio.jpg',EXT_cidade:'cidade.jpg'},EMIS={led_verde:2,led_teto:3,luzM:2.4,led_gel:2.2},texC={};
['pl_agua','pl_m1','pl_m2','pl_m3','pl_m4','pl_m5','pl_m6','av_0','av_1','av_2'].forEach(function(n){MAPAS[n]=n+'.jpg'});
var tl=new T.TextureLoader();
function img(f,rep,menor){return new Promise(function(ok,no){tl.load(BASE+f+V,function(t){var L=menor||4096;if(t.image.width>L){var c=document.createElement('canvas');c.width=c.height=L;c.getContext('2d').drawImage(t.image,0,0,L,L);t.image=c}t.flipY=false;t.encoding=T.sRGBEncoding;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=AN;t.needsUpdate=true;ok(t)},undefined,no)})}
function mapa(f){return texC[f]||(texC[f]=img(f,true))}
var CQ='\n gl_FragColor.rgb = mix( gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * ( 3.0 - 2.0 * gl_FragColor.rgb ), .42 ) * vec3( 1.0, .985, .945 );';
function acaba(s){s.fragmentShader=s.fragmentShader.replace('#include <tonemapping_fragment>','#include <tonemapping_fragment>'+CQ)}
function assada(m){var metal=m.metalness>.5;m.onBeforeCompile=function(s){
  var q=T.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getLightProbeIndirectIrradiance\([^;]*;/,'iblIrradiance += vec3(0.0);')
   .replace('radiance += getLightProbeIndirectRadiance(','float oc = clamp( dot( lightMapTexelToLinear( texture2D( lightMap, vUv2 ) ).rgb * lightMapIntensity, vec3( .33 ) ) * 1.5, .12, 1.0 );\n radiance += '+(metal?'.82':'oc')+' * getLightProbeIndirectRadiance(')
   .replace(/vec3 lightMapIrradiance = ([^;]*);/,'vec3 lightMapIrradiance = $1; lightMapIrradiance *= pow( clamp( dot( lightMapIrradiance, vec3( .333 ) ) / .85, .05, 4.0 ), .28 );');
  s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_maps>','irradiance = vec3(0.0); reflectedLight.directDiffuse = vec3(0.0); reflectedLight.directSpecular = vec3(0.0);\n'+q);acaba(s)};
 m.customProgramCacheKey=function(){return 'rpo-assada'+metal};return m}
function viva(m){m.onBeforeCompile=acaba;m.customProgramCacheKey=function(){return 'rpo-viva'};return m}
function ambiente(f){return new Promise(function(ok,no){var i=new Image();i.onload=function(){var c=document.createElement('canvas');c.width=i.width;c.height=i.height;var g=c.getContext('2d');g.drawImage(i,0,0);var d=g.getImageData(0,0,c.width,c.height).data,a=new Float32Array(c.width*c.height*3);
  for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){var s=(y*c.width+x)*4,o=((c.height-1-y)*c.width+x)*3;for(var k=0;k<3;k++)a[o+k]=Math.pow(d[s+k]/255,2.6)*K_ENV}
  ok({a:a,w:c.width,h:c.height})};i.onerror=no;i.src=BASE+f+V})}
function pmrem(e){var t=new T.DataTexture(e.a,e.w,e.h,T.RGBFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;var pm=new T.PMREMGenerator(R),x=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose();return x}
/* ---------- tubos: uma peça de cada, repetida em todas as posições ---------- */
var mm=function(c,r,x){return viva(new T.MeshStandardMaterial(Object.assign({color:new T.Color(c).convertSRGBToLinear(),roughness:r,metalness:0},x||{})))};
function torno(p,s){return new T.LatheGeometry(p.map(function(q){return new T.Vector2(q[0],q[1])}),s)}
function texEt(k){var c=document.createElement('canvas');c.width=192;c.height=320;var g=c.getContext('2d');g.fillStyle='#FDFCF8';g.fillRect(0,0,192,320);g.fillStyle='#17150f';var s=7+k*13;for(var y=23;y<296;){s=(s*73+41)%101;var h=[3,3,6,9][s%4],e=[3,4,6][(s>>2)%3];if(y+h>297)break;g.fillRect(59,y,104,h);y+=h+e}g.save();g.translate(33,297);g.rotate(-Math.PI/2);g.textBaseline='middle';g.font='500 23px Jost';g.fillText(String(1204+k*37).padStart(6,'0')+'   '+['SORO','EDTA'][k%2],0,0);g.restore();var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=AN;return t}
var COR={Y:'#E2B03A',R:'#5B3A86',A:'#3F86BE'};
function tubos(G,L,CAR){var C=new T.Matrix4().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),Ci=C.clone().invert(),S=LEVE?10:(MOB?12:18);
 var ao=function(g,a,b,h0,h1){var p=g.attributes.position,c=[];h0=h0||0;h1=h1||.075;for(var i=0;i<p.count;i++){var k=Math.max(0,Math.min(1,(p.getY(i)-h0)/(h1-h0))),f=a+(b-a)*k;c.push(f,f,f)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
 var r0=.0061,fd=function(h){return [[0,.0006],[.0030,.0014],[.0052,.0036],[r0,.0068],[r0,h]]},mv=function(c,r,e,x){return mm(c,r,Object.assign({vertexColors:true,envMapIntensity:e},x||{}))};
 var PC={sangue:[ao(torno(fd(.05).concat([[0,.0494]]),S),.55,1),mv('#5E0F14',.22,.5)],coag:[ao(torno(fd(.0262).concat([[0,.0262]]),S),.55,.9),mv('#4C0B10',.25,.5)],gel:[ao(torno([[0,.0262],[r0,.0262],[r0,.0316],[0,.0326]],S),.8,1),mv('#E7DFC9',.4,.5)],soro:[ao(torno([[0,.0327],[r0,.0317],[r0,.054],[0,.0532]],S),.85,1),mv('#DDB04A',.12,.6,{transparent:true,opacity:.86})],
  vidro:[torno([[0,0],[.0034,.0008],[.0058,.0034],[.0066,.0068],[.0066,.0765]],S),viva(new T.MeshStandardMaterial({color:0xeef6f8,roughness:.06,transparent:true,opacity:.27,envMapIntensity:1.6,depthWrite:false}))]};
 var tp=function(c){return [ao(torno([[0,0],[.0074,0],[.0087,.002],[.0086,.0165],[.0074,.0195],[.0046,.0195],[.0035,.0172],[0,.017]],S),.72,1,0,.012),mv(c,.42,.5)]};
 var inst=function(q,M,pai,y,ord){if(!M.length)return;var m=new T.InstancedMesh(q[0],q[1],M.length),z=new T.Matrix4();M.forEach(function(a,i){m.setMatrixAt(i,z.copy(a).multiply(new T.Matrix4().makeTranslation(0,y||0,0)))});m.renderOrder=ord||0;m.frustumCulled=false;pai.add(m)};
 [0,1].forEach(function(di){var pai=di?CAR:G;if(!pai)return;var X=L.filter(function(e){return e[0]===di}).map(function(e){var a=e[1];return{t:e[2],c:e[3],M:new T.Matrix4().set(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[10],a[11],0,0,0,1).premultiply(C).multiply(Ci)}}),mt=function(f){return X.filter(f).map(function(e){return e.M})};
  inst(PC.sangue,mt(function(e){return e.t}),pai);inst(PC.coag,mt(function(e){return !e.t}),pai);inst(PC.gel,mt(function(e){return !e.t}),pai);inst(PC.soro,mt(function(e){return !e.t}),pai,0,1);inst(PC.vidro,mt(function(){return 1}),pai,0,2);
  Object.keys(COR).forEach(function(c){inst(tp(COR[c]),mt(function(e){return e.c===c}),pai,.0695)});
  [0,1].forEach(function(k){var Y=mt(function(e){return e.t===k});if(!Y.length)return;var n=10,A=2.5,p=[],no=[],uv=[],ix=[],i,j;for(i=0;i<=n;i++)for(j=0;j<2;j++){var w=(i/n-.5)*A;p.push(Math.sin(w)*.0069,j?.0475:.0125,Math.cos(w)*.0069);no.push(Math.sin(w),0,Math.cos(w));uv.push(i/n,j)}for(i=0;i<n;i++){j=i*2;ix.push(j,j+2,j+1,j+1,j+2,j+3)}
   var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);ao(g,.72,1,.012,.045);inst([g,viva(new T.MeshStandardMaterial({map:texEt(k),roughness:.75,envMapIntensity:.6,vertexColors:true}))],Y,pai,0,3)})})}
/* ---------- carregar ---------- */
function script(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
/* a malha vai compactada; aparelho antigo, que não abre, busca a inteira */
function malha(nm){var pega=function(e){return fetch(BASE+nm+'.glb'+e+V).then(function(r){if(!r.ok)throw Error('sala '+r.status);return r.arrayBuffer()})};
 if(!window.DecompressionStream)return pega('');
 return pega('.gz').then(function(b){var h=new Uint8Array(b,0,2);return h[0]===31&&h[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}).catch(function(){return pega('')})}
function prepara(k){var c=CH[k];if(c)return c.p;if(FRACO||!SALAS[k])return Promise.resolve(false);c=CH[k]={ok:false};
 var nm=SALAS[k].arq,j=T.GLTFLoader?Promise.resolve():script('/js/GLTFLoader.js');
 c.p=j.then(function(){return Promise.all([malha(nm).then(function(b){return new Promise(function(ok,no){new T.GLTFLoader().parse(b,'',ok,no)})}),img(nm+'_A.jpg',false,LEVE?1024:(MOB?2048:4096)),img(nm+'_B.jpg',false,LEVE?1024:(MOB?2048:4096)),ambiente(nm+'_env.jpg'),fetch(BASE+nm+'_tubos.json'+V).then(function(r){return r.json()}),document.fonts?Promise.all([document.fonts.load('400 20px Jost'),document.fonts.load('500 20px Jost')]):0])}).then(function(a){
  c.g=a[0];c.la=a[1];c.lb=a[2];c.ev=a[3];c.tb=a[4];var ms={};c.g.scene.traverse(function(o){if(o.isMesh)ms[o.material.name]=1});return Promise.all(Object.keys(ms).filter(function(n){return MAPAS[n]}).map(function(n){return mapa(MAPAS[n]).then(function(t){c.tx=c.tx||{};c.tx[n]=t})}))}).then(function(){c.ok=true;return true}).catch(function(e){console.warn('sala 3D',k,e);c.falhou=true;return false});return c.p}
function pronto(k){return !!(CH[k]&&CH[k].ok)}
function cria(k,rend){R=rend;var c=CH[k],D=SALAS[k].dados(),G=c.g.scene,feito={},TL={},PC={},S=new T.Group();AN=Math.min(LEVE?2:8,R.capabilities.getMaxAnisotropy());
 G.traverse(function(o){var n=(o.name.match(/^(CAR|ARM|POS)$/)||[])[0];if(n)PC[n]=o});
 var L=[];G.traverse(function(o){if(o.isMesh)L.push(o)});
 L.forEach(function(o){var q='N';for(var p=o;p;p=p.parent){if(/^(CAR|ARM|POS)$/.test(p.name)){q='D';break}if(/^[ABG]$/.test(p.name)){q=p.name;break}}
  var s=o.material,n=s.name,id=q+n,m=feito[id];
  if(!m){
   if(n.indexOf('SCR_')===0){var f=PINT[n]||PINT.SCR_AN;TL[n]=tela(f[0],f[1]);TL[n].pinta(f[2]);m=new T.MeshBasicMaterial({map:TL[n].t,toneMapped:false})}
   else if(n==='EXT_cidade'){m=new T.MeshBasicMaterial();m.color.setScalar(1.75)}
   else if(n==='fume')m=viva(new T.MeshStandardMaterial({color:0x6d6668,roughness:.06,transparent:true,opacity:.34,envMapIntensity:1.1,side:T.DoubleSide,depthWrite:false}));
   else if(q==='G')m=viva(new T.MeshStandardMaterial({color:0xe6f2f4,roughness:.03,transparent:true,opacity:.13,envMapIntensity:1.3,side:T.DoubleSide,depthWrite:false}));
   else if(EMIS[n]){m=new T.MeshBasicMaterial({color:s.color.clone().multiplyScalar(EMIS[n])})}
   else if(n==='laminaV')m=viva(new T.MeshStandardMaterial({color:0xe8f3f3,roughness:.05,transparent:true,opacity:.32,envMapIntensity:1.2,depthWrite:false}));
   else if(q==='D'||q==='N')m=viva(new T.MeshStandardMaterial({color:s.color.clone().multiplyScalar(q==='D'&&s.metalness<.5?.8:.9),roughness:s.roughness,metalness:s.metalness,envMapIntensity:s.metalness>.5?1:.46,side:T.DoubleSide}));
   else{m=assada(new T.MeshStandardMaterial({color:s.color,roughness:s.roughness,metalness:s.metalness,lightMap:q==='A'?c.la:c.lb,lightMapIntensity:K_LUZ}));m.envMapIntensity=s.metalness>.5?1.05:.9}
   if(MAPAS[n]&&c.tx[n]){m.map=c.tx[n];if(!EMIS[n])m.color.setScalar(n==='EXT_cidade'?1.75:(q==='D'?.92:1))}
   if(/^(grav_|anel|lab_|rotulos|esfreg|SCR_|visor|numeros|av_)/.test(n)){m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-4}
   m.name=n;feito[id]=m}
  o.material=m;o.castShadow=o.receiveShadow=false});
 tubos(G,c.tb,PC.CAR);S.add(G);G.updateMatrixWorld(true);
 /* luz das pessoas: as salas já têm a delas */
 var h=new T.HemisphereLight(0xfff6ea,0x8c8172,.40),fl=new T.DirectionalLight(0xfff2e2,.30);fl.position.set(.7,1.6,2.4);S.add(h,fl);
 G.traverse(function(o){for(var p=o;p&&p!==G;p=p.parent)if(p===PC.CAR||p===PC.ARM||p===PC.POS)return;o.matrixAutoUpdate=false});
 D.nome=D.nome||'lab';D.G=S;D.real=true;D.bak=true;D.env=pmrem(c.ev);D.expo=.70;
 D.estadoRO=function(e,v){if(TL.SCR_AG)TL.SCR_AG.pinta(function(g,w,hh){agua(g,w,hh,e,v)})};
 D.telas=TL;D.pecas=PC;D.esteira=maquina(PC);D.sombras=sombras(S);
 D.mapa=D.mapa||minimapa(D);return D}
function minimapa(D){var k=40,c=document.createElement('canvas');c.width=Math.round(D.mw*k);c.height=Math.round(D.mh*k);var m=c.getContext('2d'),px=function(x){return(x-D.mx0)*k},pz=function(z){return(z-D.mz0)*k};m.fillStyle='#F1EDE4';m.fillRect(0,0,c.width,c.height);m.fillStyle='#CDC4B2';D.col.forEach(function(b){m.fillRect(px(b.x0),pz(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});m.fillStyle='#1C1A17';m.font='600 22px Jost, sans-serif';m.textAlign='center';m.textBaseline='middle';D.rotulos.forEach(function(t){m.save();m.translate(px(t[1]),pz(t[2]));if(t[3])m.rotate(t[3]);m.fillText(t[0],0,0);m.restore()});return c}
/* sombra de contato das pessoas */
var smb=null;function texS(){if(smb)return smb;var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),d=g.createRadialGradient(64,64,2,64,64,62);d.addColorStop(0,'rgba(40,36,30,.62)');d.addColorStop(.5,'rgba(40,36,30,.26)');d.addColorStop(1,'rgba(40,36,30,0)');g.fillStyle=d;g.fillRect(0,0,128,128);return smb=new T.CanvasTexture(c)}
function sombras(S){var P=[],w=new T.Vector3();return function(L){var i=0;L.forEach(function(r){if(!r||!r.visible||!r.userData.av)return;var g=P[i];if(!g){g=P[i]=new T.Group();[1.15,.36,.36].forEach(function(t,j){var m=new T.Mesh(new T.PlaneGeometry(t,t),new T.MeshBasicMaterial({map:texS(),transparent:true,depthWrite:false,opacity:j?.9:.75}));m.rotation.x=-Math.PI/2;m.position.y=j?.007:.004;g.add(m)});S.add(g)}g.visible=true;g.position.set(r.position.x,0,r.position.z);['L','R'].forEach(function(l,j){var b=r.userData.av.B['Bip01_'+l+'_Foot'];if(b){b.getWorldPosition(w);var m=g.children[j+1];m.position.x=w.x-r.position.x;m.position.z=w.z-r.position.z;m.material.opacity=Math.max(.15,Math.min(.95,1.05-(w.y-.08)*5))}});i++});for(;i<P.length;i++)P[i].visible=false}}
/* analisador de bioquímica: busca reagente e amostra, dispensa na cubeta e lava a agulha */
function maquina(P){if(!P.CAR||!P.ARM)return function(){};var G=Math.PI/180,sv=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},dif=function(a,b){var d=(a-b)%6.28319;if(d>Math.PI)d-=6.28319;if(d<-Math.PI)d+=6.28319;return d},
 TH={rea:-30.47*G,re2:-17.73*G,amo:-8.3*G,lav:8*G,ise:16*G,cub:45.6*G},FR=[0,-.1,7,-7,13,4,-4,21,-21,9,14,-14,17,23],fk=0,sl=5,A={car:0,arm:.14,y:0,t:0,i:0},py=P.ARM.position.y,pz=P.POS?P.POS.position.y:0,u0=null,
 rR=function(i){return(FR[i]<0?15.13:34.77)*G-(Math.round(Math.abs(FR[i]))+.5)*15*G},tR=function(i){return 8.9*G-i*15*G},
 C=[[.75,'g',function(){return rR(fk=(fk+1)%14)},'rea'],[.45,'d',.04],[.45,'s'],[.6,'a','cub'],[.35,'d',.022],[.35,'s'],[.5,'a','lav'],[.3,'d',.026],[.35,'s'],[.8,'g',function(){return tR(1+sl++%23)},'amo'],[.45,'d',.045],[.45,'s'],[.6,'a','cub'],[.35,'d',.022],[.35,'s'],[.45,'a','ise'],[.35,'d',.026],[.35,'s'],[.4,'a','lav'],[.3,'d',.026],[.4,'s']];
 return function(ta){var dt=u0==null?0:Math.max(0,Math.min(.1,ta-u0));u0=ta;var c=C[A.i];if(A.t===0){A.a0=A.arm;A.y0=A.y;A.c0=A.car;if(c[1]==='g')A.cd=A.car+dif(c[2](),A.car)}A.t=Math.min(c[0],A.t+dt+1e-6);var k=sv(A.t/c[0]);
  if(c[1]==='g'){A.car=A.c0+(A.cd-A.c0)*k;A.arm=A.a0+(TH[c[3]==='rea'&&FR[fk]<0?'re2':c[3]]-A.a0)*k}else if(c[1]==='a')A.arm=A.a0+(TH[c[2]]-A.a0)*k;else A.y=A.y0+((c[1]==='d'?-c[2]:0)-A.y0)*k;
  if(A.t>=c[0]){A.t=0;A.i=(A.i+1)%C.length}P.CAR.rotation.y=A.car;P.ARM.rotation.y=A.arm;P.ARM.position.y=py+A.y;if(P.POS)P.POS.position.y=pz+A.y}}
/* ---------- plantas (x, z do jogo; z = -y do cenário) ---------- */
var PI2=Math.PI/2;
var SALAS={
 E:{arq:'escritorio',dados:function(){return{nome:'escritorio',porte:'E',mx0:-2.3,mz0:-1.5,mw:4.6,mh:4.3,lim:[-2.06,2.06,-1.25,2.56],camLim:[-2.16,2.16,-1.35,2.68],fundo:'#E8ECEF',solPos:[-9,5.6,4],solAlvo:[0,0,0],
  col:[{x0:-2.3,x1:2.3,z0:-1.5,z1:-1.30},{x0:-.98,x1:.98,z0:-1.4,z1:-.52},{x0:-.36,x1:.24,z0:-.60,z1:.04},{x0:1.90,x1:2.3,z0:-.98,z1:.78,alto:1},{x0:-2.12,x1:-1.50,z0:-1.40,z1:-.78},{x0:-1.44,x1:-.96,z0:-1.3,z1:-1.06}],setor:{},eqcam:{},npc:[],rotulos:[['MESA',0,-.96,0],['MATERIAIS',2.08,-.1,PI2]]}}},
 P:{arq:'pequeno',dados:function(){return{porte:'P',lab:'Laboratório Vitta',mx0:-2.5,mz0:-2.3,mw:5,mh:6.2,lim:[-2.28,2.28,-1.5,3.68],camLim:[-2.28,2.28,-1.52,3.72],radEsc:15,fundo:'#D9DEE2',distP:2.35,altP:1.64,distC:2.35,altC:1.64,lookY:1.22,ahead:3,solPos:[-4,7,-9],solAlvo:[0,0,1],
  col:[{x0:-2.5,x1:2.5,z0:-2.3,z1:-1.63},{x0:-2.5,x1:-1.87,z0:-1.65,z1:1.66},{x0:1.87,x1:2.5,z0:-1.65,z1:1.66},{x0:1.80,x1:2.5,z0:1.76,z1:2.48},{x0:-2.5,x1:-1.85,z0:2.40,z1:3.48},{x0:-2.1,x1:-.42,z0:3.28,z1:3.9},{x0:1.94,x1:2.5,z0:2.72,z1:3.14},{x0:.2,x1:.9,z0:3.52,z1:3.9},{x0:-1.72,x1:-1.32,z0:.22,z1:.62},{x0:.85,x1:1.25,z0:-1.38,z1:-.98},{x0:1.32,x1:1.72,z0:-.40,z1:0}],
  setor:{bio:{n:'Bioquímica',x:-1.3,z:-.55},imu:{n:'Imunologia',x:-1.3,z:1.18},hem:{n:'Hematologia',x:.02,z:-1.05},coa:{n:'Coagulação',x:1.22,z:-.72},tri:{n:'Triagem',x:-1.15,z:-1.12},agua:{n:'Água reagente',obj:'Vá até o <b>sistema de água reagente</b>.',x:-.85,z:2.75}},
  eqcam:{bio:[[-.6,1.6,-.5],[-2.15,1.12,-.55]],imu:[[-.6,1.6,1.2],[-2.17,1.15,1.18]],hem:[[.02,1.6,-.6],[.02,1.2,-1.94]],coa:[[.8,1.55,-.6],[2.17,1.0,-.55]],tri:[[-1.1,1.62,-.8],[-1.2,.98,-1.86]],agua:[[-.9,1.6,2.4],[-.92,1.35,3.8]],tubos:[[-1.1,1.62,-.8],[-1.2,.98,-1.86]]},
  npc:[{x:1.42,z:.62,r:PI2,p:{uaL:-.7,uaR:-.75,faL:-1,faR:-.95,sp:.1,hd:.25,mov:'R'}},{x:-.62,z:-1.22,r:Math.PI,p:{uaL:-.85,uaR:-.8,faL:-.9,faR:-.8,sp:.2,hd:.3,mov:'L'}}],ini:{x:.6,z:2.6},
  rotulos:[['BIOQ.',-2.18,-.55,-PI2],['IMUNO',-2.18,1.1,-PI2],['HEMATO',.02,-1.96,0],['COAG.',2.18,-.55,PI2],['ÁGUA',-1.3,3.6,0]],
  tour:[[[1.75,1.85,3.3],[-.7,.95,-1.2],'Uma sala só, com equipamentos de bancada e sem esteira. O que o Vitta não faz vai para o laboratório de apoio.'],[[-.75,1.62,.45],[-2.3,1.05,-.5],'Bioquímica de bancada, o computador do sistema e um imunoensaio compacto.'],[[.7,1.62,.15],[2.3,1.08,-.55],'Coagulação semiautomática, com banho-maria e pipetas, e a centrífuga ao lado.'],[[.2,1.62,1.3],[-1.0,1.15,3.9],'Água reagente produzida no próprio laboratório. A condutividade é conferida todos os dias.']]}}},
 M:{arq:'medio',dados:function(){return{porte:'M',lab:'Lab Express 24h',mx0:-3.2,mz0:-2.6,mw:6.4,mh:7.6,lim:[-2.98,2.98,-1.72,4.72],camLim:[-2.95,2.95,-1.8,4.8],radEsc:15,fundo:'#D9DEE2',distP:2.45,altP:1.66,distC:2.45,altC:1.66,lookY:1.24,ahead:3,solPos:[-4,7,-9],solAlvo:[0,0,1],
  col:[{x0:-3.2,x1:3.2,z0:-2.6,z1:-1.93},{x0:2.58,x1:3.2,z0:-1.95,z1:.97},{x0:-3.2,x1:-2.36,z0:-1.19,z1:.09},{x0:-3.2,x1:-2.45,z0:.12,z1:.90},{x0:-3.2,x1:-2.36,z0:.90,z1:2.32},{x0:-3.2,x1:-2.55,z0:3.05,z1:4.75},{x0:-.57,x1:.57,z0:-.68,z1:1.58},{x0:2.50,x1:3.2,z0:1.2,z1:2.72},{x0:2.60,x1:3.2,z0:2.96,z1:4.32},{x0:2.38,x1:3.2,z0:4.5,z1:5},{x0:-1.5,x1:-.8,z0:4.38,z1:5},{x0:.52,x1:.92,z0:4.6,z1:5},{x0:-3.12,x1:-1.8,z0:4.55,z1:5},{x0:-.45,x1:-.05,z0:-1.62,z1:-1.22},{x0:1.52,x1:1.92,z0:-1.64,z1:-1.24},{x0:.73,x1:1.13,z0:-.3,z1:.1},{x0:-2.13,x1:-1.73,z0:.32,z1:.72}],
  setor:{bio:{n:'Bioquímica',x:-1.72,z:-.55},imu:{n:'Imunologia',x:-1.62,z:1.62},hem:{n:'Hematologia',x:-1.5,z:-1.35},coa:{n:'Coagulação',x:.95,z:-1.32},tri:{n:'Triagem',x:-1.02,z:.62},agua:{n:'Água reagente',x:-1.8,z:3.55}},
  eqcam:{bio:[[-1.4,1.65,-.4],[-2.85,1.02,-.55]],imu:[[-1.4,1.62,1.7],[-2.75,1.05,1.62]],hem:[[-1.45,1.62,-1.2],[-1.55,1.28,-2.3]],coa:[[.95,1.6,-1.2],[.86,1.18,-2.3]],tri:[[-1.1,1.65,.5],[-.25,.95,.2]],agua:[[-1.7,1.6,3.5],[-3.15,1.35,3.5]],tubos:[[-1.1,1.65,.5],[-.25,.95,.2]]},
  npc:[{x:2.12,z:-.95,r:PI2,p:{uaL:-.7,uaR:-.75,faL:-1,faR:-.95,sp:.1,hd:.25,mov:'R'}},{x:1.02,z:.52,r:-PI2,p:{uaL:-.85,uaR:-.8,faL:-.9,faR:-.8,sp:.2,hd:.3,mov:'L'}},{x:-2.0,z:1.35,r:-PI2,p:{uaR:-1.2,faR:-.45,uaL:0,faL:-.15,sp:.02,hd:-.05,mov:'R'}},{x:2.05,z:3.62,r:PI2,p:{uaL:-.65,uaR:-.8,faL:-1.05,faR:-.9,sp:.12,hd:.28,mov:'L'}}],ini:{x:1.5,z:3.9},
  rotulos:[['BIOQ.',-2.78,-.55,-PI2],['IMUNO',-2.78,1.62,-PI2],['ÁGUA',-2.86,3.9,-PI2],['HEMATO',-1.55,-2.26,0],['COAG.',.82,-2.26,0],['TRIAGEM',0,.45,-PI2]],
  tour:[[[2.3,1.85,4.6],[-.6,1.0,-1.2],'Rotina 24 horas, 6 postos de coleta e um pronto atendimento. Equipamentos de chão, independentes, ainda sem esteira.'],[[-1.15,1.68,-.2],[-3.0,1.0,-.9],'Bioquímica de chão com eletrólitos integrados e, ao lado, o imunoensaio por quimioluminescência.'],[[-.75,1.65,-.95],[-1.7,1.15,-2.5],'Hematologia de 5 partes com carregador automático, homogeneizador de tubos e leitora de tiras de urina.'],[[1.35,1.7,-.4],[2.95,1.05,-1.1],'Centrífuga refrigerada para separar o soro. A bancada central recebe e separa as amostras dos postos de coleta.']]}}}
};
window.LAB3D={prepara:prepara,pronto:pronto,cria:cria,tem:function(k){return !FRACO&&!!SALAS[k]},SALAS:SALAS,_:CH};
})();
