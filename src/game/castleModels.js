// ---------------------------------------------------------------------------
// Architecture & props: concentric stone castle, siege engines, camp, village,
// terrain, forests and distant mountains. All built procedurally.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { getTextures, repeatTex, stdMat } from './textures.js';
import { rngFrom } from './world.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const CASTLE = {
  baseY: 5,
  frontZ: -28, backZ: -92, halfW: 40, wallH: 9, wallThick: 2.8, wallTopY: 14,
  gateW: 5.1, gateH: 6.5, gateZ: -28.05,
  keepX: 0, keepZ: -73,
  moatZ1: -23, moatZ2: -8, waterY: 0.42,
};
const C = CASTLE;

export function castleStoneMat(rx = 2, ry = 2, color = '#c3bba9', rough = 0.93) {
  const t = getTextures();
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, map: repeatTex(t.stone, rx, ry), bumpMap: repeatTex(t.stoneBump, rx, ry), bumpScale: 0.9 });
  return m;
}
function woodMat(rx = 1, ry = 1, color = '#b49a75') {
  const t = getTextures();
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, map: repeatTex(t.wood, rx, ry), bumpMap: repeatTex(t.woodBump, rx, ry), bumpScale: 0.5 });
}
function roofMat(rx = 3, ry = 3, color = '#b7c0cc') {
  const t = getTextures();
  return new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.08, map: repeatTex(t.roof, rx, ry), bumpMap: repeatTex(t.roofBump, rx, ry), bumpScale: 0.8 });
}
export function clothMat(color, { heraldic = false, side = THREE.DoubleSide } = {}) {
  const t = getTextures();
  if (heraldic) return new THREE.MeshStandardMaterial({ color, roughness: 0.9, map: repeatTex(t.bannerCloth, 1, 1), side, transparent: false });
  return new THREE.MeshStandardMaterial({ color, roughness: 0.92, map: repeatTex(t.cloth, 2, 2), side });
}
const darkMat = new THREE.MeshStandardMaterial({ color: '#17130f', roughness: 0.9 });
const darkWood = woodMat(1, 1, '#4a3524');
const ironMat = new THREE.MeshStandardMaterial({ color: '#4a4d52', roughness: 0.55, metalness: 0.75 });
const steelMat = new THREE.MeshStandardMaterial({ color: '#9ea4ac', roughness: 0.42, metalness: 0.82 });

function box(w, h, d, mat, x, y, z, parent, rx = 0, ry = 0, rz = 0, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
function cyl(rt, rb, h, seg, mat, x, y, z, parent, shadow = true) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}

// ---------------------------------------------------------------------------
function addBanner(parent, faction, x, y, z, w = 2.4, h = 3.8, poleH = 6, horizontal = false) {
  faction = typeof faction === 'string' ? null : faction;
  faction ||= { color: '#2e6fb5', secondary: '#e6c36a' };
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, poleH, 6), woodMat(1, 2, '#6e5a3d'));
  pole.position.set(x, y + poleH / 2, z); pole.castShadow = true; parent.add(pole);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), new THREE.MeshStandardMaterial({ color: faction.secondary, roughness: 0.4, metalness: 0.6 }));
  fin.position.set(x, y + poleH + 0.08, z); parent.add(fin);
  let flag;
  if (horizontal) {
    // long pennant streaming toward +Z from the pole top
    const g = new THREE.PlaneGeometry(w, h, 8, 4); g.translate(w / 2, 0, 0);
    flag = new THREE.Mesh(g, clothMat(faction.color, { heraldic: true }));
    flag.position.set(x + 0.06, y + poleH - h * 0.55, z); flag.rotation.y = Math.PI / 2;
    flag.castShadow = true;
  } else {
    const g = new THREE.PlaneGeometry(w, h, 5, 7); g.translate(0, -h / 2, 0);
    flag = new THREE.Mesh(g, clothMat(faction.color, { heraldic: true }));
    flag.position.set(x, y + poleH - 0.2, z + 0.08); flag.castShadow = true;
  }
  parent.add(flag);
  return flag;
}

