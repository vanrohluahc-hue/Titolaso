// ---------------------------------------------------------------------------
// MEDIEVAL CONQUEST — real-time 3D siege & field battles.
// Companies, formations, individual soldier AI, siege engines, hero control.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { FACTIONS, UNITS } from './data.js';
import {
  CASTLE, buildCastle, buildTerrain, buildForest, buildMountains, buildGrassTufts,
  buildCamp, buildVillage, buildSiegeEngine, mergeStaticGroup,
} from './castleModels.js';
import { SoldierBatch, PlayerAvatar, setLowDetail } from './soldierModels.js';
import { ParticlePool, SkyDome, Water } from './effects.js';
import { getTextures, repeatTex } from './textures.js';
import { audio } from './audio.js';

const C = CASTLE;
const PLATEAU = C.baseY;            // 5
const WALL_Z = C.frontZ;            // -28
const WALL_TOP = C.wallTopY;        // 14
const BRIDGE_HALF = 3.15;
const MOAT_HALF = 13.2;
const BRIDGE_Z0 = -24.5, BRIDGE_Z1 = -5.5;
const KEEP_ZONE = { x: 12.4, z1: -82.6, z2: -63.4 };
const LADDERS = [-33, -15.5, 15.5, 33];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const yawOfDir = (dx, dz) => Math.atan2(-dx, -dz);
const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
const TAU = Math.PI * 2;
let _sharedRenderer = null;
function turnToward(cur, target, maxStep) {
  let d = target - cur;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  if (Math.abs(d) <= maxStep) return target;
  return cur + Math.sign(d) * maxStep;
}

// ---- terrain -----------------------------------------------------------------
function fieldY(x, z) {
  const edge = smooth(70, 110, Math.abs(x)) * 3.2 + smooth(80, 110, z) * 2.2 + smooth(-70, -100, z) * 2.6;
  return 0.22 * Math.sin(x * 0.06 + 0.5) * Math.cos(z * 0.05) + 0.1 * Math.sin((x + z) * 0.033) + edge;
}
function bridgeY(z) { return 0.05 + 5.02 * clamp((BRIDGE_Z1 - z) / (BRIDGE_Z1 - BRIDGE_Z0), 0, 1); }
function siegeRawY(x, z) {
  if (z <= -24) return PLATEAU;
  if (z <= -21) return -0.9 + (PLATEAU + 0.9) * smooth(-24, -21, z);
  if (z <= -9) return -0.9 + 0.1 * Math.sin(x * 0.3);
  if (z <= -6) return -0.9 * (1 - smooth(-9, -6, z));
  return fieldY(x, z);
}

const WEATHERS = {
  clear: {
    top: '#243c66', horizon: '#f2a35b', sun: '#ffd9a0', cloud: '#e7a077', uCloud: 0.58, uSunPower: 1.0,
    fog: '#dba57b', fogD: 0.0028, hemiSky: '#b9cdf0', hemiGround: '#6d533b', hemiI: 0.92, sunI: 3.3, sunColor: '#ffcf99',
    exposure: 1.08, waterDeep: '#163d49', waterShallow: '#3d7377', waterSky: '#e8a66c', sunDir: [0.46, 0.40, 0.62], fx: null,
  },
  overcast: {
    top: '#46566a', horizon: '#c49b76', sun: '#f0d0a7', cloud: '#857b78', uCloud: 0.88, uSunPower: 0.42,
    fog: '#b9a58f', fogD: 0.0044, hemiSky: '#a6b6c9', hemiGround: '#5c5146', hemiI: 0.95, sunI: 1.9, sunColor: '#e7c5a4',
    exposure: 1.04, waterDeep: '#263d47', waterShallow: '#5b7a7d', waterSky: '#c2a78f', sunDir: [0.35, 0.50, 0.60], fx: null,
  },
  fog: {
    top: '#5b6673', horizon: '#b8b3a6', sun: '#e6dcc6', cloud: '#8c8f92', uCloud: 0.82, uSunPower: 0.3,
    fog: '#bdb6a8', fogD: 0.011, hemiSky: '#b6bec7', hemiGround: '#625b50', hemiI: 0.95, sunI: 1.35, sunColor: '#e8dcc4',
    exposure: 1.0, waterDeep: '#33434a', waterShallow: '#6d7d7c', waterSky: '#b9b2a4', sunDir: [0.30, 0.44, 0.60], fx: null,
  },
  rain: {
    top: '#39424f', horizon: '#8f949a', sun: '#c9d2da', cloud: '#5d656e', uCloud: 0.98, uSunPower: 0.18,
    fog: '#8b9299', fogD: 0.0062, hemiSky: '#96a4b4', hemiGround: '#4b4740', hemiI: 0.88, sunI: 1.05, sunColor: '#cdd6de',
    exposure: 0.98, waterDeep: '#22323b', waterShallow: '#54707a', waterSky: '#8e959c', sunDir: [0.25, 0.55, 0.58], fx: 'rain',
  },
  snow: {
    top: '#7d8ea3', horizon: '#d9dfe6', sun: '#f2f4f8', cloud: '#c3ccd6', uCloud: 0.9, uSunPower: 0.45,
    fog: '#d5dde5', fogD: 0.0072, hemiSky: '#dbe6f3', hemiGround: '#8d8a84', hemiI: 1.05, sunI: 1.5, sunColor: '#eef2f8',
    exposure: 1.05, waterDeep: '#3c4f5e', waterShallow: '#8fa5b5', waterSky: '#d3dae2', sunDir: [0.34, 0.46, 0.60], fx: 'snow',
  },
};

const UNIT_ICON = {
  infantry: '⚔', ranged: '➶', cavalry: '♞', special: '✦',
};

// ---------------------------------------------------------------------------
export class Battle {
  constructor(container, cfg, callbacks = {}) {
    this.container = container;
    this.cfg = cfg;
    this.cb = callbacks;
    this.canvas = container.querySelector('#battle-canvas');
    this.quality = cfg.quality || 'high';
    this.hasCastle = cfg.type !== 'field';
    this.isSiege = cfg.type === 'siege' || cfg.type === 'defense';
    this.finishTime = 0; this.finished = false; this.resultSent = false; this.paused = false;
    this.time = 0; this.timeLeft = cfg.timeLimit || (cfg.type === 'field' ? 420 : 480);
    this.arrowPool = []; this.arrows = [];
    this.shake = 0;
    this.messages = [];
    this.stats = { playerKills: 0, enemyKills: 0 };

    this.playerSide = 'player';
    this.enemySide = 'enemy';
    this.playerRole = cfg.side;                       // 'attacker' | 'defender'
    this.enemyRole = cfg.side === 'attacker' ? 'defender' : 'attacker';
    this.attackerSide = cfg.side === 'attacker' ? 'player' : 'enemy';
    this.defenderSide = this.attackerSide === 'player' ? 'enemy' : 'player';
    this.defenderFaction = typeof cfg.defenderFaction === 'string'
      ? (FACTIONS[cfg.defenderFaction] || FACTIONS.aldermere)
      : (cfg.defenderFaction || FACTIONS[cfg.enemyFaction] || FACTIONS.aldermere);
    this.attackerFaction = typeof cfg.attackerFaction === 'string'
      ? (FACTIONS[cfg.attackerFaction] || FACTIONS.aldermere)
      : (cfg.attackerFaction || FACTIONS[cfg.playerFaction] || FACTIONS.aldermere);
    this.playerFaction = cfg.playerFaction;
    this.enemyFaction = cfg.enemyFaction;
    this.weatherKey = WEATHERS[cfg.weather] ? cfg.weather : 'clear';
    this.weather = WEATHERS[this.weatherKey];

    // gate / walls state
    this.gateOpen = false; this.gateBroken = false; this.gateHp = 300; this.gateMaxHp = 300; this.gateOpening = 0;
    this.breaches = new Map();
    this.walls = [];
    this.siege = { ram: null, trebuchets: [], ladders: [] };
    this.rockets = [];

    // selection / control
    this.companies = { player: [], enemy: [] };
    this.selected = [];
    this.camMode = 'commander';
    this.camTarget = new THREE.Vector3(0, 0, 10);
    this.camYaw = 0; this.camPitch = 0.46; this.camDist = 90;
    this.heroYaw = 0; this.heroPitch = 0.22;
    this.keys = {};
    this.mouse = { x: 0, y: 0, down: false, dragging: false, moved: 0, lastX: 0, lastY: 0 };
    this.rallyCd = 0; this.avatarHp = 100; this.koTimer = 0;
    this.avatarSt = { x: 0, y: 0, z: 52, heading: 0, moveAmt: 0, phase: 0, attackT: 0, time: 0, gallop: 0 };
    this.attackCd = 0; this.hurtCd = 0;
    this.hudTimer = 0; this.retargetTimer = 0;
    this.frameHandle = 0; this.lastFrame = 0;
    this.disposed = false;
  }

