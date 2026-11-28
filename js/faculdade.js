/* Faculdade · Rota Padrão Ouro
   Três cenários pequenos para o começo de "A sua história": a sala de aula, o laboratório de aulas práticas
   e o quarto de estudo à noite. Só aparece nas cenas de cinema; não tem missão nem colisão de jogo. */
window.FACULDADE=function(THREE,R){
'use strict';
var S=new THREE.Group();
var ANI=Math.min(8,R.capabilities.getMaxAnisotropy());
/* ---------- utilidades (as mesmas dos laboratórios) ---------- */
function M(c,r,m,x){var a=new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:m||0,envMapIntensity:m>.5?.9:.38});if(x)for(var k in x)a[k]=x[k];return a}
function add(me,x,y,z,p,sh){me.position.set(x,y,z);me.castShadow=sh!==false;me.receiveShadow=true;(p||S).add(me);return me}
function RB(w,h,d,r,m,x,y,z,p){return add(new THREE.Mesh(new THREE.RoundedBoxGeometry(w,h,d,3,r),m),x,y,z,p)}
function BX(w,h,d,m,x,y,z,p){return add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,p)}
function CY(rt,rb,h,m,x,y,z,p,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),m),x,y,z,p)}
function PL(w,h,m,x,y,z,ry,p){var me=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);me.position.set(x,y,z);me.rotation.y=ry||0;me.receiveShadow=true;(p||S).add(me);return me}
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');f(g,w,h);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;return t}
function grupo(x,y,z,ry){var g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;S.add(g);return g}
function espaco(g,txt,x,y,sp){var tw=txt.split('').reduce(function(a,c){return a+g.measureText(c).width+sp},-sp),cx=x-tw/2;txt.split('').forEach(function(c){var w=g.measureText(c).width;g.fillText(c,cx+w/2,y);cx+=w+sp})}
function placaTex(txt){return cv(1024,208,function(g,w,h){g.fillStyle='#1C1A17';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,h-6,w,6);
 var fs=70;g.font='500 '+fs+'px Jost';while(g.measureText(txt).width+txt.length*12>w*.88){fs-=4;g.font='500 '+fs+'px Jost'}
 g.fillStyle='#FAF8F4';g.textAlign='center';g.textBaseline='middle';espaco(g,txt,w/2,h*.46,12)})}
function placa(txt,x,y,z,ry,w){w=w||1.1;var t=placaTex(txt);var g=grupo(x,y,z,ry);BX(w,w*0.203,0.02,M('#1C1A17',.6),0,0,0,g);PL(w,w*0.203,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18}),0,0,0.011,0,g);return g}
var inox=M('#cdd2d6',.26,.9),preto=M('#1f2327',.45,.1),branco=M('#f4f4f1',.5),alu=M('#b8bec3',.34,.85),cinza=M('#9aa3aa',.5);
var led=new THREE.MeshBasicMaterial({color:'#ffffff'});led.toneMapped=false;
var vidro=new THREE.MeshStandardMaterial({color:'#d4e6ef',roughness:.03,metalness:0,transparent:true,opacity:.12,envMapIntensity:1.1,side:THREE.DoubleSide,depthWrite:false});
function texPiso(base,linha,tabua){var t=cv(1024,1024,function(g,w,h){g.fillStyle=base;g.fillRect(0,0,w,h);
 for(var i=0;i<22000;i++){var v=Math.random()*40-20;g.fillStyle='rgba('+(v>0?255:0)+','+(v>0?255:0)+','+(v>0?255:0)+','+(Math.abs(v)/400)+')';g.fillRect(Math.random()*w,Math.random()*h,2,2)}
 g.strokeStyle=linha;g.lineWidth=2;if(tabua){for(var y=0;y<=8;y++){g.beginPath();g.moveTo(0,y*h/8);g.lineTo(w,y*h/8);g.stroke();for(var k=0;k<3;k++){var x=((y*0.37+k*0.33)%1)*w;g.beginPath();g.moveTo(x,y*h/8);g.lineTo(x,(y+1)*h/8);g.stroke()}}}
 else{for(var k2=0;k2<=4;k2++){g.beginPath();g.moveTo(k2*w/4,0);g.lineTo(k2*w/4,h);g.stroke();g.beginPath();g.moveTo(0,k2*h/4);g.lineTo(w,k2*h/4);g.stroke()}}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
/* sala fechada: piso, 4 paredes, teto e luminárias */
function sala(Xa,Xb,Za,Zb,HT,o){var tp=o.piso;tp.repeat.set((Xb-Xa)/2.6,(Zb-Za)/2.6);
 var piso=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M('#ffffff',o.pisoR||.42,0,{map:tp,envMapIntensity:o.envP||.45}));piso.rotation.x=-Math.PI/2;piso.position.set((Xa+Xb)/2,0,(Za+Zb)/2);piso.receiveShadow=true;S.add(piso);
 var pa=M(o.parede,.92,0,{envMapIntensity:o.envW||.35});
 PL(Zb-Za,HT,pa,Xa,HT/2,(Za+Zb)/2,Math.PI/2);PL(Zb-Za,HT,pa,Xb,HT/2,(Za+Zb)/2,-Math.PI/2);PL(Xb-Xa,HT,pa,(Xa+Xb)/2,HT/2,Za,0);PL(Xb-Xa,HT,pa,(Xa+Xb)/2,HT/2,Zb,Math.PI);
 var teto=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M(o.teto||'#f3f3f0',.95,0,{envMapIntensity:o.envW||.35}));teto.rotation.x=Math.PI/2;teto.position.set((Xa+Xb)/2,HT,(Za+Zb)/2);teto.castShadow=!!o.tetoSombra;S.add(teto);
 if(o.tetoSombra){var tb=BX(Xb-Xa+0.4,0.05,Zb-Za+0.4,M('#222',.9),(Xa+Xb)/2,HT+0.06,(Za+Zb)/2);tb.castShadow=true}
 var rod=M(o.rod||'#a9b0b6',.5);BX(0.02,0.1,Zb-Za,rod,Xa+0.01,0.05,(Za+Zb)/2).castShadow=false;BX(0.02,0.1,Zb-Za,rod,Xb-0.01,0.05,(Za+Zb)/2).castShadow=false;BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Za+0.01).castShadow=false;BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Zb-0.01).castShadow=false;
 (o.paineis||[]).forEach(function(p){var q=new THREE.Mesh(new THREE.PlaneGeometry(1.18,0.58),led);q.rotation.x=Math.PI/2;q.position.set(p[0],HT-0.006,p[1]);S.add(q);BX(1.24,0.012,0.64,M('#dfe2e5',.5),p[0],HT-0.004,p[1]).castShadow=false})}
