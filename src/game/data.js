// ---------------------------------------------------------------------------
// MEDIEVAL CONQUEST — AGE OF KINGDOMS
// Static game data: factions, unit rosters, settlement templates, names.
// ---------------------------------------------------------------------------

export const VERSION = '1.0.0';

export const SEASONS = [
  { id: 'spring', name: 'Spring', tint: '#8fb36b', weather: 'clear', desc: 'Green fields and gentle rain' },
  { id: 'summer', name: 'Summer', tint: '#c8b06a', weather: 'clear', desc: 'Golden light and long campaigns' },
  { id: 'autumn', name: 'Autumn', tint: '#b77b43', weather: 'overcast', desc: 'Harvests, fog and cold winds' },
  { id: 'winter', name: 'Winter', tint: '#9fb4c4', weather: 'snow', desc: 'Frozen roads and frosted walls' },
];

export const FACTIONS = {
  aldermere: {
    id: 'aldermere', name: 'Kingdom of Aldermere', short: 'Aldermere', adjective: 'Aldermerian',
    color: '#2e6fb5', colorDark: '#173b69', secondary: '#e6c36a', ui: '#6ea8e6',
    leader: 'King Aldric IV', heir: 'Princess Elowen', capital: 'lionrest',
    motto: 'By Valor and Iron', trait: 'Disciplined levies, strong economy',
    sigil: 'lion', ai: 'player',
  },
  vaskoria: {
    id: 'vaskoria', name: 'Vaskorian Empire', short: 'Vaskoria', adjective: 'Vaskorian',
    color: '#a52a28', colorDark: '#561311', secondary: '#d9b36a', ui: '#e1615c',
    leader: 'Emperor Magnus Vex', heir: 'Prince Lothar Vex', capital: 'ironhelm',
    motto: 'Iron Is Our Birthright', trait: 'Heavy infantry and ruthless ambition',
    sigil: 'eagle', ai: 'aggressive',
  },
  skarnheim: {
    id: 'skarnheim', name: 'Jarldom of Skarnheim', short: 'Skarnheim', adjective: 'Skarn',
    color: '#3c818d', colorDark: '#1d424b', secondary: '#d5dde0', ui: '#73bcc7',
    leader: 'Jarl Ulfrik Stormborn', heir: 'Yrsa Ulfriksdottir', capital: 'frosthold',
    motto: 'The North Remembers', trait: 'Fierce axemen and hardy sailors',
    sigil: 'wolf', ai: 'defensive',
  },
  solmara: {
    id: 'solmara', name: 'Emirate of Solmara', short: 'Solmara', adjective: 'Solmaran',
    color: '#c09034', colorDark: '#66501a', secondary: '#2d6a55', ui: '#e3b557',
    leader: 'Emir Zahir al-Din', heir: 'Prince Karim', capital: 'qasralzahar',
    motto: 'Gold Beneath the Sun', trait: 'Swift horse archers and rich trade',
    sigil: 'sun', ai: 'trader',
  },
  braewick: {
    id: 'braewick', name: 'Duchy of Braewick', short: 'Braewick', adjective: 'Braewick',
    color: '#4f8048', colorDark: '#27422a', secondary: '#e8dfc4', ui: '#83b76a',
    leader: 'Duke Edmund Thorne', heir: 'Lady Rowena Thorne', capital: 'greywald',
    motto: 'Roots Run Deep', trait: 'Longbowmen of the ancient woods',
    sigil: 'stag', ai: 'balanced',
  },
  ostmark: {
    id: 'ostmark', name: 'Free Cities of Ostmark', short: 'Ostmark', adjective: 'Ostmarker',
    color: '#76539a', colorDark: '#3a2850', secondary: '#d7c99a', ui: '#b18fda',
    leader: 'First Consul Vittoria Sforza', heir: 'The Merchant Council', capital: 'aurelia',
    motto: 'Gold Buys Steel', trait: 'Crossbowmen, wealth and mercenaries',
    sigil: 'scales', ai: 'mercantile',
  },
};

export const FACTION_IDS = Object.keys(FACTIONS);

