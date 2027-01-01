// Particle pools, sky dome and moat water shaders.
import * as THREE from 'three';
import { getTextures } from './textures.js';

const PARTICLE_VS = /* glsl */`
  attribute float size;
  attribute float alpha;
  attribute vec3 pcolor;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uScale;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(size * uScale / max(1.0, -mv.z), 1.0, 420.0);
    vAlpha = alpha;
    vColor = pcolor;
  }
`;
const PARTICLE_FS = /* glsl */`
  uniform sampler2D uMap;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(t.rgb * vColor, a);
  }
`;

export class ParticlePool {
  constructor(scene, { max = 300, additive = false, map = 'soft', gravity = 0, drag = 0.4, grow = 0.0 } = {}) {
    this.max = max; this.gravity = gravity; this.drag = drag; this.grow = grow;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.size0 = new Float32Array(max); this.size1 = new Float32Array(max); this.alpha0 = new Float32Array(max);
    this.c0 = new Float32Array(max * 3); this.c1 = new Float32Array(max * 3); this.seed = new Float32Array(max);
    this.cursor = 0; this.live = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    const tex = getTextures();
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: tex[map] || tex.soft }, uScale: { value: 700 } },
      vertexShader: PARTICLE_VS, fragmentShader: PARTICLE_FS,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, this.mat); this.points.frustumCulled = false; this.points.renderOrder = additive ? 4 : 3;
    scene.add(this.points);
    this.geo = geo;
  }
  setScale(px) { this.mat.uniforms.uScale.value = px; }
  spawn(o) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
    const p = i * 3;
    this.pos[p] = o.x; this.pos[p + 1] = o.y; this.pos[p + 2] = o.z;
    this.vel[p] = o.vx || 0; this.vel[p + 1] = o.vy || 0; this.vel[p + 2] = o.vz || 0;
    this.life[i] = o.life || 1; this.maxLife[i] = o.life || 1;
    this.size0[i] = o.size0 ?? 1; this.size1[i] = o.size1 ?? this.size0[i];
    this.alpha0[i] = o.alpha ?? 0.8;
    const c0 = o.color0 || [1, 1, 1], c1 = o.color1 || c0;
    this.c0[p] = c0[0]; this.c0[p + 1] = c0[1]; this.c0[p + 2] = c0[2];
    this.c1[p] = c1[0]; this.c1[p + 1] = c1[1]; this.c1[p + 2] = c1[2];
    this.seed[i] = Math.random() * 10;
    this.live++;
  }
  update(dt) {
    const { pos, vel, life, maxLife, size, alpha, size0, size1, alpha0, c0, c1, col, seed, gravity, drag, grow } = this;
    for (let i = 0; i < this.max; i++) {
      if (life[i] <= 0) { alpha[i] = 0; size[i] = 0; continue; }
      life[i] -= dt;
      const k = Math.max(0, Math.min(1, 1 - life[i] / maxLife[i])); // 0→1 age
      const p = i * 3;
      vel[p + 1] += gravity * dt;
      const dr = Math.max(0, 1 - drag * dt);
      vel[p] *= dr; vel[p + 2] *= dr; if (gravity === 0) vel[p + 1] *= dr;
      pos[p] += vel[p] * dt; pos[p + 1] += vel[p + 1] * dt; pos[p + 2] += vel[p + 2] * dt;
      size[i] = (size0[i] + (size1[i] - size0[i]) * k) * (1 + grow * k);
      const fadeIn = Math.min(1, k / 0.12), fadeOut = 1 - Math.max(0, (k - 0.55) / 0.45);
      alpha[i] = alpha0[i] * fadeIn * fadeOut * fadeOut;
      col[p] = c0[p] + (c1[p] - c0[p]) * k; col[p + 1] = c0[p + 1] + (c1[p + 1] - c0[p + 1]) * k; col[p + 2] = c0[p + 2] + (c1[p + 2] - c0[p + 2]) * k;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.pcolor.needsUpdate = true;
    this.geo.attributes.size.needsUpdate = true;
    this.geo.attributes.alpha.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
const SKY_VS = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 0.0);
    gl_Position = projectionMatrix * vec4(p.xyz, 1.0);
    gl_Position.z = gl_Position.w * 0.999;
  }
`;
const SKY_FS = /* glsl */`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSunColor; uniform vec3 uSunDir; uniform vec3 uCloudColor;
  uniform float uTime; uniform float uCloud; uniform float uSunPower;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
  float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.03+vec2(13.7,7.1); a*=.5; } return v; }
  void main(){
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -0.08, 1.0);
    vec3 sky = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.48));
    // warm band near horizon
    sky += uHorizon * 0.22 * exp(-max(h, 0.0) * 9.0);
    // sun glow and disc
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    sky += uSunColor * (pow(sd, 420.0) * 5.0 + pow(sd, 22.0) * 0.55 + pow(sd, 4.0) * 0.22) * uSunPower;
    // clouds projected on a plane
    if (d.y > -0.02) {
      vec2 uv = d.xz / (d.y + 0.16) * 0.62 + vec2(uTime * 0.0045, uTime * 0.0017);
      float c = fbm(uv * 1.3);
      float c2 = fbm(uv * 2.9 + 4.0);
      float m = smoothstep(0.46 - uCloud * 0.18, 0.78, c * 0.72 + c2 * 0.32);
      float horizonFade = smoothstep(0.0, 0.16, d.y);
      vec3 lit = mix(uCloudColor, uCloudColor * 0.38, smoothstep(0.5, 0.95, c2));
      lit += uSunColor * pow(sd, 5.0) * 0.55;
      // silver lining
      lit += uSunColor * 0.16 * smoothstep(0.38, 0.62, c) * (1.0 - smoothstep(0.62, 0.9, c));
      sky = mix(sky, lit, m * horizonFade * (0.5 + uCloud * 0.45));
      // low dark cloud band
      float band = smoothstep(0.0, 0.10, d.y) * (1.0 - smoothstep(0.10, 0.28, d.y));
      sky = mix(sky, lit * 0.78, band * uCloud * 0.38);
    }
    // subtle stars for night-ish storms? omitted
    gl_FragColor = vec4(sky, 1.0);
  }