function cadeira(x,z,ry,cor){var g=grupo(x,0,z,ry),a=M(cor||'#2f3a4a',.6),pe=M('#30343a',.4,.6);BX(0.44,0.05,0.42,a,0,0.46,0,g);BX(0.44,0.4,0.04,a,0,0.72,-0.2,g);[[-0.19,-0.17],[0.19,-0.17],[-0.19,0.17],[0.19,0.17]].forEach(function(q){CY(0.012,0.012,0.45,pe,q[0],0.225,q[1],g)});return g}
function livro(x,y,z,w,h,d,cor,ry,p){var g=grupo(x,y,z,ry||0);if(p){S.remove(g);p.add(g)}BX(w,h,d,M(cor,.7),0,h/2,0,g);BX(w*0.96,h*0.9,d+0.004,M('#f4efe4',.9),0.004,h/2,0,g);return g}
function caderno(x,z,ry,cor,tex){var g=grupo(x,0.76,z,ry);BX(0.21,0.012,0.29,M(cor,.7),0,0.006,0,g);if(tex){var p=PL(0.2,0.28,new THREE.MeshStandardMaterial({map:tex,roughness:.9}),0,0.0135,0,0,g);p.rotation.x=-Math.PI/2}return g}
function caneta(x,y,z,ry,cor){var c=CY(0.0045,0.0045,0.14,M(cor,.4),x,y,z,null,8);c.rotation.z=Math.PI/2;c.rotation.y=ry||0;return c}
function frasco(x,y,z,r,h,cor,liq,p){var g=grupo(x,y,z,0);if(p){S.remove(g);p.add(g)}CY(r,r,h,vidro,0,h/2,0,g).castShadow=false;if(liq)CY(r*0.92,r*0.92,h*0.55,M(liq,.2,0,{transparent:true,opacity:.75}),0,h*0.28,0,g).castShadow=false;return g}
function erlen(x,y,z,s,liq){var g=grupo(x,y,z,0);var c=new THREE.Mesh(new THREE.CylinderGeometry(0.018*s,0.06*s,0.13*s,24,1,true),vidro);add(c,0,0.065*s,0,g,false);CY(0.018*s,0.018*s,0.05*s,vidro,0,0.155*s,0,g).castShadow=false;
 if(liq)CY(0.032*s,0.057*s,0.06*s,M(liq,.25,0,{transparent:true,opacity:.8}),0,0.03*s,0,g).castShadow=false;return g}
function rackTubos(x,y,z,ry,cores){var g=grupo(x,y,z,ry);BX(0.26,0.012,0.07,branco,0,0.005,0,g);BX(0.26,0.012,0.07,branco,0,0.06,0,g);BX(0.012,0.07,0.07,branco,-0.124,0.035,0,g);BX(0.012,0.07,0.07,branco,0.124,0.035,0,g);
 cores.forEach(function(c,i){var tx=-0.105+i*0.03;CY(0.0065,0.0065,0.1,vidro,tx,0.06,0,g).castShadow=false;CY(0.006,0.006,0.055,M('#c9302c',.5),tx,0.035,0,g);CY(0.0075,0.0075,0.018,M(c,.45),tx,0.118,0,g)});return g}
function microscopio(x,y,z,ry){var g=grupo(x,y,z,ry),m=M('#f2f3f4',.35),p=M('#26292d',.4,.3);RB(0.26,0.05,0.2,0.02,p,0,0.025,0,g);var br=BX(0.07,0.34,0.06,m,0,0.2,-0.06,g);br.rotation.x=-0.12;
 BX(0.16,0.015,0.16,p,0,0.17,0.03,g);CY(0.035,0.04,0.06,p,0,0.28,0.04,g);[-0.012,0.012].forEach(function(o){var e=CY(0.012,0.012,0.12,p,o*1.2,0.41,0.04,g);e.rotation.x=-0.45});RB(0.09,0.08,0.09,0.02,m,0,0.34,0.02,g);var kn=CY(0.022,0.022,0.03,p,0.05,0.12,-0.08,g);kn.rotation.z=Math.PI/2;
 BX(0.07,0.002,0.025,vidro,0,0.18,0.03,g);return g}
