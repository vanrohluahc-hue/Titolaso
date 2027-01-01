// ---------------------------------------------------------------------------
// Procedural medieval soldiers, horses and the player commander.
// Each company is rendered with a handful of InstancedMeshes (one per body
// part), so hundreds of individually simulated soldiers cost few draw calls.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _color = new THREE.Color();
const _cav = (g) => { g.deleteAttribute('uv'); g.deleteAttribute('uv1'); return g; };

export function mergeParts(parts) {
  const cleaned = parts.map((g) => {
    // keep only position / normal / color, all non-indexed or all indexed consistently
    const geo = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'color'].includes(k)) geo.deleteAttribute(k);
    return geo;
  });
  const merged = mergeGeometries(cleaned, false);
  return merged;
}

export function addPart(list, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _cav(geo);
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv'); g.deleteAttribute('uv1');
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
    new THREE.Vector3(sx, sy, sz),
  );
  g.applyMatrix4(m);
  list.push(g);
  return g;
}

const SKIN = ['#c99873', '#b9855f', '#d6a985', '#9c6f4d', '#e0b18f'];
const pick = (arr, i) => arr[i % arr.length];

function shades(faction) {
  const base = new THREE.Color(faction.color);
  const secondary = new THREE.Color(faction.secondary);
  const dark = base.clone().multiplyScalar(0.55);
  const muted = base.clone().lerp(new THREE.Color('#6b6358'), 0.35);
  return { base: '#' + base.getHexString(), secondary: '#' + secondary.getHexString(), dark: '#' + dark.getHexString(), muted: '#' + muted.getHexString() };
}

// ---------------------------------------------------------------------------
// Geometry part builders — model local forward is -Z, feet at y = 0.
// ---------------------------------------------------------------------------
function buildLegs(look, color, team) {
  const parts = [];
  const armored = look.body === 'heavy' || look.body === 'plate';
  const mail = look.body === 'mail';
  const legCol = armored ? '#6f747b' : mail ? '#5f6368' : look.body === 'leather' ? '#4a3c2d' : '#5a5244';
  for (const sx of [-1, 1]) {
    addPart(parts, new THREE.CylinderGeometry(0.105, 0.085, 0.42, 6), legCol, sx * 0.155, 0.66, 0, 0, 0, 0, 1, 1, 1);
    addPart(parts, new THREE.CylinderGeometry(0.085, 0.07, 0.40, 6), armored ? '#7b8088' : legCol, sx * 0.155, 0.28, 0, 0, 0, 0, 1, 1, 1);
    if (armored || mail) addPart(parts, new THREE.SphereGeometry(0.095, 6, 5), '#8f959d', sx * 0.155, 0.47, -0.035, 0, 0, 0, 1, 0.8, 1.05);
    // boot
    addPart(parts, new THREE.BoxGeometry(0.15, 0.12, 0.30), '#2c2219', sx * 0.155, 0.07, -0.055);
    addPart(parts, new THREE.BoxGeometry(0.16, 0.045, 0.32), '#1d1610', sx * 0.155, 0.02, -0.055);
    if (armored) { addPart(parts, new THREE.BoxGeometry(0.18, 0.15, 0.06), '#8f959d', sx * 0.155, 0.40, -0.09); }
  }
  return mergeParts(parts);
}

function buildTorso(look, color, team, bodyColors, baseY = 0) {
  const parts = [];
  const { skin } = bodyColors;
  // hips / skirt
  addPart(parts, new THREE.CylinderGeometry(0.29, 0.31, 0.22, 8), look.body === 'tunic' ? team.muted : '#3c3229', 0, 0.98 + baseY, 0);
  // torso core
  const torsoCol = look.body === 'plate' ? '#9aa0a8' : look.body === 'heavy' ? '#7e848c' : look.body === 'mail' ? '#686d73' : look.body === 'leather' ? '#5d452f' : team.muted;
  addPart(parts, new THREE.CylinderGeometry(0.33, 0.27, 0.52, 8), torsoCol, 0, 1.34 + baseY, 0, 0, 0, 0, 1, 1, 0.72);
  // chest plate
  if (look.body === 'plate' || look.body === 'heavy') {
    addPart(parts, new THREE.BoxGeometry(0.44, 0.34, 0.10), look.body === 'plate' ? '#a8aeb6' : '#858b93', 0, 1.38 + baseY, -0.205, 0.08, 0, 0);
    addPart(parts, new THREE.BoxGeometry(0.16, 0.26, 0.03), team.secondary, 0, 1.38 + baseY, -0.265, 0.08, 0, 0);
    // fauld / tassets
    for (const sx of [-1, 0, 1]) addPart(parts, new THREE.BoxGeometry(0.17, 0.2, 0.07), '#7f858d', sx * 0.16, 1.06 + baseY, -0.18, 0.18, 0, 0);
  }
  // tabard / surcoat
  if (look.body === 'mail' || look.body === 'plate' || look.body === 'heavy') {
    addPart(parts, new THREE.BoxGeometry(0.36, 0.52, 0.03), team.base, 0, 1.24 + baseY, -0.235, 0.02, 0, 0);
    addPart(parts, new THREE.BoxGeometry(0.36, 0.48, 0.03), team.base, 0, 1.22 + baseY, 0.215, -0.03, 0, 0);
    addPart(parts, new THREE.BoxGeometry(0.08, 0.52, 0.035), team.secondary, 0, 1.24 + baseY, -0.238, 0.02, 0, 0);
  }
  if (look.body === 'tunic') {
    addPart(parts, new THREE.CylinderGeometry(0.30, 0.34, 0.34, 8, 1, true), team.base, 0, 1.02 + baseY, 0, 0, 0, 0, 1, 1, 0.8);
  }
  if (look.body === 'leather') {
    addPart(parts, new THREE.BoxGeometry(0.5, 0.1, 0.06), '#3a2a1c', 0, 1.42 + baseY, -0.22);
    addPart(parts, new THREE.BoxGeometry(0.07, 0.56, 0.05), '#3a2a1c', 0, 1.36 + baseY, -0.22, 0, 0, 0.6);
  }
  // belt
  addPart(parts, new THREE.CylinderGeometry(0.315, 0.315, 0.065, 8), '#33241a', 0, 1.08 + baseY, 0, 0, 0, 0, 1, 1, 0.78);
  addPart(parts, new THREE.BoxGeometry(0.09, 0.085, 0.04), team.secondary, 0, 1.08 + baseY, -0.235);
  // shoulders / arms
  for (const sx of [-1, 1]) {
    const pauldron = look.body === 'plate' ? '#a3a9b1' : look.body === 'heavy' ? '#858b93' : look.body === 'mail' ? '#6d7279' : look.body === 'leather' ? '#6a5038' : team.muted;
    addPart(parts, new THREE.SphereGeometry(0.155, 6, 5), look.body === 'tunic' || look.body === 'leather' ? pauldron : '#8a9098', sx * 0.36, 1.56 + baseY, 0, 0, 0, 0, 1.15, 0.85, 1.0);
    if (look.body === 'plate') addPart(parts, new THREE.SphereGeometry(0.135, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), '#b3b9c1', sx * 0.39, 1.58 + baseY, 0, 0, 0, sx * -0.3, 1.1, 0.7, 1.1);
    // upper arm
    addPart(parts, new THREE.CylinderGeometry(0.088, 0.075, 0.36, 6), look.body === 'mail' || look.body === 'heavy' || look.body === 'plate' ? '#6a6f76' : look.body === 'leather' ? '#5d452f' : team.muted, sx * 0.42, 1.34 + baseY, 0, 0, 0, sx * -0.12);
    // forearm
    const fore = look.body === 'plate' || look.body === 'heavy' ? '#81878f' : skin;
    addPart(parts, new THREE.CylinderGeometry(0.074, 0.062, 0.34, 6), fore, sx * 0.46, 1.04 + baseY, -0.08, 0.55, 0, sx * -0.12);
    // hand
    addPart(parts, new THREE.SphereGeometry(0.07, 6, 5), look.body === 'plate' || look.body === 'heavy' ? '#6b7078' : skin, sx * 0.485, 0.9 + baseY, -0.24);
  }
  // neck
  addPart(parts, new THREE.CylinderGeometry(0.095, 0.105, 0.14, 7), skin, 0, 1.65 + baseY, 0);
  if (look.body === 'mail' || look.body === 'heavy' || look.body === 'plate') {
    // mail aventail / gorget
    addPart(parts, new THREE.CylinderGeometry(0.155, 0.19, 0.2, 7), '#62676d', 0, 1.62 + baseY, 0.015);
  }
  return mergeParts(parts);
}

