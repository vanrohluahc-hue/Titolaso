// ---------------------------------------------------------------------------
// MEDIEVAL CONQUEST — AGE OF KINGDOMS
// Application shell: title, living campaign interface, and real-time battles.
// ---------------------------------------------------------------------------
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/cinzel/latin-800.css';
import '@fontsource/cinzel/latin-900.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/medievalsharp/latin-400.css';
import './styles.css';

import {
  FACTIONS, FACTION_IDS, UNITS, BUILDINGS, TAX_LEVELS, SIEGE_LAYOUTS,
  getSeason, yearOf, seasonDay, VERSION,
} from './game/data.js';
import {
  createCampaign, loadCampaign, saveCampaign, hasSave, clearSave,
  tickDay, computeLedger, settlementsOf, armiesOf, armyMen, totalMen,
  playerRecruit, playerDisband, playerTrain, playerAppointGeneral, playerAppointGovernor,
  playerSetTax, playerBuild, playerSuppressUnrest, orderArmyMove, investSiege,
  liftSiege, negotiateSurrender, applyBattleResult, resolvePrisonerDecision,
  resolveDefenseDecline, hasWar, declareWar, makePeace, makeAlliance, addLog,
  updateObjectives, factionPowerLabel, settlementDefense, armyPower,
} from './game/world.js';
import { CampaignMap } from './game/campaignMap.js';
import { Battle } from './game/battle.js';
import { audio } from './game/audio.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const signed = (n) => `${n >= 0 ? '+' : ''}${Math.round(n)}`;

const ROLE_ICON = { infantry: '⚔', ranged: '➶', cavalry: '♞', special: '✦' };
const SEASON_ICON = { spring: '🌿', summer: '☀', autumn: '🍂', winter: '❄' };
const SIGIL_GLYPH = { lion: '♛', eagle: '✠', wolf: '❄', sun: '☀', stag: '♞', scales: '⚖' };
const STANCE_LABEL = { camp: 'In Camp', march: 'On the March', siege: 'Besieging', retreat: 'Retreating' };
const TYPE_LABEL = { castle: 'Castle', fortress: 'Fortress', city: 'City', town: 'Town', village: 'Village', abbey: 'Abbey' };
const TAB_LIST = [['host', 'Host'], ['realm', 'Realm'], ['court', 'Court'], ['crown', 'Crown'], ['chronicle', 'Chronicle']];

function sigil(fac) { return SIGIL_GLYPH[fac?.sigil] || '♜'; }
function unitGlyph(u) { return ROLE_ICON[u?.cls] || '⚔'; }
function seasonWeather(seasonId, seed = 1) {
  const r = Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1;
  if (seasonId === 'winter') return r < 0.7 ? 'snow' : 'overcast';
  if (seasonId === 'autumn') return r < 0.4 ? 'overcast' : r < 0.65 ? 'fog' : 'clear';
  if (seasonId === 'spring') return r < 0.35 ? 'rain' : r < 0.6 ? 'overcast' : 'clear';
  return r < 0.25 ? 'overcast' : 'clear';
}
function defaultSettings() {
  return { battleSize: 'standard', quality: 'auto', music: 0.55, sfx: 0.75, difficulty: 'normal', muted: false };
}
function ensureSettings(s) {
  s.settings = Object.assign(defaultSettings(), s.settings || {});
  return s;
}

// ---------------------------------------------------------------------------
// Application state
// ---------------------------------------------------------------------------
const app = {
  screen: 'title',
  state: null,
  map: null,
  selected: null,
  tab: 'host',
  battle: null,
  battleCfg: null,
  battleResult: null,
  battleReturning: false,
  lastHudKey: '',
  hudMax: { player: 1, enemy: 1 },
  modalDismiss: false,
  bannerTimer: null,
  battleStartedAt: 0,
};

const el = {
  title: $('#screen-title'),
  campaign: $('#screen-campaign'),
  battle: $('#screen-battle'),
  modal: $('#modal-root'),
  toast: $('#toast-root'),
  panel: $('#camp-panel'),
  tabs: $('#camp-tabs'),
  resources: $('#camp-resources'),
  date: $('#camp-date'),
  objectives: $('#camp-objectives'),
  season: $('#camp-season'),
  legend: $('#map-legend'),
  banner: $('#map-banner'),
  turnInfo: $('#turn-info'),
  battleResult: $('#battle-result'),
  battleLoading: $('#battle-loading'),
  battleFeed: $('#battle-feed'),
  battleCards: $('#battle-cards'),
  battleGoal: $('#battle-goal'),
  battleName: $('#battle-name'),
  battleSub: $('#battle-sub'),
  battleTimer: $('#b-timer'),
  allyBar: $('#b-bar-ally'),
  enemyBar: $('#b-bar-enemy'),
  allyLabel: $('#b-ally-label'),
  enemyLabel: $('#b-enemy-label'),
  battleCam: $('#b-cam'),
  avName: $('#av-name'),
  avHp: $('#av-hp-fill'),
  avHint: $('#av-hint'),
};

// ---------------------------------------------------------------------------
// Toast / banner
// ---------------------------------------------------------------------------
function toast(text, kind = '') {
  if (!text) return;
  const div = document.createElement('div');
  div.className = `toast ${kind}`;
  div.textContent = text;
  el.toast.appendChild(div);
  while (el.toast.children.length > 4) el.toast.firstChild.remove();
  setTimeout(() => div.remove(), 3600);
}

function showBanner(text, ms = 2800) {
  if (!text) return;
  el.banner.textContent = text;
  el.banner.classList.remove('hidden');
  clearTimeout(app.bannerTimer);
  app.bannerTimer = setTimeout(() => el.banner.classList.add('hidden'), ms);
}

// ---------------------------------------------------------------------------
// Modals
// ---------------------------------------------------------------------------
function openModal(html, { dismissible = true, wide = false } = {}) {
  app.modalDismiss = dismissible;
  el.modal.innerHTML = `<div class="modal-veil"><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}<button class="m-close" data-close title="Close">×</button></div></div>`;
  const veil = el.modal.querySelector('.modal-veil');
  veil.addEventListener('pointerdown', (e) => { if (e.target === veil && app.modalDismiss) closeModal(); });
  el.modal.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  el.modal.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', closeModal));
  if (app.battle && !app.battle.finished) { app.battle.modalPaused = true; app.battle.paused = true; }
}

function closeModal() {
  const had = !!el.modal.firstChild;
  el.modal.innerHTML = '';
  app.modalDismiss = false;
  if (app.battle && !app.battle.finished) {
    app.battle.modalPaused = false;
    if (!app.battle.pauseOverlayOn) app.battle.paused = false;
  }
  return had;
}

function openHelpModal(inBattle = false) {
  openModal(`
    <div class="m-kicker">Field Manual</div>
    <h2>How to Wage War</h2>
    <p class="m-text">${inBattle ? 'Battles are fought in real time. Select companies, issue orders, and take personal command of your general when the press is thickest.' : 'The campaign unfolds day by day across a living realm. Every decision is written into the chronicle.'}</p>
    <div class="help-grid">
      <div>
        <h4>${inBattle ? 'Battle Controls' : 'Campaign'}</h4>
        ${inBattle ? `
          <div class="hk"><span>Select companies</span><b>1 – 9 · Click · 0 all</b></div>
          <div class="hk"><span>Move / attack</span><b>Right-click ground / enemy</b></div>
          <div class="hk"><span>Advance · Charge · Hold</span><b>Q · E · F</b></div>
          <div class="hk"><span>Storm walls / ladders</span><b>R</b></div>
          <div class="hk"><span>Rally wavering companies</span><b>G</b></div>
          <div class="hk"><span>Commander / Hero view</span><b>C</b></div>
          <div class="hk"><span>Hero move / gallop</span><b>WASD · Shift</b></div>
          <div class="hk"><span>Hero strike</span><b>Space · Click</b></div>
          <div class="hk"><span>Camera / zoom</span><b>Drag · Wheel · Arrows</b></div>
          <div class="hk"><span>Pause</span><b>Esc</b></div>
        ` : `
          <div class="hk"><span>Select host or settlement</span><b>Left-click</b></div>
          <div class="hk"><span>March / attack with host</span><b>Right-click target</b></div>
          <div class="hk"><span>Pan / zoom map</span><b>Drag · Wheel</b></div>
          <div class="hk"><span>End the day</span><b>Space · End Day</b></div>
          <div class="hk"><span>Close dialog</span><b>Esc</b></div>
        `}
      </div>
      <div>
        <h4>${inBattle ? 'Holding the Field' : 'Ruling the Realm'}</h4>
        ${inBattle ? `
          <div class="hk"><span>Walls have hp</span><b>Trebuchets breach sections</b></div>
          <div class="hk"><span>Ram breaks the gate</span><b>Then cavalry can pour in</b></div>
          <div class="hk"><span>Ladders scale walls</span><b>Storm Walls order (R)</b></div>
          <div class="hk"><span>Morale breaks companies</span><b>Rout means they flee</b></div>
          <div class="hk"><span>Hero falls</span><b>Revived after a moment</b></div>
          <div class="hk"><span>Assault the keep</span><b>Rout the whole garrison</b></div>
        ` : `
          <div class="hk"><span>Gold &amp; food</span><b>Taxes, trade, armies</b></div>
          <div class="hk"><span>Recruit companies</span><b>Host must be in camp near a settlement</b></div>
          <div class="hk"><span>Besiege a castle</span><b>March a host onto it</b></div>
          <div class="hk"><span>Assault</span><b>Order from the Host panel</b></div>
          <div class="hk"><span>Win a siege</span><b>Breach walls, gate, or starve them</b></div>
          <div class="hk"><span>Save</span><b>Automatic after every action</b></div>
        `}
      </div>
    </div>
    <div class="m-actions"><button class="gold-btn" data-modal-close>Understood</button></div>
  `, { wide: true });
}

// ---------------------------------------------------------------------------
// Settings modal
// ---------------------------------------------------------------------------
function settingsForUI() { return app.state?.settings || app.uiSettings || (app.uiSettings = defaultSettings()); }

function applyAudioSettings() {
  const s = settingsForUI();
  audio.setVolumes(s.music ?? 0.55, s.sfx ?? 0.75);
  audio.setMuted(!!s.muted);
}