function poster(f,w,h,x,y,z,ry){var t=cv(Math.round(w*400),Math.round(h*400),f);var g=grupo(x,y,z,ry);BX(w+0.03,h+0.03,0.012,M('#2a2d31',.5),0,0,0,g);PL(w,h,new THREE.MeshStandardMaterial({map:t,roughness:.7}),0,0,0.008,0,g);return g}
function relogio(x,y,z,ry){var g=grupo(x,y,z,ry);var r=CY(0.15,0.15,0.035,branco,0,0,0,g,40);r.rotation.x=Math.PI/2;add(new THREE.Mesh(new THREE.TorusGeometry(0.15,0.011,8,40),preto),0,0,0.005,g);
 [[0.075,0.012,0.6],[0.112,0.008,-2.1]].forEach(function(h){var pv=new THREE.Group();pv.position.set(0,0,0.024);pv.rotation.z=h[2];g.add(pv);BX(h[1],h[0],0.006,preto,0,h[0]/2,0,pv)})}
function janela(x,y,z,ry,w,h,f){var g=grupo(x,y,z,ry);var t=cv(512,Math.round(512*h/w),f);var ce=new THREE.MeshBasicMaterial({map:t});ce.toneMapped=false;PL(w,h,ce,0,0,0.004,0,g);
 var mo=M('#e8eaec',.5);BX(w+0.08,0.05,0.07,mo,0,h/2,0.03,g);BX(w+0.08,0.05,0.07,mo,0,-h/2,0.03,g);BX(0.05,h,0.07,mo,-w/2,0,0.03,g);BX(0.05,h,0.07,mo,w/2,0,0.03,g);BX(0.03,h,0.05,mo,0,0,0.03,g);BX(w+0.16,0.03,0.18,mo,0,-h/2-0.02,0.08,g);return g}
/* texto de quadro branco, escrito como à mão (letra levemente torta) */
function quadroTex(){return cv(2048,760,function(g,w,h){g.fillStyle='#fbfbf9';g.fillRect(0,0,w,h);
 for(var i=0;i<40;i++){g.fillStyle='rgba(150,160,170,'+(Math.random()*.05)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,60+Math.random()*160,14+Math.random()*30,Math.random(),0,7);g.fill()}
 function esc(t,x,y,s,c,a){g.save();g.translate(x,y);g.rotate(a||(-0.012+Math.random()*0.02));g.font='500 '+s+'px Jost';g.fillStyle=c;g.fillText(t,0,0);g.restore()}
 var az='#1f4e9a',vm='#b03030',pr='#23272b';
 esc('BIOQUÍMICA CLÍNICA',60,110,64,az,-0.01);g.strokeStyle=az;g.lineWidth=5;g.beginPath();g.moveTo(60,130);g.lineTo(720,124);g.stroke();
 esc('Lei de Lambert-Beer',60,230,52,pr);esc('A = ε · b · c',90,330,76,vm,-0.02);
 esc('A = absorbância',90,420,40,pr);esc('ε = absortividade molar',90,475,40,pr);esc('b = caminho óptico (1 cm)',90,530,40,pr);esc('c = concentração',90,585,40,pr);
 /* curva de calibração */
 var ox=900,oy=640,gw=560,gh=470;g.strokeStyle=pr;g.lineWidth=5;g.beginPath();g.moveTo(ox,oy-gh);g.lineTo(ox,oy);g.lineTo(ox+gw,oy);g.stroke();
 esc('Abs',ox-90,oy-gh+30,40,pr,0);esc('Concentração (mg/dL)',ox+150,oy+60,38,pr,0);
 g.strokeStyle=az;g.lineWidth=6;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+gw*0.92,oy-gh*0.86);g.stroke();
 [[.18,.17],[.37,.35],[.55,.52],[.74,.69],[.9,.84]].forEach(function(p){g.fillStyle=vm;g.beginPath();g.arc(ox+gw*p[0],oy-gh*p[1],11,0,7);g.fill()});
 esc('Glicose · GOD-PAP · 505 nm',1560,170,46,vm);esc('linear até 500 mg/dL',1560,240,40,pr);
 /* controle interno */
 esc('Controle interno: 2 níveis',1560,360,44,az);var lx=1560,ly=520,lw=420;
 [[-2,'#c08a2a'],[0,pr],[2,'#c08a2a']].forEach(function(l){g.strokeStyle=l[1];g.lineWidth=3;g.setLineDash(l[0]?[14,10]:[]);g.beginPath();g.moveTo(lx,ly-l[0]*38);g.lineTo(lx+lw,ly-l[0]*38);g.stroke()});g.setLineDash([]);
 g.strokeStyle=vm;g.lineWidth=5;g.beginPath();[.3,-.6,.9,.2,-1.1,.5,1.4,-.3,.7,2.6].forEach(function(v,i){var X=lx+i*lw/9,Y=ly-v*38;if(i)g.lineTo(X,Y);else g.moveTo(X,Y)});g.stroke();
 esc('+3DP? rejeita a corrida',1560,690,40,vm)})}