function buildHead(bodyColors, baseY = 0) {
  const parts = [];
  addPart(parts, new THREE.SphereGeometry(0.145, 8, 7), bodyColors.skin, 0, 1.79 + baseY, 0, 0, 0, 0, 0.92, 1.08, 0.98);
  addPart(parts, new THREE.SphereGeometry(0.04, 5, 4), bodyColors.skin, 0, 1.77 + baseY, -0.145, 0, 0, 0, 0.9, 1.3, 0.8);
  // simple dark eye band for character
  addPart(parts, new THREE.BoxGeometry(0.16, 0.022, 0.03), '#2b2018', 0, 1.815 + baseY, -0.132);
  return mergeParts(parts);
}

function buildHelm(helm, team, baseY = 0) {
  const parts = [];
  const Y = 1.84 + baseY;
  switch (helm) {
    case 'hood':
      addPart(parts, new THREE.ConeGeometry(0.195, 0.34, 7), team.dark, 0, Y + 0.09, 0.03, 0.22, 0, 0);
      addPart(parts, new THREE.TorusGeometry(0.165, 0.045, 5, 8), team.dark, 0, Y - 0.12, 0.03, Math.PI / 2, 0, 0, 1, 1, 0.9);
      addPart(parts, new THREE.SphereGeometry(0.17, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), team.muted, 0, Y - 0.02, 0.025, 0, 0, 0, 1, 1, 1);
      break;
    case 'kettle':
      addPart(parts, new THREE.SphereGeometry(0.17, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), '#8f959d', 0, Y + 0.02, 0, 0, 0, 0, 1, 0.9, 1.02);
      addPart(parts, new THREE.CylinderGeometry(0.265, 0.285, 0.035, 10), '#7f858d', 0, Y - 0.04, 0, 0.08, 0, 0);
      addPart(parts, new THREE.BoxGeometry(0.055, 0.14, 0.04), '#757b83', 0, Y - 0.06, -0.165);
      break;
    case 'spangen':
      addPart(parts, new THREE.SphereGeometry(0.172, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.6), '#838991', 0, Y, 0, 0, 0, 0, 1, 1.02, 1.03);
      addPart(parts, new THREE.ConeGeometry(0.075, 0.11, 6), '#8e949c', 0, Y + 0.19, 0);
      addPart(parts, new THREE.BoxGeometry(0.03, 0.3, 0.03), '#c7a55b', 0, Y + 0.01, -0.174);
      addPart(parts, new THREE.TorusGeometry(0.17, 0.018, 4, 10), '#c7a55b', 0, Y - 0.035, 0, Math.PI / 2, 0, 0, 1, 1, 1.02);
      addPart(parts, new THREE.BoxGeometry(0.04, 0.14, 0.045), '#838991', 0, Y - 0.05, -0.168);
      break;
    case 'nasal':
      addPart(parts, new THREE.SphereGeometry(0.175, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.58), '#9298a0', 0, Y, 0, 0, 0, 0, 1, 0.96, 1.04);
      addPart(parts, new THREE.BoxGeometry(0.045, 0.17, 0.05), '#828890', 0, Y - 0.07, -0.172);
      addPart(parts, new THREE.TorusGeometry(0.172, 0.02, 4, 10), '#b99855', 0, Y - 0.03, 0, Math.PI / 2, 0, 0, 1, 1, 1.03);
      // cheek / neck mail
      addPart(parts, new THREE.CylinderGeometry(0.16, 0.2, 0.16, 8, 1, true), '#6a6f75', 0, Y - 0.15, 0.02);
      break;
    case 'great':
    default:
      addPart(parts, new THREE.CylinderGeometry(0.17, 0.18, 0.30, 10), '#9ba1a9', 0, Y - 0.01, 0, 0, 0, 0, 1, 1, 1.05);
      addPart(parts, new THREE.SphereGeometry(0.171, 9, 4, 0, Math.PI * 2, 0, Math.PI * 0.35), '#a8aeb6', 0, Y + 0.13, 0, 0, 0, 0, 1, 0.55, 1.05);
      addPart(parts, new THREE.BoxGeometry(0.26, 0.032, 0.05), '#17191c', 0, Y + 0.015, -0.172);
      addPart(parts, new THREE.BoxGeometry(0.035, 0.22, 0.05), '#a8aeb6', 0, Y - 0.06, -0.181);
      addPart(parts, new THREE.BoxGeometry(0.30, 0.03, 0.04), '#c2a25a', 0, Y - 0.145, -0.172);
      for (const sx of [-1, 1]) addPart(parts, new THREE.BoxGeometry(0.026, 0.08, 0.03), '#181a1d', sx * 0.08, Y - 0.07, -0.185);
      break;
  }
  return mergeParts(parts);
}

function shieldShape(type) {
  const s = new THREE.Shape();
  if (type === 'heater') {
    s.moveTo(-0.34, 0.44); s.lineTo(0.34, 0.44); s.quadraticCurveTo(0.35, 0.05, 0, -0.46); s.quadraticCurveTo(-0.35, 0.05, -0.34, 0.44);
  } else if (type === 'kite') {
    s.moveTo(-0.30, 0.48); s.lineTo(0.30, 0.48); s.quadraticCurveTo(0.33, -0.05, 0, -0.68); s.quadraticCurveTo(-0.33, -0.05, -0.30, 0.48);
  } else if (type === 'tower') {
    s.moveTo(-0.38, 0.62); s.quadraticCurveTo(0, 0.74, 0.38, 0.62); s.lineTo(0.38, -0.22); s.quadraticCurveTo(0.36, -0.56, 0, -0.66); s.quadraticCurveTo(-0.36, -0.56, -0.38, -0.22); s.closePath();
  } else { s.absarc(0, 0, 0.42, 0, Math.PI * 2, false); }
  return s;
}

function buildShield(shield, team) {
  const parts = [];
  if (shield === 'none') return null;
  if (shield === 'round') {
    addPart(parts, new THREE.CylinderGeometry(0.40, 0.40, 0.065, 14), team.base, 0, 0, 0, Math.PI / 2, 0, 0);
    addPart(parts, new THREE.TorusGeometry(0.40, 0.035, 5, 14), '#8b7448', 0, 0, 0, 0, 0, 0);
    addPart(parts, new THREE.TorusGeometry(0.39, 0.028, 5, 14), '#b7bcc4', 0, 0, 0.012);
    addPart(parts, new THREE.SphereGeometry(0.13, 8, 6), team.secondary, 0, 0, -0.05, 0, 0, 0, 1, 1, 0.6);
    addPart(parts, new THREE.BoxGeometry(0.08, 0.72, 0.03), team.secondary, 0, 0, -0.036);
  } else {
    const shape = shieldShape(shield);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.02, bevelSegments: 1, curveSegments: 5 });
    geo.translate(0, 0, -0.03);
    addPart(parts, geo, team.base, 0, 0, 0);
    // rim by slightly larger dark shape behind? add boss & heraldic charge
    addPart(parts, new THREE.SphereGeometry(0.13, 8, 6), team.secondary, 0, 0.12, -0.075, 0, 0, 0, 1, 1, 0.55);
    // cross / stripe
    addPart(parts, new THREE.BoxGeometry(0.10, 0.66, 0.035), team.secondary, 0, 0.02, -0.068);
    addPart(parts, new THREE.BoxGeometry(0.42, 0.10, 0.035), team.secondary, 0, 0.20, -0.066);
    // top rim
    addPart(parts, new THREE.BoxGeometry(shield === 'tower' ? 0.8 : 0.7, 0.055, 0.1), '#7a6a4a', 0, shield === 'tower' ? 0.67 : 0.46, 0);
  }
  return mergeParts(parts);
}