// ---------------------------------------------------------------------------
export function buildCastle(defenderFaction, layout = 0, opts = {}) {
  const group = new THREE.Group(); group.name = 'castle';
  const wallMat = castleStoneMat(2.2, 2.0);
  const trimMat = castleStoneMat(1.2, 0.6, '#b9b09c');
  const roofM = roofMat(3, 2, '#9aa7b8');
  const roofM2 = roofMat(2.4, 2, '#8793a4');
  const woodM = woodMat(1.6, 1.6, '#a58a67');
  const darkWood = woodMat(1.4, 2, '#7a5f43');
  const banners = [];
  const fires = [];

  // ---------- courtyard cobbles & plateau details
  const cobbleMat = castleStoneMat(20, 16, '#8f897c', 1.0);
  const courtyard = new THREE.Mesh(new THREE.PlaneGeometry(76, 60), cobbleMat);
  courtyard.rotation.x = -Math.PI / 2; courtyard.position.set(0, C.baseY + 0.035, -60); courtyard.receiveShadow = true; group.add(courtyard);
  const approach = new THREE.Mesh(new THREE.PlaneGeometry(10, 60), castleStoneMat(3, 16, '#938c7e'));
  approach.rotation.x = -Math.PI / 2; approach.position.set(0, 0.04, -20); approach.receiveShadow = true; group.add(approach);
  // low stone kerb along courtyard walls
  box(76, 0.3, 0.5, trimMat, 0, C.baseY + 0.15, -30.6, group, 0, 0, 0, false);

  // ---------- outer curtain walls (front destructible sections)
  const sections = {};
  const wallDefs = [
    { id: 'L1', x0: -40, x1: -23.5 }, { id: 'L2', x0: -23.5, x1: -7.6 },
    { id: 'R1', x0: 7.6, x1: 23.5 }, { id: 'R2', x0: 23.5, x1: 40 },
  ];
  for (const wd of wallDefs) {
    const w = wd.x1 - wd.x0, cx = (wd.x0 + wd.x1) / 2;
    const g = new THREE.Group();
    const bodyMat = castleStoneMat(Math.max(1.5, w / 3.4), C.wallH / 3.2);
    box(w, C.wallH, C.wallThick, bodyMat, cx, C.baseY + C.wallH / 2, C.frontZ, g);
    // plinth
    box(w + 0.1, 1.2, C.wallThick + 1.0, trimMat, cx, C.baseY + 0.6, C.frontZ + 0.2, g);
    // corbelled parapet + merlons front & back
    box(w, 0.45, 0.7, trimMat, cx, C.wallTopY + 0.22, C.frontZ + C.wallThick / 2 - 0.2, g);
    box(w, 0.45, 0.7, trimMat, cx, C.wallTopY + 0.22, C.frontZ - C.wallThick / 2 + 0.2, g);
    const n = Math.max(3, Math.floor(w / 2.2));
    const step = w / n;
    for (let i = 0; i < n; i++) {
      if (i % 2 === 0) {
        box(1.15, 1.05, 0.62, trimMat, wd.x0 + step * (i + 0.5), C.wallTopY + 0.95, C.frontZ + C.wallThick / 2 - 0.2, g);
        // machicolation corbels
        box(0.55, 0.5, 0.6, trimMat, wd.x0 + step * (i + 0.5), C.wallTopY - 0.2, C.frontZ + C.wallThick / 2 + 0.2, g);
      }
      if (i % 2 === 1) box(1.15, 0.85, 0.55, trimMat, wd.x0 + step * (i + 0.5), C.wallTopY + 0.85, C.frontZ - C.wallThick / 2 + 0.2, g);
    }
    // arrow loops
    for (let i = 0; i < Math.max(1, Math.floor(w / 5)); i++) {
      box(0.24, 1.5, 0.2, darkMat, wd.x0 + (i + 0.5) * (w / Math.max(1, Math.floor(w / 5))), C.baseY + 5.2, C.frontZ + C.wallThick / 2 + 0.02, g, 0, 0, 0, false);
    }
    group.add(g);
    // rubble hidden
    const rubble = new THREE.Group(); rubble.visible = false; const rr = rngFrom(311 + wd.id.charCodeAt(1) * 7 + wd.id.charCodeAt(0));
    for (let i = 0; i < 26; i++) {
      const rw = 1.2 + rr() * 2.6, rh = 0.8 + rr() * 1.5, rd = 1.0 + rr() * 2.2;
      const m = box(rw, rh, rd, trimMat, cx + (rr() - 0.5) * w * 0.95, C.baseY + rh * 0.4 + rr() * 2.4, C.frontZ + (rr() - 0.5) * 4.5, rubble, rr() * 2, rr() * 3, rr() * 2);
      m.castShadow = true;
    }
    // scorched dust base
    const dust = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.05, 8), new THREE.MeshBasicMaterial({ map: getTextures().raw.crater ? new THREE.CanvasTexture(getTextures().raw.crater) : null, transparent: true, opacity: 0.85, depthWrite: false, color: '#7d7466' }));
    dust.rotation.x = -Math.PI / 2; dust.position.set(cx, C.baseY + 0.08, C.frontZ + 1.5); rubble.add(dust);
    group.add(rubble);
    sections[wd.id] = { id: wd.id, group: g, rubble, x0: wd.x0, x1: wd.x1, cx, w, z: C.frontZ, hp: 300, maxHp: 300, breached: false, topY: C.wallTopY };
  }

  // ---------- side & rear walls (static, with battlements)
  const staticWalls = [
    { x: -C.halfW, z: -60, w: 64, rot: true }, { x: C.halfW, z: -60, w: 64, rot: true },
    { x: 0, z: C.backZ, w: 80, rot: false },
  ];
  for (const sw of staticWalls) {
    const g = new THREE.Group(); const mat = castleStoneMat(4, 3);
    if (sw.rot) {
      box(C.wallThick, C.wallH, sw.w, mat, sw.x, C.baseY + C.wallH / 2, sw.z, g);
      box(0.7, 1.0, sw.w, trimMat, sw.x + (sw.x < 0 ? -C.wallThick / 2 + 0.2 : C.wallThick / 2 - 0.2), C.wallTopY + 0.5, sw.z, g);
      for (let i = -6; i <= 6; i += 2) box(0.62, 1.0, 1.15, trimMat, sw.x + (sw.x < 0 ? -C.wallThick / 2 + 0.2 : C.wallThick / 2 - 0.2), C.wallTopY + 1.15, sw.z + i * 4.8, g);
    } else {
      box(sw.w, C.wallH, C.wallThick, mat, sw.x, C.baseY + C.wallH / 2, sw.z, g);
      for (let i = -8; i <= 8; i += 2) box(1.15, 1.0, 0.62, trimMat, i * 4.7, C.wallTopY + 0.5, sw.z + C.wallThick / 2 - 0.2, g);
    }
    group.add(g);
  }

  // ---------- towers
  const addTower = (x, z, r, topY, { roof = false, roofH = 5.2, flag = false, flagHorizontal = false, merlons = 9, damage = 0 } = {}) => {
    const g = new THREE.Group();
    const h = topY - C.baseY;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.95, r * 1.06, h, 14), castleStoneMat(Math.max(2, r * 0.85), h / 3.2));
    body.position.set(x, C.baseY + h / 2, z); body.castShadow = true; body.receiveShadow = true; g.add(body);
    // string courses
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.4, 14), trimMat); ring.position.set(x, C.baseY + h * 0.42, z); g.add(ring);
    const topRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.1, r, 1.25, 14), trimMat); topRing.position.set(x, topY - 0.35, z); topRing.castShadow = true; g.add(topRing);
    // arrow slits around the visible front half
    for (const a of [-0.52, 0, 0.52]) for (const fy of [0.36, 0.68]) {
      const slit = box(0.24, 1.35, 0.2, darkMat, x + Math.sin(a) * r * 1.0, C.baseY + h * fy, z + Math.cos(a) * r * 0.98, g, 0, a, 0, false);
    }
    if (roof) {
      const roofGeo = new THREE.ConeGeometry(r * 1.28, roofH, 14);
      const roofMesh = new THREE.Mesh(roofGeo, roofM); roofMesh.position.set(x, topY + roofH / 2 + 0.15, z); roofMesh.castShadow = true; g.add(roofMesh);
      // eave band
      const eave = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.3, r * 1.34, 0.35, 14), trimMat); eave.position.set(x, topY + 0.25, z); g.add(eave);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.5, 6), steelMat); finial.position.set(x, topY + roofH + 0.85, z); g.add(finial);
    } else {
      for (let i = 0; i < merlons; i++) {
        const a = (i / merlons) * Math.PI * 2;
        if (i % 2 === 0) box(1.0, 0.95, 0.6, trimMat, x + Math.sin(a) * (r * 1.0), topY + 0.55, z + Math.cos(a) * (r * 1.0), g, 0, a, 0);
      }
    }
    group.add(g);
    if (flag) {
      const f = addBanner(g, defenderFaction, x, topY + (roof ? roofH + 0.4 : 1.4), z, 2.3, 3.8, 5.5, flagHorizontal);
      banners.push(f);
    }
    return g;
  };
  // front corners + gatehouse
  addTower(-C.halfW, C.frontZ, 4.4, 21.5, { roof: false });
  addTower(C.halfW, C.frontZ, 4.4, 21.5, { roof: false });
  addTower(-C.halfW, -60, 4.1, 21, { roof: true, roofH: 5.4, flag: true });
  addTower(C.halfW, -60, 4.1, 21, { roof: true, roofH: 5.4, flag: true });
  addTower(-C.halfW, C.backZ, 4.6, 22, { roof: true, roofH: 5.8, flag: true, flagHorizontal: true });
  addTower(C.halfW, C.backZ, 4.6, 22, { roof: true, roofH: 5.8, flag: true, flagHorizontal: true });

  // ---------- gatehouse
  const gatehouse = new THREE.Group(); group.add(gatehouse);
  const ghBase = C.baseY, ghTop = C.wallTopY + 2.6; // 16.6
  const ghMat = castleStoneMat(2.2, 3.0);
  // piers beside the gate arch
  const openHalf = C.gateW / 2 + 0.15; // 2.7
  const pierW = 5.0 - openHalf;
  for (const sx of [-1, 1]) {
    box(pierW, 11.4, 4.4, ghMat, sx * (openHalf + pierW / 2), ghBase + 5.7, C.frontZ, gatehouse);
    // plinth
    box(pierW + 0.3, 1.25, 5.0, trimMat, sx * (openHalf + pierW / 2), ghBase + 0.62, C.frontZ + 0.05, gatehouse);
  }
  // lintel above gate
  box(10.0, ghTop - (ghBase + C.gateH), 4.4, ghMat, 0, (ghTop + ghBase + C.gateH) / 2, C.frontZ, gatehouse);
  // arch voussoir ring (stone blocks around opening top)
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (i / 8);
    const r = C.gateW / 2 + 0.3;
    const bx = Math.cos(a) * r, by = ghBase + C.gateH - 0.5 + Math.sin(a) * 0.75;
    box(0.62, 0.58, 0.35, trimMat, bx, by + 0.15, C.frontZ + 2.24, gatehouse, 0, 0, a - Math.PI / 2, false);
  }
  // gatehouse top crenellations + machicolations
  box(10.0, 0.4, 0.7, trimMat, 0, ghTop + 0.2, C.frontZ + 1.95, gatehouse);
  for (let i = 0; i < 5; i++) {
    box(1.15, 1.15, 0.65, trimMat, -3.8 + i * 1.9, ghTop + 0.95, C.frontZ + 1.95, gatehouse);
    box(0.6, 0.5, 0.75, trimMat, -3.8 + i * 1.9, ghTop - 0.15, C.frontZ + 2.45, gatehouse);
  }
  for (let i = 0; i < 4; i++) box(0.6, 0.45, 0.8, trimMat, -2.85 + i * 1.9, ghTop - 0.35, C.frontZ + 2.55, gatehouse);
  // machicolation holes
  for (let i = 0; i < 4; i++) box(0.42, 0.26, 0.2, darkMat, -3.8 + i * 1.9, ghTop - 0.15, C.frontZ + 2.86, gatehouse, 0, 0, 0, false);
  // twin gate towers
  const gateTowers = [];
  for (const sx of [-1, 1]) {
    const g = addTower(sx * 7.3, C.frontZ + 0.2, 4.15, 22.2, { roof: true, roofH: 6.3, flag: true, flagHorizontal: false });
    gateTowers.push(g);
  }
  // banners over the gate
  const gateBanner = addBanner(gatehouse, defenderFaction, 0, ghBase + C.gateH + 1.0, C.frontZ + 2.32, 2.2, 4.2, 5.2, false);
  banners.push(gateBanner);

  // ---------- great gate
  const gateGroup = new THREE.Group(); gateGroup.position.set(0, ghBase, C.gateZ); gatehouse.add(gateGroup);
  const gatePanelMat = woodMat(1.4, 2.4, '#8f6b47');
  const doors = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.x = sx * (C.gateW / 2); gateGroup.add(pivot);
    const door = box(C.gateW / 2 - 0.03, C.gateH, 0.28, gatePanelMat, -sx * (C.gateW / 4), C.gateH / 2, 0, pivot);
    // iron bands and studs
    for (const y of [1.1, 2.7, 4.3, 5.7]) {
      box(C.gateW / 2 - 0.08, 0.2, 0.08, ironMat, -sx * (C.gateW / 4), y, 0.17, pivot, 0, 0, 0, false);
      for (let k = 0; k < 4; k++) { const st = new THREE.Mesh(new THREE.SphereGeometry(0.075, 5, 4), steelMat); st.position.set(-sx * (0.3 + k * 0.55), y, 0.23); pivot.add(st); }
    }
    box(0.5, 0.5, 0.12, ironMat, -sx * (C.gateW - 0.65), 3.1, 0.24, pivot, 0, 0, 0, false);
    doors.push(pivot);
  }
  // portcullis (static, raised slightly visible)
  for (let i = 0; i < 5; i++) box(0.1, C.gateH - 0.2, 0.1, ironMat, -C.gateW / 2 + 0.35 + i * ((C.gateW - 0.7) / 4), C.gateH / 2 + 0.3, 0.32, gateGroup, 0, 0, 0, false);
  for (let j = 0; j < 3; j++) box(C.gateW - 0.4, 0.1, 0.1, ironMat, 0, 1.2 + j * 1.9, 0.33, gateGroup, 0, 0, 0, false);
  // broken gate debris hidden
  const gateDebris = new THREE.Group(); gateDebris.visible = false; gatehouse.add(gateDebris);
  const gr = rngFrom(717);
  for (let i = 0; i < 14; i++) box(2.0 + gr() * 1.3, 0.2, 0.5 + gr() * 0.3, darkWood, (gr() - 0.5) * 5.5, 0.1 + gr() * 0.18, C.frontZ + 0.6 + gr() * 3.0, gateDebris, (gr() - 0.5) * 0.3, gr() * 3, (gr() - 0.5) * 0.2);
  for (let i = 0; i < 8; i++) box(0.2, 0.2, 2.6 + gr() * 2, ironMat, (gr() - 0.5) * 4.2, 0.2, C.frontZ + 0.8 + gr() * 2.4, gateDebris, 0, gr() * 3, 0);

  // gate lamps / braziers
  for (const sx of [-1, 1]) {
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.2, 0.5, 8), ironMat); brazier.position.set(sx * 3.3, ghBase + 5.0, C.frontZ + 2.6); gatehouse.add(brazier);
    fires.push(new THREE.Vector3(sx * 3.3, ghBase + 5.4, C.frontZ + 2.6));
  }

  // drawbridge chains + winch ropes (visual)
  for (const sx of [-1, 1]) {
    box(0.16, 0.16, 10, ironMat, sx * 3.1, C.baseY + 4.55, -21.6, gatehouse, 0.45, 0, 0, false).castShadow = false;
  }

  // ---------- inner ward (concentric second line)
  if ((layout % 2) === 0 || opts.tiers === 2) {
    const iwMat = castleStoneMat(2.0, 1.6);
    for (const sx of [-1, 1]) {
      const cx = sx * 17.0, w = 22;
      box(w, 4.8, 2.0, iwMat, cx, C.baseY + 2.4, -56.5, group);
      for (let i = 0; i < 8; i++) if (i % 2 === 0) box(1.1, 0.85, 0.55, trimMat, cx - w / 2 + 1.4 + i * 2.7, C.baseY + 5.2, -55.75, group);
      box(0.8, 0.35, 0.65, trimMat, cx, C.baseY + 4.95, -55.75, group);
    }
    addTower(-6.0, -56.5, 2.5, 12.8, { roof: false });
    addTower(6.0, -56.5, 2.5, 12.8, { roof: false });
    // inner gate arch
    box(9.0, 1.8, 2.2, iwMat, 0, C.baseY + 6.0, -56.5, group);
  }

  // ---------- great keep
  const keep = new THREE.Group(); group.add(keep);
  const keepMat = castleStoneMat(5.0, 5.0);
  const keepH = 18.5;
  box(22, keepH, 18, keepMat, 0, C.baseY + keepH / 2, C.keepZ, keep);
  // battered plinth
  box(23.6, 2.2, 19.6, trimMat, 0, C.baseY + 1.1, C.keepZ, keep);
  // top gallery
  box(23.6, 0.8, 19.6, trimMat, 0, C.baseY + keepH + 0.4, C.keepZ, keep);
  for (let i = 0; i < 9; i++) {
    for (const zSide of [-1, 1]) if (i % 2 === 0) box(1.25, 1.2, 0.6, trimMat, -10.4 + i * 2.6, C.baseY + keepH + 1.3, C.keepZ + zSide * 9.35, keep);
    if (i % 2 === 0) for (const xSide of [-1, 1]) box(0.6, 1.2, 1.25, trimMat, xSide * 11.5, C.baseY + keepH + 1.3, C.keepZ - 7.3 + i * 1.82, keep);
  }
  // steep hip roof
  const keepRoof = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4), roofM2);
  keepRoof.scale.set(17.4, 10.5, 14.6); keepRoof.rotation.y = Math.PI / 4; keepRoof.position.set(0, C.baseY + keepH + 5.9, C.keepZ); keepRoof.castShadow = true; keep.add(keepRoof);
  // corner turrets
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const tx = sx * 11.2, tz = C.keepZ + sz * 9.1;
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.55, keepH + 6, 12), castleStoneMat(2.2, 6.5)); turret.position.set(tx, C.baseY + (keepH + 6) / 2, tz); turret.castShadow = true; keep.add(turret);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(3.15, 4.4, 12), roofM); cap.position.set(tx, C.baseY + keepH + 8.2, tz); cap.castShadow = true; keep.add(cap);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 5), new THREE.MeshStandardMaterial({ color: defenderFaction.secondary, metalness: 0.6, roughness: 0.35 })); fin.position.set(tx, C.baseY + keepH + 10.5, tz); keep.add(fin);
  }
  // great tower rising from keep centre
  const centralTower = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.7, 12, 12), castleStoneMat(3, 4.5)); centralTower.position.set(0, C.baseY + keepH + 10, C.keepZ - 1.2); centralTower.castShadow = true; keep.add(centralTower);
  const ctRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 7.0, 12), roofM); ctRoof.position.set(0, C.baseY + keepH + 19.5, C.keepZ - 1.2); ctRoof.castShadow = true; keep.add(ctRoof);
  const greatBanner = addBanner(keep, defenderFaction, 0, C.baseY + keepH + 22.2, C.keepZ - 1.2, 4.0, 7.2, 11.5, true); banners.push(greatBanner);
  // keep facade: door, windows, balconies
  box(3.6, 4.8, 0.5, darkWood, 0, C.baseY + 2.4, C.keepZ + 9.05, keep);
  box(4.2, 0.45, 0.55, trimMat, 0, C.baseY + 4.95, C.keepZ + 9.25, keep);
  for (let i = -1; i <= 1; i++) {
    for (const fy of [0.42, 0.64, 0.82]) box(0.55, 2.0, 0.3, darkMat, i * 5.2 + (i === 0 ? 0 : 0), C.baseY + keepH * fy, C.keepZ + 9.06, keep, 0, 0, 0, false).receiveShadow = false;
  }
  for (const fx of [-7.4, 7.4]) for (const fy of [0.5, 0.74]) box(0.55, 2.0, 0.3, darkMat, fx, C.baseY + keepH * fy, C.keepZ + 9.06, keep, 0, 0, 0, false);
  // banners hanging from keep front
  for (const sx of [-5.4, 5.4]) {
    const hb = addBanner(keep, defenderFaction, sx, C.baseY + keepH - 1.2, C.keepZ + 9.2, 2.2, 5.0, 2.8, false); banners.push(hb);
  }
  // side buildings inside ward
  for (const [hx, hz, hr] of [[-25, -45, 0.12], [25, -44, -0.15], [-28, -78, Math.PI / 2], [27, -77, -Math.PI / 2]]) {
    const house = buildHouse({ x: hx, z: hz, w: 7, d: 11, wallH: 4.2, roofH: 3.0, baseY: C.baseY + 0.05, rot: hr, roofColor: '#8b95a4', walls: 'stone' });
    group.add(house);
  }

  group.userData = { sections, gatehouse, gateGroup, doors, gateDebris, gateHP: 330, gateMaxHp: 330, gateBroken: false, keep, banners, fires, defenders: [] };
  return group;
}

