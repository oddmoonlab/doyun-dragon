'use strict';
/* =========================================================
   도윤 크래프트 — 게임 데이터 (블록·아이템·생물·지도·NPC·퀘스트·건물)
   ========================================================= */

/* ---------- 블록 ---------- [키, 이름, 윗면, 옆면, 아랫면, 옵션]
   mat: 부술 때 소리 / drop: 부수면 나오는 재료 / tool: 필요한 곡괭이 단계(1 나무, 2 돌, 3 철) */
const BLOCK_DEFS = [
  ['GRASS','잔디','grassTop','grassSide','dirt',{tint:'top',mat:'soft'}],
  ['DIRT','흙','dirt',0,0,{mat:'soft'}],
  ['STONE','돌','stone',0,0,{mat:'stone',drop:'cobble',tool:1}],
  ['SAND','모래','sand',0,0,{mat:'sand'}],
  ['LOG','참나무','logTop','logSide','logTop',{mat:'wood',drop:'log'}],
  ['LEAVES','나뭇잎','leaves',0,0,{tint:'all',mat:'leaf'}],
  ['PLANK','나무 판자','plank',0,0,{mat:'wood'}],
  ['GLASS','유리','glass',0,0,{transp:1,mat:'glass'}],
  ['BRICK','벽돌','brick',0,0,{mat:'stone'}],
  ['SNOWGRASS','눈 덮인 땅','snow','snowSide','dirt',{mat:'snow'}],
  ['SNOW','눈 블록','snow',0,0,{mat:'snow'}],
  ['ICE','얼음','ice',0,0,{transp:1,mat:'glass'}],
  ['CACTUS','선인장','cactusTop','cactusSide','cactusTop',{mat:'soft'}],
  ['JLOG','정글 나무','logTop','jlogSide','logTop',{mat:'wood',drop:'log'}],
  ['JLEAVES','정글 잎','jleaves',0,0,{tint:'all',mat:'leaf'}],
  ['WATER','물','water',0,0,{transp:1,solid:0,liquid:'water'}],
  ['SLOG','가문비 나무','logTop','slogSide','logTop',{mat:'wood',drop:'log'}],
  ['SLEAVES','가문비 잎','sleaves',0,0,{mat:'leaf'}],
  ['SANDSTONE','사암','ssTop','ssSide','ssTop',{mat:'stone'}],
  ['CAMPFIRE','모닥불','campTop','campSide','logTop',{mat:'wood',glow:1}],
  ['COBBLE','조약돌','cobble',0,0,{mat:'stone',drop:'cobble',tool:1}],
  ['WOOL_W','흰 양털','woolW',0,0,{mat:'soft'}],
  ['WOOL_R','빨간 양털','woolR',0,0,{mat:'soft'}],
  ['WOOL_B','파란 양털','woolB',0,0,{mat:'soft'}],
  ['WOOL_Y','노란 양털','woolY',0,0,{mat:'soft'}],
  ['WOOL_G','초록 양털','woolG',0,0,{mat:'soft'}],
  ['WOOL_P','분홍 양털','woolP',0,0,{mat:'soft'}],
  ['BEDROCK','기반암','bedrock',0,0,{mat:'stone',hard:1}],
  ['DOOR','문','door',0,0,{solid:0,mat:'wood'}],
  ['BED','침대','bedTop','bedSide','plank',{mat:'soft'}],
  ['MELON','수박','melonTop','melonSide','melonTop',{mat:'soft'}],
  ['GOLD','금 블록','gold',0,0,{mat:'stone'}],
  ['DIAMOND','다이아몬드 블록','diamond',0,0,{mat:'stone'}],
  ['PUMPKIN','호박 등불','pumpkin','pumpkinFace','pumpkin',{mat:'soft',glow:1}],
  ['BOOKS','책장','plank','bookshelf','plank',{mat:'wood'}],
  ['BIRCH','자작나무','logTop','birchSide','logTop',{mat:'wood',drop:'log'}],
  ['BLEAVES','자작나무 잎','bleaves',0,0,{tint:'all',mat:'leaf'}],
  ['ACACIA','아카시아 나무','logTop','acaciaSide','logTop',{mat:'wood',drop:'log'}],
  ['ALEAVES','아카시아 잎','aleaves',0,0,{tint:'all',mat:'leaf'}],
  ['CHERRY','벚나무','logTop','cherrySide','logTop',{mat:'wood',drop:'log'}],
  ['CLEAVES','벚꽃 잎','cleaves',0,0,{mat:'leaf'}],
  ['PALM','야자나무','logTop','palmSide','logTop',{mat:'wood',drop:'log'}],
  ['PLEAVES','야자 잎','pleaves',0,0,{tint:'all',mat:'leaf'}],
  ['MSTEM','버섯 줄기','mstem',0,0,{mat:'soft'}],
  ['MRED','빨간 버섯 갓','mred',0,0,{mat:'soft'}],
  ['MBROWN','갈색 버섯 갓','mbrown',0,0,{mat:'soft'}],
  ['MYCEL','균사체 땅','mycelTop','mycelSide','dirt',{mat:'soft'}],
  ['COAL_ORE','석탄 광석','coalOre',0,0,{mat:'stone',drop:'coal',tool:1,ore:1}],
  ['IRON_ORE','철 광석','ironOre',0,0,{mat:'stone',drop:'iron',tool:2,ore:1}],
  ['GOLD_ORE','금 광석','goldOre',0,0,{mat:'stone',drop:'gold',tool:3,ore:1}],
  ['DIA_ORE','다이아몬드 광석','diaOre',0,0,{mat:'stone',drop:'diamond',tool:3,ore:1}],
  ['EMER_ORE','에메랄드 광석','emerOre',0,0,{mat:'stone',drop:'emerald',tool:3,ore:1}],
  ['LAVA','용암','lava',0,0,{solid:0,liquid:'lava',glow:1,hard:1}],
  ['NETHER','화산암','nether',0,0,{mat:'stone'}],
  ['BASALT','현무암','basaltTop','basaltSide','basaltTop',{mat:'stone'}],
  ['OBSIDIAN','흑요석','obsidian',0,0,{mat:'stone'}],
  ['GLOWSTONE','빛나는 돌','glowstone',0,0,{mat:'glass',glow:1}],
  ['ENDSTONE','하늘섬 돌','endstone',0,0,{mat:'stone'}],
  ['STARGRASS','별빛 풀','starTop','starSide','endstone',{mat:'soft'}],
  ['PURPUR','보라 벽돌','purpur',0,0,{mat:'stone'}],
  ['LANTERN','등불','lantern',0,0,{mat:'glass',glow:1}],
  ['ALTAR','보스 제단','altarTop','altarSide','obsidian',{mat:'stone',glow:1,hard:1}],
  ['CHEST','보물 상자','chestTop','chestFront','chestTop',{mat:'wood',hard:1}],
  ['FENCE','울타리','fence',0,0,{mat:'wood'}],
  ['HAY','건초 더미','hayTop','haySide','hayTop',{mat:'soft'}],
  ['FLOWERS','꽃밭','flowerTop','grassSide','dirt',{mat:'soft'}],
  ['CORAL_P','분홍 산호','coralP',0,0,{mat:'soft'}],
  ['CORAL_B','파란 산호','coralB',0,0,{mat:'soft'}],
  ['CORAL_Y','노란 산호','coralY',0,0,{mat:'soft'}],
  ['PRISM','바다 벽돌','prism',0,0,{mat:'stone'}],
  ['TERRA','붉은 점토','terra',0,0,{mat:'stone'}],
  ['MOSSY','이끼 낀 돌','mossy',0,0,{mat:'stone',drop:'cobble',tool:1}],
  ['GRAVEL','자갈','gravel',0,0,{mat:'sand'}],
  ['QUARTZ','하얀 대리석','quartz',0,0,{mat:'stone'}],
  ['BONEB','뼈 블록','boneTop','boneSide','boneTop',{mat:'stone',drop:'bone'}],
  ['NBRICK','화산 벽돌','nbrick',0,0,{mat:'stone'}],
  ['DPLANK','어두운 판자','dplank',0,0,{mat:'wood'}],
  ['CLOUD','구름','cloud',0,0,{mat:'snow'}],
  ['WOOL_K','검은 양털','woolK',0,0,{mat:'soft'}],
  ['WOOL_O','주황 양털','woolO',0,0,{mat:'soft'}],
  ['WOOL_V','보라 양털','woolV',0,0,{mat:'soft'}],
  ['WOOL_C','하늘색 양털','woolC',0,0,{mat:'soft'}],
  ['TNTISH','장식 상자','crate',0,0,{mat:'wood'}],
  ['PEDESTAL','전시대','pedTop','pedSide','pedSide',{mat:'stone'}],
  ['GIWA','기와','giwa','giwaSide','giwa',{mat:'stone'}],
  ['CONCRETE','콘크리트','concrete',0,0,{mat:'stone'}],
  ['WHITEWALL','하얀 벽','whitewall',0,0,{mat:'stone'}],
  ['IRONBEAM','쇠 기둥','ironbeam',0,0,{mat:'stone'}],
  ['ASPHALT','아스팔트','asphalt',0,0,{mat:'stone'}],
  ['PLAST_Y','노란 플라스틱','plastY',0,0,{mat:'soft'}],
  ['PLAST_R','빨간 플라스틱','plastR',0,0,{mat:'soft'}],
  ['PLAST_B','파란 플라스틱','plastB',0,0,{mat:'soft'}],
  ['SOFA','소파','plank',0,0,{mat:'wood',furn:'sofa',transp:1}],
  ['CHAIR','의자','plank',0,0,{mat:'wood',furn:'chair',transp:1}],
  ['TABLE','식탁','plank',0,0,{mat:'wood',furn:'table',transp:1}],
  ['TV','텔레비전','plank',0,0,{mat:'wood',furn:'tv',transp:1}],
  ['LAPTOP','노트북','plank',0,0,{mat:'wood',furn:'laptop',transp:1}],
  ['TABLET','태블릿','plank',0,0,{mat:'wood',furn:'tablet',transp:1}],
  ['GAMEBOX','게임기','plank',0,0,{mat:'wood',furn:'gamebox',transp:1}],
  ['FRIDGE','냉장고','plank',0,0,{mat:'wood',furn:'fridge',transp:1}],
  ['LAMP','스탠드','plank',0,0,{mat:'wood',furn:'lamp',transp:1}],
  ['PIANO','피아노','plank',0,0,{mat:'wood',furn:'piano',transp:1}],
  ['CLOCK','시계','plank',0,0,{mat:'wood',furn:'clock',transp:1}],
  ['OVEN','가스레인지','plank',0,0,{mat:'wood',furn:'oven',transp:1}],
  ['WASHER','세탁기','plank',0,0,{mat:'wood',furn:'washer',transp:1}],
  ['PLANT','화분','plank',0,0,{mat:'wood',furn:'plant',transp:1}],
  ['FAN','선풍기','plank',0,0,{mat:'wood',furn:'fan',transp:1}],
  ['BATH','욕조','plank',0,0,{mat:'wood',furn:'bath',transp:1}],
  ['COMPUTER','컴퓨터 책상','plank',0,0,{mat:'wood',furn:'computer',transp:1}],
  ['DESK','책상','plank',0,0,{mat:'wood',furn:'desk',transp:1}],
  ['WARDROBE','옷장','plank',0,0,{mat:'wood',furn:'wardrobe',transp:1}],
  ['TOYBOX','장난감 상자','plank',0,0,{mat:'wood',furn:'toybox',transp:1}],
  ['AQUARIUM','어항','plank',0,0,{mat:'wood',furn:'aquarium',transp:1}],
];

/* 가방의 블록 목록(무제한으로 쓰는 건축 블록) */
const BUILD_KEYS = ['PEDESTAL','GIWA','CONCRETE','WHITEWALL','IRONBEAM','ASPHALT','PLAST_Y','PLAST_R','PLAST_B','PLANK','DPLANK','LOG','BIRCH','CHERRY','COBBLE','STONE','BRICK','QUARTZ','SANDSTONE','TERRA','MOSSY','PRISM','PURPUR','NBRICK','GLASS','DOOR','BED','CAMPFIRE','LANTERN','PUMPKIN','BOOKS','FENCE','HAY','TNTISH','WOOL_W','WOOL_R','WOOL_O','WOOL_Y','WOOL_G','WOOL_C','WOOL_B','WOOL_V','WOOL_P','WOOL_K','GRASS','FLOWERS','DIRT','SAND','GRAVEL','SNOW','ICE','CLOUD','LEAVES','CLEAVES','MELON','CACTUS','CORAL_P','CORAL_B','CORAL_Y','GLOWSTONE','GOLD','DIAMOND','OBSIDIAN','BONEB'];

/* ---------- 아이템 ----------
   t: weapon(무기) tool(곡괭이) bow staff net mat(재료) food armor ammo special
   무기: dmg(체력 반 칸 단위), cd(재사용 초), reach(거리), kb(밀치기)  */
const ITEMS = {
  // 무기
  wsword:{n:'나무 검',t:'weapon',ic:'sword',c:'#b98a52',dmg:4,cd:.45,reach:4.2,kb:6,tier:1},
  ssword:{n:'돌 검',t:'weapon',ic:'sword',c:'#9a9a9a',dmg:5,cd:.45,reach:4.2,kb:6,tier:2},
  isword:{n:'철 검',t:'weapon',ic:'sword',c:'#e8e8e8',dmg:6,cd:.42,reach:4.3,kb:7,tier:3},
  gsword:{n:'금 검',t:'weapon',ic:'sword',c:'#f5c518',dmg:6,cd:.28,reach:4.2,kb:6,tier:3},
  dsword:{n:'다이아몬드 검',t:'weapon',ic:'sword',c:'#5ce6e0',dmg:8,cd:.4,reach:4.5,kb:8,tier:4},
  lsword:{n:'전설의 별빛 검',t:'weapon',ic:'sword',c:'#c77dff',dmg:13,cd:.35,reach:5,kb:10,tier:5,glow:1},
  waxe:{n:'나무 도끼',t:'weapon',ic:'axe',c:'#b98a52',dmg:6,cd:.8,reach:4,kb:8,tier:1},
  saxe:{n:'돌 도끼',t:'weapon',ic:'axe',c:'#9a9a9a',dmg:8,cd:.8,reach:4,kb:8,tier:2},
  iaxe:{n:'철 도끼',t:'weapon',ic:'axe',c:'#e8e8e8',dmg:9,cd:.75,reach:4,kb:9,tier:3},
  daxe:{n:'다이아몬드 도끼',t:'weapon',ic:'axe',c:'#5ce6e0',dmg:11,cd:.75,reach:4,kb:10,tier:4},
  spear:{n:'바다의 삼지창',t:'weapon',ic:'spear',c:'#3ad1c4',dmg:9,cd:.55,reach:6.5,kb:7,tier:4},
  hammer:{n:'골렘 망치',t:'weapon',ic:'hammer',c:'#8a8a8a',dmg:12,cd:.95,reach:4.2,kb:16,tier:4,area:1},
  katana:{n:'그림자 칼',t:'weapon',ic:'sword',c:'#2b2b44',dmg:9,cd:.22,reach:4.6,kb:6,tier:4},
  bow:{n:'활',t:'bow',ic:'bow',c:'#8a5a2b',dmg:9,cd:.3},
  icestaff:{n:'얼음 지팡이',t:'staff',ic:'staff',c:'#8fe3ff',dmg:7,cd:.6,proj:'iceball'},
  firestaff:{n:'불꽃 지팡이',t:'staff',ic:'staff',c:'#ff7a1a',dmg:10,cd:.55,proj:'pfire'},
  starstaff:{n:'별빛 지팡이',t:'staff',ic:'staff',c:'#ffe14a',dmg:12,cd:.45,proj:'pstar'},
  sporestaff:{n:'버섯 포자 지팡이',t:'staff',ic:'staff',c:'#e0443b',dmg:8,cd:.6,proj:'pspore'},
  net:{n:'잠자리채',t:'net',ic:'net',c:'#ffffff',dmg:1,cd:.35,reach:4.5},
  // 곡괭이
  wpick:{n:'나무 곡괭이',t:'tool',ic:'pick',c:'#b98a52',tier:1,dmg:2,cd:.4},
  spick:{n:'돌 곡괭이',t:'tool',ic:'pick',c:'#9a9a9a',tier:2,dmg:3,cd:.4},
  ipick:{n:'철 곡괭이',t:'tool',ic:'pick',c:'#e8e8e8',tier:3,dmg:4,cd:.4},
  dpick:{n:'다이아몬드 곡괭이',t:'tool',ic:'pick',c:'#5ce6e0',tier:4,dmg:5,cd:.35},
  // 갑옷 (def: 받는 피해를 줄이는 비율)
  larmor:{n:'가죽 갑옷',t:'armor',ic:'armor',c:'#8a5a2b',def:.2},
  iarmor:{n:'철 갑옷',t:'armor',ic:'armor',c:'#e8e8e8',def:.4},
  garmor:{n:'금 갑옷',t:'armor',ic:'armor',c:'#f5c518',def:.45},
  darmor:{n:'다이아몬드 갑옷',t:'armor',ic:'armor',c:'#5ce6e0',def:.6},
  farmor:{n:'용의 비늘 갑옷',t:'armor',ic:'armor',c:'#e0442a',def:.72},
  // 새 무기
  dagger:{n:'돌 단검',t:'weapon',ic:'dagger',c:'#9a9a9a',dmg:3,cd:.2,reach:3.6,kb:3,tier:1},
  candy:{n:'왕사탕 방망이',t:'weapon',ic:'hammer',c:'#ff8ad8',dmg:5,cd:.35,reach:4,kb:12,tier:1},
  wspear:{n:'나무 창',t:'weapon',ic:'spear',c:'#c8a070',dmg:4,cd:.55,reach:6,kb:5,tier:1},
  ispear:{n:'철 창',t:'weapon',ic:'spear',c:'#e8e8e8',dmg:7,cd:.55,reach:6.3,kb:6,tier:3},
  whammer:{n:'나무 망치',t:'weapon',ic:'hammer',c:'#b98a52',dmg:6,cd:.95,reach:4,kb:14,tier:1,area:1},
  gaxe:{n:'금 도끼',t:'weapon',ic:'axe',c:'#f5c518',dmg:8,cd:.55,reach:4,kb:8,tier:3},
  firesword:{n:'불꽃 검',t:'weapon',ic:'sword',c:'#ff6a2a',dmg:8,cd:.4,reach:4.4,kb:7,tier:4,fx:'fire',glow:1},
  icesword:{n:'얼음 검',t:'weapon',ic:'sword',c:'#9fe8ff',dmg:7,cd:.4,reach:4.4,kb:7,tier:4,fx:'ice',glow:1},
  scythe:{n:'뼈 큰 낫',t:'weapon',ic:'scythe',c:'#e8e0d0',dmg:10,cd:.7,reach:5,kb:9,tier:4,area:1},
  dhammer:{n:'다이아몬드 망치',t:'weapon',ic:'hammer',c:'#5ce6e0',dmg:13,cd:.9,reach:4.2,kb:16,tier:4,area:1},
  thunder:{n:'번개 망치',t:'weapon',ic:'hammer',c:'#ffe14a',dmg:15,cd:.8,reach:4.4,kb:18,tier:5,area:1,fx:'ice',glow:1},
  crossbow:{n:'석궁',t:'bow',ic:'crossbow',c:'#7a5a3a',dmg:12,cd:.5},
  // 머리 (투구)
  lhelm:{n:'가죽 모자',t:'helmet',ic:'helmet',c:'#8a5a2b',def:.05},
  ihelm:{n:'철 투구',t:'helmet',ic:'helmet',c:'#e8e8e8',def:.1},
  ghelm:{n:'금 왕관 투구',t:'helmet',ic:'helmet',c:'#f5c518',def:.11},
  dhelm:{n:'다이아몬드 투구',t:'helmet',ic:'helmet',c:'#5ce6e0',def:.14},
  fhelm:{n:'용의 투구',t:'helmet',ic:'helmet',c:'#e0442a',def:.17},
  // 발 (신발)
  lboots:{n:'가죽 신발',t:'boots',ic:'boots',c:'#8a5a2b',def:.04,spd:.05},
  iboots:{n:'철 신발',t:'boots',ic:'boots',c:'#e8e8e8',def:.07},
  gboots:{n:'금 신발',t:'boots',ic:'boots',c:'#f5c518',def:.08,spd:.1},
  dboots:{n:'다이아몬드 신발',t:'boots',ic:'boots',c:'#5ce6e0',def:.1,spd:.1},
  fboots:{n:'바람 용 신발',t:'boots',ic:'boots',c:'#e0442a',def:.12,spd:.2},
  // 방패
  wshield:{n:'나무 방패',t:'shield',ic:'shield',c:'#b98a52',def:.05,blk:.25},
  ishield:{n:'철 방패',t:'shield',ic:'shield',c:'#e8e8e8',def:.08,blk:.35},
  dshield:{n:'다이아몬드 방패',t:'shield',ic:'shield',c:'#5ce6e0',def:.12,blk:.45},
  // 탄약
  arrow:{n:'화살',t:'ammo',e:'🏹'},
  // 재료
  log:{n:'나무',t:'mat',e:'🪵'}, stick:{n:'막대기',t:'mat',e:'🥢'}, cobble:{n:'조약돌',t:'mat',e:'🪨'},
  coal:{n:'석탄',t:'mat',e:'⚫'}, iron:{n:'철',t:'mat',e:'🔩'}, gold:{n:'금',t:'mat',e:'🥇'}, diamond:{n:'다이아몬드',t:'mat',e:'💎'},
  emerald:{n:'에메랄드',t:'mat',e:'💚'}, leather:{n:'가죽',t:'mat',e:'🟫'}, string:{n:'실',t:'mat',e:'🧵'}, feather:{n:'깃털',t:'mat',e:'🪶'},
  bone:{n:'뼈',t:'mat',e:'🦴'}, wool:{n:'양털',t:'mat',e:'🧶'}, slimeball:{n:'슬라임 젤리',t:'mat',e:'🟢'}, powder:{n:'화약',t:'mat',e:'🧂'},
  scale:{n:'공룡 비늘',t:'mat',e:'🛡️'}, pearl:{n:'진주',t:'mat',e:'🫧'}, honey:{n:'꿀',t:'food',e:'🍯',f:4},
  ink:{n:'먹물',t:'mat',e:'🖤'}, firegem:{n:'불꽃 보석',t:'mat',e:'🔥'}, star:{n:'별 조각',t:'mat',e:'⭐'}, shell:{n:'조개껍데기',t:'mat',e:'🐚'},
  // 음식 (f: 배고픔 회복, ck: 모닥불에 구우면)
  pork:{n:'생 돼지고기',t:'food',e:'🥓',f:2,ck:'cpork'}, cpork:{n:'구운 돼지고기',t:'food',e:'🍖',f:7},
  chicken:{n:'생 닭고기',t:'food',e:'🍗',f:2,ck:'cchicken'}, cchicken:{n:'구운 닭고기',t:'food',e:'🍗',f:6},
  beef:{n:'생 소고기',t:'food',e:'🥩',f:2,ck:'steak'}, steak:{n:'스테이크',t:'food',e:'🍖',f:8},
  mutton:{n:'생 양고기',t:'food',e:'🥩',f:2,ck:'cmutton'}, cmutton:{n:'구운 양고기',t:'food',e:'🍖',f:6},
  rabbit:{n:'생 토끼고기',t:'food',e:'🥩',f:2,ck:'stew'}, stew:{n:'토끼 스튜',t:'food',e:'🍲',f:8},
  fish:{n:'생선',t:'food',e:'🐟',f:2,ck:'cfish'}, cfish:{n:'구운 생선',t:'food',e:'🍢',f:6},
  meat:{n:'생고기',t:'food',e:'🥩',f:2,ck:'cmeat'}, cmeat:{n:'구운 고기',t:'food',e:'🍖',f:7},
  dmeat:{n:'공룡 고기',t:'food',e:'🍗',f:3,ck:'cdmeat'}, cdmeat:{n:'공룡 바비큐',t:'food',e:'🍖',f:10},
  apple:{n:'사과',t:'food',e:'🍎',f:4}, melon:{n:'수박 조각',t:'food',e:'🍉',f:2}, berry:{n:'산딸기',t:'food',e:'🍓',f:2},
  coconut:{n:'코코넛',t:'food',e:'🥥',f:4}, mushstew:{n:'버섯 스프',t:'food',e:'🥣',f:7}, cookie:{n:'쿠키',t:'food',e:'🍪',f:3},
  cake:{n:'케이크',t:'food',e:'🍰',f:10}, bread:{n:'빵',t:'food',e:'🍞',f:5}, carrot:{n:'당근',t:'food',e:'🥕',f:3},
  rotten:{n:'썩은 고기',t:'food',e:'🤢',f:1},
  // 특별
  key:{n:'보스 열쇠',t:'special',e:'🗝️'},
};
const FOOD_ORDER = ['cake','cdmeat','steak','stew','mushstew','cpork','cmeat','cchicken','cmutton','cfish','bread','honey','apple','coconut','cookie','carrot','melon','berry','dmeat','pork','beef','chicken','mutton','rabbit','fish','meat','rotten'];

