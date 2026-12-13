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
 var bip=B.Bip01,bipY=bip.position.y,A={id:id,root:root,B:B,fase:0,amp:0};
 root.userData.av=A;
 A.aplica=function(R){var acc={},fin={};ordem.forEach(function(b){var pa=b.parent&&b.parent.isBone?b.parent.name:null,Rb=R[b.name]||IDQ,Rp=pa?acc[pa]:IDQ;acc[b.name]=Rb.clone().multiply(Rp);fin[b.name]=acc[b.name].clone().multiply(restM[b.name]);b.quaternion.copy(pa?fin[pa].clone().invert().multiply(fin[b.name]):fin[b.name])})};
 A.anda=function(f,amp){amp=amp==null?1:amp;var R={};[['L',0,1],['R',Math.PI,-1]].forEach(function(s){var ph=f+s[1],sn=Math.sin(ph),k=(0.78*Math.pow(Math.max(0,Math.cos(ph+0.2)),1.4))*amp+0.05;
   R['Bip01_'+s[0]+'_Thigh']=qx((-0.42*sn-0.15)*amp).multiply(qz(-s[2]*0.07*amp));R['Bip01_'+s[0]+'_Calf']=qx(k);R['Bip01_'+s[0]+'_Foot']=qx((-k*0.4+0.1*sn)*amp);
   R['Bip01_'+s[0]+'_UpperArm']=qx(0.24*sn*amp).multiply(qz(-s[2]*(BRACO-0.07*amp)));R['Bip01_'+s[0]+'_Forearm']=qx(-(0.15+0.09*Math.max(0,-sn)*amp));R['Bip01_'+s[0]+'_Hand']=qy(-s[2]*0.5)});
  R.Bip01_Spine=qx(0.07*amp).multiply(qy(-0.07*Math.sin(f)*amp));R.Bip01_Head=qx(-0.04*amp);R.Bip01_Pelvis=qy(0.06*Math.sin(f)*amp);A.aplica(R);bip.position.y=bipY+1.1*Math.cos(2*f)*amp};
 A.pose=function(p,t){p=p||{};t=t||0;var R={},b=Math.sin(t*1.7),vv=p.vivo===0?0:1,ly=vv*(0.07*Math.sin(t*0.31)+0.035*Math.sin(t*0.83+1.1)),ln=vv*0.025*Math.sin(t*0.47+0.4);[['L',1],['R',-1]].forEach(function(s){var ua=(p['ua'+s[0]]||0)+(p.mov===s[0]?0.08*Math.sin(t*2.3):0)+vv*0.02*Math.sin(t*0.9+s[1]);R['Bip01_'+s[0]+'_UpperArm']=qx(ua).multiply(qz(-s[1]*(BRACO+(p['ab'+s[0]]||0))));R['Bip01_'+s[0]+'_Forearm']=qx((p['fa'+s[0]]==null?-0.14:p['fa'+s[0]])+(p.mov===s[0]?0.06*Math.sin(t*2.9+0.5):0));R['Bip01_'+s[0]+'_Hand']=qy(-s[1]*0.5)});
  R.Bip01_Spine1=qx((p.sp||0)+0.012*b);R.Bip01_Spine=qz(vv*0.012*Math.sin(t*0.4));R.Bip01_Head=qx((p.hd||0)+ln).multiply(qy((p.hy||0)+ly));A.aplica(R);bip.position.y=bipY};
 /* andar contínuo pela velocidade (m/s) */
 A.passo=function(dt,vel){var alvo=Math.min(1,vel/1.6);A.amp+=(alvo-A.amp)*Math.min(1,dt*8);if(A.amp>0.04){A.fase+=dt*Math.max(0.9,vel/1.45)*(2*Math.PI/1.1);A.anda(A.fase,A.amp)}else{A.t=(A.t||0)+dt;A.pose({},A.t)}};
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
   else m=new T.MeshStandardMaterial({map:tx(arq('body','_body_color.jpg'),true),normalMap:tx(arq('bodyN','_body_normal.jpg')),roughness:.72,skinning:true,envMapIntensity:.3});
   return M[k]=m}
  r.me.material=r.mats.map(mat);r.me.castShadow=true;r.me.receiveShadow=true;r.me.frustumCulled=false;
  if(M.opacity){var invis=new T.MeshBasicMaterial({visible:false}),fio=M.opacity.clone();fio.transparent=true;fio.alphaTest=0.03;fio.depthWrite=false;fio.skinning=true;
   var m2=new T.SkinnedMesh(r.me.geometry,r.mats.map(function(k){return k==='opacity'?fio:invis}));m2.bind(r.me.skeleton,r.me.bindMatrix);m2.bindMode=r.me.bindMode;m2.frustumCulled=false;m2.renderOrder=2;m2.userData.segunda=true;r.me.parent.add(m2)}
  pronto=function(){if(c.A)return;c.A=monta(r.o,id);fim(c.A)};
  if(man.itemsLoaded>=man.itemsTotal)pronto()}catch(e){console.error(e);falha(e)}},undefined,falha)}
window.AV3={carrega:carrega,PREF:PREF,qx:qx,qy:qy,qz:qz};
})();