// ---------------------------------------------------------------------------
function buildHouse({ x = 0, z = 0, w = 7, d = 9, wallH = 4.6, roofH = 3.2, baseY = 0, rot = 0, roofColor = '#9c7a55', walls = 'timber' }) {
  const g = new THREE.Group(); g.position.set(x, baseY, z); g.rotation.y = rot;
  const wallMat = walls === 'stone' ? castleStoneMat(2, 1.6, '#b3ab99') : new THREE.MeshStandardMaterial({ color: '#c3b69b', roughness: 0.95, map: repeatTex(getTextures().clay || getTextures().cloth, 3, 3) });
  const plaster = new THREE.MeshStandardMaterial({ color: '#c9bda2', roughness: 0.96 });
  const beam = woodMat(1, 1, '#6d563d');
  // walls
  box(w, wallH, d, walls === 'stone' ? wallMat : plaster, 0, wallH / 2, 0, g);
  box(w + 0.5, 0.75, d + 0.5, castleStoneMat(2, 0.5, '#8e8778'), 0, 0.36, 0, g);
  if (walls !== 'stone') {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.28, wallH, 0.28, beam, sx * (w / 2 - 0.05), wallH / 2, sz * (d / 2 - 0.05), g);
    for (const y of [wallH * 0.5, wallH - 0.15]) {
      box(w + 0.1, 0.2, 0.22, beam, 0, y, d / 2 + 0.02, g); box(w + 0.1, 0.2, 0.22, beam, 0, y, -d / 2 - 0.02, g);
    }
    for (const sx of [-1, 1]) for (const k of [-0.25, 0.25]) box(0.2, wallH, 0.22, beam, sx * (w / 2 + 0.02), wallH / 2, k * d, g);
  }
  // gable roof (ridge along z)
  const slope = Math.hypot(w / 2 + 0.55, roofH);
  const ang = Math.atan2(roofH, w / 2 + 0.55);
  const rMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.86, map: repeatTex(getTextures().thatch, 3, 2.2), bumpMap: repeatTex(getTextures().thatch, 3, 2.2), bumpScale: 0.6 });
  for (const sx of [-1, 1]) {
    const panel = box(slope, 0.26, d + 1.2, rMat, sx * (w / 4 + 0.14), wallH + roofH / 2, 0, g, 0, 0, sx * -ang);
  }
  // gable triangles (simple planks)
  for (const sz of [-1, 1]) {
    const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, roofH); tri.closePath();
    const geo = new THREE.ExtrudeGeometry(tri, { depth: 0.2, bevelEnabled: false }); geo.translate(0, 0, -0.1);
    const m = new THREE.Mesh(geo, walls === 'stone' ? wallMat : plaster); m.position.set(0, wallH, sz * (d / 2)); m.castShadow = true; g.add(m);
    // timber trim on gable
    if (walls !== 'stone') { box(0.18, roofH * 0.95, 0.26, beam, 0, wallH + roofH * 0.48, sz * (d / 2 + 0.05), g); }
  }
  // ridge beam
  box(0.28, 0.26, d + 1.4, beam, 0, wallH + roofH + 0.12, 0, g);
  // door + windows on front (+Z? local facing +Z)
  box(1.25, 2.25, 0.14, darkWood, 0, 1.15, d / 2 + 0.06, g);
  box(1.5, 0.22, 0.3, beam, 0, 2.35, d / 2 + 0.1, g);
  for (const sx of [-1, 1]) {
    box(0.95, 0.95, 0.12, darkMat, sx * w * 0.3, 2.7, d / 2 + 0.07, g, 0, 0, 0, false);
    box(0.12, 1.1, 0.16, beam, sx * w * 0.3, 2.7, d / 2 + 0.1, g);
    box(1.1, 0.12, 0.16, beam, sx * w * 0.3, 2.7, d / 2 + 0.1, g);
  }
  // chimney
  const r = rngFrom(x * 13 + z * 7 + 3);
  box(0.85, roofH + 2.0, 0.85, castleStoneMat(0.8, 1.2, '#8d877a'), w * 0.26, wallH + roofH * 0.6 + 0.7, -d * 0.2, g);
  return g;
}

