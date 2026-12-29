/* Entrada do laboratório (Rota Padrão Ouro, 29/dez/2026): o cabide de jalecos ao lado da porta e a cena de vestir o jaleco.
   Regra da Luma: na rua, roupa de rua; o jaleco só existe do lado de dentro do laboratório. Vale para o laboratório e para a visita da assessoria.
   Usado pelo jogo (jogar/) e pela Rotina do dia (simulador/). Se um arquivo não chegar, a cena é pulada e o jogo segue. */
(function(){
'use strict';
var T=window.THREE,PED=null,DADO=null,MAT=null,MATL=null,PI=Math.PI;
/* onde fica o cabide em cada sala: x do meio, z da parede da porta e x da porta */
var LUG={P:{x:-.09,z:3.90,porta:1.42,g:[-.17,.17]},M:{x:.63,z:5,porta:1.75,g:[-.17,.17]},G:{x:-1.33,z:6.5,porta:.02,g:[-.17,.17]}};
var CQ='\n gl_FragColor.rgb = mix( gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * ( 3.0 - 2.0 * gl_FragColor.rgb ), .42 ) * vec3( 1.0, .985, .945 );';
function viva(m){m.onBeforeCompile=function(s){s.fragmentShader=s.fragmentShader.replace('#include <tonemapping_fragment>','#include <tonemapping_fragment>'+CQ)};m.customProgramCacheKey=function(){return 'rpo-viva'};return m}
function lin(c){return new T.Color(c).convertSRGBToLinear()}
function mat(c,r,x){return viva(new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:r,metalness:0,envMapIntensity:.5},x||{})))}
function num(s,Tp){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Tp(u.buffer)}
/* busca a malha e o tecido do jaleco uma vez só */
function busca(){if(PED)return PED;PED=Promise.all([fetch('/av/jaleco.json?v=1').then(function(r){if(!r.ok)throw Error('jaleco '+r.status);return r.json()}),new Promise(function(ok,no){new T.TextureLoader().load('/av/jaleco.jpg?v=1',ok,undefined,no)})]).then(function(a){
  var J=a[0],p=num(J.p,Int16Array),u=num(J.u,Uint16Array),ix=num(J.i,Uint16Array),n=J.n,P=new Float32Array(n*3),U=new Float32Array(n*2),i;for(i=0;i<n*3;i++)P[i]=p[i]*J.e;for(i=0;i<n*2;i++)U[i]=u[i]/65535;
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(ix,1));g.addGroup(0,J.l,0);g.addGroup(J.l,ix.length-J.l,1);g.computeVertexNormals();
  /* a costura entre as partes não aparece: vértices no mesmo lugar dividem a mesma direção */
  var N=g.attributes.normal,m={};for(i=0;i<n;i++){var k=[P[i*3],P[i*3+1],P[i*3+2]].map(function(v){return Math.round(v*900)}).join();(m[k]=m[k]||[]).push(i)}
  Object.keys(m).forEach(function(k){var L=m[k];if(L.length<2)return;var x=0,y=0,z=0;L.forEach(function(q){x+=N.getX(q);y+=N.getY(q);z+=N.getZ(q)});var d=Math.sqrt(x*x+y*y+z*z)||1;L.forEach(function(q){N.setXYZ(q,x/d,y/d,z/d)})});
  var t=a[1];t.encoding=T.sRGBEncoding;t.anisotropy=4;return DADO={geo:g,tex:t}});PED.catch(function(){PED=null});return PED}
