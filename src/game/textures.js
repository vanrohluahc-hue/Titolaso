// Procedural painted textures — everything is generated on canvas so the game
// has no external art dependencies beyond the key art in /public.
import * as THREE from 'three';

function rng(seed) { let s = seed >>> 0; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

function canvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h); return c;
}

function tex(c, repeatX = 1, repeatY = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeatX, repeatY);
  t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true; return t;
}

let cache = null;

export function getTextures() {
  if (cache) return cache;

  // ---- Stone ashlar blocks
  const stoneDraw = (forBump = false) => canvas(512, 512, (ctx, w, h) => {
    const r = rng(9173);
    ctx.fillStyle = forBump ? '#2b2b2b' : '#5e5a52'; ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 4, bh = h / rows, bw = w / cols;
    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * bw * 0.5;
      for (let col = -1; col < cols + 1; col++) {
        const x = col * bw + off + 2, y = row * bh + 2, ww = bw - 4, hh = bh - 4;
        const v = forBump ? 150 + Math.floor(r() * 90) : 96 + Math.floor(r() * 42);
        if (forBump) { ctx.fillStyle = `rgb(${v},${v},${v})`; }
        else { const warm = Math.floor(r() * 14); ctx.fillStyle = `rgb(${v + warm},${v + warm - 5},${v - 8})`; }
        ctx.fillRect(x, y, ww, hh);
        // rough chipped edges
        ctx.fillStyle = forBump ? 'rgba(30,30,30,0.55)' : 'rgba(30,26,20,0.35)';
        for (let k = 0; k < 4; k++) {
          const side = Math.floor(r() * 4);
          const px = side === 0 ? x : side === 1 ? x + ww - 4 : x + r() * ww;
          const py = side === 2 ? y : side === 3 ? y + hh - 4 : y + r() * hh;
          ctx.fillRect(px, py, 3 + r() * 7, 2 + r() * 4);
        }
        if (!forBump) {
          // highlight top-left
          ctx.fillStyle = 'rgba(255,235,200,0.13)'; ctx.fillRect(x + 2, y + 2, ww - 4, 3);
          ctx.fillStyle = 'rgba(20,16,12,0.22)'; ctx.fillRect(x + 2, y + hh - 5, ww - 4, 3);
          // speckles
          for (let k = 0; k < 14; k++) {
            const a = 0.05 + r() * 0.08;
            ctx.fillStyle = r() > 0.5 ? `rgba(230,215,185,${a})` : `rgba(40,35,28,${a})`;
            ctx.fillRect(x + r() * ww, y + r() * hh, 2 + r() * 9, 1 + r() * 3);
          }
        }
      }
    }
    // weathering streaks
    if (!forBump) for (let i = 0; i < 26; i++) {
      const x = r() * w, y = r() * h, len = 26 + r() * 120;
      const g = ctx.createLinearGradient(0, y, 0, y + len);
      g.addColorStop(0, 'rgba(30,28,22,0.22)'); g.addColorStop(1, 'rgba(30,28,22,0)');
      ctx.fillStyle = g; ctx.fillRect(x, y, 3 + r() * 7, len);
    }
  });
  const stone = stoneDraw(false), stoneBump = stoneDraw(true);

  // ---- Wood planks
  const woodDraw = (forBump = false) => canvas(256, 256, (ctx, w, h) => {
    const r = rng(441);
    ctx.fillStyle = forBump ? '#555' : '#5a3a22'; ctx.fillRect(0, 0, w, h);
    const planks = 5, pw = w / planks;
    for (let p = 0; p < planks; p++) {
      const x = p * pw; const v = 60 + Math.floor(r() * 36);
      if (forBump) { const g = 120 + Math.floor(r() * 80); ctx.fillStyle = `rgb(${g},${g},${g})`; }
      else ctx.fillStyle = `rgb(${v + 34},${v + 4},${v - 16})`;
      ctx.fillRect(x + 2, 0, pw - 4, h);
      // grain
      for (let i = 0; i < 26; i++) {
        const gx = x + 4 + r() * (pw - 8), gy = r() * h, gl = 20 + r() * 90;
        ctx.strokeStyle = forBump ? `rgba(${40 + r() * 40},${40 + r() * 40},${40 + r() * 40},0.45)` : `rgba(${r() > 0.5 ? '30,18,10' : '150,110,70'},${0.1 + r() * 0.22})`;
        ctx.lineWidth = 0.8 + r() * 1.4; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 3, gy + gl * 0.3, gx - 3, gy + gl * 0.6, gx + 1, gy + gl); ctx.stroke();
      }
      // knots
      if (r() < 0.6) { ctx.strokeStyle = forBump ? 'rgba(30,30,30,0.5)' : 'rgba(30,18,9,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x + pw * (0.3 + r() * 0.4), r() * h, 3 + r() * 4, 5 + r() * 5, 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = 'rgba(15,10,6,0.6)'; ctx.fillRect(x, 0, 2, h);
    }
  });
  const wood = woodDraw(false), woodBump = woodDraw(true);

  // ---- Slate roof tiles
  const roofDraw = (forBump = false) => canvas(256, 256, (ctx, w, h) => {
    const r = rng(5150);
    ctx.fillStyle = forBump ? '#222' : '#2d3138'; ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 6, th = h / rows, tw = w / cols;
    for (let row = 0; row < rows; row++) {
      for (let col = -1; col < cols + 1; col++) {
        const x = col * tw + (row % 2) * tw * 0.5, y = row * th;
        const v = 48 + Math.floor(r() * 28);
        if (forBump) ctx.fillStyle = `rgb(${120 + r() * 100},${120 + r() * 100},${120 + r() * 100})`; else ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
        ctx.beginPath(); ctx.roundRect(x + 1.5, y + 1.5, tw - 3, th - 1, [2, 2, 7, 7]); ctx.fill();
        if (!forBump) {
          ctx.fillStyle = 'rgba(210,220,235,0.12)'; ctx.fillRect(x + 3, y + 3, tw - 6, 2.5);
          ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 2, y + th - 5, tw - 4, 4);
        }
      }
    }
  });
  const roof = roofDraw(false), roofBump = roofDraw(true);

  // ---- Thatch
  const thatch = canvas(256, 256, (ctx, w, h) => {
    const r = rng(818); ctx.fillStyle = '#8a7038'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const x = r() * w, y = r() * h, len = 8 + r() * 20;
      ctx.strokeStyle = `rgba(${140 + r() * 90},${112 + r() * 70},${40 + r() * 50},${0.25 + r() * 0.4})`;
      ctx.lineWidth = 0.7 + r() * 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 6, y + len); ctx.stroke();
    }
    for (let row = 0; row < 7; row++) { ctx.fillStyle = 'rgba(40,28,10,0.3)'; ctx.fillRect(0, row * 38 + 30, w, 5); }
  });

  // ---- Grass / earth
  const groundDraw = (forBump = false) => canvas(512, 512, (ctx, w, h) => {
    const r = rng(1093);
    ctx.fillStyle = forBump ? '#777' : '#596b38'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) {
      const x = r() * w, y = r() * h;
      if (forBump) { const v = 80 + Math.floor(r() * 100); ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(x, y, 1 + r() * 2, 1 + r() * 3); }
      else {
        const g = r();
        const col = g < 0.34 ? `rgba(${70 + r() * 30},${92 + r() * 35},${36 + r() * 22},${0.25 + r() * 0.3})`
          : g < 0.68 ? `rgba(${104 + r() * 35},${118 + r() * 30},${50 + r() * 24},${0.22 + r() * 0.3})`
            : g < 0.88 ? `rgba(${48 + r() * 24},${64 + r() * 26},${28 + r() * 16},${0.23 + r() * 0.28})`
              : `rgba(${128 + r() * 34},${112 + r() * 26},${66 + r() * 20},${0.16 + r() * 0.22})`;
        ctx.fillStyle = col;
        if (r() < 0.5) ctx.fillRect(x, y, 1 + r() * 2, 2 + r() * 5);
        else { ctx.beginPath(); ctx.ellipse(x, y, 4 + r() * 16, 2 + r() * 8, r() * 3, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    if (!forBump) {
      // blades
      for (let i = 0; i < 3600; i++) {
        const x = r() * w, y = r() * h, len = 4 + r() * 7;
        ctx.strokeStyle = `rgba(${100 + r() * 60},${122 + r() * 50},${45 + r() * 32},${0.35 + r() * 0.35})`; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 4, y - len); ctx.stroke();
      }
      // dirt patches
      for (let i = 0; i < 12; i++) {
        const x = r() * w, y = r() * h, rad = 20 + r() * 44;
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, 'rgba(104,84,52,0.35)'); g.addColorStop(1, 'rgba(104,84,52,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }
    }
  });
  const ground = groundDraw(false), groundBump = groundDraw(true);

  // ---- Cloth / banner weave
  const cloth = canvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#d8d2c2'; ctx.fillRect(0, 0, w, h);
    const r = rng(51);
    for (let y = 0; y < h; y += 2) { ctx.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.05})`; ctx.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { ctx.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.04})`; ctx.fillRect(x, 0, 1, h); }
  });

  // ---- Banner heraldry for cloth flags (tinted by material color)
  const bannerCloth = canvas(256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    // subtle vertical folds
    const g = ctx.createLinearGradient(0, 0, w, 0);
    for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, i % 2 ? 'rgba(255,255,255,1)' : 'rgba(180,180,180,1)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // border
    ctx.strokeStyle = '#f6e3a8'; ctx.lineWidth = 14; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = '#3a2a12'; ctx.lineWidth = 3; ctx.strokeRect(21, 21, w - 42, h - 42);
    // charge: stylized rampant lion/eagle shape that works in silhouette
    ctx.fillStyle = '#f6e3a8'; ctx.strokeStyle = '#2c1f0d'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 74); ctx.quadraticCurveTo(178, 96, 168, 156); ctx.lineTo(198, 190); ctx.lineTo(150, 196); ctx.lineTo(176, 272); ctx.lineTo(128, 238); ctx.lineTo(80, 272); ctx.lineTo(106, 196); ctx.lineTo(58, 190); ctx.lineTo(88, 156); ctx.quadraticCurveTo(78, 96, 128, 74); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b33a2e'; ctx.beginPath(); ctx.arc(128, 138, 17, 0, Math.PI * 2); ctx.fill();
    // swallow tail cut at bottom is done in geometry, just darken bottom
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(0, h - 44, w, 44);
  });

  // ---- soft circle particle sprite
  const soft = canvas(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  // ---- smoke puff sprite (noisy)
  const smoke = canvas(128, 128, (ctx, w, h) => {
    const r = rng(7331);
    for (let i = 0; i < 26; i++) {
      const x = 20 + r() * 88, y = 20 + r() * 88, rad = 14 + r() * 28;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
    const mask = ctx.createRadialGradient(64, 64, 24, 64, 64, 64);
    mask.addColorStop(0, 'rgba(0,0,0,0)'); mask.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = mask; ctx.fillRect(0, 0, w, h);
  });

  // ---- ground decal: dirt scar / crater
  const crater = canvas(256, 256, (ctx, w, h) => {
    const r = rng(333);
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    g.addColorStop(0, 'rgba(30,24,18,0.85)'); g.addColorStop(0.45, 'rgba(46,36,26,0.65)'); g.addColorStop(0.8, 'rgba(70,55,38,0.3)'); g.addColorStop(1, 'rgba(70,55,38,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(128, 128, 126, 104, 0, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, rad = 30 + r() * 85; ctx.fillStyle = `rgba(${40 + r() * 40},${30 + r() * 30},${20 + r() * 20},${0.3 + r() * 0.3})`; ctx.beginPath(); ctx.ellipse(128 + Math.cos(a) * rad, 128 + Math.sin(a) * rad * 0.8, 2 + r() * 6, 1 + r() * 3, r() * 3, 0, Math.PI * 2); ctx.fill(); }
  });

  // ---- fireball glow sprite
  const glow = canvas(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,250,230,1)'); g.addColorStop(0.25, 'rgba(255,210,120,0.9)'); g.addColorStop(0.6, 'rgba(255,120,40,0.45)'); g.addColorStop(1, 'rgba(255,80,10,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });

  cache = {
    stone: tex(stone, 2, 2), stoneBump: tex(stoneBump, 2, 2, false),
    stoneFine: tex(stone, 3, 3), stoneTower: tex(stone, 3, 1.4),
    wood: tex(wood, 1, 1), woodBump: tex(woodBump, 1, 1, false), woodLong: tex(wood, 1, 2),
    roof: tex(roof, 2, 2), roofBump: tex(roofBump, 2, 2, false),
    thatch: tex(thatch, 2, 2),
    ground: tex(ground, 22, 22), groundBump: tex(groundBump, 22, 22, false),
    cloth: tex(cloth, 1, 1), bannerCloth: tex(bannerCloth, 1, 1),
    soft: tex(soft, 1, 1), smoke: tex(smoke, 1, 1), crater: tex(crater, 1, 1), glow: tex(glow, 1, 1),
    raw: { stone, wood, roof, thatch, ground, cloth, bannerCloth, soft, smoke, crater, glow },
  };
  return cache;
}

// Clone a texture with custom repeat (textures sharing image source)
export function repeatTex(base, rx, ry) {
  const t = base.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true; return t;
}

// Create a filtered normal-ish material helper
export function stdMat(texKey, { color = '#ffffff', roughness = 0.86, metalness = 0.02, bump = true, bumpScale = 0.6, rx = 2, ry = 2, side = THREE.FrontSide } = {}) {
  const t = getTextures();
  const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map: repeatTex(t[texKey], rx, ry), side });
  if (bump && t[texKey + 'Bump']) { m.bumpMap = repeatTex(t[texKey + 'Bump'], rx, ry); m.bumpScale = bumpScale; }
  return m;
}

export function metalMat(color = '#9a9fa6', roughness = 0.42, metalness = 0.82) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, map: null });
}