// // Unit classes -------------------------------------------------------------
// kind: infantry | ranged | cavalry | special
// look drives the procedural 3D models.
export const UNITS = {
  peasants: {
    id: 'peasants', name: 'Peasant Levy', cls: 'infantry', role: 'Levy', cost: 35, upkeep: 1, pop: 1,
    attack: 4, defense: 3, ranged: 0, range: 0, speed: 4.0, charge: 10, armor: 0.05, hp: 38,
    morale: 34, discipline: 0.25, count: 14, trainDays: 1, icon: 'fork',
    desc: 'Farmers pressed into service with sharpened tools. Numerous, frightened, and expendable.',
    look: { body: 'tunic', weapon: 'spear', shield: 'none', helm: 'hood' },
    abilities: ['Cheap to raise', 'Low morale', 'Weak against cavalry'],
  },
  spearmen: {
    id: 'spearmen', name: 'Spearmen', cls: 'infantry', role: 'Line Infantry', cost: 90, upkeep: 2, pop: 1,
    attack: 12, defense: 15, ranged: 0, range: 0, speed: 4.1, charge: 12, armor: 0.22, hp: 62,
    morale: 58, discipline: 0.62, count: 16, trainDays: 2, icon: 'spear',
    desc: 'Steady ranks of ash spears and iron points. The backbone of any medieval host.',
    look: { body: 'mail', weapon: 'spear', shield: 'kite', helm: 'nasal' },
    abilities: ['Braces vs cavalry', 'Shield wall', 'Hold the line'],
  },
  swordsmen: {
    id: 'swordsmen', name: 'Swordsmen', cls: 'infantry', role: 'Line Infantry', cost: 120, upkeep: 3, pop: 1,
    attack: 18, defense: 14, ranged: 0, range: 0, speed: 4.3, charge: 18, armor: 0.30, hp: 70,
    morale: 64, discipline: 0.68, count: 14, trainDays: 3, icon: 'sword',
    desc: 'Professional soldiers armed with arming swords and heater shields.',
    look: { body: 'mail', weapon: 'sword', shield: 'heater', helm: 'kettle' },
    abilities: ['Strong in melee', 'Reliable morale', 'Shield wall'],
  },
  axemen: {
    id: 'axemen', name: 'Axemen', cls: 'infantry', role: 'Shock Infantry', cost: 115, upkeep: 3, pop: 1,
    attack: 22, defense: 10, ranged: 0, range: 0, speed: 4.4, charge: 24, armor: 0.18, hp: 66,
    morale: 60, discipline: 0.5, count: 14, trainDays: 3, icon: 'axe',
    desc: 'Bearded axes cleave shields and mail alike. Fierce, but lightly protected.',
    look: { body: 'leather', weapon: 'axe', shield: 'round', helm: 'spangen' },
    abilities: ['Breaks shields', 'Powerful charge', 'Vulnerable to arrows'],
  },
  heavy_infantry: {
    id: 'heavy_infantry', name: 'Heavy Infantry', cls: 'infantry', role: 'Heavy Infantry', cost: 180, upkeep: 4, pop: 1,
    attack: 20, defense: 24, ranged: 0, range: 0, speed: 3.7, charge: 18, armor: 0.46, hp: 88,
    morale: 72, discipline: 0.76, count: 12, trainDays: 4, icon: 'helmet',
    desc: 'Veterans clad in mail hauberks, iron greaves and great helms. Difficult to kill, slow to move.',
    look: { body: 'heavy', weapon: 'sword', shield: 'heater', helm: 'great' },
    abilities: ['Heavy armour', 'Shield wall', 'Slow advance'],
  },
  shieldbearers: {
    id: 'shieldbearers', name: 'Shield Bearers', cls: 'infantry', role: 'Defensive Infantry', cost: 150, upkeep: 3, pop: 1,
    attack: 13, defense: 26, ranged: 0, range: 0, speed: 3.9, charge: 8, armor: 0.36, hp: 82,
    morale: 76, discipline: 0.86, count: 14, trainDays: 3, icon: 'shield',
    desc: 'Tower shields locked rim to rim form a wall of oak and iron. Few lines withstand a shield wall.',
    look: { body: 'heavy', weapon: 'axe', shield: 'tower', helm: 'nasal' },
    abilities: ['Tower shield wall', 'High defence', 'Protects nearby allies'],
  },
  elite_knights: {
    id: 'elite_knights', name: 'Elite Knights', cls: 'infantry', role: 'Elite Foot Knights', cost: 300, upkeep: 6, pop: 1,
    attack: 30, defense: 30, ranged: 0, range: 0, speed: 4.0, charge: 28, armor: 0.56, hp: 110,
    morale: 86, discipline: 0.9, count: 10, trainDays: 6, icon: 'crown',
    desc: 'Dismounted knights in full plate wielding greatswords. The hammer of any siege assault.',
    look: { body: 'plate', weapon: 'greatsword', shield: 'none', helm: 'great' },
    abilities: ['Elite armour', 'Devastating melee', 'Inspires allies'],
  },
  archers: {
    id: 'archers', name: 'Archers', cls: 'ranged', role: 'Ranged Infantry', cost: 85, upkeep: 2, pop: 1,
    attack: 15, defense: 6, ranged: 30, range: 78, speed: 4.2, charge: 4, armor: 0.08, hp: 48,
    morale: 50, discipline: 0.55, count: 14, trainDays: 2, icon: 'bow',
    desc: 'Shortbows loosing volleys of bodkin arrows. Deadly at range, helpless in melee.',
    look: { body: 'leather', weapon: 'bow', shield: 'none', helm: 'hood' },
    abilities: ['Volley fire', 'Weak in melee', 'Fire arrows'],
  },
  crossbowmen: {
    id: 'crossbowmen', name: 'Crossbowmen', cls: 'ranged', role: 'Ranged Infantry', cost: 110, upkeep: 3, pop: 1,
    attack: 26, defense: 9, ranged: 48, range: 66, speed: 3.9, charge: 4, armor: 0.2, hp: 54,
    morale: 55, discipline: 0.7, count: 13, trainDays: 3, icon: 'crossbow',
    desc: 'Heavy crossbows punch through mail at close range. Slow to reload, easy to learn.',
    look: { body: 'mail', weapon: 'crossbow', shield: 'none', helm: 'kettle' },
    abilities: ['Armour piercing', 'Slow reload', 'Strong on walls'],
  },
  longbowmen: {
    id: 'longbowmen', name: 'Longbowmen', cls: 'ranged', role: 'Elite Ranged', cost: 155, upkeep: 3, pop: 1,
    attack: 28, defense: 9, ranged: 42, range: 105, speed: 4.3, charge: 6, armor: 0.13, hp: 58,
    morale: 64, discipline: 0.76, count: 14, trainDays: 4, icon: 'longbow',
    desc: 'Yew longbows darken the sky with clothyard shafts. Their range dominates the battlefield.',
    look: { body: 'leather', weapon: 'longbow', shield: 'none', helm: 'hood' },
    abilities: ['Longest range', 'Rapid volleys', 'Stakes vs cavalry'],
  },
  siege_engineers: {
    id: 'siege_engineers', name: 'Siege Engineers', cls: 'ranged', role: 'Support', cost: 75, upkeep: 2, pop: 1,
    attack: 6, defense: 7, ranged: 0, range: 0, speed: 3.9, charge: 2, armor: 0.1, hp: 50,
    morale: 48, discipline: 0.6, count: 6, trainDays: 2, icon: 'hammer',
    desc: 'Carpenters and artillerists who crew trebuchets, rams and siege towers.',
    look: { body: 'leather', weapon: 'hammer', shield: 'none', helm: 'hood' },
    abilities: ['Faster siege engines', 'Repairs equipment', 'Non-combatant'],
  },
  light_cavalry: {
    id: 'light_cavalry', name: 'Light Cavalry', cls: 'cavalry', role: 'Skirmish Cavalry', cost: 140, upkeep: 4, pop: 1,
    attack: 16, defense: 9, ranged: 0, range: 0, speed: 8.6, charge: 34, armor: 0.18, hp: 70,
    morale: 60, discipline: 0.56, count: 8, trainDays: 3, icon: 'horse',
    desc: 'Fast horsemen in light mail. Ideal for chasing archers and running down routers.',
    look: { body: 'leather', weapon: 'sword', shield: 'round', helm: 'nasal', mount: 'light', mountColor: '#6b4b34' },
    abilities: ['Fast pursuit', 'Flanking bonus', 'Slowed by mud'],
  },
  heavy_cavalry: {
    id: 'heavy_cavalry', name: 'Heavy Cavalry', cls: 'cavalry', role: 'Shock Cavalry', cost: 230, upkeep: 5, pop: 1,
    attack: 28, defense: 22, ranged: 0, range: 0, speed: 8.0, charge: 56, armor: 0.48, hp: 106,
    morale: 74, discipline: 0.72, count: 8, trainDays: 5, icon: 'lance',
    desc: 'Barded warhorses and lances couched for the thundering charge. Devastating on open ground.',
    look: { body: 'heavy', weapon: 'lance', shield: 'heater', helm: 'great', mount: 'heavy', mountColor: '#3d2b22' },
    abilities: ['Devastating charge', 'Tramples archers', 'Weak in prolonged melee'],
  },
  mounted_archers: {
    id: 'mounted_archers', name: 'Mounted Archers', cls: 'cavalry', role: 'Horse Archers', cost: 190, upkeep: 4, pop: 1,
    attack: 14, defense: 10, ranged: 30, range: 72, speed: 9.2, charge: 18, armor: 0.16, hp: 68,
    morale: 62, discipline: 0.68, count: 8, trainDays: 4, icon: 'horsebow',
    desc: 'Horse archers who harry formations and vanish before the enemy can close.',
    look: { body: 'leather', weapon: 'bow', shield: 'none', helm: 'spangen', mount: 'light', mountColor: '#b08a61' },
    abilities: ['Mobile archery', 'Cannot fire while charging', 'Great vs slow infantry'],
  },
  royal_knights: {
    id: 'royal_knights', name: 'Royal Knights', cls: 'cavalry', role: 'Elite Cavalry', cost: 350, upkeep: 7, pop: 1,
    attack: 34, defense: 27, ranged: 0, range: 0, speed: 8.4, charge: 66, armor: 0.58, hp: 130,
    morale: 88, discipline: 0.86, count: 7, trainDays: 6, icon: 'crownlance',
    desc: 'The king\'s finest, in gilded plate on armoured destriers. Their charge breaks armies.',
    look: { body: 'plate', weapon: 'lance', shield: 'heater', helm: 'great', mount: 'heavy', mountColor: '#d9d2c4' },
    abilities: ['Legendary charge', 'Inspires nearby units', 'Heavy armour'],
  },
  comandres: {},
  assassins: {
    id: 'assassins', name: 'Assassins', cls: 'special', role: 'Special Operative', cost: 180, upkeep: 3, pop: 1,
    attack: 26, defense: 8, ranged: 0, range: 0, speed: 5.4, charge: 20, armor: 0.12, hp: 52,
    morale: 62, discipline: 0.8, count: 5, trainDays: 4, icon: 'dagger',
    desc: 'Shadow agents who slip through posterns to open gates and silence enemy commanders.',
    look: { body: 'leather', weapon: 'dagger', shield: 'none', helm: 'hood' },
    abilities: ['Opens gates', 'High crit chance', 'Fragile'],
  },
  scouts: {
    id: 'scouts', name: 'Scouts', cls: 'special', role: 'Reconnaissance', cost: 70, upkeep: 2, pop: 1,
    attack: 9, defense: 6, ranged: 0, range: 0, speed: 9.6, charge: 8, armor: 0.1, hp: 48,
    morale: 54, discipline: 0.55, count: 6, trainDays: 2, icon: 'eye',
    desc: 'Riders and trackers who reveal enemy movements and spring ambushes.',
    look: { body: 'leather', weapon: 'spear', shield: 'none', helm: 'hood', mount: 'light', mountColor: '#7a6650' },
    abilities: ['Reveals ambushes', 'Very fast', 'Avoids combat'],
  },
  engineers: {
    id: 'engineers', name: 'Engineers', cls: 'special', role: 'Siege Master', cost: 90, upkeep: 2, pop: 1,
    attack: 8, defense: 8, ranged: 0, range: 0, speed: 3.8, charge: 4, armor: 0.14, hp: 52,
    morale: 56, discipline: 0.68, count: 6, trainDays: 3, icon: 'wrench',
    desc: 'Masters of sapping, mining and siegecraft. They build engines faster and find weak stone.',
    look: { body: 'leather', weapon: 'hammer', shield: 'none', helm: 'kettle' },
    abilities: ['Faster wall breaking', 'Builds siege camp', 'Non-combatant'],
  },
  commanders: {
    id: 'commanders', name: 'Commanders', cls: 'special', role: 'Command Retinue', cost: 250, upkeep: 6, pop: 1,
    attack: 24, defense: 24, ranged: 0, range: 0, speed: 4.4, charge: 26, armor: 0.5, hp: 100,
    morale: 88, discipline: 0.92, count: 5, trainDays: 6, icon: 'banner',
    desc: 'A general and his household guard. Their banners steady allies and rally wavering hearts.',
    look: { body: 'plate', weapon: 'sword', shield: 'heater', helm: 'great', banner: true },
    abilities: ['Rallies allies', 'Aura of discipline', 'High morale'],
  },
  royal_guards: {
    id: 'royal_guards', name: 'Royal Guards', cls: 'special', role: 'Elite Guard', cost: 280, upkeep: 6, pop: 1,
    attack: 27, defense: 31, ranged: 0, range: 0, speed: 4.4, charge: 22, armor: 0.56, hp: 114,
    morale: 92, discipline: 0.95, count: 9, trainDays: 6, icon: 'shieldcrown',
    desc: 'Sworn shields of the crown in gilded plate. They never break, and never retreat unless ordered.',
    look: { body: 'plate', weapon: 'sword', shield: 'tower', helm: 'great', banner: true },
    abilities: ['Unbreakable morale', 'Tower shield wall', 'Bodyguards'],
  },
};
delete UNITS.comandres;

