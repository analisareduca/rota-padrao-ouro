/* Avatares realistas (biblioteca Microsoft Rocketbox, licença MIT, convertidos para JSON) com pose e andar por ossos */
(function(){
'use strict';
var T=window.THREE,IDQ=new T.Quaternion(),VX=new T.Vector3(1,0,0),VY=new T.Vector3(0,1,0),VZ=new T.Vector3(0,0,1);
function qx(a){return new T.Quaternion().setFromAxisAngle(VX,a)}function qy(a){return new T.Quaternion().setFromAxisAngle(VY,a)}function qz(a){return new T.Quaternion().setFromAxisAngle(VZ,a)}
var PREF={Medical_Female_02:'f153',Medical_Female_01:'f152',Medical_Male_01:'m152',Medical_Male_03:'m153',Business_Female_01:'f014',Business_Female_04:'f020',Business_Male_05:'m016',Business_Male_06:'m025'};
var BRACO=0.88,cache={};
function monta(o,id){
 var root=new T.Group(),inner=new T.Group();root.add(inner);o.scale.setScalar(0.01);inner.add(o);o.updateMatrixWorld(true);
 var inv=new T.Quaternion();o.getWorldQuaternion(inv);inv.invert();var B={},restM={},ordem=[];
 o.traverse(function(c){if(c.isBone){B[c.name]=c;var q=new T.Quaternion();c.getWorldQuaternion(q);restM[c.name]=inv.clone().multiply(q);ordem.push(c)}});
 var bip=B.Bip01,bipY=bip.position.y,A={id:id,root:root,B:B,fase:0,amp:0,dedo:.24},DED={};ordem.forEach(function(b){if(/Finger[1-4]/.test(b.name))DED[b.name]=1});   /* mãos relaxadas: dedos levemente dobrados; p.fec fecha a mão */
 root.userData.av=A;
 A.aplica=function(R,Ab){var acc={},fin={};ordem.forEach(function(b){var pa=b.parent&&b.parent.isBone?b.parent.name:null,Rb=R[b.name]||IDQ,Rp=pa?acc[pa]:IDQ;acc[b.name]=Ab&&Ab[b.name]?Ab[b.name].clone():Rb.clone().multiply(Rp);fin[b.name]=acc[b.name].clone().multiply(restM[b.name]);b.quaternion.copy(pa?fin[pa].clone().invert().multiply(fin[b.name]):fin[b.name]);var gq=A.garra&&A.garra[b.name];if(gq){b.quaternion.copy(restM[pa]).invert().multiply(restM[b.name]).multiply(gq);fin[b.name]=fin[pa].clone().multiply(b.quaternion)}else if(DED[b.name]&&A.dedo){b.quaternion.multiply(qz(A.dedo));fin[b.name]=fin[pa].clone().multiply(b.quaternion)}})};
 /* pernas (29/dez/2026): em pé, o peso fica numa perna e a outra relaxa; andando, o calcanhar chega primeiro, a sola assenta e a ponta empurra.
    O pé é posto no chão e o joelho se dobra para alcançá-lo: a sola nunca afunda nem flutua */
 var PQ={},V=function(x,y,z){return new T.Vector3(x,y,z)},bipX=bip.position.x,bipZ=bip.position.z,MU=/_F/.test(id),sem=0;String(id).slice(4).split('').forEach(function(c){sem=(sem*31+c.charCodeAt(0))%997});
 function osso(n){return B[n].getWorldPosition(V())}
 ['L','R'].forEach(function(s){var h=osso('Bip01_'+s+'_Thigh'),k=osso('Bip01_'+s+'_Calf'),a=osso('Bip01_'+s+'_Foot'),d=B['Bip01_'+s+'_Toe0']?osso('Bip01_'+s+'_Toe0'):a.clone().add(V(0,-.1,.13));PQ[s]={h:h,u:k.clone().sub(h),v:a.clone().sub(k),lu:k.distanceTo(h),lv:a.distanceTo(k),g:Math.atan2(d.x-a.x,d.z-a.z),alt:a.y,bola:Math.hypot(d.x-a.x,d.z-a.z)}});
 var P0=osso('Bip01_Pelvis');
 function base(u,f){var y=u.clone().normalize().negate(),z=f.clone().addScaledVector(y,-f.dot(y)).normalize(),x=V().crossVectors(y,z);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
 /* leva o tornozelo da perna s ao ponto alvo, com o joelho para a frente; g é o giro do pé para fora e fi, a inclinação da sola */
 function perna(s,pel,Rp,alvo,g,fi,fd,Ab){var q=PQ[s],h=q.h.clone().sub(P0).applyQuaternion(Rp).add(pel),d=alvo.clone().sub(h),L=q.lu+q.lv,m=Math.min(d.length(),L*.9995),fr=V(Math.sin(g*.6),0,Math.cos(g*.6));d.setLength(m);
  var a=(q.lu*q.lu-q.lv*q.lv+m*m)/(2*m),al=Math.sqrt(Math.max(0,q.lu*q.lu-a*a)),un=d.clone().normalize(),n=fr.clone().addScaledVector(un,-fr.dot(un)).normalize(),k=un.clone().multiplyScalar(a).addScaledVector(n,al),c=d.clone().sub(k),f0=V(Math.sin(q.g*.6),0,Math.cos(q.g*.6));
  Ab['Bip01_'+s+'_Thigh']=base(k,fr).multiply(base(q.u,f0).invert());Ab['Bip01_'+s+'_Calf']=base(c,fr).multiply(base(q.v,f0).invert());
  Ab['Bip01_'+s+'_Foot']=qy(g).multiply(qx(-fi)).multiply(qy(-q.g));Ab['Bip01_'+s+'_Toe0']=qy(g).multiply(qx(-fd)).multiply(qy(-q.g));return Math.acos(Math.max(-1,Math.min(1,(q.lu*q.lu+q.lv*q.lv-m*m)/(2*q.lu*q.lv))))}
 function poeQuadril(p){bip.position.set(bipX+(p.x-P0.x)*100,bipY+(p.y-P0.y)*100,bipZ+(p.z-P0.z)*100)}
 /* em pé */
 A.emPe=function(t,vivo){var w=Math.tanh(3.4*Math.sin(t*.19*vivo+1.25+(sem%7)*.9)),lado=sem%2?1:-1,x0=MU?.076:.094,Rp=qy(-.05*w).multiply(qz(.05*w)),pel=V(.026*w+vivo*.003*Math.sin(t*.8),P0.y,-.004+vivo*.004*Math.sin(t*.57+1)),al={};
  ['L','R'].forEach(function(s){var sg=s==='L'?1:-1,fr=sg===lado;al[s]=V(sg*x0,PQ[s].alt,fr?.012:-.046)});
  ['L','R'].forEach(function(s){var sg=s==='L'?1:-1,fr=sg===lado;al[s]=[al[s],sg*(fr?.24:.15),0,0]});return {p:pel,w:w,Rp:Rp,al:al}};
 /* andando: c é a fração da passada (0 = o calcanhar toca o chão) */
 var ST=.58,KP=(PQ.L.lu+PQ.L.lv)/.826;function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function pe(c,a,q){var FR=.482*a*KP,TR=.8065*a*KP,bo=q.bola,al=q.alt,z,y,fi;
  function noChao(u){var zb=FR-TR*u;if(u<.15){fi=.416*a*(1-ease(u/.15));return [zb-bo-.055+.055*Math.cos(fi)-al*Math.sin(fi),al*Math.cos(fi)+.055*Math.sin(fi),fi,fi]}
   fi=-.726*a*Math.pow(Math.max(0,(u-.585)/.415),2.6);return [zb-(bo*Math.cos(fi)+al*Math.sin(fi)),al*Math.cos(fi)-bo*Math.sin(fi),fi,0]}
  if(c<ST)return noChao(c/ST);
  var v=(c-ST)/(1-ST),A0=noChao(1),A1=noChao(0),vel=-TR/ST*(1-ST)*.35,w=1-v;
  z=(1+2*v)*w*w*A0[0]+v*w*w*vel+v*v*(3-2*v)*A1[0]-v*v*w*vel;fi=A0[2]*(1-ease(v/.776))+A1[2]*ease((v-.3)/.7*1.05);
  y=A0[1]+(A1[1]-A0[1])*ease(v)+.0932*KP*(.35+.65*a)*Math.sin(Math.PI*Math.pow(v,.62))*w;
  return [z,Math.max(y,Math.max(al*Math.cos(fi)-bo*Math.sin(fi),al*Math.cos(fi)+.055*Math.sin(fi))+.014*Math.sin(Math.PI*v)),fi,fi<0?fi*ease(v/.55)*.8:fi]}
 A.passada=function(f,a,R){var cL=((f/(2*Math.PI))%1+1)%1,cR=(cL+.5)%1,m=Math.cos(2*Math.PI*(cL-.31)),g=Math.cos(2*Math.PI*cL),yaw=-.11*a*g,Rp=qy(yaw).multiply(qz(.045*a*m)),pel=V(.020*a*m,P0.y-.0195*a*KP*(1-Math.cos(4*Math.PI*(cL-.265))),0),x0=(MU?.068:.080),al={};
  [['L',cL,1],['R',cR,-1]].forEach(function(s){var k=pe(s[1],a,PQ[s[0]]);al[s[0]]=[V(s[2]*x0,k[1],k[0]),s[2]*.10,k[2],k[3]]});
  /* braços e ombros contra as pernas */
  R.Bip01_Spine1=qx(.045*a).multiply(qz(-.05*a*m)).multiply(qy(-yaw*1.55));R.Bip01_Head=qx(-.035*a).multiply(qy(yaw*.5));
  [['L',cL,1],['R',cR,-1]].forEach(function(s){var b=Math.cos(2*Math.PI*(s[1]-.04));R['Bip01_'+s[0]+'_UpperArm']=qx(.24*b*a+.02).multiply(qz(-s[2]*(BRACO-.05*a)));R['Bip01_'+s[0]+'_Forearm']=qx(-(.16+.10*Math.max(0,-b)*a));R['Bip01_'+s[0]+'_Hand']=qy(-s[2]*.5)});return {p:pel,Rp:Rp,al:al}};
 /* dobra as pernas até os alvos: a sola nunca passa do chão */
 function sola(q,fi){var c=q.alt*Math.cos(fi),n=Math.sin(fi);return Math.max(c-q.bola*n,c+.055*n)}
 function poe(E,R,fo,fk){var Ab={};A.jo={};R.Bip01_Pelvis=E.Rp;['L','R'].forEach(function(s){var a=E.al[s],q=PQ[s],h=q.h.clone().sub(P0).applyQuaternion(E.Rp),L=(q.lu+q.lv)*.9985,dx=a[0].x-h.x-E.p.x,dz=a[0].z-h.z-E.p.z;a[0].y=Math.max(a[0].y,sola(q,a[2]));E.p.y=Math.min(E.p.y,a[0].y+Math.sqrt(Math.max(0,L*L-dx*dx-dz*dz))-h.y)});
  ['L','R'].forEach(function(s){var a=E.al[s];A.jo[s]=perna(s,E.p,E.Rp,a[0],a[1],a[2],a[3],Ab)});poeQuadril(E.p);if(A.tel)A.tel.visible=false;if(A.luva)A.luva.value=fo?1:0;if(fo)atende(fo,R,Ab,fk==null?1:fk);else A.aplica(R,Ab)}
 A.anda=function(f,amp){var R={};poe(A.passada(f,amp==null?1:amp,R),R)};
 A.pose=function(p,t){p=p||{};t=t||0;var R={},b=Math.sin(t*1.7),vv=p.vivo===0?0:1,ly=vv*(0.07*Math.sin(t*0.31)+0.035*Math.sin(t*0.83+1.1)),ln=vv*0.025*Math.sin(t*0.47+0.4);[['L',1],['R',-1]].forEach(function(s){var ua=(p['ua'+s[0]]||0)+(p.mov===s[0]?0.08*Math.sin(t*2.3):0)+vv*0.02*Math.sin(t*0.9+s[1]);R['Bip01_'+s[0]+'_UpperArm']=qx(ua).multiply(qz(-s[1]*(BRACO+(p['ab'+s[0]]||0))));R['Bip01_'+s[0]+'_Forearm']=qy(-s[1]*(p['gi'+s[0]]||0)).multiply(qx((p['fa'+s[0]]==null?-0.14:p['fa'+s[0]])+(p.mov===s[0]?0.06*Math.sin(t*2.9+0.5):0)));R['Bip01_'+s[0]+'_Hand']=qy(-s[1]*0.5)});
  var E=A.emPe(t,vv);R.Bip01_Spine1=qx((p.sp||0)+0.012*b).multiply(qz(vv*0.012*Math.sin(t*0.4)-.085*E.w)).multiply(qy(.05*E.w));R.Bip01_Head=qx((p.hd||0)+ln).multiply(qy((p.hy||0)+ly)).multiply(qz(.03*E.w-(p.fone?(p.fone==='L'?1:-1)*FN.cab*(p.fk==null?1:p.fk):0)));A.dedo=.24+.62*(p.fec||0);if(p.so)return {R:R,E:E};poe(E,R,p.fone,p.fk)};
 /* ao telefone (Luma, 29/dez/2026): o aparelho encosta na orelha e aponta para a boca; a palma fica virada para o rosto, os dedos dão a volta pela frente do aparelho e o polegar apoia atrás.
    p.fone: 'L' ou 'R' (mão que atende). O braço é resolvido a partir da orelha de cada pessoa */
 var MAO={},ORE=null;['L','R'].forEach(function(s){var k='Bip01_'+s+'_',S0=osso(k+'UpperArm'),E0=osso(k+'Forearm'),W0=osso(k+'Hand'),f=osso(k+'Finger2').sub(W0),a=osso(k+'Finger1').sub(osso(k+'Finger4')),du=E0.clone().sub(S0),df=W0.clone().sub(E0);MAO[s]={lu:du.length(),lf:df.length(),du:du.normalize(),df:df.normalize(),h:V().crossVectors(du,df).normalize(),f:f.normalize(),a:a.normalize()}});
 function eixos(y,z){var a=y.clone().normalize(),b=z.clone().addScaledVector(a,-z.dot(a)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(a,b,V().crossVectors(a,b)))}
 function leva(y1,z1,y0,z0){return eixos(y1,z1).multiply(eixos(y0,z0).invert())}
 /* orelha em relação ao osso da cabeça; FORA: quanto o aparelho se afasta em cada pessoa [direita, esquerda], medido para não entrar no rosto nem no cabelo */
 var FORA={ASS_F01:[.014,.012],ASS_F03:[.005,.008],ASS_F08:[.014,.012],ASS_F15:[.021,.041],LAB_F01:[.002,-.001],LAB_F03:[-.004,-.006],LAB_F08:[-.004,-.006],LAB_F15:[-.004,-.006],ASS_M01:[.007,.008],LAB_M01:[.007,.008],ASS_M16:[.003,.003],LAB_M16:[.003,.003],Business_Female_01:[.013,.004],Business_Male_06:[.005,.005]};
 function orelhas(){if(ORE)return ORE;var o=FORA[id]||[0,0],x=MU?.087:.091,y=MU?.085:.096,z=MU?-.006:-.008;return ORE={L:V(x+o[1],y,z),R:V(-x-o[0],y,z)}}
 /* mão real (Luma, 29/dez/2026): o aparelho fica na metade de baixo, preso entre o polegar, atrás, e os dedos, que dão a volta pela frente; o indicador apoia nas costas e sobra um vão na palma.
    Os ângulos de cada dedo foram calculados com a malha da mão: a pele encosta no aparelho e nunca entra nele */
 var FN={ang:.52,lat:.17,tras:.80,sobe:-.058,baixo:.030,recuo:0,palma:.046,pulso:MU?.0939:.0956,folga:.006,polo:[.9,-1.4,-.2],cab:.07,
  dedos:MU?[[.029,.387,.241],[.057,.378,.281],[.038,.756,.470],[.069,.578,.370]]:[[.016,.267,.223],[.006,.256,.336],[-.004,.476,.423],[.011,.465,.321]],
  junta:MU?[-.150,-.110,-.116,-.001]:[-.230,-.200,-.084,0],pol:MU?[[.007,.089,.006],[0,0,-.073],[0,0,-.019]]:[[.001,.130,.009],[0,0,-.003],[0,0,.001]]};A.FN=FN;
 function aparelho(){if(A.tel)return A.tel;var g=new T.Group(),m=new T.MeshStandardMaterial({color:0x1b1917,roughness:.5,metalness:0,envMapIntensity:.5}),L=.0725,H=.150,r=.010,f=new T.Shape();f.moveTo(-L/2+r,-H/2);f.lineTo(L/2-r,-H/2);f.quadraticCurveTo(L/2,-H/2,L/2,-H/2+r);f.lineTo(L/2,H/2-r);f.quadraticCurveTo(L/2,H/2,L/2-r,H/2);f.lineTo(-L/2+r,H/2);f.quadraticCurveTo(-L/2,H/2,-L/2,H/2-r);f.lineTo(-L/2,-H/2+r);f.quadraticCurveTo(-L/2,-H/2,-L/2+r,-H/2);
  var c=new T.Mesh(new T.ExtrudeGeometry(f,{depth:.006,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelSegments:2,curveSegments:6}),m);c.position.z=-.003;c.castShadow=true;g.add(c);g.visible=false;root.add(g);return A.tel=g}
 function atende(s,R,Ab,kk){var sg=s==='L'?1:-1,k='Bip01_'+s+'_',M=MAO[s],hw=new T.Quaternion(),rq=new T.Quaternion(),o=orelhas()[s].clone();A.aplica(R,Ab);root.updateMatrixWorld(true);root.getWorldQuaternion(rq);rq.invert();
  var JT=['UpperArm','Forearm','Hand'],solto={};if(kk<1)JT.forEach(function(j){var bq=new T.Quaternion();B[k+j].getWorldQuaternion(bq);solto[j]=rq.clone().multiply(bq).multiply(restM[k+j].clone().invert())});
  /* giro da cabeça em relação ao repouso */
  B.Bip01_Head.getWorldQuaternion(hw);var gc=rq.clone().multiply(hw).multiply(restM.Bip01_Head.clone().invert()),loc=function(b){return root.worldToLocal(B[b].getWorldPosition(V()))},cab=loc('Bip01_Head'),e=o.applyQuaternion(gc).add(cab),S0=loc(k+'UpperArm'),dir=function(x,y,z){return V(x,y,z).applyQuaternion(gc).normalize()};
  var u=dir(sg*FN.lat,Math.cos(FN.tras),-Math.sin(FN.tras)),n=dir(-sg,0,0);n.addScaledVector(u,-n.dot(u)).normalize();var fr=V().crossVectors(u,n).multiplyScalar(sg).normalize();   /* fr: para a frente, no plano do aparelho */
  if(fr.dot(dir(0,0,1))<0)fr.negate();
  var c=e.clone().addScaledVector(n,-FN.folga).addScaledVector(u,FN.sobe),f=u.clone().multiplyScalar(Math.cos(FN.ang)).addScaledVector(fr,Math.sin(FN.ang)).normalize(),pc=c.clone().addScaledVector(n,-FN.palma).addScaledVector(u,-FN.baixo).addScaledVector(fr,-FN.recuo),W=pc.clone().addScaledVector(f,-FN.pulso);
  var d=W.clone().sub(S0),D=Math.min(d.length(),(M.lu+M.lf)*.995),dh=d.clone().normalize(),x=(M.lu*M.lu-M.lf*M.lf+D*D)/(2*D),hh=Math.sqrt(Math.max(0,M.lu*M.lu-x*x)),pl=V(sg*FN.polo[0],FN.polo[1],FN.polo[2]);pl.addScaledVector(dh,-pl.dot(dh)).normalize();
  var El=S0.clone().addScaledVector(dh,x).addScaledVector(pl,hh),du=El.clone().sub(S0).normalize(),df=W.clone().sub(El).normalize(),h=V().crossVectors(du,df).normalize(),QU=leva(du,h,M.du,M.h),QF=leva(df,h,M.df,M.h),a=sg>0?V().crossVectors(n,f):V().crossVectors(f,n),QH=leva(f,a,M.f,M.a);
  var qr=QH.clone().multiply(QF.clone().invert()),tw=2*Math.atan2(qr.x*df.x+qr.y*df.y+qr.z*df.z,qr.w);if(tw>Math.PI)tw-=2*Math.PI;if(tw<-Math.PI)tw+=2*Math.PI;A.torc=tw;QF=new T.Quaternion().setFromAxisAngle(df,tw*.6).multiply(QF);
  Ab[k+'UpperArm']=QU;Ab[k+'Forearm']=QF;Ab[k+'Hand']=QH;
  A.garra={};for(var i=1;i<5;i++)['','1','2'].forEach(function(j,q){var z=qz(FN.dedos[i-1][q]);A.garra[k+'Finger'+i+j]=q?z:qy(sg*FN.junta[i-1]).multiply(z)});['','1','2'].forEach(function(j,q){var z=FN.pol[q];A.garra[k+'Finger0'+j]=qx(-sg*z[0]).multiply(qy(-sg*z[1])).multiply(qz(z[2]))});
  var g=aparelho();g.visible=true;g.position.copy(c);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(fr,u,V().crossVectors(fr,u)));
  /* levando o aparelho à orelha (kk de 0 a 1): o braço sobe, e o aparelho acompanha a mão */
  if(kk<1){JT.forEach(function(j){Ab[k+j]=solto[j].slerp(Ab[k+j],kk)});A.aplica(R,Ab);root.updateMatrixWorld(true);var iq=QH.clone().invert(),dq=Ab[k+'Hand'],hp=loc(k+'Hand');g.position.copy(c.clone().sub(W).applyQuaternion(iq).applyQuaternion(dq).add(hp));g.quaternion.premultiply(iq).premultiply(dq)}else A.aplica(R,Ab);A.garra=null}
 /* andar contínuo pela velocidade (m/s): a passada cresce com a velocidade, e a troca entre parado e andando é suave */
 function mistura(X,Y,k){var o={};Object.keys(X).concat(Object.keys(Y)).forEach(function(n){if(!o[n])o[n]=(X[n]||IDQ).clone().slerp(Y[n]||IDQ,k)});return o}
 A.passo=function(dt,vel,p0){var alvo=Math.min(1,vel/.8);A.amp+=(alvo-A.amp)*Math.min(1,dt*7);A.vs=(A.vs||0)+(vel-(A.vs||0))*Math.min(1,dt*7);A.t=(A.t||0)+dt;
  if(A.amp<.03){A.cad=0;A.fase=0;A.pose(p0||{},A.t);return}
  var a=Math.max(.35,Math.min(1,.33+.395*A.vs)),k=ease(A.amp);A.cad=Math.max(.55,A.vs/(1.53*KP*a));A.fase+=dt*A.cad*2*Math.PI;
  var R={},E=A.passada(A.fase,a,R);A.dedo=.30;if(k<.995){var e=A.pose(p0?Object.assign({},p0,{so:1}):{so:1},A.t),F=e.E,al={};R=mistura(e.R,R,k);
   ['L','R'].forEach(function(s){var x=F.al[s],y=E.al[s];al[s]=[x[0].clone().lerp(y[0],k),x[1]+(y[1]-x[1])*k,x[2]+(y[2]-x[2])*k,x[3]+(y[3]-x[3])*k]});E={p:F.p.clone().lerp(E.p,k),Rp:F.Rp.clone().slerp(E.Rp,k),al:al}}poe(E,R)};
 /* silhueta escura, sem rosto: os vilões da abertura são sombras do que qualquer pessoa pode virar */
 A.sombra=function(on){root.traverse(function(n){if(!n.isMesh)return;var u=n.userData;
  if(on){if(u.matOrig)return;u.matOrig=n.material;u.visOrig=n.visible;if(u.segunda){n.visible=false;return}
   var arr=(Array.isArray(n.material)?n.material:[n.material]).map(function(m){if(!m.visible)return m;var x=new T.MeshBasicMaterial({color:0x07050d,skinning:true});if(m.alphaTest){x.map=m.map;x.alphaTest=.5;x.side=T.DoubleSide}return x});
   n.material=Array.isArray(n.material)?arr:arr[0]}
  else if(u.matOrig){n.material=u.matOrig;n.visible=u.visOrig;delete u.matOrig}})};
 A.pose({},0);
 return A}
/* lê o avatar convertido para JSON (malha com ossos, já indexada) */
function d64(s,Tp){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return Tp?new Tp(u.buffer):u}
function reconstroi(J){var G=J.geo,geo=new T.BufferGeometry(),mi=J.mesh.node;
 geo.setAttribute('position',new T.BufferAttribute(d64(G.pos,Float32Array),3));
 geo.setAttribute('normal',new T.BufferAttribute(d64(G.nor,Int8Array),3,true));
 geo.setAttribute('uv',G.uvq?new T.BufferAttribute(d64(G.uv,Uint16Array),2,true):new T.BufferAttribute(d64(G.uv,Float32Array),2));
 geo.setAttribute('skinIndex',new T.BufferAttribute(d64(G.si),4));
 geo.setAttribute('skinWeight',new T.BufferAttribute(d64(G.sw),4,true));
 geo.setIndex(new T.BufferAttribute(d64(G.ind,G.i32?Uint32Array:Uint16Array),1));
 G.groups.forEach(function(g){geo.addGroup(g[0],g[1],g[2])});
 var objs=J.nodes.map(function(n,i){return i===mi?new T.SkinnedMesh(geo,[]):(n.t==='b'?new T.Bone():new T.Group())});
 J.nodes.forEach(function(n,i){var x=objs[i];x.name=n.n;x.position.fromArray(n.pos);x.quaternion.fromArray(n.q);x.scale.fromArray(n.s);if(n.p>=0)objs[n.p].add(x)});
 objs[0].updateMatrixWorld(true);
 var bones=J.mesh.bones.map(function(k){return objs[k]}),ia=d64(J.mesh.inv,Float32Array),inv=bones.map(function(b,k){return new T.Matrix4().fromArray(ia,k*16)}),me=objs[mi];
 me.bindMode=J.mesh.bindMode||'attached';me.bind(new T.Skeleton(bones,inv),new T.Matrix4().fromArray(J.mesh.bind));
 return {o:objs[0],me:me,mats:J.mats}}
/* cabelo sem falhas (Luma, 29/dez/2026): as mechas recebem a luz como um volume só e perdem o brilho branco, que parecia buraco; o cabelo pintado na cabeça também perde o brilho. A pele do rosto fica como era */
var LFR='#include <lights_physical_fragment>';
function mecha(m){m.onBeforeCompile=function(s){s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);geometryNormal=normal;').replace(LFR,LFR+'\nmaterial.specularColor*=.15;material.specularRoughness=max(material.specularRoughness,.8);')};m.customProgramCacheKey=function(){return 'rpo-mecha'}}
function couro(m){m.onBeforeCompile=function(s){s.vertexShader='attribute float cab;varying float vCab;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCab=cab;');s.fragmentShader='varying float vCab;\n'+s.fragmentShader.replace(LFR,LFR+'\nmaterial.specularColor*=mix(1.,.15,vCab);material.specularRoughness=mix(material.specularRoughness,max(material.specularRoughness,.8),vCab);')};m.customProgramCacheKey=function(){return 'rpo-couro'}}
function penteia(me,tipos,M){var g=me.geometry,B=me.skeleton.bones,P=g.attributes.position,N=g.attributes.normal,S=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,n=P.count,olho={},ey=0,ez=0,k=0,i,j;
 B.forEach(function(b,q){if(/_[LR]Eye$/.test(b.name))olho[q]=1});
 for(i=0;i<n;i++){var b=0,mx=-1;for(j=0;j<4;j++)if(W[i*4+j]>mx){mx=W[i*4+j];b=S[i*4+j]}if(olho[b]){ey+=P.getY(i);ez+=P.getZ(i);k++}}
 if(!k||!g.index)return;ey/=k;ez/=k;
 /* cab: 1 no cabelo pintado, 0 na pele. A divisa passa pela testa, por cima da orelha e pela nuca */
 var c=new Float32Array(n);for(i=0;i<n;i++){var s=(P.getZ(i)-ez-5.2-.72*(ey-P.getY(i))+.7)/1.4;s=Math.max(0,Math.min(1,s));c[i]=s*s*(3-2*s)}g.setAttribute('cab',new T.BufferAttribute(c,1));
 var feito=new Uint8Array(n),v=new T.Vector3(),q=new T.Vector3();g.groups.forEach(function(gr){if(tipos[gr.materialIndex]!=='opacity')return;for(j=gr.start;j<gr.start+gr.count;j++){i=g.index.getX(j);if(feito[i])continue;feito[i]=1;
  v.set(P.getX(i),P.getY(i)-(ey+8.5),Math.max(0,P.getZ(i)-ez-1.5)*1.05).normalize();q.set(N.getX(i),N.getY(i),N.getZ(i)).normalize();if(q.dot(v)<0)q.negate();q.lerp(v,.85).normalize();N.setXYZ(i,q.x*127,q.y*127,q.z*127)}});N.needsUpdate=true;
 if(M.opacity)mecha(M.opacity);if(M.head)couro(M.head)}
/* a base do pescoço passava por fora da camiseta e deixava dentes no decote: recua um pouco, para dentro da gola */
function decote(me,tipos){var g=me.geometry,P=g.attributes.position,ix=g.index,feito=new Uint8Array(P.count);g.groups.forEach(function(gr){if(tipos[gr.materialIndex]!=='head')return;for(var j=gr.start;j<gr.start+gr.count;j++){var i=ix.getX(j);if(feito[i])continue;feito[i]=1;var k=Math.max(0,Math.min(1,(151.5-P.getZ(i))/3.5));if(k){k=1-.13*k*k*(3-2*k);P.setXY(i,P.getX(i)*k,P.getY(i)*k)}}});P.needsUpdate=true}
/* sem luva ao telefone (biossegurança): quem é do laboratório tira a luva para atender. O azul da mão vira a pele da pessoa, e o do punho vira a manga do jaleco */
var PELE={F01:0xc7977c,F03:0x925d42,F08:0xc3957a,F15:0xbe8d72,M01:0xb2846a,M16:0xcb987a,M26:0x916043,M32:0xc78b6e};
function luvas(me,M,id){var k=String(id).slice(4);if(!/^LAB_/.test(id)||!PELE[k]||!M.body)return null;var g=me.geometry,b=me.skeleton.bones,S=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,ix=g.index.array,n=g.attributes.position.count,c=new Float32Array(n),de=new Float32Array(n),pai=new Int32Array(n),mao={},i,j,tp=b.map(function(x){return /_(Hand|Finger)/.test(x.name)?1:/_Forearm$/.test(x.name)?.5:0}),td=b.map(function(x){return /_Finger/.test(x.name)?1:0});
 for(i=0;i<n;i++){var s=0,w=0,d=0;for(j=0;j<4;j++){s+=W[i*4+j]*tp[S[i*4+j]];d+=W[i*4+j]*td[S[i*4+j]];w+=W[i*4+j]}c[i]=w?s/w:0;de[i]=w?d/w:0;pai[i]=i}
 /* a mão é a peça da malha que chega aos dedos; o que sobra ali é o punho da luva, que vira a barra da manga. A divisa cai na costura da malha, sem mancha */
 function raiz(x){while(pai[x]!==x)x=pai[x]=pai[pai[x]];return x}
 for(i=0;i<ix.length;i+=3){var r=raiz(ix[i]);pai[raiz(ix[i+1])]=r;pai[raiz(ix[i+2])]=r}
 for(i=0;i<n;i++)if(de[i]>.8)mao[raiz(i)]=1;for(i=0;i<n;i++)if(c[i]>0)c[i]=mao[raiz(i)]?1:Math.min(c[i],.5);
 g.setAttribute('mao',new T.BufferAttribute(c,1));
 var u={value:0},pl={value:new T.Color(PELE[k]).convertSRGBToLinear().multiplyScalar(1.28)};M.body.onBeforeCompile=function(s){s.uniforms.uSem=u;s.uniforms.uPele=pl;s.vertexShader='attribute float mao;varying float vMao;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMao=mao;');s.fragmentShader='uniform float uSem;uniform vec3 uPele;varying float vMao;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uSem>.5){float df=diffuseColor.b-diffuseColor.r,lz=clamp(dot(diffuseColor.rgb,vec3(.3,.59,.11))/.267,.55,1.3);if(vMao>.75)diffuseColor.rgb=mix(diffuseColor.rgb,uPele*lz,smoothstep(.05,.2,df));else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.555,.54)*(.8+.2*lz),smoothstep(.03,.09,abs(df))*smoothstep(.2,.4,vMao));}')};M.body.customProgramCacheKey=function(){return 'rpo-luva'};return u}