function openSettingsModal(inBattle = false) {
  const s = settingsForUI();
  openModal(`
    <div class="m-kicker">Royal Council</div>
    <h2>Settings</h2>
    <div class="setting-row"><label>Music Volume</label><input id="set-music" type="range" min="0" max="100" value="${Math.round((s.music ?? 0.55) * 100)}"><span class="val" id="set-music-v">${Math.round((s.music ?? 0.55) * 100)}%</span></div>
    <div class="setting-row"><label>Battle &amp; Ambience Volume</label><input id="set-sfx" type="range" min="0" max="100" value="${Math.round((s.sfx ?? 0.75) * 100)}"><span class="val" id="set-sfx-v">${Math.round((s.sfx ?? 0.75) * 100)}%</span></div>
    <div class="setting-row"><label>Difficulty</label><select id="set-diff">
      ${['easy', 'normal', 'hard'].map(v => `<option value="${v}" ${s.difficulty === v ? 'selected' : ''}>${v[0].toUpperCase() + v.slice(1)}</option>`).join('')}
    </select></div>
    <div class="setting-row"><label>Battle Size</label><select id="set-size">
      ${[['small', 'Small Companies'], ['standard', 'Standard Hosts'], ['large', 'Grand Armies']].map(([v, l]) => `<option value="${v}" ${s.battleSize === v ? 'selected' : ''}>${l}</option>`).join('')}
    </select></div>
    <div class="setting-row"><label>Graphics Quality</label><select id="set-quality">
      ${[['auto', 'Auto'], ['high', 'High'], ['low', 'Low (faster)']].map(([v, l]) => `<option value="${v}" ${s.quality === v ? 'selected' : ''}>${l}</option>`).join('')}
    </select></div>
    <p class="hint-line">Graphics quality and battle size take effect at the next battle. Difficulty affects enemy resolve and the damage you take in Hero View.</p>
    <div class="m-actions"><button class="gold-btn" data-modal-close>Done</button></div>
  `);
  const music = $('#set-music'), sfx = $('#set-sfx');
  music?.addEventListener('input', () => { s.music = music.value / 100; $('#set-music-v').textContent = `${music.value}%`; applyAudioSettings(); });
  sfx?.addEventListener('input', () => { s.sfx = sfx.value / 100; $('#set-sfx-v').textContent = `${sfx.value}%`; applyAudioSettings(); });
  $('#set-diff')?.addEventListener('change', (e) => { s.difficulty = e.target.value; });
  $('#set-size')?.addEventListener('change', (e) => { s.battleSize = e.target.value; });
  $('#set-quality')?.addEventListener('change', (e) => { s.quality = e.target.value; });
  if (app.state) saveCampaign(app.state);
  void inBattle;
}

// ---------------------------------------------------------------------------
// Title screen
// ---------------------------------------------------------------------------
function renderTitle() {
  const saveExists = hasSave();
  el.title.innerHTML = `
    <div class="title-bg" style="background-image:url('./art/hero-siege.jpg')"></div>
    <div class="title-shade"></div>
    <div class="title-inner">
      <div class="title-kicker">Anno Domini MCCLXXXVII · The Lion and the Eagle</div>
      <h1 class="title-logo">MEDIEVAL CONQUEST<em>Age of Kingdoms</em></h1>
      <p class="title-tagline">Seven crowns. One continent. Raise hosts, weather sieges, and carve a kingdom from iron and fire — from the war table to the breach in the wall.</p>
      <div class="title-menu">
        ${saveExists ? `<button class="title-btn primary" data-title="continue"><span class="tb-icon">⚔</span><span><span class="tb-main">Continue Campaign</span><span class="tb-sub" id="title-save-sub">Return to your saved realm</span></span></button>` : ''}
        <button class="title-btn ${saveExists ? '' : 'primary'}" data-title="new"><span class="tb-icon">♛</span><span><span class="tb-main">New Campaign</span><span class="tb-sub">Begin as King Aldric IV of Aldermere</span></span></button>
        <button class="title-btn" data-title="settings"><span class="tb-icon">⚙</span><span><span class="tb-main">Settings</span><span class="tb-sub">Audio, difficulty, battle size, graphics</span></span></button>
        <button class="title-btn" data-title="help"><span class="tb-icon">✎</span><span><span class="tb-main">Field Manual</span><span class="tb-sub">Learn to rule, march, and besiege</span></span></button>
      </div>
    </div>
    <div class="title-feats">
      <div class="title-feat"><b>Living Kingdom</b><span>Six rival powers scheme, trade, and war day by day.</span></div>
      <div class="title-feat"><b>Real-Time Sieges</b><span>Rams, trebuchets, ladders, and breached curtain walls.</span></div>
      <div class="title-feat"><b>Personal Command</b><span>Draw sword in Hero View amid the melee.</span></div>
      <div class="title-feat"><b>Forged in Sound</b><span>A fully synthesised orchestral score and battlefield din.</span></div>
    </div>
    <div class="title-foot">Version ${VERSION} · A fully procedural medieval warfare simulation — no external assets, every stone and soldier generated in code.</div>
  `;
  el.title.querySelectorAll('[data-title]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.init(); applyAudioSettings();
      const act = btn.dataset.title;
      if (act === 'new') {
        if (hasSave()) {
          openModal(`
            <div class="m-kicker">A New Reign</div>
            <h2>Begin a New Campaign?</h2>
            <p class="m-text">Starting anew will overwrite your saved realm and its chronicle. The old crown will be forgotten.</p>
            <div class="m-actions">
              <button class="ghost-btn" data-modal-close>Keep My Realm</button>
              <button class="gold-btn" id="confirm-new">Begin Anew</button>
            </div>
          `);
          $('#confirm-new')?.addEventListener('click', () => { closeModal(); newCampaign(); });
        } else {
          newCampaign();
        }
      } else if (act === 'continue') {
        continueCampaign();
      } else if (act === 'settings') {
        app.uiSettings = app.uiSettings || defaultSettings();
        openSettingsModal();
      } else if (act === 'help') {
        openHelpModal(false);
      }
    });
  });
  if (saveExists) {
    const saved = loadCampaign();
    if (saved) {
      const sub = $('#title-save-sub');
      if (sub) sub.textContent = `Day ${saved.day} · ${FACTIONS[saved.playerFaction]?.short || 'Aldermere'} · ${(() => { try { return Object.values(saved.settlements).filter(s => s.faction === saved.playerFaction).length; } catch { return '—'; } })()} settlements held`;
    }
  }
}

function showScreen(name) {
  app.screen = name;
  el.title.classList.toggle('hidden', name !== 'title');
  el.campaign.classList.toggle('hidden', name !== 'campaign');
  el.battle.classList.toggle('hidden', name !== 'battle');
}

function newCampaign() {
  const s = createCampaign(Math.floor(Date.now() / 1000) % 100000 + 1287);
  s.settings = Object.assign(defaultSettings(), app.uiSettings || {});
  app.state = ensureSettings(s);
  app.selected = null;
  app.tab = 'host';
  updateObjectives(app.state);
  saveCampaign(app.state);
  enterCampaign(true);
  toast('The Lion Host encamps before Greywater. The war begins.', 'good');
}

function continueCampaign() {
  const loaded = loadCampaign();
  if (!loaded) { toast('No saved campaign found.', 'bad'); renderTitle(); return; }
  app.state = ensureSettings(loaded);
  app.selected = null;
  app.tab = 'host';
  enterCampaign(true);
  toast(`Welcome back, my liege. Day ${app.state.day} dawns.`, 'good');
}

function enterCampaign(fresh) {
  showScreen('campaign');
  closeModal();
  if (!app.map) initCampaignMap();
  app.map.setState(app.state);
  app.map.invalidate();
  app.map.resize();
  if (app.state.mapZoom && typeof app.state.mapZoom === 'number') app.map.zoom = clamp(app.state.mapZoom, 0.75, 2.8);
  applyAudioSettings();
  audio.init();
  audio.setMusicMode('campaign');
  audio.startAmbience('campaign');
  renderCampaign();
  if (!fresh || true) setTimeout(() => handlePendingDecision(), 350);
  showBanner(`${getSeason(app.state.day).name} ${seasonDay(app.state.day)} · Year ${yearOf(app.state.day)}`);
}

// ---------------------------------------------------------------------------
// Campaign map wiring
// ---------------------------------------------------------------------------
function initCampaignMap() {
  const canvas = $('#camp-map');
  const tooltip = $('#map-tooltip');
  app.map = new CampaignMap(canvas, tooltip, {
    getSelection: () => app.selected,
    onViewChange: () => {
      if (app.state) { app.state.mapZoom = app.map.zoom; }
    },
    onMapClick: (hit, wx, wy) => {
      audio.init();
      if (hit) selectEntity(hit);
      else { app.selected = null; app.state.selection = null; if (app.map) app.map.invalidate(); renderPanel(); }
    },
    onMapContext: (hit, wx, wy) => handleMapContext(hit, wx, wy),
    onMapDoubleClick: (hit) => { if (hit) selectEntity(hit); },
  });
}

function selectEntity(hit) {
  if (!hit) return;
  const exists = hit.kind === 'army' ? app.state.armies[hit.id] : app.state.settlements[hit.id];
  if (!exists) return;
  app.selected = { kind: hit.kind, id: hit.id };
  app.state.selection = app.selected;
  app.tab = hit.kind === 'army' ? 'host' : 'realm';
  app.map?.invalidate();
  audio.playSfx('uiClick');
  renderPanel();
}

function selectById(kind, id) { selectEntity({ kind, id }); }

function handleMapContext(hit, wx, wy) {
  const st = app.state; if (!st) return;
  const sel = app.selected;
  audio.init();
  if (!sel || sel.kind !== 'army') {
    if (hit) selectEntity(hit);
    return;
  }
  const army = st.armies[sel.id];
  if (!army || army.faction !== st.playerFaction) {
    if (hit) selectEntity(hit);
    return;
  }
  if (army.besieging) {
    // right-clicking ground or another target lifts the siege first via orderArmyMove
  }
  if (hit?.kind === 'settlement') {
    const s = st.settlements[hit.id];
    if (!s) return;
    if (s.faction === st.playerFaction) {
      const res = orderArmyMove(st, army.id, s.x - 10, s.y + 8, s.id, 'settlement');
      afterCampaignAction(res.msg, 'Marching to ' + s.name);
    } else if (hasWar(st, army.faction, s.faction)) {
      const res = orderArmyMove(st, army.id, s.x - 18, s.y + 8, s.id, 'settlement');
      afterCampaignAction(res.msg, `Marching on ${s.name}`);
    } else {
      toast(`${s.name} belongs to ${FACTIONS[s.faction].short}, with whom you are at peace.`, 'bad');
      audio.playSfx('uiDeny');
    }
  } else if (hit?.kind === 'army') {
    const enemy = st.armies[hit.id];
    if (!enemy) return;
    if (enemy.faction === army.faction) {
      const res = orderArmyMove(st, army.id, enemy.x + 8, enemy.y + 8);
      afterCampaignAction(res.msg, 'Marching to join ' + enemy.name);
    } else if (hasWar(st, army.faction, enemy.faction)) {
      const dist = Math.hypot(enemy.x - army.x, enemy.y - army.y);
      if (dist <= 44) confirmFieldBattle(army.id, enemy.id);
      else {
        const res = orderArmyMove(st, army.id, enemy.x, enemy.y);
        afterCampaignAction(res.msg, `Marching to intercept ${enemy.name}`);
      }
    } else {
      toast(`${enemy.name} serves a power at peace with you.`, 'bad');
    }
  } else {
    const res = orderArmyMove(st, army.id, wx, wy);
    afterCampaignAction(res.msg, 'The host strikes camp and marches');
  }
}

function afterCampaignAction(msg, banner) {
  if (msg) toast(msg, msg.toLowerCase().includes('not') || msg.toLowerCase().includes('no ') || msg.toLowerCase().includes('need') ? 'bad' : '');
  if (banner) showBanner(banner);
  if (app.state) saveCampaign(app.state);
  renderCampaign();
}

// ---------------------------------------------------------------------------
// Campaign rendering
// ---------------------------------------------------------------------------
function renderCampaign() {
  const st = app.state; if (!st) return;
  ensureSettings(st);
  updateObjectives(st);
  renderTop();
  renderObjectives();
  renderSeason();
  renderTabs();
  renderPanel();
  renderFooter();
  app.map?.setState(st);
  app.map?.invalidate();
  const audioBtn = $('#btn-audio');
  if (audioBtn) audioBtn.classList.toggle('off', !!st.settings.muted);
}

