(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Bu="1.0.0",zu=[{id:"spring",name:"Spring",tint:"#8fb36b",weather:"clear",desc:"Green fields and gentle rain"},{id:"summer",name:"Summer",tint:"#c8b06a",weather:"clear",desc:"Golden light and long campaigns"},{id:"autumn",name:"Autumn",tint:"#b77b43",weather:"overcast",desc:"Harvests, fog and cold winds"},{id:"winter",name:"Winter",tint:"#9fb4c4",weather:"snow",desc:"Frozen roads and frosted walls"}],Ze={aldermere:{id:"aldermere",name:"Kingdom of Aldermere",short:"Aldermere",adjective:"Aldermerian",color:"#2e6fb5",colorDark:"#173b69",secondary:"#e6c36a",ui:"#6ea8e6",leader:"King Aldric IV",heir:"Princess Elowen",capital:"lionrest",motto:"By Valor and Iron",trait:"Disciplined levies, strong economy",sigil:"lion",ai:"player"},vaskoria:{id:"vaskoria",name:"Vaskorian Empire",short:"Vaskoria",adjective:"Vaskorian",color:"#a52a28",colorDark:"#561311",secondary:"#d9b36a",ui:"#e1615c",leader:"Emperor Magnus Vex",heir:"Prince Lothar Vex",capital:"ironhelm",motto:"Iron Is Our Birthright",trait:"Heavy infantry and ruthless ambition",sigil:"eagle",ai:"aggressive"},skarnheim:{id:"skarnheim",name:"Jarldom of Skarnheim",short:"Skarnheim",adjective:"Skarn",color:"#3c818d",colorDark:"#1d424b",secondary:"#d5dde0",ui:"#73bcc7",leader:"Jarl Ulfrik Stormborn",heir:"Yrsa Ulfriksdottir",capital:"frosthold",motto:"The North Remembers",trait:"Fierce axemen and hardy sailors",sigil:"wolf",ai:"defensive"},solmara:{id:"solmara",name:"Emirate of Solmara",short:"Solmara",adjective:"Solmaran",color:"#c09034",colorDark:"#66501a",secondary:"#2d6a55",ui:"#e3b557",leader:"Emir Zahir al-Din",heir:"Prince Karim",capital:"qasralzahar",motto:"Gold Beneath the Sun",trait:"Swift horse archers and rich trade",sigil:"sun",ai:"trader"},braewick:{id:"braewick",name:"Duchy of Braewick",short:"Braewick",adjective:"Braewick",color:"#4f8048",colorDark:"#27422a",secondary:"#e8dfc4",ui:"#83b76a",leader:"Duke Edmund Thorne",heir:"Lady Rowena Thorne",capital:"greywald",motto:"Roots Run Deep",trait:"Longbowmen of the ancient woods",sigil:"stag",ai:"balanced"},ostmark:{id:"ostmark",name:"Free Cities of Ostmark",short:"Ostmark",adjective:"Ostmarker",color:"#76539a",colorDark:"#3a2850",secondary:"#d7c99a",ui:"#b18fda",leader:"First Consul Vittoria Sforza",heir:"The Merchant Council",capital:"aurelia",motto:"Gold Buys Steel",trait:"Crossbowmen, wealth and mercenaries",sigil:"scales",ai:"mercantile"}},Ki=Object.keys(Ze),xn={peasants:{id:"peasants",name:"Peasant Levy",cls:"infantry",role:"Levy",cost:35,upkeep:1,pop:1,attack:4,defense:3,ranged:0,range:0,speed:4,charge:10,armor:.05,hp:38,morale:34,discipline:.25,count:14,trainDays:1,icon:"fork",desc:"Farmers pressed into service with sharpened tools. Numerous, frightened, and expendable.",look:{body:"tunic",weapon:"spear",shield:"none",helm:"hood"},abilities:["Cheap to raise","Low morale","Weak against cavalry"]},spearmen:{id:"spearmen",name:"Spearmen",cls:"infantry",role:"Line Infantry",cost:90,upkeep:2,pop:1,attack:12,defense:15,ranged:0,range:0,speed:4.1,charge:12,armor:.22,hp:62,morale:58,discipline:.62,count:16,trainDays:2,icon:"spear",desc:"Steady ranks of ash spears and iron points. The backbone of any medieval host.",look:{body:"mail",weapon:"spear",shield:"kite",helm:"nasal"},abilities:["Braces vs cavalry","Shield wall","Hold the line"]},swordsmen:{id:"swordsmen",name:"Swordsmen",cls:"infantry",role:"Line Infantry",cost:120,upkeep:3,pop:1,attack:18,defense:14,ranged:0,range:0,speed:4.3,charge:18,armor:.3,hp:70,morale:64,discipline:.68,count:14,trainDays:3,icon:"sword",desc:"Professional soldiers armed with arming swords and heater shields.",look:{body:"mail",weapon:"sword",shield:"heater",helm:"kettle"},abilities:["Strong in melee","Reliable morale","Shield wall"]},axemen:{id:"axemen",name:"Axemen",cls:"infantry",role:"Shock Infantry",cost:115,upkeep:3,pop:1,attack:22,defense:10,ranged:0,range:0,speed:4.4,charge:24,armor:.18,hp:66,morale:60,discipline:.5,count:14,trainDays:3,icon:"axe",desc:"Bearded axes cleave shields and mail alike. Fierce, but lightly protected.",look:{body:"leather",weapon:"axe",shield:"round",helm:"spangen"},abilities:["Breaks shields","Powerful charge","Vulnerable to arrows"]},heavy_infantry:{id:"heavy_infantry",name:"Heavy Infantry",cls:"infantry",role:"Heavy Infantry",cost:180,upkeep:4,pop:1,attack:20,defense:24,ranged:0,range:0,speed:3.7,charge:18,armor:.46,hp:88,morale:72,discipline:.76,count:12,trainDays:4,icon:"helmet",desc:"Veterans clad in mail hauberks, iron greaves and great helms. Difficult to kill, slow to move.",look:{body:"heavy",weapon:"sword",shield:"heater",helm:"great"},abilities:["Heavy armour","Shield wall","Slow advance"]},shieldbearers:{id:"shieldbearers",name:"Shield Bearers",cls:"infantry",role:"Defensive Infantry",cost:150,upkeep:3,pop:1,attack:13,defense:26,ranged:0,range:0,speed:3.9,charge:8,armor:.36,hp:82,morale:76,discipline:.86,count:14,trainDays:3,icon:"shield",desc:"Tower shields locked rim to rim form a wall of oak and iron. Few lines withstand a shield wall.",look:{body:"heavy",weapon:"axe",shield:"tower",helm:"nasal"},abilities:["Tower shield wall","High defence","Protects nearby allies"]},elite_knights:{id:"elite_knights",name:"Elite Knights",cls:"infantry",role:"Elite Foot Knights",cost:300,upkeep:6,pop:1,attack:30,defense:30,ranged:0,range:0,speed:4,charge:28,armor:.56,hp:110,morale:86,discipline:.9,count:10,trainDays:6,icon:"crown",desc:"Dismounted knights in full plate wielding greatswords. The hammer of any siege assault.",look:{body:"plate",weapon:"greatsword",shield:"none",helm:"great"},abilities:["Elite armour","Devastating melee","Inspires allies"]},archers:{id:"archers",name:"Archers",cls:"ranged",role:"Ranged Infantry",cost:85,upkeep:2,pop:1,attack:15,defense:6,ranged:30,range:78,speed:4.2,charge:4,armor:.08,hp:48,morale:50,discipline:.55,count:14,trainDays:2,icon:"bow",desc:"Shortbows loosing volleys of bodkin arrows. Deadly at range, helpless in melee.",look:{body:"leather",weapon:"bow",shield:"none",helm:"hood"},abilities:["Volley fire","Weak in melee","Fire arrows"]},crossbowmen:{id:"crossbowmen",name:"Crossbowmen",cls:"ranged",role:"Ranged Infantry",cost:110,upkeep:3,pop:1,attack:26,defense:9,ranged:48,range:66,speed:3.9,charge:4,armor:.2,hp:54,morale:55,discipline:.7,count:13,trainDays:3,icon:"crossbow",desc:"Heavy crossbows punch through mail at close range. Slow to reload, easy to learn.",look:{body:"mail",weapon:"crossbow",shield:"none",helm:"kettle"},abilities:["Armour piercing","Slow reload","Strong on walls"]},longbowmen:{id:"longbowmen",name:"Longbowmen",cls:"ranged",role:"Elite Ranged",cost:155,upkeep:3,pop:1,attack:28,defense:9,ranged:42,range:105,speed:4.3,charge:6,armor:.13,hp:58,morale:64,discipline:.76,count:14,trainDays:4,icon:"longbow",desc:"Yew longbows darken the sky with clothyard shafts. Their range dominates the battlefield.",look:{body:"leather",weapon:"longbow",shield:"none",helm:"hood"},abilities:["Longest range","Rapid volleys","Stakes vs cavalry"]},siege_engineers:{id:"siege_engineers",name:"Siege Engineers",cls:"ranged",role:"Support",cost:75,upkeep:2,pop:1,attack:6,defense:7,ranged:0,range:0,speed:3.9,charge:2,armor:.1,hp:50,morale:48,discipline:.6,count:6,trainDays:2,icon:"hammer",desc:"Carpenters and artillerists who crew trebuchets, rams and siege towers.",look:{body:"leather",weapon:"hammer",shield:"none",helm:"hood"},abilities:["Faster siege engines","Repairs equipment","Non-combatant"]},light_cavalry:{id:"light_cavalry",name:"Light Cavalry",cls:"cavalry",role:"Skirmish Cavalry",cost:140,upkeep:4,pop:1,attack:16,defense:9,ranged:0,range:0,speed:8.6,charge:34,armor:.18,hp:70,morale:60,discipline:.56,count:8,trainDays:3,icon:"horse",desc:"Fast horsemen in light mail. Ideal for chasing archers and running down routers.",look:{body:"leather",weapon:"sword",shield:"round",helm:"nasal",mount:"light",mountColor:"#6b4b34"},abilities:["Fast pursuit","Flanking bonus","Slowed by mud"]},heavy_cavalry:{id:"heavy_cavalry",name:"Heavy Cavalry",cls:"cavalry",role:"Shock Cavalry",cost:230,upkeep:5,pop:1,attack:28,defense:22,ranged:0,range:0,speed:8,charge:56,armor:.48,hp:106,morale:74,discipline:.72,count:8,trainDays:5,icon:"lance",desc:"Barded warhorses and lances couched for the thundering charge. Devastating on open ground.",look:{body:"heavy",weapon:"lance",shield:"heater",helm:"great",mount:"heavy",mountColor:"#3d2b22"},abilities:["Devastating charge","Tramples archers","Weak in prolonged melee"]},mounted_archers:{id:"mounted_archers",name:"Mounted Archers",cls:"cavalry",role:"Horse Archers",cost:190,upkeep:4,pop:1,attack:14,defense:10,ranged:30,range:72,speed:9.2,charge:18,armor:.16,hp:68,morale:62,discipline:.68,count:8,trainDays:4,icon:"horsebow",desc:"Horse archers who harry formations and vanish before the enemy can close.",look:{body:"leather",weapon:"bow",shield:"none",helm:"spangen",mount:"light",mountColor:"#b08a61"},abilities:["Mobile archery","Cannot fire while charging","Great vs slow infantry"]},royal_knights:{id:"royal_knights",name:"Royal Knights",cls:"cavalry",role:"Elite Cavalry",cost:350,upkeep:7,pop:1,attack:34,defense:27,ranged:0,range:0,speed:8.4,charge:66,armor:.58,hp:130,morale:88,discipline:.86,count:7,trainDays:6,icon:"crownlance",desc:"The king's finest, in gilded plate on armoured destriers. Their charge breaks armies.",look:{body:"plate",weapon:"lance",shield:"heater",helm:"great",mount:"heavy",mountColor:"#d9d2c4"},abilities:["Legendary charge","Inspires nearby units","Heavy armour"]},comandres:{},assassins:{id:"assassins",name:"Assassins",cls:"special",role:"Special Operative",cost:180,upkeep:3,pop:1,attack:26,defense:8,ranged:0,range:0,speed:5.4,charge:20,armor:.12,hp:52,morale:62,discipline:.8,count:5,trainDays:4,icon:"dagger",desc:"Shadow agents who slip through posterns to open gates and silence enemy commanders.",look:{body:"leather",weapon:"dagger",shield:"none",helm:"hood"},abilities:["Opens gates","High crit chance","Fragile"]},scouts:{id:"scouts",name:"Scouts",cls:"special",role:"Reconnaissance",cost:70,upkeep:2,pop:1,attack:9,defense:6,ranged:0,range:0,speed:9.6,charge:8,armor:.1,hp:48,morale:54,discipline:.55,count:6,trainDays:2,icon:"eye",desc:"Riders and trackers who reveal enemy movements and spring ambushes.",look:{body:"leather",weapon:"spear",shield:"none",helm:"hood",mount:"light",mountColor:"#7a6650"},abilities:["Reveals ambushes","Very fast","Avoids combat"]},engineers:{id:"engineers",name:"Engineers",cls:"special",role:"Siege Master",cost:90,upkeep:2,pop:1,attack:8,defense:8,ranged:0,range:0,speed:3.8,charge:4,armor:.14,hp:52,morale:56,discipline:.68,count:6,trainDays:3,icon:"wrench",desc:"Masters of sapping, mining and siegecraft. They build engines faster and find weak stone.",look:{body:"leather",weapon:"hammer",shield:"none",helm:"kettle"},abilities:["Faster wall breaking","Builds siege camp","Non-combatant"]},commanders:{id:"commanders",name:"Commanders",cls:"special",role:"Command Retinue",cost:250,upkeep:6,pop:1,attack:24,defense:24,ranged:0,range:0,speed:4.4,charge:26,armor:.5,hp:100,morale:88,discipline:.92,count:5,trainDays:6,icon:"banner",desc:"A general and his household guard. Their banners steady allies and rally wavering hearts.",look:{body:"plate",weapon:"sword",shield:"heater",helm:"great",banner:!0},abilities:["Rallies allies","Aura of discipline","High morale"]},royal_guards:{id:"royal_guards",name:"Royal Guards",cls:"special",role:"Elite Guard",cost:280,upkeep:6,pop:1,attack:27,defense:31,ranged:0,range:0,speed:4.4,charge:22,armor:.56,hp:114,morale:92,discipline:.95,count:9,trainDays:6,icon:"shieldcrown",desc:"Sworn shields of the crown in gilded plate. They never break, and never retreat unless ordered.",look:{body:"plate",weapon:"sword",shield:"tower",helm:"great",banner:!0},abilities:["Unbreakable morale","Tower shield wall","Bodyguards"]}};delete xn.comandres;const Gu=[{id:"lionrest",name:"Lion's Rest",type:"castle",faction:"aldermere",x:302,y:398,capital:!0,pop:4200,fort:4,garrison:130,order:84,prosperity:72,trait:"Royal Seat",seed:11},{id:"eastwatch",name:"Eastwatch",type:"fortress",faction:"aldermere",x:405,y:300,pop:1400,fort:3,garrison:85,order:78,prosperity:48,trait:"Border Watch",seed:23},{id:"amberfield",name:"Amberfield",type:"city",faction:"aldermere",x:255,y:478,pop:8600,fort:2,garrison:45,order:76,prosperity:84,trait:"Golden Granary",seed:37},{id:"millbrook",name:"Millbrook",type:"village",faction:"aldermere",x:358,y:476,pop:950,fort:0,garrison:12,order:82,prosperity:55,trait:"Watermills",seed:41},{id:"highgarden",name:"Highgarden",type:"town",faction:"aldermere",x:214,y:346,pop:3100,fort:1,garrison:30,order:80,prosperity:64,trait:"Vineyards",seed:43},{id:"ravenrock",name:"Ravenrock",type:"castle",faction:"aldermere",x:206,y:470,pop:1200,fort:2,garrison:60,order:75,prosperity:44,trait:"Cliff Fortress",seed:47},{id:"greywater",name:"Greywater Castle",type:"castle",faction:"vaskoria",x:526,y:362,pop:2400,fort:4,garrison:150,order:68,prosperity:52,trait:"The Grey Bastion",seed:53,objective:!0},{id:"ironhelm",name:"Ironhelm",type:"castle",faction:"vaskoria",x:834,y:296,capital:!0,pop:7400,fort:5,garrison:190,order:70,prosperity:78,trait:"Imperial Citadel",seed:59},{id:"drakeford",name:"Drakeford",type:"town",faction:"vaskoria",x:690,y:246,pop:2800,fort:1,garrison:32,order:66,prosperity:58,trait:"River Crossing",seed:61},{id:"ashford",name:"Ashford",type:"town",faction:"vaskoria",x:612,y:462,pop:3300,fort:1,garrison:35,order:62,prosperity:60,trait:"Charcoal Kilns",seed:67},{id:"redcrag",name:"Redcrag",type:"fortress",faction:"vaskoria",x:952,y:418,pop:1500,fort:3,garrison:80,order:68,prosperity:42,trait:"Iron Mines",seed:71},{id:"grimhollow",name:"Grimhollow",type:"village",faction:"vaskoria",x:760,y:470,pop:880,fort:0,garrison:12,order:58,prosperity:40,trait:"Timber Camps",seed:73},{id:"stormwatch",name:"Stormwatch",type:"castle",faction:"vaskoria",x:1014,y:268,pop:1600,fort:3,garrison:75,order:69,prosperity:45,trait:"Sea Cliffs",seed:79},{id:"frosthold",name:"Frosthold",type:"castle",faction:"skarnheim",x:548,y:92,capital:!0,pop:5200,fort:4,garrison:150,order:82,prosperity:60,trait:"Hall of Jarls",seed:83},{id:"icefjord",name:"Icefjord",type:"town",faction:"skarnheim",x:402,y:112,pop:2400,fort:1,garrison:30,order:80,prosperity:58,trait:"Whale Road",seed:89},{id:"ravenheim",name:"Ravenheim",type:"fortress",faction:"skarnheim",x:714,y:118,pop:1300,fort:3,garrison:70,order:78,prosperity:44,trait:"Shield Wall",seed:97},{id:"snowmere",name:"Snowmere",type:"village",faction:"skarnheim",x:280,y:132,pop:760,fort:0,garrison:10,order:84,prosperity:42,trait:"Fur Traders",seed:101},{id:"shieldhall",name:"Shieldhall",type:"town",faction:"skarnheim",x:862,y:132,pop:2200,fort:1,garrison:28,order:76,prosperity:52,trait:"Warrior Guild",seed:103},{id:"qasralzahar",name:"Qasr al-Zahar",type:"city",faction:"solmara",x:906,y:590,capital:!0,pop:9800,fort:4,garrison:135,order:80,prosperity:88,trait:"City of a Thousand Domes",seed:107},{id:"dunewatch",name:"Dunewatch",type:"fortress",faction:"solmara",x:766,y:632,pop:1300,fort:3,garrison:65,order:76,prosperity:46,trait:"Desert Gate",seed:109},{id:"saffrongate",name:"Saffron Gate",type:"town",faction:"solmara",x:1018,y:520,pop:3e3,fort:1,garrison:30,order:78,prosperity:72,trait:"Spice Road",seed:113},{id:"miraj",name:"Miraj Oasis",type:"village",faction:"solmara",x:674,y:698,pop:980,fort:0,garrison:11,order:82,prosperity:55,trait:"Palm Groves",seed:127},{id:"sunspire",name:"Sunspire",type:"castle",faction:"solmara",x:1092,y:638,pop:1800,fort:3,garrison:70,order:78,prosperity:60,trait:"Observatory",seed:131},{id:"greywald",name:"Greywald",type:"castle",faction:"braewick",x:376,y:642,capital:!0,pop:3600,fort:4,garrison:120,order:80,prosperity:62,trait:"Heart of the Wood",seed:137},{id:"thornbury",name:"Thornbury",type:"town",faction:"braewick",x:254,y:602,pop:2600,fort:1,garrison:28,order:78,prosperity:55,trait:"Herbalists",seed:139},{id:"eldertree",name:"Eldertree",type:"village",faction:"braewick",x:456,y:692,pop:840,fort:0,garrison:10,order:84,prosperity:48,trait:"Ancient Grove",seed:149},{id:"dunmoor",name:"Dunmoor",type:"fortress",faction:"braewick",x:548,y:578,pop:1400,fort:3,garrison:68,order:76,prosperity:44,trait:"Moorland Watch",seed:151},{id:"aurelia",name:"Aurelia",type:"city",faction:"ostmark",x:1076,y:388,capital:!0,pop:11200,fort:4,garrison:130,order:74,prosperity:94,trait:"Queen of Cities",seed:157},{id:"seagate",name:"Seagate",type:"fortress",faction:"ostmark",x:1132,y:304,pop:1900,fort:3,garrison:70,order:76,prosperity:68,trait:"Harbour Chains",seed:163},{id:"vintners",name:"Vintner's Rest",type:"town",faction:"ostmark",x:1042,y:502,pop:3200,fort:1,garrison:30,order:74,prosperity:80,trait:"Wine and Song",seed:167},{id:"copperholm",name:"Copperholm",type:"village",faction:"ostmark",x:1118,y:556,pop:1050,fort:0,garrison:12,order:72,prosperity:64,trait:"Copper Works",seed:173}],Hu=[["lionrest","eastwatch"],["lionrest","amberfield"],["lionrest","highgarden"],["lionrest","ravenrock"],["amberfield","millbrook"],["millbrook","greywater"],["eastwatch","greywater"],["eastwatch","drakeford"],["lionrest","millbrook"],["highgarden","amberfield"],["eastwatch","highgarden"],["greywater","drakeford"],["greywater","ashford"],["greywater","dunmoor"],["drakeford","ironhelm"],["drakeford","frosthold"],["ironhelm","redcrag"],["ironhelm","grimhollow"],["redcrag","aurelia"],["ashford","grimhollow"],["ashford","dunmoor"],["grimhollow","qasralzahar"],["grimhollow","vintners"],["frosthold","icefjord"],["frosthold","ravenheim"],["icefjord","snowmere"],["frosthold","shieldhall"],["ravenheim","shieldhall"],["ravenheim","ironhelm"],["qasralzahar","dunewatch"],["qasralzahar","saffrongate"],["qasralzahar","miraj"],["qasralzahar","sunspire"],["saffrongate","vintners"],["dunewatch","miraj"],["dunewatch","dunmoor"],["sunspire","copperholm"],["greywald","thornbury"],["greywald","eldertree"],["greywald","dunmoor"],["thornbury","amberfield"],["thornbury","ravenrock"],["dunmoor","millbrook"],["eldertree","dunewatch"],["aurelia","seagate"],["aurelia","vintners"],["aurelia","redcrag"],["vintners","copperholm"],["seagate","shieldhall"]],Ws=[[136,0],[154,74],[122,158],[132,236],[176,292],[148,372],[186,448],[226,526],[286,584],[350,636],[412,690],[462,736],[512,772],[570,790],[1200,790],[1200,0]],Vu=[[[668,30],[644,116],[664,186],[638,246],[604,312],[590,396],[556,474],[526,546],[574,620],[610,704],[584,790]],[[948,160],[912,228],[900,300],[878,370],[852,438],[868,506],[922,554],[1004,590],[1042,676],[1062,790]],[[330,168],[354,236],[388,300],[366,380],[388,452],[372,520],[352,590],[370,654],[392,716]]],Wu=[[480,148,1.1,.1],[516,128,.8,-.2],[676,70,.9,.3],[742,92,1.25,.15],[780,68,.8,-.1],[922,88,1.1,.2],[1060,90,.9,.3],[1156,128,1.3,.1],[1170,196,.9,-.2],[560,258,.72,.2],[586,240,.55,-.1],[932,484,.8,.1],[976,500,.55,.2],[596,540,.8,.1],[630,556,.6,-.2],[1136,674,1.05,.1],[1106,692,.7,-.1],[1170,704,.85,.2],[450,214,.6,.4],[414,230,.5,-.3]],$u=[[338,602,62,30],[404,668,50,24],[272,650,42,18],[452,590,42,16],[700,160,54,24],[788,140,42,16],[912,156,44,16],[326,156,42,16],[640,420,36,14],[720,524,42,16],[986,312,34,12],[1018,238,36,12],[182,392,34,12],[136,262,38,14],[804,370,34,12],[640,594,32,11]],Xi={farm:{id:"farm",name:"Farmsteads",icon:"wheat",max:4,cost:220,desc:"+18% food and +4 prosperity per level.",buildDays:5},barracks:{id:"barracks",name:"Barracks",icon:"sword",max:3,cost:280,desc:"+20 garrison cap, cheaper recruitment, faster training.",buildDays:6},walls:{id:"walls",name:"Curtain Walls",icon:"tower",max:4,cost:360,desc:"+1 fortification level and stronger defenders.",buildDays:8},smithy:{id:"smithy",name:"Blacksmith",icon:"anvil",max:3,cost:260,desc:"+8% melee damage and +6% armour for recruited troops.",buildDays:5},market:{id:"market",name:"Market & Mint",icon:"coin",max:4,cost:240,desc:"+18% tax income and +6 prosperity per level.",buildDays:5},walls_upgrade:{id:"walls_upgrade",name:"Fortify Castle",icon:"crown",max:5,cost:420,desc:"Raise fortification level by 1 (max 5).",buildDays:9},mill:{id:"mill",name:"Granary & Mill",icon:"grain",max:2,cost:160,desc:"+10 food storage and +10 public order per level.",buildDays:4},church:{id:"church",name:"Abbey",icon:"cross",max:2,cost:200,desc:"+12 public order per level and slowly restores loyalty.",buildDays:6},walls_simple:{id:"walls_simple",name:"Palisade",icon:"wall",max:2,cost:140,desc:"+1 fortification and +12 defence.",buildDays:4}},gi={low:{id:"low",name:"Low",income:.72,order:2.2,desc:"The people bless your name."},normal:{id:"normal",name:"Fair",income:1,order:0,desc:"The customary tithe."},high:{id:"high",name:"High",income:1.38,order:-2,desc:"Full coffers, grumbling townsfolk."}},qu=[["Sir Gareth Thorne","Veteran commander, unbending in the shield wall"],["Lady Isolde Vance","Master of horse, famed for thunderous charges"],["Sir Baldwin Crow","Old siege master, lame in one leg"],["Dame Mirella Ashby","Quick-minded quartermaster and spymaster"],["Sir Roland Greaves","Young, proud, and hungry for glory"],["Father Anselm","Warrior-priest who steels wavering hearts"],["Sir Edric Marsh","Bowman turned captain, patient and cold"],["Lady Maud Ravensworth","Iron-willed castellian and governor"],["Sir Owain Blackwater","Mercenary captain with a checkered past"],["Dame Cecily Folksworth","Healer and keeper of the royal stores"],["Sir Tristan Hale","Master of the siege train"],["Lady Agnes Wren","Sharp-tongued diplomat and treasurer"]],xc=[{id:"otto",name:"Baron Otto Vex",title:"Warden of Greywater",skill:7,trait:"Ruthless",seed:1},{id:"lothar",name:"Sir Lothar Krieg",title:"The Black Lance",skill:8,trait:"Reckless",seed:2},{id:"gerhardt",name:"Captain Gerhardt Falk",title:"Iron Captain",skill:6,trait:"Stubborn",seed:3},{id:"ulfrik",name:"Ulfrik Stormborn",title:"Jarl of the North",skill:8,trait:"Fearless",seed:4},{id:"zahir",name:"Emir Zahir al-Din",title:"The Golden Falcon",skill:7,trait:"Cunning",seed:5},{id:"edmund",name:"Duke Edmund Thorne",title:"The Old Boar",skill:7,trait:"Steadfast",seed:6},{id:"vittoria",name:"Vittoria Sforza",title:"First Consul",skill:6,trait:"Scheming",seed:7}];function Mn(i){return zu[Math.floor(i%360/90)%4]}function ns(i){return 1287+Math.floor(i/360)}function wl(i){return Math.floor(i)%90+1}const bc=[{name:"Concentric Fortress",desc:"A mighty keep behind two rings of curtain wall.",tiers:2},{name:"Riverside Bastion",desc:"A wide moat and a narrow approach make this a bloody place to die.",tiers:1},{name:"The Grey Bastion",desc:"Twin gate towers, high curtain walls and a deep dry moat.",tiers:1}],Xu={castle:"♜",fortress:"♜",city:"♛",town:"⚑",village:"⌂",abbey:"✠"},rs="aldermere",Tl="medieval-conquest-save-v1",Mc=i=>JSON.parse(JSON.stringify(i));function bi(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function El(i){return{type:i,strength:1}}function Zt(i){let e=0;for(const[t,n]of Object.entries(i.roster)){const s=xn[t];if(s)for(const a of n)e+=Math.round((a.strength||0)*s.count)}return e}function _n(i){let e=0;for(const[n,s]of Object.entries(i.roster)){const a=xn[n];if(a)for(const r of s)e+=(r.strength||0)*(a.cost+a.attack*2.5+a.defense*2.5)}const t=.55+(i.supply??100)/220+(i.morale??80)/400;return e*t}function nd(i){let e=99;for(const[t,n]of Object.entries(i.roster)){const s=xn[t];if(s)for(const a of n)(a.strength||0)>.05&&(e=Math.min(e,s.speed))}return e>50&&(e=4),4.5+e*1.1}function Al(i){const e=i.fortLevel??i.fort??0;return(i.garrison||0)*4.2+e*55+(i.wallBonus||0)*18+20}function Cl(i){const t=(i.buildings||{}).market||0,n=gi[i.tax||"normal"]||gi.normal,s=i.order<30?.55:i.order<50?.8:1,a=i.pop*.00235*(.55+(i.prosperity||50)/110);return Math.round(a*(1+t*.18)*n.income*s*10)/10}function Rl(i){const t=(i.buildings||{}).farm||0,n={village:9,town:6,city:3,castle:3,fortress:2,abbey:4}[i.type]||2;return Math.round((n*(1+t*.18)-(i.garrison||0)*.018)*10)/10}function li(i){const e={};for(const[t,n]of Object.entries(i))e[t]=Array.from({length:n},()=>El(t));return e}const ws={aldermere:{heavy_infantry:2,shieldbearers:2,longbowmen:2,spearmen:1,light_cavalry:1},vaskoria:{heavy_infantry:3,swordsmen:2,crossbowmen:2,spearmen:2,heavy_cavalry:2},skarnheim:{axemen:3,spearmen:2,archers:2,light_cavalry:1,shieldbearers:1},solmara:{spearmen:2,archers:2,mounted_archers:2,light_cavalry:2,swordsmen:1},braewick:{longbowmen:3,spearmen:2,shieldbearers:2,light_cavalry:1},ostmark:{crossbowmen:3,heavy_infantry:2,spearmen:2,light_cavalry:1,swordsmen:1}};function Yu(i=1287){const e={};for(const d of Ki){const u=Mc(Ze[d]);u.gold=d==="aldermere"?1480:1100+(i*7+d.length*53)%500,u.food=d==="aldermere"?860:700+(i*3+d.length*31)%350,u.renown=d==="aldermere"?38:30+(i+d.length*11)%35,u.relations={},u.wars=[],u.allies=[],u.trade=[],u.aiTimer=4+d.length%5,u.diploTimer=12+d.length%9,u.defeated=!1,e[d]=u}const t=(d,u,f)=>{e[d].relations[u]=f,e[u].relations[d]=f};for(const d of Ki)for(const u of Ki)d!==u&&(e[d].relations[u]=50);t("aldermere","vaskoria",8),t("aldermere","braewick",86),t("aldermere","skarnheim",62),t("aldermere","solmara",46),t("aldermere","ostmark",58),t("vaskoria","braewick",12),t("vaskoria","solmara",74),t("vaskoria","ostmark",38),t("vaskoria","skarnheim",28),t("skarnheim","ostmark",72),t("braewick","skarnheim",55),t("braewick","solmara",45),t("solmara","ostmark",40);const n=(d,u)=>{e[d].wars.includes(u)||e[d].wars.push(u),e[u].wars.includes(d)||e[u].wars.push(d),e[d].allies=e[d].allies.filter(f=>f!==u),e[u].allies=e[u].allies.filter(f=>f!==d),e[d].trade=e[d].trade.filter(f=>f!==u),e[u].trade=e[u].trade.filter(f=>f!==d),e[d].relations[u]=Math.min(e[d].relations[u]??50,5),e[u].relations[d]=Math.min(e[u].relations[d]??50,5)},s=(d,u)=>{e[d].allies.includes(u)||e[d].allies.push(u),e[u].allies.includes(d)||e[u].allies.push(d),e[d].relations[u]=Math.max(e[d].relations[u]??50,76),e[u].relations[d]=Math.max(e[u].relations[d]??50,76)},a=(d,u)=>{e[d].trade.includes(u)||e[d].trade.push(u),e[u].trade.includes(d)||e[u].trade.push(d)};n("aldermere","vaskoria"),n("braewick","vaskoria"),s("aldermere","braewick"),s("vaskoria","solmara"),s("skarnheim","ostmark"),a("aldermere","skarnheim"),a("aldermere","ostmark"),a("solmara","ostmark"),a("skarnheim","braewick");const r={};for(const d of Gu){const u=Mc(d);u.fortLevel=u.fort||0,u.maxFort=Math.min(5,Math.max(2,(u.fort||0)+2)),u.buildings={farm:0,barracks:1,market:u.type==="city"||u.type==="town"?1:0,smithy:0,mill:0,church:0},(u.type==="castle"||u.type==="fortress")&&(u.buildings.barracks=2),u.maxGarrison=100+(u.fortLevel||0)*45+u.buildings.barracks*20,u.construction=null,u.tax="normal",u.governor=null,u.underSiege=null,u.unrestTimer=0,u.justConquered=0,u.lastIncome=Cl(u),u.lastFood=Rl(u),r[u.id]=u}const o={};qu.slice(0,8).forEach(([d,u],f)=>{const p="hero"+f;o[p]={id:p,name:d,bio:u,faction:rs,skill:4+(i+f*3)%5,loyalty:68+(i+f*7)%28,trait:["Tactician","Cavalry Leader","Siege Master","Steward","Steadfast","Rallying Banner","Quartermaster","Diplomat"][f%8],assignedSettlement:null,assignedArmy:null,alive:!0,isPlayer:f===0}}),o.hero0.assignedArmy="lionhost";for(const d of xc)o[d.id]={...d,faction:null,assignedSettlement:null,assignedArmy:null,alive:!0,bio:d.title};o.otto.faction="vaskoria",o.otto.assignedSettlement="greywater",o.lothar.faction="vaskoria",o.lothar.assignedArmy="ironlegion",o.gerhardt.faction="vaskoria",o.gerhardt.assignedArmy="secondhost",o.ulfrik.faction="skarnheim",o.ulfrik.assignedArmy="skarnishield",o.zahir.faction="solmara",o.zahir.assignedArmy="sunriders",o.edmund.faction="braewick",o.edmund.assignedArmy="woodwardens",o.vittoria.faction="ostmark",o.vittoria.assignedArmy="goldcompany";for(const d of Object.values(r))if(d.faction!==rs&&d.capital){const u=xc.find(f=>o[f.id].faction===d.faction);u&&(d.governor=u.id,o[u.id].assignedArmy=null,o[u.id].assignedSettlement=d.id)}const l={},c=(d,u,f,p,y,g,v,b={})=>{l[d]={id:d,name:u,faction:f,x:p,y,general:g,roster:v,path:[],target:null,targetType:null,stance:"camp",morale:88,supply:100,speed:nd({roster:v}),besieging:null,camped:!1,retreatUntil:0,lastBattle:null,...b},g&&(o[g].assignedArmy=d)};c("lionhost","The Lion Host",rs,470,388,"hero0",li({heavy_infantry:2,shieldbearers:2,longbowmen:2,royal_knights:1,light_cavalry:1,siege_engineers:1}),{stance:"siege",besieging:"greywater",target:"greywater",targetType:"settlement",camped:!0}),c("eastwatch_host","The Eastern Watch",rs,406,306,"hero1",li({spearmen:2,swordsmen:1,archers:2,light_cavalry:1}),{camped:!0,target:"eastwatch",targetType:"settlement"}),c("royal_reserve","Royal Reserve",rs,300,396,"hero2",li({peasants:1,spearmen:1,crossbowmen:1,swordsmen:1}),{camped:!0,target:"lionrest",targetType:"settlement"}),c("ironlegion","The Iron Legion","vaskoria",612,372,"lothar",li(ws.vaskoria),{morale:86}),c("secondhost","Second Vaskorian Host","vaskoria",822,314,"gerhardt",li({heavy_infantry:2,crossbowmen:2,light_cavalry:2,spearmen:2}),{camped:!0,target:"ironhelm",targetType:"settlement"}),c("skarnishield","The Skarn Shieldwall","skarnheim",556,108,"ulfrik",li(ws.skarnheim),{camped:!0,target:"frosthold",targetType:"settlement"}),c("sunriders","The Sun Riders","solmara",898,584,"zahir",li(ws.solmara),{camped:!0,target:"qasralzahar",targetType:"settlement"}),c("woodwardens","The Woodland Wardens","braewick",388,632,"edmund",li(ws.braewick),{camped:!0,target:"greywald",targetType:"settlement"}),c("goldcompany","The Golden Company","ostmark",1064,398,"vittoria",li(ws.ostmark),{camped:!0,target:"aurelia",targetType:"settlement"}),r.greywater.underSiege={armyId:"lionhost",days:2,progress:8,cutOff:!0};const h={version:1,seed:i,day:1,year:1287,playerFaction:rs,factions:e,settlements:r,armies:l,characters:o,log:[],pendingDecision:null,stats:{battlesWon:0,battlesLost:0,menLost:0,menSlain:0,castlesTaken:0,goldEarned:0},objectives:[{id:"greywater",title:"Break the Grey Bastion",desc:"Storm or starve Greywater Castle.",done:!1,progress:"Host encamped before the walls"},{id:"realm",title:"A Realm of Seven",desc:"Hold seven settlements in the name of Aldermere.",done:!1,progress:"6 / 7 settlements"},{id:"fame",title:"Legend of the Age",desc:"Earn 80 renown through victory and rule.",done:!1,progress:"38 / 80 renown"}],settings:{battleSize:"standard",quality:"auto",music:.55,sfx:.75,difficulty:"normal"},activeTab:"map",selection:null,mapZoom:1,mapX:0,mapY:0,online:!1};return tt(h,"chronicle","The Lion Host encamps before Greywater Castle. The border burns.","war"),tt(h,"chronicle","Emperor Magnus Vex vows to hang the Lion banner from Ironhelm's highest tower.","diplomacy"),tt(h,"economy","Tax collectors report full coffers across Aldermere. 1,480 gold in the treasury.","economy"),h}function tt(i,e,t,n="chronicle"){i.log.unshift({day:i.day,season:Mn(i.day).name,kind:e,text:t,tag:n}),i.log.length>90&&(i.log.length=90)}function Sn(i,e,t){return!!i.factions[e]?.wars.includes(t)}function Sc(i,e,t){return!!i.factions[e]?.allies.includes(t)}function id(i,e,t){if(e===t||Sn(i,e,t))return;const n=i.factions[e],s=i.factions[t];!n||!s||n.defeated||s.defeated||(n.wars.push(t),s.wars.push(e),n.allies=n.allies.filter(a=>a!==t),s.allies=s.allies.filter(a=>a!==e),n.trade=n.trade.filter(a=>a!==t),s.trade=s.trade.filter(a=>a!==e),n.relations[t]=3,s.relations[e]=3,tt(i,"war",`${n.name} and ${s.name} are now at war!`,"diplomacy"))}function So(i,e,t){const n=i.factions[e],s=i.factions[t];if(!(!n||!s)){n.wars=n.wars.filter(a=>a!==t),s.wars=s.wars.filter(a=>a!==e),n.relations[t]=Math.max(28,n.relations[t]||28),s.relations[e]=n.relations[t];for(const a of Object.values(i.settlements))if(a.underSiege){const r=i.armies[a.underSiege.armyId];r&&(r.faction===e&&a.faction===t||r.faction===t&&a.faction===e)&&(a.underSiege=null,r.besieging=null,r.stance="camp")}tt(i,"peace",`${n.short} and ${s.short} have signed a truce.`,"diplomacy")}}function sd(i,e,t){const n=i.factions[e],s=i.factions[t];!n||!s||(n.wars=n.wars.filter(a=>a!==t),s.wars=s.wars.filter(a=>a!==e),n.allies.includes(t)||n.allies.push(t),s.allies.includes(e)||s.allies.push(e),n.relations[t]=84,s.relations[e]=84,tt(i,"alliance",`${n.short} and ${s.short} have sworn an alliance.`,"diplomacy"))}function Dn(i,e){return Object.values(i.settlements).filter(t=>t.faction===e)}function qn(i,e){return Object.values(i.armies).filter(t=>t.faction===e)}function Zu(i,e,t,n=1){const s=i.armies[e],a=xn[t],r=i.factions[i.playerFaction];if(!s||!a||s.faction!==i.playerFaction)return{ok:!1,msg:"No such host."};if(s.besieging||s.stance==="march")return{ok:!1,msg:"The host is on campaign. Recruit in a friendly settlement."};const o=Dn(i,i.playerFaction).find(h=>Math.hypot(h.x-s.x,h.y-s.y)<26);if(!o)return{ok:!1,msg:"Move the host to one of your settlements to recruit."};const c=Math.round(a.cost*n*1);if(r.gold<c)return{ok:!1,msg:"Not enough gold in the treasury."};if(Zt(s)+a.count*n>520)return{ok:!1,msg:"The host cannot feed more men."};r.gold-=c,s.roster[t]=s.roster[t]||[];for(let h=0;h<n;h++)s.roster[t].push(El(t));return tt(i,"army",`${n} company of ${a.name} joins ${s.name} at ${o.name}.`,"army"),{ok:!0,msg:`${a.name} recruited.`}}function Ku(i,e,t){const n=i.armies[e];if(!n)return{ok:!1,msg:"No host."};const s=n.roster[t];return!s||!s.length?{ok:!1,msg:"No such company."}:(s.pop(),s.length||delete n.roster[t],tt(i,"army",`A company of ${xn[t].name} was disbanded from ${n.name}.`,"army"),{ok:!0,msg:"Company disbanded."})}function Ju(i,e){const t=i.armies[e],n=i.factions[i.playerFaction];if(!t)return{ok:!1,msg:"No host."};if(t.stance!=="camp"||t.besieging)return{ok:!1,msg:"The host must be in camp to drill."};const s=140;return n.gold<s?{ok:!1,msg:"Training costs 140 gold."}:(n.gold-=s,t.morale=Math.min(100,(t.morale||80)+8),t.supply=Math.min(100,(t.supply||80)+6),tt(i,"army",`Drill sergeants put ${t.name} through three days of hard training. Morale rises.`,"army"),{ok:!0,msg:"The host drills under the morning sun. Morale restored."})}function Qu(i,e,t){const n=i.armies[e],s=i.characters[t];if(!n||!s||s.faction!==i.playerFaction||!s.alive)return{ok:!1,msg:"Unavailable."};if(s.assignedArmy&&s.assignedArmy!==e)return{ok:!1,msg:`${s.name} already commands another host.`};if(s.assignedSettlement){const a=i.settlements[s.assignedSettlement];a&&(a.governor=null),s.assignedSettlement=null}return n.general&&i.characters[n.general]&&(i.characters[n.general].assignedArmy=null),n.general=t,s.assignedArmy=e,n.morale=Math.min(100,(n.morale||80)+4),tt(i,"army",`${s.name} takes command of ${n.name}.`,"army"),{ok:!0,msg:`${s.name} appointed.`}}function ju(i,e,t){const n=i.settlements[e],s=i.characters[t];if(!n||!s||s.faction!==i.playerFaction||!s.alive)return{ok:!1,msg:"Unavailable."};if(s.assignedArmy)return{ok:!1,msg:`${s.name} commands a host in the field.`};if(s.assignedSettlement&&s.assignedSettlement!==e){const a=i.settlements[s.assignedSettlement];a&&(a.governor=null)}return n.governor&&i.characters[n.governor]&&(i.characters[n.governor].assignedSettlement=null),n.governor=t,s.assignedSettlement=e,n.order=Math.min(100,n.order+3+s.skill),tt(i,"realm",`${s.name} is appointed governor of ${n.name}.`,"realm"),{ok:!0,msg:`${s.name} now governs ${n.name}.`}}function ef(i,e,t){const n=i.settlements[e];return!n||n.faction!==i.playerFaction?{ok:!1,msg:"Not your settlement."}:(n.tax=t,tt(i,"realm",`Taxes in ${n.name} set to ${gi[t].name}.`,"realm"),{ok:!0,msg:`${gi[t].name} taxes in ${n.name}.`})}function tf(i,e,t){const n=i.settlements[e],s=Xi[t],a=i.factions[i.playerFaction];if(!n||!s||n.faction!==i.playerFaction)return{ok:!1,msg:"Not available."};if(n.construction)return{ok:!1,msg:`${n.name} is already building ${Xi[n.construction.id]?.name}.`};if(t==="walls_upgrade"){if((n.fortLevel||0)>=5)return{ok:!1,msg:"These walls can rise no higher."}}else if((n.buildings[t]||0)>=s.max)return{ok:!1,msg:`${s.name} is already at its height.`};return a.gold<s.cost?{ok:!1,msg:`Need ${s.cost} gold for ${s.name}.`}:(a.gold-=s.cost,n.construction={id:t,daysLeft:s.buildDays,total:s.buildDays},tt(i,"realm",`Masons and carpenters begin ${s.name} at ${n.name}.`,"realm"),{ok:!0,msg:`Construction begun: ${s.name}.`})}function nf(i,e){const t=i.settlements[e],n=i.factions[i.playerFaction];return!t||t.faction!==i.playerFaction?{ok:!1,msg:"Not your settlement."}:n.gold<120?{ok:!1,msg:"Need 120 gold for the garrison's harsh justice."}:(n.gold-=120,t.order=Math.min(100,t.order+24),t.unrestTimer=0,tt(i,"realm",`Order is restored in ${t.name} with steel and stern justice.`,"realm"),{ok:!0,msg:`Order restored in ${t.name}.`})}function $s(i,e,t,n,s=null,a=null){const r=i.armies[e];if(!r||r.faction!==i.playerFaction)return{ok:!1,msg:"Not your host."};if(r.besieging){const l=i.settlements[r.besieging];l&&l.underSiege?.armyId===e&&(l.underSiege=null),r.besieging=null}r.path=[{x:t,y:n}],r.target=s,r.targetType=a,r.stance="march",r.camped=!1;const o=a==="settlement"&&s?i.settlements[s]?.name:a==="army"&&s?i.armies[s]?.name:"the open country";return tt(i,"army",`${r.name} strikes camp and marches for ${o}.`,"army"),{ok:!0,msg:`Marching on ${o}.`}}function sf(i,e,t){const n=i.armies[e],s=i.settlements[t];return!n||!s?{ok:!1,msg:"Unavailable."}:s.faction===n.faction?{ok:!1,msg:"That is your own settlement."}:(n.besieging=t,n.stance="siege",n.camped=!0,n.target=t,n.targetType="settlement",n.x=s.x-18,n.y=s.y+8,n.path=[],s.underSiege={armyId:e,days:0,progress:5,cutOff:!0},tt(i,"war",`${n.name} encircles ${s.name}, cutting off roads and supplies.`,"war"),{ok:!0,msg:`${s.name} is invested. Starvation will do its work.`})}function af(i,e){const t=i.armies[e];if(!t||!t.besieging)return{ok:!1,msg:"No siege to lift."};const n=i.settlements[t.besieging];return n&&n.underSiege?.armyId===e&&(n.underSiege=null),t.besieging=null,t.stance="camp",t.camped=!0,tt(i,"army",`${t.name} lifts the siege and withdraws to camp.`,"army"),{ok:!0,msg:"Siege lifted."}}function rf(i,e,t){const n=i.armies[e],s=i.settlements[t];if(!n||!s)return{ok:!1,msg:"Unavailable."};const a=_n(n)/Math.max(1,Al(s)*(s.underSiege?1-Math.min(.45,s.underSiege.progress/240):1)),r=Math.min(.85,Math.max(.05,(a-.65)*.55+(s.underSiege?s.underSiege.progress/280:0)+(s.order<40?.12:0)));return Math.random()<r?(mr(i,s.id,n.faction,Math.round((s.garrison||0)*.45),"surrender"),tt(i,"victory",`${s.name} opens its gates to ${n.faction===i.playerFaction?"your host":i.factions[n.faction].short}. The garrison is spared.`,"war"),{ok:!0,accepted:!0,msg:`${s.name} has surrendered!`}):(s.order=Math.max(0,s.order-5),tt(i,"war",`The defenders of ${s.name} scorn your terms. Their answer is a volley of arrows.`,"war"),{ok:!0,accepted:!1,msg:"The defenders refuse to yield."})}function mr(i,e,t,n=60,s="assault"){const a=i.settlements[e];if(!a)return;const r=a.faction;if(a.faction=t,a.garrison=Math.max(20,Math.round(n)),a.order=Math.max(25,Math.round(55-(s==="assault"?14:4)+(i.settings.difficulty==="easy"?10:0))),a.prosperity=Math.max(20,a.prosperity-(s==="assault"?12:4)),a.underSiege=null,a.justConquered=20,a.tax="normal",a.buildings.market=Math.min(2,a.buildings.market||0),a.governor&&i.characters[a.governor]){const o=i.characters[a.governor];o.assignedSettlement=null,o.assignedArmy=null,o.faction===r&&(o.faction=t,o.loyalty=35),a.governor=null}t===i.playerFaction&&(i.stats.castlesTaken+=a.type==="castle"||a.type==="fortress"||a.type==="city"?1:0,i.factions[i.playerFaction].renown+=a.type==="castle"?14:a.type==="village"?3:8);for(const o of Object.values(i.armies))o.besieging===e&&o.faction===t&&(o.besieging=null,o.stance="camp",o.camped=!0,o.x=a.x-8,o.y=a.y+6,o.path=[],o.target=a.id,o.targetType="settlement");if(r!==t){const o=i.factions[r],l=i.factions[t];o&&Object.keys(i.settlements).filter(c=>i.settlements[c].faction===r).length===0&&(o.defeated=!0,o.wars=[],o.allies=[],tt(i,"war",`The ${o.name} has fallen. Its banners are cast into the dust.`,"war")),l&&(l.relations[r]=Math.min(l.relations[r]??5,4)),tt(i,l&&l.id===i.playerFaction?"victory":"war",`${l?l.short:t} ${s==="surrender"?"receives the surrender of":"seizes"} ${a.name}!`,"war")}ni(i)}function ni(i){const e=i.factions[i.playerFaction],t=Dn(i,i.playerFaction).length,n=i.objectives;if(!n)return;const s=i.settlements.greywater;n[0].done=s.faction===i.playerFaction,n[0].progress=n[0].done?"Greywater has fallen to the Lion":s.underSiege?`Under siege — day ${s.underSiege.days}`:`Held by ${Ze[s.faction].short}`,n[1].done=t>=7,n[1].progress=`${Math.min(t,7)} / 7 settlements`,n[2].done=e.renown>=80,n[2].progress=`${Math.round(e.renown)} / 80 renown`}function of(i,e,t){const n=i.factions[i.playerFaction],s=t.victory,a=e.armyId?i.armies[e.armyId]:null,r=e.settlementId?i.settlements[e.settlementId]:null;if(e.side==="attacker"){if(a){for(const[o,l]of Object.entries(t.casualties||{}))for(const c of a.roster[o]||[])c.strength=Math.max(0,c.strength-l);for(const o of Object.keys(a.roster))a.roster[o]=a.roster[o].filter(l=>l.strength>.04),a.roster[o].length||delete a.roster[o];if(a.morale=s?Math.min(100,a.morale+5):Math.max(18,a.morale-18),a.supply=Math.max(12,a.supply-14),a.lastBattle={victory:s,day:i.day,place:e.targetName},t.generalSlain){const o=i.characters[a.general];o&&(o.alive=!1,o.assignedArmy=null),a.general=null,tt(i,"war",`Black tidings: your general has fallen at ${e.targetName}.`,"war")}}if(s){if(r){const o=r.faction,l=Math.max(25,Math.round((r.garrison||80)*.15+(t.alliesSurvived||0)*.25+25));mr(i,r.id,i.playerFaction,l,"assault");const c=i.characters[e.enemyGeneralId];i.pendingDecision={type:"prisoner",settlementId:r.id,enemyGeneralId:c?c.id:null,enemyGeneralName:c?c.name:e.enemyGeneralName||"the enemy captain",text:`${r.name} is yours. ${c?c.name:"The enemy captain"} was dragged from the keep in chains.`,oldFaction:o},ni(i)}n.renown+=Math.round(8+(e.settlementId?10:4)),n.gold+=Math.round(120+(e.settlementId?240:60)),i.stats.battlesWon++}else{if(n.renown=Math.max(0,n.renown-5),i.stats.battlesLost++,a){const o=Dn(i,i.playerFaction);if(o.length){let l=o[0],c=1e9;for(const h of o){const d=Math.hypot(h.x-a.x,h.y-a.y);d<c&&(c=d,l=h)}a.x=l.x-12,a.y=l.y+8,a.target=l.id,a.targetType="settlement"}if(a.besieging){const l=i.settlements[a.besieging];l?.underSiege?.armyId===a.id&&(l.underSiege=null)}a.besieging=null,a.stance="camp",a.camped=!0,a.path=[],Zt(a)<15&&tt(i,"war",`${a.name} is broken and scattered. Its remnants limp home.`,"war")}r&&r.underSiege&&(r.underSiege.progress=Math.max(0,r.underSiege.progress-15))}}else if(s){if(r){const o=r.underSiege?i.armies[r.underSiege.armyId]:null;if(o){for(const[l,c]of Object.entries(o.roster)){for(const h of c)h.strength*=.58;o.roster[l]=c.filter(h=>h.strength>.06),o.roster[l].length||delete o.roster[l]}Object.keys(o.roster).length===0?delete i.armies[o.id]:(o.x=Math.max(20,o.x-70),o.path=[{x:o.x,y:o.y}],o.stance="march",o.target=null)}r.underSiege=null}n.renown+=12,n.gold+=180,i.stats.battlesWon++}else r&&mr(i,r.id,e.enemyFaction,90,"assault"),n.renown=Math.max(0,n.renown-8),i.stats.battlesLost++;return i.stats.menLost+=t.casualties?Object.values(t.casualties).reduce((o,l)=>o+l,0):0,i.stats.menSlain+=t.enemyLosses||0,ni(i),i}function wc(i,e){const t=i.pendingDecision;if(!t||t.type!=="prisoner")return;const n=t.enemyGeneralId?i.characters[t.enemyGeneralId]:null,s=i.settlements[t.settlementId];if(n)if(e){n.alive=!1,n.faction=null,i.factions[i.playerFaction].renown+=3;for(const a of Object.values(i.factions))a.relations[i.playerFaction]!==void 0&&(a.relations[i.playerFaction]=Math.max(0,a.relations[i.playerFaction]-4));tt(i,"war",`${n.name} was executed before the gates of ${s.name}. Word of it spreads swiftly.`,"war")}else n.faction=i.playerFaction,n.assignedSettlement=null,n.assignedArmy=null,n.loyalty=30,s&&(s.order=Math.min(100,s.order+6)),i.factions[i.playerFaction].renown+=5,tt(i,"realm",`${n.name} is imprisoned in the dungeons of ${s.name}. The garrison is overawed.`,"realm");i.pendingDecision=null,ni(i)}function lf(i){const e=i.pendingDecision;if(!e||e.type!=="defense")return null;i.pendingDecision=null;const t=i.settlements[e.settlementId],n=i.armies[e.armyId];if(!t||!n)return ni(i),!1;const s=bi(i.seed*7919+i.day*104729+29),a=od(i,n,t,s,!0);return ni(i),a}function cf(i,e){let t=0,n=0,s=0;const a=Dn(i,e);for(const o of a)t+=Cl(o),n+=Rl(o),s+=(o.buildings?.barracks||0)*.8+(o.governor?1.2:0);for(const o of qn(i,e)){for(const[l,c]of Object.entries(o.roster)){const h=xn[l];if(h)for(const d of c)s+=h.upkeep*d.strength*.82}n-=.6}const r=i.factions[e].trade?.length||0;return t+=r*2.2,{income:Math.round(t),food:Math.round(n),upkeep:Math.round(s),net:Math.round(t-s),trade:r}}function ad(i,e){const t=Al(e),n=e.underSiege,s=n?Math.max(.55,1-n.progress/260):1;return t*s}function hf(i,e,t){const n=qn(i,e.id).filter(l=>l.stance==="camp"&&!l.besieging);if(!n.length||e.gold<260||e.food<120)return;const s=n.sort((l,c)=>_n(l)-_n(c))[0],a=Object.keys(ws[e.id]||{spearmen:1}),r=a[Math.floor(t()*a.length)],o=xn[r];!o||e.gold<o.cost||Zt(s)>430||(e.gold-=o.cost,s.roster[r]=s.roster[r]||[],s.roster[r].push(El(r)))}function df(i,e,t,n){const s=e.wars.filter(r=>{const o=i.factions[r];return o&&!o.defeated});if(!s.length)return null;const a=[];for(const r of Object.values(i.settlements)){if(!s.includes(r.faction))continue;const o=Math.hypot(r.x-t.x,r.y-t.y),l=_n(t),c=ad(i,r);let h=-o*.55-Math.max(0,c-l)*.09+(r.underSiege?45:0)+(r.faction===i.playerFaction?i.settings.difficulty==="hard"?20:0:8);r.underSiege&&r.underSiege.armyId!==t.id&&(h+=30),r.faction===i.playerFaction&&(h+=i.settings.difficulty==="easy"?-15:4),a.push({s:r,score:h})}return a.sort((r,o)=>o.score-r.score),a[0]?.s||null}function uf(i,e,t,n){if(t.besieging){const s=i.settlements[t.besieging];s?.underSiege?.armyId===t.id&&(s.underSiege=null),t.besieging=null}t.path=[{x:n.x-18,y:n.y+8}],t.target=n.id,t.targetType="settlement",t.stance="march",t.camped=!1}function ff(i,e,t){const n=Ki.filter(s=>s!==e.id&&!i.factions[s].defeated);for(const s of[...e.wars]){i.factions[s];const a=Dn(i,e.id).length+qn(i,e.id).reduce((c,h)=>c+_n(h),0)/500,r=Dn(i,s).length+qn(i,s).reduce((c,h)=>c+_n(h),0)/500,l=a<r*.78?.22:.05;t()<l&&(s===i.playerFaction?i.settings.difficulty!=="hard"&&t()<.5&&(So(i,e.id,s),tt(i,"peace",`${e.short} sends envoys suing for peace. A truce is signed.`,"diplomacy")):t()<.55&&So(i,e.id,s))}if(t()<.16&&e.wars.length===0){const s=n.filter(a=>!Sn(i,e.id,a)&&!Sc(i,e.id,a)&&(e.relations[a]??50)<55);if(s.length){s.sort((r,o)=>(e.relations[r]??50)-(e.relations[o]??50));const a=s[0];id(i,e.id,a)}}if(t()<.12){const s=n.filter(a=>a!==i.playerFaction&&!Sn(i,e.id,a)&&!Sc(i,e.id,a)&&(e.relations[a]??50)>68);if(s.length){const a=s[Math.floor(t()*s.length)];sd(i,e.id,a),tt(i,"alliance",`${e.short} and ${i.factions[a].short} seal an alliance against their enemies.`,"diplomacy")}}for(const s of n)e.relations[s]=Math.max(0,Math.min(100,(e.relations[s]??50)+(t()-.5)*2))}function Tc(i,e,t){if(!e.path||!e.path.length)return;let s=nd(e)*((e.supply??100)<35?.72:1)*(Mn(i.day).id==="winter"?.88:1);for(;s>0&&e.path.length;){const a=e.path[0],r=a.x-e.x,o=a.y-e.y,l=Math.hypot(r,o);l<=s?(e.x=a.x,e.y=a.y,s-=l,e.path.shift()):(e.x+=r/l*s,e.y+=o/l*s,s=0)}e.path.length||rd(i,e,t)}function rd(i,e,t){if(i.factions[e.faction],e.targetType==="settlement"&&e.target&&i.settlements[e.target]){const n=i.settlements[e.target];if(n.faction===e.faction){e.stance="camp",e.camped=!0,e.x=n.x-10,e.y=n.y+8;return}if(!Sn(i,e.faction,n.faction)){e.stance="camp",e.camped=!0;return}if(n.underSiege&&n.underSiege.armyId!==e.id){const s=i.armies[n.underSiege.armyId];if(!s||s.faction!==e.faction){const a=s;if(a){const r=_n(e)*(.85+t()*.3),o=_n(a)*(.85+t()*.3);if(r>o)$i(i,a,.55),Zt(a)<12?gr(i,a):na(a);else{$i(i,e,.6),na(e);return}}}}e.besieging=n.id,e.stance="siege",e.camped=!0,e.x=n.x-18,e.y=n.y+8,n.underSiege||(n.underSiege={armyId:e.id,days:0,progress:4,cutOff:!0},n.faction===i.playerFaction?tt(i,"warning",`${i.factions[e.faction].short} forces under ${i.characters[e.general]?.name||"an unknown captain"} have laid siege to ${n.name}!`,"war"):e.faction===i.playerFaction&&tt(i,"war",`${e.name} arrives before ${n.name} and digs siege lines.`,"war"))}else if(e.targetType==="army"&&e.target&&i.armies[e.target]){const n=i.armies[e.target];if(n.faction===e.faction){e.stance="camp",e.camped=!0;return}const s=_n(e)*(.8+t()*.4),a=_n(n)*(.8+t()*.4);s>a?($i(i,n,.5),Zt(n)<12?gr(i,n):na(n),$i(i,e,.25)):($i(i,e,.5),$i(i,n,.2),na(e)),e.stance==="march"&&(e.stance="camp",e.camped=!0)}else e.stance="camp",e.camped=!0}function $i(i,e,t){for(const[n,s]of Object.entries(e.roster)){for(const a of s)a.strength*=1-t*(.75+Math.random()*.4);e.roster[n]=s.filter(a=>a.strength>.06),e.roster[n].length||delete e.roster[n]}e.morale=Math.max(20,(e.morale||80)-16)}function gr(i,e){if(e.besieging){const t=i.settlements[e.besieging];t?.underSiege?.armyId===e.id&&(t.underSiege=null)}e.general&&i.characters[e.general]&&(i.characters[e.general].assignedArmy=null),delete i.armies[e.id],tt(i,"war",`${e.name} has been destroyed.`,"war")}function na(i,e){const t=Dn(i,e.faction);if(!t.length)return;let n=t[0],s=1e9;for(const a of t){const r=Math.hypot(a.x-e.x,a.y-e.y);r<s&&(s=r,n=a)}e.path=[{x:n.x-12,y:n.y+8}],e.target=n.id,e.targetType="settlement",e.stance="retreat",e.camped=!1,e.besieging=null}function od(i,e,t,n,s=!1){const a=_n(e)*(.82+n()*.36)*(s?1.08:1),r=ad(i,t)*(.84+n()*.32),o=a>r,l=o?.24+n()*.18:.42+n()*.2;if($i(i,e,l),t.garrison=Math.max(8,Math.round(t.garrison*(o?.22:.62))),o){const c=Math.max(24,Math.round(t.garrison+Zt(e)*.22));mr(i,t.id,e.faction,c,"assault"),Zt(e)<12?gr(i,e):(e.besieging=null,e.stance="camp",e.camped=!0,e.x=t.x-10,e.y=t.y+8)}else t.underSiege=null,tt(i,"war",`The defenders of ${t.name} beat back ${e.name}. The siege is broken.`,"war"),Zt(e)<16?gr(i,e):na(e);return o}function pf(i){i.day+=1,i.year=ns(i.day);const e=bi(i.seed*7919+i.day*104729+17),t=Mn(i.day);i.factions[i.playerFaction];for(const n of Object.values(i.settlements)){if(n.construction&&(n.construction.daysLeft-=1,n.construction.daysLeft<=0)){const s=Xi[n.construction.id];n.construction.id==="walls_upgrade"?(n.fortLevel=Math.min(5,(n.fortLevel||0)+1),n.fort=n.fortLevel):(n.buildings[n.construction.id]=(n.buildings[n.construction.id]||0)+1,n.construction.id==="barracks"&&(n.maxGarrison+=20,n.garrison=Math.min(n.maxGarrison,n.garrison+8)),n.construction.id==="walls_simple"&&(n.fortLevel=Math.min(5,(n.fortLevel||0)+0),n.wallBonus=(n.wallBonus||0)+1)),n.faction===i.playerFaction?tt(i,"realm",`${s.name} is completed in ${n.name}.`,"realm"):s.id==="walls"&&tt(i,"warning",`Spies report ${n.name} has raised stronger walls.`,"war"),n.construction=null}n.justConquered>0&&n.justConquered--}for(const n of Ki){const s=i.factions[n];if(s.defeated)continue;let a=0,r=0,o=0;for(const c of Dn(i,n)){c.prosperity=Math.max(15,Math.min(100,c.prosperity+(c.order>60?.04:-.05)));let h=56+(c.buildings.church||0)*7+(c.buildings.mill||0)*4+(c.buildings.barracks||0)*2+(c.governor&&i.characters[c.governor]?.skill*2||0);h+=gi[c.tax||"normal"].order,c.faction===i.playerFaction&&c.justConquered>0&&(h-=12),s.food<20&&(h-=14),c.underSiege&&(h-=6),c.order+=(h-c.order)*.045+(e()-.5)*.5,c.order=Math.max(0,Math.min(100,c.order)),c.order<24?(c.unrestTimer+=1,c.unrestTimer>12&&e()<.09&&(c.unrestTimer=0,c.order=Math.min(100,c.order+8),c.prosperity=Math.max(10,c.prosperity-8),c.garrison=Math.max(10,Math.round(c.garrison*.9)),tt(i,c.faction===i.playerFaction?"warning":"realm",`${c.faction===i.playerFaction?"Rebellion!":"Unrest"} in ${c.name}: ${c.faction===i.playerFaction?"rioters storm the tax house before the garrison restores order.":"peasants clash with the garrison."}`,"realm"),c.faction===i.playerFaction&&(c.unrestTimer=4))):c.unrestTimer>0&&c.unrestTimer--;const d=Cl(c),u=Rl(c);c.lastIncome=d,c.lastFood=u,a+=d,r+=u,o+=(c.buildings.barracks||0)*.8+(c.governor?1.2:0),c.faction===i.playerFaction&&c.construction&&(o+=0)}for(const c of qn(i,n)){for(const[h,d]of Object.entries(c.roster)){const u=xn[h];if(u)for(const f of d)o+=u.upkeep*f.strength*.82}r-=.6,c.stance==="camp"?(c.morale=Math.min(100,(c.morale??80)+.35),c.supply=Math.min(100,(c.supply??80)+.6)):c.stance==="siege"?(c.supply=Math.max(0,(c.supply??80)-.45),c.morale=Math.max(25,(c.morale??80)-.12)):(c.stance==="march"||c.stance==="retreat")&&(c.supply=Math.max(0,(c.supply??80)-.22)),i.playerFaction}s.gold+=Math.max(-20,a-o)+(s.trade?.length||0)*2.2,s.gold<0&&(s.gold=0);const l=r-(s.trade?.length||0)*.2;if(s.food=Math.max(0,s.food+l),s.income=Math.round(a-o),s.foodNet=Math.round(l),s.food<=0){for(const c of qn(i,n))if(c.supply=Math.max(0,(c.supply??80)-2.2),c.morale=Math.max(15,(c.morale??80)-1.2),n===i.playerFaction&&c.supply<42&&e()<.06){const h=Object.keys(c.roster);if(h.length){const d=h[Math.floor(e()*h.length)],u=c.roster[d].pop();c.roster[d].length||delete c.roster[d],tt(i,"warning",`Hunger gnaws at ${c.name}: ${Math.round((u?.strength||1)*xn[d].count)} ${xn[d].name} desert in the night.`,"army")}}}}for(const n of Object.values(i.settlements)){if(!n.underSiege)continue;const s=i.armies[n.underSiege.armyId];if(!s||s.stance!=="siege"||s.besieging!==n.id){n.underSiege=null;continue}if(!Sn(i,s.faction,n.faction)){n.underSiege=null,s.besieging=null,s.stance="camp";continue}n.underSiege.days+=1;const a=5.2+(s.faction===i.playerFaction?1.3:0)+(Mn(i.day).id==="winter"?-1.2:0);n.underSiege.progress=Math.min(100,n.underSiege.progress+a),n.underSiege.days%3===0&&(n.garrison=Math.max(8,n.garrison-2-(n.underSiege.cutOff?1:0)),n.order=Math.max(0,n.order-1.2)),n.underSiege.progress>=100&&s.faction!==i.playerFaction?n.faction===i.playerFaction?(i.pendingDecision={type:"defense",settlementId:n.id,armyId:s.id,title:"The Walls Are Breached!",text:`${i.factions[s.faction].short} siege engines have broken the outer defences of ${n.name}. ${i.characters[s.general]?.name||"The enemy commander"} orders a general assault at dawn. Will you take command of the garrison?`},n.underSiege.progress=94):od(i,s,n,e,!0):n.underSiege.progress>=100&&s.faction===i.playerFaction&&(n.underSiege.readyNotified||(n.underSiege.readyNotified=!0,tt(i,"victory",`The walls of ${n.name} are crumbling. Order the assault from the war council!`,"war")))}for(const n of Object.values(i.armies))n.faction===i.playerFaction?n.stance==="march"&&n.path.length?Tc(i,n,e):n.stance==="march"&&!n.path.length&&rd(i,n,e):n.path.length&&Tc(i,n,e);for(const n of Ki){if(n===i.playerFaction)continue;const s=i.factions[n];if(!s.defeated&&(s.aiTimer=(s.aiTimer||5)-1,s.diploTimer=(s.diploTimer||10)-1,s.diploTimer<=0&&(s.diploTimer=14+Math.floor(e()*12),ff(i,s,e)),s.aiTimer<=0)){s.aiTimer=7+Math.floor(e()*8),hf(i,s,e);const a=qn(i,n);for(const r of a)if(r.stance==="camp"||r.stance==="retreat"||r.stance==="siege"){if(r.stance==="siege"&&e()<.3||r.stance==="retreat"&&r.path.length)continue;const o=df(i,s,r);o&&uf(i,s,r,o)}}}if(e()<.22){const n=e(),s=Object.values(i.factions).filter(a=>!a.defeated);if(n<.22){const a=s[Math.floor(e()*s.length)];if(a.id===i.playerFaction){const r=30+Math.floor(e()*80);a.gold+=r,tt(i,"economy",`A caravan of Flemish wool merchants pays ${r} gold in tolls at Amberfield.`,"economy")}else tt(i,"chronicle",`${a.short} merchants report a bountiful harvest. Their coffers swell.`,"economy")}else if(n<.4){const a=Object.values(i.settlements)[Math.floor(e()*Object.keys(i.settlements).length)];a.underSiege||tt(i,"chronicle",`A fire sweeps the thatched quarter of ${a.name}. The townsfolk rebuild.`,"realm")}else if(n<.55){const a=s[Math.floor(e()*s.length)];tt(i,"chronicle",`${a.short} holds a tournament; knights from across the realm seek glory in the lists.`,"realm")}else if(n<.7){const a=s.filter(r=>r.id!==i.playerFaction&&!Sn(i,i.playerFaction,r.id));if(a.length){const r=a[Math.floor(e()*a.length)];r.relations[i.playerFaction]=Math.min(100,(r.relations[i.playerFaction]??50)+5),tt(i,"diplomacy",`Envoys from ${r.short} are received warmly at Lion's Rest. Relations improve.`,"diplomacy")}}else if(n<.82){const a=Object.values(i.settlements).find(r=>r.faction===i.playerFaction&&!r.underSiege);a&&tt(i,"chronicle",`Pilgrims flock to ${a.name} for the feast day; ale flows and tempers cool.`,"realm")}else{const a=s.filter(r=>r.id!==i.playerFaction&&r.wars.length>0)[0];a&&tt(i,"war",`${a.short} levies fresh companies; drums beat through the night in their camps.`,"war")}}return i.day%90===1&&i.day>1&&tt(i,"season",`${t.name} of ${i.year} dawns over the realm. ${t.desc}.`,"chronicle"),ni(i),i}function mf(i){const e={...i,pendingDecision:i.pendingDecision&&["prisoner","defense"].includes(i.pendingDecision.type)?i.pendingDecision:null};return JSON.stringify(e)}function Tn(i){try{return localStorage.setItem(Tl,mf(i)),!0}catch{return!1}}function wo(){try{return!!localStorage.getItem(Tl)}catch{return!1}}function Pl(){try{const i=localStorage.getItem(Tl);if(!i)return null;const e=JSON.parse(i);return!e||!e.factions||!e.settlements?null:e}catch{return null}}function gf(i,e){i.factions[e];const t=Dn(i,e).length,n=qn(i,e).reduce((a,r)=>a+_n(r),0),s=t*100+n/7;return Math.round(s)}function Ll(i,e){return qn(i,e).reduce((t,n)=>t+Zt(n),0)+Dn(i,e).reduce((t,n)=>t+(n.garrison||0),0)}const Ft=1200,Ut=800;function Or(i,e){i.beginPath(),i.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length-1;n++){const s=(e[n][0]+e[n+1][0])/2,a=(e[n][1]+e[n+1][1])/2;i.quadraticCurveTo(e[n][0],e[n][1],s,a)}const t=e[e.length-1];i.lineTo(t[0],t[1])}function vf(i,e,t,n,s,a=!0){i.save(),i.translate(e,t),i.rotate(s),i.scale(n,n),i.fillStyle="rgba(28,26,20,0.28)",i.beginPath(),i.ellipse(10,16,42,12,0,0,Math.PI*2),i.fill(),i.fillStyle="#8d8878",i.beginPath(),i.moveTo(-40,14),i.lineTo(-4,-46),i.lineTo(6,14),i.closePath(),i.fill(),i.fillStyle="#575a56",i.beginPath(),i.moveTo(-4,-46),i.lineTo(38,14),i.lineTo(6,14),i.closePath(),i.fill(),i.strokeStyle="rgba(236,224,196,0.55)",i.lineWidth=1.6,i.beginPath(),i.moveTo(-4,-46),i.lineTo(-7,-18),i.lineTo(-2,-2),i.lineTo(6,14),i.stroke(),a&&(i.fillStyle="rgba(246,242,228,0.92)",i.beginPath(),i.moveTo(-4,-46),i.lineTo(-15,-24),i.lineTo(-8,-28),i.lineTo(-4,-21),i.lineTo(0,-29),i.lineTo(5,-24),i.lineTo(13,-22),i.closePath(),i.fill()),i.strokeStyle="rgba(40,38,32,0.3)",i.lineWidth=1,i.beginPath(),i.moveTo(-22,6),i.lineTo(-12,-8),i.moveTo(14,2),i.lineTo(24,10),i.stroke(),i.fillStyle="#6a7356",i.beginPath(),i.ellipse(0,15,46,9,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="#7e8465",i.beginPath(),i.ellipse(-4,15,38,6,0,Math.PI,Math.PI*2),i.fill(),i.restore()}function yf(i,e,t,n){i.fillStyle="rgba(20,28,18,0.22)",i.beginPath(),i.ellipse(e+4,t+3,10*n,4*n,0,0,Math.PI*2),i.fill(),i.fillStyle="#4a3322",i.fillRect(e-1.1*n,t-2*n,2.2*n,6*n);const s=[[0,-18,9],[0,-11,11],[0,-4,13]];for(const[a,r,o]of s)i.fillStyle="#2e4d34",i.beginPath(),i.moveTo(e+a*n,t+r*n),i.lineTo(e+(a-o)*n,t+(r+13)*n),i.lineTo(e+(a+o)*n,t+(r+13)*n),i.closePath(),i.fill(),i.fillStyle="rgba(130,160,95,0.55)",i.beginPath(),i.moveTo(e+a*n,t+r*n),i.lineTo(e+(a-o*.72)*n,t+(r+11)*n),i.lineTo(e+(a-o*.05)*n,t+(r+12)*n),i.closePath(),i.fill();i.fillStyle="#3f633f",i.beginPath(),i.arc(e-3*n,t+2*n,6*n,0,Math.PI*2),i.fill(),i.fillStyle="rgba(140,170,100,0.4)",i.beginPath(),i.arc(e-4.5*n,t+.5*n,3*n,0,Math.PI*2),i.fill()}function _f(i,e,t,n,s=0){const a=["#41603a","#4d6e41","#395634"];i.fillStyle="rgba(20,28,18,0.22)",i.beginPath(),i.ellipse(e+5,t+2,12*n,5*n,0,0,Math.PI*2),i.fill(),i.strokeStyle="#4d3623",i.lineWidth=2.4*n,i.lineCap="round",i.beginPath(),i.moveTo(e,t+2*n),i.lineTo(e-1*n,t-8*n),i.stroke(),i.fillStyle=a[s%3],i.beginPath(),i.arc(e-6*n,t-9*n,7*n,0,Math.PI*2),i.arc(e+5*n,t-11*n,7.5*n,0,Math.PI*2),i.arc(e,t-17*n,8*n,0,Math.PI*2),i.fill(),i.fillStyle="rgba(150,176,105,0.45)",i.beginPath(),i.arc(e-3*n,t-17*n,4*n,0,Math.PI*2),i.arc(e-7*n,t-10*n,3*n,0,Math.PI*2),i.fill()}function xf(i,e,t,n,s=55){const a=["#b99a51","#a48d4d","#8f9c55","#c4a85d","#7f9451"];for(let r=0;r<16;r++){const o=n()*Math.PI*2,l=22+n()*s,c=e+Math.cos(o)*l,h=t+Math.sin(o)*l*.65;i.save(),i.translate(c,h),i.rotate((n()-.5)*.7);const d=10+n()*15,u=6+n()*9;i.globalAlpha=.42+n()*.2,i.fillStyle=a[Math.floor(n()*a.length)],i.fillRect(-d/2,-u/2,d,u),i.globalAlpha=.32,i.strokeStyle="#5b512e",i.lineWidth=.7;for(let f=-d/2+2;f<d/2;f+=3)i.beginPath(),i.moveTo(f,-u/2),i.lineTo(f,u/2),i.stroke();i.restore()}}function bf(i,e,t,n,s,a={}){i.lineJoin="round",i.strokeStyle="#1d1a14",i.lineWidth=Math.max(1.6,s*.075);const r=(o=t)=>{i.fillStyle=o,i.fill(),i.stroke()};if(e==="castle"||e==="fortress"){const o=s*(e==="castle"?1.08:.95),l=s*.7;i.beginPath(),i.rect(-o*.36,-l*.18,o*.72,l*.68),r(),i.beginPath();for(let c=0;c<5;c++){const h=-o*.36+c*(o*.72/5);i.rect(h,-l*.28,o*.72/10,l*.12)}r();for(const c of[-1,1]){i.beginPath(),i.rect(c*o*.4-o*.14,-l*.62,o*.28,l*1.1),r(),i.beginPath();for(let h=0;h<3;h++)i.rect(c*o*.4-o*.16+h*o*.12,-l*.74,o*.075,l*.14);r()}i.beginPath(),i.rect(-o*.12,-l*.76,o*.24,l*.58),r(a.capital?"#d8bb6b":t),i.fillStyle=n,i.beginPath(),i.moveTo(-o*.17,-l*.76),i.lineTo(0,-l*.98),i.lineTo(o*.17,-l*.76),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#221b14",i.beginPath(),i.moveTo(-o*.09,l*.5),i.lineTo(-o*.09,l*.22),i.quadraticCurveTo(0,l*.06,o*.09,l*.22),i.lineTo(o*.09,l*.5),i.closePath(),i.fill(),i.fillStyle=n;for(const c of[-1,1])i.fillRect(c*o*.4-1.5,-l*.42,3,5),i.fillRect(c*o*.4-1.5,-l*.16,3,5)}else if(e==="city"){const o=s*1.25;i.beginPath(),i.rect(-o*.52,-s*.08,o*1.04,s*.5),r(t),i.beginPath();for(let c=0;c<7;c++)i.rect(-o*.52+c*o*.155,-s*.16,o*.08,s*.1);r(t);const l=[[-.34,-.3,.13],[-.05,-.46,.18],[.25,-.3,.14],[.43,-.16,.11]];for(const[c,h,d]of l)i.beginPath(),i.rect(c*o-o*d,h*s,o*d*2,s*.52),r(c>.5?n:t),i.beginPath(),i.arc(c*o,h*s,o*d*(a.dome?1.05:0),Math.PI,0),i.closePath(),r("#c9a75a"),a.dome||(i.beginPath(),i.moveTo(c*o-o*d*1.15,h*s),i.lineTo(c*o,h*s-s*.22),i.lineTo(c*o+o*d*1.15,h*s),i.closePath(),r("#8b5a3c"));i.fillStyle="#211a13",i.beginPath(),i.moveTo(-o*.12,s*.42),i.lineTo(-o*.12,s*.16),i.quadraticCurveTo(0,0,o*.12,s*.16),i.lineTo(o*.12,s*.42),i.closePath(),i.fill()}else if(e==="town"){const o=s*1;i.beginPath(),i.rect(-o*.32,-o*.74,o*.24,o*.92),r(t),i.beginPath(),i.moveTo(-o*.37,-o*.74),i.lineTo(-o*.2,-o*1.08),i.lineTo(-o*.03,-o*.74),i.closePath(),r(n);for(const[l,c,h]of[[-.06,.3,.42],[.26,.28,.34],[.02,.24,.28]])i.beginPath(),i.rect(l*o,o*(.2-h),c*o,h*o+o*.2),r(t),i.beginPath(),i.moveTo(l*o-o*.04,o*(.2-h)),i.lineTo((l+c/2)*o,o*(.08-h)-o*.12),i.lineTo((l+c+.04)*o,o*(.2-h)),i.closePath(),r("#8f5f3d");i.fillStyle="#231b14",i.fillRect(-o*.26,-o*.36,o*.1,o*.16)}else if(e==="village"){const o=s*.95;for(const[l,c]of[[-.3,.9],[.12,1.05],[.42,.72]])i.beginPath(),i.rect(l*o,-o*.12*c,o*.3*c,o*.46*c),r("#b99a6f"),i.beginPath(),i.moveTo(l*o-o*.06,-o*.12*c),i.lineTo((l+.15*c)*o,-o*.5*c),i.lineTo((l+.3*c+.06)*o,-o*.12*c),i.closePath(),r("#7d5138"),i.fillStyle="#2a2118",i.fillRect((l+.1*c)*o,o*.08*c,o*.09*c,o*.2*c)}else i.beginPath(),i.arc(0,0,s*.45,0,Math.PI*2),r(t);a.capital&&(i.fillStyle="#f4d98b",i.strokeStyle="#3b2c10",i.lineWidth=1.5,i.beginPath(),i.moveTo(-s*.28,-s*.76),i.lineTo(-s*.3,-s*.96),i.lineTo(-s*.15,-s*.86),i.lineTo(0,-s*1.05),i.lineTo(s*.15,-s*.86),i.lineTo(s*.3,-s*.96),i.lineTo(s*.28,-s*.76),i.closePath(),i.fill(),i.stroke())}class Mf{constructor(e,t,n){this.canvas=e,this.ctx=e.getContext("2d"),this.tooltip=t,this.cb=n,this.state=null,this.zoom=1,this.panX=0,this.panY=0,this.dragging=!1,this.dragMoved=0,this.lastPointer={x:0,y:0},this.hover=null,this.hoverDirty=!0,this.pointer={x:0,y:0},this.time=0,this.dirty=!0,this.staticCanvas=document.createElement("canvas"),this.staticCanvas.width=1800,this.staticCanvas.height=1200,this.buildStatic(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.bindEvents(),this.resize(),document.fonts?.ready&&document.fonts.ready.then(()=>{this.dirty=!0})}setState(e){this.state=e,this.dirty=!0}invalidate(){this.dirty=!0}destroy(){window.removeEventListener("resize",this._onResize),this._boundDestroy?.forEach(([e,t,n])=>e.removeEventListener(t,n))}resize(){const e=this.canvas.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);this.W=Math.max(300,e.width),this.H=Math.max(300,e.height),this.canvas.width=Math.round(this.W*t),this.canvas.height=Math.round(this.H*t),this.dpr=t,this.fit=Math.min((this.W-40)/Ft,(this.H-80)/Ut)*.98,this.dirty=!0}getScale(){return this.fit*this.zoom}worldToScreen(e,t){return[(e-Ft/2)*this.getScale()+this.W/2+this.panX,(t-Ut/2)*this.getScale()+this.H/2+this.panY]}screenToWorld(e,t){return[(e-this.W/2-this.panX)/this.getScale()+Ft/2,(t-this.H/2-this.panY)/this.getScale()+Ut/2]}resetView(){this.zoom=1,this.panX=0,this.panY=0,this.cb.onViewChange?.(),this.dirty=!0}zoomBy(e,t=this.W/2,n=this.H/2){const[s,a]=this.screenToWorld(t,n),r=Math.max(.75,Math.min(2.8,this.zoom*e));this.zoom=r;const o=this.getScale();this.panX=t-this.W/2-(s-Ft/2)*o,this.panY=n-this.H/2-(a-Ut/2)*o,this.clampPan(),this.cb.onViewChange?.(),this.dirty=!0}clampPan(){const e=Math.max(80,(Ft*this.getScale()-this.W)/2+220),t=Math.max(60,(Ut*this.getScale()-this.H)/2+160);this.panX=Math.max(-e,Math.min(e,this.panX)),this.panY=Math.max(-t,Math.min(t,this.panY))}buildStatic(){const e=this.staticCanvas,t=e.getContext("2d"),n=1.5;t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,Ft,Ut);const s=bi(1287),a=t.createLinearGradient(0,0,800,800);a.addColorStop(0,"#2a4a55"),a.addColorStop(.5,"#274750"),a.addColorStop(1,"#1c3640"),t.fillStyle=a,t.fillRect(0,0,Ft,Ut);for(let y=0;y<900;y++){const g=s()*Ft,v=s()*Ut;t.fillStyle=`rgba(${120+s()*60},${160+s()*40},${160+s()*30},${.025+s()*.04})`,t.beginPath(),t.ellipse(g,v,8+s()*30,1+s()*2,0,0,Math.PI*2),t.fill()}t.strokeStyle="rgba(190,220,220,0.18)",t.lineWidth=1.1;for(let y=0;y<60;y++){const g=20+s()*420,v=40+s()*760;g>95+v*.45||(t.beginPath(),t.moveTo(g,v),t.quadraticCurveTo(g+5,v-5,g+10,v),t.quadraticCurveTo(g+15,v+4,g+20,v),t.stroke())}const r=new Path2D;r.moveTo(Ws[0][0],Ws[0][1]);for(let y=1;y<Ws.length;y++)r.lineTo(Ws[y][0],Ws[y][1]);r.closePath(),t.save(),t.shadowColor="rgba(10,22,26,0.65)",t.shadowBlur=24,t.shadowOffsetX=4,t.shadowOffsetY=6,t.fillStyle="#a9a27e",t.fill(r),t.restore(),t.save(),t.clip(r);const o=t.createLinearGradient(100,0,1150,800);o.addColorStop(0,"#9c9f78"),o.addColorStop(.3,"#a8a67b"),o.addColorStop(.55,"#b1a87b"),o.addColorStop(.8,"#b9a477"),o.addColorStop(1,"#c2a66f"),t.fillStyle=o,t.fillRect(0,0,Ft,Ut),t.strokeStyle="rgba(60,50,30,0.07)",t.lineWidth=.8;for(let y=0;y<=Ft;y+=75)t.beginPath(),t.moveTo(y,0),t.lineTo(y,Ut),t.stroke();for(let y=0;y<=Ut;y+=75)t.beginPath(),t.moveTo(0,y),t.lineTo(Ft,y),t.stroke();const l=(y,g,v,b,x=.3)=>{const _=t.createRadialGradient(y,g,0,y,g,v);_.addColorStop(0,b.replace("A",x)),_.addColorStop(1,b.replace("A",0)),t.fillStyle=_,t.beginPath(),t.arc(y,g,v,0,Math.PI*2),t.fill()};l(600,70,400,"rgba(150,170,160,A)",.55),l(960,620,340,"rgba(214,176,102,A)",.5),l(360,640,260,"rgba(70,105,60,A)",.55),l(720,170,230,"rgba(60,100,75,A)",.4),l(260,430,200,"rgba(150,170,90,A)",.35),l(820,380,250,"rgba(170,140,80,A)",.25),l(1040,120,200,"rgba(160,170,175,A)",.45);for(let y=0;y<5200;y++){const g=s()*Ft,v=s()*Ut;t.fillStyle=s()>.5?"rgba(255,244,210,0.035)":"rgba(50,40,20,0.045)",t.fillRect(g,v,1+s()*2,1+s()*1.5)}const c=150,h=100,d=new ImageData(c,h),f=(Object.values(this.state?.settlements||{}).length?Object.values(this.state.settlements):null)||[];for(let y=0;y<h;y++)for(let g=0;g<c;g++){const v=(g+.5)/c*Ft,b=(y+.5)/h*Ut;let x=null,_=1e9;for(const w of f){const P=(w.x-v)**2+(w.y-b)**2;P<_&&(_=P,x=w)}if(!x)continue;const A=Ze[x.faction]?.color||"#888",M=parseInt(A.slice(1,3),16),m=parseInt(A.slice(3,5),16),S=parseInt(A.slice(5,7),16),C=(y*c+g)*4;d.data[C]=M,d.data[C+1]=m,d.data[C+2]=S,d.data[C+3]=46}const p=document.createElement("canvas");p.width=c,p.height=h,p.getContext("2d").putImageData(d,0,0),t.save(),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",t.globalAlpha=.85,t.drawImage(p,0,0,Ft,Ut),t.restore(),t.lineWidth=1.5,t.strokeStyle="rgba(50,35,20,0.35)";for(let y=1;y<h;y++)for(let g=1;g<c;g++){const v=(x,_)=>{const A=(x+.5)/c*Ft,M=(_+.5)/h*Ut;let m=null,S=1e9;for(const C of f){const w=(C.x-A)**2+(C.y-M)**2;w<S&&(S=w,m=C)}return m?.faction},b=v(g,y);v(g-1,y)!==b&&(t.beginPath(),t.moveTo(g/c*Ft,(y-1)/h*Ut),t.lineTo(g/c*Ft,y/h*Ut),t.stroke()),v(g,y-1)!==b&&(t.beginPath(),t.moveTo((g-1)/c*Ft,y/h*Ut),t.lineTo(g/c*Ft,y/h*Ut),t.stroke())}for(const y of f)xf(t,y.x,y.y,s,y.type==="village"?34:58);for(const[y,g,v,b]of $u){t.fillStyle="rgba(32,55,35,0.34)",t.beginPath(),t.ellipse(y,g,v*.95,v*.68,0,0,Math.PI*2),t.fill();const x=[];for(let _=0;_<b*2.2;_++){const A=s()*Math.PI*2,M=Math.sqrt(s())*v;x.push({x:y+Math.cos(A)*M,y:g+Math.sin(A)*M*.68,s:.55+s()*.5,pine:s()<.6,t:Math.floor(s()*3)})}x.sort((_,A)=>_.y-A.y);for(const _ of x)(_.pine?yf:_f)(t,_.x,_.y,_.s,_.t)}for(const y of Vu)t.lineCap="round",t.lineJoin="round",Or(t,y),t.strokeStyle="rgba(42,47,36,0.5)",t.lineWidth=6.5,t.stroke(),Or(t,y),t.strokeStyle="#4f7f8f",t.lineWidth=4.6,t.stroke(),Or(t,y),t.strokeStyle="rgba(170,214,215,0.65)",t.lineWidth=1.4,t.stroke();for(const[y,g]of Hu){const v=this.state?.settlements?.[y],b=this.state?.settlements?.[g];if(!v||!b)continue;const x=(v.x+b.x)/2+(s()-.5)*42,_=(v.y+b.y)/2+(s()-.5)*42;t.save(),t.strokeStyle="rgba(62,45,27,0.32)",t.lineWidth=3.4,t.setLineDash([1,7]),t.lineCap="round",t.beginPath(),t.moveTo(v.x,v.y),t.quadraticCurveTo(x,_,b.x,b.y),t.stroke(),t.strokeStyle="rgba(244,225,178,0.55)",t.lineWidth=1.7,t.setLineDash([7,6]),t.beginPath(),t.moveTo(v.x,v.y),t.quadraticCurveTo(x,_,b.x,b.y),t.stroke(),t.restore()}for(const[y,g,v,b]of Wu)vf(t,y,g,v,b,g<640);for(let y=0;y<30;y++){const g=180+s()*960,v=150+s()*560;t.fillStyle="rgba(92,100,68,0.32)",t.beginPath(),t.ellipse(g,v,14+s()*16,5+s()*4,0,Math.PI,Math.PI*2),t.fill(),t.strokeStyle="rgba(60,55,35,0.25)",t.lineWidth=1,t.beginPath(),t.arc(g-4,v+1,7,Math.PI*1.05,Math.PI*1.7),t.stroke()}this.drawCompass(t,86,612,46),this.drawShip(t,96,188,1),this.drawShip(t,64,372,.72),this.drawShip(t,330,758,.62),t.save(),t.font="600 26px Cinzel, Georgia, serif",t.fillStyle="rgba(224,214,180,0.55)",t.textAlign="center",t.translate(62,510),t.rotate(-Math.PI/2),t.letterSpacing="10px",t.fillText("THE SUNDERED SEA",0,0),t.restore(),t.save(),t.translate(1e3,752),t.rotate(-.02),t.fillStyle="rgba(38,28,18,0.55)",t.strokeStyle="rgba(230,205,146,0.55)",t.lineWidth=1.5,t.beginPath(),t.roundRect(-128,-34,256,62,6),t.fill(),t.stroke(),t.strokeStyle="rgba(230,205,146,0.28)",t.beginPath(),t.roundRect(-122,-28,244,50,4),t.stroke(),t.fillStyle="#efdcae",t.font="700 26px Cinzel, Georgia, serif",t.textAlign="center",t.fillText("ELDORIA",0,2),t.font="500 10px Cinzel, Georgia, serif",t.fillStyle="rgba(239,220,174,0.8)",t.letterSpacing="3px",t.fillText("ANNO DOMINI 1287",0,19),t.restore(),this.drawSeaSerpent(t,360,760,.7);for(let y=0;y<9e3;y++){const g=s()*Ft,v=s()*Ut;t.fillStyle=s()>.5?"rgba(255,245,215,0.025)":"rgba(20,16,8,0.035)",t.fillRect(g,v,1.4,1.4)}t.restore(),t.strokeStyle="rgba(238,224,186,0.55)",t.lineWidth=2.6,t.stroke(r),t.strokeStyle="rgba(25,45,52,0.5)",t.lineWidth=1.2,t.stroke(r)}drawCompass(e,t,n,s){e.save(),e.translate(t,n),e.fillStyle="rgba(15,30,35,0.45)",e.beginPath(),e.arc(0,0,s*.9,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(238,222,180,0.75)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,s*.8,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,s*.71,0,Math.PI*2),e.stroke();for(let a=0;a<16;a++){const r=a*Math.PI/8,o=a%4===0?s:a%2===0?s*.66:s*.38;e.save(),e.rotate(r),e.fillStyle=a%2===0?"rgba(238,222,180,0.86)":"rgba(210,180,120,0.55)",e.beginPath(),e.moveTo(0,-o),e.lineTo(5,0),e.lineTo(0,6),e.lineTo(-5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(30,24,15,0.65)",e.lineWidth=.7,e.stroke(),e.restore()}e.fillStyle="#e9d395",e.beginPath(),e.arc(0,0,5,0,Math.PI*2),e.fill(),e.strokeStyle="#3a2a14",e.stroke(),e.font="700 13px Cinzel, Georgia, serif",e.textAlign="center",e.fillStyle="rgba(246,230,186,0.92)",e.fillText("N",0,-s-8),e.font="600 9px Cinzel, Georgia, serif",e.fillText("E",s+10,3),e.fillText("S",0,s+16),e.fillText("W",-s-11,3),e.restore()}drawShip(e,t,n,s){e.save(),e.translate(t,n),e.scale(s,s),e.rotate(-.12),e.strokeStyle="rgba(225,214,180,0.75)",e.fillStyle="rgba(74,50,32,0.9)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-24,4),e.quadraticCurveTo(0,16,26,2),e.lineTo(18,8),e.quadraticCurveTo(0,14,-16,8),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(0,2),e.lineTo(0,-30),e.stroke(),e.fillStyle="rgba(238,226,195,0.9)",e.beginPath(),e.moveTo(2,-27),e.quadraticCurveTo(24,-18,4,-4),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-2,-23),e.quadraticCurveTo(-18,-15,-3,-5),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(185,60,50,0.9)",e.beginPath(),e.moveTo(0,-30),e.lineTo(12,-26),e.lineTo(0,-22),e.closePath(),e.fill(),e.restore()}drawSeaSerpent(e,t,n,s){e.save(),e.translate(t,n),e.scale(s,s),e.strokeStyle="rgba(200,220,205,0.28)",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(-60,8),e.bezierCurveTo(-30,-20,-10,24,16,2),e.bezierCurveTo(34,-12,48,8,62,-4),e.stroke(),e.fillStyle="rgba(200,220,205,0.28)",e.beginPath(),e.arc(66,-8,7,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(-58,6),e.lineTo(-78,-4),e.lineTo(-70,12),e.closePath(),e.fill(),e.restore()}draw(e,t){const n=this.state;if(!n)return;const s=this.ctx;this.time+=t,s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,this.W,this.H);const a=this.getScale(),r=this.W/2+this.panX-Ft/2*a,o=this.H/2+this.panY-Ut/2*a;s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(this.staticCanvas,r,o,Ft*a,Ut*a);const l=Mn(n.day),c=l.id==="winter"?"rgba(190,215,235,0.08)":l.id==="autumn"?"rgba(210,140,70,0.07)":l.id==="summer"?"rgba(255,210,120,0.05)":"rgba(150,210,140,0.04)";s.save(),s.beginPath(),s.rect(r,o,Ft*a,Ut*a),s.clip(),s.fillStyle=c,s.fillRect(r,o,Ft*a,Ut*a),s.restore();for(const p of Object.values(n.settlements)){if(!p.underSiege)continue;const[y,g]=this.worldToScreen(p.x,p.y),v=26+Math.sin(this.time*2.2)*2.2;s.save(),s.translate(y,g+2),s.strokeStyle="rgba(225,80,55,0.85)",s.lineWidth=2.4,s.setLineDash([6,5]),s.lineDashOffset=-this.time*12,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.stroke(),s.setLineDash([]),s.strokeStyle="rgba(255,200,100,0.45)",s.lineWidth=1,s.beginPath(),s.arc(0,0,v+5,0,Math.PI*2),s.stroke();const b=this.time*.25,x=Math.cos(b)*(v+12),_=Math.sin(b)*(v+12)*.65;s.fillStyle="#e0b46a",s.strokeStyle="#3a2612",s.lineWidth=1.4,s.beginPath(),s.moveTo(x,_-7),s.lineTo(x+6,_+4),s.lineTo(x-6,_+4),s.closePath(),s.fill(),s.stroke(),s.restore()}const h=Object.values(n.armies);for(const p of h)if(p.stance==="march"&&p.path?.length){const y=p.path[p.path.length-1].x,g=p.path[p.path.length-1].y,[v,b]=this.worldToScreen(p.x,p.y),[x,_]=this.worldToScreen(y,g);Ze[p.faction].color,s.save(),s.strokeStyle="rgba(20,14,8,0.5)",s.lineWidth=4.2,s.setLineDash([10,7]),s.lineDashOffset=-this.time*22,s.beginPath(),s.moveTo(v,b),s.quadraticCurveTo((v+x)/2+(_-b)*.12,(b+_)/2,x,_),s.stroke(),s.strokeStyle="rgba(255,236,180,0.9)",s.lineWidth=2,s.stroke();const A=Math.atan2(_-b,x-v);s.translate(x,_),s.rotate(A),s.setLineDash([]),s.fillStyle="rgba(255,236,180,0.95)",s.strokeStyle="rgba(20,14,8,0.7)",s.lineWidth=1.5,s.beginPath(),s.moveTo(8,0),s.lineTo(-7,-6),s.lineTo(-3,0),s.lineTo(-7,6),s.closePath(),s.fill(),s.stroke(),s.restore()}const d=Math.pow(this.zoom,.34);this._hitSettlements=[];for(const p of Object.values(n.settlements)){const[y,g]=this.worldToScreen(p.x,p.y);if(y<-80||y>this.W+80||g<-80||g>this.H+80)continue;const v=Ze[p.faction],x=({castle:27,fortress:23,city:26,town:21,village:18,abbey:18}[p.type]||20)*d,_=this.cb.getSelection?.()?.kind==="settlement"&&this.cb.getSelection()?.id===p.id,A=this.hover?.kind==="settlement"&&this.hover.id===p.id;if(s.save(),s.translate(y,g+x*.44),_||A){const z=x*.95+(_?4+Math.sin(this.time*4)*1.5:0),F=s.createRadialGradient(0,0,z*.3,0,0,z);F.addColorStop(0,_?"rgba(255,224,140,0.34)":"rgba(255,236,190,0.22)"),F.addColorStop(1,"rgba(255,224,140,0)"),s.fillStyle=F,s.beginPath(),s.arc(0,0,z,0,Math.PI*2),s.fill(),s.strokeStyle=_?"#ffe29a":"rgba(255,238,196,0.8)",s.lineWidth=_?2.6:1.6,s.setLineDash(_?[7,4]:[]),s.lineDashOffset=-this.time*14,s.beginPath(),s.ellipse(0,0,z,z*.66,0,0,Math.PI*2),s.stroke(),s.setLineDash([])}s.fillStyle="rgba(15,12,8,0.32)",s.beginPath(),s.ellipse(1,2,x*.8,x*.28,0,0,Math.PI*2),s.fill(),s.restore(),s.save(),s.translate(y,g-x*.05);const M=x*.24,m=x*.84;s.fillStyle="rgba(20,16,10,0.42)",s.beginPath(),s.roundRect(-M/2+1.5,-m*.98+2,M,m+4,2),s.fill(),s.fillStyle=v.color,s.strokeStyle="#1c1710",s.lineWidth=1.4,s.beginPath(),s.moveTo(-M/2,-m*.95),s.lineTo(M/2,-m*.95),s.lineTo(M/2,m*.08),s.lineTo(0,m*.28),s.lineTo(-M/2,m*.08),s.closePath(),s.fill(),s.stroke(),s.strokeStyle=v.secondary,s.lineWidth=1,s.beginPath(),s.moveTo(-M/2+2,-m*.9),s.lineTo(M/2-2,-m*.9),s.stroke(),s.fillStyle=v.secondary,s.beginPath(),s.arc(0,-m*.38,Math.max(1.8,M*.2),0,Math.PI*2),s.fill(),s.restore(),s.save(),s.translate(y,g+x*.2),bf(s,p.type,v.color,v.colorDark,x,{capital:p.capital,dome:p.faction==="solmara"}),s.restore();const S=!!p.capital,C=Math.round((S?12.8:p.type==="village"?10.2:11.4)*Math.min(1.22,Math.max(.92,this.zoom**.3)));s.save(),s.textAlign="center",s.textBaseline="middle",s.font=`${S?700:600} ${C}px Cinzel, Georgia, serif`;const w=p.name,P=g+x*.62+(S?7:5),D=s.measureText(w).width;s.fillStyle="rgba(20,15,9,0.62)",s.beginPath(),s.roundRect(y-D/2-6,P-C*.68,D+12,C*1.42,4),s.fill(),s.strokeStyle=S?"rgba(236,203,124,0.5)":"rgba(236,220,184,0.16)",s.lineWidth=1,s.beginPath(),s.roundRect(y-D/2-6,P-C*.68,D+12,C*1.42,4),s.stroke(),s.lineWidth=2.6,s.strokeStyle="rgba(15,11,7,0.85)",s.strokeText(w,y,P+.5),s.fillStyle=S?"#ffe6a6":"#f2e6c8",s.fillText(w,y,P+.5),s.font="600 8.6px Cinzel, Georgia, serif",s.fillStyle="rgba(246,232,196,0.82)",s.shadowColor="rgba(0,0,0,0.8)",s.shadowBlur=2;const L=`${Xu[p.type]||""} ${p.garrison||0}`;s.fillText(L,y,P+C*.72+3),s.restore(),this._hitSettlements.push({id:p.id,x:y,y:g+x*.05,r:x*.72+5})}this._hitArmies=[];const u=[...h].sort((p,y)=>(p.faction===n.playerFaction?1:0)-(y.faction===n.playerFaction?1:0));for(const p of u){const[y,g]=this.worldToScreen(p.x,p.y);if(y<-50||y>this.W+50||g<-50||g>this.H+50)continue;const v=Ze[p.faction],b=this.cb.getSelection?.()?.kind==="army"&&this.cb.getSelection()?.id===p.id,x=this.hover?.kind==="army"&&this.hover.id===p.id,_=Math.sin(this.time*2.6+p.x*.05)*1.6+(p.stance==="march"?Math.abs(Math.sin(this.time*7+p.y))*-2.6:0),A=g-22+_;s.save(),s.strokeStyle=b?"#ffe29a":x?"rgba(255,238,200,0.85)":"rgba(20,15,9,0.5)",s.lineWidth=b?2.6:1.4,s.beginPath(),s.ellipse(y,g+3,13,5.6,0,0,Math.PI*2),s.stroke(),b&&(s.strokeStyle="rgba(255,226,154,0.55)",s.lineWidth=1.4,s.setLineDash([4,4]),s.lineDashOffset=-this.time*10,s.beginPath(),s.ellipse(y,g+3,19,8.3,0,0,Math.PI*2),s.stroke(),s.setLineDash([])),s.strokeStyle="#2a1e12",s.lineWidth=2.6,s.beginPath(),s.moveTo(y,g),s.lineTo(y,A-16),s.stroke(),s.strokeStyle="#c9b17c",s.lineWidth=1.1,s.beginPath(),s.moveTo(y,g),s.lineTo(y,A-16),s.stroke();const M=30,m=21;s.translate(y,A-16),s.shadowColor="rgba(0,0,0,0.5)",s.shadowBlur=5,s.shadowOffsetY=2,s.fillStyle=v.color,s.strokeStyle="#17120c",s.lineWidth=2,s.lineJoin="round",s.beginPath(),s.moveTo(-M/2,0),s.lineTo(M/2,0),s.lineTo(M/2,m),s.lineTo(M/4,m-5),s.lineTo(0,m),s.lineTo(-M/4,m-5),s.lineTo(-M/2,m),s.closePath(),s.fill(),s.stroke(),s.shadowColor="transparent",s.strokeStyle=v.secondary,s.lineWidth=1.3,s.beginPath(),s.moveTo(-M/2+3,3.5),s.lineTo(M/2-3,3.5),s.stroke(),s.fillStyle=v.secondary,this.drawEmblem(s,v.sigil,0,m*.52,6.5);const S=Zt(p);s.font="700 9.5px Cinzel, Georgia, serif",s.textAlign="center",s.textBaseline="middle";const C=`${S}`;s.fillStyle="rgba(18,13,8,0.85)",s.strokeStyle=b?"#ffe29a":"rgba(255,240,205,0.35)",s.lineWidth=1.2,s.beginPath(),s.roundRect(-14,m+2,28,13,4),s.fill(),s.stroke(),s.fillStyle="#fff0c8",s.fillText(C,0,m+9),p.general&&n.characters[p.general]?.alive&&(s.fillStyle="#ffdf8d",s.strokeStyle="#2a1b08",s.lineWidth=1,this.drawStar(s,-M/2-4,m+8,5.5,5),s.fill(),s.stroke()),p.stance==="siege"&&(s.fillStyle="#ffb45e",s.strokeStyle="#3a1c08",s.lineWidth=1.2,s.beginPath(),s.moveTo(M/2+6,m+2),s.lineTo(M/2+12,m+14),s.lineTo(M/2,m+14),s.closePath(),s.fill(),s.stroke()),s.restore(),this._hitArmies.push({id:p.id,x:y,y:A+m/2,r:21})}const f=s.createRadialGradient(this.W/2,this.H/2,Math.min(this.W,this.H)*.34,this.W/2,this.H/2,Math.max(this.W,this.H)*.72);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(4,6,8,0.42)"),s.fillStyle=f,s.fillRect(0,0,this.W,this.H)}drawStar(e,t,n,s,a=5){e.beginPath();for(let r=0;r<a*2;r++){const o=-Math.PI/2+r*Math.PI/a,l=r%2===0?s:s*.45,c=t+Math.cos(o)*l,h=n+Math.sin(o)*l;r===0?e.moveTo(c,h):e.lineTo(c,h)}e.closePath()}drawEmblem(e,t,n,s,a){switch(e.save(),e.translate(n,s),e.fillStyle="#f5df9f",e.strokeStyle="#2a1b0c",e.lineWidth=.9,e.beginPath(),t){case"lion":e.moveTo(-a,-a*.2),e.quadraticCurveTo(-a*.3,-a*1.1,a*.8,-a*.8),e.lineTo(a*1.05,-a*.2),e.lineTo(a*.4,a*.1),e.lineTo(a*.75,a*.9),e.lineTo(0,a*.45),e.lineTo(-a*.5,a*.9),e.lineTo(-a*.45,0),e.closePath();break;case"eagle":e.moveTo(0,-a),e.lineTo(a*.35,-a*.2),e.lineTo(a*1.1,-a*.55),e.lineTo(a*.5,a*.3),e.lineTo(a*.25,a*.9),e.lineTo(0,a*.45),e.lineTo(-a*.25,a*.9),e.lineTo(-a*.5,a*.3),e.lineTo(-a*1.1,-a*.55),e.lineTo(-a*.35,-a*.2),e.closePath();break;case"wolf":e.moveTo(-a,-a*.8),e.lineTo(-a*.45,-a*.35),e.lineTo(0,-a*.9),e.lineTo(a*.45,-a*.35),e.lineTo(a,-a*.8),e.lineTo(a*.65,a*.2),e.lineTo(0,a),e.lineTo(-a*.65,a*.2),e.closePath();break;case"sun":for(let r=0;r<16;r++){const o=r*Math.PI/8,l=r%2===0?a*1.05:a*.52,c=Math.cos(o)*l,h=Math.sin(o)*l;r===0?e.moveTo(c,h):e.lineTo(c,h)}e.closePath();break;case"stag":e.moveTo(0,-a*.15),e.lineTo(a*.45,-a*.55),e.lineTo(a*.95,-a*.95),e.lineTo(a*.45,-a*.2),e.lineTo(a*.75,a*.1),e.lineTo(a*.3,a*.1),e.lineTo(a*.25,a*.9),e.lineTo(-a*.25,a*.9),e.lineTo(-a*.3,a*.1),e.lineTo(-a*.75,a*.1),e.lineTo(-a*.45,-a*.2),e.lineTo(-a*.95,-a*.95),e.lineTo(-a*.45,-a*.55),e.closePath();break;default:e.moveTo(0,-a),e.lineTo(0,a),e.moveTo(-a*.9,-a*.35),e.lineTo(a*.9,-a*.35),e.lineTo(a*.6,a*.35),e.lineTo(a*.15,a*.35),e.lineTo(0,-a*.35),e.lineTo(-a*.15,a*.35),e.lineTo(-a*.6,a*.35),e.closePath();break}e.fill(),e.stroke(),e.restore()}bindEvents(){const e=this.canvas,t=[],n=(s,a,r,o)=>{s.addEventListener(a,r,o),t.push([s,a,r])};this._boundDestroy=t,n(e,"pointerdown",s=>{s.button!==0&&s.button!==1||(this.dragging=!0,this.dragMoved=0,this.dragButton=s.button,this.dragStart={x:s.clientX,y:s.clientY,panX:this.panX,panY:this.panY},e.setPointerCapture?.(s.pointerId),e.classList.add("grabbing"))}),n(e,"pointermove",s=>{const a=e.getBoundingClientRect(),r=s.clientX-a.left,o=s.clientY-a.top;if(this.pointer={x:r,y:o},this.dragging){const l=s.clientX-this.dragStart.x,c=s.clientY-this.dragStart.y;this.dragMoved=Math.max(this.dragMoved,Math.hypot(l,c)),this.dragMoved>4&&(this.panX=this.dragStart.panX+l,this.panY=this.dragStart.panY+c,this.clampPan(),this.hideTooltip(),this.hover=null,this.dirty=!0)}else this.updateHover(r,o,s.clientX,s.clientY)}),n(e,"pointerup",s=>{e.classList.remove("grabbing");const a=this.dragMoved>5,r=s.button;if(this.dragging=!1,a)return;const o=e.getBoundingClientRect(),l=s.clientX-o.left,c=s.clientY-o.top,h=this.hitTest(l,c),[d,u]=this.screenToWorld(l,c);if(r===2){this.cb.onMapContext?.(h,d,u);return}this.cb.onMapClick?.(h,d,u)}),n(e,"pointerleave",()=>{this.hover=null,this.hideTooltip(),this.dirty=!0}),n(e,"wheel",s=>{s.preventDefault();const a=e.getBoundingClientRect(),r=Math.exp(-s.deltaY*.0012);this.zoomBy(r,s.clientX-a.left,s.clientY-a.top)},{passive:!1}),n(e,"contextmenu",s=>s.preventDefault()),n(e,"dblclick",s=>{const a=e.getBoundingClientRect(),r=s.clientX-a.left,o=s.clientY-a.top,l=this.hitTest(r,o);l&&this.cb.onMapDoubleClick?.(l)})}hitTest(e,t){const n=this._hitArmies||[];for(let r=n.length-1;r>=0;r--){const o=n[r];if(Math.hypot(o.x-e,o.y-t)<o.r)return{kind:"army",id:o.id}}let s=null,a=1e9;for(const r of this._hitSettlements||[]){const o=Math.hypot(r.x-e,r.y-t);o<r.r&&o<a&&(a=o,s={kind:"settlement",id:r.id})}return s}updateHover(e,t,n,s){const a=this.hitTest(e,t);JSON.stringify(a)!==JSON.stringify(this.hover)&&(this.hover=a,this.dirty=!0,this.canvas.style.cursor=a?"pointer":"grab"),a&&this.state?this.showTooltip(a,n,s):this.hideTooltip()}showTooltip(e,t,n){const s=this.state;if(!this.tooltip)return;const a=this.canvas.getBoundingClientRect();let r="";if(e.kind==="settlement"){const d=s.settlements[e.id],u=Ze[d.faction];r=`<div class="tt-head"><span class="tt-swatch" style="background:${u.color}"></span><b>${d.name}</b><span class="tt-type">${d.type}</span></div>
        <div class="tt-sub">${u.name}</div>
        <div class="tt-grid"><span>Garrison <b>${d.garrison}</b></span><span>Walls <b>${"◆".repeat(Math.max(1,d.fortLevel||1))}</b></span><span>Order <b>${Math.round(d.order)}%</b></span><span>Levies <b>${Math.round(d.pop/25)}</b></span></div>
        ${d.underSiege?'<div class="tt-alert">⚔ Under siege</div>':""}
        ${d.construction?`<div class="tt-note">Building ${d.construction.id} · ${d.construction.daysLeft}d</div>`:""}`}else{const d=s.armies[e.id];if(!d)return;const u=Ze[d.faction],f=d.general?s.characters[d.general]:null;r=`<div class="tt-head"><span class="tt-swatch" style="background:${u.color}"></span><b>${d.name}</b><span class="tt-type">${d.stance}</span></div>
        <div class="tt-sub">${u.name} · ${f?f.name:"No commander"}</div>
        <div class="tt-grid"><span>Men <b>${Zt(d)}</b></span><span>Morale <b>${Math.round(d.morale)}%</b></span><span>Supply <b>${Math.round(d.supply)}%</b></span><span>Companies <b>${Object.values(d.roster).reduce((p,y)=>p+y.length,0)}</b></span></div>`}this.tooltip.innerHTML=r,this.tooltip.classList.add("show");const o=this.tooltip.offsetWidth||240,l=this.tooltip.offsetHeight||100;let c=t-a.left+18,h=n-a.top+16;c+o>this.W-8&&(c=t-a.left-o-14),h+l>this.H-8&&(h=n-a.top-l-12),this.tooltip.style.transform=`translate(${Math.max(8,c)}px, ${Math.max(8,h)}px)`}hideTooltip(){this.tooltip?.classList.remove("show")}}const Dl="188",Sf=0,Ec=1,wf=2,oa=1,ld=2,ia=3,Qi=0,bn=1,yn=2,Cs=0,Rs=1,To=2,Ac=3,Cc=4,Tf=5,Ts=100,Ef=101,Af=102,Cf=103,Rf=104,Pf=200,Lf=201,Df=202,If=203,cd=204,hd=205,Nf=206,Ff=207,Uf=208,kf=209,Of=210,Bf=211,zf=212,Gf=213,Hf=214,Eo=0,Ao=1,Co=2,ma=3,Ro=4,Po=5,Lo=6,Do=7,dd=0,Vf=1,Wf=2,_i=0,ud=1,fd=2,pd=3,Il=4,md=5,gd=6,vd=7,yd=300,Ui=301,ji=302,lr=303,cr=304,Ls=1e3,vi=1001,Io=1002,zt=1003,Br=1004,Rc=1005,wn=1006,$f=1007,Ds=1008,Rn=1009,_d=1010,xd=1011,ga=1012,Nl=1013,ii=1014,Pn=1015,si=1016,Fl=1017,Ul=1018,Is=1020,bd=35902,Md=35899,Sd=1021,wd=1022,ei=1023,Mi=1026,mi=1027,kl=1028,Ol=1029,es=1030,Bl=1031,zl=1033,hr=33776,dr=33777,ur=33778,fr=33779,No=35840,Fo=35841,Uo=35842,ko=35843,Oo=36196,Bo=37492,zo=37496,Go=37488,Ho=37489,vr=37490,Vo=37491,Wo=37808,$o=37809,qo=37810,Xo=37811,Yo=37812,Zo=37813,Ko=37814,Jo=37815,Qo=37816,jo=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,al=36494,rl=36495,ol=36283,ll=36284,yr=36285,cl=36286,qf=3200,hl=0,Xf=1,Ni="",vn="srgb",_r="srgb-linear",xr="linear",At="srgb",zr=7680,Yf=519,Zf=512,Kf=513,Jf=514,Td=515,Qf=516,jf=517,Ed=518,Ad=519,e0=35044,sa=35048,Pc="300 es",$n=2e3,va=2001;function t0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){const i=br("canvas");return i.style.display="block",i}const Lc={};function Dc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=Cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yi(...i){const e=i.join(" ");e in Lc||(Lc[e]=!0,nt(...i))}function i0(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const s0={[Eo]:Eo,[Co]:Lo,[Ro]:Ro,[ma]:Po,[Ao]:Ao,[Lo]:Co,[Do]:Do,[Po]:ma};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ic=1234567;const la=Math.PI/180,ya=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Gl(i,e){return(i%e+e)%e}function a0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function r0(i,e,t){return i!==e?(t-i)/(e-i):0}function ca(i,e,t){return(1-t)*i+t*e}function o0(i,e,t,n){return ca(i,e,1-Math.exp(-t*n))}function l0(i,e=1){return e-Math.abs(Gl(i,e*2)-e)}function c0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function u0(i,e){return i+Math.random()*(e-i)}function f0(i){return i*(.5-Math.random())}function p0(i){i!==void 0&&(Ic=i);let e=Ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(i){return i*la}function g0(i){return i*ya}function v0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function y0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Mr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _0(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const x0={DEG2RAD:la,RAD2DEG:ya,generateUUID:ss,clamp:ut,euclideanModulo:Gl,mapLinear:a0,inverseLerp:r0,lerp:ca,damp:o0,pingpong:l0,smoothstep:c0,smootherstep:h0,randInt:d0,randFloat:u0,randFloatSpread:f0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:v0,ceilPowerOfTwo:y0,floorPowerOfTwo:Mr,setQuaternionFromProperEuler:_0,normalize:Pd,denormalize:Rd},ac=class ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ac.prototype.isVector2=!0;let ye=ac;class Si{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=a[r+0],f=a[r+1],p=a[r+2],y=a[r+3];if(d!==y||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let v=1-o;if(g<.9995){const b=Math.acos(g),x=Math.sin(b);v=Math.sin(v*b)/x,o=Math.sin(o*b)/x,l=l*v+u*o,c=c*v+f*o,h=h*v+p*o,d=d*v+y*o}else{l=l*v+u*o,c=c*v+f*o,h=h*v+p*o,d=d*v+y*o;const b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(a/2),u=l(n/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rc=class rc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gr.copy(this).projectOnVector(e),this.sub(Gr)}reflect(e){return this.sub(Gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rc.prototype.isVector3=!0;let U=rc;const Gr=new U,Nc=new Si,oc=class oc{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],y=s[0],g=s[3],v=s[6],b=s[1],x=s[4],_=s[7],A=s[2],M=s[5],m=s[8];return a[0]=r*y+o*b+l*A,a[3]=r*g+o*x+l*M,a[6]=r*v+o*_+l*m,a[1]=c*y+h*b+d*A,a[4]=c*g+h*x+d*M,a[7]=c*v+h*_+d*m,a[2]=u*y+f*b+p*A,a[5]=u*g+f*x+p*M,a[8]=u*v+f*_+p*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,f=c*a-r*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*r)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*a-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(r*t-n*a)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oc.prototype.isMatrix3=!0;let at=oc;const Hr=new at,Fc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){const i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===At&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Fc,fromXYZ:Uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Fc,fromXYZ:Uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}const bt=b0();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class M0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=br("canvas")),os.width=e.width,os.height=e.height;const s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=xi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let S0=0;class Vl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Vr(s[r].image)):a.push(Vr(s[r]))}else a=Vr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Vr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?M0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let w0=0;const Wr=new U;class cn extends is{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=vi,s=vi,a=wn,r=Ds,o=ei,l=Rn,c=cn.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ss(),this.name="",this.source=new Vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wr).x}get height(){return this.source.getSize(Wr).y}get depth(){return this.source.getSize(Wr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=yd;cn.DEFAULT_ANISOTROPY=1;const lc=class lc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ut(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],g=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,A=(v+1)/2,M=(h+u)/4,m=(d+y)/4,S=(p+g)/4;return x>_&&x>A?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=M/n,a=m/n):_>A?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=M/s,a=S/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=m/a,s=S/a),this.set(n,s,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lc.prototype.isVector4=!0;let Nt=lc;class T0 extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new cn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends T0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ld extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class E0 extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ar=class Ar{constructor(e,t,n,s,a,r,o,l,c,h,d,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,d,u,f,p,y,g)}set(e,t,n,s,a,r,o,l,c,h,d,u,f,p,y,g){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=a,v[5]=r,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=f,v[7]=p,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ar().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),a=1/ls.setFromMatrixColumn(e,1).length(),r=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*h,f=r*d,p=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,y=c*d;t[0]=u+y*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=y+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,y=c*d;t[0]=u-y*o,t[4]=-r*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=y-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,f=r*d,p=o*h,y=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-y*d}else if(e.order==="XZY"){const u=r*l,f=r*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=r*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,C0)}lookAt(e,t,n){const s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ei.crossVectors(n,En),Ei.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ei.crossVectors(n,En)),Ei.normalize(),Ra.crossVectors(En,Ei),s[0]=Ei.x,s[4]=Ra.x,s[8]=En.x,s[1]=Ei.y,s[5]=Ra.y,s[9]=En.y,s[2]=Ei.z,s[6]=Ra.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],y=n[6],g=n[10],v=n[14],b=n[3],x=n[7],_=n[11],A=n[15],M=s[0],m=s[4],S=s[8],C=s[12],w=s[1],P=s[5],D=s[9],L=s[13],z=s[2],F=s[6],V=s[10],H=s[14],ee=s[3],Y=s[7],N=s[11],X=s[15];return a[0]=r*M+o*w+l*z+c*ee,a[4]=r*m+o*P+l*F+c*Y,a[8]=r*S+o*D+l*V+c*N,a[12]=r*C+o*L+l*H+c*X,a[1]=h*M+d*w+u*z+f*ee,a[5]=h*m+d*P+u*F+f*Y,a[9]=h*S+d*D+u*V+f*N,a[13]=h*C+d*L+u*H+f*X,a[2]=p*M+y*w+g*z+v*ee,a[6]=p*m+y*P+g*F+v*Y,a[10]=p*S+y*D+g*V+v*N,a[14]=p*C+y*L+g*H+v*X,a[3]=b*M+x*w+_*z+A*ee,a[7]=b*m+x*P+_*F+A*Y,a[11]=b*S+x*D+_*V+A*N,a[15]=b*C+x*L+_*H+A*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],y=e[7],g=e[11],v=e[15],b=l*f-c*u,x=o*f-c*d,_=o*u-l*d,A=r*f-c*h,M=r*u-l*h,m=r*d-o*h;return t*(y*b-g*x+v*_)-n*(p*b-g*A+v*M)+s*(p*x-y*A+v*m)-a*(p*_-y*M+g*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],y=e[13],g=e[14],v=e[15],b=t*o-n*r,x=t*l-s*r,_=t*c-a*r,A=n*l-s*o,M=n*c-a*o,m=s*c-a*l,S=h*y-d*p,C=h*g-u*p,w=h*v-f*p,P=d*g-u*y,D=d*v-f*y,L=u*v-f*g,z=b*L-x*D+_*P+A*w-M*C+m*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/z;return e[0]=(o*L-l*D+c*P)*F,e[1]=(s*D-n*L-a*P)*F,e[2]=(y*m-g*M+v*A)*F,e[3]=(u*M-d*m-f*A)*F,e[4]=(l*w-r*L-c*C)*F,e[5]=(t*L-s*w+a*C)*F,e[6]=(g*_-p*m-v*x)*F,e[7]=(h*m-u*_+f*x)*F,e[8]=(r*D-o*w+c*S)*F,e[9]=(n*w-t*D-a*S)*F,e[10]=(p*M-y*_+v*b)*F,e[11]=(d*_-h*M-f*b)*F,e[12]=(o*C-r*P-l*S)*F,e[13]=(t*P-n*C+s*S)*F,e[14]=(y*x-p*A-g*b)*F,e[15]=(h*A-d*x+u*b)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,f=a*h,p=a*d,y=r*h,g=r*d,v=o*d,b=l*c,x=l*h,_=l*d,A=n.x,M=n.y,m=n.z;return s[0]=(1-(y+v))*A,s[1]=(f+_)*A,s[2]=(p-x)*A,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(u+v))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+x)*m,s[9]=(g-b)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();a<0&&(r=-r),kn.copy(this);const c=1/r,h=1/o,d=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=$n,l=!1){const c=this.elements,h=2*a/(t-e),d=2*a/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,y;if(l)p=a/(r-a),y=r*a/(r-a);else if(o===$n)p=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===va)p=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=$n,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,y;if(l)p=1/(r-a),y=r/(r-a);else if(o===$n)p=-2/(r-a),y=-(r+a)/(r-a);else if(o===va)p=-1/(r-a),y=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ar.prototype.isMatrix4=!0;let Ve=Ar;const ls=new U,kn=new Ve,A0=new U(0,0,0),C0=new U(1,1,1),Ei=new U,Ra=new U,En=new U,kc=new Ve,Oc=new Si;class Xn{constructor(e=0,t=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let R0=0;const Bc=new U,cs=new Si,ci=new Ve,Pa=new U,qs=new U,P0=new U,L0=new Si,zc=new U(1,0,0),Gc=new U(0,1,0),Hc=new U(0,0,1),Vc={type:"added"},D0={type:"removed"},hs={type:"childadded",child:null},$r={type:"childremoved",child:null};let qr=!0,Xr=!0;class fn extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new U,t=new Xn,n=new Si,s=new U(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new at}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=qr,this.matrixWorldAutoUpdate=Xr,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(qs,Pa,this.up):ci.lookAt(Pa,qs,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ci),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),hs.child=e,this.dispatchEvent(hs),hs.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),$r.child=e,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xr=e}}fn.DEFAULT_UP=new U(0,1,0);class Mt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I0={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Zr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Gl(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Zr(r,a,e+1/3),this.g=Zr(r,a,e),this.b=Zr(r,a,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(a){a!==void 0&&parseFloat(a)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return bt.workingToColorSpace(on.copy(this),e),Math.round(ut(on.r*255,0,255))*65536+Math.round(ut(on.g*255,0,255))*256+Math.round(ut(on.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(on.copy(this),t);const n=on.r,s=on.g,a=on.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=vn){bt.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(zi),On.s===0&&(On.h=zi.h),zi.s===0&&(zi.h=On.h);const n=ca(On.h,zi.h,t),s=ca(On.s,zi.s,t),a=ca(On.l,zi.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ke;ke.NAMES=Dd;class $l{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new $l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class N0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bn=new U,hi=new U,Kr=new U,di=new U,ds=new U,us=new U,Wc=new U,Jr=new U,Qr=new U,jr=new U,eo=new Nt,to=new Nt,no=new Nt;class Fi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Bn.subVectors(s,t),hi.subVectors(n,t),Kr.subVectors(e,t);const r=Bn.dot(Bn),o=Bn.dot(hi),l=Bn.dot(Kr),c=hi.dot(hi),h=hi.dot(Kr),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(r*h-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,di.x),l.addScaledVector(r,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(eo,a.x),r.addScaledVector(to,a.y),r.addScaledVector(no,a.z),r}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),hi.subVectors(e,t),Bn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Fi.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;ds.subVectors(s,n),us.subVectors(a,n),Jr.subVectors(e,n);const l=ds.dot(Jr),c=us.dot(Jr);if(l<=0&&c<=0)return t.copy(n);Qr.subVectors(e,s);const h=ds.dot(Qr),d=us.dot(Qr);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(ds,r);jr.subVectors(e,a);const f=ds.dot(jr),p=us.dot(jr);if(p>=0&&f<=p)return t.copy(a);const y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(us,o);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Wc.subVectors(a,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Wc,o);const v=1/(g+y+u);return r=y*v,o=u*v,t.copy(n).addScaledVector(ds,r).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class as{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zn):zn.fromBufferAttribute(a,r),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),Da.subVectors(this.max,Xs),fs.subVectors(e.a,Xs),ps.subVectors(e.b,Xs),ms.subVectors(e.c,Xs),!io(F0,fs,ps,ms,Da)))return!1;Ai.subVectors(ps,fs),Ci.subVectors(ms,ps),Gi.subVectors(fs,ms);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Gi.z,Gi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Gi.z,0,-Gi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Gi.y,Gi.x,0];return io(t,fs,ps,ms,Da)?(Ia.crossVectors(Ai,Ci),t=[Ia.x,Ia.y,Ia.z],io(t,fs,ps,ms,Da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,La=new as,fs=new U,ps=new U,ms=new U,Ai=new U,Ci=new U,Gi=new U,Xs=new U,Da=new U,Ia=new U,Hi=new U,F0=[1,0,0,0,1,0,0,0,1];function io(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Hi.fromArray(i,a);const o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $t=new U,Na=new ye;let U0=0;class nn extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=e0,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.array)}}class Id extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nd extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const k0=new as,Ys=new U,so=new U;class Os{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):k0.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);const t=Ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(so)),this.expandByPoint(Ys.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let O0=0;const In=new Ve,ao=new fn,gs=new U,An=new as,Zs=new as,Zn=new U,Fa=new U,Ua=new U;class tn extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t0(e)?Nd:Id)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new at().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];An.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,An.min),Ua.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(An.min,Zs.min),Ua.addVectors(An.max,Zs.max),An.expandByPoint(Fa),An.expandByPoint(Ua)):(An.expandByPoint(Zs.min),An.expandByPoint(Zs.max))}An.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Zn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Zn.add(gs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;const h=new U,d=new U,u=new U,f=new ye,p=new ye,y=new ye,g=new U,v=new U;function b(C,w,P){c[C]=c[w]=c[P]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,P),f.fromBufferAttribute(a,C),p.fromBufferAttribute(a,w),y.fromBufferAttribute(a,P),d.sub(h),u.sub(h),p.sub(f),y.sub(f);const D=1/(p.x*y.y-y.x*p.y);isFinite(D)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(D),v.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(D),o[C].add(g),o[w].add(g),o[P].add(g),l[C].add(v),l[w].add(v),l[P].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){const P=x[C],D=P.start,L=P.count;for(let z=D,F=Math.min(e.count,D+L);z<F;z+=3)b(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const _=new U,A=new U,M=new U,m=new U;function S(C){M.fromBufferAttribute(s,C),m.copy(M);const w=o[C];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),A.crossVectors(m,w);const D=A.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,w=n.count;C<w;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,g),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let v=0;v<h;v++)u[p++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ro=new U,B0=new U,z0=new at;class Li{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ro.subVectors(n,t).cross(B0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ro),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(ro).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let G0=0;class Bs extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Rs,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=hd,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fi=new U,oo=new U,ka=new U,Oa=new U;class ql{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oo.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(oo);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ka),o=Oa.dot(this.direction),l=-Oa.dot(ka),c=Oa.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*l-o,u=r*o-l,p=a*h,d>=0)if(u>=-p)if(u<=p){const y=1/h;d*=y,u*=y,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oo).addScaledVector(ka,u),f}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,p=t.x-r.x,y=t.y-r.y,g=t.z-r.z,v=n.x-r.x,b=n.y-r.y,x=n.z-r.z,_=Math.abs(l),A=Math.abs(c),M=Math.abs(h);let m,S,C,w,P,D,L,z,F,V,H,ee;if(_>=A&&_>=M?(C=l,D=d,F=p,ee=v,l>=0?(m=c,S=h,w=u,P=f,L=y,z=g,V=b,H=x):(m=h,S=c,w=f,P=u,L=g,z=y,V=x,H=b)):A>=M?(C=c,D=u,F=y,ee=b,c>=0?(m=h,S=l,w=f,P=d,L=g,z=p,V=x,H=v):(m=l,S=h,w=d,P=f,L=p,z=g,V=v,H=x)):(C=h,D=f,F=g,ee=x,h>=0?(m=l,S=c,w=d,P=u,L=p,z=y,V=v,H=b):(m=c,S=l,w=u,P=d,L=y,z=p,V=b,H=v)),C===0)return null;const Y=m/C,N=S/C,X=1/C,ae=w-Y*D,fe=P-N*D,Z=L-Y*F,pe=z-N*F,Le=V-Y*ee,Ge=H-N*ee,ue=Le*pe-Ge*Z,qe=ae*Ge-fe*Le,Je=Z*fe-pe*ae;if(s){if(ue<0||qe<0||Je<0)return null}else if((ue<0||qe<0||Je<0)&&(ue>0||qe>0||Je>0))return null;const We=ue+qe+Je;if(We===0)return null;const it=X*(ue*D+qe*F+Je*ee);return(We>0?it<0:it>0)?null:this.at(it/We,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ha extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $c=new Ve,Vi=new ql,Ba=new Os,qc=new U,za=new U,Ga=new U,Ha=new U,Xc=new U,Yc=new U,Zc=new U,Va=new ye,Wa=new ye,$a=new ye,lo=new Nt,qa=new Nt,Kc=new U,Xa=new U;class ge extends fn{constructor(e=new tn,t=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){qa.setScalar(0);for(let c=0,h=r.length;c<h;c++){const d=l[c];d!==0&&(lo.fromBufferAttribute(r[c],t),o?qa.addScaledVector(lo,d):qa.addScaledVector(lo.sub(n),d))}n.add(qa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(a),Vi.copy(e.ray).recast(e.near),!(Ba.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ba,qc)===null||Vi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&($c.copy(a).invert(),Vi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){const g=u[p],v=r[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,A=x;_<A;_+=3){const M=o.getX(_),m=o.getX(_+1),S=o.getX(_+2);s=Ya(this,v,e,n,c,h,d,M,m,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,v=y;g<v;g+=3){const b=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Ya(this,r,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){const g=u[p],v=r[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,A=x;_<A;_+=3){const M=_,m=_+1,S=_+2;s=Ya(this,v,e,n,c,h,d,M,m,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,v=y;g<v;g+=3){const b=g,x=g+1,_=g+2;s=Ya(this,r,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function H0(i,e,t,n,s,a,r,o){let l;if(e.side===bn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Qi,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:i}}function Ya(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,za),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Ha);const h=H0(i,e,t,n,za,Ga,Ha,Kc);if(h){const d=new U;Fi.getBarycoord(Kc,za,Ga,Ha,d),s&&(i.getVertexAttribute("uv",o,Va),i.getVertexAttribute("uv",l,Wa),i.getVertexAttribute("uv",c,$a),h.uv=new ye().addScaledVector(Va,d.x).addScaledVector(Wa,d.y).addScaledVector($a,d.z)),a&&(i.getVertexAttribute("uv1",o,Va),i.getVertexAttribute("uv1",l,Wa),i.getVertexAttribute("uv1",c,$a),h.uv1=new ye().addScaledVector(Va,d.x).addScaledVector(Wa,d.y).addScaledVector($a,d.z)),r&&(i.getVertexAttribute("normal",o,Xc),i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",c,Zc),h.normal=new U().addScaledVector(Xc,d.x).addScaledVector(Yc,d.y).addScaledVector(Zc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};Fi.getNormal(za,Ga,Ha,u.normal),h.face=u,h.barycoord=d}return h}class Fd extends cn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=zt,h=zt,d,u){super(null,r,o,l,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jc extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vs=new Ve,Qc=new Ve,Za=[],jc=new as,V0=new Ve,Ks=new ge,Js=new Os;class Yi extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),jc.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(jc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Js.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,vs),Qc.multiplyMatrices(n,vs),Ks.matrixWorld=Qc,Ks.raycast(e,Za);for(let r=0,o=Za.length;r<o;r++){const l=Za[r];l.instanceId=a,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(s*this.count),s,this.count,kl,Pn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Wi=new Os,W0=new ye(.5,.5),Ka=new U;class _a{constructor(e=new Li,t=new Li,n=new Li,s=new Li,a=new Li,r=new Li){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],y=a[9],g=a[10],v=a[11],b=a[12],x=a[13],_=a[14],A=a[15];if(s[0].setComponents(c-r,f-h,v-p,A-b).normalize(),s[1].setComponents(c+r,f+h,v+p,A+b).normalize(),s[2].setComponents(c+o,f+d,v+y,A+x).normalize(),s[3].setComponents(c-o,f-d,v-y,A-x).normalize(),n)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,f-u,v-g,A-_).normalize();else if(s[4].setComponents(c-l,f-u,v-g,A-_).normalize(),t===$n)s[5].setComponents(c+l,f+u,v+g,A+_).normalize();else if(t===va)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=W0.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const eh=new Ve;class Xl{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];eh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new _a),n[s].setFromProjectionMatrix(eh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _a),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Xl().copy(this)}}class dl extends Bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new Ve,ul=new ql,Ja=new Os,Qa=new U;class Ud extends fn{constructor(e=new tn,t=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=a,e.ray.intersectsSphere(Ja)===!1)return;th.copy(s).invert(),ul.copy(e.ray).applyMatrix4(th);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=u,y=f;p<y;p++){const g=c.getX(p);Qa.fromBufferAttribute(d,g),nh(Qa,g,l,s,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,y=f;p<y;p++)Qa.fromBufferAttribute(d,p),nh(Qa,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function nh(i,e,t,n,s,a,r){const o=ul.distanceSqToPoint(i);if(o<t){const l=new U;ul.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class kd extends cn{constructor(e=[],t=Ui,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yl extends cn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ns extends cn{constructor(e,t,n=ii,s,a,r,o=zt,l=zt,c,h=Mi,d=1){if(h!==Mi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Od extends Ns{constructor(e,t=ii,n=Ui,s,a,r=zt,o=zt,l,c=Mi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bd extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class se extends tn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2));function p(y,g,v,b,x,_,A,M,m,S,C){const w=_/m,P=A/S,D=_/2,L=A/2,z=M/2,F=m+1,V=S+1;let H=0,ee=0;const Y=new U;for(let N=0;N<V;N++){const X=N*P-L;for(let ae=0;ae<F;ae++){const fe=ae*w-D;Y[y]=fe*b,Y[g]=X*x,Y[v]=z,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[v]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(ae/m),d.push(1-N/S),H+=1}}for(let N=0;N<S;N++)for(let X=0;X<m;X++){const ae=u+X+F*N,fe=u+X+F*(N+1),Z=u+(X+1)+F*(N+1),pe=u+(X+1)+F*N;l.push(ae,fe,pe),l.push(fe,Z,pe),ee+=6}o.addGroup(f,ee,C),f+=ee,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new se(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sr extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new U,h=new ye;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class be extends tn{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let p=0;const y=[],g=n/2;let v=0;b(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function b(){const _=new U,A=new U;let M=0;const m=(t-e)/n;for(let S=0;S<=a;S++){const C=[],w=S/a,P=w*(t-e)+e;for(let D=0;D<=s;D++){const L=D/s,z=L*l+o,F=Math.sin(z),V=Math.cos(z);A.x=P*F,A.y=-w*n+g,A.z=P*V,d.push(A.x,A.y,A.z),_.set(F,m,V).normalize(),u.push(_.x,_.y,_.z),f.push(L,1-w),C.push(p++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<a;C++){const w=y[C][S],P=y[C+1][S],D=y[C+1][S+1],L=y[C][S+1];(e>0||C!==0)&&(h.push(w,P,L),M+=3),(t>0||C!==a-1)&&(h.push(P,D,L),M+=3)}c.addGroup(v,M,0),v+=M}function x(_){const A=p,M=new ye,m=new U;let S=0;const C=_===!0?e:t,w=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),p++;const P=p;for(let D=0;D<=s;D++){const z=D/s*l+o,F=Math.cos(z),V=Math.sin(z);m.x=C*V,m.y=g*w,m.z=C*F,d.push(m.x,m.y,m.z),u.push(0,w,0),M.x=F*.5+.5,M.y=V*.5*w+.5,f.push(M.x,M.y),p++}for(let D=0;D<s;D++){const L=A+D,z=P+D;_===!0?h.push(z,z+1,L):h.push(z+1,z,L),S+=3}c.addGroup(v,S,_===!0?1:2),v+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new be(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _t extends be{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new _t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cr extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(a.slice(),3)),this.setAttribute("uv",new Ct(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const x=new U,_=new U,A=new U;for(let M=0;M<t.length;M+=3)f(t[M+0],x),f(t[M+1],_),f(t[M+2],A),l(x,_,A,b)}function l(b,x,_,A){const M=A+1,m=[];for(let S=0;S<=M;S++){m[S]=[];const C=b.clone().lerp(_,S/M),w=x.clone().lerp(_,S/M),P=M-S;for(let D=0;D<=P;D++)D===0&&S===M?m[S][D]=C:m[S][D]=C.clone().lerp(w,D/P)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){const w=Math.floor(C/2);C%2===0?(u(m[S][w+1]),u(m[S+1][w]),u(m[S][w])):(u(m[S][w+1]),u(m[S+1][w+1]),u(m[S+1][w]))}}function c(b){const x=new U;for(let _=0;_<a.length;_+=3)x.x=a[_+0],x.y=a[_+1],x.z=a[_+2],x.normalize().multiplyScalar(b),a[_+0]=x.x,a[_+1]=x.y,a[_+2]=x.z}function h(){const b=new U;for(let x=0;x<a.length;x+=3){b.x=a[x+0],b.y=a[x+1],b.z=a[x+2];const _=g(b)/2/Math.PI+.5,A=v(b)/Math.PI+.5;r.push(_,1-A)}p(),d()}function d(){for(let b=0;b<r.length;b+=6){const x=r[b+0],_=r[b+2],A=r[b+4],M=Math.max(x,_,A),m=Math.min(x,_,A);M>.9&&m<.1&&(x<.2&&(r[b+0]+=1),_<.2&&(r[b+2]+=1),A<.2&&(r[b+4]+=1))}}function u(b){a.push(b.x,b.y,b.z)}function f(b,x){const _=b*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function p(){const b=new U,x=new U,_=new U,A=new U,M=new ye,m=new ye,S=new ye;for(let C=0,w=0;C<a.length;C+=9,w+=6){b.set(a[C+0],a[C+1],a[C+2]),x.set(a[C+3],a[C+4],a[C+5]),_.set(a[C+6],a[C+7],a[C+8]),M.set(r[w+0],r[w+1]),m.set(r[w+2],r[w+3]),S.set(r[w+4],r[w+5]),A.copy(b).add(x).add(_).divideScalar(3);const P=g(A);y(M,w+0,b,P),y(m,w+2,x,P),y(S,w+4,_,P)}}function y(b,x,_,A){A<0&&b.x===1&&(r[x]=b.x-1),_.x===0&&_.z===0&&(r[x]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.vertices,e.indices,e.radius,e.detail)}}class Zl extends Cr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zl(e.radius,e.detail)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],u=n[s+1]-h,f=(r-h)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ye:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],a=[],r=[],o=new U,l=new Ve;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(ut(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Kl extends oi{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $0 extends Kl{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let u=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+d)+(l-o)/d;u*=h,f*=h,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const ih=new U,sh=new U,co=new Jl,ho=new Jl,uo=new Jl;class q0 extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(sh.subVectors(s[0],s[1]).add(s[0]),c=sh);const d=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(ih.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=ih),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),co.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,y,g),ho.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,y,g),uo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(co.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ho.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),uo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(co.calc(l),ho.calc(l),uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ah(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function X0(i,e){const t=1-i;return t*t*e}function Y0(i,e){return 2*(1-i)*i*e}function Z0(i,e){return i*i*e}function da(i,e,t,n){return X0(i,e)+Y0(i,t)+Z0(i,n)}function K0(i,e){const t=1-i;return t*t*t*e}function J0(i,e){const t=1-i;return 3*t*t*i*e}function Q0(i,e){return 3*(1-i)*i*i*e}function j0(i,e){return i*i*i*e}function ua(i,e,t,n,s){return K0(i,e)+J0(i,t)+Q0(i,n)+j0(i,s)}class zd extends oi{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ua(e,s.x,a.x,r.x,o.x),ua(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ep extends oi{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ua(e,s.x,a.x,r.x,o.x),ua(e,s.y,a.y,r.y,o.y),ua(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gd extends oi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tp extends oi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends oi{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(da(e,s.x,a.x,r.x),da(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends oi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(da(e,s.x,a.x,r.x),da(e,s.y,a.y,r.y),da(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vd extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(ah(o,l.x,c.x,h.x,d.x),ah(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var fl=Object.freeze({__proto__:null,ArcCurve:$0,CatmullRomCurve3:q0,CubicBezierCurve:zd,CubicBezierCurve3:ep,EllipseCurve:Kl,LineCurve:Gd,LineCurve3:tp,QuadraticBezierCurve:Hd,QuadraticBezierCurve3:np,SplineCurve:Vd});class ip extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class rh extends ip{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gd(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const a=new Hd(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){const o=new zd(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){const c=new Kl(e,t,n,s,a,r,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ql extends rh{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new rh().fromJSON(s))}return this}}function sp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let a=Wd(i,0,s,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=cp(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){const f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return xa(a,r,t,o,l,c,0),r}function Wd(i,e,t,n,s){let a;if(s===xp(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=oh(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=oh(r/n|0,i[r],i[r+1],a);return a&&Fs(a,a.next)&&(Ma(a),a=a.next),a}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,a,r){if(!i)return;!r&&a&&pp(i,n,s,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?rp(i,n,s,a):ap(i)){e.push(l.i,i.i,c.i),Ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=op(ts(i),e),xa(i,e,t,n,s,a,2)):r===2&&lp(i,e,t,n,s,a):xa(ts(i),e,t,n,s,a,1);break}}}function ap(i){const e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;const s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,a,r),d=Math.min(o,l,c),u=Math.max(s,a,r),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&aa(s,o,a,l,r,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rp(i,e,t,n){const s=i.prev,a=i,r=i.next;if(kt(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,d=a.y,u=r.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),v=pl(f,p,e,t,n),b=pl(y,g,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=v&&_&&_.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==r&&aa(o,h,l,d,c,u,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&aa(o,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=v;){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==r&&aa(o,h,l,d,c,u,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&aa(o,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function op(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Fs(n,s)&&qd(n,t,t.next,s)&&ba(n,s)&&ba(s,n)&&(e.push(n.i,t.i,s.i),Ma(t),Ma(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function lp(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&vp(r,o)){let l=Xd(r,o);r=ts(r,r.next),l=ts(l,l.next),xa(r,e,t,n,s,a,0),xa(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function cp(i,e,t,n){const s=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,c=Wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gp(c))}s.sort(hp);for(let a=0;a<s.length;a++)t=dp(s[a],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dp(i,e){const t=up(i,e);if(!t)return e;const n=Xd(t,i);return ts(n,n.next),ts(t,t.next)}function up(i,e){let t=e;const n=i.x,s=i.y;let a=-1/0,r;if(Fs(i,t))return t;do{if(Fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$d(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);ba(t,i)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&fp(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function fp(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function pp(i,e,t,n){let s=i;do s.z===0&&(s.z=pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $d(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function aa(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&$d(i,e,t,n,s,a,r,o)}function vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yp(i,e)&&(ba(i,e)&&ba(e,i)&&_p(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Fs(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fs(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){const s=er(kt(i,e,t)),a=er(kt(i,e,n)),r=er(kt(t,n,i)),o=er(kt(t,n,e));return!!(s!==a&&r!==o||s===0&&ja(i,t,e)||a===0&&ja(i,n,e)||r===0&&ja(t,i,n)||o===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function er(i){return i>0?1:i<0?-1:0}function yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function _p(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xd(i,e){const t=ml(i.i,i.x,i.y),n=ml(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function oh(i,e,t,n){const s=ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class bp{static triangulate(e,t,n=2){return sp(e,t,n)}}class As{static area(e){const t=e.length;let n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const n=[],s=[],a=[];lh(e),ch(n,e);let r=e.length;t.forEach(lh);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,ch(n,t[l]);const o=bp.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function lh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ta extends tn{constructor(e=new Ql([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Mp;let x,_=!1,A,M,m,S;if(v){x=v.getSpacedPoints(h),_=!0,u=!1;const ne=v.isCatmullRomCurve3?v.closed:!1;A=v.computeFrenetFrames(h,ne),M=new U,m=new U,S=new U}u||(g=0,f=0,p=0,y=0);const C=o.extractPoints(c);let w=C.shape;const P=C.holes;!As.isClockWise(w)&&(w=w.reverse());for(let ne=0,de=P.length;ne<de;ne++){const he=P[ne];As.isClockWise(he)&&(P[ne]=he.reverse())}function L(ne){const he=10000000000000001e-36;let Fe=ne[0];for(let Me=1;Me<=ne.length;Me++){const rt=Me%ne.length,Ye=ne[rt],ft=Ye.x-Fe.x,vt=Ye.y-Fe.y,Tt=ft*ft+vt*vt,B=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Fe.x),Math.abs(Fe.y)),Vt=he*B*B;if(Tt<=Vt){ne.splice(rt,1),Me--;continue}Fe=Ye}}L(w),P.forEach(L);const z=P.length,F=w;for(let ne=0;ne<z;ne++){const de=P[ne];w=w.concat(de)}function V(ne,de,he){return de||wt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,he)}const H=w.length;function ee(ne,de,he){let Fe,Me,rt;const Ye=ne.x-de.x,ft=ne.y-de.y,vt=he.x-ne.x,Tt=he.y-ne.y,B=Ye*Ye+ft*ft,Vt=Ye*Tt-ft*vt;if(Math.abs(Vt)>Number.EPSILON){const pt=Math.sqrt(B),Rt=Math.sqrt(vt*vt+Tt*Tt),_e=de.x-ft/pt,Ot=de.y+Ye/pt,Qe=he.x-Tt/Rt,st=he.y+vt/Rt,R=((Qe-_e)*Tt-(st-Ot)*vt)/(Ye*Tt-ft*vt);Fe=_e+Ye*R-ne.x,Me=Ot+ft*R-ne.y;const T=Fe*Fe+Me*Me;if(T<=2)return new ye(Fe,Me);rt=Math.sqrt(T/2)}else{let pt=!1;Ye>Number.EPSILON?vt>Number.EPSILON&&(pt=!0):Ye<-Number.EPSILON?vt<-Number.EPSILON&&(pt=!0):Math.sign(ft)===Math.sign(Tt)&&(pt=!0),pt?(Fe=-ft,Me=Ye,rt=Math.sqrt(B)):(Fe=Ye,Me=ft,rt=Math.sqrt(B/2))}return new ye(Fe/rt,Me/rt)}const Y=[];for(let ne=0,de=F.length,he=de-1,Fe=ne+1;ne<de;ne++,he++,Fe++)he===de&&(he=0),Fe===de&&(Fe=0),Y[ne]=ee(F[ne],F[he],F[Fe]);const N=[];let X,ae=Y.concat();for(let ne=0,de=z;ne<de;ne++){const he=P[ne];X=[];for(let Fe=0,Me=he.length,rt=Me-1,Ye=Fe+1;Fe<Me;Fe++,rt++,Ye++)rt===Me&&(rt=0),Ye===Me&&(Ye=0),X[Fe]=ee(he[Fe],he[rt],he[Ye]);N.push(X),ae=ae.concat(X)}let fe;if(g===0)fe=As.triangulateShape(F,P);else{const ne=[],de=[];for(let he=0;he<g;he++){const Fe=he/g,Me=f*Math.cos(Fe*Math.PI/2),rt=p*Math.sin(Fe*Math.PI/2)+y;for(let Ye=0,ft=F.length;Ye<ft;Ye++){const vt=V(F[Ye],Y[Ye],rt);qe(vt.x,vt.y,-Me),Fe===0&&ne.push(vt)}for(let Ye=0,ft=z;Ye<ft;Ye++){const vt=P[Ye];X=N[Ye];const Tt=[];for(let B=0,Vt=vt.length;B<Vt;B++){const pt=V(vt[B],X[B],rt);qe(pt.x,pt.y,-Me),Fe===0&&Tt.push(pt)}Fe===0&&de.push(Tt)}}fe=As.triangulateShape(ne,de)}const Z=fe.length,pe=p+y;for(let ne=0;ne<H;ne++){const de=u?V(w[ne],ae[ne],pe):w[ne];_?(m.copy(A.normals[0]).multiplyScalar(de.x),M.copy(A.binormals[0]).multiplyScalar(de.y),S.copy(x[0]).add(m).add(M),qe(S.x,S.y,S.z)):qe(de.x,de.y,0)}for(let ne=1;ne<=h;ne++)for(let de=0;de<H;de++){const he=u?V(w[de],ae[de],pe):w[de];_?(m.copy(A.normals[ne]).multiplyScalar(he.x),M.copy(A.binormals[ne]).multiplyScalar(he.y),S.copy(x[ne]).add(m).add(M),qe(S.x,S.y,S.z)):qe(he.x,he.y,d/h*ne)}for(let ne=g-1;ne>=0;ne--){const de=ne/g,he=f*Math.cos(de*Math.PI/2),Fe=p*Math.sin(de*Math.PI/2)+y;for(let Me=0,rt=F.length;Me<rt;Me++){const Ye=V(F[Me],Y[Me],Fe);qe(Ye.x,Ye.y,d+he)}for(let Me=0,rt=P.length;Me<rt;Me++){const Ye=P[Me];X=N[Me];for(let ft=0,vt=Ye.length;ft<vt;ft++){const Tt=V(Ye[ft],X[ft],Fe);_?qe(Tt.x,Tt.y+x[h-1].y,x[h-1].x+he):qe(Tt.x,Tt.y,d+he)}}}Le(),Ge();function Le(){const ne=s.length/3;if(u){let de=0,he=H*de;for(let Fe=0;Fe<Z;Fe++){const Me=fe[Fe];Je(Me[2]+he,Me[1]+he,Me[0]+he)}de=h+g*2,he=H*de;for(let Fe=0;Fe<Z;Fe++){const Me=fe[Fe];Je(Me[0]+he,Me[1]+he,Me[2]+he)}}else{for(let de=0;de<Z;de++){const he=fe[de];Je(he[2],he[1],he[0])}for(let de=0;de<Z;de++){const he=fe[de];Je(he[0]+H*h,he[1]+H*h,he[2]+H*h)}}n.addGroup(ne,s.length/3-ne,0)}function Ge(){const ne=s.length/3;let de=0;ue(F,de),de+=F.length;for(let he=0,Fe=P.length;he<Fe;he++){const Me=P[he];ue(Me,de),de+=Me.length}n.addGroup(ne,s.length/3-ne,1)}function ue(ne,de){let he=ne.length;for(;--he>=0;){const Fe=he;let Me=he-1;Me<0&&(Me=ne.length-1);for(let rt=0,Ye=h+g*2;rt<Ye;rt++){const ft=H*rt,vt=H*(rt+1),Tt=de+Fe+ft,B=de+Me+ft,Vt=de+Me+vt,pt=de+Fe+vt;We(Tt,B,Vt,pt)}}}function qe(ne,de,he){l.push(ne),l.push(de),l.push(he)}function Je(ne,de,he){it(ne),it(de),it(he);const Fe=s.length/3,Me=b.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);dt(Me[0]),dt(Me[1]),dt(Me[2])}function We(ne,de,he,Fe){it(ne),it(de),it(Fe),it(de),it(he),it(Fe);const Me=s.length/3,rt=b.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);dt(rt[0]),dt(rt[1]),dt(rt[3]),dt(rt[1]),dt(rt[2]),dt(rt[3])}function it(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function dt(ne){a.push(ne.x),a.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fl[s.type]().fromJSON(s)),new Ta(n,e.options)}}const Mp={generateTopUV:function(i,e,t,n,s){const a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(a,r),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[a*3],g=e[a*3+1],v=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ye(r,1-l),new ye(c,1-d),new ye(u,1-p),new ye(y,1-v)]:[new ye(o,1-l),new ye(h,1-d),new ye(f,1-p),new ye(g,1-v)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class jl extends Cr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jl(e.radius,e.detail)}}class hn extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],y=[],g=[];for(let v=0;v<h;v++){const b=v*u-r;for(let x=0;x<c;x++){const _=x*d-a;p.push(_,-b,0),y.push(0,0,1),g.push(x/o),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<o;b++){const x=b+c*v,_=b+c*(v+1),A=b+1+c*(v+1),M=b+1+c*v;f.push(x,_,M),f.push(_,A,M)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class wr extends tn{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/s,f=new U,p=new ye;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){const v=a+g/n*r;f.x=d*Math.cos(v),f.y=d*Math.sin(v),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let y=0;y<s;y++){const g=y*(n+1);for(let v=0;v<n;v++){const b=v+g,x=b,_=b+n+1,A=b+n+2,M=b+1;o.push(x,_,M),o.push(_,A,M)}}this.setIndex(o),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gt extends tn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],p=[],y=[],g=[];for(let v=0;v<=n;v++){const b=[],x=v/n,_=r+x*o,A=e*Math.cos(_),M=Math.sqrt(e*e-A*A);let m=0;v===0&&r===0?m=.5/t:v===n&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){const C=S/t,w=s+C*a;d.x=-M*Math.cos(w),d.y=A,d.z=M*Math.sin(w),p.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(C+m,1-x),b.push(c++)}h.push(b)}for(let v=0;v<n;v++)for(let b=0;b<t;b++){const x=h[v][b+1],_=h[v][b],A=h[v+1][b],M=h[v+1][b+1];(v!==0||r>0)&&f.push(x,_,M),(v!==n-1||l<Math.PI)&&f.push(_,A,M)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nn extends tn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new U,f=new U,p=new U;for(let y=0;y<=n;y++){const g=r+y/n*o;for(let v=0;v<=s;v++){const b=v/s*a;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(v/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){const v=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,x=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(v,b,_),l.push(b,x,_)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(hh(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){const e={};for(let t=0;t<i.length;t++){const n=Us(i[t]);for(const s in n)e[s]=n[s]}return e}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Tp={clone:Us,merge:mn};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cp extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends Bs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rp extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pp extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zd extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Lp extends Zd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const fo=new Ve,dh=new U,uh=new U;class Dp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fo,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tr=new U,nr=new Si,Kn=new U;class Kd extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tr,nr,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tr,nr,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ri=new U,fh=new ye,ph=new ye;class Wn extends Kd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Jd extends Kd{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ip extends Dp{constructor(){super(new Jd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends Zd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ys=-90,_s=1;class ec extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(ys,_s,e,t);s.layers=this.layers,this.add(s);const a=new Wn(ys,_s,e,t);a.layers=this.layers,this.add(a);const r=new Wn(ys,_s,e,t);r.layers=this.layers,this.add(r);const o=new Wn(ys,_s,e,t);o.layers=this.layers,this.add(o);const l=new Wn(ys,_s,e,t);l.layers=this.layers,this.add(l);const c=new Wn(ys,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Fp extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const mh=new Ve;class Up{constructor(e,t,n=0,s=1/0){this.ray=new ql(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(e,t=!0,n=[]){return gl(e,this,n,t),n.sort(gh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)gl(e[s],this,n,t);return n.sort(gh),n}}function gh(i,e){return i.distance-e.distance}function gl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)gl(a[r],e,t,!0)}}class kp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vh(i,e,t,n){const s=Op(n);switch(t){case Sd:return i*e;case kl:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case wd:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case ko:return Math.max(i,16)*Math.max(e,8)/4;case No:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case vr:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case al:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yr:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Op(i){switch(i){case Rn:case _d:return{byteLength:1,components:1};case ga:case xd:case si:return{byteLength:2,components:1};case Fl:case Ul:return{byteLength:2,components:4};case ii:case Nl:case Pn:return{byteLength:4,components:1};case bd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);function Qd(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Bp(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){const y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){const g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,km=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ov=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:zp,alphahash_pars_fragment:Gp,alphamap_fragment:Hp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:$p,aomap_fragment:qp,aomap_pars_fragment:Xp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:Kp,beginnormal_vertex:Jp,bsdfs:Qp,iridescence_fragment:jp,bumpmap_pars_fragment:em,clipping_planes_fragment:tm,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:am,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:lm,common:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:dm,displacementmap_vertex:um,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:_m,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Lm,envmap_vertex:bm,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:wm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Im,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Um,lights_physical_pars_fragment:km,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:$m,map_fragment:qm,map_pars_fragment:Xm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:jm,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:ag,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:ug,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Eg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ig,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:Ug,uv_vertex:kg,worldpos_vertex:Og,background_vert:Bg,background_frag:zg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Vg,cube_frag:Wg,depth_vert:$g,depth_frag:qg,distance_vert:Xg,distance_frag:Yg,equirect_vert:Zg,equirect_frag:Kg,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:ev,meshlambert_vert:tv,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:av,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:lv,meshphysical_vert:cv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:uv,points_vert:fv,points_frag:pv,shadow_vert:mv,shadow_frag:gv,sprite_vert:vv,sprite_frag:yv};class tc extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new se(5,5,5),a=new ai({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Cs});a.uniforms.tEquirect.value=t;const r=new ge(s,a),o=t.minFilter;return t.minFilter===Ds&&(t.minFilter=wn),new ec(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class jd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ec(1,10,null),this._boxMesh=new ge(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Tr(i,e,t){return new tc(i,{minFilter:Ds,generateMipmaps:e,type:si,colorSpace:_r,depthBuffer:t})}function zs(i,e,t){return new ai({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:bn,blending:Cs,depthTest:!1,depthWrite:!1})}function yh(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _h(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const _v=256,xh=256,xv=512;class bv{constructor(e){this._cubeMapGenerator=new jd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Mr(6/a),16),_v),o=Math.min(2*r,xh),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Tr(r,!1,!1),n.texture.minFilter=wn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mv());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ui||e.mapping===ji?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Mr(s),xh),xv);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tr(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Mv(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},jn={basic:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:mn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:mn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:mn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:mn([Pe.lights,Pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};jn.physical={uniforms:mn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const ir={r:0,b:0,g:0},Sv=new Ve,eu=new at;eu.set(-1,0,0,0,1,0,0,0,1);function wv(i,e,t,n,s,a){const r=new ke(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){const m=M.mapping;(m===Ui||m===ji||m===lr||m===cr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){const M=A.background;let m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));const S=A.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){const C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new bv(i)),m.renderTarget=p.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function v(A){let M=!1;const m=y(A);m===null?x(r,o):m&&m.isColor&&(x(m,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,M){const m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new ge(new se(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Us(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eu),c.material.toneMapped=bt.getTransfer(m.colorSpace)!==At,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ge(new hn(2,2),new ai({name:"BackgroundMaterial",uniforms:Us(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=bt.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function x(A,M){A.getRGB(ir,Yd(i)),t.buffers.color.setClear(ir.r,ir.g,ir.b,M,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(A,M=1){r.set(A),o=M,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,x(r,o)},render:v,addToRenderList:b,dispose:_}}function Tv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(P,D,L,z,F){let V=!1;const H=d(P,z,L,D);a!==H&&(a=H,c(a.object)),V=f(P,z,L,F),V&&p(P,z,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,_(P,D,L,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,D,L,z){const F=z.wireframe===!0;let V=n[D.id];V===void 0&&(V={},n[D.id]=V);const H=P.isInstancedMesh===!0?P.id:0;let ee=V[H];ee===void 0&&(ee={},V[H]=ee);let Y=ee[L.id];Y===void 0&&(Y={},ee[L.id]=Y);let N=Y[F];return N===void 0&&(N=u(l()),Y[F]=N),N}function u(P){const D=[],L=[],z=[];for(let F=0;F<t;F++)D[F]=0,L[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,D,L,z){const F=a.attributes,V=D.attributes;let H=0;const ee=L.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const X=F[Y];let ae=V[Y];if(ae===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),X===void 0||X.attribute!==ae||ae&&X.data!==ae.data)return!0;H++}return a.attributesNum!==H||a.index!==z}function p(P,D,L,z){const F={},V=D.attributes;let H=0;const ee=L.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let X=V[Y];X===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));const ae={};ae.attribute=X,X&&X.data&&(ae.data=X.data),F[Y]=ae,H++}a.attributes=F,a.attributesNum=H,a.index=z}function y(){const P=a.newAttributes;for(let D=0,L=P.length;D<L;D++)P[D]=0}function g(P){v(P,0)}function v(P,D){const L=a.newAttributes,z=a.enabledAttributes,F=a.attributeDivisors;L[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),F[P]!==D&&(i.vertexAttribDivisor(P,D),F[P]=D)}function b(){const P=a.newAttributes,D=a.enabledAttributes;for(let L=0,z=D.length;L<z;L++)D[L]!==P[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function x(P,D,L,z,F,V,H){H===!0?i.vertexAttribIPointer(P,D,L,F,V):i.vertexAttribPointer(P,D,L,z,F,V)}function _(P,D,L,z){y();const F=z.attributes,V=L.getAttributes(),H=D.defaultAttributeValues;for(const ee in V){const Y=V[ee];if(Y.location>=0){let N=F[ee];if(N===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(N=P.instanceColor)),N!==void 0){const X=N.normalized,ae=N.itemSize,fe=e.get(N);if(fe===void 0)continue;const Z=fe.buffer,pe=fe.type,Le=fe.bytesPerElement,Ge=pe===i.INT||pe===i.UNSIGNED_INT||N.gpuType===Nl;if(N.isInterleavedBufferAttribute){const ue=N.data,qe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Je=N.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let We=0;We<Y.locationSize;We++)v(Y.location+We,ue.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<Y.locationSize;We++)g(Y.location+We);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let We=0;We<Y.locationSize;We++)x(Y.location+We,ae/Y.locationSize,pe,X,qe*Le,(Je+ae/Y.locationSize*We)*Le,Ge)}else{if(N.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)v(Y.location+ue,N.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ue=0;ue<Y.locationSize;ue++)g(Y.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue,ae/Y.locationSize,pe,X,ae*Le,ae/Y.locationSize*ue*Le,Ge)}}else if(H!==void 0){const X=H[ee];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(Y.location,X);break;case 3:i.vertexAttrib3fv(Y.location,X);break;case 4:i.vertexAttrib4fv(Y.location,X);break;default:i.vertexAttrib1fv(Y.location,X)}}}}b()}function A(){C();for(const P in n){const D=n[P];for(const L in D){const z=D[L];for(const F in z){const V=z[F];for(const H in V)h(V[H].object),delete V[H];delete z[F]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const L in D){const z=D[L];for(const F in z){const V=z[F];for(const H in V)h(V[H].object),delete V[H];delete z[F]}}delete n[P.id]}function m(P){for(const D in n){const L=n[D];for(const z in L){const F=L[z];if(F[P.id]===void 0)continue;const V=F[P.id];for(const H in V)h(V[H].object),delete V[H];delete F[P.id]}}}function S(P){for(const D in n){const L=n[D],z=P.isInstancedMesh===!0?P.id:0,F=L[z];if(F!==void 0){for(const V in F){const H=F[V];for(const ee in H)h(H[ee].object),delete H[ee];delete F[V]}delete L[z],Object.keys(L).length===0&&delete n[D]}}}function C(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Ev(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Av(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(m){return!(m!==ei&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const S=m===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Rn&&m!==Pn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,maxSamples:A,samples:M}}function Cv(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Li,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,v=i.get(d);if(!s||p===null||p.length===0||a&&!g)a?h(null):c();else{const b=a?0:n,x=b*4;let _=v.clippingState||null;l.value=_,_=h(p,u,x,f);for(let A=0;A!==x;++A)_[A]=t[A];v.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,p!==!0||g===null){const v=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<v)&&(g=new Float32Array(v));for(let x=0,_=f;x!==y;++x,_+=4)r.copy(d[x]).applyMatrix4(b,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}const bh=256,Rv=3,Pv=20,tu=256,nu=16,Lv=3,Dv=new U,Iv=new ke;class Er{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=Dv}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Iv));const g=new ec(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,Mr(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ji?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Tr(e,!1,!1),n=Math.log2(e)-Rv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nv(),this._integrationMaterial=Fv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/nu);for(let r=0;r<=n;r++){const o=Er.lodToRoughness(r,n);if(r>n-Lv)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uv());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function Nv(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fv(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Uv(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===lr||f===cr)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const y=new tc(p.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===lr||f===cr,y=f===Ui||f===ji;if(p||y){let g=t.get(u);const v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return n===null&&(n=new Er(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const b=u.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Er(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===lr?u.mapping=Ui:f===cr&&(u.mapping=ji),u}function l(u){let f=0;const p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ov(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function Bv(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const y=a.get(p);y&&(e.remove(y),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(p){const y=p.attributes;for(const g in y)e.update(y[g],i.ARRAY_BUFFER)}function d(p){const y=p.index,g=p.attributes.position;let v=0;if(g===void 0)return;const b=y!==null?y.count:g.count-1,x=g.count>=65535?Nd:Id,_=new x(Math.ceil(b/3)*6,1),A=_.array;if(y!==null){const m=y.array;v=y.version;for(let S=0,C=0;S<b;S+=3){const w=m[S+0],P=m[S+1],D=m[S+2];A[C++]=w,A[C++]=P,A[C++]=P,A[C++]=D,A[C++]=D,A[C++]=w}}else{v=g.version;for(let m=0,S=0;m<b;m+=3){const C=m+0,w=m+1,P=m+2;A[S++]=C,A[S++]=w,A[S++]=w,A[S++]=P,A[S++]=P,A[S++]=C}}_.version=v;const M=a.get(p);M&&e.remove(M),a.set(p,_)}function u(p){const y=a.get(p);if(y){const g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in s){const y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function zv(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){i.drawElements(n,u,a,d*r),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,a,d*r,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:wt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hv(i,e,t){const n=new WeakMap,s=new Nt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),y===!0&&(_=2),g===!0&&(_=3);let A=o.attributes.position.count*_,M=1;A>e.maxTextureSize&&(M=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const m=new Float32Array(A*M*4*d),S=new Ld(m,A,M,d);S.type=Pn,S.needsUpdate=!0;const C=_*4;for(let P=0;P<d;P++){const D=v[P],L=b[P],z=x[P],F=A*M*4*P;for(let V=0;V<D.count;V++){const H=V*C;p===!0&&(s.fromBufferAttribute(D,V),m[F+H+0]=s.x,m[F+H+1]=s.y,m[F+H+2]=s.z,m[F+H+3]=0),y===!0&&(s.fromBufferAttribute(L,V),m[F+H+4]=s.x,m[F+H+5]=s.y,m[F+H+6]=s.z,m[F+H+7]=0),g===!0&&(s.fromBufferAttribute(z,V),m[F+H+8]=s.x,m[F+H+9]=s.y,m[F+H+10]=s.z,m[F+H+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new ye(A,M)},n.set(o,u),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Vv(i,e,t,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const Wv={[ud]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[Il]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[vd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function $v(i,e,t,n,s,a){const r=new ti(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new tn;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));const d=new Cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ge(h,d),f=new Jd(-1,1,1,-1,0,1);let p=null,y=null,g=!1,v,b=null,x=[],_=!1,A=performance.now();this.setSize=function(M,m){r.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let S=0;S<x.length;S++){const C=x[S];C.setSize&&C.setSize(M,m)}},this.setEffects=function(M){x=M,_=x.length>0&&x[0].isRenderPass===!0;const m=r.width,S=r.height;x.length>0&&o===null&&(o=new ti(m,S,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new ti(m,S,{type:si,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&x.some(w=>w.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ns(m,S),a===!0&&(c.format=mi,c.type=Is)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let w=0;w<x.length;w++){const P=x[w];P.setSize&&P.setSize(m,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===_i&&x.length===0)return!1;if(b=m,m!==null){const S=m.width,C=m.height;(r.width!==S||r.height!==C)&&this.setSize(S,C)}return _===!1&&M.setRenderTarget(r),v=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=v,g=!0;const m=performance.now(),S=(m-A)/1e3;A=m;let C=r,w=o;for(let P=0;P<x.length;P++){const D=x[P];D.enabled!==!1&&(D.render(M,w,C,S),D.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(p!==M.outputColorSpace||y!==M.toneMapping){p=M.outputColorSpace,y=M.toneMapping,d.defines={},bt.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");const P=Wv[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(b),M.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const iu=new cn,su=new Ns(1,1),au=new Od(1),ru=new Ld,ou=new E0,lu=new kd,Mh=[],Sh=[],wh=new Float32Array(16),Th=new Float32Array(9),Eh=new Float32Array(4);function Gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Mh[s];if(a===void 0&&(a=new Float32Array(s),Mh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rr(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Eh.set(n),i.uniformMatrix2fv(this.addr,!1,Eh),Jt(t,n)}}function Jv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Jt(t,n)}}function Qv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),Jt(t,n)}}function jv(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ey(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function ty(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function ny(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function iy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function ay(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function ry(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Pr(i){return i.version===0&&(i.compareFunction=Ad,i.needsUpdate=!0),i}function oy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Pr(su):a=iu,t.setTexture2D(e||a,s)}function ly(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ou,s)}function cy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Pr(au):a=lu,t.setTextureCube(e||a,s)}function hy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ru,s)}function dy(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return Zv;case 35674:return Kv;case 35675:return Jv;case 35676:return Qv;case 5124:case 35670:return jv;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ay;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function uy(i,e){i.uniform1fv(this.addr,e)}function fy(i,e){const t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function py(i,e){const t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function my(i,e){const t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function gy(i,e){const t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vy(i,e){const t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yy(i,e){const t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function My(i,e){i.uniform4iv(this.addr,e)}function Sy(i,e){i.uniform1uiv(this.addr,e)}function wy(i,e){i.uniform2uiv(this.addr,e)}function Ty(i,e){i.uniform3uiv(this.addr,e)}function Ey(i,e){i.uniform4uiv(this.addr,e)}function Ay(i,e,t){const n=this.cache,s=e.length,a=Rr(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Pr(su):r=iu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Cy(i,e,t){const n=this.cache,s=e.length,a=Rr(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ou,a[r])}function Ry(i,e,t){const n=this.cache,s=e.length,a=Rr(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pr(au):r=lu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function Py(i,e,t){const n=this.cache,s=e.length,a=Rr(t,s);Kt(n,a)||(i.uniform1iv(this.addr,a),Jt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ru,a[r])}function Ly(i){switch(i){case 5126:return uy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return _y;case 35667:case 35671:return xy;case 35668:case 35672:return by;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return wy;case 36295:return Ty;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}class Dy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dy(t.type)}}class Iy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ly(t.type)}}class Ny{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const po=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function Fy(i,e,t){const n=i.name,s=n.length;for(po.lastIndex=0;;){const a=po.exec(n),r=po.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ah(t,c===void 0?new Dy(o,i,e):new Iy(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ny(o),Ah(t,d)),t=d}}}class pr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Fy(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Uy=37297;let ky=0;function Oy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Rh=new at;function By(i){bt._getMatrix(Rh,bt.workingColorSpace,i);const e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Oy(i.getShaderSource(e),o)}else return a}function zy(i,e){const t=By(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Gy={[ud]:"Linear",[fd]:"Reinhard",[pd]:"Cineon",[Il]:"ACESFilmic",[gd]:"AgX",[vd]:"Neutral",[md]:"Custom"};function Hy(i,e){const t=Gy[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new U;function Vy(){bt.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function $y(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ra(i){return i!==""}function Lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(Xy,Yy)}function Yy(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vl(t)}const Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(Zy,Ky)}function Ky(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Nh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Jy={[oa]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function Qy(i){return Jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jy={[ji]:"ENVMAP_MODE_REFRACTION"};function e_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t_={[dd]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function n_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function i_(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Qy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e_(t),d=n_(t),u=Wy(t),f=$y(a),p=s.createProgram();let y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(y=[Nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[Nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?ct.tonemapping_pars_fragment:"",t.toneMapping!==_i?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,zy("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),r=vl(r),r=Lh(r,t),r=Dh(r,t),o=vl(o),o=Lh(o,t),o=Dh(o,t),r=Ih(r),o=Ih(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=v+y+r,x=v+g+o,_=Ch(s,s.VERTEX_SHADER,b),A=Ch(s,s.FRAGMENT_SHADER,x);s.attachShader(p,_),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(w){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(A)||"",z=P.trim(),F=D.trim(),V=L.trim();let H=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,A);else{const Y=Ph(s,_,"vertex"),N=Ph(s,A,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+Y+`
`+N)}else z!==""?nt("WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(ee=!1);ee&&(w.diagnostics={runnable:H,programLog:z,vertexShader:{log:F,prefix:y},fragmentShader:{log:V,prefix:g}})}s.deleteShader(_),s.deleteShader(A),m=new pr(s,p),S=qy(s,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Uy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ky++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=A,this}let s_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new r_(e),t.set(e,n)),n}}class r_{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}}function o_(i){return i===es||i===vr||i===yr}function l_(i,e,t,n,s,a){const r=new Wl,o=new a_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,S,C,w,P,D){const L=w.fog,z=P.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||F,V),ee=u[m.type];let Y=n.precision;m.precision!==null&&(Y=n.getMaxPrecision(m.precision),Y!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",Y,"instead."));const N=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,X=N!==void 0?N.length:0;let ae=0;z.morphAttributes.position!==void 0&&(ae=1),z.morphAttributes.normal!==void 0&&(ae=2),z.morphAttributes.color!==void 0&&(ae=3);let fe,Z,pe,Le;if(ee){const Re=jn[ee];fe=Re.vertexShader,Z=Re.fragmentShader}else{fe=m.vertexShader,Z=m.fragmentShader;const Re=o.getVertexShaderStage(m),lt=o.getFragmentShaderStage(m);o.update(m,Re,lt),pe=Re.id,Le=lt.id}const Ge=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,Je=P.isBatchedMesh===!0,We=!!m.map,it=!!m.matcap,dt=!!H,ne=dt&&H.isPMREMTexture===!0,de=!!m.aoMap,he=!!m.lightMap,Fe=!!m.bumpMap&&m.wireframe===!1,Me=!!m.normalMap,rt=!!m.displacementMap,Ye=!!m.emissiveMap,ft=!!m.metalnessMap,vt=!!m.roughnessMap,Tt=m.anisotropy>0,B=m.clearcoat>0,Vt=m.diffuseRoughness>0,pt=m.dispersion>0,Rt=m.retroreflectivity>0,_e=m.iridescence>0,Ot=m.sheen>0,Qe=m.transmission>0,st=Tt&&!!m.anisotropyMap,R=B&&!!m.clearcoatMap,T=B&&!!m.clearcoatNormalMap,W=B&&!!m.clearcoatRoughnessMap,re=Vt&&!!m.diffuseRoughnessMap,ie=_e&&!!m.iridescenceMap,xe=_e&&!!m.iridescenceThicknessMap,we=Ot&&!!m.sheenColorMap,j=Ot&&!!m.sheenRoughnessMap,te=!!m.specularMap,Se=!!m.specularColorMap,Oe=!!m.specularIntensityMap,I=Qe&&!!m.transmissionMap,Q=Qe&&!!m.thicknessMap,oe=!!m.gradientMap,me=!!m.alphaMap,Ae=m.alphaTest>0,Ce=!!m.alphaHash,je=!!m.extensions;let le=_i;m.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(le=i.toneMapping);const ot=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,$e={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:fe,fragmentShader:Z,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:Le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Y,batching:Je,batchingColor:Je&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:We,matcap:it,envMap:dt,envMapMode:dt&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?ot.length-1:null,envMapSize:ne?ot[0].width:null,aoMap:de,lightMap:he,bumpMap:Fe,normalMap:Me,displacementMap:rt,emissiveMap:Ye,normalMapObjectSpace:Me&&m.normalMapType===Xf,normalMapTangentSpace:Me&&m.normalMapType===hl,packedNormalMap:Me&&m.normalMapType===hl&&o_(m.normalMap.format),metalnessMap:ft,roughnessMap:vt,anisotropy:Tt,anisotropyMap:st,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Vt,diffuseRoughnessMap:re,dispersion:pt,retroreflection:Rt,iridescence:_e,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:Ot,sheenColorMap:we,sheenRoughnessMap:j,specularMap:te,specularColorMap:Se,specularIntensityMap:Oe,transmission:Qe,transmissionMap:I,thicknessMap:Q,gradientMap:oe,opaque:m.transparent===!1&&m.blending===Rs&&m.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Ce,combine:m.combine,mapUv:We&&f(m.map.channel),aoMapUv:de&&f(m.aoMap.channel),lightMapUv:he&&f(m.lightMap.channel),bumpMapUv:Fe&&f(m.bumpMap.channel),normalMapUv:Me&&f(m.normalMap.channel),displacementMapUv:rt&&f(m.displacementMap.channel),emissiveMapUv:Ye&&f(m.emissiveMap.channel),metalnessMapUv:ft&&f(m.metalnessMap.channel),roughnessMapUv:vt&&f(m.roughnessMap.channel),anisotropyMapUv:st&&f(m.anisotropyMap.channel),clearcoatMapUv:R&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:te&&f(m.specularMap.channel),specularColorMapUv:Se&&f(m.specularColorMap.channel),specularIntensityMapUv:Oe&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:me&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||Tt),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(We||me),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Re=>Re.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:We&&m.map.isVideoTexture===!0&&bt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:Ye&&m.emissiveMap.isVideoTexture===!0&&bt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===yn,flipSided:m.side===bn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&m.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(g(S,m),v(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function v(m,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function b(m){const S=u[m.type];let C;if(S){const w=jn[S];C=Tp.clone(w.uniforms)}else C=m.uniforms;return C}function x(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new i_(i,S,m,s),c.push(C),h.set(S,C)),C}function _(m){if(--m.usedTimes===0){const S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:x,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:M}}function c_(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function h_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,g,v){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:v},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=r(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=v),e++,b}function l(u,f,p,y,g,v,b){b.reversedDepth===!0&&(g=-g);const x=o(u,f,p,y,g,v);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):t.push(x)}function c(u,f,p,y,g,v){const b=o(u,f,p,y,g,v);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||h_),n.length>1&&n.sort(f||Fh),s.length>1&&s.sort(f||Fh)}function d(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:h}}function d_(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Uh,i.set(n,[r])):s>=a.length?(r=new Uh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function u_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function f_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let p_=0;function m_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g_(i){const e=new u_,t=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,a=new Ve,r=new Ve;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,g=0,v=0,b=0,x=0,_=0,A=0,M=0,m=0,S=0,C=0;c.sort(m_);for(let P=0,D=c.length;P<D;P++){const L=c[P],z=L.color,F=L.intensity,V=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*F,d+=z.g*F,u+=z.b*F;else if(L.isSunLight){const ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,N=t.get(L);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=N,n.sunShadowMap[p]=H;const X=Y.getViewportCount();for(let ae=0;ae<X;ae++)n.sunShadowMatrix[y+ae]=Y.getMatrix(ae),n.sunShadowCascade[y+ae]=Y._cascadeData[ae];y+=X,p++}n.sun[f]=ee,f++}else if(L.isDirectionalLight){const ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,N=t.get(L);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.directionalShadow[g]=N,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=ee,g++}else if(L.isSpotLight){const ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(z).multiplyScalar(F),ee.distance=V,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[b]=ee;const Y=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Y.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[b]=Y.matrix,L.castShadow){const N=t.get(L);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=H,m++}b++}else if(L.isRectAreaLight){const ee=e.get(L);ee.color.copy(z).multiplyScalar(F),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=ee,x++}else if(L.isPointLight){const ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){const Y=L.shadow,N=t.get(L);N.shadowIntensity=Y.intensity,N.shadowBias=Y.bias,N.shadowNormalBias=Y.normalBias,N.shadowRadius=Y.radius,N.shadowMapSize=Y.mapSize,N.shadowCameraNear=Y.camera.near,N.shadowCameraFar=Y.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=L.shadow.matrix,M++}n.point[v]=ee,v++}else if(L.isHemisphereLight){const ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(F),ee.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[_]=ee,_++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==v||w.spotLength!==b||w.rectAreaLength!==x||w.hemiLength!==_||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==M||w.numSpotShadows!==m||w.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=x,n.point.length=v,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=g,w.pointLength=v,w.spotLength=b,w.rectAreaLength=x,w.hemiLength=_,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=M,w.numSpotShadows=m,w.numSpotMaps=S,n.version=p_++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,g=0;const v=h.matrixWorldInverse;for(let b=0,x=c.length;b<x;b++){const _=c[b];if(_.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(v),d++}else if(_.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),u++}else if(_.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),p++}else if(_.isRectAreaLight){const A=n.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),r.identity(),a.copy(_.matrixWorld),a.premultiply(v),r.extractRotation(a),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),y++}else if(_.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),f++}else if(_.isHemisphereLight){const A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:n}}function kh(i){const e=new g_(i),t=[],n=[],s=[];function a(d){h.camera=d,t.length=0,n.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function v_(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new kh(i),e.set(s,[o])):a>=r.length?(o=new kh(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],b_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Oh=new Ve,Qs=new U,mo=new U;function M_(i,e,t){let n=new _a;const s=new ye,a=new ye,r=new Nt,o=new Rp,l=new Pp,c={},h=t.maxTextureSize,d={[Qi]:bn,[bn]:Qi,[yn]:yn},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:y_,fragmentShader:__}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new tn;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ge(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let v=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ld&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);const C=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Cs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=v!==this.type;L&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=M.length;z<F;z++){const V=M[z],H=V.shadow;if(H===void 0){nt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ee=H.getFrameExtents();s.multiply(ee),a.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ee.x),s.x=a.x*ee.x,H.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ee.y),s.y=a.y*ee.y,H.mapSize.y=a.y));const Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ia){if(V.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ti(s.x,s.y,{format:es,type:si,minFilter:wn,magFilter:wn,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new Ns(s.x,s.y,Pn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt}else V.isPointLight?(H.map=new tc(s.x),H.map.depthTexture=new Od(s.x,ii)):(H.map=new ti(s.x,s.y),H.map.depthTexture=new Ns(s.x,s.y,ii)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Mi,this.type===oa?(H.map.depthTexture.compareFunction=Y?Ed:Td,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const N=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,S);const X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let ae=0;ae<N;ae++){const fe=H.getCamera(ae);if(V.isPointLight){const Z=H.camera,pe=H.matrix,Le=V.distance||Z.far;Le!==Z.far&&(Z.far=Le,Z.updateProjectionMatrix()),Qs.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Qs),mo.copy(Z.position),mo.add(x_[ae]),Z.up.copy(b_[ae]),Z.lookAt(mo),Z.updateMatrixWorld(),pe.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Oh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Oh,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(H.map),i.clear());const Z=H.getViewport(ae);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),D.viewport(r)}n=H.getFrustum(ae),_(m,S,fe,V,X,this.type)}H.isPointLightShadow!==!0&&this.type===ia&&b(H,S),H.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(C,w,P)};function b(M,m){const S=e.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ti(s.x,s.y,{format:es,type:si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,S,f,y,null)}function x(M,m,S,C){let w=null;const P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)w=P;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const D=w.uuid,L=m.uuid;let z=c[D];z===void 0&&(z={},c[D]=z);let F=z[L];F===void 0&&(F=w.clone(),z[L]=F,m.addEventListener("dispose",A)),w=F}if(w.visible=m.visible,w.wireframe=m.wireframe,C===ia?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:d[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=i.properties.get(w);D.light=S}return w}function _(M,m,S,C,w,P){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===ia)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const z=e.update(M),F=M.material;if(Array.isArray(F)){const V=z.groups;for(let H=0,ee=V.length;H<ee;H++){const Y=V[H],N=F[Y.materialIndex];if(N&&N.visible){const X=x(M,N,C,P);M.onBeforeShadow(i,M,m,S,z,X,Y),i.renderBufferDirect(S,null,z,X,M,Y),M.onAfterShadow(i,M,m,S,z,X,Y)}}}else if(F.visible){const V=x(M,F,C,P);M.onBeforeShadow(i,M,m,S,z,V,null),i.renderBufferDirect(S,null,z,V,M,null),M.onAfterShadow(i,M,m,S,z,V,null)}}const L=M.children;for(let z=0,F=L.length;z<F;z++)_(L[z],m,S,C,w,P)}function A(M){M.target.removeEventListener("dispose",A);for(const S in c){const C=c[S],w=M.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function S_(i,e){function t(){let I=!1;const Q=new Nt;let oe=null;const me=new Nt(0,0,0,0);return{setMask:function(Ae){oe!==Ae&&!I&&(i.colorMask(Ae,Ae,Ae,Ae),oe=Ae)},setLocked:function(Ae){I=Ae},setClear:function(Ae,Ce,je,le,ot){ot===!0&&(Ae*=le,Ce*=le,je*=le),Q.set(Ae,Ce,je,le),me.equals(Q)===!1&&(i.clearColor(Ae,Ce,je,le),me.copy(Q))},reset:function(){I=!1,oe=null,me.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,oe=null,me=null,Ae=null;return{setReversed:function(Ce){if(Q!==Ce){const je=e.get("EXT_clip_control");Ce?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Q=Ce;const le=Ae;Ae=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(Ce){Ce?ue(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!I&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(Q&&(Ce=s0[Ce]),me!==Ce){switch(Ce){case Eo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case ma:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ce}},setLocked:function(Ce){I=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,Q&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){I=!1,oe=null,me=null,Ae=null,Q=!1}}}function s(){let I=!1,Q=null,oe=null,me=null,Ae=null,Ce=null,je=null,le=null,ot=null;return{setTest:function($e){I||($e?ue(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function($e){Q!==$e&&!I&&(i.stencilMask($e),Q=$e)},setFunc:function($e,Re,lt){(oe!==$e||me!==Re||Ae!==lt)&&(i.stencilFunc($e,Re,lt),oe=$e,me=Re,Ae=lt)},setOp:function($e,Re,lt){(Ce!==$e||je!==Re||le!==lt)&&(i.stencilOp($e,Re,lt),Ce=$e,je=Re,le=lt)},setLocked:function($e){I=$e},setClear:function($e){ot!==$e&&(i.clearStencil($e),ot=$e)},reset:function(){I=!1,Q=null,oe=null,me=null,Ae=null,Ce=null,je=null,le=null,ot=null}}}const a=new t,r=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],y=null,g=!1,v=null,b=null,x=null,_=null,A=null,M=null,m=null,S=new ke(0,0,0),C=0,w=!1,P=null,D=null,L=null,z=null,F=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ee=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ee>=2);let N=null,X={};const ae=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Z=new Nt().fromArray(ae),pe=new Nt().fromArray(fe);function Le(I,Q,oe,me){const Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(I,Ce),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<oe;je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Q+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}const Ge={};Ge[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),r.setFunc(ma),Me(!1),rt(Ec),ue(i.CULL_FACE),he(Cs);function ue(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function qe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Je(I,Q){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[I]===Q?!1:(i.bindFramebuffer(I,Q),u[I]=Q,!0)}function We(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function it(I,Q){let oe=p,me=!1;if(I){oe=f.get(Q),oe===void 0&&(oe=[],f.set(Q,oe));const Ae=I.textures;if(oe.length!==Ae.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,je=Ae.length;Ce<je;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=Ae.length,me=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,me=!0);me&&i.drawBuffers(oe)}function dt(I){return y!==I?(i.useProgram(I),y=I,!0):!1}const ne={[Ts]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};ne[Cf]=i.MIN,ne[Rf]=i.MAX;const de={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[cd]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[hd]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(I,Q,oe,me,Ae,Ce,je,le,ot,$e){if(I===Cs){g===!0&&(qe(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),I!==Tf){if(I!==v||$e!==w){if((b!==Ts||A!==Ts)&&(i.blendEquation(i.FUNC_ADD),b=Ts,A=Ts),$e)switch(I){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",I);break}else switch(I){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",I);break}x=null,_=null,M=null,m=null,S.set(0,0,0),C=0,v=I,w=$e}return}Ae=Ae||Q,Ce=Ce||oe,je=je||me,(Q!==b||Ae!==A)&&(i.blendEquationSeparate(ne[Q],ne[Ae]),b=Q,A=Ae),(oe!==x||me!==_||Ce!==M||je!==m)&&(i.blendFuncSeparate(de[oe],de[me],de[Ce],de[je]),x=oe,_=me,M=Ce,m=je),(le.equals(S)===!1||ot!==C)&&(i.blendColor(le.r,le.g,le.b,ot),S.copy(le),C=ot),v=I,w=!1}function Fe(I,Q){I.side===yn?qe(i.CULL_FACE):ue(i.CULL_FACE);let oe=I.side===bn;Q&&(oe=!oe),Me(oe),I.blending===Rs&&I.transparent===!1?he(Cs):he(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function rt(I){I!==Sf?(ue(i.CULL_FACE),I!==D&&(I===Ec?i.cullFace(i.BACK):I===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),D=I}function Ye(I){I!==L&&(H&&i.lineWidth(I),L=I)}function ft(I,Q,oe){I?(ue(i.POLYGON_OFFSET_FILL),(z!==Q||F!==oe)&&(z=Q,F=oe,r.getReversed()&&(Q=-Q,oe=-oe),i.polygonOffset(Q,oe))):qe(i.POLYGON_OFFSET_FILL)}function vt(I){I?ue(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Tt(I){I===void 0&&(I=i.TEXTURE0+V-1),N!==I&&(i.activeTexture(I),N=I)}function B(I,Q,oe){oe===void 0&&(N===null?oe=i.TEXTURE0+V-1:oe=N);let me=X[oe];me===void 0&&(me={type:void 0,texture:void 0},X[oe]=me),(me.type!==I||me.texture!==Q)&&(N!==oe&&(i.activeTexture(oe),N=oe),i.bindTexture(I,Q||Ge[I]),me.type=I,me.texture=Q)}function Vt(){const I=X[N];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(I){wt("WebGLState:",I)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(I){wt("WebGLState:",I)}}function _e(){try{i.texSubImage2D(...arguments)}catch(I){wt("WebGLState:",I)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(I){wt("WebGLState:",I)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){wt("WebGLState:",I)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(I){wt("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){wt("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){wt("WebGLState:",I)}}function W(){try{i.texImage2D(...arguments)}catch(I){wt("WebGLState:",I)}}function re(){try{i.texImage3D(...arguments)}catch(I){wt("WebGLState:",I)}}function ie(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function xe(I,Q){d[I]!==Q&&(i.pixelStorei(I,Q),d[I]=Q)}function we(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function j(I){pe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function te(I,Q){let oe=c.get(Q);oe===void 0&&(oe=new WeakMap,c.set(Q,oe));let me=oe.get(I);me===void 0&&(me=i.getUniformBlockIndex(Q,I.name),i.uniformBlockBinding(Q,me,me),oe.set(I,me))}function Se(I,Q,oe){const Ae=c.get(Q).get(I);l[Ae]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,oe),l[Ae]=oe)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},N=null,X={},u={},l={},f=new WeakMap,p=[],y=null,g=!1,v=null,b=null,x=null,_=null,A=null,M=null,m=null,S=new ke(0,0,0),C=0,w=!1,P=null,D=null,L=null,z=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ue,disable:qe,bindFramebuffer:Je,getBoundFramebuffer:We,drawBuffers:it,useProgram:dt,setBlending:he,setMaterial:Fe,setFlipSided:Me,setCullFace:rt,setLineWidth:Ye,setPolygonOffset:ft,setScissorTest:vt,activeTexture:Tt,bindTexture:B,unbindTexture:Vt,compressedTexImage2D:pt,compressedTexImage3D:Rt,texImage2D:W,texImage3D:re,pixelStorei:xe,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:Se,texStorage2D:R,texStorage3D:T,texSubImage2D:_e,texSubImage3D:Ot,compressedTexSubImage2D:Qe,compressedTexSubImage3D:st,scissor:we,viewport:j,reset:Oe}}function w_(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,T){return g?new OffscreenCanvas(R,T):br("canvas")}function b(R,T,W){let re=1;const ie=st(R);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xe=Math.floor(re*ie.width),we=Math.floor(re*ie.height);u===void 0&&(u=v(xe,we));const j=T?v(xe,we):u;return j.width=xe,j.height=we,j.getContext("2d").drawImage(R,0,0,xe,we),nt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+xe+"x"+we+")."),j}else return"data"in R&&nt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function x(R){return R.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,T,W,re,ie,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let we;re&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&we&&(j=we.R16_EXT),W===i.SHORT&&we&&(j=we.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),T===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&we&&(j=we.RG16_EXT),W===i.SHORT&&we&&(j=we.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&we&&(j=we.RGB16_EXT),W===i.SHORT&&we&&(j=we.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){const te=xe?xr:bt.getTransfer(ie);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=te===At?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&we&&(j=we.RGBA16_EXT),W===i.SHORT&&we&&(j=we.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(R,T){let W;return R?T===null||T===ii||T===Is?W=i.DEPTH24_STENCIL8:T===Pn?W=i.DEPTH32F_STENCIL8:T===ga&&(W=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ii||T===Is?W=i.DEPTH_COMPONENT24:T===Pn?W=i.DEPTH_COMPONENT32F:T===ga&&(W=i.DEPTH_COMPONENT16),W}function S(R,T){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){const T=new WeakRef(R);n.get(R).__ref=T,p.add(T),y.register(R,T,T)}function w(R){const T=n.get(R).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function P(R){L(R.target)}function D(R){z(R.target)}function L(R){R.removeEventListener("dispose",P),w(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",D),w(R),ee(R)}function F(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}p.clear(),d.clear()}function V(R){const T=n.get(R);if(T.__webglInit===void 0)return;const W=R.source,re=f.get(W);if(re){const ie=re[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(R),Object.keys(re).length===0&&f.delete(W)}n.remove(R)}function H(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const W=R.source,re=f.get(W);delete re[T.__cacheKey],r.memory.textures--}function ee(R){const T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&L(W),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let xe=0;xe<T.__webglFramebuffer[ie].length;xe++)i.deleteFramebuffer(T.__webglFramebuffer[ie][xe]);else i.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[ie]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const re=R.textures;for(let ie=0,xe=re.length;ie<xe;ie++){const we=n.get(re[ie]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),r.memory.textures--),n.remove(re[ie])}n.remove(R)}let Y=0;function N(){Y=0}function X(){return Y}function ae(R){Y=R}function fe(){const R=Y;return R>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function Z(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function pe(R,T){const W=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const re=R.image;if(re===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function Le(R,T){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){he(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Ge(R,T){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){he(W,R,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function ue(R,T){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Fe(W,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const qe={[Ls]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},Je={[zt]:i.NEAREST,[Br]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[$f]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},We={[Zf]:i.NEVER,[Ad]:i.ALWAYS,[Kf]:i.LESS,[Td]:i.LEQUAL,[Jf]:i.EQUAL,[Ed]:i.GEQUAL,[Qf]:i.GREATER,[jf]:i.NOTEQUAL};function it(R,T){let W=T.magFilter,re=T.minFilter;if(T.type===Pn&&T.format!==Mi&&T.format!==mi&&e.has("OES_texture_float_linear")===!1&&((W!==zt||re!==zt&&re!==Br)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=zt,re=re!==zt&&re!==wn&&T.mipmaps.length>0?Br:zt),i.texParameteri(R,i.TEXTURE_WRAP_S,qe[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qe[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qe[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Je[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Je[re]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,We[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zt||T.minFilter!==Rc&&T.minFilter!==Ds||T.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function dt(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",P),C(T));const re=T.source;let ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));const xe=Z(T);if(xe!==R.__cacheKey){ie[xe]===void 0&&(ie[xe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[xe].usedTimes++;const we=ie[R.__cacheKey];we!==void 0&&(ie[R.__cacheKey].usedTimes--,we.usedTimes===0&&H(T)),R.__cacheKey=xe,R.__webglTexture=ie[xe].texture}return W}function ne(R,T,W){return Math.floor(Math.floor(R/W)/T)}function de(R,T,W,re){const xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,re,T.data);else{xe.sort((Oe,I)=>Oe.start-I.start);let we=0;for(let Oe=1;Oe<xe.length;Oe++){const I=xe[we],Q=xe[Oe],oe=I.start+I.count,me=ne(Q.start,T.width,4),Ae=ne(I.start,T.width,4);Q.start<=oe+1&&me===Ae&&ne(Q.start+Q.count-1,T.width,4)===me?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++we,xe[we]=Q)}xe.length=we+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,I=xe.length;Oe<I;Oe++){const Q=xe[Oe],oe=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),Ae=oe%T.width,Ce=Math.floor(oe/T.width),je=me,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,je,le,W,re,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function he(R,T,W){let re=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=i.TEXTURE_3D);const ie=dt(R,T),xe=T.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+W);const we=n.get(xe);if(xe.version!==we.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const le=bt.getPrimaries(bt.workingColorSpace),ot=T.colorSpace===Ni?null:bt.getPrimaries(T.colorSpace),$e=T.colorSpace===Ni||le===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let te=b(T.image,!1,s.maxTextureSize);te=Qe(T,te);const Se=a.convert(T.format,T.colorSpace),Oe=a.convert(T.type);let I=M(T.internalFormat,Se,Oe,T.normalized,T.colorSpace,T.isVideoTexture);it(re,T);let Q;const oe=T.mipmaps,me=T.isVideoTexture!==!0,Ae=we.__version===void 0||ie===!0,Ce=xe.dataReady,je=S(T,te);if(T.isDepthTexture)I=m(T.format===mi,T.type),Ae&&(me?t.texStorage2D(i.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,Se,Oe,null));else if(T.isDataTexture)if(oe.length>0){me&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,I,oe[0].width,oe[0].height);for(let le=0,ot=oe.length;le<ot;le++)Q=oe[le],me?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,Se,Oe,Q.data):t.texImage2D(i.TEXTURE_2D,le,I,Q.width,Q.height,0,Se,Oe,Q.data);T.generateMipmaps=!1}else me?(Ae&&t.texStorage2D(i.TEXTURE_2D,je,I,te.width,te.height),Ce&&de(T,te,Se,Oe)):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,Se,Oe,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,I,oe[0].width,oe[0].height,te.depth);for(let le=0,ot=oe.length;le<ot;le++)if(Q=oe[le],T.format!==ei)if(Se!==null)if(me){if(Ce)if(T.layerUpdates.size>0){const $e=vh(Q.width,Q.height,T.format,T.type);for(const Re of T.layerUpdates){const lt=Q.data.subarray(Re*$e/Q.data.BYTES_PER_ELEMENT,(Re+1)*$e/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Re,Q.width,Q.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,te.depth,Se,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,Q.width,Q.height,te.depth,0,Q.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,te.depth,Se,Oe,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,Q.width,Q.height,te.depth,0,Se,Oe,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{me&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,I,oe[0].width,oe[0].height);for(let le=0,ot=oe.length;le<ot;le++)Q=oe[le],T.format!==ei?Se!==null?me?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,Se,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,Q.width,Q.height,0,Q.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,Se,Oe,Q.data):t.texImage2D(i.TEXTURE_2D,le,I,Q.width,Q.height,0,Se,Oe,Q.data)}else if(T.isDataArrayTexture)if(me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,I,te.width,te.height,te.depth),Ce)if(T.layerUpdates.size>0){const le=vh(te.width,te.height,T.format,T.type);for(const ot of T.layerUpdates){const $e=te.data.subarray(ot*le/te.data.BYTES_PER_ELEMENT,(ot+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,te.width,te.height,1,Se,Oe,$e)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Se,Oe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,Se,Oe,te.data);else if(T.isData3DTexture)me?(Ae&&t.texStorage3D(i.TEXTURE_3D,je,I,te.width,te.height,te.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Se,Oe,te.data)):t.texImage3D(i.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,Se,Oe,te.data);else if(T.isFramebufferTexture){if(Ae)if(me)t.texStorage2D(i.TEXTURE_2D,je,I,te.width,te.height);else{let le=te.width,ot=te.height;for(let $e=0;$e<je;$e++)t.texImage2D(i.TEXTURE_2D,$e,I,le,ot,0,Se,Oe,null),le>>=1,ot>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),d.add(T),le.onpaint=lt=>{const Wt=lt.changedElements;for(const Fn of d)Wt.includes(Fn.image)&&(Fn.needsUpdate=!0)},le.requestPaint();return}let ot;try{ot=le.getElementImageDefaultSize(te)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;le.requestPaint();return}const $e=Math.ceil(ot.width),Re=Math.ceil(ot.height);if($e===0||Re===0)return;(Ae||R.__width!==$e||R.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=$e,R.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:$e,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(me&&Ae){const le=st(oe[0]);t.texStorage2D(i.TEXTURE_2D,je,I,le.width,le.height)}for(let le=0,ot=oe.length;le<ot;le++)Q=oe[le],me?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,Oe,Q):t.texImage2D(i.TEXTURE_2D,le,I,Se,Oe,Q);T.generateMipmaps=!1}else if(me){if(Ae){const le=st(te);t.texStorage2D(i.TEXTURE_2D,je,I,le.width,le.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Oe,te)}else t.texImage2D(i.TEXTURE_2D,0,I,Se,Oe,te);x(T)&&T.mipmapsAutoUpdate===!0&&_(re),we.__version=xe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Fe(R,T,W){if(T.image.length!==6)return;const re=dt(R,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const xe=n.get(ie);if(ie.version!==xe.__version||re===!0){t.activeTexture(i.TEXTURE0+W);const we=bt.getPrimaries(bt.workingColorSpace),j=T.colorSpace===Ni?null:bt.getPrimaries(T.colorSpace),te=T.colorSpace===Ni||we===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,I=[];for(let Re=0;Re<6;Re++)!Se&&!Oe?I[Re]=b(T.image[Re],!0,s.maxCubemapSize):I[Re]=Oe?T.image[Re].image:T.image[Re],I[Re]=Qe(T,I[Re]);const Q=I[0],oe=a.convert(T.format,T.colorSpace),me=a.convert(T.type);let Ae=M(T.internalFormat,oe,me,T.normalized,T.colorSpace);const Ce=T.isVideoTexture!==!0,je=xe.__version===void 0||re===!0,le=ie.dataReady;let ot=S(T,Q);it(i.TEXTURE_CUBE_MAP,T);let $e;if(T.isDepthTexture){if(Ae=m(T.format===mi,T.type),je)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,Q.width,Q.height,0,oe,me,null)}else if(Se){Ce&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,Q.width,Q.height);for(let Re=0;Re<6;Re++){$e=I[Re].mipmaps;for(let lt=0;lt<$e.length;lt++){const Wt=$e[lt];T.format!==ei?oe!==null?Ce?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,Wt.width,Wt.height,oe,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Ae,Wt.width,Wt.height,0,Wt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,Wt.width,Wt.height,oe,me,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Ae,Wt.width,Wt.height,0,oe,me,Wt.data)}}}else{if($e=T.mipmaps,Ce&&je){$e.length>0&&ot++;const Re=st(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Oe){Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,I[Re].width,I[Re].height,oe,me,I[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,I[Re].width,I[Re].height,0,oe,me,I[Re].data);for(let lt=0;lt<$e.length;lt++){const Fn=$e[lt].image[Re].image;Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,Fn.width,Fn.height,oe,me,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Ae,Fn.width,Fn.height,0,oe,me,Fn.data)}}else{Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,oe,me,I[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,oe,me,I[Re]);for(let lt=0;lt<$e.length;lt++){const Wt=$e[lt];Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,oe,me,Wt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Ae,oe,me,Wt.image[Re])}}}x(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),xe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Me(R,T,W,re,ie,xe){const we=a.convert(W.format,W.colorSpace),j=a.convert(W.type),te=M(W.internalFormat,we,j,W.normalized,W.colorSpace),Se=n.get(T),Oe=n.get(W);if(Oe.__renderTarget=T,!Se.__hasExternalTextures){const I=Math.max(1,T.width>>xe),Q=Math.max(1,T.height>>xe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,xe,te,I,Q,T.depth,0,we,j,null):t.texImage2D(ie,xe,te,I,Q,0,we,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ie,Oe.__webglTexture,0,Rt(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ie,Oe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const re=T.depthTexture,ie=re&&re.isDepthTexture?re.type:null,xe=m(T.stencilBuffer,ie),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(T),xe,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(T),xe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,R)}else{const re=T.textures;for(let ie=0;ie<re.length;ie++){const xe=re[ie],we=a.convert(xe.format,xe.colorSpace),j=a.convert(xe.type),te=M(xe.internalFormat,we,j,xe.normalized,xe.colorSpace);_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(T),te,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(T),te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(R,T,W){const re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(T.depthTexture);ie.__renderTarget=T;const xe=re?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),re?ue(T.depthTexture,0):pe(T.depthTexture,0);const we=ie.__webglTexture,j=Rt(T),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Se=T.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,te,we,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,te,we,0);else if(T.depthTexture.format===mi)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,te,we,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,te,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(R){const T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=re}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Ye(T.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],R,0):Ye(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=i.createRenderbuffer(),rt(T.__webglDepthbuffer[re],R,!1);else{const ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),rt(T.__webglDepthbuffer,R,!1);else{const ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,T,W){const re=n.get(R);T!==void 0&&Me(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ft(R)}function Tt(R){const T=R.texture,W=n.get(R),re=n.get(T);R.addEventListener("dispose",D),C(R);const ie=R.textures,xe=R.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=T.version,r.memory.textures++),xe){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[j][te]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(we)for(let j=0,te=ie.length;j<te;j++){const Se=n.get(ie[j]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&_e(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){const te=ie[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);const Se=a.convert(te.format,te.colorSpace),Oe=a.convert(te.type),I=M(te.internalFormat,Se,Oe,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Q=Rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),it(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Me(W.__webglFramebuffer[j][te],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else Me(W.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let j=0,te=ie.length;j<te;j++){const Se=ie[j],Oe=n.get(Se);let I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Oe.__webglTexture),it(I,Se),Me(W.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+j,I,0),x(Se)&&_(I)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),it(j,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Me(W.__webglFramebuffer[te],R,T,i.COLOR_ATTACHMENT0,j,te);else Me(W.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,j,0);x(T)?_(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ft(R)}function B(R){const T=R.textures;for(let W=0,re=T.length;W<re;W++){const ie=T[W];if(x(ie)&&ie.mipmapsAutoUpdate===!0){const xe=A(R),we=n.get(ie).__webglTexture;t.bindTexture(xe,we),_(xe),t.unbindTexture()}}}const Vt=[];function pt(R){if(R.samples>0){if(_e(R)===!1){const T=R.textures,W=R.width,re=R.height;let ie=i.COLOR_BUFFER_BIT;const xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(R),j=T.length>1;if(j)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Oe=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,W,re,0,0,W,re,ie,i.NEAREST),l===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Vt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Oe=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Rt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){const T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(R){const T=r.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Qe(R,T){const W=R.colorSpace,re=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==_r&&W!==Ni&&(bt.getTransfer(W)===At?(re!==ei||ie!==Rn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",W)),T}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=N,this.getTextureUnits=X,this.setTextureUnits=ae,this.setTexture2D=pe,this.setTexture2DArray=Le,this.setTexture3D=Ge,this.setTextureCube=ue,this.rebindTextures=vt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=F}function T_(i,e){function t(n,s=Ni){let a;const r=bt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_d)return i.BYTE;if(n===xd)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Sd)return i.ALPHA;if(n===wd)return i.RGB;if(n===ei)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===hr||n===dr||n===ur||n===fr)if(r===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Fo||n===Uo||n===ko)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===No)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===Go||n===Ho||n===vr||n===Vo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Oo||n===Bo)return r===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===zo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Go)return a.COMPRESSED_R11_EAC;if(n===Ho)return a.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return a.COMPRESSED_RG11_EAC;if(n===Vo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wo||n===$o||n===qo||n===Xo||n===Yo||n===Zo||n===Ko||n===Jo||n===Qo||n===jo||n===el||n===tl||n===nl||n===il)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Wo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===al||n===rl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===sl)return r===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ll||n===yr||n===cl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===ol)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ai({vertexShader:E_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends is{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const y=typeof XRWebGLBinding<"u",g=new C_,v={},b=t.getContextAttributes();let x=null,_=null;const A=[],M=[],m=new ye;let S=null,C=null;const w=new Wn;w.viewport=new Nt;const P=new Wn;P.viewport=new Nt;const D=[w,P],L=new Fp;let z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Yr,A[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Yr,A[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=A[Z];return pe===void 0&&(pe=new Yr,A[Z]=pe),pe.getHandSpace()};function V(Z){const pe=M.indexOf(Z.inputSource);if(pe===-1)return;const Le=A[pe];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,c||r),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<A.length;Z++){const pe=M[Z];pe!==null&&(M[Z]=null,A[Z].disconnect(pe))}z=null,F=null,g.reset();for(const Z in v)delete v[Z];if(e.setRenderTarget(x),f=null,u=null,d=null,s=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ge=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=b.stencil?mi:Mi,Ge=b.stencil?Is:ii);const qe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ti(u.textureWidth,u.textureHeight,{format:ei,type:Rn,depthTexture:new Ns(u.textureWidth,u.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Le={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ti(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Z){for(let pe=0;pe<Z.removed.length;pe++){const Le=Z.removed[pe],Ge=M.indexOf(Le);Ge>=0&&(M[Ge]=null,A[Ge].disconnect(Le))}for(let pe=0;pe<Z.added.length;pe++){const Le=Z.added[pe];let Ge=M.indexOf(Le);if(Ge===-1){for(let qe=0;qe<A.length;qe++)if(qe>=M.length){M.push(Le),Ge=qe;break}else if(M[qe]===null){M[qe]=Le,Ge=qe;break}if(Ge===-1)break}const ue=A[Ge];ue&&ue.connect(Le)}}function Y(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,Le=Z.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),L.near=P.near=w.near=pe,L.far=P.far=w.far=Le,(z!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,w.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;const Ge=Z.parent,ue=L.cameras;Y(L,Ge);for(let qe=0;qe<ue.length;qe++)Y(ue[qe],Ge);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),N(Z,L,Ge)};function N(Z,pe,Le){Le===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ya*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return v[Z]};let X=null;function ae(Z,pe){if(h=pe.getViewerPose(c||r),p=pe,h!==null){const Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ge=!1;Le.length!==L.cameras.length&&(L.cameras.length=0,Ge=!0);for(let We=0;We<Le.length;We++){const it=Le[We];let dt=null;if(f!==null)dt=f.getViewport(it);else{const de=d.getViewSubImage(u,it);dt=de.viewport,We===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let ne=D[We];ne===void 0&&(ne=new Wn,ne.layers.enable(We),ne.viewport=new Nt,D[We]=ne),ne.matrix.fromArray(it.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(it.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(dt.x,dt.y,dt.width,dt.height),We===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ge===!0&&L.cameras.push(ne)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();const We=d.getDepthInformation(Le[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<Le.length;We++){const it=Le[We].camera;if(it){let dt=v[it];dt||(dt=new Bd,v[it]=dt);const ne=d.getCameraImage(it);dt.sourceTexture=ne}}}}for(let Le=0;Le<A.length;Le++){const Ge=M[Le],ue=A[Le];Ge!==null&&ue!==void 0&&ue.update(Ge,pe,c||r)}X&&X(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}const fe=new Qd;fe.setAnimationLoop(ae),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}}const P_=new Ve,cu=new at;cu.set(-1,0,0,0,1,0,0,0,1);function L_(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Yd(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,b,x,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?a(g,v):v.isMeshLambertMaterial?(a(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(a(g,v),d(g,v)):v.isMeshPhongMaterial?(a(g,v),h(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(a(g,v),u(g,v),v.isMeshPhysicalMaterial&&f(g,v,_)):v.isMeshMatcapMaterial?(a(g,v),p(g,v)):v.isMeshDepthMaterial?a(g,v):v.isMeshDistanceMaterial?(a(g,v),y(g,v)):v.isMeshNormalMaterial?a(g,v):v.isLineBasicMaterial?(r(g,v),v.isLineDashedMaterial&&o(g,v)):v.isPointsMaterial?l(g,v,b,x):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===bn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===bn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);const b=e.get(v),x=b.envMap,_=b.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cu),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function r(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function o(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,b,x){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*b,g.scale.value=x*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function d(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function u(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function f(g,v,b){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===bn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){const b=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,e,t,n){let s={},a={};function r(b,x){const _=x.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,x){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));const A=x.program;n.updateUBOMapping(b,A);const M=e.render.frame;a[b.id]!==M&&(c(b),a[b.id]=M)}function l(b){const x=i.createBuffer(),_=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,A),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(b){const x=s[b.id],_=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,m=_.length;M<m;M++){const S=_[M];if(Array.isArray(S))for(let C=0,w=S.length;C<w;C++)h(S[C],M,C,A);else h(S,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,x,_,A){if(u(b,x,_,A)===!0){const M=b.__offset,m=b.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){const w=m[C],P=y(w,!0);d(w,b.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function d(b,x,_){typeof b=="number"||typeof b=="boolean"?x[_]=b:b.isMatrix3?(x[_]=b.elements[0],x[_+1]=b.elements[1],x[_+2]=b.elements[2],x[_+3]=0,x[_+4]=b.elements[3],x[_+5]=b.elements[4],x[_+6]=b.elements[5],x[_+7]=0,x[_+8]=b.elements[6],x[_+9]=b.elements[7],x[_+10]=b.elements[8],x[_+11]=0):ArrayBuffer.isView(b)?x.set(b.subarray(0,x.length-_),_):b.toArray(x,_)}function u(b,x,_,A){const M=b.value,m=x+"_"+_;if(Array.isArray(M)){A[m]===void 0&&(A[m]=[]);const S=A[m];let C=!1;for(let w=0;w<M.length;w++)f(M[w],S,w)===!0&&(C=!0);return C}return f(M,A,m)}function f(b,x,_){if(x[_]===void 0)return typeof b=="number"||typeof b=="boolean"?x[_]=b:ArrayBuffer.isView(b)?x[_]=b.slice():x[_]=b.clone(),!0;{const A=x[_];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return x[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function p(b){const x=b.uniforms;let _=0;const A=16;for(let m=0,S=x.length;m<S;m++){const C=Array.isArray(x[m])?x[m]:[x[m]];for(let w=0,P=C.length;w<P;w++){const D=C[w],L=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(x[m])||Array.isArray(D.value);let F=_;for(let H=0,ee=L.length;H<ee;H++){const Y=L[H],N=y(Y,z),X=_%A,ae=X%N.boundary,fe=X+ae;_+=ae,fe!==0&&A-fe<N.storage&&(_+=A-fe),H===0&&(F=_),_+=N.storage}const V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((_-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}const M=_%A;return M>0&&(_+=A-M),b.__size=_,b.__cache={},this}function y(b,x){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){const x=b.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function v(){for(const b in s)i.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:v}}const I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function N_(){return Jn===null&&(Jn=new Fd(I_,16,16,es,si),Jn.name="DFG_LUT",Jn.minFilter=wn,Jn.magFilter=wn,Jn.wrapS=vi,Jn.wrapT=vi,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class go{constructor(e={}){const{canvas:t=n0(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const y=f,g=new Set([zl,Bl,Ol]),v=new Set([Rn,ii,ga,Is,Fl,Ul]),b=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,M=null;const m=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1,D=null,L=null,z=null,F=null;this._outputColorSpace=vn;let V=0,H=0,ee=null,Y=-1,N=null;const X=new Nt,ae=new Nt;let fe=null;const Z=new ke(0);let pe=0,Le=t.width,Ge=t.height,ue=1,qe=null,Je=null;const We=new Nt(0,0,Le,Ge),it=new Nt(0,0,Le,Ge);let dt=!1;const ne=new _a,de=new Xl;let he=!1,Fe=!1;const Me=new Ve,rt=new U,Ye=new Nt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Tt(){return ee===null?ue:1}let B=n;function Vt(E,O){return t.getContext(E,O)}let pt,Rt,_e,Ot,Qe,st,R,T,W,re,ie,xe,we,j,te,Se,Oe,I,Q,oe,me,Ae,Ce;try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dl}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){const O="webgl2";if(B=Vt(O,E),B===null)throw Vt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),wt("WebGLRenderer: "+E.message),E}function je(){pt=new Ov(B),pt.init(),me=new T_(B,pt),Rt=new Av(B,pt,e,me),_e=new S_(B,pt),Rt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),L=B.createFramebuffer(),z=B.createFramebuffer(),F=B.createFramebuffer(),Ot=new Gv(B),Qe=new c_,st=new w_(B,pt,_e,Qe,Rt,me,Ot),R=new kv(w),T=new Bp(B),Ae=new Tv(B,T),W=new Bv(B,T,Ot,Ae),re=new Vv(B,W,T,Ae,Ot),I=new Hv(B,Rt,st),te=new Cv(Qe),ie=new l_(w,R,pt,Rt,Ae,te),xe=new L_(w,Qe),we=new d_,j=new v_(pt),Oe=new wv(w,R,_e,re,p,l),Se=new M_(w,re,Rt),Ce=new D_(B,Ot,Rt,_e),Q=new Ev(B,pt,Ot),oe=new zv(B,pt,Ot),Ot.programs=ie.programs,w.capabilities=Rt,w.extensions=pt,w.properties=Qe,w.renderLists=we,w.shadowMap=Se,w.state=_e,w.info=Ot}y!==Rn&&(C=new $v(y,t.width,t.height,o,s,a));const le=new R_(w,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E===void 0||E===ue||(ue=E,this.setSize(Le,Ge,!1))},this.getSize=function(E){return E.set(Le,Ge)},this.setSize=function(E,O,K=!0){if(le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=E,Ge=O,t.width=Math.floor(E*ue),t.height=Math.floor(O*ue),K===!0&&(t.style.width=E+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Le*ue,Ge*ue).floor()},this.setDrawingBufferSize=function(E,O,K){Le=E,Ge=O,ue=K,t.width=Math.floor(E*K),t.height=Math.floor(O*K),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(y===Rn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(We)},this.setViewport=function(E,O,K,$){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,O,K,$),_e.viewport(X.copy(We).multiplyScalar(Tt()).round())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,O,K,$){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,O,K,$),_e.scissor(ae.copy(it).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(E){_e.setScissorTest(dt=E)},this.setOpaqueSort=function(E){qe=E},this.setTransparentSort=function(E){Je=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,K=!0){let $=0;if(E){let q=!1;if(ee!==null){const Te=ee.texture.format;q=g.has(Te)}if(q){const Te=ee.texture.type,Be=v.has(Te),Ee=Oe.getClearColor(),De=Oe.getClearAlpha(),Ke=Ee.r,et=Ee.g,yt=Ee.b;Be?(b[0]=Ke,b[1]=et,b[2]=yt,b[3]=De,B.clearBufferuiv(B.COLOR,0,b)):(x[0]=Ke,x[1]=et,x[2]=yt,x[3]=De,B.clearBufferiv(B.COLOR,0,x))}else $|=B.COLOR_BUFFER_BIT}O&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C!==null&&C.dispose(),Oe.dispose(),we.dispose(),j.dispose(),st.dispose(),Qe.dispose(),R.dispose(),re.dispose(),W.dispose(),Ae.dispose(),Ce.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",hc),le.removeEventListener("sessionend",dc),ki.stop()};function ot(E){E.preventDefault(),Dc("WebGLRenderer: Context Lost."),P=!0}function $e(){Dc("WebGLRenderer: Context Restored."),P=!1;const E=Ot.autoReset,O=Se.enabled,K=Se.autoUpdate,$=Se.needsUpdate,q=Se.type;je(),Ot.autoReset=E,Se.enabled=O,Se.autoUpdate=K,Se.needsUpdate=$,Se.type=q}function Re(E){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){const O=E.target;O.removeEventListener("dispose",lt),Wt(O)}function Wt(E){Fn(E),Qe.remove(E)}function Fn(E){const O=Qe.get(E).programs;O!==void 0&&(O.forEach(function(K){ie.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,K,$,q,Te){O===null&&(O=ft);const Be=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ee=Uu(E,O,K,$,q);_e.setMaterial($,Be);let De=K.index,Ke=1;if($.wireframe===!0){if(De=W.getWireframeAttribute(K),De===void 0)return;Ke=2}const et=K.drawRange,yt=K.attributes.position;let He=et.start*Ke,mt=(et.start+et.count)*Ke;Te!==null&&(He=Math.max(He,Te.start*Ke),mt=Math.min(mt,(Te.start+Te.count)*Ke)),De!==null?(He=Math.max(He,0),mt=Math.min(mt,De.count)):yt!=null&&(He=Math.max(He,0),mt=Math.min(mt,yt.count));const Bt=mt-He;if(Bt<0||Bt===1/0)return;Ae.setup(q,$,Ee,K,De);let Lt,Pt=Q;if(De!==null&&(Lt=T.get(De),Pt=oe,Pt.setIndex(Lt)),q.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*Tt()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(q.isLine){let sn=$.linewidth;sn===void 0&&(sn=1),_e.setLineWidth(sn*Tt()),q.isLineSegments?Pt.setMode(B.LINES):q.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else q.isPoints?Pt.setMode(B.POINTS):q.isSprite&&Pt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const sn=q._multiDrawStarts,ze=q._multiDrawCounts,pn=q._multiDrawCount,Et=De?T.get(De).bytesPerElement:1,Oi=Qe.get($).currentProgram.getUniforms();for(let an=0;an<pn;an++)Oi.setValue(B,"_gl_DrawID",an),Pt.render(sn[an]/Et,ze[an])}else if(q.isInstancedMesh)Pt.renderInstances(He,Bt,q.count);else if(K.isInstancedBufferGeometry){const sn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,sn);Pt.renderInstances(He,Bt,ze)}else Pt.render(He,Bt)};function cc(E,O,K,$){D!==null&&E.isNodeMaterial&&D.setObject($,E),he===!0&&te.setState(E,K,!1),E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,Vs(E,O,$),E.side=Qi,E.needsUpdate=!0,Vs(E,O,$),E.side=yn):Vs(E,O,$)}this.compile=function(E,O,K=null){K===null&&(K=E),D!==null&&D.renderStart(E,O,K),M=j.get(K),M.init(O),S.push(M),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Fe=this.localClippingEnabled,he=te.init(this.clippingPlanes,Fe),he===!0&&te.setGlobalState(this.clippingPlanes,O),D!==null&&Se.render(M.state.shadowsArray,K,O);const $=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Te=q.material;if(Te)if(Array.isArray(Te))for(let Be=0;Be<Te.length;Be++){const Ee=Te[Be];cc(Ee,K,O,q),$.add(Ee)}else cc(Te,K,O,q),$.add(Te)}),M=S.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(E,O,K=null){const $=this.compile(E,O,K);return new Promise(q=>{function Te(){if($.forEach(function(Be){const De=Qe.get(Be).currentProgram;(De===void 0||De.isReady())&&$.delete(Be)}),$.size===0){q(E);return}setTimeout(Te,10)}pt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ur=null;function Nu(E){Ur&&Ur(E)}function hc(){ki.stop()}function dc(){ki.start()}const ki=new Qd;ki.setAnimationLoop(Nu),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(E){Ur=E,le.setAnimationLoop(E),E===null?ki.stop():ki.start()},le.addEventListener("sessionstart",hc),le.addEventListener("sessionend",dc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(E,O);const K=le.enabled===!0&&le.isPresenting===!0,$=C!==null&&(ee===null||K)&&C.begin(w,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,O,ee),M=j.get(E,S.length),M.init(O),M.state.textureUnits=st.getTextureUnits(),S.push(M),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):ne.setFromProjectionMatrix(Me,$n,O.reversedDepth),Fe=this.localClippingEnabled,he=te.init(this.clippingPlanes,Fe),A=we.get(E,m.length),A.init(),m.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Be=w.xr.getDepthSensingMesh();Be!==null&&kr(Be,O,-1/0,w.sortObjects)}kr(E,O,0,w.sortObjects),A.finish(),D!==null&&D.updateLights(M.state.lightsArray),w.sortObjects===!0&&A.sort(qe,Je),vt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,vt&&Oe.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&te.beginShadows();const q=M.state.shadowsArray;if(Se.render(q,E,O),he===!0&&te.endShadows(),($&&C.hasRenderPass())===!1){const Be=A.opaque,Ee=A.transmissive;if(M.setupLights(),O.isArrayCamera){const De=O.cameras;if(Ee.length>0)for(let Ke=0,et=De.length;Ke<et;Ke++){const yt=De[Ke];fc(Be,Ee,E,yt)}vt&&Oe.render(E);for(let Ke=0,et=De.length;Ke<et;Ke++){const yt=De[Ke];uc(A,E,yt,yt.viewport)}}else Ee.length>0&&fc(Be,Ee,E,O),vt&&Oe.render(E),uc(A,E,O)}ee!==null&&H===0&&(st.updateMultisampleRenderTarget(ee),st.updateRenderTargetMipmap(ee)),$&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,O),Ae.resetDefaultState(),Y=-1,N=null,S.pop(),S.length>0?(M=S[S.length-1],st.setTextureUnits(M.state.textureUnits),he===!0&&te.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,D!==null&&D.renderEnd()};function kr(E,O,K,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){const Be=O.isArrayCamera?de:ne;if(!E.frustumCulled||E.intersectsFrustum(Be)){$&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);const Ee=re.update(E),De=E.material;De.visible&&A.push(E,Ee,De,K,Ye.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Be=O.isArrayCamera?de:ne;if(!E.frustumCulled||E.intersectsFrustum(Be)){const Ee=re.update(E),De=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ye.copy(Ee.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(De)){const Ke=Ee.groups;for(let et=0,yt=Ke.length;et<yt;et++){const He=Ke[et],mt=De[He.materialIndex];mt&&mt.visible&&A.push(E,Ee,mt,K,Ye.z,He,O)}}else De.visible&&A.push(E,Ee,De,K,Ye.z,null,O)}}}const Te=E.children;for(let Be=0,Ee=Te.length;Be<Ee;Be++)kr(Te[Be],O,K,$)}function uc(E,O,K,$){const{opaque:q,transmissive:Te,transparent:Be}=E;M.setupLightsView(K),he===!0&&te.setGlobalState(w.clippingPlanes,K),$&&_e.viewport(X.copy($)),q.length>0&&Aa(q,O,K),Te.length>0&&Aa(Te,O,K),Be.length>0&&Aa(Be,O,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function fc(E,O,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){const He=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:He?si:Rn,minFilter:Ds,samples:Math.max(4,Rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Te=M.state.transmissionRenderTarget[$.id],Be=$.viewport||X;Te.setSize(Be.z*w.transmissionResolutionScale,Be.w*w.transmissionResolutionScale);const Ee=w.getRenderTarget(),De=w.getActiveCubeFace(),Ke=w.getActiveMipmapLevel();w.setRenderTarget(Te),w.getClearColor(Z),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),vt&&Oe.render(K);const et=w.toneMapping;w.toneMapping=_i;const yt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),he===!0&&te.setGlobalState(w.clippingPlanes,$),Aa(E,K,$),st.updateMultisampleRenderTarget(Te),st.updateRenderTargetMipmap(Te),pt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let mt=0,Bt=O.length;mt<Bt;mt++){const Lt=O[mt],{object:Pt,geometry:sn,material:ze,group:pn}=Lt;if(ze.side===yn&&Pt.layers.test($.layers)){const Et=ze.side;ze.side=bn,ze.needsUpdate=!0,pc(Pt,K,$,sn,ze,pn),ze.side=Et,ze.needsUpdate=!0,He=!0}}He===!0&&(st.updateMultisampleRenderTarget(Te),st.updateRenderTargetMipmap(Te))}w.setRenderTarget(Ee,De,Ke),w.setClearColor(Z,pe),yt!==void 0&&($.viewport=yt),w.toneMapping=et}function Aa(E,O,K){const $=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Te=E.length;q<Te;q++){const Be=E[q],{object:Ee,geometry:De,group:Ke}=Be;let et=Be.material;et.allowOverride===!0&&$!==null&&(et=$),Ee.layers.test(K.layers)&&pc(Ee,O,K,De,et,Ke)}}function pc(E,O,K,$,q,Te){D!==null&&q.isNodeMaterial&&D.setObject(E,q),E.onBeforeRender(w,O,K,$,q,Te),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(w,O,K,$,E,Te),q.transparent===!0&&q.side===yn&&q.forceSinglePass===!1?(q.side=bn,q.needsUpdate=!0,w.renderBufferDirect(K,O,$,q,E,Te),q.side=Qi,q.needsUpdate=!0,w.renderBufferDirect(K,O,$,q,E,Te),q.side=yn):w.renderBufferDirect(K,O,$,q,E,Te),E.onAfterRender(w,O,K,$,q,Te)}function mc(E){let O=0;for(const K of E)K.texture!==null&&O++;return O}function Vs(E,O,K){O.isScene!==!0&&(O=ft);const $=Qe.get(E),q=M.state.lights,Te=M.state.shadowsArray,Be=q.state.version,Ee=ie.getParameters(E,q.state,Te,O,K,M.state.lightProbeGridArray),De=ie.getProgramCacheKey(Ee);let Ke=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;const et=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=R.get(E.envMap||$.environment,et),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",lt),Ke=new Map,$.programs=Ke,$.programVariants=new Map);let yt=Ke.get(De);if(yt!==void 0){if($.currentProgram===yt&&$.lightsStateVersion===Be)return vc(E,Ee),yt}else Ee.uniforms=ie.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,K,Ee),E.onBeforeCompile(Ee,w),yt=ie.acquireProgram(Ee,De),Ke.set(De,yt),$.uniforms=Ee.uniforms;const He=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=te.uniform),vc(E,Ee),$.needsLights=Ou(E),$.lightsStateVersion=Be,$.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=mc(M.state.lightProbeGridArray),$.currentProgram=yt,$.uniformsList=null,yt}function Fu(E,O,K,$,q){const Te=Qe.get(E),Be=Te.currentProgram.id+","+$+","+q;let Ee=Te.programVariants.get(Be);return Ee===void 0?(Ee=Vs(E,O,K),Te.programVariants.set(Be,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=$,Te.toneMapping=q),Ee}function gc(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function vc(E,O){const K=Qe.get(E);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Uu(E,O,K,$,q){O.isScene!==!0&&(O=ft),st.resetTextureUnits();const Te=O.fog,Be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,Ee=ee===null?w.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bt.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ke=R.get($.envMap||Be,De),et=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,yt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Bt=!!K.morphAttributes.color;let Lt=_i;$.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=w.toneMapping);const Pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,sn=Pt!==void 0?Pt.length:0,ze=Qe.get($),pn=M.state.lights;if(he===!0&&(Fe===!0||E!==N)){const Dt=E===N&&$.id===Y;te.setState($,E,Dt)}let Et=!1,Oi=!1;$.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==pn.state.version||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Ke||$.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==te.numPlanes||ze.numIntersection!==te.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==yt||ze.morphTargets!==He||ze.morphNormals!==mt||ze.morphColors!==Bt||ze.morphTargetsCount!==sn||ze.numLightProbeGrids!==mc(M.state.lightProbeGridArray)?Et=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Lt)&&(Oi=!0):(Et=!0,ze.__version=$.version);let an=ze.currentProgram;(Et===!0||Oi===!0)&&(an=Oi===!0?Fu($,O,q,Ee,Lt):Vs($,O,q),D&&$.isNodeMaterial&&D.onUpdateProgram($,an,ze));let Ca=!1,Ti=!1,Bi=!1;const St=an.getUniforms(),Qt=ze.uniforms;if(_e.useProgram(an.program)&&(Ca=!0,Ti=!0,Bi=!0),$.id!==Y&&(Y=$.id,Ti=!0),Ca||N!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",E.projectionMatrix),St.setValue(B,"viewMatrix",E.matrixWorldInverse);const Xt=St.map.cameraPosition;Xt!==void 0&&Xt.setValue(B,rt.setFromMatrixPosition(E.matrixWorld)),Rt.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&St.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),N!==E&&(N=E,Ti=!0,Bi=!0)}if(ze.needsLights&&(pn.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",pn.state.sunShadowMap,st),pn.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,st),pn.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",pn.state.spotShadowMap,st),pn.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",pn.state.pointShadowMap,st)),q.isSkinnedMesh){St.setOptional(B,q,"bindMatrix"),St.setOptional(B,q,"bindMatrixInverse");const Dt=q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),St.setValue(B,"boneTexture",Dt.boneTexture,st))}q.isBatchedMesh&&(St.setOptional(B,q,"batchingTexture"),St.setValue(B,"batchingTexture",q._matricesTexture,st),St.setOptional(B,q,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",q._indirectTexture,st),St.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",q._colorsTexture,st));const Un=K.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&I.update(q,K,an),(Ti||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,St.setValue(B,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Qt.envMapIntensity.value=O.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=N_()),Ti){if(St.setValue(B,"toneMappingExposure",w.toneMappingExposure),ze.needsLights&&ku(Qt,Bi),Te&&$.fog===!0&&xe.refreshFogUniforms(Qt,Te),xe.refreshMaterialUniforms(Qt,$,ue,Ge,M.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Dt=_;let Xt=0;for(const Yn of M.state.lightProbeGridArray)Yn.texture!==null&&(Dt.textures[Xt]=Yn.texture,Dt.min[Xt]=Yn.boundingBox.min,Dt.max[Xt]=Yn.boundingBox.max,Dt.resolution[Xt]=Yn.resolution,Dt.intensity[Xt]=Yn.intensity,Xt++);for(const Yn in Dt)Dt[Yn].length=Xt;Qt.probesSH.value=Dt.textures,Qt.probesMin.value=Dt.min,Qt.probesMax.value=Dt.max,Qt.probesResolution.value=Dt.resolution,Qt.probesIntensity.value=Dt.intensity}pr.upload(B,gc(ze),Qt,st)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(pr.upload(B,gc(ze),Qt,st),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&St.setValue(B,"center",q.center),St.setValue(B,"modelViewMatrix",q.modelViewMatrix),St.setValue(B,"normalMatrix",q.normalMatrix),St.setValue(B,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){const Dt=$.uniformsGroups;for(let Xt=0,Yn=Dt.length;Xt<Yn;Xt++){const _c=Dt[Xt];Ce.update(_c,an),Ce.bind(_c,an)}}return an}function ku(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Ou(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,O,K){const $=Qe.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Qe.get(E.texture).__webglTexture=O,Qe.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const K=Qe.get(E);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,K=0){ee=E,V=O,H=K;let $=null,q=!1,Te=!1;if(E){const Ee=Qe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(E.viewport),ae.copy(E.scissor),fe=E.scissorTest,_e.viewport(X),_e.scissor(ae),_e.setScissorTest(fe),Y=-1;return}else if(Ee.__webglFramebuffer===void 0)st.setupRenderTarget(E);else if(Ee.__hasExternalTextures)st.rebindTextures(E,Qe.get(E.texture).__webglTexture,Qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const et=E.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&Qe.has(et)&&(E.width!==et.image.width||E.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);const Ke=Qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[O])?$=Ke[O][K]:$=Ke[O],q=!0):E.samples>0&&st.useMultisampledRTT(E)===!1?$=Qe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?$=Ke[K]:$=Ke,X.copy(E.viewport),ae.copy(E.scissor),fe=E.scissorTest}else X.copy(We).multiplyScalar(ue).round(),ae.copy(it).multiplyScalar(ue).round(),fe=dt;if(K!==0&&($=L),_e.bindFramebuffer(B.FRAMEBUFFER,$)&&_e.drawBuffers(E,$),_e.viewport(X),_e.scissor(ae),_e.setScissorTest(fe),q){const Ee=Qe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,K)}else if(Te){const Ee=O;for(let De=0;De<E.textures.length;De++){const Ke=Qe.get(E.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,Ke.__webglTexture,K,Ee)}}else if(E!==null&&K!==0){const Ee=Qe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,K)}Y=-1};function yc(E){const O=Qe.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Rt.textureFormatReadable(E.format),O.__typeReadable=Rt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,K,$,q,Te,Be,Ee=0){if(!(E&&E.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De){const Ke=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,De);try{const et=E.textures[Ee],yt=et.format,He=et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const mt=yc(et);if(mt.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&K>=0&&K<=E.height-q&&B.readPixels(O,K,$,q,me.convert(yt),me.convert(He),Te)}finally{_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(E,O,K,$,q,Te,Be,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De)if(O>=0&&O<=E.width-$&&K>=0&&K<=E.height-q){const Ke=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,De);const et=E.textures[Ee],yt=et.format,He=et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const mt=yc(et);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(O,K,$,q,me.convert(yt),me.convert(He),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ke);const Lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await i0(B,Lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Bt),B.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,K=0){const $=Math.pow(2,-K),q=Math.floor(E.image.width*$),Te=Math.floor(E.image.height*$),Be=O!==null?O.x:0,Ee=O!==null?O.y:0;st.setTexture2D(E,0),_e.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Be,Ee,q,Te),_e.unbindTexture()},this.copyTextureToTexture=function(E,O,K=null,$=null,q=0,Te=0){let Be,Ee,De,Ke,et,yt,He,mt,Bt;const Lt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(K!==null)Be=K.max.x-K.min.x,Ee=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,Ke=K.min.x,et=K.min.y,yt=K.isBox3?K.min.z:0;else{const St=Math.pow(2,-q);Be=Math.floor(E.width*St),Ee=Math.floor(E.height*St),E.isDataArrayTexture?De=Lt.depth:E.isData3DTexture?De=Math.floor(Lt.depth*St):De=1,Ke=0,et=0,yt=0}$!==null?(He=$.x,mt=$.y,Bt=$.z):(He=0,mt=0,Bt=0);const Pt=me.convert(O.format),sn=me.convert(O.type);let ze;O.isData3DTexture?(st.setTexture3D(O,0),ze=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(st.setTexture2DArray(O,0),ze=B.TEXTURE_2D_ARRAY):(st.setTexture2D(O,0),ze=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const pn=_e.getParameter(B.UNPACK_ROW_LENGTH),Et=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),Oi=_e.getParameter(B.UNPACK_SKIP_PIXELS),an=_e.getParameter(B.UNPACK_SKIP_ROWS),Ca=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Lt.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),_e.pixelStorei(B.UNPACK_SKIP_ROWS,et),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,yt);const Ti=E.isDataArrayTexture||E.isData3DTexture,Bi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const St=Qe.get(E),Qt=Qe.get(O),Un=Qe.get(St.__renderTarget),Dt=Qe.get(Qt.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Xt=0;Xt<De;Xt++)Ti&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.get(E).__webglTexture,q,yt+Xt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.get(O).__webglTexture,Te,Bt+Xt)),B.blitFramebuffer(Ke,et,Ke+Be,et+Ee,He,mt,He+Be,mt+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Qe.has(E)){const St=Qe.get(E),Qt=Qe.get(O);_e.bindFramebuffer(B.READ_FRAMEBUFFER,z),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Un=0;Un<De;Un++)Ti?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,q,yt+Un):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,q),Bi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,Te,Bt+Un):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,Te),q!==0?B.blitFramebuffer(Ke,et,Ke+Be,et+Ee,He,mt,He+Be,mt+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):Bi?B.copyTexSubImage3D(ze,Te,He,mt,Bt+Un,Ke,et,Be,Ee):B.copyTexSubImage2D(ze,Te,He,mt,Ke,et,Be,Ee);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bi?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(ze,Te,He,mt,Bt,Be,Ee,De,Pt,sn,Lt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,Te,He,mt,Bt,Lt.width,Lt.height,De,Pt,Lt.data):B.texSubImage3D(ze,Te,He,mt,Bt,Be,Ee,De,Pt,sn,Lt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,He,mt,Be,Ee,Pt,sn,Lt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,He,mt,Lt.width,Lt.height,Pt,Lt.data):B.texSubImage2D(B.TEXTURE_2D,Te,He,mt,Be,Ee,Pt,sn,Lt);_e.pixelStorei(B.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Oi),_e.pixelStorei(B.UNPACK_SKIP_ROWS,an),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Ca),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(E){Qe.get(E).__webglFramebuffer===void 0&&st.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?st.setTextureCube(E,0):E.isData3DTexture?st.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?st.setTexture2DArray(E,0):st.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){V=0,H=0,ee=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}function Pi(i){let e=i>>>0;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function Gn(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");return t(s,i,e),n}function jt(i,e=1,t=1,n=!0){const s=new Yl(i);return s.wrapS=s.wrapT=Ls,s.repeat.set(e,t),s.anisotropy=4,n&&(s.colorSpace=vn),s.needsUpdate=!0,s}let ar=null;function en(){if(ar)return ar;const i=(x=!1)=>Gn(512,512,(_,A,M)=>{const m=Pi(9173);_.fillStyle=x?"#2b2b2b":"#5e5a52",_.fillRect(0,0,A,M);const S=8,C=4,w=M/S,P=A/C;for(let D=0;D<S;D++){const L=D%2*P*.5;for(let z=-1;z<C+1;z++){const F=z*P+L+2,V=D*w+2,H=P-4,ee=w-4,Y=x?150+Math.floor(m()*90):96+Math.floor(m()*42);if(x)_.fillStyle=`rgb(${Y},${Y},${Y})`;else{const N=Math.floor(m()*14);_.fillStyle=`rgb(${Y+N},${Y+N-5},${Y-8})`}_.fillRect(F,V,H,ee),_.fillStyle=x?"rgba(30,30,30,0.55)":"rgba(30,26,20,0.35)";for(let N=0;N<4;N++){const X=Math.floor(m()*4),ae=X===0?F:X===1?F+H-4:F+m()*H,fe=X===2?V:X===3?V+ee-4:V+m()*ee;_.fillRect(ae,fe,3+m()*7,2+m()*4)}if(!x){_.fillStyle="rgba(255,235,200,0.13)",_.fillRect(F+2,V+2,H-4,3),_.fillStyle="rgba(20,16,12,0.22)",_.fillRect(F+2,V+ee-5,H-4,3);for(let N=0;N<14;N++){const X=.05+m()*.08;_.fillStyle=m()>.5?`rgba(230,215,185,${X})`:`rgba(40,35,28,${X})`,_.fillRect(F+m()*H,V+m()*ee,2+m()*9,1+m()*3)}}}}if(!x)for(let D=0;D<26;D++){const L=m()*A,z=m()*M,F=26+m()*120,V=_.createLinearGradient(0,z,0,z+F);V.addColorStop(0,"rgba(30,28,22,0.22)"),V.addColorStop(1,"rgba(30,28,22,0)"),_.fillStyle=V,_.fillRect(L,z,3+m()*7,F)}}),e=i(!1),t=i(!0),n=(x=!1)=>Gn(256,256,(_,A,M)=>{const m=Pi(441);_.fillStyle=x?"#555":"#5a3a22",_.fillRect(0,0,A,M);const S=5,C=A/S;for(let w=0;w<S;w++){const P=w*C,D=60+Math.floor(m()*36);if(x){const L=120+Math.floor(m()*80);_.fillStyle=`rgb(${L},${L},${L})`}else _.fillStyle=`rgb(${D+34},${D+4},${D-16})`;_.fillRect(P+2,0,C-4,M);for(let L=0;L<26;L++){const z=P+4+m()*(C-8),F=m()*M,V=20+m()*90;_.strokeStyle=x?`rgba(${40+m()*40},${40+m()*40},${40+m()*40},0.45)`:`rgba(${m()>.5?"30,18,10":"150,110,70"},${.1+m()*.22})`,_.lineWidth=.8+m()*1.4,_.beginPath(),_.moveTo(z,F),_.bezierCurveTo(z+3,F+V*.3,z-3,F+V*.6,z+1,F+V),_.stroke()}m()<.6&&(_.strokeStyle=x?"rgba(30,30,30,0.5)":"rgba(30,18,9,0.4)",_.lineWidth=1.2,_.beginPath(),_.ellipse(P+C*(.3+m()*.4),m()*M,3+m()*4,5+m()*5,0,0,Math.PI*2),_.stroke()),_.fillStyle="rgba(15,10,6,0.6)",_.fillRect(P,0,2,M)}}),s=n(!1),a=n(!0),r=(x=!1)=>Gn(256,256,(_,A,M)=>{const m=Pi(5150);_.fillStyle=x?"#222":"#2d3138",_.fillRect(0,0,A,M);const S=8,C=6,w=M/S,P=A/C;for(let D=0;D<S;D++)for(let L=-1;L<C+1;L++){const z=L*P+D%2*P*.5,F=D*w,V=48+Math.floor(m()*28);x?_.fillStyle=`rgb(${120+m()*100},${120+m()*100},${120+m()*100})`:_.fillStyle=`rgb(${V},${V+3},${V+8})`,_.beginPath(),_.roundRect(z+1.5,F+1.5,P-3,w-1,[2,2,7,7]),_.fill(),x||(_.fillStyle="rgba(210,220,235,0.12)",_.fillRect(z+3,F+3,P-6,2.5),_.fillStyle="rgba(0,0,0,0.28)",_.fillRect(z+2,F+w-5,P-4,4))}}),o=r(!1),l=r(!0),c=Gn(256,256,(x,_,A)=>{const M=Pi(818);x.fillStyle="#8a7038",x.fillRect(0,0,_,A);for(let m=0;m<2600;m++){const S=M()*_,C=M()*A,w=8+M()*20;x.strokeStyle=`rgba(${140+M()*90},${112+M()*70},${40+M()*50},${.25+M()*.4})`,x.lineWidth=.7+M()*1.3,x.beginPath(),x.moveTo(S,C),x.lineTo(S+(M()-.5)*6,C+w),x.stroke()}for(let m=0;m<7;m++)x.fillStyle="rgba(40,28,10,0.3)",x.fillRect(0,m*38+30,_,5)}),h=(x=!1)=>Gn(512,512,(_,A,M)=>{const m=Pi(1093);_.fillStyle=x?"#777":"#596b38",_.fillRect(0,0,A,M);for(let S=0;S<26e3;S++){const C=m()*A,w=m()*M;if(x){const P=80+Math.floor(m()*100);_.fillStyle=`rgb(${P},${P},${P})`,_.fillRect(C,w,1+m()*2,1+m()*3)}else{const P=m(),D=P<.34?`rgba(${70+m()*30},${92+m()*35},${36+m()*22},${.25+m()*.3})`:P<.68?`rgba(${104+m()*35},${118+m()*30},${50+m()*24},${.22+m()*.3})`:P<.88?`rgba(${48+m()*24},${64+m()*26},${28+m()*16},${.23+m()*.28})`:`rgba(${128+m()*34},${112+m()*26},${66+m()*20},${.16+m()*.22})`;_.fillStyle=D,m()<.5?_.fillRect(C,w,1+m()*2,2+m()*5):(_.beginPath(),_.ellipse(C,w,4+m()*16,2+m()*8,m()*3,0,Math.PI*2),_.fill())}}if(!x){for(let S=0;S<3600;S++){const C=m()*A,w=m()*M,P=4+m()*7;_.strokeStyle=`rgba(${100+m()*60},${122+m()*50},${45+m()*32},${.35+m()*.35})`,_.lineWidth=.8,_.beginPath(),_.moveTo(C,w),_.lineTo(C+(m()-.5)*4,w-P),_.stroke()}for(let S=0;S<12;S++){const C=m()*A,w=m()*M,P=20+m()*44,D=_.createRadialGradient(C,w,0,C,w,P);D.addColorStop(0,"rgba(104,84,52,0.35)"),D.addColorStop(1,"rgba(104,84,52,0)"),_.fillStyle=D,_.beginPath(),_.arc(C,w,P,0,Math.PI*2),_.fill()}}}),d=h(!1),u=h(!0),f=Gn(128,128,(x,_,A)=>{x.fillStyle="#d8d2c2",x.fillRect(0,0,_,A);const M=Pi(51);for(let m=0;m<A;m+=2)x.fillStyle=`rgba(0,0,0,${.04+M()*.05})`,x.fillRect(0,m,_,1);for(let m=0;m<_;m+=2)x.fillStyle=`rgba(255,255,255,${.03+M()*.04})`,x.fillRect(m,0,1,A)}),p=Gn(256,384,(x,_,A)=>{x.fillStyle="#ffffff",x.fillRect(0,0,_,A);const M=x.createLinearGradient(0,0,_,0);for(let m=0;m<=10;m++)M.addColorStop(m/10,m%2?"rgba(255,255,255,1)":"rgba(180,180,180,1)");x.fillStyle=M,x.fillRect(0,0,_,A),x.strokeStyle="#f6e3a8",x.lineWidth=14,x.strokeRect(10,10,_-20,A-20),x.strokeStyle="#3a2a12",x.lineWidth=3,x.strokeRect(21,21,_-42,A-42),x.fillStyle="#f6e3a8",x.strokeStyle="#2c1f0d",x.lineWidth=5,x.lineJoin="round",x.beginPath(),x.moveTo(128,74),x.quadraticCurveTo(178,96,168,156),x.lineTo(198,190),x.lineTo(150,196),x.lineTo(176,272),x.lineTo(128,238),x.lineTo(80,272),x.lineTo(106,196),x.lineTo(58,190),x.lineTo(88,156),x.quadraticCurveTo(78,96,128,74),x.closePath(),x.fill(),x.stroke(),x.fillStyle="#b33a2e",x.beginPath(),x.arc(128,138,17,0,Math.PI*2),x.fill(),x.fillStyle="rgba(0,0,0,0.14)",x.fillRect(0,A-44,_,44)}),y=Gn(64,64,(x,_,A)=>{const M=x.createRadialGradient(32,32,0,32,32,32);M.addColorStop(0,"rgba(255,255,255,1)"),M.addColorStop(.35,"rgba(255,255,255,0.62)"),M.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=M,x.fillRect(0,0,_,A)}),g=Gn(128,128,(x,_,A)=>{const M=Pi(7331);for(let S=0;S<26;S++){const C=20+M()*88,w=20+M()*88,P=14+M()*28,D=x.createRadialGradient(C,w,0,C,w,P);D.addColorStop(0,"rgba(255,255,255,0.16)"),D.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=D,x.beginPath(),x.arc(C,w,P,0,Math.PI*2),x.fill()}const m=x.createRadialGradient(64,64,24,64,64,64);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(0,0,0,1)"),x.globalCompositeOperation="destination-out",x.fillStyle=m,x.fillRect(0,0,_,A)}),v=Gn(256,256,(x,_,A)=>{const M=Pi(333),m=x.createRadialGradient(128,128,10,128,128,124);m.addColorStop(0,"rgba(30,24,18,0.85)"),m.addColorStop(.45,"rgba(46,36,26,0.65)"),m.addColorStop(.8,"rgba(70,55,38,0.3)"),m.addColorStop(1,"rgba(70,55,38,0)"),x.fillStyle=m,x.beginPath(),x.ellipse(128,128,126,104,0,0,Math.PI*2),x.fill();for(let S=0;S<90;S++){const C=M()*Math.PI*2,w=30+M()*85;x.fillStyle=`rgba(${40+M()*40},${30+M()*30},${20+M()*20},${.3+M()*.3})`,x.beginPath(),x.ellipse(128+Math.cos(C)*w,128+Math.sin(C)*w*.8,2+M()*6,1+M()*3,M()*3,0,Math.PI*2),x.fill()}}),b=Gn(64,64,(x,_,A)=>{const M=x.createRadialGradient(32,32,0,32,32,32);M.addColorStop(0,"rgba(255,250,230,1)"),M.addColorStop(.25,"rgba(255,210,120,0.9)"),M.addColorStop(.6,"rgba(255,120,40,0.45)"),M.addColorStop(1,"rgba(255,80,10,0)"),x.fillStyle=M,x.fillRect(0,0,_,A)});return ar={stone:jt(e,2,2),stoneBump:jt(t,2,2,!1),stoneFine:jt(e,3,3),stoneTower:jt(e,3,1.4),wood:jt(s,1,1),woodBump:jt(a,1,1,!1),woodLong:jt(s,1,2),roof:jt(o,2,2),roofBump:jt(l,2,2,!1),thatch:jt(c,2,2),ground:jt(d,22,22),groundBump:jt(u,22,22,!1),cloth:jt(f,1,1),bannerCloth:jt(p,1,1),soft:jt(y,1,1),smoke:jt(g,1,1),crater:jt(v,1,1),glow:jt(b,1,1),raw:{stone:e,wood:s,roof:o,thatch:c,ground:d,cloth:f,bannerCloth:p,soft:y,smoke:g,crater:v,glow:b}},ar}function dn(i,e,t){const n=i.clone();return n.wrapS=n.wrapT=Ls,n.repeat.set(e,t),n.needsUpdate=!0,n}function hu(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in a){const d=Bh(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let y=0;y<r[h].length;++y)f.push(r[h][y][u]);const p=Bh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bh(i){let e,t,n,s=-1,a=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new nn(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){const y=h.getComponent(u,p);o.setComponent(u+d,p,y)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const F_=new Float64Array(1);new Int32Array(F_.buffer);const du={baseY:5,frontZ:-28,backZ:-92,halfW:40,wallH:9,wallThick:2.8,wallTopY:14,gateW:5.1,gateH:6.5,gateZ:-28.05,keepZ:-73},J=du;function ln(i=2,e=2,t="#c3bba9",n=.93){const s=en();return new ht({color:t,roughness:n,map:dn(s.stone,i,e),bumpMap:dn(s.stoneBump,i,e),bumpScale:.9})}function Gt(i=1,e=1,t="#b49a75"){const n=en();return new ht({color:t,roughness:.85,map:dn(n.wood,i,e),bumpMap:dn(n.woodBump,i,e),bumpScale:.5})}function zh(i=3,e=3,t="#b7c0cc"){const n=en();return new ht({color:t,roughness:.78,metalness:.08,map:dn(n.roof,i,e),bumpMap:dn(n.roofBump,i,e),bumpScale:.8})}function Di(i,{heraldic:e=!1,side:t=yn}={}){const n=en();return e?new ht({color:i,roughness:.9,map:dn(n.bannerCloth,1,1),side:t,transparent:!1}):new ht({color:i,roughness:.92,map:dn(n.cloth,2,2),side:t})}const Es=new ht({color:"#17130f",roughness:.9}),U_=Gt(1,1,"#4a3524"),Cn=new ht({color:"#4a4d52",roughness:.55,metalness:.75}),yl=new ht({color:"#9ea4ac",roughness:.42,metalness:.82});function ce(i,e,t,n,s,a,r,o,l=0,c=0,h=0,d=!0){const u=new ge(new se(i,e,t),n);return u.position.set(s,a,r),u.rotation.set(l,c,h),u.castShadow=d,u.receiveShadow=!0,o.add(u),u}function rr(i,e,t,n,s,a=2.4,r=3.8,o=6,l=!1){e=typeof e=="string"?null:e,e||={color:"#2e6fb5",secondary:"#e6c36a"};const c=new ge(new be(.07,.09,o,6),Gt(1,2,"#6e5a3d"));c.position.set(t,n+o/2,s),c.castShadow=!0,i.add(c);const h=new ge(new gt(.16,6,5),new ht({color:e.secondary,roughness:.4,metalness:.6}));h.position.set(t,n+o+.08,s),i.add(h);let d;if(l){const u=new hn(a,r,8,4);u.translate(a/2,0,0),d=new ge(u,Di(e.color,{heraldic:!0})),d.position.set(t+.06,n+o-r*.55,s),d.rotation.y=Math.PI/2,d.castShadow=!0}else{const u=new hn(a,r,5,7);u.translate(0,-r/2,0),d=new ge(u,Di(e.color,{heraldic:!0})),d.position.set(t,n+o-.2,s+.08),d.castShadow=!0}return i.add(d),d}function k_(i,e=0,t={}){const n=new Mt;n.name="castle",ln(2.2,2);const s=ln(1.2,.6,"#b9b09c"),a=zh(3,2,"#9aa7b8"),r=zh(2.4,2,"#8793a4");Gt(1.6,1.6,"#a58a67");const o=Gt(1.4,2,"#7a5f43"),l=[],c=[],h=ln(20,16,"#8f897c",1),d=new ge(new hn(76,60),h);d.rotation.x=-Math.PI/2,d.position.set(0,J.baseY+.035,-60),d.receiveShadow=!0,n.add(d);const u=new ge(new hn(10,60),ln(3,16,"#938c7e"));u.rotation.x=-Math.PI/2,u.position.set(0,.04,-20),u.receiveShadow=!0,n.add(u),ce(76,.3,.5,s,0,J.baseY+.15,-30.6,n,0,0,0,!1);const f={},p=[{id:"L1",x0:-40,x1:-23.5},{id:"L2",x0:-23.5,x1:-7.6},{id:"R1",x0:7.6,x1:23.5},{id:"R2",x0:23.5,x1:40}];for(const N of p){const X=N.x1-N.x0,ae=(N.x0+N.x1)/2,fe=new Mt,Z=ln(Math.max(1.5,X/3.4),J.wallH/3.2);ce(X,J.wallH,J.wallThick,Z,ae,J.baseY+J.wallH/2,J.frontZ,fe),ce(X+.1,1.2,J.wallThick+1,s,ae,J.baseY+.6,J.frontZ+.2,fe),ce(X,.45,.7,s,ae,J.wallTopY+.22,J.frontZ+J.wallThick/2-.2,fe),ce(X,.45,.7,s,ae,J.wallTopY+.22,J.frontZ-J.wallThick/2+.2,fe);const pe=Math.max(3,Math.floor(X/2.2)),Le=X/pe;for(let Je=0;Je<pe;Je++)Je%2===0&&(ce(1.15,1.05,.62,s,N.x0+Le*(Je+.5),J.wallTopY+.95,J.frontZ+J.wallThick/2-.2,fe),ce(.55,.5,.6,s,N.x0+Le*(Je+.5),J.wallTopY-.2,J.frontZ+J.wallThick/2+.2,fe)),Je%2===1&&ce(1.15,.85,.55,s,N.x0+Le*(Je+.5),J.wallTopY+.85,J.frontZ-J.wallThick/2+.2,fe);for(let Je=0;Je<Math.max(1,Math.floor(X/5));Je++)ce(.24,1.5,.2,Es,N.x0+(Je+.5)*(X/Math.max(1,Math.floor(X/5))),J.baseY+5.2,J.frontZ+J.wallThick/2+.02,fe,0,0,0,!1);n.add(fe);const Ge=new Mt;Ge.visible=!1;const ue=bi(311+N.id.charCodeAt(1)*7+N.id.charCodeAt(0));for(let Je=0;Je<26;Je++){const We=1.2+ue()*2.6,it=.8+ue()*1.5,dt=1+ue()*2.2,ne=ce(We,it,dt,s,ae+(ue()-.5)*X*.95,J.baseY+it*.4+ue()*2.4,J.frontZ+(ue()-.5)*4.5,Ge,ue()*2,ue()*3,ue()*2);ne.castShadow=!0}const qe=new ge(new hn(X*1.05,8),new ha({map:en().raw.crater?new Yl(en().raw.crater):null,transparent:!0,opacity:.85,depthWrite:!1,color:"#7d7466"}));qe.rotation.x=-Math.PI/2,qe.position.set(ae,J.baseY+.08,J.frontZ+1.5),Ge.add(qe),n.add(Ge),f[N.id]={id:N.id,group:fe,rubble:Ge,x0:N.x0,x1:N.x1,cx:ae,w:X,z:J.frontZ,hp:300,maxHp:300,breached:!1,topY:J.wallTopY}}const y=[{x:-40,z:-60,w:64,rot:!0},{x:J.halfW,z:-60,w:64,rot:!0},{x:0,z:J.backZ,w:80,rot:!1}];for(const N of y){const X=new Mt,ae=ln(4,3);if(N.rot){ce(J.wallThick,J.wallH,N.w,ae,N.x,J.baseY+J.wallH/2,N.z,X),ce(.7,1,N.w,s,N.x+(N.x<0?-2.8/2+.2:J.wallThick/2-.2),J.wallTopY+.5,N.z,X);for(let fe=-6;fe<=6;fe+=2)ce(.62,1,1.15,s,N.x+(N.x<0?-2.8/2+.2:J.wallThick/2-.2),J.wallTopY+1.15,N.z+fe*4.8,X)}else{ce(N.w,J.wallH,J.wallThick,ae,N.x,J.baseY+J.wallH/2,N.z,X);for(let fe=-8;fe<=8;fe+=2)ce(1.15,1,.62,s,fe*4.7,J.wallTopY+.5,N.z+J.wallThick/2-.2,X)}n.add(X)}const g=(N,X,ae,fe,{roof:Z=!1,roofH:pe=5.2,flag:Le=!1,flagHorizontal:Ge=!1,merlons:ue=9,damage:qe=0}={})=>{const Je=new Mt,We=fe-J.baseY,it=new ge(new be(ae*.95,ae*1.06,We,14),ln(Math.max(2,ae*.85),We/3.2));it.position.set(N,J.baseY+We/2,X),it.castShadow=!0,it.receiveShadow=!0,Je.add(it);const dt=new ge(new be(ae*1.03,ae*1.03,.4,14),s);dt.position.set(N,J.baseY+We*.42,X),Je.add(dt);const ne=new ge(new be(ae*1.1,ae,1.25,14),s);ne.position.set(N,fe-.35,X),ne.castShadow=!0,Je.add(ne);for(const de of[-.52,0,.52])for(const he of[.36,.68])ce(.24,1.35,.2,Es,N+Math.sin(de)*ae*1,J.baseY+We*he,X+Math.cos(de)*ae*.98,Je,0,de,0,!1);if(Z){const de=new _t(ae*1.28,pe,14),he=new ge(de,a);he.position.set(N,fe+pe/2+.15,X),he.castShadow=!0,Je.add(he);const Fe=new ge(new be(ae*1.3,ae*1.34,.35,14),s);Fe.position.set(N,fe+.25,X),Je.add(Fe);const Me=new ge(new _t(.14,1.5,6),yl);Me.position.set(N,fe+pe+.85,X),Je.add(Me)}else for(let de=0;de<ue;de++){const he=de/ue*Math.PI*2;de%2===0&&ce(1,.95,.6,s,N+Math.sin(he)*(ae*1),fe+.55,X+Math.cos(he)*(ae*1),Je,0,he,0)}if(n.add(Je),Le){const de=rr(Je,i,N,fe+(Z?pe+.4:1.4),X,2.3,3.8,5.5,Ge);l.push(de)}return Je};g(-40,J.frontZ,4.4,21.5,{roof:!1}),g(J.halfW,J.frontZ,4.4,21.5,{roof:!1}),g(-40,-60,4.1,21,{roof:!0,roofH:5.4,flag:!0}),g(J.halfW,-60,4.1,21,{roof:!0,roofH:5.4,flag:!0}),g(-40,J.backZ,4.6,22,{roof:!0,roofH:5.8,flag:!0,flagHorizontal:!0}),g(J.halfW,J.backZ,4.6,22,{roof:!0,roofH:5.8,flag:!0,flagHorizontal:!0});const v=new Mt;n.add(v);const b=J.baseY,x=J.wallTopY+2.6,_=ln(2.2,3),A=J.gateW/2+.15,M=5-A;for(const N of[-1,1])ce(M,11.4,4.4,_,N*(A+M/2),b+5.7,J.frontZ,v),ce(M+.3,1.25,5,s,N*(A+M/2),b+.62,J.frontZ+.05,v);ce(10,x-(b+J.gateH),4.4,_,0,(x+b+J.gateH)/2,J.frontZ,v);for(let N=0;N<=8;N++){const X=Math.PI*(N/8),ae=J.gateW/2+.3,fe=Math.cos(X)*ae,Z=b+J.gateH-.5+Math.sin(X)*.75;ce(.62,.58,.35,s,fe,Z+.15,J.frontZ+2.24,v,0,0,X-Math.PI/2,!1)}ce(10,.4,.7,s,0,x+.2,J.frontZ+1.95,v);for(let N=0;N<5;N++)ce(1.15,1.15,.65,s,-3.8+N*1.9,x+.95,J.frontZ+1.95,v),ce(.6,.5,.75,s,-3.8+N*1.9,x-.15,J.frontZ+2.45,v);for(let N=0;N<4;N++)ce(.6,.45,.8,s,-2.85+N*1.9,x-.35,J.frontZ+2.55,v);for(let N=0;N<4;N++)ce(.42,.26,.2,Es,-3.8+N*1.9,x-.15,J.frontZ+2.86,v,0,0,0,!1);for(const N of[-1,1])g(N*7.3,J.frontZ+.2,4.15,22.2,{roof:!0,roofH:6.3,flag:!0,flagHorizontal:!1});const m=rr(v,i,0,b+J.gateH+1,J.frontZ+2.32,2.2,4.2,5.2,!1);l.push(m);const S=new Mt;S.position.set(0,b,J.gateZ),v.add(S);const C=Gt(1.4,2.4,"#8f6b47"),w=[];for(const N of[-1,1]){const X=new Mt;X.position.x=N*(J.gateW/2),S.add(X),ce(J.gateW/2-.03,J.gateH,.28,C,-N*(J.gateW/4),J.gateH/2,0,X);for(const ae of[1.1,2.7,4.3,5.7]){ce(J.gateW/2-.08,.2,.08,Cn,-N*(J.gateW/4),ae,.17,X,0,0,0,!1);for(let fe=0;fe<4;fe++){const Z=new ge(new gt(.075,5,4),yl);Z.position.set(-N*(.3+fe*.55),ae,.23),X.add(Z)}}ce(.5,.5,.12,Cn,-N*(J.gateW-.65),3.1,.24,X,0,0,0,!1),w.push(X)}for(let N=0;N<5;N++)ce(.1,J.gateH-.2,.1,Cn,-5.1/2+.35+N*((J.gateW-.7)/4),J.gateH/2+.3,.32,S,0,0,0,!1);for(let N=0;N<3;N++)ce(J.gateW-.4,.1,.1,Cn,0,1.2+N*1.9,.33,S,0,0,0,!1);const P=new Mt;P.visible=!1,v.add(P);const D=bi(717);for(let N=0;N<14;N++)ce(2+D()*1.3,.2,.5+D()*.3,o,(D()-.5)*5.5,.1+D()*.18,J.frontZ+.6+D()*3,P,(D()-.5)*.3,D()*3,(D()-.5)*.2);for(let N=0;N<8;N++)ce(.2,.2,2.6+D()*2,Cn,(D()-.5)*4.2,.2,J.frontZ+.8+D()*2.4,P,0,D()*3,0);for(const N of[-1,1]){const X=new ge(new be(.35,.2,.5,8),Cn);X.position.set(N*3.3,b+5,J.frontZ+2.6),v.add(X),c.push(new U(N*3.3,b+5.4,J.frontZ+2.6))}for(const N of[-1,1])ce(.16,.16,10,Cn,N*3.1,J.baseY+4.55,-21.6,v,.45,0,0,!1).castShadow=!1;if(e%2===0||t.tiers===2){const N=ln(2,1.6);for(const X of[-1,1]){const ae=X*17,fe=22;ce(fe,4.8,2,N,ae,J.baseY+2.4,-56.5,n);for(let Z=0;Z<8;Z++)Z%2===0&&ce(1.1,.85,.55,s,ae-fe/2+1.4+Z*2.7,J.baseY+5.2,-55.75,n);ce(.8,.35,.65,s,ae,J.baseY+4.95,-55.75,n)}g(-6,-56.5,2.5,12.8,{roof:!1}),g(6,-56.5,2.5,12.8,{roof:!1}),ce(9,1.8,2.2,N,0,J.baseY+6,-56.5,n)}const L=new Mt;n.add(L);const z=ln(5,5),F=18.5;ce(22,F,18,z,0,J.baseY+F/2,J.keepZ,L),ce(23.6,2.2,19.6,s,0,J.baseY+1.1,J.keepZ,L),ce(23.6,.8,19.6,s,0,J.baseY+F+.4,J.keepZ,L);for(let N=0;N<9;N++){for(const X of[-1,1])N%2===0&&ce(1.25,1.2,.6,s,-10.4+N*2.6,J.baseY+F+1.3,J.keepZ+X*9.35,L);if(N%2===0)for(const X of[-1,1])ce(.6,1.2,1.25,s,X*11.5,J.baseY+F+1.3,J.keepZ-7.3+N*1.82,L)}const V=new ge(new _t(1,1,4),r);V.scale.set(17.4,10.5,14.6),V.rotation.y=Math.PI/4,V.position.set(0,J.baseY+F+5.9,J.keepZ),V.castShadow=!0,L.add(V);for(const N of[-1,1])for(const X of[-1,1]){const ae=N*11.2,fe=J.keepZ+X*9.1,Z=new ge(new be(2.35,2.55,F+6,12),ln(2.2,6.5));Z.position.set(ae,J.baseY+(F+6)/2,fe),Z.castShadow=!0,L.add(Z);const pe=new ge(new _t(3.15,4.4,12),a);pe.position.set(ae,J.baseY+F+8.2,fe),pe.castShadow=!0,L.add(pe);const Le=new ge(new gt(.22,6,5),new ht({color:i.secondary,metalness:.6,roughness:.35}));Le.position.set(ae,J.baseY+F+10.5,fe),L.add(Le)}const H=new ge(new be(3.3,3.7,12,12),ln(3,4.5));H.position.set(0,J.baseY+F+10,J.keepZ-1.2),H.castShadow=!0,L.add(H);const ee=new ge(new _t(4.4,7,12),a);ee.position.set(0,J.baseY+F+19.5,J.keepZ-1.2),ee.castShadow=!0,L.add(ee);const Y=rr(L,i,0,J.baseY+F+22.2,J.keepZ-1.2,4,7.2,11.5,!0);l.push(Y),ce(3.6,4.8,.5,o,0,J.baseY+2.4,J.keepZ+9.05,L),ce(4.2,.45,.55,s,0,J.baseY+4.95,J.keepZ+9.25,L);for(let N=-1;N<=1;N++)for(const X of[.42,.64,.82])ce(.55,2,.3,Es,N*5.2+0,J.baseY+F*X,J.keepZ+9.06,L,0,0,0,!1).receiveShadow=!1;for(const N of[-7.4,7.4])for(const X of[.5,.74])ce(.55,2,.3,Es,N,J.baseY+F*X,J.keepZ+9.06,L,0,0,0,!1);for(const N of[-5.4,5.4]){const X=rr(L,i,N,J.baseY+F-1.2,J.keepZ+9.2,2.2,5,2.8,!1);l.push(X)}for(const[N,X,ae]of[[-25,-45,.12],[25,-44,-.15],[-28,-78,Math.PI/2],[27,-77,-Math.PI/2]]){const fe=uu({x:N,z:X,w:7,d:11,wallH:4.2,roofH:3,baseY:J.baseY+.05,rot:ae,roofColor:"#8b95a4",walls:"stone"});n.add(fe)}return n.userData={sections:f,gatehouse:v,gateGroup:S,doors:w,gateDebris:P,gateHP:330,gateMaxHp:330,gateBroken:!1,keep:L,banners:l,fires:c,defenders:[]},n}function uu({x:i=0,z:e=0,w:t=7,d:n=9,wallH:s=4.6,roofH:a=3.2,baseY:r=0,rot:o=0,roofColor:l="#9c7a55",walls:c="timber"}){const h=new Mt;h.position.set(i,r,e),h.rotation.y=o;const d=c==="stone"?ln(2,1.6,"#b3ab99"):new ht({color:"#c3b69b",roughness:.95,map:dn(en().clay||en().cloth,3,3)}),u=new ht({color:"#c9bda2",roughness:.96}),f=Gt(1,1,"#6d563d");if(ce(t,s,n,c==="stone"?d:u,0,s/2,0,h),ce(t+.5,.75,n+.5,ln(2,.5,"#8e8778"),0,.36,0,h),c!=="stone"){for(const v of[-1,1])for(const b of[-1,1])ce(.28,s,.28,f,v*(t/2-.05),s/2,b*(n/2-.05),h);for(const v of[s*.5,s-.15])ce(t+.1,.2,.22,f,0,v,n/2+.02,h),ce(t+.1,.2,.22,f,0,v,-n/2-.02,h);for(const v of[-1,1])for(const b of[-.25,.25])ce(.2,s,.22,f,v*(t/2+.02),s/2,b*n,h)}const p=Math.hypot(t/2+.55,a),y=Math.atan2(a,t/2+.55),g=new ht({color:l,roughness:.86,map:dn(en().thatch,3,2.2),bumpMap:dn(en().thatch,3,2.2),bumpScale:.6});for(const v of[-1,1])ce(p,.26,n+1.2,g,v*(t/4+.14),s+a/2,0,h,0,0,v*-y);for(const v of[-1,1]){const b=new Ql;b.moveTo(-t/2,0),b.lineTo(t/2,0),b.lineTo(0,a),b.closePath();const x=new Ta(b,{depth:.2,bevelEnabled:!1});x.translate(0,0,-.1);const _=new ge(x,c==="stone"?d:u);_.position.set(0,s,v*(n/2)),_.castShadow=!0,h.add(_),c!=="stone"&&ce(.18,a*.95,.26,f,0,s+a*.48,v*(n/2+.05),h)}ce(.28,.26,n+1.4,f,0,s+a+.12,0,h),ce(1.25,2.25,.14,U_,0,1.15,n/2+.06,h),ce(1.5,.22,.3,f,0,2.35,n/2+.1,h);for(const v of[-1,1])ce(.95,.95,.12,Es,v*t*.3,2.7,n/2+.07,h,0,0,0,!1),ce(.12,1.1,.16,f,v*t*.3,2.7,n/2+.1,h),ce(1.1,.12,.16,f,v*t*.3,2.7,n/2+.1,h);return ce(.85,a+2,.85,ln(.8,1.2,"#8d877a"),t*.26,s+a*.6+.7,-n*.2,h),h}function Gh(i,e){const t=new Mt,n=Gt(1.5,2.2,"#8b6d49"),s=Gt(1.2,2,"#5f4a33");if(en(),i==="trebuchet"){for(const f of[-1.7,1.7]){ce(.42,.42,9.5,n,f,.55,0,t);for(const p of[-3.6,3.6]){const y=new ge(new be(.8,.8,.34,12),s);y.rotation.z=Math.PI/2,y.position.set(f,.8,p),y.castShadow=!0,t.add(y)}}for(const f of[-4,0,4])ce(3.9,.4,.42,n,0,.55,f,t);for(const f of[-1.5,1.5])ce(.34,6.4,.34,n,f,3.2,-.3,t,.28,0,0),ce(.34,6.4,.34,n,f,3.2,.9,t,-.32,0,0);ce(3.5,.36,.42,s,0,5.55,.3,t);const a=new Mt;a.position.set(0,5.5,.3),a.rotation.x=2.1,t.add(a);const r=new ge(new se(.34,9.6,.4),n);r.position.y=2.4,r.castShadow=!0,a.add(r);const o=new ge(new se(.4,2,.45),s);o.position.y=-1.6,a.add(o);const l=new ge(new se(2,2.1,2),s);l.position.y=-2.6,l.castShadow=!0,a.add(l);for(const f of[-.7,0,.7]){const p=new ge(new se(.1,2.2,2.12),Cn);p.position.set(f,-2.6,0),a.add(p)}const c=new ge(new be(.035,.035,2.8,5),new ht({color:"#c9b48a",roughness:.9}));c.position.set(0,8.3,0),a.add(c);const h=new ge(new gt(1,8,6),new ht({color:"#3a3128",roughness:.9}));h.position.set(0,9.7,0),h.scale.set(1,.55,1),a.add(h);const d=new ge(new be(.26,.26,3.9,8),Cn);d.rotation.z=Math.PI/2,d.position.set(0,5.5,.3),t.add(d);const u=new ge(new be(.45,.45,3.2,10),s);return u.rotation.z=Math.PI/2,u.position.set(0,1.15,3.9),u.castShadow=!0,t.add(u),t.userData={arm:a,armBeam:r,rope:c,pouch:h,kind:i},t}if(i==="ram"){for(const c of[-1.25,1.25])for(const h of[-2.3,2.3]){const d=new ge(new be(.62,.62,.36,12),s);d.rotation.z=Math.PI/2,d.position.set(c,.62,h),d.castShadow=!0,t.add(d),ce(.28,2.9,.28,n,c,2,h,t)}ce(2.9,.3,5.3,n,0,3.45,0,t);for(const c of[-1.25,1.25]){ce(.22,.24,5.3,n,c,5.15,0,t);const h=ce(2.05,.22,5.8,Gt(1.4,2.2,"#6f5740"),c*.72,5.25,0,t,0,0,c*-.62);h.castShadow=!0}for(const c of[-1.25,1.25])ce(.07,2.4,5.6,new ht({color:"#6f6659",roughness:.95}),c*1.5,4.25,0,t,0,0,c*-.12,!1);ce(1.7,.07,5.6,new ht({color:"#6f6659",roughness:.95}),0,6.2,0,t,0,0,0,!1);const a=new Mt;a.position.set(0,2.25,0),t.add(a);const r=new ge(new be(.38,.42,7.6,10),Gt(1.2,3,"#6e553b"));r.rotation.x=Math.PI/2,r.position.z=-1,r.castShadow=!0,a.add(r);const o=new ge(new be(.46,.38,1.1,10),Cn);o.rotation.x=Math.PI/2,o.position.z=-4.9,a.add(o);const l=new ge(new _t(.46,.5,10),Cn);l.rotation.x=-Math.PI/2,l.position.z=-5.65,a.add(l);for(const c of[-3.5,-1,1.5,3.4]){const h=new ge(new Nn(.4,.055,5,10),Cn);h.position.z=c,a.add(h)}for(const c of[-3,2.5])for(const h of[-.5,.5]){const d=new ge(new be(.035,.035,2.3,5),new ht({color:"#c2ad82",roughness:.95}));d.position.set(h,3.1,c),d.rotation.z=h*.15,t.add(d)}return t.userData={log:a,kind:i},t}if(i==="tower"){for(const c of[-4.2/2,4.2/2])for(const h of[-4.2/2,4.2/2])ce(.32,12.6,.32,n,c,12.6/2+.7,h,t,c*.015,0,0);for(const c of[-4.2/2,4.2/2])for(const h of[.8,4.2,7.8,11.4])ce(.24,.24,4.2,s,c,h,0,t);for(const c of[-4.2/2,4.2/2])for(const h of[.8,4.2,7.8,11.4])ce(4.2,.24,.24,s,0,h,c,t);for(const c of[-4.2/2,4.2/2])ce(.2,5.2,.2,n,c,2.5,-4.2/2+.1,t,0,0,c*.62),ce(.2,5.2,.2,n,c,6,-4.2/2+.1,t,0,0,-c*.62),ce(.14,3.2,4.2-.3,Gt(1,2,"#7a5d40"),c,9.6,0,t),ce(.14,3.4,4.2-.3,Gt(1,2,"#6d533a"),c,2.6,0,t);ce(4.2-.3,2.8,.14,Gt(1.2,2,"#77593c"),0,9.5,4.2/2,t);for(const c of[-4.2/2,4.2/2])ce(.14,2.9,4.2,Gt(1,2,"#77593c"),c,9.55,0,t,0,0,0,!0);for(const c of[-1,1])ce(2.85,.2,4.2+.8,Gt(1.5,2,"#5e4832"),c*1.02,12.6+1.9,0,t,0,0,c*-.58).castShadow=!0;for(const c of[-4.2/2-.1,4.2/2+.1])for(const h of[-1.5,1.5]){const d=new ge(new be(.66,.66,.34,12),s);d.rotation.z=Math.PI/2,d.position.set(c,.66,h),d.castShadow=!0,t.add(d)}const l=new Mt;l.position.set(0,12.2,-4.2/2-.1),t.add(l),ce(2.8,.22,5.2,Gt(1.2,2.2,"#8a6a48"),0,0,-2.6,l);for(const c of[-1.3,1.3])ce(.2,.35,5.2,s,c,.15,-2.6,l);for(const c of[-1.2,-2.6,-4]){const h=new ge(new be(.04,.04,3.4,4),Cn);h.position.set(0,1.2,c),h.rotation.x=.6,l.add(h)}return t.userData={bridge:l,kind:i,H:12.6},t}if(i==="catapult"){for(const r of[-1.1,1.1]){ce(.3,.3,4,n,r,.55,0,t);for(const o of[-1.5,1.5]){const l=new ge(new be(.55,.55,.26,10),s);l.rotation.z=Math.PI/2,l.position.set(r,.57,o),t.add(l)}ce(.26,3.1,.26,n,r,1.9,0,t,.1,0,0)}ce(2.6,.28,.3,s,0,3.35,0,t);const a=new Mt;return a.position.set(0,3.3,0),a.rotation.x=1.55,t.add(a),ce(.24,4.3,.24,n,0,1.6,0,a),ce(1.1,.5,.7,s,0,3.7,0,a),t.userData={arm:a,kind:i},t}if(i==="ballista"){ce(.36,.5,4.2,n,0,1.25,0,t),ce(.45,1.5,.45,s,0,.75,0,t);for(const a of[-1,1]){ce(.28,.28,3,n,a*.55,1.55,-2,t,0,a*-.32,0),ce(.2,.2,2.4,s,a*1.25,1.55,-3.4,t,0,a*.55,0);for(const r of[-1.2,1.2]){const o=new ge(new be(.45,.45,.22,10),s);o.rotation.z=Math.PI/2,o.position.set(a*.65,.46,r),t.add(o)}}return ce(.04,.04,2.8,new ht({color:"#d4c49e"}),0,1.55,-2.2,t),t.userData={kind:i},t}return t}function vo(i,e){const t=new Mt;t.name="camp";const n=i.color,s=i.secondary,a=bi(2281),r=Di("#d9c9a6"),o=Di(n),l=Gt(1.2,1.8,"#7a5d3e"),c=[];for(let g=0;g<20;g++){const b=(g%2===0?-1:1)*(14+g%5*11+a()*4),x=64+Math.floor(g/5)*8.5+(a()-.5)*4;if(Math.abs(b)<9&&x<80)continue;const _=2.2+a()*.9,A=new ge(new _t(_,_*1.25,4),g%4===0?o:r);A.rotation.y=Math.PI/4+(a()-.5)*.3,A.position.set(b,_*.62,x),A.castShadow=!0,A.receiveShadow=!0,t.add(A);const M=new ge(new be(.045,.045,_*1.9,5),yl);if(M.position.set(b,_*.95,x),t.add(M),g%5===0){const m=new ge(new hn(.72,.45),Di(n,{heraldic:!0}));m.position.set(b+.38,_*1.55,x),t.add(m)}}const h=new Mt;h.position.set(-10,0,86),t.add(h);const d=new ge(new _t(5.2,5.2,8),o);d.position.y=2.6,d.castShadow=!0,h.add(d);const u=new ge(new be(1,5.25,1.3,8),Di(s));u.position.y=4.8,h.add(u);const f=new ge(new be(.07,.07,6.5,6),l);f.position.y=4.4,h.add(f);const p=[];for(const[g,v]of[[-10,80.8],[10,78],[-26,58],[26,58],[-36,68],[36,68]]){const b=new ge(new be(.07,.1,7.5,6),l);b.position.set(g,3.75,v),b.castShadow=!0,t.add(b);const x=new hn(2,3.6,4,6);x.translate(1,1.8,0);const _=new ge(x,Di(n,{heraldic:!0}));_.position.set(g+.05,3.7,v),_.castShadow=!0,t.add(_),p.push(_)}const y=[[-18,74],[18,74],[-2,90],[30,84],[-34,82]];for(const[g,v]of y){for(let x=0;x<3;x++){const _=new ge(new be(.12,.14,1.3,6),l);_.rotation.z=Math.PI/2,_.rotation.y=x*Math.PI/3,_.position.set(g,.14,v),t.add(_)}const b=new ge(new Nn(.6,.13,5,10),ln(.5,.5,"#8a857c"));b.rotation.x=Math.PI/2,b.position.set(g,.12,v),t.add(b),c.push(new U(g,.45,v))}for(const g of[-1,1])for(let v=0;v<9;v++){const b=g*(52+a()*5),x=58+v*5.2,_=new ge(new be(.16,.22,3.2,5),l);_.position.set(b,1.5,x),_.rotation.z=g*.16,_.castShadow=!0,t.add(_)}for(const[g,v,b]of[[17,86,.4],[-28,90,-.2]]){const x=new Mt;x.position.set(g,0,v),x.rotation.y=b,t.add(x),ce(2.4,.45,4.2,Gt(1.2,2,"#7f6344"),0,1.15,0,x);for(const _ of[-1.2,1.2])for(const A of[-1.3,1.3]){const M=new ge(new be(.68,.68,.22,12),Gt(1,1,"#5d452e"));M.rotation.z=Math.PI/2,M.position.set(_,.68,A),x.add(M)}for(const _ of[-1,1])ce(.18,1.1,3.9,Gt(1,1,"#6d5338"),_,1.8,0,x);for(let _=0;_<4;_++){const A=new ge(new gt(.45,6,5),Di("#c2ae86"));A.scale.set(1,.75,1),A.position.set(-.6+_%2*1.2,1.7,-1.2+Math.floor(_/2)*1.2),x.add(A)}}return t.userData={banners:p,firePoints:c},e.add(t),t}function O_(i,e){const t=new Mt;t.name="village";const n=[{x:-74,z:14,rot:.5,w:7,d:10,roofColor:"#9b7a54"},{x:-86,z:2,rot:1.4,w:6,d:8,roofColor:"#8a6a4a"},{x:-80,z:32,rot:-.5,w:8,d:11,roofColor:"#a3835c"},{x:74,z:18,rot:-.6,w:7,d:9,roofColor:"#8e6d4b"},{x:88,z:30,rot:.3,w:8,d:11,roofColor:"#9b7a55"},{x:84,z:4,rot:-1.3,w:6,d:9,roofColor:"#a0805b"},{x:62,z:42,rot:.2,w:5.5,d:8,roofColor:"#8f7656"}];for(const c of n)t.add(uu({...c,baseY:.02}));const s=document.createElement("canvas");s.width=256,s.height=256;const a=s.getContext("2d");a.fillStyle="#a78a46",a.fillRect(0,0,256,256);for(let c=0;c<900;c++){a.strokeStyle=`rgba(${170+Math.random()*60},${140+Math.random()*40},${50+Math.random()*30},0.55)`,a.lineWidth=1.5;const h=Math.random()*256,d=Math.random()*256;a.beginPath(),a.moveTo(h,d),a.lineTo(h+(Math.random()-.5)*5,d-8-Math.random()*8),a.stroke()}const r=new Yl(s);r.wrapS=r.wrapT=Ls,r.repeat.set(4,4),r.colorSpace=vn;const o=new ht({map:r,roughness:1,color:e==="winter"?"#c7c1ad":"#d7bf82"});for(const[c,h,d,u,f]of[[-98,50,26,20,.25],[92,46,24,18,-.2],[-98,-12,20,16,-.15]]){const p=new ge(new hn(d,u),o);p.rotation.x=-Math.PI/2,p.rotation.z=f,p.position.set(c,.06,h),p.receiveShadow=!0,t.add(p)}const l=Gt(1,1,"#6f573c");for(const[c,h,d,u]of[[-64,26,14,.2],[64,10,12,-.3],[78,40,10,1.2]]){for(let f=0;f<d/2;f++){const p=c+Math.cos(u)*f*2,y=h+Math.sin(u)*f*2;ce(.14,1.25,.14,l,p,.62,y,t)}ce(d,.12,.1,l,c+Math.cos(u)*d/2,.9,h+Math.sin(u)*d/2,t,0,-u,0)}for(const[c,h]of[[-66,0],[70,30],[60,8]]){const d=new ge(new _t(1.7,2.4,9),new ht({color:"#c2a256",roughness:1,map:dn(en().thatch,2,1)}));d.position.set(c,1.2,h),d.castShadow=!0,t.add(d)}return i.add(t),t}function B_(i,e="summer",t=150){const s=new hn(400,400,t,t);s.rotateX(-Math.PI/2);const a=s.attributes.position,r=new Float32Array(a.count*3),o=new ke,l=(u,f)=>(Math.sin(u*.055+1.3)*Math.cos(f*.047-.4)+Math.sin(u*.021-f*.03)*.7+Math.sin(u*.13+f*.11)*.22)/1.92;for(let u=0;u<a.count;u++){const f=a.getX(u),p=a.getZ(u),y=i(f,p);a.setY(u,y);const g=l(f,p);e==="winter"?o.setRGB(.78+g*.12,.82+g*.11,.86+g*.08):e==="autumn"?o.setRGB(.62+g*.16,.58+g*.12,.36+g*.06):e==="summer"?o.setRGB(.7+g*.16,.76+g*.14,.48+g*.1):o.setRGB(.64+g*.14,.78+g*.14,.46+g*.1);const v=Math.max(0,1-Math.abs(f)/46)*Math.max(0,1-Math.abs(p-34)/42);if(v>.05){const x=Math.min(.55,v*.75);o.lerp(new ke(.46,.39,.28),x)}const b=Math.max(0,1-Math.hypot(f/58,(p-74)/26));b>.1&&o.lerp(new ke(.5,.42,.3),Math.min(.6,b*.7)),r[u*3]=o.r,r[u*3+1]=o.g,r[u*3+2]=o.b}s.setAttribute("color",new nn(r,3)),s.computeVertexNormals();const c=en(),h=new ht({map:dn(c.ground,32,32),bumpMap:dn(c.groundBump,32,32),bumpScale:.75,vertexColors:!0,roughness:1,metalness:0,color:e==="winter"?"#f2f5f8":"#ffffff"}),d=new ge(s,h);return d.receiveShadow=!0,d.name="terrain",d}function z_(i,e,t="summer",n=1){const s=bi(6611);en();const a=new ht({color:"#4a3523",roughness:1}),r=new ht({color:"#ffffff",roughness:.95,flatShading:!0,vertexColors:!1});new _t(1,1,7);const o=new jl(1,1),l=new be(.18,.3,1,6),c=Math.round(230*n),h=[],d=[];let u=0;for(;h.length+d.length<c&&u++<c*12;){const w=(s()-.5)*370,P=-170+s()*310;if(Math.abs(w)<62&&P>-112&&P<104||Math.abs(w)<10&&P>-100&&P<120||Math.abs(w)<105&&P<-100&&P>-150||Math.hypot(w,P-86)<62||w<-58&&w>-108&&P>-24&&P<58||w>56&&w<110&&P>-8&&P<54)continue;const D=e(w,P);if(D<-2)continue;const L=.8+s()*1.15,z={x:w,y:D,z:P,s:L,rot:s()*6.28,tint:s()};s()<.62?h.push(z):d.push(z)}const f=new fn,p=new Yi(l,a,h.length+d.length+4),y=new Yi(new _t(2.3,7.4,7),r,h.length*3),g=new Yi(o,r,d.length+1);let v=0,b=0,x=0;const _=new ke,A=w=>(t==="winter"?_.setRGB(.68+w*.12,.76+w*.12,.82+w*.1):t==="autumn"?_.setRGB(.45+w*.4,.32+w*.2,.13+w*.08):t==="spring"?_.setRGB(.25+w*.16,.43+w*.16,.19+w*.08):_.setRGB(.17+w*.14,.34+w*.14,.15+w*.07),_);for(const w of h){f.position.set(w.x,w.y+2.6*w.s,w.z),f.rotation.set(0,w.rot,0),f.scale.set(w.s,w.s*1,w.s),f.updateMatrix(),p.setMatrixAt(v++,f.matrix);const P=A(w.tint);for(let D=0;D<3;D++)f.position.set(w.x,w.y+(3.3+D*2.35)*w.s,w.z),f.rotation.set(0,w.rot+D*.7,0),f.scale.set(w.s*(1-D*.22),w.s*(.95-D*.1),w.s*(1-D*.22)),f.updateMatrix(),y.setMatrixAt(b,f.matrix),y.setColorAt(b,P),b++}for(const w of d){f.position.set(w.x,w.y+3.4*w.s,w.z),f.rotation.set(0,w.rot,0),f.scale.set(1.25*w.s,1.15*w.s,1.25*w.s),f.updateMatrix(),p.setMatrixAt(v++,f.matrix);const P=A(w.tint);P.multiplyScalar(1.12);for(let D=0;D<3;D++)f.position.set(w.x+Math.cos(D*2.1+w.rot)*1.3*w.s,w.y+(4.6+(D===1?1.2:0))*w.s,w.z+Math.sin(D*2.1+w.rot)*1.3*w.s),f.rotation.set(w.rot+D,w.rot*2,0),f.scale.set((1.9-D*.25)*w.s,(1.7-D*.2)*w.s,(1.9-D*.25)*w.s),f.updateMatrix(),g.setMatrixAt(x,f.matrix),g.setColorAt(x,P),x++}p.count=v,y.count=b,g.count=x;for(const w of[p,y,g])w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1,i.add(w),w.instanceColor&&(w.instanceColor.needsUpdate=!0),w.instanceMatrix.needsUpdate=!0;const M=new Zl(1,0),m=new ht({color:"#77736b",roughness:.96,flatShading:!0}),S=new Yi(M,m,42),C=bi(551);for(let w=0;w<42;w++){let P=(C()-.5)*260,D=-130+C()*230;Math.abs(P)<55&&D>-100&&D<100&&(P=Math.sign(P||1)*(58+C()*60));const L=e(P,D),z=.4+C()*1.5;f.position.set(P,L+z*.25,D),f.rotation.set(C()*3,C()*3,C()*3),f.scale.set(z*1.4,z*.8,z),f.updateMatrix(),S.setMatrixAt(w,f.matrix)}return S.castShadow=!0,S.receiveShadow=!0,i.add(S),{pines:y,broad:g,trunks:p,rocks:S}}function G_(i){const e=new Mt;e.name="mountains";const t=new ht({color:"#5d6670",roughness:1,flatShading:!0}),n=new ht({color:"#eef2f7",roughness:.9,flatShading:!0}),s=[[-250,-310,150,135],[-150,-360,205,170],[-40,-390,165,150],[70,-400,230,185],[200,-350,180,155],[300,-300,150,140],[-340,-250,170,145],[350,-150,140,140],[-300,-130,125,120],[290,-40,120,130]];for(const[a,r,o,l]of s){const c=new _t(l,o,7,3),h=c.attributes.position;for(let p=0;p<h.count;p++){const y=h.getX(p),g=h.getY(p),v=h.getZ(p),b=Math.sin(y*.07+v*.11)*.08+Math.cos(g*.09)*.04;h.setX(p,y*(1+b)),h.setZ(p,v*(1+b*1.2))}c.computeVertexNormals();const d=new ge(c,t);d.position.set(a,o/2-8,r),e.add(d);const u=new _t(l*.34,o*.34,7,1),f=new ge(u,n);f.position.set(a,o-8-o*.17+.4,r),e.add(f)}return i.add(e),e}function H_(i,e){const t=new _t(.16,.62,4);t.translate(0,.31,0);const n=new ht({color:"#687d3e",roughness:1}),s=bi(9931),a=900,r=new Yi(t,n,a),o=new fn,l=new ke;let c=0;for(let h=0;h<a;h++){const d=(s()-.5)*180,u=-14+s()*120;if(Math.abs(d)<36&&u>-24&&u<60&&s()<.65)continue;const f=e(d,u),p=.6+s()*1.3;o.position.set(d,f,u),o.rotation.set(0,s()*6,(s()-.5)*.3),o.scale.set(p,p,p),o.updateMatrix(),r.setMatrixAt(c,o.matrix),l.setRGB(.32+s()*.16,.42+s()*.16,.16+s()*.08),r.setColorAt(c,l),c++}return r.count=c,r.receiveShadow=!0,i.add(r),r}function V_(i){const e=t=>t?`${t.source?.uuid||t.uuid}:${t.repeat?.x??1},${t.repeat?.y??1}:${t.offset?.x??0},${t.offset?.y??0}`:"";return[i.type,i.color?.getHexString?.()||"",i.emissive?.getHexString?.()||"",+(i.roughness??0).toFixed(2),+(i.metalness??0).toFixed(2),i.flatShading?1:0,i.side??0,i.transparent?1:0,+(i.opacity??1).toFixed(2),i.depthWrite===!1?0:1,i.vertexColors?1:0,+(i.alphaTest||0),e(i.map),e(i.bumpMap),+(i.bumpScale??0).toFixed(2)].join("|")}function pi(i,{exclude:e=new Set}={}){if(!i)return i;i.updateMatrixWorld(!0);const t=new Ve().copy(i.matrixWorld).invert(),n=[];if(i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh)return;let r=a,o=!1;for(;r&&r!==i.parent;){if(e.has(r)){o=!0;break}r=r.parent}o||n.push(a)}),n.length<2)return i;const s=new Map;for(const a of n){const r=Array.isArray(a.material)?a.material[0]:a.material;if(!r||Array.isArray(a.material))continue;const o=V_(r);let l=s.get(o);l||(l={mat:r,items:[]},s.set(o,l)),l.items.push(a)}for(const{mat:a,items:r}of s.values()){if(r.length<2)continue;const o=[];let l=!0;for(const d of r)try{const u=d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone();for(const p of Object.keys(u.attributes))["position","normal","uv"].includes(p)||u.deleteAttribute(p);if(u.attributes.normal||u.computeVertexNormals(),!u.attributes.uv){const p=u.attributes.position.count;u.setAttribute("uv",new nn(new Float32Array(p*2),2))}const f=new Ve().multiplyMatrices(t,d.matrixWorld);u.applyMatrix4(f),o.push(u)}catch{l=!1;break}if(!l)continue;let c=null;try{c=hu(o,!1)}catch{c=null}if(!c)continue;const h=new ge(c,a);h.castShadow=r.some(d=>d.castShadow),h.receiveShadow=r.some(d=>d.receiveShadow),h.frustumCulled=!1,i.add(h);for(const d of r)d.parent?.remove(d)}return i}const Hh=new ke,W_=i=>(i.deleteAttribute("uv"),i.deleteAttribute("uv1"),i);function qt(i){const e=i.map(n=>{const s=n.index?n.toNonIndexed():n;for(const a of Object.keys(s.attributes))["position","normal","color"].includes(a)||s.deleteAttribute(a);return s});return hu(e,!1)}function k(i,e,t,n=0,s=0,a=0,r=0,o=0,l=0,c=1,h=1,d=1){W_(e);const u=e.index?e.toNonIndexed():e;u.deleteAttribute("uv"),u.deleteAttribute("uv1");const f=new ke(t),p=u.attributes.position.count,y=new Float32Array(p*3);for(let v=0;v<p;v++)y[v*3]=f.r,y[v*3+1]=f.g,y[v*3+2]=f.b;u.setAttribute("color",new nn(y,3));const g=new Ve().compose(new U(n,s,a),new Si().setFromEuler(new Xn(r,o,l,"YXZ")),new U(c,h,d));return u.applyMatrix4(g),i.push(u),u}const $_=["#c99873","#b9855f","#d6a985","#9c6f4d","#e0b18f"],q_=(i,e)=>i[e%i.length];function fu(i){const e=new ke(i.color),t=new ke(i.secondary),n=e.clone().multiplyScalar(.55),s=e.clone().lerp(new ke("#6b6358"),.35);return{base:"#"+e.getHexString(),secondary:"#"+t.getHexString(),dark:"#"+n.getHexString(),muted:"#"+s.getHexString()}}function X_(i,e,t){const n=[],s=i.body==="heavy"||i.body==="plate",a=i.body==="mail",r=s?"#6f747b":a?"#5f6368":i.body==="leather"?"#4a3c2d":"#5a5244";for(const o of[-1,1])k(n,new be(.105,.085,.42,6),r,o*.155,.66,0,0,0,0,1,1,1),k(n,new be(.085,.07,.4,6),s?"#7b8088":r,o*.155,.28,0,0,0,0,1,1,1),(s||a)&&k(n,new gt(.095,6,5),"#8f959d",o*.155,.47,-.035,0,0,0,1,.8,1.05),k(n,new se(.15,.12,.3),"#2c2219",o*.155,.07,-.055),k(n,new se(.16,.045,.32),"#1d1610",o*.155,.02,-.055),s&&k(n,new se(.18,.15,.06),"#8f959d",o*.155,.4,-.09);return qt(n)}function pu(i,e,t,n,s=0){const a=[],{skin:r}=n;k(a,new be(.29,.31,.22,8),i.body==="tunic"?t.muted:"#3c3229",0,.98+s,0);const o=i.body==="plate"?"#9aa0a8":i.body==="heavy"?"#7e848c":i.body==="mail"?"#686d73":i.body==="leather"?"#5d452f":t.muted;if(k(a,new be(.33,.27,.52,8),o,0,1.34+s,0,0,0,0,1,1,.72),i.body==="plate"||i.body==="heavy"){k(a,new se(.44,.34,.1),i.body==="plate"?"#a8aeb6":"#858b93",0,1.38+s,-.205,.08,0,0),k(a,new se(.16,.26,.03),t.secondary,0,1.38+s,-.265,.08,0,0);for(const l of[-1,0,1])k(a,new se(.17,.2,.07),"#7f858d",l*.16,1.06+s,-.18,.18,0,0)}(i.body==="mail"||i.body==="plate"||i.body==="heavy")&&(k(a,new se(.36,.52,.03),t.base,0,1.24+s,-.235,.02,0,0),k(a,new se(.36,.48,.03),t.base,0,1.22+s,.215,-.03,0,0),k(a,new se(.08,.52,.035),t.secondary,0,1.24+s,-.238,.02,0,0)),i.body==="tunic"&&k(a,new be(.3,.34,.34,8,1,!0),t.base,0,1.02+s,0,0,0,0,1,1,.8),i.body==="leather"&&(k(a,new se(.5,.1,.06),"#3a2a1c",0,1.42+s,-.22),k(a,new se(.07,.56,.05),"#3a2a1c",0,1.36+s,-.22,0,0,.6)),k(a,new be(.315,.315,.065,8),"#33241a",0,1.08+s,0,0,0,0,1,1,.78),k(a,new se(.09,.085,.04),t.secondary,0,1.08+s,-.235);for(const l of[-1,1]){const c=i.body==="plate"?"#a3a9b1":i.body==="heavy"?"#858b93":i.body==="mail"?"#6d7279":i.body==="leather"?"#6a5038":t.muted;k(a,new gt(.155,6,5),i.body==="tunic"||i.body==="leather"?c:"#8a9098",l*.36,1.56+s,0,0,0,0,1.15,.85,1),i.body==="plate"&&k(a,new gt(.135,6,4,0,Math.PI*2,0,Math.PI*.55),"#b3b9c1",l*.39,1.58+s,0,0,0,l*-.3,1.1,.7,1.1),k(a,new be(.088,.075,.36,6),i.body==="mail"||i.body==="heavy"||i.body==="plate"?"#6a6f76":i.body==="leather"?"#5d452f":t.muted,l*.42,1.34+s,0,0,0,l*-.12);const h=i.body==="plate"||i.body==="heavy"?"#81878f":r;k(a,new be(.074,.062,.34,6),h,l*.46,1.04+s,-.08,.55,0,l*-.12),k(a,new gt(.07,6,5),i.body==="plate"||i.body==="heavy"?"#6b7078":r,l*.485,.9+s,-.24)}return k(a,new be(.095,.105,.14,7),r,0,1.65+s,0),(i.body==="mail"||i.body==="heavy"||i.body==="plate")&&k(a,new be(.155,.19,.2,7),"#62676d",0,1.62+s,.015),qt(a)}function mu(i,e=0){const t=[];return k(t,new gt(.145,8,7),i.skin,0,1.79+e,0,0,0,0,.92,1.08,.98),k(t,new gt(.04,5,4),i.skin,0,1.77+e,-.145,0,0,0,.9,1.3,.8),k(t,new se(.16,.022,.03),"#2b2018",0,1.815+e,-.132),qt(t)}function Y_(i,e,t=0){const n=[],s=1.84+t;switch(i){case"hood":k(n,new _t(.195,.34,7),e.dark,0,s+.09,.03,.22,0,0),k(n,new Nn(.165,.045,5,8),e.dark,0,s-.12,.03,Math.PI/2,0,0,1,1,.9),k(n,new gt(.17,7,5,0,Math.PI*2,0,Math.PI*.55),e.muted,0,s-.02,.025,0,0,0,1,1,1);break;case"kettle":k(n,new gt(.17,8,5,0,Math.PI*2,0,Math.PI*.55),"#8f959d",0,s+.02,0,0,0,0,1,.9,1.02),k(n,new be(.265,.285,.035,10),"#7f858d",0,s-.04,0,.08,0,0),k(n,new se(.055,.14,.04),"#757b83",0,s-.06,-.165);break;case"spangen":k(n,new gt(.172,8,5,0,Math.PI*2,0,Math.PI*.6),"#838991",0,s,0,0,0,0,1,1.02,1.03),k(n,new _t(.075,.11,6),"#8e949c",0,s+.19,0),k(n,new se(.03,.3,.03),"#c7a55b",0,s+.01,-.174),k(n,new Nn(.17,.018,4,10),"#c7a55b",0,s-.035,0,Math.PI/2,0,0,1,1,1.02),k(n,new se(.04,.14,.045),"#838991",0,s-.05,-.168);break;case"nasal":k(n,new gt(.175,8,5,0,Math.PI*2,0,Math.PI*.58),"#9298a0",0,s,0,0,0,0,1,.96,1.04),k(n,new se(.045,.17,.05),"#828890",0,s-.07,-.172),k(n,new Nn(.172,.02,4,10),"#b99855",0,s-.03,0,Math.PI/2,0,0,1,1,1.03),k(n,new be(.16,.2,.16,8,1,!0),"#6a6f75",0,s-.15,.02);break;default:k(n,new be(.17,.18,.3,10),"#9ba1a9",0,s-.01,0,0,0,0,1,1,1.05),k(n,new gt(.171,9,4,0,Math.PI*2,0,Math.PI*.35),"#a8aeb6",0,s+.13,0,0,0,0,1,.55,1.05),k(n,new se(.26,.032,.05),"#17191c",0,s+.015,-.172),k(n,new se(.035,.22,.05),"#a8aeb6",0,s-.06,-.181),k(n,new se(.3,.03,.04),"#c2a25a",0,s-.145,-.172);for(const a of[-1,1])k(n,new se(.026,.08,.03),"#181a1d",a*.08,s-.07,-.185);break}return qt(n)}function gu(i){const e=new Ql;return i==="heater"?(e.moveTo(-.34,.44),e.lineTo(.34,.44),e.quadraticCurveTo(.35,.05,0,-.46),e.quadraticCurveTo(-.35,.05,-.34,.44)):i==="kite"?(e.moveTo(-.3,.48),e.lineTo(.3,.48),e.quadraticCurveTo(.33,-.05,0,-.68),e.quadraticCurveTo(-.33,-.05,-.3,.48)):i==="tower"?(e.moveTo(-.38,.62),e.quadraticCurveTo(0,.74,.38,.62),e.lineTo(.38,-.22),e.quadraticCurveTo(.36,-.56,0,-.66),e.quadraticCurveTo(-.36,-.56,-.38,-.22),e.closePath()):e.absarc(0,0,.42,0,Math.PI*2,!1),e}function Z_(i,e){const t=[];if(i==="none")return null;if(i==="round")k(t,new be(.4,.4,.065,14),e.base,0,0,0,Math.PI/2,0,0),k(t,new Nn(.4,.035,5,14),"#8b7448",0,0,0,0,0,0),k(t,new Nn(.39,.028,5,14),"#b7bcc4",0,0,.012),k(t,new gt(.13,8,6),e.secondary,0,0,-.05,0,0,0,1,1,.6),k(t,new se(.08,.72,.03),e.secondary,0,0,-.036);else{const n=gu(i),s=new Ta(n,{depth:.06,bevelEnabled:!0,bevelThickness:.018,bevelSize:.02,bevelSegments:1,curveSegments:5});s.translate(0,0,-.03),k(t,s,e.base,0,0,0),k(t,new gt(.13,8,6),e.secondary,0,.12,-.075,0,0,0,1,1,.55),k(t,new se(.1,.66,.035),e.secondary,0,.02,-.068),k(t,new se(.42,.1,.035),e.secondary,0,.2,-.066),k(t,new se(i==="tower"?.8:.7,.055,.1),"#7a6a4a",0,i==="tower"?.67:.46,0)}return qt(t)}function K_(i){const e=[],t="#bcc2ca",n="#82888f",s="#6a4a2c",a="#35261a",r="#c8a55a";switch(i){case"sword":k(e,new be(.026,.03,.2,6),a,0,.02,0),k(e,new gt(.045,6,5),r,0,-.1,0),k(e,new se(.24,.05,.06),r,0,.13,0),k(e,new se(.07,.82,.028),t,0,.57,0),k(e,new _t(.042,.16,4),t,0,1.04,0,0,Math.PI/4,0,1,1,.45),k(e,new se(.02,.8,.032),"#e3e7ec",0,.57,0);break;case"greatsword":k(e,new be(.03,.034,.42,6),a,0,.04,0),k(e,new gt(.055,6,5),r,0,-.2,0),k(e,new se(.38,.06,.07),r,0,.27,0),k(e,new se(.095,1.28,.032),t,0,.92,0),k(e,new _t(.055,.24,4),t,0,1.66,0,0,Math.PI/4,0,1,1,.42),k(e,new se(.022,1.25,.036),"#eef1f4",0,.92,0);break;case"axe":k(e,new be(.035,.042,1.28,6),s,0,.34,0),k(e,new se(.075,.24,.3),n,0,.82,-.14),k(e,new se(.06,.34,.16),t,0,.83,-.31),k(e,new se(.065,.4,.035),"#e5e8ec",0,.83,-.395),k(e,new _t(.04,.16,4),n,0,1.06,0),k(e,new be(.045,.045,.14,6),a,0,.24,0);break;case"spear":k(e,new be(.028,.034,2.25,6),s,0,.5,0),k(e,new be(.04,.04,.11,6),n,0,1.56,0),k(e,new _t(.068,.38,5),t,0,1.86,0),k(e,new _t(.045,.1,5),n,0,-.65,0,Math.PI,0,0);break;case"lance":k(e,new be(.036,.058,3.1,7),"#73512f",0,.98,0),k(e,new be(.085,.06,.22,7),n,0,-.56,0),k(e,new _t(.085,.5,6),t,0,2.74,0),k(e,new be(.09,.09,.06,7),r,0,2.46,0),k(e,new se(.02,.34,.5),"#f0e4c0",0,2.2,.27,.25,0,0),k(e,new se(.026,.12,.42),t,0,2.2,.24);break;case"bow":case"longbow":{const o=i==="longbow",l=o?.9:.68,c=Math.PI*.78,h=new Nn(l,o?.028:.024,5,16,c);k(e,h,s,0,.2-l*Math.cos(c/2),-l*Math.sin(c/2)*0+.1,0,Math.PI/2,Math.PI/2+c/2-Math.PI);const d=2*l*Math.sin(c/2);k(e,new be(.008,.008,d,4),"#d8cfb6",0,.2-l*Math.cos(c/2)*0,.1+l-l*Math.cos(c/2)+0,0,0,Math.PI/2),k(e,new be(.042,.042,.22,6),a,0,.2-l*Math.cos(c/2),.1+l*1,0,0,Math.PI/2);break}case"crossbow":k(e,new se(.085,.09,.92),s,0,0,.12,0,0,0),k(e,new se(.07,.15,.3),s,0,-.08,.46),k(e,new se(1.05,.055,.065),"#6f512f",0,.08,-.32),k(e,new se(.26,.06,.07),"#7d5b36",0,0,0,0,0,0),k(e,new se(.56,.05,.06),"#6f512f",-.27,.07,-.25,0,.45,0),k(e,new se(.56,.05,.06),"#6f512f",.27,.07,-.25,0,-.45,0),k(e,new be(.007,.007,.95,4),"#ddd5bd",0,.08,-.12,0,0,Math.PI/2),k(e,new se(.025,.025,.55),"#c8c2ae",0,.1,.02),k(e,new _t(.035,.12,4),t,0,.1,-.3,-Math.PI/2,0,0);break;case"hammer":k(e,new be(.034,.04,.95,6),s,0,.28,0),k(e,new se(.22,.18,.2),n,0,.78,0),k(e,new se(.24,.07,.22),t,0,.88,0);break;case"dagger":k(e,new be(.025,.028,.16,6),a,0,.02,0),k(e,new se(.16,.035,.045),n,0,.11,0),k(e,new se(.055,.46,.022),t,0,.36,0),k(e,new _t(.035,.12,4),t,0,.65,0,0,Math.PI/4,0,1,1,.4);break;default:k(e,new be(.03,.035,1.2,6),s,0,.3,0);break}return qt(e)}function J_(i){const e=[];return k(e,new be(.028,.034,1.6,6),"#4a3521",0,.8,0),k(e,new gt(.055,6,5),i.secondary,0,1.62,0),k(e,new se(.03,.44,.62),i.base,0,1.38,.33),k(e,new se(.038,.09,.64),i.secondary,0,1.56,.33),k(e,new se(.035,.22,.16),i.secondary,0,1.38,.33),qt(e)}function vu(i,e,t){const n=[],a="#"+new ke(e).multiplyScalar(.55).getHexString(),r=i==="heavy";k(n,new gt(.62,10,8),e,0,1.42,.05,0,0,0,.92,.9,1.85),k(n,new gt(.54,8,6),e,0,1.46,-.62,0,0,0,.94,1.05,1),k(n,new gt(.58,8,6),e,0,1.48,.62,0,0,0,.96,1.05,.95),k(n,new be(.24,.38,.95,8),e,0,2,-.94,-.62,0,0,.85,1,1.05),k(n,new be(.16,.24,.62,8),e,0,2.43,-1.38,2.28,0,0,.86,1,1),k(n,new gt(.16,7,5),a,0,2.22,-1.63,0,0,0,.9,.8,.9);for(const o of[-1,1])k(n,new _t(.055,.18,4),e,o*.11,2.74,-1.24,-.15,0,o*.15);for(let o=0;o<5;o++)k(n,new se(.07,.16,.19),a,0,2.42-o*.18,-.85-o*.075,.6,0,0);if(k(n,new be(.09,.055,.95,6),a,0,1.15,1.22,.42,0,0),k(n,new _t(.09,.45,5),a,0,.62,1.46,.35,0,0),k(n,new be(.68,.68,.68,10,1,!0,0,Math.PI),t.base,0,1.76,.06,0,0,Math.PI/2,.94,1,.82),k(n,new se(.56,.06,.62),t.base,0,2.01,.1),k(n,new se(.6,.07,.12),t.secondary,0,2.03,-.2),k(n,new se(.6,.07,.12),t.secondary,0,2.03,.4),k(n,new se(.46,.14,.52),"#3b2818",0,2.08,.08),k(n,new se(.5,.3,.1),"#3b2818",0,2.13,-.2,-.25,0,0),k(n,new se(.5,.24,.1),"#3b2818",0,2.13,.38,.3,0,0),k(n,new be(.13,.13,.62,7),"#6f5c45",0,1.88,.62,0,0,Math.PI/2),r){k(n,new se(.34,.34,.1),"#9aa0a8",0,2.42,-1.68,.42,0,0),k(n,new _t(.075,.34,5),"#b9bfc7",0,2.23,-1.84,Math.PI/2+.2,0,0),k(n,new gt(.62,9,6,0,Math.PI*2,0,Math.PI*.62),"#8d939b",0,1.38,-.64,0,0,0,1,.95,.8),k(n,new Nn(.55,.05,5,12),t.secondary,0,1.62,-.88,.15,0,0,1,.85,1);for(const o of[-1,1])k(n,new se(.11,.62,.86),"#8a9098",o*.58,1.46,.06,0,0,o*.08),k(n,new se(.13,.13,.88),t.secondary,o*.62,1.7,.06,0,0,o*.08),k(n,new se(.1,.55,.7),"#7f858d",o*.54,1.5,.68,.15,0,o*.08)}return qt(n)}function _l(i,e){const t=[],s="#"+new ke(e).multiplyScalar(.5).getHexString(),a=i?-.62:.62;for(const r of[-1,1]){const o=r*.3;k(t,new be(.12,.085,.48,7),e,o,.72,a,i?-.08:.1,0,0),k(t,new gt(.1,6,5),e,o,.48,a+(i?-.02:.03)),k(t,new be(.075,.06,.44,6),s,o,.25,a+(i?-.03:.02),i?.05:-.04,0,0),k(t,new be(.085,.095,.11,6),"#1f1913",o,.055,a+(i?-.02:.01))}return qt(t)}function yu(i){const e=[];for(const t of[-1,1])k(e,new be(.115,.1,.46,6),"#4a3c2d",t*.45,.6,.05,.15,0,t*-.42),k(e,new be(.085,.07,.44,6),"#6d7279",t*.5,.28,0,.28,0,t*.05),k(e,new se(.14,.13,.3),"#292018",t*.5,.1,-.12),k(e,new gt(.105,6,5),"#8f959d",t*.49,.44,.16);return qt(e)}let _u=!1;function Q_(i){_u=!!i}function j_(){const i=[];for(const e of[-1,1])k(i,new se(.19,.46,.21),"#4b4034",e*.15,-.21,0),k(i,new se(.16,.42,.18),"#5f5548",e*.15,-.6,0),k(i,new se(.17,.11,.3),"#241b13",e*.15,-.8,-.04);return qt(i)}function Vh(i,e,t,n,s,a){const r=[],o=i.body==="plate"||i.body==="heavy"?"#8a9099":i.body==="mail"?"#6b7077":i.body==="leather"?"#5c4630":e.muted;k(r,new se(.5,.64,.3),o,0,1.22+n,0),k(r,new se(.22,.54,.04),e.base,0,1.2+n,-.165),k(r,new se(.12,.66,.32),e.secondary,0,1.24+n,0);for(const c of[-1,1])k(r,new se(.17,.5,.2),o,c*.34,1.24+n,0);k(r,new se(.26,.27,.26),t,0,1.72+n,0);const l=["great","bascinet","kettle","sallet"].includes(i.helm)?"#8f959e":i.helm==="hood"?e.dark:"#6e6a63";if(k(r,new se(.29,.16,.29),l,0,1.88+n,0),["great","bascinet","sallet"].includes(i.helm)&&k(r,new se(.26,.18,.27),l,0,1.75+n,-.02),i.helm==="hood"&&k(r,new _t(.19,.3,4),e.dark,0,2.04+n,0,0,Math.PI/4,0),s&&s!=="none"){const c=s==="tower"?.56:.42,h=s==="tower"?.86:.56;k(r,new se(c,h,.06),e.base,-.45,1.12+n,-.24),k(r,new se(c*.32,h*.82,.075),e.secondary,-.45,1.12+n,-.245)}return a&&(k(r,new be(.03,.035,1.7,4),"#4a3521",.2,2.2+n,.15),k(r,new se(.04,.52,.6),e.base,.2,2.72+n,.45),k(r,new se(.05,.12,.62),e.secondary,.2,2.9+n,.45)),qt(r)}function Wh(i){const e=[],t="#bcc2ca",n="#6a4a2c";switch(i){case"spear":k(e,new be(.028,.03,2.3,4),n,0,.55,0),k(e,new _t(.07,.32,4),t,0,1.85,0);break;case"lance":k(e,new be(.035,.05,3.1,4),"#73512f",0,.98,0),k(e,new _t(.085,.45,4),t,0,2.75,0);break;case"axe":k(e,new be(.035,.04,1.3,4),n,0,.35,0),k(e,new se(.07,.38,.34),t,0,.85,-.16);break;case"greatsword":k(e,new se(.09,1.6,.035),t,0,.85,0),k(e,new se(.34,.06,.07),"#c8a55a",0,.2,0);break;case"bow":case"longbow":k(e,new se(.05,1.55,.05),"#7a5a35",0,-.1,0);break;case"crossbow":k(e,new se(.12,.9,.1),n,0,.15,0),k(e,new se(.62,.07,.07),"#6b6f75",0,.5,0);break;case"hammer":k(e,new be(.035,.04,1.2,4),n,0,.35,0),k(e,new se(.4,.24,.24),t,0,.9,0);break;default:k(e,new se(.075,.95,.03),t,0,.5,0),k(e,new se(.25,.055,.06),"#c8a55a",0,.08,0),k(e,new se(.045,.26,.045),"#35261a",0,-.08,0)}return qt(e)}function e1(i,e){const t=[];return k(t,new se(.72,.78,2.05),i,0,1.45,.05),k(t,new se(.44,.8,.5),i,0,1.95,-.9,.45,0,0),k(t,new se(.34,.38,.66),i,0,2.42,-1.3,.35,0,0),k(t,new se(.74,.12,.6),e.base,0,1.86,.02),k(t,new se(.1,.5,.1),"#2f261e",0,1.35,1.12,.3,0,0),qt(t)}function $h(i,e){const t=[],n=i?-.62:.62;for(const s of[-1,1])k(t,new se(.17,.95,.17),e,s*.3,.48,n);return qt(t)}class gn{constructor(e,t,n,s={}){this.def=e,this.faction=t,this.look=e.look,this.count=n,this.cavalry=!!this.look.mount,this.RB=this.cavalry?1.66:0,this.baseGeo={},this.weaponGeo={},this.horseGeo=null;const a=fu(t);this.team=a;const r={skin:q_($_,e.name.length)},o=new ht({vertexColors:!0,roughness:this.cavalry?.72:.78,metalness:.22});this.material=o,this.parts=[];const l=(d,u,f,p={})=>{if(!u)return null;const y=new Yi(u,o,n);y.instanceMatrix.setUsage(sa),y.frustumCulled=!1,y.castShadow=!!s.castShadow,y.receiveShadow=!1,y.name=`${e.id}:${d}`;const g=p.parent||p.group||s.group;g&&g.add(y);const v={name:d,mesh:y,pivot:f||new Ve,weapon:d==="weapon",...p};return this.parts.push(v),v};s.group;const c=gn.geoCache,h=(d,u)=>(c[d]||(c[d]=u()),c[d]);if(_u){const d=this.look,u=r.skin;if(this.cavalry){const f=d.mountColor||"#5a4030";this.horseGeo=h(`low:horse:${f}:${a.base}`,()=>e1(f,a)),this.frontLegGeo=h(`low:hfront:${f}`,()=>$h(!0,f)),this.backLegGeo=h(`low:hback:${f}`,()=>$h(!1,f)),l("horseBody",this.horseGeo,new Ve,{castShadow:s.castShadow}),l("horseFront",this.frontLegGeo,new Ve().makeTranslation(0,.95,0),{anim:"hfront"}),l("horseBack",this.backLegGeo,new Ve().makeTranslation(0,1,0),{anim:"hback"});const p=h(`low:rider:${d.body}|${d.helm}|${d.shield}|${a.base}|${a.secondary}|${a.muted}|${u}|${this.RB}`,()=>Vh(d,a,u,this.RB,d.shield,!1));l("torso",p,new Ve,{castShadow:s.castShadow});const y=h(`low:weapon:${d.weapon}`,()=>Wh(d.weapon));l("weapon",y,new Ve().makeTranslation(.48,1.02+this.RB,-.18),{weapon:!0})}else{const f=h("low:legs",()=>j_());l("legs",f,new Ve,{anim:"legs",castShadow:s.castShadow});const p=h(`low:body:${d.body}|${d.helm}|${d.shield}|${d.banner}|${a.base}|${a.secondary}|${a.muted}|${a.dark}|${u}`,()=>Vh(d,a,u,0,d.shield,d.banner));l("torso",p,new Ve,{castShadow:s.castShadow});const y=h(`low:weapon:${d.weapon}`,()=>Wh(d.weapon));l("weapon",y,this.weaponBasePose(),{weapon:!0})}}else{const d=`${this.look.body}|${a.base}|${a.muted}|${a.dark}`,u=h("legs:"+d,()=>X_(this.look,a.base)),f=h("torso:"+d+":"+r.skin,()=>pu(this.look,a.base,a,r,this.RB)),p=h("head:"+r.skin+":"+this.RB,()=>mu(r,this.RB)),y=h("helm:"+this.look.helm+":"+a.muted+a.dark+":"+this.RB,()=>Y_(this.look.helm,a,this.RB)),g=this.look.shield==="none"?null:h("shield:"+this.look.shield+":"+a.base+a.secondary,()=>Z_(this.look.shield,a)),v=h("weapon:"+this.look.weapon,()=>K_(this.look.weapon)),b=this.look.banner?h("banner:"+a.base+a.secondary,()=>J_(a)):null,x=(m,S)=>{if(!m)return null;const C=m.clone();S&&C.applyMatrix4(S);for(const w of Object.keys(C.attributes))["position","normal","color"].includes(w)||C.deleteAttribute(w);return C},_=m=>qt(m.filter(Boolean)),A=this.cavalry?new Ve().makeTranslation(-.5,1.08+this.RB,-.2).multiply(new Ve().makeRotationY(-.05)):new Ve().makeTranslation(-.46,1.14,-.22).multiply(new Ve().makeRotationY(-.12)),M=this.cavalry?new Ve().makeTranslation(.05,.6+this.RB,.32):new Ve().makeTranslation(.14,.65,.36);if(this.cavalry){const m=this.look.mountColor||"#5a4030";this.horseGeo=h(`horse:${this.look.mount}:${m}:${a.base}${a.secondary}`,()=>vu(this.look.mount,m,a)),this.frontLegGeo=h(`hfront:${m}`,()=>_l(!0,m)),this.backLegGeo=h(`hback:${m}`,()=>_l(!1,m)),l("horseBody",this.horseGeo,new Ve,{castShadow:s.castShadow}),l("horseFront",this.frontLegGeo,new Ve().makeTranslation(0,.95,0),{anim:"hfront",castShadow:s.castShadow}),l("horseBack",this.backLegGeo,new Ve().makeTranslation(0,1,0),{anim:"hback",castShadow:s.castShadow});const S=_([f,p,y,yu(),x(g,A),x(b,M)]);l("torso",S,new Ve,{castShadow:s.castShadow}),l("weapon",v,new Ve().makeTranslation(.48,1.02+this.RB,-.18),{weapon:!0})}else{l("legs",u,new Ve,{anim:"legs",castShadow:s.castShadow});const m=_([f,p,y,x(g,A),x(b,M)]);l("torso",m,new Ve,{castShadow:s.castShadow});const S=this.weaponBasePose();l("weapon",v,S,{weapon:!0})}}for(let d=0;d<n;d++){const u=.88+d*37%21/100;Hh.setRGB(u,u*.985,u*.95);for(const f of this.parts)f.mesh.setColorAt(d,Hh)}for(const d of this.parts)d.mesh.instanceColor&&(d.mesh.instanceColor.needsUpdate=!0);this._root=new Ve,this._m=new Ve,this._loc=new Ve,this._q=new Si,this._e=new Xn,this._v=new U,this._s=new U(1,1,1)}weaponBasePose(){const e=this.look.weapon,t=new Ve,n=this.cavalry?.48:.45,s=1.08+this.RB,a=-.16;let r=-.35,o=0,l=-.22;return e==="spear"&&(r=-.12,l=-.08),e==="lance"&&(r=-.2,l=-.15),(e==="bow"||e==="longbow")&&(r=-.2,o=-.1,l=-.05),e==="crossbow"&&(r=.95,l=-.1),e==="greatsword"&&(r=-.55,l=-.3),(e==="axe"||e==="hammer")&&(r=-.3,l=-.25),t.makeTranslation(n,s,a),t.multiply(new Ve().makeRotationFromEuler(new Xn(r,o,l,"YXZ"))),t}update(e,t,n,s={}){if(s.hidden){for(const f of this.parts)f.mesh.visible=!1;return}for(const f of this.parts)f.mesh.visible=!0;const a=this.cavalry;this.RB;const r=this._e,o=this._q,l=this._root,c=this._loc,h=this._m,d=this._v,u=this._s;for(let f=0;f<e.length;f++){const p=e[f];p.phase==null&&(p.phase=Math.random()*6);const y=p.alive&&p.moveAmt||0;p.alive&&(p.phase+=n*(1.2+y*(a?9.5:6.2)));const g=p.phase;p.alive?(r.set(0,p.heading,0,"YXZ"),o.setFromEuler(r),d.set(p.x,p.y,p.z),u.set(1,1,1),l.compose(d,o,u)):(a?(r.set(.25,p.heading,1.35,"YXZ"),o.setFromEuler(r),d.set(p.x,p.y+.55,p.z)):(r.set(Math.PI/2-.08,p.heading,.12,"YXZ"),o.setFromEuler(r),d.set(p.x,p.y+.2,p.z)),u.set(1,1,1),l.compose(d,o,u));const v=Math.sin(g)*(p.alive?.62:1)*y,b=p.alive?Math.abs(Math.sin(g))*(a?.085:.045)*y:0,x=p.alive?-.07*y:0,_=(p.attackT||0)>0?1-p.attackT/.48:0,A=_>0?Math.sin(Math.min(1,Math.max(0,_))*Math.PI):0;for(const M of this.parts){const m=M.name;let S=!0;if(!p.alive&&m==="weapon"&&(S=!1),m==="legs")p.alive?(r.set(v,0,0,"YXZ"),o.setFromEuler(r),d.set(0,b*.4,0),c.compose(d,o,u.set(1,1,1)),h.copy(c)):h.copy(M.pivot);else if(m==="horseFront"||m==="horseBack")if(p.alive){const C=Math.sin(g+(m==="horseFront"?.4:Math.PI-.5))*(.25+y*.62);r.set(C,0,0,"YXZ"),o.setFromEuler(r),d.copy(M.pivot),d.y+=b*.35,c.compose(d,o,u.set(1,1,1)),h.copy(c)}else h.copy(M.pivot);else if(m==="horseBody"||m==="torso"||m==="riderLegs"||m==="head"||m==="helm"||m==="shield"||m==="banner")if(p.alive){const C=m==="torso"?x:0;r.set(C+(m==="head"&&A>0?-.2*A:0),0,m==="torso"?Math.sin(g*.5)*.035*y:0,"YXZ"),o.setFromEuler(r),h.copy(M.pivot),c.makeRotationFromEuler(r),m==="torso"&&(d.set(0,b,0),c.setPosition(d)),(m==="head"||m==="helm")&&c.makeTranslation(0,b*.8+C*-0,0),h.premultiply(c)}else h.copy(M.pivot);else if(m==="weapon")if(p.alive){h.copy(M.pivot);let C=0,w=0,P=0;const D=this.look.weapon,L=p.weaponTilt||0;D==="lance"?C=L*-.92:D==="spear"?C=L*-.85:D==="bow"||D==="longbow"?C=p.aiming?-1.35:0:D==="crossbow"?C=p.aiming?-1.45:0:(C=-1.3*A,w=-.55*A,P=-.12*A),r.set(C,0,w,"YXZ"),o.setFromEuler(r),P?c.makeTranslation(P,b*.6,0):c.makeTranslation(0,b*.6,0),c.multiply(new Ve().makeRotationFromEuler(r)),h.premultiply(c)}else h.copy(M.pivot);else h.copy(M.pivot);S||h.makeScale(0,0,0),this._m.multiplyMatrices(l,h),M.mesh.setMatrixAt(f,this._m)}}for(const f of this.parts)f.mesh.instanceMatrix.needsUpdate=!0}dispose(){for(const e of this.parts)e.mesh.geometry?.dispose?.()}}gn.geoCache={};class t1{constructor(e,t){this.faction=e,this.group=new Mt,this.group.name="playerAvatar",this.team=fu(e);const n=new ht({vertexColors:!0,roughness:.68,metalness:.28}),s=new ht({color:e.color,roughness:.85,side:yn,map:null}),a=new ht({color:e.secondary,roughness:.5,metalness:.45});this.mat=n,this.clothMat=s,this.trimMat=a;const r=this.team,o=(L,z=this.group,F=!0)=>{const V=new ge(L,n);return V.castShadow=F,z.add(V),V};gn.geoCache.playerhorse||(gn.geoCache.playerhorse=vu("heavy","#3a2e2a",r)),this.horse=o(gn.geoCache.playerhorse),this.legs=[];for(const[L,z,F]of[[!0,-.62,.95],[!1,.62,1]]){const V=new Mt;V.position.set(0,F,0),this.group.add(V);const H=gn.geoCache["pl:"+L]||(gn.geoCache["pl:"+L]=_l(L,"#332824"));o(H,V),this.legs.push(V)}this.RB=1.66,this.rider=new Mt,this.rider.position.y=0,this.group.add(this.rider);const l={skin:"#d0a17c"},c=gn.geoCache.playerTorso||(gn.geoCache.playerTorso=pu({body:"plate"},r.base,r,l,this.RB));o(c,this.rider);const h=gn.geoCache.playerRiderLegs||(gn.geoCache.playerRiderLegs=yu());o(h,this.rider);const d=gn.geoCache.playerHead||(gn.geoCache.playerHead=mu(l,this.RB));o(d,this.rider);const u=[];k(u,new be(.172,.185,.31,10),"#b0b7bf",0,1.83+this.RB,0,0,0,0,1,1,1.06),k(u,new gt(.173,9,4,0,Math.PI*2,0,Math.PI*.35),"#c0c7cf",0,1.97+this.RB,0,0,0,0,1,.55,1.06),k(u,new se(.28,.035,.05),"#111214",0,1.855+this.RB,-.176),k(u,new se(.035,.25,.05),"#c1c8d0",0,1.775+this.RB,-.186),k(u,new be(.2,.2,.06,10),"#e3bd63",0,2+this.RB,0);for(let L=0;L<5;L++){const z=L/5*Math.PI*2;k(u,new _t(.035,.14,4),"#e8c56f",Math.cos(z)*.19,2.07+this.RB,Math.sin(z)*.19)}k(u,new _t(.09,.42,6),r.base,0,2.26+this.RB,.05,.3,0,0);const f=qt(u);o(f,this.rider);const p=[],y=gu("kite"),g=new Ta(y,{depth:.07,bevelEnabled:!0,bevelThickness:.02,bevelSize:.025,bevelSegments:1,curveSegments:6});g.translate(0,0,-.035),k(p,g,"#25538a",0,0,0),k(p,new Nn(.255,.03,5,16),"#e2bd62",0,.16,-.075,0,0,0,1,1.5,1),k(p,new se(.2,.34,.035),"#f0cd76",0,.1,-.078,0,0,.5),k(p,new gt(.085,6,5),"#f0cd76",.06,.34,-.08,0,0,0,1,1,.4),k(p,new se(.28,.07,.035),"#f0cd76",-.04,-.06,-.08,0,0,-.6),k(p,new _t(.06,.3,4),"#f0cd76",-.16,.28,-.08,0,0,.7),k(p,new se(.72,.06,.11),"#8d7b54",0,.49,0);const v=o(qt(p),this.rider);v.position.set(-.5,1.83,-.22),v.rotation.y=-.08,this.arm=new Mt,this.arm.position.set(.46,2.06,-.02),this.rider.add(this.arm);const b=[];k(b,new gt(.16,7,6),"#aab1b9",0,0,0,0,0,0,1.1,.9,1),k(b,new be(.1,.085,.36,7),"#969da5",.02,-.22,0),k(b,new be(.085,.072,.34,7),"#aab1b9",.05,-.52,-.08,.5,0,0),k(b,new gt(.075,6,5),"#5d626a",.07,-.7,-.17),o(qt(b),this.arm);const x=[];k(x,new be(.03,.034,.24,6),"#3a2618",0,0,0),k(x,new gt(.055,6,5),"#e6c36a",0,-.14,0),k(x,new se(.34,.06,.07),"#e6c36a",0,.13,0),k(x,new se(.095,1.22,.034),"#d3d9e0",0,.76,0),k(x,new se(.028,1.2,.042),"#f2f5f8",0,.76,0),k(x,new _t(.055,.22,4),"#d3d9e0",0,1.47,0,0,Math.PI/4,0,1,1,.42),this.sword=o(qt(x),this.arm),this.sword.position.set(.07,-.72,-.18),this.sword.rotation.x=-.15;const _=new hn(.86,1.36,4,8),A=_.attributes.position;for(let L=0;L<A.count;L++){const z=A.getX(L),F=A.getY(L);A.setZ(L,-.1*Math.pow((F+.68)/1.36,2)*4+Math.cos(z*3.5)*.025)}_.computeVertexNormals(),this.cape=new ge(_,new ht({color:e.color,roughness:.86,side:yn})),this.cape.position.set(0,1.98,.3),this.cape.rotation.x=.16,this.cape.castShadow=!0,this.rider.add(this.cape);for(const L of[-1,1]){const z=new ge(new se(.055,1.34,.014),a);z.position.set(L*.405,0,.012),this.cape.add(z)}this.banner=new Mt,this.banner.position.set(.12,2.2,.36),this.rider.add(this.banner);const M=new ge(new be(.028,.036,2.7,6),new ht({color:"#5a3a20",roughness:.7}));M.position.y=.9,M.castShadow=!0,this.banner.add(M);const m=new ge(new gt(.07,6,5),a);m.position.y=2.27,this.banner.add(m);const S=new hn(1.15,.72,10,4);S.translate(.575,0,0);const C=new ge(S,new ht({color:e.color,roughness:.82,side:yn}));C.position.set(.03,1.72,0),C.castShadow=!0,this.banner.add(C),this.flag=C,this.flagBase=S.attributes.position.array.slice();const w=new ge(new se(.14,.74,.012),a);w.position.set(.6,0,.01),C.add(w);const P=new ge(new Sr(.2,5),a);P.position.set(.5,0,.012),C.add(P);const D=new ge(new Sr(.11,5),new ht({color:e.colorDark||"#142c4c",roughness:.8}));D.position.set(.5,0,.016),C.add(D),t.add(this.group),this.group.visible=!1}setVisible(e){this.group.visible=e}update(e,t){const n=this.group;n.position.set(e.x,e.y,e.z),n.rotation.y=e.heading;const s=e.moveAmt||0,a=e.gallop||0,r=Math.sin(e.phase*2)*.025*s;n.rotation.x=r;const o=Math.sin(e.phase*2)*(.28+s*.62);this.legs[0].rotation.x=o,this.legs[1].rotation.x=-o,this.rider.position.y=Math.abs(Math.sin(e.phase*2))*.06*s,this.cape.rotation.x=.16+s*.28+Math.sin(e.phase*1.3)*.06+a*.15;const l=this.flag.geometry.attributes.position,c=e.time||0;for(let d=0;d<l.count;d++){const u=this.flagBase[d*3],f=this.flagBase[d*3+1],p=Math.sin(c*4.2+u*5.2+f*1.2)*.09*(u/1.15)+Math.sin(c*7+u*9)*.025*(u/1.15);l.setZ(d,p),l.setY(d,f+Math.sin(c*3+u*4)*.035*(u/1.15)-s*.05*(u/1.15))}l.needsUpdate=!0,this.flag.geometry.computeVertexNormals();const h=(e.attackT||0)>0?1-e.attackT/.5:0;if(h>0){const d=Math.sin(Math.min(1,Math.max(0,h))*Math.PI);this.arm.rotation.x=-1.9*d,this.arm.rotation.z=-.5*d,this.sword.rotation.x=-.2-.5*d}else this.arm.rotation.x+=(.15-this.arm.rotation.x)*Math.min(1,t*8),this.arm.rotation.z+=(-.1-this.arm.rotation.z)*Math.min(1,t*8),this.sword.rotation.x+=(-.15-this.sword.rotation.x)*Math.min(1,t*8)}dispose(){this.group.removeFromParent()}}const n1=`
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
`,i1=`
  uniform sampler2D uMap;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(t.rgb * vColor, a);
  }
`;class yo{constructor(e,{max:t=300,additive:n=!1,map:s="soft",gravity:a=0,drag:r=.4,grow:o=0}={}){this.max=t,this.gravity=a,this.drag=r,this.grow=o,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.size0=new Float32Array(t),this.size1=new Float32Array(t),this.alpha0=new Float32Array(t),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3),this.seed=new Float32Array(t),this.cursor=0,this.live=0;const l=new tn;l.setAttribute("position",new nn(this.pos,3).setUsage(sa)),l.setAttribute("pcolor",new nn(this.col,3).setUsage(sa)),l.setAttribute("size",new nn(this.size,1).setUsage(sa)),l.setAttribute("alpha",new nn(this.alpha,1).setUsage(sa));const c=en();this.mat=new ai({uniforms:{uMap:{value:c[s]||c.soft},uScale:{value:700}},vertexShader:n1,fragmentShader:i1,transparent:!0,depthWrite:!1,blending:n?To:Rs}),this.points=new Ud(l,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?4:3,e.add(this.points),this.geo=l}setScale(e){this.mat.uniforms.uScale.value=e}spawn(e){const t=this.cursor;this.cursor=(this.cursor+1)%this.max;const n=t*3;this.pos[n]=e.x,this.pos[n+1]=e.y,this.pos[n+2]=e.z,this.vel[n]=e.vx||0,this.vel[n+1]=e.vy||0,this.vel[n+2]=e.vz||0,this.life[t]=e.life||1,this.maxLife[t]=e.life||1,this.size0[t]=e.size0??1,this.size1[t]=e.size1??this.size0[t],this.alpha0[t]=e.alpha??.8;const s=e.color0||[1,1,1],a=e.color1||s;this.c0[n]=s[0],this.c0[n+1]=s[1],this.c0[n+2]=s[2],this.c1[n]=a[0],this.c1[n+1]=a[1],this.c1[n+2]=a[2],this.seed[t]=Math.random()*10,this.live++}update(e){const{pos:t,vel:n,life:s,maxLife:a,size:r,alpha:o,size0:l,size1:c,alpha0:h,c0:d,c1:u,col:f,seed:p,gravity:y,drag:g,grow:v}=this;for(let b=0;b<this.max;b++){if(s[b]<=0){o[b]=0,r[b]=0;continue}s[b]-=e;const x=Math.max(0,Math.min(1,1-s[b]/a[b])),_=b*3;n[_+1]+=y*e;const A=Math.max(0,1-g*e);n[_]*=A,n[_+2]*=A,y===0&&(n[_+1]*=A),t[_]+=n[_]*e,t[_+1]+=n[_+1]*e,t[_+2]+=n[_+2]*e,r[b]=(l[b]+(c[b]-l[b])*x)*(1+v*x);const M=Math.min(1,x/.12),m=1-Math.max(0,(x-.55)/.45);o[b]=h[b]*M*m*m,f[_]=d[_]+(u[_]-d[_])*x,f[_+1]=d[_+1]+(u[_+1]-d[_+1])*x,f[_+2]=d[_+2]+(u[_+2]-d[_+2])*x}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}const s1=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 0.0);
    gl_Position = projectionMatrix * vec4(p.xyz, 1.0);
    gl_Position.z = gl_Position.w * 0.999;
  }
`,a1=`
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
`;class r1{constructor(e){this.uniforms={uTop:{value:new ke("#273d63")},uHorizon:{value:new ke("#f0a25b")},uSunColor:{value:new ke("#ffd9a0")},uSunDir:{value:new U(.46,.16,-.87).normalize()},uCloudColor:{value:new ke("#e3a078")},uTime:{value:0},uCloud:{value:.62},uSunPower:{value:1}};const t=new gt(650,48,24);this.mesh=new ge(t,new ai({uniforms:this.uniforms,vertexShader:s1,fragmentShader:a1,side:bn,depthWrite:!1,depthTest:!0})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,e.add(this.mesh),this.targets=null}setTargets(e){this.targets=e}snap(){if(!this.targets)return;const e=this.uniforms;for(const t of["uTop","uHorizon","uSunColor","uCloudColor"])this.targets[t]&&e[t].value.copy(this.targets[t]);this.targets.uCloud!=null&&(e.uCloud.value=this.targets.uCloud),this.targets.uSunPower!=null&&(e.uSunPower.value=this.targets.uSunPower),this.targets.sunDir&&e.uSunDir.value.copy(this.targets.sunDir),this.targets=null}update(e,t){if(this.uniforms.uTime.value+=e,t&&this.mesh.position.copy(t.position),this.targets){const n=this.uniforms,s=Math.min(1,e*.55);for(const a of["uTop","uHorizon","uSunColor","uCloudColor"])this.targets[a]&&n[a].value.lerp(this.targets[a],s);this.targets.uCloud!=null&&(n.uCloud.value+=(this.targets.uCloud-n.uCloud.value)*s),this.targets.uSunPower!=null&&(n.uSunPower.value+=(this.targets.uSunPower-n.uSunPower.value)*s),this.targets.sunDir&&n.uSunDir.value.lerp(this.targets.sunDir,s).normalize()}}}const o1=`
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
`,l1=`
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
`;class c1{constructor(e,{x:t=0,z:n=-15,w:s=100,d:a=18,y:r=.42}={}){this.uniforms={uTime:{value:0},uDeep:{value:new ke("#173f4a")},uShallow:{value:new ke("#3c7376")},uSky:{value:new ke("#e7a56b")},uSun:{value:new ke("#ffdca4")},uSunDir:{value:new U(.46,.16,-.87)}};const o=new hn(s,a,28,8);this.mesh=new ge(o,new ai({uniforms:this.uniforms,vertexShader:o1,fragmentShader:l1,transparent:!0,depthWrite:!1})),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.set(t,r,n),this.mesh.renderOrder=2,e.add(this.mesh)}update(e){this.uniforms.uTime.value+=e}}const Qn={};(()=>{const i=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];for(let e=1;e<=7;e++)for(let t=0;t<12;t++)Qn[i[t]+e]=440*Math.pow(2,(t-9)/12+(e-4))})();const h1={menu:{bpm:72,drums:"none",bars:[{chord:["D2","D3","A3","F4"],pad:"choir",bass:"D2",arp:["D4","F4","A4","D5","A4","F4"]},{chord:["A2","A3","E4","C5"],pad:"choir",bass:"A1",arp:["A3","C4","E4","A4","E4","C4"]},{chord:["Bb1","Bb2","F3","D4"],pad:"choir",bass:"Bb1",arp:["Bb3","D4","F4","Bb4","F4","D4"]},{chord:["F2","F3","C4","A4"],pad:"choir",bass:"F1",arp:["F3","A3","C4","F4","C4","A3"]}],melody:["D5","F5","E5","D5","C5","A4","Bb4","A4"]},campaign:{bpm:84,drums:"soft",bars:[{chord:["D2","A2","D3","F3"],pad:"strings",bass:"D2",arp:["D4","A4","F4","A4","D5","A4","F4","E4"]},{chord:["Bb1","F2","Bb2","D3"],pad:"strings",bass:"Bb1",arp:["Bb3","F4","D4","F4","Bb4","F4","D4","C4"]},{chord:["F2","C3","F3","A3"],pad:"strings",bass:"F2",arp:["F4","C5","A4","C5","F5","C5","A4","G4"]},{chord:["C2","G2","C3","E3"],pad:"strings",bass:"C2",arp:["C4","G4","E4","G4","C5","G4","E4","D4"]}],melody:["A4","D5","C5","A4","Bb4","D5","C5","G4"]},battle:{bpm:100,drums:"war",bars:[{chord:["D2","D3","A3","D4","F4"],pad:"choir",bass:"D2",arp:["D2","D2","A2","D2","F2","D2","A2","C3"]},{chord:["Bb1","Bb2","F3","Bb3","D4"],pad:"choir",bass:"Bb1",arp:["Bb1","Bb1","F2","Bb1","D2","Bb1","F2","A2"]},{chord:["C2","C3","G3","C4","E4"],pad:"choir",bass:"C2",arp:["C2","C2","G2","C2","E2","C2","G2","Bb2"]},{chord:["A1","A2","E3","A3","C4"],pad:"choir",bass:"A1",arp:["A1","A1","E2","A1","C2","A1","E2","G2"]}],melody:["D5","D5","F5","E5","D5","C5","Bb4","A4","C5","D5","E5","F5","G5","F5","E5","D5"]},victory:{bpm:96,drums:"victory",bars:[{chord:["D2","A2","D3","F#3","A3"],pad:"choir",bass:"D2",arp:["D4","F#4","A4","D5","A4","F#4"]},{chord:["G2","D3","G3","B3","D4"],pad:"choir",bass:"G2",arp:["G3","B3","D4","G4","D4","B3"]},{chord:["B1","B2","F#3","B3","D4"],pad:"choir",bass:"B1",arp:["B3","D4","F#4","B4","F#4","D4"]},{chord:["A2","E3","A3","C#4","E4"],pad:"choir",bass:"A2",arp:["A3","C#4","E4","A4","E4","C#4"]}],melody:["D5","F#5","A5","F#5","G5","B5","A5","F#5","B5","D6","C#6","A5","E5","A5","C#6","D6"]},defeat:{bpm:60,drums:"toll",bars:[{chord:["D2","A2","D3","F3"],pad:"choir",bass:"D2",arp:["D3","F3","A3","D4"]},{chord:["C2","G2","C3","Eb3"],pad:"choir",bass:"C2",arp:["C3","Eb3","G3","C4"]},{chord:["Bb1","F2","Bb2","D3"],pad:"choir",bass:"Bb1",arp:["Bb2","D3","F3","Bb3"]},{chord:["A1","E2","A2","C#3"],pad:"choir",bass:"A1",arp:["A2","C#3","E3","A3"]}],melody:["D4","F4","E4","D4","C4","Bb3","A3","A3"]}};class d1{constructor(){this.ctx=null,this.ready=!1,this.mode=null,this.musicVolume=.55,this.sfxVolume=.75,this.muted=!1,this.step=0,this.nextStepTime=0,this.timer=null,this.noiseBuf=null,this.brownBuf=null,this.ambient=null,this.ambientGain=null,this.lastSfx={},this.musicGain=null,this.sfxGain=null,this.master=null}init(){if(this.ready){this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:1;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=22,t.ratio.value=5,t.attack.value=.005,t.release.value=.25,this.master.connect(t),t.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVolume*.62,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume*.9,this.sfxGain.connect(this.master),this.reverb=this.ctx.createConvolver();const n=this.ctx.sampleRate*3.2,s=this.ctx.createBuffer(2,n,this.ctx.sampleRate);for(let d=0;d<2;d++){const u=s.getChannelData(d);for(let f=0;f<n;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/n,2.7)}this.reverb.buffer=s,this.reverbGain=this.ctx.createGain(),this.reverbGain.gain.value=.36,this.reverb.connect(this.reverbGain),this.reverbGain.connect(this.master);const a=this.ctx.sampleRate,r=this.ctx.createBuffer(1,a*2,a),o=r.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;this.noiseBuf=r;const l=this.ctx.createBuffer(1,a*4,a),c=l.getChannelData(0);let h=0;for(let d=0;d<c.length;d++)h=(h+.02*(Math.random()*2-1))/1.02,c[d]=h*3.2;if(this.brownBuf=l,this.ready=!0,this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.mode){const d=this.mode;this.mode=null,this.setMusicMode(d)}}catch(e){console.warn("Audio unavailable",e),this.ready=!1}}setVolumes(e,t){this.musicVolume=e,this.sfxVolume=t,this.ready&&(this.musicGain.gain.setTargetAtTime(this.muted?0:e*.62,this.ctx.currentTime,.05),this.sfxGain.gain.setTargetAtTime(this.muted?0:t*.9,this.ctx.currentTime,.05))}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.04)}setMusicMode(e){this.mode!==e&&(this.mode=e,this.ready&&(this.timer&&(clearInterval(this.timer),this.timer=null),e&&(this.step=0,this.nextStepTime=this.ctx.currentTime+.12,this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime),this.musicGain.gain.setTargetAtTime(this.muted?0:this.musicVolume*.62,this.ctx.currentTime,.2),this.timer=setInterval(()=>this._scheduler(),70))))}_scheduler(){if(!this.ready||!this.mode)return;const e=h1[this.mode];if(!e)return;const t=60/e.bpm/4,n=this.ctx.currentTime;this.nextStepTime<n-.5&&(this.nextStepTime=n+.05);let s=0;for(;this.nextStepTime<n+.22&&s++<16;)this._scheduleStep(this.step,this.nextStepTime,e,t),this.nextStepTime+=t,this.step++}_scheduleStep(e,t,n,s){const r=Math.floor(e/16)%n.bars.length,o=e%16,l=n.bars[r],c=this.mode;o===0&&(l.pad==="choir"?(this._choir(t,l.chord,s*16*.98,c==="menu"?.16:.2),this._strings(t,l.chord.slice(0,3),s*16,.055,.45)):(this._strings(t,l.chord,s*16,c==="defeat"?.1:.075,.5),o===0&&this._softPad(t,l.chord[0],s*16,.07)),(c==="battle"||c==="victory")&&Math.floor(e/16)%2===0&&this._hornCall(t+s*.5,l.chord[0],s*4.2,.12),c==="menu"&&(this._hornCall(t,l.chord[0],s*10,.085),this._softPad(t,l.chord[0],s*16,.11)),c==="defeat"&&(this._bell(t+s*0,l.chord[0],.16),this._bell(t+s*8,l.chord[0],.11)));const h=l.arp,d=c==="campaign"||c==="battle"?2:c==="defeat"?4:3;if(o%d===0){const u=Math.floor(o/d)%h.length,f=h[u];c==="campaign"?this._pluck(t,f,.12,.65):c==="menu"?this._pluck(t,f,.07,.7):c==="battle"?this._lowString(t,f,s*1.8,.085):c==="victory"?(this._pluck(t,f,.1,.65),this._lowString(t,f,s*1.8,.05)):this._pluck(t,f,.06,.7)}if(c==="battle"&&(o===0||o===6||o===10)&&r%2===0){const u=n.melody[(Math.floor(e/16)*3+(o===0?0:o===6?1:2))%n.melody.length];this._brass(t,u,s*3.2,.06)}if((c==="victory"||c==="menu")&&(o===0||o===8)){const u=n.melody[(Math.floor(e/16)*2+(o===0?0:1))%n.melody.length];c==="victory"?this._brass(t,u,s*4.5,.085):this._hornCall(t,u,s*5,.045)}if(c==="campaign"&&(o===0||o===10)){const u=n.melody[(Math.floor(e/16)*2+(o===0?0:1))%n.melody.length];this._flute(t,u,s*5.5,.065)}n.drums==="war"?((o===0||o===8)&&this._drum(t,0,.58,.55),(o===3||o===11)&&this._drum(t,1,.36,.42),(o===6||o===14)&&this._drum(t,2,.28,.36),o===12&&this._drum(t,1,.3,.36),o%2===0&&this._tick(t,.035),(o===4||o===12)&&this._tomFill(t,.12)):n.drums==="victory"?((o===0||o===8)&&this._drum(t,0,.5,.5),(o===4||o===12)&&this._drum(t,1,.3,.4),o===14&&this._drum(t,2,.22,.32)):n.drums==="soft"?(o===0&&this._frameDrum(t,.24),o===8&&this._frameDrum(t,.16),(o===6||o===14)&&this._shaker(t,.035)):n.drums==="toll"&&o===0&&this._softPad(t,l.chord[0],s*16,.1)}_env(e,t,n,s,a,r=1e-4){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(a,t+n),e.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),t+n+s)}_noise(e,t,{type:n="bandpass",freq:s=1e3,q:a=1,gain:r=.3,pan:o=0,sweep:l=null,attack:c=.005,brown:h=!1,wet:d=.12}={}){const u=this.ctx;if(!u)return;const f=u.createBufferSource();f.buffer=h?this.brownBuf:this.noiseBuf,f.loop=!0;const p=u.createBiquadFilter();p.type=n,p.frequency.setValueAtTime(s,e),p.Q.value=a,l&&p.frequency.exponentialRampToValueAtTime(Math.max(40,l),e+t);const y=u.createGain();this._env(y,e,c,t,r,1e-4);const g=u.createStereoPanner();if(g.pan.value=o,f.connect(p),p.connect(y),y.connect(g),g.connect(this.sfxGain),d){const v=u.createGain();v.gain.value=d,y.connect(v),v.connect(this.reverb)}f.start(e,Math.random()*1.2),f.stop(e+t+c+.05)}_tone(e,{type:t="sine",freq:n=440,freqEnd:s=null,dur:a=.3,gain:r=.2,pan:o=0,attack:l=.005,wet:c=.15,dest:h=null,detune:d=0}={}){const u=this.ctx;if(!u)return;const f=u.createOscillator();f.type=t,f.frequency.setValueAtTime(n,e),f.detune.value=d,s&&f.frequency.exponentialRampToValueAtTime(Math.max(20,s),e+a);const p=u.createGain();this._env(p,e,l,a,r,1e-4);const y=u.createStereoPanner();if(y.pan.value=o,f.connect(p),p.connect(y),y.connect(h||this.sfxGain),c){const g=u.createGain();g.gain.value=c,p.connect(g),g.connect(this.reverb)}f.start(e),f.stop(e+a+l+.05)}_drum(e,t,n,s=.5){this.ctx;const a=[62,92,140][t]*(.9+Math.random()*.2)*(s+.5);this._tone(e,{type:"sine",freq:a*1.7,freqEnd:a*.45,dur:.36+t*.05,gain:n,attack:.004,wet:.35}),this._tone(e,{type:"triangle",freq:a*1.1,freqEnd:a*.5,dur:.22,gain:n*.5,attack:.003,wet:.2}),this._noise(e,.09,{type:"lowpass",freq:650,gain:n*.35,wet:.25})}_tomFill(e,t){for(let n=0;n<3;n++)this._tone(e+n*.075,{type:"sine",freq:150-n*22,freqEnd:74-n*8,dur:.18,gain:t*(.8+n*.25),wet:.2})}_tick(e,t){this._noise(e,.035,{type:"highpass",freq:5600,gain:t,wet:.05})}_shaker(e,t){this._noise(e,.08,{type:"highpass",freq:4800,gain:t,wet:.1})}_frameDrum(e,t){this._tone(e,{type:"sine",freq:120,freqEnd:68,dur:.32,gain:t,attack:.004,wet:.3}),this._noise(e,.1,{type:"bandpass",freq:320,q:.8,gain:t*.4,wet:.2})}_bell(e,t,n){const s=typeof t=="string"?Qn[t]:146.8;for(const[a,r]of[[.5,.8],[1,1],[1.5,.5],[2.01,.35],[2.67,.22],[4.1,.12]])this._tone(e,{type:"sine",freq:s*a,dur:4.2/(a*.6+.4),gain:n*r*.4,attack:.01,wet:.6,dest:this.musicGain})}_choir(e,t,n,s){const a=this.ctx,r=a.createGain();r.gain.value=s;const o=a.createBiquadFilter();o.type="lowpass",o.frequency.value=1500,o.Q.value=.4;const l=a.createBiquadFilter();l.type="peaking",l.frequency.value=700,l.Q.value=3,l.gain.value=7;const c=a.createBiquadFilter();c.type="peaking",c.frequency.value=1150,c.Q.value=4,c.gain.value=5,r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(s,e+Math.min(1.1,n*.35)),r.gain.setValueAtTime(s,e+n*.72),r.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),o.connect(l),l.connect(c),c.connect(this.musicGain);const h=a.createGain();h.gain.value=.8,c.connect(h),h.connect(this.reverb);for(const d of t){const u=Qn[d]||parseFloat(d);if(u)for(let f=0;f<3;f++){const p=a.createOscillator();p.type=f===0?"sawtooth":"triangle",p.frequency.value=u*(f===0?1:f===1?2:.5)*1,p.detune.value=(f-1)*7+(Math.random()-.5)*6;const y=a.createGain();y.gain.value=f===0?.16:f===1?.1:.14;const g=a.createOscillator();g.frequency.value=4.6+Math.random()*1.2;const v=a.createGain();v.gain.value=4.5,g.connect(v),v.connect(p.detune),g.start(e),g.stop(e+n+.1),p.connect(y),y.connect(r),p.start(e),p.stop(e+n+.15)}}}_strings(e,t,n,s,a=.5){const r=this.ctx,o=r.createGain();o.gain.value=s,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s,e+.7),o.gain.setValueAtTime(s,e+n*.7),o.gain.exponentialRampToValueAtTime(1e-4,e+n);const l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=500+a*1e3,l.Q.value=.5,o.connect(l),l.connect(this.musicGain);const c=r.createGain();c.gain.value=.5,l.connect(c),c.connect(this.reverb);for(const h of t){const d=Qn[h]||parseFloat(h);if(d)for(let u=0;u<2;u++){const f=r.createOscillator();f.type="sawtooth",f.frequency.value=d,f.detune.value=u===0?-6:7;const p=r.createGain();p.gain.value=.12;const y=r.createOscillator();y.frequency.value=5;const g=r.createGain();g.gain.value=.02,y.connect(g),g.connect(p.gain),y.start(e),y.stop(e+n+.05),f.connect(p),p.connect(o),f.start(e),f.stop(e+n+.1)}}}_softPad(e,t,n,s){const a=Qn[t]||73.4;this._tone(e,{type:"sine",freq:a,dur:n,gain:s,attack:Math.min(1.6,n*.3),wet:.2,dest:this.musicGain}),this._tone(e,{type:"triangle",freq:a*2,dur:n,gain:s*.3,attack:Math.min(1.6,n*.3),wet:.2,dest:this.musicGain})}_pluck(e,t,n,s){const a=this.ctx,r=Qn[t]||293.6,o=a.createOscillator();o.type="triangle",o.frequency.value=r;const l=a.createOscillator();l.type="sawtooth",l.frequency.value=r*2.005;const c=a.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+.008),c.gain.exponentialRampToValueAtTime(1e-4,e+1.25);const h=a.createGain();h.gain.value=.18;const d=a.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3200,e),d.frequency.exponentialRampToValueAtTime(700,e+.8),o.connect(c),l.connect(h),h.connect(c),c.connect(d),d.connect(this.musicGain);const u=a.createGain();u.gain.value=.3,d.connect(u),u.connect(this.reverb),o.start(e),l.start(e),o.stop(e+1.4),l.stop(e+1.4)}_lowString(e,t,n,s){const a=this.ctx,r=Qn[t]||73.4,o=a.createOscillator();o.type="sawtooth",o.frequency.value=r;const l=a.createOscillator();l.type="sawtooth",l.frequency.value=r*1.005;const c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(720,e),c.frequency.exponentialRampToValueAtTime(280,e+n);const h=a.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(s,e+.025),h.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(c),l.connect(c),c.connect(h),h.connect(this.musicGain),o.start(e),l.start(e),o.stop(e+n+.05),l.stop(e+n+.05)}_hornCall(e,t,n,s){const a=this.ctx,r=Qn[t]||73.4;for(const[o,l]of[[1,1],[1.5,.5],[2,.42],[3,.16]]){const c=a.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(r*o*.985,e),c.frequency.linearRampToValueAtTime(r*o,e+.25);const h=a.createBiquadFilter();h.type="lowpass",h.frequency.value=680+r*2,h.Q.value=1.2;const d=a.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(s*l,e+Math.min(.35,n*.3)),d.gain.setValueAtTime(s*l,e+n*.72),d.gain.exponentialRampToValueAtTime(1e-4,e+n),c.connect(h),h.connect(d),d.connect(this.musicGain);const u=a.createGain();u.gain.value=.55,d.connect(u),u.connect(this.reverb),c.start(e),c.stop(e+n+.1)}}_brass(e,t,n,s){const a=Qn[t]||440;for(const[r,o]of[[1,1],[2,.5],[3,.2]]){const l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.value=a*r;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(600,e),c.frequency.linearRampToValueAtTime(2300,e+.08),c.frequency.exponentialRampToValueAtTime(800,e+n);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(s*o,e+.05),h.gain.exponentialRampToValueAtTime(1e-4,e+n),l.connect(c),c.connect(h),h.connect(this.musicGain);const d=this.ctx.createGain();d.gain.value=.5,h.connect(d),d.connect(this.reverb),l.start(e),l.stop(e+n+.1)}}_flute(e,t,n,s){const a=Qn[t]||440;this._tone(e,{type:"sine",freq:a,dur:n,gain:s,attack:.12,wet:.55,dest:this.musicGain}),this._tone(e,{type:"triangle",freq:a*2,dur:n,gain:s*.18,attack:.15,wet:.55,dest:this.musicGain})}playSfx(e,t={}){if(!this.ready)return;const s=this.ctx.currentTime+.005,a=Math.max(-.85,Math.min(.85,t.pan||0)),r=(t.gain??1)*(t.dist!=null?Math.max(.08,1/(1+t.dist/26)):1),o={swordClash:.045,shieldBlock:.05,swordHit:.05,arrowWhoosh:.06,arrowImpact:.05,bowShot:.08,battleCry:.2,cheer:.3,horseGallop:.07,fireCrackle:.15,drumHit:.06,step:.12}[e]||.02;if(!(this.lastSfx[e]&&s-this.lastSfx[e]<o))switch(this.lastSfx[e]=s,{...t},e){case"swordClash":{const l=1800+Math.random()*1600;for(const[c,h]of[[1,.18],[1.48,.14],[2.07,.11],[2.91,.07],[3.6,.05]])this._tone(s,{type:"triangle",freq:l*c,freqEnd:l*c*.985,dur:.16+Math.random()*.12,gain:h*r,pan:a,wet:.35});this._noise(s,.07,{type:"bandpass",freq:3600,q:1.2,gain:.28*r,pan:a,wet:.3});break}case"swordHit":this._noise(s,.08,{type:"lowpass",freq:700,q:.8,gain:.3*r,pan:a,wet:.15}),this._tone(s,{type:"triangle",freq:900+Math.random()*500,dur:.12,gain:.1*r,pan:a,wet:.2}),this._tone(s,{type:"sine",freq:130,freqEnd:70,dur:.12,gain:.22*r,pan:a,wet:.1});break;case"shieldBlock":this._noise(s,.11,{type:"lowpass",freq:420,q:1.5,gain:.42*r,pan:a,wet:.1}),this._tone(s,{type:"sine",freq:165,freqEnd:95,dur:.14,gain:.35*r,pan:a,wet:.1}),this._tone(s,{type:"triangle",freq:1400,dur:.05,gain:.05*r,pan:a,wet:.2});break;case"hitFlesh":this._noise(s,.09,{type:"lowpass",freq:320,gain:.36*r,pan:a,wet:.05});break;case"bowShot":this._noise(s,.14,{type:"bandpass",freq:1400,sweep:500,q:1.4,gain:.32*r,pan:a,wet:.2}),this._tone(s,{type:"triangle",freq:220,freqEnd:110,dur:.12,gain:.18*r,pan:a,wet:.15});break;case"arrowWhoosh":this._noise(s,.22,{type:"bandpass",freq:900,sweep:3200,q:2.4,gain:.16*r,pan:a,wet:.15,attack:.04});break;case"arrowImpact":this._noise(s,.06,{type:"bandpass",freq:900,q:2,gain:.25*r,pan:a,wet:.1}),this._tone(s,{type:"sine",freq:190,freqEnd:90,dur:.08,gain:.2*r,pan:a,wet:.05});break;case"crowdRoar":case"chargeCry":{this._crowdVoice(s,r,a,e==="chargeCry"?1.15:.95,1.6);break}case"battleCry":{this._crowdVoice(s,r*.9,a,.8+Math.random()*.35,1);break}case"cheer":{this._cheer(s,r,a);break}case"horn":{for(const[l,c]of[[1,1],[1.5,.55],[2,.42],[3,.18]])this._tone(s,{type:"sawtooth",freq:98*l,dur:1.8,gain:.16*r*c,pan:a,attack:.16,wet:.5,attackCurve:!0});break}case"trebuchetFire":{for(let l=0;l<5;l++)this._noise(s+l*.06,.12,{type:"bandpass",freq:240+l*40,q:2.6,gain:.1*r,pan:a,wet:.2});this._noise(s+.32,.4,{type:"bandpass",freq:500,sweep:1400,q:.9,gain:.36*r,pan:a,wet:.35}),this._tone(s+.3,{type:"sine",freq:95,freqEnd:42,dur:.4,gain:.4*r,pan:a,wet:.25});break}case"trebuchetCreak":{for(let l=0;l<4;l++)this._noise(s+l*.11,.1,{type:"bandpass",freq:190+l*26,q:4,gain:.16*r,pan:a,wet:.3});break}case"stoneImpact":case"explosion":{this._tone(s,{type:"sine",freq:88,freqEnd:28,dur:.75,gain:.65*r,pan:a,wet:.45}),this._noise(s,.85,{type:"lowpass",freq:900,sweep:140,q:.7,gain:.65*r,pan:a,wet:.45,brown:!0}),this._noise(s+.02,.35,{type:"bandpass",freq:1800,q:.8,gain:.28*r,pan:a,wet:.4});for(let l=0;l<6;l++)this._noise(s+.25+Math.random()*.9,.06,{type:"bandpass",freq:500+Math.random()*1500,q:2,gain:.12*r,pan:a,wet:.2});break}case"gateHit":{this._tone(s,{type:"sine",freq:76,freqEnd:34,dur:.5,gain:.62*r,pan:a,wet:.35}),this._noise(s,.35,{type:"lowpass",freq:480,gain:.5*r,pan:a,wet:.25,brown:!0});for(let l=0;l<3;l++)this._noise(s+.02+l*.045,.08,{type:"bandpass",freq:900+l*300,q:2.5,gain:.2*r,pan:a,wet:.3});break}case"gateBreak":{this._tone(s,{type:"sine",freq:70,freqEnd:26,dur:1.1,gain:.8*r,pan:a,wet:.5}),this._noise(s,1.3,{type:"lowpass",freq:1400,sweep:120,q:.8,gain:.7*r,pan:a,wet:.5,brown:!0});for(let l=0;l<9;l++)this._noise(s+.05+Math.random()*.8,.09,{type:"bandpass",freq:500+Math.random()*1700,q:2,gain:.25*r,pan:a,wet:.3});break}case"oilPour":{this._noise(s,1.1,{type:"bandpass",freq:420,sweep:260,q:1.1,gain:.3*r,pan:a,wet:.25,brown:!0,attack:.15}),this._noise(s+.45,1.2,{type:"highpass",freq:2800,gain:.14*r,pan:a,wet:.2,attack:.1});break}case"fireCrackle":{for(let l=0;l<4;l++)this._noise(s+Math.random()*.3,.025+Math.random()*.03,{type:"bandpass",freq:1500+Math.random()*2500,q:1.5,gain:.22*r,pan:a,wet:.1});this._noise(s,.5,{type:"bandpass",freq:500,q:.8,gain:.08*r,pan:a,wet:.2,brown:!0,attack:.1});break}case"ladderClatter":this._noise(s,.18,{type:"bandpass",freq:520,q:2.2,gain:.3*r,pan:a,wet:.25}),this._tone(s,{type:"triangle",freq:240,freqEnd:180,dur:.14,gain:.15*r,pan:a,wet:.2});break;case"horseGallop":this._tone(s,{type:"sine",freq:105,freqEnd:55,dur:.1,gain:.22*r,pan:a,wet:.15}),this._noise(s,.06,{type:"lowpass",freq:500,gain:.16*r,pan:a,wet:.15});break;case"hoofBeat":this._tone(s,{type:"sine",freq:120,freqEnd:60,dur:.09,gain:.24*r,pan:a,wet:.12}),this._noise(s,.05,{type:"lowpass",freq:600,gain:.2*r,pan:a,wet:.1});break;case"step":this._noise(s,.05,{type:"lowpass",freq:380,gain:.14*r,pan:a,wet:.05});break;case"drumHit":this._drum(s,0,.5*r,.5);break;case"hornCall":for(const[l,c]of[[1,1],[1.5,.55],[2,.42],[3,.16]])this._tone(s,{type:"sawtooth",freq:110*l,dur:1.9,gain:.22*r*c,pan:a,attack:.18,wet:.55});break;case"uiClick":this._tone(s,{type:"triangle",freq:420,freqEnd:320,dur:.06,gain:.12,wet:.1,dest:this.musicGain});break;case"uiOpen":this._tone(s,{type:"triangle",freq:260,freqEnd:390,dur:.12,gain:.09,wet:.2,dest:this.musicGain}),this._noise(s,.12,{type:"bandpass",freq:1500,q:1,gain:.045,wet:.15});break;case"uiDeny":this._tone(s,{type:"sawtooth",freq:150,freqEnd:100,dur:.14,gain:.1,wet:.05});break;case"thunder":this._noise(s,.5,{type:"bandpass",freq:2600,q:.8,gain:.22*r,wet:.3}),this._noise(s+.12,3.2,{type:"lowpass",freq:240,q:.6,gain:.55*r,wet:.6,brown:!0,attack:.1});break}}_crowdVoice(e,t,n,s,a){const r=this.ctx;for(let o=0;o<4;o++){const l=e+o*.035+Math.random()*.03,c=(90+Math.random()*42)*s,h=r.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c*.82,l),h.frequency.linearRampToValueAtTime(c*1.14,l+.14),h.frequency.exponentialRampToValueAtTime(c*.72,l+a);const d=r.createBiquadFilter();d.type="bandpass",d.frequency.value=620+Math.random()*180,d.Q.value=2.6;const u=r.createBiquadFilter();u.type="bandpass",u.frequency.value=1100+Math.random()*300,u.Q.value=3.2;const f=r.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.16*t*(.54+Math.random()*.1)*3,l+.08),f.gain.exponentialRampToValueAtTime(1e-4,l+a);const p=r.createStereoPanner();p.pan.value=Math.max(-.9,Math.min(.9,n+(Math.random()-.5)*.35)),h.connect(d),h.connect(u),d.connect(f),u.connect(f),f.connect(p),p.connect(this.sfxGain);const y=r.createGain();y.gain.value=.45,f.connect(y),y.connect(this.reverb),h.start(l),h.stop(l+a+.05);const g=r.createBufferSource();g.buffer=this.noiseBuf,g.loop=!0;const v=r.createBiquadFilter();v.type="bandpass",v.frequency.value=900+Math.random()*500,v.Q.value=1.4;const b=r.createGain();b.gain.setValueAtTime(1e-4,l),b.gain.linearRampToValueAtTime(.035*t,l+.06),b.gain.exponentialRampToValueAtTime(1e-4,l+a*.8),g.connect(v),v.connect(b),b.connect(p),g.start(l,Math.random()),g.stop(l+a)}}_cheer(e,t,n){const s=this.ctx;for(let a=0;a<7;a++){const r=e+Math.random()*.25-.1,o=1.6+Math.random()*1.2,l=130+Math.random()*150,c=s.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(l,r),c.frequency.linearRampToValueAtTime(l*(1.15+Math.random()*.35),r+.35),c.frequency.linearRampToValueAtTime(l*1,r+o);const h=s.createBiquadFilter();h.type="bandpass",h.frequency.value=700+Math.random()*500,h.Q.value=1.8;const d=s.createGain();d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.09*t,r+.22),d.gain.exponentialRampToValueAtTime(1e-4,r+o);const u=s.createStereoPanner();u.pan.value=Math.max(-.9,Math.min(.9,n+(Math.random()-.5)*.6)),c.connect(h),h.connect(d),d.connect(u),u.connect(this.sfxGain);const f=s.createGain();f.gain.value=.6,d.connect(f),f.connect(this.reverb),c.start(r),c.stop(r+o+.05)}this._noise(e,2.2,{type:"bandpass",freq:850,q:.7,gain:.12*t,pan:n,attack:.3,wet:.5})}startAmbience(e="battle"){if(!this.ready)return;this.stopAmbience();const t=this.ctx,n=t.currentTime,s=t.createGain();s.gain.value=1e-4,s.connect(this.sfxGain);const a=t.createBufferSource();a.buffer=this.brownBuf,a.loop=!0;const r=t.createBiquadFilter();r.type=e==="battle"?"bandpass":"lowpass",r.frequency.value=e==="battle"?420:600,r.Q.value=.45;const o=t.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=480,l.Q.value=.6;const c=t.createGain();c.gain.value=.035;const h=t.createOscillator();h.frequency.value=.13;const d=t.createGain();d.gain.value=.045;const u=e==="battle"?.11:.035;s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(u,n+1.6),h.connect(d),d.connect(s.gain),a.connect(r),r.connect(s),s.connect(this.sfxGain),o.connect(l),l.connect(c),c.connect(this.sfxGain),e==="battle"&&r.connect(s),a.start(n),o.start(n),h.start(n),this.ambient={g:s,src:a,wind:o,lfo:h,wf:l,wg:c},this.ambientGain=s}setAmbienceLevel(e){this.ambient&&this.ambient.g.gain.setTargetAtTime(e,this.ctx.currentTime,.4)}stopAmbience(){if(this.ambient){try{const e=this.ctx.currentTime;this.ambient.g.gain.setTargetAtTime(1e-4,e,.15),this.ambient.src.stop(e+.8),this.ambient.wind.stop(e+.8),this.ambient.lfo.stop(e+.8)}catch{}this.ambient=null}}spatial(e,t,n,s=55){const a=e-n.x,r=t-n.z,o=Math.hypot(a,r),l=Math.cos(n.yaw||0),c=-Math.sin(n.yaw||0);return{pan:(o>.01?(a*l+r*c)/o*Math.min(1,o/10):0)*.85,dist:Math.min(o,s),gain:1}}}const Ue=new d1,nc=du,Hn=nc.baseY,_o=nc.frontZ,xs=nc.wallTopY,js=3.15,bs=13.2,qi=-24.5,Ii=-5.5,xo={x:12.4,z1:-82.6,z2:-63.4},bo=[-33,-15.5,15.5,33],xt=(i,e,t)=>Math.max(e,Math.min(t,i)),ea=(i,e,t)=>i+(e-i)*t,fa=(i,e,t)=>{const n=xt((t-i)/(e-i),0,1);return n*n*(3-2*n)},Ms=(i,e)=>Math.atan2(-i,-e),Xe=(i=1,e=0)=>e+Math.random()*(i-e),qh=Math.PI*2;let Ss=null;function or(i,e,t){let n=e-i;for(;n>Math.PI;)n-=qh;for(;n<-Math.PI;)n+=qh;return Math.abs(n)<=t?e:i+Math.sign(n)*t}function xl(i,e){const t=fa(70,110,Math.abs(i))*3.2+fa(80,110,e)*2.2+fa(-70,-100,e)*2.6;return .22*Math.sin(i*.06+.5)*Math.cos(e*.05)+.1*Math.sin((i+e)*.033)+t}function Xh(i){return .05+5.02*xt((Ii-i)/(Ii-qi),0,1)}function Yh(i,e){return e<=-24?Hn:e<=-21?-.9+(Hn+.9)*fa(-24,-21,e):e<=-9?-.9+.1*Math.sin(i*.3):e<=-6?-.9*(1-fa(-9,-6,e)):xl(i,e)}const Zh={clear:{top:"#243c66",horizon:"#f2a35b",sun:"#ffd9a0",cloud:"#e7a077",uCloud:.58,uSunPower:1,fog:"#dba57b",fogD:.0028,hemiSky:"#b9cdf0",hemiGround:"#6d533b",hemiI:.92,sunI:3.3,sunColor:"#ffcf99",exposure:1.08,waterDeep:"#163d49",waterShallow:"#3d7377",waterSky:"#e8a66c",sunDir:[.46,.4,.62],fx:null},overcast:{top:"#46566a",horizon:"#c49b76",sun:"#f0d0a7",cloud:"#857b78",uCloud:.88,uSunPower:.42,fog:"#b9a58f",fogD:.0044,hemiSky:"#a6b6c9",hemiGround:"#5c5146",hemiI:.95,sunI:1.9,sunColor:"#e7c5a4",exposure:1.04,waterDeep:"#263d47",waterShallow:"#5b7a7d",waterSky:"#c2a78f",sunDir:[.35,.5,.6],fx:null},fog:{top:"#5b6673",horizon:"#b8b3a6",sun:"#e6dcc6",cloud:"#8c8f92",uCloud:.82,uSunPower:.3,fog:"#bdb6a8",fogD:.011,hemiSky:"#b6bec7",hemiGround:"#625b50",hemiI:.95,sunI:1.35,sunColor:"#e8dcc4",exposure:1,waterDeep:"#33434a",waterShallow:"#6d7d7c",waterSky:"#b9b2a4",sunDir:[.3,.44,.6],fx:null},rain:{top:"#39424f",horizon:"#8f949a",sun:"#c9d2da",cloud:"#5d656e",uCloud:.98,uSunPower:.18,fog:"#8b9299",fogD:.0062,hemiSky:"#96a4b4",hemiGround:"#4b4740",hemiI:.88,sunI:1.05,sunColor:"#cdd6de",exposure:.98,waterDeep:"#22323b",waterShallow:"#54707a",waterSky:"#8e959c",sunDir:[.25,.55,.58],fx:"rain"},snow:{top:"#7d8ea3",horizon:"#d9dfe6",sun:"#f2f4f8",cloud:"#c3ccd6",uCloud:.9,uSunPower:.45,fog:"#d5dde5",fogD:.0072,hemiSky:"#dbe6f3",hemiGround:"#8d8a84",hemiI:1.05,sunI:1.5,sunColor:"#eef2f8",exposure:1.05,waterDeep:"#3c4f5e",waterShallow:"#8fa5b5",waterSky:"#d3dae2",sunDir:[.34,.46,.6],fx:"snow"}},u1={infantry:"⚔",ranged:"➶",cavalry:"♞",special:"✦"};class f1{constructor(e,t,n={}){this.container=e,this.cfg=t,this.cb=n,this.canvas=e.querySelector("#battle-canvas"),this.quality=t.quality||"high",this.hasCastle=t.type!=="field",this.isSiege=t.type==="siege"||t.type==="defense",this.finishTime=0,this.finished=!1,this.resultSent=!1,this.paused=!1,this.time=0,this.timeLeft=t.timeLimit||(t.type==="field"?420:480),this.arrowPool=[],this.arrows=[],this.shake=0,this.messages=[],this.stats={playerKills:0,enemyKills:0},this.playerSide="player",this.enemySide="enemy",this.playerRole=t.side,this.enemyRole=t.side==="attacker"?"defender":"attacker",this.attackerSide=t.side==="attacker"?"player":"enemy",this.defenderSide=this.attackerSide==="player"?"enemy":"player",this.defenderFaction=typeof t.defenderFaction=="string"?Ze[t.defenderFaction]||Ze.aldermere:t.defenderFaction||Ze[t.enemyFaction]||Ze.aldermere,this.attackerFaction=typeof t.attackerFaction=="string"?Ze[t.attackerFaction]||Ze.aldermere:t.attackerFaction||Ze[t.playerFaction]||Ze.aldermere,this.playerFaction=t.playerFaction,this.enemyFaction=t.enemyFaction,this.weatherKey=Zh[t.weather]?t.weather:"clear",this.weather=Zh[this.weatherKey],this.gateOpen=!1,this.gateBroken=!1,this.gateHp=300,this.gateMaxHp=300,this.gateOpening=0,this.breaches=new Map,this.walls=[],this.siege={ram:null,trebuchets:[],ladders:[]},this.rockets=[],this.companies={player:[],enemy:[]},this.selected=[],this.camMode="commander",this.camTarget=new U(0,0,10),this.camYaw=0,this.camPitch=.46,this.camDist=90,this.heroYaw=0,this.heroPitch=.22,this.keys={},this.mouse={x:0,y:0,down:!1,dragging:!1,moved:0,lastX:0,lastY:0},this.rallyCd=0,this.avatarHp=100,this.koTimer=0,this.avatarSt={x:0,y:0,z:52,heading:0,moveAmt:0,phase:0,attackT:0,time:0,gallop:0},this.attackCd=0,this.hurtCd=0,this.hudTimer=0,this.retargetTimer=0,this.frameHandle=0,this.lastFrame=0,this.disposed=!1}init(){const e=performance.now(),t=C=>{(this._prof=this._prof||{})[C]=Math.round(performance.now()-e)},n=this.cfg,s=this.weather;let a=!1,r="";try{const C=document.createElement("canvas"),w=C.getContext("webgl2")||C.getContext("webgl");if(w){const P=w.getExtension("WEBGL_debug_renderer_info");r=String(P?w.getParameter(P.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER)||""),a=/llvmpipe|swiftshader|softpipe|software/i.test(r),w.getExtension("WEBGL_lose_context")?.loseContext()}}catch{}this.software=a,this.gpuName=r,document.body.classList.toggle("lite-render",a),Q_(a),a&&(this.quality="low");const o=this.quality;let l=Ss;if(!l)l=new go({canvas:this.canvas,antialias:o!=="low",powerPreference:"high-performance"}),Ss=l;else try{l.getContext().isContextLost()&&(Ss=null,l=new go({canvas:this.canvas,antialias:o!=="low",powerPreference:"high-performance"}),Ss=l)}catch{Ss=null,l=new go({canvas:this.canvas,antialias:o!=="low",powerPreference:"high-performance"}),Ss=l}const c=this.container.clientWidth||window.innerWidth,h=this.container.clientHeight||window.innerHeight;let d=Math.min(window.devicePixelRatio||1,o==="low"?1:1.6);a&&(d=Math.min(d,Math.sqrt(23e4/Math.max(1,c*h)))),l.setPixelRatio(d),this.basePixelRatio=d,l.outputColorSpace=vn,l.toneMapping=Il,l.toneMappingExposure=s.exposure,l.shadowMap.enabled=!a,l.shadowMap.type=o==="low"?oa:ld,this.renderer=l,t("renderer");const u=new N0;u.fog=new $l(new ke(s.fog),s.fogD),u.background=new ke(s.fog),this.scene=u;const f=new Wn(48,1,.3,1400);this.camera=f,t("scene");const p=new Lp(new ke(s.hemiSky),new ke(s.hemiGround),s.hemiI);u.add(p),this.hemi=p;const y=new U(...s.sunDir).normalize(),g=new Np(new ke(s.sunColor),s.sunI);g.position.copy(y).multiplyScalar(130).add(new U(0,0,6)),g.target.position.set(0,0,6),u.add(g.target),g.castShadow=!a;const v=o==="low"?1024:2048;g.shadow.mapSize.set(v,v),g.shadow.camera.left=-88,g.shadow.camera.right=88,g.shadow.camera.top=86,g.shadow.camera.bottom=-72,g.shadow.camera.near=10,g.shadow.camera.far=320,g.shadow.bias=-6e-4,g.shadow.normalBias=.035,u.add(g),this.sun=g;const b=new r1(u);b.setTargets({uTop:new ke(s.top),uHorizon:new ke(s.horizon),uSunColor:new ke(s.sun),uCloudColor:new ke(s.cloud),uCloud:s.uCloud,uSunPower:s.uSunPower,sunDir:y}),b.snap(),this.sky=b;const x=this.hasCastle?Yh:xl;this.rawY=x;const _=(C,w)=>this.groundY(C,w),A=n.season||"summer";if(this.terrain=B_(_,A,a?72:150),u.add(this.terrain),t("terrain"),z_(u,x,A,a?.45:o==="low"?.65:.95),G_(u),o!=="low"&&!a&&H_(u,x),t("forest"),this.village=O_(u,A),pi(this.village),t("village"),this.hasCastle){this.castle=k_(this.defenderFaction,n.layout||0,{tiers:n.tiers}),pi(this.castle,{exclude:new Set([this.castle.userData.gateGroup,this.castle.userData.gateDebris])}),u.add(this.castle),this.gateMaxHp=this.gateHp=300+(n.fortLevel||2)*22;for(const F of Object.values(this.castle.userData.sections))F.maxHp=F.hp=250+(n.fortLevel||2)*24,F.hp=F.maxHp,this.walls.push(F);this.water=new c1(u,{x:0,z:-15,w:bs*2,d:18,y:.42});for(const F of["uDeep","uShallow","uSky","uSun"]){const V={uDeep:"waterDeep",uShallow:"waterShallow",uSky:"waterSky",uSun:"sun"};this.water.uniforms[F].value.set(s[V[F]])}this.water.uniforms.uSunDir.value.copy(y);const C=new Mt;C.name="drawbridge";const w=Math.hypot(Ii-qi,5.02),P=Math.atan2(5.02,Ii-qi),D=new ht({color:"#8a6a48",roughness:.9,map:dn(en().wood,2,8),bumpMap:dn(en().woodBump,2,8),bumpScale:.6}),L=new ge(new se(js*2,.3,w+.6),D);L.position.set(0,2.42,(qi+Ii)/2),L.rotation.x=P,L.castShadow=!0,L.receiveShadow=!0,C.add(L);const z=new ht({color:"#5d4530",roughness:.95});for(const F of[-1,1]){const V=new ge(new se(.34,.5,w+.4),z);V.position.set(F*(js-.15),2.86,(qi+Ii)/2),V.rotation.x=P,V.castShadow=!0,C.add(V);for(let H=0;H<=6;H++){const ee=ea(qi,Ii,H/6),Y=new ge(new se(.22,1.25,.22),z);Y.position.set(F*(js-.15),Xh(ee)+.62,ee),Y.castShadow=!0,C.add(Y)}}pi(C),u.add(C)}if(t("castle"),this.hasCastle)this.allyCamp=vo(Ze[this.attackerSide==="player"?this.playerFaction:this.enemyFaction],u),pi(this.allyCamp);else{this.allyCamp=vo(this.playerRole==="attacker"?Ze[this.playerFaction]:Ze[this.enemyFaction],u);const C=vo(this.playerRole==="attacker"?Ze[this.enemyFaction]:Ze[this.playerFaction],u);C.rotation.y=Math.PI,C.position.z=-124,pi(this.allyCamp),pi(C)}if(t("camp"),this.smoke=new yo(u,{max:o==="low"?180:420,gravity:.35,drag:.9,grow:.4,map:"smoke"}),this.sparks=new yo(u,{max:o==="low"?100:220,additive:!0,gravity:-6,drag:.6,grow:0,map:"glow"}),this.dust=new yo(u,{max:o==="low"?140:320,gravity:-.4,drag:1.4,grow:.8,map:"soft"}),this.initWeatherFX(),this.smoke){const C=this.allyCamp?.userData?.firePoints||[];this.firePoints=C.map(w=>w.clone());for(let w=0;w<(this.castle?.userData.fires||[]).length;w++)this.firePoints.push(this.castle.userData.fires[w].clone())}else this.firePoints=[];const M=new be(.018,.018,.95,4);M.translate(0,.475,0);const m=new ha({color:"#2a2016"});this.arrowMesh=new Yi(M,m,360),this.arrowMesh.frustumCulled=!1,this.arrowMesh.count=0,u.add(this.arrowMesh),this.deployArmies(),t("deploy"),this.avatar=new t1(Ze[this.playerFaction],u),this.avatar.setVisible(!0);const S=this.avatarSpawn();Object.assign(this.avatarSt,{x:S.x,y:this.groundY(S.x,S.z)+.02,z:S.z,heading:this.playerRole==="attacker"?0:Math.PI}),this.heroYaw=this.playerRole==="attacker"?0:Math.PI,this.camYaw=this.playerRole==="attacker"?0:Math.PI,this.camTarget.set(0,2,this.playerRole==="attacker"?14:-12),this.isSiege&&this.setupSiege(),t("avatar"),this.bindEvents(),this.resize(),t("resize"),Ue.init(),t("audio"),Ue.setMusicMode("battle"),Ue.startAmbience("battle"),this.applyAudioVolumes(),this.cb.onMessage&&this.feed(this.objectiveText(),""),this.initMs=Math.round(performance.now()-e),window.__lastBattleInitMs=this.initMs}applyAudioVolumes(){const e=this.cfg.settings||{};Ue.setVolumes(e.music??.55,e.sfx??.75),Ue.setMuted(!!e.muted)}initWeatherFX(){const e=this.weather.fx;if(!e||this.quality==="low")return;const t=e==="rain"?1300:900,n=new Float32Array(t*3);for(let o=0;o<t;o++)n[o*3]=(Math.random()-.5)*90,n[o*3+1]=Math.random()*34,n[o*3+2]=(Math.random()-.5)*90;const s=new tn;s.setAttribute("position",new nn(n,3));const a=e==="rain"?new dl({color:"#c8d4e2",size:.14,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0}):new dl({color:"#ffffff",size:.42,transparent:!0,opacity:.85,depthWrite:!1,map:en().soft,sizeAttenuation:!0}),r=new Ud(s,a);r.frustumCulled=!1,this.scene.add(r),this.weatherFX={kind:e,pts:r,pos:n,N:t}}avatarSpawn(){return this.hasCastle?this.playerRole==="attacker"?{x:0,z:52}:{x:0,z:-40}:{x:0,z:this.playerRole==="attacker"?44:-44}}deployArmies(){const e=this.cfg;this.world=new Mt,this.world.name="armies",this.scene.add(this.world),this.allSoldiers=[],this.countScale=(e.countScale??.85)*(this.software?.85:1);const t=this.hasCastle&&this.playerRole==="defender",n=this.hasCastle&&this.enemyRole==="defender";this.deployRoster("player",e.playerRoster||{},this.playerFaction,t?"castle":this.hasCastle?"fieldAttack":this.playerRole==="defender"?"fieldDefend":"fieldAttack"),this.deployRoster("enemy",e.enemyRoster||{},this.enemyFaction,n?"castle":this.hasCastle?"fieldAttack":this.enemyRole==="defender"?"fieldDefend":"fieldAttack");for(const s of["player","enemy"])this.companies[s].length&&(this.hasCastle&&this.roles(s)==="defender"?this.arrangeDefenders(s):this.arrangeField(s))}roles(e){return e==="player"?this.playerRole:this.enemyRole}deployRoster(e,t,n,s){const a=Ze[n]||Ze.aldermere,r={infantry:[],ranged:[],cavalry:[],special:[]};let o=0;for(const[l,c]of Object.entries(t)){const h=xn[l];if(!(!h||!Array.isArray(c)))for(const d of c){const u=Math.max(.12,Math.min(1,d?.strength??1)),f=xt(Math.round(h.count*u*this.countScale),3,18),p=r[h.cls]?h.cls:"infantry",y=this.makeCompany(e,l,h,n,a,f,u,o++);r[p].push(y),this.companies[e].push(y)}}this.lastByKind=this.lastByKind||{},this.lastByKind[e]=r}makeCompany(e,t,n,s,a,r,o,l){const c=n.cls==="cavalry",h=(n.ranged||0)>0&&(n.range||0)>0,d={id:`${e}_${t}_${l}`,side:e,type:t,unit:n,factionId:s,faction:a,soldiers:[],initial:r,aliveCount:r,morale:xt(76+((n.morale||55)-55)*.35,40,98),strength0:o,selected:!1,mode:"hold",anchor:{x:0,z:0},facing:0,targetCompany:null,ranged:h,range:h?(n.range||0)*.74:0,speed:(n.speed||4.2)*1.02,meleeReach:c?3.15:2.05,fireInterval:n.id.includes("crossbow")?4.2:n.id.includes("longbow")?2.5:2.8,cav:c,wall:null,routed:!1,dead:!1,batch:null,index:l,charging:!1};for(let u=0;u<r;u++){const f=Math.round(n.hp*1.28),p={x:0,y:0,z:0,heading:0,hp:f,maxHp:f,alive:!0,cooldown:Xe(2.2,.2),attackT:0,moveAmt:0,phase:Xe(6,0),weaponTilt:0,aiming:!1,retarget:Xe(.9,0),target:null,targetT:0,company:d,idx:u,climbing:!1,climbT:0,ladder:null,onWall:!1,wallSec:null,moving:!1,speed:d.speed*Xe(1.07,.93),wallX:0,wallZ:0};d.soldiers.push(p),this.allSoldiers.push(p)}return d.batch=new gn(n,a,r,{group:this.world,castShadow:this.quality!=="low"}),d.batch.mesh=d.batch.parts[0].mesh,d}formationCols(e,t){return xt(Math.ceil(Math.sqrt(e*(t?2.4:1.9))),2,6)}placeInFormation(e,t,n,s,a=0){const r=this.formationCols(e.initial,e.cav),o=e.cav?1.9:1.28,l=e.cav?2.6:1.5,c=Math.cos(s),h=Math.sin(s);for(let d=0;d<e.soldiers.length;d++){const u=e.soldiers[d];if(u.onWall)continue;const f=d+a,p=f%r,y=Math.floor(f/r),g=(p-(r-1)/2)*o,v=y*l,b=t+g*c+v*h,x=n-g*h+v*c;u.x=b,u.z=x,u.y=this.groundY(b,x)+(e.cav,0),u.heading=s}}arrangeField(e){const n=this.roles(e)==="attacker",s=this.lastByKind[e],a=n?0:Math.PI,r=this.hasCastle?n?40:-40:n?26:-26,o=n?-1:1,l=s.ranged.length;s.ranged.forEach((h,d)=>{const u=l===1?0:-24+d/(l-1)*48,f=r+(n?12:-12)+Math.floor(d/4)*5*(n?1:-1);h.anchor={x:xt(u,-30,30),z:f},h.facing=a,h.mode="hold",this.placeInFormation(h,h.anchor.x,h.anchor.z,a)});const c=s.infantry.length;s.infantry.forEach((h,d)=>{const u=Math.floor(d/5),f=d%5,p=Math.min(5,Math.max(1,c-u*5)),y=p===1?0:-22+f/(p-1)*44,g=r+o*(u*8);h.anchor={x:y,z:g},h.facing=a,h.mode="hold",this.placeInFormation(h,y,g,a)}),s.cavalry.forEach((h,d)=>{const f=(d%2===0?-1:1)*(31+Math.floor(d/2)*6),p=r+(n?15:-15)+o*Math.floor(d/2)*4;h.anchor={x:f,z:p},h.facing=a,h.mode="hold",this.placeInFormation(h,f,p,a)}),s.special.forEach((h,d)=>{const u=-8+d*8,f=r-(n?1:-1)*20+o*4;h.anchor={x:u,z:f},h.facing=a,h.mode="hold",this.placeInFormation(h,u,f,a)})}arrangeDefenders(e){const t=this.lastByKind[e];t.infantry.forEach((s,a)=>{const r=-20+a%5*10,o=-35.5-Math.floor(a/5)*6.5;s.anchor={x:r,z:o},s.facing=Math.PI,s.mode="hold",this.placeInFormation(s,r,o,Math.PI)}),t.cavalry.forEach((s,a)=>{const r=-15+a%4*10,o=-52-Math.floor(a/4)*6;s.anchor={x:r,z:o},s.facing=Math.PI,s.mode="hold",this.placeInFormation(s,r,o,Math.PI)}),t.special.forEach((s,a)=>{const r=-6+a*6,o=-58;s.anchor={x:r,z:o},s.facing=Math.PI,s.mode="hold",this.placeInFormation(s,r,o,Math.PI)});const n=t.ranged.length;t.ranged.forEach((s,a)=>{if(a%3!==2&&n>0&&this.walls.length>0){const o=this.walls[a%this.walls.length];s.anchor={x:o.cx,z:-38},s.facing=Math.PI,s.mode="hold",s.wall=!0,s.wallSectionId=o.id;const l=s.soldiers.length,c=Math.min(4,Math.ceil(l/2)),h=Math.min(o.w-4.5,7.6);s.soldiers.forEach((d,u)=>{const f=u%c,p=Math.floor(u/c);d.onWall=!0,d.wallSec=o.id,d.x=xt(o.cx+(f-(c-1)/2)*(h/3),o.x0+1.4,o.x1-1.4),d.z=-27.25-p*.85,d.y=xs+.12,d.wallX=d.x,d.wallZ=d.z,d.heading=Math.PI})}else{const o=-14+a%4*9,l=-47-Math.floor(a/4)*5;s.anchor={x:o,z:l},s.facing=Math.PI,s.mode="hold",this.placeInFormation(s,o,l,Math.PI)}})}setupSiege(){this.attackerSide,Ze[this.attackerFaction]||Ze.aldermere,this.cfg.fortLevel;const e=new Mt,t=Gh("ram");pi(t,{exclude:new Set([t.userData?.log])}),e.add(t),e.position.set(0,.02,34),this.scene.add(e),this.siege.ram={group:e,mesh:t,z:34,stopZ:-22.4,arrived:!1,hitTimer:1.2,swing:0,hp:100};const n=[-17,17];for(let s=0;s<2;s++){const a=Gh("trebuchet");pi(a,{exclude:new Set([a.userData?.arm])}),a.position.set(n[s],.1,63),a.rotation.y=s===0?-.06:.06,this.scene.add(a),this.siege.trebuchets.push({mesh:a,x:n[s],z:63,timer:4.5+s*3.2,armT:-1,targetX:0})}for(const s of bo){const a=this.buildLadder(s);this.scene.add(a),this.siege.ladders.push({x:s,group:a})}}buildLadder(e){const t=new Mt,n=new ht({color:"#8b6a44",roughness:.92}),s=11.2;for(const a of[-.42,.42]){const r=new ge(new se(.14,s,.14),n);r.position.set(a,s/2,0),r.castShadow=!0,t.add(r)}for(let a=0;a<17;a++){const r=new ge(new be(.055,.055,.95,5),n);r.rotation.z=Math.PI/2,r.position.set(0,.5+a*.63,0),r.castShadow=!0,t.add(r)}return t.position.set(e,Hn,-24.65),t.rotation.x=-.24,pi(t),t}bindEvents(){const e=this.canvas;this._ev=[];const t=(s,a,r,o)=>{s.addEventListener(a,r,o),this._ev.push([s,a,r,o])};t(window,"resize",()=>this.resize()),t(window,"keydown",s=>{s.target&&["INPUT","TEXTAREA","SELECT"].includes(s.target.tagName)||(this.keys[s.code]=!0,s.code==="Space"&&(s.preventDefault(),this.camMode==="hero"&&this.playerAttack()),s.code==="KeyC"&&this.toggleCamera(),s.code==="Digit0"&&this.selectAll(),/^Digit[1-9]$/.test(s.code)&&this.selectByIndex(parseInt(s.code.slice(5),10)-1,s.shiftKey),s.code==="KeyQ"&&this.cmd("advance"),s.code==="KeyE"&&this.cmd("charge"),s.code==="KeyF"&&this.cmd("hold"),s.code==="KeyR"&&this.cmd("assault"),s.code==="KeyG"&&this.cmd("rally"),s.code==="Escape"&&(s.preventDefault(),this.cb.onPauseRequest?.()))}),t(window,"keyup",s=>{this.keys[s.code]=!1}),t(window,"blur",()=>{this.keys={},this.mouse.down=!1});const n=s=>{const a=e.getBoundingClientRect();return{x:s.clientX-a.left,y:s.clientY-a.top}};t(e,"contextmenu",s=>s.preventDefault()),t(e,"pointerdown",s=>{e.setPointerCapture?.(s.pointerId);const a=n(s);this.mouse.down=!0,this.mouse.button=s.button,this.mouse.downX=a.x,this.mouse.downY=a.y,this.mouse.lastX=a.x,this.mouse.lastY=a.y,this.mouse.moved=0,this.mouse.x=a.x,this.mouse.y=a.y}),t(e,"pointermove",s=>{const a=n(s),r=a.x-this.mouse.lastX,o=a.y-this.mouse.lastY;this.mouse.x=a.x,this.mouse.y=a.y,this.mouse.down&&(this.mouse.moved+=Math.abs(r)+Math.abs(o),this.camMode==="commander"?this.mouse.button===0&&this.mouse.moved>8?this.camYaw-=r*.005:(this.mouse.button===1||this.mouse.button===2)&&(this.camTarget.x-=Math.cos(this.camYaw)*r*.09,this.camTarget.z+=Math.sin(this.camYaw)*r*.09,this.camTarget.x-=Math.sin(this.camYaw)*o*.09,this.camTarget.z-=Math.cos(this.camYaw)*o*.09):(this.heroYaw-=r*.0052,this.heroPitch=xt(this.heroPitch+o*.003,.05,.85))),this.mouse.lastX=a.x,this.mouse.lastY=a.y}),t(e,"pointerup",s=>{const a=this.mouse.down,r=this.mouse.moved;if(this.mouse.button,this.mouse.down=!1,!a||r>9)return;const o=n(s);if(s.button===0){if(this.camMode==="hero"){this.playerAttack();return}const l=this.companyAt(o.x,o.y,"player");if(l){this.selectCompany(l,s.shiftKey);return}const c=this.companyAt(o.x,o.y,"enemy");if(c&&this.selected.length){this.issueCharge(c);return}s.shiftKey||this.clearSelection()}else s.button===2&&this.commandAtScreen(o.x,o.y)}),t(e,"wheel",s=>{s.preventDefault();const a=Math.exp(s.deltaY*.0011);this.camMode==="commander"?this.camDist=xt(this.camDist*a,16,135):this.camDistHero=xt((this.camDistHero||9.4)*a,5.5,20)},{passive:!1}),t(e,"pointerleave",()=>{this.mouse.down=!1})}resize(){const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),t*(this.renderer.getPixelRatio,1)*.9;const n=t*this.renderer.getPixelRatio()/(2*Math.tan(x0.degToRad(this.camera.fov/2)));this.smoke&&this.smoke.setScale(n),this.sparks&&this.sparks.setScale(n),this.dust&&this.dust.setScale(n)}projectToScreen(e,t,n){const s=new U(e,t,n).project(this.camera);return s.z>1||s.z<-1?null:{x:(s.x*.5+.5)*this.container.clientWidth,y:(-s.y*.5+.5)*this.container.clientHeight}}companyCentroid(e){let t=0,n=0,s=0,a=0;for(const r of e.soldiers)r.alive&&(t+=r.x,a+=r.y,n+=r.z,s++);return s?{x:t/s,y:a/s,z:n/s,n:s}:null}companyAt(e,t,n){let s=null,a=52;for(const r of this.companies[n]){if(r.dead)continue;const o=this.companyCentroid(r);if(!o)continue;const l=this.projectToScreen(o.x,o.y+(r.cav?2.6:1.5),o.z);if(!l)continue;const c=Math.hypot(l.x-e,l.y-t),h=xt(2600/Math.max(8,this.camera.position.distanceTo(new U(o.x,o.y,o.z))),30,90);c<Math.min(a+20,h+16)&&c<a+20&&(a=c,s=r)}return s}rayToGround(e,t,n=0){const s=new ye(e/this.container.clientWidth*2-1,-(t/this.container.clientHeight)*2+1),a=new Up;a.setFromCamera(s,this.camera);let r=0;const o=a.ray.origin,l=a.ray.direction;let c=null;for(let h=0;h<500;h++){r+=.9;const d=o.x+l.x*r,u=o.y+l.y*r,f=o.z+l.z*r;if(u<-30)break;if(u<=this.groundY(d,f)+.05){if(c){const p=(c.y-this.groundY(c.x,c.z))/Math.max(.001,c.y-this.groundY(c.x,c.z)-(u-this.groundY(d,f)));return{x:ea(c.x,d,p),z:ea(c.z,f,p)}}return{x:d,z:f}}if(Math.abs(d)>200||Math.abs(f)>220)break;c={x:d,y:u,z:f}}if(Math.abs(l.y)>.001){const h=(n-o.y)/l.y;if(h>0){const d=o.x+l.x*h,u=o.z+l.z*h;return{x:xt(d,-100,100),z:xt(u,-95,110)}}}return null}selectCompany(e,t=!1){if(!(!e||e.dead||e.side!=="player")){if(!t)for(const n of this.selected)n.selected=!1;t&&e.selected?e.selected=!1:e.selected=!0,this.selected=this.companies.player.filter(n=>n.selected&&!n.dead),Ue.playSfx("uiClick"),this.emitHud(!0)}}selectByIndex(e,t){const n=this.companies.player[e];n&&!n.dead&&this.selectCompany(n,t)}selectAll(){for(const e of this.companies.player)e.selected=!e.dead;this.selected=this.companies.player.filter(e=>e.selected),Ue.playSfx("uiClick"),this.emitHud(!0)}clearSelection(){for(const e of this.selected)e.selected=!1;this.selected=[],this.emitHud(!0)}commandAtScreen(e,t){if(!this.selected.length)return;const n=this.companyAt(e,t,"enemy");if(n){this.issueCharge(n);return}const s=this.companyAt(e,t,"player");if(s){this.selectCompany(s,!1);return}const a=this.rayToGround(e,t);a&&this.issueMove(a.x,a.z)}issueMove(e,t){const n=this.selected.filter(s=>!s.routed&&!s.dead);n.length&&(e=xt(e,-72,72),t=xt(t,this.hasCastle?-84:-70,88),n.forEach((s,a)=>{const r=n.length>1?this.blobOffset(a,n.length):{x:0,z:0};s.mode="advance",s.targetCompany=null,s.charging=!1,s.moveTarget={x:xt(e+r.x,-74,74),z:xt(t+r.z,this.hasCastle?-84:-70,88)},s.facing=Ms(s.moveTarget.x-s.anchor.x,s.moveTarget.z-s.anchor.z)}),this.marker=this.marker||this.makeMarker(),this.marker.position.set(e,this.groundY(e,t)+.12,t),this.marker.visible=!0,this.markerT=1.2,Ue.playSfx("uiClick"),this.emitHud(!0))}blobOffset(e,t){if(t<=1)return{x:0,z:0};const n=Math.ceil(Math.sqrt(t));return{x:(e%n-(n-1)/2)*6.5,z:(Math.floor(e/n)-(Math.ceil(t/n)-1)/2)*5.5}}makeMarker(){const e=new Mt,t=new ge(new wr(.7,1.05,28),new ha({color:"#f3d98d",transparent:!0,opacity:.85,side:yn,depthWrite:!1}));t.rotation.x=-Math.PI/2,e.add(t);const n=new ge(new wr(1.7,1.9,28),new ha({color:"#f3d98d",transparent:!0,opacity:.45,side:yn,depthWrite:!1}));return n.rotation.x=-Math.PI/2,e.add(n),this.scene.add(e),e.visible=!1,e}issueCharge(e){const t=this.selected.filter(s=>!s.routed&&!s.dead);if(!t.length)return;for(const s of t)s.mode="charge",s.charging=!0,s.moveTarget=null,s.targetCompany=e||this.nearestEnemyCompany(s);const n=e?e.unit.name:"the enemy";this.feed(`Orders: charge ${n}!`,"war"),Ue.playSfx("chargeCry",{gain:.55}),this.emitHud(!0)}nearestEnemyCompany(e){const t=this.companyCentroid(e);if(!t)return null;let n=null,s=1e9;for(const a of this.companies.enemy){if(a.dead||a.routed)continue;const r=this.companyCentroid(a);if(!r)continue;const o=Math.hypot(r.x-t.x,r.z-t.z);o<s&&(s=o,n=a)}return n}cmd(e){Ue.init();let t=this.selected.filter(s=>!s.routed&&!s.dead);if(e==="rally"){this.doRally();return}if(!t.length&&(t=this.companies.player.filter(s=>!s.dead)),!!t.length){if(e==="hold"){for(const s of t){let a=0,r=0,o=0;for(const l of s.soldiers)l.alive&&!l.onWall&&(a+=l.x,r+=l.z,o++);o&&(s.anchor.x=a/o,s.anchor.z=r/o),s.mode="hold",s.moveTarget=null,s.targetCompany=null,s.charging=!1}this.feed("Orders: hold the line!","")}else if(e==="advance"){let s=0,a=0,r=0;for(const o of this.companies.enemy){if(o.dead||o.routed)continue;const l=this.companyCentroid(o);l&&(s+=l.x,a+=l.z,r++)}r?(s/=r,a/=r):(s=0,a=-34),t.forEach((o,l)=>{const c=this.companyCentroid(o)||o.anchor,h=s-c.x,d=a-c.z,u=Math.hypot(h,d)||1,f=Math.min(22,Math.max(4,u*.45)),p=t.length>1?this.blobOffset(l,t.length):{x:0,z:0};o.mode="advance",o.charging=!1,o.targetCompany=null,o.moveTarget={x:xt(c.x+h/u*f+p.x,-74,74),z:xt(c.z+d/u*f+p.z,this.hasCastle?-84:-70,88)},o.facing=Ms(h,d)}),this.feed("Orders: advance!","")}else if(e==="charge"){const s=t[0],a=this.nearestEnemyCompany(s);this.issueCharge(a);return}else if(e==="assault"){for(const s of t)s.mode="assault",s.charging=!1,s.targetCompany=null,s.moveTarget=null;this.feed(this.roles("player")==="attacker"?"Orders: storm the walls! Ladders forward!":"Orders: sally out and drive them back!","war"),Ue.playSfx("hornCall",{gain:.5})}this.emitHud(!0)}}doRally(){if(this.rallyCd>0){Ue.playSfx("uiDeny");return}this.rallyCd=22;const e=this.avatarSt.x,t=this.avatarSt.z;let n=0;for(const s of this.companies.player){if(s.dead)continue;const a=this.companyCentroid(s);if(!a)continue;const r=Math.hypot(a.x-e,a.z-t);if(!(r>42)&&(n++,!(s.routed&&r>26)&&(s.morale=Math.min(100,s.morale+20),s.routed))){s.routed=!1,s.mode="hold";for(const o of s.soldiers)o.target=null;this.feed(`${s.unit.name} rallies to your banner!`,"good")}}Ue.playSfx("horn",{gain:.7}),this.feed(n?`Rallying cry! ${n} companies take heart.`:"You rally your guard.","good"),this.spawnBurst(e,this.groundY(e,t)+.4,t,22,[1,.85,.45],[.9,.7,.2],1.1,.3,2.2,this.sparks),this.emitHud(!0)}toggleCamera(){this.koTimer>0||(this.camMode=this.camMode==="commander"?"hero":"commander",Ue.playSfx("uiOpen"),this.emitHud(!0))}start(){this.clock=new kp,this.lastHudKey="",this._lastFrameMs=performance.now();const e=1/30,t=()=>{if(this.disposed)return;this.frameHandle=requestAnimationFrame(t);const n=performance.now(),s=Math.min(.45,Math.max(0,(n-this._lastFrameMs)/1e3));if(this._lastFrameMs=n,!this.paused){let a=s,r=0;for(;a>1e-4&&r<14;){const o=Math.min(e,a);this.update(o),a-=o,r++}}this.updateCamera(s||e),this.renderer.render(this.scene,this.camera)};this.frameHandle=requestAnimationFrame(t)}update(e){if(this.time+=e,this.updateAmbientFX(e),this.finished){this.finishTime+=e,this.updateParticles(e),this.updateArrows(e),this.updateSiege(e,!0);for(const t of[...this.companies.player,...this.companies.enemy])t.batch.update(t.soldiers,this.time,e);!this.resultSent&&this.finishTime>1.6&&(this.resultSent=!0,this.cb.onEnd?.(this.buildResult()));return}this.timeLeft=Math.max(0,this.timeLeft-e),this.rallyCd=Math.max(0,this.rallyCd-e),this.attackCd=Math.max(0,this.attackCd-e),this.markerT>0&&(this.markerT-=e,this.marker.position.y+=e*.6,this.marker.rotation.y+=e*2.2,this.markerT<=0&&(this.marker.visible=!1)),this.updateAvatar(e),this.retargetTimer-=e,this.retargetTimer<=0&&(this.retargetTimer=.42,this.retargetAll());for(const t of["player","enemy"])for(const n of this.companies[t]){if(n.dead){n._lain||(n._lain=!0);continue}this.updateCompany(n,e),this.updateSoldierAI(n,e),n.batch.update(n.soldiers,this.time,e)}this.updateArrows(e),this.isSiege&&this.updateSiege(e,!1),this.updateParticles(e),this.sky.update(e,this.camera),this.water&&this.water.update(e),this.updateWeatherFX(e),this.checkTimer=(this.checkTimer||0)-e,this.checkTimer<=0&&(this.checkTimer=.45,this.checkEnd()),this.hudTimer-=e,this.hudTimer<=0&&(this.hudTimer=.12,this.emitHud())}updateAmbientFX(e){if(this.ambientT=(this.ambientT||0)-e,!(this.ambientT>0)){this.ambientT=this.weatherKey==="clear"?.16:.24;for(const t of this.firePoints)Math.random()<.8&&this.smoke.spawn({x:t.x+Xe(.3,-.3),y:t.y+.4,z:t.z+Xe(.3,-.3),vx:Xe(.5,-.2),vy:Xe(2.2,1.2),vz:Xe(.3,-.3)+.5,life:Xe(2.6,1.6),size0:.5,size1:2.4,alpha:.32,color0:[.55,.5,.46],color1:[.3,.3,.32]}),Math.random()<.6&&this.sparks.spawn({x:t.x,y:t.y+.3,z:t.z,vx:Xe(.8,-.8),vy:Xe(2.6,1),vz:Xe(.8,-.8),life:Xe(.9,.4),size0:.3,size1:.1,alpha:.9,color0:[1,.7,.25],color1:[.8,.2,.05]});if(Math.random()<.6){const t=Xe(70,-70),n=Xe(80,-10);this.smoke.spawn({x:t,y:this.groundY(t,n)+Xe(1.5,.2),z:n,vx:Xe(.7,.1),vy:Xe(.3,.05),vz:Xe(.25,-.1),life:Xe(8,5),size0:2.2,size1:6.5,alpha:.07,color0:[.75,.72,.68],color1:[.55,.55,.56]})}}}retargetAll(){const e=["player","enemy"];for(const t of e){const n=t==="player"?"enemy":"player",s=this.companies[n];for(const a of this.companies[t]){if(a.dead||a.routed)continue;const r=!a.ranged,o=[];for(const c of s)if(!(c.dead||c.routed))for(const h of c.soldiers)h.alive&&(r&&h.onWall||o.push(h));const l=a.targetCompany&&a.targetCompany.side===n&&!a.targetCompany.dead&&!a.targetCompany.routed?a.targetCompany:null;for(const c of a.soldiers){if(!c.alive||c.onWall||c.climbing)continue;let h=null;if(l){let f=1e9;for(const p of l.soldiers){if(!p.alive||r&&p.onWall)continue;const y=(p.x-c.x)**2+(p.z-c.z)**2;y<f&&(f=y,h=p)}if(h&&(a.mode==="charge"||a.mode==="assault"||f<(a.range+12)**2||f<900)){c.target=h;continue}}if(c.target&&c.target.alive&&!c.target.company.routed&&!(r&&c.target.onWall)&&(c.target.x-c.x)**2+(c.target.z-c.z)**2<900)continue;let d=null,u=a.ranged?(a.range+6)**2:576;for(const f of o){const p=(f.x-c.x)**2+(f.z-c.z)**2;p<u&&(u=p,d=f)}c.target=d}}}}updateCompany(e,t){if(e.side==="enemy"&&this.roles("enemy")==="attacker"&&(e.aiT=(e.aiT??2+e.index*.6)-t,e.aiT<=0&&(e.aiT=3,e.ranged?(e.mode==="hold"||!e.moveTarget)&&(e.mode="advance",e.moveTarget={x:xt(e.anchor.x+Xe(6,-6),-24,24),z:-3.2-e.index%3*2}):!e.cav&&e.mode==="hold"&&(e.mode="assault"))),e.mode==="advance"&&e.moveTarget){const n=e.moveTarget.x-e.anchor.x,s=e.moveTarget.z-e.anchor.z,a=Math.hypot(n,s),r=e.speed*.92*t;a<=r+.1?(e.anchor.x=e.moveTarget.x,e.anchor.z=e.moveTarget.z,e.moveTarget=null,e.side==="enemy"&&this.roles("enemy")==="attacker"&&e.ranged||(e.mode="hold")):(e.anchor.x+=n/a*r,e.anchor.z+=s/a*r,e.facing=Ms(n,s))}}groundY(e,t){let n=this.rawY(e,t);return this.hasCastle&&Math.abs(e)<=js&&t<=Ii&&t>=qi+1e-4&&(n=Math.max(n,Xh(t)+.06)),n}entranceAt(e){if(this.gateBroken&&Math.abs(e)<2.5)return!0;for(const t of this.breaches.values())if(e>t.x0+1.3&&e<t.x1-1.3)return!0;return!1}hasEntrance(){return this.gateBroken||this.breaches.size>0}pickEntrance(e,t){let n=null,s=1e9;this.gateBroken&&(n={gate:!0,cx:0},s=Math.hypot(e,t+28));for(const a of this.breaches.values()){const r=Math.hypot(e-a.cx,t+28)-2;r<s&&(s=r,n={gate:!1,cx:a.cx})}return n}canMove(e,t){return!(Math.abs(e)>112||t>104||t<-88||this.hasCastle&&(t>-29.85&&t<-26.15&&Math.abs(e)<41&&!this.entranceAt(e)||t<=-29.85&&(Math.abs(e)>38.1||Math.abs(e)<xo.x&&t<xo.z2&&t>xo.z1)||t>-24.6&&t<-5.4&&Math.abs(e)>js&&Math.abs(e)<bs||e>50&&t>50&&t<100))}steerTo(e,t,n,s,a){const r=t-e.x,o=n-e.z,l=Math.hypot(r,o);if(l<.001)return 0;const c=Math.min(l,s*a),h=e.x+r/l*c,d=e.z+o/l*c;if(this.canMove(h,d))e.x=h,e.z=d;else if(this.canMove(h,e.z)&&this.canMove(e.x+Math.sign(r)*.01,e.z))e.x=h;else if(this.canMove(e.x,d)&&this.canMove(e.x,e.z+Math.sign(o)*.01))e.z=d;else return 0;return e.y=this.groundY(e.x,e.z),e.heading=or(e.heading,Ms(r,o),a*9),l}faceDir(e,t,n,s){Math.abs(t)+Math.abs(n)<.001||(e.heading=or(e.heading,Ms(t,n),s*10))}slotPos(e,t){const n=this.formationCols(e.initial,e.cav),s=e.cav?1.9:1.28,a=e.cav?2.6:1.5,r=t.idx%n,o=Math.floor(t.idx/n),l=(r-(n-1)/2)*s,c=o*a,h=Math.cos(e.facing),d=Math.sin(e.facing);let u=e.anchor.x+l*h+c*d,f=e.anchor.z-l*d+c*h;return u=xt(u,-72,72),{x:u,z:f}}goClimb(e,t,n){const s=bo[(e.index+Math.floor(t.idx/8))%bo.length],a=s,r=-23.5;if(Math.hypot(t.x-a,t.z-r)<1.7)return t.climbing=!0,t.climbT=0,t.climbDur=Xe(4.3,3.3),t.climbX=s,t.target=null,this.sfx("ladderClatter",s,-25,.4),!0;let l=a,c=r;return t.z>-5.3&&t.z<4&&Math.abs(t.x)<bs+.5&&Math.abs(a)>bs&&Math.abs(t.x)<bs+1.5&&(l=Math.sign(a)*(bs+2.6),c=Math.max(-4.2,Math.min(t.z,.5))),this.steerTo(t,l,c,e.speed*1.14,n),!0}advanceClimb(e,t){e.climbT+=t/e.climbDur;const n=e.climbT,s=e.climbX;if(n<.58){const a=n/.58;e.x=s,e.z=-24.4-3.6*a,e.y=Hn+(xs+1.3-Hn)*a,e.heading=0}else{const a=(n-.58)/.42;e.x=s,e.z=-28-3.9*a,e.y=ea(xs+1.3,Hn,a*a),e.heading=0}e.moveAmt=.75,e.moving=!0,n>=1&&(e.climbing=!1,e.z=-31.9,e.y=this.groundY(e.x,e.z),e.moveAmt=0)}routMove(e,t,n){if(this.roles(e.side)==="attacker")this.steerTo(t,t.x+(t.idx%5-2)*1.6,104,e.speed*1.28,n);else if(this.hasCastle)if(t.z>-29.5)if(this.gateBroken)Math.abs(t.x)>2.2?this.steerTo(t,0,-30.5,e.speed,n):this.steerTo(t,0,-33,e.speed,n);else if(this.breaches.size){const s=[...this.breaches.values()][0];this.steerTo(t,s.cx,-31,e.speed,n)}else this.steerTo(t,t.x*.8,102,e.speed*1.2,n);else{const s=t.x>=0?1:-1;this.hasEntrance()&&Math.abs(t.x)>18?this.steerTo(t,0,-31.2,e.speed,n):this.steerTo(t,s*(16+t.idx%4*3.5),-45-t.idx%3*3,e.speed*1.05,n)}else this.steerTo(t,t.x+(t.idx%5-2)*1.6,-100,e.speed*1.28,n)}updateWallSoldier(e,t,n){const s=t.target;if(!s||!s.alive)return;const a=s.x-t.x,r=s.z-t.z,o=Math.hypot(a,r);this.faceDir(t,a,r,n),o<=e.range+4&&t.cooldown<=0&&(this.fireArrow(t,e,s),t.cooldown=e.fireInterval*Xe(1.22,.86),t.attackT=.4)}updateSoldierAI(e,t){const n=e.ranged,s=this.roles(e.side)==="attacker";for(const a of e.soldiers){if(!a.alive)continue;if(a.cooldown>0&&(a.cooldown-=t),a.attackT>0&&(a.attackT-=t),a.aimTimer>0&&(a.aimTimer-=t,a.aimTimer<=0&&(a.aiming=!1)),a.onWall){this.updateWallSoldier(e,a,t);continue}if(a.climbing){this.advanceClimb(a,t);continue}if(a.moving=!1,e.routed){this.routMove(e,a,t),a.moveAmt+=(1.1-a.moveAmt)*Math.min(1,t*6);continue}let r=a.target;r&&(!r.alive||r.company.routed)&&(r=null,a.target=null);const o=r?r.x-a.x:0,l=r?r.z-a.z:0,c=r?Math.hypot(o,l):1e9,h=r?r.y-a.y:0,d=e.meleeReach+.22,u=e.mode==="charge"||e.mode==="assault",f=e.speed*(u?1.2:e.mode==="advance"?1.06:1);if(n){if(r&&c<=2.3&&Math.abs(h)<2.4){this.faceDir(a,o,l,t),a.cooldown<=0&&(a.attackT=.45,a.cooldown=1.4*Xe(1.2,.85),this.meleeStrike(e,a,r,.45));continue}if(r&&c<=e.range&&Math.abs(h)<30){this.faceDir(a,o,l,t),a.cooldown<=0&&(this.fireArrow(a,e,r),a.cooldown=e.fireInterval*Xe(1.18,.84),a.attackT=.4);const g=this.slotPos(e,a);Math.hypot(g.x-a.x,g.z-a.z)>4.5&&!u?(this.steerTo(a,g.x,g.z,e.speed*.82,t),a.moving=!0):a.z>-5&&a.z<20;continue}if(r&&u){this.combatSteer(a,e,r,t,e.speed*1.1),a.moving=!0;continue}const y=this.slotPos(e,a);Math.hypot(y.x-a.x,y.z-a.z)>.75?(this.steerTo(a,y.x,y.z,e.speed*(e.mode==="advance"?1.08:.88),t),a.moving=!0):r&&this.faceDir(a,o,l,t);continue}if(e.mode==="assault"&&s&&this.hasCastle&&a.z>-29.4){const y=r&&r.z<-29.4;if(!r||y&&!this.hasEntrance()){if(!e.cav){this.goClimb(e,a,t),a.moving=!0;continue}const g=xt(e.anchor.x,-22,22);Math.hypot(a.x-e.anchor.x,a.z-e.anchor.z)>2.5&&(this.steerTo(a,g,12,e.speed,t),a.moving=!0);continue}}const p=u?60:e.side==="enemy"?22:e.mode==="hold"?7.5:24;if(r&&c<=d&&Math.abs(h)<3.2)this.faceDir(a,o,l,t),a.cooldown<=0&&(a.attackT=.48,a.cooldown=1.08*Xe(1.22,.84),this.meleeStrike(e,a,r,1));else if(r&&c<p)this.combatSteer(a,e,r,t,f),a.moving=!0;else{const y=this.slotPos(e,a);Math.hypot(y.x-a.x,y.z-a.z)>.75?(this.steerTo(a,y.x,y.z,e.speed*(e.mode==="advance"?1.08:.9),t),a.moving=!0):(a.heading=or(a.heading,e.facing,t*5),r&&this.faceDir(a,o,l,t))}}}combatSteer(e,t,n,s,a){let r=n.x,o=n.z;if(this.hasCastle){const l=n.z<-29.4,c=e.z<-29.4;if(!c&&l){const h=this.pickEntrance(e.x,e.z);if(!h){this.roles(t.side)==="attacker"&&!t.cav&&this.goClimb(t,e,s);return}if(h.gate)e.z>-5?(r=xt(e.x*.35,-2.1,2.1),o=-4.6,Math.abs(e.x)<2.2&&e.z<-2.5&&(o=-31.5)):(r=0,o=-31.5);else{const d=h.cx;e.z>-5.2?(r=d,o=-3.8,Math.abs(e.x-d)<2.6&&(o=-25.2)):e.z>-24.4&&Math.abs(e.x-d)>1.6?(r=d,o=-25):(r=d,o=-32)}}else if(c&&!l){const h=this.pickEntrance(e.x,e.z);if(!h){const d=this.slotPos(t,e);this.steerTo(e,d.x,d.z,a,s);return}if(h.gate)Math.abs(e.x)>2.1&&e.z>-33?(r=0,o=-31.6):e.z>-27.2?(r=0,o=-22):(r=n.x,o=n.z);else{const d=h.cx;e.z<-31.4?(r=d,o=-31.7):e.z<-27.5?(r=d,o=-22.5):(r=n.x,o=n.z)}}}this.steerTo(e,r,o,a,s),e.moving=!0}meleeStrike(e,t,n,s=1){const a=e.unit,r=n.company.unit;let o=xt(.56+(a.attack-r.defense*.82)/72,.14,.9);const l=e.cav&&t.moveAmt>.55;l&&(o+=.06);const c=(a.attack*.6+3)*s*(1-r.armor*.72)*(l?1.5:1)*Xe(1.2,.8);Math.random()<o?(this.damageSoldier(n,c,e.side,"melee"),Math.random()<.42&&this.sfx("swordHit",t.x,t.z,.5)):Math.random()<.55&&this.sfx("swordClash",t.x,t.z,.5)}fireArrow(e,t,n){if(!n||!n.alive)return;const s=e.y+(t.cav?2.9:1.6),a=n.x-e.x,r=n.z-e.z,o=Math.hypot(a,r)||1,l=n.y+(n.onWall?1.15:1.05)+Xe(.5,-.35),c=Math.max(.34,o/31),h=.45+o/Math.max(22,t.range)*2.3,d=n.x+Xe(h,-h),u=n.z+Xe(h,-h),f=11.5,p=(d-e.x)/c,y=(u-e.z)/c,g=(l-s)/c+.5*f*c,v=xt(.14+((t.unit.ranged||0)-(n.company.unit.defense||8)*.35)/100,-.22,.26)-(e.onWall?.06:0),b=1-(n.company.unit.armor||0)*.38;this.arrows.push({x:e.x+a/o*.6,y:s,z:e.z+r/o*.6,vx:p,vy:g,vz:y,life:c,g:f,dmg:((t.unit.ranged||0)*.62+3)*b,acc:v,target:n,ownerSide:t.side}),e.aiming=!0,e.aimTimer=.32,this.sfx("bowShot",e.x,e.z,.62)}damageSoldier(e,t,n,s){if(!e.alive||(e.hp-=t,e.hp>0))return;e.alive=!1,e.climbing=!1;const a=e.company;if(a.aliveCount--,n==="player"?(this.stats.kills=(this.stats.kills||0)+1,s==="hero"&&(this.stats.heroKills=(this.stats.heroKills||0)+1)):this.stats.losses=(this.stats.losses||0)+1,a.morale=Math.max(0,a.morale-100/Math.max(4,a.initial)*(a.side==="enemy"?1:.82)),a.aliveCount<=0){a.dead=!0,a.routed=!1,this.feed(a.side==="enemy"?`${a.unit.name} company is wiped out!`:`${a.unit.name} company has fallen!`,a.side==="enemy"?"good":"war"),this.sfx("crowdRoar",e.x,e.z,.45),a.side==="player"&&(this.selected=this.selected.filter(r=>r!==a));return}if(!a.routed){const r=a.aliveCount/a.initial;if(a.side==="enemy"?r<=.27||a.morale<25&&r<.82:r<=.2||a.morale<9){a.routed=!0,a.targetCompany=null,a.moveTarget=null,this.feed(a.side==="enemy"?`${a.unit.name} company breaks and flees!`:`${a.unit.name} company is routing!`,a.side==="enemy"?"good":"war"),this.sfx(a.side==="enemy"?"cheer":"crowdRoar",e.x,e.z,.55);for(const l of a.soldiers)l.target=null}}}spawnBurst(e,t,n,s,a,r,o,l,c,h){for(let d=0;d<s;d++)h.spawn({x:e+Xe(.8,-.8),y:t+Xe(.5,-.2),z:n+Xe(.8,-.8),vx:Xe(5,-5),vy:Xe(5,.5),vz:Xe(5,-5),life:o*Xe(1.2,.6),size0:l,size1:c,alpha:.9,color0:a,color1:r})}sfx(e,t,n,s=1){const a=this.camMode==="hero"?this.avatarSt.x:this.camTarget.x,r=this.camMode==="hero"?this.avatarSt.z:this.camTarget.z,o=Ue.spatial(t,n,{x:a,z:r,yaw:this.camMode==="hero"?this.heroYaw:this.camYaw},80);Ue.playSfx(e,{pan:o.pan,dist:o.dist,gain:s*(this.camMode==="hero"?.6:1)})}rawY(e,t){return this.hasCastle?Yh(e,t):xl(e,t)}feed(e,t=""){e&&(this.messages.push({text:e,kind:t,t:this.time}),this.messages.length>8&&this.messages.shift(),this.cb.onMessage?.(e,t))}objectiveText(){const e=this.cfg.targetName||"the enemy";return this.hasCastle?this.playerRole==="attacker"?`Storm ${e}: break the gate or scale the walls, then rout the garrison.`:`Hold ${e}: repel the attackers before they take the keep.`:"Defeat the enemy host on the field."}emitHud(e=!1){if(!this.cb.onHud)return;let t=0,n=0,s=0,a=0;for(const l of this.companies.player)t+=l.aliveCount,l.routed||(s+=l.aliveCount);for(const l of this.companies.enemy)n+=l.aliveCount,l.routed||(a+=l.aliveCount);const r=this.companies.player.map((l,c)=>({index:c,id:l.id,name:l.unit.name,role:l.unit.role,icon:u1[l.unit.cls]||"⚔",cls:l.unit.cls,count:l.aliveCount,initial:l.initial,morale:Math.round(l.morale),selected:l.selected,dead:l.dead,routed:l.routed,mode:l.mode,wall:l.wall,hpFrac:l.aliveCount/Math.max(1,l.initial)})),o=[Math.ceil(this.timeLeft),Math.round(this.avatarHp),this.camMode,Math.round(this.rallyCd*5),this.finished?1:0,r.map(l=>`${l.count}${l.routed?"r":""}${l.selected?"s":""}${l.mode[0]}${l.dead?"d":""}${l.wall?"w":""}`).join(",")].join("|");!e&&o===this.lastHudKey||(this.lastHudKey=o,this.cb.onHud({timeLeft:this.timeLeft,cards:r,playerMen:t,enemyMen:n,playerEff:s,enemyEff:a,camMode:this.camMode,avatarHp:this.avatarHp,avatarName:this.cfg.playerName||Ze[this.playerFaction]?.leader||"Commander",rallyCd:this.rallyCd,ko:this.koTimer>0,playerRole:this.playerRole,hasCastle:this.hasCastle,gateHp:Math.max(0,this.gateHp),gateMaxHp:this.gateMaxHp,gateBroken:this.gateBroken,breaches:this.breaches.size,finished:this.finished}))}updateCamera(e){const t=this.camera;if(!t)return;const n=this.keys||{};if(this.shake=Math.max(0,(this.shake||0)-e*2.1),this.camMode==="hero"&&this.koTimer<=0){t.fov!==58&&(t.fov=58,t.updateProjectionMatrix());const s=this.avatarSt,a=this.heroYaw,r=xt(this.heroPitch,.03,.9),o=-Math.sin(a),l=-Math.cos(a),c=this.camDistHero||9.6,h=Math.cos(r)*c,d=Math.sin(r)*c,u=s.x+o*3.4,f=s.y+3.1,p=s.z+l*3.4,y=s.x-o*h,g=s.y+2.7+d,v=s.z-l*h;this._camPos||(this._camPos=new U(y,g,v));const b=1-Math.exp(-e*14);this._camPos.x+=(y-this._camPos.x)*b,this._camPos.y+=(g-this._camPos.y)*b,this._camPos.z+=(v-this._camPos.z)*b,t.position.copy(this._camPos),t.lookAt(u,f,p)}else{t.fov!==48&&(t.fov=48,t.updateProjectionMatrix());let s=0,a=0;if((n.KeyW||n.ArrowUp)&&(a-=1),(n.KeyS||n.ArrowDown)&&(a+=1),(n.KeyA||n.ArrowLeft)&&(s-=1),(n.KeyD||n.ArrowRight)&&(s+=1),s||a){const u=(16+this.camDist*.55)*e,f=this.camYaw;this.camTarget.x+=(Math.sin(f)*a+Math.cos(f)*s)*u,this.camTarget.z+=(Math.cos(f)*a-Math.sin(f)*s)*u,this.camTarget.x=xt(this.camTarget.x,-62,62),this.camTarget.z=xt(this.camTarget.z,this.hasCastle?-80:-68,84)}const r=this.groundY(this.camTarget.x,this.camTarget.z);this.camTarget.y+=(r+2.2-this.camTarget.y)*Math.min(1,e*4);const o=xt(this.camPitch,.2,1.32),l=this.camDist,c=this.camTarget.x+Math.sin(this.camYaw)*Math.cos(o)*l,h=this.camTarget.y+Math.sin(o)*l,d=this.camTarget.z+Math.cos(this.camYaw)*Math.cos(o)*l;if(this.koTimer>0||this.camMode==="hero"){this._camPos||(this._camPos=new U(c,h,d));const u=1-Math.exp(-e*3);this._camPos.x+=(c-this._camPos.x)*u,this._camPos.y+=(h-this._camPos.y)*u,this._camPos.z+=(d-this._camPos.z)*u,t.position.copy(this._camPos)}else t.position.set(c,h,d),this._camPos=this._camPos||new U,this._camPos.copy(t.position);t.lookAt(this.camTarget)}if(this.shake>.001){const s=this.shake*.6;t.position.x+=Xe(s,-s),t.position.y+=Xe(s,-s)*.6,t.position.z+=Xe(s,-s)}}updateAvatar(e){const t=this.avatarSt,n=this.keys||{};if(t.time=this.time,this.hurtCd=Math.max(0,this.hurtCd-e),t.attackT>0&&(t.attackT=Math.max(0,t.attackT-e)),this.koTimer>0){this.koTimer-=e,t.moveAmt+=(0-t.moveAmt)*Math.min(1,e*6),t.gallop=Math.max(0,(t.gallop||0)-e*3),this.koTimer<=0&&(this.avatarHp=65,this.avatarThreat=0,this.feed("You regain your feet amid the press!","good")),this.avatar.update(t,e);return}if(this.avatarHp<100&&(this.avatarHp=Math.min(100,this.avatarHp+e*1.7)),this.camMode==="hero"){const s=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0),a=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0);if(s||a){const o=-Math.sin(this.heroYaw),l=-Math.cos(this.heroYaw),c=Math.cos(this.heroYaw),h=-Math.sin(this.heroYaw);let d=o*s+c*a,u=l*s+h*a;const f=Math.hypot(d,u)||1;d/=f,u/=f;const p=n.ShiftLeft||n.ShiftRight?1:0,y=p?12.6:7.8,g=t.x+d*y*e,v=t.z+u*y*e;this.canMove(g,v)?(t.x=g,t.z=v):this.canMove(g,t.z)?t.x=g:this.canMove(t.x,v)&&(t.z=v),t.heading=or(t.heading,Ms(d,u),e*9),t.moveAmt+=((p?1.45:1.02)-t.moveAmt)*Math.min(1,e*7),t.gallop+=(p-t.gallop)*Math.min(1,e*5),Math.random()<e*(p?16:6)&&this.dust.spawn({x:t.x+Xe(.8,-.8),y:t.y+.15,z:t.z+Xe(.8,-.8),vx:-d*2+Xe(.8,-.8),vy:Xe(1.1,.3),vz:-u*2+Xe(.8,-.8),life:Xe(1.4,.8),size0:.5,size1:1.9,alpha:.28,color0:[.68,.6,.48],color1:[.55,.5,.42]})}else t.moveAmt+=(0-t.moveAmt)*Math.min(1,e*8),t.gallop=Math.max(0,(t.gallop||0)-e*3);let r=0;for(const o of this.companies.enemy)if(!(o.dead||o.routed))for(const l of o.soldiers){if(!l.alive||l.onWall||l.climbing)continue;const c=l.x-t.x,h=l.z-t.z;c*c+h*h<9.5&&Math.abs(l.y-t.y)<3.5&&r++}if(r>0&&(this.avatarThreat=(this.avatarThreat||0)+e*Math.min(4,r)*.42),this.avatarThreat>=1&&this.hurtCd<=0){this.avatarThreat=0,this.hurtCd=.55;const o=Xe(9,3.5)*(this.cfg.settings?.difficulty==="hard"?1.35:this.cfg.settings?.difficulty==="easy"?.7:1);this.avatarHp=Math.max(0,this.avatarHp-o),this.shake=Math.max(this.shake,.4),this.spawnBurst(t.x,t.y+2.6,t.z,5,[1,.82,.55],[.8,.25,.1],.4,.22,.05,this.sparks),Ue.playSfx("shieldBlock",{gain:.7}),this.avatarHp<=0&&(this.koTimer=6.5,this.avatarThreat=0,this.shake=Math.max(this.shake,.9),this.feed("You are struck from the saddle! Your guards drag you clear…","war"),Ue.playSfx("crowdRoar",{gain:.6}),this.hurtCd=1.5)}}else t.moveAmt+=(0-t.moveAmt)*Math.min(1,e*8),t.gallop=Math.max(0,(t.gallop||0)-e*3);t.y=this.groundY(t.x,t.z),t.phase+=e*(1.2+t.moveAmt*9.5),this.avatar.update(t,e)}playerAttack(){if(this.finished||this.koTimer>0||this.attackCd>0)return;this.attackCd=.5,this.avatarSt.attackT=.5;const e=this.avatarSt,t=e.heading,n=-Math.sin(t),s=-Math.cos(t);let a=0,r=0;e:for(const o of this.companies.enemy)if(!o.dead)for(const l of o.soldiers){if(!l.alive||l.onWall||l.climbing)continue;const c=l.x-e.x,h=l.z-e.z,d=Math.hypot(c,h),u=o.cav?5.4:4.3;if(d>u||Math.abs(l.y-e.y)>3.2||(d>.001?(c*n+h*s)/d:1)<-.05&&d>1.5)continue;const p=l.alive,y=Xe(78,48);if(this.damageSoldier(l,y,"player","hero"),a++,p&&!l.alive&&r++,this.spawnBurst(l.x,l.y+1.3,l.z,4,[1,.85,.6],[.85,.25,.1],.35,.22,.05,this.sparks),a>=3)break e}a?(this.shake=Math.max(this.shake,.22),Ue.playSfx("swordHit",{gain:.9}),Math.random()<.5&&Ue.playSfx("battleCry",{gain:.42}),r&&Math.random()<.5&&this.feed("Your blade bites deep!","good")):Ue.playSfx("swordClash",{gain:.55}),this.hasCastle&&!this.gateBroken&&Math.abs(e.x)<3.4&&e.z<-23&&e.z>-30.5&&this.damageGate(6,e.x,e.z)}updateParticles(e){this.smoke&&this.smoke.update(e),this.sparks&&this.sparks.update(e),this.dust&&this.dust.update(e)}updateArrows(e){if(!this.arrowMesh)return;const t=this._arrowUp||(this._arrowUp=new U(0,1,0)),n=this._arrowDir||(this._arrowDir=new U),s=this._arrowQ||(this._arrowQ=new Si),a=this._arrowP||(this._arrowP=new U),r=this._arrowS||(this._arrowS=new U),o=this._arrowM||(this._arrowM=new Ve);for(let c=this.arrows.length-1;c>=0;c--){const h=this.arrows[c];h.life-=e,h.vy-=h.g*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let d=h.life<=0;!d&&h.y<=this.groundY(h.x,h.z)+.06&&(d=!0),d&&(h.target&&h.target.alive&&h.target.company&&!h.target.company.dead&&Math.hypot(h.target.x-h.x,h.target.z-h.z)<3.4&&Math.random()<h.acc&&(this.damageSoldier(h.target,h.dmg,h.ownerSide,"arrow"),Math.random()<.4&&this.sfx("arrowImpact",h.x,h.z,.4)),this.dust&&Math.random()<.3&&this.dust.spawn({x:h.x,y:Math.max(this.groundY(h.x,h.z)+.08,0),z:h.z,vx:Xe(.5,-.5),vy:Xe(.9,.3),vz:Xe(.5,-.5),life:Xe(.9,.5),size0:.22,size1:.8,alpha:.3,color0:[.62,.55,.45],color1:[.5,.46,.4]}),this.arrows.splice(c,1))}const l=Math.min(this.arrows.length,360);for(let c=0;c<l;c++){const h=this.arrows[c];n.set(h.vx,h.vy,h.vz);const d=n.length()||1;n.multiplyScalar(1/d),s.setFromUnitVectors(t,n),a.set(h.x,h.y,h.z),r.set(1,Math.max(.7,d*.062),1),o.compose(a,s,r),this.arrowMesh.setMatrixAt(c,o)}this.arrowMesh.count=l,this.arrowMesh.instanceMatrix.needsUpdate=!0}updateWeatherFX(e){const t=this.weatherFX;if(!t)return;const n=this.camMode==="hero"?this.avatarSt.x:this.camTarget.x,s=this.camMode==="hero"?this.avatarSt.z:this.camTarget.z,a=t.kind==="rain",r=a?24:2.6;for(let o=0;o<t.N;o++){const l=o*3;t.pos[l+1]-=r*e*(.82+o%9/9*.42),a?t.pos[l]+=2.2*e:(t.pos[l]+=Math.sin(this.time*.6+o)*.4*e,t.pos[l+2]+=.25*e),t.pos[l+1]<0&&(t.pos[l+1]+=34);let c=t.pos[l]-n;c>46?t.pos[l]-=92:c<-46&&(t.pos[l]+=92);let h=t.pos[l+2]-s;h>46?t.pos[l+2]-=92:h<-46&&(t.pos[l+2]+=92)}t.pts.geometry.attributes.position.needsUpdate=!0}updateSiege(e,t){const n=this.castle?.userData,s=this.time;if(this.siege.ram){const a=this.siege.ram;if(!t)if(a.z>a.stopZ)a.z=Math.max(a.stopZ,a.z-1.15*e),a.group.position.z=a.z,a.group.position.y=.02+Math.abs(Math.sin(s*5.5))*.04;else if(this.gateBroken){const r=a.mesh.userData?.log;r&&(r.position.z+=(0-r.position.z)*Math.min(1,e*3))}else{a.hitTimer-=e;const r=a.mesh.userData?.log,o=xt(1-a.hitTimer/1.7,0,1),l=Math.sin(o*Math.PI);r&&(r.position.z=-.35-l*1.45),a.hitTimer<=0&&(a.hitTimer=1.7,this.damageGate(24+Math.random()*8,0,-26.5))}}for(const a of this.siege.trebuchets){const r=a.mesh.userData?.arm;if(a.armT>=0){a.armT+=e;const o=xt(a.armT/.5,0,1),l=a.armT<.55?ea(2.1,.3,o*o):.3;r&&(r.rotation.x+=(l-r.rotation.x)*Math.min(1,e*16)),a.armT>.4&&!a.fired&&(a.fired=!0,this.launchTrebuchet(a)),a.armT>1.35&&(a.armT=-1)}else if(r&&(r.rotation.x+=(2.1-r.rotation.x)*Math.min(1,e*1.6),!t&&(a.timer-=e,a.timer<=0)))if(!this.gateBroken||this.breaches.size<this.walls.length){a.timer=9.5+Math.random()*3.5,a.armT=0,a.fired=!1;const o=Ue.spatial(a.x,a.z,{x:this.camTarget.x,z:this.camTarget.z,yaw:this.camYaw},90);Ue.playSfx("trebuchetCreak",{pan:o.pan,dist:o.dist,gain:.55})}else a.timer=6}if(this.gateBroken&&n){for(const a of n.doors||[])a.visible=!1;n.gateDebris&&(n.gateDebris.visible=!0)}for(let a=this.rockets.length-1;a>=0;a--){const r=this.rockets[a];r.life-=e,r.vy-=r.g*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.mesh&&(r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.x+=e*3.5,r.mesh.rotation.z+=e*2.1),r.life<=0&&(r.mesh&&(r.mesh.visible=!1),this.impactStone(r),this.rockets.splice(a,1))}}getRockMesh(){if(!this.rockMeshes){this.rockMeshes=[];const e=new gt(.52,7,5),t=new ht({color:"#615b52",roughness:.95});for(let n=0;n<6;n++){const s=new ge(e,t);s.visible=!1,s.castShadow=!0,this.scene.add(s),this.rockMeshes.push(s)}}return this.rockMeshes.find(e=>!e.visible)||this.rockMeshes[0]}launchTrebuchet(e){let t,n,s,a=null,r=!1;if(this.walls.length){const p=this.walls.filter(y=>!y.breached);p.length&&Math.random()<.88?(a=p[Math.floor(Math.random()*p.length)],t=a.cx+Xe(a.w*.26,-a.w*.26),n=xs+.3,s=_o):!this.gateBroken&&Math.random()<.45?(t=Xe(2.5,-2.5),n=Hn+4.5,s=-27,r=!0):(t=Xe(8,-8),n=Hn+9,s=-62)}else t=0,n=0,s=-20;const o=e.x,l=8.4,c=e.z,h=2.3+Math.random()*.4,d=13,u=this.getRockMesh();u.visible=!0,u.position.set(o,l,c),this.rockets.push({x:o,y:l,z:c,vx:(t-o)/h,vz:(s-c)/h,vy:(n-l+.5*d*h*h)/h,g:d,life:h,mesh:u,sec:a,targetGate:r,tx:t,ty:n,tz:s});const f=Ue.spatial(e.x,e.z,{x:this.camTarget.x,z:this.camTarget.z,yaw:this.camYaw},110);Ue.playSfx("trebuchetFire",{pan:f.pan,dist:f.dist,gain:.8}),this.spawnBurst(o,l-1.6,c,6,[.6,.55,.5],[.4,.38,.36],1.1,.5,2.2,this.smoke)}impactStone(e){const t=this.groundY(e.x,e.z),n=Math.max(t,e.y);this.spawnBurst(e.x,n+.4,e.z,12,[.78,.72,.62],[.5,.47,.44],1.8,.7,2.8,this.dust),this.spawnBurst(e.x,n+.6,e.z,9,[.55,.52,.5],[.34,.33,.34],2.4,.9,3.4,this.smoke),this.spawnBurst(e.x,n+.5,e.z,10,[1,.72,.3],[.8,.25,.05],.55,.22,.06,this.sparks),this.shake=Math.max(this.shake,.42);const s=Ue.spatial(e.x,e.z,{x:this.camTarget.x,z:this.camTarget.z,yaw:this.camYaw},100);Ue.playSfx("stoneImpact",{pan:s.pan,dist:s.dist,gain:.85}),e.sec&&!e.sec.breached?this.damageWall(e.sec,62+Math.random()*26):e.targetGate&&this.damageGate(42+Math.random()*18,e.x,e.z)}damageWall(e,t){!e||e.breached||(e.hp=Math.max(0,e.hp-t),e.hp<=0&&this.breachSection(e))}breachSection(e){if(!e||e.breached)return;e.breached=!0,e.group&&(e.group.visible=!1),e.rubble&&(e.rubble.visible=!0),this.breaches.set(e.id,e);const t=xt(e.cx,e.x0+1.5,e.x1-1.5);this.spawnBurst(t,xs*.55,_o,26,[.82,.77,.68],[.5,.47,.44],3,.8,3.6,this.dust),this.spawnBurst(t,xs*.5,_o,18,[.55,.52,.5],[.34,.33,.34],3.2,1,4,this.smoke),this.shake=Math.max(this.shake,.85),Ue.playSfx("gateBreak",{gain:.85}),this.feed("The curtain wall collapses! A breach is open!","war");for(const n of["player","enemy"])for(const s of this.companies[n])if(s.wall)for(const a of s.soldiers)!a.alive||!a.onWall||a.wallSec!==e.id||(a.onWall=!1,a.wallSec=null,a.x=xt(a.x+Xe(3,-3),e.x0+.8,e.x1-.8),a.z=-30.4-Xe(2.5),a.y=this.groundY(a.x,a.z))}damageGate(e,t=0,n=-26.5){if(this.gateBroken)return;this.gateHp=Math.max(0,this.gateHp-e),this.dust&&this.spawnBurst(t,Hn+3.2,n,7,[.65,.55,.42],[.4,.34,.28],.9,.35,1.4,this.dust),this.shake=Math.max(this.shake,.28);const s=Ue.spatial(t,n,{x:this.camTarget.x,z:this.camTarget.z,yaw:this.camYaw},80);Ue.playSfx("gateHit",{pan:s.pan,dist:s.dist,gain:.6}),this.gateHp<=0&&this.breakGate()}breakGate(){if(this.gateBroken)return;this.gateBroken=!0;const e=this.castle?.userData;if(e){e.gateBroken=!0,e.gateDebris&&(e.gateDebris.visible=!0);for(const t of e.doors||[])t.visible=!1}this.dust&&(this.spawnBurst(0,Hn+3,-27,24,[.72,.6,.45],[.45,.38,.3],2.2,.6,3,this.dust),this.spawnBurst(0,Hn+3.5,-27,14,[.5,.45,.4],[.32,.3,.3],2.6,.8,3.4,this.smoke)),this.shake=Math.max(this.shake,.9),Ue.playSfx("gateBreak",{gain:1}),this.feed("The great gate gives way! Storm through the breach!","good")}checkEnd(){if(this.finished)return;const e=h=>{let d=0,u=0;for(const f of this.companies[h])if(!f.dead)for(const p of f.soldiers)p.alive&&(d++,f.routed||u++);return{alive:d,effective:u}};if(this.hasCastle&&this.playerRole==="attacker"){let h=0;for(const u of this.companies.player)if(!(u.dead||u.routed))for(const f of u.soldiers)f.alive&&f.z<-31&&Math.abs(f.x)<39&&h++;const d=this.companies.enemy.some(u=>!u.dead&&!u.routed&&!u.wall&&u.aliveCount>0);if(h>=3&&!d){let u=!1;for(const f of this.companies.enemy)if(!(f.dead||f.routed||!f.wall)){u=!0,f.routed=!0,f.targetCompany=null,f.moveTarget=null;for(const p of f.soldiers)p.target=null}u&&(this.feed("The garrison abandons the battlements and flees through the keep!","good"),Ue.playSfx("cheer",{gain:.6}))}}const t=e("player"),n=e("enemy"),s=n.effective===0,a=t.effective===0;let r=!1,o=!1,l="";const c=this.cfg.targetName||"the castle";this.hasCastle?s?(r=!0,o=!0,l=this.playerRole==="attacker"?`${c} has fallen!`:`The siege of ${c} is broken!`):a&&(r=!0,o=!1,l=this.playerRole==="attacker"?"The assault is thrown back.":`${c} has fallen to the enemy.`):s?(r=!0,o=!0,l="The enemy host is routed!"):a&&(r=!0,o=!1,l="Your host is broken."),!r&&this.timeLeft<=0&&(r=!0,this.hasCastle?o=this.playerRole==="defender"?t.effective>0:!1:o=t.effective>=n.effective,l=o?"The enemy quits the field at nightfall.":"Time runs out before the objective is taken."),r&&(this.finished=!0,this.victory=o,this.finishReason=l,this.finishTime=0,Ue.stopAmbience(),Ue.setMusicMode(o?"victory":"defeat"),Ue.playSfx(o?"cheer":"crowdRoar",{gain:.8}),this.feed(o?`${l} Victory is yours!`:`${l} The day is lost.`,o?"good":"war"),this.emitHud(!0))}buildResult(){const e={},t={};let n=0,s=0,a=0,r=0;for(const l of this.companies.player){const c=xt((l.initial-l.aliveCount)/Math.max(1,l.initial),0,1);c>.001&&(t[l.type]=(t[l.type]||0)+c*l.strength0),n+=l.initial,s+=l.aliveCount,r+=(l.unit.count||10)*l.strength0*this.countScale*(l.aliveCount/Math.max(1,l.initial))}for(const[l,c]of Object.entries(t))e[l]=Math.round(c*100)/100;for(const l of this.companies.enemy){const c=xt((l.initial-l.aliveCount)/Math.max(1,l.initial),0,1);a+=c*(l.unit.count||10)*l.strength0*this.countScale}const o=1-s/Math.max(1,n);return{victory:!!this.victory,reason:this.finishReason||"",duration:Math.round(this.time),casualties:e,enemyLosses:Math.round(a),alliesSurvived:Math.round(r),heroKills:this.stats.heroKills||0,kills:this.stats.kills||0,losses:this.stats.losses||0,generalSlain:!this.victory&&this.playerRole==="attacker"&&o>.68,type:this.cfg.type,side:this.cfg.side,targetName:this.cfg.targetName||""}}withdraw(){this.finished||(this.finished=!0,this.victory=!1,this.finishReason="You sound the retreat.",this.finishTime=0,this.resultSent=!1,this.paused=!1,Ue.stopAmbience(),Ue.setMusicMode("defeat"),this.feed("You sound the retreat. The host falls back.","war"),this.emitHud(!0))}dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.frameHandle);for(const[e,t,n,s]of this._ev||[])e.removeEventListener(t,n,s);this._ev=[],Ue.stopAmbience();try{this.avatar?.dispose?.()}catch{}for(const e of this.rockMeshes||[])e.removeFromParent();this.scene=null,this.renderer=null}}}const Ie=(i,e=document)=>e.querySelector(i),p1=(i,e=document)=>[...e.querySelectorAll(i)],Ne=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ht=i=>Math.round(Number(i)||0).toLocaleString("en-US"),Ji=(i,e,t)=>Math.max(e,Math.min(t,i)),Kh=i=>`${i>=0?"+":""}${Math.round(i)}`,xu={infantry:"⚔",ranged:"➶",cavalry:"♞",special:"✦"},m1={spring:"🌿",summer:"☀",autumn:"🍂",winter:"❄"},g1={lion:"♛",eagle:"✠",wolf:"❄",sun:"☀",stag:"♞",scales:"⚖"},Jh={camp:"In Camp",march:"On the March",siege:"Besieging",retreat:"Retreating"},Qh={castle:"Castle",fortress:"Fortress",city:"City",town:"Town",village:"Village",abbey:"Abbey"},v1=[["host","Host"],["realm","Realm"],["court","Court"],["crown","Crown"],["chronicle","Chronicle"]];function Lr(i){return g1[i?.sigil]||"♜"}function y1(i){return xu[i?.cls]||"⚔"}function bu(i,e=1){const t=Math.abs(Math.sin(e*12.9898)*43758.5453)%1;return i==="winter"?t<.7?"snow":"overcast":i==="autumn"?t<.4?"overcast":t<.65?"fog":"clear":i==="spring"?t<.35?"rain":t<.6?"overcast":"clear":t<.25?"overcast":"clear"}function Ea(){return{battleSize:"standard",quality:"auto",music:.55,sfx:.75,difficulty:"normal",muted:!1}}function Hs(i){return i.settings=Object.assign(Ea(),i.settings||{}),i}const G={screen:"title",state:null,map:null,selected:null,tab:"host",battle:null,battleCfg:null,battleResult:null,battleReturning:!1,lastHudKey:"",hudMax:{player:1,enemy:1},modalDismiss:!1,bannerTimer:null,battleStartedAt:0},ve={title:Ie("#screen-title"),campaign:Ie("#screen-campaign"),battle:Ie("#screen-battle"),modal:Ie("#modal-root"),toast:Ie("#toast-root"),panel:Ie("#camp-panel"),tabs:Ie("#camp-tabs"),resources:Ie("#camp-resources"),date:Ie("#camp-date"),objectives:Ie("#camp-objectives"),season:Ie("#camp-season"),legend:Ie("#map-legend"),banner:Ie("#map-banner"),turnInfo:Ie("#turn-info"),battleResult:Ie("#battle-result"),battleLoading:Ie("#battle-loading"),battleFeed:Ie("#battle-feed"),battleCards:Ie("#battle-cards"),battleGoal:Ie("#battle-goal"),battleName:Ie("#battle-name"),battleSub:Ie("#battle-sub"),battleTimer:Ie("#b-timer"),allyBar:Ie("#b-bar-ally"),enemyBar:Ie("#b-bar-enemy"),allyLabel:Ie("#b-ally-label"),enemyLabel:Ie("#b-enemy-label"),battleCam:Ie("#b-cam"),avName:Ie("#av-name"),avHp:Ie("#av-hp-fill"),avHint:Ie("#av-hint")};function It(i,e=""){if(!i)return;const t=document.createElement("div");for(t.className=`toast ${e}`,t.textContent=i,ve.toast.appendChild(t);ve.toast.children.length>4;)ve.toast.firstChild.remove();setTimeout(()=>t.remove(),3600)}function Ln(i,e=2800){i&&(ve.banner.textContent=i,ve.banner.classList.remove("hidden"),clearTimeout(G.bannerTimer),G.bannerTimer=setTimeout(()=>ve.banner.classList.add("hidden"),e))}function wi(i,{dismissible:e=!0,wide:t=!1}={}){G.modalDismiss=e,ve.modal.innerHTML=`<div class="modal-veil"><div class="modal ${t?"wide":""}" role="dialog" aria-modal="true">${i}<button class="m-close" data-close title="Close">×</button></div></div>`;const n=ve.modal.querySelector(".modal-veil");n.addEventListener("pointerdown",s=>{s.target===n&&G.modalDismiss&&un()}),ve.modal.querySelectorAll("[data-close]").forEach(s=>s.addEventListener("click",un)),ve.modal.querySelectorAll("[data-modal-close]").forEach(s=>s.addEventListener("click",un)),G.battle&&!G.battle.finished&&(G.battle.modalPaused=!0,G.battle.paused=!0)}function un(){const i=!!ve.modal.firstChild;return ve.modal.innerHTML="",G.modalDismiss=!1,G.battle&&!G.battle.finished&&(G.battle.modalPaused=!1,G.battle.pauseOverlayOn||(G.battle.paused=!1)),i}function Dr(i=!1){wi(`
    <div class="m-kicker">Field Manual</div>
    <h2>How to Wage War</h2>
    <p class="m-text">${i?"Battles are fought in real time. Select companies, issue orders, and take personal command of your general when the press is thickest.":"The campaign unfolds day by day across a living realm. Every decision is written into the chronicle."}</p>
    <div class="help-grid">
      <div>
        <h4>${i?"Battle Controls":"Campaign"}</h4>
        ${i?`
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
        `:`
          <div class="hk"><span>Select host or settlement</span><b>Left-click</b></div>
          <div class="hk"><span>March / attack with host</span><b>Right-click target</b></div>
          <div class="hk"><span>Pan / zoom map</span><b>Drag · Wheel</b></div>
          <div class="hk"><span>End the day</span><b>Space · End Day</b></div>
          <div class="hk"><span>Close dialog</span><b>Esc</b></div>
        `}
      </div>
      <div>
        <h4>${i?"Holding the Field":"Ruling the Realm"}</h4>
        ${i?`
          <div class="hk"><span>Walls have hp</span><b>Trebuchets breach sections</b></div>
          <div class="hk"><span>Ram breaks the gate</span><b>Then cavalry can pour in</b></div>
          <div class="hk"><span>Ladders scale walls</span><b>Storm Walls order (R)</b></div>
          <div class="hk"><span>Morale breaks companies</span><b>Rout means they flee</b></div>
          <div class="hk"><span>Hero falls</span><b>Revived after a moment</b></div>
          <div class="hk"><span>Assault the keep</span><b>Rout the whole garrison</b></div>
        `:`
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
  `,{wide:!0})}function Mu(){return G.state?.settings||G.uiSettings||(G.uiSettings=Ea())}function Sa(){const i=Mu();Ue.setVolumes(i.music??.55,i.sfx??.75),Ue.setMuted(!!i.muted)}function ic(i=!1){const e=Mu();wi(`
    <div class="m-kicker">Royal Council</div>
    <h2>Settings</h2>
    <div class="setting-row"><label>Music Volume</label><input id="set-music" type="range" min="0" max="100" value="${Math.round((e.music??.55)*100)}"><span class="val" id="set-music-v">${Math.round((e.music??.55)*100)}%</span></div>
    <div class="setting-row"><label>Battle &amp; Ambience Volume</label><input id="set-sfx" type="range" min="0" max="100" value="${Math.round((e.sfx??.75)*100)}"><span class="val" id="set-sfx-v">${Math.round((e.sfx??.75)*100)}%</span></div>
    <div class="setting-row"><label>Difficulty</label><select id="set-diff">
      ${["easy","normal","hard"].map(s=>`<option value="${s}" ${e.difficulty===s?"selected":""}>${s[0].toUpperCase()+s.slice(1)}</option>`).join("")}
    </select></div>
    <div class="setting-row"><label>Battle Size</label><select id="set-size">
      ${[["small","Small Companies"],["standard","Standard Hosts"],["large","Grand Armies"]].map(([s,a])=>`<option value="${s}" ${e.battleSize===s?"selected":""}>${a}</option>`).join("")}
    </select></div>
    <div class="setting-row"><label>Graphics Quality</label><select id="set-quality">
      ${[["auto","Auto"],["high","High"],["low","Low (faster)"]].map(([s,a])=>`<option value="${s}" ${e.quality===s?"selected":""}>${a}</option>`).join("")}
    </select></div>
    <p class="hint-line">Graphics quality and battle size take effect at the next battle. Difficulty affects enemy resolve and the damage you take in Hero View.</p>
    <div class="m-actions"><button class="gold-btn" data-modal-close>Done</button></div>
  `);const t=Ie("#set-music"),n=Ie("#set-sfx");t?.addEventListener("input",()=>{e.music=t.value/100,Ie("#set-music-v").textContent=`${t.value}%`,Sa()}),n?.addEventListener("input",()=>{e.sfx=n.value/100,Ie("#set-sfx-v").textContent=`${n.value}%`,Sa()}),Ie("#set-diff")?.addEventListener("change",s=>{e.difficulty=s.target.value}),Ie("#set-size")?.addEventListener("change",s=>{e.battleSize=s.target.value}),Ie("#set-quality")?.addEventListener("change",s=>{e.quality=s.target.value}),G.state&&Tn(G.state)}function sc(){const i=wo();if(ve.title.innerHTML=`
    <div class="title-bg" style="background-image:url('./art/hero-siege.jpg')"></div>
    <div class="title-shade"></div>
    <div class="title-inner">
      <div class="title-kicker">Anno Domini MCCLXXXVII · The Lion and the Eagle</div>
      <h1 class="title-logo">MEDIEVAL CONQUEST<em>Age of Kingdoms</em></h1>
      <p class="title-tagline">Seven crowns. One continent. Raise hosts, weather sieges, and carve a kingdom from iron and fire — from the war table to the breach in the wall.</p>
      <div class="title-menu">
        ${i?'<button class="title-btn primary" data-title="continue"><span class="tb-icon">⚔</span><span><span class="tb-main">Continue Campaign</span><span class="tb-sub" id="title-save-sub">Return to your saved realm</span></span></button>':""}
        <button class="title-btn ${i?"":"primary"}" data-title="new"><span class="tb-icon">♛</span><span><span class="tb-main">New Campaign</span><span class="tb-sub">Begin as King Aldric IV of Aldermere</span></span></button>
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
    <div class="title-foot">Version ${Bu} · A fully procedural medieval warfare simulation — no external assets, every stone and soldier generated in code.</div>
  `,ve.title.querySelectorAll("[data-title]").forEach(e=>{e.addEventListener("click",()=>{Ue.init(),Sa();const t=e.dataset.title;t==="new"?wo()?(wi(`
            <div class="m-kicker">A New Reign</div>
            <h2>Begin a New Campaign?</h2>
            <p class="m-text">Starting anew will overwrite your saved realm and its chronicle. The old crown will be forgotten.</p>
            <div class="m-actions">
              <button class="ghost-btn" data-modal-close>Keep My Realm</button>
              <button class="gold-btn" id="confirm-new">Begin Anew</button>
            </div>
          `),Ie("#confirm-new")?.addEventListener("click",()=>{un(),jh()})):jh():t==="continue"?_1():t==="settings"?(G.uiSettings=G.uiSettings||Ea(),ic()):t==="help"&&Dr(!1)})}),i){const e=Pl();if(e){const t=Ie("#title-save-sub");t&&(t.textContent=`Day ${e.day} · ${Ze[e.playerFaction]?.short||"Aldermere"} · ${(()=>{try{return Object.values(e.settlements).filter(n=>n.faction===e.playerFaction).length}catch{return"—"}})()} settlements held`)}}}function ks(i){G.screen=i,ve.title.classList.toggle("hidden",i!=="title"),ve.campaign.classList.toggle("hidden",i!=="campaign"),ve.battle.classList.toggle("hidden",i!=="battle")}function jh(){const i=Yu(Math.floor(Date.now()/1e3)%1e5+1287);i.settings=Object.assign(Ea(),G.uiSettings||{}),G.state=Hs(i),G.selected=null,G.tab="host",ni(G.state),Tn(G.state),Su(),It("The Lion Host encamps before Greywater. The war begins.","good")}function _1(){const i=Pl();if(!i){It("No saved campaign found.","bad"),sc();return}G.state=Hs(i),G.selected=null,G.tab="host",Su(),It(`Welcome back, my liege. Day ${G.state.day} dawns.`,"good")}function Su(i){ks("campaign"),un(),G.map||x1(),G.map.setState(G.state),G.map.invalidate(),G.map.resize(),G.state.mapZoom&&typeof G.state.mapZoom=="number"&&(G.map.zoom=Ji(G.state.mapZoom,.75,2.8)),Sa(),Ue.init(),Ue.setMusicMode("campaign"),Ue.startAmbience("campaign"),ri(),setTimeout(()=>Nr(),350),Ln(`${Mn(G.state.day).name} ${wl(G.state.day)} · Year ${ns(G.state.day)}`)}function x1(){const i=Ie("#camp-map"),e=Ie("#map-tooltip");G.map=new Mf(i,e,{getSelection:()=>G.selected,onViewChange:()=>{G.state&&(G.state.mapZoom=G.map.zoom)},onMapClick:(t,n,s)=>{Ue.init(),t?wa(t):(G.selected=null,G.state.selection=null,G.map&&G.map.invalidate(),Ir())},onMapContext:(t,n,s)=>b1(t,n,s),onMapDoubleClick:t=>{t&&wa(t)}})}function wa(i){!i||!(i.kind==="army"?G.state.armies[i.id]:G.state.settlements[i.id])||(G.selected={kind:i.kind,id:i.id},G.state.selection=G.selected,G.tab=i.kind==="army"?"host":"realm",G.map?.invalidate(),Ue.playSfx("uiClick"),Ir())}function bl(i,e){wa({kind:i,id:e})}function b1(i,e,t){const n=G.state;if(!n)return;const s=G.selected;if(Ue.init(),!s||s.kind!=="army"){i&&wa(i);return}const a=n.armies[s.id];if(!a||a.faction!==n.playerFaction){i&&wa(i);return}if(a.besieging,i?.kind==="settlement"){const r=n.settlements[i.id];if(!r)return;if(r.faction===n.playerFaction){const o=$s(n,a.id,r.x-10,r.y+8,r.id,"settlement");ta(o.msg,"Marching to "+r.name)}else if(Sn(n,a.faction,r.faction)){const o=$s(n,a.id,r.x-18,r.y+8,r.id,"settlement");ta(o.msg,`Marching on ${r.name}`)}else It(`${r.name} belongs to ${Ze[r.faction].short}, with whom you are at peace.`,"bad"),Ue.playSfx("uiDeny")}else if(i?.kind==="army"){const r=n.armies[i.id];if(!r)return;if(r.faction===a.faction){const o=$s(n,a.id,r.x+8,r.y+8);ta(o.msg,"Marching to join "+r.name)}else if(Sn(n,a.faction,r.faction))if(Math.hypot(r.x-a.x,r.y-a.y)<=44)Ru(a.id,r.id);else{const l=$s(n,a.id,r.x,r.y);ta(l.msg,`Marching to intercept ${r.name}`)}else It(`${r.name} serves a power at peace with you.`,"bad")}else{const r=$s(n,a.id,e,t);ta(r.msg,"The host strikes camp and marches")}}function ta(i,e){i&&It(i,i.toLowerCase().includes("not")||i.toLowerCase().includes("no ")||i.toLowerCase().includes("need")?"bad":""),e&&Ln(e),G.state&&Tn(G.state),ri()}function ri(){const i=G.state;if(!i)return;Hs(i),ni(i),wu(),M1(),S1(),Tu(),Ir(),w1(),G.map?.setState(i),G.map?.invalidate();const e=Ie("#btn-audio");e&&e.classList.toggle("off",!!i.settings.muted)}function wu(){const i=G.state,e=i.factions[i.playerFaction],t=Ze[i.playerFaction],n=cf(i,i.playerFaction),s=Mn(i.day),a=Ie("#brand-crest");a&&(a.textContent=Lr(t)),Ie("#brand-sub").textContent=`${t.name} · ${t.motto}`;const r=[["⚜",Ht(e.gold),"Treasury",Kh(n.net),n.net>=0?"up":"down"],["❖",Ht(e.food),"Granary",Kh(n.food),n.food>=0?"up":"down"],["✦",Ht(e.renown),"Renown",`${Math.min(80,Math.round(e.renown/80*100))}%`,""],["⚔",Ht(Ll(i,i.playerFaction)),"Men at Arms",`${qn(i,i.playerFaction).length} hosts`,""]];ve.resources.innerHTML=r.map(([o,l,c,h,d])=>`
    <div class="res"><span class="ri">${o}</span><div><div class="rv">${l}</div><div class="rl">${c}</div></div>${h?`<span class="rd ${d}">${h}</span>`:""}</div>
  `).join(""),ve.date.innerHTML=`<div class="dp-day">${s.name} ${wl(i.day)} · ${ns(i.day)}</div><div class="dp-sub">Day ${i.day} · ${t.short} Ascendant</div>`}function M1(){const e=G.state.objectives||[];ve.objectives.innerHTML="<h4>Royal Objectives</h4>"+e.map(t=>`
    <div class="obj ${t.done?"done":""}">
      <div class="o-mark">${t.done?"✓":"•"}</div>
      <div><b>${Ne(t.title)}</b><span>${Ne(t.desc)}</span><span>${Ne(t.progress)}</span></div>
    </div>
  `).join("")}function S1(){const i=G.state,e=Mn(i.day),n=i.factions[i.playerFaction].wars.map(s=>Ze[s]?.short).filter(Boolean);ve.season.innerHTML=`
    <h4>Season &amp; Realm</h4>
    <div class="ms-main">
      <span class="ms-icon">${m1[e.id]||"☀"}</span>
      <div>
        <div class="ms-name">${e.name} · ${ns(i.day)}</div>
        <div class="ms-desc">${e.desc}. ${n.length?`At war with ${n.join(", ")}.`:"The realm is at peace."}</div>
      </div>
    </div>`,ve.legend.innerHTML=`
    <span><i style="background:${Ze.aldermere.color}"></i>Aldermere</span>
    <span><i style="background:#d6534b"></i>At War</span>
    <span><i style="background:#7fc27f"></i>Allied</span>
    <span><i style="background:#d9b25c"></i>Selected</span>`}function w1(){const i=G.state,e=Mn(i.day);ve.turnInfo.innerHTML=`<b>Day ${i.day}</b> · ${e.name}, ${ns(i.day)}<br>${Dn(i,i.playerFaction).length} settlements · ${Ht(Ll(i,i.playerFaction))} men under arms`,Ie("#btn-endday").disabled=G.battle!=null}function Tu(){ve.tabs.innerHTML=v1.map(([i,e])=>`<button data-tab="${i}" class="${G.tab===i?"active":""}">${e}</button>`).join("")}function Ir(){if(!G.state)return;Tu();const e={host:ed,realm:A1,court:C1,crown:R1,chronicle:P1}[G.tab]||ed;ve.panel.innerHTML=e(),ve.panel.scrollTop=0}function T1(i,e,t){return`<div class="panel-empty"><span class="pe-icon">${i}</span><b>${e}</b><div style="margin-top:4px">${t}</div></div>`}function Eu(i,e,t,n=[]){const s=n.filter(Boolean).map(a=>typeof a=="string"?`<span class="tag">${a}</span>`:`<span class="tag ${a.cls||""}">${a.text}</span>`).join("");return`<div class="panel-head">
    <div class="ph-crest" style="background:linear-gradient(160deg, ${i.secondary}, ${i.color}); color:#fff; text-shadow:0 1px 3px #000">${Lr(i)}</div>
    <div style="flex:1"><h3>${Ne(e)}</h3><div class="ph-sub">${Ne(t)}</div><div>${s}</div></div>
  </div>`}function Yt(i,e){return`<div class="stat"><div class="sv">${i}</div><div class="sl">${e}</div></div>`}function Zi(i,e=""){return`<div class="bar ${e}"><i style="width:${Ji(i,0,100)}%"></i></div>`}function E1(i,e){return`<span class="pips">${Array.from({length:e},(t,n)=>`<i class="${n<i?"on":""}"></i>`).join("")}</span>`}function Au(i,e=()=>!0){const t=G.state;return'<option value="">— None —</option>'+Object.values(t.characters).filter(s=>s.faction===t.playerFaction&&s.alive!==!1&&e(s)).map(s=>`<option value="${s.id}" ${i===s.id?"selected":""}>${Ne(s.name)}${s.isPlayer?" (King)":""} · Skill ${s.skill}</option>`).join("")}function ed(){const i=G.state,e=G.selected,t=e?.kind==="army"?i.armies[e.id]:null;if(!t){const u=qn(i,i.playerFaction);return`<div class="section-title">Your Hosts</div>
      ${u.length?u.map(f=>{const p=f.general?i.characters[f.general]:null;return`<div class="card clickable" data-action="select-army" data-id="${f.id}">
          <div class="c-top"><div><div class="c-name">${Ne(f.name)}</div><div class="c-sub">${Ne(p?p.name:"No commander")}</div></div>
          <div class="c-right">${Ht(Zt(f))} men<div style="font-weight:400;color:var(--parch-dim)">${Jh[f.stance]||f.stance}</div></div></div>
          <div class="mini-grid" style="grid-template-columns:1fr 1fr 1fr">
            <div class="stat"><div class="sv">${Math.round(f.morale)}%</div><div class="sl">Morale</div></div>
            <div class="stat"><div class="sv">${Math.round(f.supply)}%</div><div class="sl">Supply</div></div>
            <div class="stat"><div class="sv">${Object.values(f.roster).reduce((y,g)=>y+g.length,0)}</div><div class="sl">Companies</div></div>
          </div>
          ${f.besieging&&i.settlements[f.besieging]?`<div class="hint-line">⚔ Besieging ${Ne(i.settlements[f.besieging].name)} — ${Math.round(i.settlements[f.besieging].underSiege?.progress||0)}% invested</div>`:""}
        </div>`}).join(""):T1("⚔","No hosts in the field","Raise a company or wait for levies to muster.")}
      <p class="hint-line">Click a host on the map or in this list, then right-click a settlement or the open country to march.</p>`}const n=t.faction===i.playerFaction,s=Ze[t.faction]||Ze.aldermere,a=t.general?i.characters[t.general]:null,r=[Jh[t.stance]||t.stance,n?null:{text:"Foreign Host",cls:"red"}];t.besieging&&r.push({text:"Walls Invested",cls:"red"});const o=Object.keys(t.roster).filter(u=>xn[u]),l=o.reduce((u,f)=>u+t.roster[f].length,0),c=Dn(i,i.playerFaction).some(u=>Math.hypot(u.x-t.x,u.y-t.y)<28);let h="";if(n&&t.besieging&&i.settlements[t.besieging]){const u=i.settlements[t.besieging],f=Math.round(u.underSiege?.progress||0);h=`
      <div class="section-title">Siege of ${Ne(u.name)}</div>
      <div class="hint-line">Investment ${f}% · Starvation weakens the garrison each day. At 100% the walls are ready to fall.</div>
      ${Zi(f,"red")}
      <div class="btn-row">
        <button class="sm-btn war" data-action="assault" data-army="${t.id}" data-settlement="${u.id}">Storm the Walls ⚔</button>
        <button class="sm-btn" data-action="negotiate" data-army="${t.id}" data-settlement="${u.id}">Demand Surrender</button>
        <button class="sm-btn" data-action="lift" data-army="${t.id}">Lift Siege</button>
      </div>`}else if(n){const u=Object.values(i.settlements).find(f=>f.faction!==i.playerFaction&&Sn(i,t.faction,f.faction)&&Math.hypot(f.x-t.x,f.y-t.y)<40&&!f.underSiege);u&&(h+=`<div class="section-title">Nearby Target</div>
        <div class="card"><div class="c-top"><div><div class="c-name">${Ne(u.name)}</div><div class="c-sub">${Ne(Ze[u.faction].short)} · Garrison ${u.garrison}</div></div>
        <div class="c-right">${Math.round(Math.hypot(u.x-t.x,u.y-t.y))} leagues</div></div>
        <div class="btn-row"><button class="sm-btn war" data-action="invest" data-army="${t.id}" data-settlement="${u.id}">Invest the Siege</button>
        <button class="sm-btn" data-action="select-settlement" data-id="${u.id}">Inspect</button></div></div>`)}let d="";if(n){const f=Object.values(i.armies).filter(p=>p.faction!==t.faction&&Sn(i,t.faction,p.faction)).map(p=>({e:p,d:Math.hypot(p.x-t.x,p.y-t.y)})).filter(p=>p.d<46).sort((p,y)=>p.d-y.d).slice(0,2);f.length&&(d='<div class="section-title">Enemy in Reach</div>'+f.map(({e:p,d:y})=>`
        <div class="card"><div class="c-top"><div><div class="c-name">${Ne(p.name)}</div><div class="c-sub">${Ne(Ze[p.faction].short)} · ${Ht(Zt(p))} men</div></div>
        <div class="c-right">${Math.round(y)} leagues</div></div>
        <div class="btn-row"><button class="sm-btn war" data-action="fieldbattle" data-army="${t.id}" data-enemy="${p.id}">Give Battle ⚔</button></div></div>
      `).join(""))}return`
    ${Eu(s,t.name,`${s.name}${a?" · "+a.name+(n?"":` (Skill ${a.skill})`):" · No commander"}`,r)}
    <div class="stat-grid" style="grid-template-columns:repeat(2,1fr)">
      ${Yt(Ht(Zt(t)),"Men")}
      ${Yt(`${Math.round(t.morale)}%`,"Morale")}
      ${Yt(`${Math.round(t.supply)}%`,"Supply")}
      ${Yt(l,"Companies")}
    </div>
    <div class="mini-grid" style="grid-template-columns:1fr 1fr">
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Morale</div>${Zi(t.morale,t.morale<40?"red":"green")}</div>
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Supply</div>${Zi(t.supply,t.supply<35?"red":"blue")}</div>
    </div>
    ${c&&n?'<p class="hint-line">The host is camped within reach of a friendly settlement and may recruit fresh companies.</p>':""}
    ${n?`
      <div class="section-title">Orders</div>
      <div class="btn-row">
        <button class="sm-btn" data-action="train" data-army="${t.id}">Drill Host · 140g</button>
        <button class="sm-btn" data-action="focus-army" data-army="${t.id}">Locate on Map</button>
      </div>
      ${h}
      ${d}
      <div class="section-title">Commander</div>
      <select class="panel-select" data-change="army-general" data-army="${t.id}">
        ${Au(t.general,u=>!u.assignedArmy||u.assignedArmy===t.id)}
      </select>
    `:'<p class="hint-line">This foreign host is beyond your command. Select one of your own hosts to issue orders.</p>'}
    <div class="section-title">Roster</div>
    <div>
      ${o.length?o.map(u=>{const f=xn[u],p=t.roster[u],y=p.reduce((v,b)=>v+(b.strength??1),0),g=Math.round(y*f.count);return`<div class="roster-row">
          <div class="rr-icon">${y1(f)}</div>
          <div class="rr-main"><div class="rr-name">${Ne(f.name)}</div><div class="rr-sub">${Ne(f.role)} · ${p.length} co. · ${g} men</div></div>
          <div class="rr-count">${p.length}</div>
          ${n?`<div class="rr-actions">
            <button class="mini-btn" title="Disband one company" data-action="disband" data-army="${t.id}" data-unit="${u}">−</button>
            <button class="mini-btn" title="Recruit one company (${f.cost}g, ${f.count} men)" data-action="recruit" data-army="${t.id}" data-unit="${u}">+</button>
          </div>`:""}
        </div>`}).join(""):'<p class="hint-line">Only a handful of stragglers remain.</p>'}
    </div>
    <div class="section-title">Company Details</div>
    ${o.length?o.slice(0,3).map(u=>{const f=xn[u];return`<div class="card"><div class="c-top"><div><div class="c-name">${Ne(f.name)}</div><div class="c-sub">${Ne(f.desc)}</div></div></div>
        <div class="hint-line" style="margin-bottom:0">${f.abilities?.map(p=>`<span class="tag">${Ne(p)}</span>`).join("")||""}</div></div>`}).join(""):""}
  `}function A1(){const i=G.state,e=G.selected,t=e?.kind==="settlement"?i.settlements[e.id]:null;if(!t)return`<div class="section-title">Your Settlements</div>
      ${Dn(i,i.playerFaction).sort((d,u)=>(u.capital?1:0)-(d.capital?1:0)).map(d=>{const u=Ze[d.faction];return`<div class="card clickable ${d.underSiege?"sel":""}" data-action="select-settlement" data-id="${d.id}">
          <div class="c-top"><div class="c-name">${Ne(d.name)}</div><div class="c-right">${Qh[d.type]||d.type}</div></div>
          <div class="c-sub">${d.capital?"Capital · ":""}${Ne(d.trait||u.name)}</div>
          <div class="mini-grid" style="grid-template-columns:repeat(3,1fr)">
            <div class="stat"><div class="sv">${d.garrison}</div><div class="sl">Garrison</div></div>
            <div class="stat"><div class="sv">${Math.round(d.order)}%</div><div class="sl">Order</div></div>
            <div class="stat"><div class="sv">${d.fortLevel||d.fort||0}</div><div class="sl">Fort</div></div>
          </div>
          ${d.underSiege?'<div class="tag red" style="margin-top:6px">⚔ Under Siege</div>':""}
          ${d.construction?`<div class="hint-line" style="margin-bottom:0">Building ${Ne(Xi[d.construction.id]?.name||d.construction.id)} · ${d.construction.daysLeft}d</div>`:""}
        </div>`}).join("")}
      <p class="hint-line">Select a settlement on the map or in this list to govern it.</p>`;const n=Ze[t.faction],s=t.faction===i.playerFaction,a=Mn(i.day),r=[Qh[t.type]||t.type,t.capital?"Capital":null,t.underSiege?{text:"⚔ Under Siege",cls:"red"}:null,t.construction?{text:`Building: ${Xi[t.construction.id]?.name||t.construction.id}`,cls:"green"}:null];i.factions[i.playerFaction].relations[t.faction];const o=t.governor?i.characters[t.governor]:null,l=t.order<35?"red":t.order<60?"":"green";let c="";if(s){const h=Object.keys(gi).map(f=>`<button class="sm-btn ${t.tax===f?"order-active":""}" data-action="tax" data-settlement="${t.id}" data-level="${f}" title="${Ne(gi[f].desc)}">${gi[f].name}</button>`).join(""),u=["farm","barracks","market","smithy","mill","church","walls_upgrade"].map(f=>{const p=Xi[f];if(!p)return"";const y=f==="walls_upgrade"?t.fortLevel||0:t.buildings[f]||0,g=f==="walls_upgrade"?5:p.max,v=y>=g,b=t.construction?.id===f,x=!!t.construction;return`<div class="build-row">
        <div class="br-main"><div class="br-name">${Ne(p.name)}${E1(y,g)}</div><div class="br-desc">${Ne(p.desc)}</div></div>
        <button class="sm-btn ${b?"good":""}" data-action="build" data-settlement="${t.id}" data-building="${f}" ${v||x?"disabled":""}>${b?`${t.construction.daysLeft}d`:v?"Max":`${p.cost}g`}</button>
      </div>`}).join("");c=`
      <div class="section-title">Taxation</div>
      <div class="btn-row">${h}</div>
      <div class="hint-line">${Ne(gi[t.tax||"normal"].desc)}</div>
      <div class="section-title">Governor</div>
      <select class="panel-select" data-change="settlement-governor" data-settlement="${t.id}">
        ${Au(t.governor,f=>(!f.assignedArmy||f.assignedArmy==="")&&(!f.assignedSettlement||f.assignedSettlement===t.id))}
      </select>
      ${o?"":'<div class="hint-line">No governor appointed. A skilled lord raises order and prosperity.</div>'}
      <div class="section-title">Works &amp; Defences</div>
      ${t.construction?`<div class="hint-line">Masons are at work on <b>${Ne(Xi[t.construction.id]?.name||t.construction.id)}</b> — ${t.construction.daysLeft} day(s) remaining.</div>${Zi(100-t.construction.daysLeft/Math.max(1,t.construction.total)*100)}`:""}
      <div>${u}</div>
      <div class="section-title">Garrison &amp; Order</div>
      <div class="btn-row">
        <button class="sm-btn" data-action="suppress" data-settlement="${t.id}">Restore Order · 120g</button>
      </div>
      ${t.order<45?`<div class="hint-line">Unrest is simmering. {${t.unrestTimer||0}d} of agitation — restore order before rebellion breaks out.</div>`:""}
    `}else c=`
      <div class="section-title">Foreign Holding</div>
      <div class="hint-line">${Ne(n.name)} · ${t.faction===i.playerFaction?"":Sn(i,i.playerFaction,t.faction)?"Your realm is at <b>war</b> with this power.":"Your realm is at peace with this power."}</div>
      ${Sn(i,i.playerFaction,t.faction)?`<p class="hint-line">To take ${Ne(t.name)}, select one of your hosts and right-click this settlement on the map to march upon it. Once invested, you may storm the walls from the Host panel.</p>`:""}
    `;return`
    ${Eu(n,t.name,`${n.name}${t.trait?" · "+t.trait:""}`,r)}
    <div class="stat-grid">
      ${Yt(t.garrison,"Garrison")}
      ${Yt(`${Math.round(t.order)}%`,"Order")}
      ${Yt(`${Math.round(t.prosperity)}%`,"Prosperity")}
      ${Yt(t.fortLevel??t.fort??0,"Fort Level")}
      ${Yt(`${t.lastIncome??0}g`,"Daily Income")}
      ${Yt(`${t.lastFood??0}`,"Daily Food")}
    </div>
    <div class="mini-grid" style="grid-template-columns:1fr 1fr">
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Public Order</div>${Zi(t.order,l)}</div>
      <div><div class="sl" style="font-size:.76rem;color:var(--parch-dim);text-transform:uppercase">Prosperity</div>${Zi(t.prosperity,"blue")}</div>
    </div>
    ${t.underSiege?`<div class="card" style="margin-top:10px;border-color:rgba(214,83,75,.5)"><div class="c-top"><div><div class="c-name">⚔ Under Siege</div><div class="c-sub">${Ne(i.armies[t.underSiege.armyId]?.name||"An enemy host")} · day ${t.underSiege.days} · investment ${Math.round(t.underSiege.progress)}%</div></div></div>${Zi(t.underSiege.progress,"red")}</div>`:""}
    ${o?`<div class="hint-line">Governed by <b style="color:var(--gold-hi)">${Ne(o.name)}</b> · ${Ne(o.trait||"")}</div>`:""}
    ${c}
    <div class="section-title">Court &amp; Chronicle</div>
    <div class="hint-line">${Ne(a.name)} · ${Ne(n.motto)} · ${Ne(n.leader)}</div>
  `}function C1(){const i=G.state,e=Object.values(i.characters).filter(n=>n.faction===i.playerFaction&&n.alive!==!1),t=Object.values(i.characters).filter(n=>n.faction&&n.faction!==i.playerFaction&&n.alive!==!1);return`<div class="section-title">Your Court</div>
    ${e.map(n=>{let s="Unassigned";return n.assignedArmy&&i.armies[n.assignedArmy]&&(s=`Commands ${i.armies[n.assignedArmy].name}`),n.assignedSettlement&&i.settlements[n.assignedSettlement]&&(s=`Governs ${i.settlements[n.assignedSettlement].name}`),n.isPlayer&&(s=`${i.factions[i.playerFaction].leader} · Commands ${i.armies[n.assignedArmy]?.name||"the royal host"}`),`<div class="card">
        <div class="c-top"><div><div class="c-name">${Ne(n.name)}</div><div class="c-sub">${Ne(n.bio||"")}</div></div></div>
        <div class="mini-grid" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><div class="sv">${n.skill}</div><div class="sl">Skill</div></div>
          <div class="stat"><div class="sv">${Math.round(n.loyalty??70)}%</div><div class="sl">Loyalty</div></div>
          <div class="stat"><div class="sv" style="font-size:.82rem">${Ne(n.trait||"—")}</div><div class="sl">Trait</div></div>
        </div>
        <div class="hint-line" style="margin-bottom:0">${Ne(s)}</div>
      </div>`}).join("")}
    <div class="section-title">Rival Commanders</div>
    ${t.map(n=>`<div class="faction-row">
      <div class="fr-swatch" style="background:linear-gradient(160deg, ${Ze[n.faction]?.secondary||"#888"}, ${Ze[n.faction]?.color||"#444"})">${Lr(Ze[n.faction])}</div>
      <div class="fr-main"><div class="fr-name">${Ne(n.name)}</div><div class="fr-rel">${Ne(n.title||n.trait||"")} · ${Ne(Ze[n.faction]?.short||"")}${n.assignedSettlement&&i.settlements[n.assignedSettlement]?" · holds "+Ne(i.settlements[n.assignedSettlement].name):""}</div></div>
    </div>`).join("")}`}function R1(){const i=G.state,e=i.factions[i.playerFaction],t=Ki.filter(n=>n!==i.playerFaction&&i.factions[n]&&!i.factions[n].defeated);return`<div class="section-title">The Crown &amp; Foreign Powers</div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
      ${Yt(e.wars.length,"Wars")}
      ${Yt(e.allies.length,"Alliances")}
      ${Yt(e.trade.length,"Trade Pacts")}
    </div>
    <div style="height:10px"></div>
    ${t.map(n=>{i.factions[n];const s=Ze[n],a=Sn(i,i.playerFaction,n),r=e.allies.includes(n),o=e.trade.includes(n),l=Math.round(e.relations[n]??50),c=[a?{text:"At War",cls:"red"}:{text:"At Peace",cls:"green"},r?{text:"Alliance",cls:"green"}:null,o?"Trade Pact":null],h=!a&&!r&&l>=60,d=!a&&!o&&l>=45;return`<div class="faction-row" style="align-items:flex-start">
        <div class="fr-swatch" style="background:linear-gradient(160deg, ${s.secondary}, ${s.color})">${Lr(s)}</div>
        <div class="fr-main">
          <div class="fr-name">${Ne(s.name)}</div>
          <div class="fr-rel">${Ne(s.leader)} · Power ${gf(i,n)} · ${Ht(Ll(i,n))} men · Relations ${l}%</div>
          <div>${c.map(u=>typeof u=="string"?`<span class="tag">${u}</span>`:`<span class="tag ${u.cls}">${u.text}</span>`).join("")}</div>
          <div class="btn-row">
            ${a?`<button class="sm-btn good" data-action="diplomacy" data-faction="${n}" data-op="peace">Sue for Peace</button>`:`<button class="sm-btn war" data-action="diplomacy" data-faction="${n}" data-op="war">Declare War</button>`}
            <button class="sm-btn" data-action="diplomacy" data-faction="${n}" data-op="alliance" ${h?"":"disabled"} title="${r?"Already allied":a?"Cannot ally while at war":l<60?"Requires 60+ relations":""}">${r?"Allied":"Propose Alliance"}</button>
            <button class="sm-btn" data-action="diplomacy" data-faction="${n}" data-op="trade" ${d?"":"disabled"} title="${o?"Trade pact active":a?"Cannot trade while at war":l<45?"Requires 45+ relations":""}">${o?"Trade Active":"Trade Pact"}</button>
          </div>
        </div>
      </div>`}).join("")}
    <p class="hint-line">Envoys travel day by day; relations drift with war, trade and alliance. A peace signed today may not outlast the winter.</p>`}function P1(){const i=G.state,e={war:"War",victory:"Victory",economy:"Economy",diplomacy:"Diplomacy",realm:"Realm",army:"Army",warning:"Warning",chronicle:"Chronicle",peace:"Peace",alliance:"Alliance",season:"Season"};return`<div class="section-title">The Chronicle</div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
      ${Yt(i.stats?.battlesWon||0,"Victories")}
      ${Yt(i.stats?.battlesLost||0,"Defeats")}
      ${Yt(i.stats?.castlesTaken||0,"Strongholds")}
    </div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);margin-top:6px">
      ${Yt(Ht(i.stats?.menLost||0),"Men Lost")}
      ${Yt(Ht(i.stats?.menSlain||0),"Foes Slain")}
      ${Yt(Math.round(L1(i)),"Renown")}
    </div>
    <div class="section-title">Recent Events</div>
    <div class="log-list">
      ${(i.log||[]).slice(0,45).map(t=>`<div class="log-item ${Ne(t.kind||"")}">
        <div class="li-meta"><span>${Ne(e[t.kind]||t.kind||"Chronicle")}</span><span>Day ${t.day} · ${Ne(t.season||"")}</span></div>
        <div>${Ne(t.text)}</div>
      </div>`).join("")}
    </div>`}function L1(i){return i.factions[i.playerFaction].renown||0}function Vn(i){i&&(i.msg?It(i.msg,i.ok===!1?"bad":""):i.ok&&It("Done."),i.ok===!1?Ue.playSfx("uiDeny"):Ue.playSfx("uiClick"),G.state&&Tn(G.state),ri())}function D1(i){const e=i.target.closest("[data-action]");if(!e||e.disabled)return;const t=G.state;if(!t)return;Ue.init();const n=e.dataset;switch(n.action){case"select-army":bl("army",n.id);break;case"select-settlement":bl("settlement",n.id);break;case"focus-army":{const s=t.armies[n.army];if(s&&G.map){G.map.panX=0,G.map.panY=0;const[a,r]=G.map.worldToScreen(s.x,s.y);G.map.panX+=G.map.W/2-a,G.map.panY+=G.map.H/2-r,G.map.clampPan(),G.map.invalidate(),It(`${s.name} is highlighted on the map.`)}break}case"recruit":Vn(Zu(t,n.army,n.unit,1));break;case"disband":Vn(Ku(t,n.army,n.unit));break;case"train":Vn(Ju(t,n.army));break;case"invest":{const s=sf(t,n.army,n.settlement);Vn(s),s.ok&&Ln(`${t.settlements[n.settlement]?.name||"The castle"} is invested`);break}case"assault":F1(n.army,n.settlement);break;case"negotiate":{const s=rf(t,n.army,n.settlement);Vn(s),s.accepted&&Ln(`${t.settlements[n.settlement]?.name||"The settlement"} surrenders!`);break}case"lift":{const s=af(t,n.army);Vn(s);break}case"fieldbattle":Ru(n.army,n.enemy);break;case"tax":Vn(ef(t,n.settlement,n.level));break;case"build":Vn(tf(t,n.settlement,n.building));break;case"suppress":Vn(nf(t,n.settlement));break;case"diplomacy":N1(n.faction,n.op);break}}function I1(i){const e=i.target.closest("[data-change]");if(!e)return;const t=G.state;if(!t)return;const n=e.dataset;n.change==="army-general"?Vn(Qu(t,n.army,e.value)):n.change==="settlement-governor"&&Vn(ju(t,n.settlement,e.value))}function N1(i,e){const t=G.state,n=t.playerFaction,s=Ze[i];if(!(!s||i===n)){if(e==="peace")So(t,n,i),It(`A truce is signed with ${s.short}.`,"good"),Ln(`Peace with ${s.short}`);else if(e==="war")id(t,n,i),It(`War is declared upon ${s.short}!`,"bad"),Ln(`War with ${s.short}`);else if(e==="alliance"){const a=t.factions[n].relations[i]??50;if(Sn(t,n,i)||a<60){It(`${s.short} refuses an alliance.`,"bad"),Ue.playSfx("uiDeny");return}sd(t,n,i),It(`${s.short} swears alliance with the crown!`,"good"),Ln(`Alliance sealed with ${s.short}`)}else if(e==="trade"){const a=t.factions[n],r=a.relations[i]??50;if(Sn(t,n,i)||a.allies.includes(i)||r<45||a.trade.includes(i)){It(`${s.short} declines a trade pact.`,"bad"),Ue.playSfx("uiDeny");return}a.trade.push(i);const o=t.factions[i];o&&!o.trade.includes(n)&&o.trade.push(n),tt(t,"economy",`A trade pact is sealed with ${s.name}. Merchant caravans take the road.`,"economy"),It(`Trade pact sealed with ${s.short}.`,"good"),Ln(`Trade pact with ${s.short}`)}Tn(t),ri()}}function Cu(i,e,t){const n=G.state,s=n.settlements[i],a=n.armies[e];if(!s||!a)return null;const r=a.faction,o=s.faction,l=Mn(n.day).id,c=r===n.playerFaction?r:o,h=c===r?o:r,d=Math.abs((s.seed||1)+(s.fortLevel||0))%bc.length,u=c===r&&s.governor?n.characters[s.governor]:a.general?n.characters[a.general]:null,f=a.faction===n.playerFaction&&a.general?n.characters[a.general]:null,p={small:.62,standard:.9,large:1.2}[n.settings.battleSize]||.9,y=n.settings.quality==="auto"?"high":n.settings.quality;return{type:t==="attacker"?"siege":"defense",side:t,playerFaction:c,enemyFaction:h,attackerFaction:r,defenderFaction:o,playerRoleLabel:t==="attacker"?"Attacker":"Defender",playerRoster:t==="attacker"?pa(a.roster):Mo(s),enemyRoster:t==="attacker"?Mo(s):pa(a.roster),attackerRoster:pa(a.roster),defenderRoster:Mo(s),layout:d,tiers:bc[d]?.tiers,season:l,weather:bu(l,(s.seed||1)*7+n.day),quality:y,countScale:p,fortLevel:s.fortLevel??s.fort??2,timeLimit:480,targetName:s.name,settlementId:s.id,armyId:e,enemyGeneralId:u?.id||null,enemyGeneralName:u?.name||"the garrison captain",playerName:t==="attacker"?f?.name||Ze[c].leader:s.governor&&n.characters[s.governor]?.faction===n.playerFaction?n.characters[s.governor].name:Ze[c].leader,settings:{...n.settings},playerTitle:t==="attacker"?`Storming ${s.name}`:`Defence of ${s.name}`,enemyName:t==="attacker"?Ze[o].name:a.general&&n.characters[a.general]?n.characters[a.general].name:`${Ze[r].short} Host`}}function pa(i){return JSON.parse(JSON.stringify(i||{}))}function Mo(i){const e=Ze[i.faction]||Ze.aldermere,t=Math.max(40,i.garrison||60),n=i.fortLevel??i.fort??0,s=Ji(t/110,.55,1.7),a={aldermere:["spearmen","swordsmen","heavy_infantry","longbowmen","shieldbearers"],vaskoria:["heavy_infantry","swordsmen","crossbowmen","spearmen","shieldbearers"],skarnheim:["axemen","spearmen","archers","shieldbearers","light_cavalry"],solmara:["spearmen","archers","swordsmen","mounted_archers","light_cavalry"],braewick:["longbowmen","spearmen","shieldbearers","swordsmen","light_cavalry"],ostmark:["crossbowmen","heavy_infantry","spearmen","swordsmen","shieldbearers"]},r=a[e.id]||a.aldermere,o=[Math.round((2+n*.35)*s),Math.round((1.4+n*.22)*s),Math.round((1.3+n*.18)*s),Math.round((1.2+n*.25)*s),Math.max(1,Math.round((1+n*.12)*s))],l={};return r.forEach((c,h)=>{const d=Ji(o[h]||1,1,5);l[c]=Array.from({length:d},()=>({type:c,strength:1}))}),l}function F1(i,e){const t=G.state,n=t.settlements[e],s=t.armies[i];if(!n||!s||!(s.faction===t.playerFaction))return;const r=_n(s),o=Al(n)*(n.underSiege?Math.max(.55,1-(n.underSiege.progress||0)/260):1),l=r/Math.max(1,o),c=l>1.6?"The garrison is badly overmatched.":l>1.05?"The sides are closely matched.":l>.7?"The defenders hold the advantage.":"The odds are grim.",h=Math.round(n.underSiege?.progress||0);wi(`
    <div class="m-kicker">War Council</div>
    <h2>Storm ${Ne(n.name)}?</h2>
    <p class="m-text">${Ne(s.name)} stands ready before the walls. Your engines have invested ${h}% of the defences. Once the assault begins, there is no retreat but the grave or the rout.</p>
    <div class="m-grid">
      <div class="m-box"><h4>Your Host</h4><div class="m-list"><span>Men <b>${Ht(Zt(s))}</b></span><span>Morale <b>${Math.round(s.morale)}%</b></span><span>Supply <b>${Math.round(s.supply)}%</b></span></div></div>
      <div class="m-box bad"><h4>The Defence</h4><div class="m-list"><span>Garrison <b>${n.garrison}</b></span><span>Fort Level <b>${n.fortLevel??n.fort??0}</b></span><span>Order <b>${Math.round(n.order)}%</b></span></div></div>
    </div>
    <p class="hint-line">${Ne(c)} ${h>=100?"The walls are crumbling from the bombardment — a breach or broken gate will open the way.":"Until a breach or the gate is broken, your infantry must climb the ladders."}</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Hold the Siege</button>
      <button class="gold-btn" id="confirm-assault">Sound the Assault</button>
    </div>
  `),Ie("#confirm-assault")?.addEventListener("click",()=>{un();const d=Cu(e,i,"attacker");d&&Fr(d)})}function U1(i,e){const t=G.state,n=t.armies[i],s=t.armies[e];if(!n||!s)return null;const a=Mn(t.day).id,r=0,o=n.general?t.characters[n.general]:null,l=s.general?t.characters[s.general]:null,c={small:.62,standard:.9,large:1.2}[t.settings.battleSize]||.9,h=t.settings.quality==="auto"?"high":t.settings.quality;return{type:"field",side:"attacker",playerFaction:t.playerFaction,enemyFaction:s.faction,attackerFaction:n.faction,defenderFaction:s.faction,playerRoster:pa(n.roster),enemyRoster:pa(s.roster),layout:r,season:a,weather:bu(a,t.day*3+1),quality:h,countScale:c,fortLevel:0,timeLimit:420,targetName:s.name,armyId:i,enemyArmyId:e,enemyGeneralId:l?.id||null,enemyGeneralName:l?.name||"the enemy captain",playerName:o?.name||Ze[t.playerFaction].leader,settings:{...t.settings},playerTitle:`Battle of ${s.name}`,enemyName:s.name}}function Ru(i,e){const t=G.state,n=t.armies[i],s=t.armies[e];if(!n||!s)return;const a=_n(n),r=_n(s),o=a>r*1.3?"Your host is clearly the stronger.":a>r*.85?"The contest is too close to call.":"The enemy host looks the stronger.";wi(`
    <div class="m-kicker">Field of Honour</div>
    <h2>Give Battle to ${Ne(s.name)}?</h2>
    <p class="m-text">The two hosts are within reach of one another. Once steel is drawn, there is no withdrawing in good order.</p>
    <div class="m-grid">
      <div class="m-box"><h4>Your Host</h4><div class="m-list"><span>Men <b>${Ht(Zt(n))}</b></span><span>Morale <b>${Math.round(n.morale)}%</b></span><span>Commander <b>${Ne(n.general&&t.characters[n.general]?t.characters[n.general].name:"—")}</b></span></div></div>
      <div class="m-box bad"><h4>${Ne(Ze[s.faction].short)}</h4><div class="m-list"><span>Men <b>${Ht(Zt(s))}</b></span><span>Morale <b>${Math.round(s.morale)}%</b></span><span>Commander <b>${Ne(s.general&&t.characters[s.general]?t.characters[s.general].name:"—")}</b></span></div></div>
    </div>
    <p class="hint-line">${Ne(o)}</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Withdraw to Camp</button>
      <button class="gold-btn" id="confirm-field">Advance to Battle</button>
    </div>
  `),Ie("#confirm-field")?.addEventListener("click",()=>{un();const l=U1(i,e);l&&Fr(l)})}function Ml(){const i=G.state;if(!i||G.screen!=="campaign"||G.battle)return;Ue.init();const e=Object.keys(i.armies).length;pf(i),Hs(i),Tn(i),ri();const t=Mn(i.day);Ue.playSfx("uiOpen"),Ln(`Day ${i.day} · ${t.name} ${wl(i.day)}, ${ns(i.day)}`);const n=i.log[0];n&&n.day===i.day&&It(n.text,n.kind==="victory"?"good":n.kind==="warning"||n.kind==="war"?"bad":""),Object.keys(i.armies).length<e&&It("A host has been destroyed in the field.","bad"),Nr()}function Nr(){const i=G.state?.pendingDecision;i&&(i.type==="prisoner"?k1(i):i.type==="defense"&&O1(i))}function k1(i){const e=G.state;wi(`
    <div class="m-kicker">Spoils of War</div>
    <h2>${Ne(i.enemyGeneralName||"The Enemy Captain")} in Chains</h2>
    <p class="m-text">${Ne(i.text||"The enemy commander has been taken alive. The army waits upon your judgement.")}</p>
    <div class="m-grid">
      <div class="m-box"><h4>Execute</h4><div class="m-list"><span>Renown <b>+3</b></span><span>Foreign relations <b>Worsen</b></span><span>The enemy captain <b>Dies</b></span></div></div>
      <div class="m-box"><h4>Imprison</h4><div class="m-list"><span>Renown <b>+5</b></span><span>Order <b>+6</b></span><span>Ransom and leverage <b>Yours</b></span></div></div>
    </div>
    <div class="m-actions">
      <button class="sm-btn war" id="prisoner-execute">Execute Before the Gates</button>
      <button class="gold-btn" id="prisoner-imprison">Cast into the Dungeon</button>
    </div>
  `),Ie("#prisoner-execute")?.addEventListener("click",()=>{wc(e,!0),un(),Tn(e),ri(),It("The axe falls. The realm takes note.","bad"),Ln("The enemy commander is executed")}),Ie("#prisoner-imprison")?.addEventListener("click",()=>{wc(e,!1),un(),Tn(e),ri(),It("The enemy commander is imprisoned. Order improves.","good"),Ln("The enemy commander is imprisoned")})}function O1(i){const e=G.state,t=e.settlements[i.settlementId],n=e.armies[i.armyId];wi(`
    <div class="m-kicker">Desperate Hour</div>
    <h2>${Ne(i.title||"The Walls Are Breached!")}</h2>
    <p class="m-text">${Ne(i.text||"The enemy has broken the outer defences and will storm the walls at dawn. Will you take command of the garrison?")}</p>
    <div class="m-grid">
      <div class="m-box"><h4>The Garrison</h4><div class="m-list"><span>Defenders <b>${t?.garrison||0}</b></span><span>Fort Level <b>${t?.fortLevel??t?.fort??0}</b></span><span>Order <b>${Math.round(t?.order||0)}%</b></span></div></div>
      <div class="m-box bad"><h4>The Besiegers</h4><div class="m-list"><span>Host <b>${Ne(n?.name||"Enemy host")}</b></span><span>Men <b>${n?Ht(Zt(n)):"—"}</b></span><span>Commander <b>${Ne(n?.general&&e.characters[n.general]?e.characters[n.general].name:"—")}</b></span></div></div>
    </div>
    <p class="hint-line">Take command to fight the defence in real time. If you decline, the garrison will fight on alone and the outcome will be decided by the fortunes of war.</p>
    <div class="m-actions">
      <button class="ghost-btn" id="defense-decline">Let the Garrison Hold</button>
      <button class="gold-btn" id="defense-command">Take Command of the Walls</button>
    </div>
  `,{dismissible:!1}),Ie("#defense-decline")?.addEventListener("click",()=>{un();const s=lf(e);Tn(e),ri(),It(s?"The garrison holds the walls!":"The castle has fallen.",s?"good":"bad"),Ln(s?"The siege is broken!":"The castle is lost!")}),Ie("#defense-command")?.addEventListener("click",()=>{if(un(),!n||!t){Nr();return}const s=Cu(i.settlementId,i.armyId,"defender");s&&Fr(s)})}const B1={clear:"Clear Skies",overcast:"Overcast",fog:"Fog",rain:"Rain",snow:"Snow"},Pu=i=>{const e=Math.max(0,Math.ceil(i));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`};function z1(i,e=""){if(!i)return;const t=document.createElement("div");for(t.className=`feed-item ${e||""}`,t.textContent=i,ve.battleFeed.appendChild(t);ve.battleFeed.children.length>7;)ve.battleFeed.firstChild.remove();setTimeout(()=>{t.classList.add("fade"),setTimeout(()=>t.remove(),850)},6200)}function Fr(i){const e=G.state;if(!e||G.battle||!i)return;G.battleCfg=i,i.side==="defender"&&e.pendingDecision?.type==="defense"&&(e.pendingDecision=null),Tn(e),un(),G.battleResult=null,G.battleReturning=!1,G.lastHudKey="",G._hudCache={},G.hudMax={player:1,enemy:1},G.battleStartedAt=performance.now(),ve.battleResult.classList.add("hidden"),ve.battleResult.innerHTML="",ve.battleFeed.innerHTML="",ve.battleCards.innerHTML="",ve.battleGoal.innerHTML="",ve.battle.querySelector(".pause-overlay")?.remove(),clearTimeout(G._loadingHideT),ve.battleLoading.classList.remove("gone"),ve.battleLoading.style.display="",Ie("#battle-loading-text").textContent="Raising the banners…",ve.battleName.textContent=i.playerTitle||i.targetName||"Battle";const t=Mn(e.day);ve.battleSub.textContent=`${Ze[i.playerFaction]?.name||""} vs ${Ze[i.enemyFaction]?.short||"the enemy"} · ${t.name} · ${B1[i.weather]||"Clear Skies"}`,ve.battleTimer.textContent=Pu(i.timeLimit||480),ve.allyBar.style.width="50%",ve.enemyBar.style.width="50%",ve.allyLabel.textContent="Your Host",ve.enemyLabel.textContent=i.enemyName||"Enemy",ve.battleCam.textContent="Commander View",ve.battleCam.classList.remove("active"),ve.avName.textContent=i.playerName||Ze[i.playerFaction]?.leader||"Commander",ve.avHp.style.width="100%",ve.avHint.innerHTML="Press <b>C</b> for Hero View · WASD move · Space / Click strike";const n=Ie("#btn-audio");n&&(n.style.display="none"),ks("battle"),Ue.init();const s={onMessage:(a,r)=>z1(a,r),onHud:a=>V1(a),onPauseRequest:()=>{if(ve.modal.firstChild){un();return}Lu()},onEnd:a=>W1(a)};setTimeout(()=>{if(!(!G.battleCfg||G.screen!=="battle"))try{const a=new f1(ve.battle,i,s);G.battle=a,a.init(),a.start(),requestAnimationFrame(()=>{setTimeout(()=>{Sl(),a.emitHud&&a.emitHud(!0)},220)})}catch(a){console.error("Battle failed to start",a),Ie("#battle-loading-text").textContent="The field could not be prepared — returning to the war table…",setTimeout(()=>{G.battle=null,Sl(),Ue.stopAmbience(),Ue.setMusicMode("campaign"),ks("campaign"),ri(),It("The battlefield could not be rendered. Returned to the campaign.","bad")},1500)}},90)}function G1(i){return[Math.round(i.timeLeft),i.cards.map(e=>`${e.count}${e.selected?"s":""}${e.routed?"r":""}${e.dead?"d":""}${e.mode[0]}${e.wall?"w":""}${Math.round(e.morale/8)}`).join(",")].join("|")}function H1(i){return i.dead?"Destroyed":i.routed?"Routing!":i.wall?"On the Walls":i.mode==="charge"?"Charging":i.mode==="assault"?"Storming":i.mode==="advance"?"Advancing":i.mode==="hold"?"Holding":i.mode}function V1(i){if(!G.battleCfg)return;const e=G._hudCache||(G._hudCache={}),t=(o,l,c)=>{e[o]!==c&&(e[o]=c,l.textContent=c)},n=(o,l,c,h)=>{e[o]!==h&&(e[o]=h,l.style[c]=h)};t("timer",ve.battleTimer,Pu(i.timeLeft)),G.hudMax.player=Math.max(G.hudMax.player,i.playerMen),G.hudMax.enemy=Math.max(G.hudMax.enemy,i.enemyMen);const s=Math.max(1,G.hudMax.player+G.hudMax.enemy);n("allyW",ve.allyBar,"width",`${(i.playerMen/s*100).toFixed(1)}%`),n("enemyW",ve.enemyBar,"width",`${(i.enemyMen/s*100).toFixed(1)}%`),t("allyL",ve.allyLabel,`Your Host · ${Ht(i.playerMen)}`),t("enemyL",ve.enemyLabel,`${G.battleCfg.enemyName||"Enemy"} · ${Ht(i.enemyMen)}`),t("avName",ve.avName,i.ko?`${i.avatarName||"Commander"} — Down!`:i.avatarName||"Commander"),n("avHp",ve.avHp,"width",`${Math.round(Ji(i.avatarHp,0,100))}%`);const a=i.camMode==="hero";t("cam",ve.battleCam,a?"Hero View":"Commander View"),e.isHero!==a&&(e.isHero=a,ve.battleCam.classList.toggle("active",a),ve.avHint.innerHTML=a?"<b>Hero View</b> · WASD move · Shift gallop · Space / Click strike · <b>C</b> return":"Press <b>C</b> for Hero View · WASD move · Space / Click strike");const r=G1(i);if(r!==G.lastHudKey&&(G.lastHudKey=r,ve.battleCards.innerHTML=(i.cards||[]).map(o=>`
      <div class="unit-card ${o.selected?"sel":""} ${o.dead?"dead":""} ${o.routed?"rout":""}" data-index="${o.index}" title="${Ne(o.name)} · ${o.count} men">
        <span class="uc-key">${o.index+1}</span>
        <span class="uc-role">${xu[o.cls]||"⚔"}</span>
        <div class="uc-icon">${o.icon||"⚔"}</div>
        <div class="uc-name">${Ne(o.name)}</div>
        <div class="uc-count">${o.count}</div>
        <div class="uc-morale"><i style="width:${Ji(o.morale,0,100)}%;background:${o.morale<30?"#d6534b":o.morale<55?"#d9b25c":"#7fc27f"}"></i></div>
        <div class="uc-state">${H1(o)}</div>
        <span class="uc-hpbar" style="width:${Ji((o.hpFrac||0)*100,0,100)}%"></span>
      </div>`).join("")),ve.battleGoal.childElementCount===0){const o=G.battle,l=o?.objectiveText?o.objectiveText():G.battleCfg.playerTitle||"Win the battle.";ve.battleGoal.innerHTML=`<b>Objective</b>${Ne(l)}`}}function Sl(i=!1){clearTimeout(G._loadingHideT);const e=ve.battleLoading;if(e.classList.add("gone"),e.style.display="",i){e.style.display="none";return}G._loadingHideT=setTimeout(()=>{ve.battleCfg||(e.style.display="none")},520)}function Lu(){const i=G.battle;if(!(!i||i.finished)&&(i.pauseOverlayOn=!i.pauseOverlayOn,i.paused=i.pauseOverlayOn||!!i.modalPaused,ve.battle.querySelector(".pause-overlay")?.remove(),i.pauseOverlayOn)){const e=document.createElement("div");e.className="pause-overlay",e.innerHTML=`
      <div class="pause-box">
        <h2>Paused</h2>
        <div class="btn-row">
          <button class="gold-btn" data-pause="resume">Resume Battle</button>
          <button class="ghost-btn" data-pause="settings">Settings</button>
          <button class="ghost-btn" data-pause="help">Controls</button>
          <button class="ghost-btn danger" data-pause="retreat">Withdraw</button>
        </div>
      </div>`,ve.battle.appendChild(e),e.addEventListener("click",t=>{const n=t.target.closest("[data-pause]");if(!n)return;const s=n.dataset.pause;s==="resume"?Lu():s==="settings"?ic(!0):s==="help"?Dr(!0):s==="retreat"&&Du()})}}function Du(){wi(`
    <div class="m-kicker">Sound the Retreat</div>
    <h2>Withdraw from the Field?</h2>
    <p class="m-text">Your host will quit the field and the day will be accounted a defeat. The enemy will hold the ground.</p>
    <div class="m-actions">
      <button class="ghost-btn" data-modal-close>Keep Fighting</button>
      <button class="gold-btn" id="confirm-withdraw" style="background:linear-gradient(180deg,#e07a70,#9c2f2b);border-color:#f0b0aa;color:#fff">Withdraw</button>
    </div>
  `),Ie("#confirm-withdraw")?.addEventListener("click",()=>{un();const i=G.battle;i&&(i.pauseOverlayOn&&(i.pauseOverlayOn=!1,ve.battle.querySelector(".pause-overlay")?.remove()),i.paused=!1,i.withdraw())})}function W1(i){const e=G.battle;e&&(e.pauseOverlayOn=!1,e.paused=!0),ve.battle.querySelector(".pause-overlay")?.remove(),G.battleResult=i;const t=G.battleCfg||{},n=document.createElement("div");n.className=`result-box ${i.victory?"":"defeat"}`;const s=i.victory?"Victory":"Defeat",a=i.victory?t.side==="defender"?"The Walls Hold!":"The Day Is Won":t.side==="defender"?"The Castle Is Lost":"The Day Is Lost",r=i.reason||(i.victory?"The enemy breaks and scatters.":"Your banners fall back from the field.");n.innerHTML=`
    <div class="result-kicker">${s} · ${Ne(t.targetName||"Battle")}</div>
    <h1>${a}</h1>
    <div class="result-text">${Ne(r)}</div>
    <div class="result-stats">
      <div class="rs"><b>${Ht(i.losses||0)}</b><span>Men Lost</span></div>
      <div class="rs"><b>${Ht(i.enemyLosses||0)}</b><span>Enemy Losses</span></div>
      <div class="rs"><b>${Ht(i.alliesSurvived||0)}</b><span>Survivors</span></div>
      <div class="rs"><b>${Ht(i.heroKills||0)}</b><span>Hero Slays</span></div>
    </div>
    <div class="m-actions" style="justify-content:center">
      <button class="gold-btn" id="result-continue">${i.victory?"Claim the Victory":"Return to the War Table"}</button>
    </div>`,ve.battleResult.innerHTML="",ve.battleResult.appendChild(n),ve.battleResult.classList.remove("hidden"),Sl(),Ie("#result-continue")?.addEventListener("click",()=>q1(i))}function $1(i){const e=G.state,t=e.armies[i];if(t){for(const[n,s]of Object.entries(t.roster)){for(const a of s)a.strength*=.48;t.roster[n]=s.filter(a=>a.strength>.06),t.roster[n].length||delete t.roster[n]}if(t.morale=Math.max(20,(t.morale||80)-24),Zt(t)<12){t.general&&e.characters[t.general]&&(e.characters[t.general].assignedArmy=null);const n=t.name;delete e.armies[i],tt(e,"victory",`${n} is broken and scattered upon the field.`,"war")}else t.stance="camp",t.camped=!0,t.path=[],t.besieging=null,t.x=Math.min(1160,t.x+46),t.y=Math.min(760,t.y+20),tt(e,"victory",`${t.name} retreats in disorder after the defeat.`,"war")}}function q1(i){if(G.battleReturning)return;G.battleReturning=!0;const e=G.state,t=G.battleCfg;if(!e||!t)return;of(e,t,i),t.type==="field"&&i.victory&&t.enemyArmyId&&$1(t.enemyArmyId),t.type!=="field"&&i.victory&&tt(e,"victory",i.reason||(t.side==="defender"?"The siege is broken.":"The stronghold is taken."),"war"),ni(e),Hs(e),Tn(e);const n=G.battle;G.battle=null;try{n?.dispose?.()}catch(a){console.warn(a)}const s=Ie("#btn-audio");s&&(s.style.display=""),ve.battleResult.classList.add("hidden"),ve.battleResult.innerHTML="",ve.battleFeed.innerHTML="",clearTimeout(G._loadingHideT),ve.battleLoading.style.display="none",ve.battle.querySelector(".pause-overlay")?.remove(),G.battleCfg=null,G.battleResult=null,G.selected=null,G.tab=t.settlementId&&i.victory?"realm":"host",Ue.stopAmbience(),Ue.setMusicMode("campaign"),Ue.startAmbience("campaign"),ks("campaign"),G.map?.setState(e),G.map?.invalidate(),G.map?.resize(),ri(),Ln(i.reason||(i.victory?"Victory!":"Defeat")),It(i.victory?"The day is yours! The chronicle records a famous victory.":"Your host falls back to regroup.",i.victory?"good":"bad"),setTimeout(()=>{G.battleReturning=!1},300),Nr()}function X1(){ve.tabs.addEventListener("click",i=>{const e=i.target.closest("[data-tab]");e&&(G.tab=e.dataset.tab,Ue.playSfx("uiClick"),Ir())}),ve.panel.addEventListener("click",D1),ve.panel.addEventListener("change",I1),Ie("#btn-endday").addEventListener("click",Ml),Ie("#map-zoom-in").addEventListener("click",()=>{G.map?.zoomBy(1.22),Ue.playSfx("uiClick")}),Ie("#map-zoom-out").addEventListener("click",()=>{G.map?.zoomBy(1/1.22),Ue.playSfx("uiClick")}),Ie("#map-center").addEventListener("click",()=>{G.map?.resetView(),Ue.playSfx("uiClick")}),Ie("#btn-audio").addEventListener("click",()=>{const i=G.state;if(!i)return;i.settings.muted=!i.settings.muted,Sa(),Tn(i),It(i.settings.muted?"Sound muted.":"Sound restored."),wu();const e=Ie("#btn-audio");e&&e.classList.toggle("off",i.settings.muted)}),Ie("#btn-menu").addEventListener("click",Y1),ve.battleCards.addEventListener("click",i=>{const e=i.target.closest(".unit-card");if(!e||!G.battle)return;const t=G.battle,n=Number(e.dataset.index);t.selectCompany(t.companies.player[n],i.shiftKey)}),p1("#battle-orders .order-btn").forEach(i=>i.addEventListener("click",()=>{G.battle?.cmd(i.dataset.order)})),ve.battleCam.addEventListener("click",()=>{G.battle?.toggleCamera()}),Ie("#b-help").addEventListener("click",()=>{G.battle&&!G.battle.finished&&Dr(!0)}),Ie("#b-retreat").addEventListener("click",()=>{G.battle&&!G.battle.finished&&Du()}),window.addEventListener("keydown",i=>{if(i.code==="Escape"&&ve.modal.firstChild){i.preventDefault(),i.stopPropagation(),un();return}if(G.screen==="campaign"&&G.state&&!ve.modal.firstChild){if(["INPUT","TEXTAREA","SELECT"].includes(i.target?.tagName))return;i.code==="Space"&&(i.preventDefault(),Ml())}}),window.addEventListener("resize",()=>{G.screen==="campaign"&&G.map?.resize()})}function Y1(){wi(`
    <div class="m-kicker">${Ne(Ze[G.state.playerFaction].short)} War Table</div>
    <h2>Campaign Menu</h2>
    <p class="m-text">Day ${G.state.day} · ${Ne(Mn(G.state.day).name)} ${ns(G.state.day)}. Your progress is saved automatically, but you may also commit it to the chronicle now.</p>
    <div class="btn-row" style="flex-direction:column;align-items:stretch">
      <button class="gold-btn" data-modal-close>Return to the Realm</button>
      <button class="ghost-btn" id="menu-save" style="padding:.7rem">Save Campaign</button>
      <button class="ghost-btn" id="menu-settings" style="padding:.7rem">Settings</button>
      <button class="ghost-btn" id="menu-help" style="padding:.7rem">Field Manual</button>
      <button class="ghost-btn" id="menu-title" style="padding:.7rem">Return to Title</button>
    </div>
  `),Ie("#menu-save")?.addEventListener("click",()=>{Tn(G.state)?It("Campaign saved.","good"):It("The save could not be written.","bad")}),Ie("#menu-settings")?.addEventListener("click",()=>ic()),Ie("#menu-help")?.addEventListener("click",()=>Dr(!1)),Ie("#menu-title")?.addEventListener("click",()=>{Tn(G.state),un(),Ue.stopAmbience(),Ue.setMusicMode("menu"),G.selected=null,ve.battleFeed.innerHTML="",sc(),ks("title")})}let td=performance.now();function Iu(i){requestAnimationFrame(Iu);const e=Math.min(.06,(i-td)/1e3);td=i,G.screen==="campaign"&&G.map&&G.state&&G.map.draw(i/1e3,e)}function Z1(){K1(),G.uiSettings=Ea(),X1(),sc(),ks("title"),Ue.setMusicMode("menu"),requestAnimationFrame(Iu),window.__MEDIEVAL=G,window.__MEDIEVAL_DEBUG={startBattle:Fr,endDay:Ml,selectById:bl,get cfg(){return G.battleCfg}}}function K1(){wo();try{const i=Pl();i&&Hs(i)}catch(i){console.warn("Save inspection failed",i)}}Z1();