/* ---------- 제작법 ---------- [만들 것, 개수, {재료:개수}] */
const RECIPES = [
  ['stick',4,{log:1}],
  ['wsword',1,{log:2,stick:1}], ['wpick',1,{log:3,stick:2}], ['waxe',1,{log:3,stick:2}],
  ['net',1,{stick:2,string:2}],
  ['ssword',1,{cobble:2,stick:1}], ['spick',1,{cobble:3,stick:2}], ['saxe',1,{cobble:3,stick:2}],
  ['bow',1,{stick:3,string:3}], ['arrow',8,{stick:1,feather:1,cobble:1}],
  ['larmor',1,{leather:8}],
  ['isword',1,{iron:2,stick:1}], ['ipick',1,{iron:3,stick:2}], ['iaxe',1,{iron:3,stick:2}], ['iarmor',1,{iron:10}],
  ['gsword',1,{gold:2,stick:1}], ['garmor',1,{gold:10}],
  ['dsword',1,{diamond:2,stick:1}], ['dpick',1,{diamond:3,stick:2}], ['daxe',1,{diamond:3,stick:2}], ['darmor',1,{diamond:12}],
  ['farmor',1,{firegem:6,scale:6,diamond:4}],
  ['dagger',1,{cobble:1,stick:1}], ['wspear',1,{log:2,stick:3}], ['whammer',1,{log:4,stick:2}], ['candy',1,{honey:2,stick:1}],
  ['ispear',1,{iron:3,stick:3}], ['gaxe',1,{gold:3,stick:2}], ['crossbow',1,{iron:2,string:3,stick:3}],
  ['firesword',1,{iron:2,firegem:2,stick:1}], ['icesword',1,{iron:2,pearl:2,stick:1}], ['scythe',1,{iron:3,bone:4,stick:2}],
  ['dhammer',1,{diamond:4,stick:2}], ['thunder',1,{star:3,iron:4,stick:2}],
  ['lhelm',1,{leather:4}], ['ihelm',1,{iron:5}], ['ghelm',1,{gold:5}], ['dhelm',1,{diamond:5}], ['fhelm',1,{scale:6,firegem:2}],
  ['lboots',1,{leather:3}], ['iboots',1,{iron:4}], ['gboots',1,{gold:4}], ['dboots',1,{diamond:4}], ['fboots',1,{scale:5,firegem:1}],
  ['wshield',1,{log:4}], ['ishield',1,{iron:5,log:2}], ['dshield',1,{diamond:4,iron:2}],
  ['bread',1,{honey:1,berry:2}], ['cake',1,{honey:2,berry:3,apple:1}], ['mushstew',1,{log:1,cookie:1}],
];

/* ---------- 지도 ----------
   need: 이 지도를 열려면 물리쳐야 하는 보스 수 */
const MAPS = {
  meadow:{n:'초원 마을',e:'🌳',need:0,seed:101,sky:0x8ccfff,tint:[1,1,1],surf:'grass',base:16,amp:7,water:14,trees:[['oak',.016],['birch',.006]],
    animals:[['pig',3],['chicken',3],['cow',3],['sheep',3],['horse',1],['duck',2],['cat',1],['dog',1]],insects:['butterfly','ladybug','bee','grasshopper'],fish:['salmon'],
    monsters:[['zombie',4],['skeleton',2],['spider',2],['bombshroom',1]],boss:'zombieking',npcs:['chief','smith','cook'],mus:0,bg:'#3f8f2c',ds:'마을 사람들과 첫 모험을 시작해요'},
  desert:{n:'뜨거운 사막',e:'🏜️',need:0,seed:202,sky:0xa8dcff,tint:[1,1,1],surf:'sand',base:16,amp:5,water:0,trees:[['acacia',.002]],
    animals:[['rabbit',3],['camel',2],['lizard',2],['fennec',1]],insects:['dungbeetle'],fish:[],
    monsters:[['mummy',3],['scorpion',2],['skeleton',1]],dayMon:['scorpion'],boss:'pharaoh',npcs:['trader'],mus:1,bg:'#c9a24a',ds:'피라미드 속 파라오를 조심해요'},
  jungle:{n:'열대우림',e:'🌴',need:0,seed:505,sky:0x7cc8f0,tint:[.72,1,.62],surf:'grass',base:16,amp:8,water:14,trees:[['jungle',.03],['bush',.02]],
    animals:[['parrot',3],['panda',1],['monkey',2],['frog',2],['toucan',2],['jaguar',1]],insects:['rhinobeetle','stagbeetle','morpho'],fish:['piranha'],
    monsters:[['vinezombie',3],['poisonspider',2],['snake',2]],dayMon:['snake'],boss:'spiderqueen',npcs:['explorer'],mus:2,bg:'#2a7a3a',ds:'장수풍뎅이와 앵무새가 사는 숲'},
  snow:{n:'눈 쌓인 숲',e:'❄️',need:0,seed:404,sky:0xb4d4f0,tint:[1,1,1],surf:'snowgrass',base:17,amp:12,water:14,freeze:1,trees:[['spruce',.035]],
    animals:[['wrabbit',3],['reindeer',2],['fox',2],['wolf',2],['owl',1]],insects:[],fish:['salmon'],
    monsters:[['stray',3],['snowskel',2]],boss:'wolfking',npcs:['lumber'],mus:3,bg:'#7a8fa8',ds:'늑대를 친구로 만들 수 있어요'},
  arctic:{n:'꽁꽁 북극',e:'🧊',need:0,seed:303,sky:0xc4e4ff,tint:[1,1,1],surf:'snow',base:15,amp:4,water:15,freeze:1,trees:[],
    animals:[['polarbear',2],['penguin',3],['seal',2],['walrus',1],['arcticfox',1]],insects:[],fish:['salmon'],
    monsters:[['snowmonster',3],['stray',2]],boss:'yeti',npcs:['grandma'],mus:4,bg:'#5aa0d0',ds:'이글루와 펭귄, 그리고 설인'},
  dino:{n:'공룡 계곡',e:'🦖',need:1,seed:606,sky:0x9fd8e8,tint:[.9,1,.7],surf:'grass',base:17,amp:10,water:14,trees:[['fern',.02],['jungle',.006]],
    animals:[['trike',2],['stego',2],['brachio',1],['parasaur',2],['ptera',2]],insects:['meganeura'],fish:['salmon'],
    monsters:[['raptor',3],['dilo',2]],dayMon:['raptor'],boss:'trex',npcs:['professor'],mus:5,bg:'#5a8a3a',ds:'진짜 공룡을 만나요! (보스 1마리 물리치면 열림)'},
  ocean:{n:'바다 섬',e:'🏝️',need:2,seed:707,sky:0x7fd0ff,tint:[.95,1,.85],surf:'island',base:11,amp:9,water:15,trees:[['palm',.02]],
    animals:[['turtle',2],['crab',3],['seagull',2],['octopus',1],['dolphin',1]],insects:[],fish:['clownfish','puffer','tang','salmon'],
    monsters:[['drowned',3],['pirate',2]],boss:'kraken',npcs:['captain'],mus:6,bg:'#2a8ac8',ds:'바닷속 산호와 크라켄 (보스 2마리)'},
  mushroom:{n:'버섯 섬',e:'🍄',need:3,seed:808,sky:0xd8b8f0,tint:[1,1,1],surf:'mycel',base:16,amp:6,water:14,trees:[['bigmush',.012]],
    animals:[['mooshroom',3],['snail',2],['hedgehog',2]],insects:['firefly'],fish:['salmon'],
    monsters:[['bombshroom',3],['mslime',3]],boss:'mushgiant',npcs:['fairy'],mus:7,bg:'#9a5aa8',ds:'커다란 버섯이 가득한 섬 (보스 3마리)'},
  mountain:{n:'높은 산과 동굴',e:'🏔️',need:4,seed:909,sky:0x9ac8f0,tint:[.85,1,.85],surf:'mountain',base:18,amp:20,water:13,caves:1,trees:[['spruce',.012],['oak',.004]],
    animals:[['goat',3],['eagle',1],['mole',2],['bat',2]],insects:[],fish:['salmon'],
    monsters:[['minerzombie',3],['cavespider',2],['rockling',2],['skeleton',1]],cave:1,boss:'golemking',npcs:['miner'],mus:8,bg:'#6a7a8a',ds:'광석이 가득한 동굴 탐험 (보스 4마리)'},
  cherry:{n:'벚꽃 마을',e:'🌸',need:5,seed:1010,sky:0xffd8ea,tint:[1,1,1],surf:'grass',base:16,amp:6,water:14,trees:[['cherry',.025]],
    animals:[['deer',3],['raccoon',2],['crane',2],['redpanda',1]],insects:['swallowtail','cicada','bee'],fish:['salmon'],
    monsters:[['ninjaskel',3],['wisp',2]],boss:'shadowninja',npcs:['gardener'],mus:9,bg:'#e07aa8',ds:'분홍 벚꽃과 닌자 (보스 5마리)'},
  volcano:{n:'화산 지옥',e:'🌋',need:7,seed:1111,sky:0x5a1a10,tint:[1,1,1],surf:'nether',base:15,amp:9,water:13,lavaSea:1,noDay:1,light:.8,trees:[['deadtree',.006]],
    animals:[['salamander',3],['strider',2],['phoenix',1]],insects:[],fish:[],
    monsters:[['magmaslime',3],['firespirit',2],['hellhound',2]],always:1,boss:'firedragon',npcs:['dwarf'],mus:10,bg:'#a8341a',ds:'용암과 불꽃 드래곤 (보스 7마리)'},
  sky:{n:'별빛 하늘섬',e:'🌌',need:9,seed:1212,sky:0x1a1040,tint:[1,1,1],surf:'sky',base:22,amp:6,water:0,noDay:1,light:.85,trees:[['startree',.01]],
    animals:[['starbunny',3],['cloudsheep',2],['jellyfish',2]],insects:[],fish:[],
    monsters:[['shadowgiant',2],['ghost',3]],always:1,boss:'darkdragon',npcs:['wizard'],mus:11,bg:'#3a2a7a',ds:'마지막 모험! 어둠의 드래곤 (보스 9마리)'},
};
const MAP_ORDER = ['meadow','desert','jungle','snow','arctic','dino','ocean','mushroom','mountain','cherry','volcano','sky'];

/* ---------- 생물 ----------
   k: animal 동물 / insect 곤충 / fish 물고기 / monster 몬스터 / boss 보스
   r: 희귀도(별 1~3) / ai: passive 순함, neutral 때리면 화냄, friend 친구(안 죽고 도감 등록·길들이기),
       melee 근접, ranged 원거리, bomber 폭탄, slime 슬라임, fly 날기, swim 수영, bug 곤충, boss 보스
   dmg: 체력 반 칸 단위 / drop: [아이템, 최소, 최대, 확률] / m: 모양 */
