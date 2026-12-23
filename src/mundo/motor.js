import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { cielo, ambiente } from './isla.js';
import { tope } from './util.js';

export const TINTES = ['Original', 'Verano', 'Noche americana', 'Película vieja', 'Neón'];
const CSS = ['', 'sepia(.25) saturate(1.5) hue-rotate(-12deg) contrast(1.06)', 'saturate(.6) hue-rotate(28deg) brightness(.85) contrast(1.15)', 'sepia(.85) contrast(1.12) brightness(.95)', 'saturate(1.9) hue-rotate(48deg) contrast(1.12)'];
const Final = {
  uniforms: { tDiffuse: { value: null }, tinte: { value: 0 }, mez: { value: 0 }, t: { value: 0 }, desen: { value: 1 }, px: { value: new THREE.Vector2(1, 1) }, foco: { value: 0.5 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float mez,t,desen,foco;uniform int tinte;uniform vec2 px;varying vec2 v;
vec3 gr(vec3 c,int i){float l=dot(c,vec3(.3,.59,.11));if(i==1){c=mix(vec3(l),c,1.35);return pow(c,vec3(.86,.96,1.18))*vec3(1.08,1.,.88);}if(i==2){c=mix(vec3(l),c,.45);return c*vec3(.55,.78,1.28)+vec3(.0,.015,.05);}if(i==3){l=smoothstep(.02,.92,l);float n=fract(sin(dot(v+fract(t),vec2(12.9,78.2)))*43758.5);return vec3(1.06,.93,.74)*l+(n-.5)*.09+.02;}if(i==4){vec3 a=mix(vec3(.09,.02,.26),vec3(.98,.16,.56),smoothstep(0.,.5,l));a=mix(a,vec3(.45,1.,.95),smoothstep(.45,.95,l));return mix(a,c,.22);}return c;}
void main(){vec3 c=texture2D(tDiffuse,v).rgb;float b=smoothstep(.2,.56,abs(v.y-foco))*desen;if(b>.01){vec3 s=c;float w=1.;for(int i=0;i<10;i++){float a=float(i)*2.4,r=sqrt(float(i)+.7)*1.55*b;s+=texture2D(tDiffuse,v+vec2(cos(a),sin(a))*r*px).rgb;w+=1.;}c=s/w;}
c=mix(c,gr(c,tinte),mez);vec2 q=v-.5;c*=1.-dot(q,q)*.42;gl_FragColor=vec4(c,1.);}`
};

export function crearMotor(lienzo, tactil, quieto) {
  const r = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' }), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(52, 1, 0.3, 1600);
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.06; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false;
  const hemi = new THREE.HemisphereLight(), dir = new THREE.DirectionalLight(); dir.castShadow = true; const s = dir.shadow; s.camera.left = s.camera.bottom = -98; s.camera.right = s.camera.top = 98; s.camera.near = 10; s.camera.far = 260; s.bias = -0.0006; s.normalBias = 0.12; s.radius = 2.4;
  scene.fog = new THREE.Fog('#f0a080', 110, 620); scene.add(hemi, dir, dir.target);
  const domo = cielo(); scene.add(domo); let gpu = ''; try { const e = r.getContext().getExtension('WEBGL_debug_renderer_info'); gpu = e ? r.getContext().getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; } catch { }
  const blando = /swiftshader|llvmpipe|basic render|software/i.test(gpu), flojo = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const m = { r, scene, cam, hemi, dir, domo, blando, q: blando ? 0 : tactil ? (flojo ? 0 : 1) : flojo ? 1 : 2, escala: 1, auto: true, tinte: 0, fijo: false, nitido: false };
  s.mapSize.setScalar(tactil || flojo || blando ? 2048 : 4096);
  let comp, bloom, final, envT; m.enfoca = v => { m.nitido = v; if (final) final.uniforms.desen.value = m.q === 2 && !v ? 1 : 0; }; const pmrem = new THREE.PMREMGenerator(r);
  m.entorno = () => { const e = new THREE.Scene(); e.add(domo); const t = pmrem.fromScene(e, 0, 0.1, 1500); scene.add(domo); envT?.dispose(); envT = t; scene.environment = t.texture; };
  m.alba = k => { ambiente(k, hemi, dir, scene.fog); };
  m.sombra = () => { r.shadowMap.needsUpdate = true; };
  m.medir = () => {
    const w = innerWidth, h = innerHeight, max = (tactil ? [1, 1.35, 1.75] : [1, 1.25, 1.75])[m.q], pr = Math.min(devicePixelRatio || 1, max) * m.escala; r.setPixelRatio(pr); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 62 : 52; cam.updateProjectionMatrix();
    comp?.passes.forEach(p => p.dispose?.()); comp?.dispose(); comp = null; if (!m.q) return;
    comp = new EffectComposer(r, new THREE.WebGLRenderTarget(Math.max(2, w * pr | 0), Math.max(2, h * pr | 0), { type: THREE.HalfFloatType, samples: m.q === 2 ? 4 : 2 })); comp.setPixelRatio(pr); comp.setSize(w, h); comp.addPass(new RenderPass(scene, cam));
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.42, 0.6, 0.98); const ss = bloom.setSize.bind(bloom); bloom.setSize = (a, b) => ss(a / 2, b / 2); bloom.setSize(w * pr, h * pr); comp.addPass(bloom); comp.addPass(new OutputPass());
    final = new ShaderPass(Final); final.uniforms.px.value.set(1 / (w * pr) * pr, 1 / (h * pr) * pr); m.enfoca(m.nitido); comp.addPass(final);
  };
  m.calidad = q => { m.q = tope(q, 0, 2); m.escala = 1; m.medir(); m.tinta(m.tinte, true); };
  let mez = 0; m.tinta = (i, ya) => { m.tinte = i; if (final && comp) { final.uniforms.tinte.value = i || final.uniforms.tinte.value; if (ya) mez = i ? 1 : 0; } lienzo.style.filter = comp ? '' : CSS[i]; };
  let n = 0, ac = 0, bien = 0, mal = 0, pausa = 4, techo = m.q, subidas = 0; const aplica = () => { bien = mal = n = ac = 0; pausa = 1.6; m.medir(); m.tinta(m.tinte, true); };
  m.ritmo = dt => {
    if (!m.auto || m.fijo) return; if (pausa > 0) { pausa -= Math.min(dt, 0.1); return; } if (dt > 0.25) return; n++; ac += dt; if (ac < 1.2) return; const f = n / ac; n = ac = 0;
    if (f < 40) { bien = 0; if (++mal < 2) return; if (m.escala > 0.72) m.escala -= 0.14; else if (m.q > 0) { if (subidas) techo = m.q - 1; m.q--; m.escala = 0.86; } else if (m.escala > 0.5) m.escala -= 0.1; else { mal = 0; return; } aplica(); }
    else if (f > 55) { mal = 0; if (++bien < 3 || subidas > 7) return; if (m.escala < 1) m.escala = Math.min(1, m.escala + 0.14); else if (m.q < techo) { m.q++; m.escala = 0.86; } else return; subidas++; aplica(); }
    else bien = mal = 0;
  };
  m.pinta = (dt, t) => { r.info.reset(); const k = m.tinte ? 1 : 0; mez += (k - mez) * Math.min(1, dt * 5); if (comp) { final.uniforms.mez.value = mez; final.uniforms.t.value = quieto ? 0 : t; comp.render(dt); } else r.render(scene, cam); };
  addEventListener('resize', m.medir); m.alba(0); m.medir(); return m;
}