function placa(){var c=document.createElement('canvas');c.width=1024;c.height=224;var g=c.getContext('2d');g.fillStyle='#C4A157';g.fillRect(0,0,1024,224);g.fillStyle='#FAF8F4';g.fillRect(12,12,1000,200);g.fillStyle='#0B0B0C';g.textAlign='center';g.textBaseline='middle';g.font='500 54px Jost, sans-serif';var L=['JALECO','SÓ DAQUI PARA DENTRO'];L.forEach(function(s,i){var e=i?7:16;g.font=(i?'400 46px':'500 62px')+' Jost, sans-serif';var w=0,k;for(k=0;k<s.length;k++)w+=g.measureText(s[k]).width+e;w-=e;var x=512-w/2,y=i?152:78;g.textAlign='left';for(k=0;k<s.length;k++){g.fillText(s[k],x,y);x+=g.measureText(s[k]).width+e}});var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
function degrade(){var c=document.createElement('canvas');c.width=128;c.height=256;var g=c.getContext('2d');for(var y=0;y<256;y++)for(var x=0;x<128;x+=2){var dx=Math.max(0,Math.abs(x-64)/64-.42)/.58,dy=Math.max(0,Math.abs(y-128)/128-.66)/.34,d=Math.min(1,Math.sqrt(dx*dx+dy*dy)),a=.34*Math.pow(1-d,1.6);g.fillStyle='rgba(58,50,40,'+a.toFixed(3)+')';g.fillRect(x,y,2,1)}return new T.CanvasTexture(c)}
/* monta o cabide na parede da sala: dois ganchos, dois jalecos e o aviso */
function cabide(M,p){var L=LUG[p];if(!M||!L||M.cabide)return M&&M.cabide;var G=new T.Group(),C={G:G,meu:null,L:L,pano:[]};C.vazio=function(on){C.semPano=!!on;C.pano.forEach(function(x){x.visible=!on})};M.cabide=C;G.position.set(L.x,0,L.z);G.rotation.y=PI;M.G.add(G);
 var mad=mat('#8F7047',.55),aco=mat('#C9CCCE',.25,{metalness:.9,envMapIntensity:1.1}),cab=mat('#9A7446',.5),som=degrade(),y0=1.80;
 var tb=new T.Mesh(new T.BoxGeometry(.56,.075,.018),mad);tb.position.set(0,y0,.010);G.add(tb);
 L.g.forEach(function(x){var gc=new T.Group();gc.position.set(x,y0,.018);G.add(gc);
  var b=new T.Mesh(new T.CylinderGeometry(.013,.013,.006,16),aco);b.rotation.x=PI/2;b.position.z=.003;gc.add(b);
  var hs=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,0,.004),new T.Vector3(0,-.004,.030),new T.Vector3(0,.004,.052),new T.Vector3(0,.026,.058)]),14,.0045,8,false),aco);gc.add(hs);
  var pt=new T.Mesh(new T.SphereGeometry(.0075,12,10),aco);pt.position.set(0,.028,.058);gc.add(pt)});
 var pl=new T.Mesh(new T.BoxGeometry(.46,.1006,.008),[mad,mad,mad,mad,viva(new T.MeshStandardMaterial({map:placa(),roughness:.6,envMapIntensity:.5})),mad]);pl.position.set(0,1.915,.005);G.add(pl);
 var poe=function(J){MAT=MAT||viva(new T.MeshStandardMaterial({map:J.tex,color:new T.Color(.80,.80,.79),roughness:.86,metalness:0,side:T.DoubleSide,envMapIntensity:.62}));
  /* a lapela é dobrada e fica colada no pano: só a face da frente aparece, com prioridade de profundidade, para nunca riscar */
  if(!MATL){MATL=viva(new T.MeshStandardMaterial({map:J.tex,color:MAT.color,roughness:.86,metalness:0,side:T.FrontSide,envMapIntensity:.62,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-8}))}
  [[L.g[1],.004,.03,1],[L.g[0],.012,-.02,1]].forEach(function(q,i){var j=new T.Group();j.position.set(q[0],y0-.045,.030+q[1]);j.rotation.y=q[2];j.scale.setScalar(q[3]);
   var m=new T.Mesh(J.geo,[MAT,MATL]);m.position.y=-.028;j.add(m);
   /* o cabide de madeira por dentro da gola */
   var hc=new T.CatmullRomCurve3([new T.Vector3(-.135,-.142,.036),new T.Vector3(-.070,-.092,.037),new T.Vector3(0,-.062,.038),new T.Vector3(.070,-.092,.037),new T.Vector3(.135,-.142,.036)]);var h=new T.Mesh(new T.TubeGeometry(hc,20,.0075,8,false),cab);j.add(h);
   var gh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,-.060,.038),new T.Vector3(0,.012,.052),new T.Vector3(.012,.044,.044),new T.Vector3(.008,.058,.026),new T.Vector3(-.006,.052,.012)]),16,.0022,6,false),aco);j.add(gh);
   var s=new T.Mesh(new T.PlaneGeometry(.60,1.12),new T.MeshBasicMaterial({map:som,transparent:true,depthWrite:false,opacity:.9}));s.position.set(q[0]+.012,y0-.50,.0025+i*.0004);G.add(s);
   G.add(j);C.pano.push(m,s);m.visible=s.visible=!C.semPano;if(i===1){C.meu=m;C.meuS=s;C.meuG=j;C.meu0=j.position.clone()}});return C};
 if(DADO){poe(DADO);C.pronto=Promise.resolve(C)}else{C.pronto=busca().then(poe);C.pronto.catch(function(){})}return C}