function renderTop() {
  const st = app.state;
  const f = st.factions[st.playerFaction];
  const fac = FACTIONS[st.playerFaction];
  const ledger = computeLedger(st, st.playerFaction);
  const season = getSeason(st.day);
  const crest = $('#brand-crest');
  if (crest) crest.textContent = sigil(fac);
  $('#brand-sub').textContent = `${fac.name} · ${fac.motto}`;
  const res = [
    ['⚜', fmt(f.gold), 'Treasury', signed(ledger.net), ledger.net >= 0 ? 'up' : 'down'],
    ['❖', fmt(f.food), 'Granary', signed(ledger.food), ledger.food >= 0 ? 'up' : 'down'],
    ['✦', fmt(f.renown), 'Renown', `${Math.min(80, Math.round((f.renown / 80) * 100))}%`, ''],
    ['⚔', fmt(totalMen(st, st.playerFaction)), 'Men at Arms', `${armiesOf(st, st.playerFaction).length} hosts`, ''],
  ];
  el.resources.innerHTML = res.map(([i, v, l, d, cls]) => `
    <div class="res"><span class="ri">${i}</span><div><div class="rv">${v}</div><div class="rl">${l}</div></div>${d ? `<span class="rd ${cls}">${d}</span>` : ''}</div>
  `).join('');
  el.date.innerHTML = `<div class="dp-day">${season.name} ${seasonDay(st.day)} · ${yearOf(st.day)}</div><div class="dp-sub">Day ${st.day} · ${fac.short} Ascendant</div>`;
}

function renderObjectives() {
  const st = app.state;
  const objs = st.objectives || [];
  el.objectives.innerHTML = `<h4>Royal Objectives</h4>` + objs.map(o => `
    <div class="obj ${o.done ? 'done' : ''}">
      <div class="o-mark">${o.done ? '✓' : '•'}</div>
      <div><b>${esc(o.title)}</b><span>${esc(o.desc)}</span><span>${esc(o.progress)}</span></div>
    </div>
  `).join('');
}

function renderSeason() {
  const st = app.state;
  const season = getSeason(st.day);
  const f = st.factions[st.playerFaction];
  const wars = f.wars.map(id => FACTIONS[id]?.short).filter(Boolean);
  el.season.innerHTML = `
    <h4>Season &amp; Realm</h4>
    <div class="ms-main">
      <span class="ms-icon">${SEASON_ICON[season.id] || '☀'}</span>
      <div>
        <div class="ms-name">${season.name} · ${yearOf(st.day)}</div>
        <div class="ms-desc">${season.desc}. ${wars.length ? `At war with ${wars.join(', ')}.` : 'The realm is at peace.'}</div>
      </div>
    </div>`;
  el.legend.innerHTML = `
    <span><i style="background:${FACTIONS.aldermere.color}"></i>Aldermere</span>
    <span><i style="background:#d6534b"></i>At War</span>
    <span><i style="background:#7fc27f"></i>Allied</span>
    <span><i style="background:#d9b25c"></i>Selected</span>`;
}

function renderFooter() {
  const st = app.state;
  const season = getSeason(st.day);
  el.turnInfo.innerHTML = `<b>Day ${st.day}</b> · ${season.name}, ${yearOf(st.day)}<br>${settlementsOf(st, st.playerFaction).length} settlements · ${fmt(totalMen(st, st.playerFaction))} men under arms`;
  $('#btn-endday').disabled = app.battle != null;
}

function renderTabs() {
  el.tabs.innerHTML = TAB_LIST.map(([id, label]) => `<button data-tab="${id}" class="${app.tab === id ? 'active' : ''}">${label}</button>`).join('');
}

function renderPanel() {
  const st = app.state; if (!st) return;
  renderTabs();
  const fn = { host: renderHostPanel, realm: renderRealmPanel, court: renderCourtPanel, crown: renderCrownPanel, chronicle: renderChroniclePanel }[app.tab] || renderHostPanel;
  el.panel.innerHTML = fn();
  el.panel.scrollTop = 0;
}

function emptyState(icon, title, text) {
  return `<div class="panel-empty"><span class="pe-icon">${icon}</span><b>${title}</b><div style="margin-top:4px">${text}</div></div>`;
}

function panelHeader(fac, title, sub, tags = []) {
  const tagsHtml = tags.filter(Boolean).map(t => typeof t === 'string' ? `<span class="tag">${t}</span>` : `<span class="tag ${t.cls || ''}">${t.text}</span>`).join('');
  return `<div class="panel-head">
    <div class="ph-crest" style="background:linear-gradient(160deg, ${fac.secondary}, ${fac.color}); color:#fff; text-shadow:0 1px 3px #000">${sigil(fac)}</div>
    <div style="flex:1"><h3>${esc(title)}</h3><div class="ph-sub">${esc(sub)}</div><div>${tagsHtml}</div></div>
  </div>`;
}

function statBox(v, l) { return `<div class="stat"><div class="sv">${v}</div><div class="sl">${l}</div></div>`; }
function bar(pct, cls = '') { return `<div class="bar ${cls}"><i style="width:${clamp(pct, 0, 100)}%"></i></div>`; }
function pips(level, max) { return `<span class="pips">${Array.from({ length: max }, (_, i) => `<i class="${i < level ? 'on' : ''}"></i>`).join('')}</span>`; }

// ---------------------------------------------------------------------------
// Host panel
// ---------------------------------------------------------------------------
function characterOptions(selectedId, filterFn = () => true) {
  const st = app.state;
  const chars = Object.values(st.characters).filter(c => c.faction === st.playerFaction && c.alive !== false && filterFn(c));
  return `<option value="">— None —</option>` + chars.map(c => `<option value="${c.id}" ${selectedId === c.id ? 'selected' : ''}>${esc(c.name)}${c.isPlayer ? ' (King)' : ''} · Skill ${c.skill}</option>`).join('');
}

function renderHostPanel() {
  const st = app.state;
  const sel = app.selected;
  const army = sel?.kind === 'army' ? st.armies[sel.id] : null;
  if (!army) {
    const own = armiesOf(st, st.playerFaction);
    return `<div class="section-title">Your Hosts</div>
      ${own.length ? own.map(a => {
        const g = a.general ? st.characters[a.general] : null;
        return `<div class="card clickable" data-action="select-army" data-id="${a.id}">
          <div class="c-top"><div><div class="c-name">${esc(a.name)}</div><div class="c-sub">${esc(g ? g.name : 'No commander')}</div></div>
          <div class="c-right">${fmt(armyMen(a))} men<div style="font-weight:400;color:var(--parch-dim)">${STANCE_LABEL[a.stance] || a.stance}</div></div></div>
          <div class="mini-grid" style="grid-template-columns:1fr 1fr 1fr">
            <div class="stat"><div class="sv">${Math.round(a.morale)}%</div><div class="sl">Morale</div></div>
            <div class="stat"><div class="sv">${Math.round(a.supply)}%</div><div class="sl">Supply</div></div>
            <div class="stat"><div class="sv">${Object.values(a.roster).reduce((n, l) => n + l.length, 0)}</div><div class="sl">Companies</div></div>
          </div>
          ${a.besieging && st.settlements[a.besieging] ? `<div class="hint-line">⚔ Besieging ${esc(st.settlements[a.besieging].name)} — ${Math.round(st.settlements[a.besieging].underSiege?.progress || 0)}% invested</div>` : ''}
        </div>`;
      }).join('') : emptyState('⚔', 'No hosts in the field', 'Raise a company or wait for levies to muster.')}
      <p class="hint-line">Click a host on the map or in this list, then right-click a settlement or the open country to march.</p>`;
  }
  const own = army.faction === st.playerFaction;
  const fac = FACTIONS[army.faction] || FACTIONS.aldermere;
  const g = army.general ? st.characters[army.general] : null;
  const tags = [STANCE_LABEL[army.stance] || army.stance, own ? null : { text: 'Foreign Host', cls: 'red' }];
  if (army.besieging) tags.push({ text: 'Walls Invested', cls: 'red' });
  const rosterKeys = Object.keys(army.roster).filter(t => UNITS[t]);
  const companies = rosterKeys.reduce((n, t) => n + army.roster[t].length, 0);
  const nearOwn = settlementsOf(st, st.playerFaction).some(s => Math.hypot(s.x - army.x, s.y - army.y) < 28);

  let siegeHtml = '';
  if (own && army.besieging && st.settlements[army.besieging]) {
    const s = st.settlements[army.besieging];
    const prog = Math.round(s.underSiege?.progress || 0);
    siegeHtml = `
      <div class="section-title">Siege of ${esc(s.name)}</div>
      <div class="hint-line">Investment ${prog}% · Starvation weakens the garrison each day. At 100% the walls are ready to fall.</div>
      ${bar(prog, 'red')}
      <div class="btn-row">
        <button class="sm-btn war" data-action="assault" data-army="${army.id}" data-settlement="${s.id}">Storm the Walls ⚔</button>
        <button class="sm-btn" data-action="negotiate" data-army="${army.id}" data-settlement="${s.id}">Demand Surrender</button>
        <button class="sm-btn" data-action="lift" data-army="${army.id}">Lift Siege</button>
      </div>`;
  } else if (own) {
    const target = Object.values(st.settlements).find(s => s.faction !== st.playerFaction && hasWar(st, army.faction, s.faction) && Math.hypot(s.x - army.x, s.y - army.y) < 40 && !s.underSiege);
    if (target) {
      siegeHtml += `<div class="section-title">Nearby Target</div>
        <div class="card"><div class="c-top"><div><div class="c-name">${esc(target.name)}</div><div class="c-sub">${esc(FACTIONS[target.faction].short)} · Garrison ${target.garrison}</div></div>
        <div class="c-right">${Math.round(Math.hypot(target.x - army.x, target.y - army.y))} leagues</div></div>
        <div class="btn-row"><button class="sm-btn war" data-action="invest" data-army="${army.id}" data-settlement="${target.id}">Invest the Siege</button>
        <button class="sm-btn" data-action="select-settlement" data-id="${target.id}">Inspect</button></div></div>`;
    }
  }

  let battleHtml = '';
  if (own) {
    const foes = Object.values(st.armies).filter(e => e.faction !== army.faction && hasWar(st, army.faction, e.faction));
    const near = foes.map(e => ({ e, d: Math.hypot(e.x - army.x, e.y - army.y) })).filter(o => o.d < 46).sort((a, b) => a.d - b.d).slice(0, 2);
    if (near.length) {
      battleHtml = `<div class="section-title">Enemy in Reach</div>` + near.map(({ e, d }) => `
        <div class="card"><div class="c-top"><div><div class="c-name">${esc(e.name)}</div><div class="c-sub">${esc(FACTIONS[e.faction].short)} · ${fmt(armyMen(e))} men</div></div>
        <div class="c-right">${Math.round(d)} leagues</div></div>
        <div class="btn-row"><button class="sm-btn war" data-action="fieldbattle" data-army="${army.id}" data-enemy="${e.id}">Give Battle ⚔</button></div></div>
      `).join('');
    }
  }

  return `
    ${panelHeader(fac, army.name, `${fac.name}${g ? ' · ' + g.name + (own ? '' : ` (Skill ${g.skill})`) : ' · No commander'}`, tags)}
    <div class="stat-grid" style="grid-template-columns:repeat(2,1fr)">
      ${statBox(fmt(armyMen(army)), 'Men')}
      ${statBox(`${Math.round(army.morale)}%`, 'Morale')}
      ${statBox(`${Math.round(army.supply)}%`, 'Supply')}
      ${statBox(companies, 'Companies')}
    </div>
    <div class="mini-grid" style="grid-template-columns:1fr 1fr">
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Morale</div>${bar(army.morale, army.morale < 40 ? 'red' : 'green')}</div>
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Supply</div>${bar(army.supply, army.supply < 35 ? 'red' : 'blue')}</div>
    </div>
    ${nearOwn && own ? `<p class="hint-line">The host is camped within reach of a friendly settlement and may recruit fresh companies.</p>` : ''}
    ${own ? `
      <div class="section-title">Orders</div>
      <div class="btn-row">
        <button class="sm-btn" data-action="train" data-army="${army.id}">Drill Host · 140g</button>
        <button class="sm-btn" data-action="focus-army" data-army="${army.id}">Locate on Map</button>
      </div>
      ${siegeHtml}
      ${battleHtml}
      <div class="section-title">Commander</div>
      <select class="panel-select" data-change="army-general" data-army="${army.id}">
        ${characterOptions(army.general, c => !c.assignedArmy || c.assignedArmy === army.id)}
      </select>
    ` : `<p class="hint-line">This foreign host is beyond your command. Select one of your own hosts to issue orders.</p>`}
    <div class="section-title">Roster</div>
    <div>
      ${rosterKeys.length ? rosterKeys.map(type => {
        const u = UNITS[type]; const list = army.roster[type];
        const strength = list.reduce((n, c) => n + (c.strength ?? 1), 0);
        const men = Math.round(strength * u.count);
        return `<div class="roster-row">
          <div class="rr-icon">${unitGlyph(u)}</div>
          <div class="rr-main"><div class="rr-name">${esc(u.name)}</div><div class="rr-sub">${esc(u.role)} · ${list.length} co. · ${men} men</div></div>
          <div class="rr-count">${list.length}</div>
          ${own ? `<div class="rr-actions">
            <button class="mini-btn" title="Disband one company" data-action="disband" data-army="${army.id}" data-unit="${type}">−</button>
            <button class="mini-btn" title="Recruit one company (${u.cost}g, ${u.count} men)" data-action="recruit" data-army="${army.id}" data-unit="${type}">+</button>
          </div>` : ''}
        </div>`;
      }).join('') : `<p class="hint-line">Only a handful of stragglers remain.</p>`}
    </div>
    <div class="section-title">Company Details</div>
    ${rosterKeys.length ? rosterKeys.slice(0, 3).map(type => {
      const u = UNITS[type];
      return `<div class="card"><div class="c-top"><div><div class="c-name">${esc(u.name)}</div><div class="c-sub">${esc(u.desc)}</div></div></div>
        <div class="hint-line" style="margin-bottom:0">${u.abilities?.map(a => `<span class="tag">${esc(a)}</span>`).join('') || ''}</div></div>`;
    }).join('') : ''}
  `;
}