function slideTex(){return cv(1024,640,function(g,w,h){g.fillStyle='#FAF8F4';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.fillRect(0,0,w,96);g.fillStyle='#C4A157';g.fillRect(0,96,w,5);
 g.font='500 40px Jost';g.fillStyle='#FAF8F4';g.textBaseline='middle';g.fillText('Aula 7 · Controle de qualidade',40,50);
 g.font='400 26px Jost';g.fillStyle='#1C1A17';g.fillText('Gráfico de Levey-Jennings · glicose nível 1',40,150);
 var x0=70,y0=380,cw=880,sd=46;[[3,'#c0392b'],[2,'#c08a2a'],[0,'#1C1A17'],[-2,'#c08a2a'],[-3,'#c0392b']].forEach(function(l){g.strokeStyle=l[1];g.lineWidth=l[0]?2:3;g.setLineDash(l[0]?[10,8]:[]);g.beginPath();g.moveTo(x0,y0-l[0]*sd);g.lineTo(x0+cw,y0-l[0]*sd);g.stroke();g.fillStyle=l[1];g.font='400 20px Jost';g.fillText(l[0]?(l[0]>0?'+':'')+l[0]+' DP':'média',x0+cw+8,y0-l[0]*sd)});g.setLineDash([]);
 var v=[.2,-.5,.4,.9,-.3,.6,1.2,.1,-.8,.5,1.6,2.2,.4,-.2,.9];g.strokeStyle='#2B6CB0';g.lineWidth=4;g.beginPath();v.forEach(function(q,i){var X=x0+20+i*cw/15,Y=y0-q*sd;if(i)g.lineTo(X,Y);else g.moveTo(X,Y)});g.stroke();
 v.forEach(function(q,i){g.fillStyle='#2B6CB0';g.beginPath();g.arc(x0+20+i*cw/15,y0-q*sd,6,0,7);g.fill()})})}
function cadernoTex(){return cv(400,560,function(g,w,h){g.fillStyle='#fdfcf7';g.fillRect(0,0,w,h);g.strokeStyle='rgba(80,120,190,.35)';g.lineWidth=1;for(var y=60;y<h;y+=26){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
 g.strokeStyle='rgba(200,60,60,.4)';g.beginPath();g.moveTo(46,0);g.lineTo(46,h);g.stroke();g.font='500 20px Jost';g.fillStyle='#1f4e9a';
 ['Hemograma','Hb 13,5 g/dL','VCM 88 fL','Leucócitos 7.200/µL','Plaquetas 245 mil/µL','','Lambert-Beer: A = ε b c','Branco de reagente!'].forEach(function(t,i){g.save();g.translate(56,52+i*26);g.rotate(-0.01);g.fillText(t,0,0);g.restore()})})}
function lombadas(x,y,z,ry,lista,p){var g=grupo(x,y,z,ry);if(p){S.remove(g);p.add(g)}var cx=0;lista.forEach(function(L){var w=L[1]||0.045,h=L[2]||0.25;var t=cv(64,512,function(gg,W,H){gg.fillStyle=L[3];gg.fillRect(0,0,W,H);gg.save();gg.translate(W/2,H/2);gg.rotate(-Math.PI/2);gg.font='500 26px Jost';gg.fillStyle=L[4]||'#f4f1ea';gg.textAlign='center';gg.textBaseline='middle';gg.fillText(L[0],0,0);gg.restore()});
  var b=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.17),[M(L[3],.7),M(L[3],.7),M('#efe9dc',.9),M('#efe9dc',.9),new THREE.MeshStandardMaterial({map:t,roughness:.7}),M(L[3],.7)]);add(b,cx+w/2,h/2,0,g);cx+=w+0.004});return g}

/* =====================================================================
   A · SALA DE AULA  (x -9.6 a -2.8)
   ===================================================================== */