// ---------------------------------------------------------------------------
export function buildSiegeEngine(kind, faction) {
  const g = new THREE.Group();
  const timber = woodMat(1.5, 2.2, '#8b6d49');
  const timberDark = woodMat(1.2, 2, '#5f4a33');
  const t = getTextures();
  if (kind === 'trebuchet') {
    // base frame (long axis toward castle = -Z)
    for (const sx of [-1.7, 1.7]) {
      box(0.42, 0.42, 9.5, timber, sx, 0.55, 0, g);
      // wheels
      for (const sz of [-3.6, 3.6]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.34, 12), timberDark); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.8, sz); w.castShadow = true; g.add(w); }
    }
    for (const sz of [-4.0, 0, 4.0]) box(3.9, 0.4, 0.42, timber, 0, 0.55, sz, g);
    // A-frame uprights
    for (const sx of [-1.5, 1.5]) {
      box(0.34, 6.4, 0.34, timber, sx, 3.2, -0.3, g, 0.28, 0, 0);
      box(0.34, 6.4, 0.34, timber, sx, 3.2, 0.9, g, -0.32, 0, 0);
    }
    box(3.5, 0.36, 0.42, timberDark, 0, 5.55, 0.3, g);
    // pivot + arm
    const arm = new THREE.Group(); arm.position.set(0, 5.5, 0.3); arm.rotation.x = 2.1; g.add(arm);
    const armBeam = new THREE.Mesh(new THREE.BoxGeometry(0.34, 9.6, 0.4), timber); armBeam.position.y = 2.4; armBeam.castShadow = true; arm.add(armBeam);
    const shortArm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.0, 0.45), timberDark); shortArm.position.y = -1.6; arm.add(shortArm);
    const cw = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.1, 2.0), timberDark); cw.position.y = -2.6; cw.castShadow = true; arm.add(cw);
    for (const sx of [-0.7, 0, 0.7]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 2.12), ironMat); b.position.set(sx, -2.6, 0); arm.add(b); }
    // sling rope
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.8, 5), new THREE.MeshStandardMaterial({ color: '#c9b48a', roughness: 0.9 })); rope.position.set(0, 8.3, 0); arm.add(rope);
    const pouch = new THREE.Mesh(new THREE.SphereGeometry(1.0, 8, 6), new THREE.MeshStandardMaterial({ color: '#3a3128', roughness: 0.9 })); pouch.position.set(0, 9.7, 0); pouch.scale.set(1, 0.55, 1); arm.add(pouch);
    const pivotPin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 3.9, 8), ironMat); pivotPin.rotation.z = Math.PI / 2; pivotPin.position.set(0, 5.5, 0.3); g.add(pivotPin);
    // winches
    const winch = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3.2, 10), timberDark); winch.rotation.z = Math.PI / 2; winch.position.set(0, 1.15, 3.9); winch.castShadow = true; g.add(winch);
    g.userData = { arm, armBeam, rope, pouch, kind };
    return g;
  }
  if (kind === 'ram') {
    // A wheeled shed with a suspended battering log; front is -Z.
    for (const sx of [-1.25, 1.25]) for (const sz of [-2.3, 2.3]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.36, 12), timberDark); wheel.rotation.z = Math.PI / 2; wheel.position.set(sx, 0.62, sz); wheel.castShadow = true; g.add(wheel);
      box(0.28, 2.9, 0.28, timber, sx, 2.0, sz, g);
    }
    box(2.9, 0.3, 5.3, timber, 0, 3.45, 0, g);
    for (const sx of [-1.25, 1.25]) {
      box(0.22, 0.24, 5.3, timber, sx, 5.15, 0, g);
      // sloped roof panels
      const panel = box(2.05, 0.22, 5.8, woodMat(1.4, 2.2, '#6f5740'), sx * 0.72, 5.25, 0, g, 0, 0, sx * -0.62); panel.castShadow = true;
    }
    // hide roof with wet ox hides
    for (const sx of [-1.25, 1.25]) box(0.07, 2.4, 5.6, new THREE.MeshStandardMaterial({ color: '#6f6659', roughness: 0.95 }), sx * 1.5, 4.25, 0, g, 0, 0, sx * -0.12, false);
    box(1.7, 0.07, 5.6, new THREE.MeshStandardMaterial({ color: '#6f6659', roughness: 0.95 }), 0, 6.2, 0, g, 0.0, 0, 0, false);
    const log = new THREE.Group(); log.position.set(0, 2.25, 0); g.add(log);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 7.6, 10), woodMat(1.2, 3, '#6e553b')); beam.rotation.x = Math.PI / 2; beam.position.z = -1.0; beam.castShadow = true; log.add(beam);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 1.1, 10), ironMat); head.rotation.x = Math.PI / 2; head.position.z = -4.9; log.add(head);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.5, 10), ironMat); cap.rotation.x = -Math.PI / 2; cap.position.z = -5.65; log.add(cap);
    for (const sz of [-3.5, -1.0, 1.5, 3.4]) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.055, 5, 10), ironMat); band.position.z = sz; log.add(band); }
    // ropes
    for (const sz of [-3.0, 2.5]) for (const sx of [-0.5, 0.5]) { const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 5), new THREE.MeshStandardMaterial({ color: '#c2ad82', roughness: 0.95 })); rope.position.set(sx, 3.1, sz); rope.rotation.z = sx * 0.15; g.add(rope); }
    g.userData = { log, kind };
    return g;
  }
  if (kind === 'tower') {
    // tall wheeled siege tower; front is -Z, drawbridge on front top.
    const H = 12.6, W = 4.2, D = 4.2;
    for (const sx of [-W / 2, W / 2]) for (const sz of [-D / 2, D / 2]) box(0.32, H, 0.32, timber, sx, H / 2 + 0.7, sz, g, sx * 0.015, 0, 0);
    for (const sx of [-W / 2, W / 2]) for (const y of [0.8, 4.2, 7.8, 11.4]) box(0.24, 0.24, D, timberDark, sx, y, 0, g);
    for (const sz of [-D / 2, D / 2]) for (const y of [0.8, 4.2, 7.8, 11.4]) box(W, 0.24, 0.24, timberDark, 0, y, sz, g);
    // diagonal braces + plank walls
    for (const sx of [-W / 2, W / 2]) {
      box(0.2, 5.2, 0.2, timber, sx, 2.5, -D / 2 + 0.1, g, 0, 0, sx * 0.62);
      box(0.2, 5.2, 0.2, timber, sx, 6.0, -D / 2 + 0.1, g, 0, 0, -sx * 0.62);
      box(0.14, 3.2, D - 0.3, woodMat(1, 2, '#7a5d40'), sx, 9.6, 0, g);
      box(0.14, 3.4, D - 0.3, woodMat(1, 2, '#6d533a'), sx, 2.6, 0, g);
    }
    // back & side plank shielding top
    box(W - 0.3, 2.8, 0.14, woodMat(1.2, 2, '#77593c'), 0, 9.5, D / 2, g);
    for (const sx of [-W / 2, W / 2]) box(0.14, 2.9, D, woodMat(1, 2, '#77593c'), sx, 9.55, 0, g, 0, 0, 0, true);
    // roof
    for (const sx of [-1, 1]) box(2.85, 0.2, D + 0.8, woodMat(1.5, 2, '#5e4832'), sx * 1.02, H + 1.9, 0, g, 0, 0, sx * -0.58).castShadow = true;
    // wheels
    for (const sx of [-W / 2 - 0.1, W / 2 + 0.1]) for (const sz of [-1.5, 1.5]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.34, 12), timberDark); wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.66, sz); wh.castShadow = true; g.add(wh); }
    // drawbridge (hinged at front edge y=12.2)
    const bridge = new THREE.Group(); bridge.position.set(0, 12.2, -D / 2 - 0.1); g.add(bridge);
    box(2.8, 0.22, 5.2, woodMat(1.2, 2.2, '#8a6a48'), 0, 0, -2.6, bridge);
    for (const sx of [-1.3, 1.3]) box(0.2, 0.35, 5.2, timberDark, sx, 0.15, -2.6, bridge);
    for (const sz of [-1.2, -2.6, -4.0]) { const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.4, 4), ironMat); chain.position.set(0, 1.2, sz); chain.rotation.x = 0.6; bridge.add(chain); }
    g.userData = { bridge, kind, H };
    return g;
  }
  if (kind === 'catapult') {
    for (const sx of [-1.1, 1.1]) {
      box(0.3, 0.3, 4.0, timber, sx, 0.55, 0, g);
      for (const sz of [-1.5, 1.5]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.26, 10), timberDark); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.57, sz); g.add(w); }
      box(0.26, 3.1, 0.26, timber, sx, 1.9, 0, g, 0.1, 0, 0);
    }
    box(2.6, 0.28, 0.3, timberDark, 0, 3.35, 0, g);
    const arm = new THREE.Group(); arm.position.set(0, 3.3, 0); arm.rotation.x = 1.55; g.add(arm);
    box(0.24, 4.3, 0.24, timber, 0, 1.6, 0, arm);
    box(1.1, 0.5, 0.7, timberDark, 0, 3.7, 0, arm);
    g.userData = { arm, kind };
    return g;
  }
  if (kind === 'ballista') {
    box(0.36, 0.5, 4.2, timber, 0, 1.25, 0, g);
    const stand = box(0.45, 1.5, 0.45, timberDark, 0, 0.75, 0, g);
    for (const sx of [-1, 1]) {
      box(0.28, 0.28, 3.0, timber, sx * 0.55, 1.55, -2.0, g, 0, sx * -0.32, 0);
      box(0.2, 0.2, 2.4, timberDark, sx * 1.25, 1.55, -3.4, g, 0, sx * 0.55, 0);
      for (const sz of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.22, 10), timberDark); w.rotation.z = Math.PI / 2; w.position.set(sx * 0.65, 0.46, sz); g.add(w); }
    }
    const rope = box(0.04, 0.04, 2.8, new THREE.MeshStandardMaterial({ color: '#d4c49e' }), 0, 1.55, -2.2, g);
    g.userData = { kind };
    return g;
  }
  return g;
}