// ---------------------------------------------------------------------------
// Realm panel (settlements)
// ---------------------------------------------------------------------------
function renderRealmPanel() {
  const st = app.state;
  const sel = app.selected;
  const s = sel?.kind === 'settlement' ? st.settlements[sel.id] : null;
  if (!s) {
    const mine = settlementsOf(st, st.playerFaction).sort((a, b) => (b.capital ? 1 : 0) - (a.capital ? 1 : 0));
    return `<div class="section-title">Your Settlements</div>
      ${mine.map(x => {
        const fac = FACTIONS[x.faction];
        return `<div class="card clickable ${x.underSiege ? 'sel' : ''}" data-action="select-settlement" data-id="${x.id}">
          <div class="c-top"><div class="c-name">${esc(x.name)}</div><div class="c-right">${TYPE_LABEL[x.type] || x.type}</div></div>
          <div class="c-sub">${x.capital ? 'Capital · ' : ''}${esc(x.trait || fac.name)}</div>
          <div class="mini-grid" style="grid-template-columns:repeat(3,1fr)">
            <div class="stat"><div class="sv">${x.garrison}</div><div class="sl">Garrison</div></div>
            <div class="stat"><div class="sv">${Math.round(x.order)}%</div><div class="sl">Order</div></div>
            <div class="stat"><div class="sv">${x.fortLevel || x.fort || 0}</div><div class="sl">Fort</div></div>
          </div>
          ${x.underSiege ? `<div class="tag red" style="margin-top:6px">⚔ Under Siege</div>` : ''}
          ${x.construction ? `<div class="hint-line" style="margin-bottom:0">Building ${esc(BUILDINGS[x.construction.id]?.name || x.construction.id)} · ${x.construction.daysLeft}d</div>` : ''}
        </div>`;
      }).join('')}
      <p class="hint-line">Select a settlement on the map or in this list to govern it.</p>`;
  }
  const fac = FACTIONS[s.faction];
  const isOwn = s.faction === st.playerFaction;
  const season = getSeason(st.day);
  const tags = [TYPE_LABEL[s.type] || s.type, s.capital ? 'Capital' : null, s.underSiege ? { text: '⚔ Under Siege', cls: 'red' } : null, s.construction ? { text: `Building: ${BUILDINGS[s.construction.id]?.name || s.construction.id}`, cls: 'green' } : null];
  const rel = st.factions[st.playerFaction].relations[s.faction];
  const gov = s.governor ? st.characters[s.governor] : null;
  const orderCls = s.order < 35 ? 'red' : s.order < 60 ? '' : 'green';

  let ownAdmin = '';
  if (isOwn) {
    const taxBtns = Object.keys(TAX_LEVELS).map(k => `<button class="sm-btn ${s.tax === k ? 'order-active' : ''}" data-action="tax" data-settlement="${s.id}" data-level="${k}" title="${esc(TAX_LEVELS[k].desc)}">${TAX_LEVELS[k].name}</button>`).join('');
    const buildingIds = ['farm', 'barracks', 'market', 'smithy', 'mill', 'church', 'walls_upgrade'];
    const buildRows = buildingIds.map(id => {
      const b = BUILDINGS[id];
      if (!b) return '';
      const lvl = id === 'walls_upgrade' ? (s.fortLevel || 0) : (s.buildings[id] || 0);
      const max = id === 'walls_upgrade' ? 5 : b.max;
      const atMax = lvl >= max;
      const building = s.construction?.id === id;
      const busy = !!s.construction;
      return `<div class="build-row">
        <div class="br-main"><div class="br-name">${esc(b.name)}${pips(lvl, max)}</div><div class="br-desc">${esc(b.desc)}</div></div>
        <button class="sm-btn ${building ? 'good' : ''}" data-action="build" data-settlement="${s.id}" data-building="${id}" ${atMax || busy ? 'disabled' : ''}>${building ? `${s.construction.daysLeft}d` : atMax ? 'Max' : `${b.cost}g`}</button>
      </div>`;
    }).join('');
    ownAdmin = `
      <div class="section-title">Taxation</div>
      <div class="btn-row">${taxBtns}</div>
      <div class="hint-line">${esc(TAX_LEVELS[s.tax || 'normal'].desc)}</div>
      <div class="section-title">Governor</div>
      <select class="panel-select" data-change="settlement-governor" data-settlement="${s.id}">
        ${characterOptions(s.governor, c => (!c.assignedArmy || c.assignedArmy === '') && (!c.assignedSettlement || c.assignedSettlement === s.id))}
      </select>
      ${!gov ? `<div class="hint-line">No governor appointed. A skilled lord raises order and prosperity.</div>` : ''}
      <div class="section-title">Works &amp; Defences</div>
      ${s.construction ? `<div class="hint-line">Masons are at work on <b>${esc(BUILDINGS[s.construction.id]?.name || s.construction.id)}</b> — ${s.construction.daysLeft} day(s) remaining.</div>${bar(100 - (s.construction.daysLeft / Math.max(1, s.construction.total)) * 100)}` : ''}
      <div>${buildRows}</div>
      <div class="section-title">Garrison &amp; Order</div>
      <div class="btn-row">
        <button class="sm-btn" data-action="suppress" data-settlement="${s.id}">Restore Order · 120g</button>
      </div>
      ${s.order < 45 ? `<div class="hint-line">Unrest is simmering. {${s.unrestTimer || 0}d} of agitation — restore order before rebellion breaks out.</div>` : ''}
    `;
  } else {
    ownAdmin = `
      <div class="section-title">Foreign Holding</div>
      <div class="hint-line">${esc(fac.name)} · ${s.faction === st.playerFaction ? '' : (hasWar(st, st.playerFaction, s.faction) ? 'Your realm is at <b>war</b> with this power.' : 'Your realm is at peace with this power.')}</div>
      ${hasWar(st, st.playerFaction, s.faction) ? `<p class="hint-line">To take ${esc(s.name)}, select one of your hosts and right-click this settlement on the map to march upon it. Once invested, you may storm the walls from the Host panel.</p>` : ''}
    `;
  }

  return `
    ${panelHeader(fac, s.name, `${fac.name}${s.trait ? ' · ' + s.trait : ''}`, tags)}
    <div class="stat-grid">
      ${statBox(s.garrison, 'Garrison')}
      ${statBox(`${Math.round(s.order)}%`, 'Order')}
      ${statBox(`${Math.round(s.prosperity)}%`, 'Prosperity')}
      ${statBox(s.fortLevel ?? s.fort ?? 0, 'Fort Level')}
      ${statBox(`${s.lastIncome ?? 0}g`, 'Daily Income')}
      ${statBox(`${s.lastFood ?? 0}`, 'Daily Food')}
    </div>
    <div class="mini-grid" style="grid-template-columns:1fr 1fr">
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Public Order</div>${bar(s.order, orderCls)}</div>
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Prosperity</div>${bar(s.prosperity, 'blue')}</div>
    </div>
    ${s.underSiege ? `<div class="card" style="margin-top:10px;border-color:rgba(214,83,75,.5)"><div class="c-top"><div><div class="c-name">⚔ Under Siege</div><div class="c-sub">${esc(st.armies[s.underSiege.armyId]?.name || 'An enemy host')} · day ${s.underSiege.days} · investment ${Math.round(s.underSiege.progress)}%</div></div></div>${bar(s.underSiege.progress, 'red')}</div>` : ''}
    ${gov ? `<div class="hint-line">Governed by <b style="color:var(--gold-hi)">${esc(gov.name)}</b> · ${esc(gov.trait || '')}</div>` : ''}
    ${ownAdmin}
    <div class="section-title">Court &amp; Chronicle</div>
    <div class="hint-line">${esc(season.name)} · ${esc(fac.motto)} · ${esc(fac.leader)}</div>
  `;
}

// ---------------------------------------------------------------------------
// Court panel
// ---------------------------------------------------------------------------
function renderCourtPanel() {
  const st = app.state;
  const chars = Object.values(st.characters).filter(c => c.faction === st.playerFaction && c.alive !== false);
  const enemies = Object.values(st.characters).filter(c => c.faction && c.faction !== st.playerFaction && c.alive !== false);
  return `<div class="section-title">Your Court</div>
    ${chars.map(c => {
      let assign = 'Unassigned';
      if (c.assignedArmy && st.armies[c.assignedArmy]) assign = `Commands ${st.armies[c.assignedArmy].name}`;
      if (c.assignedSettlement && st.settlements[c.assignedSettlement]) assign = `Governs ${st.settlements[c.assignedSettlement].name}`;
      if (c.isPlayer) assign = `${st.factions[st.playerFaction].leader} · Commands ${st.armies[c.assignedArmy]?.name || 'the royal host'}`;
      return `<div class="card">
        <div class="c-top"><div><div class="c-name">${esc(c.name)}</div><div class="c-sub">${esc(c.bio || '')}</div></div></div>
        <div class="mini-grid" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><div class="sv">${c.skill}</div><div class="sl">Skill</div></div>
          <div class="stat"><div class="sv">${Math.round(c.loyalty ?? 70)}%</div><div class="sl">Loyalty</div></div>
          <div class="stat"><div class="sv" style="font-size:.82rem">${esc(c.trait || '—')}</div><div class="sl">Trait</div></div>
        </div>
        <div class="hint-line" style="margin-bottom:0">${esc(assign)}</div>
      </div>`;
    }).join('')}
    <div class="section-title">Rival Commanders</div>
    ${enemies.map(c => `<div class="faction-row">
      <div class="fr-swatch" style="background:linear-gradient(160deg, ${FACTIONS[c.faction]?.secondary || '#888'}, ${FACTIONS[c.faction]?.color || '#444'})">${sigil(FACTIONS[c.faction])}</div>
      <div class="fr-main"><div class="fr-name">${esc(c.name)}</div><div class="fr-rel">${esc(c.title || c.trait || '')} · ${esc(FACTIONS[c.faction]?.short || '')}${c.assignedSettlement && st.settlements[c.assignedSettlement] ? ' · holds ' + esc(st.settlements[c.assignedSettlement].name) : ''}</div></div>
    </div>`).join('')}`;
}

