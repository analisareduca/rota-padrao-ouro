/* Laboratório realista (Rota Padrão Ouro) */
window.LABREAL=function(THREE,R){
'use strict';
var S=new THREE.Group();
var ANI=Math.min(8,R.capabilities.getMaxAnisotropy());
/* ---------- utilidades ---------- */
function lumC(c){var r=parseInt(c.substr(1,2),16)/255,g=parseInt(c.substr(3,2),16)/255,b=parseInt(c.substr(5,2),16)/255;return .2126*r+.7152*g+.0722*b}function claro(c){if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;var u=c.toUpperCase();if(u==='#6D1717')return c;if(u==='#1C1A17')return '#C4A157';if(lumC(c)<.2)return '#a7aeb4';return c}function convCor(c){if(typeof c!=='string')return c;var m,r,g,b,a=1,s=c.trim();if(s[0]==='#'){if(s.length===4){r=parseInt(s[1]+s[1],16);g=parseInt(s[2]+s[2],16);b=parseInt(s[3]+s[3],16)}else if(s.length>=7){r=parseInt(s.substr(1,2),16);g=parseInt(s.substr(3,2),16);b=parseInt(s.substr(5,2),16)}else return c}else if((m=s.match(/^rgba?\(([^)]+)\)/))){var v=m[1].split(',').map(parseFloat);r=v[0];g=v[1];b=v[2];if(v.length>3)a=v[3]}else return c;var o=invPx(r,g,b);return 'rgba('+o[0]+','+o[1]+','+o[2]+','+a+')'}function invPx(R,G,B){var r=R/255,g=G/255,b=B/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,h=0;if(mx!==mn){var dd=mx-mn;s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?((g-b)/dd+(g<b?6:0)):mx===g?((b-r)/dd+2):((r-g)/dd+4);h/=6}var L=s>.45&&l>.3&&l<.7?l:Math.min(.97,Math.max(.12,1-l*.92));if(s===0){var w=Math.round(L*255);return [w,w,w]}var q=L<.5?L*(1+s):L+s-L*s,pp=2*L-q;function f(tt){if(tt<0)tt+=1;if(tt>1)tt-=1;return tt<1/6?pp+(q-pp)*6*tt:tt<.5?q:tt<2/3?pp+(q-pp)*(2/3-tt)*6:pp}return [Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)]}function ctxClaro(x){if(x._claro)return;x._claro=1;['fillStyle','strokeStyle','shadowColor'].forEach(function(k){var d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,k);Object.defineProperty(x,k,{get:function(){return d.get.call(x)},set:function(v){d.set.call(x,convCor(v))},configurable:true})});var cg=x.createLinearGradient.bind(x),cr=x.createRadialGradient.bind(x);function wrapG(gr){var ad=gr.addColorStop.bind(gr);gr.addColorStop=function(o,c){ad(o,convCor(c))};return gr}x.createLinearGradient=function(){return wrapG(cg.apply(null,arguments))};x.createRadialGradient=function(){return wrapG(cr.apply(null,arguments))}}
function claroTela(t){try{var cvs=t&&t.image;if(!cvs||!cvs.getContext||cvs._claro)return;cvs._claro=1;var x=cvs.getContext('2d');var d=x.getImageData(0,0,cvs.width,cvs.height),p=d.data,sm=0,nn=0;for(var j=0;j<p.length;j+=64){sm+=(p[j]+p[j+1]+p[j+2])/765;nn++}if(nn&&sm/nn>.55)return;ctxClaro(x);for(var i=0;i<p.length;i+=4){var r=p[i]/255,g=p[i+1]/255,b=p[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,h=0;if(mx!==mn){var dd=mx-mn;s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?((g-b)/dd+(g<b?6:0)):mx===g?((b-r)/dd+2):((r-g)/dd+4);h/=6}var L=s>.45&&l>.3&&l<.7?l:Math.min(.97,Math.max(.12,1-l*.92));var q=L<.5?L*(1+s):L+s-L*s,pp=2*L-q;function f(tt){if(tt<0)tt+=1;if(tt>1)tt-=1;return tt<1/6?pp+(q-pp)*6*tt:tt<.5?q:tt<2/3?pp+(q-pp)*(2/3-tt)*6:pp}if(s===0){p[i]=p[i+1]=p[i+2]=L*255}else{p[i]=f(h+1/3)*255;p[i+1]=f(h)*255;p[i+2]=f(h-1/3)*255}}x.putImageData(d,0,0);t.needsUpdate=true}catch(e){}}
function M(c,r,m,x){c=claro(c);var a=new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:m||0,envMapIntensity:m>.5?1.15:.42});if(x)for(var k in x)a[k]=x[k];return a}
function add(me,x,y,z,p,sh){me.position.set(x,y,z);me.castShadow=sh!==false;me.receiveShadow=true;(p||S).add(me);return me}
function RB(w,h,d,r,m,x,y,z,p){return add(new THREE.Mesh(new THREE.RoundedBoxGeometry(w,h,d,3,r),m),x,y,z,p)}
function BX(w,h,d,m,x,y,z,p){return add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,p)}
function CY(rt,rb,h,m,x,y,z,p,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||28),m),x,y,z,p)}
function PL(w,h,m,x,y,z,ry,p){var me=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);me.position.set(x,y,z);me.rotation.y=ry||0;me.receiveShadow=true;(p||S).add(me);return me}
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');f(g,w,h);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;return t}
function TELA(t){claroTela(t);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function espaco(g,txt,x,y,sp){var tw=txt.split('').reduce(function(a,c){return a+g.measureText(c).width+sp},-sp),cx=x-tw/2;txt.split('').forEach(function(c){var w=g.measureText(c).width;g.fillText(c,cx+w/2,y);cx+=w+sp})}

/* ---------- texturas ---------- */
var texPiso=cv(1024,1024,function(g,w,h){g.fillStyle='#b2bdc4';g.fillRect(0,0,w,h);
 for(var i=0;i<26000;i++){var v=180+Math.random()*60|0;g.fillStyle='rgba('+v+','+(v+3)+','+(v+6)+','+(.18+Math.random()*.3)+')';g.fillRect(Math.random()*w,Math.random()*h,1.7,1.7)}
 g.strokeStyle='rgba(96,104,110,.6)';g.lineWidth=2.4;for(var k=0;k<=4;k++){g.beginPath();g.moveTo(k*256,0);g.lineTo(k*256,h);g.stroke();g.beginPath();g.moveTo(0,k*256);g.lineTo(w,k*256);g.stroke()}});
texPiso.wrapS=texPiso.wrapT=THREE.RepeatWrapping;
var texGran=cv(512,512,function(g,w,h){g.fillStyle='#dcdcd7';g.fillRect(0,0,w,h);for(var i=0;i<10000;i++){var v=150+Math.random()*90|0;g.fillStyle='rgba('+v+','+v+','+(v+5)+','+(.3+Math.random()*.45)+')';g.fillRect(Math.random()*w,Math.random()*h,1.4,1.4)}});
texGran.wrapS=texGran.wrapT=THREE.RepeatWrapping;texGran.repeat.set(1,8);
var texVent=cv(256,256,function(g,w,h){g.fillStyle='#d3d8dc';g.fillRect(0,0,w,h);g.fillStyle='rgba(70,78,86,.28)';for(var y=10;y<h;y+=16)g.fillRect(14,y,w-28,5)});
function placaTex(txt){return cv(1024,208,function(g,w,h){g.fillStyle='#FAF8F4';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,h-6,w,6);
 var fs=76;g.font='500 '+fs+'px Jost';while(g.measureText(txt).width+txt.length*13>w*.88){fs-=4;g.font='500 '+fs+'px Jost'}
 g.fillStyle='#1C1A17';g.textAlign='center';g.textBaseline='middle';espaco(g,txt,w/2,h*.44,13);g.fillStyle='#C4A157';g.fillRect(w/2-70,h*.74,140,4)})}
function rotulo(txt,cor){return cv(512,96,function(g,w,h){g.clearRect(0,0,w,h);g.font='500 40px Jost';g.fillStyle=cor||'#4a535b';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,8,h/2)})}
function ui(w,h,f){return cv(w,h,f)}
var telaBQ=ui(640,400,function(g,w,h){g.fillStyle='#0d1f33';g.fillRect(0,0,w,h);g.fillStyle='#173a5e';g.fillRect(0,0,w,56);g.font='500 26px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.fillText('BQ-800 · Bioquímica',20,29);
 g.fillStyle='#2ecc71';rr(g,w-170,14,150,30,15);g.fill();g.fillStyle='#062';g.font='500 18px Jost';g.fillText('Em análise',w-152,30);
 [['Glicose',18,24],['Colesterol',12,18],['Potássio',9,12],['Creatinina',15,20],['TGO',7,10]].forEach(function(r,i){var y=96+i*56;g.fillStyle='#cfe3f7';g.font='400 22px Jost';g.fillText(r[0],22,y);g.fillStyle='#1f4a72';rr(g,210,y-10,300,20,10);g.fill();g.fillStyle='#38bdf8';rr(g,210,y-10,300*r[1]/r[2],20,10);g.fill();g.fillStyle='#e6f1fb';g.fillText(r[1]+'/'+r[2],528,y)});
 g.fillStyle='#8fb3d6';g.font='400 18px Jost';g.fillText('Racks na esteira: 6 · Reagentes OK · 142 testes/h',22,h-22)});
