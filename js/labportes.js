/* Laboratórios de pequeno porte (Laboratório Vitta) e de médio porte (Lab Express 24h) · Rota Padrão Ouro
   O grande porte (Hospital Central, com esteira) fica em labreal.js. Mesma interface de dados do labreal. */
window.LABPORTE=function(THREE,R,porte){
'use strict';
var S=new THREE.Group(),PEQ=porte==='P';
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
var EQB=[];function grupo(x,y,z,ry){var g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;S.add(g);if(typeof TOPO!=='undefined'&&Math.abs(y-TOPO)<1e-6)EQB.push(g);return g}
function rotMat(txt,cor){return new THREE.MeshBasicMaterial({map:cv(512,96,function(g,w,h){g.clearRect(0,0,w,h);g.font='500 40px Jost';g.fillStyle=cor||'#4a535b';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,8,h/2)}),transparent:true})}
/* rótulo na frente do equipamento (frente = +x do grupo) */
function rot(txt,w,x,y,z,p,cor){return PL(w,w*0.1875,rotMat(txt,cor),x,y,z,Math.PI/2,p)}
function placaTex(txt){return cv(1024,208,function(g,w,h){g.fillStyle='#FAF8F4';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,h-6,w,6);
 var fs=76;g.font='500 '+fs+'px Jost';while(g.measureText(txt).width+txt.length*13>w*.88){fs-=4;g.font='500 '+fs+'px Jost'}
 g.fillStyle='#1C1A17';g.textAlign='center';g.textBaseline='middle';espaco(g,txt,w/2,h*.44,13);g.fillStyle='#C4A157';g.fillRect(w/2-70,h*.74,140,4)})}
/* tela de equipamento: fundo escuro, faixa de título e até 3 linhas */
function telaEq(w,h,tit,cor,linhas){return cv(w,h,function(g){g.fillStyle='#0f1d2a';g.fillRect(0,0,w,h);var hb=Math.round(h*.24);g.fillStyle=cor||'#2B6CB0';g.fillRect(0,0,w,hb);
 g.font='500 '+Math.round(hb*.5)+'px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.fillText(tit,Math.round(w*.05),hb/2);
 (linhas||[]).forEach(function(l,i){var y=hb+(h-hb)*(i+.5)/Math.max(3,linhas.length);g.font=(i===0?'500 ':'400 ')+Math.round(h*(i===0?.15:.11))+'px Jost';g.fillStyle=i===0?'#ffffff':(l.c||'#a9c3da');g.fillText(l.t||l,Math.round(w*.05),y)})})}
/* tela do sistema do laboratório (LIS ou middleware), na identidade: faixa preta e fio dourado */
function telaSis(tit,cab,lin){return cv(700,420,function(g,w,h){g.fillStyle='#f7f8fa';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,0,w,58);g.font='500 26px Jost';g.fillStyle='#0B0B0C';g.textBaseline='middle';g.fillText(tit,20,30);g.fillStyle='#C4A157';g.fillRect(0,58,w,4);
 g.font='500 18px Jost';g.fillStyle='#6b7280';cab.forEach(function(t,i){g.fillText(t,[20,170,360,540][i],88)});
 lin.forEach(function(r,i){var y=128+i*48;g.fillStyle=i%2?'#ffffff':'#eef1f5';g.fillRect(10,y-22,w-20,44);g.fillStyle='#1f2937';g.font='400 21px Jost';g.fillText(r[0],20,y);g.fillText(r[1],170,y);g.fillText(r[2],360,y);g.fillStyle=r[4];rr(g,536,y-14,140,28,14);g.fill();g.fillStyle='#fff';g.font='500 16px Jost';g.fillText(r[3],550,y)})})}

/* ---------- texturas e materiais (os mesmos do laboratório de grande porte) ---------- */
var texPiso=cv(1024,1024,function(g,w,h){g.fillStyle=PEQ?'#c9cdc8':'#b2bdc4';g.fillRect(0,0,w,h);
 for(var i=0;i<26000;i++){var v=180+Math.random()*60|0;g.fillStyle='rgba('+v+','+(v+3)+','+(v+6)+','+(.18+Math.random()*.3)+')';g.fillRect(Math.random()*w,Math.random()*h,1.7,1.7)}
 g.strokeStyle='rgba(96,104,110,.6)';g.lineWidth=2.4;var n=PEQ?6:4;for(var k=0;k<=n;k++){g.beginPath();g.moveTo(k*w/n,0);g.lineTo(k*w/n,h);g.stroke();g.beginPath();g.moveTo(0,k*h/n);g.lineTo(w,k*h/n);g.stroke()}});
texPiso.wrapS=texPiso.wrapT=THREE.RepeatWrapping;
var texGran=cv(512,512,function(g,w,h){g.fillStyle=PEQ?'#e9e7e2':'#dcdcd7';g.fillRect(0,0,w,h);for(var i=0;i<10000;i++){var v=PEQ?(170+Math.random()*80|0):(150+Math.random()*90|0);g.fillStyle='rgba('+v+','+v+','+(v+5)+','+(.3+Math.random()*.45)+')';g.fillRect(Math.random()*w,Math.random()*h,1.4,1.4)}});
texGran.wrapS=texGran.wrapT=THREE.RepeatWrapping;texGran.repeat.set(1,8);
var texVent=cv(256,256,function(g,w,h){g.fillStyle='#d3d8dc';g.fillRect(0,0,w,h);g.fillStyle='rgba(70,78,86,.28)';for(var y=10;y<h;y+=16)g.fillRect(14,y,w-28,5)});
var texRotFrasco=cv(64,64,function(g,w,h){g.fillStyle='#fbfbf7';g.fillRect(0,0,w,h);g.fillStyle='#2B6CB0';g.fillRect(0,8,w,10);g.fillStyle='#9aa1a8';g.fillRect(6,30,52,4);g.fillRect(6,40,40,4)});
var casco=M('#e9ecee',.3,0,{envMapIntensity:.55}),casco2=M('#d6dbdf',.4),cinzaE=M('#58616a',.45,.2),deck=M('#8d969d',.42,.35),inox=M('#cdd2d6',.24,.92),preto=M('#1f2327',.42,.15),
 azulF=M('#2B6CB0',.4),tealM=M('#1E8A8A',.4),laranja=M('#e67e22',.45),armario=M('#f1f1ee',.55),parede=M(PEQ?'#e4e2dc':'#dfe3e3',.95),alu=M('#b8bec3',.34,.85),branco=M('#f6f6f3',.5),granito=M('#ffffff',.3,0,{map:texGran});
var acril=new THREE.MeshStandardMaterial({color:'#5a6873',roughness:.05,metalness:0,transparent:true,opacity:.3,envMapIntensity:1.2});
var vidro=new THREE.MeshStandardMaterial({color:'#d4e6ef',roughness:.02,metalness:0,transparent:true,opacity:.09,envMapIntensity:1.1,side:THREE.DoubleSide,depthWrite:false});
var vidroTubo=new THREE.MeshStandardMaterial({color:'#e9f1f5',roughness:.05,transparent:true,opacity:.55});
var soro=M('#e6b94f',.35),sangue=M('#6d1717',.35),uri=M('#e8c95a',.25,0,{transparent:true,opacity:.85}),verdeLED=new THREE.MeshBasicMaterial({color:'#39d26b',toneMapped:false});
var CAPS=['#8E7CC3','#C0392B','#F1C40F','#4A90D9','#95A5A6','#2E9E5B'],TOPO=0.92;

/* ---------- peças comuns ---------- */
function sala(Xa,Xb,Za,Zb,HT,paineis){texPiso.repeat.set((Xb-Xa)/2.4,(Zb-Za)/2.4);
 var piso=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M(PEQ?'#dcdcd6':'#d9e0e4',.2,0,{map:texPiso,envMapIntensity:.9}));piso.rotation.x=-Math.PI/2;piso.position.set((Xa+Xb)/2,0,(Za+Zb)/2);piso.receiveShadow=true;S.add(piso);
 PL(Zb-Za,HT,parede,Xa,HT/2,(Za+Zb)/2,Math.PI/2);PL(Zb-Za,HT,parede,Xb,HT/2,(Za+Zb)/2,-Math.PI/2);PL(Xb-Xa,HT,parede,(Xa+Xb)/2,HT/2,Za,0);PL(Xb-Xa,HT,parede,(Xa+Xb)/2,HT/2,Zb,Math.PI);
 var teto=new THREE.Mesh(new THREE.PlaneGeometry(Xb-Xa,Zb-Za),M('#f5f5f3',.95));teto.rotation.x=Math.PI/2;teto.position.set((Xa+Xb)/2,HT,(Za+Zb)/2);S.add(teto);
 var rod=M('#a9b0b6',.5);BX(0.02,0.1,Zb-Za,rod,Xa+0.01,0.05,(Za+Zb)/2).castShadow=false;BX(0.02,0.1,Zb-Za,rod,Xb-0.01,0.05,(Za+Zb)/2).castShadow=false;BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Za+0.01).castShadow=false;BX(Xb-Xa,0.1,0.02,rod,(Xa+Xb)/2,0.05,Zb-0.01).castShadow=false;
 var led=new THREE.MeshBasicMaterial({color:'#ffffff'});paineis.forEach(function(p){var q=new THREE.Mesh(new THREE.PlaneGeometry(1.18,0.58),led);q.rotation.x=Math.PI/2;q.position.set(p[0],HT-0.006,p[1]);S.add(q);BX(1.24,0.012,0.64,M('#dfe2e5',.5),p[0],HT-0.004,p[1]).castShadow=false})}
/* bancada encostada na parede; fr = lado da frente ('x+','x-','z+','z-') */
function bancada(x0,x1,z0,z1,fr){var w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,longZ=fr==='x+'||fr==='x-';add(new THREE.Mesh(new THREE.BoxGeometry(w,0.04,d),granito),cx,0.9,cz);
 var L=longZ?d:w,n=Math.max(1,Math.round(L/0.6)),u=L/n,s=fr==='x+'||fr==='z+'?1:-1;
 for(var i=0;i<n;i++){var c=(longZ?z0:x0)+u*(i+.5);
  if(longZ){RB(w-0.06,0.84,u-0.02,0.012,armario,cx-0.02*s,0.43,c);BX(0.02,0.015,0.18,inox,cx+s*(w/2-0.04),0.74,c);BX(0.006,0.006,u-0.06,M('#b7bdc2',.6),cx+s*(w/2-0.035),0.56,c).castShadow=false}
  else{RB(u-0.02,0.84,d-0.06,0.012,armario,c,0.43,cz-0.02*s);BX(0.18,0.015,0.02,inox,c,0.74,cz+s*(d/2-0.04));BX(u-0.06,0.006,0.006,M('#b7bdc2',.6),c,0.56,cz+s*(d/2-0.035)).castShadow=false}}}