`;

export class SkyDome {
  constructor(scene) {
    this.uniforms = {
      uTop: { value: new THREE.Color('#273d63') }, uHorizon: { value: new THREE.Color('#f0a25b') },
      uSunColor: { value: new THREE.Color('#ffd9a0') }, uSunDir: { value: new THREE.Vector3(0.46, 0.16, -0.87).normalize() },
      uCloudColor: { value: new THREE.Color('#e3a078') }, uTime: { value: 0 }, uCloud: { value: 0.62 }, uSunPower: { value: 1.0 },
    };
    const geo = new THREE.SphereGeometry(650, 48, 24);
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, depthTest: true }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -10; scene.add(this.mesh);
    this.targets = null;
  }
  setTargets(t) { this.targets = t; }
  snap() { if (!this.targets) return; const u = this.uniforms; for (const k of ['uTop', 'uHorizon', 'uSunColor', 'uCloudColor']) if (this.targets[k]) u[k].value.copy(this.targets[k]); if (this.targets.uCloud != null) u.uCloud.value = this.targets.uCloud; if (this.targets.uSunPower != null) u.uSunPower.value = this.targets.uSunPower; if (this.targets.sunDir) u.uSunDir.value.copy(this.targets.sunDir); this.targets = null; }
  update(dt, camera) {
    this.uniforms.uTime.value += dt;
    if (camera) this.mesh.position.copy(camera.position);
    if (this.targets) {
      const u = this.uniforms, a = Math.min(1, dt * 0.55);
      for (const k of ['uTop', 'uHorizon', 'uSunColor', 'uCloudColor']) if (this.targets[k]) u[k].value.lerp(this.targets[k], a);
      if (this.targets.uCloud != null) u.uCloud.value += (this.targets.uCloud - u.uCloud.value) * a;
      if (this.targets.uSunPower != null) u.uSunPower.value += (this.targets.uSunPower - u.uSunPower.value) * a;
      if (this.targets.sunDir) u.uSunDir.value.lerp(this.targets.sunDir, a).normalize();
    }
  }
}

// ---------------------------------------------------------------------------
const WATER_VS = /* glsl */`
  varying vec3 vWorld; varying vec2 vUv;
  uniform float uTime;
  void main(){
    vUv = uv;
    vec3 p = position;
    float w = sin(p.x * 0.55 + uTime * 1.4) * 0.045 + sin(p.y * 0.9 - uTime * 1.9) * 0.035;
    p.z += w;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const WATER_FS = /* glsl */`
  precision highp float;
  varying vec3 vWorld; varying vec2 vUv;
  uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky; uniform vec3 uSun; uniform vec3 uSunDir;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
  void main(){
    vec2 uv = vWorld.xz;
    float r1 = noise(uv * 1.3 + vec2(uTime * 0.45, uTime * 0.14));
    float r2 = noise(uv * 2.8 - vec2(uTime * 0.3, -uTime * 0.22));
    float r3 = noise(uv * 6.0 + vec2(uTime * 0.8, uTime * 0.3));
    float ripple = (r1 * 0.5 + r2 * 0.32 + r3 * 0.18);
    vec3 col = mix(uDeep, uShallow, smoothstep(0.25, 0.8, ripple));
    // reflected sky band
    col = mix(col, uSky, 0.2 + 0.22 * smoothstep(0.45, 0.85, r2));
    // sun glitter
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 n = normalize(vec3((r1 - 0.5) * 0.55, 1.0, (r2 - 0.5) * 0.55));
    vec3 h = normalize(normalize(uSunDir) + v);
    float spec = pow(max(dot(n, h), 0.0), 70.0);
    col += uSun * spec * 1.6;
    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.5);
    col = mix(col, uSky, fres * 0.45);
    gl_FragColor = vec4(col, 0.94);
  }
`;

export class Water {
  constructor(scene, { x = 0, z = -15, w = 100, d = 18, y = 0.42 } = {}) {
    this.uniforms = {
      uTime: { value: 0 }, uDeep: { value: new THREE.Color('#173f4a') }, uShallow: { value: new THREE.Color('#3c7376') },
      uSky: { value: new THREE.Color('#e7a56b') }, uSun: { value: new THREE.Color('#ffdca4') }, uSunDir: { value: new THREE.Vector3(0.46, 0.16, -0.87) },
    };
    const geo = new THREE.PlaneGeometry(w, d, 28, 8);
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: WATER_VS, fragmentShader: WATER_FS, transparent: true, depthWrite: false }));
    this.mesh.rotation.x = -Math.PI / 2; this.mesh.position.set(x, y, z); this.mesh.renderOrder = 2; scene.add(this.mesh);
  }
  update(dt) { this.uniforms.uTime.value += dt; }
}