function buildWeapon(weapon) {
  const parts = [];
  const steel = '#bcc2ca', steelDark = '#82888f', wood = '#6a4a2c', leather = '#35261a', gold = '#c8a55a';
  switch (weapon) {
    case 'sword':
      addPart(parts, new THREE.CylinderGeometry(0.026, 0.03, 0.2, 6), leather, 0, 0.02, 0);
      addPart(parts, new THREE.SphereGeometry(0.045, 6, 5), gold, 0, -0.1, 0);
      addPart(parts, new THREE.BoxGeometry(0.24, 0.05, 0.06), gold, 0, 0.13, 0);
      addPart(parts, new THREE.BoxGeometry(0.07, 0.82, 0.028), steel, 0, 0.57, 0);
      addPart(parts, new THREE.ConeGeometry(0.042, 0.16, 4), steel, 0, 1.04, 0, 0, Math.PI / 4, 0, 1, 1, 0.45);
      addPart(parts, new THREE.BoxGeometry(0.02, 0.8, 0.032), '#e3e7ec', 0, 0.57, 0);
      break;
    case 'greatsword':
      addPart(parts, new THREE.CylinderGeometry(0.03, 0.034, 0.42, 6), leather, 0, 0.04, 0);
      addPart(parts, new THREE.SphereGeometry(0.055, 6, 5), gold, 0, -0.2, 0);
      addPart(parts, new THREE.BoxGeometry(0.38, 0.06, 0.07), gold, 0, 0.27, 0);
      addPart(parts, new THREE.BoxGeometry(0.095, 1.28, 0.032), steel, 0, 0.92, 0);
      addPart(parts, new THREE.ConeGeometry(0.055, 0.24, 4), steel, 0, 1.66, 0, 0, Math.PI / 4, 0, 1, 1, 0.42);
      addPart(parts, new THREE.BoxGeometry(0.022, 1.25, 0.036), '#eef1f4', 0, 0.92, 0);
      break;
    case 'axe':
      addPart(parts, new THREE.CylinderGeometry(0.035, 0.042, 1.28, 6), wood, 0, 0.34, 0);
      addPart(parts, new THREE.BoxGeometry(0.075, 0.24, 0.30), steelDark, 0, 0.82, -0.14);
      addPart(parts, new THREE.BoxGeometry(0.06, 0.34, 0.16), steel, 0, 0.83, -0.31);
      addPart(parts, new THREE.BoxGeometry(0.065, 0.4, 0.035), '#e5e8ec', 0, 0.83, -0.395);
      addPart(parts, new THREE.ConeGeometry(0.04, 0.16, 4), steelDark, 0, 1.06, 0);
      addPart(parts, new THREE.CylinderGeometry(0.045, 0.045, 0.14, 6), leather, 0, 0.24, 0);
      break;
    case 'spear':
      addPart(parts, new THREE.CylinderGeometry(0.028, 0.034, 2.25, 6), wood, 0, 0.5, 0);
      addPart(parts, new THREE.CylinderGeometry(0.04, 0.04, 0.11, 6), steelDark, 0, 1.56, 0);
      addPart(parts, new THREE.ConeGeometry(0.068, 0.38, 5), steel, 0, 1.86, 0);
      addPart(parts, new THREE.ConeGeometry(0.045, 0.1, 5), steelDark, 0, -0.65, 0, Math.PI, 0, 0);
      break;
    case 'lance':
      addPart(parts, new THREE.CylinderGeometry(0.036, 0.058, 3.1, 7), '#73512f', 0, 0.98, 0);
      addPart(parts, new THREE.CylinderGeometry(0.085, 0.06, 0.22, 7), steelDark, 0, -0.56, 0);
      addPart(parts, new THREE.ConeGeometry(0.085, 0.5, 6), steel, 0, 2.74, 0);
      addPart(parts, new THREE.CylinderGeometry(0.09, 0.09, 0.06, 7), gold, 0, 2.46, 0);
      // pennon
      addPart(parts, new THREE.BoxGeometry(0.02, 0.34, 0.5), '#f0e4c0', 0, 2.2, 0.27, 0.25, 0, 0);
      addPart(parts, new THREE.BoxGeometry(0.026, 0.12, 0.42), steel /* placeholder replaced below */, 0, 2.2, 0.24);
      break;
    case 'bow':
    case 'longbow': {
      const isLong = weapon === 'longbow';
      const R = isLong ? 0.9 : 0.68, arc = Math.PI * 0.78;
      const bow = new THREE.TorusGeometry(R, isLong ? 0.028 : 0.024, 5, 16, arc);
      // Torus lies in XY plane, arc starts along +X; center it around -Z aim. We rotate so bow is vertical-ish curved forward.
      addPart(parts, bow, wood, 0, 0.2 - R * Math.cos(arc / 2), -R * Math.sin(arc / 2) * 0 + 0.1, 0.0, Math.PI / 2, Math.PI / 2 + arc / 2 - Math.PI);
      // string as thin box between tips
      const chord = 2 * R * Math.sin(arc / 2);
      addPart(parts, new THREE.CylinderGeometry(0.008, 0.008, chord, 4), '#d8cfb6', 0, 0.2 - R * Math.cos(arc / 2) * 0, 0.1 + R - R * Math.cos(arc / 2) + 0.0, 0, 0, Math.PI / 2);
      // grip wrap
      addPart(parts, new THREE.CylinderGeometry(0.042, 0.042, 0.22, 6), leather, 0, 0.2 - R * Math.cos(arc / 2), 0.1 + R * 1.0, 0, 0, Math.PI / 2);
      break;
    }
    case 'crossbow':
      addPart(parts, new THREE.BoxGeometry(0.085, 0.09, 0.92), wood, 0, 0, 0.12, 0, 0, 0);
      addPart(parts, new THREE.BoxGeometry(0.07, 0.15, 0.3), wood, 0, -0.08, 0.46);
      addPart(parts, new THREE.BoxGeometry(1.05, 0.055, 0.065), '#6f512f', 0, 0.08, -0.32);
      addPart(parts, new THREE.BoxGeometry(0.26, 0.06, 0.07), '#7d5b36', 20 * 0 + 0, 0, 0, 0, 0, 0);
      // curved limbs via rotated boxes
      addPart(parts, new THREE.BoxGeometry(0.56, 0.05, 0.06), '#6f512f', -0.27, 0.07, -0.25, 0, 0.45, 0);
      addPart(parts, new THREE.BoxGeometry(0.56, 0.05, 0.06), '#6f512f', 0.27, 0.07, -0.25, 0, -0.45, 0);
      addPart(parts, new THREE.CylinderGeometry(0.007, 0.007, 0.95, 4), '#ddd5bd', 0, 0.08, -0.12, 0, 0, Math.PI / 2);
      addPart(parts, new THREE.BoxGeometry(0.025, 0.025, 0.55), '#c8c2ae', 0, 0.10, 0.02);
      addPart(parts, new THREE.ConeGeometry(0.035, 0.12, 4), steel, 0, 0.10, -0.3, -Math.PI / 2, 0, 0);
      break;
    case 'hammer':
      addPart(parts, new THREE.CylinderGeometry(0.034, 0.04, 0.95, 6), wood, 0, 0.28, 0);
      addPart(parts, new THREE.BoxGeometry(0.22, 0.18, 0.2), steelDark, 0, 0.78, 0);
      addPart(parts, new THREE.BoxGeometry(0.24, 0.07, 0.22), steel, 0, 0.88, 0);
      break;
    case 'dagger':
      addPart(parts, new THREE.CylinderGeometry(0.025, 0.028, 0.16, 6), leather, 0, 0.02, 0);
      addPart(parts, new THREE.BoxGeometry(0.16, 0.035, 0.045), steelDark, 0, 0.11, 0);
      addPart(parts, new THREE.BoxGeometry(0.055, 0.46, 0.022), steel, 0, 0.36, 0);
      addPart(parts, new THREE.ConeGeometry(0.035, 0.12, 4), steel, 0, 0.65, 0, 0, Math.PI / 4, 0, 1, 1, 0.4);
      break;
    default:
      addPart(parts, new THREE.CylinderGeometry(0.03, 0.035, 1.2, 6), wood, 0, 0.3, 0);
      break;
  }
  return mergeParts(parts);
}

// fix lance pennon color by rebuilding quickly? keep steel overwritten later via custom build below.

function buildBanner(team) {
  const parts = [];
  addPart(parts, new THREE.CylinderGeometry(0.028, 0.034, 1.6, 6), '#4a3521', 0, 0.8, 0);
  addPart(parts, new THREE.SphereGeometry(0.055, 6, 5), team.secondary, 0, 1.62, 0);
  addPart(parts, new THREE.BoxGeometry(0.03, 0.44, 0.62), team.base, 0, 1.38, 0.33);
  addPart(parts, new THREE.BoxGeometry(0.038, 0.09, 0.64), team.secondary, 0, 1.56, 0.33);
  addPart(parts, new THREE.BoxGeometry(0.035, 0.22, 0.16), team.secondary, 0, 1.38, 0.33);
  return mergeParts(parts);
}