/* prateleiras na parede, acima da bancada, com frascos e caixas */
function prateleiras(x,z0,z1,lado){var xs=x-lado*0.16,cores=['#8a5a2b','#f4f4ef','#2b6cb0','#8a5a2b','#dfe7ea','#c0392b'];[1.58,1.95].forEach(function(y){BX(0.32,0.025,z1-z0,branco,xs,y,(z0+z1)/2)});
 var geo=new THREE.CylinderGeometry(0.035,0.035,0.16,16),inst=new THREE.InstancedMesh(geo,M('#ffffff',.25,0,{map:texRotFrasco}),40),d=new THREE.Object3D(),col=new THREE.Color(),n=0;
 [1.58,1.95].forEach(function(y){for(var z=z0+0.2;z<z1-0.1&&n<40;z+=0.21){if(Math.random()<.22)continue;d.position.set(xs+(Math.random()-.5)*0.08,y+0.093,z);d.updateMatrix();inst.setMatrixAt(n,d.matrix);inst.setColorAt(n,col.set(cores[n%6]));n++}});inst.count=n;inst.castShadow=true;S.add(inst)}
function placa(txt,x,z,w,ry,y){var g=grupo(x,y||2.42,z,ry||0);var t=placaTex(txt);w=w||1.35;var mb=new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18});
 g.add(new THREE.Mesh(new THREE.BoxGeometry(w,w*0.203,0.03),M('#1C1A17',.6)));var f1=new THREE.Mesh(new THREE.PlaneGeometry(w,w*0.203),mb);f1.position.z=0.016;g.add(f1);var f2=f1.clone();f2.rotation.y=Math.PI;f2.position.z=-0.016;g.add(f2);
 if(!y)[-w*.38,w*.38].forEach(function(dx){var r=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,0.46,6),alu);r.position.set(dx,0.36,0);g.add(r)});return g}
/* placa presa na parede (no pequeno porte, no lugar das placas penduradas) */
function placaParede(txt,x,y,z,ry,w){w=w||1.0;var t=placaTex(txt),g=grupo(x,y,z,ry);BX(w,w*0.203,0.02,M('#1C1A17',.6),0,0,0,g);PL(w,w*0.203,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.16}),0,0,0.011,0,g);return g}
function estante(x,z,n,cores,lado){var g=grupo(x,TOPO,z,0);RB(0.1,0.05,0.04*n+0.04,0.008,M('#e9edf0',.4),0,0.025,0,g);for(var k=0;k<n;k++){var zz=-0.02*n+0.02+k*0.04;CY(0.0078,0.0078,0.1,vidroTubo,0,0.08,zz,g).castShadow=false;CY(0.0066,0.0066,0.06,k%2?soro:sangue,0,0.06,zz,g);CY(0.0088,0.0088,0.022,M((cores||CAPS)[(k*3+n)%(cores||CAPS).length],.45),0,0.14,zz,g)}return g}
function estanteUri(x,z,n){var g=grupo(x,TOPO,z,0);RB(0.1,0.05,0.045*n+0.04,0.008,M('#e9edf0',.4),0,0.025,0,g);for(var k=0;k<n;k++){var zz=-0.0225*n+0.0225+k*0.045;CY(0.008,0.008,0.1,vidroTubo,0,0.08,zz,g).castShadow=false;CY(0.0068,0.0068,0.06,uri,0,0.06,zz,g);CY(0.009,0.009,0.02,M('#F1C40F',.45),0,0.135,zz,g)}return g}

/* cabo de força saindo por trás até a parede (realismo) */
function cabo(x,y,z,g){tuboFlex([[x,y,z],[x-0.05,0.006,z+0.02],[x-0.16,0.004,z+0.05]],0.0035,'#9aa3aa',g)}
function centrifuga(x,z,r,tl,p){var g=p||grupo(x,TOPO,z,0),R=r*1.15,cz=M('#cfd4d8',.4);
 RB(R*2.1,0.02,R*2.1,0.008,cz,0,0.01,0,g);CY(R,R*1.03,R*0.95,casco2,0,R*0.49,0,g,40);
 var tp=new THREE.Mesh(new THREE.SphereGeometry(R*0.97,40,16,0,Math.PI*2,0,Math.PI/2),casco);tp.scale.y=0.28;add(tp,0,R*0.96,0,g);
 var jan=CY(R*0.45,R*0.45,0.006,M('#9fb3c1',.1,0,{transparent:true,opacity:.55}),0,R*0.96+R*0.27,0,g,32);jan.castShadow=false;CY(R*0.32,R*0.32,0.004,inox,0,R*0.96+R*0.25,0,g,24);
 RB(0.03,0.025,0.06,0.006,cz,R*0.93,R*0.98,0,g);
 var pn=RB(0.08,0.12,R*1.3,0.015,M('#eef0f1',.5),R+0.02,0.075,0,g);pn.rotation.z=-0.35;
 if(tl)PL(0.11,0.05,TELA(tl),R+0.068,0.1,-0.03,Math.PI/2,g).rotation.x=0;
 [[0.05,'#2e9e5b'],[0.085,'#C4A157']].forEach(function(b){RB(0.012,0.016,0.024,0.004,M(b[1],.4),R+0.065,0.05,b[0],g)});
 return g}
function lixeira(x,z,cor,saco){CY(0.17,0.15,0.5,M(cor,.45),x,0.25,z);CY(0.175,0.175,0.03,M(cor,.4),x,0.51,z);CY(0.168,0.168,0.02,M(saco,.7),x,0.528,z)}
function perfuro(x,z,ry){var g=grupo(x,TOPO,z,ry);BX(0.22,0.28,0.22,M('#f2c200',.6),0,0.14,0,g);BX(0.14,0.012,0.08,preto,0,0.285,0,g);PL(0.18,0.11,new THREE.MeshBasicMaterial({map:cv(128,80,function(g2,w,h){g2.fillStyle='#f2c200';g2.fillRect(0,0,w,h);g2.fillStyle='#1c1c1c';g2.font='500 20px Jost';g2.textAlign='center';g2.fillText('PERFURO',w/2,30);g2.fillText('CORTANTE',w/2,56)})}),0.111,0.15,0,Math.PI/2,g)}
function banqueta(x,z){var a=M('#2a3550',.6);CY(0.19,0.19,0.06,a,x,0.62,z);CY(0.022,0.022,0.52,inox,x,0.33,z);for(var k=0;k<5;k++){var aa=k/5*Math.PI*2,b=BX(0.26,0.025,0.03,preto,x+Math.cos(aa)*0.12,0.05,z+Math.sin(aa)*0.12);b.rotation.y=-aa;CY(0.022,0.022,0.03,preto,x+Math.cos(aa)*0.25,0.022,z+Math.sin(aa)*0.25)}}
function poster(f,w,h,x,y,z,ry){var t=cv(Math.round(w*400),Math.round(h*400),f);var g=grupo(x,y,z,ry);g.add(new THREE.Mesh(new THREE.BoxGeometry(w+0.04,h+0.04,0.02),M('#2a2d31',.5)));var pm=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.5}));pm.position.z=0.011;g.add(pm);return g}
function posterLJ(tit,x,y,z,ry){return poster(function(g,w,h){g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);g.fillStyle='#C4A157';g.fillRect(0,0,w,h*.15);g.fillStyle='#fff';g.font='500 '+Math.round(h*.06)+'px Jost';g.textAlign='center';g.fillText(tit,w/2,h*.095);
 var y0=h*.25,y1=h*.92,ym=(y0+y1)/2,sd=(y1-y0)/7;[[-3,'#c0392b'],[-2,'#e0a800'],[0,'#1C1A17'],[2,'#e0a800'],[3,'#c0392b']].forEach(function(l){g.strokeStyle=l[1];g.lineWidth=l[0]?2:3;g.setLineDash(l[0]?[10,8]:[]);g.beginPath();g.moveTo(w*.08,ym-l[0]*sd);g.lineTo(w*.95,ym-l[0]*sd);g.stroke()});g.setLineDash([]);
 g.strokeStyle='#2B6CB0';g.lineWidth=4;g.beginPath();var v=[.2,-.4,.6,.1,-.8,.4,1.1,.3,-.2,.7,1.3,.5,-.1,.4,.9,.2,-.6,.3,.8,1.4];v.forEach(function(q,i){var xx=w*(.1+.84*i/(v.length-1)),yy=ym-q*sd;i?g.lineTo(xx,yy):g.moveTo(xx,yy)});g.stroke();
 g.fillStyle='#2B6CB0';v.forEach(function(q,i){g.beginPath();g.arc(w*(.1+.84*i/(v.length-1)),ym-q*sd,5,0,7);g.fill()})},0.62,0.44,x,y,z,ry)}
function relogio(x,y,z,ry){var g=grupo(x,y,z,ry);var r=CY(0.15,0.15,0.035,branco,0,0,0,g,40);r.rotation.x=Math.PI/2;add(new THREE.Mesh(new THREE.TorusGeometry(0.15,0.011,8,40),preto),0,0,0.005,g);
 [[0.075,0.012,1.05],[0.112,0.008,-0.08]].forEach(function(h){var pv=new THREE.Group();pv.position.set(0,0,0.024);pv.rotation.z=h[2];g.add(pv);BX(h[1],h[0],0.006,preto,0,h[0]/2,0,pv)});CY(0.012,0.012,0.01,preto,0,0,0.028,g).rotation.x=Math.PI/2}
function porta(x,z,w,txt){var g=grupo(x,0,z,Math.PI);var pv=PL(w-0.08,2.1,M('#e9e6df',.6),0,1.05,-0.03,0,g);BX(0.05,2.18,0.06,alu,-w/2,1.09,0,g);BX(0.05,2.18,0.06,alu,w/2,1.09,0,g);BX(w+0.05,0.06,0.06,alu,0,2.16,0,g);
 var vd=PL(0.36,0.9,vidro,0,1.45,-0.035,0,g);vd.castShadow=false;BX(0.03,0.32,0.04,inox,w/2-0.13,1.05,-0.06,g);if(txt){var t=placaTex(txt);PL(1.7,0.345,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.2}),0,2.52,-0.012,0,g)}return g}

/* ---------- equipamentos de bancada (frente = +x do grupo) ---------- */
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