const Q = (o)=>o;
const MOBS = {
  // ===== 초원 마을 =====
  pig:{n:'돼지',e:'🐷',k:'animal',r:1,hp:10,w:.35,h:.9,sp:1.2,ai:'passive',snd:'oink',xp:3,drop:[['pork',1,2]],desc:'진흙 놀이를 좋아하는 분홍 돼지. 꿀꿀!',
    m:{m:'quad',c:0xf3a5ae,s:[.6,.5,.85],lh:.3,lw:.2,lc:0xe8939c,hs:[.5,.5,.45],ex:[['h',.26,.18,.06,0xe58591,0,-.08,.25],['h',.05,.06,.02,0x8a3a44,.06,-.08,.29],['h',.05,.06,.02,0x8a3a44,-.06,-.08,.29],['b',.08,.08,.12,0xe8939c,0,.15,-.47]]}},
  chicken:{n:'닭',e:'🐔',k:'animal',r:1,hp:4,w:.22,h:.75,sp:1,ai:'passive',flut:1,snd:'cluck',xp:2,drop:[['chicken',1,1],['feather',0,2]],desc:'아침마다 꼬끼오! 깃털로 화살을 만들 수 있어요.',
    m:{m:'bird',c:0xfafafa,s:[.32,.32,.42],lh:.25,lc:0xf0b030,hs:[.2,.28,.18],beak:0xf0a020,ex:[['h',.07,.1,.04,0xe02020,0,-.11,.12],['h',.05,.09,.12,0xe02020,0,.18,0]]}},
  cow:{n:'소',e:'🐮',k:'animal',r:1,hp:14,w:.42,h:1.25,sp:1,ai:'passive',snd:'moo',xp:3,drop:[['beef',1,3],['leather',0,2]],desc:'음메~ 가죽으로 갑옷을 만들 수 있어요.',
    m:{m:'quad',c:0x4a3022,s:[.7,.6,1],lh:.45,lw:.22,lc:0x3a2418,hs:[.48,.45,.4],ex:[['b',.71,.3,.32,0xf2efe8,0,.08,.15],['b',.71,.25,.25,0xf2efe8,0,-.05,-.3],['h',.32,.2,.06,0xe8c6b0,0,-.12,.22],['h',.07,.14,.07,0xe8e2d0,.2,.27,0],['h',.07,.14,.07,0xe8e2d0,-.2,.27,0]]}},
  sheep:{n:'양',e:'🐑',k:'animal',r:1,hp:10,w:.4,h:1.2,sp:1,ai:'passive',snd:'baa',xp:3,drop:[['mutton',1,2],['wool',1,2]],desc:'몽실몽실 양털이 따뜻해요. 메에~',
    m:{m:'quad',c:0xf2f2f2,s:[.72,.62,.95],lh:.4,lw:.18,lc:0xd6c8b8,hs:[.4,.42,.38],hc:0xd9c7b2,ex:[['h',.44,.16,.34,0xf2f2f2,0,.2,-.04]]}},
  horse:{n:'말',e:'🐴',k:'animal',r:2,hp:18,w:.45,h:1.7,sp:2.2,ai:'passive',snd:'neigh',xp:5,drop:[['leather',1,2]],desc:'바람처럼 빠르게 달리는 말. 히히힝!',
    m:{m:'quad',c:0x8b5a2b,s:[.55,.6,1.2],lh:.8,lw:.18,lc:0x6e4420,hs:[.3,.34,.6],hy:.55,hz:.32,ex:[['b',.22,.6,.25,0x8b5a2b,0,.4,.55],['b',.08,.7,.3,0x2a1a10,0,.5,.48],['b',.08,.2,.4,0x2a1a10,0,.1,-.7]]}},
  duck:{n:'오리',e:'🦆',k:'animal',r:1,hp:4,w:.22,h:.7,sp:1,ai:'passive',flut:1,swimOk:1,snd:'quack',xp:2,drop:[['chicken',1,1],['feather',0,2]],desc:'꽥꽥! 물에서 동동 헤엄쳐요.',
    m:{m:'bird',c:0xf4f4ee,s:[.34,.3,.48],lh:.18,lc:0xf09a20,hs:[.22,.24,.22],hc:0x2a7a3a,beak:0xf0a020,wc:0xd8d8d0}},
  cat:{n:'고양이',e:'🐱',k:'animal',r:2,hp:10,w:.25,h:.6,sp:1.6,ai:'friend',tame:'fish',snd:'squeak',xp:4,drop:[],desc:'생선을 주면 친구가 되어 따라와요. 야옹~',
    m:{m:'quad',c:0xf0a040,s:[.3,.3,.6],lh:.22,lw:.1,hs:[.3,.28,.26],ex:[['h',.08,.1,.05,0xf0a040,.1,.18,0],['h',.08,.1,.05,0xf0a040,-.1,.18,0],['b',.06,.06,.45,0xf0a040,0,.15,-.5],['b',.31,.06,.1,0xc87020,0,.1,.1],['b',.31,.06,.1,0xc87020,0,.1,-.12],['h',.06,.04,.02,0xf08aa0,0,-.05,.14]]}},
  dog:{n:'강아지',e:'🐶',k:'animal',r:2,hp:16,w:.3,h:.8,sp:2,ai:'friend',tame:'bone',fights:1,snd:'squeak',xp:4,drop:[],desc:'뼈를 주면 친구가 되어 몬스터와 같이 싸워요. 멍멍!',
    m:{m:'quad',c:0xd8b080,s:[.36,.36,.7],lh:.3,lw:.12,hs:[.36,.34,.36],ex:[['h',.1,.16,.06,0x8a5a2b,.17,.05,-.05],['h',.1,.16,.06,0x8a5a2b,-.17,.05,-.05],['h',.16,.12,.12,0xe8c8a0,0,-.08,.22],['h',.07,.05,.03,0x111111,0,-.03,.29],['b',.08,.08,.3,0xd8b080,0,.2,-.45]]}},
  butterfly:{n:'나비',e:'🦋',k:'insect',r:1,hp:1,w:.2,h:.3,sp:1.5,ai:'bug',fly:1,xp:2,drop:[],desc:'꽃 위를 팔랑팔랑. 잠자리채로 잡아요!',m:{m:'bug',t:'butterfly',c:0xff9a2a,c2:0x222222}},
  ladybug:{n:'무당벌레',e:'🐞',k:'insect',r:1,hp:1,w:.15,h:.2,sp:.8,ai:'bug',xp:2,drop:[],desc:'빨간 등에 까만 점! 행운의 곤충이에요.',m:{m:'bug',t:'lady',c:0xe02020,c2:0x111111}},
  bee:{n:'꿀벌',e:'🐝',k:'insect',r:1,hp:1,w:.15,h:.25,sp:1.6,ai:'bug',fly:1,snd:'buzz',xp:2,drop:[['honey',0,1,.6]],desc:'윙윙~ 꿀을 모으는 부지런한 벌.',m:{m:'bug',t:'bee',c:0xf4c430,c2:0x222222}},
  grasshopper:{n:'메뚜기',e:'🦗',k:'insect',r:1,hp:1,w:.15,h:.25,sp:1.2,ai:'bug',hop:1,xp:2,drop:[],desc:'풀밭에서 폴짝폴짝 높이 뛰어요.',m:{m:'bug',t:'hop',c:0x6ab83a,c2:0x3a7a1a}},
  salmon:{n:'연어',e:'🐟',k:'fish',r:1,hp:3,w:.2,h:.3,sp:1.4,ai:'swim',xp:2,drop:[['fish',1,1]],desc:'강을 거슬러 헤엄치는 힘센 물고기.',m:{m:'fish',c:0xc85a4a,c2:0x4a6a5a,s:[.16,.22,.6]}},
  zombie:{n:'좀비',e:'🧟',k:'monster',r:1,hp:20,w:.3,h:1.95,sp:2.3,ai:'melee',dmg:3,undead:1,night:1,snd:'groan',xp:6,drop:[['rotten',0,2],['carrot',0,1,.15],['iron',0,1,.05]],desc:'밤에 나타나 어슬렁어슬렁. 해가 뜨면 사라져요.',
    m:{m:'hum',skin:0x6fa05a,shirt:0x7a5a9a,pants:0x4a3a2a,arms:'fwd'}},
  skeleton:{n:'해골 궁수',e:'💀',k:'monster',r:1,hp:16,w:.3,h:1.95,sp:2,ai:'ranged',proj:'arrow',dmg:3,undead:1,night:1,snd:'bone',xp:7,drop:[['bone',0,2],['arrow',0,3]],desc:'멀리서 화살을 쏴요. 가까이 다가가서 물리쳐요!',
    m:{m:'hum',skin:0xe8e4d8,shirt:0xe8e4d8,pants:0xe8e4d8,bony:1,arms:'bow'}},
  spider:{n:'거미',e:'🕷️',k:'monster',r:1,hp:16,w:.6,h:.8,sp:2.8,ai:'melee',climb:1,dmg:2,night:1,snd:'hiss',xp:6,drop:[['string',0,2]],desc:'벽도 기어 올라와요. 실을 모아 활을 만들어요.',m:{m:'spi',c:0x3a3030,eye:0xff2020}},
  bombshroom:{n:'폭탄버섯',e:'🍄',k:'monster',r:2,hp:16,w:.35,h:1.4,sp:1.8,ai:'bomber',dmg:8,night:1,snd:'fuse',xp:9,drop:[['powder',0,2]],desc:'가까이 오면 치이익… 펑! 얼른 피해요.',
    m:{m:'shroom',c:0xe03030,c2:0xf8f0e0}},
  zombieking:{n:'좀비 대장',e:'👑',k:'boss',r:3,hp:260,w:.8,h:4.8,sp:2.2,ai:'boss',dmg:5,atk:['slam','summon:zombie','charge'],snd:'roar',xp:150,drop:[['key',1,1],['iron',5,8],['isword',1,1]],desc:'초원 마을을 노리는 거대한 좀비의 대장.',
    m:{m:'hum',skin:0x5a8a48,shirt:0x5a2a7a,pants:0x2a2a3a,arms:'fwd',sc:2.4,crown:1}},

  // ===== 사막 =====
  rabbit:{n:'갈색 토끼',e:'🐰',k:'animal',r:1,hp:4,w:.2,h:.55,sp:2,ai:'passive',hop:1,snd:'squeak',xp:2,drop:[['rabbit',1,1],['leather',0,1,.3]],desc:'깡총깡총 아주 빨라요.',m:{m:'rabbit',c:0x9c7350}},
  camel:{n:'낙타',e:'🐪',k:'animal',r:2,hp:18,w:.45,h:2,sp:1.2,ai:'passive',snd:'moo',xp:4,drop:[['meat',1,2],['leather',0,2]],desc:'등의 혹에 물을 저장해 사막을 건너요.',
    m:{m:'quad',c:0xd2a865,s:[.6,.6,1.1],lh:.75,lw:.18,hs:[.32,.32,.5],hy:.6,hz:.25,ex:[['b',.42,.35,.45,0xc8985a,0,.45,-.05],['b',.24,.75,.24,0xd2a865,0,.4,.55]]}},
  lizard:{n:'도마뱀',e:'🦎',k:'animal',r:1,hp:6,w:.25,h:.35,sp:2.2,ai:'passive',snd:'squeak',xp:3,drop:[['meat',0,1]],desc:'뜨거운 모래 위를 쌩쌩 달려요.',
    m:{m:'quad',c:0x7ab84a,s:[.3,.18,.6],lh:.12,lw:.08,hs:[.24,.16,.28],ex:[['b',.12,.1,.6,0x7ab84a,0,0,-.55],['b',.31,.04,.1,0x4a8a2a,0,.09,.1]]}},
  fennec:{n:'사막여우',e:'🦊',k:'animal',r:2,hp:8,w:.25,h:.6,sp:2.2,ai:'friend',snd:'squeak',xp:4,drop:[],desc:'커다란 귀로 모래 속 소리도 들어요.',
    m:{m:'quad',c:0xf0d090,s:[.3,.3,.55],lh:.22,lw:.1,hs:[.3,.26,.28],ex:[['h',.12,.24,.04,0xf0d090,.12,.22,0],['h',.12,.24,.04,0xf0d090,-.12,.22,0],['b',.12,.12,.35,0xf0e0b0,0,.1,-.45]]}},
  dungbeetle:{n:'쇠똥구리',e:'🪲',k:'insect',r:2,hp:1,w:.15,h:.2,sp:.7,ai:'bug',xp:3,drop:[],desc:'동그란 공을 데굴데굴 굴려요.',m:{m:'bug',t:'beetle',c:0x2a2a3a,c2:0x111111}},
  mummy:{n:'미라',e:'🧟‍♂️',k:'monster',r:1,hp:22,w:.3,h:1.95,sp:2.2,ai:'melee',dmg:3,night:1,snd:'groan',xp:7,drop:[['rotten',0,2],['string',0,1]],desc:'붕대를 칭칭 감은 사막의 좀비. 햇빛에도 끄떡없어요.',
    m:{m:'hum',skin:0xe8dcc0,shirt:0xd8ccb0,pants:0xc8bca0,arms:'fwd',ex:[['b',.52,.06,.28,0xb8ac90,0,.15,0],['b',.52,.06,.28,0xb8ac90,0,-.15,0]]}},
  scorpion:{n:'전갈',e:'🦂',k:'monster',r:2,hp:14,w:.5,h:.6,sp:2.4,ai:'melee',dmg:2,snd:'hiss',xp:6,drop:[['string',0,1]],desc:'꼬리 끝의 독침을 조심해요!',m:{m:'spi',c:0xb8742a,eye:0x111111,tail:1}},
  pharaoh:{n:'파라오 미라',e:'🏺',k:'boss',r:3,hp:320,w:.8,h:4.6,sp:2,ai:'boss',dmg:5,atk:['shoot:sand','summon:mummy','teleport'],snd:'roar',xp:180,drop:[['key',1,1],['gold',6,10],['gsword',1,1]],desc:'피라미드 깊은 곳의 황금 왕.',
    m:{m:'hum',skin:0xe8dcc0,shirt:0xf5c518,pants:0x2a5ab8,arms:'down',sc:2.3,ex:[['h',.56,.2,.56,0xf5c518,0,.3,0],['h',.6,.5,.1,0x2a5ab8,0,0,-.3]]}},

  // ===== 열대우림 =====
  parrot:{n:'앵무새',e:'🦜',k:'animal',r:1,hp:4,w:.16,h:.65,sp:1.2,ai:'passive',flut:1,snd:'chirp',xp:3,drop:[['feather',1,2]],desc:'알록달록 깃털. 말 따라하기를 좋아해요.',
    m:{m:'bird',c:0xe8262a,wc:0x2a6ae8,s:[.22,.3,.28],lh:.15,lc:0x555555,hs:[.18,.2,.18],beak:0x333333,pal:[[0xe8262a,0x2a6ae8],[0x2a6ae8,0xf0d040],[0x3cc040,0xe8262a],[0xf0d040,0x2a9ae8]],ex:[['b',.1,.05,.32,0x2a6ae8,0,-.05,-.26]]}},
  panda:{n:'판다',e:'🐼',k:'animal',r:3,hp:20,w:.55,h:1.2,sp:.8,ai:'friend',snd:'growl',xp:6,drop:[],desc:'대나무를 냠냠. 아주 귀한 동물이라 친구로만 만나요.',
    m:{m:'quad',c:0xf4f4f0,s:[.85,.7,1.1],lh:.4,lw:.28,lc:0x1a1a1a,hs:[.55,.5,.45],dark:1,ex:[['b',.86,.3,.3,0x1a1a1a,0,.1,.2],['h',.14,.12,.02,0x1a1a1a,.13,.05,.23],['h',.14,.12,.02,0x1a1a1a,-.13,.05,.23],['h',.12,.12,.08,0x1a1a1a,.2,.28,-.05],['h',.12,.12,.08,0x1a1a1a,-.2,.28,-.05]]}},
  monkey:{n:'원숭이',e:'🐒',k:'animal',r:2,hp:8,w:.25,h:.9,sp:2,ai:'passive',snd:'monkey',xp:4,drop:[['coconut',0,1,.4]],desc:'나무 사이를 휙휙! 장난꾸러기예요.',
    m:{m:'hum',skin:0xe8c8a0,shirt:0x8a5a2b,pants:0x8a5a2b,arms:'down',sc:.5,ex:[['b',.1,.1,.6,0x8a5a2b,0,-.3,-.4]]}},
  frog:{n:'개구리',e:'🐸',k:'animal',r:1,hp:4,w:.2,h:.35,sp:1.2,ai:'passive',hop:1,swimOk:1,snd:'ribbit',xp:2,drop:[],desc:'개굴개굴~ 혀를 쭉 뻗어 벌레를 잡아요.',
    m:{m:'quad',c:0x4ab83a,s:[.32,.2,.35],lh:.1,lw:.1,hs:[.34,.14,.2],hy:-.05,ex:[['h',.1,.1,.1,0x4ab83a,.1,.1,0],['h',.1,.1,.1,0x4ab83a,-.1,.1,0],['h',.05,.05,.02,0x111111,.1,.12,.06],['h',.05,.05,.02,0x111111,-.1,.12,.06]],dark:1}},
  toucan:{n:'투칸',e:'🐦',k:'animal',r:2,hp:4,w:.16,h:.6,sp:1.2,ai:'passive',flut:1,snd:'chirp',xp:3,drop:[['feather',1,2]],desc:'커다란 주황색 부리가 멋져요.',
    m:{m:'bird',c:0x1a1a1a,s:[.24,.3,.32],lh:.14,lc:0x4a7ab8,hs:[.2,.22,.2],hc:0x1a1a1a,beak:0xf08a1a,ex:[['h',.12,.12,.24,0xf08a1a,0,-.02,.2],['h',.2,.1,.02,0xf8f0a0,0,-.06,.1]]}},
  jaguar:{n:'재규어',e:'🐆',k:'animal',r:2,hp:18,w:.35,h:.9,sp:2.4,ai:'neutral',dmg:3,snd:'growl',xp:6,drop:[['leather',1,2]],desc:'정글의 사냥꾼. 먼저 건드리지 마세요!',
    m:{m:'quad',c:0xe8b840,s:[.4,.4,.95],lh:.35,lw:.14,hs:[.36,.32,.34],ex:[['b',.41,.08,.08,0x3a2a1a,0,.12,.2],['b',.41,.08,.08,0x3a2a1a,0,.12,-.1],['b',.41,.08,.08,0x3a2a1a,0,.05,.05],['b',.08,.08,.5,0xe8b840,0,.15,-.6]]}},
  rhinobeetle:{n:'장수풍뎅이',e:'🪲',k:'insect',r:2,hp:1,w:.2,h:.3,sp:.7,ai:'bug',xp:4,drop:[],desc:'머리의 커다란 뿔! 곤충의 왕이에요.',m:{m:'bug',t:'beetle',c:0x5a3010,c2:0x3a1a08,horn:1}},
  stagbeetle:{n:'사슴벌레',e:'🪲',k:'insect',r:2,hp:1,w:.2,h:.3,sp:.7,ai:'bug',xp:4,drop:[],desc:'집게 같은 큰 턱으로 힘겨루기를 해요.',m:{m:'bug',t:'beetle',c:0x1a1410,c2:0x0a0808,jaws:1}},
  morpho:{n:'파란 모르포나비',e:'🦋',k:'insect',r:3,hp:1,w:.2,h:.3,sp:1.8,ai:'bug',fly:1,xp:5,drop:[],desc:'반짝반짝 파란 날개. 아주 보기 힘들어요.',m:{m:'bug',t:'butterfly',c:0x2a8aff,c2:0x0a1a4a}},
  piranha:{n:'피라냐',e:'🐟',k:'fish',r:2,hp:4,w:.2,h:.3,sp:2,ai:'swim',bite:1,dmg:1,xp:3,drop:[['fish',1,1]],desc:'이빨이 뾰족! 물에 들어가면 조심해요.',m:{m:'fish',c:0x8a9aa8,c2:0xe04030,s:[.18,.3,.45]}},
  vinezombie:{n:'덩굴 좀비',e:'🧟',k:'monster',r:1,hp:22,w:.3,h:1.95,sp:2.3,ai:'melee',dmg:3,undead:1,night:1,snd:'groan',xp:7,drop:[['rotten',0,2],['coconut',0,1,.2]],desc:'온몸에 덩굴이 감긴 정글 좀비.',
    m:{m:'hum',skin:0x4a8a3a,shirt:0x2a6a1a,pants:0x3a4a2a,arms:'fwd',ex:[['b',.52,.1,.28,0x3a9a2a,0,.2,0],['h',.52,.12,.52,0x3a9a2a,0,.2,0]]}},
  poisonspider:{n:'독거미',e:'🕷️',k:'monster',r:2,hp:16,w:.55,h:.7,sp:3,ai:'melee',climb:1,dmg:3,night:1,snd:'hiss',xp:7,drop:[['string',1,2]],desc:'보라색 독거미. 물리면 아파요!',m:{m:'spi',c:0x5a2a7a,eye:0x40ff40}},
  snake:{n:'뱀',e:'🐍',k:'monster',r:1,hp:12,w:.3,h:.35,sp:2,ai:'melee',dmg:2,snd:'hiss',xp:5,drop:[['leather',0,1]],desc:'스르륵~ 풀숲에 숨어 있어요.',m:{m:'snake',c:0x3a9a3a,c2:0xd8d040}},
  spiderqueen:{n:'거미 여왕',e:'🕸️',k:'boss',r:3,hp:380,w:1.6,h:2.4,sp:2.6,ai:'boss',dmg:5,climb:1,atk:['shoot:web','summon:poisonspider','charge'],snd:'hiss',xp:200,drop:[['key',1,1],['string',10,16],['net',1,1]],desc:'정글 깊은 곳 거미줄 궁전의 여왕.',
    m:{m:'spi',c:0x3a1a4a,eye:0xff40ff,sc:3.2,crown:1}},

  // ===== 눈 쌓인 숲 =====
  wrabbit:{n:'흰 토끼',e:'🐇',k:'animal',r:1,hp:4,w:.2,h:.55,sp:2,ai:'passive',hop:1,snd:'squeak',xp:2,drop:[['rabbit',1,1],['leather',0,1,.3]],desc:'눈처럼 하얀 털로 숨바꼭질을 잘해요.',m:{m:'rabbit',c:0xf4f4f4}},
  reindeer:{n:'순록',e:'🦌',k:'animal',r:2,hp:16,w:.35,h:1.7,sp:1.6,ai:'passive',snd:'moo',xp:4,drop:[['meat',1,2],['leather',0,1]],desc:'빨간 코 순록! 썰매를 끌어요.',
    m:{m:'quad',c:0x8a6142,s:[.5,.55,.95],lh:.65,lw:.14,lc:0x6e4c33,hs:[.32,.34,.42],hy:.35,hz:.2,ex:[['b',.2,.5,.2,0x8a6142,0,.35,.42],['h',.05,.4,.05,0xe8d8b0,.12,.35,-.08],['h',.24,.05,.05,0xe8d8b0,.22,.45,-.08],['h',.05,.2,.05,0xe8d8b0,.32,.56,-.08],['h',.05,.4,.05,0xe8d8b0,-.12,.35,-.08],['h',.24,.05,.05,0xe8d8b0,-.22,.45,-.08],['h',.05,.2,.05,0xe8d8b0,-.32,.56,-.08],['h',.11,.11,.06,0xff2a2a,0,-.08,.23]]}},
  fox:{n:'여우',e:'🦊',k:'animal',r:2,hp:10,w:.25,h:.65,sp:2.4,ai:'passive',snd:'squeak',xp:4,drop:[['leather',0,1]],desc:'꾀가 많은 주황색 여우. 산딸기를 좋아해요.',
    m:{m:'quad',c:0xe87a2a,s:[.32,.32,.6],lh:.25,lw:.1,lc:0x2a1a10,hs:[.32,.28,.3],ex:[['h',.1,.14,.04,0xe87a2a,.11,.2,-.05],['h',.1,.14,.04,0xe87a2a,-.11,.2,-.05],['h',.18,.1,.12,0xf8f0e8,0,-.08,.18],['b',.18,.18,.45,0xe87a2a,0,.05,-.5],['b',.12,.12,.1,0xf8f0e8,0,.05,-.75]]}},
  wolf:{n:'늑대',e:'🐺',k:'animal',r:2,hp:16,w:.3,h:.85,sp:2.4,ai:'neutral',tame:'bone',fights:1,dmg:3,snd:'howl',xp:5,drop:[['bone',0,1]],desc:'뼈를 주면 든든한 친구가 돼요. 아우우~',
    m:{m:'quad',c:0xb8b8b8,s:[.36,.38,.75],lh:.35,lw:.12,hs:[.38,.34,.36],ex:[['h',.1,.14,.06,0xb8b8b8,.12,.22,-.05],['h',.1,.14,.06,0xb8b8b8,-.12,.22,-.05],['h',.18,.14,.14,0xd8d8d8,0,-.08,.22],['b',.12,.12,.4,0xb8b8b8,0,.1,-.5],['b',.4,.3,.3,0xd0d0d0,0,.05,.25]]}},
  owl:{n:'부엉이',e:'🦉',k:'animal',r:2,hp:6,w:.2,h:.6,sp:1,ai:'passive',flut:1,snd:'chirp',xp:4,drop:[['feather',1,2]],desc:'밤에도 눈이 반짝! 숲의 박사님.',m:{m:'up',c:0x8a6a4a,belly:0xd8c8a8,s:[.36,.4,.32],hs:[.38,.3,.3],beak:0xd8a040,eyes:0xf0c020}},
  stray:{n:'얼음 좀비',e:'🧟‍♀️',k:'monster',r:1,hp:22,w:.3,h:1.95,sp:2.3,ai:'melee',dmg:3,undead:1,night:1,snd:'groan',xp:7,drop:[['rotten',0,2],['iron',0,1,.08]],desc:'꽁꽁 언 좀비. 맞으면 몸이 차가워져요.',
    m:{m:'hum',skin:0xa8c4c8,shirt:0x6b8f94,pants:0x4a585c,arms:'fwd',ex:[['h',.54,.12,.54,0xf4f8ff,0,.26,0]]}},
  snowskel:{n:'눈 해골',e:'☠️',k:'monster',r:2,hp:18,w:.3,h:1.95,sp:2,ai:'ranged',proj:'icearrow',dmg:3,undead:1,night:1,snd:'bone',xp:8,drop:[['bone',0,2],['arrow',0,4]],desc:'얼음 화살을 쏴요. 맞으면 느려져요!',
    m:{m:'hum',skin:0xd8eef8,shirt:0xb8d8e8,pants:0xb8d8e8,bony:1,arms:'bow'}},
  wolfking:{n:'서리 늑대왕',e:'🐺',k:'boss',r:3,hp:400,w:1.2,h:2.4,sp:3.6,ai:'boss',dmg:6,atk:['charge','summon:wolfx','shoot:frost'],snd:'howl',xp:220,drop:[['key',1,1],['bone',10,15],['diamond',1,2]],desc:'눈보라를 몰고 다니는 늑대들의 왕.',
    m:{m:'quad',c:0xd8eef8,s:[.36,.38,.75],lh:.35,lw:.12,hs:[.38,.34,.36],sc:3,crown:1,ex:[['h',.1,.14,.06,0xd8eef8,.12,.22,-.05],['h',.1,.14,.06,0xd8eef8,-.12,.22,-.05],['h',.18,.14,.14,0xffffff,0,-.08,.22],['b',.12,.12,.4,0xd8eef8,0,.1,-.5],['b',.4,.3,.3,0xffffff,0,.05,.25]],eye:0x40c0ff}},
  wolfx:{n:'성난 늑대',e:'🐺',k:'monster',r:3,hp:14,w:.3,h:.85,sp:3,ai:'melee',dmg:2,snd:'growl',xp:4,drop:[['bone',0,1]],desc:'늑대왕이 부른 부하 늑대.',nodex:1,
    m:{m:'quad',c:0x8898a8,s:[.36,.38,.75],lh:.35,lw:.12,hs:[.38,.34,.36],eye:0xff3030}},

  // ===== 북극 =====
  polarbear:{n:'북극곰',e:'🐻‍❄️',k:'animal',r:2,hp:24,w:.55,h:1.4,sp:1.3,ai:'neutral',dmg:4,snd:'growl',xp:7,drop:[['fish',1,2]],desc:'얼음 위의 큰 곰. 아기곰 근처에선 조심!',
    m:{m:'quad',c:0xf4f4ee,s:[.95,.8,1.35],lh:.5,lw:.3,lc:0xe8e8e0,hs:[.6,.5,.5],dark:1,hy:-.05,ex:[['h',.3,.2,.12,0xe6e6dc,0,-.12,.3],['h',.12,.08,.03,0x222222,0,-.07,.37],['h',.12,.12,.08,0xf4f4ee,.22,.3,-.1],['h',.12,.12,.08,0xf4f4ee,-.22,.3,-.1]]}},
  penguin:{n:'펭귄',e:'🐧',k:'animal',r:1,hp:8,w:.25,h:1.05,sp:.8,ai:'passive',swimOk:1,snd:'squeak',xp:3,drop:[['fish',1,1]],desc:'뒤뚱뒤뚱 걸어요. 헤엄은 선수!',m:{m:'up',c:0x1e1e28,belly:0xf8f8f8,s:[.44,.62,.38],hs:[.36,.3,.32],beak:0xf09020}},
  seal:{n:'물개',e:'🦭',k:'animal',r:2,hp:12,w:.35,h:.6,sp:.9,ai:'friend',swimOk:1,snd:'squeak',xp:4,drop:[],desc:'박수 치는 걸 좋아하는 물개. 짝짝짝!',
    m:{m:'quad',c:0x8a9098,s:[.5,.45,1],lh:.08,lw:.2,hs:[.4,.36,.36],ex:[['h',.04,.04,.12,0xe8e8e8,.1,-.1,.18],['h',.04,.04,.12,0xe8e8e8,-.1,-.1,.18],['b',.4,.1,.3,0x8a9098,0,-.2,-.55]]}},
  walrus:{n:'바다코끼리',e:'🦭',k:'animal',r:3,hp:24,w:.5,h:.9,sp:.7,ai:'neutral',dmg:3,swimOk:1,snd:'growl',xp:6,drop:[['fish',1,3]],desc:'긴 엄니가 멋진 북극의 대장.',
    m:{m:'quad',c:0x9a6a4a,s:[.75,.6,1.3],lh:.1,lw:.25,hs:[.55,.45,.45],ex:[['h',.06,.25,.06,0xf8f0e0,.12,-.3,.2],['h',.06,.25,.06,0xf8f0e0,-.12,-.3,.2],['h',.34,.16,.1,0xc8a080,0,-.1,.24]]}},
  arcticfox:{n:'흰 여우',e:'🦊',k:'animal',r:2,hp:10,w:.25,h:.65,sp:2.4,ai:'friend',snd:'squeak',xp:4,drop:[],desc:'하얀 털로 눈 속에 꼭꼭 숨어요.',
    m:{m:'quad',c:0xf8f8f8,s:[.32,.32,.6],lh:.25,lw:.1,hs:[.32,.28,.3],ex:[['h',.1,.14,.04,0xf8f8f8,.11,.2,-.05],['h',.1,.14,.04,0xf8f8f8,-.11,.2,-.05],['b',.18,.18,.45,0xf8f8f8,0,.05,-.5]]}},
  snowmonster:{n:'눈사람 괴물',e:'☃️',k:'monster',r:1,hp:18,w:.35,h:1.8,sp:1.6,ai:'ranged',proj:'snowball',dmg:2,night:1,snd:'squeak',xp:6,drop:[['carrot',0,1],['coal',0,2]],desc:'눈덩이를 던지는 장난꾸러기 괴물.',m:{m:'snowman'}},
  yeti:{n:'설인 예티',e:'🦍',k:'boss',r:3,hp:460,w:1.2,h:4.6,sp:2.4,ai:'boss',dmg:7,atk:['shoot:boulder','slam','summon:snowmonster'],snd:'roar',xp:240,drop:[['key',1,1],['icestaff',1,1],['diamond',2,3]],desc:'북극 끝 얼음 동굴에 사는 전설의 설인.',
    m:{m:'hum',skin:0x9ac8e8,shirt:0xf4f8ff,pants:0xe8f0f8,arms:'down',sc:2.4,ex:[['h',.56,.3,.1,0xf4f8ff,0,.15,-.2]]}},

  // ===== 공룡 계곡 =====
  trike:{n:'트리케라톱스',e:'🦕',k:'animal',r:2,hp:40,w:.8,h:1.8,sp:1.2,ai:'neutral',dmg:5,snd:'dino',xp:12,drop:[['dmeat',2,3],['scale',1,2]],desc:'뿔이 세 개! 화나면 돌진해요.',
    m:{m:'quad',c:0x6a8a4a,s:[1.1,.9,1.8],lh:.6,lw:.32,hs:[.8,.7,.8],hz:.35,ex:[['h',1.2,1,.12,0x8aa85a,0,.35,-.3],['h',.08,.08,.5,0xf8f0e0,.22,.25,.55],['h',.08,.08,.5,0xf8f0e0,-.22,.25,.55],['h',.08,.08,.25,0xf8f0e0,0,-.1,.5],['b',.4,.3,.8,0x6a8a4a,0,0,-1.1]]}},
  stego:{n:'스테고사우루스',e:'🦕',k:'animal',r:2,hp:40,w:.8,h:2,sp:1,ai:'passive',snd:'dino',xp:12,drop:[['dmeat',2,3],['scale',1,2]],desc:'등에 커다란 골판이 줄줄이!',
    m:{m:'quad',c:0x8a7a4a,s:[1,.9,1.9],lh:.6,lw:.3,hs:[.4,.38,.55],hy:-.3,hz:.5,ex:[['b',.08,.5,.4,0xd85a3a,0,.7,.6],['b',.08,.6,.45,0xd85a3a,0,.75,.1],['b',.08,.6,.45,0xd85a3a,0,.75,-.4],['b',.08,.45,.35,0xd85a3a,0,.65,-.85],['b',.3,.3,1,0x8a7a4a,0,0,-1.3],['b',.06,.06,.4,0xf0e0c0,.12,.1,-1.7],['b',.06,.06,.4,0xf0e0c0,-.12,.1,-1.7]]}},
  brachio:{n:'브라키오사우루스',e:'🦕',k:'animal',r:3,hp:70,w:1,h:5,sp:.9,ai:'passive',snd:'dino',xp:20,drop:[['dmeat',3,5],['scale',2,3]],desc:'목이 아주아주 긴 공룡! 나무 꼭대기 잎을 먹어요.',
    m:{m:'quad',c:0x7a9ab8,s:[1.2,1.2,2.2],lh:1.4,lw:.4,hs:[.5,.45,.7],hy:2.6,hz:.6,ex:[['b',.45,2.8,.45,0x7a9ab8,0,1.6,1.1],['b',.4,.4,1.5,0x7a9ab8,0,.1,-1.7]]}},
  parasaur:{n:'파라사우롤로푸스',e:'🦕',k:'animal',r:2,hp:30,w:.6,h:2.2,sp:1.6,ai:'passive',snd:'dino',xp:10,drop:[['dmeat',1,3],['scale',0,1]],desc:'머리 볏으로 뿌우~ 나팔 소리를 내요.',
    m:{m:'rap',c:0x5aa8a0,c2:0xf0e0a0,sc:1.3,crest:0xd8604a}},
  ptera:{n:'프테라노돈',e:'🦅',k:'animal',r:2,hp:16,w:.6,h:.8,sp:3,ai:'passive',fly:1,snd:'chirp',xp:8,drop:[['dmeat',1,1],['feather',1,2]],desc:'하늘을 나는 공룡 친구. 날개가 엄청 커요.',m:{m:'drg',c:0xb88a5a,c2:0xd8a878,sc:.6,ptera:1}},
  meganeura:{n:'왕잠자리',e:'🪰',k:'insect',r:3,hp:1,w:.3,h:.3,sp:2.2,ai:'bug',fly:1,xp:5,drop:[],desc:'공룡 시대의 커다란 잠자리.',m:{m:'bug',t:'fly',c:0x3a8a6a,c2:0xd8f0ff}},
  raptor:{n:'랩터',e:'🦖',k:'monster',r:1,hp:22,w:.4,h:1.4,sp:3.6,ai:'melee',dmg:3,snd:'dino',xp:9,drop:[['dmeat',1,2],['scale',0,1]],desc:'아주 빠른 사냥꾼 공룡. 무리 지어 다녀요!',m:{m:'rap',c:0x8a6a3a,c2:0xd8c8a0,sc:.9}},
  dilo:{n:'딜로포사우루스',e:'🦖',k:'monster',r:2,hp:24,w:.45,h:1.8,sp:2.4,ai:'ranged',proj:'spit',dmg:3,snd:'dino',xp:10,drop:[['dmeat',1,2],['scale',0,1]],desc:'목 주름을 활짝 펴고 침을 퉤!',m:{m:'rap',c:0x5a8a3a,c2:0xe8d040,sc:1.1,frill:0xe8402a}},
  trex:{n:'티라노사우루스',e:'🦖',k:'boss',r:3,hp:520,w:1.4,h:5,sp:3.2,ai:'boss',dmg:8,atk:['charge','slam','summon:raptor'],snd:'roar',xp:260,drop:[['key',1,1],['scale',10,15],['dsword',1,1]],desc:'공룡의 왕! 땅을 쿵쿵 울려요.',m:{m:'rap',c:0x6a5a3a,c2:0xb8a880,sc:3.2}},

  // ===== 바다 섬 =====
  turtle:{n:'바다거북',e:'🐢',k:'animal',r:2,hp:16,w:.45,h:.5,sp:.6,ai:'friend',swimOk:1,snd:'squeak',xp:5,drop:[],desc:'백 살도 넘게 사는 느긋한 거북이.',m:{m:'turtle',c:0x4a8a4a,c2:0x6ab86a}},
  crab:{n:'꽃게',e:'🦀',k:'animal',r:1,hp:6,w:.3,h:.35,sp:1.4,ai:'passive',snd:'squeak',xp:3,drop:[['fish',0,1],['shell',0,1]],desc:'옆으로 옆으로 걸어요. 집게 조심!',m:{m:'crab',c:0xe04a2a}},
  seagull:{n:'갈매기',e:'🕊️',k:'animal',r:1,hp:4,w:.2,h:.5,sp:2.6,ai:'passive',fly:1,snd:'chirp',xp:3,drop:[['feather',1,2]],desc:'끼룩끼룩~ 바다 위를 날아요.',m:{m:'bird',c:0xf8f8f8,wc:0x9aa8b8,s:[.26,.26,.4],lh:.15,lc:0xf0b030,hs:[.2,.2,.2],beak:0xf0c020}},
  octopus:{n:'문어',e:'🐙',k:'animal',r:2,hp:10,w:.35,h:.7,sp:1,ai:'swim',xp:5,drop:[['ink',1,2]],desc:'다리가 여덟 개! 먹물을 뿜어요.',m:{m:'oct',c:0xd86a8a}},
  dolphin:{n:'돌고래',e:'🐬',k:'fish',r:3,hp:20,w:.45,h:.6,sp:3,ai:'swim',friendly:1,xp:8,drop:[],desc:'바다의 친구! 같이 헤엄쳐요.',nohurt:1,m:{m:'fish',c:0x6a9ac8,c2:0x4a7aa8,s:[.4,.45,1.4],dolphin:1}},
  clownfish:{n:'흰동가리',e:'🐠',k:'fish',r:1,hp:2,w:.15,h:.2,sp:1.4,ai:'swim',xp:2,drop:[['fish',1,1]],desc:'주황색에 하얀 줄무늬. 말미잘 집에 살아요.',m:{m:'fish',c:0xf08a1a,c2:0xffffff,s:[.1,.18,.3],stripe:1}},
  puffer:{n:'복어',e:'🐡',k:'fish',r:2,hp:4,w:.2,h:.3,sp:1,ai:'swim',xp:3,drop:[['fish',1,1]],desc:'놀라면 빵빵하게 부풀어요!',m:{m:'fish',c:0xf0d040,c2:0x8a7a3a,s:[.3,.3,.35],puff:1}},
  tang:{n:'블루탱',e:'🐟',k:'fish',r:2,hp:2,w:.15,h:.25,sp:1.6,ai:'swim',xp:3,drop:[['fish',1,1]],desc:'파란 몸에 노란 꼬리. 깜빡깜빡 잘 잊어요.',m:{m:'fish',c:0x2a6ae8,c2:0xf0d040,s:[.1,.26,.36]}},
  drowned:{n:'물귀신',e:'🧟',k:'monster',r:1,hp:22,w:.3,h:1.95,sp:2.2,ai:'melee',dmg:3,undead:1,night:1,swimOk:1,snd:'groan',xp:7,drop:[['rotten',0,2],['pearl',0,1,.3]],desc:'바다에서 걸어 나오는 좀비.',
    m:{m:'hum',skin:0x5aa8a0,shirt:0x3a7a8a,pants:0x2a4a5a,arms:'fwd'}},
  pirate:{n:'해적 해골',e:'🏴‍☠️',k:'monster',r:2,hp:20,w:.3,h:1.95,sp:2.1,ai:'ranged',proj:'arrow',dmg:3,undead:1,night:1,snd:'bone',xp:8,drop:[['bone',0,2],['gold',0,1,.4],['emerald',0,1,.2]],desc:'보물을 지키는 해적 해골.',
    m:{m:'hum',skin:0xe8e4d8,shirt:0xb82a2a,pants:0x2a2a3a,bony:1,arms:'bow',ex:[['h',.7,.12,.5,0x1a1a1a,0,.3,0],['h',.3,.2,.3,0x1a1a1a,0,.42,0]]}},
  kraken:{n:'크라켄',e:'🦑',k:'boss',r:3,hp:560,w:2,h:3.5,sp:2,ai:'boss',swimOk:1,dmg:7,atk:['shoot:ink','slam','summon:drowned'],snd:'roar',xp:280,drop:[['key',1,1],['spear',1,1],['pearl',6,10]],desc:'깊은 바다의 거대한 오징어 괴물.',m:{m:'oct',c:0x8a2a5a,sc:4}},

  // ===== 버섯 섬 =====
  mooshroom:{n:'버섯소',e:'🐮',k:'animal',r:2,hp:14,w:.42,h:1.3,sp:1,ai:'passive',snd:'moo',xp:4,drop:[['beef',1,2],['mushstew',0,1,.4]],desc:'등에 버섯이 자라는 신기한 소.',
    m:{m:'quad',c:0xc83a2a,s:[.7,.6,1],lh:.45,lw:.22,lc:0x8a2a1a,hs:[.48,.45,.4],ex:[['b',.71,.25,.3,0xf2efe8,0,.1,.15],['b',.25,.15,.25,0xe03030,.15,.38,0],['b',.25,.15,.25,0xe03030,-.15,.38,-.3],['b',.08,.12,.08,0xf2efe8,.15,.32,0]]}},
  snail:{n:'달팽이',e:'🐌',k:'animal',r:1,hp:6,w:.25,h:.45,sp:.3,ai:'passive',snd:'slime',xp:3,drop:[['shell',0,1]],desc:'느릿느릿~ 등에 집을 지고 다녀요.',m:{m:'snail',c:0xd8c8a0,c2:0xb87a4a}},
  hedgehog:{n:'고슴도치',e:'🦔',k:'animal',r:2,hp:8,w:.25,h:.4,sp:1,ai:'friend',snd:'squeak',xp:4,drop:[],desc:'가시가 뾰족뾰족. 겁이 많지만 귀여워요.',
    m:{m:'quad',c:0x6a5040,s:[.4,.32,.5],lh:.08,lw:.08,lc:0xe8c8a0,hs:[.22,.2,.22],hc:0xe8c8a0,hy:-.1,ex:[['b',.44,.12,.54,0x4a3020,0,.18,0]]}},
  firefly:{n:'반딧불이',e:'✨',k:'insect',r:2,hp:1,w:.12,h:.2,sp:1,ai:'bug',fly:1,nightOnly:1,xp:4,drop:[],desc:'밤에만 반짝반짝 빛나요.',m:{m:'bug',t:'firefly',c:0x3a3a2a,c2:0xf0ff60}},
  mslime:{n:'버섯 슬라임',e:'🟥',k:'monster',r:1,hp:16,w:.5,h:1,sp:2,ai:'slime',dmg:2,night:1,snd:'slime',xp:6,drop:[['slimeball',0,2]],desc:'통통 튀는 젤리. 큰 건 쪼개져요!',m:{m:'sli',c:0xe05a6a}},
  mushgiant:{n:'버섯 거인',e:'🍄',k:'boss',r:3,hp:600,w:1.2,h:5.2,sp:2,ai:'boss',dmg:7,atk:['shoot:spore','summon:bombshroom','slam'],snd:'roar',xp:300,drop:[['key',1,1],['sporestaff',1,1],['emerald',5,8]],desc:'섬 전체만큼 오래 산 버섯 거인.',
    m:{m:'shroom',c:0xc81a1a,c2:0xf0e0c8,sc:3.4,crown:1}},

  // ===== 높은 산과 동굴 =====
  goat:{n:'염소',e:'🐐',k:'animal',r:1,hp:12,w:.35,h:1.2,sp:1.8,ai:'passive',hop:1,snd:'baa',xp:4,drop:[['meat',1,1],['leather',0,1]],desc:'가파른 절벽도 폴짝폴짝 올라가요.',
    m:{m:'quad',c:0xf0ece0,s:[.5,.5,.8],lh:.45,lw:.14,hs:[.32,.36,.42],ex:[['h',.08,.25,.08,0x8a7a6a,.1,.28,-.1],['h',.08,.25,.08,0x8a7a6a,-.1,.28,-.1],['h',.08,.15,.06,0xf0ece0,0,-.25,.12]]}},
  eagle:{n:'독수리',e:'🦅',k:'animal',r:2,hp:10,w:.3,h:.6,sp:3.2,ai:'passive',fly:1,snd:'chirp',xp:6,drop:[['feather',2,3]],desc:'높은 하늘을 빙글빙글 날아요.',m:{m:'bird',c:0x5a3a20,wc:0x4a2a10,s:[.3,.3,.5],lh:.18,lc:0xf0c020,hs:[.24,.24,.26],hc:0xf8f8f8,beak:0xf0c020}},
  mole:{n:'두더지',e:'🐹',k:'animal',r:2,hp:6,w:.22,h:.35,sp:1,ai:'passive',snd:'squeak',xp:3,drop:[['meat',0,1]],desc:'땅속에서 쏙! 앞발로 굴을 파요.',
    m:{m:'quad',c:0x3a3030,s:[.34,.26,.5],lh:.06,lw:.1,lc:0xf0a0a0,hs:[.26,.22,.24],dark:1,ex:[['h',.08,.06,.06,0xf0a0a0,0,-.04,.14]]}},
  bat:{n:'박쥐',e:'🦇',k:'animal',r:1,hp:4,w:.2,h:.4,sp:2.4,ai:'passive',fly:1,snd:'squeak',xp:3,drop:[],desc:'동굴 천장에 거꾸로 매달려 자요.',m:{m:'bat',c:0x3a2a2a}},
  minerzombie:{n:'광부 좀비',e:'⛏️',k:'monster',r:1,hp:24,w:.3,h:1.95,sp:2.2,ai:'melee',dmg:4,undead:1,snd:'groan',xp:8,drop:[['rotten',0,1],['coal',0,2],['iron',0,1,.4]],desc:'노란 헬멧을 쓴 동굴 좀비.',
    m:{m:'hum',skin:0x6fa05a,shirt:0x3a5a8a,pants:0x3a3a4a,arms:'fwd',ex:[['h',.56,.14,.56,0xf0c020,0,.3,0],['h',.12,.12,.04,0xfff8a0,0,.3,.28]]}},
  cavespider:{n:'동굴 거미',e:'🕷️',k:'monster',r:1,hp:12,w:.4,h:.5,sp:3.2,ai:'melee',climb:1,dmg:2,snd:'hiss',xp:6,drop:[['string',0,2]],desc:'작고 재빠른 파란 동굴 거미.',m:{m:'spi',c:0x1a3a4a,eye:0xff2020,sc:.7}},
  rockling:{n:'돌멩이 괴물',e:'🪨',k:'monster',r:2,hp:30,w:.5,h:1.2,sp:1.6,ai:'melee',dmg:4,snd:'brk_stone',xp:9,drop:[['cobble',2,4],['iron',0,1,.5],['coal',0,2]],desc:'돌인 줄 알았는데 걸어 다녀요!',m:{m:'golem',c:0x8a8a8a,sc:.6}},
  golemking:{n:'돌 골렘 왕',e:'🗿',k:'boss',r:3,hp:680,w:1.6,h:5.5,sp:1.8,ai:'boss',dmg:8,atk:['shoot:boulder','slam','summon:rockling'],snd:'roar',xp:320,drop:[['key',1,1],['hammer',1,1],['diamond',3,5],['emerald',3,6]],desc:'산의 심장에서 깨어난 바위 왕.',m:{m:'golem',c:0x7a7a80,sc:2.6,crown:1}},

  // ===== 벚꽃 마을 =====
  deer:{n:'꽃사슴',e:'🦌',k:'animal',r:1,hp:14,w:.35,h:1.6,sp:2,ai:'passive',snd:'squeak',xp:4,drop:[['meat',1,2],['leather',0,1]],desc:'하얀 점박이 무늬의 사슴.',
    m:{m:'quad',c:0xb87a4a,s:[.45,.5,.9],lh:.6,lw:.12,hs:[.3,.32,.4],hy:.3,hz:.2,ex:[['b',.18,.45,.18,0xb87a4a,0,.3,.4],['b',.46,.06,.06,0xf8f0e0,0,.15,.1],['b',.46,.06,.06,0xf8f0e0,0,.15,-.2],['h',.05,.3,.05,0xe8d8b0,.1,.3,-.05],['h',.05,.3,.05,0xe8d8b0,-.1,.3,-.05]]}},
  raccoon:{n:'너구리',e:'🦝',k:'animal',r:2,hp:8,w:.25,h:.6,sp:1.6,ai:'friend',snd:'squeak',xp:4,drop:[],desc:'눈 주위가 까만 장난꾸러기.',
    m:{m:'quad',c:0x8a8a8a,s:[.35,.32,.55],lh:.2,lw:.1,lc:0x2a2a2a,hs:[.34,.28,.3],ex:[['h',.35,.08,.02,0x1a1a1a,0,.04,.16],['b',.16,.16,.45,0x8a8a8a,0,.05,-.45],['b',.17,.06,.08,0x1a1a1a,0,.05,-.5],['b',.17,.06,.08,0x1a1a1a,0,.05,-.65]]}},
  crane:{n:'두루미',e:'🦢',k:'animal',r:2,hp:8,w:.25,h:1.3,sp:1.2,ai:'passive',flut:1,snd:'chirp',xp:5,drop:[['feather',2,3]],desc:'머리에 빨간 모자! 우아한 학이에요.',m:{m:'bird',c:0xf8f8f8,wc:0x1a1a1a,s:[.3,.3,.5],lh:.6,lc:0x2a2a2a,hs:[.16,.2,.18],beak:0xd8d0a0,neck:.5,ex:[['h',.12,.04,.1,0xe02020,0,.11,0]]}},
  redpanda:{n:'레서판다',e:'🦊',k:'animal',r:3,hp:10,w:.25,h:.6,sp:1.4,ai:'friend',snd:'squeak',xp:6,drop:[],desc:'줄무늬 꼬리가 푹신푹신.',
    m:{m:'quad',c:0xc8582a,s:[.34,.3,.55],lh:.2,lw:.1,lc:0x2a1a10,hs:[.32,.28,.28],ex:[['h',.2,.12,.02,0xf8f0e8,0,-.05,.15],['b',.16,.16,.45,0xc8582a,0,.05,-.45],['b',.17,.06,.08,0xe8b890,0,.05,-.5],['b',.17,.06,.08,0xe8b890,0,.05,-.65]]}},
  swallowtail:{n:'호랑나비',e:'🦋',k:'insect',r:2,hp:1,w:.2,h:.3,sp:1.6,ai:'bug',fly:1,xp:3,drop:[],desc:'노랑과 까망 줄무늬 날개.',m:{m:'bug',t:'butterfly',c:0xf8d830,c2:0x1a1a1a}},
  cicada:{n:'매미',e:'🪰',k:'insect',r:1,hp:1,w:.15,h:.25,sp:1,ai:'bug',fly:1,snd:'buzz',xp:3,drop:[],desc:'맴맴~ 여름 내내 노래해요.',m:{m:'bug',t:'fly',c:0x4a5a3a,c2:0xd8e8f0}},
  ninjaskel:{n:'닌자 해골',e:'🥷',k:'monster',r:2,hp:22,w:.3,h:1.95,sp:2.8,ai:'ranged',proj:'shuriken',dmg:3,undead:1,night:1,snd:'bone',xp:9,drop:[['bone',0,2],['emerald',0,1,.15]],desc:'표창을 던지는 재빠른 해골.',
    m:{m:'hum',skin:0xe8e4d8,shirt:0x1a1a2a,pants:0x1a1a2a,bony:1,arms:'down',ex:[['h',.54,.1,.54,0xe02020,0,.12,0]]}},
  wisp:{n:'도깨비불',e:'🔵',k:'monster',r:2,hp:12,w:.3,h:.6,sp:2.6,ai:'melee',fly:1,dmg:2,night:1,snd:'wail',xp:7,drop:[['star',0,1,.3]],desc:'밤에 둥둥 떠다니는 파란 불꽃.',m:{m:'ghost',c:0x6ac8ff,flame:1}},
  shadowninja:{n:'그림자 닌자',e:'🥷',k:'boss',r:3,hp:620,w:.7,h:4,sp:3.4,ai:'boss',dmg:7,atk:['teleport','shoot:shuriken','summon:ninjaskel'],snd:'roar',xp:320,drop:[['key',1,1],['katana',1,1],['emerald',6,10]],desc:'벚꽃 마을 탑에 숨어 사는 어둠의 닌자.',
    m:{m:'hum',skin:0x2a2a3a,shirt:0x1a1a2a,pants:0x1a1a2a,arms:'down',sc:2,ex:[['h',.54,.1,.54,0x8a2ae0,0,.12,0],['h',.1,.06,.02,0xff40ff,.12,.04,.27],['h',.1,.06,.02,0xff40ff,-.12,.04,.27]]}},

  // ===== 화산 =====
  salamander:{n:'불도롱뇽',e:'🦎',k:'animal',r:1,hp:8,w:.25,h:.35,sp:1.4,ai:'passive',snd:'squeak',xp:4,drop:[['meat',0,1],['firegem',0,1,.2]],desc:'용암 근처에서도 끄떡없는 도롱뇽.',
    m:{m:'quad',c:0x1a1a1a,s:[.3,.18,.6],lh:.12,lw:.08,hs:[.26,.16,.28],ex:[['b',.31,.04,.12,0xff7a1a,0,.09,.1],['b',.31,.04,.12,0xff7a1a,0,.09,-.15],['b',.12,.1,.6,0x1a1a1a,0,0,-.55]]}},
  strider:{n:'용암 걷기새',e:'🦩',k:'animal',r:2,hp:16,w:.4,h:1.6,sp:1.2,ai:'passive',snd:'chirp',xp:6,drop:[['string',1,2],['firegem',0,1,.3]],desc:'긴 다리로 용암 위를 걸어 다녀요.',
    m:{m:'quad',c:0xa83a3a,s:[.7,.6,.7],lh:.9,lw:.1,hs:[.01,.01,.01],ex:[['b',.72,.1,.72,0xd85a3a,0,.3,0],['b',.1,.1,.02,0x111111,.15,.05,.36],['b',.1,.1,.02,0x111111,-.15,.05,.36]]}},
  phoenix:{n:'불사조',e:'🐦‍🔥',k:'animal',r:3,hp:20,w:.35,h:.7,sp:3,ai:'passive',fly:1,snd:'chirp',xp:12,drop:[['firegem',1,2],['feather',2,3]],desc:'불꽃 날개의 전설의 새. 정말 보기 힘들어요!',m:{m:'bird',c:0xff7a1a,wc:0xffd040,s:[.3,.3,.5],lh:.15,lc:0xf0c020,hs:[.22,.24,.24],beak:0xffe060,glow:1}},
  magmaslime:{n:'마그마 슬라임',e:'🟧',k:'monster',r:1,hp:18,w:.5,h:1,sp:2,ai:'slime',dmg:3,snd:'slime',xp:7,drop:[['firegem',0,1,.4],['slimeball',0,1]],desc:'뜨거운 용암 젤리. 퐁퐁 튀어요.',m:{m:'sli',c:0xd84a1a,inner:0xffd040}},
  firespirit:{n:'불꽃 정령',e:'🔥',k:'monster',r:2,hp:20,w:.35,h:1,sp:2.2,ai:'ranged',fly:1,proj:'fireball',dmg:3,snd:'fire',xp:10,drop:[['firegem',0,1,.6]],desc:'둥둥 떠서 불꽃을 쏘는 정령.',m:{m:'ghost',c:0xff8a1a,flame:1}},
  hellhound:{n:'지옥 사냥개',e:'🐕',k:'monster',r:1,hp:20,w:.3,h:.9,sp:3.2,ai:'melee',dmg:3,snd:'growl',xp:8,drop:[['bone',0,2],['meat',0,1]],desc:'빨간 눈의 화산 사냥개.',
    m:{m:'quad',c:0x2a1a1a,s:[.38,.4,.8],lh:.38,lw:.12,hs:[.38,.34,.4],eye:0xff3010,ex:[['b',.3,.06,.3,0xff5a1a,0,.21,0]]}},
  firedragon:{n:'불꽃 드래곤',e:'🐉',k:'boss',r:3,hp:800,w:1.8,h:2.4,sp:4,ai:'boss',fly:1,dmg:8,atk:['shoot:fireball3','dive','summon:magmaslime'],snd:'roar',xp:400,drop:[['key',1,1],['firestaff',1,1],['firegem',8,12]],desc:'화산 꼭대기의 무시무시한 붉은 용.',m:{m:'drg',c:0xc8301a,c2:0xf0a020,sc:2.4}},

  // ===== 하늘섬 =====
  starbunny:{n:'별토끼',e:'🐰',k:'animal',r:1,hp:6,w:.2,h:.55,sp:2.2,ai:'passive',hop:1,snd:'squeak',xp:5,drop:[['star',0,1,.5],['rabbit',0,1]],desc:'별가루를 뿌리며 깡총깡총.',m:{m:'rabbit',c:0xb89aff,glow:1}},
  cloudsheep:{n:'구름 양',e:'🐑',k:'animal',r:2,hp:12,w:.4,h:1.2,sp:1,ai:'passive',flut:1,snd:'baa',xp:6,drop:[['wool',1,3],['star',0,1,.3]],desc:'구름처럼 폭신폭신 떠다니는 양.',
    m:{m:'quad',c:0xe8f4ff,s:[.8,.7,1],lh:.3,lw:.16,lc:0x9ab8e8,hs:[.38,.4,.36],hc:0x9ab8e8,ex:[['b',.6,.4,.6,0xffffff,0,.4,0]]}},
  jellyfish:{n:'하늘 해파리',e:'🪼',k:'animal',r:2,hp:8,w:.35,h:.9,sp:.8,ai:'passive',fly:1,snd:'slime',xp:6,drop:[['star',0,1,.4],['slimeball',0,1]],desc:'하늘을 헤엄치는 반짝 해파리.',m:{m:'jelly',c:0xff9ad8}},
  shadowgiant:{n:'외눈 그림자 거인',e:'👁️',k:'monster',r:2,hp:40,w:.5,h:2.6,sp:2.4,ai:'neutral',dmg:5,snd:'wail',xp:15,drop:[['star',1,2],['emerald',0,1,.4]],desc:'눈을 마주치면… 화나지 않게 조심!',
    m:{m:'hum',skin:0x3a2a5a,shirt:0x2a1a4a,pants:0x1a1030,arms:'down',sc:1.3,cyclops:0xff50ff}},
  ghost:{n:'유령',e:'👻',k:'monster',r:1,hp:16,w:.35,h:1,sp:2.4,ai:'melee',fly:1,dmg:2,snd:'wail',xp:8,drop:[['star',0,1,.5]],desc:'우우~ 벽 뒤에서 깜짝 놀래켜요.',m:{m:'ghost',c:0xf0f0ff}},
  darkdragon:{n:'어둠의 드래곤',e:'🐲',k:'boss',r:3,hp:1100,w:2,h:2.6,sp:4.4,ai:'boss',fly:1,dmg:9,atk:['shoot:orb3','dive','summon:ghost','teleport'],snd:'roar',xp:800,drop:[['lsword',1,1],['starstaff',1,1],['star',10,15]],desc:'모든 모험의 마지막! 별빛 하늘섬을 덮은 어둠의 용.',m:{m:'drg',c:0x2a1a3a,c2:0x8a2ae0,sc:2.8}},
};