// Horse geometries
function buildHorseBody(mount, color, team) {
  const parts = [];
  const dark = new THREE.Color(color).multiplyScalar(0.55);
  const darkHex = '#' + dark.getHexString();
  const heavy = mount === 'heavy';
  // barrel
  addPart(parts, new THREE.SphereGeometry(0.62, 10, 8), color, 0, 1.42, 0.05, 0, 0, 0, 0.92, 0.9, 1.85);
  addPart(parts, new THREE.SphereGeometry(0.54, 8, 6), color, 0, 1.46, -0.62, 0, 0, 0, 0.94, 1.05, 1.0);
  addPart(parts, new THREE.SphereGeometry(0.58, 8, 6), color, 0, 1.48, 0.62, 0, 0, 0, 0.96, 1.05, 0.95);
  // neck
  addPart(parts, new THREE.CylinderGeometry(0.24, 0.38, 0.95, 8), color, 0, 2.0, -0.94, -0.62, 0, 0, 0.85, 1, 1.05);
  // head
  addPart(parts, new THREE.CylinderGeometry(0.16, 0.24, 0.62, 8), color, 0, 2.43, -1.38, 2.28, 0, 0, 0.86, 1, 1);
  addPart(parts, new THREE.SphereGeometry(0.16, 7, 5), darkHex, 0, 2.22, -1.63, 0, 0, 0, 0.9, 0.8, 0.9);
  for (const sx of [-1, 1]) addPart(parts, new THREE.ConeGeometry(0.055, 0.18, 4), color, sx * 0.11, 2.74, -1.24, -0.15, 0, sx * 0.15);
  // mane
  for (let i = 0; i < 5; i++) addPart(parts, new THREE.BoxGeometry(0.07, 0.16, 0.19), darkHex, 0, 2.42 - i * 0.18, -0.85 - i * 0.075, 0.6, 0, 0);
  // tail
  addPart(parts, new THREE.CylinderGeometry(0.09, 0.055, 0.95, 6), darkHex, 0, 1.15, 1.22, 0.42, 0, 0);
  addPart(parts, new THREE.ConeGeometry(0.09, 0.45, 5), darkHex, 0, 0.62, 1.46, 0.35, 0, 0);
  // saddle blanket
  addPart(parts, new THREE.CylinderGeometry(0.68, 0.68, 0.68, 10, 1, true, 0, Math.PI), team.base, 0, 1.76, 0.06, 0, 0, Math.PI / 2, 0.94, 1, 0.82);
  addPart(parts, new THREE.BoxGeometry(0.56, 0.06, 0.62), team.base, 0, 2.01, 0.1);
  addPart(parts, new THREE.BoxGeometry(0.6, 0.07, 0.12), team.secondary, 0, 2.03, -0.2);
  addPart(parts, new THREE.BoxGeometry(0.6, 0.07, 0.12), team.secondary, 0, 2.03, 0.4);
  // saddle
  addPart(parts, new THREE.BoxGeometry(0.46, 0.14, 0.52), '#3b2818', 0, 2.08, 0.08);
  addPart(parts, new THREE.BoxGeometry(0.5, 0.3, 0.1), '#3b2818', 0, 2.13, -0.2, -0.25, 0, 0);
  addPart(parts, new THREE.BoxGeometry(0.5, 0.24, 0.1), '#3b2818', 0, 2.13, 0.38, 0.3, 0, 0);
  // saddlebags / bedroll
  addPart(parts, new THREE.CylinderGeometry(0.13, 0.13, 0.62, 7), '#6f5c45', 0, 1.88, 0.62, 0, 0, Math.PI / 2);
  if (heavy) {
    // barding: steel chamfron, peytral, crupper, flanchards
    addPart(parts, new THREE.BoxGeometry(0.34, 0.34, 0.1), '#9aa0a8', 0, 2.42, -1.68, 0.42, 0, 0);
    addPart(parts, new THREE.ConeGeometry(0.075, 0.34, 5), '#b9bfc7', 0, 2.23, -1.84, Math.PI / 2 + 0.2, 0, 0);
    addPart(parts, new THREE.SphereGeometry(0.62, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.62), '#8d939b', 0, 1.38, -0.64, 0, 0, 0, 1.0, 0.95, 0.8);
    addPart(parts, new THREE.TorusGeometry(0.55, 0.05, 5, 12), team.secondary, 0, 1.62, -0.88, 0.15, 0, 0, 1, 0.85, 1);
    for (const sx of [-1, 1]) {
      addPart(parts, new THREE.BoxGeometry(0.11, 0.62, 0.86), '#8a9098', sx * 0.58, 1.46, 0.06, 0, 0, sx * 0.08);
      addPart(parts, new THREE.BoxGeometry(0.13, 0.13, 0.88), team.secondary, sx * 0.62, 1.7, 0.06, 0, 0, sx * 0.08);
      addPart(parts, new THREE.BoxGeometry(0.1, 0.55, 0.7), '#7f858d', sx * 0.54, 1.5, 0.68, 0.15, 0, sx * 0.08);
    }
  }
  return mergeParts(parts);
}

function buildHorseLegs(front, color) {
  const parts = [];
  const dark = new THREE.Color(color).multiplyScalar(0.5);
  const darkHex = '#' + dark.getHexString();
  const zs = front ? -0.62 : 0.62;
  for (const sx of [-1, 1]) {
    const x = sx * 0.3;
    // pivot local at y=0 mapped later; geometry placed around top at y=0.98 going down
    addPart(parts, new THREE.CylinderGeometry(0.12, 0.085, 0.48, 7), color, x, 0.72, zs, front ? -0.08 : 0.1, 0, 0);
    addPart(parts, new THREE.SphereGeometry(0.1, 6, 5), color, x, 0.48, zs + (front ? -0.02 : 0.03));
    addPart(parts, new THREE.CylinderGeometry(0.075, 0.06, 0.44, 6), darkHex, x, 0.25, zs + (front ? -0.03 : 0.02), front ? 0.05 : -0.04, 0, 0);
    addPart(parts, new THREE.CylinderGeometry(0.085, 0.095, 0.11, 6), '#1f1913', x, 0.055, zs + (front ? -0.02 : 0.01));
  }
  return mergeParts(parts);
}

// Rider geometry uses baseY = rider offset, with specialised bent legs merged into torso.
function buildRiderLegs(team) {
  const parts = [];
  for (const sx of [-1, 1]) {
    addPart(parts, new THREE.CylinderGeometry(0.115, 0.1, 0.46, 6), '#4a3c2d', sx * 0.45, 0.6, 0.05, 0.15, 0, sx * -0.42);
    addPart(parts, new THREE.CylinderGeometry(0.085, 0.07, 0.44, 6), '#6d7279', sx * 0.5, 0.28, 0.0, 0.28, 0, sx * 0.05);
    addPart(parts, new THREE.BoxGeometry(0.14, 0.13, 0.3), '#292018', sx * 0.5, 0.1, -0.12);
    addPart(parts, new THREE.SphereGeometry(0.105, 6, 5), '#8f959d', sx * 0.49, 0.44, 0.16);
  }
  return mergeParts(parts);
}

// ---------------------------------------------------------------------------
// Low-poly fallbacks used when only a software rasteriser is available. They
// keep the silhouette, heraldry and animation while cutting triangles ~15x.
// ---------------------------------------------------------------------------
let LOW_DETAIL = false;
export function setLowDetail(v) { LOW_DETAIL = !!v; }

function buildLowLegs() {
  const parts = [];
  for (const sx of [-1, 1]) {
    addPart(parts, new THREE.BoxGeometry(0.19, 0.46, 0.21), '#4b4034', sx * 0.15, -0.21, 0);
    addPart(parts, new THREE.BoxGeometry(0.16, 0.42, 0.18), '#5f5548', sx * 0.15, -0.6, 0);
    addPart(parts, new THREE.BoxGeometry(0.17, 0.11, 0.30), '#241b13', sx * 0.15, -0.8, -0.04);
  }
  return mergeParts(parts);
}

