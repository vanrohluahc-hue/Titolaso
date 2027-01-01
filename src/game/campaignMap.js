// ---------------------------------------------------------------------------
// Strategic map painter. A living, painted campaign map rendered on canvas.
// ---------------------------------------------------------------------------
import {
  FACTIONS, COASTLINE, RIVERS, MOUNTAINS, FORESTS, ROAD_LINKS,
  SETTLEMENT_ICONS, getSeason,
} from './data.js';
import { rngFrom, armyMen, settlementsOf } from './world.js';

const WORLD_W = 1200, WORLD_H = 800;

function smoothPath(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const xc = (pts[i][0] + pts[i + 1][0]) / 2, yc = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], xc, yc);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
}

function drawMountain(ctx, x, y, s, rot, snow = true) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // shadow
  ctx.fillStyle = 'rgba(28,26,20,0.28)';
  ctx.beginPath(); ctx.ellipse(10, 16, 42, 12, 0, 0, Math.PI * 2); ctx.fill();
  // left face (lit)
  ctx.fillStyle = '#8d8878';
  ctx.beginPath(); ctx.moveTo(-40, 14); ctx.lineTo(-4, -46); ctx.lineTo(6, 14); ctx.closePath(); ctx.fill();
  // right face (shadow)
  ctx.fillStyle = '#575a56';
  ctx.beginPath(); ctx.moveTo(-4, -46); ctx.lineTo(38, 14); ctx.lineTo(6, 14); ctx.closePath(); ctx.fill();
  // ridge highlight
  ctx.strokeStyle = 'rgba(236,224,196,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-4, -46); ctx.lineTo(-7, -18); ctx.lineTo(-2, -2); ctx.lineTo(6, 14); ctx.stroke();
  // snowcap
  if (snow) {
    ctx.fillStyle = 'rgba(246,242,228,0.92)';
    ctx.beginPath(); ctx.moveTo(-4, -46); ctx.lineTo(-15, -24); ctx.lineTo(-8, -28); ctx.lineTo(-4, -21); ctx.lineTo(0, -29); ctx.lineTo(5, -24); ctx.lineTo(13, -22); ctx.closePath(); ctx.fill();
  }
  // small ridges
  ctx.strokeStyle = 'rgba(40,38,32,0.3)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-22, 6); ctx.lineTo(-12, -8); ctx.moveTo(14, 2); ctx.lineTo(24, 10); ctx.stroke();
  // hill foot
  ctx.fillStyle = '#6a7356'; ctx.beginPath(); ctx.ellipse(0, 15, 46, 9, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7e8465'; ctx.beginPath(); ctx.ellipse(-4, 15, 38, 6, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawPine(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(20,28,18,0.22)';
  ctx.beginPath(); ctx.ellipse(x + 4, y + 3, 10 * s, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3322'; ctx.fillRect(x - 1.1 * s, y - 2 * s, 2.2 * s, 6 * s);
  const layers = [[0, -18, 9], [0, -11, 11], [0, -4, 13]];
  for (const [ox, oy, w] of layers) {
    ctx.fillStyle = '#2e4d34';
    ctx.beginPath(); ctx.moveTo(x + ox * s, y + oy * s); ctx.lineTo(x + (ox - w) * s, y + (oy + 13) * s); ctx.lineTo(x + (ox + w) * s, y + (oy + 13) * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(130,160,95,0.55)';
    ctx.beginPath(); ctx.moveTo(x + ox * s, y + oy * s); ctx.lineTo(x + (ox - w * 0.72) * s, y + (oy + 11) * s); ctx.lineTo(x + (ox - w * 0.05) * s, y + (oy + 12) * s); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#3f633f';
  ctx.beginPath(); ctx.arc(x - 3 * s, y + 2 * s, 6 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(140,170,100,0.4)';
  ctx.beginPath(); ctx.arc(x - 4.5 * s, y + 0.5 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
}

function drawBroadleaf(ctx, x, y, s, tint = 0) {
  const greens = ['#41603a', '#4d6e41', '#395634'];
  ctx.fillStyle = 'rgba(20,28,18,0.22)';
  ctx.beginPath(); ctx.ellipse(x + 5, y + 2, 12 * s, 5 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4d3623'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 2 * s); ctx.lineTo(x - 1 * s, y - 8 * s); ctx.stroke();
  ctx.fillStyle = greens[tint % 3];
  ctx.beginPath(); ctx.arc(x - 6 * s, y - 9 * s, 7 * s, 0, Math.PI * 2); ctx.arc(x + 5 * s, y - 11 * s, 7.5 * s, 0, Math.PI * 2); ctx.arc(x, y - 17 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(150,176,105,0.45)';
  ctx.beginPath(); ctx.arc(x - 3 * s, y - 17 * s, 4 * s, 0, Math.PI * 2); ctx.arc(x - 7 * s, y - 10 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
}

function drawFields(ctx, x, y, rng, radius = 55) {
  const cols = ['#b99a51', '#a48d4d', '#8f9c55', '#c4a85d', '#7f9451'];
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2, r = 22 + rng() * radius;
    const fx = x + Math.cos(a) * r, fy = y + Math.sin(a) * r * 0.65;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate((rng() - 0.5) * 0.7);
    const w = 10 + rng() * 15, h = 6 + rng() * 9;
    ctx.globalAlpha = 0.42 + rng() * 0.2;
    ctx.fillStyle = cols[Math.floor(rng() * cols.length)];
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.globalAlpha = 0.32; ctx.strokeStyle = '#5b512e'; ctx.lineWidth = 0.7;
    for (let j = -w / 2 + 2; j < w / 2; j += 3) { ctx.beginPath(); ctx.moveTo(j, -h / 2); ctx.lineTo(j, h / 2); ctx.stroke(); }
    ctx.restore();
  }
}

function drawSettlementIconLayer(ctx, type, color, dark, size, opts = {}) {
  // drawn centered at 0,0, baseline at y = size*0.5
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#1d1a14'; ctx.lineWidth = Math.max(1.6, size * 0.075);
  const body = (fill = color) => { ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); };
  if (type === 'castle' || type === 'fortress') {
    const w = size * (type === 'castle' ? 1.08 : 0.95), h = size * 0.7;
    // main curtain
    ctx.beginPath(); ctx.rect(-w * 0.36, -h * 0.18, w * 0.72, h * 0.68); body();
    // battlements
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const bx = -w * 0.36 + i * (w * 0.72 / 5); ctx.rect(bx, -h * 0.28, w * 0.72 / 10, h * 0.12); }
    body();
    // towers
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.rect(sx * w * 0.4 - w * 0.14, -h * 0.62, w * 0.28, h * 1.1); body();
      ctx.beginPath();
      for (let i = 0; i < 3; i++) ctx.rect(sx * w * 0.4 - w * 0.16 + i * w * 0.12, -h * 0.74, w * 0.075, h * 0.14);
      body();
    }
    // central keep
    ctx.beginPath(); ctx.rect(-w * 0.12, -h * 0.76, w * 0.24, h * 0.58); body(opts.capital ? '#d8bb6b' : color);
    ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(-w * 0.17, -h * 0.76); ctx.lineTo(0, -h * 0.98); ctx.lineTo(w * 0.17, -h * 0.76); ctx.closePath(); ctx.fill(); ctx.stroke();
    // gate
    ctx.fillStyle = '#221b14'; ctx.beginPath(); ctx.moveTo(-w * 0.09, h * 0.5); ctx.lineTo(-w * 0.09, h * 0.22); ctx.quadraticCurveTo(0, h * 0.06, w * 0.09, h * 0.22); ctx.lineTo(w * 0.09, h * 0.5); ctx.closePath(); ctx.fill();
    // windows
    ctx.fillStyle = dark; for (const sx of [-1, 1]) { ctx.fillRect(sx * w * 0.4 - 1.5, -h * 0.42, 3, 5); ctx.fillRect(sx * w * 0.4 - 1.5, -h * 0.16, 3, 5); }
  } else if (type === 'city') {
    const w = size * 1.25;
    ctx.beginPath(); ctx.rect(-w * 0.52, -size * 0.08, w * 1.04, size * 0.5); body(color);
    // wall crenels
    ctx.beginPath(); for (let i = 0; i < 7; i++) ctx.rect(-w * 0.52 + i * w * 0.155, -size * 0.16, w * 0.08, size * 0.1); body(color);
    // domes / towers
    const towers = [[-0.34, -0.3, 0.13], [-0.05, -0.46, 0.18], [0.25, -0.3, 0.14], [0.43, -0.16, 0.11]];
    for (const [tx, ty, tw] of towers) {
      ctx.beginPath(); ctx.rect(tx * w - w * tw, ty * size, w * tw * 2, size * 0.52); body(tx > 0.5 ? dark : color);
      ctx.beginPath(); ctx.arc(tx * w, ty * size, w * tw * (opts.dome ? 1.05 : 0.0), Math.PI, 0); ctx.closePath(); body('#c9a75a');
      if (!opts.dome) { ctx.beginPath(); ctx.moveTo(tx * w - w * tw * 1.15, ty * size); ctx.lineTo(tx * w, ty * size - size * 0.22); ctx.lineTo(tx * w + w * tw * 1.15, ty * size); ctx.closePath(); body('#8b5a3c'); }
    }
    ctx.fillStyle = '#211a13'; ctx.beginPath(); ctx.moveTo(-w * 0.12, size * 0.42); ctx.lineTo(-w * 0.12, size * 0.16); ctx.quadraticCurveTo(0, 0, w * 0.12, size * 0.16); ctx.lineTo(w * 0.12, size * 0.42); ctx.closePath(); ctx.fill();
  } else if (type === 'town') {
    const w = size * 1.0;
    // small church spire + houses
    ctx.beginPath(); ctx.rect(-w * 0.32, -w * 0.74, w * 0.24, w * 0.92); body(color);
    ctx.beginPath(); ctx.moveTo(-w * 0.37, -w * 0.74); ctx.lineTo(-w * 0.2, -w * 1.08); ctx.lineTo(-w * 0.03, -w * 0.74); ctx.closePath(); body(dark);
    for (const [ox, ww, hh] of [[-0.06, 0.3, 0.42], [0.26, 0.28, 0.34], [0.02, 0.24, 0.28]]) {
      ctx.beginPath(); ctx.rect(ox * w, w * (0.2 - hh), ww * w, hh * w + w * 0.2); body(color);
      ctx.beginPath(); ctx.moveTo(ox * w - w * 0.04, w * (0.2 - hh)); ctx.lineTo((ox + ww / 2) * w, w * (0.08 - hh) - w * 0.12); ctx.lineTo((ox + ww + 0.04) * w, w * (0.2 - hh)); ctx.closePath(); body('#8f5f3d');
    }
    ctx.fillStyle = '#231b14'; ctx.fillRect(-w * 0.26, -w * 0.36, w * 0.1, w * 0.16);
  } else if (type === 'village') {
    const w = size * 0.95;
    for (const [ox, sc] of [[-0.3, 0.9], [0.12, 1.05], [0.42, 0.72]]) {
      ctx.beginPath(); ctx.rect(ox * w, -w * 0.12 * sc, w * 0.3 * sc, w * 0.46 * sc); body('#b99a6f');
      ctx.beginPath(); ctx.moveTo(ox * w - w * 0.06, -w * 0.12 * sc); ctx.lineTo((ox + 0.15 * sc) * w, -w * 0.5 * sc); ctx.lineTo((ox + 0.3 * sc + 0.06) * w, -w * 0.12 * sc); ctx.closePath(); body('#7d5138');
      ctx.fillStyle = '#2a2118'; ctx.fillRect((ox + 0.1 * sc) * w, w * 0.08 * sc, w * 0.09 * sc, w * 0.2 * sc);
    }
  } else {
    ctx.beginPath(); ctx.arc(0, 0, size * 0.45, 0, Math.PI * 2); body(color);
  }
  if (opts.capital) {
    // crown / gold star above
    ctx.fillStyle = '#f4d98b'; ctx.strokeStyle = '#3b2c10'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-size * 0.28, -size * 0.76); ctx.lineTo(-size * 0.3, -size * 0.96); ctx.lineTo(-size * 0.15, -size * 0.86); ctx.lineTo(0, -size * 1.05); ctx.lineTo(size * 0.15, -size * 0.86); ctx.lineTo(size * 0.3, -size * 0.96); ctx.lineTo(size * 0.28, -size * 0.76); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}

export class CampaignMap {
  constructor(canvas, tooltip, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tooltip = tooltip;
    this.cb = callbacks;
    this.state = null;
    this.zoom = 1;
    this.panX = 0; this.panY = 0;
    this.dragging = false;
    this.dragMoved = 0;
    this.lastPointer = { x: 0, y: 0 };
    this.hover = null;
    this.hoverDirty = true;
    this.pointer = { x: 0, y: 0 };
    this.time = 0;
    this.dirty = true;
    this.staticCanvas = document.createElement('canvas');
    this.staticCanvas.width = 1800; this.staticCanvas.height = 1200;
    this.buildStatic();
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.bindEvents();
    this.resize();
    if (document.fonts?.ready) document.fonts.ready.then(() => { this.dirty = true; });
  }

  setState(state) { this.state = state; this.dirty = true; }
  invalidate() { this.dirty = true; }
  destroy() {
    window.removeEventListener('resize', this._onResize);
    this._boundDestroy?.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = Math.max(300, r.width); this.H = Math.max(300, r.height);
    this.canvas.width = Math.round(this.W * dpr); this.canvas.height = Math.round(this.H * dpr);
    this.dpr = dpr;
    this.fit = Math.min((this.W - 40) / WORLD_W, (this.H - 80) / WORLD_H) * 0.98;
    this.dirty = true;
  }

  getScale() { return this.fit * this.zoom; }
  worldToScreen(wx, wy) {
    return [(wx - WORLD_W / 2) * this.getScale() + this.W / 2 + this.panX, (wy - WORLD_H / 2) * this.getScale() + this.H / 2 + this.panY];
  }
  screenToWorld(sx, sy) {
    return [(sx - this.W / 2 - this.panX) / this.getScale() + WORLD_W / 2, (sy - this.H / 2 - this.panY) / this.getScale() + WORLD_H / 2];
  }

  resetView() { this.zoom = 1; this.panX = 0; this.panY = 0; this.cb.onViewChange?.(); this.dirty = true; }
  zoomBy(factor, cx = this.W / 2, cy = this.H / 2) {
    const [wx, wy] = this.screenToWorld(cx, cy);
    const z = Math.max(0.75, Math.min(2.8, this.zoom * factor));
    this.zoom = z;
    // keep world point under cursor
    const s = this.getScale();
    this.panX = cx - this.W / 2 - (wx - WORLD_W / 2) * s;
    this.panY = cy - this.H / 2 - (wy - WORLD_H / 2) * s;
    this.clampPan(); this.cb.onViewChange?.(); this.dirty = true;
  }
  clampPan() {
    const limitX = Math.max(80, (WORLD_W * this.getScale() - this.W) / 2 + 220);
    const limitY = Math.max(60, (WORLD_H * this.getScale() - this.H) / 2 + 160);
    this.panX = Math.max(-limitX, Math.min(limitX, this.panX));
    this.panY = Math.max(-limitY, Math.min(limitY, this.panY));
  }

  // ---- Static painted map -------------------------------------------------
  buildStatic() {
    const c = this.staticCanvas, ctx = c.getContext('2d');
    const K = 1.5; // static scale
    ctx.setTransform(K, 0, 0, K, 0, 0);
    ctx.clearRect(0, 0, WORLD_W, WORLD_H);
    const rng = rngFrom(1287);

    // Sea
    const sea = ctx.createLinearGradient(0, 0, 800, 800);
    sea.addColorStop(0, '#2a4a55'); sea.addColorStop(0.5, '#274750'); sea.addColorStop(1, '#1c3640');
    ctx.fillStyle = sea; ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    // sea texture
    for (let i = 0; i < 900; i++) {
      const x = rng() * WORLD_W, y = rng() * WORLD_H;
      ctx.fillStyle = `rgba(${120 + rng() * 60},${160 + rng() * 40},${160 + rng() * 30},${0.025 + rng() * 0.04})`;
      ctx.beginPath(); ctx.ellipse(x, y, 8 + rng() * 30, 1 + rng() * 2, 0, 0, Math.PI * 2); ctx.fill();
    }
    // sea waves
    ctx.strokeStyle = 'rgba(190,220,220,0.18)'; ctx.lineWidth = 1.1;
    for (let i = 0; i < 60; i++) {
      const x = 20 + rng() * 420, y = 40 + rng() * 760;
      // only sea-ish west strip
      if (x > 95 + y * 0.45) continue;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 5, y - 5, x + 10, y); ctx.quadraticCurveTo(x + 15, y + 4, x + 20, y); ctx.stroke();
    }

    // Land shape
    const land = new Path2D();
    land.moveTo(COASTLINE[0][0], COASTLINE[0][1]);
    for (let i = 1; i < COASTLINE.length; i++) land.lineTo(COASTLINE[i][0], COASTLINE[i][1]);
    land.closePath();
    ctx.save();
    // coast shadow / shallow water
    ctx.shadowColor = 'rgba(10,22,26,0.65)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#a9a27e'; ctx.fill(land);
    ctx.restore();

    ctx.save(); ctx.clip(land);
    // land base gradient
    const landGrad = ctx.createLinearGradient(100, 0, 1150, 800);
    landGrad.addColorStop(0, '#9c9f78'); landGrad.addColorStop(0.3, '#a8a67b'); landGrad.addColorStop(0.55, '#b1a87b'); landGrad.addColorStop(0.8, '#b9a477'); landGrad.addColorStop(1, '#c2a66f');
    ctx.fillStyle = landGrad; ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    // subtle grid/graticule
    ctx.strokeStyle = 'rgba(60,50,30,0.07)'; ctx.lineWidth = 0.8;
    for (let x = 0; x <= WORLD_W; x += 75) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD_H); ctx.stroke(); }
    for (let y = 0; y <= WORLD_H; y += 75) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_W, y); ctx.stroke(); }
    // biome washes
    const wash = (x, y, r, color, a = 0.3) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color.replace('A', a)); g.addColorStop(1, color.replace('A', 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    wash(600, 70, 400, 'rgba(150,170,160,A)', 0.55); wash(960, 620, 340, 'rgba(214,176,102,A)', 0.5);
    wash(360, 640, 260, 'rgba(70,105,60,A)', 0.55); wash(720, 170, 230, 'rgba(60,100,75,A)', 0.4);
    wash(260, 430, 200, 'rgba(150,170,90,A)', 0.35); wash(820, 380, 250, 'rgba(170,140,80,A)', 0.25);
    wash(1040, 120, 200, 'rgba(160,170,175,A)', 0.45);
    // noise stipple
    for (let i = 0; i < 5200; i++) {
      const x = rng() * WORLD_W, y = rng() * WORLD_H;
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,244,210,0.035)' : 'rgba(50,40,20,0.045)';
      ctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 1.5);
    }
    // political influence (Voronoi)
    const GW = 150, GH = 100;
    const grid = new ImageData(GW, GH);
    const sList = Object.values(this.state?.settlements || {}).length ? Object.values(this.state.settlements) : null;
    const pts = sList || [];
    for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
      const wx = (gx + 0.5) / GW * WORLD_W, wy = (gy + 0.5) / GH * WORLD_H;
      let best = null, bd = 1e9;
      for (const s of pts) { const d = (s.x - wx) ** 2 + (s.y - wy) ** 2; if (d < bd) { bd = d; best = s; } }
      if (!best) continue;
      const col = FACTIONS[best.faction]?.color || '#888';
      const r = parseInt(col.slice(1, 3), 16), g = parseInt(col.slice(3, 5), 16), b = parseInt(col.slice(5, 7), 16);
      const idx = (gy * GW + gx) * 4;
      grid.data[idx] = r; grid.data[idx + 1] = g; grid.data[idx + 2] = b; grid.data[idx + 3] = 46;
    }
    const pc = document.createElement('canvas'); pc.width = GW; pc.height = GH; pc.getContext('2d').putImageData(grid, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = 0.85;
    ctx.drawImage(pc, 0, 0, WORLD_W, WORLD_H); ctx.restore();
    // political border lines
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(50,35,20,0.35)';
    for (let gy = 1; gy < GH; gy++) for (let gx = 1; gx < GW; gx++) {
      const find = (x, y) => { const wx = (x + 0.5) / GW * WORLD_W, wy = (y + 0.5) / GH * WORLD_H; let best = null, bd = 1e9; for (const s of pts) { const d = (s.x - wx) ** 2 + (s.y - wy) ** 2; if (d < bd) { bd = d; best = s; } } return best?.faction; };
      const a = find(gx, gy);
      if (find(gx - 1, gy) !== a) { ctx.beginPath(); ctx.moveTo(gx / GW * WORLD_W, (gy - 1) / GH * WORLD_H); ctx.lineTo(gx / GW * WORLD_W, gy / GH * WORLD_H); ctx.stroke(); }
      if (find(gx, gy - 1) !== a) { ctx.beginPath(); ctx.moveTo((gx - 1) / GW * WORLD_W, gy / GH * WORLD_H); ctx.lineTo(gx / GW * WORLD_W, gy / GH * WORLD_H); ctx.stroke(); }
    }
    // fields around settlements
    for (const s of pts) {
      drawFields(ctx, s.x, s.y, rng, s.type === 'village' ? 34 : 58);
    }
    // forests
    for (const [fx, fy, fr, fd] of FORESTS) {
      ctx.fillStyle = 'rgba(32,55,35,0.34)'; ctx.beginPath(); ctx.ellipse(fx, fy, fr * 0.95, fr * 0.68, 0, 0, Math.PI * 2); ctx.fill();
      const trees = [];
      for (let i = 0; i < fd * 2.2; i++) {
        const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * fr;
        trees.push({ x: fx + Math.cos(a) * r, y: fy + Math.sin(a) * r * 0.68, s: 0.55 + rng() * 0.5, pine: rng() < 0.6, t: Math.floor(rng() * 3) });
      }
      trees.sort((a, b) => a.y - b.y);
      for (const t of trees) (t.pine ? drawPine : drawBroadleaf)(ctx, t.x, t.y, t.s, t.t);
    }
    // rivers
    for (const river of RIVERS) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      smoothPath(ctx, river); ctx.strokeStyle = 'rgba(42,47,36,0.5)'; ctx.lineWidth = 6.5; ctx.stroke();
      smoothPath(ctx, river); ctx.strokeStyle = '#4f7f8f'; ctx.lineWidth = 4.6; ctx.stroke();
      smoothPath(ctx, river); ctx.strokeStyle = 'rgba(170,214,215,0.65)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    // roads
    for (const [a, b] of ROAD_LINKS) {
      const sa = this.state?.settlements?.[a], sb = this.state?.settlements?.[b];
      if (!sa || !sb) continue;
      const mx = (sa.x + sb.x) / 2 + (rng() - 0.5) * 42, my = (sa.y + sb.y) / 2 + (rng() - 0.5) * 42;
      ctx.save();
      ctx.strokeStyle = 'rgba(62,45,27,0.32)'; ctx.lineWidth = 3.4; ctx.setLineDash([1, 7]); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sa.x, sa.y); ctx.quadraticCurveTo(mx, my, sb.x, sb.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(244,225,178,0.55)'; ctx.lineWidth = 1.7; ctx.setLineDash([7, 6]);
      ctx.beginPath(); ctx.moveTo(sa.x, sa.y); ctx.quadraticCurveTo(mx, my, sb.x, sb.y); ctx.stroke();
      ctx.restore();
    }
    // mountains
    for (const [mx, my, ms, mr] of MOUNTAINS) drawMountain(ctx, mx, my, ms, mr, my < 640);
    // hills (small)
    for (let i = 0; i < 30; i++) {
      const x = 180 + rng() * 960, y = 150 + rng() * 560;
      ctx.fillStyle = 'rgba(92,100,68,0.32)'; ctx.beginPath(); ctx.ellipse(x, y, 14 + rng() * 16, 5 + rng() * 4, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(60,55,35,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x - 4, y + 1, 7, Math.PI * 1.05, Math.PI * 1.7); ctx.stroke();
    }
    // compass rose in the western sea
    this.drawCompass(ctx, 86, 612, 46);
    // ship
    this.drawShip(ctx, 96, 188, 1.0);
    this.drawShip(ctx, 64, 372, 0.72);
    this.drawShip(ctx, 330, 758, 0.62);
    // sea labels
    ctx.save();
    ctx.font = '600 26px Cinzel, Georgia, serif'; ctx.fillStyle = 'rgba(224,214,180,0.55)'; ctx.textAlign = 'center';
    ctx.translate(62, 510); ctx.rotate(-Math.PI / 2); ctx.letterSpacing = '10px'; ctx.fillText('THE SUNDERED SEA', 0, 0); ctx.restore();
    // Map title cartouche
    ctx.save();
    ctx.translate(1000, 752); ctx.rotate(-0.02);
    ctx.fillStyle = 'rgba(38,28,18,0.55)'; ctx.strokeStyle = 'rgba(230,205,146,0.55)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-128, -34, 256, 62, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(230,205,146,0.28)'; ctx.beginPath(); ctx.roundRect(-122, -28, 244, 50, 4); ctx.stroke();
    ctx.fillStyle = '#efdcae'; ctx.font = '700 26px Cinzel, Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('ELDORIA', 0, 2);
    ctx.font = '500 10px Cinzel, Georgia, serif'; ctx.fillStyle = 'rgba(239,220,174,0.8)'; ctx.letterSpacing = '3px'; ctx.fillText('ANNO DOMINI 1287', 0, 19);
    ctx.restore();
    // sea monsters / waves bottom sea
    this.drawSeaSerpent(ctx, 360, 760, 0.7);
    // paper grain overlay
    for (let i = 0; i < 9000; i++) {
      const x = rng() * WORLD_W, y = rng() * WORLD_H;
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,245,215,0.025)' : 'rgba(20,16,8,0.035)';
      ctx.fillRect(x, y, 1.4, 1.4);
    }
    ctx.restore(); // end clip
    // coastline stroke
    ctx.strokeStyle = 'rgba(238,224,186,0.55)'; ctx.lineWidth = 2.6; ctx.stroke(land);
    ctx.strokeStyle = 'rgba(25,45,52,0.5)'; ctx.lineWidth = 1.2; ctx.stroke(land);
  }

  drawCompass(ctx, x, y, r) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15,30,35,0.45)'; ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(238,222,180,0.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.71, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8, len = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.66 : r * 0.38;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(238,222,180,0.86)' : 'rgba(210,180,120,0.55)';
      ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(5, 0); ctx.lineTo(0, 6); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(30,24,15,0.65)'; ctx.lineWidth = 0.7; ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#e9d395'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2a14'; ctx.stroke();
    ctx.font = '700 13px Cinzel, Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(246,230,186,0.92)';
    ctx.fillText('N', 0, -r - 8); ctx.font = '600 9px Cinzel, Georgia, serif';
    ctx.fillText('E', r + 10, 3); ctx.fillText('S', 0, r + 16); ctx.fillText('W', -r - 11, 3);
    ctx.restore();
  }
  drawShip(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.strokeStyle = 'rgba(225,214,180,0.75)'; ctx.fillStyle = 'rgba(74,50,32,0.9)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-24, 4); ctx.quadraticCurveTo(0, 16, 26, 2); ctx.lineTo(18, 8); ctx.quadraticCurveTo(0, 14, -16, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, -30); ctx.stroke();
    ctx.fillStyle = 'rgba(238,226,195,0.9)';
    ctx.beginPath(); ctx.moveTo(2, -27); ctx.quadraticCurveTo(24, -18, 4, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2, -23); ctx.quadraticCurveTo(-18, -15, -3, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(185,60,50,0.9)'; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(12, -26); ctx.lineTo(0, -22); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  drawSeaSerpent(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = 'rgba(200,220,205,0.28)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-60, 8); ctx.bezierCurveTo(-30, -20, -10, 24, 16, 2); ctx.bezierCurveTo(34, -12, 48, 8, 62, -4); ctx.stroke();
    ctx.fillStyle = 'rgba(200,220,205,0.28)'; ctx.beginPath(); ctx.arc(66, -8, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-58, 6); ctx.lineTo(-78, -4); ctx.lineTo(-70, 12); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ---- Per-frame dynamic overlay -----------------------------------------
  draw(now, dt) {
    const st = this.state; if (!st) return;
    const ctx = this.ctx;
    this.time += dt;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);
    const s = this.getScale();
    const ox = this.W / 2 + this.panX - (WORLD_W / 2) * s;
    const oy = this.H / 2 + this.panY - (WORLD_H / 2) * s;
    // static
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(this.staticCanvas, ox, oy, WORLD_W * s, WORLD_H * s);
    // weather light wash
    const season = getSeason(st.day);
    const tint = season.id === 'winter' ? 'rgba(190,215,235,0.08)' : season.id === 'autumn' ? 'rgba(210,140,70,0.07)' : season.id === 'summer' ? 'rgba(255,210,120,0.05)' : 'rgba(150,210,140,0.04)';
    ctx.save();
    ctx.beginPath(); ctx.rect(ox, oy, WORLD_W * s, WORLD_H * s); ctx.clip();
    ctx.fillStyle = tint; ctx.fillRect(ox, oy, WORLD_W * s, WORLD_H * s);
    ctx.restore();

    // siege rings
    for (const settle of Object.values(st.settlements)) {
      if (!settle.underSiege) continue;
      const [x, y] = this.worldToScreen(settle.x, settle.y);
      const r = 26 + Math.sin(this.time * 2.2) * 2.2;
      ctx.save(); ctx.translate(x, y + 2);
      ctx.strokeStyle = 'rgba(225,80,55,0.85)'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -this.time * 12;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.strokeStyle = 'rgba(255,200,100,0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, r + 5, 0, Math.PI * 2); ctx.stroke();
      // camp tents glyph
      const ang = this.time * 0.25; const tx = Math.cos(ang) * (r + 12), ty = Math.sin(ang) * (r + 12) * 0.65;
      ctx.fillStyle = '#e0b46a'; ctx.strokeStyle = '#3a2612'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(tx, ty - 7); ctx.lineTo(tx + 6, ty + 4); ctx.lineTo(tx - 6, ty + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // roads for marching armies
    const armies = Object.values(st.armies);
    for (const army of armies) {
      if (army.stance === 'march' && army.path?.length) {
        const tx = army.path[army.path.length - 1].x, ty = army.path[army.path.length - 1].y;
        const [ax, ay] = this.worldToScreen(army.x, army.y);
        const [bx, by] = this.worldToScreen(tx, ty);
        const col = FACTIONS[army.faction].color;
        ctx.save();
        ctx.strokeStyle = 'rgba(20,14,8,0.5)'; ctx.lineWidth = 4.2; ctx.setLineDash([10, 7]); ctx.lineDashOffset = -this.time * 22;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2 + (by - ay) * 0.12, (ay + by) / 2, bx, by); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,236,180,0.9)'; ctx.lineWidth = 2; ctx.stroke();
        // arrow head
        const ang = Math.atan2(by - ay, bx - ax);
        ctx.translate(bx, by); ctx.rotate(ang); ctx.setLineDash([]); ctx.fillStyle = 'rgba(255,236,180,0.95)'; ctx.strokeStyle = 'rgba(20,14,8,0.7)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-7, -6); ctx.lineTo(-3, 0); ctx.lineTo(-7, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    // settlement markers
    const zoomScale = Math.pow(this.zoom, 0.34);
    this._hitSettlements = [];
    const capitals = new Set();
    for (const settle of Object.values(st.settlements)) {
      const [x, y] = this.worldToScreen(settle.x, settle.y);
      if (x < -80 || x > this.W + 80 || y < -80 || y > this.H + 80) continue;
      const fac = FACTIONS[settle.faction];
      const base = { castle: 27, fortress: 23, city: 26, town: 21, village: 18, abbey: 18 }[settle.type] || 20;
      const size = base * zoomScale;
      const selected = this.cb.getSelection?.()?.kind === 'settlement' && this.cb.getSelection()?.id === settle.id;
      const hovered = this.hover?.kind === 'settlement' && this.hover.id === settle.id;
      // base medallion / shadow
      ctx.save(); ctx.translate(x, y + size * 0.44);
      if (selected || hovered) {
        const rr = size * 0.95 + (selected ? 4 + Math.sin(this.time * 4) * 1.5 : 0);
        const g = ctx.createRadialGradient(0, 0, rr * 0.3, 0, 0, rr);
        g.addColorStop(0, selected ? 'rgba(255,224,140,0.34)' : 'rgba(255,236,190,0.22)'); g.addColorStop(1, 'rgba(255,224,140,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = selected ? '#ffe29a' : 'rgba(255,238,196,0.8)'; ctx.lineWidth = selected ? 2.6 : 1.6;
        ctx.setLineDash(selected ? [7, 4] : []); ctx.lineDashOffset = -this.time * 14;
        ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * 0.66, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }
      // shadow ellipse
      ctx.fillStyle = 'rgba(15,12,8,0.32)'; ctx.beginPath(); ctx.ellipse(1, 2, size * 0.8, size * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      // territory banner pin
      ctx.restore();
      ctx.save();
      ctx.translate(x, y - size * 0.05);
      // faction banner ribbon behind icon
      const bw = size * 0.24, bh = size * 0.84;
      ctx.fillStyle = 'rgba(20,16,10,0.42)'; ctx.beginPath(); ctx.roundRect(-bw / 2 + 1.5, -bh * 0.98 + 2, bw, bh + 4, 2); ctx.fill();
      ctx.fillStyle = fac.color; ctx.strokeStyle = '#1c1710'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-bw / 2, -bh * 0.95); ctx.lineTo(bw / 2, -bh * 0.95); ctx.lineTo(bw / 2, bh * 0.08); ctx.lineTo(0, bh * 0.28); ctx.lineTo(-bw / 2, bh * 0.08); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = fac.secondary; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-bw / 2 + 2, -bh * 0.9); ctx.lineTo(bw / 2 - 2, -bh * 0.9); ctx.stroke();
      // tiny emblem dot
      ctx.fillStyle = fac.secondary; ctx.beginPath(); ctx.arc(0, -bh * 0.38, Math.max(1.8, bw * 0.2), 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.save(); ctx.translate(x, y + size * 0.2);
      drawSettlementIconLayer(ctx, settle.type, fac.color, fac.colorDark, size, { capital: settle.capital, dome: settle.faction === 'solmara' });
      ctx.restore();

      // labels
      const isCapital = !!settle.capital;
      const fs = Math.round((isCapital ? 12.8 : settle.type === 'village' ? 10.2 : 11.4) * Math.min(1.22, Math.max(0.92, this.zoom ** 0.3)));
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `${isCapital ? 700 : 600} ${fs}px Cinzel, Georgia, serif`;
      const label = settle.name;
      const ty = y + size * 0.62 + (isCapital ? 7 : 5);
      const tw = ctx.measureText(label).width;
      // soft dark pill
      ctx.fillStyle = 'rgba(20,15,9,0.62)';
      ctx.beginPath(); ctx.roundRect(x - tw / 2 - 6, ty - fs * 0.68, tw + 12, fs * 1.42, 4); ctx.fill();
      ctx.strokeStyle = isCapital ? 'rgba(236,203,124,0.5)' : 'rgba(236,220,184,0.16)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(x - tw / 2 - 6, ty - fs * 0.68, tw + 12, fs * 1.42, 4); ctx.stroke();
      ctx.lineWidth = 2.6; ctx.strokeStyle = 'rgba(15,11,7,0.85)'; ctx.strokeText(label, x, ty + 0.5);
      ctx.fillStyle = isCapital ? '#ffe6a6' : '#f2e6c8'; ctx.fillText(label, x, ty + 0.5);
      // main settlement icon / garrison tiny text
      ctx.font = '600 8.6px Cinzel, Georgia, serif';
      ctx.fillStyle = 'rgba(246,232,196,0.82)'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 2;
      const sub = `${SETTLEMENT_ICONS[settle.type] || ''} ${settle.garrison || 0}`;
      ctx.fillText(sub, x, ty + fs * 0.72 + 3);
      ctx.restore();
      this._hitSettlements.push({ id: settle.id, x, y: y + size * 0.05, r: size * 0.72 + 5 });
    }

    // army markers (draw player's last so on top)
    this._hitArmies = [];
    const sortedArmies = [...armies].sort((a, b) => (a.faction === st.playerFaction ? 1 : 0) - (b.faction === st.playerFaction ? 1 : 0));
    for (const army of sortedArmies) {
      const [x, y0] = this.worldToScreen(army.x, army.y);
      if (x < -50 || x > this.W + 50 || y0 < -50 || y0 > this.H + 50) continue;
      const fac = FACTIONS[army.faction];
      const selected = this.cb.getSelection?.()?.kind === 'army' && this.cb.getSelection()?.id === army.id;
      const hovered = this.hover?.kind === 'army' && this.hover.id === army.id;
      const bob = Math.sin(this.time * 2.6 + army.x * 0.05) * 1.6 + (army.stance === 'march' ? Math.abs(Math.sin(this.time * 7 + army.y)) * -2.6 : 0);
      const y = y0 - 22 + bob;
      // ground ring at actual position
      ctx.save();
      ctx.strokeStyle = selected ? '#ffe29a' : hovered ? 'rgba(255,238,200,0.85)' : 'rgba(20,15,9,0.5)';
      ctx.lineWidth = selected ? 2.6 : 1.4;
      ctx.beginPath(); ctx.ellipse(x, y0 + 3, 13, 5.6, 0, 0, Math.PI * 2); ctx.stroke();
      if (selected) {
        ctx.strokeStyle = 'rgba(255,226,154,0.55)'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -this.time * 10;
        ctx.beginPath(); ctx.ellipse(x, y0 + 3, 19, 8.3, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }
      // pole
      ctx.strokeStyle = '#2a1e12'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y - 16); ctx.stroke();
      ctx.strokeStyle = '#c9b17c'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y - 16); ctx.stroke();
      // banner cloth with swallowtail
      const bw = 30, bh = 21;
      ctx.translate(x, y - 16);
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      ctx.fillStyle = fac.color; ctx.strokeStyle = '#17120c'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-bw / 2, 0); ctx.lineTo(bw / 2, 0); ctx.lineTo(bw / 2, bh); ctx.lineTo(bw / 4, bh - 5); ctx.lineTo(0, bh); ctx.lineTo(-bw / 4, bh - 5); ctx.lineTo(-bw / 2, bh); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = fac.secondary; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-bw / 2 + 3, 3.5); ctx.lineTo(bw / 2 - 3, 3.5); ctx.stroke();
      // emblem (simple heraldic mark)
      ctx.fillStyle = fac.secondary; this.drawEmblem(ctx, fac.sigil, 0, bh * 0.52, 6.5);
      // men count pill below banner
      const men = armyMen(army);
      ctx.font = '700 9.5px Cinzel, Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const txt = `${men}`;
      ctx.fillStyle = 'rgba(18,13,8,0.85)'; ctx.strokeStyle = selected ? '#ffe29a' : 'rgba(255,240,205,0.35)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(-14, bh + 2, 28, 13, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff0c8'; ctx.fillText(txt, 0, bh + 9);
      // general star
      if (army.general && st.characters[army.general]?.alive) {
        ctx.fillStyle = '#ffdf8d'; ctx.strokeStyle = '#2a1b08'; ctx.lineWidth = 1;
        this.drawStar(ctx, -bw / 2 - 4, bh + 8, 5.5, 5); ctx.fill(); ctx.stroke();
      }
      // status icon
      if (army.stance === 'siege') {
        ctx.fillStyle = '#ffb45e'; ctx.strokeStyle = '#3a1c08'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(bw / 2 + 6, bh + 2); ctx.lineTo(bw / 2 + 12, bh + 14); ctx.lineTo(bw / 2, bh + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      this._hitArmies.push({ id: army.id, x, y: y + bh / 2, r: 21 });
    }

    // night/torch glimmer? subtle vignette overlay
    const vg = ctx.createRadialGradient(this.W / 2, this.H / 2, Math.min(this.W, this.H) * 0.34, this.W / 2, this.H / 2, Math.max(this.W, this.H) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,6,8,0.42)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, this.W, this.H);
  }

  drawStar(ctx, cx, cy, r, points = 5) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / points, rr = i % 2 === 0 ? r : r * 0.45;
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  drawEmblem(ctx, sigil, cx, cy, r) {
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = '#f5df9f'; ctx.strokeStyle = '#2a1b0c'; ctx.lineWidth = 0.9;
    ctx.beginPath();
    switch (sigil) {
      case 'lion':
        ctx.moveTo(-r, -r * 0.2); ctx.quadraticCurveTo(-r * 0.3, -r * 1.1, r * 0.8, -r * 0.8); ctx.lineTo(r * 1.05, -r * 0.2); ctx.lineTo(r * 0.4, r * 0.1); ctx.lineTo(r * 0.75, r * 0.9); ctx.lineTo(0, r * 0.45); ctx.lineTo(-r * 0.5, r * 0.9); ctx.lineTo(-r * 0.45, 0); ctx.closePath(); break;
      case 'eagle':
        ctx.moveTo(0, -r); ctx.lineTo(r * 0.35, -r * 0.2); ctx.lineTo(r * 1.1, -r * 0.55); ctx.lineTo(r * 0.5, r * 0.3); ctx.lineTo(r * 0.25, r * 0.9); ctx.lineTo(0, r * 0.45); ctx.lineTo(-r * 0.25, r * 0.9); ctx.lineTo(-r * 0.5, r * 0.3); ctx.lineTo(-r * 1.1, -r * 0.55); ctx.lineTo(-r * 0.35, -r * 0.2); ctx.closePath(); break;
      case 'wolf':
        ctx.moveTo(-r, -r * 0.8); ctx.lineTo(-r * 0.45, -r * 0.35); ctx.lineTo(0, -r * 0.9); ctx.lineTo(r * 0.45, -r * 0.35); ctx.lineTo(r, -r * 0.8); ctx.lineTo(r * 0.65, r * 0.2); ctx.lineTo(0, r); ctx.lineTo(-r * 0.65, r * 0.2); ctx.closePath(); break;
      case 'sun':
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 === 0 ? r * 1.05 : r * 0.52; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.closePath(); break;
      case 'stag':
        ctx.moveTo(0, -r * 0.15); ctx.lineTo(r * 0.45, -r * 0.55); ctx.lineTo(r * 0.95, -r * 0.95); ctx.lineTo(r * 0.45, -r * 0.2); ctx.lineTo(r * 0.75, r * 0.1); ctx.lineTo(r * 0.3, r * 0.1); ctx.lineTo(r * 0.25, r * 0.9); ctx.lineTo(-r * 0.25, r * 0.9); ctx.lineTo(-r * 0.3, r * 0.1); ctx.lineTo(-r * 0.75, r * 0.1); ctx.lineTo(-r * 0.45, -r * 0.2); ctx.lineTo(-r * 0.95, -r * 0.95); ctx.lineTo(-r * 0.45, -r * 0.55); ctx.closePath(); break;
      default: // scales
        ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.moveTo(-r * 0.9, -r * 0.35); ctx.lineTo(r * 0.9, -r * 0.35); ctx.lineTo(r * 0.6, r * 0.35); ctx.lineTo(r * 0.15, r * 0.35); ctx.lineTo(0, -r * 0.35); ctx.lineTo(-r * 0.15, r * 0.35); ctx.lineTo(-r * 0.6, r * 0.35); ctx.closePath(); break;
    }
    ctx.fill(); ctx.stroke(); ctx.restore();
  }

  // ---- Input --------------------------------------------------------------
  bindEvents() {
    const el = this.canvas;
    const handlers = [];
    const on = (target, ev, fn, opts) => { target.addEventListener(ev, fn, opts); handlers.push([target, ev, fn]); };
    this._boundDestroy = handlers;

    on(el, 'pointerdown', (e) => {
      if (e.button !== 0 && e.button !== 1) return;
      this.dragging = true; this.dragMoved = 0; this.dragButton = e.button;
      this.dragStart = { x: e.clientX, y: e.clientY, panX: this.panX, panY: this.panY };
      el.setPointerCapture?.(e.pointerId);
      el.classList.add('grabbing');
    });
    on(el, 'pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      this.pointer = { x: px, y: py };
      if (this.dragging) {
        const dx = e.clientX - this.dragStart.x, dy = e.clientY - this.dragStart.y;
        this.dragMoved = Math.max(this.dragMoved, Math.hypot(dx, dy));
        if (this.dragMoved > 4) {
          this.panX = this.dragStart.panX + dx; this.panY = this.dragStart.panY + dy;
          this.clampPan(); this.hideTooltip(); this.hover = null; this.dirty = true;
        }
      } else {
        this.updateHover(px, py, e.clientX, e.clientY);
      }
    });
    on(el, 'pointerup', (e) => {
      el.classList.remove('grabbing');
      const wasDrag = this.dragMoved > 5;
      const button = e.button;
      this.dragging = false;
      if (wasDrag) return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const hit = this.hitTest(px, py);
      const [wx, wy] = this.screenToWorld(px, py);
      if (button === 2) { this.cb.onMapContext?.(hit, wx, wy); return; }
      this.cb.onMapClick?.(hit, wx, wy);
    });
    on(el, 'pointerleave', () => { this.hover = null; this.hideTooltip(); this.dirty = true; });
    on(el, 'wheel', (e) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const factor = Math.exp(-e.deltaY * 0.0012);
      this.zoomBy(factor, e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: false });
    on(el, 'contextmenu', (e) => e.preventDefault());
    on(el, 'dblclick', (e) => {
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const hit = this.hitTest(px, py);
      if (hit) this.cb.onMapDoubleClick?.(hit);
    });
  }

  hitTest(px, py) {
    const armies = this._hitArmies || [];
    for (let i = armies.length - 1; i >= 0; i--) {
      const a = armies[i];
      if (Math.hypot(a.x - px, a.y - py) < a.r) return { kind: 'army', id: a.id };
    }
    let best = null, bd = 1e9;
    for (const s of (this._hitSettlements || [])) {
      const d = Math.hypot(s.x - px, s.y - py);
      if (d < s.r && d < bd) { bd = d; best = { kind: 'settlement', id: s.id }; }
    }
    return best;
  }

  updateHover(px, py, clientX, clientY) {
    const hit = this.hitTest(px, py);
    if (JSON.stringify(hit) !== JSON.stringify(this.hover)) {
      this.hover = hit; this.dirty = true;
      this.canvas.style.cursor = hit ? 'pointer' : 'grab';
    } else if (hit) {
      // refresh tooltip position only on move
    }
    if (hit && this.state) this.showTooltip(hit, clientX, clientY);
    else this.hideTooltip();
  }

  showTooltip(hit, clientX, clientY) {
    const st = this.state; if (!this.tooltip) return;
    const rect = this.canvas.getBoundingClientRect();
    let html = '';
    if (hit.kind === 'settlement') {
      const s = st.settlements[hit.id]; const f = FACTIONS[s.faction];
      html = `<div class="tt-head"><span class="tt-swatch" style="background:${f.color}"></span><b>${s.name}</b><span class="tt-type">${s.type}</span></div>
        <div class="tt-sub">${f.name}</div>
        <div class="tt-grid"><span>Garrison <b>${s.garrison}</b></span><span>Walls <b>${'◆'.repeat(Math.max(1, s.fortLevel || 1))}</b></span><span>Order <b>${Math.round(s.order)}%</b></span><span>Levies <b>${Math.round(s.pop / 25)}</b></span></div>
        ${s.underSiege ? '<div class="tt-alert">⚔ Under siege</div>' : ''}
        ${s.construction ? `<div class="tt-note">Building ${s.construction.id} · ${s.construction.daysLeft}d</div>` : ''}`;
    } else {
      const a = st.armies[hit.id]; if (!a) return; const f = FACTIONS[a.faction]; const g = a.general ? st.characters[a.general] : null;
      html = `<div class="tt-head"><span class="tt-swatch" style="background:${f.color}"></span><b>${a.name}</b><span class="tt-type">${a.stance}</span></div>
        <div class="tt-sub">${f.name} · ${g ? g.name : 'No commander'}</div>
        <div class="tt-grid"><span>Men <b>${armyMen(a)}</b></span><span>Morale <b>${Math.round(a.morale)}%</b></span><span>Supply <b>${Math.round(a.supply)}%</b></span><span>Companies <b>${Object.values(a.roster).reduce((n, l) => n + l.length, 0)}</b></span></div>`;
    }
    this.tooltip.innerHTML = html;
    this.tooltip.classList.add('show');
    const tw = this.tooltip.offsetWidth || 240, th = this.tooltip.offsetHeight || 100;
    let x = clientX - rect.left + 18, y = clientY - rect.top + 16;
    if (x + tw > this.W - 8) x = clientX - rect.left - tw - 14;
    if (y + th > this.H - 8) y = clientY - rect.top - th - 12;
    this.tooltip.style.transform = `translate(${Math.max(8, x)}px, ${Math.max(8, y)}px)`;
  }
  hideTooltip() { this.tooltip?.classList.remove('show'); }
}