export const UNIT_LIST = Object.values(UNITS);

export const UNIT_ICONS = {
  fork: 'M7 3l3 5-2 1 3 12h-2L7 9 5 8z', // fallback simple
};

// Settlement templates for the campaign map (world units 0..1200 x 0..800)
export const SETTLEMENT_TEMPLATES = [
  // Aldermere (player)
  { id: 'lionrest', name: "Lion's Rest", type: 'castle', faction: 'aldermere', x: 302, y: 398, capital: true, pop: 4200, fort: 4, garrison: 130, order: 84, prosperity: 72, trait: 'Royal Seat', seed: 11 },
  { id: 'eastwatch', name: 'Eastwatch', type: 'fortress', faction: 'aldermere', x: 405, y: 300, pop: 1400, fort: 3, garrison: 85, order: 78, prosperity: 48, trait: 'Border Watch', seed: 23 },
  { id: 'amberfield', name: 'Amberfield', type: 'city', faction: 'aldermere', x: 255, y: 478, pop: 8600, fort: 2, garrison: 45, order: 76, prosperity: 84, trait: 'Golden Granary', seed: 37 },
  { id: 'millbrook', name: 'Millbrook', type: 'village', faction: 'aldermere', x: 358, y: 476, pop: 950, fort: 0, garrison: 12, order: 82, prosperity: 55, trait: 'Watermills', seed: 41 },
  { id: 'highgarden', name: 'Highgarden', type: 'town', faction: 'aldermere', x: 214, y: 346, pop: 3100, fort: 1, garrison: 30, order: 80, prosperity: 64, trait: 'Vineyards', seed: 43 },
  { id: 'ravenrock', name: 'Ravenrock', type: 'castle', faction: 'aldermere', x: 206, y: 470, pop: 1200, fort: 2, garrison: 60, order: 75, prosperity: 44, trait: 'Cliff Fortress', seed: 47 },

  // Vaskoria
  { id: 'greywater', name: 'Greywater Castle', type: 'castle', faction: 'vaskoria', x: 526, y: 362, pop: 2400, fort: 4, garrison: 150, order: 68, prosperity: 52, trait: 'The Grey Bastion', seed: 53, objective: true },
  { id: 'ironhelm', name: 'Ironhelm', type: 'castle', faction: 'vaskoria', x: 834, y: 296, capital: true, pop: 7400, fort: 5, garrison: 190, order: 70, prosperity: 78, trait: 'Imperial Citadel', seed: 59 },
  { id: 'drakeford', name: 'Drakeford', type: 'town', faction: 'vaskoria', x: 690, y: 246, pop: 2800, fort: 1, garrison: 32, order: 66, prosperity: 58, trait: 'River Crossing', seed: 61 },
  { id: 'ashford', name: 'Ashford', type: 'town', faction: 'vaskoria', x: 612, y: 462, pop: 3300, fort: 1, garrison: 35, order: 62, prosperity: 60, trait: 'Charcoal Kilns', seed: 67 },
  { id: 'redcrag', name: 'Redcrag', type: 'fortress', faction: 'vaskoria', x: 952, y: 418, pop: 1500, fort: 3, garrison: 80, order: 68, prosperity: 42, trait: 'Iron Mines', seed: 71 },
  { id: 'grimhollow', name: 'Grimhollow', type: 'village', faction: 'vaskoria', x: 760, y: 470, pop: 880, fort: 0, garrison: 12, order: 58, prosperity: 40, trait: 'Timber Camps', seed: 73 },
  { id: 'stormwatch', name: 'Stormwatch', type: 'castle', faction: 'vaskoria', x: 1014, y: 268, pop: 1600, fort: 3, garrison: 75, order: 69, prosperity: 45, trait: 'Sea Cliffs', seed: 79 },

  // Skarnheim
  { id: 'frosthold', name: 'Frosthold', type: 'castle', faction: 'skarnheim', x: 548, y: 92, capital: true, pop: 5200, fort: 4, garrison: 150, order: 82, prosperity: 60, trait: 'Hall of Jarls', seed: 83 },
  { id: 'icefjord', name: 'Icefjord', type: 'town', faction: 'skarnheim', x: 402, y: 112, pop: 2400, fort: 1, garrison: 30, order: 80, prosperity: 58, trait: 'Whale Road', seed: 89 },
  { id: 'ravenheim', name: 'Ravenheim', type: 'fortress', faction: 'skarnheim', x: 714, y: 118, pop: 1300, fort: 3, garrison: 70, order: 78, prosperity: 44, trait: 'Shield Wall', seed: 97 },
  { id: 'snowmere', name: 'Snowmere', type: 'village', faction: 'skarnheim', x: 280, y: 132, pop: 760, fort: 0, garrison: 10, order: 84, prosperity: 42, trait: 'Fur Traders', seed: 101 },
  { id: 'shieldhall', name: 'Shieldhall', type: 'town', faction: 'skarnheim', x: 862, y: 132, pop: 2200, fort: 1, garrison: 28, order: 76, prosperity: 52, trait: 'Warrior Guild', seed: 103 },

  // Solmara
  { id: 'qasralzahar', name: 'Qasr al-Zahar', type: 'city', faction: 'solmara', x: 906, y: 590, capital: true, pop: 9800, fort: 4, garrison: 135, order: 80, prosperity: 88, trait: 'City of a Thousand Domes', seed: 107 },
  { id: 'dunewatch', name: 'Dunewatch', type: 'fortress', faction: 'solmara', x: 766, y: 632, pop: 1300, fort: 3, garrison: 65, order: 76, prosperity: 46, trait: 'Desert Gate', seed: 109 },
  { id: 'saffrongate', name: 'Saffron Gate', type: 'town', faction: 'solmara', x: 1018, y: 520, pop: 3000, fort: 1, garrison: 30, order: 78, prosperity: 72, trait: 'Spice Road', seed: 113 },
  { id: 'miraj', name: 'Miraj Oasis', type: 'village', faction: 'solmara', x: 674, y: 698, pop: 980, fort: 0, garrison: 11, order: 82, prosperity: 55, trait: 'Palm Groves', seed: 127 },
  { id: 'sunspire', name: 'Sunspire', type: 'castle', faction: 'solmara', x: 1092, y: 638, pop: 1800, fort: 3, garrison: 70, order: 78, prosperity: 60, trait: 'Observatory', seed: 131 },

  // Braewick
  { id: 'greywald', name: 'Greywald', type: 'castle', faction: 'braewick', x: 376, y: 642, capital: true, pop: 3600, fort: 4, garrison: 120, order: 80, prosperity: 62, trait: 'Heart of the Wood', seed: 137 },
  { id: 'thornbury', name: 'Thornbury', type: 'town', faction: 'braewick', x: 254, y: 602, pop: 2600, fort: 1, garrison: 28, order: 78, prosperity: 55, trait: 'Herbalists', seed: 139 },
  { id: 'eldertree', name: 'Eldertree', type: 'village', faction: 'braewick', x: 456, y: 692, pop: 840, fort: 0, garrison: 10, order: 84, prosperity: 48, trait: 'Ancient Grove', seed: 149 },
  { id: 'dunmoor', name: 'Dunmoor', type: 'fortress', faction: 'braewick', x: 548, y: 578, pop: 1400, fort: 3, garrison: 68, order: 76, prosperity: 44, trait: 'Moorland Watch', seed: 151 },

  // Ostmark
  { id: 'aurelia', name: 'Aurelia', type: 'city', faction: 'ostmark', x: 1076, y: 388, capital: true, pop: 11200, fort: 4, garrison: 130, order: 74, prosperity: 94, trait: 'Queen of Cities', seed: 157 },
  { id: 'seagate', name: 'Seagate', type: 'fortress', faction: 'ostmark', x: 1132, y: 304, pop: 1900, fort: 3, garrison: 70, order: 76, prosperity: 68, trait: 'Harbour Chains', seed: 163 },
  { id: 'vintners', name: "Vintner's Rest", type: 'town', faction: 'ostmark', x: 1042, y: 502, pop: 3200, fort: 1, garrison: 30, order: 74, prosperity: 80, trait: 'Wine and Song', seed: 167 },
  { id: 'copperholm', name: 'Copperholm', type: 'village', faction: 'ostmark', x: 1118, y: 556, pop: 1050, fort: 0, garrison: 12, order: 72, prosperity: 64, trait: 'Copper Works', seed: 173 },
];