// ---------------------------------------------------------------------------
// Crown panel (diplomacy)
// ---------------------------------------------------------------------------
function renderCrownPanel() {
  const st = app.state;
  const me = st.factions[st.playerFaction];
  const others = FACTION_IDS.filter(id => id !== st.playerFaction && st.factions[id] && !st.factions[id].defeated);
  return `<div class="section-title">The Crown &amp; Foreign Powers</div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
      ${statBox(me.wars.length, 'Wars')}
      ${statBox(me.allies.length, 'Alliances')}
      ${statBox(me.trade.length, 'Trade Pacts')}
    </div>
    <div style="height:10px"></div>
    ${others.map(id => {
      const f = st.factions[id]; const fac = FACTIONS[id];
      const war = hasWar(st, st.playerFaction, id);
      const ally = me.allies.includes(id);
      const trade = me.trade.includes(id);
      const rel = Math.round(me.relations[id] ?? 50);
      const tags = [war ? { text: 'At War', cls: 'red' } : { text: 'At Peace', cls: 'green' }, ally ? { text: 'Alliance', cls: 'green' } : null, trade ? 'Trade Pact' : null];
      const canAlly = !war && !ally && rel >= 60;
      const canTrade = !war && !trade && rel >= 45;
      return `<div class="faction-row" style="align-items:flex-start">
        <div class="fr-swatch" style="background:linear-gradient(160deg, ${fac.secondary}, ${fac.color})">${sigil(fac)}</div>
        <div class="fr-main">
          <div class="fr-name">${esc(fac.name)}</div>
          <div class="fr-rel">${esc(fac.leader)} · Power ${factionPowerLabel(st, id)} · ${fmt(totalMen(st, id))} men · Relations ${rel}%</div>
          <div>${tags.map(t => typeof t === 'string' ? `<span class="tag">${t}</span>` : `<span class="tag ${t.cls}">${t.text}</span>`).join('')}</div>
          <div class="btn-row">
            ${war
              ? `<button class="sm-btn good" data-action="diplomacy" data-faction="${id}" data-op="peace">Sue for Peace</button>`
              : `<button class="sm-btn war" data-action="diplomacy" data-faction="${id}" data-op="war">Declare War</button>`}
            <button class="sm-btn" data-action="diplomacy" data-faction="${id}" data-op="alliance" ${canAlly ? '' : 'disabled'} title="${ally ? 'Already allied' : war ? 'Cannot ally while at war' : rel < 60 ? 'Requires 60+ relations' : ''}">${ally ? 'Allied' : 'Propose Alliance'}</button>
            <button class="sm-btn" data-action="diplomacy" data-faction="${id}" data-op="trade" ${canTrade ? '' : 'disabled'} title="${trade ? 'Trade pact active' : war ? 'Cannot trade while at war' : rel < 45 ? 'Requires 45+ relations' : ''}">${trade ? 'Trade Active' : 'Trade Pact'}</button>
          </div>
        </div>
      </div>`;
    }).join('')}
    <p class="hint-line">Envoys travel day by day; relations drift with war, trade and alliance. A peace signed today may not outlast the winter.</p>`;
}

// ---------------------------------------------------------------------------
// Chronicle panel
// ---------------------------------------------------------------------------
function renderChroniclePanel() {
  const st = app.state;
  const tags = { war: 'War', victory: 'Victory', economy: 'Economy', diplomacy: 'Diplomacy', realm: 'Realm', army: 'Army', warning: 'Warning', chronicle: 'Chronicle', peace: 'Peace', alliance: 'Alliance', season: 'Season' };
  return `<div class="section-title">The Chronicle</div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
      ${statBox(st.stats?.battlesWon || 0, 'Victories')}
      ${statBox(st.stats?.battlesLost || 0, 'Defeats')}
      ${statBox(st.stats?.castlesTaken || 0, 'Strongholds')}
    </div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);margin-top:6px">
      ${statBox(fmt(st.stats?.menLost || 0), 'Men Lost')}
      ${statBox(fmt(st.stats?.menSlain || 0), 'Foes Slain')}
      ${statBox(Math.round(meRenown(st)), 'Renown')}
    </div>
    <div class="section-title">Recent Events</div>
    <div class="log-list">
      ${(st.log || []).slice(0, 45).map(l => `<div class="log-item ${esc(l.kind || '')}">
        <div class="li-meta"><span>${esc(tags[l.kind] || l.kind || 'Chronicle')}</span><span>Day ${l.day} · ${esc(l.season || '')}</span></div>
        <div>${esc(l.text)}</div>
      </div>`).join('')}
    </div>`;
}
function meRenown(st) { return st.factions[st.playerFaction].renown || 0; }

// ---------------------------------------------------------------------------
// Panel actions
// ---------------------------------------------------------------------------
function panelResult(res) {
  if (!res) return;
  if (res.msg) toast(res.msg, res.ok === false ? 'bad' : '');
  else if (res.ok) toast('Done.');
  if (res.ok === false) audio.playSfx('uiDeny'); else audio.playSfx('uiClick');
  if (app.state) saveCampaign(app.state);
  renderCampaign();
}

function handlePanelClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn || btn.disabled) return;
  const st = app.state; if (!st) return;
  audio.init();
  const d = btn.dataset;
  switch (d.action) {
    case 'select-army': selectById('army', d.id); break;
    case 'select-settlement': selectById('settlement', d.id); break;
    case 'focus-army': {
      const a = st.armies[d.army];
      if (a && app.map) {
        app.map.panX = 0; app.map.panY = 0;
        const [sx, sy] = app.map.worldToScreen(a.x, a.y);
        app.map.panX += app.map.W / 2 - sx; app.map.panY += app.map.H / 2 - sy;
        app.map.clampPan(); app.map.invalidate();
        toast(`${a.name} is highlighted on the map.`);
      }
      break;
    }
    case 'recruit': panelResult(playerRecruit(st, d.army, d.unit, 1)); break;
    case 'disband': panelResult(playerDisband(st, d.army, d.unit)); break;
    case 'train': panelResult(playerTrain(st, d.army)); break;
    case 'invest': {
      const res = investSiege(st, d.army, d.settlement);
      panelResult(res);
      if (res.ok) showBanner(`${st.settlements[d.settlement]?.name || 'The castle'} is invested`);
      break;
    }
    case 'assault': confirmAssault(d.army, d.settlement); break;
    case 'negotiate': {
      const res = negotiateSurrender(st, d.army, d.settlement);
      panelResult(res);
      if (res.accepted) showBanner(`${st.settlements[d.settlement]?.name || 'The settlement'} surrenders!`);
      break;
    }
    case 'lift': {
      const res = liftSiege(st, d.army);
      panelResult(res);
      break;
    }
    case 'fieldbattle': confirmFieldBattle(d.army, d.enemy); break;
    case 'tax': panelResult(playerSetTax(st, d.settlement, d.level)); break;
    case 'build': panelResult(playerBuild(st, d.settlement, d.building)); break;
    case 'suppress': panelResult(playerSuppressUnrest(st, d.settlement)); break;
    case 'diplomacy': handleDiplomacy(d.faction, d.op); break;
    default: break;
  }
}

function handlePanelChange(e) {
  const sel = e.target.closest('[data-change]');
  if (!sel) return;
  const st = app.state; if (!st) return;
  const d = sel.dataset;
  if (d.change === 'army-general') panelResult(playerAppointGeneral(st, d.army, sel.value));
  else if (d.change === 'settlement-governor') panelResult(playerAppointGovernor(st, d.settlement, sel.value));
}

function handleDiplomacy(factionId, op) {
  const st = app.state;
  const me = st.playerFaction;
  const fac = FACTIONS[factionId];
  if (!fac || factionId === me) return;
  if (op === 'peace') {
    makePeace(st, me, factionId);
    toast(`A truce is signed with ${fac.short}.`, 'good');
    showBanner(`Peace with ${fac.short}`);
  } else if (op === 'war') {
    declareWar(st, me, factionId);
    toast(`War is declared upon ${fac.short}!`, 'bad');
    showBanner(`War with ${fac.short}`);
  } else if (op === 'alliance') {
    const rel = st.factions[me].relations[factionId] ?? 50;
    if (hasWar(st, me, factionId) || rel < 60) { toast(`${fac.short} refuses an alliance.`, 'bad'); audio.playSfx('uiDeny'); return; }
    makeAlliance(st, me, factionId);
    toast(`${fac.short} swears alliance with the crown!`, 'good');
    showBanner(`Alliance sealed with ${fac.short}`);
  } else if (op === 'trade') {
    const f = st.factions[me];
    const rel = f.relations[factionId] ?? 50;
    if (hasWar(st, me, factionId) || f.allies.includes(factionId) || rel < 45 || f.trade.includes(factionId)) { toast(`${fac.short} declines a trade pact.`, 'bad'); audio.playSfx('uiDeny'); return; }
    f.trade.push(factionId);
    const other = st.factions[factionId];
    if (other && !other.trade.includes(me)) other.trade.push(me);
    addLog(st, 'economy', `A trade pact is sealed with ${fac.name}. Merchant caravans take the road.`, 'economy');
    toast(`Trade pact sealed with ${fac.short}.`, 'good');
    showBanner(`Trade pact with ${fac.short}`);
  }
  saveCampaign(st);
  renderCampaign();
}