var AXa=-9.6,AXb=-2.8,AZa=-3.4,AZb=3.4,AHT=3.0;
sala(AXa,AXb,AZa,AZb,AHT,{piso:texPiso('#b99b78','rgba(80,58,36,.35)',true),pisoR:.5,parede:'#ebe8e1',teto:'#f4f4f1',paineis:[[-7.9,-1.6],[-4.5,-1.6],[-7.9,1.4],[-4.5,1.4]],rod:'#8d8378'});
/* quadro branco */
var qg=grupo(-6.4,1.62,AZa+0.035,0);BX(3.5,1.3,0.03,alu,0,0,0,qg);PL(3.4,1.24,new THREE.MeshStandardMaterial({map:quadroTex(),roughness:.25,envMapIntensity:.6}),0,0,0.017,0,qg);BX(3.3,0.04,0.09,alu,0,-0.68,0.05,qg);
[[-1.2,'#1f4e9a'],[-1.05,'#b03030'],[-0.9,'#23272b']].forEach(function(m){var c=CY(0.01,0.01,0.12,M(m[1],.4),m[0],-0.645,0.06,qg,10);c.rotation.z=Math.PI/2});
/* tela do projetor com o slide de controle de qualidade */
var tp=grupo(-3.75,1.85,AZa+0.05,0);BX(1.62,1.02,0.02,M('#2a2d31',.5),0,0,0,tp);var sl=new THREE.MeshBasicMaterial({map:slideTex()});sl.toneMapped=false;PL(1.56,0.975,sl,0,0,0.012,0,tp);
var proj=grupo(-4.6,AHT-0.35,0.6,0);BX(0.32,0.1,0.26,branco,0,0,0,proj);CY(0.012,0.012,0.3,cinza,0,0.2,0,proj);
/* mesa do professor */
BX(1.5,0.04,0.72,M('#d9d2c6',.55),-6.4,0.76,-2.35);BX(1.46,0.72,0.04,M('#c9c1b4',.6),-6.4,0.38,-2.0);[-7.1,-5.7].forEach(function(x){BX(0.04,0.74,0.68,M('#8d8378',.5),x,0.37,-2.35)});
var nb=grupo(-6.1,0.78,-2.4,0.15);BX(0.36,0.015,0.25,M('#3a3f45',.4,.3),0,0.008,0,nb);var tela=BX(0.36,0.23,0.012,M('#3a3f45',.4,.3),0,0.12,-0.12,nb);tela.rotation.x=-0.2;
livro(-6.9,0.78,-2.4,0.2,0.05,0.28,'#2B6CB0',0.3);livro(-6.9,0.83,-2.4,0.19,0.04,0.26,'#7a1f2b',0.1);
/* carteiras com cadernos, livros e mochilas */
var cores=['#2B6CB0','#1E8A8A','#7a1f2b','#C4A157','#3d4a5a','#5b7f3a'];
[[-0.6],[0.8],[2.2]].forEach(function(r,ri){[-8.3,-6.4,-4.5].forEach(function(x,ci){var z=r[0];BX(1.2,0.035,0.55,M('#e6dfd2',.55),x,0.75,z);[-0.55,0.55].forEach(function(o){BX(0.04,0.75,0.5,M('#3a3f45',.45,.4),x+o,0.375,z)});
 cadeira(x-0.28,z+0.55,Math.PI,'#2f3a4a');cadeira(x+0.28,z+0.55,Math.PI,'#2f3a4a');
 caderno(x-0.3,z,0.05+ci*0.1,cores[(ri+ci)%6],ri===0&&ci===1?cadernoTex():null);caneta(x-0.08,0.777,z+0.06,0.4,'#1f4e9a');
 if((ri+ci)%2===0)livro(x+0.3,0.768,z-0.05,0.2,0.04,0.27,cores[(ri*2+ci+1)%6],-0.2);
 if((ri+ci)%3===1){var gf=CY(0.035,0.035,0.2,M('#7fb3d5',.2,0,{transparent:true,opacity:.6}),x+0.45,0.87,z+0.1);gf.castShadow=false}
 if((ri*3+ci)%4===2){var mo=grupo(x+0.28,0.5,z+0.78,0.2);RB(0.3,0.4,0.16,0.05,M(cores[(ci+3)%6],.75),0,0.2,0,mo)}})});