export const ROAD_LINKS = [
  ['lionrest', 'eastwatch'], ['lionrest', 'amberfield'], ['lionrest', 'highgarden'], ['lionrest', 'ravenrock'],
  ['amberfield', 'millbrook'], ['millbrook', 'greywater'], ['eastwatch', 'greywater'], ['eastwatch', 'drakeford'],
  ['lionrest', 'millbrook'], ['highgarden', 'amberfield'], ['eastwatch', 'highgarden'],
  ['greywater', 'drakeford'], ['greywater', 'ashford'], ['greywater', 'dunmoor'], ['drakeford', 'ironhelm'],
  ['drakeford', 'frosthold'], ['ironhelm', 'redcrag'], ['ironhelm', 'grimhollow'], ['redcrag', 'aurelia'],
  ['ashford', 'grimhollow'], ['ashford', 'dunmoor'], ['grimhollow', 'qasralzahar'], ['grimhollow', 'vintners'],
  ['frosthold', 'icefjord'], ['frosthold', 'ravenheim'], ['icefjord', 'snowmere'], ['frosthold', 'shieldhall'],
  ['ravenheim', 'shieldhall'], ['ravenheim', 'ironhelm'],
  ['qasralzahar', 'dunewatch'], ['qasralzahar', 'saffrongate'], ['qasralzahar', 'miraj'], ['qasralzahar', 'sunspire'],
  ['saffrongate', 'vintners'], ['dunewatch', 'miraj'], ['dunewatch', 'dunmoor'], ['sunspire', 'copperholm'],
  ['greywald', 'thornbury'], ['greywald', 'eldertree'], ['greywald', 'dunmoor'], ['thornbury', 'amberfield'],
  ['thornbury', 'ravenrock'], ['dunmoor', 'millbrook'], ['eldertree', 'dunewatch'],
  ['aurelia', 'seagate'], ['aurelia', 'vintners'], ['aurelia', 'redcrag'], ['vintners', 'copperholm'], ['seagate', 'shieldhall'],
];