var telaLIS=ui(700,420,function(g,w,h){g.fillStyle='#f7f8fa';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,0,w,58);g.font='500 26px Jost';g.fillStyle='#0B0B0C';g.textBaseline='middle';g.fillText('LIS · Aurora Apoio',20,30);g.fillStyle='#C4A157';g.fillRect(0,58,w,4);
 g.font='500 18px Jost';g.fillStyle='#6b7280';['Amostra','Exame','Resultado','Status'].forEach(function(t,i){g.fillText(t,[20,170,360,540][i],88)});
 [['LV-0416','PTH','38 pg/mL','Liberado','#16a34a'],['LE-2231','Vitamina D','24 ng/mL','Liberado','#16a34a'],['LE-2241','Lítio','2,4 mmol/L','Crítico','#dc2626'],['LV-0417','Anti-TPO','—','Em análise','#d97706'],['LE-2240','Testosterona','—','Em análise','#d97706'],['LV-0418','Vitamina B12','412 pg/mL','Liberado','#16a34a']].forEach(function(r,i){var y=128+i*48;g.fillStyle=i%2?'#ffffff':'#eef1f5';g.fillRect(10,y-22,w-20,44);g.fillStyle='#1f2937';g.font='400 21px Jost';g.fillText(r[0],20,y);g.fillText(r[1],170,y);g.fillText(r[2],360,y);g.fillStyle=r[4];rr(g,536,y-14,130,28,14);g.fill();g.fillStyle='#fff';g.font='500 16px Jost';g.fillText(r[3],550,y)})});
var telaHM=ui(420,300,function(g,w,h){g.fillStyle='#10202c';g.fillRect(0,0,w,h);g.fillStyle='#e67e22';g.fillRect(0,0,w,46);g.font='500 22px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.fillText('HM-500 · Hematologia',14,24);
 [['WBC','7,2'],['RBC','4,81'],['HGB','13,9'],['PLT','245']].forEach(function(r,i){var y=84+i*52;g.fillStyle='#9fb6c8';g.font='400 22px Jost';g.fillText(r[0],18,y);g.fillStyle='#fff';g.font='500 30px Jost';g.fillText(r[1],140,y);g.strokeStyle='#38bdf8';g.lineWidth=3;g.beginPath();for(var k=0;k<60;k++){var xx=250+k*2.5,yy=y+10-Math.exp(-Math.pow((k-22-i*4)/9,2))*30;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()})});
var telaIM=ui(320,420,function(g,w,h){g.fillStyle='#0f2a2a';g.fillRect(0,0,w,h);g.fillStyle='#1E8A8A';g.fillRect(0,0,w,50);g.font='500 22px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.fillText('IM-300 · Imunoensaio',14,26);
 ['TSH','T4 livre','β-hCG','Ferritina','Vitamina D'].forEach(function(t,i){var y=92+i*58;g.fillStyle='#bfe6e6';g.font='400 22px Jost';g.fillText(t,16,y);g.fillStyle=i<2?'#2ecc71':'#f1c40f';rr(g,200,y-12,100,24,12);g.fill();g.fillStyle='#062';g.font='500 15px Jost';g.fillText(i<2?'pronto':'na fila',214,y)})});
var telaCG=ui(256,160,function(g,w,h){g.fillStyle='#14222e';g.fillRect(0,0,w,h);g.font='500 22px Jost';g.fillStyle='#7dd3fc';g.textBaseline='middle';g.fillText('Coagulação',14,26);g.fillStyle='#fff';g.font='500 30px Jost';g.fillText('TP 12,8 s',14,78);g.font='400 22px Jost';g.fillStyle='#cbd5e1';g.fillText('INR 1,0',14,122)});
var telaCF=ui(200,90,function(g,w,h){g.fillStyle='#0b1418';g.fillRect(0,0,w,h);g.font='500 30px Jost';g.fillStyle='#4ade80';g.textBaseline='middle';g.fillText('3.500 rpm',14,32);g.font='400 22px Jost';g.fillStyle='#a7f3d0';g.fillText('10:00 min',14,66)});
var roCanvas=null,telaRO=ui(360,220,function(g,w,h){roCanvas=g.canvas;desenhaRO(g,w,h,'ok')});
function desenhaRO(g,w,h,est,v){var al=est==='vazio',alta=est==='alta';g.fillStyle='#0d1f33';g.fillRect(0,0,w,h);g.font='500 24px Jost';g.fillStyle='#93c5fd';g.textBaseline='middle';g.textAlign='left';g.fillText('Água reagente',16,30);
 if(al){g.fillStyle='#ff6b6b';g.font='500 40px Jost';g.fillText('Reservatório 0%',16,94);g.font='400 22px Jost';g.fillStyle='#fca5a5';g.fillText('Bomba desligada · 03:12',16,148);g.fillStyle='#e74c3c'}
 else{g.fillStyle=alta?'#ff6b6b':'#fff';g.font='500 42px Jost';g.fillText((alta?(v||'2,4'):'0,06')+' µS/cm',16,96);g.font='400 21px Jost';g.fillStyle=alta?'#fca5a5':'#cbd5e1';g.fillText(alta?'Acima do limite de 0,1 µS/cm':'Condutividade na saída · 25 °C',16,150);g.fillStyle=alta?'#e74c3c':'#2ecc71'}
 g.beginPath();g.arc(w-36,30,12,0,7);g.fill()}
function estadoRO(est,v){if(!roCanvas)return;var g=roCanvas.getContext('2d');desenhaRO(g,roCanvas.width,roCanvas.height,est,v);telaRO.needsUpdate=true}
var telaGEL=ui(160,64,function(g,w,h){g.fillStyle='#071018';g.fillRect(0,0,w,h);g.font='500 38px Jost';g.fillStyle='#38bdf8';g.textBaseline='middle';g.fillText('4,2 °C',12,34)});
var texCracha=cv(128,184,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,0,w,30);g.fillStyle='#1C1A17';g.fillRect(0,30,w,6);g.fillStyle='#c9cfd4';g.fillRect(34,52,60,70);g.fillStyle='#1C1A17';g.fillRect(20,136,88,8);g.fillStyle='#9aa1a8';g.fillRect(28,152,72,6)});
var texRotFrasco=cv(64,64,function(g,w,h){g.fillStyle='#fbfbf7';g.fillRect(0,0,w,h);g.fillStyle='#2B6CB0';g.fillRect(0,8,w,10);g.fillStyle='#9aa1a8';g.fillRect(6,30,52,4);g.fillRect(6,40,40,4)});

/* ---------- materiais ---------- */
var casco=M('#e9ecee',.3,0,{envMapIntensity:.55}),casco2=M('#d6dbdf',.4),cinzaE=M('#58616a',.45,.2),deck=M('#8d969d',.42,.35),inox=M('#cdd2d6',.24,.92),preto=M('#1f2327',.42,.15),
 azulF=M('#2B6CB0',.4),tealM=M('#1E8A8A',.4),laranja=M('#e67e22',.45),armario=M('#f1f1ee',.55),parede=M('#dfe3e3',.95),alu=M('#b8bec3',.34,.85),branco=M('#f6f6f3',.5);
var acril=new THREE.MeshStandardMaterial({color:'#5a6873',roughness:.05,metalness:0,transparent:true,opacity:.3,envMapIntensity:1.2});
var vidro=new THREE.MeshStandardMaterial({color:'#d4e6ef',roughness:.02,metalness:0,transparent:true,opacity:.09,envMapIntensity:1.1,side:THREE.DoubleSide,depthWrite:false});
var vidroTubo=new THREE.MeshStandardMaterial({color:'#e9f1f5',roughness:.05,transparent:true,opacity:.55});
var soro=M('#e6b94f',.35),sangue=M('#6d1717',.35),verdeLED=new THREE.MeshBasicMaterial({color:'#39d26b',toneMapped:false});
var CAPS=['#8E7CC3','#C0392B','#F1C40F','#4A90D9','#95A5A6','#2E9E5B'];

/* ---------- sala ---------- */
var Xa=-3.6,Xb=2.6,Za=-5.2,Zb=8.5,HT=3.0;
texPiso.repeat.set((Xb-Xa)/2.4,(Zb-Za)/2.4);
var piso=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M('#d9e0e4',.2,0,{map:texPiso,envMapIntensity:.9}));piso.rotation.x=-Math.PI/2;piso.position.set((Xa+Xb)/2,0,(Za+Zb)/2);piso.receiveShadow=true;S.add(piso);
PL(Zb-Za,HT,parede,Xa,HT/2,(Za+Zb)/2,Math.PI/2);PL(Zb-Za,HT,parede,Xb,HT/2,(Za+Zb)/2,-Math.PI/2);PL(Xb-Xa,HT,parede,(Xa+Xb)/2,HT/2,Za,0);PL(Xb-Xa,HT,parede,(Xa+Xb)/2,HT/2,Zb,Math.PI);
var teto=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M('#f5f5f3',.95));teto.rotation.x=Math.PI/2;teto.position.set((Xa+Xb)/2,HT,(Za+Zb)/2);S.add(teto);
var rod=M('#a9b0b6',.5);[[0.02,Zb-Za,Xa+0.01,(Za+Zb)/2],[0.02,Zb-Za,Xb-0.01,(Za+Zb)/2]].forEach(function(r){BX(r[0],0.1,r[1],rod,r[2],0.05,r[3]).castShadow=false;BX(r[0]+0.02,0.14,r[1],M('#d5dade',.5),r[2],0.95,r[3]).castShadow=false});
BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Za+0.01).castShadow=false;BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Zb-0.01).castShadow=false;
var led=new THREE.MeshBasicMaterial({color:'#ffffff'});
for(var zz=-3.9;zz<=7.6;zz+=2.3)[-2.0,0.0,1.7].forEach(function(xx){var p=new THREE.Mesh(new THREE.PlaneGeometry(1.18,0.58),led);p.rotation.x=Math.PI/2;p.position.set(xx,HT-0.006,zz);S.add(p);BX(1.24,0.012,0.64,M('#dfe2e5',.5),xx,HT-0.004,zz).castShadow=false});