/* janelas com luz do dia e persianas */
[-1.8,0.2,2.2].forEach(function(z){var j=janela(AXa+0.02,1.72,z,Math.PI/2,1.5,1.35,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#cfe3f2');gr.addColorStop(.7,'#eef5fa');gr.addColorStop(1,'#dfe9e2');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(120,150,120,.35)';for(var i=0;i<14;i++){g.beginPath();g.ellipse(Math.random()*w,h*.8+Math.random()*h*.25,40+Math.random()*50,30+Math.random()*30,0,0,7);g.fill()}});
 for(var k=0;k<7;k++)BX(0.02,0.012,1.5,M('#e9e9e6',.6),AXa+0.12,2.33-k*0.035,z).castShadow=false});
relogio(-6.4,2.62,AZa+0.03,0);
poster(function(g,w,h){g.fillStyle='#f6f3ea';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.font='500 '+Math.round(h*.07)+'px Jost';g.textAlign='center';g.fillText('MURAL',w/2,h*.1);
 [['#f3e3a0',.08,.2],['#cfe3f2',.52,.18],['#f6d1c8',.12,.55],['#d8ecd3',.55,.52]].forEach(function(p){g.fillStyle=p[0];g.fillRect(w*p[1],h*p[2],w*.36,h*.28);g.fillStyle='#55595e';for(var i=0;i<4;i++)g.fillRect(w*(p[1]+.03),h*(p[2]+.06+i*.05),w*.28,h*.012)})},1.2,0.9,-6.4,1.65,AZb-0.02,Math.PI);
placa('SALA 204 · BIOQUÍMICA',-3.6,2.55,AZb-0.03,Math.PI,1.0);

/* =====================================================================
   B · LABORATÓRIO DE AULAS PRÁTICAS  (x -1.8 a 5.4)
   ===================================================================== */
var BXa=-1.8,BXb=5.4,BZa=-3.4,BZb=3.4,BHT=3.0;
sala(BXa,BXb,BZa,BZb,BHT,{piso:texPiso('#c9ced0','rgba(96,104,110,.5)',false),pisoR:.35,parede:'#e4e8e9',teto:'#f5f5f3',paineis:[[0.2,-1.6],[3.4,-1.6],[0.2,1.5],[3.4,1.5]]});
var tampo=M('#202326',.35,.05,{envMapIntensity:.6}),arm=M('#eef0f0',.55);
/* duas ilhas centrais com prateleira de reagentes */
[-0.95,1.45].forEach(function(z,ii){BX(3.9,0.86,1.1,arm,1.8,0.43,z);BX(4.0,0.04,1.25,tampo,1.8,0.9,z);
 BX(3.8,0.02,0.22,M('#e6e9ea',.5),1.8,1.32,z);[-0.1,1.8,3.7].forEach(function(x){BX(0.03,0.44,0.03,alu,x,1.12,z)});
 for(var k=0;k<9;k++){var cor=['#8b5a2b','#2B6CB0','#e8e2d0','#5b7f3a','#7a1f2b'][k%5];CY(0.03,0.03,0.12,M(cor,.35,0,{transparent:true,opacity:.85}),0.1+k*0.42,1.39,z,null,14);CY(0.018,0.018,0.03,M('#1f2327',.5),0.1+k*0.42,1.46,z,null,12)}
 /* lado da frente: microscópios, tubos e vidraria */
 var zf=z+(ii?-0.3:0.3),ry=ii?Math.PI:0;
 [0.4,1.4,2.4,3.3].forEach(function(x,j){microscopio(x,0.92,zf,ry);
  rackTubos(x+0.32,0.92,zf,ry,['#6a3d9a','#c9302c','#e0b84a','#2B6CB0','#9aa3aa','#6a3d9a','#c9302c','#e0b84a'].slice(0,5+j%3));
  var lam=BX(0.08,0.004,0.12,vidro,x-0.25,0.925,zf);lam.castShadow=false});
 erlen(0.95,0.92,z,1.1,'#2b78c4');erlen(2.0,0.92,z+0.05,1.0,'#e7739b');erlen(3.0,0.92,z-0.04,1.2,'#e3c64b');
 frasco(1.75,0.92,z-0.12,0.04,0.12,null,'#2b78c4');frasco(2.6,0.92,z+0.1,0.035,0.1,null,null);
 var pis=grupo(0.2,0.92,z,0);CY(0.05,0.06,0.02,preto,0,0.01,0,pis);CY(0.006,0.006,0.16,inox,0,0.09,0,pis);var ch=new THREE.Mesh(new THREE.ConeGeometry(0.012,0.05,12),new THREE.MeshBasicMaterial({color:'#6aa8ff',transparent:true,opacity:.75}));ch.material.toneMapped=false;add(ch,0,0.195,0,pis,false)});
/* bancada de parede: espectrofotômetro manual, banho-maria e centrífuga */
BX(6.8,0.86,0.65,arm,1.8,0.43,BZa+0.35);BX(6.9,0.04,0.7,tampo,1.8,0.9,BZa+0.35);
var esp=grupo(-0.6,0.92,BZa+0.38,0);RB(0.5,0.2,0.36,0.03,M('#e8eaec',.4),0,0.1,0,esp);var dsp=new THREE.MeshBasicMaterial({map:cv(256,96,function(g,w,h){g.fillStyle='#0f2a1c';g.fillRect(0,0,w,h);g.font='500 54px Jost';g.fillStyle='#6df0a2';g.textAlign='center';g.textBaseline='middle';g.fillText('505 nm',w/2,h/2)})});dsp.toneMapped=false;PL(0.16,0.06,dsp,0.08,0.14,0.181,0,esp);
CY(0.03,0.03,0.025,preto,-0.12,0.2,0.05,esp);
var bm=grupo(0.4,0.92,BZa+0.38,0);RB(0.44,0.16,0.3,0.02,inox,0,0.08,0,bm);BX(0.38,0.01,0.24,M('#8fc3d9',.1,0,{transparent:true,opacity:.7}),0,0.158,0,bm);
var cf=grupo(1.3,0.92,BZa+0.4,0);CY(0.16,0.17,0.2,M('#e9ecee',.35),0,0.1,0,cf,30);CY(0.15,0.15,0.01,M('#5a6873',.1,0,{transparent:true,opacity:.5}),0,0.205,0,cf,30);
for(var k=0;k<6;k++)livro(2.2+k*0.06,0.92,BZa+0.3,0.05,0.24,0.18,['#2B6CB0','#7a1f2b','#1E8A8A','#3d4a5a','#C4A157','#5b7f3a'][k],Math.PI/2);
/* capela de exaustão */
var cp=grupo(4.6,0,BZa+0.45,0);BX(1.3,0.9,0.75,arm,0,0.45,0,cp);BX(1.36,0.04,0.8,tampo,0,0.9,0,cp);BX(1.36,1.3,0.06,M('#dfe3e4',.5),0,1.55,-0.36,cp);[-0.66,0.66].forEach(function(x){BX(0.06,1.3,0.8,M('#dfe3e4',.5),x,1.55,0,cp)});BX(1.36,0.3,0.8,M('#dfe3e4',.5),0,2.35,0,cp);
var vs=PL(1.24,0.75,vidro,0,1.45,0.37,0,cp);vs.castShadow=false;BX(1.26,0.04,0.05,alu,0,1.08,0.38,cp);
/* pia com lava-olhos */
var pg=grupo(-1.15,0,BZb-0.5,Math.PI);BX(0.9,0.86,0.6,arm,0,0.43,0,pg);BX(0.94,0.04,0.64,tampo,0,0.9,0,pg);BX(0.5,0.02,0.4,inox,0,0.925,0,pg);CY(0.014,0.014,0.25,inox,0,1.05,-0.22,pg);
/* placas e cartazes */
placa('LABORATÓRIO DE ENSINO',1.8,2.55,BZa+0.03,0,1.5);
poster(function(g,w,h){g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.fillRect(0,0,w,h*.16);g.fillStyle='#FAF8F4';g.font='500 '+Math.round(h*.065)+'px Jost';g.textAlign='center';g.fillText('BIOSSEGURANÇA',w/2,h*.1);
 g.fillStyle='#1C1A17';g.font='400 '+Math.round(h*.05)+'px Jost';['Jaleco fechado','Luvas e óculos','Cabelo preso','Nada de comer aqui','Descarte no lugar certo'].forEach(function(t,i){g.fillText(t,w/2,h*(.3+i*.13))})},0.9,1.2,BXb-0.02,1.65,0.6,-Math.PI/2);
poster(function(g,w,h){g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.font='500 '+Math.round(h*.06)+'px Jost';g.textAlign='center';g.fillText('CÉLULAS DO SANGUE',w/2,h*.1);
 [['#c94a4a',.25,.35,.09],['#b07fc4',.7,.35,.11],['#d9a1b8',.25,.7,.1],['#9d6cc0',.7,.7,.12]].forEach(function(c){g.fillStyle=c[0];g.beginPath();g.arc(w*c[1],h*c[2],w*c[3],0,7);g.fill();g.fillStyle='rgba(60,30,90,.6)';g.beginPath();g.arc(w*c[1]+4,h*c[2],w*c[3]*.45,0,7);g.fill()})},0.9,1.2,BXb-0.02,1.65,-1.1,-Math.PI/2);
relogio(BXb-0.03,2.5,2.4,-Math.PI/2);
/* banquetas */
[[0.4,-0.15],[2.6,-0.2],[0.6,0.7],[1.5,0.72]].forEach(function(p){var b=grupo(p[0],0,p[1],0),a=M('#2a3550',.6);CY(0.17,0.17,0.06,a,0,0.62,0,b);CY(0.022,0.022,0.52,inox,0,0.33,0,b);CY(0.2,0.22,0.03,preto,0,0.015,0,b)});

/* =====================================================================
   C · QUARTO DE ESTUDO À NOITE  (x 6.2 a 9.8)
   ===================================================================== */
var CXa=6.2,CXb=9.8,CZa=-2.0,CZb=2.0,CHT=2.7;
sala(CXa,CXb,CZa,CZb,CHT,{piso:texPiso('#7d6a55','rgba(40,30,20,.45)',true),pisoR:.55,envP:.12,parede:'#5d6470',envW:.08,teto:'#4a505a',tetoSombra:true,rod:'#3b3f46'});
/* janela com a cidade à noite */
janela(8.0,1.62,CZa+0.02,0,1.6,1.2,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b1426');gr.addColorStop(1,'#1d2b4a');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle='#111827';for(var i=0;i<9;i++){var bw=40+Math.random()*60,bh=h*(.25+Math.random()*.45),bx=i*w/9;g.fillRect(bx,h-bh,bw,bh);for(var k=0;k<14;k++){if(Math.random()<.45){g.fillStyle='rgba(255,214,140,'+(.5+Math.random()*.5)+')';g.fillRect(bx+6+Math.random()*(bw-12),h-bh+8+Math.random()*(bh-16),5,7);g.fillStyle='#111827'}}}
 g.fillStyle='#e8eef8';g.beginPath();g.arc(w*.82,h*.18,16,0,7);g.fill()});