function bqBancada(x,z,ry,nome,tl,ret){var g=grupo(x,TOPO,z,ry);RB(0.62,0.5,0.95,0.03,casco,0,0.25,0,g);BX(0.6,0.04,0.93,cinzaE,0,0.02,0,g);BX(0.62,0.025,0.95,deck,0,0.5,0,g);
 var tp=RB(0.56,0.12,0.86,0.04,acril,0,0.57,0,g);tp.castShadow=false;[-0.22,0.2].forEach(function(dz,i){CY(i?0.15:0.17,i?0.15:0.17,0.035,M('#3c444b',.5,.2),0,0.53,dz,g);
  var n=i?14:16,inst=new THREE.InstancedMesh(new THREE.BoxGeometry(0.034,0.055,0.038),M(i?'#f5f5f0':'#e8eef3',.5),n),d=new THREE.Object3D();for(var k=0;k<n;k++){var a=k/n*Math.PI*2,rr2=i?0.115:0.13;d.position.set(Math.cos(a)*rr2,0.57,dz+Math.sin(a)*rr2);d.rotation.y=-a;d.updateMatrix();inst.setMatrixAt(k,d.matrix)}inst.castShadow=true;g.add(inst)});
 CY(0.012,0.012,0.14,inox,-0.18,0.6,0,g);BX(0.011,0.018,0.8,verdeLED,0.311,0.44,0,g);BX(0.012,0.026,0.95,azulF,0.311,0.47,0,g);q3portas(0.31,0.04,0.28,-0.44,0.44,2,g);
 rot(nome||'BQ-200 · Bioquímica',0.42,0.313,0.36,-0.2,g);q3anel(0.15,0.515,0,0.065,24,g);q3braco(-0.2,-0.03,0.515,0.09,0.24,0.25,g);q3braco(-0.2,0.05,0.515,0.09,0.24,-0.3,g);
 if(tl){var m=grupo(0,0,0,0);g.add(m);BX(0.16,0.012,0.2,M('#c4c9cd',.4,.6),-0.05,0.006,0.62,g);BX(0.04,0.22,0.04,M('#c4c9cd',.4,.6),-0.08,0.11,0.62,g);RB(0.04,0.3,0.48,0.01,preto,-0.06,0.33,0.62,g);PL(0.45,0.27,TELA(tl),-0.039,0.33,0.62,Math.PI/2,g);
  BX(0.15,0.015,0.38,M('#e5e7ea',.5),0.18,0.01,0.62,g)}
 if(ret){RB(0.2,0.34,0.2,0.03,M('#f4f4f2',.4),0.12,0.17,-0.66,g);RB(0.2,0.3,0.2,0.03,M('#5da2d5',.3),-0.12,0.15,-0.66,g)}
 return g}
function semiAuto(x,z,ry){var g=grupo(x,TOPO,z,ry),cz=M('#cfd4d8',.4);
 RB(0.34,0.1,0.38,0.03,casco,0,0.05,0,g);var tp=RB(0.18,0.1,0.34,0.03,casco,-0.07,0.13,0,g);
 var pn=RB(0.1,0.012,0.3,0.01,M('#eef0f1',.5),0.09,0.108,0,g);pn.rotation.z=-0.25;
 for(var i=0;i<3;i++)for(var k=0;k<4;k++)RB(0.016,0.006,0.016,0.003,M(i===2&&k===3?'#C4A157':'#dfe3e6',.4),0.07+i*0.022,0.117-i*0.006,0.04+k*0.024,g);
 PL(0.14,0.08,TELA(telaEq(256,150,'Fotômetro · glicose','#455a6b',['98 mg/dL','505 nm · ponto final'])),0.022,0.165,-0.07,Math.PI/2,g);
 var s=CY(0.0025,0.0025,0.11,inox,0.17,0.1,-0.16,g);s.rotation.z=0.25;CY(0.012,0.012,0.03,M('#dfe3e6',.4),0.165,0.04,-0.16,g);BX(0.002,0.03,0.05,M('#ffffff',.6),0.171,0.075,0.14,g);
 BX(0.07,0.012,0.12,M('#eef0f1',.5),-0.1,0.186,0.09,g);BX(0.012,0.002,0.07,M('#ffffff',.8),-0.065,0.193,0.09,g);
 BX(0.002,0.04,0.06,M('#9fb3c1',.1,0,{transparent:true,opacity:.6}),0.171,0.06,0.1,g);
 rot('Fotômetro semiautomático',0.22,0.171,0.022,0.02,g);cabo(-0.17,0.03,0.12,g);return g}
function iseBancada(x,z,ry){var g=grupo(x,TOPO,z,ry);RB(0.3,0.42,0.32,0.03,casco,0,0.21,0,g);BX(0.012,0.026,0.3,M('#C9A227',.45),0.151,0.4,0,g);
 PL(0.18,0.12,TELA(telaEq(256,170,'Eletrólitos','#2f6f5e',['Na 140 · K 4,1','Cl 102 mmol/L'])),0.152,0.3,0.04,Math.PI/2,g);BX(0.02,0.06,0.08,M('#3c444b',.5),0.16,0.17,-0.08,g);CY(0.004,0.004,0.05,inox,0.17,0.14,-0.08,g);
 RB(0.12,0.1,0.14,0.02,M('#f4f4f2',.5),-0.02,0.47,0.05,g);rot('Eletrólitos · Na K Cl',0.26,0.153,0.08,0.02,g);return g}
function imunoCompacto(x,z,ry){var g=grupo(x,TOPO,z,ry);RB(0.46,0.36,0.5,0.03,casco,0,0.18,0,g);BX(0.44,0.02,0.48,deck,0,0.36,0,g);BX(0.012,0.026,0.5,tealM,0.231,0.33,0,g);
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.12,0.47,0.1);ts.rotation.z=0.55;BX(0.025,0.16,0.24,preto,0,0,0,ts);PL(0.22,0.14,TELA(telaEq(256,160,'Imunoensaio','#1E8A8A',['TSH · T4 livre','β-hCG · ferritina'])),0.0135,0,0,Math.PI/2,ts);
 BX(0.02,0.03,0.18,M('#3c444b',.5),0.232,0.2,-0.12,g);rot('Imunoensaio compacto',0.3,0.233,0.08,0.0,g);q3rack(0.13,0.37,-0.14,6,g);q3torre(-0.18,0.37,0.2,g);q3portas(0.231,0.02,0.12,-0.24,0.24,2,g);return g}
function caixaApoio(x,z,ry){var g=grupo(x,TOPO,z,ry);RB(0.3,0.26,0.44,0.03,M('#2f6fae',.55),0,0.13,0,g);RB(0.32,0.04,0.46,0.02,M('#f2f2ee',.5),0,0.27,0,g);
 PL(0.26,0.14,new THREE.MeshBasicMaterial({map:cv(256,140,function(c,w,h){c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h);c.fillStyle='#1C1A17';c.font='500 26px Jost';c.textAlign='center';c.fillText('LABORATÓRIO',w/2,52);c.fillText('DE APOIO',w/2,88);c.fillStyle='#C4A157';c.fillRect(w/2-40,108,80,4)})}),0.152,0.14,0,Math.PI/2,g);
 BX(0.2,0.004,0.28,M('#ffffff',.7),0.02,0.002,0.42,g);return g}