function carrega(id,base,cb){var c=cache[id];if(c){if(c.A||c.erro)cb(c.A||null);else c.cbs.push(cb);return}
 c=cache[id]={cbs:[cb],A:null};var plano=!!window.AV_PLANO,pref=PREF[id],dir=plano?base+id+'__':base+id+'/',man=new T.LoadingManager(),tl=new T.TextureLoader(man),pronto=null;   /* no site, os arquivos de cada avatar ficam numa pasta só: av/ASS_F01__head.jpg */
 function fim(A){var l=c.cbs;c.cbs=[];l.forEach(function(f){f(A)})}
 function falha(e){c.erro=e||true;fim(null)}
 /* 9/dez/2026: em celular com pouca memória, os colegas (não o avatar de quem joga) usam a textura com metade do lado: 4x menos memória, sem diferença visível no tamanho em que aparecem */
 var menor=!!(window.AV_MENOR&&window.AV_MENOR(id));
 function encolhe(t){var im=t.image;if(!im||!(im.width>512))return;try{var c=document.createElement('canvas');c.width=Math.round(im.width/2);c.height=Math.round(im.height/2);c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}catch(e){}}
 function tx(f,srgb){var t=tl.load(f,menor?encolhe:undefined);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
 man.onLoad=function(){if(pronto)pronto()};
 new T.FileLoader().setResponseType('json').load(plano?base+id+'.json':dir+id+'.json',function(J){try{
  var r=reconstroi(J),M={},X=J.tex||{};function arq(k,padrao){return X[k]?base+(plano?X[k].replace('/','__'):X[k]):dir+pref+padrao}
  function mat(k){if(M[k])return M[k];var m;
   if(k==='hide'){m=new T.MeshStandardMaterial({skinning:true});m.visible=false}
   else if(k==='opacity')m=new T.MeshStandardMaterial({map:tx(arq('opac','_opacity_color.webp'),true),alphaTest:0.5,side:T.DoubleSide,roughness:.55,skinning:true,envMapIntensity:.3});
   else if(k==='head')m=new T.MeshStandardMaterial({map:tx(arq('head','_head_color.jpg'),true),normalMap:tx(arq('headN','_head_normal.jpg')),roughness:.52,skinning:true,envMapIntensity:.35});
   else m=new T.MeshStandardMaterial({map:tx(arq('body','_body_color.jpg'),true),normalMap:tx(arq('bodyN','_body_normal.jpg')),roughness:.72,skinning:true,envMapIntensity:.3,side:T.DoubleSide,shadowSide:T.BackSide});   /* os dois lados: o vão entre o pescoço e a gola mostra o avesso da roupa, e não o fundo */
   return M[k]=m}
  r.me.material=r.mats.map(mat);try{penteia(r.me,r.mats,M)}catch(e){}if(/^LAB_M/.test(id))try{decote(r.me,r.mats)}catch(e){}var luva=null;try{luva=luvas(r.me,M,id)}catch(e){}r.me.castShadow=true;r.me.receiveShadow=true;r.me.frustumCulled=false;
  if(M.opacity){var invis=new T.MeshBasicMaterial({visible:false}),fio=M.opacity.clone();fio.transparent=true;fio.alphaTest=0.03;fio.depthWrite=false;fio.skinning=true;if(M.opacity.onBeforeCompile!==T.Material.prototype.onBeforeCompile)mecha(fio);
   var m2=new T.SkinnedMesh(r.me.geometry,r.mats.map(function(k){return k==='opacity'?fio:invis}));m2.bind(r.me.skeleton,r.me.bindMatrix);m2.bindMode=r.me.bindMode;m2.frustumCulled=false;m2.renderOrder=2;m2.userData.segunda=true;r.me.parent.add(m2)}
  pronto=function(){if(c.A)return;c.A=monta(r.o,id);c.A.luva=luva;fim(c.A)};
  if(man.itemsLoaded>=man.itemsTotal)pronto()}catch(e){console.error(e);falha(e)}},undefined,falha)}
window.AV3={carrega:carrega,PREF:PREF,qx:qx,qy:qy,qz:qz};
})();