/* ---------- luz de preenchimento (só no laboratório) ---------- */
var fill=new THREE.DirectionalLight('#e6eeff',0.22);fill.position.set(-4,6,-3);S.add(fill);
/* ---------- placas penduradas ---------- */
function placa(txt,x,z,w,ry){var g=new THREE.Group();g.position.set(x,2.42,z);g.rotation.y=ry||0;S.add(g);var t=placaTex(txt);w=w||1.35;
 var mb=new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18});
 g.add(new THREE.Mesh(new THREE.BoxGeometry(w,w*0.203,0.03),M('#1C1A17',.6)));
 var f1=new THREE.Mesh(new THREE.PlaneGeometry(w,w*0.203),mb);f1.position.z=0.016;g.add(f1);var f2=f1.clone();f2.rotation.y=Math.PI;f2.position.z=-0.016;g.add(f2);
 [-w*.38,w*.38].forEach(function(dx){var r=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,0.46,6),alu);r.position.set(dx,0.36,0);g.add(r)});return g}

/* ---------- esteira de automação ---------- */
var TX=-2.0,TZ0=-3.3,TZ1=6.2,TL=TZ1-TZ0,TZC=(TZ0+TZ1)/2;
RB(0.3,0.1,TL,0.02,casco2,TX,0.93,TZC);BX(0.09,0.012,TL,cinzaE,TX,0.986,TZC);
for(var z=TZ0+0.3;z<TZ1;z+=1.5){BX(0.05,0.88,0.05,inox,TX-0.09,0.44,z);BX(0.05,0.88,0.05,inox,TX+0.09,0.44,z)}
PL(TL,0.07,acril,TX+0.155,1.02,TZC,Math.PI/2).castShadow=false;PL(TL,0.07,acril,TX-0.155,1.02,TZC,-Math.PI/2).castShadow=false;
RB(0.9,1.05,1.0,0.03,casco,TX-0.05,0.525,TZ1+0.45);BX(0.012,0.5,0.8,M('#ffffff',.5,0,{map:texVent}),TX+0.405,0.42,TZ1+0.45);
PL(0.5,0.09,new THREE.MeshBasicMaterial({map:rotulo('Entrada · amostras dos clientes'),transparent:true}),TX+0.407,0.86,TZ1+0.45,Math.PI/2);
var carregs=[],pucMat=M('#f4f4f2',.4);
for(var i=0;i<26;i++){var g=new THREE.Group();S.add(g);CY(0.034,0.034,0.03,pucMat,0,0,0,g);var tb=CY(0.0078,0.0078,0.1,vidroTubo,0,0.065,0,g);tb.castShadow=false;
 CY(0.0066,0.0066,0.055,i%3?soro:sangue,0,0.045,0,g);CY(0.0088,0.0088,0.022,M(CAPS[i%6],.45),0,0.124,0,g);g.userData.mover=true;carregs.push({g:g,o:i/26})}
function moveEsteira(t){carregs.forEach(function(c){var u=((c.o+t*0.042)%1+1)%1;c.g.position.set(TX,1.0,TZ1-0.2-u*(TL-0.4))})}

/* ---------- analisador de bioquímica ---------- */
/* 13/dez/2026: detalhes realistas dos analisadores grandes (braços com agulha, anel de cubetas, carrosséis de reagente, racks, portas, galões) */
function q3tubo(pts,r,cor,p){var cur=new THREE.CatmullRomCurve3(pts.map(function(a){return new THREE.Vector3(a[0],a[1],a[2])}));var me=new THREE.Mesh(new THREE.TubeGeometry(cur,24,r,6,false),M(cor,.5));me.castShadow=false;p.add(me);return me}
function q3rack(x,y,z,n,p,tampas){var g=new THREE.Group();g.position.set(x,y,z);p.add(g);BX(0.05,0.035,0.024*n+0.02,M('#e9edf0',.45),0,0.017,0,g);BX(0.052,0.006,0.024*n+0.022,M('#2b6cb0',.5),0,0.036,0,g).castShadow=false;
 var cs=tampas||['#c0392b','#8E7CC3','#f1c40f','#2b6cb0','#7f8c8d','#27ae60'];for(var k=0;k<n;k++){var zz=-0.012*n+0.012+k*0.024;CY(0.0068,0.0068,0.09,M('#eef3f6',.2),0,0.075,zz,g).castShadow=false;CY(0.006,0.006,0.045,M(k%3?'#f3d27a':'#8a1d1d',.5),0,0.055,zz,g);CY(0.0078,0.0078,0.02,M(cs[k%cs.length],.45),0,0.128,zz,g)}return g}
function q3braco(x,z,yb,h,len,ang,p){var g=new THREE.Group();g.position.set(x,yb,z);p.add(g);CY(0.022,0.026,h,M('#d6dbdf',.35,.2),0,h/2,0,g);var a=new THREE.Group();a.position.set(0,h,0);a.rotation.y=ang||0;g.add(a);
 RB(len,0.045,0.05,0.012,M('#e9ecef',.35),len/2-0.02,0,0,a);CY(0.004,0.004,0.12,M('#cdd2d6',.25,.8),len-0.04,-0.075,0,a);BX(0.012,0.012,0.03,M('#39d26b',.4),len-0.04,0.03,0,a).castShadow=false;return g}
function q3anel(x,y,z,r,n,p){var b=CY(r+0.03,r+0.03,0.03,M('#3c444b',.5,.2),x,y,z,p);var inst=new THREE.InstancedMesh(new THREE.BoxGeometry(0.014,0.05,0.022),new THREE.MeshStandardMaterial({color:'#dfeff7',roughness:.1,transparent:true,opacity:.75}),n),d=new THREE.Object3D();
 for(var k=0;k<n;k++){var a=k/n*Math.PI*2;d.position.set(x+Math.cos(a)*r,y+0.04,z+Math.sin(a)*r);d.rotation.y=-a;d.updateMatrix();inst.setMatrixAt(k,d.matrix)}p.add(inst);
 var luz=new THREE.Mesh(new THREE.TorusGeometry(r,0.006,6,48),new THREE.MeshBasicMaterial({color:'#9fd6ff',toneMapped:false}));luz.rotation.x=Math.PI/2;luz.position.set(x,y+0.017,z);p.add(luz);return b}
function q3reag(x,y,z,r,n,p,cor){CY(r+0.02,r+0.02,0.04,M('#2f3a44',.45,.2),x,y,z,p);var cs=cor||['#f4f4ef','#2b6cb0','#f4f4ef','#e8eef3','#c0392b','#f4f4ef'];
 for(var k=0;k<n;k++){var a=k/n*Math.PI*2;var bx=BX(0.034,0.07,0.05,M(cs[k%cs.length],.45),x+Math.cos(a)*r*0.72,y+0.055,z+Math.sin(a)*r*0.72,p);bx.rotation.y=-a;CY(0.008,0.008,0.012,M('#7f8c8d',.4),x+Math.cos(a)*r*0.72,y+0.096,z+Math.sin(a)*r*0.72,p)}
 var t=CY(r+0.024,r+0.024,0.012,new THREE.MeshStandardMaterial({color:'#7d8b96',roughness:.15,transparent:true,opacity:.35}),x,y+0.115,z,p);t.castShadow=false;CY(0.018,0.018,0.01,M('#1f2327',.5),x,y+0.123,z,p)}
function q3portas(x,y0,h,z0,z1,n,p,cor){var w=(z1-z0)/n,mc=M(cor||'#eef1f3',.4);for(var k=0;k<n;k++){var zc=z0+w*(k+0.5);RB(0.016,h,w-0.012,0.006,mc,x,y0+h/2,zc,p);BX(0.012,0.12,0.012,M('#b7bdc2',.35,.6),x+0.012,y0+h*0.62,zc+(k%2?-1:1)*(w/2-0.05),p)}BX(0.01,0.05,z1-z0,M('#9aa3aa',.6),x+0.002,y0-0.03,(z0+z1)/2,p).castShadow=false}
function q3galao(x,z,cor,p,lbl){var g=new THREE.Group();g.position.set(x,0,z);p.add(g);RB(0.2,0.3,0.15,0.03,M(cor,.45),0,0.15,0,g);CY(0.022,0.022,0.04,M('#f4f4ef',.4),0.05,0.32,0,g);BX(0.07,0.025,0.03,M(cor,.45),-0.04,0.3,0,g);if(lbl)BX(0.004,0.08,0.1,M(lbl,.5),0.101,0.17,0,g).castShadow=false;return g}
function q3torre(x,y,z,p){CY(0.01,0.01,0.12,M('#cdd2d6',.3,.6),x,y+0.06,z,p);[['#39d26b',0,1],['#f1c40f',1,0],['#e74c3c',2,0]].forEach(function(c){CY(0.024,0.024,0.038,c[2]?new THREE.MeshBasicMaterial({color:c[0],toneMapped:false}):M(c[0],.4),x,y+0.14+c[1]*0.04,z,p)})}
function q3teclado(x,y,z,p){BX(0.16,0.012,0.42,M('#e5e7ea',.5),x,y,z,p);for(var k=0;k<4;k++)BX(0.11,0.004,0.36,M('#cfd4d8',.5),x-0.04+k*0.028,y+0.008,z,p).castShadow=false}