// Coastline (clockwise) used by the strategic map painter.
export const COASTLINE = [
  [136, 0], [154, 74], [122, 158], [132, 236], [176, 292], [148, 372], [186, 448],
  [226, 526], [286, 584], [350, 636], [412, 690], [462, 736], [512, 772], [570, 790],
  [1200, 790], [1200, 0],
];

export const RIVERS = [
  [[668, 30], [644, 116], [664, 186], [638, 246], [604, 312], [590, 396], [556, 474], [526, 546], [574, 620], [610, 704], [584, 790]],
  [[948, 160], [912, 228], [900, 300], [878, 370], [852, 438], [868, 506], [922, 554], [1004, 590], [1042, 676], [1062, 790]],
  [[330, 168], [354, 236], [388, 300], [366, 380], [388, 452], [372, 520], [352, 590], [370, 654], [392, 716]],
];

export const MOUNTAINS = [
  // [x, y, scale, rotation]
  [480, 148, 1.1, 0.1], [516, 128, 0.8, -0.2], [676, 70, 0.9, 0.3], [742, 92, 1.25, 0.15], [780, 68, 0.8, -0.1],
  [922, 88, 1.1, 0.2], [1060, 90, 0.9, 0.3], [1156, 128, 1.3, 0.1], [1170, 196, 0.9, -0.2],
  [560, 258, 0.72, 0.2], [586, 240, 0.55, -0.1], [932, 484, 0.8, 0.1], [976, 500, 0.55, 0.2],
  [596, 540, 0.8, 0.1], [630, 556, 0.6, -0.2], [1136, 674, 1.05, 0.1], [1106, 692, 0.7, -0.1], [1170, 704, 0.85, 0.2],
  [450, 214, 0.6, 0.4], [414, 230, 0.5, -0.3],
];

