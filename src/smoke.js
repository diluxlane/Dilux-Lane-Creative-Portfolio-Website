// Ember smoke: a pointer-following trail rendered with a noise-warped metaball shader (WebGL).
// Independent implementation using three.js primitives (full-screen quad + custom fragment shader).
import * as THREE from 'three';

const N = 28;
const frag = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec3 uTrail[${N}];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  vec2 warp=vec2(fbm(p*2.6+uTime*.12),fbm(p*2.6+7.3-uTime*.1))-.5;
  float d=0.;
  for(int i=0;i<${N};i++){
    vec3 t=uTrail[i]; // xy position 0..1, z strength
    vec2 q=vec2(t.x*asp,t.y);
    float r=.032+.075*(1.-float(i)/${N}.);
    float dist=length(p+warp*.3-q);
    d+=t.z*exp(-dist*dist/(r*r))*(.8-float(i)/${N}.*.5);
  }
  float cloud=fbm(p*6.5-vec2(0.,uTime*.14)+warp*1.8);
  float n2=fbm(p*11.+warp*2.2-vec2(0.,uTime*.3));
  float dens=clamp(d*(.02+2.6*cloud*cloud+1.6*n2*n2)-.16,0.,1.2);
  vec3 col=mix(vec3(.48,.06,.03),vec3(.92,.24,.09),smoothstep(.04,.7,dens));
  col=mix(col,vec3(1.,.5,.28),smoothstep(.75,1.2,dens)*.4);
  float a=pow(smoothstep(.03,.85,dens),1.25)*.7;
  gl_FragColor=vec4(col*a,a);
}`;

export function initSmoke(canvas, host) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { canvas.style.display = 'none'; return; }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true });
  } catch (e) { canvas.style.display = 'none'; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const trail = Array.from({ length: N }, () => new THREE.Vector3(0.5, 0.18, 0));
  const uniforms = { uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uTrail: { value: trail } };
  const mat = new THREE.ShaderMaterial({ uniforms, fragmentShader: frag, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', transparent: true, depthTest: false });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    uniforms.uRes.value.set(w * pr, h * pr);
  };
  size();
  addEventListener('resize', size);

  const pointer = { x: 0.5, y: 0.2, on: false, last: 0 };
  const move = (cx, cy) => {
    const r = host.getBoundingClientRect();
    pointer.x = (cx - r.left) / r.width;
    pointer.y = 1 - (cy - r.top) / r.height;
    pointer.on = pointer.x >= 0 && pointer.x <= 1 && pointer.y >= 0 && pointer.y <= 1;
    pointer.last = performance.now();
  };
  addEventListener('mousemove', (e) => move(e.clientX, e.clientY));
  addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });

  const head = { x: 0.5, y: 0.2 };
  let visible = true;
  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(host);
  const t0 = performance.now();
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = (now - t0) / 1000;
    const idle = !(pointer.on && now - pointer.last < 2500);
    let tx, ty;
    if (!idle) { tx = pointer.x; ty = pointer.y; }
    else { tx = 0.5 + 0.16 * Math.sin(t * 0.7); ty = 0.42 + 0.07 * Math.sin(t * 1.1 + 1); }
    head.x += (tx - head.x) * 0.09;
    head.y += (ty - head.y) * 0.09;
    const speed = Math.min(1, Math.hypot(tx - head.x, ty - head.y) * 22);
    for (let i = N - 1; i > 0; i--) trail[i].copy(trail[i - 1]);
    // at rest the smoke is barely a breath; it blooms only while the pointer moves
    trail[0].set(head.x, head.y, idle ? 0.015 : 0.12 + 0.78 * speed);
    for (let i = 1; i < N; i++) trail[i].z = Math.max(0, trail[i].z * 0.968);
    uniforms.uTime.value = t;
    renderer.render(scene, cam);
  };
  requestAnimationFrame(tick);
}