function bioquimica(x,z){var g=new THREE.Group();g.position.set(x,0,z);S.add(g);
 RB(0.86,0.9,1.9,0.035,casco,0,0.47,0,g);q3portas(0.432,0.06,0.62,-0.9,0.9,3,g);BX(0.84,0.06,1.86,cinzaE,0,0.03,0,g);
 BX(0.86,0.04,1.9,deck,0,0.935,0,g);var cap=RB(0.82,0.3,1.84,0.06,acril,0,1.1,0,g);cap.castShadow=false;
 [-0.45,0.42].forEach(function(dz){CY(0.24,0.24,0.05,M('#3c444b',.5,.2),0,0.98,dz,g);
  var inst=new THREE.InstancedMesh(new THREE.BoxGeometry(0.045,0.075,0.052),M('#f5f5f0',.5),18),d=new THREE.Object3D();
  for(var k=0;k<18;k++){var a=k/18*Math.PI*2;d.position.set(Math.cos(a)*0.18,1.04,dz+Math.sin(a)*0.18);d.rotation.y=-a;d.updateMatrix();inst.setMatrixAt(k,d.matrix)}inst.castShadow=true;g.add(inst)});
 CY(0.018,0.018,0.2,inox,-0.25,1.06,0,g);BX(0.05,0.035,0.55,M('#e3e6e8',.4),-0.1,1.17,0,g);
 BX(0.01,0.018,1.6,verdeLED,0.433,0.86,0,g);BX(0.012,0.026,1.86,azulF,0.433,0.905,0,g);
 PL(0.5,0.09,new THREE.MeshBasicMaterial({map:rotulo('BQ-800 · Bioquímica'),transparent:true}),0.437,0.76,-0.55,Math.PI/2,g);
 RB(0.52,0.14,0.32,0.02,casco2,0.66,0.96,0.55,g);
 [['#39d26b',1.33],['#f1c40f',1.37],['#e74c3c',1.41]].forEach(function(c,i){CY(0.026,0.026,0.04,i?M(c[0],.4):new THREE.MeshBasicMaterial({color:c[0],toneMapped:false}),0.3,c[1],-0.82,g)});CY(0.01,0.01,0.12,inox,0.3,1.25,-0.82,g);
 CY(0.02,0.02,0.5,inox,0.33,1.18,0.88,g);BX(0.34,0.03,0.04,inox,0.47,1.42,0.88,g);
 RB(0.045,0.36,0.56,0.012,preto,0.64,1.5,0.88,g);PL(0.52,0.32,TELA(telaBQ),0.664,1.5,0.88,Math.PI/2,g);
 q3anel(0.12,0.95,0,0.15,40,g);q3braco(-0.3,-0.2,0.95,0.2,0.34,0.35,g);q3braco(-0.3,0.22,0.95,0.2,0.34,-0.35,g);q3braco(0.3,0.45,0.95,0.2,0.26,2.3,g);BX(0.08,0.05,0.1,M('#cdd2d6',.35,.4),0.3,0.975,0.2,g);
 q3rack(0.55,1.03,0.55,10,g);q3rack(0.73,1.03,0.55,10,g);q3galao(-0.14,-1.12,'#f4f4ef',g,'#2b6cb0');q3galao(0.14,-1.12,'#5da2d5',g);q3tubo([[-0.1,0.33,-1.12],[-0.1,0.6,-1.02],[-0.1,0.5,-0.96]],0.006,'#e6e9eb',g);q3tubo([[0.19,0.33,-1.12],[0.19,0.55,-1.0],[0.19,0.4,-0.96]],0.006,'#e6e9eb',g);return g}
bioquimica(-2.92,2.6);
/* ---------- imunoensaio ---------- */
function imuno(x,z){var g=new THREE.Group();g.position.set(x,0,z);S.add(g);
 RB(0.8,1.32,1.25,0.04,casco,0,0.66,0,g);q3portas(0.402,0.06,0.6,-0.6,0.6,2,g);BX(0.78,0.06,1.2,cinzaE,0,0.03,0,g);
 BX(0.02,0.36,0.44,M('#1c2228',.6),0.385,1.02,-0.22,g);var j=PL(0.44,0.38,acril,0.406,1.02,-0.22,Math.PI/2,g);j.castShadow=false;
 var disco=CY(0.16,0.16,0.03,M('#d9dde0',.4),0.33,1.02,-0.22,g);disco.rotation.z=Math.PI/2;
 var ts=new THREE.Group();ts.position.set(0.37,1.4,0.3);ts.rotation.z=0.5;g.add(ts);BX(0.03,0.27,0.37,preto,0,0,0,ts);PL(0.25,0.34,TELA(telaIM),0.0155,0,0,Math.PI/2,ts);
 BX(0.012,0.026,1.2,tealM,0.403,1.22,0,g);BX(0.01,0.018,0.9,verdeLED,0.403,1.18,0,g);
 PL(0.44,0.08,new THREE.MeshBasicMaterial({map:rotulo('IM-300 · Imunoensaio'),transparent:true}),0.407,0.76,0.25,Math.PI/2,g);
 RB(0.5,0.14,0.3,0.02,casco2,0.62,0.96,0.35,g);
 RB(0.32,0.1,0.38,0.02,M('#eef1f3',.4),-0.14,1.37,-0.28,g);var tq=RB(0.3,0.02,0.36,0.01,new THREE.MeshStandardMaterial({color:'#7d8b96',roughness:.15,transparent:true,opacity:.4}),-0.14,1.43,-0.28,g);tq.castShadow=false;for(var k=0;k<14;k++)BX(0.03,0.03,0.03,M('#f7f7f4',.5),-0.25+(k%5)*0.055,1.405,-0.42+Math.floor(k/5)*0.12,g).castShadow=false;
 q3rack(0.55,1.03,0.35,8,g);q3rack(0.72,1.03,0.35,8,g);q3torre(-0.3,1.32,0.5,g);BX(0.004,0.07,0.07,M('#f1c40f',.5),0.414,0.3,0.32,g).castShadow=false;q3galao(-0.14,0.8,'#f4f4ef',g,'#1E8A8A');q3tubo([[-0.1,0.33,0.8],[-0.1,0.55,0.7],[-0.1,0.45,0.64]],0.006,'#e6e9eb',g);return g}
imuno(-2.95,-0.7);
placa('BIOQUÍMICA',-2.35,2.6);placa('IMUNOLOGIA',-2.35,-0.7);

/* ---------- bancada da direita ---------- */
var BX0=1.7,BD=0.78,BZ0=-2.7,BZ1=4.9,BXC=BX0+BD/2;
add(new THREE.Mesh(new THREE.BoxGeometry(BD,0.04,BZ1-BZ0),M('#ffffff',.3,0,{map:texGran})),BXC,0.9,(BZ0+BZ1)/2);
for(var zc=BZ0+0.31;zc<BZ1-0.2;zc+=0.62){RB(0.72,0.84,0.58,0.012,armario,BXC+0.02,0.43,zc);
 [0.28,0.56].forEach(function(y){BX(0.006,0.006,0.55,M('#b7bdc2',.6),BX0+0.03,y,zc).castShadow=false});BX(0.02,0.015,0.18,inox,BX0+0.02,0.74,zc);BX(0.02,0.015,0.18,inox,BX0+0.02,0.42,zc)}
BX(0.02,0.6,BZ1-BZ0,M('#e6e9eb',.6),Xb-0.01,1.22,(BZ0+BZ1)/2).castShadow=false;
[1.58,1.95].forEach(function(y){BX(0.32,0.025,BZ1-BZ0,branco,Xb-0.16,y,(BZ0+BZ1)/2)});
(function(){var cores=['#8a5a2b','#f4f4ef','#2b6cb0','#8a5a2b','#dfe7ea','#c0392b'],geo=new THREE.CylinderGeometry(0.035,0.035,0.16,16),n=0;
 var inst=new THREE.InstancedMesh(geo,M('#ffffff',.25,0,{map:texRotFrasco}),70),d=new THREE.Object3D(),col=new THREE.Color();
 [1.58,1.95].forEach(function(y){for(var z=BZ0+0.2;z<BZ1-0.1;z+=0.21){if(Math.random()<.18)continue;d.position.set(Xb-0.16+(Math.random()-.5)*0.08,y+0.093,z);d.updateMatrix();inst.setMatrixAt(n,d.matrix);inst.setColorAt(n,col.set(cores[n%6]));n++;if(n>=70)return}});
 inst.count=n;inst.castShadow=true;S.add(inst);
 var bx=new THREE.InstancedMesh(new THREE.BoxGeometry(0.2,0.12,0.14),M('#ffffff',.6),24),cb=['#e8eef3','#2B6CB0','#f1c40f','#ffffff','#1E8A8A','#e74c3c'];n=0;
 for(var z=BZ0+0.4;z<BZ1;z+=0.55){d.position.set(Xb-0.16,1.95+0.21+0.06,z);d.rotation.y=(Math.random()-.5)*.2;d.updateMatrix();bx.setMatrixAt(n,d.matrix);bx.setColorAt(n,col.set(cb[n%6]));n++}bx.count=n;bx.castShadow=true;S.add(bx)})();