// ---------------------------------------------------------------------------
export function buildCamp(faction, scene) {
  const g = new THREE.Group(); g.name = 'camp';
  const team = faction.color, sec = faction.secondary;
  const rng = rngFrom(2281);
  const tentCloth = clothMat('#d9c9a6');
  const teamCloth = clothMat(team);
  const wood = woodMat(1.2, 1.8, '#7a5d3e');
  const firePoints = [];
  // rows of tents behind the army
  for (let i = 0; i < 20; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (14 + (i % 5) * 11 + rng() * 4), z = 64 + Math.floor(i / 5) * 8.5 + (rng() - 0.5) * 4;
    if (Math.abs(x) < 9 && z < 80) continue;
    const s = 2.2 + rng() * 0.9;
    const tent = new THREE.Mesh(new THREE.ConeGeometry(s, s * 1.25, 4), i % 4 === 0 ? teamCloth : tentCloth);
    tent.rotation.y = Math.PI / 4 + (rng() - 0.5) * 0.3; tent.position.set(x, s * 0.62, z); tent.castShadow = true; tent.receiveShadow = true; g.add(tent);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, s * 1.9, 5), steelMat); pole.position.set(x, s * 0.95, z); g.add(pole);
    if (i % 5 === 0) { const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.45), clothMat(team, { heraldic: true })); flag.position.set(x + 0.38, s * 1.55, z); g.add(flag); }
  }
  // command pavilion
  const pav = new THREE.Group(); pav.position.set(-10, 0, 86); g.add(pav);
  const pm = new THREE.Mesh(new THREE.ConeGeometry(5.2, 5.2, 8), teamCloth); pm.position.y = 2.6; pm.castShadow = true; pav.add(pm);
  const pavTop = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 5.25, 1.3, 8), clothMat(sec)); pavTop.position.y = 4.8; pav.add(pavTop);
  const pavPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 6.5, 6), wood); pavPole.position.y = 4.4; pav.add(pavPole);
  // banners (animated by battle)
  const banners = [];
  for (const [bx, bz] of [[-10, 80.8], [10, 78], [-26, 58], [26, 58], [-36, 68], [36, 68]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 7.5, 6), wood); pole.position.set(bx, 3.75, bz); pole.castShadow = true; g.add(pole);
    const geo = new THREE.PlaneGeometry(2.0, 3.6, 4, 6); geo.translate(1.0, 1.8, 0);
    const flag = new THREE.Mesh(geo, clothMat(team, { heraldic: true })); flag.position.set(bx + 0.05, 3.7, bz); flag.castShadow = true; g.add(flag); banners.push(flag);
  }
  // campfires
  const fireSpots = [[-18, 74], [18, 74], [-2, 90], [30, 84], [-34, 82]];
  for (const [fx, fz] of fireSpots) {
    for (let k = 0; k < 3; k++) { const log = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.3, 6), wood); log.rotation.z = Math.PI / 2; log.rotation.y = k * Math.PI / 3; log.position.set(fx, 0.14, fz); g.add(log); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.13, 5, 10), castleStoneMat(0.5, 0.5, '#8a857c')); ring.rotation.x = Math.PI / 2; ring.position.set(fx, 0.12, fz); g.add(ring);
    firePoints.push(new THREE.Vector3(fx, 0.45, fz));
  }
  // palisade stakes & supply wagons at edges
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = sx * (52 + rng() * 5), z = 58 + i * 5.2;
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 3.2, 5), wood); stake.position.set(x, 1.5, z); stake.rotation.z = sx * 0.16; stake.castShadow = true; g.add(stake);
    }
  }
  // wagons
  for (const [wx, wz, wr] of [[17, 86, 0.4], [-28, 90, -0.2]]) {
    const wagon = new THREE.Group(); wagon.position.set(wx, 0, wz); wagon.rotation.y = wr; g.add(wagon);
    box(2.4, 0.45, 4.2, woodMat(1.2, 2, '#7f6344'), 0, 1.15, 0, wagon);
    for (const sx of [-1.2, 1.2]) for (const sz of [-1.3, 1.3]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.22, 12), woodMat(1, 1, '#5d452e')); wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.68, sz); wagon.add(wh); }
    for (const sx of [-1.0, 1.0]) box(0.18, 1.1, 3.9, woodMat(1, 1, '#6d5338'), sx, 1.8, 0, wagon);
    for (let k = 0; k < 4; k++) { const sack = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 5), clothMat('#c2ae86')); sack.scale.set(1, 0.75, 1); sack.position.set(-0.6 + (k % 2) * 1.2, 1.7, -1.2 + Math.floor(k / 2) * 1.2); wagon.add(sack); }
  }
  g.userData = { banners, firePoints };
  scene.add(g);
  return g;
}