function buildLowTorso(look, team, skin, RB, shield, banner) {
  const parts = [];
  const arm = look.body === 'plate' || look.body === 'heavy' ? '#8a9099' : look.body === 'mail' ? '#6b7077' : look.body === 'leather' ? '#5c4630' : team.muted;
  addPart(parts, new THREE.BoxGeometry(0.5, 0.64, 0.3), arm, 0, 1.22 + RB, 0);
  addPart(parts, new THREE.BoxGeometry(0.22, 0.54, 0.04), team.base, 0, 1.2 + RB, -0.165);
  addPart(parts, new THREE.BoxGeometry(0.12, 0.66, 0.32), team.secondary, 0, 1.24 + RB, 0);
  for (const sx of [-1, 1]) addPart(parts, new THREE.BoxGeometry(0.17, 0.5, 0.2), arm, sx * 0.34, 1.24 + RB, 0);
  addPart(parts, new THREE.BoxGeometry(0.26, 0.27, 0.26), skin, 0, 1.72 + RB, 0);
  const helmCol = ['great', 'bascinet', 'kettle', 'sallet'].includes(look.helm) ? '#8f959e' : look.helm === 'hood' ? team.dark : '#6e6a63';
  addPart(parts, new THREE.BoxGeometry(0.29, 0.16, 0.29), helmCol, 0, 1.88 + RB, 0);
  if (['great', 'bascinet', 'sallet'].includes(look.helm)) addPart(parts, new THREE.BoxGeometry(0.26, 0.18, 0.27), helmCol, 0, 1.75 + RB, -0.02);
  if (look.helm === 'hood') addPart(parts, new THREE.ConeGeometry(0.19, 0.3, 4), team.dark, 0, 2.04 + RB, 0, 0, Math.PI / 4, 0);
  if (shield && shield !== 'none') {
    const sw = shield === 'tower' ? 0.56 : 0.42, sh = shield === 'tower' ? 0.86 : 0.56;
    addPart(parts, new THREE.BoxGeometry(sw, sh, 0.06), team.base, -0.45, 1.12 + RB, -0.24);
    addPart(parts, new THREE.BoxGeometry(sw * 0.32, sh * 0.82, 0.075), team.secondary, -0.45, 1.12 + RB, -0.245);
  }
  if (banner) {
    addPart(parts, new THREE.CylinderGeometry(0.03, 0.035, 1.7, 4), '#4a3521', 0.2, 2.2 + RB, 0.15);
    addPart(parts, new THREE.BoxGeometry(0.04, 0.52, 0.6), team.base, 0.2, 2.72 + RB, 0.45);
    addPart(parts, new THREE.BoxGeometry(0.05, 0.12, 0.62), team.secondary, 0.2, 2.9 + RB, 0.45);
  }
  return mergeParts(parts);
}

function buildLowWeapon(weapon) {
  const parts = []; const steel = '#bcc2ca', wood = '#6a4a2c';
  switch (weapon) {
    case 'spear': addPart(parts, new THREE.CylinderGeometry(0.028, 0.03, 2.3, 4), wood, 0, 0.55, 0); addPart(parts, new THREE.ConeGeometry(0.07, 0.32, 4), steel, 0, 1.85, 0); break;
    case 'lance': addPart(parts, new THREE.CylinderGeometry(0.035, 0.05, 3.1, 4), '#73512f', 0, 0.98, 0); addPart(parts, new THREE.ConeGeometry(0.085, 0.45, 4), steel, 0, 2.75, 0); break;
    case 'axe': addPart(parts, new THREE.CylinderGeometry(0.035, 0.04, 1.3, 4), wood, 0, 0.35, 0); addPart(parts, new THREE.BoxGeometry(0.07, 0.38, 0.34), steel, 0, 0.85, -0.16); break;
    case 'greatsword': addPart(parts, new THREE.BoxGeometry(0.09, 1.6, 0.035), steel, 0, 0.85, 0); addPart(parts, new THREE.BoxGeometry(0.34, 0.06, 0.07), '#c8a55a', 0, 0.2, 0); break;
    case 'bow': case 'longbow': addPart(parts, new THREE.BoxGeometry(0.05, 1.55, 0.05), '#7a5a35', 0, -0.1, 0); break;
    case 'crossbow': addPart(parts, new THREE.BoxGeometry(0.12, 0.9, 0.1), wood, 0, 0.15, 0); addPart(parts, new THREE.BoxGeometry(0.62, 0.07, 0.07), '#6b6f75', 0, 0.5, 0); break;
    case 'hammer': addPart(parts, new THREE.CylinderGeometry(0.035, 0.04, 1.2, 4), wood, 0, 0.35, 0); addPart(parts, new THREE.BoxGeometry(0.4, 0.24, 0.24), steel, 0, 0.9, 0); break;
    default: addPart(parts, new THREE.BoxGeometry(0.075, 0.95, 0.03), steel, 0, 0.5, 0); addPart(parts, new THREE.BoxGeometry(0.25, 0.055, 0.06), '#c8a55a', 0, 0.08, 0); addPart(parts, new THREE.BoxGeometry(0.045, 0.26, 0.045), '#35261a', 0, -0.08, 0);
  }
  return mergeParts(parts);
}

function buildLowHorse(mountColor, team) {
  const parts = [];
  addPart(parts, new THREE.BoxGeometry(0.72, 0.78, 2.05), mountColor, 0, 1.45, 0.05);
  addPart(parts, new THREE.BoxGeometry(0.44, 0.8, 0.5), mountColor, 0, 1.95, -0.9, 0.45, 0, 0);
  addPart(parts, new THREE.BoxGeometry(0.34, 0.38, 0.66), mountColor, 0, 2.42, -1.3, 0.35, 0, 0);
  addPart(parts, new THREE.BoxGeometry(0.74, 0.12, 0.6), team.base, 0, 1.86, 0.02);
  addPart(parts, new THREE.BoxGeometry(0.1, 0.5, 0.1), '#2f261e', 0, 1.35, 1.12, 0.3, 0, 0);
  return mergeParts(parts);
}

function buildLowHorseLegs(front, color) {
  const parts = []; const zs = front ? -0.62 : 0.62;
  for (const sx of [-1, 1]) addPart(parts, new THREE.BoxGeometry(0.17, 0.95, 0.17), color, sx * 0.3, 0.48, zs);
  return mergeParts(parts);
}