var TOPO=0.92;
/* hematologia 5 partes com amostrador automático (13/dez/2026) */
(function(z){var g=new THREE.Group();S.add(g);RB(0.6,0.56,0.78,0.03,casco,2.1,TOPO+0.28,z,g);BX(0.012,0.026,0.76,laranja,1.797,TOPO+0.5,z,g);
 RB(0.03,0.16,0.2,0.01,M('#c9d3da',.2),1.795,TOPO+0.33,z-0.16,g);var jv=PL(0.18,0.14,new THREE.MeshStandardMaterial({color:'#8fa3b0',roughness:.05,transparent:true,opacity:.45}),1.778,TOPO+0.33,z-0.16,-Math.PI/2,g);jv.castShadow=false;CY(0.003,0.003,0.09,M('#cdd2d6',.25,.8),1.77,TOPO+0.32,z-0.16,g);BX(0.02,0.018,0.04,M('#e9ecef',.4),1.77,TOPO+0.375,z-0.16,g);BX(0.004,0.014,0.06,new THREE.MeshBasicMaterial({color:'#39d26b',toneMapped:false}),1.795,TOPO+0.43,z-0.16,g).castShadow=false;
 BX(0.18,0.03,0.92,casco2,1.71,TOPO+0.015,z,g);BX(0.005,0.012,0.88,M('#9aa3aa',.5),1.62,TOPO+0.036,z,g).castShadow=false;
 q3rack(1.69,TOPO+0.03,z-0.22,10,g,['#8E7CC3']);q3rack(1.74,TOPO+0.03,z+0.18,10,g,['#8E7CC3']);
 var ts=new THREE.Group();ts.position.set(1.84,TOPO+0.66,z+0.2);ts.rotation.z=-0.45;g.add(ts);BX(0.025,0.22,0.32,preto,0,0,0,ts);PL(0.3,0.2,TELA(telaHM),-0.0135,0,0,-Math.PI/2,ts);
 RB(0.18,0.08,0.22,0.02,M('#f2f2f0',.45),2.14,TOPO+0.6,z-0.24,g);BX(0.002,0.06,0.12,M('#ffffff',.6),2.05,TOPO+0.66,z-0.24,g).castShadow=false;
 [['#f4f4ef',0.26],['#5da2d5',0.2],['#e8b4c8',0.16]].forEach(function(b,i){var bz=z+0.5+i*0.0,bx=1.95+i*0.13;CY(0.05,0.05,b[1],M(b[0],.4),bx,TOPO+b[1]/2,bz,g);CY(0.018,0.018,0.03,M('#7f8c8d',.4),bx,TOPO+b[1]+0.015,bz,g);q3tubo([[bx,TOPO+b[1]+0.03,bz],[bx,TOPO+b[1]+0.12,bz-0.06],[2.1,TOPO+0.4,z+0.39]],0.004,'#e6e9eb',g)});
 PL(0.4,0.07,new THREE.MeshBasicMaterial({map:rotulo('HM-500 · 5 partes'),transparent:true}),1.798,TOPO+0.2,z+0.18,-Math.PI/2,g);
 g.traverse(function(o){if(o.isMesh)o.receiveShadow=true})})(3.95);
/* LIS */
(function(z){BX(0.16,0.012,0.22,M('#c4c9cd',.4,.6),2.14,TOPO+0.006,z);BX(0.04,0.2,0.05,M('#c4c9cd',.4,.6),2.16,TOPO+0.1,z);RB(0.045,0.36,0.6,0.01,preto,2.12,TOPO+0.36,z);PL(0.56,0.33,TELA(telaLIS),2.096,TOPO+0.36,z,-Math.PI/2);
 BX(0.16,0.02,0.46,M('#e5e7ea',.5),1.9,TOPO+0.012,z);BX(0.1,0.025,0.06,M('#e5e7ea',.5),1.92,TOPO+0.014,z+0.36);
 RB(0.22,0.14,0.18,0.02,M('#f2f2f0',.45),2.17,TOPO+0.07,z+0.6);BX(0.003,0.02,0.1,preto,2.06,TOPO+0.08,z+0.6)})(2.85);
/* centrífuga */
(function(z){var c=CY(0.24,0.25,0.3,casco2,2.06,TOPO+0.15,z,null,40);var tampa=new THREE.Mesh(new THREE.SphereGeometry(0.235,40,16,0,Math.PI*2,0,Math.PI/2),casco);tampa.scale.y=0.32;add(tampa,2.06,TOPO+0.3,z);
 RB(0.07,0.14,0.26,0.02,cinzaE,1.84,TOPO+0.1,z);PL(0.16,0.07,TELA(telaCF),1.804,TOPO+0.12,z,-Math.PI/2)})(1.75);
/* coagulação */
(function(z){RB(0.44,0.26,0.48,0.03,casco,2.06,TOPO+0.13,z);var d=CY(0.11,0.11,0.02,M('#3c444b',.5),2.08,TOPO+0.27,z+0.05);for(var k=0;k<12;k++){var a=k/12*Math.PI*2;CY(0.007,0.007,0.03,vidroTubo,2.08+Math.cos(a)*0.085,TOPO+0.29,z+0.05+Math.sin(a)*0.085).castShadow=false}
 var ts=new THREE.Group();ts.position.set(1.85,TOPO+0.2,z-0.12);ts.rotation.z=-0.6;S.add(ts);BX(0.02,0.11,0.17,preto,0,0,0,ts);PL(0.16,0.1,TELA(telaCG),-0.011,0,0,-Math.PI/2,ts)})(0.6);
/* microscópio */
(function(z){var x=2.02,m=M('#f2f3f4',.35),p=M('#26292d',.4,.3);RB(0.2,0.05,0.26,0.02,p,x,TOPO+0.025,z);var br=BX(0.06,0.34,0.07,m,x+0.06,TOPO+0.2,z);br.rotation.z=0.12;
 BX(0.16,0.015,0.16,p,x-0.03,TOPO+0.17,z);CY(0.035,0.04,0.06,p,x-0.04,TOPO+0.28,z);[[-0.012,0.03],[0.012,0.03]].forEach(function(o){var e=CY(0.012,0.012,0.12,p,x-0.04+o[0],TOPO+0.41,z+o[1]*1.2);e.rotation.z=0.45});
 var cab=RB(0.09,0.08,0.09,0.02,m,x-0.02,TOPO+0.34,z);CY(0.022,0.022,0.03,p,x+0.08,TOPO+0.12,z+0.05).rotation.x=Math.PI/2})(-0.55);
/* estantes de tubos */
function estante(x,z,n){RB(0.1,0.05,0.04*n+0.04,0.008,M('#e9edf0',.4),x,TOPO+0.025,z);for(var k=0;k<n;k++){var zz=z-0.02*n+0.02+k*0.04;CY(0.0078,0.0078,0.1,vidroTubo,x,TOPO+0.08,zz).castShadow=false;CY(0.0066,0.0066,0.06,k%2?soro:sangue,x,TOPO+0.06,zz);CY(0.0088,0.0088,0.022,M(CAPS[(k*3+n)%6],.45),x,TOPO+0.14,zz)}}
estante(1.9,4.55,8);estante(1.95,1.15,6);estante(1.92,-1.45,10);
/* coletor de perfurocortante */
(function(z){BX(0.24,0.3,0.24,M('#f2c200',.6),2.05,TOPO+0.15,z);BX(0.16,0.012,0.08,preto,2.05,TOPO+0.305,z);PL(0.2,0.12,new THREE.MeshBasicMaterial({map:cv(128,80,function(g,w,h){g.fillStyle='#f2c200';g.fillRect(0,0,w,h);g.fillStyle='#1c1c1c';g.font='500 20px Jost';g.textAlign='center';g.fillText('PERFURO',w/2,30);g.fillText('CORTANTE',w/2,56)})}),1.929,TOPO+0.16,z,-Math.PI/2)})(-2.25);
/* banquetas */
function banqueta(x,z){var a=M('#2a3550',.6);CY(0.19,0.19,0.06,a,x,0.62,z);CY(0.022,0.022,0.52,inox,x,0.33,z);for(var k=0;k<5;k++){var aa=k/5*Math.PI*2,b=BX(0.26,0.025,0.03,preto,x+Math.cos(aa)*0.12,0.05,z+Math.sin(aa)*0.12);b.rotation.y=-aa;CY(0.022,0.022,0.03,preto,x+Math.cos(aa)*0.25,0.022,z+Math.sin(aa)*0.25)}}
banqueta(1.2,2.85);banqueta(1.25,0.6);
placa('HEMATOLOGIA',1.95,3.95);placa('COAGULAÇÃO',1.95,0.6);

/* ---------- triagem (entrada, à direita) ---------- */
(function(){var z0=5.6,z1=7.6;add(new THREE.Mesh(new THREE.BoxGeometry(BD,0.04,z1-z0),M('#ffffff',.3,0,{map:texGran})),BXC,0.9,(z0+z1)/2);
 for(var z=z0+0.31;z<z1;z+=0.62)RB(0.72,0.84,0.58,0.012,armario,BXC+0.02,0.43,z);
 estante(1.9,6.1,10);estante(1.92,6.6,10);estante(1.9,7.1,8);RB(0.3,0.2,0.4,0.02,M('#2B6CB0',.5),2.15,TOPO+0.1,7.3);placa('TRIAGEM',1.95,6.6)})();

/* ---------- fundo: geladeira, sala de água, pia ---------- */
(function(){var x=-2.85,z=-4.78;RB(0.76,1.96,0.72,0.025,branco,x,0.98,z);BX(0.66,1.66,0.02,M('#3c4248',.6),x,1.08,z-0.3);
 [0.45,0.85,1.25,1.65].forEach(function(y){BX(0.64,0.015,0.5,M('#cfd5d9',.4,.4),x,y,z-0.06);for(var k=0;k<5;k++)BX(0.1,0.12,0.16,M(['#2B6CB0','#e8eef3','#1E8A8A','#f1c40f','#e74c3c'][(k+Math.round(y*10))%5],.55),x-0.24+k*0.12,y+0.07,z-0.04)});
 var luz=new THREE.Mesh(new THREE.PlaneGeometry(0.6,0.04),new THREE.MeshBasicMaterial({color:'#ffffff'}));luz.position.set(x,1.88,z+0.2);luz.rotation.x=Math.PI/2;S.add(luz);
 var porta=PL(0.7,1.72,vidro,x,1.06,z+0.365,0);porta.castShadow=false;BX(0.74,0.04,0.03,alu,x,1.93,z+0.37);BX(0.74,0.04,0.03,alu,x,0.2,z+0.37);BX(0.03,1.72,0.03,alu,x-0.355,1.06,z+0.37);BX(0.03,1.72,0.03,alu,x+0.355,1.06,z+0.37);BX(0.02,0.5,0.03,inox,x+0.3,1.1,z+0.39);
 PL(0.16,0.064,TELA(telaGEL),x,1.86,z+0.39,0)})();