/* ---------- NPC ---------- */
const NPCS = {
  chief:{n:'촌장 할아버지',e:'👴',map:'meadow',skin:0xe8b890,shirt:0x7a5a3a,pants:0x5a4a3a,hat:0xf8f8f8,beard:1,hi:'어서 오너라, 도윤아! 우리 마을을 도와주겠니?'},
  smith:{n:'대장장이 아저씨',e:'🧔',map:'meadow',skin:0xd8a070,shirt:0x3a3a3a,pants:0x2a2a2a,apron:0x6a4a2a,hi:'튼튼한 무기가 필요하면 나한테 오렴!',shop:'smith'},
  cook:{n:'요리사 누나',e:'👩‍🍳',map:'meadow',skin:0xf0c8a0,shirt:0xffffff,pants:0x3a3a3a,hat:0xffffff,hi:'배고프지? 맛있는 걸 만들어 줄게!',shop:'cook'},
  trader:{n:'사막 상인',e:'🧕',map:'desert',skin:0xc8905a,shirt:0x2a8ac8,pants:0xe8d8a8,hat:0x2a8ac8,hi:'반짝이는 에메랄드가 있다면 무엇이든 팔지요!',shop:'trader'},
  explorer:{n:'탐험가 형',e:'🧑‍🌾',map:'jungle',skin:0xe8b890,shirt:0xc8a868,pants:0x6a5a3a,hat:0xd8c890,hi:'정글에는 신기한 곤충이 가득해! 같이 찾아볼래?'},
  lumber:{n:'나무꾼 아저씨',e:'🪓',map:'snow',skin:0xe8b890,shirt:0xc82a2a,pants:0x2a3a6a,hat:0xc82a2a,beard:1,hi:'추운데 잘 왔다! 늑대를 친구로 만드는 법을 알려 주마.'},
  grandma:{n:'이글루 할머니',e:'👵',map:'arctic',skin:0xe8c0a0,shirt:0x8aa8d8,pants:0x6a8ab8,hat:0xf8f8f8,hi:'아이고 추워라. 따뜻한 생선 좀 구해 오겠니?'},
  professor:{n:'공룡 박사님',e:'🧑‍🔬',map:'dino',skin:0xf0c8a0,shirt:0xf8f8f8,pants:0x3a5a8a,glasses:1,hi:'공룡을 연구하고 있단다! 도감을 채우면 큰 도움이 돼.'},
  captain:{n:'선장님',e:'🧑‍✈️',map:'ocean',skin:0xd8a070,shirt:0x1a2a5a,pants:0xf8f8f8,hat:0x1a2a5a,beard:1,hi:'어이, 꼬마 선원! 바다 괴물 크라켄을 아니?'},
  fairy:{n:'버섯 요정',e:'🧚',map:'mushroom',skin:0xf8d8e8,shirt:0xe05a8a,pants:0xe05a8a,hat:0xe03030,hi:'반가워! 우리 섬은 버섯 거인 때문에 걱정이야.'},
  miner:{n:'광부 아저씨',e:'👷',map:'mountain',skin:0xe8b890,shirt:0x3a5a8a,pants:0x3a3a4a,hat:0xf0c020,hi:'동굴 깊은 곳에는 다이아몬드가 있지!',shop:'miner'},
  gardener:{n:'정원사 언니',e:'👩‍🌾',map:'cherry',skin:0xf8d8c0,shirt:0xf08ab8,pants:0x6a4a3a,hat:0xf8e0a0,hi:'벚꽃이 예쁘지? 그런데 밤이 되면 닌자가 나타나.'},
  dwarf:{n:'드워프 대장장이',e:'🧔‍♂️',map:'volcano',skin:0xd8905a,shirt:0x5a3a2a,pants:0x3a2a1a,hat:0x8a8a8a,beard:1,hi:'용암의 열기로 최고의 무기를 만들지!',shop:'dwarf'},
  wizard:{n:'별빛 마법사',e:'🧙',map:'sky',skin:0xf0d0b0,shirt:0x3a2a8a,pants:0x3a2a8a,hat:0x3a2a8a,beard:1,hi:'드디어 왔구나, 용사 도윤! 마지막 모험이 기다린다.'},
};