export const FORESTS = [
  // [x, y, radius, density]
  [338, 602, 62, 30], [404, 668, 50, 24], [272, 650, 42, 18], [452, 590, 42, 16],
  [700, 160, 54, 24], [788, 140, 42, 16], [912, 156, 44, 16], [326, 156, 42, 16],
  [640, 420, 36, 14], [720, 524, 42, 16], [986, 312, 34, 12], [1018, 238, 36, 12],
  [182, 392, 34, 12], [136, 262, 38, 14], [804, 370, 34, 12], [640, 594, 32, 11],
];

export const BUILDINGS = {
  farm: { id: 'farm', name: 'Farmsteads', icon: 'wheat', max: 4, cost: 220, desc: '+18% food and +4 prosperity per level.', buildDays: 5 },
  barracks: { id: 'barracks', name: 'Barracks', icon: 'sword', max: 3, cost: 280, desc: '+20 garrison cap, cheaper recruitment, faster training.', buildDays: 6 },
  walls: { id: 'walls', name: 'Curtain Walls', icon: 'tower', max: 4, cost: 360, desc: '+1 fortification level and stronger defenders.', buildDays: 8 },
  smithy: { id: 'smithy', name: 'Blacksmith', icon: 'anvil', max: 3, cost: 260, desc: '+8% melee damage and +6% armour for recruited troops.', buildDays: 5 },
  market: { id: 'market', name: 'Market & Mint', icon: 'coin', max: 4, cost: 240, desc: '+18% tax income and +6 prosperity per level.', buildDays: 5 },
  walls_upgrade: { id: 'walls_upgrade', name: 'Fortify Castle', icon: 'crown', max: 5, cost: 420, desc: 'Raise fortification level by 1 (max 5).', buildDays: 9 },
  mill: { id: 'mill', name: 'Granary & Mill', icon: 'grain', max: 2, cost: 160, desc: '+10 food storage and +10 public order per level.', buildDays: 4 },
  church: { id: 'church', name: 'Abbey', icon: 'cross', max: 2, cost: 200, desc: '+12 public order per level and slowly restores loyalty.', buildDays: 6 },
  walls_simple: { id: 'walls_simple', name: 'Palisade', icon: 'wall', max: 2, cost: 140, desc: '+1 fortification and +12 defence.', buildDays: 4 },
};