function telaLuz(w,h,f){var t=cv(w,h,f);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})}
function tuboFlex(pts,r,cor,p){var cur=new THREE.CatmullRomCurve3(pts.map(function(a){return new THREE.Vector3(a[0],a[1],a[2])}));var me=new THREE.Mesh(new THREE.TubeGeometry(cur,24,r,8,false),M(cor||'#eef3f6',.25,0,{transparent:true,opacity:.75}));me.castShadow=false;(p||S).add(me);return me}
function telaHemo(){return telaLuz(512,352,function(g,w,h){g.fillStyle='#f7f9fb';g.fillRect(0,0,w,h);g.fillStyle='#c76b1c';g.fillRect(0,0,w,46);g.font='500 22px Jost';g.fillStyle='#fff';g.textBaseline='middle';g.fillText('Hemograma · amostra 0412',16,24);g.textAlign='right';g.fillText('07:42',w-16,24);g.textAlign='left';
 var L=[['WBC','7,2','10³/µL',0],['RBC','4,81','10⁶/µL',0],['HGB','14,6','g/dL',0],['HCT','43,1','%',0],['MCV','89,6','fL',0],['PLT','42','10³/µL',1],['MPV','12,8','fL',1]];
 L.forEach(function(r,i){var y=74+i*38;if(r[3]){g.fillStyle='rgba(199,107,28,.12)';g.fillRect(8,y-17,250,34)}g.font='500 19px Jost';g.fillStyle='#4a5560';g.fillText(r[0],18,y);g.font='600 22px Jost';g.fillStyle=r[3]?'#b3471b':'#1f2a33';g.fillText(r[1],90,y);g.font='400 15px Jost';g.fillStyle='#7a8691';g.fillText(r[2],160,y);if(r[3]){g.font='600 16px Jost';g.fillStyle='#b3471b';g.fillText(r[0]==='PLT'?'L':'H',236,y)}});
 function hist(x0,y0,ww,hh,tit,fn,cor){g.strokeStyle='#c9d1d8';g.lineWidth=1;g.strokeRect(x0,y0,ww,hh);g.font='500 14px Jost';g.fillStyle='#4a5560';g.fillText(tit,x0+6,y0+14);g.beginPath();for(var k=0;k<=60;k++){var xx=x0+4+k*(ww-8)/60,yy=y0+hh-4-fn(k/60)*(hh-26);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.lineTo(x0+ww-4,y0+hh-4);g.lineTo(x0+4,y0+hh-4);g.closePath();g.fillStyle=cor;g.globalAlpha=.25;g.fill();g.globalAlpha=1;g.strokeStyle=cor;g.lineWidth=2.5;g.stroke()}
 hist(276,60,224,82,'WBC',function(u){return .9*Math.exp(-Math.pow((u-.18)/.07,2))+.5*Math.exp(-Math.pow((u-.42)/.08,2))+.75*Math.exp(-Math.pow((u-.7)/.12,2))},'#2b6cb0');
 hist(276,150,224,82,'RBC',function(u){return Math.exp(-Math.pow((u-.45)/.12,2))},'#c0392b');
 hist(276,240,224,82,'PLT',function(u){return .55*Math.exp(-Math.pow((u-.2)/.08,2))+.35*Math.exp(-Math.pow((u-.75)/.25,2))},'#7b5ea7');
 g.fillStyle='#fff3e0';g.fillRect(0,h-28,w,28);g.fillStyle='#b3471b';g.font='500 15px Jost';g.fillText('Alerta: agregados plaquetários · revisar lâmina',14,h-14)})}
function hemato3(x,z,ry){var g=grupo(x,TOPO,z,ry),cz=M('#cfd4d8',.4),insert=M('#aab2b8',.5);
 RB(0.4,0.02,0.34,0.008,cz,0,0.01,0,g);RB(0.42,0.42,0.36,0.035,casco,0,0.23,0,g);BX(0.424,0.004,0.364,cz,0,0.375,0,g);BX(0.012,0.024,0.36,laranja,0.211,0.4,0,g);
 /* área de amostra com agulha e tecla de início */
 RB(0.016,0.13,0.085,0.01,insert,0.204,0.15,-0.11,g);CY(0.0026,0.0026,0.075,inox,0.228,0.145,-0.11,g);CY(0.0012,0.0005,0.012,inox,0.228,0.103,-0.11,g);RB(0.04,0.014,0.04,0.005,casco2,0.222,0.192,-0.11,g);
 RB(0.014,0.022,0.045,0.006,azulF,0.212,0.07,-0.11,g);
 /* tela sensível ao toque inclinada */
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.218,0.3,0.065);ts.rotation.z=0.22;RB(0.022,0.15,0.215,0.008,M('#d5d9dc',.35),0,0,0,ts);PL(0.197,0.135,telaHemo(),0.0115,0,0,Math.PI/2,ts);
 /* luz de status */
 var led=new THREE.Mesh(new THREE.SphereGeometry(0.0055,12,8),verdeLED);led.position.set(0.212,0.395,0.16);g.add(led);
 /* impressora térmica no topo */
 RB(0.12,0.03,0.11,0.008,casco2,0.05,0.452,0.1,g);BX(0.006,0.004,0.075,insert,0.111,0.468,0.1,g);var pp=BX(0.002,0.07,0.064,M('#fbfbf8',.8),0.118,0.5,0.1,g);pp.rotation.z=-0.35;
 /* ventilação lateral e etiqueta de patrimônio */
 BX(0.2,0.14,0.003,M('#ffffff',.5,0,{map:texVent}),-0.05,0.22,-0.1815,g);BX(0.06,0.03,0.002,M('#f4f1e8',.6),-0.1,0.33,0.1815,g);
 rot('Hematologia · 3 partes',0.3,0.213,0.045,0.06,g);
 /* reagentes ao lado, com mangueiras até o equipamento */
 RB(0.15,0.22,0.12,0.012,M('#f6f7f4',.55),-0.02,0.11,0.33,g);CY(0.022,0.022,0.025,azulF,-0.02,0.232,0.33,g);PL(0.11,0.07,telaLuz(220,140,function(c,w,h){c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#2B6CB0';c.fillRect(0,0,w,26);c.fillStyle='#fff';c.font='500 17px Jost';c.textBaseline='middle';c.fillText('DILUENTE',10,14);c.fillStyle='#33404a';c.font='400 15px Jost';c.fillText('20 L · uso diagnóstico',10,52);c.fillText('Lote 2611A · val. 06/2027',10,80);c.fillText('Aberto em 09/12',10,108)}),0.0565,0.12,0.33,Math.PI/2,g);
 CY(0.028,0.028,0.13,M('#fbfbf7',.5),0.06,0.065,0.33,g);CY(0.016,0.016,0.02,M('#c0392b',.5),0.06,0.14,0.33,g);PL(0.05,0.06,telaLuz(100,120,function(c,w,h){c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c0392b';c.fillRect(0,0,w,22);c.fillStyle='#fff';c.font='500 14px Jost';c.textBaseline='middle';c.fillText('LISANTE',6,12);c.fillStyle='#33404a';c.font='400 12px Jost';c.fillText('500 mL',6,50);c.fillText('2 a 25 °C',6,74)}),0.0885,0.07,0.33,Math.PI/2,g);
 tuboFlex([[-0.02,0.245,0.33],[-0.03,0.3,0.27],[-0.06,0.28,0.2],[-0.08,0.25,0.182]],0.0028,'#e8f0f4',g);tuboFlex([[0.06,0.15,0.33],[0.04,0.2,0.27],[0.0,0.2,0.2],[-0.02,0.18,0.182]],0.0024,'#f4d7d2',g);
 return g}
function microscopio(x,z,ry){var g=grupo(x,TOPO,z,ry),m=M('#f3f4f5',.32),cz=M('#8f979e',.38,.25),me=M('#c9ced2',.25,.85);
 RB(0.22,0.045,0.18,0.02,m,-0.005,0.0225,0,g);var lz=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,0.006,24),new THREE.MeshStandardMaterial({color:'#fffbe8',emissive:'#fff2c4',emissiveIntensity:.9,roughness:.1}));lz.position.set(0.03,0.048,0);g.add(lz);
 RB(0.06,0.3,0.07,0.022,m,-0.085,0.19,0,g);RB(0.13,0.06,0.07,0.022,m,-0.045,0.33,0,g);
 /* platina com charriot, presilhas e lâmina com esfregaço */
 BX(0.13,0.012,0.15,cz,0.03,0.16,0,g);BX(0.03,0.008,0.15,me,-0.03,0.169,0,g);BX(0.075,0.0018,0.026,M('#eef6f8',.05,0,{transparent:true,opacity:.6}),0.035,0.1675,0.0,g);BX(0.03,0.0006,0.018,M('#d98aa6',.6),0.04,0.1688,0.0,g);
 CY(0.018,0.016,0.03,cz,0.03,0.138,0,g);
 /* revólver com 4 objetivas */
 var rv=CY(0.04,0.045,0.022,me,0.02,0.3,0,g);rv.rotation.z=-0.25;['#c0392b','#e0a800','#2b6cb0','#f3f4f5'].forEach(function(c,i){var a=i/4*Math.PI*2,ob=CY(0.009,0.0065,0.05,me,0.02+Math.cos(a)*0.022,0.26,Math.sin(a)*0.022,g);ob.rotation.z=-0.25;var bd=CY(0.0094,0.0094,0.004,M(c,.4),0.02+Math.cos(a)*0.022,0.272,Math.sin(a)*0.022,g);bd.rotation.z=-0.25});
 /* cabeça binocular */
 RB(0.1,0.05,0.075,0.016,m,0.0,0.37,0,g);[-0.022,0.022].forEach(function(dz){var t=CY(0.011,0.011,0.085,m,0.055,0.415,dz,g);t.rotation.z=-0.85;var oc=CY(0.0125,0.0125,0.025,cz,0.088,0.442,dz,g);oc.rotation.z=-0.85});
 /* botões de foco e de luz */
 [-0.048,0.048].forEach(function(dz){var k=CY(0.03,0.03,0.016,cz,-0.07,0.13,dz,g);k.rotation.x=Math.PI/2;var f=CY(0.018,0.018,0.012,m,-0.07,0.13,dz*1.38,g);f.rotation.x=Math.PI/2});
 var dl=CY(0.014,0.014,0.01,cz,-0.06,0.03,0.092,g);dl.rotation.x=Math.PI/2;
 tuboFlex([[-0.11,0.02,0],[-0.16,0.006,0.02],[-0.22,0.004,0.06]],0.003,'#b8bec3',g);
 return g}
function cubasColoracao(x,z,ry){var g=grupo(x,TOPO,z,ry);BX(0.12,0.012,0.34,M('#dfe3e6',.4),0,0.006,0,g);[['#e8eef3',.6],['#c0392b',.85],['#3f51b5',.85]].forEach(function(c,i){CY(0.035,0.035,0.1,M('#e9f1f5',.05,0,{transparent:true,opacity:.5}),0,0.062,-0.11+i*0.11,g).castShadow=false;CY(0.031,0.031,0.075,M(c[0],.3,0,{transparent:true,opacity:c[1]}),0,0.05,-0.11+i*0.11,g)});
 for(var k=0;k<5;k++){var l=BX(0.075,0.002,0.025,M('#f5f7f8',.1,0,{transparent:true,opacity:.7}),0.12,0.004+k*0.003,-0.05+k*0.028,g);l.castShadow=false}rot('Coloração manual',0.26,0.065,0.03,0.25,g);return g}
function coagSemi(x,z,ry){var g=grupo(x,TOPO,z,ry),cz=M('#cfd4d8',.4),bl=M('#b9c0c6',.35,.6);
 RB(0.3,0.1,0.34,0.025,casco,0,0.05,0,g);var tp=RB(0.12,0.06,0.3,0.02,casco,0.08,0.115,0,g);tp.rotation.z=-0.3;
 BX(0.13,0.012,0.2,bl,-0.06,0.106,-0.04,g);
 for(var i=0;i<2;i++)for(var k=0;k<6;k++){var zz=-0.12+k*0.033,xx=-0.1+i*0.04;CY(0.008,0.008,0.012,M('#7d868e',.6),xx,0.113,zz,g);var t=CY(0.0062,0.0062,0.05,vidroTubo,xx,0.138,zz,g);t.castShadow=false;if(k<3)CY(0.0055,0.0055,0.022,M('#f1d79a',.6,0,{transparent:true,opacity:.85}),xx,0.125,zz,g)}
 for(var c=0;c<4;c++){var zc=0.04+c*0.03;BX(0.022,0.01,0.022,M('#7d868e',.5),-0.02,0.108,zc,g);BX(0.008,0.004,0.008,verdeLED,0.135,0.135,zc,g);RB(0.008,0.012,0.016,0.003,M('#C4A157',.4),0.15,0.12,zc,g)}
 PL(0.1,0.045,TELA(telaEq(200,90,'TP · canal 2','#455a6b',['12,8 s · INR 1,02'])),0.142,0.135,-0.07,Math.PI/2,g).rotation.order='YXZ';
 RB(0.08,0.05,0.09,0.01,M('#eef0f1',.5),-0.09,0.125,0.13,g);BX(0.05,0.002,0.03,M('#ffffff',.8),-0.09,0.152,0.13,g);
 var pip=CY(0.007,0.005,0.16,M('#e9edf0',.4),-0.13,0.19,-0.17,g);pip.rotation.z=0.15;CY(0.002,0.001,0.04,M('#f5f5f0',.3),-0.118,0.095,-0.17,g);
 rot('Coagulômetro · 4 canais',0.24,0.151,0.03,-0.04,g);cabo(-0.15,0.03,-0.1,g);return g}
function banhoMaria(x,z,ry,tx){var g=grupo(x,TOPO,z,ry),mI=M('#d9dde0',.3,.6);
 RB(0.28,0.15,0.34,0.02,mI,0,0.075,0,g);var ag=BX(0.24,0.004,0.3,M('#8fb3cc',.08,.1,{transparent:true,opacity:.75}),0,0.14,0,g);ag.castShadow=false;
 BX(0.2,0.006,0.24,M('#e9edf0',.4,.3),0,0.143,0,g);for(var i=0;i<3;i++)for(var k=0;k<6;k++){var t=CY(0.0062,0.0062,0.07,vidroTubo,-0.06+i*0.06,0.17,-0.1+k*0.04,g);t.castShadow=false;CY(0.0068,0.0068,0.012,M(['#4A90D9','#8E7CC3','#F1C40F'][i],.45),-0.06+i*0.06,0.207,-0.1+k*0.04,g)}
 var tm=PL(0.3,0.36,M('#dfe7ec',.1,0,{transparent:true,opacity:.28,side:THREE.DoubleSide}),-0.05,0.27,0,0,g);tm.rotation.set(-Math.PI/2,0,0.7);tm.castShadow=false;
 BX(0.012,0.008,0.18,mI,-0.15,0.156,0,g);BX(0.012,0.008,0.18,mI,0.15,0.156,0,g);
 PL(0.08,0.035,TELA(telaEq(160,64,tx||'37,0 °C','#0f1d2a',[])),0.141,0.09,0.06,Math.PI/2,g);var kb=CY(0.016,0.016,0.012,M('#7d868e',.5),0.146,0.08,-0.06,g);kb.rotation.z=Math.PI/2;
 rot('Banho-maria · 37 °C',0.2,0.141,0.035,-0.03,g);cabo(-0.14,0.03,0.1,g);return g}
function leitorTiras(x,z,ry){var g=grupo(x,TOPO,z,ry),cz=M('#cfd4d8',.4);
 RB(0.28,0.09,0.24,0.025,casco2,0,0.045,0,g);var tp=RB(0.14,0.05,0.24,0.02,casco2,-0.06,0.1,0,g);
 var bd=RB(0.13,0.008,0.05,0.003,cz,0.19,0.03,0.05,g);BX(0.11,0.002,0.006,M('#ffffff',.7),0.19,0.036,0.05,g);for(var k=0;k<10;k++)BX(0.007,0.003,0.006,M(['#c9a227','#8bc34a','#e07b39','#6a5acd','#2e9e5b','#d4a5a5','#f1c40f','#7fb3d5','#e59866','#a9cce3'][k],.5),0.14+k*0.0105,0.038,0.05,g);
 PL(0.1,0.06,TELA(telaEq(200,120,'Urina · tiras','#455a6b',['Pronto','10 parâmetros'])),0.141,0.06,-0.05,Math.PI/2,g);
 BX(0.06,0.012,0.16,M('#eef0f1',.5),-0.07,0.131,0,g);BX(0.012,0.002,0.1,M('#ffffff',.8),-0.04,0.138,0,g);
 rot('Leitor de tiras de urina',0.22,0.141,0.02,0.06,g);cabo(-0.14,0.03,-0.08,g);return g}
function homog(x,z,ry){var g=grupo(x,TOPO,z,ry),bor=M('#5e666d',.85);
 RB(0.22,0.04,0.3,0.015,casco,0,0.02,0,g);
 for(var k=0;k<6;k++){var rl=CY(0.011,0.011,0.18,bor,0,0.052,-0.12+k*0.048,g,16);rl.rotation.z=Math.PI/2}
 for(var k=0;k<5;k++){var zz=-0.096+k*0.048,t=CY(0.0078,0.0078,0.1,vidroTubo,0,0.072,zz,g);t.rotation.z=Math.PI/2;t.castShadow=false;var sg=CY(0.0066,0.0066,0.065,sangue,-0.01,0.072,zz,g);sg.rotation.z=Math.PI/2;var tp=CY(0.0085,0.0085,0.016,M('#8E7CC3',.45),0.055,0.072,zz,g);tp.rotation.z=Math.PI/2}
 RB(0.012,0.014,0.03,0.004,M('#2e9e5b',.4),0.112,0.025,0.1,g);
 rot('Homogeneizador de rolos',0.2,0.111,0.022,-0.02,g);cabo(-0.11,0.02,0.1,g);return g}
function vortex(x,z,ry){var g=grupo(x,TOPO,z,ry);RB(0.13,0.07,0.15,0.02,casco,0,0.035,0,g);CY(0.035,0.04,0.035,M('#2a2d31',.8),0,0.088,0,g);CY(0.0078,0.0078,0.1,vidroTubo,0,0.15,0,g).castShadow=false;return g}
function micropipetas(x,z,ry){var g=grupo(x,TOPO,z,ry);BX(0.08,0.3,0.1,M('#e9edf0',.4),-0.03,0.15,0,g);[-0.035,0,0.035].forEach(function(dz,i){var p=CY(0.008,0.006,0.22,M(['#e9edf0','#f1c40f','#2B6CB0'][i],.4),0.02,0.2,dz,g);CY(0.012,0.012,0.03,M('#2a2d31',.5),0.02,0.32,dz,g)});return g}
function monitor(x,z,ry,tl){var g=grupo(x,TOPO,z,ry);BX(0.18,0.012,0.22,M('#c4c9cd',.4,.6),-0.04,0.006,0,g);BX(0.04,0.2,0.05,M('#c4c9cd',.4,.6),-0.06,0.1,0,g);RB(0.04,0.34,0.56,0.01,preto,-0.04,0.36,0,g);PL(0.52,0.31,TELA(tl),-0.019,0.36,0,Math.PI/2,g);
 BX(0.15,0.02,0.44,M('#e5e7ea',.5),0.2,0.012,0,g);BX(0.1,0.025,0.06,M('#e5e7ea',.5),0.22,0.014,0.34,g);return g}
/* osmose reversa compacta, presa na parede (frente = +x) */
var roCanvas=null,telaRO=cv(360,220,function(g,w,h){roCanvas=g.canvas;desenhaRO(g,w,h,'ok')});
function desenhaRO(g,w,h,est,v){var al=est==='vazio',alta=est==='alta';g.fillStyle='#0d1f33';g.fillRect(0,0,w,h);g.font='500 24px Jost';g.fillStyle='#93c5fd';g.textBaseline='middle';g.textAlign='left';g.fillText('Água reagente',16,30);
 if(al){g.fillStyle='#ff6b6b';g.font='500 40px Jost';g.fillText('Reservatório 0%',16,94);g.font='400 22px Jost';g.fillStyle='#fca5a5';g.fillText('Bomba desligada · 03:12',16,148);g.fillStyle='#e74c3c'}
 else{g.fillStyle=alta?'#ff6b6b':'#fff';g.font='500 42px Jost';g.fillText((alta?(v||'2,4'):'0,06')+' µS/cm',16,96);g.font='400 21px Jost';g.fillStyle=alta?'#fca5a5':'#cbd5e1';g.fillText(alta?'Acima do limite de 0,1 µS/cm':'Condutividade na saída · 25 °C',16,150);g.fillStyle=alta?'#e74c3c':'#2ecc71'}g.beginPath();g.arc(w-36,30,12,0,7);g.fill()}
function estadoRO(est,v){if(!roCanvas)return;var g=roCanvas.getContext('2d');desenhaRO(g,roCanvas.width,roCanvas.height,est,v);telaRO.needsUpdate=true}
function geladeira(x,z,ry,w,vid,tx,lab){var g=grupo(x,0,z,ry);RB(0.64,1.86,w,0.025,branco,0,0.93,0,g);
 if(vid){BX(0.02,1.56,w-0.12,M('#3c4248',.6),0.31,1.04,0,g);[0.45,0.83,1.21,1.59].forEach(function(y){BX(0.5,0.015,w-0.12,M('#cfd5d9',.4,.4),0.04,y,0,g);for(var k=0;k<Math.floor((w-0.12)/0.14);k++)BX(0.14,0.12,0.11,M(['#2B6CB0','#e8eef3','#1E8A8A','#f1c40f'][(k+Math.round(y*10))%4],.55),0.08,y+0.07,-(w-0.12)/2+0.08+k*0.14,g)});
  var pv=PL(w-0.06,1.6,vidro,0.325,1.04,0,Math.PI/2,g);pv.castShadow=false;BX(0.03,1.64,0.03,alu,0.33,1.04,w/2-0.03,g);BX(0.03,1.64,0.03,alu,0.33,1.04,-w/2+0.03,g);if(w>0.9)BX(0.03,1.64,0.03,alu,0.33,1.04,0,g);BX(0.05,0.4,0.02,inox,0.35,1.1,w/2-0.08,g)}
 else{BX(0.01,1.7,0.004,M('#d5dade',.5),0.322,0.95,w/2-0.03,g);BX(0.04,0.42,0.025,inox,0.34,1.15,w/2-0.08,g);PL(0.2,0.28,M('#fbfbf8',.8),0.323,1.25,-0.05,Math.PI/2,g).castShadow=false}
 PL(0.13,0.052,TELA(telaEq(160,64,tx||'4,0 °C','#071018',[])),0.327,1.78,-0.08,Math.PI/2,g);rot(lab||'Reagentes · 2 a 8 °C',0.42,0.326,1.6,0.06,g);return g}
function pia(x,z,ry){var g=grupo(x,0,z,ry);RB(0.62,0.84,0.8,0.012,armario,0,0.43,0,g);add(new THREE.Mesh(new THREE.BoxGeometry(0.66,0.04,0.84),granito),0,0.9,0,g);BX(0.4,0.02,0.5,inox,0,0.925,0,g);
 var bica=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.012,10,20,Math.PI),inox);bica.rotation.y=0;add(bica,-0.22,1.08,0,g);CY(0.014,0.014,0.17,inox,-0.31,1.0,0,g);
 RB(0.08,0.22,0.12,0.02,branco,-0.3,1.35,0.3,g);RB(0.12,0.26,0.24,0.02,branco,-0.3,1.3,-0.25,g);return g}

/* ===================================================================== */
var D={};
if(PEQ){
/* ---------- LABORATÓRIO VITTA · pequeno porte: uma sala, só bancadas, sem esteira ---------- */
var Xa=-2.5,Xb=2.5,Za=-3.6,Zb=4.0,HT=2.75;
sala(Xa,Xb,Za,Zb,HT,[[-1.2,-2.3],[1.2,-2.3],[-1.2,0.2],[1.2,0.2],[-1.2,2.7],[1.2,2.7]]);
var fill=new THREE.DirectionalLight('#e6eeff',0.22);fill.position.set(-4,6,-3);S.add(fill);
/* bancada da esquerda: bioquímica de bancada, semiautomático, eletrólitos, imunoensaio compacto e envio ao laboratório de apoio */
bancada(Xa,Xa+0.75,-2.25,3.0,'x+');prateleiras(Xa+0.02,-2.2,3.0,-1);
var telaLISv=telaSis('LIS · Laboratório Vitta',['Amostra','Exame','Resultado','Status'],[['0412','Potássio','7,8 mEq/L','Crítico','#dc2626'],['0413','Glicose','98 mg/dL','Liberado','#16a34a'],['0414','Hemoglobina','13,2 g/dL','Liberado','#16a34a'],['0415','TSH','2,1 µUI/mL','Em análise','#d97706'],['0416','PTH','enviado','Apoio','#6b7280'],['0417','Creatinina','0,9 mg/dL','Em análise','#d97706']]);
bqBancada(-2.08,1.5,0,'BQ-200 · Bioquímica',telaLISv,true);
semiAuto(-2.05,0.5,0);iseBancada(-2.08,-0.15,0);imunoCompacto(-2.05,-0.95,0);caixaApoio(-2.05,-1.8,0);
placaParede('BIOQUÍMICA',Xa+0.012,2.3,1.1,Math.PI/2,0.9);placaParede('IMUNOLOGIA',Xa+0.012,2.3,-1.0,Math.PI/2,0.9);
banqueta(-1.45,0.5);
/* água reagente: osmose compacta na parede do fundo, reservatório no chão e mangueira até a bioquímica */
(function(){var x=-1.95,z=Za+0.12;RB(0.5,0.62,0.22,0.03,branco,x,1.42,z+0.02);RB(0.4,0.26,0.025,0.01,preto,x,1.52,z+0.14);PL(0.36,0.22,TELA(telaRO),x,1.52,z+0.154,0);
 [-0.16,-0.05,0.06].forEach(function(dx,i){CY(0.045,0.045,0.34,M(i===1?'#f4f4f2':'#5da2d5',.2,0,{transparent:true,opacity:.9}),x+dx,0.9,z+0.07);CY(0.05,0.05,0.05,branco,x+dx,1.09,z+0.07)});
 CY(0.2,0.2,0.62,M('#f2f2ee',.45),x+0.42,0.31,z+0.25,null,32);CY(0.06,0.06,0.05,M('#2B6CB0',.4),x+0.42,0.645,z+0.25);
 var mg=M('#e8eef3',.4);var c1=CY(0.008,0.008,1.4,mg,Xa+0.03,0.75,z+0.9);c1.rotation.x=Math.PI/2;CY(0.008,0.008,0.6,mg,Xa+0.03,0.45,z+0.2);
 PL(0.5,0.094,rotMat('Purificador de água'),x,1.8,z+0.135,0);
 placaParede('ÁGUA REAGENTE',x+0.15,2.3,Za+0.012,0,0.85)})();
/* fundo: geladeira de reagentes, soroteca e pia */
geladeira(0.25,Za+0.36,-Math.PI/2,0.62,false,'4,0 °C');
(function(){var g=grupo(1.02,0,Za+0.33,-Math.PI/2);RB(0.6,1.25,0.6,0.025,branco,0,0.625,0,g);BX(0.01,1.15,0.004,M('#d5dade',.5),0.302,0.64,0.27,g);BX(0.04,0.34,0.025,inox,0.32,0.8,0.22,g);
 PL(0.13,0.052,TELA(telaEq(160,64,'−20 °C','#071018',[])),0.305,1.12,-0.08,Math.PI/2,g);rot('Soroteca · −20 °C',0.4,0.304,0.98,0.05,g)})();
pia(1.95,Za+0.42,-Math.PI/2);
posterLJ('CONTROLE INTERNO · GLICOSE',-0.55,1.62,Za+0.02,0);
/* bancada da direita: hematologia de 3 partes, microscópio e coloração manual, coagulação semiautomática, banho-maria e uroanálise */
bancada(Xb-0.75,Xb,-2.4,3.0,'x-');prateleiras(Xb-0.02,-2.4,3.0,1);
hemato3(2.1,2.2,Math.PI);homog(2.14,2.7,Math.PI);estante(1.9,2.62,6,['#8E7CC3']);microscopio(2.06,1.35,Math.PI/2*0+Math.PI);cubasColoracao(2.12,0.8,Math.PI);
coagSemi(2.12,0.05,Math.PI);estante(1.92,-0.25,4,['#4A90D9']);banhoMaria(2.12,-0.6,Math.PI);micropipetas(2.28,-1.05,Math.PI);
leitorTiras(2.12,-1.45,Math.PI);estanteUri(1.9,-1.45,6);centrifuga(2.12,-2.05,0.16,telaEq(200,90,'1.500 rpm','#0b1418',['5:00 min']));
perfuro(2.15,-0.25+0.0,Math.PI);
placaParede('HEMATOLOGIA',Xb-0.012,2.3,1.6,-Math.PI/2,0.9);placaParede('UROANÁLISE',Xb-0.012,2.3,-1.6,-Math.PI/2,0.9);
banqueta(1.45,1.35);banqueta(1.45,-1.45);
/* triagem na parede da entrada, com janela de passagem da sala de coleta */
bancada(Xa,0.05,Zb-0.72,Zb,'z-');
(function(){var x=-1.2,z=Zb-0.01;BX(0.9,0.05,0.06,alu,x,1.0,z-0.02);BX(0.9,0.05,0.06,alu,x,1.62,z-0.02);BX(0.05,0.62,0.06,alu,x-0.45,1.31,z-0.02);BX(0.05,0.62,0.06,alu,x+0.45,1.31,z-0.02);
 var vd=PL(0.84,0.56,vidro,x,1.31,z-0.03,Math.PI);vd.castShadow=false;BX(0.6,0.02,0.2,inox,x,0.95,z-0.12);PL(0.84,0.56,M('#cfc8bb',.9),x,1.31,z-0.005,Math.PI);
 PL(0.6,0.11,rotMat('Passagem de amostras'),x,1.73,z-0.015,Math.PI)})();
estante(-2.15,Zb-0.38,10).rotation.y=Math.PI/2;estante(-1.75,Zb-0.38,8).rotation.y=Math.PI/2;estante(-0.75,Zb-0.42,6).rotation.y=Math.PI/2;
centrifuga(-0.3,Zb-0.38,0.2,telaEq(200,90,'3.500 rpm','#0b1418',['10:00 min']));
placaParede('TRIAGEM',-1.2,2.25,Zb-0.012,Math.PI,0.8);
porta(1.15,Zb-0.01,1.0,'LABORATÓRIO VITTA');relogio(-0.4,2.25,Zb-0.02,Math.PI);
poster(function(g,w,h){g.fillStyle='#eef7f2';g.fillRect(0,0,w,h);g.fillStyle='#1d8f4e';g.fillRect(0,0,w,h*.18);g.fillStyle='#fff';g.font='500 '+Math.round(h*.07)+'px Jost';g.textAlign='center';g.fillText('HIGIENIZE AS MÃOS',w/2,h*.115);g.strokeStyle='#1d8f4e';g.lineWidth=10;for(var i=0;i<6;i++){g.beginPath();g.arc(w*(.25+.25*(i%3)),h*(.42+.3*Math.floor(i/3)),w*.08,0,Math.PI*2);g.stroke()}},0.42,0.6,2.0,1.5,Zb-0.02,Math.PI);
lixeira(1.95,3.45,'#f4f4f2','#f4f4f2');lixeira(2.3,3.1,'#3b3f44','#1f2226');
D={nome:'lab',porte:'P',lab:'Laboratório Vitta',col:[{x0:Xa,x1:-1.72,z0:-2.3,z1:3.02},{x0:1.72,x1:Xb,z0:-2.45,z1:3.02},{x0:Xa,x1:0.07,z0:3.26,z1:Zb},{x0:-0.1,x1:1.35,z0:Za,z1:Za+0.68},{x0:1.6,x1:Xb,z0:Za,z1:Za+0.75},{x0:-2.5,x1:-1.3,z0:Za,z1:Za+0.5}],
 mx0:Xa,mz0:Za,mw:Xb-Xa,mh:Zb-Za,lim:[-2.28,2.28,-3.32,3.8],radEsc:20,fundo:'#D9DEE2',distP:2.2,altP:1.7,distC:2.2,altC:1.7,lookY:1.3,ahead:2.6,camLim:[-1.5,1.5,-3.1,3.9],
 setor:{bio:{n:'Bioquímica',x:-0.75,z:1.55},imu:{n:'Imunologia',x:-0.75,z:-0.95},hem:{n:'Hematologia',x:0.75,z:1.95},coa:{n:'Coagulação',x:0.75,z:-0.3},tri:{n:'Triagem',x:-1.15,z:2.35},agua:{n:'Água reagente',obj:'Vá até o <b>sistema de água reagente</b>.',x:-1.3,z:-2.25}},
 eqcam:{bio:[[-0.6,1.6,1.7],[-2.1,1.22,1.75]],imu:[[-0.6,1.6,-0.8],[-2.05,1.15,-0.95]],hem:[[0.6,1.6,2.1],[2.1,1.2,2.1]],coa:[[0.6,1.55,-0.1],[2.12,1.0,0.05]],tri:[[-1.0,1.62,2.1],[-1.2,1.0,3.7]],agua:[[-1.2,1.6,-2.0],[-1.95,1.45,Za+0.14]],tubos:[[-1.0,1.62,2.1],[-1.2,1.0,3.7]]},
 npc:[{x:1.42,z:-1.0,r:Math.PI/2,p:{uaL:-0.7,uaR:-0.75,faL:-1.0,faR:-0.95,sp:0.1,hd:0.25,mov:'R'}},{x:-1.4,z:-0.15,r:-Math.PI/2,p:{uaL:-0.85,uaR:-0.8,faL:-0.9,faR:-0.8,sp:0.32,hd:0.3,mov:'L'}}],ini:{x:0.55,z:2.3},
 rotulos:[['BIOQ.',-2.1,1.5],['IMUNO',-2.1,-0.9],['HEMATO',2.1,1.8],['COAG.',2.1,0.0],['URO',2.1,-1.7],['TRIAGEM',-1.2,3.6],['ÁGUA',-1.9,-3.3]]};
}else{
/* ---------- LAB EXPRESS 24H · médio porte: equipamentos de chão independentes, sem esteira ---------- */
var Xa=-3.4,Xb=3.0,Za=-5.0,Zb=6.0,HT=2.9;
sala(Xa,Xb,Za,Zb,HT,[[-1.9,-3.7],[0.0,-3.7],[1.7,-3.7],[-1.9,-1.2],[0.0,-1.2],[1.7,-1.2],[-1.9,1.3],[0.0,1.3],[1.7,1.3],[-1.9,3.8],[0.0,3.8],[1.7,3.8]]);
var fill=new THREE.DirectionalLight('#e6eeff',0.22);fill.position.set(-4,6,-3);S.add(fill);
/* bioquímica de chão com eletrólitos integrados (ISE), alimentada por racks na frente */
(function(){var g=grupo(-2.95,0,2.3,0);RB(0.86,0.9,1.6,0.035,casco,0,0.47,0,g);BX(0.012,0.46,1.4,M('#ffffff',.5,0,{map:texVent}),0.433,0.36,0,g);BX(0.84,0.06,1.56,cinzaE,0,0.03,0,g);
 BX(0.86,0.04,1.6,deck,0,0.935,0,g);var cap=RB(0.82,0.28,1.5,0.06,acril,0,1.09,0,g);cap.castShadow=false;
 [-0.4,0.35].forEach(function(dz){CY(0.22,0.22,0.05,M('#3c444b',.5,.2),0,0.98,dz,g);var inst=new THREE.InstancedMesh(new THREE.BoxGeometry(0.045,0.075,0.052),M('#f5f5f0',.5),16),d=new THREE.Object3D();
  for(var k=0;k<16;k++){var a=k/16*Math.PI*2;d.position.set(Math.cos(a)*0.165,1.04,dz+Math.sin(a)*0.165);d.rotation.y=-a;d.updateMatrix();inst.setMatrixAt(k,d.matrix)}inst.castShadow=true;g.add(inst)});
 BX(0.01,0.018,1.3,verdeLED,0.433,0.86,0,g);BX(0.012,0.026,1.6,azulF,0.433,0.905,0,g);rot('BQ-600 · Bioquímica',0.5,0.437,0.76,-0.3,g);
 /* bandeja de racks (carregamento manual, sem esteira) */
 RB(0.34,0.08,0.7,0.02,casco2,0.6,0.92,0.2,g);for(var r=0;r<4;r++){BX(0.05,0.05,0.5,M('#e9edf0',.4),0.5+r*0.07,0.985,0.2,g);for(var k=0;k<8;k++){var zz=-0.03+k*0.06;CY(0.0078,0.0078,0.1,vidroTubo,0.5+r*0.07,1.05,zz,g).castShadow=false;CY(0.0066,0.0066,0.06,soro,0.5+r*0.07,1.03,zz,g);CY(0.0088,0.0088,0.022,M(CAPS[(k+r)%6],.45),0.5+r*0.07,1.11,zz,g)}}
 BX(0.84,0.36,0.04,cinzaE,0.02,0.2,0.4,g).visible=false;
 /* módulo ISE integrado, na ponta norte */
 var ise=RB(0.7,0.5,0.4,0.03,casco,0.05,1.2,-0.78,g);BX(0.012,0.026,0.38,M('#C9A227',.45),0.401,1.4,-0.78,g);rot('ISE · Na K Cl',0.3,0.403,1.2,-0.78,g);
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.5,1.48,0.6);ts.rotation.z=0.45;BX(0.04,0.3,0.5,preto,0,0,0,ts);PL(0.46,0.27,TELA(telaEq(640,380,'BQ-600 · Bioquímica','#173a5e',['Em análise · 312 testes/h','Reagentes OK · ISE calibrado','Racks na bandeja: 4'])),0.021,0,0,Math.PI/2,ts);
 CY(0.02,0.02,0.4,inox,0.4,1.25,0.6,g)})();
/* imunoensaio de chão (quimioluminescência) */
(function(){var g=grupo(-2.97,0,-0.35,0);RB(0.8,1.32,1.2,0.04,casco,0,0.66,0,g);BX(0.012,0.56,0.96,M('#ffffff',.5,0,{map:texVent}),0.403,0.38,0,g);BX(0.78,0.06,1.16,cinzaE,0,0.03,0,g);
 BX(0.02,0.36,0.44,M('#1c2228',.6),0.385,1.02,-0.22,g);PL(0.44,0.38,acril,0.406,1.02,-0.22,Math.PI/2,g).castShadow=false;var disco=CY(0.16,0.16,0.03,M('#d9dde0',.4),0.33,1.02,-0.22,g);disco.rotation.z=Math.PI/2;
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.37,1.42,0.3);ts.rotation.z=0.5;BX(0.03,0.27,0.37,preto,0,0,0,ts);PL(0.25,0.34,TELA(telaEq(320,420,'IM-200 · Imunoensaio','#1E8A8A',['Troponina · TSH','β-hCG · T4 livre','Quimioluminescência'])),0.0155,0,0,Math.PI/2,ts);
 BX(0.012,0.026,1.2,tealM,0.403,1.22,0,g);BX(0.01,0.018,0.9,verdeLED,0.403,1.18,0,g);rot('IM-200 · Imunoensaio',0.44,0.407,0.76,0.25,g);RB(0.4,0.14,0.36,0.02,casco2,0.6,0.96,0.3,g);
 for(var k=0;k<6;k++){CY(0.0078,0.0078,0.1,vidroTubo,0.55,1.08,0.17+k*0.05,g).castShadow=false;CY(0.0088,0.0088,0.022,M(CAPS[k%6],.45),0.55,1.14,0.17+k*0.05,g)}})();
/* middleware: regras de liberação (autoverificação) */
(function(){var g=grupo(-2.9,0,0.98,0);BX(0.6,0.035,0.8,granito,0,0.75,0,g);[-0.36,0.36].forEach(function(dz){BX(0.56,0.73,0.03,M('#e5e7ea',.5),0,0.365,dz,g)});
 var tl=telaSis('Middleware · regras de liberação',['Amostra','Regra','Resultado','Ação'],[['A-2231','Delta check','K 6,2 (ontem 4,0)','Revisar','#d97706'],['A-2232','Índice de hemólise','H 150','Bloqueado','#dc2626'],['A-2233','Faixa de liberação','Glicose 92','Liberado','#16a34a'],['A-2234','Valor crítico','Troponina alta','Ligar PA','#dc2626'],['A-2235','Faixa de liberação','Ureia 31','Liberado','#16a34a']]);
 var m=grupo(-0.1,0.77,0,0);g.add(m);BX(0.18,0.012,0.22,M('#c4c9cd',.4,.6),0,0.006,0,m);BX(0.04,0.2,0.05,M('#c4c9cd',.4,.6),-0.02,0.1,0,m);RB(0.04,0.34,0.56,0.01,preto,0,0.36,0,m);PL(0.52,0.31,TELA(tl),0.021,0.36,0,Math.PI/2,m);BX(0.15,0.02,0.44,M('#e5e7ea',.5),0.2,0.012,0,m)})();
banqueta(-2.2,0.98);
/* retaguarda: bioquímica de bancada para quando a principal para */
bancada(Xa,Xa+0.75,-3.3,-1.15,'x+');bqBancada(-2.98,-2.2,0,'BQ-200 · Retaguarda',null,false);
placa('BIOQUÍMICA',-2.4,2.3);placa('IMUNOLOGIA',-2.4,-0.35);
/* bancada da direita: hematologia de 5 partes com carregador, coradora, microscópio, coagulação automatizada e uroanálise automatizada */
bancada(Xb-0.78,Xb,-3.6,3.9,'x-');prateleiras(Xb-0.02,-3.6,3.9,1);
(function(){var g=grupo(2.55,TOPO,2.85,Math.PI);RB(0.6,0.56,0.72,0.03,casco,0,0.28,0,g);BX(0.012,0.026,0.72,laranja,0.301,0.5,0,g);
 RB(0.18,0.06,0.62,0.02,casco2,0.39,0.03,0,g);for(var r=0;r<3;r++)for(var k=0;k<10;k++){var zz=-0.27+k*0.06,xx=0.33+r*0.05;CY(0.0078,0.0078,0.1,vidroTubo,xx,0.12,zz,g).castShadow=false;CY(0.0066,0.0066,0.07,sangue,xx,0.105,zz,g);CY(0.0088,0.0088,0.022,M('#8E7CC3',.45),xx,0.18,zz,g)}
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.2,0.72,0.15);ts.rotation.z=0.5;BX(0.025,0.2,0.28,preto,0,0,0,ts);PL(0.26,0.18,TELA(telaEq(420,300,'HM-5P · Hematologia','#c76b1c',['WBC 7,2 · 5 partes','Neutr 58% · Linf 31%','Carregador: 30 tubos'])),0.0135,0,0,Math.PI/2,ts);
 rot('HM-5P · Hematologia',0.4,0.302,0.32,-0.15,g)})();