/* ---------- 상점 ---------- [아이템, 개수, 에메랄드 값] */
const SHOPS = {
  smith:[['wsword',1,1],['wpick',1,1],['ssword',1,2],['spick',1,2],['bow',1,3],['arrow',16,2],['larmor',1,4],['iron',3,3],['wshield',1,2],['lhelm',1,2],['lboots',1,2],['dagger',1,1],['wspear',1,2]],
  cook:[['bread',3,1],['cookie',6,1],['cake',1,3],['steak',3,2],['honey',2,1]],
  trader:[['arrow',16,2],['net',1,2],['gold',3,4],['cpork',4,1],['bone',4,1],['fish',4,1]],
  miner:[['ipick',1,4],['iarmor',1,8],['ihelm',1,5],['iboots',1,4],['ishield',1,5],['coal',8,1],['iron',4,3],['diamond',1,6]],
  dwarf:[['dsword',1,12],['dpick',1,12],['darmor',1,20],['arrow',32,3],['firegem',2,6]],
};

/* ---------- 퀘스트 ----------
   k: kill(잡기) catchk(종류 잡기) have(가져오기) craft(만들기) build(건물 짓기) boss visit(가 보기) level dex tame */
const QUESTS = [
  // 초원 촌장
  {id:'q1',npc:'chief',t:'첫 모험! 돼지를 2마리 잡아 고기를 모아 보자',k:'kill',tg:'pig',n:2,rw:{em:2,xp:20,it:{bread:2}}},
  {id:'q2',npc:'chief',t:'건축 버튼으로 작은 집을 하나 지어 보렴',k:'build',n:1,rw:{em:3,xp:25,it:{}}},
  {id:'q3',npc:'chief',t:'나무를 부숴서 나무 재료 5개를 가져오렴',k:'have',tg:'log',n:5,rw:{em:2,xp:20,it:{wsword:1}}},
  {id:'q4',npc:'chief',t:'밤에 나오는 좀비를 3마리 물리쳐 줘',k:'kill',tg:'zombie',n:3,rw:{em:4,xp:40,it:{larmor:1}}},
  {id:'q5',npc:'chief',t:'곤충을 3마리 잡아서 도감에 넣어 보자 (잠자리채가 좋아!)',k:'catchk',tg:'insect',n:3,rw:{em:3,xp:30,it:{}}},
  {id:'q6',npc:'chief',t:'해골 궁수 2마리와 거미 2마리를 물리쳐 줘',k:'kill',tg:'skeleton',n:2,rw:{em:4,xp:40,it:{arrow:16}},also:{k:'kill',tg:'spider',n:2}},
  {id:'q7',npc:'chief',t:'마을 북쪽 묘지의 보스 제단에서 좀비 대장을 물리쳐라!',k:'boss',tg:'zombieking',rw:{em:10,xp:100,it:{}}},
  {id:'q8',npc:'chief',t:'다른 지도로 여행을 떠나 보렴. 사막에 가 볼래?',k:'visit',tg:'desert',rw:{em:2,xp:20,it:{}}},
  // 대장장이
  {id:'s1',npc:'smith',t:'제작 버튼에서 나무 곡괭이를 만들어 와',k:'craft',tg:'wpick',rw:{em:2,xp:20,it:{cobble:6}}},
  {id:'s2',npc:'smith',t:'돌 곡괭이로 철 광석을 캐서 철 3개를 가져와',k:'have',tg:'iron',n:3,rw:{em:3,xp:30,it:{isword:1}}},
  {id:'s3',npc:'smith',t:'활을 만들어 보자. 거미를 잡으면 실이 나와',k:'craft',tg:'bow',rw:{em:3,xp:30,it:{arrow:24}}},
  {id:'s4',npc:'smith',t:'철 갑옷을 만들어 입어 보렴',k:'craft',tg:'iarmor',rw:{em:5,xp:50,it:{}}},
  {id:'s5',npc:'smith',t:'다이아몬드 2개를 구해 와. 아주 깊은 땅속에 있단다',k:'have',tg:'diamond',n:2,rw:{em:8,xp:80,it:{dsword:1}}},
  // 요리사
  {id:'c1',npc:'cook',t:'모닥불에 고기를 구워서 맛있게 먹어 보자 (구운 고기 1개 가져오기)',k:'have',tg:'cpork',n:1,rw:{em:2,xp:20,it:{cake:1}}},
  {id:'c2',npc:'cook',t:'닭을 3마리 잡아 깃털을 모아 줘',k:'kill',tg:'chicken',n:3,rw:{em:2,xp:20,it:{cookie:6}}},
  {id:'c3',npc:'cook',t:'꿀벌을 잡으면 꿀이 나와. 꿀 2개를 가져와 줄래?',k:'have',tg:'honey',n:2,rw:{em:3,xp:30,it:{cake:2}}},
  {id:'c4',npc:'cook',t:'도감을 15종 채워 봐 (다른 지도에도 가 보렴)',k:'dex',n:15,rw:{em:6,xp:60,it:{cake:2}}},
  // 사막 상인
  {id:'d1',npc:'trader',t:'사막 토끼 3마리를 잡아 와',k:'kill',tg:'rabbit',n:3,rw:{em:3,xp:30,it:{}}},
  {id:'d2',npc:'trader',t:'밤의 미라를 4마리 물리쳐 줘',k:'kill',tg:'mummy',n:4,rw:{em:4,xp:40,it:{gold:3}}},
  {id:'d3',npc:'trader',t:'전갈 3마리를 물리쳐 줘. 꼬리 조심!',k:'kill',tg:'scorpion',n:3,rw:{em:4,xp:40,it:{}}},
  {id:'d4',npc:'trader',t:'피라미드 속 보스 제단에서 파라오 미라를 물리쳐라!',k:'boss',tg:'pharaoh',rw:{em:12,xp:120,it:{}}},
  {id:'d5',npc:'trader',t:'사막에 피라미드 건물을 직접 지어 볼래?',k:'build',n:2,rw:{em:4,xp:40,it:{}}},
  // 탐험가
  {id:'j1',npc:'explorer',t:'장수풍뎅이를 잡아 보자!',k:'kill',tg:'rhinobeetle',n:1,rw:{em:3,xp:30,it:{}}},
  {id:'j2',npc:'explorer',t:'사슴벌레도 잡아 보자!',k:'kill',tg:'stagbeetle',n:1,rw:{em:3,xp:30,it:{}}},
  {id:'j3',npc:'explorer',t:'아주 희귀한 파란 모르포나비를 찾아봐',k:'kill',tg:'morpho',n:1,rw:{em:5,xp:50,it:{}}},
  {id:'j4',npc:'explorer',t:'덩굴 좀비 4마리를 물리쳐 줘',k:'kill',tg:'vinezombie',n:4,rw:{em:4,xp:40,it:{}}},
  {id:'j5',npc:'explorer',t:'정글의 거미 여왕을 물리쳐라!',k:'boss',tg:'spiderqueen',rw:{em:14,xp:140,it:{}}},
  {id:'j6',npc:'explorer',t:'판다와 친구가 되어 보자 (판다를 살짝 톡!)',k:'kill',tg:'panda',n:1,rw:{em:4,xp:40,it:{}}},
  // 나무꾼
  {id:'w1',npc:'lumber',t:'나무 10개를 모아 와',k:'have',tg:'log',n:10,rw:{em:3,xp:30,it:{saxe:1}}},
  {id:'w2',npc:'lumber',t:'뼈를 들고 늑대를 보며 놓기 버튼! 늑대를 친구로 만들어 봐',k:'tame',n:1,rw:{em:5,xp:50,it:{bone:4}}},
  {id:'w3',npc:'lumber',t:'얼음 좀비 4마리를 물리쳐 줘',k:'kill',tg:'stray',n:4,rw:{em:4,xp:40,it:{}}},
  {id:'w4',npc:'lumber',t:'눈 해골 3마리를 물리쳐 줘',k:'kill',tg:'snowskel',n:3,rw:{em:4,xp:40,it:{}}},
  {id:'w5',npc:'lumber',t:'서리 늑대왕을 물리쳐라!',k:'boss',tg:'wolfking',rw:{em:15,xp:150,it:{}}},
  // 이글루 할머니
  {id:'a1',npc:'grandma',t:'생선 3개를 가져다주렴',k:'have',tg:'fish',n:3,rw:{em:3,xp:30,it:{cake:1}}},
  {id:'a2',npc:'grandma',t:'눈사람 괴물 4마리를 물리쳐 주렴',k:'kill',tg:'snowmonster',n:4,rw:{em:4,xp:40,it:{}}},
  {id:'a3',npc:'grandma',t:'이글루를 하나 지어 보렴',k:'build',n:3,rw:{em:4,xp:40,it:{}}},
  {id:'a4',npc:'grandma',t:'전설의 설인 예티를 물리쳐 다오!',k:'boss',tg:'yeti',rw:{em:16,xp:160,it:{}}},
  // 공룡 박사
  {id:'p1',npc:'professor',t:'공룡 계곡에 온 걸 환영해! 트리케라톱스를 찾아 도감에 넣어 줘',k:'kill',tg:'trike',n:1,rw:{em:4,xp:40,it:{}}},
  {id:'p2',npc:'professor',t:'랩터 5마리를 물리쳐 줘. 아주 빨라!',k:'kill',tg:'raptor',n:5,rw:{em:5,xp:50,it:{}}},
  {id:'p3',npc:'professor',t:'공룡 비늘 6개를 모아 와',k:'have',tg:'scale',n:6,rw:{em:6,xp:60,it:{}}},
  {id:'p4',npc:'professor',t:'브라키오사우루스를 찾아봐. 목이 아주 길어!',k:'kill',tg:'brachio',n:1,rw:{em:6,xp:60,it:{}}},
  {id:'p5',npc:'professor',t:'공룡의 왕 티라노사우루스를 물리쳐라!',k:'boss',tg:'trex',rw:{em:20,xp:200,it:{}}},
  {id:'p6',npc:'professor',t:'도감을 40종 모아 보자',k:'dex',n:40,rw:{em:10,xp:100,it:{}}},
  // 선장
  {id:'o1',npc:'captain',t:'바닷속 물고기 3종류를 잡아 보자',k:'catchk',tg:'fish',n:3,rw:{em:4,xp:40,it:{}}},
  {id:'o2',npc:'captain',t:'해적 해골 4마리를 물리쳐 줘',k:'kill',tg:'pirate',n:4,rw:{em:5,xp:50,it:{}}},
  {id:'o3',npc:'captain',t:'진주 3개를 모아 와',k:'have',tg:'pearl',n:3,rw:{em:6,xp:60,it:{}}},
  {id:'o4',npc:'captain',t:'바다 괴물 크라켄을 물리쳐라!',k:'boss',tg:'kraken',rw:{em:22,xp:220,it:{}}},
  // 버섯 요정
  {id:'m1',npc:'fairy',t:'버섯 슬라임 5마리를 물리쳐 줘',k:'kill',tg:'mslime',n:5,rw:{em:5,xp:50,it:{}}},
  {id:'m2',npc:'fairy',t:'밤에 반짝이는 반딧불이를 잡아 봐',k:'kill',tg:'firefly',n:1,rw:{em:5,xp:50,it:{}}},
  {id:'m3',npc:'fairy',t:'폭탄버섯 4마리를 물리쳐 줘. 펑 조심!',k:'kill',tg:'bombshroom',n:4,rw:{em:6,xp:60,it:{}}},
  {id:'m4',npc:'fairy',t:'버섯 거인을 물리쳐 줘!',k:'boss',tg:'mushgiant',rw:{em:24,xp:240,it:{}}},
  // 광부
  {id:'n1',npc:'miner',t:'석탄 10개를 캐 와',k:'have',tg:'coal',n:10,rw:{em:4,xp:40,it:{}}},
  {id:'n2',npc:'miner',t:'금 5개를 캐 와',k:'have',tg:'gold',n:5,rw:{em:6,xp:60,it:{}}},
  {id:'n3',npc:'miner',t:'에메랄드 광석을 찾아 에메랄드 3개를 모아 와',k:'have',tg:'emerald',n:3,rw:{em:8,xp:80,it:{}}},
  {id:'n4',npc:'miner',t:'광부 좀비 5마리를 물리쳐 줘',k:'kill',tg:'minerzombie',n:5,rw:{em:6,xp:60,it:{}}},
  {id:'n5',npc:'miner',t:'돌 골렘 왕을 물리쳐라!',k:'boss',tg:'golemking',rw:{em:26,xp:260,it:{}}},
  // 정원사
  {id:'g1',npc:'gardener',t:'정원을 하나 지어 볼래?',k:'build',n:5,rw:{em:5,xp:50,it:{}}},
  {id:'g2',npc:'gardener',t:'호랑나비와 매미를 잡아 봐',k:'kill',tg:'swallowtail',n:1,rw:{em:5,xp:50,it:{}},also:{k:'kill',tg:'cicada',n:1}},
  {id:'g3',npc:'gardener',t:'닌자 해골 5마리를 물리쳐 줘',k:'kill',tg:'ninjaskel',n:5,rw:{em:6,xp:60,it:{}}},
  {id:'g4',npc:'gardener',t:'그림자 닌자를 물리쳐라!',k:'boss',tg:'shadowninja',rw:{em:28,xp:280,it:{}}},
  // 드워프
  {id:'v1',npc:'dwarf',t:'불꽃 보석 4개를 모아 와',k:'have',tg:'firegem',n:4,rw:{em:8,xp:80,it:{}}},
  {id:'v2',npc:'dwarf',t:'용의 비늘 갑옷을 만들어 보자',k:'craft',tg:'farmor',rw:{em:10,xp:100,it:{}}},
  {id:'v3',npc:'dwarf',t:'불꽃 정령 5마리를 물리쳐 줘',k:'kill',tg:'firespirit',n:5,rw:{em:8,xp:80,it:{}}},
  {id:'v4',npc:'dwarf',t:'불꽃 드래곤을 물리쳐라!',k:'boss',tg:'firedragon',rw:{em:30,xp:300,it:{}}},
  // 마법사
  {id:'z1',npc:'wizard',t:'별 조각 8개를 모아 오너라',k:'have',tg:'star',n:8,rw:{em:10,xp:100,it:{}}},
  {id:'z2',npc:'wizard',t:'레벨 30이 되어 보거라',k:'level',n:30,rw:{em:10,xp:100,it:{}}},
  {id:'z3',npc:'wizard',t:'도감을 80종 모아 오너라',k:'dex',n:80,rw:{em:20,xp:200,it:{}}},
  {id:'z4',npc:'wizard',t:'마지막 적, 어둠의 드래곤을 물리쳐라!',k:'boss',tg:'darkdragon',rw:{em:50,xp:500,it:{}}},
];

/* ---------- 옷 (보이기: 👁️ 버튼) ---------- */
const OUTFITS = [
  {id:'basic',n:'기본 도윤',p:0,skin:0xf0c8a0,shirt:0x2a8ae0,pants:0x2a3a6a,hair:0x2a1a10},
  {id:'knight',n:'기사',p:10,skin:0xf0c8a0,shirt:0xc8c8d0,pants:0x8a8a98,hair:0x2a1a10,helm:0xc8c8d0},
  {id:'pirate',n:'해적',p:10,skin:0xf0c8a0,shirt:0xc82a2a,pants:0x2a2a2a,hair:0x2a1a10,hat:0x1a1a1a},
  {id:'astro',n:'우주인',p:15,skin:0xf0c8a0,shirt:0xf8f8f8,pants:0xf8f8f8,hair:0x2a1a10,helm:0xe8f0ff},
  {id:'dino',n:'공룡 옷',p:15,skin:0xf0c8a0,shirt:0x4ab83a,pants:0x3a9a2a,hair:0x4ab83a,hood:0x4ab83a,spikes:0xf0d040},
  {id:'ninja',n:'닌자',p:15,skin:0xf0c8a0,shirt:0x1a1a2a,pants:0x1a1a2a,hair:0x1a1a2a,band:0xe02020},
  {id:'police',n:'경찰관',p:12,skin:0xf0c8a0,shirt:0x2a4a8a,pants:0x1a2a4a,hair:0x2a1a10,hat:0x1a2a4a},
  {id:'fire',n:'소방관',p:12,skin:0xf0c8a0,shirt:0xe0442a,pants:0xe0b020,hair:0x2a1a10,helm:0xe0442a},
  {id:'wizard',n:'마법사',p:20,skin:0xf0c8a0,shirt:0x5a2aa8,pants:0x5a2aa8,hair:0x2a1a10,hat:0x5a2aa8,tall:1},
  {id:'bee',n:'꿀벌 옷',p:12,skin:0xf0c8a0,shirt:0xf4c430,pants:0x1a1a1a,hair:0xf4c430,hood:0xf4c430},
  {id:'gold',n:'황금 갑옷',p:40,skin:0xf0c8a0,shirt:0xf5c518,pants:0xd8a810,hair:0x2a1a10,helm:0xf5c518},
  {id:'rainbow',n:'무지개',p:30,skin:0xf0c8a0,shirt:0xe02a6a,pants:0x2a8ae0,hair:0xf4c430,rainbow:1},
];

/* ---------- 쉬운 건축 ----------
   z=0이 도윤이 쪽(앞), y=-1은 바닥(기초). put(x,y,z,'글자')
   W 벽 F 바닥 R 지붕 L 기둥 G 유리 D 문 B 침대 C 모닥불 T 등불 K 상자 H 건초 f 울타리 w 물 ' ' 비우기 */