export const TAX_LEVELS = {
  low: { id: 'low', name: 'Low', income: 0.72, order: 2.2, desc: 'The people bless your name.' },
  normal: { id: 'normal', name: 'Fair', income: 1.0, order: 0, desc: 'The customary tithe.' },
  high: { id: 'high', name: 'High', income: 1.38, order: -2.0, desc: 'Full coffers, grumbling townsfolk.' },
};

export const CHARACTER_NAMES = [
  ['Sir Gareth Thorne', 'Veteran commander, unbending in the shield wall'],
  ['Lady Isolde Vance', 'Master of horse, famed for thunderous charges'],
  ['Sir Baldwin Crow', 'Old siege master, lame in one leg'],
  ['Dame Mirella Ashby', 'Quick-minded quartermaster and spymaster'],
  ['Sir Roland Greaves', 'Young, proud, and hungry for glory'],
  ['Father Anselm', 'Warrior-priest who steels wavering hearts'],
  ['Sir Edric Marsh', 'Bowman turned captain, patient and cold'],
  ['Lady Maud Ravensworth', 'Iron-willed castellian and governor'],
  ['Sir Owain Blackwater', 'Mercenary captain with a checkered past'],
  ['Dame Cecily Folksworth', 'Healer and keeper of the royal stores'],
  ['Sir Tristan Hale', 'Master of the siege train'],
  ['Lady Agnes Wren', 'Sharp-tongued diplomat and treasurer'],
];

