/* Rota Padrão Ouro · acabamento de cinema (28/dez/2026)
   A sala é desenhada numa imagem de apoio e revelada com a mesma cara da abertura: contraluz com brilho na janela,
   fundo levemente fora de foco, sombra quente e bordas mais escuras. Em aparelho fraco, desenha direto, sem este passo. */
(function () {
'use strict';
const T = window.THREE; if (!T) return;
/* a distância de cada ponto vai no canal alfa das peças opacas: é dela que sai o foco da lente */
const ZM = 14;
T.ShaderChunk.encodings_fragment += '\n#ifdef FOCO_Z\n #ifdef PESSOA\n gl_FragColor.a = 0.0;\n#else\n gl_FragColor.a = sqrt( clamp( ( 1.0 / gl_FragCoord.w ) / ' + ZM.toFixed(1) + ', 0.0, 1.0 ) );\n#endif\n#endif\n';
const visto = new WeakSet();
function prepara(m) { if (visto.has(m)) return; visto.add(m); if (m.transparent) { if (m.blending === T.NormalBlending) { m.blending = T.CustomBlending; m.blendEquation = T.AddEquation; m.blendSrc = T.SrcAlphaFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T.ZeroFactor; m.blendDstAlpha = T.OneFactor; } } else { m.defines = Object.assign({}, m.defines, m.skinning ? { FOCO_Z: 1, PESSOA: 1 } : { FOCO_Z: 1 }); m.needsUpdate = true; } }
const olha = o => { const m = o.material; if (m) Array.isArray(m) ? m.forEach(prepara) : prepara(m); };
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const COC = 'uniform vec4 fz;float coc(float a){float z=a*a*' + ZM.toFixed(1) + ';return clamp((z-fz.x-fz.y)/fz.z,0.,1.)*fz.w;}';
function cria(R, cena, cam, op) {
  op = op || {}; const gl2 = R.capabilities.isWebGL2, F = { d: 2.4, folga: 1.2, faixa: 5, max: .55 }, A = { d: 2.4, folga: 1.2, faixa: 5, max: .55 };
  let ok = gl2 && !op.leve, RT, q1, q2, b1, b2, w = 0, h = 0;
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), c2 = new T.Scene(), k2 = new T.Camera(); quad.frustumCulled = false; c2.add(quad);
  const mat = (f, u) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 v;\n' + f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
  const U = { t: { value: null }, fz: { value: new T.Vector4(2.4, 1.2, 5, .55) } }, px = { value: new T.Vector2() };
  /* fundo desfocado: só entram os pontos fora de foco, para o contorno de quem está em foco não vazar */
  const mF = mat(COC + 'uniform sampler2D t;uniform vec2 px;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);vec4 c=texture2D(t,v+o*px);float k=coc(c.a)+.002;s+=vec4(c.rgb*k,k);}gl_FragColor=s*.25;}', { t: U.t, fz: U.fz, px });
  const mB = mat('uniform sampler2D t;uniform vec2 px;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);s+=texture2D(t,v+o*px);}vec3 c=s.rgb*.25;c*=c;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.,l),1.);}', { t: U.t, px });
  const G = { t: { value: null }, d: { value: new T.Vector2() } };
  const mG = mat('uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,v)*.1964;s+=(texture2D(t,v+d*1.41)+texture2D(t,v-d*1.41))*.2969;s+=(texture2D(t,v+d*3.29)+texture2D(t,v-d*3.29))*.0945;s+=(texture2D(t,v+d*5.18)+texture2D(t,v-d*5.18))*.0104;gl_FragColor=s;}', G);
  const C = { t: U.t, fz: U.fz, f: { value: null }, b: { value: null }, as: { value: 1 }, luz: { value: 1.12 }, vin: { value: .62 } };
  const mC = mat(COC + `uniform sampler2D t,f,b;uniform float as,luz,vin;
void main(){vec4 s=texture2D(t,v);vec4 q=texture2D(f,v);vec3 c=mix(s.rgb,q.rgb/max(q.a,.0005),smoothstep(.02,.5,coc(s.a))*step(.004,q.a));
 vec3 g=texture2D(b,v).rgb;c=1.-(1.-c)*(1.-min(g*vec3(1.,.90,.74)*.52,vec3(1.)));
 c*=luz;float l=dot(c,vec3(.3,.59,.11));
 c=mix(vec3(l),c,.93);                                   /* cor contida */
 c=mix(c,c*c*(3.-2.*c),.34);                             /* contraste de filme */
 c+=vec3(.034,.026,.014)*(1.-l)*(1.-l);                  /* sombra quente, nunca preta pura */
 c*=mix(vec3(1.),vec3(1.015,1.,.962),l);                   /* luz de fim de tarde */
 vec2 p=(v-.5)*vec2(min(as,1.25),min(1./as,1.35));float r=smoothstep(.34,.98,length(p)*1.25);c*=1.-.46*vin*r;
 /* as pessoas ficam com a luz e a cor originais (pedido da Luma, 28/dez) */
 gl_FragColor=vec4(mix(s.rgb,c,smoothstep(.02,.12,s.a)),1.);}`, C);
  const alvo = (a, b, x) => new T.WebGLRenderTarget(a, b, Object.assign({ minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: T.UnsignedByteType, depthBuffer: false, stencilBuffer: false, generateMipmaps: false }, x || {}));
  const solta = () => [RT, q1, q2, b1, b2].forEach(x => x && x.dispose());
  function redim() {
    if (!ok) return; const s = R.getDrawingBufferSize(new T.Vector2()); if (s.x === w && s.y === h) return; w = s.x; h = s.y; solta();
    RT = new T.WebGLMultisampleRenderTarget(w, h, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: T.UnsignedByteType, encoding: T.sRGBEncoding, stencilBuffer: false, generateMipmaps: false }); RT.samples = 4;
    const a = Math.max(2, w >> 2), b = Math.max(2, h >> 2); q1 = alvo(a, b); q2 = alvo(a, b); b1 = alvo(Math.max(2, w >> 3), Math.max(2, h >> 3)); b2 = alvo(Math.max(2, w >> 3), Math.max(2, h >> 3));
  }
  const passa = (m, d) => { quad.material = m; R.setRenderTarget(d); R.render(c2, k2); };
  const borra = (x, y, r) => { G.t.value = x.texture; G.d.value.set(r / x.width, 0); passa(mG, y); G.t.value = y.texture; G.d.value.set(0, r / x.height); passa(mG, x); };
  /* foco: {d: distância em metros, folga: quanto fica nítido depois dela, faixa: em quantos metros desfoca, max: força} */
  function foco(o, s) { for (const k in A) { if (o && o[k] != null) A[k] = o[k]; F[k] += (A[k] - F[k]) * (s == null ? 1 : s); } U.fz.value.set(F.d, F.folga, F.faixa, F.max); }
  function desenha() {
    if (!ok) { R.setRenderTarget(null); R.render(cena, cam); return; }
    cena.traverseVisible(olha); redim(); const e = R.outputEncoding, au = R.autoClear;
    try { R.setRenderTarget(RT); R.clear(); R.render(cena, cam); } catch (x) { ok = false; R.setRenderTarget(null); R.render(cena, cam); return; }
    R.outputEncoding = T.LinearEncoding; U.t.value = RT.texture; C.as.value = w / h;
    px.value.set(1 / w, 1 / h); passa(mF, q1); borra(q1, q2, 1); borra(q1, q2, 1.7);
    px.value.set(2 / w, 2 / h); passa(mB, b1); borra(b1, b2, 1.2); borra(b1, b2, 2.6);
    C.f.value = q1.texture; C.b.value = b1.texture; passa(mC, null); R.outputEncoding = e; R.autoClear = au;
  }
  return { desenha, redim, foco, C, F, get ligado() { return ok; }, desliga() { ok = false; solta(); } };
}
/* poeira na luz da janela, como na abertura */
function poeira(L, n) { const g = new T.BufferGeometry(), p = new Float32Array(n * 3), s = []; for (let i = 0; i < n; i++) { p[i * 3] = L[0] + Math.random() * (L[1] - L[0]); p[i * 3 + 1] = .7 + Math.random() * 1.7; p[i * 3 + 2] = L[2] + Math.random() * (L[3] - L[2]); s.push([Math.random() * 6, .02 + Math.random() * .035]); } g.setAttribute('position', new T.BufferAttribute(p, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), r = x.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,240,214,1)'); r.addColorStop(1, 'rgba(255,240,214,0)'); x.fillStyle = r; x.fillRect(0, 0, 32, 32);
  const o = new T.Points(g, new T.PointsMaterial({ size: .011, map: new T.CanvasTexture(c), transparent: true, opacity: .34, depthWrite: false, toneMapped: false })); o.frustumCulled = false; o.userData.anda = (dt, t) => { for (let i = 0; i < n; i++) { p[i * 3 + 1] += Math.sin(t * .3 + s[i][0]) * s[i][1] * dt; p[i * 3] += Math.cos(t * .21 + s[i][0]) * s[i][1] * dt * .7; } g.attributes.position.needsUpdate = true; }; return o; }
/* peça transparente em primeiro plano (tubo na mão): marca a distância dela, para o desfoque do fundo não apagar o vidro */
let MSC = null; function perto(geo) { if (!MSC) { MSC = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.ZeroFactor, blendDst: T.OneFactor }); MSC.blendSrcAlpha = T.OneFactor; MSC.blendDstAlpha = T.ZeroFactor; MSC.defines = { FOCO_Z: 1 }; } const o = new T.Mesh(geo, MSC); o.renderOrder = -5; return o; }
window.CINE = { cria, poeira, perto };
})();