/* a cena de vestir o jaleco, em duas tomadas: a pessoa chega da porta, de roupa de rua, e pega o jaleco; corte; já vestida, ajeita a gola e entra.
   o = {M, p, cam, rua (avatar de roupa de rua ou null), lab (avatar de jaleco), troca(tipo), estreita (tela em pé), dur, topo (altura da cabeça na tela, de cima para baixo)} */
function sv(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function mist(a,b,k){var o={};Object.keys(a).concat(Object.keys(b)).forEach(function(n){var x=a[n]==null?PAD[n]||0:a[n],y=b[n]==null?PAD[n]||0:b[n];o[n]=x+(y-x)*k});return o}
var PAD={faL:-.14,faR:-.14},PEGA={uaR:-1.28,faR:-.52,giR:.06,uaL:-1.02,faL:-.78,giL:.06,hd:-.08,sp:.04,fec:.55},GOLA={uaR:-.20,faR:-1.80,giR:.10,uaL:-.20,faL:-1.80,giL:.10,hd:.30,sp:.03,fec:1},PUXA={uaR:-.12,faR:-1.36,giR:.12,uaL:-.12,faL:-1.36,giL:.12,hd:.22,sp:.02,fec:1};
function cena(o){var C=o.M.cabide,L=LUG[o.p],lado=L.lado||-1,xp=L.x-L.g[0],zp=L.z-.64,zb=L.z-.98,tA=o.rua&&!o.curta?1.95:0,dur=o.dur||tA+2.4,t=0,fase='',c0=new T.Vector3(),c1=new T.Vector3(),l0=new T.Vector3(),l1=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),fov=40,E=!!o.estreita,A=null,xw=xp+(E?.98:1.12)*(L.porta>L.x?1:-1),H=1.72,S={on:true},K=null;
 if(o.luz){K=new T.Group();var kd=new T.DirectionalLight(0xfff3e2,o.luz),kh=new T.HemisphereLight(0xffffff,0xe2d8c8,o.luz*.62);kd.position.set(xp+lado*1.3,2.4,L.z-3.1);kd.target.position.set(xp,1.2,L.z-.35);K.add(kd,kd.target,kh);o.M.G.add(K)}   /* no simulador, só as pessoas e o cabide recebem esta luz: a sala já vem iluminada */
 function entra(f){fase=f;if(f==='A'){A=o.troca('rua');A.amp=1;A.vs=1.32;A.fase=1.2;A.root.position.set(xw,0,zp);A.root.rotation.y=xw>xp?-PI/2:PI/2;if(C&&C.meu){C.meu.visible=true;C.meuS.visible=true;C.meuG.position.copy(C.meu0)}}
  else{A=o.troca('lab');A.amp=0;A.vs=0;A.t=2;A.root.position.set(xp,0,zb);if(C&&C.meu){C.meu.visible=false;C.meuS.visible=false;C.meuG.position.copy(C.meu0)}}
  A.root.updateMatrixWorld(true);if(A.B.Bip01_Head){A.B.Bip01_Head.getWorldPosition(v);H=Math.max(1.45,Math.min(1.95,v.y+.20))}
  if(f==='A'){c0.set(L.x+lado*(E?1.02:1.42),1.52,L.z-(E?2.02:2.22));c1.set(L.x+lado*(E?.92:1.26),1.50,L.z-(E?1.86:2.02));l0.set(E?xw-.30:xp+.22,1.32,zp+(E?.10:0));l1.set(xp+(E?.05:.02),1.32,zp+(E?.20:.14));fov=E?50:38}
  else{c0.set(xp+lado*.62,1.50,zb-(E?1.92:2.16));c1.set(xp+lado*.52,1.49,zb-(E?1.70:1.90));l0.set(xp,1.34,zb);l1.set(xp,1.34,zb);fov=E?46:36}}
 S.quadro=function(dt){if(!S.on)return true;t+=dt;var f=t<tA?'A':'B',lt,k;if(f!==fase)entra(f);
  if(f==='A'){lt=t;var dx=xp-xw,tot=Math.abs(dx),vel=1.32,d=Math.min(tot,vel*lt),anda=d<tot-.02,g0=dx<0?-PI/2:PI/2,vira=sv((lt-tot/vel+.16)/.42);A.root.position.x=xw+(dx<0?-d:d);A.root.rotation.y=g0*(1-vira);
   k=sv((lt-tot/vel-.06)/.62);A.passo(dt,anda?vel:0,k>0?mist({},PEGA,k):null);if(C&&C.meuG){var pu=sv((lt-tA+.34)/.42);C.meuG.position.set(C.meu0.x,C.meu0.y+.045*pu,C.meu0.z+.085*pu)}k=E?Math.min(1,lt/1.15):sv(lt/tA);k=sv(k)}
  else{lt=t-tA;var rs=dur-tA,g=Math.atan2(c1.x-xp,c1.z-zb),s1=sv((lt-.25)/.75),s2=sv((lt-1.15)/.55),sai=Math.max(0,lt-(rs-.62)),va=sai>0?1.25*sv(sai/.35):0;A.root.rotation.y=g*.9;
   A.passo(dt,va,mist(mist(GOLA,PUXA,s1),{},s2));if(va){A.root.position.x+=Math.sin(A.root.rotation.y)*va*dt;A.root.position.z+=Math.cos(A.root.rotation.y)*va*dt}k=sv(lt/rs)}
  v.copy(c0).lerp(c1,k);w.copy(l0).lerp(l1,k);o.cam.position.copy(v);if(Math.abs(o.cam.fov-fov)>.01){o.cam.fov=fov;o.cam.updateProjectionMatrix()}
  /* o texto ocupa a parte de baixo: a cabeça fica sempre na mesma altura da tela, logo abaixo da faixa de cima */
  var dx1=w.x-v.x,dz1=w.z-v.z,D=Math.sqrt(dx1*dx1+dz1*dz1)||1,tf=Math.tan(fov*PI/360),al=Math.atan((H-v.y)/D)-Math.atan((1-2*(o.topo||.18))*tf);w.y=v.y+Math.tan(al)*D;o.cam.lookAt(w);
  A.root.updateMatrixWorld(true);if(t>=dur){S.fim();return true}return false};
 S.fim=function(){if(!S.on)return;S.on=false;if(K&&K.parent)K.parent.remove(K);if(fase!=='B'){A=o.troca('lab')}if(C&&C.meu){C.meu.visible=false;C.meuS.visible=false;C.meuG.position.copy(C.meu0)}};S.dur=dur;return S}
window.JALECO={LUG:LUG,cabide:cabide,busca:busca,cena:cena};
})();