(function(){var g=grupo(2.6,TOPO,1.95,Math.PI);RB(0.3,0.26,0.34,0.02,casco,0,0.13,0,g);BX(0.012,0.026,0.32,azulF,0.151,0.21,0,g);RB(0.24,0.08,0.28,0.02,acril,0,0.29,0,g).castShadow=false;rot('Coradora de lâminas',0.26,0.152,0.08,0,g)})();
microscopio(2.5,1.35,Math.PI);
(function(){var g=grupo(2.55,TOPO,0.35,Math.PI);RB(0.56,0.42,0.7,0.03,casco,0,0.21,0,g);BX(0.012,0.026,0.7,M('#5b8fb9',.45),0.281,0.38,0,g);RB(0.46,0.1,0.5,0.03,acril,0,0.46,0.05,g).castShadow=false;
 for(var k=0;k<8;k++){CY(0.0075,0.0075,0.08,vidroTubo,0.18,0.46,-0.22+k*0.055,g).castShadow=false;CY(0.0086,0.0086,0.02,M('#4A90D9',.45),0.18,0.5,-0.22+k*0.055,g)}
 PL(0.18,0.11,TELA(telaEq(256,160,'Coagulação','#455a6b',['TP · TTPA · fibrinogênio','D-dímero'])),0.282,0.3,0.22,Math.PI/2,g);rot('Coagulação automatizada',0.34,0.283,0.1,-0.12,g)})();