// ---------------------------------------------------------------------------
export function buildVillage(scene, season) {
  const g = new THREE.Group(); g.name = 'village';
  const houses = [
    { x: -74, z: 14, rot: 0.5, w: 7, d: 10, roofColor: '#9b7a54' }, { x: -86, z: 2, rot: 1.4, w: 6, d: 8, roofColor: '#8a6a4a' },
    { x: -80, z: 32, rot: -0.5, w: 8, d: 11, roofColor: '#a3835c' }, { x: 74, z: 18, rot: -0.6, w: 7, d: 9, roofColor: '#8e6d4b' },
    { x: 88, z: 30, rot: 0.3, w: 8, d: 11, roofColor: '#9b7a55' }, { x: 84, z: 4, rot: -1.3, w: 6, d: 9, roofColor: '#a0805b' },
    { x: 62, z: 42, rot: 0.2, w: 5.5, d: 8, roofColor: '#8f7656' },
  ];
  for (const h of houses) g.add(buildHouse({ ...h, baseY: 0.02 }));
  // wheat field patches (flat planes with striped texture)
  const fieldCanvas = document.createElement('canvas'); fieldCanvas.width = 256; fieldCanvas.height = 256;
  const fx = fieldCanvas.getContext('2d'); fx.fillStyle = '#a78a46'; fx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { fx.strokeStyle = `rgba(${170 + Math.random() * 60},${140 + Math.random() * 40},${50 + Math.random() * 30},0.55)`; fx.lineWidth = 1.5; const x = Math.random() * 256, y = Math.random() * 256; fx.beginPath(); fx.moveTo(x, y); fx.lineTo(x + (Math.random() - 0.5) * 5, y - 8 - Math.random() * 8); fx.stroke(); }
  const fieldTex = new THREE.CanvasTexture(fieldCanvas); fieldTex.wrapS = fieldTex.wrapT = THREE.RepeatWrapping; fieldTex.repeat.set(4, 4); fieldTex.colorSpace = THREE.SRGBColorSpace;
  const fieldMat = new THREE.MeshStandardMaterial({ map: fieldTex, roughness: 1, color: season === 'winter' ? '#c7c1ad' : '#d7bf82' });
  for (const [fxp, fzp, fw, fd, fr] of [[-98, 50, 26, 20, 0.25], [92, 46, 24, 18, -0.2], [-98, -12, 20, 16, -0.15]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd), fieldMat); m.rotation.x = -Math.PI / 2; m.rotation.z = fr; m.position.set(fxp, 0.06, fzp); m.receiveShadow = true; g.add(m);
  }
  // fences & haystacks
  const wood = woodMat(1, 1, '#6f573c');
  for (const [fxp, fzp, len, rot] of [[-64, 26, 14, 0.2], [64, 10, 12, -0.3], [78, 40, 10, 1.2]]) {
    for (let i = 0; i < len / 2; i++) { const px = fxp + Math.cos(rot) * i * 2, pz = fzp + Math.sin(rot) * i * 2; box(0.14, 1.25, 0.14, wood, px, 0.62, pz, g); }
    box(len, 0.12, 0.1, wood, fxp + Math.cos(rot) * len / 2, 0.9, fzp + Math.sin(rot) * len / 2, g, 0, -rot, 0);
  }
  for (const [hx, hz] of [[-66, 0], [70, 30], [60, 8]]) {
    const hay = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.4, 9), new THREE.MeshStandardMaterial({ color: '#c2a256', roughness: 1, map: repeatTex(getTextures().thatch, 2, 1) }));
    hay.position.set(hx, 1.2, hz); hay.castShadow = true; g.add(hay);
  }
  scene.add(g);
  return g;
}

