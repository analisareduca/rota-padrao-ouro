/* Setor de assessoria científica e atendimento ao cliente da Aurivia Diagnósticos, empresa de IVD (Rota Padrão Ouro):
   a porta do setor no corredor da empresa e, lá dentro, a mesa de quem faz a assessoria, com notebook,
   monitor, telefone, colegas, painel de chamados, janelas para a cidade, estante de kits e bancada de treinamento. */
window.ESCRITORIO=function(THREE,R){
'use strict';
var S=new THREE.Group();
var ANI=Math.min(8,R.capabilities.getMaxAnisotropy());
/* ---------- utilidades (as mesmas do laboratório) ---------- */
function lumC(c){var r=parseInt(c.substr(1,2),16)/255,g=parseInt(c.substr(3,2),16)/255,b=parseInt(c.substr(5,2),16)/255;return .2126*r+.7152*g+.0722*b}function claro(c){if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;var u=c.toUpperCase();if(u==='#6D1717')return c;if(u==='#1C1A17')return '#C4A157';if(lumC(c)<.2)return '#a7aeb4';return c}function convCor(c){if(typeof c!=='string')return c;var m,r,g,b,a=1,s=c.trim();if(s[0]==='#'){if(s.length===4){r=parseInt(s[1]+s[1],16);g=parseInt(s[2]+s[2],16);b=parseInt(s[3]+s[3],16)}else if(s.length>=7){r=parseInt(s.substr(1,2),16);g=parseInt(s.substr(3,2),16);b=parseInt(s.substr(5,2),16)}else return c}else if((m=s.match(/^rgba?\(([^)]+)\)/))){var v=m[1].split(',').map(parseFloat);r=v[0];g=v[1];b=v[2];if(v.length>3)a=v[3]}else return c;var o=invPx(r,g,b);return 'rgba('+o[0]+','+o[1]+','+o[2]+','+a+')'}function invPx(R,G,B){var r=R/255,g=G/255,b=B/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,h=0;if(mx!==mn){var dd=mx-mn;s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?((g-b)/dd+(g<b?6:0)):mx===g?((b-r)/dd+2):((r-g)/dd+4);h/=6}var L=s>.45&&l>.3&&l<.7?l:Math.min(.97,Math.max(.12,1-l*.92));if(s===0){var w=Math.round(L*255);return [w,w,w]}var q=L<.5?L*(1+s):L+s-L*s,pp=2*L-q;function f(tt){if(tt<0)tt+=1;if(tt>1)tt-=1;return tt<1/6?pp+(q-pp)*6*tt:tt<.5?q:tt<2/3?pp+(q-pp)*(2/3-tt)*6:pp}return [Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)]}function ctxClaro(x){if(x._claro)return;x._claro=1;['fillStyle','strokeStyle','shadowColor'].forEach(function(k){var d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,k);Object.defineProperty(x,k,{get:function(){return d.get.call(x)},set:function(v){d.set.call(x,convCor(v))},configurable:true})});var cg=x.createLinearGradient.bind(x),cr=x.createRadialGradient.bind(x);function wrapG(gr){var ad=gr.addColorStop.bind(gr);gr.addColorStop=function(o,c){ad(o,convCor(c))};return gr}x.createLinearGradient=function(){return wrapG(cg.apply(null,arguments))};x.createRadialGradient=function(){return wrapG(cr.apply(null,arguments))}}
function claroTela(t){try{var cvs=t&&t.image;if(!cvs||!cvs.getContext||cvs._claro)return;cvs._claro=1;var x=cvs.getContext('2d');var d=x.getImageData(0,0,cvs.width,cvs.height),p=d.data,sm=0,nn=0;for(var j=0;j<p.length;j+=64){sm+=(p[j]+p[j+1]+p[j+2])/765;nn++}if(nn&&sm/nn>.55)return;ctxClaro(x);for(var i=0;i<p.length;i+=4){var r=p[i]/255,g=p[i+1]/255,b=p[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,h=0;if(mx!==mn){var dd=mx-mn;s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?((g-b)/dd+(g<b?6:0)):mx===g?((b-r)/dd+2):((r-g)/dd+4);h/=6}var L=s>.45&&l>.3&&l<.7?l:Math.min(.97,Math.max(.12,1-l*.92));var q=L<.5?L*(1+s):L+s-L*s,pp=2*L-q;function f(tt){if(tt<0)tt+=1;if(tt>1)tt-=1;return tt<1/6?pp+(q-pp)*6*tt:tt<.5?q:tt<2/3?pp+(q-pp)*(2/3-tt)*6:pp}if(s===0){p[i]=p[i+1]=p[i+2]=L*255}else{p[i]=f(h+1/3)*255;p[i+1]=f(h)*255;p[i+2]=f(h-1/3)*255}}x.putImageData(d,0,0);t.needsUpdate=true}catch(e){}}
function M(c,r,m,x){c=claro(c);var a=new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:m||0,envMapIntensity:m>.5?1.15:.42});if(x)for(var k in x)a[k]=x[k];return a}
function add(me,x,y,z,p,sh){me.position.set(x,y,z);me.castShadow=sh!==false;me.receiveShadow=true;(p||S).add(me);return me}
function RB(w,h,d,r,m,x,y,z,p){return add(new THREE.Mesh(new THREE.RoundedBoxGeometry(w,h,d,3,r),m),x,y,z,p)}
function BX(w,h,d,m,x,y,z,p){return add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,p)}
function CY(rt,rb,h,m,x,y,z,p,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),m),x,y,z,p)}
function PL(w,h,m,x,y,z,ry,p){var me=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);me.position.set(x,y,z);me.rotation.y=ry||0;me.receiveShadow=true;(p||S).add(me);return me}
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');f(g,w,h);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;return t}
function TELA(t){claroTela(t);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function linhas(g,t,max){var ws=String(t).split(' '),L=[],l='';ws.forEach(function(w){var t2=l?l+' '+w:w;if(g.measureText(t2).width>max&&l){L.push(l);l=w}else l=t2});if(l)L.push(l);return L}
var rnd=(function(s){return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})(13);

/* ---------- cores da marca nas telas ---------- */
var PQ='#1C1A17',K='#0B0B0C',OW='#FAF8F4',MF='#EFE7DA',G='#C4A157';

/* ---------- texturas ---------- */
var texPiso=cv(1024,1024,function(g,w,h){var tons=['#CDB797','#D3BE9F','#C7B08F','#D8C4A6','#CAB392'];
 for(var r=0;r<8;r++){var y=r*128,off=(r%2)*256+rnd()*200;for(var x=-off;x<w;x+=512){g.fillStyle=tons[Math.floor(rnd()*tons.length)];g.fillRect(x,y,512,128);
   g.strokeStyle='rgba(120,96,66,.16)';g.lineWidth=1.4;for(var k=0;k<7;k++){var yy=y+10+rnd()*108;g.beginPath();g.moveTo(x,yy);g.bezierCurveTo(x+170,yy+(rnd()-.5)*10,x+340,yy+(rnd()-.5)*10,x+512,yy+(rnd()-.5)*6);g.stroke()}
   g.fillStyle='rgba(90,70,48,.35)';g.fillRect(x,y,2,128)}
  g.fillStyle='rgba(90,70,48,.35)';g.fillRect(0,y,w,2)}});
texPiso.wrapS=texPiso.wrapT=THREE.RepeatWrapping;
var texCidade=cv(1024,512,function(g,w,h){var s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#A9C6DF');s.addColorStop(.62,'#DCE7EE');s.addColorStop(1,'#EEF1F2');g.fillStyle=s;g.fillRect(0,0,w,h);
 for(var i=0;i<34;i++){var bw=30+rnd()*70,bh=60+rnd()*200,bx=rnd()*w;g.fillStyle='rgba(168,182,194,.75)';g.fillRect(bx,h-bh-40,bw,bh+40)}
 for(i=0;i<16;i++){var cw=60+rnd()*120,ch=150+rnd()*260,cx=rnd()*w,base=h-ch;g.fillStyle=['#C9D2D8','#B7C3CC','#D6D6D0','#C2BBAE'][i%4];g.fillRect(cx,base,cw,ch);
  g.fillStyle='rgba(70,90,108,.42)';for(var yy=base+14;yy<h-10;yy+=22)for(var xx=cx+8;xx<cx+cw-12;xx+=16)g.fillRect(xx,yy,9,12);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(cx,base,cw*.18,ch)}
 g.fillStyle='rgba(238,241,242,.35)';g.fillRect(0,0,w,h)});
var texTeclado=cv(512,360,function(g,w,h){g.fillStyle='#C9CDD1';g.fillRect(0,0,w,h);g.fillStyle='#2A2D31';for(var r=0;r<5;r++)for(var c=0;c<14;c++){rr(g,22+c*33,26+r*40,28,30,4);g.fill()}
 rr(g,150,232,212,30,4);g.fill();g.fillStyle='#B9BEC3';rr(g,170,275,172,78,8);g.fill()});
var texQuadro=cv(1024,576,function(g,w,h){g.fillStyle='#FBFBF9';g.fillRect(0,0,w,h);g.fillStyle='#2A2D31';g.font='italic 500 44px Jost';g.fillText('Visitas da semana',48,82);
 g.font='italic 400 36px Jost';['ter · Laboratório Vitta','qui · Lab Express 24h','sex · Treinamento de CQ, 14h'].forEach(function(t,i){g.fillText(t,64,150+i*58)});
 g.strokeStyle='#2A2D31';g.lineWidth=3;g.beginPath();g.moveTo(48,100);g.lineTo(420,104);g.stroke();
 g.font='italic 500 40px Jost';g.fillStyle='#2A2D31';g.fillText('Meta: resolver no 1º contato',48,400);g.strokeStyle='#C4A157';g.beginPath();g.moveTo(48,418);g.lineTo(600,424);g.stroke();
 g.fillStyle='#2A2D31';g.font='italic 400 32px Jost';g.fillText('investigar antes de trocar o kit',64,470);g.fillText('pedir os controles e o lote',64,512)});
var texPainel=cv(1024,576,function(g,w,h){g.fillStyle=OW;g.fillRect(0,0,w,h);g.fillStyle=PQ;g.fillRect(0,0,w,70);g.fillStyle=OW;g.font='500 30px Jost';g.textBaseline='middle';g.fillText('Painel da assessoria científica',32,36);g.fillStyle=G;g.fillRect(0,68,w,3);
 var kp=[['23','chamados hoje'],['78%','resolvidos no 1º contato'],['26 min','tempo médio'],['4','visitas na semana']];
 kp.forEach(function(k,i){var x=28+i*246;g.fillStyle='#fff';rr(g,x,96,228,140,14);g.fill();g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke();g.fillStyle=PQ;g.font='600 56px "Cormorant Garamond"';g.fillText(k[0],x+20,150);g.fillStyle=K;g.font='400 21px Jost';g.fillText(k[1],x+20,206)});
 g.fillStyle=K;g.font='500 22px Jost';g.fillText('Em atendimento',32,280);
 [['Laboratório Vitta','Controle e calibração',.7],['Lab Express 24h','Pré-analítico',.45],['Hospital Central','Interferências',.3]].forEach(function(r,i){var y=320+i*74;g.fillStyle='#fff';rr(g,28,y,968,60,10);g.fill();g.fillStyle=K;g.font='500 22px Jost';g.fillText(r[0],48,y+30);g.font='400 20px Jost';g.fillStyle='#4A4A46';g.fillText(r[1],330,y+30);
  g.fillStyle=MF;rr(g,640,y+22,320,16,8);g.fill();g.fillStyle=G;rr(g,640,y+22,320*r[2],16,8);g.fill()})});
var texBase=cv(768,480,function(g,w,h){g.fillStyle=OW;g.fillRect(0,0,w,h);g.fillStyle=PQ;g.fillRect(0,0,w,54);g.fillStyle=OW;g.font='500 24px Jost';g.textBaseline='middle';g.fillText('Base de conhecimento',24,28);g.fillStyle=G;g.fillRect(0,52,w,3);
 ['Bulas e estabilidade a bordo','POP · controle de qualidade','Interferências: hemólise, lipemia, icterícia','Calibração por troca de lote','Comunicados técnicos do fabricante'].forEach(function(t,i){var y=92+i*72;g.fillStyle='#fff';rr(g,20,y-26,w-40,56,10);g.fill();g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke();g.fillStyle=K;g.font='400 22px Jost';g.fillText(t,44,y+2);g.fillStyle=G;g.fillRect(w-70,y-2,22,4)})});
var texKit=cv(256,160,function(g,w,h){g.fillStyle='#FBFBF8';g.fillRect(0,0,w,h);g.fillStyle='#2F4858';g.fillRect(0,0,w,34);g.fillStyle='#9AA1A8';g.fillRect(18,60,150,10);g.fillRect(18,84,110,8);g.fillRect(18,104,130,8)});
var texPasta=cv(128,256,function(g,w,h){g.fillStyle='#F2F0EB';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(24,40,80,70);g.fillStyle='#8A8F94';g.fillRect(34,60,60,6);g.fillRect(34,76,44,6);g.strokeStyle='#C9C6BF';g.lineWidth=3;g.beginPath();g.arc(64,214,14,0,7);g.stroke()});

/* ---------- materiais ---------- */
var parede=M('#ECE8E1',.92),paredeB=M('#E4DFD6',.9),teto=M('#F6F5F2',.95),branco=M('#F6F5F1',.5),madeira=M('#C9B08C',.55),
 tampo=M('#F3F1EC',.42),metal=M('#4E555C',.45,.55),metalC=M('#B9BEC3',.35,.8),preto=M('#1F2327',.42,.15),tecido=M('#3C4249',.9),tecido2=M('#6E6A63',.9),
 aluNote=M('#BFC4C9',.32,.85),verde=M('#4F6B45',.75),verde2=M('#6E8B5A',.75),vaso=M('#E9E4DC',.55),vasoE=M('#3B3F44',.6),vidroFr=new THREE.MeshStandardMaterial({color:'#dfe9ef',roughness:.05,transparent:true,opacity:.18,depthWrite:false});

/* ---------- sala ---------- */
var Xa=-4.2,Xb=4.2,Za=-5.0,Zb=3.4,HT=2.9;
texPiso.repeat.set((Xb-Xa)/3.2,(Zb-Za)/3.2);
var piso=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M('#ffffff',.3,0,{map:texPiso,envMapIntensity:.7}));piso.rotation.x=-Math.PI/2;piso.position.set(0,0,(Za+Zb)/2);piso.receiveShadow=true;S.add(piso);
PL(Zb-Za,HT,parede,Xa,HT/2,(Za+Zb)/2,Math.PI/2);PL(Zb-Za,HT,parede,Xb,HT/2,(Za+Zb)/2,-Math.PI/2);/* parede do fundo com a porta do setor (x -3,3 a -2,3) */
BX(0.9,HT,.12,parede,-3.75,HT/2,Zb+.06);BX(6.5,HT,.12,parede,0.95,HT/2,Zb+.06);BX(1.0,HT-2.2,.12,parede,-2.8,(HT+2.2)/2,Zb+.06);
var tt=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),teto);tt.rotation.x=Math.PI/2;tt.position.set(0,HT,(Za+Zb)/2);S.add(tt);
var led=new THREE.MeshBasicMaterial({color:'#ffffff'});
for(var lz=-3.8;lz<=2.4;lz+=2.0)[-2.4,0,2.4].forEach(function(lx){var p=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.3),led);p.rotation.x=Math.PI/2;p.position.set(lx,HT-.008,lz);S.add(p);BX(1.26,.014,.36,M('#E2E4E6',.5),lx,HT-.004,lz).castShadow=false});
[[Xa+.01,Math.PI/2],[Xb-.01,-Math.PI/2]].forEach(function(w){BX(.02,.1,Zb-Za,M('#CFC9BF',.6),w[0],.05,(Za+Zb)/2).castShadow=false});