(function(){var g=grupo(2.55,TOPO,-1.25,Math.PI);RB(0.5,0.38,0.5,0.03,casco2,0,0.19,0,g);BX(0.012,0.026,0.48,M('#c9a227',.45),0.251,0.34,0,g);PL(0.16,0.1,TELA(telaEq(256,160,'Tiras · automático','#b08a1e',['120 amostras por hora'])),0.252,0.25,0.12,Math.PI/2,g);rot('Uroanálise · tiras',0.3,0.253,0.08,-0.05,g)})();
(function(){var g=grupo(2.55,TOPO,-2.05,Math.PI);RB(0.44,0.44,0.48,0.03,casco,0,0.22,0,g);BX(0.012,0.026,0.46,M('#c9a227',.45),0.221,0.4,0,g);
 var ts=grupo(0,0,0,0);g.add(ts);ts.position.set(0.22,0.55,0.12);ts.rotation.z=0.5;BX(0.025,0.17,0.24,preto,0,0,0,ts);PL(0.22,0.14,TELA(telaEq(256,150,'Sedimento urinário','#b08a1e',['60 amostras por hora','Leucócitos · hemácias'])),0.0135,0,0,Math.PI/2,ts);rot('Sedimento urinário',0.3,0.222,0.12,-0.08,g)})();