// ---------------------------------------------------------------------------
export function buildTerrain(heightAt, season = 'summer', seg = 150) {
  const size = 400;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const patchSeed = rngFrom(8821);
  // build low-frequency color noise
  const noise = (x, z) => (Math.sin(x * 0.055 + 1.3) * Math.cos(z * 0.047 - 0.4) + Math.sin(x * 0.021 - z * 0.03) * 0.7 + Math.sin(x * 0.13 + z * 0.11) * 0.22) / 1.92;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = heightAt(x, z);
    pos.setY(i, y);
    const n = noise(x, z);
    let r, g, b;
    if (season === 'winter') { c.setRGB(0.78 + n * 0.12, 0.82 + n * 0.11, 0.86 + n * 0.08); }
    else if (season === 'autumn') { c.setRGB(0.62 + n * 0.16, 0.58 + n * 0.12, 0.36 + n * 0.06); }
    else if (season === 'summer') { c.setRGB(0.70 + n * 0.16, 0.76 + n * 0.14, 0.48 + n * 0.10); }
    else { c.setRGB(0.64 + n * 0.14, 0.78 + n * 0.14, 0.46 + n * 0.1); }
    // muddy trampled field in front of castle and camp
    const trample = Math.max(0, 1 - Math.abs(x) / 46) * Math.max(0, 1 - Math.abs(z - 34) / 42);
    if (trample > 0.05) { const t = Math.min(0.55, trample * 0.75); c.lerp(new THREE.Color(0.46, 0.39, 0.28), t); }
    // dirt around ruins/camp edges
    const camp = Math.max(0, 1 - Math.hypot((x) / 58, (z - 74) / 26));
    if (camp > 0.1) c.lerp(new THREE.Color(0.5, 0.42, 0.3), Math.min(0.6, camp * 0.7));
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const t = getTextures();
  const mat = new THREE.MeshStandardMaterial({
    map: repeatTex(t.ground, 32, 32), bumpMap: repeatTex(t.groundBump, 32, 32), bumpScale: 0.75,
    vertexColors: true, roughness: 1.0, metalness: 0.0, color: season === 'winter' ? '#f2f5f8' : '#ffffff',
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.name = 'terrain';
  return mesh;
}

export function buildForest(scene, heightAt, season = 'summer', density = 1) {
  const rng = rngFrom(6611);
  const t = getTextures();
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3523', roughness: 1 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true, vertexColors: false });
  const pineGeo = new THREE.ConeGeometry(1.0, 1.0, 7); // scaled per instance; trunk separate
  const leafGeo = new THREE.IcosahedronGeometry(1.0, 1);
  // trunk geo
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.3, 1.0, 6);
  const count = Math.round(230 * density);
  const pines = [], broad = [];
  let attempts = 0;
  while (pines.length + broad.length < count && attempts++ < count * 12) {
    const x = (rng() - 0.5) * 370, z = -170 + rng() * 310;
    // keep clear battle corridor and castle plateau
    if (Math.abs(x) < 62 && z > -112 && z < 104) continue;
    if (Math.abs(x) < 10 && z > -100 && z < 120) continue;
    if (Math.abs(x) < 105 && z < -100 && z > -150) continue;
    if (Math.hypot(x, z - 86) < 62) continue;
    if (x < -58 && x > -108 && z > -24 && z < 58) continue; // village
    if (x > 56 && x < 110 && z > -8 && z < 54) continue; // village
    const y = heightAt(x, z);
    if (y < -2) continue;
    const scale = 0.8 + rng() * 1.15;
    const item = { x, y, z, s: scale, rot: rng() * 6.28, tint: rng() };
    if (rng() < 0.62) pines.push(item); else broad.push(item);
  }
  const dummy = new THREE.Object3D();
  // trunks for all
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pines.length + broad.length + 4);
  const pineMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(2.3, 7.4, 7), leafMat, pines.length * 3);
  const broadMesh = new THREE.InstancedMesh(leafGeo, leafMat, broad.length + 1);
  let ti = 0, pi = 0, bi = 0;
  const color = new THREE.Color();
  const autumn = [0.72, 0.45, 0.16], summer = [0.18, 0.34, 0.16], spring = [0.25, 0.42, 0.2];
  const leafTint = (tint) => {
    if (season === 'winter') color.setRGB(0.68 + tint * 0.12, 0.76 + tint * 0.12, 0.82 + tint * 0.1);
    else if (season === 'autumn') color.setRGB(0.45 + tint * 0.4, 0.32 + tint * 0.2, 0.13 + tint * 0.08);
    else if (season === 'spring') color.setRGB(0.25 + tint * 0.16, 0.43 + tint * 0.16, 0.19 + tint * 0.08);
    else color.setRGB(0.17 + tint * 0.14, 0.34 + tint * 0.14, 0.15 + tint * 0.07);
    return color;
  };
  for (const p of pines) {
    dummy.position.set(p.x, p.y + 2.6 * p.s, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.set(p.s, p.s * 1.0, p.s); dummy.updateMatrix();
    trunks.setMatrixAt(ti++, dummy.matrix);
    const tint = leafTint(p.tint);
    for (let k = 0; k < 3; k++) {
      dummy.position.set(p.x, p.y + (3.3 + k * 2.35) * p.s, p.z); dummy.rotation.set(0, p.rot + k * 0.7, 0); dummy.scale.set(p.s * (1.0 - k * 0.22), p.s * (0.95 - k * 0.1), p.s * (1.0 - k * 0.22)); dummy.updateMatrix();
      pineMesh.setMatrixAt(pi, dummy.matrix); pineMesh.setColorAt(pi, tint); pi++;
    }
  }
  for (const p of broad) {
    dummy.position.set(p.x, p.y + 3.4 * p.s, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.set(1.25 * p.s, 1.15 * p.s, 1.25 * p.s); dummy.updateMatrix();
    trunks.setMatrixAt(ti++, dummy.matrix);
    const tint = leafTint(p.tint); tint.multiplyScalar(1.12);
    for (let k = 0; k < 3; k++) {
      dummy.position.set(p.x + Math.cos(k * 2.1 + p.rot) * 1.3 * p.s, p.y + (4.6 + (k === 1 ? 1.2 : 0)) * p.s, p.z + Math.sin(k * 2.1 + p.rot) * 1.3 * p.s);
      dummy.rotation.set(p.rot + k, p.rot * 2, 0); dummy.scale.set((1.9 - k * 0.25) * p.s, (1.7 - k * 0.2) * p.s, (1.9 - k * 0.25) * p.s); dummy.updateMatrix();
      broadMesh.setMatrixAt(bi, dummy.matrix); broadMesh.setColorAt(bi, tint); bi++;
    }
  }
  // extra entries unused -> identity? Ensure counts match exactly
  trunks.count = ti; pineMesh.count = pi; broadMesh.count = bi;
  for (const m of [trunks, pineMesh, broadMesh]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); if (m.instanceColor) m.instanceColor.needsUpdate = true; m.instanceMatrix.needsUpdate = true; }
  // rocks
  const rockGeo = new THREE.DodecahedronGeometry(1, 0); const rockMat = new THREE.MeshStandardMaterial({ color: '#77736b', roughness: 0.96, flatShading: true });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 42); const rr = rngFrom(551);
  for (let i = 0; i < 42; i++) {
    let x = (rr() - 0.5) * 260, z = -130 + rr() * 230;
    if (Math.abs(x) < 55 && z > -100 && z < 100) x = Math.sign(x || 1) * (58 + rr() * 60);
    const y = heightAt(x, z); const s = 0.4 + rr() * 1.5;
    dummy.position.set(x, y + s * 0.25, z); dummy.rotation.set(rr() * 3, rr() * 3, rr() * 3); dummy.scale.set(s * 1.4, s * 0.8, s); dummy.updateMatrix(); rocks.setMatrixAt(i, dummy.matrix);
  }
  rocks.castShadow = true; rocks.receiveShadow = true; scene.add(rocks);
  return { pines: pineMesh, broad: broadMesh, trunks, rocks };
}