// ---------------------------------------------------------------------------
export class SoldierBatch {
  constructor(unitDef, faction, count, opts = {}) {
    this.def = unitDef; this.faction = faction; this.look = unitDef.look;
    this.count = count; this.cavalry = !!this.look.mount; this.RB = this.cavalry ? 1.66 : 0;
    this.baseGeo = {}; this.weaponGeo = {}; this.horseGeo = null;
    const team = shades(faction);
    this.team = team;
    const bodyColors = { skin: pick(SKIN, unitDef.name.length) };
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: this.cavalry ? 0.72 : 0.78, metalness: 0.22 });
    this.material = mat;
    this.parts = [];
    const mk = (name, geo, pivot, opts2 = {}) => {
      if (!geo) return null;
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.castShadow = !!opts.castShadow;
      mesh.receiveShadow = false;
      mesh.name = `${unitDef.id}:${name}`;
      const parent = opts2.parent || opts2.group || opts.group;
      if (parent) parent.add(mesh);
      const part = { name, mesh, pivot: pivot || new THREE.Matrix4(), weapon: name === 'weapon', ...opts2 };
      this.parts.push(part); return part;
    };
    const G = opts.group;
    // geometries (weapons cached per weapon type)
    const cache = SoldierBatch.geoCache;
    const gk = (key, builder) => { if (!cache[key]) cache[key] = builder(); return cache[key]; };
    if (LOW_DETAIL) {
      const look = this.look, skin = bodyColors.skin;
      if (this.cavalry) {
        const mkColor = look.mountColor || '#5a4030';
        this.horseGeo = gk(`low:horse:${mkColor}:${team.base}`, () => buildLowHorse(mkColor, team));
        this.frontLegGeo = gk(`low:hfront:${mkColor}`, () => buildLowHorseLegs(true, mkColor));
        this.backLegGeo = gk(`low:hback:${mkColor}`, () => buildLowHorseLegs(false, mkColor));
        mk('horseBody', this.horseGeo, new THREE.Matrix4(), { castShadow: opts.castShadow });
        mk('horseFront', this.frontLegGeo, new THREE.Matrix4().makeTranslation(0, 0.95, 0), { anim: 'hfront' });
        mk('horseBack', this.backLegGeo, new THREE.Matrix4().makeTranslation(0, 1.0, 0), { anim: 'hback' });
        const rider = gk(`low:rider:${look.body}|${look.helm}|${look.shield}|${team.base}|${team.secondary}|${team.muted}|${skin}|${this.RB}`, () => buildLowTorso(look, team, skin, this.RB, look.shield, false));
        mk('torso', rider, new THREE.Matrix4(), { castShadow: opts.castShadow });
        const wg = gk(`low:weapon:${look.weapon}`, () => buildLowWeapon(look.weapon));
        mk('weapon', wg, new THREE.Matrix4().makeTranslation(0.48, 1.02 + this.RB, -0.18), { weapon: true });
      } else {
        const lg = gk('low:legs', () => buildLowLegs());
        mk('legs', lg, new THREE.Matrix4(), { anim: 'legs', castShadow: opts.castShadow });
        const body = gk(`low:body:${look.body}|${look.helm}|${look.shield}|${look.banner}|${team.base}|${team.secondary}|${team.muted}|${team.dark}|${skin}`, () => buildLowTorso(look, team, skin, 0, look.shield, look.banner));
        mk('torso', body, new THREE.Matrix4(), { castShadow: opts.castShadow });
        const wg = gk(`low:weapon:${look.weapon}`, () => buildLowWeapon(look.weapon));
        mk('weapon', wg, this.weaponBasePose(), { weapon: true });
      }
    } else {
    const legKey = `${this.look.body}|${team.base}|${team.muted}|${team.dark}`;
    const legsGeo = gk('legs:' + legKey, () => buildLegs(this.look, team.base, team));
    const torsoGeo = gk('torso:' + legKey + ':' + bodyColors.skin, () => buildTorso(this.look, team.base, team, bodyColors, this.RB));
    const headGeo = gk('head:' + bodyColors.skin + ':' + this.RB, () => buildHead(bodyColors, this.RB));
    const helmGeo = gk('helm:' + this.look.helm + ':' + team.muted + team.dark + ':' + this.RB, () => buildHelm(this.look.helm, team, this.RB));
    const shieldGeo = this.look.shield === 'none' ? null : gk('shield:' + this.look.shield + ':' + team.base + team.secondary, () => buildShield(this.look.shield, team));
    const weaponGeo = gk('weapon:' + this.look.weapon, () => buildWeapon(this.look.weapon));
    const bannerGeo = this.look.banner ? gk('banner:' + team.base + team.secondary, () => buildBanner(team)) : null;

    const rigid = (geo, m4) => {
      if (!geo) return null;
      const c = geo.clone();
      if (m4) c.applyMatrix4(m4);
      for (const k of Object.keys(c.attributes)) if (!['position', 'normal', 'color'].includes(k)) c.deleteAttribute(k);
      return c;
    };
    const mergeRigid = (parts) => mergeParts(parts.filter(Boolean));
    const shieldM = this.cavalry
      ? new THREE.Matrix4().makeTranslation(-0.50, 1.08 + this.RB, -0.20).multiply(new THREE.Matrix4().makeRotationY(-0.05))
      : new THREE.Matrix4().makeTranslation(-0.46, 1.14, -0.22).multiply(new THREE.Matrix4().makeRotationY(-0.12));
    const bannerM = this.cavalry
      ? new THREE.Matrix4().makeTranslation(0.05, 0.6 + this.RB, 0.32)
      : new THREE.Matrix4().makeTranslation(0.14, 0.65, 0.36);

    if (this.cavalry) {
      const mkColor = this.look.mountColor || '#5a4030';
      this.horseGeo = gk(`horse:${this.look.mount}:${mkColor}:${team.base}${team.secondary}`, () => buildHorseBody(this.look.mount, mkColor, team));
      this.frontLegGeo = gk(`hfront:${mkColor}`, () => buildHorseLegs(true, mkColor));
      this.backLegGeo = gk(`hback:${mkColor}`, () => buildHorseLegs(false, mkColor));
      mk('horseBody', this.horseGeo, new THREE.Matrix4(), { castShadow: opts.castShadow });
      mk('horseFront', this.frontLegGeo, new THREE.Matrix4().makeTranslation(0, 0.95, 0), { anim: 'hfront', castShadow: opts.castShadow });
      mk('horseBack', this.backLegGeo, new THREE.Matrix4().makeTranslation(0, 1.0, 0), { anim: 'hback', castShadow: opts.castShadow });
      // Rider torso, head, helm, legs, shield and banner share one rigid matrix.
      const riderGeo = mergeRigid([
        torsoGeo, headGeo, helmGeo, buildRiderLegs(team),
        rigid(shieldGeo, shieldM), rigid(bannerGeo, bannerM),
      ]);
      mk('torso', riderGeo, new THREE.Matrix4(), { castShadow: opts.castShadow });
      mk('weapon', weaponGeo, new THREE.Matrix4().makeTranslation(0.48, 1.02 + this.RB, -0.18), { weapon: true });
    } else {
      mk('legs', legsGeo, new THREE.Matrix4(), { anim: 'legs', castShadow: opts.castShadow });
      const bodyGeo = mergeRigid([
        torsoGeo, headGeo, helmGeo,
        rigid(shieldGeo, shieldM), rigid(bannerGeo, bannerM),
      ]);
      mk('torso', bodyGeo, new THREE.Matrix4(), { castShadow: opts.castShadow });
      const wBase = this.weaponBasePose();
      mk('weapon', weaponGeo, wBase, { weapon: true });
    }
    }
    // init instance colors for variation
    for (let i = 0; i < count; i++) {
      const c = 0.88 + ((i * 37) % 21) / 100;
      _color.setRGB(c, c * 0.985, c * 0.95);
      for (const p of this.parts) p.mesh.setColorAt(i, _color);
    }
    for (const p of this.parts) if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true;
    this._root = new THREE.Matrix4(); this._m = new THREE.Matrix4(); this._loc = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._v = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1);
  }

  weaponBasePose() {
    const w = this.look.weapon;
    const m = new THREE.Matrix4();
    const tx = this.cavalry ? 0.48 : 0.45, ty = 1.08 + this.RB, tz = -0.16;
    let rx = -0.35, ry = 0, rz = -0.22;
    if (w === 'spear') { rx = -0.12; rz = -0.08; }
    if (w === 'lance') { rx = -0.2; rz = -0.15; }
    if (w === 'bow' || w === 'longbow') { rx = -0.2; ry = -0.1; rz = -0.05; }
    if (w === 'crossbow') { rx = 0.95; rz = -0.1; }
    if (w === 'greatsword') { rx = -0.55; rz = -0.3; }
    if (w === 'axe' || w === 'hammer') { rx = -0.3; rz = -0.25; }
    m.makeTranslation(tx, ty, tz);
    m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')));
    return m;
  }

  update(soldiers, time, dt, opts = {}) {
    if (opts.hidden) { for (const p of this.parts) p.mesh.visible = false; return; }
    for (const p of this.parts) p.mesh.visible = true;
    const isCav = this.cavalry, RB = this.RB;
    const e = this._e, q = this._q, root = this._root, loc = this._loc, m = this._m, v = this._v, sVec = this._s;
    for (let i = 0; i < soldiers.length; i++) {
      const s = soldiers[i];
      if (s.phase == null) s.phase = Math.random() * 6;
      const move = s.alive ? (s.moveAmt || 0) : 0;
      const gallop = isCav ? 2.4 : 1.55;
      if (s.alive) s.phase += dt * (1.2 + move * (isCav ? 9.5 : 6.2));
      const ph = s.phase;
      // root transform
      if (s.alive) {
        e.set(0, s.heading, 0, 'YXZ'); q.setFromEuler(e);
        v.set(s.x, s.y, s.z); sVec.set(1, 1, 1); root.compose(v, q, sVec);
      } else {
        // fallen body
        if (isCav) {
          e.set(0.25, s.heading, 1.35, 'YXZ'); q.setFromEuler(e); v.set(s.x, s.y + 0.55, s.z);
        } else {
          e.set(Math.PI / 2 - 0.08, s.heading, 0.12, 'YXZ'); q.setFromEuler(e); v.set(s.x, s.y + 0.2, s.z);
        }
        sVec.set(1, 1, 1); root.compose(v, q, sVec);
      }
      const walkSwing = Math.sin(ph) * (s.alive ? 0.62 : 1) * move;
      const bob = s.alive ? Math.abs(Math.sin(ph)) * (isCav ? 0.085 : 0.045) * move : 0;
      const lean = s.alive ? -0.07 * move : 0;
      const atk = (s.attackT || 0) > 0 ? 1 - s.attackT / 0.48 : 0;
      const atkSwing = atk > 0 ? Math.sin(Math.min(1, Math.max(0, atk)) * Math.PI) : 0;
      for (const p of this.parts) {
        const n = p.name;
        let show = true;
        if (!s.alive && (n === 'weapon')) show = false;
        // compose local matrix
        if (n === 'legs') {
          if (s.alive) {
            e.set(walkSwing, 0, 0, 'YXZ'); q.setFromEuler(e); v.set(0, bob * 0.4, 0);
            loc.compose(v, q, sVec.set(1, 1, 1)); m.copy(loc);
          } else { m.copy(p.pivot); }
        } else if (n === 'horseFront' || n === 'horseBack') {
          if (s.alive) {
            const ang = Math.sin(ph + (n === 'horseFront' ? 0.4 : Math.PI - 0.5)) * (0.25 + move * 0.62);
            e.set(ang, 0, 0, 'YXZ'); q.setFromEuler(e); v.copy(p.pivot); v.y += bob * 0.35;
            loc.compose(v, q, sVec.set(1, 1, 1)); m.copy(loc);
          } else m.copy(p.pivot);
        } else if (n === 'horseBody' || n === 'torso' || n === 'riderLegs' || n === 'head' || n === 'helm' || n === 'shield' || n === 'banner') {
          if (s.alive) {
            const bend = n === 'torso' ? lean : 0;
            e.set(bend + (n === 'head' && atkSwing > 0 ? -0.2 * atkSwing : 0), 0, n === 'torso' ? Math.sin(ph * 0.5) * 0.035 * move : 0, 'YXZ'); q.setFromEuler(e);
            // offset around feet for lean/bob without disturbing part local positions
            m.copy(p.pivot);
            loc.makeRotationFromEuler(e);
            if (n === 'torso') { v.set(0, bob, 0); loc.setPosition(v); }
            // for parts that pivot around torso center apply bend around y=1.05+RB
            if (n === 'head' || n === 'helm') loc.makeTranslation(0, (bob * 0.8) + bend * -0.0, 0);
            m.premultiply(loc);
          } else {
            if (n === 'shield') { // fallen shield lies nearby
              m.copy(p.pivot);
            } else m.copy(p.pivot);
          }
        } else if (n === 'weapon') {
          if (s.alive) {
            m.copy(p.pivot);
            let rxAdd = 0, rzAdd = 0, txAdd = 0;
            const wp = this.look.weapon;
            const charging = s.weaponTilt || 0;
            if (wp === 'lance') { rxAdd = charging * -0.92; }
            else if (wp === 'spear') { rxAdd = charging * -0.85; }
            else if (wp === 'bow' || wp === 'longbow') { rxAdd = s.aiming ? -1.35 : 0; }
            else if (wp === 'crossbow') { rxAdd = s.aiming ? -1.45 : 0; }
            else { rxAdd = -1.3 * atkSwing; rzAdd = -0.55 * atkSwing; txAdd = -0.12 * atkSwing; }
            e.set(rxAdd, 0, rzAdd, 'YXZ'); q.setFromEuler(e);
            if (txAdd) loc.makeTranslation(txAdd, bob * 0.6, 0); else loc.makeTranslation(0, bob * 0.6, 0);
            loc.multiply(new THREE.Matrix4().makeRotationFromEuler(e));
            m.premultiply(loc);
          } else m.copy(p.pivot);
        } else m.copy(p.pivot);
        if (!show) { m.makeScale(0, 0, 0); }
        this._m.multiplyMatrices(root, m);
        p.mesh.setMatrixAt(i, this._m);
      }
    }
    for (const p of this.parts) p.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() { for (const p of this.parts) p.mesh.geometry?.dispose?.(); }
}
SoldierBatch.geoCache = {};