// ---------------------------------------------------------------------------
// Assault / field battle launch
// ---------------------------------------------------------------------------
function buildSiegeCfg(settlementId, attackerArmyId, playerSide) {
  const st = app.state;
  const s = st.settlements[settlementId];
  const army = st.armies[attackerArmyId];
  if (!s || !army) return null;
  const attackerFaction = army.faction;
  const defenderFaction = s.faction;
  const season = getSeason(st.day).id;
  const playerFac = attackerFaction === st.playerFaction ? attackerFaction : defenderFaction;
  const enemyFac = playerFac === attackerFaction ? defenderFaction : attackerFaction;
  const layout = Math.abs((s.seed || 1) + (s.fortLevel || 0)) % SIEGE_LAYOUTS.length;
  const enemyGen = playerFac === attackerFaction && s.governor ? st.characters[s.governor] : (army.general ? st.characters[army.general] : null);
  const playerGeneral = army.faction === st.playerFaction ? (army.general ? st.characters[army.general] : null) : null;
  const sizeScale = { small: 0.62, standard: 0.9, large: 1.2 }[st.settings.battleSize] || 0.9;
  const qual = st.settings.quality === 'auto' ? 'high' : st.settings.quality;
  return {
    type: playerSide === 'attacker' ? 'siege' : 'defense',
    side: playerSide,
    playerFaction: playerFac,
    enemyFaction: enemyFac,
    attackerFaction,
    defenderFaction,
    playerRoleLabel: playerSide === 'attacker' ? 'Attacker' : 'Defender',
    playerRoster: playerSide === 'attacker' ? deepClone(army.roster) : garrisonRoster(s),
    enemyRoster: playerSide === 'attacker' ? garrisonRoster(s) : deepClone(army.roster),
    attackerRoster: deepClone(army.roster),
    defenderRoster: garrisonRoster(s),
    layout, tiers: SIEGE_LAYOUTS[layout]?.tiers,
    season, weather: seasonWeather(season, (s.seed || 1) * 7 + st.day),
    quality: qual,
    countScale: sizeScale,
    fortLevel: s.fortLevel ?? s.fort ?? 2,
    timeLimit: playerSide === 'attacker' ? 480 : 480,
    targetName: s.name,
    settlementId: s.id,
    armyId: attackerArmyId,
    enemyGeneralId: enemyGen?.id || null,
    enemyGeneralName: enemyGen?.name || 'the garrison captain',
    playerName: playerSide === 'attacker'
      ? (playerGeneral?.name || FACTIONS[playerFac].leader)
      : (s.governor && st.characters[s.governor]?.faction === st.playerFaction ? st.characters[s.governor].name : FACTIONS[playerFac].leader),
    settings: { ...st.settings },
    playerTitle: playerSide === 'attacker' ? `Storming ${s.name}` : `Defence of ${s.name}`,
    enemyName: playerSide === 'attacker' ? FACTIONS[defenderFaction].name : (army.general && st.characters[army.general] ? st.characters[army.general].name : `${FACTIONS[attackerFaction].short} Host`),
  };
}

function deepClone(o) { return JSON.parse(JSON.stringify(o || {})); }

function garrisonRoster(s) {
  const fac = FACTIONS[s.faction] || FACTIONS.aldermere;
  const g = Math.max(40, s.garrison || 60);
  const fort = s.fortLevel ?? s.fort ?? 0;
  const scale = clamp(g / 110, 0.55, 1.7);
  const templates = {
    aldermere: ['spearmen', 'swordsmen', 'heavy_infantry', 'longbowmen', 'shieldbearers'],
    vaskoria: ['heavy_infantry', 'swordsmen', 'crossbowmen', 'spearmen', 'shieldbearers'],
    skarnheim: ['axemen', 'spearmen', 'archers', 'shieldbearers', 'light_cavalry'],
    solmara: ['spearmen', 'archers', 'swordsmen', 'mounted_archers', 'light_cavalry'],
    braewick: ['longbowmen', 'spearmen', 'shieldbearers', 'swordsmen', 'light_cavalry'],
    ostmark: ['crossbowmen', 'heavy_infantry', 'spearmen', 'swordsmen', 'shieldbearers'],
  };
  const list = templates[fac.id] || templates.aldermere;
  const counts = [
    Math.round((2 + fort * 0.35) * scale),
    Math.round((1.4 + fort * 0.22) * scale),
    Math.round((1.3 + fort * 0.18) * scale),
    Math.round((1.2 + fort * 0.25) * scale),
    Math.max(1, Math.round((1 + fort * 0.12) * scale)),
  ];
  const roster = {};
  list.forEach((type, i) => {
    const n = clamp(counts[i] || 1, 1, 5);
    roster[type] = Array.from({ length: n }, () => ({ type, strength: 1 }));
  });
  return roster;
}

function confirmAssault(armyId, settlementId) {
  const st = app.state;
  const s = st.settlements[settlementId]; const army = st.armies[armyId];
  if (!s || !army) return;
  const admin = army.faction === st.playerFaction;
  if (!admin) return;
  const attack = armyPower(army);
  const def = settlementDefense(s) * (s.underSiege ? Math.max(0.55, 1 - (s.underSiege.progress || 0) / 260) : 1);
  const odds = attack / Math.max(1, def);
  const verdict = odds > 1.6 ? 'The garrison is badly overmatched.' : odds > 1.05 ? 'The sides are closely matched.' : odds > 0.7 ? 'The defenders hold the advantage.' : 'The odds are grim.';
  const prog = Math.round(s.underSiege?.progress || 0);
  openModal(`
    <div class="m-kicker">War Council</div>
    <h2>Storm ${esc(s.name)}?</h2>
    <p class="m-text">${esc(army.name)} stands ready before the walls. Your engines have invested ${prog}% of the defences. Once the assault begins, there is no retreat but the grave or the rout.</p>
    <div class="m-grid">
      <div class="m-box"><h4>Your Host</h4><div class="m-list"><span>Men <b>${fmt(armyMen(army))}</b></span><span>Morale <b>${Math.round(army.morale)}%</b></span><span>Supply <b>${Math.round(army.supply)}%</b></span></div></div>
      <div class="m-box bad"><h4>The Defence</h4><div class="m-list"><span>Garrison <b>${s.garrison}</b></span><span>Fort Level <b>${s.fortLevel ?? s.fort ?? 0}</b></span><span>Order <b>${Math.round(s.order)}%</b></span></div></div>
    </div>
    <p class="hint-line">${esc(verdict)} ${prog >= 100 ? 'The walls are crumbling from the bombardment — a breach or broken gate will open the way.' : 'Until a breach or the gate is broken, your infantry must climb the ladders.'}</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Hold the Siege</button>
      <button class="gold-btn" id="confirm-assault">Sound the Assault</button>
    </div>
  `);
  $('#confirm-assault')?.addEventListener('click', () => {
    closeModal();
    const cfg = buildSiegeCfg(settlementId, armyId, 'attacker');
    if (cfg) startBattle(cfg);
  });
}

function buildFieldCfg(armyId, enemyId) {
  const st = app.state;
  const army = st.armies[armyId], enemy = st.armies[enemyId];
  if (!army || !enemy) return null;
  const season = getSeason(st.day).id;
  const layout = 0;
  const playerGeneral = army.general ? st.characters[army.general] : null;
  const enemyGeneral = enemy.general ? st.characters[enemy.general] : null;
  const sizeScale = { small: 0.62, standard: 0.9, large: 1.2 }[st.settings.battleSize] || 0.9;
  const qual = st.settings.quality === 'auto' ? 'high' : st.settings.quality;
  return {
    type: 'field', side: 'attacker',
    playerFaction: st.playerFaction, enemyFaction: enemy.faction,
    attackerFaction: army.faction, defenderFaction: enemy.faction,
    playerRoster: deepClone(army.roster), enemyRoster: deepClone(enemy.roster),
    layout, season, weather: seasonWeather(season, st.day * 3 + 1),
    quality: qual, countScale: sizeScale, fortLevel: 0, timeLimit: 420,
    targetName: enemy.name, armyId, enemyArmyId: enemyId,
    enemyGeneralId: enemyGeneral?.id || null, enemyGeneralName: enemyGeneral?.name || 'the enemy captain',
    playerName: playerGeneral?.name || FACTIONS[st.playerFaction].leader,
    settings: { ...st.settings },
    playerTitle: `Battle of ${enemy.name}`, enemyName: enemy.name,
  };
}

function confirmFieldBattle(armyId, enemyId) {
  const st = app.state;
  const army = st.armies[armyId], enemy = st.armies[enemyId];
  if (!army || !enemy) return;
  const aP = armyPower(army), eP = armyPower(enemy);
  const verdict = aP > eP * 1.3 ? 'Your host is clearly the stronger.' : aP > eP * 0.85 ? 'The contest is too close to call.' : 'The enemy host looks the stronger.';
  openModal(`
    <div class="m-kicker">Field of Honour</div>
    <h2>Give Battle to ${esc(enemy.name)}?</h2>
    <p class="m-text">The two hosts are within reach of one another. Once steel is drawn, there is no withdrawing in good order.</p>
    <div class="m-grid">
      <div class="m-box"><h4>Your Host</h4><div class="m-list"><span>Men <b>${fmt(armyMen(army))}</b></span><span>Morale <b>${Math.round(army.morale)}%</b></span><span>Commander <b>${esc(army.general && st.characters[army.general] ? st.characters[army.general].name : '—')}</b></span></div></div>
      <div class="m-box bad"><h4>${esc(FACTIONS[enemy.faction].short)}</h4><div class="m-list"><span>Men <b>${fmt(armyMen(enemy))}</b></span><span>Morale <b>${Math.round(enemy.morale)}%</b></span><span>Commander <b>${esc(enemy.general && st.characters[enemy.general] ? st.characters[enemy.general].name : '—')}</b></span></div></div>
    </div>
    <p class="hint-line">${esc(verdict)}</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Withdraw to Camp</button>
      <button class="gold-btn" id="confirm-field">Advance to Battle</button>
    </div>
  `);
  $('#confirm-field')?.addEventListener('click', () => {
    closeModal();
    const cfg = buildFieldCfg(armyId, enemyId);
    if (cfg) startBattle(cfg);
  });
}

// ---------------------------------------------------------------------------
// Ending the day & pending decisions
// ---------------------------------------------------------------------------
function endDay() {
  const st = app.state;
  if (!st || app.screen !== 'campaign' || app.battle) return;
  audio.init();
  const beforeArmies = Object.keys(st.armies).length;
  tickDay(st);
  ensureSettings(st);
  saveCampaign(st);
  renderCampaign();
  const season = getSeason(st.day);
  audio.playSfx('uiOpen');
  showBanner(`Day ${st.day} · ${season.name} ${seasonDay(st.day)}, ${yearOf(st.day)}`);
  const lastLog = st.log[0];
  if (lastLog && lastLog.day === st.day) toast(lastLog.text, lastLog.kind === 'victory' ? 'good' : lastLog.kind === 'warning' || lastLog.kind === 'war' ? 'bad' : '');
  if (Object.keys(st.armies).length < beforeArmies) toast('A host has been destroyed in the field.', 'bad');
  handlePendingDecision();
}

function handlePendingDecision() {
  const d = app.state?.pendingDecision;
  if (!d) return;
  if (d.type === 'prisoner') showPrisonerModal(d);
  else if (d.type === 'defense') showDefenseModal(d);
}

function showPrisonerModal(d) {
  const st = app.state;
  openModal(`
    <div class="m-kicker">Spoils of War</div>
    <h2>${esc(d.enemyGeneralName || 'The Enemy Captain')} in Chains</h2>
    <p class="m-text">${esc(d.text || 'The enemy commander has been taken alive. The army waits upon your judgement.')}</p>
    <div class="m-grid">
      <div class="m-box"><h4>Execute</h4><div class="m-list"><span>Renown <b>+3</b></span><span>Foreign relations <b>Worsen</b></span><span>The enemy captain <b>Dies</b></span></div></div>
      <div class="m-box"><h4>Imprison</h4><div class="m-list"><span>Renown <b>+5</b></span><span>Order <b>+6</b></span><span>Ransom and leverage <b>Yours</b></span></div></div>
    </div>
    <div class="m-actions">
      <button class="sm-btn war" id="prisoner-execute">Execute Before the Gates</button>
      <button class="gold-btn" id="prisoner-imprison">Cast into the Dungeon</button>
    </div>
  `);
  $('#prisoner-execute')?.addEventListener('click', () => {
    resolvePrisonerDecision(st, true); closeModal(); saveCampaign(st); renderCampaign();
    toast('The axe falls. The realm takes note.', 'bad'); showBanner('The enemy commander is executed');
  });
  $('#prisoner-imprison')?.addEventListener('click', () => {
    resolvePrisonerDecision(st, false); closeModal(); saveCampaign(st); renderCampaign();
    toast('The enemy commander is imprisoned. Order improves.', 'good'); showBanner('The enemy commander is imprisoned');
  });
}