  // ================================================================ SETUP ====
  init() {
    const initT0 = performance.now();
    const mark = (label) => { (this._prof = this._prof || {})[label] = Math.round(performance.now() - initT0); };
    const cfg = this.cfg, w = this.weather;
    // Detect software rasterisers (SwiftShader / llvmpipe) so we can drop to a
    // lighter pipeline and a capped internal resolution that stays responsive.
    let software = false, gpuName = '';
    try {
      const probe = document.createElement('canvas');
      const pgl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (pgl) {
        const ext = pgl.getExtension('WEBGL_debug_renderer_info');
        gpuName = String(ext ? pgl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : (pgl.getParameter(pgl.RENDERER) || ''));
        software = /llvmpipe|swiftshader|softpipe|software/i.test(gpuName);
        pgl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch (err) { /* ignore probe failures */ }
    this.software = software;
    this.gpuName = gpuName;
    document.body.classList.toggle('lite-render', software);
    setLowDetail(software);
    if (software) this.quality = 'low';
    const Q = this.quality;
    let renderer = _sharedRenderer;
    if (!renderer) {
      renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: Q !== 'low', powerPreference: 'high-performance' });
      _sharedRenderer = renderer;
    } else {
      try {
        if (renderer.getContext().isContextLost()) {
          _sharedRenderer = null;
          renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: Q !== 'low', powerPreference: 'high-performance' });
          _sharedRenderer = renderer;
        }
      } catch {
        _sharedRenderer = null;
        renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: Q !== 'low', powerPreference: 'high-performance' });
        _sharedRenderer = renderer;
      }
    }
    const cw0 = this.container.clientWidth || window.innerWidth, ch0 = this.container.clientHeight || window.innerHeight;
    let baseRatio = Math.min(window.devicePixelRatio || 1, Q === 'low' ? 1 : 1.6);
    if (software) baseRatio = Math.min(baseRatio, Math.sqrt(230000 / Math.max(1, cw0 * ch0)));
    renderer.setPixelRatio(baseRatio);
    this.basePixelRatio = baseRatio;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = w.exposure;
    renderer.shadowMap.enabled = !software;
    renderer.shadowMap.type = Q === 'low' ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer = renderer;
    mark('renderer');

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(new THREE.Color(w.fog), w.fogD);
    scene.background = new THREE.Color(w.fog);
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(48, 1, 0.3, 1400);
    this.camera = camera;
    mark('scene');

    // lights
    const hemi = new THREE.HemisphereLight(new THREE.Color(w.hemiSky), new THREE.Color(w.hemiGround), w.hemiI);
    scene.add(hemi); this.hemi = hemi;
    const sunDir = new THREE.Vector3(...w.sunDir).normalize();
    const sun = new THREE.DirectionalLight(new THREE.Color(w.sunColor), w.sunI);
    sun.position.copy(sunDir).multiplyScalar(130).add(new THREE.Vector3(0, 0, 6));
    sun.target.position.set(0, 0, 6); scene.add(sun.target);
    sun.castShadow = !software;
    const sm = Q === 'low' ? 1024 : 2048;
    sun.shadow.mapSize.set(sm, sm);
    sun.shadow.camera.left = -88; sun.shadow.camera.right = 88; sun.shadow.camera.top = 86; sun.shadow.camera.bottom = -72;
    sun.shadow.camera.near = 10; sun.shadow.camera.far = 320; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.035;
    scene.add(sun); this.sun = sun;

    // sky
    const sky = new SkyDome(scene);
    sky.setTargets({
      uTop: new THREE.Color(w.top), uHorizon: new THREE.Color(w.horizon), uSunColor: new THREE.Color(w.sun),
      uCloudColor: new THREE.Color(w.cloud), uCloud: w.uCloud, uSunPower: w.uSunPower, sunDir,
    });
    sky.snap(); this.sky = sky;

    // terrain, forests, distant peaks
    const rawY = this.hasCastle ? siegeRawY : fieldY;
    this.rawY = rawY;
    const heightAt = (x, z) => this.groundY(x, z);
    const season = cfg.season || 'summer';
    this.terrain = buildTerrain(heightAt, season, software ? 72 : 150);
    scene.add(this.terrain);
    mark('terrain');
    buildForest(scene, rawY, season, software ? 0.45 : (Q === 'low' ? 0.65 : 0.95));
    buildMountains(scene);
    if (Q !== 'low' && !software) buildGrassTufts(scene, rawY);
    mark('forest');
    this.village = buildVillage(scene, season);
    mergeStaticGroup(this.village);
    mark('village');

    // castle
    if (this.hasCastle) {
      this.castle = buildCastle(this.defenderFaction, cfg.layout || 0, { tiers: cfg.tiers });
      mergeStaticGroup(this.castle, { exclude: new Set([this.castle.userData.gateGroup, this.castle.userData.gateDebris]) });
      scene.add(this.castle);
      this.gateMaxHp = this.gateHp = 300 + (cfg.fortLevel || 2) * 22;
      for (const sec of Object.values(this.castle.userData.sections)) {
        sec.maxHp = sec.hp = 250 + (cfg.fortLevel || 2) * 24;
        sec.hp = sec.maxHp;
        this.walls.push(sec);
      }
      // moat water in front of the gate
      this.water = new Water(scene, { x: 0, z: -15, w: MOAT_HALF * 2, d: 18, y: 0.42 });
      for (const k of ['uDeep', 'uShallow', 'uSky', 'uSun']) {
        const map = { uDeep: 'waterDeep', uShallow: 'waterShallow', uSky: 'waterSky', uSun: 'sun' };
        this.water.uniforms[k].value.set(w[map[k]]);
      }
      this.water.uniforms.uSunDir.value.copy(sunDir);
      // drawbridge
      const bridge = new THREE.Group(); bridge.name = 'drawbridge';
      const bLen = Math.hypot(BRIDGE_Z1 - BRIDGE_Z0, 5.02);
      const bAng = Math.atan2(5.02, BRIDGE_Z1 - BRIDGE_Z0);
      const bMat = new THREE.MeshStandardMaterial({ color: '#8a6a48', roughness: 0.9, map: repeatTex(getTextures().wood, 2, 8), bumpMap: repeatTex(getTextures().woodBump, 2, 8), bumpScale: 0.6 });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE_HALF * 2, 0.3, bLen + 0.6), bMat);
      deck.position.set(0, 2.42, (BRIDGE_Z0 + BRIDGE_Z1) / 2); deck.rotation.x = bAng; deck.castShadow = true; deck.receiveShadow = true; bridge.add(deck);
      const postMat = new THREE.MeshStandardMaterial({ color: '#5d4530', roughness: 0.95 });
      for (const sx of [-1, 1]) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, bLen + 0.4), postMat);
        beam.position.set(sx * (BRIDGE_HALF - 0.15), 2.86, (BRIDGE_Z0 + BRIDGE_Z1) / 2); beam.rotation.x = bAng; beam.castShadow = true; bridge.add(beam);
        for (let k = 0; k <= 6; k++) {
          const z = lerp(BRIDGE_Z0, BRIDGE_Z1, k / 6);
          const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.22), postMat);
          p.position.set(sx * (BRIDGE_HALF - 0.15), bridgeY(z) + 0.62, z); p.castShadow = true; bridge.add(p);
        }
      }
      mergeStaticGroup(bridge);
      scene.add(bridge);
    }
    mark('castle');

    // opposing camp / home camp
    if (!this.hasCastle) {
      this.allyCamp = buildCamp(this.playerRole === 'attacker' ? FACTIONS[this.playerFaction] : FACTIONS[this.enemyFaction], scene);
      const enemyCamp = buildCamp(this.playerRole === 'attacker' ? FACTIONS[this.enemyFaction] : FACTIONS[this.playerFaction], scene);
      enemyCamp.rotation.y = Math.PI; enemyCamp.position.z = -124;
      mergeStaticGroup(this.allyCamp); mergeStaticGroup(enemyCamp);
    } else {
      this.allyCamp = buildCamp(FACTIONS[this.attackerSide === 'player' ? this.playerFaction : this.enemyFaction], scene);
      mergeStaticGroup(this.allyCamp);
    }

    mark('camp');
    // particles
    this.smoke = new ParticlePool(scene, { max: Q === 'low' ? 180 : 420, gravity: 0.35, drag: 0.9, grow: 0.4, map: 'smoke' });
    this.sparks = new ParticlePool(scene, { max: Q === 'low' ? 100 : 220, additive: true, gravity: -6, drag: 0.6, grow: 0, map: 'glow' });
    this.dust = new ParticlePool(scene, { max: Q === 'low' ? 140 : 320, gravity: -0.4, drag: 1.4, grow: 0.8, map: 'soft' });

    // weather particles
    this.initWeatherFX();

    // camps' fire embers
    if (this.smoke) {
      const pts = (this.allyCamp?.userData?.firePoints || []);
      this.firePoints = pts.map(p => p.clone());
      for (let i = 0; i < (this.castle?.userData.fires || []).length; i++) this.firePoints.push(this.castle.userData.fires[i].clone());
    } else this.firePoints = [];

    // arrows
    const arrowGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.95, 4); arrowGeo.translate(0, 0.475, 0);
    const arrowMat = new THREE.MeshBasicMaterial({ color: '#2a2016' });
    this.arrowMesh = new THREE.InstancedMesh(arrowGeo, arrowMat, 360); this.arrowMesh.frustumCulled = false; this.arrowMesh.count = 0; scene.add(this.arrowMesh);

    // deploy companies
    this.deployArmies();
    mark('deploy');

    // player avatar
    this.avatar = new PlayerAvatar(FACTIONS[this.playerFaction], scene);
    this.avatar.setVisible(true);
    const startPos = this.avatarSpawn();
    Object.assign(this.avatarSt, { x: startPos.x, y: this.groundY(startPos.x, startPos.z) + 0.02, z: startPos.z, heading: this.playerRole === 'attacker' ? 0 : Math.PI });
    this.heroYaw = this.playerRole === 'attacker' ? 0 : Math.PI;
    this.camYaw = this.playerRole === 'attacker' ? 0 : Math.PI;
    this.camTarget.set(0, 2, this.playerRole === 'attacker' ? 14 : -12);

    // siege engines
    if (this.isSiege) this.setupSiege();
    mark('avatar');

    // events
    this.bindEvents();
    this.resize();
    mark('resize');
    audio.init();
    mark('audio');
    audio.setMusicMode('battle');
    audio.startAmbience('battle');
    this.applyAudioVolumes();
    if (this.cb.onMessage) this.feed(this.objectiveText(), '');
    this.initMs = Math.round(performance.now() - initT0);
    window.__lastBattleInitMs = this.initMs;
  }

  applyAudioVolumes() {
    const s = this.cfg.settings || {};
    audio.setVolumes(s.music ?? 0.55, s.sfx ?? 0.75);
    audio.setMuted(!!s.muted);
  }

  initWeatherFX() {
    const kind = this.weather.fx;
    if (!kind || this.quality === 'low') return;
    const N = kind === 'rain' ? 1300 : 900;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 90; pos[i * 3 + 1] = Math.random() * 34; pos[i * 3 + 2] = (Math.random() - 0.5) * 90; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = kind === 'rain'
      ? new THREE.PointsMaterial({ color: '#c8d4e2', size: 0.14, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true })
      : new THREE.PointsMaterial({ color: '#ffffff', size: 0.42, transparent: true, opacity: 0.85, depthWrite: false, map: getTextures().soft, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; this.scene.add(pts);
    this.weatherFX = { kind, pts, pos, N };
  }

  avatarSpawn() {
    if (!this.hasCastle) return { x: 0, z: this.playerRole === 'attacker' ? 44 : -44 };
    return this.playerRole === 'attacker' ? { x: 0, z: 52 } : { x: 0, z: -40 };
  }

  // ============================================================ DEPLOYMENT ===
  deployArmies() {
    const cfg = this.cfg;
    this.world = new THREE.Group(); this.world.name = 'armies'; this.scene.add(this.world);
    this.allSoldiers = [];
    this.countScale = (cfg.countScale ?? 0.85) * (this.software ? 0.85 : 1);
    const playerCastle = this.hasCastle && this.playerRole === 'defender';
    const enemyCastle = this.hasCastle && this.enemyRole === 'defender';
    this.deployRoster('player', cfg.playerRoster || {}, this.playerFaction, playerCastle ? 'castle' : (this.hasCastle ? 'fieldAttack' : (this.playerRole === 'defender' ? 'fieldDefend' : 'fieldAttack')));
    this.deployRoster('enemy', cfg.enemyRoster || {}, this.enemyFaction, enemyCastle ? 'castle' : (this.hasCastle ? 'fieldAttack' : (this.enemyRole === 'defender' ? 'fieldDefend' : 'fieldAttack')));
    for (const side of ['player', 'enemy']) {
      const list = this.companies[side];
      if (!list.length) continue;
      if (this.hasCastle && this.roles(side) === 'defender') this.arrangeDefenders(side);
      else this.arrangeField(side);
    }
  }

  roles(side) { return side === 'player' ? this.playerRole : this.enemyRole; }

  deployRoster(side, roster, factionId, placement) {
    const faction = FACTIONS[factionId] || FACTIONS.aldermere;
    const byKind = { infantry: [], ranged: [], cavalry: [], special: [] };
    let total = 0;
    for (const [type, list] of Object.entries(roster)) {
      const u = UNITS[type]; if (!u || !Array.isArray(list)) continue;
      for (const entry of list) {
        const st = Math.max(0.12, Math.min(1, entry?.strength ?? 1));
        const n = clamp(Math.round(u.count * st * this.countScale), 3, 18);
        const kind = byKind[u.cls] ? u.cls : 'infantry';
        const company = this.makeCompany(side, type, u, factionId, faction, n, st, total++);
        byKind[kind].push(company);
        this.companies[side].push(company);
      }
    }
    this.lastByKind = this.lastByKind || {};
    this.lastByKind[side] = byKind;
  }

  makeCompany(side, type, u, factionId, faction, count, strength0, globalIndex) {
    const cav = u.cls === 'cavalry';
    const ranged = (u.ranged || 0) > 0 && (u.range || 0) > 0;
    const comp = {
      id: `${side}_${type}_${globalIndex}`, side, type, unit: u, factionId, faction,
      soldiers: [], initial: count, aliveCount: count, morale: clamp(76 + ((u.morale || 55) - 55) * 0.35, 40, 98),
      strength0, selected: false, mode: 'hold', anchor: { x: 0, z: 0 }, facing: 0, targetCompany: null,
      ranged, range: ranged ? (u.range || 0) * 0.74 : 0, speed: (u.speed || 4.2) * 1.02,
      meleeReach: cav ? 3.15 : 2.05, fireInterval: u.id.includes('crossbow') ? 4.2 : u.id.includes('longbow') ? 2.5 : 2.8,
      cav, wall: null, routed: false, dead: false, batch: null, index: globalIndex, charging: false,
    };
    for (let i = 0; i < count; i++) {
      const hp = Math.round(u.hp * 1.28);
      const s = {
        x: 0, y: 0, z: 0, heading: 0, hp, maxHp: hp, alive: true, cooldown: rand(2.2, 0.2), attackT: 0, moveAmt: 0,
        phase: rand(6, 0), weaponTilt: 0, aiming: false, retarget: rand(0.9, 0), target: null, targetT: 0,
        company: comp, idx: i, climbing: false, climbT: 0, ladder: null, onWall: false, wallSec: null,
        moving: false, speed: comp.speed * rand(1.07, 0.93), wallX: 0, wallZ: 0,
      };
      comp.soldiers.push(s); this.allSoldiers.push(s);
    }
    comp.batch = new SoldierBatch(u, faction, count, { group: this.world, castShadow: this.quality !== 'low' });
    comp.batch.mesh = comp.batch.parts[0].mesh;
    return comp;
  }

  formationCols(count, cav) { return clamp(Math.ceil(Math.sqrt(count * (cav ? 2.4 : 1.9))), 2, cav ? 6 : 6); }

  placeInFormation(comp, anchorX, anchorZ, facing, startIdx = 0) {
    const cols = this.formationCols(comp.initial, comp.cav);
    const sx = comp.cav ? 1.9 : 1.28, sz = comp.cav ? 2.6 : 1.5;
    const cosF = Math.cos(facing), sinF = Math.sin(facing);
    for (let i = 0; i < comp.soldiers.length; i++) {
      const s = comp.soldiers[i];
      if (s.onWall) continue;
      const k = i + startIdx;
      const col = k % cols, row = Math.floor(k / cols);
      const ox = (col - (cols - 1) / 2) * sx, oz = row * sz;
      const wx = anchorX + ox * cosF + oz * sinF;
      const wz = anchorZ - ox * sinF + oz * cosF;
      s.x = wx; s.z = wz; s.y = this.groundY(wx, wz) + (comp.cav ? 0 : 0); s.heading = facing;
    }
  }

  arrangeField(side) {
    const role = this.roles(side);
    const attacker = role === 'attacker';
    const byKind = this.lastByKind[side];
    const face = attacker ? 0 : Math.PI;
    const zBase = this.hasCastle ? (attacker ? 40 : -40) : (attacker ? 26 : -26);
    const dir = attacker ? -1 : 1;
    // ranged line
    const rc = byKind.ranged.length;
    byKind.ranged.forEach((c, i) => {
      const x = rc === 1 ? 0 : -24 + (i / (rc - 1)) * 48;
      const z = zBase - dir * 0 ; // placeholder, adjusted below
      const zz = zBase + (attacker ? 12 : -12) + (Math.floor(i / 4)) * 5 * (attacker ? 1 : -1);
      c.anchor = { x: clamp(x, -30, 30), z: zz }; c.facing = face; c.mode = 'hold';
      this.placeInFormation(c, c.anchor.x, c.anchor.z, face);
    });
    // infantry line
    const ic = byKind.infantry.length;
    byKind.infantry.forEach((c, i) => {
      const row = Math.floor(i / 5), colIdx = i % 5;
      const perRow = Math.min(5, Math.max(1, ic - row * 5));
      const x = perRow === 1 ? 0 : -22 + (colIdx / (perRow - 1)) * 44;
      const z = zBase + dir * (row * 8);
      c.anchor = { x, z }; c.facing = face; c.mode = 'hold';
      this.placeInFormation(c, x, z, face);
    });
    // cavalry on flanks
    byKind.cavalry.forEach((c, i) => {
      const sx = i % 2 === 0 ? -1 : 1;
      const x = sx * (31 + Math.floor(i / 2) * 6), z = zBase + (attacker ? 15 : -15) + dir * Math.floor(i / 2) * 4;
      c.anchor = { x, z }; c.facing = face; c.mode = 'hold';
      this.placeInFormation(c, x, z, face);
    });
    // specials / siege crew in the rear
    byKind.special.forEach((c, i) => {
      const x = -8 + i * 8, z = zBase - (attacker ? 1 : -1) * 20 + dir * 4;
      c.anchor = { x, z }; c.facing = face; c.mode = 'hold';
      this.placeInFormation(c, x, z, face);
    });
  }

  arrangeDefenders(side) {
    const byKind = this.lastByKind[side];
    // melee hold the gate courtyard
    byKind.infantry.forEach((c, i) => {
      const x = -20 + (i % 5) * 10, z = -35.5 - Math.floor(i / 5) * 6.5;
      c.anchor = { x, z }; c.facing = Math.PI; c.mode = 'hold';
      this.placeInFormation(c, x, z, Math.PI);
    });
    byKind.cavalry.forEach((c, i) => {
      const x = -15 + (i % 4) * 10, z = -52 - Math.floor(i / 4) * 6;
      c.anchor = { x, z }; c.facing = Math.PI; c.mode = 'hold';
      this.placeInFormation(c, x, z, Math.PI);
    });
    byKind.special.forEach((c, i) => {
      const x = -6 + i * 6, z = -58;
      c.anchor = { x, z }; c.facing = Math.PI; c.mode = 'hold';
      this.placeInFormation(c, x, z, Math.PI);
    });
    // ranged: most man the walls, the rest shoot from the ward
    const rc = byKind.ranged.length;
    byKind.ranged.forEach((c, i) => {
      const onWall = (i % 3) !== 2 && rc > 0 && this.walls.length > 0;
      if (onWall) {
        const sec = this.walls[i % this.walls.length];
        c.anchor = { x: sec.cx, z: -38 }; c.facing = Math.PI; c.mode = 'hold'; c.wall = true;
        c.wallSectionId = sec.id;
        const n = c.soldiers.length, cols = Math.min(4, Math.ceil(n / 2));
        const span = Math.min(sec.w - 4.5, 7.6);
        c.soldiers.forEach((s, k) => {
          const col = k % cols, row = Math.floor(k / cols);
          s.onWall = true; s.wallSec = sec.id;
          s.x = clamp(sec.cx + (col - (cols - 1) / 2) * (span / 3), sec.x0 + 1.4, sec.x1 - 1.4);
          s.z = -27.25 - row * 0.85; s.y = WALL_TOP + 0.12;
          s.wallX = s.x; s.wallZ = s.z; s.heading = Math.PI;
        });
      } else {
        const x = -14 + (i % 4) * 9, z = -47 - Math.floor(i / 4) * 5;
        c.anchor = { x, z }; c.facing = Math.PI; c.mode = 'hold';
        this.placeInFormation(c, x, z, Math.PI);
      }
    });
  }

  // ========================================================= SIEGE ENGINES ====
  setupSiege() {
    const side = this.attackerSide;
    const faction = FACTIONS[this.attackerFaction] || FACTIONS.aldermere;
    const fort = this.cfg.fortLevel || 2;
    // ram
    const ram = new THREE.Group();
    const ramMesh = buildSiegeEngine('ram', faction);
    mergeStaticGroup(ramMesh, { exclude: new Set([ramMesh.userData?.log]) });
    ram.add(ramMesh);
    ram.position.set(0, 0.02, 34); this.scene.add(ram);
    this.siege.ram = { group: ram, mesh: ramMesh, z: 34, stopZ: -22.4, arrived: false, hitTimer: 1.2, swing: 0, hp: 100 };
    // trebuchets
    const tx = [-17, 17];
    for (let i = 0; i < 2; i++) {
      const m = buildSiegeEngine('trebuchet', faction);
      mergeStaticGroup(m, { exclude: new Set([m.userData?.arm]) });
      m.position.set(tx[i], 0.1, 63); m.rotation.y = (i === 0 ? -0.06 : 0.06);
      this.scene.add(m);
      this.siege.trebuchets.push({ mesh: m, x: tx[i], z: 63, timer: 4.5 + i * 3.2, armT: -1, targetX: 0 });
    }
    // ladders
    for (const lx of LADDERS) {
      const g = this.buildLadder(lx);
      this.scene.add(g);
      this.siege.ladders.push({ x: lx, group: g });
    }
  }

  buildLadder(lx) {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: '#8b6a44', roughness: 0.92 });
    const H = 11.2;
    for (const sx of [-0.42, 0.42]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, H, 0.14), wood);
      rail.position.set(sx, H / 2, 0); rail.castShadow = true; g.add(rail);
    }
    for (let i = 0; i < 17; i++) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.95, 5), wood);
      rung.rotation.z = Math.PI / 2; rung.position.set(0, 0.5 + i * 0.63, 0); rung.castShadow = true; g.add(rung);
    }
    g.position.set(lx, PLATEAU, -24.65); g.rotation.x = -0.24;
    mergeStaticGroup(g);
    return g;
  }

  // ================================================================ INPUT ====
  bindEvents() {
    const el = this.canvas;
    this._ev = [];
    const on = (t, ev, fn, opts) => { t.addEventListener(ev, fn, opts); this._ev.push([t, ev, fn, opts]); };

    on(window, 'resize', () => this.resize());
    on(window, 'keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      this.keys[e.code] = true;
      if (e.code === 'Space') { e.preventDefault(); if (this.camMode === 'hero') this.playerAttack(); }
      if (e.code === 'KeyC') this.toggleCamera();
      if (e.code === 'Digit0') this.selectAll();
      if (/^Digit[1-9]$/.test(e.code)) this.selectByIndex(parseInt(e.code.slice(5), 10) - 1, e.shiftKey);
      if (e.code === 'KeyQ') this.cmd('advance');
      if (e.code === 'KeyE') this.cmd('charge');
      if (e.code === 'KeyF') this.cmd('hold');
      if (e.code === 'KeyR') this.cmd('assault');
      if (e.code === 'KeyG') this.cmd('rally');
      if (e.code === 'Escape') { e.preventDefault(); this.cb.onPauseRequest?.(); }
    });
    on(window, 'keyup', (e) => { this.keys[e.code] = false; });
    on(window, 'blur', () => { this.keys = {}; this.mouse.down = false; });

    const local = (e) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    on(el, 'contextmenu', (e) => e.preventDefault());
    on(el, 'pointerdown', (e) => {
      el.setPointerCapture?.(e.pointerId);
      const p = local(e);
      this.mouse.down = true; this.mouse.button = e.button; this.mouse.downX = p.x; this.mouse.downY = p.y; this.mouse.lastX = p.x; this.mouse.lastY = p.y; this.mouse.moved = 0; this.mouse.x = p.x; this.mouse.y = p.y;
    });
    on(el, 'pointermove', (e) => {
      const p = local(e); const dx = p.x - this.mouse.lastX, dy = p.y - this.mouse.lastY;
      this.mouse.x = p.x; this.mouse.y = p.y;
      if (this.mouse.down) {
        this.mouse.moved += Math.abs(dx) + Math.abs(dy);
        if (this.camMode === 'commander') {
          if (this.mouse.button === 0 && this.mouse.moved > 8) this.camYaw -= dx * 0.005;
          else if (this.mouse.button === 1 || this.mouse.button === 2) { this.camTarget.x -= Math.cos(this.camYaw) * dx * 0.09; this.camTarget.z += Math.sin(this.camYaw) * dx * 0.09; this.camTarget.x -= Math.sin(this.camYaw) * dy * 0.09; this.camTarget.z -= Math.cos(this.camYaw) * dy * 0.09; }
        } else {
          this.heroYaw -= dx * 0.0052; this.heroPitch = clamp(this.heroPitch + dy * 0.003, 0.05, 0.85);
        }
      }
      this.mouse.lastX = p.x; this.mouse.lastY = p.y;
    });
    on(el, 'pointerup', (e) => {
      const wasDown = this.mouse.down; const moved = this.mouse.moved; const btn = this.mouse.button;
      this.mouse.down = false;
      if (!wasDown || moved > 9) return;
      const p = local(e);
      if (e.button === 0) {
        if (this.camMode === 'hero') { this.playerAttack(); return; }
        const own = this.companyAt(p.x, p.y, 'player');
        if (own) { this.selectCompany(own, e.shiftKey); return; }
        const en = this.companyAt(p.x, p.y, 'enemy');
        if (en && this.selected.length) { this.issueCharge(en); return; }
        if (!e.shiftKey) this.clearSelection();
      } else if (e.button === 2) {
        this.commandAtScreen(p.x, p.y);
      }
    });
    on(el, 'wheel', (e) => {
      e.preventDefault();
      const f = Math.exp(e.deltaY * 0.0011);
      if (this.camMode === 'commander') this.camDist = clamp(this.camDist * f, 16, 135);
      else this.camDistHero = clamp((this.camDistHero || 9.4) * f, 5.5, 20);
    }, { passive: false });
    on(el, 'pointerleave', () => { this.mouse.down = false; });
  }

  resize() {
    const w = this.container.clientWidth || window.innerWidth, h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const px = h * (this.renderer.getPixelRatio ? 1 : 1) * 0.9;
    const scale = (h * this.renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    if (this.smoke) this.smoke.setScale(scale); if (this.sparks) this.sparks.setScale(scale); if (this.dust) this.dust.setScale(scale);
  }

  projectToScreen(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    if (v.z > 1 || v.z < -1) return null;
    return { x: (v.x * 0.5 + 0.5) * this.container.clientWidth, y: (-v.y * 0.5 + 0.5) * this.container.clientHeight };
  }

  companyCentroid(c) {
    let x = 0, z = 0, n = 0, y = 0;
    for (const s of c.soldiers) { if (!s.alive) continue; x += s.x; y += s.y; z += s.z; n++; }
    if (!n) return null;
    return { x: x / n, y: y / n, z: z / n, n };
  }

  companyAt(px, py, side) {
    let best = null, bd = 52;
    for (const c of this.companies[side]) {
      if (c.dead) continue;
      const cen = this.companyCentroid(c); if (!cen) continue;
      const proj = this.projectToScreen(cen.x, cen.y + (c.cav ? 2.6 : 1.5), cen.z);
      if (!proj) continue;
      const d = Math.hypot(proj.x - px, proj.y - py);
      const radius = clamp(2600 / Math.max(8, this.camera.position.distanceTo(new THREE.Vector3(cen.x, cen.y, cen.z))), 30, 90);
      if (d < Math.min(bd + 20, radius + 16) && d < bd + 20) { bd = d; best = c; }
    }
    return best;
  }

  rayToGround(px, py, planeY = 0) {
    const ndc = new THREE.Vector2((px / this.container.clientWidth) * 2 - 1, -(py / this.container.clientHeight) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.camera);
    // intersect with terrain approx by marching the ray
    let t = 0; const o = ray.ray.origin, d = ray.ray.direction; let prev = null;
    for (let i = 0; i < 500; i++) {
      t += 0.9; const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (y < -30) break;
      if (y <= this.groundY(x, z) + 0.05) {
        if (prev) { const k = (prev.y - this.groundY(prev.x, prev.z)) / Math.max(0.001, (prev.y - this.groundY(prev.x, prev.z)) - (y - this.groundY(x, z))); return { x: lerp(prev.x, x, k), z: lerp(prev.z, z, k) }; }
        return { x, z };
      }
      if (Math.abs(x) > 200 || Math.abs(z) > 220) break;
      prev = { x, y, z };
    }
    if (Math.abs(d.y) > 0.001) { const tt = (planeY - o.y) / d.y; if (tt > 0) { const x = o.x + d.x * tt, z = o.z + d.z * tt; return { x: clamp(x, -100, 100), z: clamp(z, -95, 110) }; } }
    return null;
  }

  selectCompany(comp, additive = false) {
    if (!comp || comp.dead || comp.side !== 'player') return;
    if (!additive) for (const c of this.selected) c.selected = false;
    if (additive && comp.selected) comp.selected = false; else comp.selected = true;
    this.selected = this.companies.player.filter(c => c.selected && !c.dead);
    audio.playSfx('uiClick');
    this.emitHud(true);
  }
  selectByIndex(i, additive) { const c = this.companies.player[i]; if (c && !c.dead) this.selectCompany(c, additive); }
  selectAll() { for (const c of this.companies.player) c.selected = !c.dead; this.selected = this.companies.player.filter(c => c.selected); audio.playSfx('uiClick'); this.emitHud(true); }
  clearSelection() { for (const c of this.selected) c.selected = false; this.selected = []; this.emitHud(true); }

  commandAtScreen(px, py) {
    if (!this.selected.length) return;
    const en = this.companyAt(px, py, 'enemy');
    if (en) { this.issueCharge(en); return; }
    const own = this.companyAt(px, py, 'player');
    if (own) { this.selectCompany(own, false); return; }
    const g = this.rayToGround(px, py); if (g) this.issueMove(g.x, g.z);
  }

  issueMove(x, z) {
    const list = this.selected.filter(c => !c.routed && !c.dead);
    if (!list.length) return;
    x = clamp(x, -72, 72); z = clamp(z, this.hasCastle ? -84 : -70, 88);
    list.forEach((c, i) => {
      const offs = list.length > 1 ? this.blobOffset(i, list.length) : { x: 0, z: 0 };
      c.mode = 'advance'; c.targetCompany = null; c.charging = false;
      c.moveTarget = { x: clamp(x + offs.x, -74, 74), z: clamp(z + offs.z, this.hasCastle ? -84 : -70, 88) };
      c.facing = yawOfDir(c.moveTarget.x - c.anchor.x, c.moveTarget.z - c.anchor.z);
    });
    this.marker = this.marker || this.makeMarker();
    this.marker.position.set(x, this.groundY(x, z) + 0.12, z); this.marker.visible = true; this.markerT = 1.2;
    audio.playSfx('uiClick');
    this.emitHud(true);
  }
  blobOffset(i, n) {
    if (n <= 1) return { x: 0, z: 0 };
    const cols = Math.ceil(Math.sqrt(n)); return { x: ((i % cols) - (cols - 1) / 2) * 6.5, z: (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 5.5 };
  }
  makeMarker() {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.05, 28), new THREE.MeshBasicMaterial({ color: '#f3d98d', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; g.add(ring);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.7, 1.9, 28), new THREE.MeshBasicMaterial({ color: '#f3d98d', transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
    ring2.rotation.x = -Math.PI / 2; g.add(ring2);
    this.scene.add(g); g.visible = false; return g;
  }

  issueCharge(target) {
    const list = this.selected.filter(c => !c.routed && !c.dead);
    if (!list.length) return;
    for (const c of list) {
      c.mode = 'charge'; c.charging = true; c.moveTarget = null;
      c.targetCompany = target || this.nearestEnemyCompany(c);
    }
    const name = target ? target.unit.name : 'the enemy';
    this.feed(`Orders: charge ${name}!`, 'war');
    audio.playSfx('chargeCry', { gain: 0.55 });
    this.emitHud(true);
  }

  nearestEnemyCompany(comp) {
    const cen = this.companyCentroid(comp); if (!cen) return null;
    let best = null, bd = 1e9;
    for (const e of this.companies.enemy) {
      if (e.dead || e.routed) continue;
      const ec = this.companyCentroid(e); if (!ec) continue;
      const d = Math.hypot(ec.x - cen.x, ec.z - cen.z);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  cmd(order) {
    audio.init();
    let list = this.selected.filter(c => !c.routed && !c.dead);
    if (order === 'rally') { this.doRally(); return; }
    const autoAll = !list.length;
    if (autoAll) list = this.companies.player.filter(c => !c.dead);
    if (!list.length) return;
    if (order === 'hold') {
      for (const c of list) {
        // keep current position as new anchor
        let ax = 0, az = 0, n = 0; for (const s of c.soldiers) if (s.alive && !s.onWall) { ax += s.x; az += s.z; n++; }
        if (n) { c.anchor.x = ax / n; c.anchor.z = az / n; }
        c.mode = 'hold'; c.moveTarget = null; c.targetCompany = null; c.charging = false;
      }
      this.feed('Orders: hold the line!', '');
    } else if (order === 'advance') {
      let ex = 0, ez = 0, n = 0;
      for (const e of this.companies.enemy) { if (e.dead || e.routed) continue; const c = this.companyCentroid(e); if (c) { ex += c.x; ez += c.z; n++; } }
      if (n) { ex /= n; ez /= n; } else { ex = 0; ez = -34; }
      list.forEach((c, i) => {
        const cen = this.companyCentroid(c) || c.anchor;
        const dx = ex - cen.x, dz = ez - cen.z, d = Math.hypot(dx, dz) || 1;
        const step = Math.min(22, Math.max(4, d * 0.45));
        const offs = list.length > 1 ? this.blobOffset(i, list.length) : { x: 0, z: 0 };
        c.mode = 'advance'; c.charging = false; c.targetCompany = null;
        c.moveTarget = { x: clamp(cen.x + (dx / d) * step + offs.x, -74, 74), z: clamp(cen.z + (dz / d) * step + offs.z, this.hasCastle ? -84 : -70, 88) };
        c.facing = yawOfDir(dx, dz);
      });
      this.feed('Orders: advance!', '');
    } else if (order === 'charge') {
      const first = list[0]; const tgt = this.nearestEnemyCompany(first);
      this.issueCharge(tgt);
      return;
    } else if (order === 'assault') {
      for (const c of list) { c.mode = 'assault'; c.charging = false; c.targetCompany = null; c.moveTarget = null; }
      this.feed(this.roles('player') === 'attacker' ? 'Orders: storm the walls! Ladders forward!' : 'Orders: sally out and drive them back!', 'war');
      audio.playSfx('hornCall', { gain: 0.5 });
    }
    this.emitHud(true);
  }

  doRally() {
    if (this.rallyCd > 0) { audio.playSfx('uiDeny'); return; }
    this.rallyCd = 22;
    const ax = this.avatarSt.x, az = this.avatarSt.z;
    let affected = 0;
    for (const c of this.companies.player) {
      if (c.dead) continue;
      const cen = this.companyCentroid(c); if (!cen) continue;
      const d = Math.hypot(cen.x - ax, cen.z - az);
      if (d > 42) continue;
      affected++;
      if (c.routed && d > 26) continue;
      c.morale = Math.min(100, c.morale + 20);
      if (c.routed) { c.routed = false; c.mode = 'hold'; for (const s of c.soldiers) { s.target = null; } this.feed(`${c.unit.name} rallies to your banner!`, 'good'); }
    }
    audio.playSfx('horn', { gain: 0.7 });
    this.feed(affected ? `Rallying cry! ${affected} companies take heart.` : 'You rally your guard.', 'good');
    // visual pulse
    this.spawnBurst(ax, this.groundY(ax, az) + 0.4, az, 22, [1, 0.85, 0.45], [0.9, 0.7, 0.2], 1.1, 0.3, 2.2, this.sparks);
    this.emitHud(true);
  }

  toggleCamera() {
    if (this.koTimer > 0) return;
    this.camMode = this.camMode === 'commander' ? 'hero' : 'commander';
    audio.playSfx('uiOpen');
    this.emitHud(true);
  }

  // ================================================================ LOOP =====
  start() {
    this.clock = new THREE.Clock();
    this.lastHudKey = '';
    this._lastFrameMs = performance.now();
    const STEP = 1 / 30;
    const loop = () => {
      if (this.disposed) return;
      this.frameHandle = requestAnimationFrame(loop);
      const nowMs = performance.now();
      // Decouple simulation from render rate: on slow (software) renderers we
      // run several fixed sub-steps so the battle keeps real-time pace.
      const realDt = Math.min(0.45, Math.max(0, (nowMs - this._lastFrameMs) / 1000));
      this._lastFrameMs = nowMs;
      if (!this.paused) {
        let remain = realDt, steps = 0;
        while (remain > 1e-4 && steps < 14) {
          const d = Math.min(STEP, remain);
          this.update(d);
          remain -= d; steps++;
        }
      }
      this.updateCamera(realDt || STEP);
      this.renderer.render(this.scene, this.camera);
    };
    this.frameHandle = requestAnimationFrame(loop);
  }

  update(dt) {
    this.time += dt;
    this.updateAmbientFX(dt);
    if (this.finished) {
      this.finishTime += dt;
      this.updateParticles(dt); this.updateArrows(dt); this.updateSiege(dt, true);
      for (const c of [...this.companies.player, ...this.companies.enemy]) c.batch.update(c.soldiers, this.time, dt);
      if (!this.resultSent && this.finishTime > 1.6) { this.resultSent = true; this.cb.onEnd?.(this.buildResult()); }
      return;
    }
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    this.rallyCd = Math.max(0, this.rallyCd - dt); this.attackCd = Math.max(0, this.attackCd - dt);
    if (this.markerT > 0) { this.markerT -= dt; this.marker.position.y += dt * 0.6; this.marker.rotation.y += dt * 2.2; if (this.markerT <= 0) this.marker.visible = false; }

    this.updateAvatar(dt);
    this.retargetTimer -= dt;
    if (this.retargetTimer <= 0) { this.retargetTimer = 0.42; this.retargetAll(); }
    for (const side of ['player', 'enemy']) {
      for (const comp of this.companies[side]) {
        if (comp.dead) { if (!comp._lain) { comp._lain = true; } continue; }
        this.updateCompany(comp, dt);
        this.updateSoldierAI(comp, dt);
        comp.batch.update(comp.soldiers, this.time, dt);
      }
    }
    this.updateArrows(dt);
    if (this.isSiege) this.updateSiege(dt, false);
    this.updateParticles(dt);
    this.sky.update(dt, this.camera);
    if (this.water) this.water.update(dt);
    this.updateWeatherFX(dt);

    this.checkTimer = (this.checkTimer || 0) - dt;
    if (this.checkTimer <= 0) {
      this.checkTimer = 0.45;
      this.checkEnd();
    }
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) { this.hudTimer = 0.12; this.emitHud(); }
  }

  updateAmbientFX(dt) {
    this.ambientT = (this.ambientT || 0) - dt;
    if (this.ambientT > 0) return;
    this.ambientT = this.weatherKey === 'clear' ? 0.16 : 0.24;
    // camp fires
    for (const p of this.firePoints) {
      if (Math.random() < 0.8) this.smoke.spawn({ x: p.x + rand(0.3, -0.3), y: p.y + 0.4, z: p.z + rand(0.3, -0.3), vx: rand(0.5, -0.2), vy: rand(2.2, 1.2), vz: rand(0.3, -0.3) + 0.5, life: rand(2.6, 1.6), size0: 0.5, size1: 2.4, alpha: 0.32, color0: [0.55, 0.5, 0.46], color1: [0.3, 0.3, 0.32] });
      if (Math.random() < 0.6) this.sparks.spawn({ x: p.x, y: p.y + 0.3, z: p.z, vx: rand(0.8, -0.8), vy: rand(2.6, 1.0), vz: rand(0.8, -0.8), life: rand(0.9, 0.4), size0: 0.3, size1: 0.1, alpha: 0.9, color0: [1, 0.7, 0.25], color1: [0.8, 0.2, 0.05] });
    }
    // drifting battle smoke / mist over the field
    if (Math.random() < 0.6) {
      const x = rand(70, -70), z = rand(80, -10);
      this.smoke.spawn({ x, y: this.groundY(x, z) + rand(1.5, 0.2), z, vx: rand(0.7, 0.1), vy: rand(0.3, 0.05), vz: rand(0.25, -0.1), life: rand(8, 5), size0: 2.2, size1: 6.5, alpha: 0.07, color0: [0.75, 0.72, 0.68], color1: [0.55, 0.55, 0.56] });
    }
  }

  // ============================================================== TARGETING ===
  retargetAll() {
    const sides = ['player', 'enemy'];
    for (const side of sides) {
      const foe = side === 'player' ? 'enemy' : 'player';
      const foeComps = this.companies[foe];
      for (const comp of this.companies[side]) {
        if (comp.dead || comp.routed) continue;
        const melee = !comp.ranged;
        // build candidate list
        const pool = [];
        for (const fc of foeComps) {
          if (fc.dead || fc.routed) continue;
          for (const s of fc.soldiers) {
            if (!s.alive) continue;
            if (melee && s.onWall) continue;
            pool.push(s);
          }
        }
        const forced = comp.targetCompany && comp.targetCompany.side === foe && !comp.targetCompany.dead && !comp.targetCompany.routed ? comp.targetCompany : null;
        for (const s of comp.soldiers) {
          if (!s.alive || s.onWall) continue;
          if (s.climbing) continue;
          let forcedTarget = null;
          if (forced) {
            let bd = 1e9;
            for (const fs of forced.soldiers) {
              if (!fs.alive || (melee && fs.onWall)) continue;
              const d = (fs.x - s.x) ** 2 + (fs.z - s.z) ** 2;
              if (d < bd) { bd = d; forcedTarget = fs; }
            }
            if (forcedTarget && (comp.mode === 'charge' || comp.mode === 'assault' || bd < (comp.range + 12) ** 2 || bd < 900)) { s.target = forcedTarget; continue; }
          }
          // keep current target if still valid and near
          if (s.target && s.target.alive && !s.target.company.routed && !(melee && s.target.onWall)) {
            const d2 = (s.target.x - s.x) ** 2 + (s.target.z - s.z) ** 2;
            if (d2 < 30 * 30) continue;
          }
          let best = null, bd = comp.ranged ? (comp.range + 6) ** 2 : 24 * 24;
          for (const t of pool) {
            const d = (t.x - s.x) ** 2 + (t.z - s.z) ** 2;
            if (d < bd) { bd = d; best = t; }
          }
          // defenders inside walls should engage enemies that enter, attackers outside shouldn't chase wall archers as melee (excluded already)
          s.target = best;
        }
      }
    }
  }

  // ============================================================== COMPANIES ===
  updateCompany(comp, dt) {
    // enemy offensive AI when player is the defender
    if (comp.side === 'enemy' && this.roles('enemy') === 'attacker') {
      comp.aiT = (comp.aiT ?? (2 + comp.index * 0.6)) - dt;
      if (comp.aiT <= 0) {
        comp.aiT = 3;
        if (comp.ranged) {
          if (comp.mode === 'hold' || !comp.moveTarget) { comp.mode = 'advance'; comp.moveTarget = { x: clamp(comp.anchor.x + rand(6, -6), -24, 24), z: -3.2 - (comp.index % 3) * 2 }; }
        } else if (!comp.cav && comp.mode === 'hold') {
          comp.mode = 'assault';
        }
      }
    }
    if (comp.mode === 'advance' && comp.moveTarget) {
      const dx = comp.moveTarget.x - comp.anchor.x, dz = comp.moveTarget.z - comp.anchor.z, d = Math.hypot(dx, dz);
      const step = comp.speed * 0.92 * dt;
      if (d <= step + 0.1) { comp.anchor.x = comp.moveTarget.x; comp.anchor.z = comp.moveTarget.z; comp.moveTarget = null; if (!(comp.side === 'enemy' && this.roles('enemy') === 'attacker' && comp.ranged)) comp.mode = 'hold'; }
      else { comp.anchor.x += dx / d * step; comp.anchor.z += dz / d * step; comp.facing = yawOfDir(dx, dz); }
    }
  }

  // ============================================================ SOLDIER AI ===
  groundY(x, z) {
    let y = this.rawY(x, z);
    if (this.hasCastle && Math.abs(x) <= BRIDGE_HALF && z <= BRIDGE_Z1 && z >= BRIDGE_Z0 + 0.0001) y = Math.max(y, bridgeY(z) + 0.06);
    return y;
  }

  entranceAt(x) {
    if (this.gateBroken && Math.abs(x) < 2.5) return true;
    for (const sec of this.breaches.values()) if (x > sec.x0 + 1.3 && x < sec.x1 - 1.3) return true;
    return false;
  }
  hasEntrance() { return this.gateBroken || this.breaches.size > 0; }
  pickEntrance(x, z) {
    let best = null, bd = 1e9;
    if (this.gateBroken) { best = { gate: true, cx: 0 }; bd = Math.hypot(x, z + 28); }
    for (const sec of this.breaches.values()) {
      const d = Math.hypot(x - sec.cx, z + 28) - 2;
      if (d < bd) { bd = d; best = { gate: false, cx: sec.cx }; }
    }
    return best;
  }

  canMove(nx, nz) {
    if (Math.abs(nx) > 112 || nz > 104 || nz < -88) return false;
    if (this.hasCastle) {
      if (nz > -29.85 && nz < -26.15 && Math.abs(nx) < 41) { if (!this.entranceAt(nx)) return false; }
      if (nz <= -29.85) {
        if (Math.abs(nx) > 38.1) return false;
        if (Math.abs(nx) < KEEP_ZONE.x && nz < KEEP_ZONE.z2 && nz > KEEP_ZONE.z1) return false;
      }
      if (nz > -24.6 && nz < -5.4 && Math.abs(nx) > BRIDGE_HALF && Math.abs(nx) < MOAT_HALF) return false;
      if (nx > 50 && nz > 50 && nz < 100) return false;
    }
    return true;
  }

  steerTo(s, gx, gz, speed, dt) {
    const dx = gx - s.x, dz = gz - s.z, d = Math.hypot(dx, dz);
    if (d < 0.001) return 0;
    const step = Math.min(d, speed * dt);
    const nx = s.x + (dx / d) * step, nz = s.z + (dz / d) * step;
    if (this.canMove(nx, nz)) { s.x = nx; s.z = nz; }
    else if (this.canMove(nx, s.z) && this.canMove(s.x + Math.sign(dx) * 0.01, s.z)) s.x = nx;
    else if (this.canMove(s.x, nz) && this.canMove(s.x, s.z + Math.sign(dz) * 0.01)) s.z = nz;
    else return 0;
    s.y = this.groundY(s.x, s.z);
    s.heading = turnToward(s.heading, yawOfDir(dx, dz), dt * 9);
    return d;
  }

  faceDir(s, dx, dz, dt) {
    if (Math.abs(dx) + Math.abs(dz) < 0.001) return;
    s.heading = turnToward(s.heading, yawOfDir(dx, dz), dt * 10);
  }

  slotPos(comp, s) {
    const cols = this.formationCols(comp.initial, comp.cav);
    const sx = comp.cav ? 1.9 : 1.28, sz = comp.cav ? 2.6 : 1.5;
    const col = s.idx % cols, row = Math.floor(s.idx / cols);
    const ox = (col - (cols - 1) / 2) * sx, oz = row * sz;
    const cosF = Math.cos(comp.facing), sinF = Math.sin(comp.facing);
    let x = comp.anchor.x + ox * cosF + oz * sinF, z = comp.anchor.z - ox * sinF + oz * cosF;
    x = clamp(x, -72, 72);
    return { x, z };
  }

  goClimb(comp, s, dt) {
    const lx = LADDERS[(comp.index + Math.floor(s.idx / 8)) % LADDERS.length];
    const bx = lx, bz = -23.5;
    const d = Math.hypot(s.x - bx, s.z - bz);
    if (d < 1.7) {
      s.climbing = true; s.climbT = 0; s.climbDur = rand(4.3, 3.3); s.climbX = lx; s.target = null;
      this.sfx('ladderClatter', lx, -25, 0.4);
      return true;
    }
    // route around the moat if needed
    let gx = bx, gz = bz;
    if (s.z > -5.3 && s.z < 4 && Math.abs(s.x) < MOAT_HALF + 0.5 && Math.abs(bx) > MOAT_HALF) {
      // step sideways first, then forward along dry bank
      if (Math.abs(s.x) < MOAT_HALF + 1.5) { gx = Math.sign(bx) * (MOAT_HALF + 2.6); gz = Math.max(-4.2, Math.min(s.z, 0.5)); }
    }
    this.steerTo(s, gx, gz, comp.speed * 1.14, dt);
    return true;
  }

  advanceClimb(s, dt) {
    s.climbT += dt / s.climbDur;
    const t = s.climbT, lx = s.climbX;
    if (t < 0.58) { const k = t / 0.58; s.x = lx; s.z = -24.4 - 3.6 * k; s.y = PLATEAU + (WALL_TOP + 1.3 - PLATEAU) * k; s.heading = 0; }
    else { const k = (t - 0.58) / 0.42; s.x = lx; s.z = -28.0 - 3.9 * k; s.y = lerp(WALL_TOP + 1.3, PLATEAU, k * k); s.heading = 0; }
    s.moveAmt = 0.75; s.moving = true;
    if (t >= 1) { s.climbing = false; s.z = -31.9; s.y = this.groundY(s.x, s.z); s.moveAmt = 0; }
  }

  routMove(comp, s, dt) {
    if (this.roles(comp.side) === 'attacker') {
      this.steerTo(s, s.x + ((s.idx % 5) - 2) * 1.6, 104, comp.speed * 1.28, dt);
    } else if (this.hasCastle) {
      if (s.z > -29.5) {
        if (this.gateBroken) { if (Math.abs(s.x) > 2.2) this.steerTo(s, 0, -30.5, comp.speed, dt); else this.steerTo(s, 0, -33, comp.speed, dt); }
        else if (this.breaches.size) { const b = [...this.breaches.values()][0]; this.steerTo(s, b.cx, -31, comp.speed, dt); }
        else this.steerTo(s, s.x * 0.8, 102, comp.speed * 1.2, dt);
      } else {
        const side = s.x >= 0 ? 1 : -1;
        if (this.hasEntrance() && Math.abs(s.x) > 18) this.steerTo(s, 0, -31.2, comp.speed, dt);
        else this.steerTo(s, side * (16 + (s.idx % 4) * 3.5), -45 - (s.idx % 3) * 3, comp.speed * 1.05, dt);
      }
    } else {
      this.steerTo(s, s.x + ((s.idx % 5) - 2) * 1.6, -100, comp.speed * 1.28, dt);
    }
  }

  updateWallSoldier(comp, s, dt) {
    const t = s.target;
    if (!t || !t.alive) return;
    const dx = t.x - s.x, dz = t.z - s.z, d = Math.hypot(dx, dz);
    this.faceDir(s, dx, dz, dt);
    if (d <= comp.range + 4 && s.cooldown <= 0) {
      this.fireArrow(s, comp, t);
      s.cooldown = comp.fireInterval * rand(1.22, 0.86);
      s.attackT = 0.4;
    }
  }

  updateSoldierAI(comp, dt) {
    const ranged = comp.ranged, isAttacker = this.roles(comp.side) === 'attacker';
    for (const s of comp.soldiers) {
      if (!s.alive) continue;
      if (s.cooldown > 0) s.cooldown -= dt;
      if (s.attackT > 0) s.attackT -= dt;
      if (s.aimTimer > 0) { s.aimTimer -= dt; if (s.aimTimer <= 0) s.aiming = false; }
      if (s.onWall) { this.updateWallSoldier(comp, s, dt); continue; }
      if (s.climbing) { this.advanceClimb(s, dt); continue; }
      s.moving = false;
      if (comp.routed) { this.routMove(comp, s, dt); s.moveAmt += (1.1 - s.moveAmt) * Math.min(1, dt * 6); continue; }

      let t = s.target;
      if (t && (!t.alive || t.company.routed)) { t = null; s.target = null; }
      const dxT = t ? t.x - s.x : 0, dzT = t ? t.z - s.z : 0;
      const dT = t ? Math.hypot(dxT, dzT) : 1e9;
      const dY = t ? t.y - s.y : 0;
      const reach = comp.meleeReach + 0.22;
      const chargeLike = comp.mode === 'charge' || comp.mode === 'assault';
      const spd = comp.speed * (chargeLike ? 1.2 : comp.mode === 'advance' ? 1.06 : 1.0);

      // ---- ranged companies -------------------------------------------------
      if (ranged) {
        if (t && dT <= 2.3 && Math.abs(dY) < 2.4) {
          this.faceDir(s, dxT, dzT, dt);
          if (s.cooldown <= 0) { s.attackT = 0.45; s.cooldown = 1.4 * rand(1.2, 0.85); this.meleeStrike(comp, s, t, 0.45); }
          continue;
        }
        if (t && dT <= comp.range && Math.abs(dY) < 30) {
          this.faceDir(s, dxT, dzT, dt);
          if (s.cooldown <= 0) { this.fireArrow(s, comp, t); s.cooldown = comp.fireInterval * rand(1.18, 0.84); s.attackT = 0.4; }
          const sl = this.slotPos(comp, s);
          if (Math.hypot(sl.x - s.x, sl.z - s.z) > 4.5 && !chargeLike) { this.steerTo(s, sl.x, sl.z, comp.speed * 0.82, dt); s.moving = true; }
          else if (s.z > -5 && s.z < 20) {
            // edge closer if target is out of comfortable reach of formation
          }
          continue;
        }
        if (t && chargeLike) { this.combatSteer(s, comp, t, dt, comp.speed * 1.1); s.moving = true; continue; }
        const sl = this.slotPos(comp, s);
        if (Math.hypot(sl.x - s.x, sl.z - s.z) > 0.75) { this.steerTo(s, sl.x, sl.z, comp.speed * (comp.mode === 'advance' ? 1.08 : 0.88), dt); s.moving = true; }
        else if (t) this.faceDir(s, dxT, dzT, dt);
        continue;
      }

      // ---- assault on walls -------------------------------------------------
      if (comp.mode === 'assault' && isAttacker && this.hasCastle && s.z > -29.4) {
        const targetInside = t && t.z < -29.4;
        if (!t || (targetInside && !this.hasEntrance())) {
          if (!comp.cav) { this.goClimb(comp, s, dt); s.moving = true; continue; }
          // cavalry waits for the gate
          const gx = clamp(comp.anchor.x, -22, 22), gz = 12;
          if (Math.hypot(s.x - comp.anchor.x, s.z - comp.anchor.z) > 2.5) { this.steerTo(s, gx, gz, comp.speed, dt); s.moving = true; }
          continue;
        }
      }

      // ---- melee ------------------------------------------------------------
      const chaseRange = chargeLike ? 60 : (comp.side === 'enemy' ? 22 : (comp.mode === 'hold' ? 7.5 : 24));
      if (t && dT <= reach && Math.abs(dY) < 3.2) {
        this.faceDir(s, dxT, dzT, dt);
        if (s.cooldown <= 0) { s.attackT = 0.48; s.cooldown = 1.08 * rand(1.22, 0.84); this.meleeStrike(comp, s, t, 1); }
      } else if (t && dT < chaseRange) {
        this.combatSteer(s, comp, t, dt, spd);
        s.moving = true;
      } else {
        const sl = this.slotPos(comp, s);
        if (Math.hypot(sl.x - s.x, sl.z - s.z) > 0.75) { this.steerTo(s, sl.x, sl.z, comp.speed * (comp.mode === 'advance' ? 1.08 : 0.9), dt); s.moving = true; }
        else { s.heading = turnToward(s.heading, comp.facing, dt * 5); if (t) this.faceDir(s, dxT, dzT, dt); }
      }
    }
  }

  combatSteer(s, comp, t, dt, speed) {
    let gx = t.x, gz = t.z;
    if (this.hasCastle) {
      const insideT = t.z < -29.4, insideS = s.z < -29.4;
      if (!insideS && insideT) {
        const ent = this.pickEntrance(s.x, s.z);
        if (!ent) { if (this.roles(comp.side) === 'attacker' && !comp.cav) this.goClimb(comp, s, dt); return; }
        if (ent.gate) {
          if (s.z > -5.0) { gx = clamp(s.x * 0.35, -2.1, 2.1); gz = -4.6; if (Math.abs(s.x) < 2.2 && s.z < -2.5) gz = -31.5; }
          else { gx = 0; gz = -31.5; }
        } else {
          const bx = ent.cx;
          if (s.z > -5.2) { gx = bx; gz = -3.8; if (Math.abs(s.x - bx) < 2.6) gz = -25.2; }
          else if (s.z > -24.4 && Math.abs(s.x - bx) > 1.6) { gx = bx; gz = -25.0; }
          else { gx = bx; gz = -32.0; }
        }
      } else if (insideS && !insideT) {
        const ent = this.pickEntrance(s.x, s.z);
        if (!ent) { const sl = this.slotPos(comp, s); this.steerTo(s, sl.x, sl.z, speed, dt); return; }
        if (ent.gate) {
          if (Math.abs(s.x) > 2.1 && s.z > -33) { gx = 0; gz = -31.6; }
          else if (s.z > -27.2) { gx = 0; gz = -22; }
          else { gx = t.x; gz = t.z; }
        } else {
          const bx = ent.cx;
          if (s.z < -31.4) { gx = bx; gz = -31.7; }
          else if (s.z < -27.5) { gx = bx; gz = -22.5; }
          else { gx = t.x; gz = t.z; }
        }
      }
    }
    this.steerTo(s, gx, gz, speed, dt);
    s.moving = true;
  }

  meleeStrike(comp, s, t, mult = 1) {
    const u = comp.unit, td = t.company.unit;
    let chance = clamp(0.56 + (u.attack - td.defense * 0.82) / 72, 0.14, 0.9);
    const charging = comp.cav && s.moveAmt > 0.55;
    if (charging) chance += 0.06;
    const dmg = (u.attack * 0.6 + 3) * mult * (1 - td.armor * 0.72) * (charging ? 1.5 : 1) * rand(1.2, 0.8);
    if (Math.random() < chance) {
      this.damageSoldier(t, dmg, comp.side, 'melee');
      if (Math.random() < 0.42) this.sfx('swordHit', s.x, s.z, 0.5);
    } else if (Math.random() < 0.55) this.sfx('swordClash', s.x, s.z, 0.5);
  }

  fireArrow(s, comp, t) {
    if (!t || !t.alive) return;
    const startY = s.y + (comp.cav ? 2.9 : 1.6);
    const dx = t.x - s.x, dz = t.z - s.z; const dist = Math.hypot(dx, dz) || 1;
    const ty = t.y + (t.onWall ? 1.15 : 1.05) + rand(0.5, -0.35);
    const flight = Math.max(0.34, dist / 31);
    const spread = 0.45 + (dist / Math.max(22, comp.range)) * 2.3;
    const gx = t.x + rand(spread, -spread), gz = t.z + rand(spread, -spread);
    const g = 11.5;
    const vx = (gx - s.x) / flight, vz = (gz - s.z) / flight, vy = (ty - startY) / flight + 0.5 * g * flight;
    const acc = clamp(0.14 + ((comp.unit.ranged || 0) - (t.company.unit.defense || 8) * 0.35) / 100, -0.22, 0.26) - (s.onWall ? 0.06 : 0);
    const armored = 1 - (t.company.unit.armor || 0) * 0.38;
    this.arrows.push({
      x: s.x + (dx / dist) * 0.6, y: startY, z: s.z + (dz / dist) * 0.6, vx, vy, vz, life: flight, g,
      dmg: ((comp.unit.ranged || 0) * 0.62 + 3) * armored, acc, target: t, ownerSide: comp.side,
    });
    s.aiming = true; s.aimTimer = 0.32;
    this.sfx('bowShot', s.x, s.z, 0.62);
  }

  damageSoldier(t, dmg, fromSide, kind) {
    if (!t.alive) return;
    t.hp -= dmg;
    if (t.hp > 0) return;
    t.alive = false; t.climbing = false;
    const c = t.company; c.aliveCount--;
    if (fromSide === 'player') { this.stats.kills = (this.stats.kills || 0) + 1; if (kind === 'hero') this.stats.heroKills = (this.stats.heroKills || 0) + 1; }
    else this.stats.losses = (this.stats.losses || 0) + 1;
    c.morale = Math.max(0, c.morale - (100 / Math.max(4, c.initial)) * (c.side === 'enemy' ? 1.0 : 0.82));
    if (c.aliveCount <= 0) {
      c.dead = true; c.routed = false;
      this.feed(c.side === 'enemy' ? `${c.unit.name} company is wiped out!` : `${c.unit.name} company has fallen!`, c.side === 'enemy' ? 'good' : 'war');
      this.sfx('crowdRoar', t.x, t.z, 0.45);
      if (c.side === 'player') this.selected = this.selected.filter(x => x !== c);
      return;
    }
    if (!c.routed) {
      const frac = c.aliveCount / c.initial;
      const broken = c.side === 'enemy' ? (frac <= 0.27 || (c.morale < 25 && frac < 0.82)) : (frac <= 0.2 || c.morale < 9);
      if (broken) {
        c.routed = true; c.targetCompany = null; c.moveTarget = null;
        this.feed(c.side === 'enemy' ? `${c.unit.name} company breaks and flees!` : `${c.unit.name} company is routing!`, c.side === 'enemy' ? 'good' : 'war');
        this.sfx(c.side === 'enemy' ? 'cheer' : 'crowdRoar', t.x, t.z, 0.55);
        for (const ss of c.soldiers) ss.target = null;
      }
    }
  }

  spawnBurst(x, y, z, n, c0, c1, life, s0, s1, pool) {
    for (let i = 0; i < n; i++) {
      pool.spawn({
        x: x + rand(0.8, -0.8), y: y + rand(0.5, -0.2), z: z + rand(0.8, -0.8),
        vx: rand(5, -5), vy: rand(5, 0.5), vz: rand(5, -5), life: life * rand(1.2, 0.6),
        size0: s0, size1: s1, alpha: 0.9, color0: c0, color1: c1,
      });
    }
  }

  sfx(name, x, z, gain = 1) {
    const cx = this.camMode === 'hero' ? this.avatarSt.x : this.camTarget.x, cz = this.camMode === 'hero' ? this.avatarSt.z : this.camTarget.z;
    const sp = audio.spatial(x, z, { x: cx, z: cz, yaw: this.camMode === 'hero' ? this.heroYaw : this.camYaw }, 80);
    audio.playSfx(name, { pan: sp.pan, dist: sp.dist, gain: gain * (this.camMode === 'hero' ? 0.6 : 1) });
  }

  // ============================================================ UI BRIDGE ====
  rawY(x, z) { return this.hasCastle ? siegeRawY(x, z) : fieldY(x, z); }

  feed(text, kind = '') {
    if (!text) return;
    this.messages.push({ text, kind, t: this.time });
    if (this.messages.length > 8) this.messages.shift();
    this.cb.onMessage?.(text, kind);
  }

  objectiveText() {
    const name = this.cfg.targetName || 'the enemy';
    if (this.hasCastle) {
      if (this.playerRole === 'attacker') return `Storm ${name}: break the gate or scale the walls, then rout the garrison.`;
      return `Hold ${name}: repel the attackers before they take the keep.`;
    }
    return 'Defeat the enemy host on the field.';
  }

  emitHud(force = false) {
    if (!this.cb.onHud) return;
    let playerMen = 0, enemyMen = 0, playerEff = 0, enemyEff = 0;
    for (const c of this.companies.player) { playerMen += c.aliveCount; if (!c.routed) playerEff += c.aliveCount; }
    for (const c of this.companies.enemy) { enemyMen += c.aliveCount; if (!c.routed) enemyEff += c.aliveCount; }
    const cards = this.companies.player.map((c, i) => ({
      index: i, id: c.id, name: c.unit.name, role: c.unit.role, icon: UNIT_ICON[c.unit.cls] || '⚔',
      cls: c.unit.cls, count: c.aliveCount, initial: c.initial, morale: Math.round(c.morale),
      selected: c.selected, dead: c.dead, routed: c.routed, mode: c.mode, wall: c.wall,
      hpFrac: c.aliveCount / Math.max(1, c.initial),
    }));
    const key = [
      Math.ceil(this.timeLeft), Math.round(this.avatarHp), this.camMode, Math.round(this.rallyCd * 5), this.finished ? 1 : 0,
      cards.map(c => `${c.count}${c.routed ? 'r' : ''}${c.selected ? 's' : ''}${c.mode[0]}${c.dead ? 'd' : ''}${c.wall ? 'w' : ''}`).join(','),
    ].join('|');
    if (!force && key === this.lastHudKey) return;
    this.lastHudKey = key;
    this.cb.onHud({
      timeLeft: this.timeLeft, cards, playerMen, enemyMen, playerEff, enemyEff,
      camMode: this.camMode, avatarHp: this.avatarHp,
      avatarName: this.cfg.playerName || FACTIONS[this.playerFaction]?.leader || 'Commander',
      rallyCd: this.rallyCd, ko: this.koTimer > 0,
      playerRole: this.playerRole, hasCastle: this.hasCastle,
      gateHp: Math.max(0, this.gateHp), gateMaxHp: this.gateMaxHp, gateBroken: this.gateBroken,
      breaches: this.breaches.size, finished: this.finished,
    });
  }

  // ================================================================ CAMERA ===
  updateCamera(dt) {
    const cam = this.camera; if (!cam) return;
    const k = this.keys || {};
    this.shake = Math.max(0, (this.shake || 0) - dt * 2.1);
    if (this.camMode === 'hero' && this.koTimer <= 0) {
      if (cam.fov !== 58) { cam.fov = 58; cam.updateProjectionMatrix(); }
      const st = this.avatarSt;
      const yaw = this.heroYaw, pitch = clamp(this.heroPitch, 0.03, 0.9);
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const dist = this.camDistHero || 9.6;
      const hd = Math.cos(pitch) * dist, vd = Math.sin(pitch) * dist;
      const tx = st.x + fx * 3.4, ty = st.y + 3.1, tz = st.z + fz * 3.4;
      const px = st.x - fx * hd, py = st.y + 2.7 + vd, pz = st.z - fz * hd;
      if (!this._camPos) this._camPos = new THREE.Vector3(px, py, pz);
      const a = 1 - Math.exp(-dt * 14);
      this._camPos.x += (px - this._camPos.x) * a; this._camPos.y += (py - this._camPos.y) * a; this._camPos.z += (pz - this._camPos.z) * a;
      cam.position.copy(this._camPos);
      cam.lookAt(tx, ty, tz);
    } else {
      if (cam.fov !== 48) { cam.fov = 48; cam.updateProjectionMatrix(); }
      let mx = 0, mz = 0;
      if (k.KeyW || k.ArrowUp) mz -= 1;
      if (k.KeyS || k.ArrowDown) mz += 1;
      if (k.KeyA || k.ArrowLeft) mx -= 1;
      if (k.KeyD || k.ArrowRight) mx += 1;
      if (mx || mz) {
        const sp = (16 + this.camDist * 0.55) * dt, cy = this.camYaw;
        this.camTarget.x += (Math.sin(cy) * mz + Math.cos(cy) * mx) * sp;
        this.camTarget.z += (Math.cos(cy) * mz - Math.sin(cy) * mx) * sp;
        this.camTarget.x = clamp(this.camTarget.x, -62, 62);
        this.camTarget.z = clamp(this.camTarget.z, this.hasCastle ? -80 : -68, 84);
      }
      const gy = this.groundY(this.camTarget.x, this.camTarget.z);
      this.camTarget.y += ((gy + 2.2) - this.camTarget.y) * Math.min(1, dt * 4);
      const cp = clamp(this.camPitch, 0.2, 1.32), d = this.camDist;
      const wx = this.camTarget.x + Math.sin(this.camYaw) * Math.cos(cp) * d;
      const wy = this.camTarget.y + Math.sin(cp) * d;
      const wz = this.camTarget.z + Math.cos(this.camYaw) * Math.cos(cp) * d;
      if (this.koTimer > 0 || this.camMode === 'hero') {
        if (!this._camPos) this._camPos = new THREE.Vector3(wx, wy, wz);
        const a = 1 - Math.exp(-dt * 3);
        this._camPos.x += (wx - this._camPos.x) * a; this._camPos.y += (wy - this._camPos.y) * a; this._camPos.z += (wz - this._camPos.z) * a;
        cam.position.copy(this._camPos);
      } else {
        cam.position.set(wx, wy, wz);
        this._camPos = this._camPos || new THREE.Vector3(); this._camPos.copy(cam.position);
      }
      cam.lookAt(this.camTarget);
    }
    if (this.shake > 0.001) {
      const s = this.shake * 0.6;
      cam.position.x += rand(s, -s); cam.position.y += rand(s, -s) * 0.6; cam.position.z += rand(s, -s);
    }
  }

  // =============================================================== AVATAR ====
  updateAvatar(dt) {
    const st = this.avatarSt, k = this.keys || {};
    st.time = this.time;
    this.hurtCd = Math.max(0, this.hurtCd - dt);
    if (st.attackT > 0) st.attackT = Math.max(0, st.attackT - dt);
    if (this.koTimer > 0) {
      this.koTimer -= dt;
      st.moveAmt += (0 - st.moveAmt) * Math.min(1, dt * 6);
      st.gallop = Math.max(0, (st.gallop || 0) - dt * 3);
      if (this.koTimer <= 0) {
        this.avatarHp = 65; this.avatarThreat = 0;
        this.feed('You regain your feet amid the press!', 'good');
      }
      this.avatar.update(st, dt);
      return;
    }
    if (this.avatarHp < 100) this.avatarHp = Math.min(100, this.avatarHp + dt * 1.7);
    if (this.camMode === 'hero') {
      const f = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
      const s = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
      if (f || s) {
        const fx = -Math.sin(this.heroYaw), fz = -Math.cos(this.heroYaw);
        const rx = Math.cos(this.heroYaw), rz = -Math.sin(this.heroYaw);
        let mx = fx * f + rx * s, mz = fz * f + rz * s;
        const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
        const gallop = (k.ShiftLeft || k.ShiftRight) ? 1 : 0;
        const spd = gallop ? 12.6 : 7.8;
        const nx = st.x + mx * spd * dt, nz = st.z + mz * spd * dt;
        if (this.canMove(nx, nz)) { st.x = nx; st.z = nz; }
        else if (this.canMove(nx, st.z)) st.x = nx;
        else if (this.canMove(st.x, nz)) st.z = nz;
        st.heading = turnToward(st.heading, yawOfDir(mx, mz), dt * 9);
        st.moveAmt += ((gallop ? 1.45 : 1.02) - st.moveAmt) * Math.min(1, dt * 7);
        st.gallop += (gallop - st.gallop) * Math.min(1, dt * 5);
        // hoof dust
        if (Math.random() < dt * (gallop ? 16 : 6)) {
          this.dust.spawn({
            x: st.x + rand(0.8, -0.8), y: st.y + 0.15, z: st.z + rand(0.8, -0.8),
            vx: -mx * 2 + rand(0.8, -0.8), vy: rand(1.1, 0.3), vz: -mz * 2 + rand(0.8, -0.8),
            life: rand(1.4, 0.8), size0: 0.5, size1: 1.9, alpha: 0.28,
            color0: [0.68, 0.6, 0.48], color1: [0.55, 0.5, 0.42],
          });
        }
      } else {
        st.moveAmt += (0 - st.moveAmt) * Math.min(1, dt * 8);
        st.gallop = Math.max(0, (st.gallop || 0) - dt * 3);
      }
      // enemies press the commander
      let near = 0;
      for (const c of this.companies.enemy) {
        if (c.dead || c.routed) continue;
        for (const so of c.soldiers) {
          if (!so.alive || so.onWall || so.climbing) continue;
          const dx = so.x - st.x, dz = so.z - st.z;
          if (dx * dx + dz * dz < 9.5 && Math.abs(so.y - st.y) < 3.5) near++;
        }
      }
      if (near > 0) this.avatarThreat = (this.avatarThreat || 0) + dt * Math.min(4, near) * 0.42;
      if (this.avatarThreat >= 1 && this.hurtCd <= 0) {
        this.avatarThreat = 0; this.hurtCd = 0.55;
        const dmg = rand(9, 3.5) * (this.cfg.settings?.difficulty === 'hard' ? 1.35 : this.cfg.settings?.difficulty === 'easy' ? 0.7 : 1);
        this.avatarHp = Math.max(0, this.avatarHp - dmg);
        this.shake = Math.max(this.shake, 0.4);
        this.spawnBurst(st.x, st.y + 2.6, st.z, 5, [1, 0.82, 0.55], [0.8, 0.25, 0.1], 0.4, 0.22, 0.05, this.sparks);
        audio.playSfx('shieldBlock', { gain: 0.7 });
        if (this.avatarHp <= 0) {
          this.koTimer = 6.5; this.avatarThreat = 0;
          this.shake = Math.max(this.shake, 0.9);
          this.feed('You are struck from the saddle! Your guards drag you clear…', 'war');
          audio.playSfx('crowdRoar', { gain: 0.6 });
          this.hurtCd = 1.5;
        }
      }
    } else {
      st.moveAmt += (0 - st.moveAmt) * Math.min(1, dt * 8);
      st.gallop = Math.max(0, (st.gallop || 0) - dt * 3);
    }
    st.y = this.groundY(st.x, st.z);
    st.phase += dt * (1.2 + st.moveAmt * 9.5);
    this.avatar.update(st, dt);
  }

  playerAttack() {
    if (this.finished || this.koTimer > 0 || this.attackCd > 0) return;
    this.attackCd = 0.5; this.avatarSt.attackT = 0.5;
    const st = this.avatarSt, yaw = st.heading;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    let hits = 0, killed = 0;
    outer: for (const c of this.companies.enemy) {
      if (c.dead) continue;
      for (const so of c.soldiers) {
        if (!so.alive || so.onWall || so.climbing) continue;
        const dx = so.x - st.x, dz = so.z - st.z, d = Math.hypot(dx, dz);
        const reach = c.cav ? 5.4 : 4.3;
        if (d > reach || Math.abs(so.y - st.y) > 3.2) continue;
        const dot = d > 0.001 ? (dx * fx + dz * fz) / d : 1;
        if (dot < -0.05 && d > 1.5) continue;
        const wasAlive = so.alive;
        const dmg = rand(78, 48);
        this.damageSoldier(so, dmg, 'player', 'hero');
        hits++; if (wasAlive && !so.alive) killed++;
        this.spawnBurst(so.x, so.y + 1.3, so.z, 4, [1, 0.85, 0.6], [0.85, 0.25, 0.1], 0.35, 0.22, 0.05, this.sparks);
        if (hits >= 3) break outer;
      }
    }
    if (hits) {
      this.shake = Math.max(this.shake, 0.22);
      audio.playSfx('swordHit', { gain: 0.9 });
      if (Math.random() < 0.5) audio.playSfx('battleCry', { gain: 0.42 });
      if (killed && Math.random() < 0.5) this.feed('Your blade bites deep!', 'good');
    } else {
      audio.playSfx('swordClash', { gain: 0.55 });
    }
    // strike the gate if standing before it
    if (this.hasCastle && !this.gateBroken && Math.abs(st.x) < 3.4 && st.z < -23 && st.z > -30.5) {
      this.damageGate(6, st.x, st.z);
    }
  }

  // ============================================================== EFFECTS ====
  updateParticles(dt) {
    if (this.smoke) this.smoke.update(dt);
    if (this.sparks) this.sparks.update(dt);
    if (this.dust) this.dust.update(dt);
  }

  updateArrows(dt) {
    if (!this.arrowMesh) return;
    const up = this._arrowUp || (this._arrowUp = new THREE.Vector3(0, 1, 0));
    const dir = this._arrowDir || (this._arrowDir = new THREE.Vector3());
    const q = this._arrowQ || (this._arrowQ = new THREE.Quaternion());
    const pos = this._arrowP || (this._arrowP = new THREE.Vector3());
    const scl = this._arrowS || (this._arrowS = new THREE.Vector3());
    const matx = this._arrowM || (this._arrowM = new THREE.Matrix4());
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.life -= dt;
      a.vy -= a.g * dt;
      a.x += a.vx * dt; a.y += a.vy * dt; a.z += a.vz * dt;
      let impact = a.life <= 0;
      if (!impact && a.y <= this.groundY(a.x, a.z) + 0.06) impact = true;
      if (impact) {
        if (a.target && a.target.alive && a.target.company && !a.target.company.dead) {
          const d = Math.hypot(a.target.x - a.x, a.target.z - a.z);
          if (d < 3.4 && Math.random() < a.acc) {
            this.damageSoldier(a.target, a.dmg, a.ownerSide, 'arrow');
            if (Math.random() < 0.4) this.sfx('arrowImpact', a.x, a.z, 0.4);
          }
        }
        if (this.dust && Math.random() < 0.3) {
          this.dust.spawn({
            x: a.x, y: Math.max(this.groundY(a.x, a.z) + 0.08, 0), z: a.z,
            vx: rand(0.5, -0.5), vy: rand(0.9, 0.3), vz: rand(0.5, -0.5),
            life: rand(0.9, 0.5), size0: 0.22, size1: 0.8, alpha: 0.3,
            color0: [0.62, 0.55, 0.45], color1: [0.5, 0.46, 0.4],
          });
        }
        this.arrows.splice(i, 1);
      }
    }
    const n = Math.min(this.arrows.length, 360);
    for (let i = 0; i < n; i++) {
      const a = this.arrows[i];
      dir.set(a.vx, a.vy, a.vz);
      const len = dir.length() || 1; dir.multiplyScalar(1 / len);
      q.setFromUnitVectors(up, dir);
      pos.set(a.x, a.y, a.z);
      scl.set(1, Math.max(0.7, len * 0.062), 1);
      matx.compose(pos, q, scl);
      this.arrowMesh.setMatrixAt(i, matx);
    }
    this.arrowMesh.count = n;
    this.arrowMesh.instanceMatrix.needsUpdate = true;
  }

  updateWeatherFX(dt) {
    const w = this.weatherFX; if (!w) return;
    const cx = this.camMode === 'hero' ? this.avatarSt.x : this.camTarget.x;
    const cz = this.camMode === 'hero' ? this.avatarSt.z : this.camTarget.z;
    const rain = w.kind === 'rain';
    const fall = rain ? 24 : 2.6;
    for (let i = 0; i < w.N; i++) {
      const p = i * 3;
      w.pos[p + 1] -= fall * dt * (0.82 + ((i % 9) / 9) * 0.42);
      if (rain) w.pos[p] += 2.2 * dt;
      else { w.pos[p] += Math.sin(this.time * 0.6 + i) * 0.40 * dt; w.pos[p + 2] += 0.25 * dt; }
      if (w.pos[p + 1] < 0) w.pos[p + 1] += 34;
      let dx = w.pos[p] - cx;
      if (dx > 46) w.pos[p] -= 92; else if (dx < -46) w.pos[p] += 92;
      let dz = w.pos[p + 2] - cz;
      if (dz > 46) w.pos[p + 2] -= 92; else if (dz < -46) w.pos[p + 2] += 92;
    }
    w.pts.geometry.attributes.position.needsUpdate = true;
  }

  // ================================================================ SIEGE ====
  updateSiege(dt, passive) {
    const u = this.castle?.userData;
    const time = this.time;
    // --- battering ram ---
    if (this.siege.ram) {
      const ram = this.siege.ram;
      if (!passive) {
        if (ram.z > ram.stopZ) {
          ram.z = Math.max(ram.stopZ, ram.z - 1.15 * dt);
          ram.group.position.z = ram.z;
          ram.group.position.y = 0.02 + Math.abs(Math.sin(time * 5.5)) * 0.04;
        } else if (!this.gateBroken) {
          ram.hitTimer -= dt;
          const log = ram.mesh.userData?.log;
          const k = clamp(1 - ram.hitTimer / 1.7, 0, 1);
          const sw = Math.sin(k * Math.PI);
          if (log) log.position.z = -0.35 - sw * 1.45;
          if (ram.hitTimer <= 0) {
            ram.hitTimer = 1.7;
            this.damageGate(24 + Math.random() * 8, 0, -26.5);
          }
        } else {
          const log = ram.mesh.userData?.log; if (log) log.position.z += (0 - log.position.z) * Math.min(1, dt * 3);
        }
      }
    }
    // --- trebuchets ---
    for (const tb of this.siege.trebuchets) {
      const arm = tb.mesh.userData?.arm;
      if (tb.armT >= 0) {
        tb.armT += dt;
        const k = clamp(tb.armT / 0.5, 0, 1);
        const target = tb.armT < 0.55 ? lerp(2.1, 0.3, k * k) : 0.3;
        if (arm) arm.rotation.x += (target - arm.rotation.x) * Math.min(1, dt * 16);
        if (tb.armT > 0.4 && !tb.fired) { tb.fired = true; this.launchTrebuchet(tb); }
        if (tb.armT > 1.35) tb.armT = -1;
      } else if (arm) {
        arm.rotation.x += (2.1 - arm.rotation.x) * Math.min(1, dt * 1.6);
        if (!passive) {
          tb.timer -= dt;
          if (tb.timer <= 0) {
            if (!this.gateBroken || this.breaches.size < this.walls.length) {
              tb.timer = 9.5 + Math.random() * 3.5; tb.armT = 0; tb.fired = false;
              const sp = audio.spatial(tb.x, tb.z, { x: this.camTarget.x, z: this.camTarget.z, yaw: this.camYaw }, 90);
              audio.playSfx('trebuchetCreak', { pan: sp.pan, dist: sp.dist, gain: 0.55 });
            } else tb.timer = 6;
          }
        }
      }
    }
    // --- gate state ---
    if (this.gateBroken && u) {
      for (const d of (u.doors || [])) d.visible = false;
      if (u.gateDebris) u.gateDebris.visible = true;
    }
    // --- flying stones ---
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.life -= dt; r.vy -= r.g * dt;
      r.x += r.vx * dt; r.y += r.vy * dt; r.z += r.vz * dt;
      if (r.mesh) { r.mesh.position.set(r.x, r.y, r.z); r.mesh.rotation.x += dt * 3.5; r.mesh.rotation.z += dt * 2.1; }
      if (r.life <= 0) {
        if (r.mesh) r.mesh.visible = false;
        this.impactStone(r);
        this.rockets.splice(i, 1);
      }
    }
  }

  getRockMesh() {
    if (!this.rockMeshes) {
      this.rockMeshes = [];
      const geo = new THREE.SphereGeometry(0.52, 7, 5);
      const mat = new THREE.MeshStandardMaterial({ color: '#615b52', roughness: 0.95 });
      for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(geo, mat); m.visible = false; m.castShadow = true; this.scene.add(m); this.rockMeshes.push(m); }
    }
    return this.rockMeshes.find(m => !m.visible) || this.rockMeshes[0];
  }

  launchTrebuchet(tb) {
    let tx, ty, tz, sec = null, targetGate = false;
    if (this.walls.length) {
      const intactWalls = this.walls.filter(w => !w.breached);
      if (intactWalls.length && Math.random() < 0.88) {
        sec = intactWalls[Math.floor(Math.random() * intactWalls.length)];
        tx = sec.cx + rand(sec.w * 0.26, -sec.w * 0.26); ty = WALL_TOP + 0.3; tz = WALL_Z;
      } else if (!this.gateBroken && Math.random() < 0.45) {
        tx = rand(2.5, -2.5); ty = PLATEAU + 4.5; tz = -27; targetGate = true;
      } else {
        tx = rand(8, -8); ty = PLATEAU + 9; tz = -62;
      }
    } else { tx = 0; ty = 0; tz = -20; }
    const sx = tb.x, sy = 8.4, sz = tb.z;
    const T = 2.3 + Math.random() * 0.4, g = 13;
    const mesh = this.getRockMesh(); mesh.visible = true; mesh.position.set(sx, sy, sz);
    this.rockets.push({
      x: sx, y: sy, z: sz,
      vx: (tx - sx) / T, vz: (tz - sz) / T, vy: (ty - sy + 0.5 * g * T * T) / T,
      g, life: T, mesh, sec, targetGate, tx, ty, tz,
    });
    const sp = audio.spatial(tb.x, tb.z, { x: this.camTarget.x, z: this.camTarget.z, yaw: this.camYaw }, 110);
    audio.playSfx('trebuchetFire', { pan: sp.pan, dist: sp.dist, gain: 0.8 });
    this.spawnBurst(sx, sy - 1.6, sz, 6, [0.6, 0.55, 0.5], [0.4, 0.38, 0.36], 1.1, 0.5, 2.2, this.smoke);
  }

  impactStone(r) {
    const gy = this.groundY(r.x, r.z);
    const y = Math.max(gy, r.y);
    this.spawnBurst(r.x, y + 0.4, r.z, 12, [0.78, 0.72, 0.62], [0.5, 0.47, 0.44], 1.8, 0.7, 2.8, this.dust);
    this.spawnBurst(r.x, y + 0.6, r.z, 9, [0.55, 0.52, 0.5], [0.34, 0.33, 0.34], 2.4, 0.9, 3.4, this.smoke);
    this.spawnBurst(r.x, y + 0.5, r.z, 10, [1, 0.72, 0.3], [0.8, 0.25, 0.05], 0.55, 0.22, 0.06, this.sparks);
    this.shake = Math.max(this.shake, 0.42);
    const sp = audio.spatial(r.x, r.z, { x: this.camTarget.x, z: this.camTarget.z, yaw: this.camYaw }, 100);
    audio.playSfx('stoneImpact', { pan: sp.pan, dist: sp.dist, gain: 0.85 });
    if (r.sec && !r.sec.breached) this.damageWall(r.sec, 62 + Math.random() * 26);
    else if (r.targetGate) this.damageGate(42 + Math.random() * 18, r.x, r.z);
  }

  damageWall(sec, dmg) {
    if (!sec || sec.breached) return;
    sec.hp = Math.max(0, sec.hp - dmg);
    if (sec.hp <= 0) this.breachSection(sec);
  }

  breachSection(sec) {
    if (!sec || sec.breached) return;
    sec.breached = true;
    if (sec.group) sec.group.visible = false;
    if (sec.rubble) sec.rubble.visible = true;
    this.breaches.set(sec.id, sec);
    const cx = clamp(sec.cx, sec.x0 + 1.5, sec.x1 - 1.5);
    this.spawnBurst(cx, WALL_TOP * 0.55, WALL_Z, 26, [0.82, 0.77, 0.68], [0.5, 0.47, 0.44], 3.0, 0.8, 3.6, this.dust);
    this.spawnBurst(cx, WALL_TOP * 0.5, WALL_Z, 18, [0.55, 0.52, 0.5], [0.34, 0.33, 0.34], 3.2, 1.0, 4.0, this.smoke);
    this.shake = Math.max(this.shake, 0.85);
    audio.playSfx('gateBreak', { gain: 0.85 });
    this.feed('The curtain wall collapses! A breach is open!', 'war');
    for (const side of ['player', 'enemy']) {
      for (const comp of this.companies[side]) {
        if (!comp.wall) continue;
        for (const s of comp.soldiers) {
          if (!s.alive || !s.onWall || s.wallSec !== sec.id) continue;
          s.onWall = false; s.wallSec = null;
          s.x = clamp(s.x + rand(3, -3), sec.x0 + 0.8, sec.x1 - 0.8);
          s.z = -30.4 - rand(2.5); s.y = this.groundY(s.x, s.z);
        }
      }
    }
  }

  damageGate(dmg, x = 0, z = -26.5) {
    if (this.gateBroken) return;
    this.gateHp = Math.max(0, this.gateHp - dmg);
    if (this.dust) this.spawnBurst(x, PLATEAU + 3.2, z, 7, [0.65, 0.55, 0.42], [0.4, 0.34, 0.28], 0.9, 0.35, 1.4, this.dust);
    this.shake = Math.max(this.shake, 0.28);
    const sp = audio.spatial(x, z, { x: this.camTarget.x, z: this.camTarget.z, yaw: this.camYaw }, 80);
    audio.playSfx('gateHit', { pan: sp.pan, dist: sp.dist, gain: 0.6 });
    if (this.gateHp <= 0) this.breakGate();
  }

  breakGate() {
    if (this.gateBroken) return;
    this.gateBroken = true;
    const u = this.castle?.userData;
    if (u) {
      u.gateBroken = true;
      if (u.gateDebris) u.gateDebris.visible = true;
      for (const d of (u.doors || [])) d.visible = false;
    }
    if (this.dust) {
      this.spawnBurst(0, PLATEAU + 3, -27, 24, [0.72, 0.6, 0.45], [0.45, 0.38, 0.3], 2.2, 0.6, 3.0, this.dust);
      this.spawnBurst(0, PLATEAU + 3.5, -27, 14, [0.5, 0.45, 0.4], [0.32, 0.3, 0.3], 2.6, 0.8, 3.4, this.smoke);
    }
    this.shake = Math.max(this.shake, 0.9);
    audio.playSfx('gateBreak', { gain: 1 });
    this.feed('The great gate gives way! Storm through the breach!', 'good');
  }

  // ============================================================ RESOLUTION ===
  checkEnd() {
    if (this.finished) return;
    const tally = (side) => {
      let alive = 0, effective = 0;
      for (const c of this.companies[side]) {
        if (c.dead) continue;
        for (const s of c.soldiers) {
          if (!s.alive) continue;
          alive++;
          if (!c.routed) effective++;
        }
      }
      return { alive, effective };
    };
    if (this.hasCastle && this.playerRole === 'attacker') {
      // Holding the ward breaks the defence: with no one left to contest the courtyard, wall defenders abandon the battlements.
      let inside = 0;
      for (const c of this.companies.player) {
        if (c.dead || c.routed) continue;
        for (const s of c.soldiers) if (s.alive && s.z < -31 && Math.abs(s.x) < 39) inside++;
      }
      const enemyGround = this.companies.enemy.some(c => !c.dead && !c.routed && !c.wall && c.aliveCount > 0);
      if (inside >= 3 && !enemyGround) {
        let anyWall = false;
        for (const c of this.companies.enemy) {
          if (c.dead || c.routed || !c.wall) continue;
          anyWall = true; c.routed = true; c.targetCompany = null; c.moveTarget = null;
          for (const s of c.soldiers) s.target = null;
        }
        if (anyWall) {
          this.feed('The garrison abandons the battlements and flees through the keep!', 'good');
          audio.playSfx('cheer', { gain: 0.6 });
        }
      }
    }
    const p = tally('player'), e = tally('enemy');
    const enemyBroken = e.effective === 0;
    const playerBroken = p.effective === 0;
    let end = false, victory = false, reason = '';
    const place = this.cfg.targetName || 'the castle';
    if (this.hasCastle) {
      if (enemyBroken) { end = true; victory = true; reason = this.playerRole === 'attacker' ? `${place} has fallen!` : `The siege of ${place} is broken!`; }
      else if (playerBroken) { end = true; victory = false; reason = this.playerRole === 'attacker' ? 'The assault is thrown back.' : `${place} has fallen to the enemy.`; }
    } else {
      if (enemyBroken) { end = true; victory = true; reason = 'The enemy host is routed!'; }
      else if (playerBroken) { end = true; victory = false; reason = 'Your host is broken.'; }
    }
    if (!end && this.timeLeft <= 0) {
      end = true;
      if (this.hasCastle) victory = this.playerRole === 'defender' ? p.effective > 0 : false;
      else victory = p.effective >= e.effective;
      reason = victory ? 'The enemy quits the field at nightfall.' : 'Time runs out before the objective is taken.';
    }
    if (!end) return;
    this.finished = true; this.victory = victory; this.finishReason = reason; this.finishTime = 0;
    audio.stopAmbience();
    audio.setMusicMode(victory ? 'victory' : 'defeat');
    audio.playSfx(victory ? 'cheer' : 'crowdRoar', { gain: 0.8 });
    this.feed(victory ? `${reason} Victory is yours!` : `${reason} The day is lost.`, victory ? 'good' : 'war');
    this.emitHud(true);
  }

  buildResult() {
    const casualties = {}, byType = {};
    let alliesStart = 0, alliesAlive = 0, enemyLosses = 0, alliesSurvived = 0;
    for (const c of this.companies.player) {
      const lostFrac = clamp((c.initial - c.aliveCount) / Math.max(1, c.initial), 0, 1);
      if (lostFrac > 0.001) byType[c.type] = (byType[c.type] || 0) + lostFrac * c.strength0;
      alliesStart += c.initial; alliesAlive += c.aliveCount;
      alliesSurvived += (c.unit.count || 10) * c.strength0 * this.countScale * (c.aliveCount / Math.max(1, c.initial));
    }
    for (const [t, v] of Object.entries(byType)) casualties[t] = Math.round(v * 100) / 100;
    for (const c of this.companies.enemy) {
      const lostFrac = clamp((c.initial - c.aliveCount) / Math.max(1, c.initial), 0, 1);
      enemyLosses += lostFrac * (c.unit.count || 10) * c.strength0 * this.countScale;
    }
    const lossRatio = 1 - alliesAlive / Math.max(1, alliesStart);
    return {
      victory: !!this.victory, reason: this.finishReason || '', duration: Math.round(this.time),
      casualties, enemyLosses: Math.round(enemyLosses), alliesSurvived: Math.round(alliesSurvived),
      heroKills: this.stats.heroKills || 0, kills: this.stats.kills || 0, losses: this.stats.losses || 0,
      generalSlain: !this.victory && this.playerRole === 'attacker' && lossRatio > 0.68,
      type: this.cfg.type, side: this.cfg.side, targetName: this.cfg.targetName || '',
    };
  }

  withdraw() {
    if (this.finished) return;
    this.finished = true; this.victory = false; this.finishReason = 'You sound the retreat.'; this.finishTime = 0; this.resultSent = false;
    this.paused = false;
    audio.stopAmbience();
    audio.setMusicMode('defeat');
    this.feed('You sound the retreat. The host falls back.', 'war');
    this.emitHud(true);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.frameHandle);
    for (const [t, ev, fn, opts] of (this._ev || [])) t.removeEventListener(ev, fn, opts);
    this._ev = [];
    audio.stopAmbience();
    try { this.avatar?.dispose?.(); } catch { /* ignore */ }
    for (const m of (this.rockMeshes || [])) m.removeFromParent();
    this.scene = null; this.renderer = null;
  }
}