export const ENEMY_GENERALS = [
  { id: 'otto', name: 'Baron Otto Vex', title: 'Warden of Greywater', skill: 7, trait: 'Ruthless', seed: 1 },
  { id: 'lothar', name: 'Sir Lothar Krieg', title: 'The Black Lance', skill: 8, trait: 'Reckless', seed: 2 },
  { id: 'gerhardt', name: 'Captain Gerhardt Falk', title: 'Iron Captain', skill: 6, trait: 'Stubborn', seed: 3 },
  { id: 'ulfrik', name: 'Ulfrik Stormborn', title: 'Jarl of the North', skill: 8, trait: 'Fearless', seed: 4 },
  { id: 'zahir', name: 'Emir Zahir al-Din', title: 'The Golden Falcon', skill: 7, trait: 'Cunning', seed: 5 },
  { id: 'edmund', name: 'Duke Edmund Thorne', title: 'The Old Boar', skill: 7, trait: 'Steadfast', seed: 6 },
  { id: 'vittoria', name: 'Vittoria Sforza', title: 'First Consul', skill: 6, trait: 'Scheming', seed: 7 },
];

export const BATTLE_CRIES = ['For Aldermere!', 'Hold the line!', 'Loose!', 'Forward!', 'With me!', 'No quarter!', 'Shields up!', 'By the King!'];
export const ENEMY_CRIES = ['For the Empire!', 'Break them!', 'Hold the walls!', 'Loose arrows!', 'Vaskoria endures!', 'Slay the king\'s dogs!'];

export function getSeason(day) {
  return SEASONS[Math.floor((day % 360) / 90) % 4];
}

export function yearOf(day) {
  return 1287 + Math.floor(day / 360);
}

export function seasonDay(day) {
  return (Math.floor(day) % 90) + 1;
}

export const SIEGE_LAYOUTS = [
  { name: 'Concentric Fortress', desc: 'A mighty keep behind two rings of curtain wall.', tiers: 2 },
  { name: 'Riverside Bastion', desc: 'A wide moat and a narrow approach make this a bloody place to die.', tiers: 1 },
  { name: 'The Grey Bastion', desc: 'Twin gate towers, high curtain walls and a deep dry moat.', tiers: 1 },
];

export const SETTLEMENT_ICONS = { castle: '♜', fortress: '♜', city: '♛', town: '⚑', village: '⌂', abbey: '✠' };