function showDefenseModal(d) {
  const st = app.state;
  const s = st.settlements[d.settlementId];
  const army = st.armies[d.armyId];
  openModal(`
    <div class="m-kicker">Desperate Hour</div>
    <h2>${esc(d.title || 'The Walls Are Breached!')}</h2>
    <p class="m-text">${esc(d.text || 'The enemy has broken the outer defences and will storm the walls at dawn. Will you take command of the garrison?')}</p>
    <div class="m-grid">
      <div class="m-box"><h4>The Garrison</h4><div class="m-list"><span>Defenders <b>${s?.garrison || 0}</b></span><span>Fort Level <b>${s?.fortLevel ?? s?.fort ?? 0}</b></span><span>Order <b>${Math.round(s?.order || 0)}%</b></span></div></div>
      <div class="m-box bad"><h4>The Besiegers</h4><div class="m-list"><span>Host <b>${esc(army?.name || 'Enemy host')}</b></span><span>Men <b>${army ? fmt(armyMen(army)) : '—'}</b></span><span>Commander <b>${esc(army?.general && st.characters[army.general] ? st.characters[army.general].name : '—')}</b></span></div></div>
    </div>
    <p class="hint-line">Take command to fight the defence in real time. If you decline, the garrison will fight on alone and the outcome will be decided by the fortunes of war.</p>
    <div class="m-actions">
      <button class="ghost-btn" id="defense-decline">Let the Garrison Hold</button>
      <button class="gold-btn" id="defense-command">Take Command of the Walls</button>
    </div>
  `, { dismissible: false });
  $('#defense-decline')?.addEventListener('click', () => {
    closeModal();
    const won = resolveDefenseDecline(st);
    saveCampaign(st); renderCampaign();
    toast(won ? 'The garrison holds the walls!' : 'The castle has fallen.', won ? 'good' : 'bad');
    showBanner(won ? 'The siege is broken!' : 'The castle is lost!');
  });
  $('#defense-command')?.addEventListener('click', () => {
    closeModal();
    if (!army || !s) { handlePendingDecision(); return; }
    const cfg = buildSiegeCfg(d.settlementId, d.armyId, 'defender');
    // Keep the pending decision until the battle resolves
    if (cfg) startBattle(cfg);
  });
}

// ---------------------------------------------------------------------------
// Battle lifecycle
// ---------------------------------------------------------------------------
const WEATHER_LABEL = { clear: 'Clear Skies', overcast: 'Overcast', fog: 'Fog', rain: 'Rain', snow: 'Snow' };
const fmtTime = (t) => { const s = Math.max(0, Math.ceil(t)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

function addBattleFeed(text, kind = '') {
  if (!text) return;
  const div = document.createElement('div');
  div.className = `feed-item ${kind || ''}`;
  div.textContent = text;
  el.battleFeed.appendChild(div);
  while (el.battleFeed.children.length > 7) el.battleFeed.firstChild.remove();
  setTimeout(() => { div.classList.add('fade'); setTimeout(() => div.remove(), 850); }, 6200);
}

function startBattle(cfg) {
  const st = app.state;
  if (!st || app.battle || !cfg) return;
  app.battleCfg = cfg;
  if (cfg.side === 'defender' && st.pendingDecision?.type === 'defense') st.pendingDecision = null;
  saveCampaign(st);
  closeModal();
  app.battleResult = null;
  app.battleReturning = false;
  app.lastHudKey = '';
  app._hudCache = {};
  app.hudMax = { player: 1, enemy: 1 };
  app.battleStartedAt = performance.now();

  el.battleResult.classList.add('hidden');
  el.battleResult.innerHTML = '';
  el.battleFeed.innerHTML = '';
  el.battleCards.innerHTML = '';
  el.battleGoal.innerHTML = '';
  el.battle.querySelector('.pause-overlay')?.remove();
  clearTimeout(app._loadingHideT);
  el.battleLoading.classList.remove('gone');
  el.battleLoading.style.display = '';
  $('#battle-loading-text').textContent = 'Raising the banners…';
  el.battleName.textContent = cfg.playerTitle || cfg.targetName || 'Battle';
  const season = getSeason(st.day);
  el.battleSub.textContent = `${FACTIONS[cfg.playerFaction]?.name || ''} vs ${FACTIONS[cfg.enemyFaction]?.short || 'the enemy'} · ${season.name} · ${WEATHER_LABEL[cfg.weather] || 'Clear Skies'}`;
  el.battleTimer.textContent = fmtTime(cfg.timeLimit || 480);
  el.allyBar.style.width = '50%'; el.enemyBar.style.width = '50%';
  el.allyLabel.textContent = 'Your Host'; el.enemyLabel.textContent = cfg.enemyName || 'Enemy';
  el.battleCam.textContent = 'Commander View';
  el.battleCam.classList.remove('active');
  el.avName.textContent = cfg.playerName || FACTIONS[cfg.playerFaction]?.leader || 'Commander';
  el.avHp.style.width = '100%';
  el.avHint.innerHTML = 'Press <b>C</b> for Hero View · WASD move · Space / Click strike';
  const audioBtn = $('#btn-audio'); if (audioBtn) audioBtn.style.display = 'none';

  showScreen('battle');
  audio.init();

  const callbacks = {
    onMessage: (text, kind) => addBattleFeed(text, kind),
    onHud: (hud) => updateBattleHud(hud),
    onPauseRequest: () => {
      if (el.modal.firstChild) { closeModal(); return; }
      toggleBattlePause();
    },
    onEnd: (result) => onBattleEnd(result),
  };

  setTimeout(() => {
    if (!app.battleCfg || app.screen !== 'battle') return;
    try {
      const battle = new Battle(el.battle, cfg, callbacks);
      app.battle = battle;
      battle.init();
      battle.start();
      requestAnimationFrame(() => {
        setTimeout(() => {
          hideBattleLoadingSoon();
          if (battle.emitHud) battle.emitHud(true);
        }, 220);
      });
    } catch (err) {
      console.error('Battle failed to start', err);
      $('#battle-loading-text').textContent = 'The field could not be prepared — returning to the war table…';
      setTimeout(() => {
        app.battle = null;
        hideBattleLoadingSoon();
        audio.stopAmbience();
        audio.setMusicMode('campaign');
        showScreen('campaign');
        renderCampaign();
        toast('The battlefield could not be rendered. Returned to the campaign.', 'bad');
      }, 1500);
    }
  }, 90);
}

function hudKey(hud) {
  return [
    Math.round(hud.timeLeft), hud.cards.map(c => `${c.count}${c.selected ? 's' : ''}${c.routed ? 'r' : ''}${c.dead ? 'd' : ''}${c.mode[0]}${c.wall ? 'w' : ''}${Math.round(c.morale / 8)}`).join(','),
  ].join('|');
}

function unitCardState(c) {
  if (c.dead) return 'Destroyed';
  if (c.routed) return 'Routing!';
  if (c.wall) return 'On the Walls';
  if (c.mode === 'charge') return 'Charging';
  if (c.mode === 'assault') return 'Storming';
  if (c.mode === 'advance') return 'Advancing';
  if (c.mode === 'hold') return 'Holding';
  return c.mode;
}

function updateBattleHud(hud) {
  if (!app.battleCfg) return;
  const cache = app._hudCache || (app._hudCache = {});
  const setText = (key, el, val) => { if (cache[key] !== val) { cache[key] = val; el.textContent = val; } };
  const setStyle = (key, el, prop, val) => { if (cache[key] !== val) { cache[key] = val; el.style[prop] = val; } };
  setText('timer', el.battleTimer, fmtTime(hud.timeLeft));
  app.hudMax.player = Math.max(app.hudMax.player, hud.playerMen);
  app.hudMax.enemy = Math.max(app.hudMax.enemy, hud.enemyMen);
  const maxTotal = Math.max(1, app.hudMax.player + app.hudMax.enemy);
  setStyle('allyW', el.allyBar, 'width', `${((hud.playerMen / maxTotal) * 100).toFixed(1)}%`);
  setStyle('enemyW', el.enemyBar, 'width', `${((hud.enemyMen / maxTotal) * 100).toFixed(1)}%`);
  setText('allyL', el.allyLabel, `Your Host · ${fmt(hud.playerMen)}`);
  setText('enemyL', el.enemyLabel, `${app.battleCfg.enemyName || 'Enemy'} · ${fmt(hud.enemyMen)}`);
  setText('avName', el.avName, hud.ko ? `${hud.avatarName || 'Commander'} — Down!` : (hud.avatarName || 'Commander'));
  setStyle('avHp', el.avHp, 'width', `${Math.round(clamp(hud.avatarHp, 0, 100))}%`);
  const isHero = hud.camMode === 'hero';
  setText('cam', el.battleCam, isHero ? 'Hero View' : 'Commander View');
  if (cache.isHero !== isHero) {
    cache.isHero = isHero;
    el.battleCam.classList.toggle('active', isHero);
    el.avHint.innerHTML = isHero
      ? `<b>Hero View</b> · WASD move · Shift gallop · Space / Click strike · <b>C</b> return`
      : `Press <b>C</b> for Hero View · WASD move · Space / Click strike`;
  }
  const key = hudKey(hud);
  if (key !== app.lastHudKey) {
    app.lastHudKey = key;
    el.battleCards.innerHTML = (hud.cards || []).map(c => `
      <div class="unit-card ${c.selected ? 'sel' : ''} ${c.dead ? 'dead' : ''} ${c.routed ? 'rout' : ''}" data-index="${c.index}" title="${esc(c.name)} · ${c.count} men">
        <span class="uc-key">${c.index + 1}</span>
        <span class="uc-role">${ROLE_ICON[c.cls] || '⚔'}</span>
        <div class="uc-icon">${c.icon || '⚔'}</div>
        <div class="uc-name">${esc(c.name)}</div>
        <div class="uc-count">${c.count}</div>
        <div class="uc-morale"><i style="width:${clamp(c.morale, 0, 100)}%;background:${c.morale < 30 ? '#d6534b' : c.morale < 55 ? '#d9b25c' : '#7fc27f'}"></i></div>
        <div class="uc-state">${unitCardState(c)}</div>
        <span class="uc-hpbar" style="width:${clamp((c.hpFrac || 0) * 100, 0, 100)}%"></span>
      </div>`).join('');
  }
  if (el.battleGoal.childElementCount === 0) {
    const b = app.battle;
    const obj = b?.objectiveText ? b.objectiveText() : (app.battleCfg.playerTitle || 'Win the battle.');
    el.battleGoal.innerHTML = `<b>Objective</b>${esc(obj)}`;
  }
}

function hideBattleLoadingSoon(force = false) {
  clearTimeout(app._loadingHideT);
  const box = el.battleLoading;
  box.classList.add('gone');
  box.style.display = '';
  if (force) { box.style.display = 'none'; return; }
  app._loadingHideT = setTimeout(() => { if (!el.battleCfg) box.style.display = 'none'; }, 520);
}

function toggleBattlePause() {
  const b = app.battle;
  if (!b || b.finished) return;
  b.pauseOverlayOn = !b.pauseOverlayOn;
  b.paused = b.pauseOverlayOn || !!b.modalPaused;
  el.battle.querySelector('.pause-overlay')?.remove();
  if (b.pauseOverlayOn) {
    const div = document.createElement('div');
    div.className = 'pause-overlay';
    div.innerHTML = `
      <div class="pause-box">
        <h2>Paused</h2>
        <div class="btn-row">
          <button class="gold-btn" data-pause="resume">Resume Battle</button>
          <button class="ghost-btn" data-pause="settings">Settings</button>
          <button class="ghost-btn" data-pause="help">Controls</button>
          <button class="ghost-btn danger" data-pause="retreat">Withdraw</button>
        </div>
      </div>`;
    el.battle.appendChild(div);
    div.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pause]'); if (!btn) return;
      const act = btn.dataset.pause;
      if (act === 'resume') toggleBattlePause();
      else if (act === 'settings') openSettingsModal(true);
      else if (act === 'help') openHelpModal(true);
      else if (act === 'retreat') confirmWithdraw();
    });
  }
}