(function(){var z=-3.55,x0=-1.95,x1=1.35;for(var x=x0;x<=x1+0.01;x+=(x1-x0)/3)BX(0.05,2.4,0.06,alu,x,1.2,z);BX(x1-x0+0.05,0.06,0.06,alu,(x0+x1)/2,2.4,z);BX(x1-x0+0.05,0.05,0.06,alu,(x0+x1)/2,0.025,z);
 var vd=PL(x1-x0,2.35,vidro,(x0+x1)/2,1.2,z,0);vd.castShadow=false;var top=BX(x1-x0+0.05,0.6,0.1,parede,(x0+x1)/2,2.7,z);top.castShadow=false;
 var t=placaTex('SALA DE ÁGUA');PL(1.6,0.325,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18}),(x0+x1)/2,2.7,z+0.052,0);
 BX(0.02,0.4,0.04,inox,0.95,1.1,z+0.04);
 var xp=-0.75,zp=-5.12;BX(1.4,1.25,0.1,branco,xp,1.4,zp);[-0.45,-0.2,0.05].forEach(function(dx){var f=CY(0.065,0.065,0.48,M('#5da2d5',.15,0,{transparent:true,opacity:.85}),xp+dx,1.2,zp+0.14);CY(0.072,0.072,0.06,branco,xp+dx,1.47,zp+0.14);CY(0.012,0.012,0.18,branco,xp+dx,1.62,zp+0.14)});
 [1.72,1.86].forEach(function(y){var mb=CY(0.05,0.05,0.9,M('#f4f4f2',.35),xp+0.1,y,zp+0.14);mb.rotation.z=Math.PI/2});
 var cano=CY(0.012,0.012,1.3,M('#4a90d9',.4),xp+0.62,1.0,zp+0.12);var cano2=CY(0.012,0.012,0.8,M('#f4f4f2',.4),xp+0.95,1.6,zp+0.12);cano2.rotation.z=Math.PI/2;
 RB(0.31,0.2,0.035,0.01,preto,xp+0.4,1.62,zp+0.072);PL(0.28,0.17,TELA(telaRO),xp+0.4,1.62,zp+0.092,0);
 CY(0.32,0.32,1.15,M('#f2f2ee',.45),0.75,0.575,-4.72,null,40);var dome=new THREE.Mesh(new THREE.SphereGeometry(0.32,40,12,0,Math.PI*2,0,Math.PI/2),M('#f2f2ee',.45));dome.scale.y=0.3;add(dome,0.75,1.15,-4.72);CY(0.05,0.05,0.06,M('#2B6CB0',.4),0.75,1.25,-4.72)})();
(function(){var x=2.0,z=-4.65;RB(0.78,0.84,0.9,0.012,armario,x+0.06,0.43,z);add(new THREE.Mesh(new THREE.BoxGeometry(0.8,0.04,0.94),M('#ffffff',.3,0,{map:texGran})),x+0.04,0.9,z);
 BX(0.42,0.02,0.5,inox,x,0.925,z);var bica=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.012,10,20,Math.PI),inox);bica.rotation.y=Math.PI/2;add(bica,x+0.22,1.08,z);CY(0.014,0.014,0.17,inox,x+0.22,1.0,z+0.09);
 PL(0.3,0.2,new THREE.MeshBasicMaterial({map:cv(150,100,function(g,w,h){g.fillStyle='#1d8f4e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='500 20px Jost';g.textAlign='center';g.fillText('LAVA-OLHOS',w/2,58)})}),Xb-0.005,1.6,z,-Math.PI/2)})();

/* ---------- entrada: portas, placa, extintor, relógio ---------- */
(function(){var z=Zb-0.02;[-0.45,0.45].forEach(function(dx){var p=PL(0.86,2.15,vidro,dx,1.075,z,Math.PI);p.castShadow=false;BX(0.04,2.2,0.05,alu,dx-0.43,1.1,z);BX(0.04,2.2,0.05,alu,dx+0.43,1.1,z);BX(0.02,0.4,0.03,inox,dx+(dx<0?0.36:-0.36),1.05,z-0.03)});
 BX(0.94,0.05,0.05,alu,-0.45,2.2,z);BX(0.94,0.05,0.05,alu,0.45,2.2,z);
 var t=placaTex('AURORA APOIO DIAGNÓSTICO');PL(2.0,0.406,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.2}),0,2.6,z-0.01,Math.PI);
 CY(0.08,0.08,0.5,M('#c0392b',.35),1.5,0.55,z-0.1);CY(0.03,0.03,0.08,preto,1.5,0.84,z-0.1);
 var rel=CY(0.17,0.17,0.04,branco,-1.6,2.2,z-0.03,null,40);rel.rotation.x=Math.PI/2;var aro=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.012,8,40),preto);add(aro,-1.6,2.2,z-0.05);
 var p1=BX(0.012,0.11,0.006,preto,-1.6,2.24,z-0.06);p1.rotation.z=0.6;var p2=BX(0.01,0.14,0.006,preto,-1.6,2.25,z-0.062);p2.rotation.z=-0.3;
 RB(0.12,0.2,0.08,0.02,branco,-1.0,1.3,z-0.04)})();


/* ---------- detalhes de realismo ---------- */
(function(){var am=new THREE.MeshStandardMaterial({color:'#e2b93b',roughness:.6});
 [[-1.72,-3.3,6.6],[1.55,-2.8,7.7]].forEach(function(l){var m=new THREE.Mesh(new THREE.PlaneGeometry(0.05,l[2]-l[1]),am);m.rotation.x=-Math.PI/2;m.position.set(l[0],0.003,(l[1]+l[2])/2);m.receiveShadow=true;S.add(m)});
 var faixa=M('#c8d2d8',.85);BX(Xb-Xa-0.04,1.0,0.012,faixa,(Xa+Xb)/2,0.5,Za+0.012).castShadow=false;BX(Xb-Xa-0.04,1.0,0.012,faixa,(Xa+Xb)/2,0.5,Zb-0.012).castShadow=false;
 function poster(f,w,h,x,y,z,ry){var t=cv(Math.round(w*400),Math.round(h*400),f);var g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);var fr=new THREE.Mesh(new THREE.BoxGeometry(w+0.04,h+0.04,0.02),M('#2a2d31',.5));g.add(fr);var pm2=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.5}));pm2.position.z=0.011;g.add(pm2)}
 poster(function(g,w,h){g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);g.fillStyle='#1C1A17';g.fillRect(0,0,w,h*.16);g.fillStyle='#fff';g.font='500 '+Math.round(h*.06)+'px Jost';g.textAlign='center';g.fillText('ORDEM DE COLETA',w/2,h*.1);
  ['#2E9E5B','#4A90D9','#C0392B','#F1C40F','#8E7CC3','#95A5A6'].forEach(function(c,i){var y=h*.24+i*h*.12;g.fillStyle='#d9e1e6';rr(g,w*.12,y,w*.16,h*.09,8);g.fill();g.fillStyle=c;rr(g,w*.1,y-6,w*.2,h*.035,6);g.fill();g.fillStyle='#38424b';g.fillRect(w*.38,y+h*.02,w*.48,h*.018);g.fillRect(w*.38,y+h*.05,w*.32,h*.014)})},0.6,0.85,1.15,1.55,Zb-0.02,Math.PI);
 poster(function(g,w,h){g.fillStyle='#eef7f2';g.fillRect(0,0,w,h);g.fillStyle='#1d8f4e';g.fillRect(0,0,w,h*.18);g.fillStyle='#fff';g.font='500 '+Math.round(h*.07)+'px Jost';g.textAlign='center';g.fillText('HIGIENIZE AS MÃOS',w/2,h*.115);g.strokeStyle='#1d8f4e';g.lineWidth=10;for(var i=0;i<6;i++){g.beginPath();g.arc(w*(.25+.25*(i%3)),h*(.42+.3*Math.floor(i/3)),w*.08,0,Math.PI*2);g.stroke()}},0.5,0.7,-1.05,1.55,Zb-0.02,Math.PI);
 poster(function(g,w,h){g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);g.fillStyle='#2B6CB0';g.fillRect(0,0,w,h*.15);g.fillStyle='#fff';g.font='500 '+Math.round(h*.065)+'px Jost';g.textAlign='center';g.fillText('CONTROLE DE TEMPERATURA',w/2,h*.098);g.strokeStyle='#c9d2d8';g.lineWidth=2;for(var i=0;i<8;i++){g.beginPath();g.moveTo(w*.08,h*(.25+i*.09));g.lineTo(w*.92,h*(.25+i*.09));g.stroke()}g.strokeStyle='#2B6CB0';g.lineWidth=5;g.beginPath();for(var k=0;k<=20;k++){var xx=w*(.08+.84*k/20),yy=h*(.55+Math.sin(k*1.3)*.05);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()},0.55,0.75,-1.7,1.6,Za+0.02,0);
 function lixeira(x,z,cor,saco){CY(0.17,0.15,0.5,M(cor,.45),x,0.25,z);var t=CY(0.175,0.175,0.03,M(cor,.4),x,0.51,z);CY(0.168,0.168,0.02,M(saco,.7),x,0.528,z)}
 lixeira(1.85,-3.2,'#f4f4f2','#f4f4f2');lixeira(2.3,-3.2,'#3b3f44','#1f2226');lixeira(1.4,5.25,'#f4f4f2','#f4f4f2');
 [3.4,-0.15].forEach(function(z){RB(0.13,0.07,0.24,0.01,M('#3f6fd6',.55),2.2,TOPO+0.035,z);RB(0.13,0.07,0.24,0.01,M('#7f6bd0',.55),2.2,TOPO+0.105,z)});
 RB(0.3,0.36,0.12,0.02,branco,Xb-0.07,1.35,-4.05);})();