// ---------------------------------------------------------------------------
// Player commander avatar — a mounted royal knight with banner and cape.
// ---------------------------------------------------------------------------
export class PlayerAvatar {
  constructor(faction, scene) {
    this.faction = faction;
    this.group = new THREE.Group();
    this.group.name = 'playerAvatar';
    this.team = shades(faction);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.28 });
    const clothMat = new THREE.MeshStandardMaterial({ color: faction.color, roughness: 0.85, side: THREE.DoubleSide, map: null });
    const trimMat = new THREE.MeshStandardMaterial({ color: faction.secondary, roughness: 0.5, metalness: 0.45 });
    this.mat = mat; this.clothMat = clothMat; this.trimMat = trimMat;
    const team = this.team;
    const mk = (geo, parent = this.group, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; parent.add(m); return m; };
    // horse body (reuse shared horse builder with heavy barding)
    const horseGeo = SoldierBatch.geoCache['playerhorse'] || (SoldierBatch.geoCache['playerhorse'] = buildHorseBody('heavy', '#3a2e2a', team));
    // custom: use colour variation with caparison blue already; overwrite base dark horse colour via darker scheme? build fresh using horse builder and recolor not needed.
    this.horse = mk(SoldierBatch.geoCache['playerhorse']);
    // legs with pivots
    this.legs = [];
    for (const [front, zs, y] of [[true, -0.62, 0.95], [false, 0.62, 1.0]]) {
      const lg = new THREE.Group(); lg.position.set(0, y, 0); this.group.add(lg);
      const geo = SoldierBatch.geoCache['pl:' + front] || (SoldierBatch.geoCache['pl:' + front] = buildHorseLegs(front, '#332824'));
      mk(geo, lg);
      this.legs.push(lg);
    }
    // rider
    this.RB = 1.66;
    this.rider = new THREE.Group(); this.rider.position.y = 0; this.group.add(this.rider);
    const bodyColors = { skin: '#d0a17c' };
    const torsoGeo = SoldierBatch.geoCache['playerTorso'] || (SoldierBatch.geoCache['playerTorso'] = buildTorso({ body: 'plate' }, team.base, team, bodyColors, this.RB));
    mk(torsoGeo, this.rider);
    // legs around saddle
    const legsGeo = SoldierBatch.geoCache['playerRiderLegs'] || (SoldierBatch.geoCache['playerRiderLegs'] = buildRiderLegs(team));
    mk(legsGeo, this.rider);
    const headGeo = SoldierBatch.geoCache['playerHead'] || (SoldierBatch.geoCache['playerHead'] = buildHead(bodyColors, this.RB));
    mk(headGeo, this.rider);
    // crown-helm: great helm + gold crown circlet + blue plume
    const helmParts = [];
    addPart(helmParts, new THREE.CylinderGeometry(0.172, 0.185, 0.31, 10), '#b0b7bf', 0, 1.83 + this.RB, 0, 0, 0, 0, 1, 1, 1.06);
    addPart(helmParts, new THREE.SphereGeometry(0.173, 9, 4, 0, Math.PI * 2, 0, Math.PI * 0.35), '#c0c7cf', 0, 1.97 + this.RB, 0, 0, 0, 0, 1, 0.55, 1.06);
    addPart(helmParts, new THREE.BoxGeometry(0.28, 0.035, 0.05), '#111214', 0, 1.855 + this.RB, -0.176);
    addPart(helmParts, new THREE.BoxGeometry(0.035, 0.25, 0.05), '#c1c8d0', 0, 1.775 + this.RB, -0.186);
    addPart(helmParts, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), '#e3bd63', 0, 2.0 + this.RB, 0);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; addPart(helmParts, new THREE.ConeGeometry(0.035, 0.14, 4), '#e8c56f', Math.cos(a) * 0.19, 2.07 + this.RB, Math.sin(a) * 0.19); }
    addPart(helmParts, new THREE.ConeGeometry(0.09, 0.42, 6), team.base, 0, 2.26 + this.RB, 0.05, 0.3, 0, 0);
    const helmGeo2 = mergeParts(helmParts);
    mk(helmGeo2, this.rider);
    // shield — left arm (hero kite shield with lion charge)
    const shieldParts = [];
    const shp = shieldShape('kite');
    const shg = new THREE.ExtrudeGeometry(shp, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.025, bevelSegments: 1, curveSegments: 6 }); shg.translate(0, 0, -0.035);
    addPart(shieldParts, shg, '#25538a', 0, 0, 0);
    addPart(shieldParts, new THREE.TorusGeometry(0.255, 0.03, 5, 16), '#e2bd62', 0, 0.16, -0.075, 0, 0, 0, 1, 1.5, 1);
    // rampant lion charge made of golden boxes
    addPart(shieldParts, new THREE.BoxGeometry(0.20, 0.34, 0.035), '#f0cd76', 0, 0.10, -0.078, 0, 0, 0.5);
    addPart(shieldParts, new THREE.SphereGeometry(0.085, 6, 5), '#f0cd76', 0.06, 0.34, -0.08, 0, 0, 0, 1, 1, 0.4);
    addPart(shieldParts, new THREE.BoxGeometry(0.28, 0.07, 0.035), '#f0cd76', -0.04, -0.06, -0.08, 0, 0, -0.6);
    addPart(shieldParts, new THREE.ConeGeometry(0.06, 0.3, 4), '#f0cd76', -0.16, 0.28, -0.08, 0, 0, 0.7);
    addPart(shieldParts, new THREE.BoxGeometry(0.72, 0.06, 0.11), '#8d7b54', 0, 0.49, 0);
    const shieldMesh = mk(mergeParts(shieldParts), this.rider);
    shieldMesh.position.set(-0.5, 1.83, -0.22); shieldMesh.rotation.y = -0.08;
    // right arm + sword group
    this.arm = new THREE.Group(); this.arm.position.set(0.46, 2.06, -0.02); this.rider.add(this.arm);
    const armParts = [];
    addPart(armParts, new THREE.SphereGeometry(0.16, 7, 6), '#aab1b9', 0, 0, 0, 0, 0, 0, 1.1, 0.9, 1);
    addPart(armParts, new THREE.CylinderGeometry(0.1, 0.085, 0.36, 7), '#969da5', 0.02, -0.22, 0);
    addPart(armParts, new THREE.CylinderGeometry(0.085, 0.072, 0.34, 7), '#aab1b9', 0.05, -0.52, -0.08, 0.5, 0, 0);
    addPart(armParts, new THREE.SphereGeometry(0.075, 6, 5), '#5d626a', 0.07, -0.7, -0.17);
    const armMesh = mk(mergeParts(armParts), this.arm);
    // sword in hand
    const swordParts = [];
    addPart(swordParts, new THREE.CylinderGeometry(0.03, 0.034, 0.24, 6), '#3a2618', 0, 0.0, 0);
    addPart(swordParts, new THREE.SphereGeometry(0.055, 6, 5), '#e6c36a', 0, -0.14, 0);
    addPart(swordParts, new THREE.BoxGeometry(0.34, 0.06, 0.07), '#e6c36a', 0, 0.13, 0);
    addPart(swordParts, new THREE.BoxGeometry(0.095, 1.22, 0.034), '#d3d9e0', 0, 0.76, 0);
    addPart(swordParts, new THREE.BoxGeometry(0.028, 1.2, 0.042), '#f2f5f8', 0, 0.76, 0);
    addPart(swordParts, new THREE.ConeGeometry(0.055, 0.22, 4), '#d3d9e0', 0, 1.47, 0, 0, Math.PI / 4, 0, 1, 1, 0.42);
    this.sword = mk(mergeParts(swordParts), this.arm); this.sword.position.set(0.07, -0.72, -0.18); this.sword.rotation.x = -0.15;
    // cape: curved plane behind rider with vertex animation done via rotation
    const capeGeo = new THREE.PlaneGeometry(0.86, 1.36, 4, 8);
    const pos = capeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, -0.10 * Math.pow((y + 0.68) / 1.36, 2) * 4 + Math.cos(x * 3.5) * 0.025);
    }
    capeGeo.computeVertexNormals();
    this.cape = new THREE.Mesh(capeGeo, new THREE.MeshStandardMaterial({ color: faction.color, roughness: 0.86, side: THREE.DoubleSide }));
    this.cape.position.set(0, 1.98, 0.3); this.cape.rotation.x = 0.16; this.cape.castShadow = true; this.rider.add(this.cape);
    // cape gold border stripes
    for (const sx of [-1, 1]) { const trim = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.34, 0.014), trimMat); trim.position.set(sx * 0.405, 0, 0.012); this.cape.add(trim); }
    // back banner
    this.banner = new THREE.Group(); this.banner.position.set(0.12, 2.2, 0.36); this.rider.add(this.banner);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 2.7, 6), new THREE.MeshStandardMaterial({ color: '#5a3a20', roughness: 0.7 })); pole.position.y = 0.9; pole.castShadow = true; this.banner.add(pole);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), trimMat); fin.position.y = 2.27; this.banner.add(fin);
    const flagGeo = new THREE.PlaneGeometry(1.15, 0.72, 10, 4); flagGeo.translate(0.575, 0, 0);
    const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color: faction.color, roughness: 0.82, side: THREE.DoubleSide }));
    flag.position.set(0.03, 1.72, 0); flag.castShadow = true; this.banner.add(flag);
    this.flag = flag; this.flagBase = flagGeo.attributes.position.array.slice();
    const flagTrim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.012), trimMat); flagTrim.position.set(0.6, 0, 0.01); flag.add(flagTrim);
    // heraldic emblem (gold diamond / lion silhouette) on flag
    const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.2, 5), trimMat); emblem.position.set(0.5, 0.0, 0.012); flag.add(emblem);
    const emblem2 = new THREE.Mesh(new THREE.CircleGeometry(0.11, 5), new THREE.MeshStandardMaterial({ color: faction.colorDark || '#142c4c', roughness: 0.8 })); emblem2.position.set(0.5, 0.0, 0.016); flag.add(emblem2);
    scene.add(this.group);
    this.group.visible = false;
  }

  setVisible(v) { this.group.visible = v; }
  update(st, dt) {
    // st: x,y,z,heading,moveAmt,phase,attackT,hitFlash,alive,time
    const g = this.group; g.position.set(st.x, st.y, st.z); g.rotation.y = st.heading;
    const move = st.moveAmt || 0;
    const gallop = st.gallop || 0;
    const pitch = Math.sin(st.phase * 2) * 0.025 * move;
    g.rotation.x = pitch;
    // legs
    const a = Math.sin(st.phase * 2) * (0.28 + move * 0.62);
    this.legs[0].rotation.x = a; this.legs[1].rotation.x = -a;
    // rider bob
    this.rider.position.y = Math.abs(Math.sin(st.phase * 2)) * 0.06 * move;
    // cape sway
    this.cape.rotation.x = 0.16 + move * 0.28 + Math.sin(st.phase * 1.3) * 0.06 + gallop * 0.15;
    // banner wave
    const pos = this.flag.geometry.attributes.position; const t = st.time || 0;
    for (let i = 0; i < pos.count; i++) {
      const bx = this.flagBase[i * 3], by = this.flagBase[i * 3 + 1];
      const wave = Math.sin(t * 4.2 + bx * 5.2 + by * 1.2) * 0.09 * (bx / 1.15) + Math.sin(t * 7 + bx * 9) * 0.025 * (bx / 1.15);
      pos.setZ(i, wave); pos.setY(i, by + Math.sin(t * 3 + bx * 4) * 0.035 * (bx / 1.15) - move * 0.05 * (bx / 1.15));
    }
    pos.needsUpdate = true; this.flag.geometry.computeVertexNormals();
    // attack swing
    const atk = (st.attackT || 0) > 0 ? 1 - st.attackT / 0.5 : 0;
    if (atk > 0) {
      const sw = Math.sin(Math.min(1, Math.max(0, atk)) * Math.PI);
      this.arm.rotation.x = -1.9 * sw;
      this.arm.rotation.z = -0.5 * sw;
      this.sword.rotation.x = -0.2 - 0.5 * sw;
    } else {
      this.arm.rotation.x += (0.15 - this.arm.rotation.x) * Math.min(1, dt * 8);
      this.arm.rotation.z += (-0.1 - this.arm.rotation.z) * Math.min(1, dt * 8);
      this.sword.rotation.x += (-0.15 - this.sword.rotation.x) * Math.min(1, dt * 8);
    }
    // lean with strafe? skip
  }
  dispose() { this.group.removeFromParent(); }
}