/* escrivaninha, luminária, livros, notebook e caneca */
var md=M('#8a6f52',.55);BX(1.7,0.04,0.7,md,8.0,0.76,CZa+0.42);[[7.2,-1.83],[8.8,-1.83],[7.2,-1.27],[8.8,-1.27]].forEach(function(p){BX(0.05,0.74,0.05,M('#3a3f45',.4,.4),p[0],0.37,p[1])});
var lu=grupo(7.35,0.78,CZa+0.3,0);CY(0.08,0.09,0.02,preto,0,0.01,0,lu);var b1=CY(0.01,0.01,0.42,preto,0,0.22,0,lu);b1.rotation.z=0.2;var b2=CY(0.01,0.01,0.34,preto,0.12,0.48,0.08,lu);b2.rotation.x=0.9;
var cup=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.13,24,1,true),M('#1f2327',.5,0,{side:THREE.DoubleSide}));add(cup,0.14,0.56,0.16,lu);cup.rotation.x=0.5;
var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.03,12,10),new THREE.MeshBasicMaterial({color:'#ffd9a0'}));lamp.material.toneMapped=false;add(lamp,0.14,0.53,0.19,lu,false);
var luz=new THREE.PointLight('#ffc98a',1.6,4.2,2);luz.position.set(7.5,1.25,CZa+0.55);S.add(luz);
lombadas(7.6,0.78,CZa+0.2,0,[['BIOQUÍMICA',.055,.26,'#2B6CB0'],['HEMATOLOGIA',.05,.25,'#7a1f2b'],['IMUNOLOGIA',.06,.24,'#1E8A8A'],['MICROBIOLOGIA',.05,.26,'#3d4a5a'],['CONTROLE DE QUALIDADE',.065,.27,'#C4A157','#1C1A17']]);
livro(8.2,0.78,CZa+0.45,0.24,0.035,0.3,'#3d4a5a',0.25);livro(8.2,0.815,CZa+0.45,0.22,0.03,0.29,'#5b7f3a',0.1);
var ab=grupo(7.95,0.785,CZa+0.6,-0.15);var pg1=PL(0.2,0.28,new THREE.MeshStandardMaterial({map:cadernoTex(),roughness:.9}),-0.105,0.006,0,0,ab);pg1.rotation.x=-Math.PI/2;var pg2=PL(0.2,0.28,new THREE.MeshStandardMaterial({map:cadernoTex(),roughness:.9}),0.105,0.006,0,0,ab);pg2.rotation.x=-Math.PI/2;
caneta(7.75,0.79,CZa+0.62,0.6,'#e0b84a');caneta(7.7,0.79,CZa+0.67,0.2,'#e7739b');
var nt=grupo(8.55,0.78,CZa+0.42,-0.35);BX(0.34,0.015,0.24,M('#9aa0a6',.35,.6),0,0.008,0,nt);var tl=new THREE.MeshBasicMaterial({map:cv(512,320,function(g,w,h){g.fillStyle='#FAF8F4';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.fillRect(0,0,w,48);g.font='500 24px Jost';g.fillStyle='#FAF8F4';g.fillText('Revisão · Bioquímica',16,32);
 g.fillStyle='#1C1A17';g.font='400 20px Jost';['Interferentes: hemólise,','lipemia e icterícia','Branco de amostra','Calibração e controle'].forEach(function(t,i){g.fillText('• '+t,22,96+i*44)})})});tl.toneMapped=false;