/* ---------- corredor da empresa, a porta e a placa do setor ---------- */
(function(){var z0=Zb+.12,z1=Zb+3.8,cx=0,w=Xb-Xa;
 var pc=new THREE.Mesh(new THREE.PlaneGeometry(w,z1-z0),M('#D9DCDD',.38,0,{envMapIntensity:.4}));pc.rotation.x=-Math.PI/2;pc.position.set(cx,0,(z0+z1)/2);pc.receiveShadow=true;S.add(pc);
 var tc=new THREE.Mesh(new THREE.PlaneGeometry(w,z1-z0),teto);tc.rotation.x=Math.PI/2;tc.position.set(cx,HT,(z0+z1)/2);S.add(tc);
 BX(w,HT,.12,paredeB,cx,HT/2,z1+.06);BX(.12,HT,z1-z0,paredeB,Xa-.06,HT/2,(z0+z1)/2);BX(.12,HT,z1-z0,paredeB,Xb+.06,HT/2,(z0+z1)/2);
 [-2.6,1.2].forEach(function(lx){var q=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.3),new THREE.MeshBasicMaterial({color:'#ffffff'}));q.rotation.x=Math.PI/2;q.position.set(lx,HT-.008,(z0+z1)/2);S.add(q)});
 BX(w,.1,.02,M('#CFC9BF',.6),cx,.05,z1-.01).castShadow=false;
 /* batentes e a porta de vidro aberta para dentro */
 var al=M('#B9BEC3',.35,.8);BX(.06,2.2,.16,al,-3.3,1.1,Zb+.06);BX(.06,2.2,.16,al,-2.3,1.1,Zb+.06);BX(1.06,.06,.16,al,-2.8,2.2,Zb+.06);
 var fol=new THREE.Group();fol.position.set(-3.27,0,Zb-.02);fol.rotation.y=-1.25;S.add(fol);
 var vf=new THREE.Mesh(new THREE.PlaneGeometry(.94,2.14),vidroFr);vf.position.set(.47,1.08,0);fol.add(vf);[0,.94].forEach(function(x){var b=new THREE.Mesh(new THREE.BoxGeometry(.04,2.14,.04),al);b.position.set(x,1.08,0);fol.add(b)});
 var pux=new THREE.Mesh(new THREE.BoxGeometry(.03,.5,.05),al);pux.position.set(.85,1.05,.04);fol.add(pux);
 /* placa do setor, sobre a porta, do lado do corredor */
 var tp=cv(1024,256,function(g,w,h){g.fillStyle=PQ;g.fillRect(0,0,w,h);g.fillStyle=G;g.fillRect(0,h-7,w,7);g.textAlign='center';g.textBaseline='middle';
  function lin(t,y,fs){g.font='500 '+fs+'px Jost';try{g.letterSpacing='6px'}catch(e){}g.fillStyle=OW;g.fillText(t,w/2,y);try{g.letterSpacing='0px'}catch(e){}}
  lin('SETOR DE ASSESSORIA CIENTÍFICA',h*.36,52);lin('E ATENDIMENTO AO CLIENTE',h*.68,44)});
 BX(1.62,.42,.03,preto,-2.8,2.56,Zb+.135);PL(1.6,.4,new THREE.MeshStandardMaterial({map:tp,roughness:.5,emissive:'#ffffff',emissiveMap:tp,emissiveIntensity:.2}),-2.8,2.56,Zb+.152,0).castShadow=false;
 /* nome da empresa na parede em frente à porta */
 var te=cv(1024,300,function(g,w,h){g.fillStyle=PQ;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=OW;g.font='600 96px "Cormorant Garamond"';g.fillText('Aurivia Diagnósticos',w/2,h*.42);
  g.fillStyle=G;g.fillRect(w/2-90,h*.66,180,4);try{g.letterSpacing='8px'}catch(e){}g.font='500 30px Jost';g.fillStyle=MF;g.fillText('DIAGNÓSTICO IN VITRO',w/2,h*.82)});
 BX(2.42,.74,.03,preto,-0.2,1.75,z1-.02);PL(2.4,.72,new THREE.MeshStandardMaterial({map:te,roughness:.5,emissive:'#ffffff',emissiveMap:te,emissiveIntensity:.15}),-0.2,1.75,z1-.04,Math.PI).castShadow=false;
 planta(2.6,z1-.4,.9,false);planta(-4.0+.35,z1-.35,.8,true)})();