export function buildMountains(scene) {
  const g = new THREE.Group(); g.name = 'mountains';
  const rockMat = new THREE.MeshStandardMaterial({ color: '#5d6670', roughness: 1, flatShading: true });
  const snowMat = new THREE.MeshStandardMaterial({ color: '#eef2f7', roughness: 0.9, flatShading: true });
  const defs = [
    [-250, -310, 150, 135], [-150, -360, 205, 170], [-40, -390, 165, 150], [70, -400, 230, 185],
    [200, -350, 180, 155], [300, -300, 150, 140], [-340, -250, 170, 145], [350, -150, 140, 140],
    [-300, -130, 125, 120], [290, -40, 120, 130],
  ];
  for (const [x, z, h, rad] of defs) {
    const geo = new THREE.ConeGeometry(rad, h, 7, 3); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const px = p.getX(i), py = p.getY(i), pz = p.getZ(i); const n = Math.sin(px * 0.07 + pz * 0.11) * 0.08 + Math.cos(py * 0.09) * 0.04; p.setX(i, px * (1 + n)); p.setZ(i, pz * (1 + n * 1.2)); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rockMat); m.position.set(x, h / 2 - 8, z); g.add(m);
    const sgeo = new THREE.ConeGeometry(rad * 0.34, h * 0.34, 7, 1); const s = new THREE.Mesh(sgeo, snowMat); s.position.set(x, h - 8 - h * 0.17 + 0.4, z); g.add(s);
  }
  scene.add(g); return g;
}

// Grass tufts for close-up ground richness
export function buildGrassTufts(scene, heightAt) {
  const geo = new THREE.ConeGeometry(0.16, 0.62, 4); geo.translate(0, 0.31, 0);
  const mat = new THREE.MeshStandardMaterial({ color: '#687d3e', roughness: 1 });
  const rng = rngFrom(9931); const count = 900;
  const mesh = new THREE.InstancedMesh(geo, mat, count); const dummy = new THREE.Object3D(); const col = new THREE.Color();
  let n = 0;
  for (let i = 0; i < count; i++) {
    const x = (rng() - 0.5) * 180, z = -14 + rng() * 120;
    if (Math.abs(x) < 36 && z > -24 && z < 60) { if (rng() < 0.65) continue; }
    const y = heightAt(x, z); const s = 0.6 + rng() * 1.3;
    dummy.position.set(x, y, z); dummy.rotation.set(0, rng() * 6, (rng() - 0.5) * 0.3); dummy.scale.set(s, s, s); dummy.updateMatrix(); mesh.setMatrixAt(n, dummy.matrix);
    col.setRGB(0.32 + rng() * 0.16, 0.42 + rng() * 0.16, 0.16 + rng() * 0.08); mesh.setColorAt(n, col); n++;
  }
  mesh.count = n; mesh.receiveShadow = true; scene.add(mesh); return mesh;
}

// ---------------------------------------------------------------------------
// Static-geometry batching: collapses hundreds of small architectural meshes
// into one draw call per material signature. Dynamic objects can be excluded.
// ---------------------------------------------------------------------------
function materialSignature(m) {
  const rep = (t) => t ? `${t.source?.uuid || t.uuid}:${t.repeat?.x ?? 1},${t.repeat?.y ?? 1}:${t.offset?.x ?? 0},${t.offset?.y ?? 0}` : '';
  return [
    m.type, m.color?.getHexString?.() || '', m.emissive?.getHexString?.() || '',
    +((m.roughness ?? 0).toFixed(2)), +((m.metalness ?? 0).toFixed(2)),
    m.flatShading ? 1 : 0, m.side ?? 0, m.transparent ? 1 : 0,
    +((m.opacity ?? 1).toFixed(2)), m.depthWrite === false ? 0 : 1,
    m.vertexColors ? 1 : 0, +(m.alphaTest || 0),
    rep(m.map), rep(m.bumpMap), +((m.bumpScale ?? 0).toFixed(2)),
  ].join('|');
}

export function mergeStaticGroup(root, { exclude = new Set() } = {}) {
  if (!root) return root;
  root.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const meshes = [];
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    let p = o, skip = false;
    while (p && p !== root.parent) { if (exclude.has(p)) { skip = true; break; } p = p.parent; }
    if (!skip) meshes.push(o);
  });
  if (meshes.length < 2) return root;
  const groups = new Map();
  for (const mesh of meshes) {
    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    if (!mat || Array.isArray(mesh.material)) continue;
    const sig = materialSignature(mat);
    let entry = groups.get(sig);
    if (!entry) { entry = { mat, items: [] }; groups.set(sig, entry); }
    entry.items.push(mesh);
  }
  for (const { mat, items } of groups.values()) {
    if (items.length < 2) continue;
    const geos = [];
    let ok = true;
    for (const mesh of items) {
      try {
        const src = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
        for (const k of Object.keys(src.attributes)) if (!['position', 'normal', 'uv'].includes(k)) src.deleteAttribute(k);
        if (!src.attributes.normal) src.computeVertexNormals();
        if (!src.attributes.uv) {
          const n = src.attributes.position.count;
          src.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
        }
        const m = new THREE.Matrix4().multiplyMatrices(invRoot, mesh.matrixWorld);
        src.applyMatrix4(m);
        geos.push(src);
      } catch (err) { ok = false; break; }
    }
    if (!ok) continue;
    let merged = null;
    try { merged = mergeGeometries(geos, false); } catch (err) { merged = null; }
    if (!merged) continue;
    const out = new THREE.Mesh(merged, mat);
    out.castShadow = items.some(i => i.castShadow);
    out.receiveShadow = items.some(i => i.receiveShadow);
    out.frustumCulled = false;
    root.add(out);
    for (const mesh of items) mesh.parent?.remove(mesh);
  }
  return root;
}