const STYLES = [
  {id:'wood',n:'나무',e:'🪵',W:'PLANK',F:'PLANK',R:'DPLANK',L:'LOG'},
  {id:'stone',n:'돌',e:'🪨',W:'COBBLE',F:'STONE',R:'DPLANK',L:'LOG'},
  {id:'brick',n:'벽돌',e:'🧱',W:'BRICK',F:'PLANK',R:'NBRICK',L:'QUARTZ'},
  {id:'white',n:'하얀 성',e:'🏰',W:'QUARTZ',F:'QUARTZ',R:'PURPUR',L:'GOLD'},
  {id:'sand',n:'사막',e:'🏜️',W:'SANDSTONE',F:'SANDSTONE',R:'TERRA',L:'SANDSTONE'},
  {id:'snow',n:'눈',e:'❄️',W:'SNOW',F:'SNOW',R:'ICE',L:'SNOW'},
  {id:'candy',n:'알록달록',e:'🍭',W:'RAINBOW',F:'WOOL_W',R:'WOOL_P',L:'WOOL_C'},
  {id:'cherry',n:'벚꽃',e:'🌸',W:'CHERRY',F:'PLANK',R:'CLEAVES',L:'CHERRY'},
];
function _box(p,x0,y0,z0,x1,y1,z1,ch){ for(let y=y0;y<=y1;y++) for(let z=z0;z<=z1;z++) for(let x=x0;x<=x1;x++) p(x,y,z,ch); }
function _walls(p,x0,y0,z0,x1,y1,z1,ch){ for(let y=y0;y<=y1;y++) for(let z=z0;z<=z1;z++) for(let x=x0;x<=x1;x++){ const e=x===x0||x===x1||z===z0||z===z1; p(x,y,z,e?ch:' '); } }
function _roof(p,x0,y,z0,x1,z1,ch){ let k=0; while(x0+k<=x1-k&&z0+k<=z1-k){ for(let z=z0+k;z<=z1-k;z++) for(let x=x0+k;x<=x1-k;x++) p(x,y+k,z,ch); k++; } }
const BLUEPRINTS = [
  {id:'house',n:'작은 집',e:'🏠',sz:[7,7],f:p=>{ _box(p,0,-1,0,6,-1,6,'F'); _walls(p,0,0,0,6,2,6,'W'); [[0,0],[6,0],[0,6],[6,6]].forEach(([x,z])=>_box(p,x,0,z,x,2,z,'L'));
      p(3,0,0,'D'); p(3,1,0,'D'); p(1,1,0,'G'); p(5,1,0,'G'); p(0,1,3,'G'); p(6,1,3,'G'); p(3,1,6,'G'); p(1,0,5,'B'); p(5,0,5,'K'); p(5,0,1,'C'); p(3,2,3,'T'); _roof(p,-1,3,-1,7,7,'R'); }},
  {id:'bighouse',n:'2층 집',e:'🏡',sz:[9,9],f:p=>{ _box(p,0,-1,0,8,-1,8,'F'); _walls(p,0,0,0,8,6,8,'W'); [[0,0],[8,0],[0,8],[8,8]].forEach(([x,z])=>_box(p,x,0,z,x,6,z,'L'));
      _box(p,1,3,1,7,3,7,'F'); for(let i=0;i<4;i++){ p(7,i,3+i,'F'); _box(p,7,i+1,3+i,7,3,3+i,' '); } _box(p,6,3,3,7,3,7,' '); for(let i=0;i<4;i++) p(7,i,3+i,'F');
      p(4,0,0,'D'); p(4,1,0,'D'); [2,6].forEach(x=>{ p(x,1,0,'G'); p(x,5,0,'G'); }); p(0,1,4,'G'); p(8,1,4,'G'); p(0,5,4,'G'); p(8,5,4,'G'); p(4,5,8,'G'); p(4,5,0,'G');
      p(1,4,7,'B'); p(2,4,7,'K'); p(1,0,7,'C'); p(4,2,4,'T'); p(4,6,4,'T'); _roof(p,-1,7,-1,9,9,'R'); }},
  {id:'treehouse',n:'나무 위 집',e:'🌳',sz:[7,7],f:p=>{ _box(p,3,0,3,3,5,3,'L'); for(let i=0;i<5;i++){ const s=[[2,3],[3,2],[4,3],[3,4],[2,3]][i]; p(s[0],i,s[1],'F'); }
      _box(p,0,5,0,6,5,6,'F'); p(2,5,3,' '); p(3,5,2,' '); _walls(p,1,6,1,5,8,5,'W'); p(3,6,1,'D'); p(3,7,1,'D'); p(1,7,3,'G'); p(5,7,3,'G'); p(4,6,4,'B'); p(3,8,3,'T'); _roof(p,0,9,0,6,6,'R');
      [[0,0],[6,0],[0,6],[6,6]].forEach(([x,z])=>p(x,6,z,'f')); _box(p,-1,9,-1,7,9,-1,'l'); }},
  {id:'castle',n:'멋진 성',e:'🏰',sz:[13,13],f:p=>{ _box(p,0,-1,0,12,-1,12,'F'); _walls(p,0,0,0,12,4,12,'W'); for(let i=0;i<13;i+=2){ p(i,5,0,'W'); p(i,5,12,'W'); p(0,5,i,'W'); p(12,5,i,'W'); }
      [[0,0],[10,0],[0,10],[10,10]].forEach(([x,z])=>{ _walls(p,x,0,z,x+2,7,z+2,'L'); for(let i=0;i<3;i+=2){ p(x+i,8,z,'L'); p(x+i,8,z+2,'L'); } p(x+1,7,z+1,'T'); });
      _box(p,5,0,0,7,2,0,' '); p(6,3,0,'W'); _box(p,1,0,1,11,4,11,' '); [[1,0],[3,0],[9,0],[11,0]].forEach(([x])=>p(x,2,0,'G')); p(6,0,10,'K'); p(6,0,9,'C'); p(3,4,6,'T'); p(9,4,6,'T'); }},
  {id:'tower',n:'높은 탑',e:'🗼',sz:[5,5],f:p=>{ _box(p,0,-1,0,4,-1,4,'F'); _walls(p,0,0,0,4,11,4,'W'); p(2,0,0,'D'); p(2,1,0,'D');
      const ring=[[1,1],[2,1],[3,1],[3,2],[3,3],[2,3],[1,3],[1,2]]; for(let y=0;y<11;y++){ const [x,z]=ring[(y+1)%8]; p(x,y,z,'F'); }
      _box(p,0,11,0,4,11,4,'F'); const [hx,hz]=ring[(11+1)%8]; p(hx,11,hz,' '); for(let i=0;i<5;i+=2){ p(i,12,0,'W'); p(i,12,4,'W'); p(0,12,i,'W'); p(4,12,i,'W'); } p(2,6,0,'G'); p(0,6,2,'G'); p(4,9,2,'G'); p(2,12,2,'T'); }},
  {id:'farm',n:'동물 농장',e:'🐄',sz:[9,9],f:p=>{ for(let x=0;x<9;x++) for(let z=0;z<9;z++){ const e=x===0||x===8||z===0||z===8; p(x,-1,z,'g'); if(e) p(x,0,z,'f'); }
      p(4,0,0,' '); p(1,0,7,'H'); p(2,0,7,'H'); p(1,1,7,'H'); p(7,-1,1,'w'); p(7,-1,2,'w'); [[0,0],[8,0],[0,8],[8,8]].forEach(([x,z])=>{ p(x,1,z,'T'); }); }},
  {id:'pool',n:'수영장',e:'🏊',sz:[7,9],f:p=>{ for(let x=0;x<7;x++) for(let z=0;z<9;z++){ const e=x===0||x===6||z===0||z===8; p(x,-1,z,e?'Q':'w'); if(!e){ p(x,-2,z,'w'); p(x,-3,z,'Q'); } else { p(x,-2,z,'Q'); p(x,-3,z,'Q'); } _box(p,x,0,z,x,3,z,' '); }
      p(0,0,0,'T'); p(6,0,0,'T'); p(0,0,8,'T'); p(6,0,8,'T'); }},
  {id:'bridge',n:'다리',e:'🌉',sz:[3,15],f:p=>{ for(let z=0;z<15;z++){ for(let x=0;x<3;x++){ p(x,-1,z,'F'); _box(p,x,0,z,x,2,z,' '); } p(0,0,z,'f'); p(2,0,z,'f'); if(z%4===0){ p(0,1,z,'T'); p(2,1,z,'T'); } } p(1,0,0,' '); }},
  {id:'lighthouse',n:'등대',e:'🗼',sz:[7,7],f:p=>{ for(let y=-1;y<14;y++) for(let x=0;x<7;x++) for(let z=0;z<7;z++){ const d=Math.hypot(x-3,z-3); if(d<=3.2){ if(y===-1) p(x,y,z,'F'); else if(d>2.2) p(x,y,z,(Math.floor(y/3)%2)?'r':'Q'); else p(x,y,z,' '); } }
      p(3,0,0,'D'); p(3,1,0,'D'); const ring=[[2,2],[3,2],[4,2],[4,3],[4,4],[3,4],[2,4],[2,3]]; for(let y=0;y<13;y++){ const [x,z]=ring[(y+3)%8]; p(x,y,z,'F'); }
      _box(p,1,13,1,5,13,5,'F'); for(let x=1;x<6;x++) for(let z=1;z<6;z++){ const e=x===1||x===5||z===1||z===5; if(e) p(x,14,z,'G'); } p(3,14,3,'X'); p(3,15,3,'X'); _roof(p,1,16,1,5,5,'r'); }},
  {id:'pyramid',n:'피라미드',e:'🔺',sz:[11,11],f:p=>{ _box(p,0,-1,0,10,-1,10,'s'); for(let L=0;L<6;L++){ const a=L,b=10-L; for(let x=a;x<=b;x++) for(let z=a;z<=b;z++){ const e=x===a||x===b||z===a||z===b; p(x,L,z,e?'s':' '); } }
      _box(p,5,0,0,5,1,1,' '); p(5,0,5,'K'); p(4,0,5,'T'); p(6,0,5,'T'); }},
  {id:'igloo',n:'이글루',e:'⛄',sz:[9,9],f:p=>{ for(let x=0;x<9;x++) for(let z=0;z<9;z++){ const dx=x-4,dz=z-4; if(dx*dx+dz*dz<=14) p(x,-1,z,'n'); for(let y=0;y<5;y++){ const d=Math.sqrt(dx*dx+y*y+dz*dz); if(d<=3.9) p(x,y,z,d>2.9?'n':' '); } }
      for(let z=0;z<=1;z++) for(let y=0;y<2;y++) p(4,y,z,' '); p(4,0,7,'B'); p(2,0,6,'C'); p(4,3,4,'T'); }},
  {id:'shop',n:'과일 가게',e:'🍉',sz:[5,5],f:p=>{ _box(p,0,-1,0,4,-1,4,'F'); [[0,0],[4,0],[0,4],[4,4]].forEach(([x,z])=>_box(p,x,0,z,x,2,z,'L')); for(let x=0;x<5;x++) for(let z=0;z<5;z++) p(x,3,z,(x%2)?'r':'Q');
      _box(p,1,0,1,3,0,1,'K'); p(1,1,1,'M'); p(3,1,1,'U'); p(2,0,3,'H'); }},
  {id:'rocket',n:'로켓',e:'🚀',sz:[5,5],f:p=>{ for(let y=-1;y<14;y++) for(let x=0;x<5;x++) for(let z=0;z<5;z++){ const d=Math.hypot(x-2,z-2); const r=y<10?1.6:(y<12?1.1:.5); if(d<=r) p(x,y,z,y<1?'r':(y>=10?'r':((x===2&&z===0&&y>=6&&y<=7)?'G':'Q'))); }
      [[0,2],[4,2],[2,0],[2,4]].forEach(([x,z])=>{ _box(p,x,-1,z,x,2,z,'r'); }); p(2,-1,2,'X'); }},
  {id:'dinostatue',n:'공룡 조각상',e:'🦖',sz:[5,12],f:p=>{ const G='g'; _box(p,1,-1,2,3,-1,9,'Q'); _box(p,1,0,3,1,3,3,G); _box(p,3,0,3,3,3,3,G); _box(p,1,0,6,1,3,6,G); _box(p,3,0,6,3,3,6,G);
      _box(p,1,4,3,3,6,8,G); for(let i=0;i<4;i++) _box(p,2,4+ (i>1?0:1),9+i,2,5,9+i,G); _box(p,1,7,0,3,9,3,G); _box(p,1,7,-1,3,8,-1,G); p(1,9,1,'k'); p(3,9,1,'k'); p(2,10,2,'y'); p(2,10,4,'y'); p(2,7,5,'y'); }},
  {id:'rainbow',n:'무지개 다리',e:'🌈',sz:[17,1],f:p=>{ const cols=['r','o','y','g','c','b','v']; for(let x=0;x<17;x++) for(let y=0;y<10;y++){ const d=Math.hypot(x-8,y); for(let i=0;i<7;i++){ const R=8-i; if(d<=R+.5&&d>R-.5) p(x,y,0,cols[i]); } } }},
  {id:'tent',n:'캠핑 텐트',e:'⛺',sz:[5,6],f:p=>{ for(let z=0;z<6;z++){ for(let y=0;y<3;y++){ p(2-y,y,z,'o'); p(2+y,y,z,'o'); } p(2,2,z,'o'); } for(let y=0;y<2;y++) p(2,y,0,' '); p(1,0,0,' '); p(3,0,0,' '); p(2,0,4,'B'); p(2,0,-2,'C'); }},
  {id:'garden',n:'꽃 정원',e:'🌷',sz:[9,9],f:p=>{ for(let x=0;x<9;x++) for(let z=0;z<9;z++){ const e=x===0||x===8||z===0||z===8; p(x,-1,z,e?'Q':((x+z)%3?'P':'g')); if(e&&(x+z)%2===0) p(x,0,z,'f'); }
      _box(p,3,-1,3,5,-1,5,'w'); p(4,-1,4,'Q'); p(4,0,4,'X'); _box(p,1,0,1,1,3,1,'L'); _box(p,0,3,0,2,4,2,'l'); p(4,0,0,' '); }},
  {id:'zoo',n:'동물 전시 우리',e:'🦁',sz:[9,9],f:p=>{ for(let x=0;x<9;x++) for(let z=0;z<9;z++){ p(x,-1,z,'g'); const e=x===0||x===8||z===0||z===8; for(let y=0;y<3;y++) p(x,y,z,e?'G':' '); p(x,3,z,' '); }
      [[0,0],[8,0],[0,8],[8,8]].forEach(([x,z])=>{ for(let y=0;y<3;y++) p(x,y,z,'L'); p(x,3,z,'T'); }); p(4,0,0,'D'); p(4,1,0,'D'); p(3,-1,1,'P'); p(5,-1,1,'P');
      [[2,3],[6,3],[2,6],[6,6]].forEach(([x,z])=>{ p(x,0,z,'E'); p(x,-1,z,'Q'); }); p(4,-1,4,'w'); }},
  {id:'zoobig',n:'큰 동물원',e:'🦒',sz:[15,11],f:p=>{ for(let x=0;x<15;x++) for(let z=0;z<11;z++){ p(x,-1,z,(x+z)%4?'g':'P'); const e=x===0||x===14||z===0||z===10; p(x,0,z,e?'f':' '); for(let y=1;y<6;y++) p(x,y,z,' '); }
      p(7,0,0,' '); p(6,0,0,'L'); p(8,0,0,'L'); p(6,1,0,'T'); p(8,1,0,'T');
      [[3,3],[7,3],[11,3],[3,7],[7,7],[11,7]].forEach(([x,z])=>{ p(x,-1,z,'Q'); p(x,0,z,'E'); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>p(x+a,-1,z+b,'Q')); }); }},
  {id:'showcase',n:'유리 진열장',e:'🏆',sz:[3,3],f:p=>{ _box(p,0,-1,0,2,-1,2,'Q'); for(let x=0;x<3;x++) for(let z=0;z<3;z++){ const e=x!==1||z!==1; for(let y=0;y<3;y++) p(x,y,z,e?'G':' '); p(x,3,z,'G'); } p(1,0,1,'E'); p(1,0,0,' '); p(1,1,0,' '); }},
  {id:'base',n:'비밀 지하 기지',e:'🕳️',sz:[7,9],f:p=>{ for(let i=0;i<6;i++){ for(let x=2;x<5;x++){ p(x,-1-i,i,'F'); _box(p,x,-i,i,x,2-i,i,' '); } }
      _walls(p,0,-8,5,6,-5,11,'W'); _box(p,1,-8,6,5,-8,10,'F'); _box(p,1,-7,6,5,-5,10,' '); _box(p,2,-7,5,4,-6,5,' '); p(1,-7,10,'B'); p(5,-7,10,'K'); p(5,-7,6,'K'); p(3,-5,8,'T'); p(1,-7,7,'C'); }},
];
const HELPERS = [
  {id:'wall',n:'벽 쌓기',e:'🧱',sz:[5,1],f:p=>{ _box(p,0,0,0,4,2,0,'W'); }},
  {id:'floor',n:'바닥 깔기',e:'⬜',sz:[7,7],f:p=>{ _box(p,0,-1,0,6,-1,6,'F'); }},
  {id:'stairs',n:'계단',e:'🪜',sz:[3,6],f:p=>{ for(let i=0;i<6;i++){ _box(p,0,i-1,i,2,i-1,i,'F'); _box(p,0,i,i,2,i+2,i,' '); } }},
  {id:'flat',n:'땅 평평하게',e:'🚜',sz:[9,9],f:p=>{ for(let x=0;x<9;x++) for(let z=0;z<9;z++){ p(x,-1,z,'g'); _box(p,x,0,z,x,8,z,' '); } }},
  {id:'hole',n:'구멍 파기',e:'⛏️',sz:[3,3],f:p=>{ _box(p,0,-6,0,2,-1,2,' '); }},
  {id:'pillar',n:'기둥',e:'🏛️',sz:[1,1],f:p=>{ _box(p,0,0,0,0,5,0,'L'); p(0,6,0,'T'); }},
];

/* ---------- 추가 몬스터 (마인크래프트·드래곤퀘스트 느낌을 참고해 새로 만든 친구들) ----------
   mon(이름, 이모지, 희귀도, 체력, 움직임, 공격력, 빠르기, 너비, 높이, 설명, 모양, 덤) */