/* ---------- parede das janelas: a cidade lá fora e o painel no meio ---------- */
(function(){var z=Za,y0=.78,y1=2.62;
 BX(Xb-Xa,y0,.12,paredeB,0,y0/2,z+.06);BX(Xb-Xa,HT-y1,.12,paredeB,0,(HT+y1)/2,z+.06);BX(1.9,y1-y0,.12,paredeB,0,(y0+y1)/2,z+.06);
 [[-4.2,-.95],[.95,4.2]].forEach(function(j,ji){var w=j[1]-j[0],cx=(j[0]+j[1])/2;var t=texCidade.clone();t.needsUpdate=true;t.repeat.set(w/8.4,1);t.offset.set(ji?.55:0,0);
  PL(w,y1-y0,new THREE.MeshBasicMaterial({map:t}),cx,(y0+y1)/2,z-.25,0).castShadow=false;
  BX(w,.06,.08,branco,cx,y1,z+.1);BX(w,.05,.26,branco,cx,y0,z+.16);
  for(var x=j[0];x<=j[1]+.01;x+=w/3)BX(.05,y1-y0,.08,branco,x,(y0+y1)/2,z+.1);
  var pv=PL(w,y1-y0,vidroFr,cx,(y0+y1)/2,z+.09,0);pv.castShadow=false;
  /* persianas de rolo, meio baixadas */
  var cort=BX(w-.04,.42,.012,M('#E9E3D8',.95),cx,y1-.24,z+.15);cort.castShadow=false;BX(w,.07,.07,M('#DEDAD3',.6),cx,y1+.02,z+.16).castShadow=false});
 /* painel de chamados */
 BX(1.66,.96,.05,preto,0,1.72,z+.15);PL(1.58,.89,TELA(texPainel),0,1.72,z+.177,0).castShadow=false})();