estanteUri(2.27,-1.7,6);perfuro(2.5,-2.85,Math.PI);
placa('HEMATOLOGIA',2.35,2.4);placa('COAGULAÇÃO',2.35,0.35);placa('UROANÁLISE',2.35,-1.65);
banqueta(1.95,1.35);banqueta(1.9,-1.25);
/* pré-analítico na entrada: triagem com leitor de código de barras, estantes por setor, centrífugas e caixas dos postos */
bancada(Xa,-0.55,Zb-0.75,Zb,'z-');
(function(){var cores=['#C0392B','#8E7CC3','#4A90D9','#F1C40F','#2E9E5B'],nomes=['BIOQ.','HEMATO','COAG.','URO','IMUNO'];
 cores.forEach(function(c,i){var e=estante(-3.05+i*0.38,Zb-0.42,8);e.rotation.y=Math.PI/2;BX(0.3,0.04,0.008,M(c,.5),-3.05+i*0.38,TOPO+0.02,Zb-0.53)});
 var sc=grupo(-1.05,TOPO,Zb-0.4,Math.PI/2);RB(0.12,0.05,0.16,0.02,M('#2a2d31',.5),0,0.025,0,sc);var cab=RB(0.06,0.1,0.07,0.02,M('#2a2d31',.5),0,0.11,0,sc);CY(0.004,0.004,0.002,new THREE.MeshBasicMaterial({color:'#ff3b30',toneMapped:false}),0,0.09,0.04,sc);
 RB(0.2,0.15,0.24,0.02,M('#f2f2f0',.45),-0.75,TOPO+0.075,Zb-0.42);var ro=CY(0.05,0.05,0.12,M('#ffffff',.6),-0.75,TOPO+0.19,Zb-0.42);ro.rotation.z=Math.PI/2})();