function mon(n,e,r,hp,ai,dmg,sp,w,h,desc,m,x){ return Object.assign({n,e,k:'monster',r,hp,w,h,sp,ai,dmg,snd:'groan',xp:Math.round(hp/3)+3,drop:[],desc,m},x||{}); }
const HUM=(skin,shirt,pants,o)=>Object.assign({m:'hum',skin,shirt,pants,arms:'fwd'},o||{});
Object.assign(MOBS,{
  // 초원 마을
  babyzombie:mon('꼬마 좀비','🧟',1,10,'melee',2,3.2,.2,1.1,'작지만 아주 빨라요! 도망가지 말고 맞서요.',HUM(0x6fa05a,0x2a8ae0,0x3a3a5a,{sc:.55}),{undead:1,night:1,drop:[['rotten',0,1]]}),
  bombskel:mon('폭탄 해골','💣',2,16,'ranged',3,2,.3,1.95,'폭탄을 던지는 해골! 펑 하기 전에 피해요.',HUM(0x2a2a2a,0x3a3a3a,0x3a3a3a,{bony:1,arms:'bow'}),{proj:'bomb',undead:1,night:1,snd:'bone',drop:[['powder',1,2],['bone',0,1]]}),
  bombbox:mon('폭탄 상자','📦',2,14,'bomber',6,2,.4,.8,'평범한 상자인 줄 알았는데… 치이익!',{m:'mimic',c:0xc8985a,c2:0xe02020},{night:1,snd:'fuse',drop:[['powder',1,2]]}),
  blueslime:mon('파란 젤리','💧',1,12,'slime',2,2,.5,1,'말랑말랑 통통. 큰 젤리는 둘로 나뉘어요.',{m:'sli',c:0x3a8aff},{night:1,snd:'slime',drop:[['slimeball',0,2]]}),
  nightcrow:mon('밤 까마귀','🐦‍⬛',1,6,'melee',1,3,.2,.5,'밤하늘을 날며 콕콕 쪼아요.',{m:'bird',c:0x1a1a22,wc:0x2a2a3a,s:[.26,.26,.4],lh:.12,lc:0x333333,hs:[.2,.2,.2],beak:0x444444},{fly:1,night:1,snd:'chirp',drop:[['feather',1,2]]}),
  scarecrow:mon('허수아비 괴물','🎃',2,18,'melee',2,1.6,.3,1.95,'밭을 지키다가 밤이 되면 걸어 다녀요.',HUM(0xd8b840,0x8a5a2a,0x5a7a3a,{arms:'down',ex:[['h',.56,.56,.56,0xe0861c,0,0,0],['h',.12,.1,.02,0x1a1a1a,.12,.06,.29],['h',.12,.1,.02,0x1a1a1a,-.12,.06,.29],['h',.7,.08,.7,0xd8b840,0,.3,0]]}),{night:1,drop:[['carrot',0,2]]}),
  witch:mon('늪 마녀','🧙‍♀️',2,18,'ranged',2,1.8,.3,2.3,'초록 물약을 던져요. 맞으면 느려져요.',HUM(0xa8c88a,0x5a2a7a,0x3a1a4a,{arms:'down',ex:[['h',.7,.08,.7,0x2a1a3a,0,.28,0],['h',.4,.4,.4,0x2a1a3a,0,.5,0],['h',.2,.3,.2,0x2a1a3a,0,.8,0],['h',.08,.16,.1,0x8aa86a,0,-.05,.3]]}),{proj:'potion',night:1,snd:'wail',drop:[['honey',0,1],['powder',0,1]]}),
  // 사막
  sandworm:mon('모래 지렁이','🪱',2,22,'melee',2,1.8,.45,.6,'모래 속에서 불쑥! 큰 입을 조심해요.',{m:'snake',c:0xd8b070,c2:0xb88a50,sc:1.8},{snd:'hiss',drop:[['meat',1,1]]}),
  cactusman:mon('선인장 괴물','🌵',1,18,'melee',2,1.4,.35,1.95,'가시가 뾰족뾰족! 낮에도 나와요.',HUM(0x3f8f3a,0x3f8f3a,0x2f7a2a,{arms:'down',ex:[['b',.6,.06,.06,0xeeeec8,0,.2,.14],['b',.6,.06,.06,0xeeeec8,0,-.1,.14],['h',.2,.2,.2,0xff6aa8,0,.35,0]]}),{drop:[['string',0,1]]}),
  sandslime:mon('모래 젤리','🟨',1,12,'slime',2,2,.5,1,'모래 색깔이라 숨바꼭질을 잘해요.',{m:'sli',c:0xe0c080},{night:1,snd:'slime',drop:[['slimeball',0,1]]}),
  jackal:mon('사막 들개','🐕',1,14,'melee',2,3,.3,.85,'무리 지어 다니는 들개예요.',{m:'quad',c:0xc8a060,s:[.34,.36,.7],lh:.34,lw:.12,hs:[.34,.32,.36],eye:0xffc020,ex:[['h',.1,.16,.06,0xc8a060,.12,.22,-.05],['h',.1,.16,.06,0xc8a060,-.12,.22,-.05]]},{snd:'growl',drop:[['bone',0,1],['meat',0,1]]}),
  scarab:mon('황금 풍뎅이','🪲',2,8,'melee',1,2.4,.2,.3,'반짝반짝 금빛 풍뎅이. 잡으면 금이 나와요!',{m:'bug',t:'beetle',c:0xf5c518,c2:0x8a6a10},{snd:'buzz',drop:[['gold',0,1,.5]]}),
  sandghost:mon('모래 유령','👻',2,14,'melee',2,2.2,.35,1,'모래바람과 함께 둥둥 나타나요.',{m:'ghost',c:0xe8d090},{fly:1,night:1,snd:'wail',drop:[['star',0,1,.2]]}),
  // 열대우림
  mantrap:mon('식인꽃','🌺',2,20,'melee',2,0,.4,1.4,'움직이지는 못하지만 가까이 가면 덥석!',{m:'plant',c:0xe0305a,c2:0x3a9a2a},{snd:'hiss',drop:[['honey',0,1]]}),
  gorilla:mon('성난 고릴라','🦍',2,30,'melee',3,2.4,.45,2.2,'가슴을 쿵쿵! 힘이 아주 세요.',HUM(0x3a3a3a,0x2a2a2a,0x2a2a2a,{arms:'down',sc:1.15}),{snd:'growl',drop:[['leather',1,2],['coconut',0,1]]}),
  jungleimp:mon('정글 도깨비','👺',1,12,'melee',2,2.8,.25,1,'나뭇잎 날개로 팔랑팔랑 날아요.',{m:'imp',c:0x4ab83a,c2:0x2a6a1a,wing:0x8ad85a},{fly:1,night:1,snd:'monkey',drop:[['emerald',0,1,.1]]}),
  dartfrog:mon('독침 개구리','🐸',2,8,'ranged',1,1.4,.2,.35,'알록달록 독개구리. 독침을 퉤!',{m:'quad',c:0x2a8aff,s:[.32,.2,.35],lh:.1,lw:.1,hs:[.34,.14,.2],hy:-.05,dark:1,ex:[['b',.33,.04,.1,0x1a1a1a,0,.11,0],['h',.1,.1,.1,0x2a8aff,.1,.1,0],['h',.1,.1,.1,0x2a8aff,-.1,.1,0]]},{proj:'spit',hop:1,snd:'ribbit',drop:[]}),
  vampbat:mon('흡혈 박쥐','🦇',1,8,'melee',1,3,.2,.4,'밤에 날아와 콕! 빨간 눈이 무서워요.',{m:'bat',c:0x7a1a2a},{fly:1,night:1,snd:'squeak',drop:[['leather',0,1]]}),
  treant:mon('걸어다니는 나무','🌳',3,40,'melee',3,1.2,.45,2.6,'오래된 나무가 깨어났어요! 아주 튼튼해요.',{m:'treant',c:0x6e4b2a,c2:0x3a9a2a},{snd:'brk_wood',drop:[['log',3,6],['apple',0,2]]}),
  // 눈 쌓인 숲
  icegolem:mon('얼음 골렘','🧊',2,34,'melee',3,1.3,.45,2,'얼음으로 만든 몸이 반짝반짝.',{m:'golem',c:0xa8d8f0,sc:.75},{snd:'brk_glass',drop:[['iron',0,1,.4],['diamond',0,1,.05]]}),
  frostbat:mon('얼음 박쥐','🦇',1,8,'melee',1,3,.2,.4,'차가운 바람을 타고 날아요.',{m:'bat',c:0x7ac8e8},{fly:1,night:1,snd:'squeak',drop:[]}),
  icewolf:mon('서리 늑대','🐺',2,18,'melee',2,3,.3,.85,'털에 서리가 맺힌 늑대.',{m:'quad',c:0xd8eef8,s:[.36,.38,.75],lh:.35,lw:.12,hs:[.38,.34,.36],eye:0x40c0ff,ex:[['h',.1,.14,.06,0xd8eef8,.12,.22,-.05],['h',.1,.14,.06,0xd8eef8,-.12,.22,-.05],['b',.12,.12,.4,0xd8eef8,0,.1,-.5]]},{snd:'howl',drop:[['bone',0,1]]}),
  snowslime:mon('눈 젤리','⚪',1,12,'slime',2,2,.5,1,'눈송이처럼 하얀 젤리.',{m:'sli',c:0xf4f8ff},{night:1,snd:'slime',drop:[['slimeball',0,1]]}),
  frostimp:mon('얼음 도깨비','👹',2,14,'ranged',2,2.4,.25,1,'눈덩이를 휙휙 던지는 장난꾸러기.',{m:'imp',c:0x8ad8f0,c2:0x2a6a8a,wing:0xd8f4ff},{proj:'snowball',fly:1,night:1,snd:'monkey',drop:[['star',0,1,.15]]}),
  iceknight:mon('얼음 기사','🛡️',3,34,'melee',3,1.8,.32,2,'얼음 갑옷을 입은 기사. 꽤 강해요!',HUM(0x8ab8d8,0xa8d8f0,0x6a98b8,{ex:[['h',.56,.3,.56,0xd8f0ff,0,.15,0],['h',.06,.3,.06,0x40c0ff,0,.4,0],['b',.56,.3,.3,0xd8f0ff,0,.15,0]]}),{night:1,snd:'bone',drop:[['iron',1,2],['diamond',0,1,.08]]}),
  // 북극
  icespider:mon('얼음 거미','🕷️',1,14,'melee',2,2.8,.55,.7,'눈 속을 소리 없이 기어 다녀요.',{m:'spi',c:0xd8eef8,eye:0x40c0ff},{climb:1,night:1,snd:'hiss',drop:[['string',0,2]]}),
  yetipup:mon('아기 예티','🐻‍❄️',1,16,'melee',2,2.2,.3,1.2,'예티의 아기. 장난이 심해요!',HUM(0x9ac8e8,0xf4f8ff,0xe8f0f8,{arms:'down',sc:.6}),{snd:'growl',drop:[['fish',0,1]]}),
  blizzard:mon('눈보라 유령','🌨️',2,16,'ranged',2,2.2,.35,1,'차가운 얼음 구슬을 쏴요.',{m:'ghost',c:0xc8e8ff},{proj:'frost',fly:1,night:1,snd:'wail',drop:[['star',0,1,.2]]}),
  icecrab:mon('얼음 집게','🦀',1,12,'melee',2,1.8,.3,.35,'얼음 집게로 꼭 집어요.',{m:'crab',c:0x7ac8e8},{snd:'squeak',drop:[['shell',0,1]]}),
  icicle:mon('고드름 괴물','🧊',2,14,'ranged',2,1,.3,1.2,'뾰족한 고드름을 날려요.',{m:'golem',c:0xd8f4ff,sc:.45},{proj:'iceball',night:1,snd:'brk_glass',drop:[]}),
  frosteye:mon('얼음 눈알','👁️',2,12,'ranged',2,2,.3,.6,'둥둥 떠서 노려봐요. 얼음 구슬 조심!',{m:'eye',c:0x2a8aff,c2:0xa8d8f0},{proj:'frost',fly:1,night:1,snd:'wail',drop:[['pearl',0,1,.3]]}),
  // 공룡 계곡
  compy:mon('꼬마 공룡 콤피','🦖',1,8,'melee',1,3.4,.2,.7,'작은 공룡이 떼로 와요! 하나씩 물리쳐요.',{m:'rap',c:0x7ab84a,c2:0xd8e8a0,sc:.45},{snd:'dino',drop:[['dmeat',0,1]]}),
  pachy:mon('박치기 공룡','🦕',2,26,'melee',3,2.6,.45,1.6,'단단한 머리로 쿵! 돌진해요.',{m:'rap',c:0x9a7a5a,c2:0xd8c8a0,sc:1,crest:0xc8b8a0},{snd:'dino',drop:[['dmeat',1,2],['scale',0,1]]}),
  spino:mon('스피노사우루스','🦖',3,48,'melee',4,2.4,.7,2.6,'등에 커다란 돛! 물가에 살아요.',{m:'rap',c:0x5a7a8a,c2:0xd8c8a0,sc:1.6,frill:0xc8502a},{snd:'dino',drop:[['dmeat',2,3],['scale',1,2]]}),
  fossilslime:mon('화석 젤리','🦴',1,12,'slime',2,2,.5,1,'공룡 뼈가 들어 있는 젤리.',{m:'sli',c:0xe8e0c8,inner:0xbfb090},{snd:'slime',drop:[['bone',0,2]]}),
  mosquito:mon('거대 모기','🦟',1,6,'melee',1,3,.2,.3,'애앵~ 커다란 모기! 잠자리채로 잡아요.',{m:'bug',t:'fly',c:0x3a3a2a,c2:0xd8e8f0},{fly:1,snd:'buzz',drop:[]}),
  caveman:mon('원시인 좀비','🧟',1,18,'melee',2,2,.3,1.95,'몽둥이를 든 옛날 좀비.',HUM(0xc89a6a,0xd8a040,0x8a5a2a,{ex:[['b',.52,.12,.28,0x3a2a1a,0,.2,0]]}),{undead:1,night:1,drop:[['bone',0,1],['dmeat',0,1]]}),
  // 바다 섬
  shark:mon('상어','🦈',2,20,'swim',2,2.4,.5,.6,'바닷속 사냥꾼! 물에 들어가면 조심해요.',{m:'fish',c:0x7a8a98,c2:0x5a6a78,s:[.45,.5,1.6],dolphin:1},{bite:1,k:'monster',snd:'splash',drop:[['fish',1,2]]}),
  zapjelly:mon('전기 해파리','🪼',2,10,'melee',1,1.2,.3,.9,'찌릿찌릿! 건드리면 따끔해요.',{m:'jelly',c:0xf0e040},{fly:1,snd:'zap',drop:[['slimeball',0,1]]}),
  giantcrab:mon('거대 꽃게','🦀',2,26,'melee',3,1.6,.6,.7,'바위만 한 꽃게! 집게가 엄청 커요.',{m:'crab',c:0xc82a1a,sc:2},{snd:'brk_stone',drop:[['shell',1,2],['fish',1,1]]}),
  seaserpent:mon('바다 뱀','🐍',2,20,'melee',2,2.2,.4,.5,'파도 사이로 스르륵.',{m:'snake',c:0x2a6ae8,c2:0x5ad8e8,sc:1.6},{swimOk:1,snd:'hiss',drop:[['pearl',0,1,.3]]}),
  pirparrot:mon('해적 앵무새','🦜',1,6,'melee',1,3,.16,.6,'"보물은 내 거야!" 하고 쪼아요.',{m:'bird',c:0xc82a2a,wc:0xf0d040,s:[.22,.3,.28],lh:.15,lc:0x555555,hs:[.18,.2,.18],beak:0x333333,ex:[['h',.24,.08,.24,0x1a1a1a,0,.13,0]]},{fly:1,snd:'chirp',drop:[['feather',1,1],['gold',0,1,.2]]}),
  ghostpirate:mon('유령 해적','👻',2,18,'melee',2,2.2,.35,1,'난파선을 떠도는 초록 유령.',{m:'ghost',c:0x7ae8b8},{fly:1,night:1,snd:'wail',drop:[['gold',0,1,.4],['emerald',0,1,.15]]}),
  // 버섯 섬
  sporeling:mon('포자 요정','🍄',1,12,'ranged',2,2,.25,1,'버섯 포자를 퐁퐁 쏴요.',{m:'imp',c:0xe04040,c2:0xf8f0e0,wing:0xf8d8e8},{proj:'spore',fly:1,night:1,snd:'slime',drop:[['mushstew',0,1,.3]]}),
  shroomknight:mon('버섯 기사','🍄',2,26,'melee',3,1.8,.35,1.4,'갈색 버섯 갓을 투구처럼 썼어요.',{m:'shroom',c:0x9a6a4a,c2:0xe8e0c8},{night:1,snd:'brk_soft',drop:[['mushstew',0,1,.5]]}),
  purpleslime:mon('보라 젤리','🟪',1,14,'slime',2,2,.5,1,'포도 맛이 날 것 같은 젤리.',{m:'sli',c:0xa04ae0},{night:1,snd:'slime',drop:[['slimeball',0,2]]}),
  poisonmoth:mon('독나방','🦋',1,6,'melee',1,2.4,.2,.3,'가루를 뿌리며 팔랑팔랑.',{m:'bug',t:'butterfly',c:0x8a3ac0,c2:0x2a1a3a},{fly:1,night:1,snd:'buzz',drop:[]}),
  fungalzombie:mon('버섯 좀비','🧟',1,20,'melee',2,2,.3,1.95,'머리에 버섯이 자란 좀비.',HUM(0x9a7aa8,0x5a4a6a,0x3a2a4a,{ex:[['h',.7,.2,.7,0xc81a1a,0,.32,0],['h',.1,.04,.1,0xffffff,.15,.43,.1],['h',.1,.04,.1,0xffffff,-.15,.43,-.12]]}),{undead:1,night:1,drop:[['rotten',0,1],['mushstew',0,1,.2]]}),
  truffle:mon('멧돼지 괴물','🐗',2,22,'melee',2,2.6,.38,.95,'콧김을 뿜으며 돌진해요!',{m:'quad',c:0x5a3a2a,s:[.62,.55,.9],lh:.32,lw:.2,hs:[.5,.48,.45],eye:0xff4020,ex:[['h',.28,.18,.06,0x8a5a4a,0,-.08,.25],['h',.04,.12,.04,0xf8f0e0,.12,-.08,.27],['h',.04,.12,.04,0xf8f0e0,-.12,-.08,.27]]},{snd:'oink',drop:[['pork',1,2],['leather',0,1]]}),
  // 높은 산과 동굴
  goblin:mon('고블린','👺',1,14,'melee',2,2.6,.25,1.1,'동굴에 사는 꾀 많은 고블린.',{m:'imp',c:0x6a9a3a,c2:0x4a3a2a},{snd:'monkey',drop:[['coal',0,1],['emerald',0,1,.15]]}),
  goblinarcher:mon('고블린 궁수','🏹',2,12,'ranged',2,2.2,.25,1.1,'멀리서 작은 화살을 쏴요.',{m:'imp',c:0x7aaa4a,c2:0x8a5a2a},{proj:'arrow',snd:'monkey',drop:[['arrow',1,3]]}),
  cavebat:mon('동굴 흡혈박쥐','🦇',1,8,'melee',1,3,.2,.4,'깜깜한 동굴 천장에서 휙!',{m:'bat',c:0x4a2a5a},{fly:1,snd:'squeak',drop:[]}),
  crystalgolem:mon('수정 골렘','💎',3,40,'melee',3,1.3,.5,2.2,'보석으로 된 골렘! 물리치면 다이아가 나올지도?',{m:'golem',c:0xb87ae8,sc:.85},{snd:'brk_glass',drop:[['diamond',0,1,.35],['emerald',0,2]]}),
  mimic:mon('보물상자 괴물','🧰',3,26,'melee',3,2,.4,.8,'보물상자인 줄 알고 열었는데… 앙!',{m:'mimic',c:0xa8783e,c2:0xf5c518},{hop:1,snd:'chest',drop:[['emerald',1,3],['gold',1,2],['diamond',0,1,.2]]}),
  goldslime:mon('황금 젤리','🟡',3,10,'slime',1,2.6,.45,.9,'아주 귀한 반짝 젤리! 금을 떨어뜨려요.',{m:'sli',c:0xf5c518,inner:0xfff080},{snd:'coin',drop:[['gold',1,3],['emerald',0,1]]}),
  // 벚꽃 마을
  ninetail:mon('구미호','🦊',3,30,'ranged',3,2.6,.3,.9,'꼬리가 아홉 개! 여우불을 쏴요.',{m:'quad',c:0xf8f4ff,s:[.34,.34,.65],lh:.28,lw:.1,hs:[.34,.3,.32],eye:0xff40a0,ex:[['b',.6,.14,.5,0xf8f4ff,0,.25,-.55],['b',.14,.5,.14,0xf8f4ff,.2,.4,-.55],['b',.14,.5,.14,0xf8f4ff,-.2,.4,-.55],['b',.14,.6,.14,0xffd8ee,0,.5,-.6],['h',.1,.16,.05,0xf8f4ff,.12,.22,-.05],['h',.1,.16,.05,0xf8f4ff,-.12,.22,-.05]]},{proj:'orb',night:1,snd:'squeak',drop:[['star',0,1,.4],['emerald',0,1,.3]]}),
  crowgoblin:mon('까마귀 도깨비','🐦‍⬛',2,16,'melee',2,2.8,.25,1.1,'까만 날개와 긴 코의 산 도깨비.',{m:'imp',c:0x2a2a3a,c2:0xc82a2a,wing:0x1a1a22},{fly:1,night:1,snd:'chirp',drop:[['feather',1,2]]}),
  lanternghost:mon('초롱 도깨비','🏮',2,12,'melee',2,2.2,.3,.6,'빨간 초롱불이 둥둥 떠다녀요.',{m:'ghost',c:0xff6a3a,flame:1},{fly:1,night:1,snd:'fire',drop:[['star',0,1,.25]]}),
  oni:mon('빨간 도깨비','👹',2,30,'melee',3,1.8,.35,2.2,'방망이를 휘두르는 힘센 도깨비!',HUM(0xd84a3a,0xf0d040,0x3a2a1a,{sc:1.1,ex:[['h',.08,.18,.08,0xf8f0d0,.15,.32,0],['h',.08,.18,.08,0xf8f0d0,-.15,.32,0],['b',.52,.2,.28,0x1a1a1a,0,-.25,0]]}),{night:1,snd:'growl',drop:[['gold',0,1,.4],['emerald',0,1,.25]]}),
  samurai:mon('해골 무사','⚔️',2,24,'melee',3,2.2,.3,1.95,'빨간 갑옷의 해골 무사.',HUM(0xe8e4d8,0xb82a2a,0x2a2a2a,{bony:1,ex:[['h',.56,.2,.56,0xb82a2a,0,.22,0],['h',.06,.25,.06,0xf5c518,0,.42,.2]]}),{undead:1,night:1,snd:'bone',drop:[['bone',0,2],['iron',0,1,.3]]}),
  petalslime:mon('벚꽃 젤리','🌸',1,12,'slime',2,2,.5,1,'벚꽃잎이 들어 있는 분홍 젤리.',{m:'sli',c:0xf8a8c8,inner:0xfff0f6},{night:1,snd:'slime',drop:[['slimeball',0,1],['honey',0,1,.3]]}),
  // 화산 지옥
  fireimp:mon('불꽃 도깨비','😈',1,14,'ranged',2,2.4,.25,1,'작은 불덩이를 휙휙 던져요.',{m:'imp',c:0xe0442a,c2:0x3a1a1a,wing:0xff8a2a},{proj:'fireball',fly:1,snd:'fire',drop:[['firegem',0,1,.3]]}),
  lavagolem:mon('용암 골렘','🌋',3,44,'melee',4,1.2,.5,2.2,'몸속에 용암이 부글부글!',{m:'golem',c:0x5a1a1a,sc:.85},{snd:'lava',drop:[['firegem',1,2]]}),
  firebat:mon('불박쥐','🦇',1,8,'melee',1,3,.2,.4,'불꽃 날개를 퍼덕여요.',{m:'bat',c:0xe0602a},{fly:1,snd:'squeak',drop:[]}),
  lavaworm:mon('용암 지렁이','🐛',2,22,'melee',2,1.8,.45,.6,'용암 속을 헤엄치는 지렁이.',{m:'snake',c:0x3a1a1a,c2:0xff7a1a,sc:1.7},{snd:'hiss',drop:[['firegem',0,1,.4]]}),
  ashzombie:mon('잿빛 좀비','🧟',1,20,'melee',2,2.2,.3,1.95,'재를 뒤집어쓴 화산 좀비.',HUM(0x7a7a7a,0x4a4a4a,0x2a2a2a),{drop:[['rotten',0,1],['coal',0,2]]}),
  smokeghost:mon('연기 유령','💨',2,14,'melee',2,2.4,.35,1,'연기처럼 사라졌다 나타나요.',{m:'ghost',c:0x9a9a9a},{fly:1,snd:'wail',drop:[['coal',0,1]]}),
  // 별빛 하늘섬
  stareye:mon('별 눈알','👁️',2,16,'ranged',2,2,.3,.6,'보라색 빛구슬을 쏘는 눈알.',{m:'eye',c:0xa040ff,c2:0x3a2a6a},{proj:'orb',fly:1,snd:'zap',drop:[['star',0,1,.5]]}),
  voidslime:mon('어둠 젤리','🟣',1,14,'slime',2,2,.5,1,'우주처럼 까만 젤리. 속에 별이 반짝.',{m:'sli',c:0x2a1a4a,inner:0xb080ff},{snd:'slime',drop:[['star',0,1,.3],['slimeball',0,1]]}),
  cloudimp:mon('번개 구름 요괴','🌩️',2,14,'ranged',2,2.4,.25,1,'번개 구슬을 찌릿!',{m:'imp',c:0xf0f4ff,c2:0xf0d040,wing:0xffffff},{proj:'orb',fly:1,snd:'zap',drop:[['star',0,1,.3]]}),
  starknight:mon('별빛 기사','🛡️',3,40,'melee',4,1.8,.32,2,'별빛 갑옷의 기사. 마지막 섬의 수호자.',HUM(0x3a2a5a,0x6a4ab8,0x3a2a6a,{bony:1,ex:[['h',.56,.3,.56,0x8a6ad8,0,.15,0],['h',.06,.3,.06,0xffe14a,0,.4,0],['b',.4,.3,.24,0x8a6ad8,0,.15,0]]}),{snd:'bone',drop:[['star',1,2],['diamond',0,1,.15]]}),
  voidbat:mon('어둠 박쥐','🦇',1,8,'melee',1,3,.2,.4,'별 사이를 날아다니는 박쥐.',{m:'bat',c:0x2a1a3a},{fly:1,snd:'squeak',drop:[]}),
  starsnake:mon('별무늬 뱀','🐍',2,18,'melee',2,2.2,.3,.4,'몸에 별 무늬가 반짝여요.',{m:'snake',c:0x3a2a6a,c2:0xffe14a,sc:1.3},{snd:'hiss',drop:[['star',0,1,.3]]}),
});
// 지도마다 새 몬스터 넣기
const ADD_MON={meadow:['babyzombie','bombskel','bombbox','blueslime','nightcrow','scarecrow','witch'],desert:['sandworm','cactusman','sandslime','jackal','scarab','sandghost'],jungle:['mantrap','gorilla','jungleimp','dartfrog','vampbat','treant'],
  snow:['icegolem','frostbat','icewolf','snowslime','frostimp','iceknight'],arctic:['icespider','yetipup','blizzard','icecrab','icicle','frosteye'],dino:['compy','pachy','spino','fossilslime','mosquito','caveman'],
  ocean:['zapjelly','giantcrab','seaserpent','pirparrot','ghostpirate'],mushroom:['sporeling','shroomknight','purpleslime','poisonmoth','fungalzombie','truffle'],mountain:['goblin','goblinarcher','cavebat','crystalgolem','mimic','goldslime'],
  cherry:['ninetail','crowgoblin','lanternghost','oni','samurai','petalslime'],volcano:['fireimp','lavagolem','firebat','lavaworm','ashzombie','smokeghost'],sky:['stareye','voidslime','cloudimp','starknight','voidbat','starsnake']};
for(const id in ADD_MON) ADD_MON[id].forEach(k=>{ const d=MOBS[k]; MAPS[id].monsters.push([k,d.r===3?1:(d.r===2?2:3)]); if(!d.night){ (MAPS[id].dayMon=MAPS[id].dayMon||[]).push(k); } });
MAPS.ocean.fish.push('shark');
// 낮에도 나오는 몬스터는 수를 줄여요
['cactusman','scarab','mantrap','gorilla','dartfrog','treant','icegolem','icewolf','yetipup','icecrab','compy','pachy','spino','fossilslime','mosquito','zapjelly','giantcrab','seaserpent','pirparrot','truffle','jackal','sandworm'].forEach(k=>{ const d=MOBS[k]; if(d) d.dayOK=1; });

/* ---------- 밸런스: 도윤이가 이길 수 있게 ---------- */
Object.values(MOBS).forEach(d=>{
  if(d.k==='monster'){ d.hp=Math.max(4,Math.round(d.hp*.65)); if(d.dmg) d.dmg=Math.max(1,Math.round(d.dmg*.6)); d.sp=Math.min(d.sp,3); }
  if(d.k==='boss'){ d.hp=Math.round(d.hp*.6); d.dmg=Math.max(2,Math.round(d.dmg*.6)); }
  if(d.ai==='neutral'&&d.dmg) d.dmg=Math.max(1,Math.round(d.dmg*.7));
});

const FURN_KEYS = ["SOFA", "CHAIR", "TABLE", "TV", "LAPTOP", "TABLET", "GAMEBOX", "FRIDGE", "LAMP", "PIANO", "CLOCK", "OVEN", "WASHER", "PLANT", "FAN", "BATH", "COMPUTER", "DESK", "WARDROBE", "TOYBOX", "AQUARIUM"];

/* ---------- 가구 ----------  [가로,높이,깊이,색,x,y,z,표시]  표시: g 빛남, s 화면, b 날개, d 세탁통, f 물고기, l 불빛, t 투명, w 물, c 꽃
   act: 가까이 가서 누르면 하는 일 */