/* ---------- mesas, cadeiras, telas ---------- */
function mesa(x,z,ry,cor){var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;S.add(g);
 RB(1.42,.035,.74,.008,cor||tampo,0,.74,0,g);[-.66,.66].forEach(function(dx){BX(.05,.72,.06,metal,dx,.36,-.3,g);BX(.05,.72,.06,metal,dx,.36,.3,g);BX(.05,.05,.62,metal,dx,.03,0,g);BX(.05,.04,.62,metal,dx,.7,0,g)});
 BX(1.3,.3,.02,M('#D8D4CC',.8),0,.5,-.33,g);return g}
function cadeira(x,z,ry,mat){var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;S.add(g);var m=mat||tecido;
 RB(.5,.08,.48,.03,m,0,.48,0,g);RB(.46,.56,.07,.03,m,0,.83,.24,g);BX(.04,.3,.04,metal,0,.66,.22,g);CY(.025,.025,.36,metalC,0,.27,0,g);
 for(var k=0;k<5;k++){var a=k/5*Math.PI*2,b=BX(.3,.03,.04,preto,Math.cos(a)*.14,.06,Math.sin(a)*.14,g);b.rotation.y=-a;CY(.022,.022,.03,preto,Math.cos(a)*.28,.025,Math.sin(a)*.28,g).rotation.x=Math.PI/2}
 [-.27,.27].forEach(function(dx){BX(.04,.18,.22,preto,dx,.62,.02,g)});return g}
function monitor(x,y,z,ry,tex,p){var g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(p||S).add(g);
 RB(.56,.34,.025,.01,preto,0,.29,0,g);if(tex)PL(.53,.31,TELA(tex),0,.29,.0135,0,g).castShadow=false;BX(.05,.2,.03,metal,0,.1,-.03,g);BX(.22,.015,.16,metal,0,.008,-.02,g);return g}
function caneca(x,z,c){CY(.036,.032,.095,M(c||'#F6F5F1',.35),x,.806,z);var a=new THREE.Mesh(new THREE.TorusGeometry(.024,.006,8,16,Math.PI),M(c||'#F6F5F1',.35));a.rotation.z=-Math.PI/2;add(a,x+.036,.81,z)}
function planta(x,z,alt,e,y0){y0=y0||0;var p=e?vasoE:vaso;CY(.2*alt,.16*alt,.42*alt,p,x,y0+.21*alt,z);CY(.19*alt,.19*alt,.02,M('#5B4A3A',.9),x,y0+.42*alt,z);
 for(var k=0;k<9;k++){var a=k/9*Math.PI*2+rnd()*.4,f=BX(.06*alt,(.7+rnd()*.55)*alt,.012,k%2?verde:verde2,x+Math.cos(a)*.06*alt,y0+(.42+.35+rnd()*.2)*alt,z+Math.sin(a)*.06*alt);f.rotation.set((rnd()-.5)*.35,a,(rnd()-.5)*.35)}}