centrifuga(-2.95,4.35,0.34,telaEq(200,90,'1.500 g','#0b1418',['10 min · 48 tubos']),grupo(-2.95,0,4.35,0));rot('Centrífuga · 48 tubos',0.4,-2.95+0.4,0.34,4.35,null);
(function(){[[-1.8,4.55,'Posto Norte'],[-1.35,4.62,'Posto Sul']].forEach(function(p){var g=grupo(p[0],0,p[1],0.1);RB(0.4,0.3,0.32,0.03,M('#2f6fae',.55),0,0.15,0,g);RB(0.42,0.04,0.34,0.02,M('#f2f2ee',.5),0,0.31,0,g);PL(0.26,0.07,new THREE.MeshBasicMaterial({map:cv(256,70,function(c,w,h){c.fillStyle='#FAF8F4';c.fillRect(0,0,w,h);c.fillStyle='#1C1A17';c.font='500 30px Jost';c.textAlign='center';c.textBaseline='middle';c.fillText(p[2].toUpperCase(),w/2,h/2+1)})}),0,0.2,-0.162,Math.PI,g)})})();
placa('PRÉ-ANALÍTICO',-2.0,Zb-0.9,1.6,Math.PI);
porta(1.35,Zb-0.01,1.1,'LAB EXPRESS 24H');relogio(-0.1,2.3,Zb-0.02,Math.PI);
/* fundo: sala de água com osmose de chão, geladeira de reagentes, freezer e pia */
(function(){var z=-3.65,x0=Xa,x1=-1.1;for(var x=x0+0.02;x<=x1+0.01;x+=(x1-x0)/3)BX(0.05,2.4,0.06,alu,x,1.2,z);BX(x1-x0,0.06,0.06,alu,(x0+x1)/2,2.4,z);
 var vd=PL(x1-x0,2.35,vidro,(x0+x1)/2,1.2,z,0);vd.castShadow=false;BX(x1-x0,0.5,0.1,parede,(x0+x1)/2,2.65,z).castShadow=false;
 var t=placaTex('SALA DE ÁGUA');PL(1.3,0.264,new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18}),(x0+x1)/2,2.62,z+0.052,0);
 var xp=-2.55,zp=Za+0.3;RB(0.7,1.45,0.45,0.03,branco,xp,0.725,zp);RB(0.4,0.26,0.03,0.01,preto,xp,1.25,zp+0.24);PL(0.36,0.22,TELA(telaRO),xp,1.25,zp+0.258,0);
 [-0.22,0,0.22].forEach(function(dx){CY(0.055,0.055,0.5,M('#5da2d5',.15,0,{transparent:true,opacity:.85}),xp+dx,0.5,zp+0.3)});
 CY(0.3,0.3,1.05,M('#f2f2ee',.45),-1.6,0.525,Za+0.38,null,36);var dome=new THREE.Mesh(new THREE.SphereGeometry(0.3,36,12,0,Math.PI*2,0,Math.PI/2),M('#f2f2ee',.45));dome.scale.y=0.3;add(dome,-1.6,1.05,Za+0.38);CY(0.05,0.05,0.06,M('#2B6CB0',.4),-1.6,1.15,Za+0.38);
 var cano=CY(0.012,0.012,2.0,M('#4a90d9',.4),Xa+0.03,1.6,-2.6);cano.rotation.x=Math.PI/2;PL(0.5,0.094,rotMat('Osmose reversa · 200 L'),xp,1.55,zp+0.231,0)})();
geladeira(0.35,Za+0.36,-Math.PI/2,1.2,true,'4,1 °C');
(function(){var g=grupo(1.42,0,Za+0.33,-Math.PI/2);RB(0.6,1.8,0.62,0.025,branco,0,0.9,0,g);BX(0.01,1.4,0.004,M('#d5dade',.5),0.302,0.95,0.28,g);BX(0.04,0.36,0.025,inox,0.32,1.05,0.22,g);
 PL(0.13,0.052,TELA(telaEq(160,64,'−20 °C','#071018',[])),0.305,1.68,-0.08,Math.PI/2,g);rot('Freezer de amostras',0.42,0.304,1.52,0.05,g)})();
pia(2.4,Za+0.42,-Math.PI/2);
posterLJ('CQ · POTÁSSIO · BQ-600',-0.55,1.62,Za+0.02,0);
lixeira(2.6,4.6,'#f4f4f2','#f4f4f2');lixeira(2.6,5.1,'#3b3f44','#1f2226');
(function(){var am=new THREE.MeshStandardMaterial({color:'#e2b93b',roughness:.6});[[-1.62,-3.4,5.0],[1.48,-3.4,4.7]].forEach(function(l){var m=new THREE.Mesh(new THREE.PlaneGeometry(0.05,l[2]-l[1]),am);m.rotation.x=-Math.PI/2;m.position.set(l[0],0.003,(l[1]+l[2])/2);m.receiveShadow=true;S.add(m)})})();
D={nome:'lab',porte:'M',lab:'Lab Express 24h',col:[{x0:Xa,x1:-2.0,z0:1.45,z1:3.15},{x0:Xa,x1:-2.0,z0:-0.98,z1:0.28},{x0:Xa,x1:-2.55,z0:0.55,z1:1.4},{x0:Xa,x1:-2.62,z0:-3.35,z1:-1.12},{x0:2.2,x1:Xb,z0:-3.65,z1:3.92},
  {x0:Xa,x1:-0.53,z0:Zb-0.77,z1:Zb},{x0:Xa,x1:-2.55,z0:3.95,z1:4.75},{x0:-2.05,x1:-1.1,z0:4.35,z1:4.82},{x0:Xa,x1:-1.08,z0:-3.72,z1:-3.58},{x0:Xa,x1:-1.08,z0:Za,z1:-3.72},{x0:-0.3,x1:1.75,z0:Za,z1:Za+0.72},{x0:2.05,x1:Xb,z0:Za,z1:Za+0.82}],
 mx0:Xa,mz0:Za,mw:Xb-Xa,mh:Zb-Za,lim:[-3.2,2.78,-4.75,5.8],radEsc:16,fundo:'#D9DEE2',distP:2.5,altP:1.72,distC:2.5,altC:1.72,lookY:1.32,ahead:3,camLim:[-1.85,1.95,-3.45,5.75],
 setor:{bio:{n:'Bioquímica',x:-1.4,z:2.3},imu:{n:'Imunologia',x:-1.45,z:-0.35},hem:{n:'Hematologia',x:1.2,z:2.7},coa:{n:'Coagulação',x:1.2,z:0.35},tri:{n:'Triagem',x:-1.75,z:4.25},agua:{n:'Sala de água',x:-2.05,z:-3.15}},
 eqcam:{bio:[[-1.6,1.65,2.6],[-2.6,1.35,2.2]],imu:[[-1.7,1.6,0.0],[-2.7,1.3,-0.5]],hem:[[1.5,1.62,2.95],[2.4,1.35,2.85]],coa:[[1.5,1.6,0.6],[2.45,1.25,0.35]],tri:[[-1.6,1.65,4.55],[-2.0,1.0,5.6]],agua:[[-2.0,1.65,-3.0],[-2.55,1.2,Za+0.5]],tubos:[[-1.6,1.65,4.55],[-2.0,1.0,5.6]]},
 npc:[{x:2.0,z:1.95,r:Math.PI/2,p:{uaL:-0.7,uaR:-0.75,faL:-1.0,faR:-0.95,sp:0.1,hd:0.25,mov:'R'}},{x:-2.3,z:0.98,r:-Math.PI/2,p:{uaR:-1.2,faR:-0.45,uaL:0,faL:-0.15,sp:0.02,hd:-0.05,mov:'R'}},{x:1.95,z:-2.05,r:Math.PI/2,p:{uaL:-0.85,uaR:-0.8,faL:-0.9,faR:-0.8,sp:0.32,hd:0.3,mov:'L'}},{x:-1.05,z:5.0,r:0,p:{uaL:-0.65,uaR:-0.8,faL:-1.05,faR:-0.9,sp:0.12,hd:0.28,mov:'L'}}],ini:{x:1.0,z:4.0},
 rotulos:[['BIOQUÍMICA',-2.95,2.3],['IMUNO',-2.95,-0.35],['HEMATO',2.6,2.6],['COAG.',2.6,0.35],['URO',2.6,-1.6],['TRIAGEM',-2.0,5.6],['ÁGUA',-2.3,-4.3]]};
}

/* ---------- junta as peças paradas por material (desempenho no celular) ---------- */
(function(){S.updateMatrixWorld(true);var grupos={},ordem=[];
 function chave(m){if(m.map||m.normalMap||m.emissiveMap||m.alphaMap)return 'u'+m.uuid;var c=m.color?m.color.getHexString():'',e=m.emissive?m.emissive.getHexString():'';return [m.type,c,e,m.emissiveIntensity,m.roughness,m.metalness,m.envMapIntensity,m.side,m.toneMapped,m.opacity,m.alphaTest,m.visible,m.flatShading,m.vertexColors].join('|')}
 function movel(o){while(o&&o!==S){if(o.userData&&o.userData.mover)return true;o=o.parent}return false}
 S.traverse(function(o){if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent||!o.visible||movel(o))return;var g=o.geometry;if(!g||!g.isBufferGeometry||!g.attributes.position||!g.attributes.normal||!g.attributes.uv||g.attributes.color||g.attributes.uv2)return;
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

/* ---------- minimapa ---------- */
var k=40,mc=document.createElement('canvas');mc.width=Math.round(D.mw*k);mc.height=Math.round(D.mh*k);var m=mc.getContext('2d');function px(x){return(x-D.mx0)*k}function pz(z){return(z-D.mz0)*k}
m.fillStyle='#E4E8EB';m.fillRect(0,0,mc.width,mc.height);m.fillStyle='#B9C2C9';D.col.forEach(function(b){m.fillRect(px(b.x0),pz(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});
m.fillStyle='#1C1A17';m.font='600 '+(PEQ?20:24)+'px Jost, sans-serif';m.textAlign='center';
D.rotulos.forEach(function(t){m.save();m.translate(px(t[1]),pz(t[2]));if(Math.abs(t[1])>1.7)m.rotate(t[1]<0?-Math.PI/2:Math.PI/2);m.fillText(t[0],0,8);m.restore()});
var env=new THREE.PMREMGenerator(R).fromScene(new THREE.RoomEnvironment(),0.04).texture;
D.G=S;D.mapa=mc;D.real=true;D.env=env;D.esteira=function(){};D.estadoRO=estadoRO;delete D.rotulos;
return D};