/* ---------- mais equipamentos (22/nov/2026): linha de automação completa, uroanálise, frio e bancada ---------- */
function telaPeq(tit,l1,l2,cor){return ui(256,150,function(g,w,h){g.fillStyle='#10202c';g.fillRect(0,0,w,h);g.fillStyle=cor||'#2B6CB0';g.fillRect(0,0,w,38);g.font='500 19px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.fillText(tit,12,20);g.fillStyle='#cfe3f7';g.font='400 19px Jost';g.fillText(l1,12,74);g.fillStyle='#8fb3d6';g.fillText(l2,12,112)})}
/* módulos da esteira (grande porte), atrás dela, do lado da parede */
function modulo(z,comp,alt,nome,tl,cor){var g=new THREE.Group();g.position.set(-2.92,0,z);S.add(g);
 RB(0.86,alt,comp,0.03,casco,0,alt/2,0,g);BX(0.84,0.06,comp-0.04,cinzaE,0,0.03,0,g);BX(0.012,Math.min(.46,alt*.4),comp*.8,M('#ffffff',.5,0,{map:texVent}),0.433,alt*.32,0,g);
 BX(0.012,0.026,comp-0.06,cor||azulF,0.433,alt-0.06,0,g);BX(0.01,0.018,comp*.7,verdeLED,0.433,alt-0.1,0,g);
 PL(Math.min(.66,comp*.86),0.09,new THREE.MeshBasicMaterial({map:rotulo(nome),transparent:true}),0.437,alt*.62,0,Math.PI/2,g);
 if(tl){var ts=new THREE.Group();ts.position.set(0.36,alt+0.17,comp/2-0.2);ts.rotation.z=.45;g.add(ts);BX(0.025,0.17,0.26,preto,0,0,0,ts);PL(0.24,0.14,TELA(tl),0.0135,0,0,Math.PI/2,ts)}
 return g}
(function(){var cf=modulo(5.35,0.95,1.1,'Centrífuga automática',telaPeq('Centrífuga','1.300 g · 10 min','Ciclo 3 de 5'));
 var tp=CY(0.3,0.3,0.05,acril,0,1.125,0,cf);tp.castShadow=false;CY(0.27,0.27,0.02,M('#3c444b',.5,.2),0,1.105,0,cf);
 var dt=modulo(4.3,0.7,1.0,'Destampador e aliquotador',telaPeq('Destampador','1.248 tubos hoje','Alíquotas: 2 × 500 µL'));RB(0.5,0.22,0.5,0.03,acril,0,1.11,0,dt).castShadow=false;CY(0.012,0.012,0.18,inox,0.05,1.1,0.05,dt);
 var al=modulo(0.78,0.75,1.05,'Módulo ISE · eletrólitos',telaPeq('Módulo ISE','Na · K · Cl','Calibração em dia'));BX(0.3,0.06,0.4,M('#3c444b',.5,.2),0.1,1.08,0,al);
 var rt=modulo(-1.75,0.6,1.0,'Retampador',telaPeq('Retampador','980 tubos fechados','Pronto'));RB(0.45,0.2,0.45,0.03,acril,0,1.1,0,rt).castShadow=false;
 var ar=modulo(-2.75,0.95,1.75,'Armazenamento refrigerado',telaPeq('Armazenamento','4,0 °C · 3.200 tubos','Descarte em 7 dias','#1E8A8A'),tealM);
 PL(0.6,0.7,acril,0.437,1.0,0,Math.PI/2,ar).castShadow=false;for(var r=0;r<3;r++)for(var c=0;c<4;c++)BX(0.04,0.05,0.12,M(['#e8eef3','#C0392B','#8E7CC3','#F1C40F'][(r+c)%4],.5),0.38,0.74+r*0.2,-0.21+c*0.14,ar);
 placa('PRÉ-ANALÍTICO',-2.35,4.85)})();
/* geladeira de reagentes com porta de vidro e freezer, na entrada, à esquerda */
(function(){var x=-3.22,z=7.55;RB(0.72,1.95,0.66,0.025,branco,x,0.975,z);BX(0.02,1.62,0.56,M('#3c4248',.6),x+0.36,1.06,z);
 [0.45,0.83,1.21,1.59].forEach(function(y){BX(0.5,0.015,0.56,M('#cfd5d9',.4,.4),x+0.08,y,z);for(var k=0;k<4;k++)BX(0.14,0.12,0.11,M(['#2B6CB0','#e8eef3','#1E8A8A','#f1c40f'][(k+Math.round(y*10))%4],.55),x+0.12,y+0.07,z-0.2+k*0.13)});
 var pv=PL(0.6,1.66,vidro,x+0.365,1.06,z,Math.PI/2);pv.castShadow=false;BX(0.03,1.7,0.03,alu,x+0.37,1.06,z+0.3);BX(0.03,1.7,0.03,alu,x+0.37,1.06,z-0.3);BX(0.05,0.4,0.02,inox,x+0.39,1.1,z+0.24);
 PL(0.14,0.056,TELA(telaGEL),x+0.37,1.88,z,Math.PI/2);
 var z2=8.15;RB(0.72,1.85,0.58,0.025,branco,x,0.925,z2);BX(0.02,1.4,0.02,M('#d5dade',.5),x+0.362,1.0,z2);BX(0.05,0.36,0.02,inox,x+0.39,1.05,z2-0.2);
 PL(0.14,0.056,TELA(ui(160,64,function(g,w,h){g.fillStyle='#071018';g.fillRect(0,0,w,h);g.font='500 36px Jost';g.fillStyle='#38bdf8';g.textBaseline='middle';g.fillText('−20 °C',12,34)})),x+0.37,1.7,z2,Math.PI/2);
 PL(0.5,0.08,new THREE.MeshBasicMaterial({map:rotulo('Freezer de amostras'),transparent:true}),x+0.364,1.5,z2,Math.PI/2);PL(0.5,0.08,new THREE.MeshBasicMaterial({map:rotulo('Reagentes · 2 a 8 °C'),transparent:true}),x+0.364,1.97,z,Math.PI/2)})();
/* bancada da direita: banho-maria, vórtex, corador de lâminas e homogeneizador */
(function(){var mI=M('#d9dde0',.3,.6);RB(0.28,0.16,0.26,0.02,mI,2.0,TOPO+0.08,0.16);BX(0.26,0.012,0.24,M('#9fb6c8',.2,.4),2.0,TOPO+0.163,0.16);
 PL(0.1,0.04,TELA(telaPeq('','37,0 °C','')),1.858,TOPO+0.09,0.16,-Math.PI/2);
 RB(0.12,0.07,0.15,0.02,casco,2.2,TOPO+0.035,2.25);CY(0.035,0.04,0.035,M('#2a2d31',.8),2.2,TOPO+0.088,2.25);CY(0.0078,0.0078,0.1,vidroTubo,2.2,TOPO+0.15,2.25).castShadow=false;
 RB(0.28,0.24,0.3,0.02,casco,2.22,TOPO+0.12,4.62);BX(0.012,0.026,0.28,azulF,2.078,TOPO+0.2,4.62);RB(0.22,0.08,0.24,0.02,acril,2.22,TOPO+0.28,4.62).castShadow=false;
 PL(0.24,0.06,new THREE.MeshBasicMaterial({map:rotulo('Corador de lâminas'),transparent:true}),2.077,TOPO+0.08,4.62,-Math.PI/2);
 RB(0.28,0.05,0.22,0.015,casco,2.15,TOPO+0.025,-1.0);var bd=BX(0.24,0.02,0.18,M('#e9edf0',.4),2.15,TOPO+0.07,-1.0);bd.rotation.x=0.12;
 for(var k=0;k<6;k++){var t=CY(0.0078,0.0078,0.1,vidroTubo,2.06+k*0.035,TOPO+0.085,-1.0);t.rotation.z=Math.PI/2;t.castShadow=false;var sg=CY(0.0066,0.0066,0.07,sangue,2.06+k*0.035,TOPO+0.085,-1.0);sg.rotation.z=Math.PI/2}
 /* uroanálise: leitora de tiras e analisador de sedimento */
 RB(0.42,0.42,0.46,0.03,casco,2.12,TOPO+0.21,-2.32);BX(0.012,0.026,0.44,M('#c9a227',.45),1.905,TOPO+0.38,-2.32);
 var ts=new THREE.Group();ts.position.set(1.9,TOPO+0.5,-2.12);ts.rotation.z=-0.5;S.add(ts);BX(0.025,0.17,0.24,preto,0,0,0,ts);PL(0.22,0.14,TELA(telaPeq('Sedimento urinário','60 amostras por hora','Leucócitos · hemácias','#b08a1e')),-0.0135,0,0,-Math.PI/2,ts);
 PL(0.34,0.07,new THREE.MeshBasicMaterial({map:rotulo('Uroanálise'),transparent:true}),1.906,TOPO+0.16,-2.4,-Math.PI/2);
 RB(0.24,0.09,0.3,0.02,casco2,2.2,TOPO+0.045,-1.78);BX(0.16,0.004,0.02,M('#f4e3a0',.5),2.2,TOPO+0.092,-1.7);
 var uri=M('#e8c95a',.25,0,{transparent:true,opacity:.85});RB(0.1,0.05,0.28,0.008,M('#e9edf0',.4),1.9,TOPO+0.025,-2.0);for(k=0;k<6;k++){var zz=-2.11+k*0.045;CY(0.008,0.008,0.1,vidroTubo,1.9,TOPO+0.08,zz).castShadow=false;CY(0.0068,0.0068,0.06,uri,1.9,TOPO+0.06,zz);CY(0.009,0.009,0.02,M('#F1C40F',.45),1.9,TOPO+0.135,zz)}
 placa('UROANÁLISE',1.95,-2.2);
 /* triagem: impressora de etiquetas */
 RB(0.2,0.15,0.24,0.02,M('#f2f2f0',.45),2.15,TOPO+0.075,5.95);CY(0.05,0.05,0.12,M('#ffffff',.6),2.15,TOPO+0.19,5.95).rotation.x=Math.PI/2;BX(0.003,0.02,0.1,preto,2.048,TOPO+0.1,5.95)})();

/* ---------- junta as peças paradas por material (desempenho no celular) ---------- */
(function(){S.updateMatrixWorld(true);var grupos={},ordem=[];
 function chave(m){if(m.map||m.normalMap||m.emissiveMap||m.alphaMap)return 'u'+m.uuid;var c=m.color?m.color.getHexString():'',e=m.emissive?m.emissive.getHexString():'';return [m.type,c,e,m.emissiveIntensity,m.roughness,m.metalness,m.envMapIntensity,m.side,m.toneMapped,m.opacity,m.alphaTest,m.visible,m.flatShading,m.vertexColors].join('|')}
 function movel(o){while(o&&o!==S){if(o.userData&&o.userData.mover)return true;o=o.parent}return false}
 S.traverse(function(o){if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent||movel(o))return;var g=o.geometry;if(!g||!g.isBufferGeometry||!g.attributes.position||!g.attributes.normal||!g.attributes.uv||g.attributes.color||g.attributes.uv2)return;
  var k=chave(o.material)+'|'+o.castShadow+'|'+o.receiveShadow;if(!grupos[k]){grupos[k]={m:o.material,cs:o.castShadow,rs:o.receiveShadow,l:[]};ordem.push(k)}grupos[k].l.push(o)});
 var usados=[];ordem.forEach(function(k){var gr=grupos[k];if(gr.l.length<2)return;var nv=0,ni=0;
  gr.l.forEach(function(o){var g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
  var P=new Float32Array(nv*3),Nn=new Float32Array(nv*3),U=new Float32Array(nv*2),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),ov=0,oi=0,v=new THREE.Vector3(),nm=new THREE.Matrix3();
  gr.l.forEach(function(o){var g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,n=pa.count,mw=o.matrixWorld;nm.getNormalMatrix(mw);
   for(var i=0;i<n;i++){v.fromBufferAttribute(pa,i).applyMatrix4(mw);P[(ov+i)*3]=v.x;P[(ov+i)*3+1]=v.y;P[(ov+i)*3+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();Nn[(ov+i)*3]=v.x;Nn[(ov+i)*3+1]=v.y;Nn[(ov+i)*3+2]=v.z;U[(ov+i)*2]=ua.getX(i);U[(ov+i)*2+1]=ua.getY(i)}
   if(g.index){var ix=g.index.array;for(var j=0;j<ix.length;j++)I[oi+j]=ix[j]+ov;oi+=ix.length}else{for(var j2=0;j2<n;j2++)I[oi+j2]=ov+j2;oi+=n}
   if(mw.determinant()<0){for(var t=oi-(g.index?g.index.count:n);t<oi;t+=3){var a=I[t+1];I[t+1]=I[t+2];I[t+2]=a}}
   ov+=n;o.parent.remove(o);usados.push(g)});
  var mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.setAttribute('normal',new THREE.BufferAttribute(Nn,3));mg.setAttribute('uv',new THREE.BufferAttribute(U,2));mg.setIndex(new THREE.BufferAttribute(I,1));mg.computeBoundingSphere();
  var me=new THREE.Mesh(mg,gr.m);me.castShadow=gr.cs;me.receiveShadow=gr.rs;S.add(me)});
 var vivos={};S.traverse(function(o){if(o.geometry)vivos[o.geometry.uuid]=1});usados.forEach(function(g){if(!vivos[g.uuid])g.dispose()})})();

/* ---------- dados para o jogo ---------- */
var col=[{x0:-3.6,x1:-1.85,z0:-3.35,z1:6.75},{x0:1.62,x1:2.6,z0:-2.8,z1:4.95},{x0:1.62,x1:2.6,z0:5.5,z1:7.7},{x0:-1.98,x1:1.38,z0:-3.62,z1:-3.48},{x0:-1.95,x1:1.35,z0:-5.2,z1:-3.55},
 {x0:1.58,x1:2.6,z0:-5.2,z1:-4.15},{x0:-3.3,x1:-2.4,z0:-5.2,z1:-4.35},{x0:1.62,x1:2.6,z0:-3.45,z1:-2.95},{x0:1.2,x1:1.6,z0:5.05,z1:5.45},
 {x0:1.0,x1:1.4,z0:2.65,z1:3.05},{x0:1.05,x1:1.45,z0:0.4,z1:0.8},{x0:1.05,x1:1.55,z0:3.7,z1:4.2},{x0:1.1,x1:1.6,z0:-0.8,z1:-0.3},{x0:-1.7,x1:-1.2,z0:3.23,z1:3.73},{x0:-1.47,x1:-0.97,z0:6.4,z1:6.9},{x0:-3.6,x1:-2.82,z0:7.18,z1:8.48}];
var mc=document.createElement('canvas');mc.width=248;mc.height=548;var m=mc.getContext('2d'),k=40;function px(x){return(x+3.6)*k}function pz(z){return(z+5.2)*k}
m.fillStyle='#E4E8EB';m.fillRect(0,0,248,548);m.fillStyle='#B9C2C9';col.slice(0,9).forEach(function(b){m.fillRect(px(b.x0),pz(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});
m.fillStyle='#CFE1EC';m.fillRect(px(-1.95),pz(-5.2),3.3*k,1.65*k);m.fillStyle='#B9C2C9';m.fillRect(px(-3.6),pz(7.18),0.78*k,1.3*k);m.fillStyle='#1C1A17';m.font='600 26px Jost, sans-serif';m.textAlign='center';
[['BIOQUÍMICA',-2.7,3.2],['IMUNO',-2.7,-1.2],['HEMATO',2.1,3.6],['COAG.',2.1,0.6],['TRIAGEM',2.1,6.7],['URO',2.1,-2.1],['ÁGUA',-0.3,-4.4]].forEach(function(t){m.save();m.translate(px(t[1]),pz(t[2]));if(Math.abs(t[1])>1)m.rotate(t[1]<0?-Math.PI/2:Math.PI/2);m.fillText(t[0],0,9);m.restore()});
var env=new THREE.PMREMGenerator(R).fromScene(new THREE.RoomEnvironment(),0.04).texture;
return{nome:'lab',G:S,col:col,mapa:mc,mx0:-3.6,mz0:-5.2,mw:6.2,mh:13.7,lim:[-3.4,2.45,-5.0,8.3],radEsc:13,fundo:'#D9DEE2',distP:2.6,altP:1.72,distC:2.6,altC:1.72,lookY:1.32,ahead:3,camLim:[-1.7,1.45,-3.3,8.3],real:true,env:env,esteira:moveEsteira,estadoRO:estadoRO,
 setor:{bio:{n:'Bioquímica',x:-1.3,z:2.6},imu:{n:'Imunologia',x:-1.3,z:-0.7},hem:{n:'Hematologia',x:0.95,z:4.6},coa:{n:'Coagulação',x:1.15,z:1.25},tri:{n:'Triagem',x:1.05,z:6.6},agua:{n:'Sala de água',x:-0.5,z:-2.95}},
 eqcam:{bio:[[-1.15,1.62,2.75],[-2.28,1.42,3.48]],imu:[[-1.05,1.6,0.25],[-2.58,1.35,-0.4]],hem:[[0.85,1.62,4.95],[1.83,1.42,4.07]],coa:[[0.85,1.55,1.4],[1.85,1.1,0.48]],tri:[[0.35,1.62,6.0],[1.95,1.0,6.6]],agua:[[-0.5,1.62,-2.6],[-0.55,1.5,-5.05]],tubos:[[0.35,1.62,6.0],[1.95,1.0,6.6]]},
 npc:[{x:1.3,z:3.95,r:Math.PI/2,p:{uaL:-0.7,uaR:-0.75,faL:-1.0,faR:-0.95,sp:0.1,hd:0.25,mov:'R'}},{x:1.36,z:-0.55,r:Math.PI/2,p:{uaL:-0.85,uaR:-0.8,faL:-0.9,faR:-0.8,sp:0.32,hd:0.3,mov:'L'}},{x:-1.45,z:3.48,r:-Math.PI/2,p:{uaR:-1.2,faR:-0.45,uaL:0,faL:-0.15,sp:0.02,hd:-0.05,mov:'R'}},{x:-1.22,z:6.65,r:-Math.PI/2,p:{uaL:-0.65,uaR:-0.8,faL:-1.05,faR:-0.9,sp:0.12,hd:0.28,mov:'L'}}]};
};