/* a sua mesa: notebook, monitor, telefone, caneca, bloco e plantinha */
var minha=mesa(0,-.3,0);cadeira(0,.45,0);
BX(.36,.018,.25,aluNote,0,.764,-.25);PL(.33,.22,new THREE.MeshStandardMaterial({map:texTeclado,roughness:.6}),0,.7735,-.25,0).rotation.x=-Math.PI/2;
var tampa=new THREE.Group();tampa.position.set(0,.773,-.375);tampa.rotation.x=-.26;S.add(tampa);
RB(.36,.235,.008,.004,aluNote,0,.1175,0,tampa);
var cNote=document.createElement('canvas');cNote.width=1024;cNote.height=640;var gN=cNote.getContext('2d'),texNote=new THREE.CanvasTexture(cNote);texNote.encoding=THREE.sRGBEncoding;texNote.anisotropy=ANI;
PL(.33,.206,TELA(texNote),0,.1175,.0046,0,tampa).castShadow=false;
/* 13/dez/2026: no monitor, a sessão de acesso remoto ao equipamento do cliente */
var texRemoto=cv(768,480,function(g,w,h){g.fillStyle='#EEF1F4';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.fillRect(0,0,w,40);g.fillStyle='#C4A157';g.beginPath();g.arc(22,20,7,0,7);g.fill();g.fillStyle='#FAF8F4';g.font='500 19px Jost';g.fillText('Acesso remoto · Laboratório Vitta · BQ-800',40,27);
 g.fillStyle='#39d26b';g.beginPath();g.arc(w-24,20,6,0,7);g.fill();g.fillStyle='#FAF8F4';g.font='400 15px Jost';g.fillText('Conectado',w-118,26);
 g.fillStyle='#ffffff';g.fillRect(18,56,470,404);g.strokeStyle='#d5dbe0';g.strokeRect(18,56,470,404);g.fillStyle='#2b6cb0';g.fillRect(18,56,470,34);g.fillStyle='#fff';g.font='500 17px Jost';g.fillText('Curva de reação · Glicose · amostra 1047',30,79);
 g.strokeStyle='#e3e7ea';g.lineWidth=1;for(var i=0;i<6;i++){g.beginPath();g.moveTo(40,120+i*56);g.lineTo(470,120+i*56);g.stroke()}
 g.strokeStyle='#2b6cb0';g.lineWidth=3;g.beginPath();for(var x=0;x<=420;x+=6){var y=400-260*(1-Math.exp(-x/90));if(x===0)g.moveTo(50+x,y);else g.lineTo(50+x,y)}g.stroke();
 g.strokeStyle='#e74c3c';g.setLineDash([6,5]);g.lineWidth=2;g.beginPath();g.moveTo(330,110);g.lineTo(330,420);g.stroke();g.setLineDash([]);g.fillStyle='#e74c3c';g.font='500 14px Jost';g.fillText('ponto de leitura',336,126);
 g.fillStyle='#ffffff';g.fillRect(504,56,246,404);g.strokeStyle='#d5dbe0';g.strokeRect(504,56,246,404);g.fillStyle='#1C1A17';g.font='600 17px Jost';g.fillText('Diagnóstico',520,86);
 [['Lâmpada','2.140 h','#f1c40f'],['Branco de reagente','0,042 A','#39d26b'],['Temperatura','37,1 °C','#39d26b'],['Água','1,2 µS/cm','#39d26b'],['Agulha','arraste ok','#39d26b']].forEach(function(r,i){var y=122+i*52;g.fillStyle=r[2];g.beginPath();g.arc(528,y-5,6,0,7);g.fill();g.fillStyle='#1C1A17';g.font='500 15px Jost';g.fillText(r[0],542,y);g.fillStyle='#55606a';g.font='400 14px Jost';g.fillText(r[1],542,y+19)});
 g.fillStyle='#C4A157';g.fillRect(520,400,214,40);g.fillStyle='#0B0B0C';g.font='500 16px Jost';g.fillText('Gravar sessão',575,426);
 g.fillStyle='#1C1A17';g.beginPath();g.moveTo(410,250);g.lineTo(410,272);g.lineTo(416,266);g.lineTo(421,277);g.lineTo(425,275);g.lineTo(420,264);g.lineTo(428,263);g.closePath();g.fill()});
monitor(.5,.757,-.5,-.38,texRemoto);
/* a maleta de visita ao cliente, ao lado da mesa */
(function(){var x=.66,z=.12,cou=M('#6B4A33',.55),fe=M('#C4A157',.3,.7);RB(.44,.32,.13,.02,cou,x,.17,z).rotation.y=-.3;var al=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,8,20,Math.PI),M('#4E3524',.5));al.position.set(x,.36,z);al.rotation.y=-.3;S.add(al);
 [-.12,.12].forEach(function(d){var b=BX(.04,.03,.018,fe,x+Math.cos(.3)*d,.3,z+Math.sin(.3)*d+.066*Math.cos(.3));b.rotation.y=-.3});
 var kit=RB(.22,.14,.16,.02,M('#F1EDE6',.5),x-.05,.07,z+.32);kit.rotation.y=.2;BX(.12,.03,.004,M('#C4A157',.4),x-.04,.1,z+.405).rotation.y=.2})();
(function(){var x=-.5,z=-.32;RB(.2,.05,.2,.01,preto,x,.785,z).rotation.x=.18;RB(.06,.035,.2,.01,preto,x-.05,.82,z-.01);PL(.07,.04,TELA(cv(128,72,function(g,w,h){g.fillStyle='#0E1B22';g.fillRect(0,0,w,h);g.fillStyle='#8FD3E6';g.font='500 26px Jost';g.fillText('Ramal 21',10,46)})),x+.05,.815,z+.06,0).rotation.x=-1.2})();
caneca(.3,-.02,'#F6F5F1');BX(.15,.008,.21,M('#FFFFFF',.7),-.27,.761,.02);CY(.004,.004,.14,preto,-.2,.768,.02).rotation.z=Math.PI/2;
planta(-.6,-.56,.3,true,.7575);
BX(.26,.06,.33,M('#D9D5CE',.6),.28,.79,-.55);
/* colegas, de frente para você */
var m1=mesa(-.74,-2.4,Math.PI),m2=mesa(.74,-2.4,Math.PI);
monitor(-.74,.757,-2.25,Math.PI,null);monitor(.74,.757,-2.25,Math.PI,null);
BX(.34,.02,.24,aluNote,-.4,.767,-2.42);BX(.3,.01,.2,M('#FFFFFF',.7),1.05,.761,-2.35);caneca(-1.1,-2.3,'#2F4858');caneca(1.2,-2.5,'#F6F5F1');
BX(1.4,.42,.03,M('#D3CEC4',.92),-.74,.97,-2.02);BX(1.4,.42,.03,M('#D3CEC4',.92),.74,.97,-2.02);
cadeira(-.74,-3.2,Math.PI);cadeira(.9,-3.12,Math.PI);
/* reunião rápida perto da janela, à esquerda */
(function(){var x=-2.8,z=-3.6;CY(.62,.62,.03,tampo,x,.74,z,null,40);CY(.04,.04,.72,metal,x,.37,z);CY(.32,.32,.03,metal,x,.015,z,null,30);
 [0,2.1,4.2].forEach(function(a){cadeira(x+Math.sin(a)*.95,z+Math.cos(a)*.95,a,tecido2)});caneca(x+.2,z+.1,'#F6F5F1');BX(.3,.01,.22,M('#FFFFFF',.7),x-.15,.76,z-.1)})();