var tela2=PL(0.33,0.21,tl,0,0.12,-0.115,0,nt);tela2.rotation.x=-0.25;BX(0.34,0.22,0.008,M('#9aa0a6',.35,.6),0,0.12,-0.12,nt).rotation.x=-0.25;
CY(0.04,0.035,0.09,M('#f4f1ea',.5),8.85,0.825,CZa+0.62);
[[7.0,1.95],[7.22,1.82],[8.7,2.05],[9.0,1.88]].forEach(function(p,i){var pn=PL(0.12,0.12,M(['#f3e3a0','#cfe3f2','#f6d1c8','#d8ecd3'][i],.8),p[0],p[1],CZa+0.012,0);pn.castShadow=false});
cadeira(8.7,-0.75,Math.PI-0.55,'#30343a');
/* estante com livros na parede lateral */
var es=grupo(CXb-0.2,0,0.6,-Math.PI/2);BX(1.2,1.9,0.32,M('#6f5a45',.6),0,0.95,0,es);[0.35,0.8,1.25,1.7].forEach(function(y,i){BX(1.12,0.03,0.3,M('#8a6f52',.55),0,y,0.01,es);
 var lb=[];for(var k=0;k<10;k++)lb.push(['',.04+Math.random()*.03,.22+Math.random()*.08,['#2B6CB0','#7a1f2b','#1E8A8A','#3d4a5a','#C4A157','#5b7f3a','#8b5a2b'][(k+i)%7]]);lombadas(-0.5,y+0.015,0.02,0,lb,es)});

/* ---------- mundo ---------- */
var env=new THREE.PMREMGenerator(R).fromScene(new THREE.RoomEnvironment(),0.04).texture;
var mc=document.createElement('canvas');mc.width=8;mc.height=8;
return {nome:'lab',porte:'F',G:S,col:[],mx0:-9.6,mz0:-3.4,mw:19.4,mh:6.8,lim:[-9.6,9.8,-3.4,3.4],camLim:null,setor:{},eqcam:{},ini:{x:-6.4,z:0.2},
 radEsc:.3,fundo:'#D9DEE2',distP:2.2,altP:1.7,distC:2.6,altC:1.8,lookY:1.3,ahead:.6,solPos:[-1,9,6],solAlvo:[0,0,0],real:true,env:env,mapa:mc,esteira:function(){},
 /* onde a pessoa fica em cada cena (x, z, para onde olha) */
 poses:{aula:[-7.35,0.1,Math.PI],pratica:[1.4,-0.02,Math.PI],estudo:[7.75,-0.82,Math.PI]},
 /* colegas de turma na aula prática (os mesmos avatares do laboratório, de jaleco) */
 npc:[{x:2.45,z:0.6,r:0,p:{uaL:-0.65,uaR:-0.8,faL:-1.05,faR:-0.9,sp:0.12,hd:0.28,mov:'L'}},{x:3.35,z:-0.08,r:Math.PI,p:{uaL:-0.7,uaR:-0.6,faL:-1.0,faR:-1.1,sp:0.1,hd:0.25,mov:'R'}}]};
};