const W_=0x9a6a3a, DK=0x2a2a2e;
const FURN = {
  sofa:{n:'소파',e:'🛋️',act:'sit',btn:'앉기',parts:[[1,.35,.8,0x3a6ab8,0,.2,0],[.9,.12,.6,0x5a8ad8,0,.42,.05],[1,.5,.2,0x3a6ab8,0,.6,-.32],[.15,.3,.8,0x2a5aa8,.43,.5,0],[.15,.3,.8,0x2a5aa8,-.43,.5,0],[.2,.14,.06,0xf0c040,.2,.6,-.2],[.2,.14,.06,0xe05a5a,-.2,.6,-.2]]},
  chair:{n:'의자',e:'🪑',act:'sit',btn:'앉기',parts:[[.06,.45,.06,W_,.2,.22,.2],[.06,.45,.06,W_,-.2,.22,.2],[.06,.45,.06,W_,.2,.22,-.2],[.06,.45,.06,W_,-.2,.22,-.2],[.5,.08,.5,W_,0,.47,0],[.5,.5,.06,W_,0,.75,-.22]]},
  table:{n:'식탁',e:'🍽️',act:'meal',btn:'밥 먹기',parts:[[1,.08,1,0xb98a52,0,.96,0],[.08,.92,.08,W_,.42,.46,.42],[.08,.92,.08,W_,-.42,.46,.42],[.08,.92,.08,W_,.42,.46,-.42],[.08,.92,.08,W_,-.42,.46,-.42],[.3,.02,.3,0xffffff,.2,1.01,.1],[.3,.02,.3,0xffffff,-.2,1.01,-.1]]},
  tv:{n:'텔레비전',e:'📺',act:'tv',btn:'켜기',parts:[[.4,.06,.25,DK,0,.03,0],[.08,.2,.08,DK,0,.15,0],[.95,.62,.08,0x111114,0,.56,0],[.86,.52,.02,0x1a2030,0,.56,.045,'s']]},
  laptop:{n:'노트북',e:'💻',act:'quests',btn:'할 일 보기',parts:[[.55,.04,.4,0xb8bcc8,0,.02,.05],[.5,.02,.25,0x3a3a44,0,.045,.08],[.55,.36,.03,0xb8bcc8,0,.22,-.16],[.5,.3,.01,0x5ab8ff,0,.22,-.14,'gs']]},
  tablet:{n:'태블릿',e:'📱',act:'bigmap',btn:'지도 보기',parts:[[.3,.04,.22,0x555560,0,.02,0],[.06,.14,.06,0x555560,0,.1,-.04],[.48,.34,.03,0x1a1a1e,0,.3,0],[.42,.28,.01,0x6ad8a8,0,.3,.02,'gs']]},
  gamebox:{n:'게임기',e:'🎮',act:'game',btn:'게임하기',parts:[[.55,.14,.38,0x2a2a3a,0,.07,0],[.06,.03,.02,0x40ff40,0,.1,.2,'g'],[.26,.06,.14,0xe02a2a,.17,.17,.24],[.26,.06,.14,0x2a6ae8,-.17,.17,.24],[.05,.05,.03,0xffffff,.2,.21,.24],[.05,.05,.03,0xffffff,-.14,.21,.24]]},
  fridge:{n:'냉장고',e:'🧊',act:'fridge',btn:'열어 보기',parts:[[.9,1,.8,0xeef2f6,0,.5,0],[.92,.02,.82,0x9aa8b8,0,.62,0],[.04,.2,.04,0x9aa8b8,.36,.82,.42],[.04,.28,.04,0x9aa8b8,.36,.38,.42],[.12,.12,.01,0xff5a5a,-.22,.78,.405],[.1,.1,.01,0x5ad85a,-.05,.7,.405]]},
  lamp:{n:'스탠드',e:'💡',act:'lamp',btn:'불 켜기',parts:[[.3,.05,.3,DK,0,.025,0],[.05,.6,.05,DK,0,.33,0],[.4,.25,.4,0xfff0c0,0,.74,0,'l']]},
  piano:{n:'피아노',e:'🎹',act:'piano',btn:'연주하기',parts:[[1,.75,.45,0x1a1a1a,0,.47,-.12],[.95,.05,.2,0xffffff,0,.62,.2],[.06,.04,.12,0x111111,-.3,.66,.16],[.06,.04,.12,0x111111,-.1,.66,.16],[.06,.04,.12,0x111111,.1,.66,.16],[.06,.04,.12,0x111111,.3,.66,.16],[.08,.6,.08,0x1a1a1a,.45,.3,.22],[.08,.6,.08,0x1a1a1a,-.45,.3,.22]]},
  clock:{n:'시계',e:'🕰️',act:'clock',btn:'시간 보기',parts:[[.5,.9,.3,0x8a5a2a,0,.45,-.2],[.4,.4,.02,0xfffff0,0,.65,-.04],[.06,.06,.01,DK,0,.65,-.025],[.06,.3,.02,0xd8a810,0,.25,-.04]]},
  oven:{n:'가스레인지',e:'🍳',act:'cook',btn:'요리하기',parts:[[.9,.9,.8,0xe8e8ec,0,.45,0],[.9,.04,.8,DK,0,.92,0],[.22,.02,.22,0x555555,.2,.95,.15],[.22,.02,.22,0x555555,-.2,.95,-.15],[.6,.35,.02,DK,0,.4,.41],[.08,.08,.04,DK,-.3,.78,.41],[.08,.08,.04,DK,.3,.78,.41]]},
  washer:{n:'세탁기',e:'🫧',act:'washer',btn:'빨래하기',parts:[[.9,.95,.8,0xf8f8fa,0,.47,0],[.56,.56,.02,0x9aa8b8,0,.45,.405],[.46,.46,.02,0x8ac8f0,0,.45,.415,'d'],[.25,.08,.02,0x5a8ad8,.25,.85,.405]]},
  plant:{n:'화분',e:'🪴',act:'plant',btn:'물 주기',parts:[[.36,.3,.36,0xc8602a,0,.15,0],[.3,.04,.3,0x5a3a1a,0,.31,0],[.06,.4,.06,0x3a8a2a,0,.5,0],[.3,.12,.12,0x4ab83a,.12,.55,0],[.12,.12,.3,0x4ab83a,0,.65,.1],[.3,.12,.12,0x4ab83a,-.1,.75,0],[.2,.2,.2,0xff6aa8,0,.9,0,'c']]},
  fan:{n:'선풍기',e:'🌀',act:'fan',btn:'켜기',parts:[[.35,.05,.35,0xf0f0f0,0,.025,0],[.05,.6,.05,0xf0f0f0,0,.33,0],[.18,.18,.18,0xf0f0f0,0,.68,0],[.5,.06,.02,0x8ac8f0,0,.68,.11,'b'],[.06,.5,.02,0x8ac8f0,0,.68,.11,'b']]},
  bath:{n:'욕조',e:'🛁',act:'bath',btn:'목욕하기',parts:[[.95,.5,.85,0xffffff,0,.25,0],[.8,.04,.7,0x6ac8ff,0,.46,0,'w'],[.08,.25,.08,0xc8c8d0,0,.6,-.38],[.08,.06,.2,0xc8c8d0,0,.72,-.3]]},
  computer:{n:'컴퓨터 책상',e:'🖥️',act:'dex',btn:'도감 보기',parts:[[1,.06,.7,0xb98a52,0,.72,0],[.06,.7,.06,W_,.45,.35,.3],[.06,.7,.06,W_,-.45,.35,.3],[.06,.7,.06,W_,.45,.35,-.3],[.06,.7,.06,W_,-.45,.35,-.3],[.55,.38,.04,0x1a1a1e,0,.98,-.2],[.5,.32,.01,0xffd860,0,.98,-.175,'gs'],[.45,.03,.15,0x3a3a44,0,.77,.12]]},
  desk:{n:'책상',e:'📝',act:'craft',btn:'만들기 책상',parts:[[1,.06,.65,0xd8b080,0,.72,0],[.35,.7,.6,0xb98a52,.32,.35,0],[.06,.7,.06,W_,-.45,.35,.28],[.06,.7,.06,W_,-.45,.35,-.28],[.25,.04,.18,0xffffff,-.2,.76,.05],[.04,.04,.2,0xf0c040,-.05,.77,0]]},
  wardrobe:{n:'옷장',e:'👕',act:'clothes',btn:'옷 갈아입기',parts:[[.95,1,.6,0x8a5a2a,0,.5,0],[.01,.9,.01,0x5a3a1a,0,.5,.305],[.04,.14,.04,0xf5c518,.06,.55,.31],[.04,.14,.04,0xf5c518,-.06,.55,.31]]},
  toybox:{n:'장난감 상자',e:'🧸',act:'toy',btn:'장난감 꺼내기',parts:[[.8,.45,.55,0xf0c030,0,.225,0],[.82,.08,.57,0xe05a5a,0,.42,0],[.2,.2,.2,0xe02a2a,-.2,.56,0],[.18,.18,.18,0x2a8ae0,.15,.55,.05],[.12,.25,.12,0x8a5a2a,.05,.6,-.1]]},
  aquarium:{n:'어항',e:'🐠',act:'fish',btn:'먹이 주기',parts:[[.95,.4,.55,0xb98a52,0,.2,0],[.95,.5,.55,0x9ad8ff,0,.65,0,'t'],[.12,.08,.04,0xff8a1a,-.2,.65,0,'f'],[.1,.07,.04,0xffe040,.15,.55,.05,'f'],[.8,.04,.4,0xe8d090,0,.42,0]]},
};

/* ---------- 우리 동네 건물·문화유산 ---------- */
const TOWN = [
  {id:'furnhouse',cat:'house',n:'가구 있는 집',e:'🏠',sign:'🏠 우리 집',sz:[9,9],frot:{'4':2},f:p=>{ _box(p,0,-1,0,8,-1,8,'F'); _walls(p,0,0,0,8,3,8,'W'); [[0,0],[8,0],[0,8],[8,8]].forEach(([x,z])=>_box(p,x,0,z,x,3,z,'L'));
      p(4,0,0,'D'); p(4,1,0,'D'); [2,6].forEach(x=>p(x,1,0,'G')); [3,5].forEach(z=>{ p(0,1,z,'G'); p(8,1,z,'G'); }); p(4,2,8,'G');
      p(3,0,6,'1'); p(4,0,6,'1'); p(5,0,6,'1'); p(4,0,3,'4'); p(1,0,7,'B'); p(7,0,7,'$'); p(7,0,1,'5'); p(7,0,3,'@'); p(1,0,3,'3'); p(1,0,2,'2'); p(1,0,4,'2'); p(1,0,1,'9'); p(7,0,5,'0'); p(1,0,5,'e'); p(4,3,4,'T'); _roof(p,-1,4,-1,9,9,'R'); }},
  {id:'apt',cat:'town',n:'아파트',e:'🏢',sign:'🏢 101동',sz:[7,7],f:p=>{ _box(p,0,-1,0,6,-1,6,'m'); for(let y=0;y<18;y++) for(let x=0;x<7;x++) for(let z=0;z<7;z++){ const e=x===0||x===6||z===0||z===6; if(!e){ p(x,y,z,' '); continue; }
        const win=(y%3===1)&&((x===2||x===4)&&(z===0||z===6)||(z===2||z===4)&&(x===0||x===6)); p(x,y,z,win?'G':((y%3===2)?'m':'h')); }
      p(3,0,0,'D'); p(3,1,0,'D'); const ring=[[1,1],[2,1],[3,1],[4,1],[5,1],[5,2],[5,3],[5,4],[5,5],[4,5],[3,5],[2,5],[1,5],[1,4],[1,3],[1,2]]; for(let y=0;y<17;y++){ const [x,z]=ring[(y+2)%16]; p(x,y,z,'m'); }
      _box(p,0,18,0,6,18,6,'m'); const [hx,hz]=ring[(17+2)%16]; p(hx,18,hz,' '); _box(p,4,19,4,5,20,5,'c'); p(3,10,3,'T'); p(3,4,3,'T'); }},
  {id:'mart',cat:'town',n:'편의점',e:'🏪',sign:'🏪 편의점',sz:[9,7],f:p=>{ _box(p,0,-1,0,8,-1,6,'m'); _walls(p,0,0,0,8,3,6,'h'); for(let x=1;x<8;x++) for(let y=0;y<3;y++) p(x,y,0,'G'); p(4,0,0,'D'); p(4,1,0,'D');
      for(let x=0;x<9;x++){ p(x,3,0,x%3===0?'b':(x%3===1?'g':'o')); } _box(p,0,4,0,8,4,6,'m'); [2,6].forEach(x=>p(x,4,3,'X'));
      for(let x=1;x<8;x++) p(x,0,5,'5'); [1,2,6,7].forEach(x=>{ p(x,0,3,'e'); }); p(7,0,1,'6'); p(1,0,1,'8'); }},
  {id:'daiso',cat:'town',n:'다이소',e:'🛒',sign:'🛒 다이소',sz:[11,7],f:p=>{ _box(p,0,-1,0,10,-1,6,'m'); _walls(p,0,0,0,10,3,6,'h'); for(let x=1;x<10;x++) for(let y=0;y<2;y++) p(x,y,0,'G'); p(5,0,0,'D'); p(5,1,0,'D');
      for(let x=0;x<11;x++){ p(x,2,0,'r'); p(x,3,0,'r'); } _box(p,0,4,0,10,4,6,'m'); [2,5,8].forEach(x=>p(x,4,3,'X'));
      [2,5,8].forEach(x=>{ for(let z=2;z<5;z++){ p(x,0,z,'e'); p(x,1,z,'e'); } }); for(let x=1;x<10;x++) if(x%3) p(x,0,5,'K'); p(9,0,1,'8'); p(1,0,1,')'); p(1,0,3,'0'); }},
  {id:'tkd',cat:'town',n:'태권도장',e:'🥋',sign:'🥋 태권도장',sz:[11,9],f:p=>{ for(let x=0;x<11;x++) for(let z=0;z<9;z++) p(x,-1,z,(x+z)%2?'r':'b'); _walls(p,0,0,0,10,4,8,'h'); [2,4,6,8].forEach(x=>{ p(x,2,0,'G'); p(x,2,8,'G'); }); p(5,0,0,'D'); p(5,1,0,'D');
      for(let x=0;x<11;x++) p(x,4,0,'r'); _box(p,0,5,0,10,5,8,'b'); for(let x=1;x<10;x++) p(x,1,7,'G'); p(2,0,7,'f'); p(2,1,7,'f'); p(2,2,7,'r'); p(8,0,7,'K'); p(8,1,7,'y'); [3,7].forEach(x=>p(x,5,4,'X')); }},
  {id:'kinder',cat:'town',n:'유치원',e:'🌈',sign:'🌈 해님 유치원',sz:[11,9],f:p=>{ for(let x=0;x<11;x++) for(let z=0;z<9;z++) p(x,-1,z,'c'); for(let y=0;y<4;y++) for(let x=0;x<11;x++) for(let z=0;z<9;z++){ const e=x===0||x===10||z===0||z===8; p(x,y,z,e?['y','o','g','b'][y]:' '); }
      [2,4,6,8].forEach(x=>{ p(x,1,0,'G'); p(x,2,0,'G'); }); p(5,0,0,'D'); p(5,1,0,'D'); [2,6].forEach(z=>{ p(0,1,z,'G'); p(10,1,z,'G'); });
      _roof(p,-1,4,-1,11,9,'r'); p(2,0,6,'8'); p(3,0,6,'8'); p(8,0,6,'%'); p(5,0,4,'3'); p(4,0,4,'2'); p(6,0,4,'2'); p(5,0,5,'2'); p(5,0,3,'2'); p(9,0,2,'0'); p(1,0,2,'4'); p(5,3,4,'T'); }},
  {id:'police',cat:'town',n:'경찰서',e:'🚓',sign:'🚓 경찰서',sz:[11,9],f:p=>{ _box(p,0,-1,0,10,-1,8,'m'); _walls(p,0,0,0,10,4,8,'h'); for(let x=0;x<11;x++) p(x,3,0,'b'); [2,8].forEach(x=>{ p(x,1,0,'G'); p(x,1,8,'G'); }); [4,5,6].forEach(x=>{ p(x,0,0,x===5?'D':'G'); p(x,1,0,x===5?'D':'G'); });
      _box(p,0,5,0,10,5,8,'m'); p(1,6,1,'r'); p(2,6,1,'b'); p(9,6,1,'b'); p(8,6,1,'r'); p(5,6,4,'X');
      [[2,3],[2,6],[8,3],[8,6]].forEach(([x,z])=>{ p(x,0,z,'6'); p(x,0,z+1,'2'); }); p(5,0,7,'$'); p(9,0,7,')'); p(1,0,7,'0'); }},
  {id:'fire',cat:'town',n:'소방서',e:'🚒',sign:'🚒 소방서',sz:[11,11],f:p=>{ _box(p,0,-1,0,10,-1,10,'m'); _walls(p,0,0,0,10,5,10,'+'); for(let x=0;x<11;x++) p(x,4,0,'h'); for(const x0 of [1,6]) for(let x=x0;x<x0+4;x++) for(let y=0;y<4;y++) p(x,y,0,' ');
      _box(p,0,6,0,10,6,10,'m'); for(let y=6;y<10;y++){ p(8,y,8,'+'); p(10,y,8,'+'); p(8,y,10,'+'); p(10,y,10,'+'); p(9,y,10,'+'); p(10,y,9,'+'); } _box(p,8,10,8,10,10,10,'m');
      // 소방차
      for(let z=2;z<7;z++) for(let x=2;x<5;x++){ p(x,0,z,(z===2&&x>=2)?'G':'Z'); if(z>2) p(x,1,z,'Z'); } p(2,0,2,'Z'); p(4,0,2,'Z'); for(let z=3;z<7;z++) p(3,2,z,'i'); p(2,1,2,'X'); p(4,1,2,'X');
      p(8,0,7,'$'); p(7,0,7,'2'); p(9,0,2,'7'); p(9,0,3,'2'); }},
  {id:'park',cat:'town',n:'놀이터',e:'🛝',sign:'🛝 놀이터',sz:[13,11],f:p=>{ for(let x=0;x<13;x++) for(let z=0;z<11;z++){ p(x,-1,z,'d'); for(let y=0;y<5;y++) p(x,y,z,' '); const e=x===0||x===12||z===0||z===10; if(e&&!(x>=5&&x<=7&&z===0)) p(x,0,z,'f'); }
      // 미끄럼틀
      [[2,2],[3,2],[2,3],[3,3]].forEach(([x,z])=>{ p(x,0,z,'i'); p(x,1,z,'i'); p(x,2,z,'V'); }); p(2,0,5,'Y'); p(2,1,4,'Y'); p(4,1,2,'Y'); p(4,1,3,'Y'); p(5,0,2,'Y'); p(5,0,3,'Y'); [[1,2],[1,3],[2,1],[3,1]].forEach(([x,z])=>p(x,3,z,'f'));
      // 그네
      for(let y=0;y<4;y++){ p(8,y,2,'i'); p(11,y,2,'i'); } for(let x=8;x<12;x++) p(x,4,2,'i'); p(9,1,2,'Z'); p(10,1,2,'V'); p(9,2,2,'f'); p(10,2,2,'f'); p(9,3,2,'f'); p(10,3,2,'f');
      // 시소
      p(4,0,7,'i'); for(let x=2;x<7;x++) p(x,1,7,'Y'); p(2,2,7,'Z'); p(6,2,7,'V');
      // 모래놀이터
      for(let x=8;x<12;x++) for(let z=6;z<10;z++){ const e=x===8||x===11||z===6||z===9; p(x,0,z,e?'q':' '); } p(9,0,7,'d'); p(10,0,8,'d');
      p(6,0,9,'1'); p(1,0,9,'0'); }},
  {id:'eiffel',cat:'heritage',n:'에펠탑',e:'🗼',sign:'🗼 에펠탑',sz:[15,15],f:p=>{ const c=7; for(let x=0;x<15;x++) for(let z=0;z<15;z++) p(x,-1,z,'Q');
      for(let y=0;y<27;y++){ const hw=Math.max(0,Math.round(7*Math.pow(1-y/27,1.5))); for(let x=c-hw;x<=c+hw;x++) for(let z=c-hw;z<=c+hw;z++){ const dx=Math.abs(x-c),dz=Math.abs(z-c),edge=dx===hw||dz===hw;
          if(y<7){ if(dx>=hw-1&&dz>=hw-1) p(x,y,z,'i'); } else if(y===7||y===14){ if(dx>=hw-1||dz>=hw-1) p(x,y,z,'i'); } else if(edge&&((x+z+y)%2===0||(dx===hw&&dz===hw))) p(x,y,z,'i'); } }
      for(let x=c-4;x<=c+4;x++){ p(x,5,c-6,'i'); p(x,5,c+6,'i'); p(c-6,5,x,'i'); p(c+6,5,x,'i'); } p(c,27,c,'i'); p(c,28,c,'X'); p(c,15,c,'T'); p(c,8,c,'T'); }},
  {id:'palace',cat:'heritage',n:'경복궁',e:'🏯',sign:'🏯 경복궁 근정전',sz:[15,11],f:p=>{ _box(p,0,-1,0,14,-1,10,'Q'); _box(p,1,0,1,13,0,9,'Q'); for(let x=6;x<9;x++) p(x,0,0,'Q');
      for(let x=2;x<=12;x++) for(let z=2;z<=8;z++) for(let y=1;y<6;y++) p(x,y,z,' ');
      for(const x of [2,4,6,8,10,12]) for(const z of [2,8]) for(let y=1;y<5;y++) p(x,y,z,'r'); for(const z of [4,6]) for(const x of [2,12]) for(let y=1;y<5;y++) p(x,y,z,'r');
      for(let x=3;x<12;x++) if(x%2) for(let y=1;y<4;y++) p(x,y,8,'q'); for(let z=3;z<8;z++) if(z!==4&&z!==6) for(let y=1;y<4;y++){ p(2,y,z,'q'); p(12,y,z,'q'); }
      for(let x=2;x<=12;x++){ p(x,5,2,x%2?'g':'r'); p(x,5,8,x%2?'g':'r'); } for(let z=2;z<=8;z++){ p(2,5,z,z%2?'g':'r'); p(12,5,z,z%2?'g':'r'); }
      for(let x=0;x<=14;x++) for(let z=0;z<=10;z++) p(x,6,z,'j'); [[0,0],[14,0],[0,10],[14,10]].forEach(([x,z])=>p(x,7,z,'j'));
      for(let x=4;x<=10;x++) for(let z=4;z<=6;z++) p(x,7,z,(x===4||x===10||z===4||z===6)?((x+z)%2?'g':'r'):' ');
      for(let x=2;x<=12;x++) for(let z=2;z<=8;z++) p(x,8,z,'j'); [[2,2],[12,2],[2,8],[12,8]].forEach(([x,z])=>p(x,9,z,'j')); _roof(p,4,9,4,10,6,'j');
      p(7,1,7,'y'); p(7,2,7,'y'); p(6,1,7,'r'); p(8,1,7,'r'); p(7,4,5,'T'); }},
  {id:'gate',cat:'heritage',n:'숭례문',e:'⛩️',sign:'⛩️ 숭례문',sz:[13,5],f:p=>{ _box(p,0,-1,0,12,3,4,'u'); _box(p,5,0,0,7,2,4,' '); p(6,3,0,'u');
      _box(p,0,4,0,12,4,4,'q'); for(const x of [1,4,8,11]) for(const z of [0,4]) for(let y=5;y<7;y++) p(x,y,z,'r'); for(let x=1;x<=11;x++){ p(x,7,0,x%2?'g':'r'); p(x,7,4,x%2?'g':'r'); }
      for(let x=-1;x<=13;x++) for(let z=-1;z<=5;z++) p(x,8,z,'j'); [[-1,-1],[13,-1],[-1,5],[13,5]].forEach(([x,z])=>p(x,9,z,'j')); _roof(p,1,9,1,11,3,'j'); }},
  {id:'cheom',cat:'heritage',n:'첨성대',e:'🏺',sign:'🏺 첨성대',sz:[7,7],f:p=>{ _box(p,0,-1,0,6,-1,6,'Q'); _box(p,0,0,0,6,0,6,'x');
      for(let y=1;y<11;y++){ const r=3.1-y*.1; for(let x=0;x<7;x++) for(let z=0;z<7;z++){ const d=Math.hypot(x-3,z-3); if(d<=r&&d>r-1.1) p(x,y,z,'x'); else if(d<=r-1.1) p(x,y,z,' '); } }
      p(3,5,0,' '); p(3,6,0,' '); p(3,5,1,' '); p(3,6,1,' '); for(let y=11;y<13;y++) for(let x=1;x<6;x++) for(let z=1;z<6;z++) if(x===1||x===5||z===1||z===5) p(x,y,z,'x'); }},
  {id:'ntower',cat:'heritage',n:'남산타워',e:'📡',sign:'📡 남산타워',sz:[7,7],f:p=>{ _box(p,0,-1,0,6,-1,6,'m'); _box(p,2,0,2,4,13,4,'m'); p(3,0,2,'D'); p(3,1,2,'D');
      _box(p,0,13,0,6,13,6,'m'); for(let y=14;y<17;y++) for(let x=0;x<7;x++) for(let z=0;z<7;z++){ const e=x===0||x===6||z===0||z===6; p(x,y,z,e?'G':' '); } _box(p,0,17,0,6,17,6,'m');
      for(let y=18;y<25;y++) p(3,y,3,'i'); p(3,25,3,'X'); p(3,14,3,'T'); }},
];
BLUEPRINTS.push(...TOWN);

/* ---------- 날아다니는 몬스터 정리: 작은 벌레·박쥐·새 몬스터는 없애고, 나머지 날아다니는 몬스터는 먼저 때리지 않아요 ---------- */
const NO_FLY=['nightcrow','vampbat','frostbat','mosquito','pirparrot','poisonmoth','cavebat','firebat','voidbat'];
NO_FLY.forEach(k=>{ if(MOBS[k]) MOBS[k].nodex=1; });
Object.values(MAPS).forEach(M=>{ if(M.monsters) M.monsters=M.monsters.filter(x=>!NO_FLY.includes(x[0])); if(M.dayMon) M.dayMon=M.dayMon.filter(k=>!NO_FLY.includes(k)); });
// 모든 몬스터는 먼저 공격하지 않아요 (도윤이가 먼저 때리면 싸워요). 보스와 보스 부하는 그대로
Object.values(MOBS).forEach(d=>{ if(d.k==='monster') d.calm=1; });
// 보스는 날지 않고 땅에서 싸워요 (하늘로 내리꽂기 대신 돌진)
Object.values(MOBS).forEach(d=>{ if(d.k==='boss'&&d.fly){ d.fly=0; d.atk=d.atk.map(a=>a==='dive'?'charge':a==='summon:ghost'?'summon:ninjaskel':a); } });