/* quadro branco e impressora, à esquerda */
(function(){var z=-1.2;BX(.03,1.0,1.75,M('#C9CED2',.4,.6),Xa+.02,1.55,z);PL(1.7,.95,new THREE.MeshStandardMaterial({map:texQuadro,roughness:.25}),Xa+.04,1.55,z,Math.PI/2).castShadow=false;
 BX(.04,.03,.9,metalC,Xa+.07,1.02,z);
 RB(.5,.72,.42,.01,M('#E9E6E0',.6),Xa+.3,.36,1.0);RB(.46,.28,.4,.03,M('#D8DADC',.45),Xa+.3,.86,1.0);BX(.3,.012,.24,M('#FFFFFF',.7),Xa+.3,1.005,1.0);
 CY(.15,.15,.36,M('#6E9FC0',.15,0,{transparent:true,opacity:.8}),Xa+.3,1.5,2.3);RB(.3,1.12,.3,.02,branco,Xa+.3,.56,2.3);
 planta(Xa+.35,-4.55,.9,false);planta(Xa+.35,.0,.7,true)})();
/* estante de kits, bancada de treinamento e plantas, à direita */
(function(){var x=Xb-.22,z0=-3.4,z1=-1.5;
 [0,1].forEach(function(s){var zz=s?z1:z0;BX(.4,2.0,.03,metal,x,1.0,zz)});for(var y=.25;y<2.0;y+=.42)BX(.4,.025,z1-z0,metalC,x,y,(z0+z1)/2);
 var n=0,cores=['#FFFFFF','#E9EEF2','#F3EEE4','#E4EBE6','#F6F1E6'],kits=new THREE.InstancedMesh(new THREE.BoxGeometry(.3,.16,.22),M('#ffffff',.6,0,{map:texKit}),40),d=new THREE.Object3D(),col=new THREE.Color();
 [.25,.67,1.09].forEach(function(y){for(var zz=z0+.2;zz<z1-.1;zz+=.27){if(rnd()<.15)continue;d.position.set(x-.02,y+.095,zz);d.rotation.y=Math.PI/2+(rnd()-.5)*.1;d.updateMatrix();kits.setMatrixAt(n,d.matrix);kits.setColorAt(n,col.set(cores[n%5]));n++}});
 kits.count=n;kits.castShadow=true;S.add(kits);
 var pastas=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,.3,.26),M('#ffffff',.55,0,{map:texPasta}),48),cp=['#2F4858','#E9E3D8','#5E6670','#C4A157','#F2F0EB'];n=0;
 [1.51,1.93].forEach(function(y){for(var zz=z0+.12;zz<z1-.1&&n<48;zz+=.075){if(rnd()<.12)continue;d.position.set(x-.04,y+.16,zz);d.rotation.set(0,Math.PI/2,(rnd()-.5)*.06);d.updateMatrix();pastas.setMatrixAt(n,d.matrix);pastas.setColorAt(n,col.set(cp[n%5]));n++}});
 pastas.count=n;pastas.castShadow=true;S.add(pastas);
 /* bancada de treinamento com um equipamento de bancada para demonstração */
 var bz=.2,bx=Xb-.4;RB(.7,.86,1.6,.01,M('#F1F1EE',.55),bx,.43,bz);BX(.74,.04,1.64,M('#3B4045',.4),bx,.88,bz);
 RB(.46,.36,.44,.03,M('#E9ECEE',.3),bx-.02,1.08,bz-.3);BX(.012,.024,.42,M('#2B6CB0',.4),bx-.252,1.2,bz-.3);
 var ts=new THREE.Group();ts.position.set(bx-.24,1.26,bz-.12);ts.rotation.z=.45;S.add(ts);BX(.025,.17,.24,preto,0,0,0,ts);
 PL(.22,.15,TELA(cv(256,170,function(g,w,h){g.fillStyle='#10202c';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='500 22px Jost';g.fillText('Modo treinamento',14,34);g.fillStyle='#9fb6c8';g.font='400 18px Jost';g.fillText('Controle N1 · dentro',14,84);g.fillText('Controle N2 · dentro',14,118)})),-.0135,0,0,-Math.PI/2,ts).castShadow=false;
 PL(.46,.08,new THREE.MeshBasicMaterial({map:cv(512,90,function(g,w,h){g.clearRect(0,0,w,h);g.font='500 34px Jost';g.fillStyle='#4a535b';g.textBaseline='middle';g.fillText('Equipamento de treinamento',8,h/2)}),transparent:true}),bx-.355,.98,bz-.3,-Math.PI/2).castShadow=false;
 [0,1,2].forEach(function(k){RB(.12,.06,.18,.01,M(['#3f6fd6','#E9EEF2','#C4A157'][k],.55),bx+.05,.93,bz+.3+k*.2)});
 planta(Xb-.4,-4.55,.95,false);planta(Xb-.35,1.6,.75,true)})();
