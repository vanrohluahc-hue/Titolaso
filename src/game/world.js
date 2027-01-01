// ---------------------------------------------------------------------------
// Living campaign simulation: kingdoms, settlements, armies, diplomacy & war.
// ---------------------------------------------------------------------------
import {
  FACTIONS, FACTION_IDS, UNITS, SETTLEMENT_TEMPLATES, ROAD_LINKS, BUILDINGS, TAX_LEVELS,
  CHARACTER_NAMES, ENEMY_GENERALS, getSeason, yearOf,
} from './data.js';

export const PLAYER_FACTION = 'aldermere';
const SAVE_KEY = 'medieval-conquest-save-v1';

const clone = (o) => JSON.parse(JSON.stringify(o));

export function rngFrom(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

function company(type) { return { type, strength: 1 }; }

export function armyCompanies(army, type) {
  return (army.roster[type] || []);
}

export function rosterCounts(army) {
  const out = {};
  for (const [type, list] of Object.entries(army.roster)) {
    const alive = list.reduce((a, c) => a + (c.strength || 0), 0);
    if (alive > 0.02) out[type] = alive;
  }
  return out;
}

export function armyMen(army) {
  let n = 0;
  for (const [type, list] of Object.entries(army.roster)) {
    const u = UNITS[type]; if (!u) continue;
    for (const c of list) n += Math.round((c.strength || 0) * u.count);
  }
  return n;
}

export function armyPower(army) {
  let power = 0;
  for (const [type, list] of Object.entries(army.roster)) {
    const u = UNITS[type]; if (!u) continue;
    for (const c of list) power += (c.strength || 0) * (u.cost + u.attack * 2.5 + u.defense * 2.5);
  }
  const moraleFactor = 0.55 + (army.supply ?? 100) / 220 + (army.morale ?? 80) / 400;
  return power * moraleFactor;
}

export function armySpeed(army) {
  let speed = 99;
  for (const [type, list] of Object.entries(army.roster)) {
    const u = UNITS[type]; if (!u) continue;
    for (const c of list) if ((c.strength || 0) > 0.05) speed = Math.min(speed, u.speed);
  }
  if (speed > 50) speed = 4;
  return 4.5 + speed * 1.1; // world units per day
}

export function settlementDefense(s) {
  const fort = s.fortLevel ?? s.fort ?? 0;
  const garrison = s.garrison || 0;
  return garrison * 4.2 + fort * 55 + (s.wallBonus || 0) * 18 + 20;
}

export function settlementIncome(s) {
  const b = s.buildings || {};
  const market = b.market || 0;
  const tax = TAX_LEVELS[s.tax || 'normal'] || TAX_LEVELS.normal;
  const orderFactor = s.order < 30 ? 0.55 : s.order < 50 ? 0.8 : 1;
  const base = s.pop * 0.00235 * (0.55 + (s.prosperity || 50) / 110);
  return Math.round(base * (1 + market * 0.18) * tax.income * orderFactor * 10) / 10;
}

export function settlementFood(s) {
  const b = s.buildings || {};
  const farm = b.farm || 0;
  const base = { village: 9, town: 6, city: 3, castle: 3, fortress: 2, abbey: 4 }[s.type] || 2;
  return Math.round((base * (1 + farm * 0.18) - (s.garrison || 0) * 0.018) * 10) / 10;
}

export function settlementLevies(s) {
  return Math.round((s.pop || 0) / 28 + (s.garrison || 0) * 1.4);
}

export function makeRoster(entries) {
  const r = {};
  for (const [type, n] of Object.entries(entries)) r[type] = Array.from({ length: n }, () => company(type));
  return r;
}

const FACTION_ARMY_TEMPLATES = {
  aldermere: { heavy_infantry: 2, shieldbearers: 2, longbowmen: 2, spearmen: 1, light_cavalry: 1 },
  vaskoria: { heavy_infantry: 3, swordsmen: 2, crossbowmen: 2, spearmen: 2, heavy_cavalry: 2 },
  skarnheim: { axemen: 3, spearmen: 2, archers: 2, light_cavalry: 1, shieldbearers: 1 },
  solmara: { spearmen: 2, archers: 2, mounted_archers: 2, light_cavalry: 2, swordsmen: 1 },
  braewick: { longbowmen: 3, spearmen: 2, shieldbearers: 2, light_cavalry: 1 },
  ostmark: { crossbowmen: 3, heavy_infantry: 2, spearmen: 2, light_cavalry: 1, swordsmen: 1 },
};

export function createCampaign(seed = 1287) {
  const factions = {};
  for (const id of FACTION_IDS) {
    const f = clone(FACTIONS[id]);
    f.gold = id === 'aldermere' ? 1480 : 1100 + ((seed * 7 + id.length * 53) % 500);
    f.food = id === 'aldermere' ? 860 : 700 + ((seed * 3 + id.length * 31) % 350);
    f.renown = id === 'aldermere' ? 38 : 30 + ((seed + id.length * 11) % 35);
    f.relations = {};
    f.wars = [];
    f.allies = [];
    f.trade = [];
    f.aiTimer = 4 + (id.length % 5);
    f.diploTimer = 12 + (id.length % 9);
    f.defeated = false;
    factions[id] = f;
  }
  // Initial diplomacy
  const setRel = (a, b, v) => { factions[a].relations[b] = v; factions[b].relations[a] = v; };
  for (const a of FACTION_IDS) for (const b of FACTION_IDS) if (a !== b) factions[a].relations[b] = 50;
  setRel('aldermere', 'vaskoria', 8);
  setRel('aldermere', 'braewick', 86);
  setRel('aldermere', 'skarnheim', 62);
  setRel('aldermere', 'solmara', 46);
  setRel('aldermere', 'ostmark', 58);
  setRel('vaskoria', 'braewick', 12);
  setRel('vaskoria', 'solmara', 74);
  setRel('vaskoria', 'ostmark', 38);
  setRel('vaskoria', 'skarnheim', 28);
  setRel('skarnheim', 'ostmark', 72);
  setRel('braewick', 'skarnheim', 55);
  setRel('braewick', 'solmara', 45);
  setRel('solmara', 'ostmark', 40);

  const declareWar = (a, b) => {
    if (!factions[a].wars.includes(b)) factions[a].wars.push(b);
    if (!factions[b].wars.includes(a)) factions[b].wars.push(a);
    factions[a].allies = factions[a].allies.filter(x => x !== b);
    factions[b].allies = factions[b].allies.filter(x => x !== a);
    factions[a].trade = factions[a].trade.filter(x => x !== b);
    factions[b].trade = factions[b].trade.filter(x => x !== a);
    factions[a].relations[b] = Math.min(factions[a].relations[b] ?? 50, 5);
    factions[b].relations[a] = Math.min(factions[b].relations[a] ?? 50, 5);
  };
  const makeAlliance = (a, b) => {
    if (!factions[a].allies.includes(b)) factions[a].allies.push(b);
    if (!factions[b].allies.includes(a)) factions[b].allies.push(a);
    factions[a].relations[b] = Math.max(factions[a].relations[b] ?? 50, 76);
    factions[b].relations[a] = Math.max(factions[b].relations[a] ?? 50, 76);
  };
  const makeTrade = (a, b) => {
    if (!factions[a].trade.includes(b)) factions[a].trade.push(b);
    if (!factions[b].trade.includes(a)) factions[b].trade.push(a);
  };
  declareWar('aldermere', 'vaskoria');
  declareWar('braewick', 'vaskoria');
  makeAlliance('aldermere', 'braewick');
  makeAlliance('vaskoria', 'solmara');
  makeAlliance('skarnheim', 'ostmark');
  makeTrade('aldermere', 'skarnheim');
  makeTrade('aldermere', 'ostmark');
  makeTrade('solmara', 'ostmark');
  makeTrade('skarnheim', 'braewick');

  const settlements = {};
  for (const t of SETTLEMENT_TEMPLATES) {
    const s = clone(t);
    s.fortLevel = s.fort || 0;
    s.maxFort = Math.min(5, Math.max(2, (s.fort || 0) + 2));
    s.buildings = { farm: 0, barracks: 1, market: s.type === 'city' || s.type === 'town' ? 1 : 0, smithy: 0, mill: 0, church: 0 };
    if (s.type === 'castle' || s.type === 'fortress') s.buildings.barracks = 2;
    s.maxGarrison = 100 + (s.fortLevel || 0) * 45 + s.buildings.barracks * 20;
    s.construction = null;
    s.tax = 'normal';
    s.governor = null;
    s.underSiege = null;
    s.unrestTimer = 0;
    s.justConquered = 0;
    s.lastIncome = settlementIncome(s);
    s.lastFood = settlementFood(s);
    settlements[s.id] = s;
  }

  const characters = {};
  CHARACTER_NAMES.slice(0, 8).forEach(([name, bio], i) => {
    const id = 'hero' + i;
    characters[id] = {
      id, name, bio, faction: PLAYER_FACTION, skill: 4 + ((seed + i * 3) % 5),
      loyalty: 68 + ((seed + i * 7) % 28), trait: ['Tactician', 'Cavalry Leader', 'Siege Master', 'Steward', 'Steadfast', 'Rallying Banner', 'Quartermaster', 'Diplomat'][i % 8],
      assignedSettlement: null, assignedArmy: null, alive: true, isPlayer: i === 0,
    };
  });
  // The player's first hero commands the field host.
  characters.hero0.assignedArmy = 'lionhost';
  for (const g of ENEMY_GENERALS) {
    characters[g.id] = { ...g, faction: null, assignedSettlement: null, assignedArmy: null, alive: true, bio: g.title };
  }
  characters.otto.faction = 'vaskoria'; characters.otto.assignedSettlement = 'greywater';
  characters.lothar.faction = 'vaskoria'; characters.lothar.assignedArmy = 'ironlegion';
  characters.gerhardt.faction = 'vaskoria'; characters.gerhardt.assignedArmy = 'secondhost';
  characters.ulfrik.faction = 'skarnheim'; characters.ulfrik.assignedArmy = 'skarnishield';
  characters.zahir.faction = 'solmara'; characters.zahir.assignedArmy = 'sunriders';
  characters.edmund.faction = 'braewick'; characters.edmund.assignedArmy = 'woodwardens';
  characters.vittoria.faction = 'ostmark'; characters.vittoria.assignedArmy = 'goldcompany';
  for (const s of Object.values(settlements)) {
    if (s.faction !== PLAYER_FACTION && s.capital) {
      const gen = ENEMY_GENERALS.find(g => characters[g.id].faction === s.faction);
      if (gen) { s.governor = gen.id; characters[gen.id].assignedArmy = null; characters[gen.id].assignedSettlement = s.id; }
    }
  }

  const armies = {};
  const addArmy = (id, name, faction, x, y, general, roster, extra = {}) => {
    armies[id] = {
      id, name, faction, x, y, general, roster, path: [], target: null, targetType: null,
      stance: 'camp', morale: 88, supply: 100, speed: armySpeed({ roster }), besieging: null,
      camped: false, retreatUntil: 0, lastBattle: null, ...extra,
    };
    if (general) characters[general].assignedArmy = id;
  };
  addArmy('lionhost', 'The Lion Host', PLAYER_FACTION, 470, 388, 'hero0',
    makeRoster({ heavy_infantry: 2, shieldbearers: 2, longbowmen: 2, royal_knights: 1, light_cavalry: 1, siege_engineers: 1 }),
    { stance: 'siege', besieging: 'greywater', target: 'greywater', targetType: 'settlement', camped: true });
  addArmy('eastwatch_host', 'The Eastern Watch', PLAYER_FACTION, 406, 306, 'hero1',
    makeRoster({ spearmen: 2, swordsmen: 1, archers: 2, light_cavalry: 1 }),
    { camped: true, target: 'eastwatch', targetType: 'settlement' });
  addArmy('royal_reserve', 'Royal Reserve', PLAYER_FACTION, 300, 396, 'hero2',
    makeRoster({ peasants: 1, spearmen: 1, crossbowmen: 1, swordsmen: 1 }),
    { camped: true, target: 'lionrest', targetType: 'settlement' });

  addArmy('ironlegion', 'The Iron Legion', 'vaskoria', 612, 372, 'lothar', makeRoster(FACTION_ARMY_TEMPLATES.vaskoria), { morale: 86 });
  addArmy('secondhost', 'Second Vaskorian Host', 'vaskoria', 822, 314, 'gerhardt',
    makeRoster({ heavy_infantry: 2, crossbowmen: 2, light_cavalry: 2, spearmen: 2 }), { camped: true, target: 'ironhelm', targetType: 'settlement' });
  addArmy('skarnishield', 'The Skarn Shieldwall', 'skarnheim', 556, 108, 'ulfrik', makeRoster(FACTION_ARMY_TEMPLATES.skarnheim), { camped: true, target: 'frosthold', targetType: 'settlement' });
  addArmy('sunriders', 'The Sun Riders', 'solmara', 898, 584, 'zahir', makeRoster(FACTION_ARMY_TEMPLATES.solmara), { camped: true, target: 'qasralzahar', targetType: 'settlement' });
  addArmy('woodwardens', 'The Woodland Wardens', 'braewick', 388, 632, 'edmund', makeRoster(FACTION_ARMY_TEMPLATES.braewick), { camped: true, target: 'greywald', targetType: 'settlement' });
  addArmy('goldcompany', 'The Golden Company', 'ostmark', 1064, 398, 'vittoria', makeRoster(FACTION_ARMY_TEMPLATES.ostmark), { camped: true, target: 'aurelia', targetType: 'settlement' });

  settlements.greywater.underSiege = { armyId: 'lionhost', days: 2, progress: 8, cutOff: true };

  const state = {
    version: 1, seed, day: 1, year: 1287, playerFaction: PLAYER_FACTION,
    factions, settlements, armies, characters, log: [], pendingDecision: null,
    stats: { battlesWon: 0, battlesLost: 0, menLost: 0, menSlain: 0, castlesTaken: 0, goldEarned: 0 },
    objectives: [
      { id: 'greywater', title: 'Break the Grey Bastion', desc: 'Storm or starve Greywater Castle.', done: false, progress: 'Host encamped before the walls' },
      { id: 'realm', title: 'A Realm of Seven', desc: 'Hold seven settlements in the name of Aldermere.', done: false, progress: '6 / 7 settlements' },
      { id: 'fame', title: 'Legend of the Age', desc: 'Earn 80 renown through victory and rule.', done: false, progress: '38 / 80 renown' },
    ],
    settings: { battleSize: 'standard', quality: 'auto', music: 0.55, sfx: 0.75, difficulty: 'normal' },
    activeTab: 'map', selection: null, mapZoom: 1, mapX: 0, mapY: 0, online: false,
  };

  addLog(state, 'chronicle', 'The Lion Host encamps before Greywater Castle. The border burns.', 'war');
  addLog(state, 'chronicle', 'Emperor Magnus Vex vows to hang the Lion banner from Ironhelm\'s highest tower.', 'diplomacy');
  addLog(state, 'economy', 'Tax collectors report full coffers across Aldermere. 1,480 gold in the treasury.', 'economy');
  return state;
}

export function addLog(state, kind, text, tag = 'chronicle') {
  state.log.unshift({ day: state.day, season: getSeason(state.day).name, kind, text, tag });
  if (state.log.length > 90) state.log.length = 90;
}

export function hasWar(state, a, b) { return !!state.factions[a]?.wars.includes(b); }
export function isAlly(state, a, b) { return !!state.factions[a]?.allies.includes(b); }

export function declareWar(state, a, b) {
  if (a === b || hasWar(state, a, b)) return;
  const fa = state.factions[a], fb = state.factions[b];
  if (!fa || !fb || fa.defeated || fb.defeated) return;
  fa.wars.push(b); fb.wars.push(a);
  fa.allies = fa.allies.filter(x => x !== b); fb.allies = fb.allies.filter(x => x !== a);
  fa.trade = fa.trade.filter(x => x !== b); fb.trade = fb.trade.filter(x => x !== a);
  fa.relations[b] = 3; fb.relations[a] = 3;
  addLog(state, 'war', `${fa.name} and ${fb.name} are now at war!`, 'diplomacy');
}

export function makePeace(state, a, b) {
  const fa = state.factions[a], fb = state.factions[b];
  if (!fa || !fb) return;
  fa.wars = fa.wars.filter(x => x !== b); fb.wars = fb.wars.filter(x => x !== a);
  fa.relations[b] = Math.max(28, fa.relations[b] || 28); fb.relations[a] = fa.relations[b];
  // Lift sieges between the two sides
  for (const s of Object.values(state.settlements)) {
    if (s.underSiege) {
      const ar = state.armies[s.underSiege.armyId];
      if (ar && ((ar.faction === a && s.faction === b) || (ar.faction === b && s.faction === a))) {
        s.underSiege = null; ar.besieging = null; ar.stance = 'camp';
      }
    }
  }
  addLog(state, 'peace', `${fa.short} and ${fb.short} have signed a truce.`, 'diplomacy');
}

export function makeAlliance(state, a, b) {
  const fa = state.factions[a], fb = state.factions[b];
  if (!fa || !fb) return;
  fa.wars = fa.wars.filter(x => x !== b); fb.wars = fb.wars.filter(x => x !== a);
  if (!fa.allies.includes(b)) fa.allies.push(b);
  if (!fb.allies.includes(a)) fb.allies.push(a);
  fa.relations[b] = 84; fb.relations[a] = 84;
  addLog(state, 'alliance', `${fa.short} and ${fb.short} have sworn an alliance.`, 'diplomacy');
}

export function settlementsOf(state, faction) {
  return Object.values(state.settlements).filter(s => s.faction === faction);
}

export function armiesOf(state, faction) {
  return Object.values(state.armies).filter(a => a.faction === faction);
}

export function armyStrength(army) { return armyMen(army); }

// // Player actions ----------------------------------------------------------
export function playerRecruit(state, armyId, unitId, count = 1) {
  const army = state.armies[armyId];
  const u = UNITS[unitId];
  const f = state.factions[state.playerFaction];
  if (!army || !u || army.faction !== state.playerFaction) return { ok: false, msg: 'No such host.' };
  if (army.besieging || army.stance === 'march') return { ok: false, msg: 'The host is on campaign. Recruit in a friendly settlement.' };
  const near = settlementsOf(state, state.playerFaction).find(s => Math.hypot(s.x - army.x, s.y - army.y) < 26);
  if (!near) return { ok: false, msg: 'Move the host to one of your settlements to recruit.' };
  const smithDiscount = 1;
  const cost = Math.round(u.cost * count * smithDiscount);
  if (f.gold < cost) return { ok: false, msg: 'Not enough gold in the treasury.' };
  if (armyMen(army) + u.count * count > 520) return { ok: false, msg: 'The host cannot feed more men.' };
  f.gold -= cost;
  army.roster[unitId] = army.roster[unitId] || [];
  for (let i = 0; i < count; i++) army.roster[unitId].push(company(unitId));
  addLog(state, 'army', `${count} company of ${u.name} joins ${army.name} at ${near.name}.`, 'army');
  return { ok: true, msg: `${u.name} recruited.` };
}

export function playerDisband(state, armyId, unitId) {
  const army = state.armies[armyId];
  if (!army) return { ok: false, msg: 'No host.' };
  const list = army.roster[unitId];
  if (!list || !list.length) return { ok: false, msg: 'No such company.' };
  list.pop();
  if (!list.length) delete army.roster[unitId];
  addLog(state, 'army', `A company of ${UNITS[unitId].name} was disbanded from ${army.name}.`, 'army');
  return { ok: true, msg: 'Company disbanded.' };
}

export function playerTrain(state, armyId) {
  const army = state.armies[armyId];
  const f = state.factions[state.playerFaction];
  if (!army) return { ok: false, msg: 'No host.' };
  if (army.stance !== 'camp' || army.besieging) return { ok: false, msg: 'The host must be in camp to drill.' };
  const cost = 140;
  if (f.gold < cost) return { ok: false, msg: 'Training costs 140 gold.' };
  f.gold -= cost; army.morale = Math.min(100, (army.morale || 80) + 8); army.supply = Math.min(100, (army.supply || 80) + 6);
  addLog(state, 'army', `Drill sergeants put ${army.name} through three days of hard training. Morale rises.`, 'army');
  return { ok: true, msg: 'The host drills under the morning sun. Morale restored.' };
}

export function playerAppointGeneral(state, armyId, charId) {
  const army = state.armies[armyId], ch = state.characters[charId];
  if (!army || !ch || ch.faction !== state.playerFaction || !ch.alive) return { ok: false, msg: 'Unavailable.' };
  if (ch.assignedArmy && ch.assignedArmy !== armyId) return { ok: false, msg: `${ch.name} already commands another host.` };
  if (ch.assignedSettlement) { const s = state.settlements[ch.assignedSettlement]; if (s) s.governor = null; ch.assignedSettlement = null; }
  if (army.general && state.characters[army.general]) state.characters[army.general].assignedArmy = null;
  army.general = charId; ch.assignedArmy = armyId;
  army.morale = Math.min(100, (army.morale || 80) + 4);
  addLog(state, 'army', `${ch.name} takes command of ${army.name}.`, 'army');
  return { ok: true, msg: `${ch.name} appointed.` };
}

export function playerAppointGovernor(state, settlementId, charId) {
  const s = state.settlements[settlementId], ch = state.characters[charId];
  if (!s || !ch || ch.faction !== state.playerFaction || !ch.alive) return { ok: false, msg: 'Unavailable.' };
  if (ch.assignedArmy) return { ok: false, msg: `${ch.name} commands a host in the field.` };
  if (ch.assignedSettlement && ch.assignedSettlement !== settlementId) {
    const old = state.settlements[ch.assignedSettlement]; if (old) old.governor = null;
  }
  if (s.governor && state.characters[s.governor]) state.characters[s.governor].assignedSettlement = null;
  s.governor = charId; ch.assignedSettlement = settlementId;
  s.order = Math.min(100, s.order + 3 + ch.skill);
  addLog(state, 'realm', `${ch.name} is appointed governor of ${s.name}.`, 'realm');
  return { ok: true, msg: `${ch.name} now governs ${s.name}.` };
}

export function playerSetTax(state, settlementId, level) {
  const s = state.settlements[settlementId];
  if (!s || s.faction !== state.playerFaction) return { ok: false, msg: 'Not your settlement.' };
  s.tax = level;
  addLog(state, 'realm', `Taxes in ${s.name} set to ${TAX_LEVELS[level].name}.`, 'realm');
  return { ok: true, msg: `${TAX_LEVELS[level].name} taxes in ${s.name}.` };
}

export function playerBuild(state, settlementId, buildingId) {
  const s = state.settlements[settlementId], b = BUILDINGS[buildingId], f = state.factions[state.playerFaction];
  if (!s || !b || s.faction !== state.playerFaction) return { ok: false, msg: 'Not available.' };
  if (s.construction) return { ok: false, msg: `${s.name} is already building ${BUILDINGS[s.construction.id]?.name}.` };
  if (buildingId === 'walls_upgrade') {
    if ((s.fortLevel || 0) >= 5) return { ok: false, msg: 'These walls can rise no higher.' };
  } else {
    const cur = s.buildings[buildingId] || 0;
    if (cur >= b.max) return { ok: false, msg: `${b.name} is already at its height.` };
  }
  if (f.gold < b.cost) return { ok: false, msg: `Need ${b.cost} gold for ${b.name}.` };
  f.gold -= b.cost;
  s.construction = { id: buildingId, daysLeft: b.buildDays, total: b.buildDays };
  addLog(state, 'realm', `Masons and carpenters begin ${b.name} at ${s.name}.`, 'realm');
  return { ok: true, msg: `Construction begun: ${b.name}.` };
}

export function playerSuppressUnrest(state, settlementId) {
  const s = state.settlements[settlementId], f = state.factions[state.playerFaction];
  if (!s || s.faction !== state.playerFaction) return { ok: false, msg: 'Not your settlement.' };
  if (f.gold < 120) return { ok: false, msg: 'Need 120 gold for the garrison\'s harsh justice.' };
  f.gold -= 120; s.order = Math.min(100, s.order + 24); s.unrestTimer = 0;
  addLog(state, 'realm', `Order is restored in ${s.name} with steel and stern justice.`, 'realm');
  return { ok: true, msg: `Order restored in ${s.name}.` };
}

export function findPathPosition(army, x, y) {
  return { x, y };
}

export function orderArmyMove(state, armyId, x, y, target = null, targetType = null) {
  const army = state.armies[armyId];
  if (!army || army.faction !== state.playerFaction) return { ok: false, msg: 'Not your host.' };
  // If leaving a siege, lift it
  if (army.besieging) {
    const bs = state.settlements[army.besieging];
    if (bs && bs.underSiege?.armyId === armyId) bs.underSiege = null;
    army.besieging = null;
  }
  army.path = [{ x, y }];
  army.target = target;
  army.targetType = targetType;
  army.stance = 'march';
  army.camped = false;
  const label = targetType === 'settlement' && target ? state.settlements[target]?.name : targetType === 'army' && target ? state.armies[target]?.name : 'the open country';
  addLog(state, 'army', `${army.name} strikes camp and marches for ${label}.`, 'army');
  return { ok: true, msg: `Marching on ${label}.` };
}

export function investSiege(state, armyId, settlementId) {
  const army = state.armies[armyId], s = state.settlements[settlementId];
  if (!army || !s) return { ok: false, msg: 'Unavailable.' };
  if (s.faction === army.faction) return { ok: false, msg: 'That is your own settlement.' };
  army.besieging = settlementId; army.stance = 'siege'; army.camped = true; army.target = settlementId; army.targetType = 'settlement';
  army.x = s.x - 18; army.y = s.y + 8; army.path = [];
  s.underSiege = { armyId, days: 0, progress: 5, cutOff: true };
  addLog(state, 'war', `${army.name} encircles ${s.name}, cutting off roads and supplies.`, 'war');
  return { ok: true, msg: `${s.name} is invested. Starvation will do its work.` };
}

export function liftSiege(state, armyId) {
  const army = state.armies[armyId];
  if (!army || !army.besieging) return { ok: false, msg: 'No siege to lift.' };
  const s = state.settlements[army.besieging];
  if (s && s.underSiege?.armyId === armyId) s.underSiege = null;
  army.besieging = null; army.stance = 'camp'; army.camped = true;
  addLog(state, 'army', `${army.name} lifts the siege and withdraws to camp.`, 'army');
  return { ok: true, msg: 'Siege lifted.' };
}

export function negotiateSurrender(state, armyId, settlementId) {
  const army = state.armies[armyId], s = state.settlements[settlementId];
  if (!army || !s) return { ok: false, msg: 'Unavailable.' };
  const ratio = armyPower(army) / Math.max(1, settlementDefense(s) * (s.underSiege ? (1 - Math.min(0.45, s.underSiege.progress / 240)) : 1));
  const chance = Math.min(0.85, Math.max(0.05, (ratio - 0.65) * 0.55 + (s.underSiege ? s.underSiege.progress / 280 : 0) + (s.order < 40 ? 0.12 : 0)));
  const roll = Math.random();
  if (roll < chance) {
    captureSettlement(state, s.id, army.faction, Math.round((s.garrison || 0) * 0.45), 'surrender');
    addLog(state, 'victory', `${s.name} opens its gates to ${army.faction === state.playerFaction ? 'your host' : state.factions[army.faction].short}. The garrison is spared.`, 'war');
    return { ok: true, accepted: true, msg: `${s.name} has surrendered!` };
  }
  s.order = Math.max(0, s.order - 5);
  addLog(state, 'war', `The defenders of ${s.name} scorn your terms. Their answer is a volley of arrows.`, 'war');
  return { ok: true, accepted: false, msg: `The defenders refuse to yield.` };
}

export function captureSettlement(state, settlementId, newFaction, survivingGarrison = 60, cause = 'assault') {
  const s = state.settlements[settlementId];
  if (!s) return;
  const old = s.faction;
  s.faction = newFaction;
  s.garrison = Math.max(20, Math.round(survivingGarrison));
  s.order = Math.max(25, Math.round(55 - (cause === 'assault' ? 14 : 4) + (state.settings.difficulty === 'easy' ? 10 : 0)));
  s.prosperity = Math.max(20, s.prosperity - (cause === 'assault' ? 12 : 4));
  s.underSiege = null;
  s.justConquered = 20;
  s.tax = 'normal';
  s.buildings.market = Math.min(2, s.buildings.market || 0);
  if (s.governor && state.characters[s.governor]) {
    const g = state.characters[s.governor];
    g.assignedSettlement = null; g.assignedArmy = null;
    if (g.faction === old) { g.faction = newFaction; g.loyalty = 35; }
    s.governor = null;
  }
  if (newFaction === state.playerFaction) {
    state.stats.castlesTaken += (s.type === 'castle' || s.type === 'fortress' || s.type === 'city') ? 1 : 0;
    state.factions[state.playerFaction].renown += s.type === 'castle' ? 14 : s.type === 'village' ? 3 : 8;
  }
  for (const army of Object.values(state.armies)) {
    if (army.besieging === settlementId) {
      if (army.faction === newFaction) {
        army.besieging = null; army.stance = 'camp'; army.camped = true; army.x = s.x - 8; army.y = s.y + 6;
        army.path = []; army.target = s.id; army.targetType = 'settlement';
      }
    }
  }
  if (old !== newFaction) {
    const from = state.factions[old], to = state.factions[newFaction];
    if (from && Object.keys(state.settlements).filter(id => state.settlements[id].faction === old).length === 0) {
      from.defeated = true; from.wars = []; from.allies = [];
      addLog(state, 'war', `The ${from.name} has fallen. Its banners are cast into the dust.`, 'war');
    }
    if (to) to.relations[old] = Math.min(to.relations[old] ?? 5, 4);
    addLog(state, to && to.id === state.playerFaction ? 'victory' : 'war',
      `${to ? to.short : newFaction} ${cause === 'surrender' ? 'receives the surrender of' : 'seizes'} ${s.name}!`, 'war');
  }
  updateObjectives(state);
}

export function updateObjectives(state) {
  const f = state.factions[state.playerFaction];
  const count = settlementsOf(state, state.playerFaction).length;
  const ob = state.objectives;
  if (!ob) return;
  const gw = state.settlements.greywater;
  ob[0].done = gw.faction === state.playerFaction;
  ob[0].progress = ob[0].done ? 'Greywater has fallen to the Lion' : (gw.underSiege ? `Under siege — day ${gw.underSiege.days}` : `Held by ${FACTIONS[gw.faction].short}`);
  ob[1].done = count >= 7;
  ob[1].progress = `${Math.min(count, 7)} / 7 settlements`;
  ob[2].done = f.renown >= 80;
  ob[2].progress = `${Math.round(f.renown)} / 80 renown`;
}

// // Battle result application ------------------------------------------------
export function applyBattleResult(state, cfg, result) {
  const f = state.factions[state.playerFaction];
  const won = result.victory;
  const army = cfg.armyId ? state.armies[cfg.armyId] : null;
  const settlement = cfg.settlementId ? state.settlements[cfg.settlementId] : null;
  if (cfg.side === 'attacker') {
    if (army) {
      for (const [type, lost] of Object.entries(result.casualties || {})) {
        for (const c of (army.roster[type] || [])) c.strength = Math.max(0, c.strength - lost);
      }
      for (const type of Object.keys(army.roster)) {
        army.roster[type] = army.roster[type].filter(c => c.strength > 0.04);
        if (!army.roster[type].length) delete army.roster[type];
      }
      army.morale = won ? Math.min(100, army.morale + 5) : Math.max(18, army.morale - 18);
      army.supply = Math.max(12, army.supply - 14);
      army.lastBattle = { victory: won, day: state.day, place: cfg.targetName };
      if (result.generalSlain) {
        const ch = state.characters[army.general];
        if (ch) { ch.alive = false; ch.assignedArmy = null; }
        army.general = null;
        addLog(state, 'war', `Black tidings: your general has fallen at ${cfg.targetName}.`, 'war');
      }
    }
    if (won) {
      if (settlement) {
        const oldFaction = settlement.faction;
        const garrison = Math.max(25, Math.round((settlement.garrison || 80) * 0.15 + (result.alliesSurvived || 0) * 0.25 + 25));
        captureSettlement(state, settlement.id, state.playerFaction, garrison, 'assault');
        // Imprison / execute decision flips to pending
        const enemyGen = state.characters[cfg.enemyGeneralId];
        state.pendingDecision = {
          type: 'prisoner', settlementId: settlement.id, enemyGeneralId: enemyGen ? enemyGen.id : null,
          enemyGeneralName: enemyGen ? enemyGen.name : (cfg.enemyGeneralName || 'the enemy captain'),
          text: `${settlement.name} is yours. ${enemyGen ? enemyGen.name : 'The enemy captain'} was dragged from the keep in chains.`,
          oldFaction,
        };
        updateObjectives(state);
      }
      f.renown += Math.round(8 + (cfg.settlementId ? 10 : 4));
      f.gold += Math.round(120 + (cfg.settlementId ? 240 : 60));
      state.stats.battlesWon++;
    } else {
      f.renown = Math.max(0, f.renown - 5);
      state.stats.battlesLost++;
      if (army) {
        // Retreat to nearest friendly settlement, if any.
        const own = settlementsOf(state, state.playerFaction);
        if (own.length) {
          let best = own[0], bd = 1e9;
          for (const s of own) { const d = Math.hypot(s.x - army.x, s.y - army.y); if (d < bd) { bd = d; best = s; } }
          army.x = best.x - 12; army.y = best.y + 8; army.target = best.id; army.targetType = 'settlement';
        }
        if (army.besieging) { const bs = state.settlements[army.besieging]; if (bs?.underSiege?.armyId === army.id) bs.underSiege = null; }
        army.besieging = null; army.stance = 'camp'; army.camped = true; army.path = [];
        if (armyMen(army) < 15) { addLog(state, 'war', `${army.name} is broken and scattered. Its remnants limp home.`, 'war'); }
      }
      if (settlement && settlement.underSiege) settlement.underSiege.progress = Math.max(0, settlement.underSiege.progress - 15);
    }
  } else {
    // Player defended
    if (won) {
      if (settlement) {
        const attacker = settlement.underSiege ? state.armies[settlement.underSiege.armyId] : null;
        if (attacker) {
          for (const [type, list] of Object.entries(attacker.roster)) {
            for (const c of list) c.strength *= 0.58;
            attacker.roster[type] = list.filter(c => c.strength > 0.06);
            if (!attacker.roster[type].length) delete attacker.roster[type];
          }
          if (Object.keys(attacker.roster).length === 0) delete state.armies[attacker.id];
          else { attacker.x = Math.max(20, attacker.x - 70); attacker.path = [{ x: attacker.x, y: attacker.y }]; attacker.stance = 'march'; attacker.target = null; }
        }
        settlement.underSiege = null;
      }
      f.renown += 12; f.gold += 180; state.stats.battlesWon++;
    } else {
      if (settlement) captureSettlement(state, settlement.id, cfg.enemyFaction, 90, 'assault');
      f.renown = Math.max(0, f.renown - 8); state.stats.battlesLost++;
    }
  }
  state.stats.menLost += result.casualties ? Object.values(result.casualties).reduce((a, b) => a + b, 0) : 0;
  state.stats.menSlain += result.enemyLosses || 0;
  updateObjectives(state);
  return state;
}

export function resolvePrisonerDecision(state, execute) {
  const d = state.pendingDecision;
  if (!d || d.type !== 'prisoner') return;
  const ch = d.enemyGeneralId ? state.characters[d.enemyGeneralId] : null;
  const settlement = state.settlements[d.settlementId];
  if (ch) {
    if (execute) {
      ch.alive = false; ch.faction = null;
      state.factions[state.playerFaction].renown += 3;
      for (const f of Object.values(state.factions)) if (f.relations[state.playerFaction] !== undefined) f.relations[state.playerFaction] = Math.max(0, f.relations[state.playerFaction] - 4);
      addLog(state, 'war', `${ch.name} was executed before the gates of ${settlement.name}. Word of it spreads swiftly.`, 'war');
    } else {
      ch.faction = state.playerFaction; ch.assignedSettlement = null; ch.assignedArmy = null; ch.loyalty = 30;
      if (settlement) { settlement.order = Math.min(100, settlement.order + 6); }
      state.factions[state.playerFaction].renown += 5;
      addLog(state, 'realm', `${ch.name} is imprisoned in the dungeons of ${settlement.name}. The garrison is overawed.`, 'realm');
    }
  }
  state.pendingDecision = null;
  updateObjectives(state);
}

// Let the garrison fight an assault alone when the player declines to command.
export function resolveDefenseDecline(state) {
  const d = state.pendingDecision;
  if (!d || d.type !== 'defense') return null;
  state.pendingDecision = null;
  const s = state.settlements[d.settlementId];
  const army = state.armies[d.armyId];
  if (!s || !army) { updateObjectives(state); return false; }
  const random = rngFrom(state.seed * 7919 + state.day * 104729 + 29);
  const won = resolveAISiege(state, army, s, random, true);
  updateObjectives(state);
  return won;
}

export function applyPrisonerImmediate(state, enemyGenId, placeName, execute) {
  const ch = state.characters[enemyGenId];
  if (!ch) return;
  if (execute) {
    ch.alive = false; ch.faction = null;
    state.factions[state.playerFaction].renown += 3;
    addLog(state, 'war', `${ch.name} was executed before the gates of ${placeName}.`, 'war');
  } else {
    ch.faction = state.playerFaction; ch.loyalty = 30;
    state.factions[state.playerFaction].renown += 5;
    addLog(state, 'realm', `${ch.name} was taken in chains to the dungeons of ${placeName}.`, 'realm');
  }
  state.pendingDecision = null;
}

// // Simulation ---------------------------------------------------------------
export function computeLedger(state, factionId) {
  let income = 0, food = 0, upkeep = 0, fortExpense = 0;
  const ss = settlementsOf(state, factionId);
  for (const s of ss) {
    income += settlementIncome(s);
    food += settlementFood(s);
    upkeep += (s.buildings?.barracks || 0) * 0.8 + (s.governor ? 1.2 : 0);
  }
  for (const a of armiesOf(state, factionId)) {
    for (const [type, list] of Object.entries(a.roster)) {
      const u = UNITS[type]; if (!u) continue;
      for (const c of list) upkeep += u.upkeep * c.strength * 0.82;
    }
    food -= 0.6;
  }
  const trade = state.factions[factionId].trade?.length || 0;
  income += trade * 2.2;
  return { income: Math.round(income), food: Math.round(food), upkeep: Math.round(upkeep), net: Math.round(income - upkeep), trade };
}

function effectiveGarrison(state, s) {
  return s.garrison + (s.faction === state.playerFaction ? 0 : 0);
}

function defenseForSim(state, s) {
  const d = settlementDefense(s);
  const siege = s.underSiege;
  const siegeFactor = siege ? Math.max(0.55, 1 - siege.progress / 260) : 1;
  return d * siegeFactor;
}

function aiRecruit(state, f, random) {
  const armies = armiesOf(state, f.id).filter(a => a.stance === 'camp' && !a.besieging);
  if (!armies.length) return;
  if (f.gold < 260 || f.food < 120) return;
  const army = armies.sort((a, b) => armyPower(a) - armyPower(b))[0];
  const template = Object.keys(FACTION_ARMY_TEMPLATES[f.id] || { spearmen: 1 });
  const type = template[Math.floor(random() * template.length)];
  const u = UNITS[type];
  if (!u || f.gold < u.cost || armyMen(army) > 430) return;
  f.gold -= u.cost;
  army.roster[type] = army.roster[type] || [];
  army.roster[type].push(company(type));
}

function pickAITarget(state, f, army, random) {
  const enemyFactions = f.wars.filter(id => { const e = state.factions[id]; return e && !e.defeated; });
  if (!enemyFactions.length) return null;
  const candidates = [];
  for (const s of Object.values(state.settlements)) {
    if (!enemyFactions.includes(s.faction)) continue;
    const dist = Math.hypot(s.x - army.x, s.y - army.y);
    const power = armyPower(army);
    const def = defenseForSim(state, s);
    let score = -dist * 0.55 - Math.max(0, def - power) * 0.09 + (s.underSiege ? 45 : 0) + (s.faction === state.playerFaction ? (state.settings.difficulty === 'hard' ? 20 : 0) : 8);
    if (s.underSiege && s.underSiege.armyId !== army.id) score += 30;
    if (s.faction === state.playerFaction) score += state.settings.difficulty === 'easy' ? -15 : 4;
    candidates.push({ s, score });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.s || null;
}

function startAIMarch(state, f, army, target) {
  if (army.besieging) {
    const bs = state.settlements[army.besieging];
    if (bs?.underSiege?.armyId === army.id) bs.underSiege = null;
    army.besieging = null;
  }
  army.path = [{ x: target.x - 18, y: target.y + 8 }];
  army.target = target.id; army.targetType = 'settlement';
  army.stance = 'march'; army.camped = false;
}

function aiDiplomacy(state, f, random) {
  const others = FACTION_IDS.filter(id => id !== f.id && !state.factions[id].defeated);
  // Sue for peace when exhausted by war
  for (const enemyId of [...f.wars]) {
    const enemy = state.factions[enemyId];
    const myPower = settlementsOf(state, f.id).length + armiesOf(state, f.id).reduce((a, ar) => a + armyPower(ar), 0) / 500;
    const theirPower = settlementsOf(state, enemyId).length + armiesOf(state, enemyId).reduce((a, ar) => a + armyPower(ar), 0) / 500;
    const losing = myPower < theirPower * 0.78;
    const chance = losing ? 0.22 : 0.05;
    if (random() < chance) {
      if (enemyId === state.playerFaction) {
        // AI offers peace to player — notify, don't auto accept unless easy
        if (state.settings.difficulty !== 'hard' && random() < 0.5) {
          makePeace(state, f.id, enemyId);
          addLog(state, 'peace', `${f.short} sends envoys suing for peace. A truce is signed.`, 'diplomacy');
        }
      } else if (random() < 0.55) {
        makePeace(state, f.id, enemyId);
      }
    }
  }
  // New wars / alliances / trade
  if (random() < 0.16 && f.wars.length === 0) {
    const options = others.filter(id => !hasWar(state, f.id, id) && !isAlly(state, f.id, id) && (f.relations[id] ?? 50) < 55);
    if (options.length) {
      options.sort((a, b) => (f.relations[a] ?? 50) - (f.relations[b] ?? 50));
      const target = options[0];
      declareWar(state, f.id, target);
    }
  }
  if (random() < 0.12) {
    const options = others.filter(id => id !== state.playerFaction && !hasWar(state, f.id, id) && !isAlly(state, f.id, id) && (f.relations[id] ?? 50) > 68);
    if (options.length) {
      const target = options[Math.floor(random() * options.length)];
      makeAlliance(state, f.id, target);
      addLog(state, 'alliance', `${f.short} and ${state.factions[target].short} seal an alliance against their enemies.`, 'diplomacy');
    }
  }
  // Relations drift
  for (const id of others) f.relations[id] = Math.max(0, Math.min(100, (f.relations[id] ?? 50) + (random() - 0.5) * 2));
}

function findArmyTarget(state, army, settlement) {
  // Try to intercept enemy armies near the settlement
  for (const other of Object.values(state.armies)) {
    if (other.faction === army.faction) continue;
    if (!hasWar(state, army.faction, other.faction)) continue;
    if (Math.hypot(other.x - settlement.x, other.y - settlement.y) < 26 && other.stance !== 'camp') {
      return other;
    }
  }
  return null;
}

function stepArmyMovement(state, army, random) {
  if (!army.path || !army.path.length) return;
  const speed = armySpeed(army) * ((army.supply ?? 100) < 35 ? 0.72 : 1) * (getSeason(state.day).id === 'winter' ? 0.88 : 1);
  let remaining = speed;
  while (remaining > 0 && army.path.length) {
    const wp = army.path[0];
    const dx = wp.x - army.x, dy = wp.y - army.y;
    const d = Math.hypot(dx, dy);
    if (d <= remaining) {
      army.x = wp.x; army.y = wp.y; remaining -= d; army.path.shift();
    } else {
      army.x += (dx / d) * remaining; army.y += (dy / d) * remaining; remaining = 0;
    }
  }
  if (!army.path.length) arriveArmy(state, army, random);
}

function arriveArmy(state, army, random) {
  const f = state.factions[army.faction];
  if (army.targetType === 'settlement' && army.target && state.settlements[army.target]) {
    const s = state.settlements[army.target];
    if (s.faction === army.faction) {
      army.stance = 'camp'; army.camped = true; army.x = s.x - 10; army.y = s.y + 8;
      return;
    }
    if (!hasWar(state, army.faction, s.faction)) {
      army.stance = 'camp'; army.camped = true; return;
    }
    // Begin or join a siege
    if (s.underSiege && s.underSiege.armyId !== army.id) {
      const prev = state.armies[s.underSiege.armyId];
      if (!prev || prev.faction !== army.faction) {
        // hostile relief force — field battle
        const prevArmy = prev;
        if (prevArmy) {
          const pA = armyPower(army) * (0.85 + random() * 0.3);
          const pB = armyPower(prevArmy) * (0.85 + random() * 0.3);
          if (pA > pB) { weakenArmy(state, prevArmy, 0.55); if (armyMen(prevArmy) < 12) removeArmy(state, prevArmy); else retreatAI(prevArmy); }
          else { weakenArmy(state, army, 0.6); retreatAI(army); return; }
        }
      }
    }
    army.besieging = s.id; army.stance = 'siege'; army.camped = true; army.x = s.x - 18; army.y = s.y + 8;
    if (!s.underSiege) {
      s.underSiege = { armyId: army.id, days: 0, progress: 4, cutOff: true };
      if (s.faction === state.playerFaction) {
        addLog(state, 'warning', `${state.factions[army.faction].short} forces under ${state.characters[army.general]?.name || 'an unknown captain'} have laid siege to ${s.name}!`, 'war');
      } else if (army.faction === state.playerFaction) {
        addLog(state, 'war', `${army.name} arrives before ${s.name} and digs siege lines.`, 'war');
      }
    }
  } else if (army.targetType === 'army' && army.target && state.armies[army.target]) {
    const enemy = state.armies[army.target];
    if (enemy.faction === army.faction) { army.stance = 'camp'; army.camped = true; return; }
    // AI vs AI field battle
    const pA = armyPower(army) * (0.8 + random() * 0.4);
    const pB = armyPower(enemy) * (0.8 + random() * 0.4);
    if (pA > pB) { weakenArmy(state, enemy, 0.5); if (armyMen(enemy) < 12) removeArmy(state, enemy); else retreatAI(enemy); weakenArmy(state, army, 0.25); }
    else { weakenArmy(state, army, 0.5); weakenArmy(state, enemy, 0.2); retreatAI(army); }
    if (army.stance === 'march') { army.stance = 'camp'; army.camped = true; }
  } else {
    army.stance = 'camp'; army.camped = true;
  }
}

function weakenArmy(state, army, frac) {
  for (const [type, list] of Object.entries(army.roster)) {
    for (const c of list) c.strength *= (1 - frac * (0.75 + Math.random() * 0.4));
    army.roster[type] = list.filter(c => c.strength > 0.06);
    if (!army.roster[type].length) delete army.roster[type];
  }
  army.morale = Math.max(20, (army.morale || 80) - 16);
}

function removeArmy(state, army) {
  if (army.besieging) { const s = state.settlements[army.besieging]; if (s?.underSiege?.armyId === army.id) s.underSiege = null; }
  if (army.general && state.characters[army.general]) { state.characters[army.general].assignedArmy = null; }
  delete state.armies[army.id];
  addLog(state, 'war', `${army.name} has been destroyed.`, 'war');
}

function retreatAI(state, army) {
  const own = settlementsOf(state, army.faction);
  if (!own.length) return;
  let best = own[0], bd = 1e9;
  for (const s of own) { const d = Math.hypot(s.x - army.x, s.y - army.y); if (d < bd) { bd = d; best = s; } }
  army.path = [{ x: best.x - 12, y: best.y + 8 }]; army.target = best.id; army.targetType = 'settlement';
  army.stance = 'retreat'; army.camped = false; army.besieging = null;
}

function resolveAISiege(state, army, s, random, forcedAssault = false) {
  const attack = armyPower(army) * (0.82 + random() * 0.36) * (forcedAssault ? 1.08 : 1);
  const defense = defenseForSim(state, s) * (0.84 + random() * 0.32);
  const won = attack > defense;
  const lossFrac = won ? 0.24 + random() * 0.18 : 0.42 + random() * 0.2;
  weakenArmy(state, army, lossFrac);
  s.garrison = Math.max(8, Math.round(s.garrison * (won ? 0.22 : 0.62)));
  if (won) {
    const survivorGarrison = Math.max(24, Math.round(s.garrison + armyMen(army) * 0.22));
    captureSettlement(state, s.id, army.faction, survivorGarrison, 'assault');
    if (armyMen(army) < 12) removeArmy(state, army); else { army.besieging = null; army.stance = 'camp'; army.camped = true; army.x = s.x - 10; army.y = s.y + 8; }
  } else {
    s.underSiege = null;
    addLog(state, 'war', `The defenders of ${s.name} beat back ${army.name}. The siege is broken.`, 'war');
    if (armyMen(army) < 16) removeArmy(state, army); else retreatAI(army);
  }
  return won;
}

export function tickDay(state) {
  state.day += 1;
  state.year = yearOf(state.day);
  const random = rngFrom(state.seed * 7919 + state.day * 104729 + 17);
  const season = getSeason(state.day);
  const player = state.factions[state.playerFaction];

  // Construction
  for (const s of Object.values(state.settlements)) {
    if (s.construction) {
      s.construction.daysLeft -= 1;
      if (s.construction.daysLeft <= 0) {
        const b = BUILDINGS[s.construction.id];
        if (s.construction.id === 'walls_upgrade') {
          s.fortLevel = Math.min(5, (s.fortLevel || 0) + 1); s.fort = s.fortLevel;
        } else {
          s.buildings[s.construction.id] = (s.buildings[s.construction.id] || 0) + 1;
          if (s.construction.id === 'barracks') { s.maxGarrison += 20; s.garrison = Math.min(s.maxGarrison, s.garrison + 8); }
          if (s.construction.id === 'walls_simple') { s.fortLevel = Math.min(5, (s.fortLevel || 0) + 0); s.wallBonus = (s.wallBonus || 0) + 1; }
        }
        if (s.faction === state.playerFaction) addLog(state, 'realm', `${b.name} is completed in ${s.name}.`, 'realm');
        else if (b.id === 'walls') addLog(state, 'warning', `Spies report ${s.name} has raised stronger walls.`, 'war');
        s.construction = null;
      }
    }
    if (s.justConquered > 0) s.justConquered--;
  }

  // Economy, order, food for all factions
  for (const id of FACTION_IDS) {
    const f = state.factions[id];
    if (f.defeated) continue;
    let income = 0, food = 0, upkeep = 0;
    for (const s of settlementsOf(state, id)) {
      s.prosperity = Math.max(15, Math.min(100, s.prosperity + (s.order > 60 ? 0.04 : -0.05)));
      let targetOrder = 56 + (s.buildings.church || 0) * 7 + (s.buildings.mill || 0) * 4 + (s.buildings.barracks || 0) * 2 + (s.governor ? state.characters[s.governor]?.skill * 2 || 0 : 0);
      targetOrder += TAX_LEVELS[s.tax || 'normal'].order;
      if (s.faction === state.playerFaction && s.justConquered > 0) targetOrder -= 12;
      if (f.food < 20) targetOrder -= 14;
      if (s.underSiege) targetOrder -= 6;
      s.order += (targetOrder - s.order) * 0.045 + (random() - 0.5) * 0.5;
      s.order = Math.max(0, Math.min(100, s.order));
      if (s.order < 24) {
        s.unrestTimer += 1;
        if (s.unrestTimer > 12 && random() < 0.09) {
          s.unrestTimer = 0; s.order = Math.min(100, s.order + 8); s.prosperity = Math.max(10, s.prosperity - 8);
          s.garrison = Math.max(10, Math.round(s.garrison * 0.9));
          addLog(state, s.faction === state.playerFaction ? 'warning' : 'realm', `${s.faction === state.playerFaction ? 'Rebellion!' : 'Unrest'} in ${s.name}: ${s.faction === state.playerFaction ? 'rioters storm the tax house before the garrison restores order.' : 'peasants clash with the garrison.'}`, 'realm');
          if (s.faction === state.playerFaction) s.unrestTimer = 4;
        }
      } else if (s.unrestTimer > 0) s.unrestTimer--;
      const inc = settlementIncome(s); const fd = settlementFood(s);
      s.lastIncome = inc; s.lastFood = fd;
      income += inc; food += fd;
      upkeep += (s.buildings.barracks || 0) * 0.8 + (s.governor ? 1.2 : 0);
      if (s.faction === state.playerFaction && s.construction) upkeep += 0;
    }
    for (const a of armiesOf(state, id)) {
      for (const [type, list] of Object.entries(a.roster)) {
        const u = UNITS[type]; if (!u) continue;
        for (const c of list) upkeep += u.upkeep * c.strength * 0.82;
      }
      food -= 0.6;
      if (a.stance === 'camp') { a.morale = Math.min(100, (a.morale ?? 80) + 0.35); a.supply = Math.min(100, (a.supply ?? 80) + 0.6); }
      else if (a.stance === 'siege') { a.supply = Math.max(0, (a.supply ?? 80) - 0.45); a.morale = Math.max(25, (a.morale ?? 80) - 0.12); }
      else if (a.stance === 'march' || a.stance === 'retreat') { a.supply = Math.max(0, (a.supply ?? 80) - 0.22); }
      if (id === state.playerFaction) {
        // Player's home settlements contribute garrison costs already in food, keep armies supplied by treasury
      }
    }
    f.gold += Math.max(-20, income - upkeep) + (f.trade?.length || 0) * 2.2;
    if (f.gold < 0) f.gold = 0;
    const netFood = food - (f.trade?.length || 0) * 0.2;
    f.food = Math.max(0, f.food + netFood);
    f.income = Math.round(income - upkeep);
    f.foodNet = Math.round(netFood);
    if (f.food <= 0) {
      for (const a of armiesOf(state, id)) {
        a.supply = Math.max(0, (a.supply ?? 80) - 2.2); a.morale = Math.max(15, (a.morale ?? 80) - 1.2);
        if (id === state.playerFaction && a.supply < 42 && random() < 0.06) {
          // Desertion event
          const types = Object.keys(a.roster);
          if (types.length) {
            const t = types[Math.floor(random() * types.length)];
            const c = a.roster[t].pop(); if (!a.roster[t].length) delete a.roster[t];
            addLog(state, 'warning', `Hunger gnaws at ${a.name}: ${Math.round((c?.strength || 1) * UNITS[t].count)} ${UNITS[t].name} desert in the night.`, 'army');
          }
        }
      }
    }
  }

  // Sieges
  for (const s of Object.values(state.settlements)) {
    if (!s.underSiege) continue;
    const army = state.armies[s.underSiege.armyId];
    if (!army || army.stance !== 'siege' || army.besieging !== s.id) { s.underSiege = null; continue; }
    if (!hasWar(state, army.faction, s.faction)) { s.underSiege = null; army.besieging = null; army.stance = 'camp'; continue; }
    s.underSiege.days += 1;
    const progressRate = 5.2 + (army.faction === state.playerFaction ? 1.3 : 0) + (getSeason(state.day).id === 'winter' ? -1.2 : 0);
    s.underSiege.progress = Math.min(100, s.underSiege.progress + progressRate);
    // Starvation and bombardment
    if (s.underSiege.days % 3 === 0) {
      s.garrison = Math.max(8, s.garrison - 2 - (s.underSiege.cutOff ? 1 : 0));
      s.order = Math.max(0, s.order - 1.2);
    }
    if (s.underSiege.progress >= 100 && army.faction !== state.playerFaction) {
      if (s.faction === state.playerFaction) {
        // The AI will assault next dawn. Give the player the choice to lead the defense.
        state.pendingDecision = {
          type: 'defense', settlementId: s.id, armyId: army.id,
          title: 'The Walls Are Breached!',
          text: `${state.factions[army.faction].short} siege engines have broken the outer defences of ${s.name}. ${state.characters[army.general]?.name || 'The enemy commander'} orders a general assault at dawn. Will you take command of the garrison?`,
        };
        s.underSiege.progress = 94; // hold until decision resolved
      } else {
        resolveAISiege(state, army, s, random, true);
      }
    } else if (s.underSiege.progress >= 100 && army.faction === state.playerFaction) {
      // Player's siege is ready — notification only (no auto assault)
      if (!s.underSiege.readyNotified) {
        s.underSiege.readyNotified = true;
        addLog(state, 'victory', `The walls of ${s.name} are crumbling. Order the assault from the war council!`, 'war');
      }
    }
  }

  // Armies: movement
  for (const army of Object.values(state.armies)) {
    if (army.faction === state.playerFaction) {
      // Player armies only move on their own order, but finish arrival logic
      if (army.stance === 'march' && army.path.length) stepArmyMovement(state, army, random);
      else if (army.stance === 'march' && !army.path.length) arriveArmy(state, army, random);
    } else {
      if (army.path.length) stepArmyMovement(state, army, random);
    }
  }

  // AI decisions
  for (const id of FACTION_IDS) {
    if (id === state.playerFaction) continue;
    const f = state.factions[id]; if (f.defeated) continue;
    f.aiTimer = (f.aiTimer || 5) - 1;
    f.diploTimer = (f.diploTimer || 10) - 1;
    if (f.diploTimer <= 0) { f.diploTimer = 14 + Math.floor(random() * 12); aiDiplomacy(state, f, random); }
    if (f.aiTimer <= 0) {
      f.aiTimer = 7 + Math.floor(random() * 8);
      aiRecruit(state, f, random);
      const armies = armiesOf(state, id);
      for (const army of armies) {
        if (army.stance === 'camp' || army.stance === 'retreat' || army.stance === 'siege') {
          if (army.stance === 'siege' && random() < 0.3) continue; // hold the siege
          if (army.stance === 'retreat' && army.path.length) continue;
          const target = pickAITarget(state, f, army, random);
          if (target) startAIMarch(state, f, army, target);
        }
      }
    }
  }

  // Random world events
  if (random() < 0.22) {
    const roll = random();
    const alive = Object.values(state.factions).filter(f => !f.defeated);
    if (roll < 0.22) {
      const f = alive[Math.floor(random() * alive.length)];
      if (f.id === state.playerFaction) { const bonus = 30 + Math.floor(random() * 80); f.gold += bonus; addLog(state, 'economy', `A caravan of Flemish wool merchants pays ${bonus} gold in tolls at Amberfield.`, 'economy'); }
      else addLog(state, 'chronicle', `${f.short} merchants report a bountiful harvest. Their coffers swell.`, 'economy');
    } else if (roll < 0.40) {
      const s = Object.values(state.settlements)[Math.floor(random() * Object.keys(state.settlements).length)];
      if (!s.underSiege) addLog(state, 'chronicle', `A fire sweeps the thatched quarter of ${s.name}. The townsfolk rebuild.`, 'realm');
    } else if (roll < 0.55) {
      const f = alive[Math.floor(random() * alive.length)];
      addLog(state, 'chronicle', `${f.short} holds a tournament; knights from across the realm seek glory in the lists.`, 'realm');
    } else if (roll < 0.70) {
      const aligned = alive.filter(f => f.id !== state.playerFaction && !hasWar(state, state.playerFaction, f.id));
      if (aligned.length) {
        const f = aligned[Math.floor(random() * aligned.length)];
        f.relations[state.playerFaction] = Math.min(100, (f.relations[state.playerFaction] ?? 50) + 5);
        addLog(state, 'diplomacy', `Envoys from ${f.short} are received warmly at Lion's Rest. Relations improve.`, 'diplomacy');
      }
    } else if (roll < 0.82) {
      const s = Object.values(state.settlements).find(x => x.faction === state.playerFaction && !x.underSiege);
      if (s) addLog(state, 'chronicle', `Pilgrims flock to ${s.name} for the feast day; ale flows and tempers cool.`, 'realm');
    } else {
      const f = alive.filter(f => f.id !== state.playerFaction && f.wars.length > 0)[0];
      if (f) addLog(state, 'war', `${f.short} levies fresh companies; drums beat through the night in their camps.`, 'war');
    }
  }

  // Seasonal chronicle
  if (state.day % 90 === 1 && state.day > 1) {
    addLog(state, 'season', `${season.name} of ${state.year} dawns over the realm. ${season.desc}.`, 'chronicle');
  }
  updateObjectives(state);
  return state;
}

export function ledgerForPlayer(state) { return computeLedger(state, state.playerFaction); }

export function serialize(state) {
  const copy = { ...state, pendingDecision: state.pendingDecision && ['prisoner', 'defense'].includes(state.pendingDecision.type) ? state.pendingDecision : null };
  return JSON.stringify(copy);
}

export function saveCampaign(state) {
  try { localStorage.setItem(SAVE_KEY, serialize(state)); return true; } catch { return false; }
}

export function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
}

export function loadCampaign() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.factions || !data.settlements) return null;
    return data;
  } catch { return null; }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
}

export function factionPowerLabel(state, id) {
  const f = state.factions[id];
  const s = settlementsOf(state, id).length;
  const a = armiesOf(state, id).reduce((sum, ar) => sum + armyPower(ar), 0);
  const n = s * 100 + a / 7;
  return Math.round(n);
}

export function totalMen(state, id) {
  return armiesOf(state, id).reduce((a, ar) => a + armyMen(ar), 0) + settlementsOf(state, id).reduce((a, s) => a + (s.garrison || 0), 0);
}