function confirmWithdraw() {
  openModal(`
    <div class="m-kicker">Sound the Retreat</div>
    <h2>Withdraw from the Field?</h2>
    <p class="m-text">Your host will quit the field and the day will be accounted a defeat. The enemy will hold the ground.</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Keep Fighting</button>
      <button class="gold-btn" id="confirm-withdraw" style="background:linear-gradient(180deg,#e07a70,#9c2f2b);border-color:#f0b0aa;color:#fff">Withdraw</button>
    </div>
  `);
  $('#confirm-withdraw')?.addEventListener('click', () => {
    closeModal();
    const b = app.battle;
    if (!b) return;
    if (b.pauseOverlayOn) { b.pauseOverlayOn = false; el.battle.querySelector('.pause-overlay')?.remove(); }
    b.paused = false;
    b.withdraw();
  });
}

function onBattleEnd(result) {
  const b = app.battle;
  if (b) { b.pauseOverlayOn = false; b.paused = true; }
  el.battle.querySelector('.pause-overlay')?.remove();
  app.battleResult = result;
  const cfg = app.battleCfg || {};
  const box = document.createElement('div');
  box.className = `result-box ${result.victory ? '' : 'defeat'}`;
  const kicker = result.victory ? 'Victory' : 'Defeat';
  const heading = result.victory ? (cfg.side === 'defender' ? 'The Walls Hold!' : 'The Day Is Won') : (cfg.side === 'defender' ? 'The Castle Is Lost' : 'The Day Is Lost');
  const text = result.reason || (result.victory ? 'The enemy breaks and scatters.' : 'Your banners fall back from the field.');
  box.innerHTML = `
    <div class="result-kicker">${kicker} · ${esc(cfg.targetName || 'Battle')}</div>
    <h1>${heading}</h1>
    <div class="result-text">${esc(text)}</div>
    <div class="result-stats">
      <div class="rs"><b>${fmt(result.losses || 0)}</b><span>Men Lost</span></div>
      <div class="rs"><b>${fmt(result.enemyLosses || 0)}</b><span>Enemy Losses</span></div>
      <div class="rs"><b>${fmt(result.alliesSurvived || 0)}</b><span>Survivors</span></div>
      <div class="rs"><b>${fmt(result.heroKills || 0)}</b><span>Hero Slays</span></div>
    </div>
    <div class="m-actions" style="justify-content:center">
      <button class="gold-btn" id="result-continue">${result.victory ? 'Claim the Victory' : 'Return to the War Table'}</button>
    </div>`;
  el.battleResult.innerHTML = '';
  el.battleResult.appendChild(box);
  el.battleResult.classList.remove('hidden');
  hideBattleLoadingSoon();
  $('#result-continue')?.addEventListener('click', () => finishBattle(result));
}

function weakenFieldEnemy(enemyId) {
  const st = app.state;
  const enemy = st.armies[enemyId];
  if (!enemy) return;
  for (const [type, list] of Object.entries(enemy.roster)) {
    for (const c of list) c.strength *= 0.48;
    enemy.roster[type] = list.filter(c => c.strength > 0.06);
    if (!enemy.roster[type].length) delete enemy.roster[type];
  }
  enemy.morale = Math.max(20, (enemy.morale || 80) - 24);
  if (armyMen(enemy) < 12) {
    if (enemy.general && st.characters[enemy.general]) st.characters[enemy.general].assignedArmy = null;
    const name = enemy.name;
    delete st.armies[enemyId];
    addLog(st, 'victory', `${name} is broken and scattered upon the field.`, 'war');
  } else {
    enemy.stance = 'camp'; enemy.camped = true; enemy.path = []; enemy.besieging = null;
    enemy.x = Math.min(1160, enemy.x + 46); enemy.y = Math.min(760, enemy.y + 20);
    addLog(st, 'victory', `${enemy.name} retreats in disorder after the defeat.`, 'war');
  }
}

function finishBattle(result) {
  if (app.battleReturning) return;
  app.battleReturning = true;
  const st = app.state; const cfg = app.battleCfg;
  if (!st || !cfg) return;
  applyBattleResult(st, cfg, result);
  if (cfg.type === 'field' && result.victory && cfg.enemyArmyId) weakenFieldEnemy(cfg.enemyArmyId);
  if (cfg.type !== 'field' && result.victory) {
    addLog(st, 'victory', result.reason || (cfg.side === 'defender' ? 'The siege is broken.' : 'The stronghold is taken.'), 'war');
  }
  updateObjectives(st);
  ensureSettings(st);
  saveCampaign(st);

  const oldBattle = app.battle;
  app.battle = null;
  try { oldBattle?.dispose?.(); } catch (err) { console.warn(err); }
  const audioBtn = $('#btn-audio'); if (audioBtn) audioBtn.style.display = '';
  el.battleResult.classList.add('hidden');
  el.battleResult.innerHTML = '';
  el.battleFeed.innerHTML = '';
  clearTimeout(app._loadingHideT);
  el.battleLoading.style.display = 'none';
  el.battle.querySelector('.pause-overlay')?.remove();
  app.battleCfg = null;
  app.battleResult = null;
  app.selected = null;
  app.tab = cfg.settlementId && result.victory ? 'realm' : 'host';
  audio.stopAmbience();
  audio.setMusicMode('campaign');
  audio.startAmbience('campaign');
  showScreen('campaign');
  app.map?.setState(st);
  app.map?.invalidate();
  app.map?.resize();
  renderCampaign();
  showBanner(result.reason || (result.victory ? 'Victory!' : 'Defeat'));
  toast(result.victory ? 'The day is yours! The chronicle records a famous victory.' : 'Your host falls back to regroup.', result.victory ? 'good' : 'bad');
  setTimeout(() => { app.battleReturning = false; }, 300);
  handlePendingDecision();
}

// ---------------------------------------------------------------------------
// Campaign UI event wiring
// ---------------------------------------------------------------------------
function initGlobalEvents() {
  // Title is rebuilt dynamically; title handlers are bound in renderTitle.
  el.tabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]'); if (!btn) return;
    app.tab = btn.dataset.tab; audio.playSfx('uiClick'); renderPanel();
  });
  el.panel.addEventListener('click', handlePanelClick);
  el.panel.addEventListener('change', handlePanelChange);
  $('#btn-endday').addEventListener('click', endDay);
  $('#map-zoom-in').addEventListener('click', () => { app.map?.zoomBy(1.22); audio.playSfx('uiClick'); });
  $('#map-zoom-out').addEventListener('click', () => { app.map?.zoomBy(1 / 1.22); audio.playSfx('uiClick'); });
  $('#map-center').addEventListener('click', () => { app.map?.resetView(); audio.playSfx('uiClick'); });
  $('#btn-audio').addEventListener('click', () => {
    const st = app.state; if (!st) return;
    st.settings.muted = !st.settings.muted;
    applyAudioSettings(); saveCampaign(st);
    toast(st.settings.muted ? 'Sound muted.' : 'Sound restored.');
    renderTop();
    const b = $('#btn-audio'); if (b) b.classList.toggle('off', st.settings.muted);
  });
  $('#btn-menu').addEventListener('click', openCampaignMenu);

  // Battle HUD controls
  el.battleCards.addEventListener('click', (e) => {
    const card = e.target.closest('.unit-card'); if (!card || !app.battle) return;
    const b = app.battle; const idx = Number(card.dataset.index);
    b.selectCompany(b.companies.player[idx], e.shiftKey);
  });
  $$('#battle-orders .order-btn').forEach(btn => btn.addEventListener('click', () => { app.battle?.cmd(btn.dataset.order); }));
  el.battleCam.addEventListener('click', () => { app.battle?.toggleCamera(); });
  $('#b-help').addEventListener('click', () => { if (app.battle && !app.battle.finished) openHelpModal(true); });
  $('#b-retreat').addEventListener('click', () => { if (app.battle && !app.battle.finished) confirmWithdraw(); });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && el.modal.firstChild) { e.preventDefault(); e.stopPropagation(); closeModal(); return; }
    if (app.screen === 'campaign' && app.state && !el.modal.firstChild) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); endDay(); }
    }
  });
  window.addEventListener('resize', () => {
    if (app.screen === 'campaign') app.map?.resize();
  });
}

function openCampaignMenu() {
  openModal(`
    <div class="m-kicker">${esc(FACTIONS[app.state.playerFaction].short)} War Table</div>
    <h2>Campaign Menu</h2>
    <p class="m-text">Day ${app.state.day} · ${esc(getSeason(app.state.day).name)} ${yearOf(app.state.day)}. Your progress is saved automatically, but you may also commit it to the chronicle now.</p>
    <div class="btn-row" style="flex-direction:column;align-items:stretch">
      <button class="gold-btn" data-modal-close>Return to the Realm</button>
      <button class="ghost-btn" id="menu-save" style="padding:.7rem">Save Campaign</button>
      <button class="ghost-btn" id="menu-settings" style="padding:.7rem">Settings</button>
      <button class="ghost-btn" id="menu-help" style="padding:.7rem">Field Manual</button>
      <button class="ghost-btn" id="menu-title" style="padding:.7rem">Return to Title</button>
    </div>
  `);
  $('#menu-save')?.addEventListener('click', () => {
    if (saveCampaign(app.state)) toast('Campaign saved.', 'good'); else toast('The save could not be written.', 'bad');
  });
  $('#menu-settings')?.addEventListener('click', () => openSettingsModal());
  $('#menu-help')?.addEventListener('click', () => openHelpModal(false));
  $('#menu-title')?.addEventListener('click', () => {
    saveCampaign(app.state);
    closeModal();
    audio.stopAmbience();
    audio.setMusicMode('menu');
    app.selected = null;
    el.battleFeed.innerHTML = '';
    renderTitle();
    showScreen('title');
  });
}

// ---------------------------------------------------------------------------
// Main loop / boot
// ---------------------------------------------------------------------------
let lastFrame = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.06, (now - lastFrame) / 1000);
  lastFrame = now;
  if (app.screen === 'campaign' && app.map && app.state) app.map.draw(now / 1000, dt);
}

function boot() {
  ensureSettingsless();
  app.uiSettings = defaultSettings();
  initGlobalEvents();
  renderTitle();
  showScreen('title');
  audio.setMusicMode('menu');
  requestAnimationFrame(frame);

  window.__MEDIEVAL = app;
  window.__MEDIEVAL_DEBUG = { startBattle, endDay, selectById, get cfg() { return app.battleCfg; } };
}

function ensureSettingsless() {
  if (!hasSave()) { /* nothing to do */ }
  // Remove any corrupted save gracefully
  try {
    const saved = loadCampaign();
    if (saved) ensureSettings(saved);
  } catch (err) { console.warn('Save inspection failed', err); }
}

boot();