/* 13/dez/2026: sol da tarde entrando pelas janelas (manchas de luz no piso e feixes suaves) */
(function(){var tl=cv(256,256,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,236,196,.9)');gr.addColorStop(1,'rgba(255,236,196,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 var mPiso=new THREE.MeshBasicMaterial({color:'#FFE6B3',transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}),mFx=new THREE.MeshBasicMaterial({map:tl,transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false});
 [[-4.2,-.95],[.95,4.2]].forEach(function(j){var w=(j[1]-j[0])/3;for(var k=0;k<3;k++){var cx=j[0]+w*(k+.5);var p=new THREE.Mesh(new THREE.PlaneGeometry(w*.86,1.5),mPiso);p.rotation.x=-Math.PI/2;p.rotation.z=.18;p.position.set(cx+.25,.004,Za+1.25);S.add(p);
  var fx=new THREE.Mesh(new THREE.PlaneGeometry(w*.86,2.3),mFx);fx.position.set(cx+.12,1.3,Za+.7);fx.rotation.x=-.62;fx.rotation.y=.12;S.add(fx)}})})();
/* luz que entra pela janela */
var luzJ=new THREE.DirectionalLight('#fff3e0',.55);luzJ.position.set(-1,4,-9);luzJ.target.position.set(0,0,0);S.add(luzJ,luzJ.target);
var fill=new THREE.DirectionalLight('#e6eeff',.2);fill.position.set(3,5,6);S.add(fill);

/* ---------- tela do notebook: fila de chamados e cada canal ---------- */
var CAT_COR={'Prioridade alta':G,'Urgente':PQ};
function topo(g,w,aba){g.fillStyle=OW;g.fillRect(0,0,w,640);g.fillStyle=PQ;g.fillRect(0,0,w,64);g.fillStyle=OW;g.font='500 27px Jost';g.textBaseline='middle';g.textAlign='left';g.fillText('Central de chamados',28,33);
 g.fillStyle=G;g.fillRect(0,62,w,3);g.font='400 20px Jost';g.fillStyle='#E3DACB';g.textAlign='right';g.fillText('Assessoria científica',w-28,33);g.textAlign='left';
 g.fillStyle=MF;g.fillRect(0,65,224,575);var ab=[['Portal do cliente','portal'],['E-mail','email'],['Chat','chat'],['Telefone','ligacao'],['Videochamada','video']];
 ab.forEach(function(a,i){var y=110+i*58;if(a[1]===aba){g.fillStyle='#fff';g.fillRect(0,y-27,224,54);g.fillStyle=G;g.fillRect(0,y-27,5,54)}g.fillStyle=K;g.font=(a[1]===aba?'500 ':'400 ')+'20px Jost';g.fillText(a[0],26,y)})}
function chip(g,x,y,t,fundo,cor){g.font='500 17px Jost';var w=g.measureText(t).width+28;g.fillStyle=fundo;rr(g,x,y,w,32,16);g.fill();if(fundo==='#fff'||fundo===OW){g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke()}g.fillStyle=cor||K;g.textBaseline='middle';g.fillText(t,x+14,y+17);return x+w+10}
function avatar(g,x,y,r,ini){g.fillStyle=PQ;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=OW;g.font='600 '+Math.round(r*.9)+'px "Cormorant Garamond"';g.textAlign='center';g.textBaseline='middle';g.fillText(ini,x,y+2);g.textAlign='left'}
function texto(g,t,x,y,max,lh,font,cor){g.font=font;g.fillStyle=cor||K;g.textBaseline='alphabetic';linhas(g,t,max).forEach(function(l,i){g.fillText(l,x,y+i*lh)})}
function botao(g,x,y,t,escuro){g.font='500 21px Jost';var w=g.measureText(t).width+48;if(escuro){g.fillStyle=PQ}else{var gr=g.createLinearGradient(0,y,0,y+46);gr.addColorStop(0,'#D8BC7E');gr.addColorStop(.5,'#C9A75F');gr.addColorStop(1,'#C4A157');g.fillStyle=gr}rr(g,x,y,w,46,8);g.fill();g.fillStyle=escuro?OW:PQ;g.textBaseline='middle';g.fillText(t,x+24,y+24);return w}
var FILA=[['#4815','Aurora Apoio','Estabilidade do controle depois de aberto','Resolvido'],['#4816','Posto Centro','Treinamento de coleta para a equipe nova','Agendado'],['#4817','Lab Express 24h','Calibração da creatinina','Resolvido'],['#4818','Laboratório Vitta','Alarme de pressão do reagente','Resolvido'],['#4819','Hospital Central','Interferência por biotina','Em análise']];
function desenha(modo,o){var g=gN,w=1024,h=640;o=o||{};g.save();
 if(modo==='fila'||!modo){topo(g,w,'portal');g.fillStyle=K;g.font='600 34px "Cormorant Garamond"';g.textBaseline='alphabetic';g.fillText('Fila de chamados',256,116);
  FILA.forEach(function(r,i){var y=142+i*76;g.fillStyle='#fff';rr(g,256,y,740,64,10);g.fill();g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke();g.fillStyle='#6B6760';g.font='400 17px Jost';g.textBaseline='middle';g.fillText(r[0],276,y+32);
   g.fillStyle=K;g.font='500 19px Jost';g.fillText(r[1],346,y+22);g.font='400 17px Jost';g.fillStyle='#4A4A46';g.fillText(r[2],346,y+45);chip(g,836,y+16,r[3],r[3]==='Resolvido'?MF:(r[3]==='Em análise'?G:'#fff'),K)});
  g.fillStyle='#6B6760';g.font='400 19px Jost';g.fillText('Nenhum chamado novo no momento.',256,560)}
 else if(modo==='portal'){topo(g,w,'portal');g.textBaseline='alphabetic';g.fillStyle='#6B6760';g.font='400 18px Jost';g.fillText('Novo chamado '+(o.n||'#4821')+' · aberto agora pelo portal',256,104);
  g.fillStyle=K;g.font='600 36px "Cormorant Garamond"';linhas(g,o.titulo||'',720).slice(0,2).forEach(function(l,i){g.fillText(l,256,146+i*38)});
  var x=chip(g,256,186,o.cat||'',OW,K),ur=/urgente/i.test(o.pri||''),al=/alta/i.test(o.pri||'');x=chip(g,x,186,o.pri||'',ur?PQ:(al?G:OW),ur?OW:K);chip(g,x,186,'Responder em '+(o.sla||'30 min'),OW,K);
  g.fillStyle='#fff';rr(g,256,236,740,250,14);g.fill();g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke();avatar(g,300,282,26,o.ini||'');
  g.fillStyle=K;g.font='500 21px Jost';g.textBaseline='middle';g.fillText(o.quem||'',342,272);g.fillStyle='#6B6760';g.font='400 17px Jost';g.fillText(o.cargo||'Responsável técnico',342,296);
  texto(g,'“'+(o.msg||'')+'”',282,346,684,32,'400 22px Jost',K);botao(g,256,520,'Assumir chamado')}
 else if(modo==='email'){topo(g,w,'email');g.fillStyle='#fff';g.fillRect(224,65,300,575);g.strokeStyle='#E3DACB';g.lineWidth=2;g.beginPath();g.moveTo(524,65);g.lineTo(524,640);g.stroke();
  [[o.quem||'',o.assunto||'','agora',true],['Aurora Apoio','Agradecimento pelo treinamento','09:12',false],['Fornecedor','Comunicado técnico · lote novo','08:30',false],['Posto Centro','Confirmação da visita','ontem',false]].forEach(function(r,i){var y=86+i*96;if(r[3]){g.fillStyle='#FBF6EA';g.fillRect(224,y-12,300,96);g.fillStyle=G;g.fillRect(224,y-12,5,96)}
   g.fillStyle=K;g.font=(r[3]?'600 ':'400 ')+'18px Jost';g.textBaseline='middle';g.fillText(r[0].length>24?r[0].slice(0,23)+'…':r[0],244,y+10);g.font='400 15px Jost';g.fillStyle='#6B6760';g.fillText(r[2],468,y+10);g.fillStyle=K;g.font=(r[3]?'500 ':'400 ')+'16px Jost';g.fillText(r[1].length>30?r[1].slice(0,29)+'…':r[1],244,y+42)});
  g.textBaseline='alphabetic';g.fillStyle=K;g.font='600 30px "Cormorant Garamond"';linhas(g,o.assunto||'',460).slice(0,2).forEach(function(l,i){g.fillText(l,548,112+i*32)});
  avatar(g,566,190,18,o.ini||'');g.fillStyle=K;g.font='500 17px Jost';g.textBaseline='middle';g.fillText(o.remetente||o.quem||'',594,184);g.fillStyle='#6B6760';g.font='400 15px Jost';g.fillText('para: assessoria científica',594,204);
  texto(g,o.msg||'',548,256,450,30,'400 20px Jost',K);botao(g,548,560,'Responder')}
 else if(modo==='chat'){topo(g,w,'chat');g.fillStyle='#fff';g.fillRect(224,65,800,72);avatar(g,268,101,22,o.ini||'');g.fillStyle=K;g.font='500 20px Jost';g.textBaseline='middle';g.fillText(o.quem||'',302,92);g.fillStyle='#6B6760';g.font='400 16px Jost';g.fillText('online agora',302,114);
  var y=170;(o.msgs||[o.msg||'']).forEach(function(m){g.font='400 20px Jost';var L=linhas(g,m,560),bh=L.length*28+28;g.fillStyle=MF;rr(g,256,y,600,bh,16);g.fill();g.fillStyle=K;g.textBaseline='alphabetic';L.forEach(function(l,i){g.fillText(l,276,y+34+i*28)});y+=bh+14});
  g.fillStyle='#fff';rr(g,256,560,740,52,26);g.fill();g.strokeStyle='#E3DACB';g.lineWidth=2;g.stroke();g.fillStyle='#8A867E';g.font='400 18px Jost';g.textBaseline='middle';g.fillText('Escreva a sua resposta…',282,587)}
 else if(modo==='video'){topo(g,w,'video');g.fillStyle=MF;rr(g,256,92,740,400,18);g.fill();avatar(g,626,250,74,o.ini||'');g.fillStyle=K;g.font='600 32px "Cormorant Garamond"';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(o.quem||'',626,372);
  g.font='400 19px Jost';g.fillStyle='#4A4A46';g.fillText((o.cargo||'Responsável técnico')+' · videochamada recebida',626,408);g.textAlign='left';var bw=botao(g,520,520,'Atender');botao(g,520+bw+16,520,'Recusar',true)}
 g.restore();texNote.needsUpdate=true}
desenha('fila');

/* ---------- junta as peças paradas por material (desempenho no celular) ---------- */
(function(){S.updateMatrixWorld(true);var grupos={},ordem=[];
 function chave(m){if(m.map||m.normalMap||m.emissiveMap||m.alphaMap)return 'u'+m.uuid;var c=m.color?m.color.getHexString():'';return [m.type,c,m.roughness,m.metalness,m.envMapIntensity,m.side,m.toneMapped].join('|')}
 S.traverse(function(o){if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent||o.parent===tampa)return;var g=o.geometry;if(!g||!g.attributes.position||!g.attributes.normal||!g.attributes.uv||g.attributes.color)return;
  var k=chave(o.material)+'|'+o.castShadow+'|'+o.receiveShadow;if(!grupos[k]){grupos[k]={m:o.material,cs:o.castShadow,rs:o.receiveShadow,l:[]};ordem.push(k)}grupos[k].l.push(o)});
 ordem.forEach(function(k){var gr=grupos[k];if(gr.l.length<2)return;var nv=0,ni=0;gr.l.forEach(function(o){var g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
  var P=new Float32Array(nv*3),Nn=new Float32Array(nv*3),U=new Float32Array(nv*2),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),ov=0,oi=0,v=new THREE.Vector3(),nm=new THREE.Matrix3();
  gr.l.forEach(function(o){var g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,n=pa.count,mw=o.matrixWorld;nm.getNormalMatrix(mw);
   for(var i=0;i<n;i++){v.fromBufferAttribute(pa,i).applyMatrix4(mw);P[(ov+i)*3]=v.x;P[(ov+i)*3+1]=v.y;P[(ov+i)*3+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();Nn[(ov+i)*3]=v.x;Nn[(ov+i)*3+1]=v.y;Nn[(ov+i)*3+2]=v.z;U[(ov+i)*2]=ua.getX(i);U[(ov+i)*2+1]=ua.getY(i)}
   if(g.index){var ix=g.index.array;for(var j=0;j<ix.length;j++)I[oi+j]=ix[j]+ov;oi+=ix.length}else{for(var j2=0;j2<n;j2++)I[oi+j2]=ov+j2;oi+=n}
   if(mw.determinant()<0){for(var t=oi-(g.index?g.index.count:n);t<oi;t+=3){var a=I[t+1];I[t+1]=I[t+2];I[t+2]=a}}ov+=n;o.parent.remove(o)});
  var mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.setAttribute('normal',new THREE.BufferAttribute(Nn,3));mg.setAttribute('uv',new THREE.BufferAttribute(U,2));mg.setIndex(new THREE.BufferAttribute(I,1));mg.computeBoundingSphere();
  var me=new THREE.Mesh(mg,gr.m);me.castShadow=gr.cs;me.receiveShadow=gr.rs;S.add(me)})})();

/* ---------- dados para o jogo ---------- */
var mc=document.createElement('canvas');mc.width=256;mc.height=256;var m=mc.getContext('2d');m.fillStyle='#E9E3D8';m.fillRect(0,0,256,256);m.fillStyle='#C9C1B3';[[96,140,64,28],[70,60,52,26],[134,60,52,26]].forEach(function(b){m.fillRect(b[0],b[1],b[2],b[3])});
var env=new THREE.PMREMGenerator(R).fromScene(new THREE.RoomEnvironment(),0.04).texture;
return{nome:'escritorio',G:S,col:[],mapa:mc,mx0:Xa,mz0:Za,mw:Xb-Xa,mh:Zb-Za,lim:[Xa+.3,Xb-.3,Za+.3,Zb-.3],radEsc:12,fundo:'#E8ECEF',distP:2.6,altP:1.72,distC:2.6,altC:1.72,lookY:1.2,ahead:3,camLim:[Xa+.3,Xb-.3,Za+.3,Zb-.3],
 real:true,env:env,esteira:function(){},solPos:[-2.5,7,-9],solAlvo:[0,0,-1],
 mesa:{c:[0,1.13,.42],l:[0,.95,-1.7]},
 entrada:{caminho:[[-0.45,5.1],[-2.8,4.25],[-2.8,2.55]],cam:[[-2.25,1.7,7.0],[-2.6,1.64,6.75],[-2.8,1.98,3.45],[-2.8,1.9,3.35]],fov:60},
 fone:{x:.85,z:.62,a:0,cam:[[.85,1.62,2.55],[.85,1.58,2.05],[.85,1.42,.6],[.85,1.42,.6]]},note:{c:[0,1.047,.2],l:[0,.888,-.401]},tela:{desenha:desenha},
 npc:[{x:-.92,z:-2.98,r:.12,p:{uaR:-1.3,faR:-2.37,hd:.05,hy:-.15}},{x:.98,z:-2.92,r:-.28,p:{uaR:-.32,faR:-1.6,uaL:-.28,faL:-1.5,hd:.45,sp:.05}}]};
};
