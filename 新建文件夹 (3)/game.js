const CARD_LIBRARY = {
  strike: {
    id: "strike",
    name: "开拓击",
    cost: 1,
    text: "造成 6 点伤害。",
    rarity: "common",
    owner: "trailblazer",
    starter: true,
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 6);
    },
  },
  guard: {
    id: "guard",
    name: "列车格挡",
    cost: 1,
    text: "获得 6 点护盾。",
    rarity: "common",
    owner: "trailblazer",
    starter: true,
    play: () => {
      gainPlayerBlock(6, "你获得了 6 点护盾。");
    },
  },
  trailblaze: {
    id: "trailblaze",
    name: "开拓意志",
    cost: 1,
    text: "造成 4 点伤害，抽 1 张牌。",
    rarity: "common",
    owner: "trailblazer",
    starter: true,
    play: ({ state, battle }) => {
      dealDamageToEnemy(battle, 4);
      drawCards(state, 1);
    },
  },
  hunt_arrow: {
    id: "hunt_arrow",
    name: "巡猎箭矢",
    cost: 1,
    text: "造成 9 点伤害。",
    rarity: "common",
    owner: "danheng",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 9);
    },
  },
  shield_up: {
    id: "shield_up",
    name: "三月守护",
    cost: 1,
    text: "获得 8 点护盾，抽 1 张牌。",
    rarity: "common",
    owner: "march7",
    play: ({ state }) => {
      gainPlayerBlock(8, "护盾 +8。");
      drawCards(state, 1);
    },
  },
  charge_lance: {
    id: "charge_lance",
    name: "突进之枪",
    cost: 2,
    text: "造成 14 点伤害。",
    rarity: "common",
    owner: "trailblazer",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 14);
    },
  },
  break_mark: {
    id: "break_mark",
    name: "弱点击破",
    cost: 1,
    text: "造成 5 点伤害并施加破绽（下次受伤 +4）。",
    rarity: "rare",
    owner: "trailblazer",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 5);
      battle.enemy.exposed += 4;
      addLog("敌方暴露弱点，下一次受击额外 +4。");
    },
  },
  astral_burst: {
    id: "astral_burst",
    name: "星穹爆裂",
    cost: 2,
    text: "造成 10 点伤害，获得 6 点护盾。",
    rarity: "rare",
    owner: "trailblazer",
    play: ({ state, battle }) => {
      dealDamageToEnemy(battle, 10);
      gainPlayerBlock(6, "护盾 +6。");
    },
  },
  heal_prayer: {
    id: "heal_prayer",
    name: "祝祷",
    cost: 1,
    text: "恢复 6 点生命并获得 4 点护盾。",
    rarity: "rare",
    owner: "sunday",
    play: ({ state }) => {
      const before = state.player.hp;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 6);
      gainPlayerBlock(4, `恢复 ${state.player.hp - before} 点生命，并获得 4 点护盾。`);
    },
  },
  march_frost: {
    id: "march_frost",
    name: "六相冰棱",
    cost: 1,
    text: "造成 4 点伤害并获得 7 点护盾。",
    rarity: "common",
    owner: "march7",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 4);
      gainPlayerBlock(7, "冰盾成形，护盾 +7。");
    },
  },
  march_barrier: {
    id: "march_barrier",
    name: "少女守护",
    cost: 1,
    text: "获得 11 点护盾。",
    rarity: "common",
    owner: "march7",
    play: () => {
      gainPlayerBlock(11, "护盾 +11。");
    },
  },
  march_counter: {
    id: "march_counter",
    name: "反击预备",
    cost: 2,
    text: "获得 14 点护盾并抽 1 张牌。",
    rarity: "epic",
    owner: "march7",
    play: ({ state }) => {
      gainPlayerBlock(14, "重装护盾 +14。");
      drawCards(state, 1);
    },
  },
  danheng_pierce: {
    id: "danheng_pierce",
    name: "洞天穿刺",
    cost: 1,
    text: "造成 10 点伤害。",
    rarity: "common",
    owner: "danheng",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 10);
    },
  },
  danheng_lancerush: {
    id: "danheng_lancerush",
    name: "疾枪突进",
    cost: 2,
    text: "造成 17 点伤害。",
    rarity: "epic",
    owner: "danheng",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 17);
    },
  },
  danheng_windedge: {
    id: "danheng_windedge",
    name: "风痕",
    cost: 1,
    text: "造成 7 点伤害并抽 1 张牌。",
    rarity: "common",
    owner: "danheng",
    play: ({ state, battle }) => {
      dealDamageToEnemy(battle, 7);
      drawCards(state, 1);
    },
  },
  sunday_chorale: {
    id: "sunday_chorale",
    name: "和声咏叹",
    cost: 1,
    text: "获得 1 点能量并抽 1 张牌。",
    rarity: "common",
    owner: "sunday",
    play: ({ state }) => {
      state.player.energy = Math.min(state.player.maxEnergy, state.player.energy + 1);
      drawCards(state, 1);
      addLog("能量回复 1，抽 1。");
    },
  },
  sunday_sermon: {
    id: "sunday_sermon",
    name: "圣序布道",
    cost: 2,
    text: "造成 8 点伤害并获得 8 点护盾。",
    rarity: "common",
    owner: "sunday",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 8);
      gainPlayerBlock(8, "圣序护盾 +8。");
    },
  },
  sunday_judgment: {
    id: "sunday_judgment",
    name: "审判时刻",
    cost: 2,
    text: "造成 12 点伤害，恢复 4 点生命。",
    rarity: "legendary",
    owner: "sunday",
    play: ({ state, battle }) => {
      dealDamageToEnemy(battle, 12);
      const before = state.player.hp;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 4);
      addLog(`神圣回响：恢复 ${state.player.hp - before} 生命。`);
    },
  },
  loop_focus: {
    id: "loop_focus",
    name: "回路专注",
    cost: 1,
    text: "抽 2 张牌并获得 1 点能量。",
    rarity: "rare",
    owner: "trailblazer",
    cardType: "skill",
    play: ({ state }) => {
      drawCards(state, 2);
      state.player.energy = Math.min(state.player.maxEnergy, state.player.energy + 1);
      addLog("回路专注：抽 2，能量 +1。");
    },
  },
  prune_protocol: {
    id: "prune_protocol",
    name: "牌库修剪",
    cost: 1,
    text: "永久移除 1 张基础牌并抽 2 张牌。",
    rarity: "epic",
    owner: "trailblazer",
    cardType: "skill",
    play: ({ state }) => {
      const removed = removeOneFromDeck("strike") || removeOneFromDeck("guard");
      if (removed) {
        addLog(`已移除基础牌【${removed}】。`);
      } else {
        addLog("没有可移除的基础牌。");
      }
      drawCards(state, 2);
    },
  },
  frozen_memory: {
    id: "frozen_memory",
    name: "冰封记忆",
    cost: 1,
    text: "获得 10 点护盾并保留该牌。",
    rarity: "rare",
    owner: "march7",
    cardType: "skill",
    retain: true,
    play: () => {
      gainPlayerBlock(10, "冰封记忆：护盾 +10。");
    },
  },
  skybreak_cycle: {
    id: "skybreak_cycle",
    name: "破空循环",
    cost: 1,
    text: "造成 8 点伤害，抽 1 张牌，若击败敌人则获得 1 点能量。",
    rarity: "epic",
    owner: "danheng",
    cardType: "attack",
    play: ({ state, battle }) => {
      const before = battle.enemy.hp;
      dealDamageToEnemy(battle, 8);
      drawCards(state, 1);
      if (before > 0 && battle.enemy.hp <= 0) {
        state.player.energy = Math.min(state.player.maxEnergy, state.player.energy + 1);
        addLog("破空循环触发：能量 +1。");
      }
    },
  },
  choir_engine: {
    id: "choir_engine",
    name: "圣咏引擎",
    cost: 2,
    text: "抽 3 张牌并恢复 1 点能量。",
    rarity: "legendary",
    owner: "sunday",
    cardType: "skill",
    play: ({ state }) => {
      drawCards(state, 3);
      state.player.energy = Math.min(state.player.maxEnergy, state.player.energy + 1);
      addLog("圣咏引擎启动：抽 3，能量 +1。");
    },
  },
  tb_cycle_core: {
    id: "tb_cycle_core",
    name: "开拓循环核",
    cost: 1,
    text: "能力：每回合开始时获得 1 能量并抽 1。",
    rarity: "epic",
    owner: "trailblazer",
    cardType: "power",
    play: () => {
      addPlayerPower("tb_cycle_core", 1);
    },
  },
  march_ice_domain: {
    id: "march_ice_domain",
    name: "冰域驻防",
    cost: 1,
    text: "能力：每回合开始时获得 5 点护盾。",
    rarity: "rare",
    owner: "march7",
    cardType: "power",
    play: () => {
      addPlayerPower("march_ice_domain", 1);
    },
  },
  danheng_hunt_posture: {
    id: "danheng_hunt_posture",
    name: "巡猎姿态",
    cost: 1,
    text: "能力：你的攻击牌额外造成 3 点伤害。",
    rarity: "epic",
    owner: "danheng",
    cardType: "power",
    play: () => {
      addPlayerPower("danheng_hunt_posture", 1);
    },
  },
  sunday_hymn_engine: {
    id: "sunday_hymn_engine",
    name: "圣咏机巧",
    cost: 2,
    text: "能力：每回合额外抽 1 张牌并恢复 1 点生命。",
    rarity: "legendary",
    owner: "sunday",
    cardType: "power",
    play: () => {
      addPlayerPower("sunday_hymn_engine", 1);
    },
  },
  finale: {
    id: "finale",
    name: "列车终点一击",
    cost: 3,
    text: "造成 24 点伤害。",
    rarity: "legendary",
    owner: "trailblazer",
    cardType: "attack",
    play: ({ battle }) => {
      dealDamageToEnemy(battle, 24);
    },
  },
};

const ENEMY_POOLS = {
  battle: [
    "虚卒·掠夺者",
    "自动机兵·齿狼",
    "裂界徘徊者",
    "银鬃近卫残影",
  ],
  elite: ["炉心魔像", "灾影执法官", "寂灭游骑兵"],
  boss: ["末日幻影·星核回响"],
};

const CHARACTER_ROSTERS = {
  trailblazer: {
    id: "trailblazer",
    displayName: "开拓者",
    title: "平衡进攻",
    icon: "🚄",
    description: "攻守均衡，适合稳定推进。",
    maxHp: 80,
    maxEnergy: 3,
    starterDeck: ["strike", "strike", "strike", "strike", "guard", "guard", "guard", "guard", "trailblaze", "break_mark"],
    rewardPool: ["hunt_arrow", "charge_lance", "astral_burst", "break_mark", "loop_focus", "prune_protocol", "tb_cycle_core", "finale"],
    signatureRare: "finale",
  },
  march7: {
    id: "march7",
    displayName: "三月七",
    title: "高护盾反击",
    icon: "🧊",
    description: "通过高额护盾拖垮强敌。",
    maxHp: 86,
    maxEnergy: 3,
    starterDeck: ["strike", "strike", "strike", "guard", "guard", "guard", "guard", "march_frost", "march_barrier", "trailblaze"],
    rewardPool: ["march_frost", "march_barrier", "march_counter", "shield_up", "frozen_memory", "march_ice_domain", "astral_burst", "finale"],
    signatureRare: "march_counter",
  },
  danheng: {
    id: "danheng",
    displayName: "丹恒",
    title: "高速输出",
    icon: "🗡",
    description: "精准高伤，偏向快攻终结。",
    maxHp: 74,
    maxEnergy: 3,
    starterDeck: ["strike", "strike", "strike", "strike", "strike", "guard", "guard", "guard", "danheng_pierce", "danheng_windedge"],
    rewardPool: ["hunt_arrow", "danheng_pierce", "danheng_lancerush", "danheng_windedge", "skybreak_cycle", "danheng_hunt_posture", "charge_lance", "finale"],
    signatureRare: "danheng_lancerush",
  },
  sunday: {
    id: "sunday",
    displayName: "星期日",
    title: "支援续航",
    icon: "✨",
    description: "回能与恢复兼备，滚雪球能力强。",
    maxHp: 78,
    maxEnergy: 3,
    starterDeck: ["strike", "strike", "strike", "guard", "guard", "guard", "trailblaze", "sunday_chorale", "sunday_sermon", "heal_prayer"],
    rewardPool: ["sunday_chorale", "sunday_sermon", "sunday_judgment", "choir_engine", "sunday_hymn_engine", "heal_prayer", "astral_burst", "break_mark"],
    signatureRare: "sunday_judgment",
  },
};

const ITEM_LIBRARY = {
  amber_core: {
    id: "amber_core",
    name: "琥珀核心",
    icon: "🔷",
    rarity: "rare",
    description: "最大能量 +1。",
    obtain: "奇物事件、精英奖励",
    effects: { maxEnergy: 1 },
  },
  guard_matrix: {
    id: "guard_matrix",
    name: "守护矩阵",
    icon: "🛡️",
    rarity: "common",
    description: "每回合开始时获得 3 点护盾。",
    obtain: "奇物事件、精英奖励",
    effects: { startBlock: 3 },
  },
  hunt_scope: {
    id: "hunt_scope",
    name: "巡猎瞄镜",
    icon: "🎯",
    rarity: "common",
    description: "你的攻击牌伤害 +2。",
    obtain: "奇物事件、精英奖励",
    effects: { attackBonus: 2 },
  },
  life_seed: {
    id: "life_seed",
    name: "生命种子",
    icon: "🌱",
    rarity: "uncommon",
    description: "最大生命 +10，并立即恢复 10 点生命。",
    obtain: "奇物事件、精英奖励",
    effects: { maxHp: 10, healNow: 10 },
  },
  draw_clock: {
    id: "draw_clock",
    name: "时序发条",
    icon: "⏳",
    rarity: "uncommon",
    description: "每回合额外抽 1 张牌。",
    obtain: "奇物事件、精英奖励",
    effects: { drawPerTurn: 1 },
  },
};

const PLAYER_POWER_LIBRARY = {
  tb_cycle_core: {
    name: "开拓循环核",
    icon: "⚙️",
    effects: { energyPerTurn: 1, drawPerTurn: 1 },
  },
  march_ice_domain: {
    name: "冰域驻防",
    icon: "❄️",
    effects: { startBlock: 5 },
  },
  danheng_hunt_posture: {
    name: "巡猎姿态",
    icon: "🗡️",
    effects: { attackBonus: 3 },
  },
  sunday_hymn_engine: {
    name: "圣咏机巧",
    icon: "🎼",
    effects: { drawPerTurn: 1, healPerTurn: 1 },
  },
};

const state = {
  seed: Date.now() % 1000000,
  characterId: null,
  saveSlotId: 1,
  floor: 0,
  map: [],
  mapVisual: null,
  pathTaken: [],
  status: "map",
  player: {
    hp: 80,
    maxHp: 80,
    block: 0,
    energy: 3,
    maxEnergy: 3,
  },
  deck: [],
  drawPile: [],
  hand: [],
  discardPile: [],
  battle: null,
  reward: null,
  items: [],
  playerPowers: {},
  log: [],
};

const codexState = {
  mode: "cards",
  query: "",
  type: "all",
  rarity: "all",
  cost: "all",
  owner: "all",
};

const fxSuppressUntil = {
  player: 0,
  enemy: 0,
};

const SAVE_KEY_PREFIX = "hsr_spire_save_slot_";

const el = {
  startSection: document.querySelector("#startSection"),
  mainMenuPanel: document.querySelector("#mainMenuPanel"),
  characterMenuPanel: document.querySelector("#characterMenuPanel"),
  singleModeBtn: document.querySelector("#singleModeBtn"),
  loadMenuBtn: document.querySelector("#loadMenuBtn"),
  loadMenuPanel: document.querySelector("#loadMenuPanel"),
  saveSlotList: document.querySelector("#saveSlotList"),
  backFromLoadBtn: document.querySelector("#backFromLoadBtn"),
  codexMenuPanel: document.querySelector("#codexMenuPanel"),
  codexTitle: document.querySelector("#codexTitle"),
  codexCardGrid: document.querySelector("#codexCardGrid"),
  codexListView: document.querySelector("#codexListView"),
  codexSearch: document.querySelector("#codexSearch"),
  codexTypeFilter: document.querySelector("#codexTypeFilter"),
  codexRarityFilter: document.querySelector("#codexRarityFilter"),
  codexCostFilter: document.querySelector("#codexCostFilter"),
  codexOwnerFilter: document.querySelector("#codexOwnerFilter"),
  codexModeCardsBtn: document.querySelector("#codexModeCardsBtn"),
  codexModeItemsBtn: document.querySelector("#codexModeItemsBtn"),
  codexModeEnemiesBtn: document.querySelector("#codexModeEnemiesBtn"),
  codexModeCharactersBtn: document.querySelector("#codexModeCharactersBtn"),
  backFromCodexBtn: document.querySelector("#backFromCodexBtn"),
  settingsBtn: document.querySelector("#settingsBtn"),
  codexBtn: document.querySelector("#codexBtn"),
  quitBtn: document.querySelector("#quitBtn"),
  backToMenuBtn: document.querySelector("#backToMenuBtn"),
  startSlotSelect: document.querySelector("#startSlotSelect"),
  characterList: document.querySelector("#characterList"),
  charName: document.querySelector("#charName"),
  charDesc: document.querySelector("#charDesc"),
  starterDeckPreview: document.querySelector("#starterDeckPreview"),
  rewardDeckPreview: document.querySelector("#rewardDeckPreview"),
  startRunBtn: document.querySelector("#startRunBtn"),
  gameUI: document.querySelector("#gameUI"),
  runItems: document.querySelector("#runItems"),
  floorBadge: document.querySelector("#floorBadge"),
  seedBadge: document.querySelector("#seedBadge"),
  playerHp: document.querySelector("#playerHp"),
  playerBlock: document.querySelector("#playerBlock"),
  playerEnergy: document.querySelector("#playerEnergy"),
  energyPips: document.querySelector("#energyPips"),
  playerHpBattle: document.querySelector("#playerHpBattle"),
  playerBlockBattle: document.querySelector("#playerBlockBattle"),
  playerNameBattle: document.querySelector("#playerNameBattle"),
  playerHpBar: document.querySelector("#playerHpBar"),
  playerAvatar: document.querySelector("#playerAvatar"),
  playerActor: document.querySelector("#playerActor"),
  energyOrb: document.querySelector(".energy-orb"),
  deckCount: document.querySelector("#deckCount"),
  discardCount: document.querySelector("#discardCount"),
  mapSection: document.querySelector("#mapSection"),
  mapBoard: document.querySelector("#mapBoard"),
  mapLinks: document.querySelector("#mapLinks"),
  mapNodes: document.querySelector("#mapNodes"),
  mapCursor: document.querySelector("#mapCursor"),
  battleSection: document.querySelector("#battleSection"),
  enemyName: document.querySelector("#enemyName"),
  enemyHp: document.querySelector("#enemyHp"),
  enemyHpBar: document.querySelector("#enemyHpBar"),
  enemyAvatar: document.querySelector("#enemyAvatar"),
  enemyActor: document.querySelector("#enemyActor"),
  enemyBlock: document.querySelector("#enemyBlock"),
  enemyIntent: document.querySelector("#enemyIntent"),
  hand: document.querySelector("#hand"),
  endTurnBtn: document.querySelector("#endTurnBtn"),
  rewardSection: document.querySelector("#rewardSection"),
  rewardTitle: document.querySelector("#rewardTitle"),
  rewardDesc: document.querySelector("#rewardDesc"),
  rewardChoices: document.querySelector("#rewardChoices"),
  skipRewardBtn: document.querySelector("#skipRewardBtn"),
  log: document.querySelector("#log"),
  battleFx: document.querySelector("#battleFx"),
  cardTemplate: document.querySelector("#cardTemplate"),
};

const NODE_ICON = {
  battle: "⚔️",
  elite: "👿",
  rest: "🛠️",
  event: "❔",
  treasure: "📦",
  boss: "👑",
};

const RARITY_META = {
  common: { label: "普通" },
  rare: { label: "稀有" },
  epic: { label: "史诗" },
  legendary: { label: "传奇" },
};

const OWNER_META = {
  trailblazer: { label: "开拓者" },
  march7: { label: "三月七" },
  danheng: { label: "丹恒" },
  sunday: { label: "星期日" },
};

const RARITY_COLORS = {
  common: ["#9fb2d8", "#6f84b8"],
  rare: ["#69d3ff", "#4e89d8"],
  epic: ["#cf8dff", "#8a5ad2"],
  legendary: ["#ffc26c", "#d98a36"],
};

const OWNER_COLORS = {
  trailblazer: ["#f2b76b", "#c77241"],
  march7: ["#a7dbff", "#659be4"],
  danheng: ["#78da98", "#2d9f63"],
  sunday: ["#f6dc8a", "#cbad56"],
};

function mulberry32(seed) {
  return function rng() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(state.seed);

function randomInt(min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function randomPick(list) {
  return list[Math.floor(rng() * list.length)];
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function addLog(text) {
  state.log.unshift(text);
  state.log = state.log.slice(0, 120);
  el.log.innerHTML = state.log.map((line) => `<p>${line}</p>`).join("");
}

function flashEnergyOrb() {
  if (!el.energyOrb) return;
  el.energyOrb.classList.remove("flash");
  void el.energyOrb.offsetWidth;
  el.energyOrb.classList.add("flash");
}

function triggerHit(target) {
  const node = target === "enemy" ? el.enemyActor : el.playerActor;
  if (!node) return;
  node.classList.remove("hit-shake");
  void node.offsetWidth;
  node.classList.add("hit-shake");
}

function getActorCenter(target) {
  const source = target === "enemy" ? el.enemyActor : el.playerActor;
  const stageRect = el.battleFx.getBoundingClientRect();
  const actorRect = source ? source.getBoundingClientRect() : stageRect;
  return {
    x: actorRect.left - stageRect.left + actorRect.width / 2,
    y: actorRect.top - stageRect.top + actorRect.height * 0.4,
  };
}

function spawnFloatText(target, text, kind = "damage") {
  if (!el.battleFx || state.status !== "battle") return;
  const center = getActorCenter(target);
  const float = document.createElement("span");
  float.className = `float-text ${kind}`;
  float.textContent = text;
  float.style.left = `${center.x}px`;
  float.style.top = `${center.y}px`;
  el.battleFx.appendChild(float);
  setTimeout(() => float.remove(), 850);
}

function spawnImpactRing(target) {
  if (!el.battleFx || state.status !== "battle") return;
  const center = getActorCenter(target);
  const ring = document.createElement("span");
  ring.className = "impact-ring";
  ring.style.left = `${center.x}px`;
  ring.style.top = `${center.y}px`;
  el.battleFx.appendChild(ring);
  setTimeout(() => ring.remove(), 420);
}

function spawnGuardBurst(target) {
  if (!el.battleFx || state.status !== "battle") return;
  const center = getActorCenter(target);
  const ring = document.createElement("span");
  ring.className = "guard-ring";
  ring.style.left = `${center.x}px`;
  ring.style.top = `${center.y}px`;
  el.battleFx.appendChild(ring);
  setTimeout(() => ring.remove(), 560);

  for (let i = 0; i < 8; i += 1) {
    const angle = (Math.PI * 2 * i) / 8;
    const startX = center.x + Math.cos(angle) * 12;
    const startY = center.y + Math.sin(angle) * 8;
    const endX = center.x + Math.cos(angle) * 66;
    const endY = center.y + Math.sin(angle) * 48;
    const shard = document.createElement("span");
    shard.className = "guard-shard";
    shard.style.setProperty("--sx", `${startX}px`);
    shard.style.setProperty("--sy", `${startY}px`);
    shard.style.setProperty("--tx", `${endX}px`);
    shard.style.setProperty("--ty", `${endY}px`);
    shard.style.animation = `guard-shard 480ms ease-out ${i * 18}ms forwards`;
    el.battleFx.appendChild(shard);
    setTimeout(() => shard.remove(), 640 + i * 18);
  }
}

function animateProjectile(fromTarget, toTarget, icon = "⚔", kind = "attack") {
  if (!el.battleFx || state.status !== "battle") return;
  const from = getActorCenter(fromTarget);
  const to = getActorCenter(toTarget);
  const projectile = document.createElement("span");
  projectile.className = `projectile-icon ${kind}`;
  projectile.textContent = icon;
  projectile.style.left = `${from.x}px`;
  projectile.style.top = `${from.y}px`;
  projectile.style.animation = "projectile-fly 280ms ease-out forwards";
  el.battleFx.appendChild(projectile);
  fxSuppressUntil[toTarget] = Date.now() + 360;

  const duration = 280;
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const curve = t * (2 - t);
    const x = from.x + (to.x - from.x) * curve;
    const y = from.y + (to.y - from.y) * curve - Math.sin(Math.PI * t) * 30;
    projectile.style.left = `${x}px`;
    projectile.style.top = `${y}px`;
    if (t < 1) {
      requestAnimationFrame(frame);
      return;
    }
    projectile.remove();
    spawnImpactRing(toTarget);
    triggerHit(toTarget);
  }
  requestAnimationFrame(frame);
}

function gainPlayerBlock(amount, reasonText) {
  if (amount <= 0) return;
  state.player.block += amount;
  if (reasonText) addLog(reasonText);
  spawnFloatText("player", `+${amount}`, "block");
  spawnGuardBurst("player");
}

function gainEnemyBlock(amount, reasonText) {
  if (amount <= 0) return;
  if (!state.battle || !state.battle.enemy) return;
  state.battle.enemy.block += amount;
  if (reasonText) addLog(reasonText);
  spawnFloatText("enemy", `+${amount}`, "block");
  spawnGuardBurst("enemy");
}

function cardVisualMeta(card) {
  const text = card.text || "";
  const kind = getCardType(card);
  if (kind === "power") return { kind, icon: "✦" };
  if (kind === "attack") return { kind, icon: "⚔" };
  if (text.includes("获得") && !text.includes("造成")) return { kind: "skill", icon: "🛡" };
  return { kind: "skill", icon: "✦" };
}

function getCardType(card) {
  if (card?.cardType) return card.cardType;
  const text = card?.text || "";
  if (text.includes("能力：")) return "power";
  if (text.includes("造成")) return "attack";
  return "skill";
}

function getCurrentCharacter() {
  return CHARACTER_ROSTERS[state.characterId] || null;
}

function buildStarterDeck(character) {
  return character.starterDeck.slice();
}

function setGameUIVisible(visible) {
  if (visible) {
    el.startSection.classList.add("hidden");
    el.gameUI.classList.remove("hidden");
  } else {
    el.startSection.classList.remove("hidden");
    el.gameUI.classList.add("hidden");
  }
}

function setStartView(view) {
  if (view === "main") {
    el.mainMenuPanel.classList.remove("hidden");
    el.characterMenuPanel.classList.add("hidden");
    el.loadMenuPanel.classList.add("hidden");
    el.codexMenuPanel.classList.add("hidden");
  } else if (view === "character") {
    el.mainMenuPanel.classList.add("hidden");
    el.characterMenuPanel.classList.remove("hidden");
    el.loadMenuPanel.classList.add("hidden");
    el.codexMenuPanel.classList.add("hidden");
  } else if (view === "load") {
    el.mainMenuPanel.classList.add("hidden");
    el.characterMenuPanel.classList.add("hidden");
    el.loadMenuPanel.classList.remove("hidden");
    el.codexMenuPanel.classList.add("hidden");
  } else {
    el.mainMenuPanel.classList.add("hidden");
    el.characterMenuPanel.classList.add("hidden");
    el.loadMenuPanel.classList.add("hidden");
    el.codexMenuPanel.classList.remove("hidden");
  }
}

function getSaveKey(slotId) {
  return `${SAVE_KEY_PREFIX}${slotId}`;
}

function formatSaveTime(timestamp) {
  if (!timestamp) return "未知时间";
  return new Date(timestamp).toLocaleString("zh-CN", { hour12: false });
}

function isUpgradedCard(cardInstanceId) {
  return typeof cardInstanceId === "string" && cardInstanceId.endsWith("+");
}

function getBaseCardId(cardInstanceId) {
  if (typeof cardInstanceId !== "string") return cardInstanceId;
  return isUpgradedCard(cardInstanceId) ? cardInstanceId.slice(0, -1) : cardInstanceId;
}

function toUpgradedCardId(cardInstanceId) {
  const base = getBaseCardId(cardInstanceId);
  return `${base}+`;
}

function getCardByInstance(cardInstanceId) {
  return CARD_LIBRARY[getBaseCardId(cardInstanceId)];
}

function getCardDisplayName(cardInstanceId) {
  const card = getCardByInstance(cardInstanceId);
  if (!card) return String(cardInstanceId);
  return `${card.name}${isUpgradedCard(cardInstanceId) ? " +" : ""}`;
}

function getCardDisplayText(cardInstanceId, card) {
  if (!isUpgradedCard(cardInstanceId)) return card.text;
  return `${card.text}（强化：按牌面类型获得额外收益）`;
}

function applyUpgradeBonus(cardInstanceId, { state: gameState, battle, card }) {
  if (!isUpgradedCard(cardInstanceId)) return;
  const text = card.text || "";
  if (text.includes("造成") && battle) {
    dealDamageToEnemy(battle, 2);
  }
  if (text.includes("护盾")) {
    gainPlayerBlock(2, "强化加成：护盾 +2。");
  }
  if (text.includes("恢复")) {
    const before = gameState.player.hp;
    gameState.player.hp = Math.min(gameState.player.maxHp, gameState.player.hp + 2);
    addLog(`强化加成：恢复 ${gameState.player.hp - before} 生命。`);
  }
  if (text.includes("抽")) {
    drawCards(gameState, 1);
    addLog("强化加成：额外抽 1。");
  }
  if (text.includes("能量")) {
    gameState.player.energy = Math.min(gameState.player.maxEnergy, gameState.player.energy + 1);
    addLog("强化加成：能量 +1。");
  }
}

function getItemStat(statKey) {
  return state.items.reduce((sum, itemId) => {
    const item = ITEM_LIBRARY[itemId];
    return sum + (item?.effects?.[statKey] || 0);
  }, 0);
}

function addPlayerPower(powerId, amount = 1) {
  if (!PLAYER_POWER_LIBRARY[powerId] || amount <= 0) return;
  state.playerPowers[powerId] = (state.playerPowers[powerId] || 0) + amount;
  const p = PLAYER_POWER_LIBRARY[powerId];
  addLog(`获得能力：${p.icon} ${p.name}${state.playerPowers[powerId] > 1 ? ` x${state.playerPowers[powerId]}` : ""}`);
}

function getPowerStat(statKey) {
  return Object.entries(state.playerPowers).reduce((sum, [powerId, stacks]) => {
    const val = PLAYER_POWER_LIBRARY[powerId]?.effects?.[statKey] || 0;
    return sum + val * stacks;
  }, 0);
}

function renderRunItems() {
  if (!el.runItems) return;
  el.runItems.innerHTML = "";
  if (!state.items.length) {
    const empty = document.createElement("span");
    empty.className = "run-item";
    empty.textContent = "当前没有道具";
    el.runItems.appendChild(empty);
    if (!Object.keys(state.playerPowers).length) return;
  } else {
    state.items.forEach((itemId) => {
      const item = ITEM_LIBRARY[itemId];
      if (!item) return;
      const node = document.createElement("span");
      node.className = "run-item";
      node.title = item.description;
      node.innerHTML = `${item.icon} <strong>${item.name}</strong>`;
      el.runItems.appendChild(node);
    });
  }

  Object.entries(state.playerPowers).forEach(([powerId, stacks]) => {
    const p = PLAYER_POWER_LIBRARY[powerId];
    if (!p) return;
    const node = document.createElement("span");
    node.className = "run-item";
    node.title = "能力牌持续效果";
    node.innerHTML = `${p.icon} <strong>${p.name}${stacks > 1 ? ` x${stacks}` : ""}</strong>`;
    el.runItems.appendChild(node);
  });
}

function renderCodexMenu() {
  setGameUIVisible(false);
  setStartView("codex");
  codexState.mode = "cards";
  renderCodexView();
}

function filterCodexCards() {
  const q = codexState.query.trim().toLowerCase();
  return Object.values(CARD_LIBRARY).filter((card) => {
    if (q && !card.name.toLowerCase().includes(q)) return false;
    if (codexState.type !== "all" && getCardType(card) !== codexState.type) return false;
    if (codexState.rarity !== "all" && (card.rarity || "common") !== codexState.rarity) return false;
    if (codexState.owner !== "all" && (card.owner || "trailblazer") !== codexState.owner) return false;
    if (codexState.cost !== "all") {
      if (codexState.cost === "3" && Number(card.cost) < 3) return false;
      if (codexState.cost !== "3" && Number(card.cost) !== Number(codexState.cost)) return false;
    }
    return true;
  });
}

function renderCodexCards() {
  const cards = filterCodexCards();
  el.codexTitle.textContent = `卡牌库（${cards.length}）`;
  el.codexCardGrid.classList.remove("hidden");
  el.codexListView.classList.add("hidden");
  el.codexCardGrid.innerHTML = "";
  cards.forEach((card) => {
    const rarityPair = RARITY_COLORS[card.rarity] || RARITY_COLORS.common;
    const ownerPair = OWNER_COLORS[card.owner] || OWNER_COLORS.trailblazer;
    const visual = cardVisualMeta(card);
    const node = document.createElement("article");
    node.className = `codex-card-entry rarity-${card.rarity || "common"} owner-${card.owner || "trailblazer"}`;
    node.style.setProperty("--rarity-a", rarityPair[0]);
    node.style.setProperty("--rarity-b", rarityPair[1]);
    node.style.setProperty("--owner-a", ownerPair[0]);
    node.style.setProperty("--owner-b", ownerPair[1]);
    node.innerHTML = `
      <div class="name">${card.name}</div>
      <div class="art">${visual.icon}</div>
      <div class="meta">费用 ${card.cost} · ${RARITY_META[card.rarity]?.label || "普通"} · ${(visual.kind === "attack" ? "攻击" : visual.kind === "power" ? "能力" : "技能")}</div>
      <div class="desc">${card.text}</div>
    `;
    el.codexCardGrid.appendChild(node);
  });
}

function renderCodexListMode() {
  el.codexCardGrid.classList.add("hidden");
  el.codexListView.classList.remove("hidden");
  el.codexListView.innerHTML = "";
  if (codexState.mode === "items") {
    el.codexTitle.textContent = "道具库";
    Object.values(ITEM_LIBRARY).forEach((item) => {
      const node = document.createElement("div");
      node.className = "codex-item";
      node.innerHTML = `<strong>${item.icon} ${item.name}</strong><small>${item.description}（获取：${item.obtain}）</small>`;
      el.codexListView.appendChild(node);
    });
    return;
  }
  if (codexState.mode === "enemies") {
    el.codexTitle.textContent = "敌人库";
    Object.entries(ENEMY_POOLS).forEach(([tier, enemies]) => {
      enemies.forEach((name) => {
        const node = document.createElement("div");
        node.className = "codex-item";
        node.innerHTML = `<strong>${name}</strong><small>类型：${tier}</small>`;
        el.codexListView.appendChild(node);
      });
    });
    return;
  }
  el.codexTitle.textContent = "角色库";
  Object.values(CHARACTER_ROSTERS).forEach((c) => {
    const node = document.createElement("div");
    node.className = "codex-item";
    node.innerHTML = `<strong>${c.icon} ${c.displayName}</strong><small>${c.description}</small>`;
    el.codexListView.appendChild(node);
  });
}

function renderCodexView() {
  el.codexSearch.value = codexState.query;
  el.codexTypeFilter.value = codexState.type;
  el.codexRarityFilter.value = codexState.rarity;
  el.codexCostFilter.value = codexState.cost;
  el.codexOwnerFilter.value = codexState.owner;
  const cardMode = codexState.mode === "cards";
  el.codexSearch.disabled = !cardMode;
  el.codexTypeFilter.disabled = !cardMode;
  el.codexRarityFilter.disabled = !cardMode;
  el.codexCostFilter.disabled = !cardMode;
  el.codexOwnerFilter.disabled = !cardMode;
  el.codexModeCardsBtn.classList.toggle("active", codexState.mode === "cards");
  el.codexModeItemsBtn.classList.toggle("active", codexState.mode === "items");
  el.codexModeEnemiesBtn.classList.toggle("active", codexState.mode === "enemies");
  el.codexModeCharactersBtn.classList.toggle("active", codexState.mode === "characters");
  if (cardMode) {
    renderCodexCards();
  } else {
    renderCodexListMode();
  }
}

function createDeckPreviewItem(cardId) {
  const card = getCardByInstance(cardId);
  if (!card) return null;
  const rarityLabel = RARITY_META[card.rarity]?.label || "未知";
  const ownerLabel = OWNER_META[card.owner]?.label || "中立";
  const div = document.createElement("div");
  div.className = `deck-preview-item rarity-${card.rarity || "common"} owner-${card.owner || "trailblazer"}`;
  div.innerHTML = `<strong>${getCardDisplayName(cardId)}</strong> · 费用 ${card.cost} · ${rarityLabel}<small>归属：${ownerLabel} · ${getCardDisplayText(cardId, card)}</small>`;
  return div;
}

function renderCharacterPreview(characterId) {
  const c = CHARACTER_ROSTERS[characterId];
  if (!c) return;
  el.charName.textContent = `${c.displayName} · ${c.title}`;
  el.charDesc.textContent = c.description;
  el.starterDeckPreview.innerHTML = "";
  c.starterDeck.forEach((cardId) => {
    const node = createDeckPreviewItem(cardId);
    if (node) el.starterDeckPreview.appendChild(node);
  });
  el.rewardDeckPreview.innerHTML = "";
  c.rewardPool.forEach((cardId) => {
    const node = createDeckPreviewItem(cardId);
    if (node) el.rewardDeckPreview.appendChild(node);
  });
}

function renderCharacterList() {
  el.characterList.innerHTML = "";
  Object.values(CHARACTER_ROSTERS).forEach((c) => {
    const btn = document.createElement("button");
    btn.className = `character-item${state.characterId === c.id ? " active" : ""}`;
    btn.innerHTML = `<div class="role-icon">${c.icon}</div><strong>${c.displayName}</strong><p>${c.title}</p>`;
    btn.onclick = () => {
      state.characterId = c.id;
      renderCharacterList();
      renderCharacterPreview(c.id);
      el.startRunBtn.disabled = false;
    };
    el.characterList.appendChild(btn);
  });
}

function showStartMenu() {
  setGameUIVisible(false);
  setStartView("main");
}

function listSaveSlots() {
  const slots = [];
  for (let slot = 1; slot <= 3; slot += 1) {
    const payload = readSavePayload(slot);
    slots.push({ slot, payload });
  }
  return slots;
}

function renderStartSlotOptions() {
  const slots = listSaveSlots();
  const options = slots.map(({ slot, payload }) => {
    if (!payload || !payload.state) return `槽位 ${slot}（空）`;
    const c = CHARACTER_ROSTERS[payload.state.characterId];
    const name = c?.displayName || "未知角色";
    return `槽位 ${slot}（${name} · 第 ${Math.min((payload.state.floor ?? 0) + 1, payload.state.map?.length || 1)} 层）`;
  });
  Array.from(el.startSlotSelect.options).forEach((opt, idx) => {
    opt.textContent = options[idx] || `槽位 ${idx + 1}`;
  });
}

function renderLoadMenu() {
  setGameUIVisible(false);
  setStartView("load");
  const slots = listSaveSlots();
  el.saveSlotList.innerHTML = "";
  slots.forEach(({ slot, payload }) => {
    const card = document.createElement("div");
    card.className = "save-slot";
    const c = payload?.state ? CHARACTER_ROSTERS[payload.state.characterId] : null;
    const title = payload?.state ? `${c?.displayName || "未知角色"} · 第 ${Math.min((payload.state.floor ?? 0) + 1, payload.state.map?.length || 1)} 层` : "空存档";
    const time = payload?.savedAt ? formatSaveTime(payload.savedAt) : "未保存";
    const status = payload?.state?.status || "-";
    card.innerHTML = `
      <div>
        <h4>槽位 ${slot} · ${title}</h4>
        <p>保存时间：${time}</p>
        <p>状态：${status}</p>
      </div>
      <div class="save-slot-actions">
        <button class="load-slot-btn"${payload ? "" : " disabled"}>读取</button>
        <button class="delete-slot-btn"${payload ? "" : " disabled"}>删除</button>
      </div>
    `;
    const loadBtn = card.querySelector(".load-slot-btn");
    const deleteBtn = card.querySelector(".delete-slot-btn");
    loadBtn?.addEventListener("click", () => {
      const ok = continueFromSave(slot);
      if (!ok) {
        alert("该存档位无有效存档。");
        renderLoadMenu();
      }
    });
    deleteBtn?.addEventListener("click", () => {
      clearSaveGame(slot);
      renderStartSlotOptions();
      renderLoadMenu();
    });
    el.saveSlotList.appendChild(card);
  });
}

function showCharacterMenu() {
  setGameUIVisible(false);
  setStartView("character");
  renderStartSlotOptions();
  el.startSlotSelect.value = String(state.saveSlotId || 1);
  renderCharacterList();
  if (state.characterId) {
    renderCharacterPreview(state.characterId);
    el.startRunBtn.disabled = false;
  } else {
    el.charName.textContent = "请选择角色";
    el.charDesc.textContent = "每名角色都有不同的起始卡组与卡池。";
    el.starterDeckPreview.innerHTML = "";
    el.rewardDeckPreview.innerHTML = "";
    el.startRunBtn.disabled = true;
  }
}

function startRun(characterId) {
  const c = CHARACTER_ROSTERS[characterId];
  if (!c) return;
  const selectedSlot = Number(el.startSlotSelect?.value || 1);
  state.saveSlotId = Math.min(3, Math.max(1, Number.isFinite(selectedSlot) ? selectedSlot : 1));
  clearSaveGame(state.saveSlotId);
  state.characterId = characterId;
  state.seed = Date.now() % 1000000;
  state.floor = 0;
  state.map = generateMap();
  state.mapVisual = buildMapVisual(state.map);
  state.pathTaken = [];
  state.status = "map";
  state.player.hp = c.maxHp;
  state.player.maxHp = c.maxHp;
  state.player.block = 0;
  state.player.maxEnergy = c.maxEnergy;
  state.player.energy = c.maxEnergy;
  state.deck = buildStarterDeck(c);
  state.drawPile = [];
  state.hand = [];
  state.discardPile = [];
  state.battle = null;
  state.reward = null;
  state.items = [];
  state.playerPowers = {};
  state.log = [];
  if (el.playerAvatar) el.playerAvatar.textContent = c.icon;
  if (el.playerNameBattle) el.playerNameBattle.textContent = c.displayName;
  setGameUIVisible(true);
  addLog(`${c.displayName} 登上列车，开拓开始。`);
  renderMap();
}

function makeSavePayload() {
  return {
    version: 1,
    savedAt: Date.now(),
    slotId: state.saveSlotId,
    state: {
      seed: state.seed,
      characterId: state.characterId,
      saveSlotId: state.saveSlotId,
      floor: state.floor,
      map: state.map,
      mapVisual: state.mapVisual,
      pathTaken: state.pathTaken,
      status: state.status,
      player: state.player,
      deck: state.deck,
      drawPile: state.drawPile,
      hand: state.hand,
      discardPile: state.discardPile,
      battle: state.battle,
      reward: state.reward,
      items: state.items,
      playerPowers: state.playerPowers,
      log: state.log,
    },
  };
}

function saveGame(slotId = state.saveSlotId) {
  try {
    localStorage.setItem(getSaveKey(slotId), JSON.stringify(makeSavePayload()));
  } catch (err) {
    console.error("save failed", err);
  }
}

function readSavePayload(slotId) {
  try {
    const raw = localStorage.getItem(getSaveKey(slotId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.state) return null;
    return parsed;
  } catch (err) {
    console.error("read save failed", err);
    return null;
  }
}

function clearSaveGame(slotId) {
  try {
    if (slotId) {
      localStorage.removeItem(getSaveKey(slotId));
      return;
    }
    for (let slot = 1; slot <= 3; slot += 1) {
      localStorage.removeItem(getSaveKey(slot));
    }
  } catch (err) {
    console.error("clear save failed", err);
  }
}

function applyLoadedState(nextState) {
  state.seed = nextState.seed ?? state.seed;
  state.characterId = nextState.characterId ?? state.characterId;
  state.saveSlotId = nextState.saveSlotId ?? state.saveSlotId ?? 1;
  state.floor = nextState.floor ?? 0;
  state.map = Array.isArray(nextState.map) ? nextState.map : [];
  state.mapVisual = nextState.mapVisual ?? (state.map.length ? buildMapVisual(state.map) : null);
  state.pathTaken = Array.isArray(nextState.pathTaken) ? nextState.pathTaken : [];
  state.status = nextState.status ?? "map";
  state.player = { ...state.player, ...(nextState.player || {}) };
  state.deck = Array.isArray(nextState.deck) ? nextState.deck : [];
  state.drawPile = Array.isArray(nextState.drawPile) ? nextState.drawPile : [];
  state.hand = Array.isArray(nextState.hand) ? nextState.hand : [];
  state.discardPile = Array.isArray(nextState.discardPile) ? nextState.discardPile : [];
  state.battle = nextState.battle ?? null;
  state.reward = nextState.reward ?? null;
  state.items = Array.isArray(nextState.items) ? nextState.items : [];
  state.playerPowers = nextState.playerPowers && typeof nextState.playerPowers === "object" ? nextState.playerPowers : {};
  state.log = Array.isArray(nextState.log) ? nextState.log : [];

  const c = getCurrentCharacter();
  if (el.playerAvatar && c) el.playerAvatar.textContent = c.icon;
  if (el.playerNameBattle && c) el.playerNameBattle.textContent = c.displayName;
}

function continueFromSave(slotId) {
  const payload = readSavePayload(slotId);
  if (!payload) return false;
  applyLoadedState(payload.state);
  state.saveSlotId = slotId;
  setGameUIVisible(true);
  addLog(`已读取槽位 ${slotId} 存档。`);
  if (state.status === "battle") {
    showSection("battle");
    renderBattle();
  } else if (state.status === "reward") {
    showSection("reward");
    updatePanels();
  } else {
    renderMap();
  }
  return true;
}

function generateMap() {
  const floors = [];
  const depth = 7;
  for (let i = 0; i < depth; i += 1) {
    if (i === depth - 1) {
      floors.push([{ type: "boss", title: "首领战", desc: "星核回响阻断了航线。", level: i + 1 }]);
      break;
    }
    const count = i < 2 ? 2 : 3;
    const nodes = [];
    for (let j = 0; j < count; j += 1) {
      const type = rollNodeType(i);
      nodes.push({
        type,
        title: nodeTitle(type),
        desc: nodeDesc(type),
        level: i + 1,
      });
    }
    floors.push(nodes);
  }
  return floors;
}

function rollNodeType(floor) {
  const r = rng();
  if (floor === 0) return "battle";
  if (r < 0.45) return "battle";
  if (r < 0.62) return "event";
  if (r < 0.75) return "rest";
  if (r < 0.9) return "treasure";
  return "elite";
}

function nodeTitle(type) {
  const table = {
    battle: "裂界战斗",
    elite: "精英强敌",
    rest: "列车休整",
    event: "宇宙奇遇",
    treasure: "黑塔奇物",
    boss: "首领战",
  };
  return table[type] || type;
}

function nodeDesc(type) {
  const table = {
    battle: "普通战斗，可获得卡牌奖励。",
    elite: "高风险高回报，胜利可提升上限生命。",
    rest: "恢复生命，稳住节奏。",
    event: "随机事件，收益与代价并存。",
    treasure: "获得强力卡牌或资源。",
    boss: "击败首领即可通关本次开拓。",
  };
  return table[type] || "";
}

function buildMapVisual(mapData) {
  const width = 900;
  const height = 560;
  const padX = 88;
  const padTop = 34;
  const padBottom = 44;
  const laneCount = 6;
  const floorCount = mapData.length;
  const localRng = mulberry32((state.seed ^ 0x9e3779b9) >>> 0);

  function localRand() {
    return localRng();
  }

  function localShuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(localRand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const nodesByFloor = [];
  for (let floor = 0; floor < floorCount; floor += 1) {
    const row = mapData[floor];
    const lanes = localShuffle(Array.from({ length: laneCount }, (_, i) => i))
      .slice(0, row.length)
      .sort((a, b) => a - b);
    const y =
      floorCount <= 1
        ? height / 2
        : height - padBottom - floor * ((height - padTop - padBottom) / (floorCount - 1));
    const floorNodes = row.map((node, index) => {
      const lane = lanes[index] ?? index;
      const laneX = padX + lane * ((width - padX * 2) / (laneCount - 1));
      const jitter = (localRand() - 0.5) * 38;
      const x = Math.max(50, Math.min(width - 50, laneX + jitter));
      return {
        floor,
        index,
        x,
        y,
        type: node.type,
        title: node.title,
        desc: node.desc,
      };
    });
    nodesByFloor.push(floorNodes);
  }

  const edges = [];
  const keySet = new Set();
  const addEdge = (fromNode, toNode) => {
    const key = `${fromNode.floor}-${fromNode.index}-${toNode.floor}-${toNode.index}`;
    if (keySet.has(key)) return;
    keySet.add(key);
    edges.push({ from: { floor: fromNode.floor, index: fromNode.index }, to: { floor: toNode.floor, index: toNode.index } });
  };

  for (let floor = 0; floor < floorCount - 1; floor += 1) {
    const fromRow = nodesByFloor[floor];
    const toRow = nodesByFloor[floor + 1];
    fromRow.forEach((fromNode) => {
      const sorted = toRow.slice().sort((a, b) => Math.abs(a.x - fromNode.x) - Math.abs(b.x - fromNode.x));
      const connectCount = Math.min(toRow.length, localRand() < 0.42 ? 2 : 1);
      for (let i = 0; i < connectCount; i += 1) {
        addEdge(fromNode, sorted[i]);
      }
    });

    toRow.forEach((toNode) => {
      const hasIncoming = edges.some((edge) => edge.to.floor === toNode.floor && edge.to.index === toNode.index);
      if (hasIncoming) return;
      const nearestFrom = fromRow.slice().sort((a, b) => Math.abs(a.x - toNode.x) - Math.abs(b.x - toNode.x))[0];
      addEdge(nearestFrom, toNode);
    });
  }

  return { width, height, nodesByFloor, edges };
}

function getReachableIndices(floor) {
  if (floor === 0) {
    return new Set(state.map[0].map((_, idx) => idx));
  }
  const prevPicked = state.pathTaken[floor - 1];
  if (prevPicked === undefined) return new Set();
  const reachable = state.mapVisual.edges
    .filter((edge) => edge.from.floor === floor - 1 && edge.from.index === prevPicked && edge.to.floor === floor)
    .map((edge) => edge.to.index);
  return new Set(reachable);
}

function updatePanels() {
  el.floorBadge.textContent = `第 ${Math.min(state.floor + 1, state.map.length)} 层`;
  el.seedBadge.textContent = `星轨编号 ${state.seed}`;
  const hpText = `${Math.max(0, state.player.hp)} / ${state.player.maxHp}`;
  el.playerHp.textContent = hpText;
  if (el.playerHpBattle) el.playerHpBattle.textContent = hpText;
  el.playerBlock.textContent = state.player.block;
  if (el.playerBlockBattle) el.playerBlockBattle.textContent = state.player.block;
  el.playerEnergy.textContent = `${state.player.energy} / ${state.player.maxEnergy}`;
  renderEnergyPips();
  el.deckCount.textContent = state.status === "battle" ? state.drawPile.length : state.deck.length;
  el.discardCount.textContent = state.status === "battle" ? state.discardPile.length : 0;
  renderRunItems();
  if (el.playerHpBar) {
    const ratio = Math.max(0, Math.min(100, (state.player.hp / state.player.maxHp) * 100));
    el.playerHpBar.style.width = `${ratio}%`;
  }
}

function renderEnergyPips() {
  if (!el.energyPips) return;
  const max = Math.max(0, state.player.maxEnergy);
  const current = Math.max(0, state.player.energy);
  el.energyPips.innerHTML = "";
  for (let i = 0; i < max; i += 1) {
    const pip = document.createElement("span");
    pip.className = `energy-pip${i < current ? " active" : ""}`;
    el.energyPips.appendChild(pip);
  }
}

function showSection(mode) {
  el.mapSection.classList.add("hidden");
  el.battleSection.classList.add("hidden");
  el.rewardSection.classList.add("hidden");
  if (mode === "map") el.mapSection.classList.remove("hidden");
  if (mode === "battle") el.battleSection.classList.remove("hidden");
  if (mode === "reward") el.rewardSection.classList.remove("hidden");
}

function renderMap() {
  showSection("map");
  if (!state.mapVisual) {
    state.mapVisual = buildMapVisual(state.map);
  }
  const floorNodes = state.map[state.floor];
  if (!floorNodes) {
    triggerVictory();
    return;
  }

  const reachable = getReachableIndices(state.floor);
  const chosenEdges = new Set();
  for (let f = 0; f < state.pathTaken.length - 1; f += 1) {
    const fromIndex = state.pathTaken[f];
    const toIndex = state.pathTaken[f + 1];
    if (fromIndex === undefined || toIndex === undefined) continue;
    chosenEdges.add(`${f}-${fromIndex}-${f + 1}-${toIndex}`);
  }

  const { width, height, edges, nodesByFloor } = state.mapVisual;
  el.mapLinks.setAttribute("viewBox", `0 0 ${width} ${height}`);
  el.mapLinks.innerHTML = "";
  edges.forEach((edge) => {
    const fromNode = nodesByFloor[edge.from.floor][edge.from.index];
    const toNode = nodesByFloor[edge.to.floor][edge.to.index];
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", String(fromNode.x));
    line.setAttribute("y1", String(fromNode.y));
    line.setAttribute("x2", String(toNode.x));
    line.setAttribute("y2", String(toNode.y));
    const edgeKey = `${edge.from.floor}-${edge.from.index}-${edge.to.floor}-${edge.to.index}`;
    line.setAttribute("class", `map-link${chosenEdges.has(edgeKey) ? " past" : ""}`);
    el.mapLinks.appendChild(line);
  });

  el.mapNodes.innerHTML = "";
  nodesByFloor.forEach((row, floor) => {
    if (row.length > 0) {
      const floorLabel = document.createElement("div");
      floorLabel.className = "map-floor-label";
      floorLabel.textContent = `第 ${floor + 1} 层`;
      floorLabel.style.top = `${(row[0].y / height) * 100}%`;
      el.mapNodes.appendChild(floorLabel);
    }
  });

  nodesByFloor.forEach((row, floor) => {
    row.forEach((nodeData, idx) => {
      const node = state.map[floor][idx];
      const btn = document.createElement("button");
      const icon = NODE_ICON[node.type] || "•";
      const isCurrent = floor === state.floor;
      const isVisited = floor < state.floor;
      const isReachable = isCurrent && reachable.has(idx);
      const isLocked = !isVisited && !isReachable;
      btn.className = `map-node type-${node.type}${isCurrent ? " current" : ""}${isVisited ? " visited" : ""}${isLocked ? " locked" : ""}`;
      btn.style.animationDelay = `${(floor * 70 + idx * 90) % 800}ms`;
      btn.style.left = `${(nodeData.x / width) * 100}%`;
      btn.style.top = `${(nodeData.y / height) * 100}%`;
      btn.textContent = icon;
      btn.title = `${node.title}：${node.desc}`;
      btn.disabled = !isReachable;
      if (isReachable) {
        btn.addEventListener("click", () => selectNode(idx));
      }
      el.mapNodes.appendChild(btn);
    });
  });

  const cursorFloor = state.floor - 1;
  const cursorIndex = state.pathTaken[cursorFloor];
  if (cursorFloor >= 0 && cursorIndex !== undefined) {
    const nodeData = nodesByFloor[cursorFloor][cursorIndex];
    el.mapCursor.classList.remove("hidden");
    el.mapCursor.style.left = `${(nodeData.x / width) * 100}%`;
    el.mapCursor.style.top = `${(nodeData.y / height) * 100}%`;
  } else {
    el.mapCursor.classList.add("hidden");
  }

  updatePanels();
}

function selectNode(index) {
  if (state.status !== "map") return;
  const reachable = getReachableIndices(state.floor);
  if (!reachable.has(index)) return;
  const node = state.map[state.floor][index];
  if (!node) return;
  state.pathTaken[state.floor] = index;
  addLog(`你进入了【${node.title}】。`);
  if (node.type === "battle" || node.type === "elite" || node.type === "boss") {
    startBattle(node.type);
  } else {
    resolveNonCombat(node.type);
  }
}

function startBattle(type) {
  state.status = "battle";
  const base = 24 + state.floor * 6;
  const hp =
    type === "battle" ? base + randomInt(-4, 8) : type === "elite" ? base + 24 + randomInt(0, 12) : base + 62;
  const enemy = {
    type,
    name: randomPick(ENEMY_POOLS[type]),
    hp,
    maxHp: hp,
    block: 0,
    exposed: 0,
    intent: null,
  };
  state.battle = { enemy };
  if (el.enemyAvatar) {
    const icon = type === "boss" ? "🌀" : type === "elite" ? "⚔️" : "👾";
    el.enemyAvatar.textContent = icon;
    el.enemyAvatar.title = enemy.name;
  }
  resetCombatDeck();
  rollEnemyIntent();
  startPlayerTurn(true);
  saveGame();
  addLog(`敌方 ${enemy.name} 出现！`);
  renderBattle();
  showSection("battle");
}

function resetCombatDeck() {
  state.drawPile = shuffle(state.deck);
  state.hand = [];
  state.discardPile = [];
}

function drawCards(gameState, count) {
  for (let i = 0; i < count; i += 1) {
    if (gameState.drawPile.length === 0) {
      if (gameState.discardPile.length === 0) return;
      gameState.drawPile = shuffle(gameState.discardPile);
      gameState.discardPile = [];
      addLog("抽牌堆耗尽，自动洗牌。");
    }
    const cardId = gameState.drawPile.pop();
    if (!cardId) return;
    gameState.hand.push(cardId);
  }
}

function startPlayerTurn(firstTurn = false) {
  state.player.energy = state.player.maxEnergy + getPowerStat("energyPerTurn");
  state.player.block = 0;
  const extraDraw = getItemStat("drawPerTurn") + getPowerStat("drawPerTurn");
  drawCards(state, (firstTurn ? 5 : 5) + extraDraw);
  const startBlock = getItemStat("startBlock") + getPowerStat("startBlock");
  if (startBlock > 0) {
    gainPlayerBlock(startBlock, `持续效果触发：回合开始获得 ${startBlock} 护盾。`);
  }
  const healPerTurn = getPowerStat("healPerTurn");
  if (healPerTurn > 0) {
    const before = state.player.hp;
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + healPerTurn);
    addLog(`能力触发：恢复 ${state.player.hp - before} 点生命。`);
  }
  updatePanels();
  renderHand();
}

function playCard(handIndex) {
  if (state.status !== "battle") return;
  const cardId = state.hand[handIndex];
  const card = getCardByInstance(cardId);
  if (!card) return;
  if (card.cost > state.player.energy) {
    addLog("能量不足。");
    return;
  }
  state.player.energy -= card.cost;
  flashEnergyOrb();
  state.hand.splice(handIndex, 1);
  state.discardPile.push(cardId);
  addLog(`你打出了【${getCardDisplayName(cardId)}】。`);
  const visual = cardVisualMeta(card);
  if (visual.kind === "attack") {
    animateProjectile("player", "enemy", visual.icon, "attack");
  }
  card.play({ state, battle: state.battle });
  applyUpgradeBonus(cardId, { state, battle: state.battle, card });
  cleanupIfEnemyDown();
  updatePanels();
  renderBattle();
}

function dealDamageToEnemy(battle, amount) {
  if (!battle || !battle.enemy) return;
  let dmg = amount + getItemStat("attackBonus") + getPowerStat("attackBonus");
  if (battle.enemy.exposed > 0) {
    dmg += battle.enemy.exposed;
    addLog(`破绽触发，额外 +${battle.enemy.exposed} 伤害。`);
    battle.enemy.exposed = 0;
  }
  let remain = dmg;
  let blocked = 0;
  if (battle.enemy.block > 0) {
    blocked = Math.min(remain, battle.enemy.block);
    battle.enemy.block -= blocked;
    remain -= blocked;
  }
  if (remain > 0) battle.enemy.hp -= remain;
  addLog(`敌方受到 ${dmg} 点伤害。`);
  if (blocked > 0) spawnFloatText("enemy", `格挡 ${blocked}`, "block");
  if (dmg > 0) spawnFloatText("enemy", `-${dmg}`, "damage");
  if (Date.now() > fxSuppressUntil.enemy) {
    triggerHit("enemy");
    spawnImpactRing("enemy");
  }
}

function takeDamageToPlayer(amount) {
  let remain = amount;
  let blocked = 0;
  if (state.player.block > 0) {
    blocked = Math.min(remain, state.player.block);
    state.player.block -= blocked;
    remain -= blocked;
  }
  if (remain > 0) state.player.hp -= remain;
  addLog(`你受到 ${amount} 点伤害。`);
  if (blocked > 0) spawnFloatText("player", `格挡 ${blocked}`, "block");
  if (amount > 0) spawnFloatText("player", `-${amount}`, "damage");
  if (Date.now() > fxSuppressUntil.player) {
    triggerHit("player");
    spawnImpactRing("player");
  }
}

function rollEnemyIntent() {
  const enemy = state.battle.enemy;
  if (enemy.type === "battle") {
    const pool = [
      { type: "attack", value: randomInt(7, 10) },
      { type: "attack", value: randomInt(5, 7), block: 4 },
      { type: "defend", block: randomInt(6, 10) },
    ];
    enemy.intent = randomPick(pool);
    return;
  }
  if (enemy.type === "elite") {
    const pool = [
      { type: "attack", value: randomInt(11, 15) },
      { type: "attack", value: randomInt(8, 10), block: 8 },
      { type: "defend", block: randomInt(10, 14) },
    ];
    enemy.intent = randomPick(pool);
    return;
  }
  const pool = [
    { type: "attack", value: randomInt(14, 18) },
    { type: "attack", value: randomInt(10, 12), block: 12 },
    { type: "defend", block: randomInt(14, 18) },
  ];
  enemy.intent = randomPick(pool);
}

function intentText(intent) {
  if (!intent) return "-";
  if (intent.type === "attack" && intent.block) return `攻击 ${intent.value} 并获得 ${intent.block} 护盾`;
  if (intent.type === "attack") return `攻击 ${intent.value}`;
  if (intent.type === "defend") return `获得 ${intent.block} 护盾`;
  return "未知";
}

function enemyTurn() {
  const { enemy } = state.battle;
  enemy.block = 0;
  const intent = enemy.intent;
  if (intent.type === "attack") {
    let value = intent.value;
    if (state.player.hp <= state.player.maxHp * 0.35) value += 2;
    animateProjectile("enemy", "player", "💥", "attack");
    takeDamageToPlayer(value);
    if (intent.block) {
      gainEnemyBlock(intent.block, `敌方获得 ${intent.block} 点护盾。`);
    }
  } else if (intent.type === "defend") {
    gainEnemyBlock(intent.block, `敌方摆出防御姿态，护盾 +${intent.block}。`);
  }
  rollEnemyIntent();
}

function endPlayerTurn() {
  if (state.status !== "battle") return;
  const kept = [];
  state.hand.forEach((cardId) => {
    const card = CARD_LIBRARY[cardId];
    if (card?.retain) {
      kept.push(cardId);
      return;
    }
    state.discardPile.push(cardId);
  });
  state.hand = kept;
  state.player.block = 0;
  enemyTurn();
  if (state.player.hp <= 0) {
    triggerGameOver();
    return;
  }
  cleanupIfEnemyDown();
  if (state.status === "battle") {
    startPlayerTurn();
    renderBattle();
  }
}

function cleanupIfEnemyDown() {
  if (state.battle && state.battle.enemy.hp <= 0) {
    winBattle();
  }
}

function winBattle() {
  const type = state.battle.enemy.type;
  addLog(`<span class="ok">你击败了 ${state.battle.enemy.name}！</span>`);
  state.status = "reward";
  state.battle = null;
  state.player.block = 0;
  if (type === "boss") {
    advanceFloor();
    triggerVictory();
    return;
  }
  if (type === "elite") {
    state.player.maxHp += 6;
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + 10);
    addLog("精英战奖励：最大生命 +6，并恢复 10 点生命。");
    const itemPick = randomItemChoices(1)[0];
    if (itemPick) {
      addItemToRun(itemPick);
      addLog("精英战额外获得 1 件道具。");
    }
  }
  showCardReward("战斗奖励", "选择 1 张卡牌加入你的卡组。");
}

function showCardReward(title, desc) {
  state.status = "reward";
  showSection("reward");
  el.rewardTitle.textContent = title;
  el.rewardDesc.textContent = desc;
  el.rewardChoices.innerHTML = "";
  const picks = randomRewardCards(3);
  picks.forEach((cardId) => {
    const card = CARD_LIBRARY[cardId];
    const rarityLabel = RARITY_META[card.rarity]?.label || "普通";
    const ownerLabel = OWNER_META[card.owner]?.label || "中立";
    const btn = document.createElement("button");
    btn.className = `reward-card rarity-${card.rarity || "common"} owner-${card.owner || "trailblazer"}`;
    btn.innerHTML = `<strong>${card.name}</strong><p>费用 ${card.cost} · ${rarityLabel} · ${ownerLabel}</p><small>${card.text}</small>`;
    btn.addEventListener("click", () => {
      state.deck.push(cardId);
      addLog(`获得卡牌：${card.name}`);
      advanceFloor();
      renderMap();
    });
    el.rewardChoices.appendChild(btn);
  });
  el.skipRewardBtn.textContent = "跳过";
  el.skipRewardBtn.onclick = () => {
    addLog("你跳过了卡牌奖励。");
    advanceFloor();
    renderMap();
  };
}

function randomItemChoices(count) {
  const all = Object.keys(ITEM_LIBRARY);
  const available = all.filter((id) => !state.items.includes(id));
  const pool = available.length ? available : all;
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

function addItemToRun(itemId) {
  const item = ITEM_LIBRARY[itemId];
  if (!item) return false;
  if (state.items.includes(itemId)) return false;
  state.items.push(itemId);
  const eff = item.effects || {};
  if (eff.maxEnergy) {
    state.player.maxEnergy += eff.maxEnergy;
    state.player.energy = state.player.maxEnergy;
  }
  if (eff.maxHp) {
    state.player.maxHp += eff.maxHp;
    state.player.hp += eff.maxHp;
  }
  if (eff.healNow) {
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + eff.healNow);
  }
  addLog(`获得道具：${item.icon} ${item.name}`);
  updatePanels();
  return true;
}

function randomRewardCards(count) {
  const c = getCurrentCharacter();
  const basePool = c?.rewardPool?.length
    ? c.rewardPool.slice()
    : Object.values(CARD_LIBRARY)
        .filter((card) => !card.starter)
        .map((card) => card.id);
  const pool = Array.from(new Set(basePool)).filter((id) => CARD_LIBRARY[id]);
  const picked = [];
  const weightByRarity = { common: 65, rare: 25, epic: 8, legendary: 2 };
  while (picked.length < Math.min(count, pool.length)) {
    const candidates = pool.filter((id) => !picked.includes(id));
    const total = candidates.reduce((sum, id) => sum + (weightByRarity[CARD_LIBRARY[id].rarity] || 10), 0);
    let roll = rng() * total;
    let chosen = candidates[0];
    for (const id of candidates) {
      roll -= weightByRarity[CARD_LIBRARY[id].rarity] || 10;
      if (roll <= 0) {
        chosen = id;
        break;
      }
    }
    picked.push(chosen);
  }
  return picked;
}

function resolveNonCombat(type) {
  state.status = "reward";
  showSection("reward");
  el.rewardChoices.innerHTML = "";
  if (type === "rest") {
    el.rewardTitle.textContent = "列车休整";
    el.rewardDesc.textContent = "你可以选择休整回血，或升级一张卡牌强化循环。";

    const healBtn = document.createElement("button");
    healBtn.className = "reward-card";
    healBtn.textContent = "休整：恢复 30% 最大生命";
    healBtn.onclick = () => {
      const heal = Math.floor(state.player.maxHp * 0.3);
      const before = state.player.hp;
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + heal);
      addLog(`休整完成，生命恢复 ${state.player.hp - before}。`);
      advanceFloor();
      renderMap();
    };
    el.rewardChoices.appendChild(healBtn);

    const upgradable = [];
    state.deck.forEach((instanceId, idx) => {
      if (isUpgradedCard(instanceId)) return;
      const base = getBaseCardId(instanceId);
      if (upgradable.some((x) => x.base === base)) return;
      upgradable.push({ base, idx });
    });
    upgradable.slice(0, 4).forEach(({ base, idx }) => {
      const card = CARD_LIBRARY[base];
      if (!card) return;
      const btn = document.createElement("button");
      btn.className = `reward-card rarity-${card.rarity || "common"} owner-${card.owner || "trailblazer"}`;
      btn.innerHTML = `<strong>升级：${card.name} → ${card.name} +</strong><small>${card.text}</small>`;
      btn.onclick = () => {
        const upgraded = upgradeDeckCardByIndex(idx);
        if (upgraded) {
          addLog(`卡牌升级成功：${getCardDisplayName(upgraded)}。`);
        }
        advanceFloor();
        renderMap();
      };
      el.rewardChoices.appendChild(btn);
    });

    el.skipRewardBtn.textContent = "离开休整";
    el.skipRewardBtn.onclick = () => {
      addLog("你选择不进行休整。");
      advanceFloor();
      renderMap();
    };
    updatePanels();
    return;
  }
  if (type === "treasure") {
    el.rewardTitle.textContent = "黑塔奇物";
    el.rewardDesc.textContent = "你发现了奇物柜台，从三件道具中选择一件。";
    const picks = randomItemChoices(3);
    picks.forEach((itemId) => {
      const item = ITEM_LIBRARY[itemId];
      const btn = document.createElement("button");
      btn.className = "reward-card";
      btn.innerHTML = `<strong>${item.icon} ${item.name}</strong><small>${item.description}</small>`;
      btn.onclick = () => {
        addItemToRun(itemId);
        advanceFloor();
        renderMap();
      };
      el.rewardChoices.appendChild(btn);
    });
    el.skipRewardBtn.textContent = "放弃奇物";
    el.skipRewardBtn.onclick = () => {
      addLog("你谨慎地放弃了奇物。");
      advanceFloor();
      renderMap();
    };
    updatePanels();
    return;
  }
  if (type === "event") {
    const current = getCurrentCharacter();
    const signatureRare = current?.signatureRare || "finale";
    const signatureCard = CARD_LIBRARY[signatureRare];
    el.rewardTitle.textContent = "宇宙奇遇";
    const mode = randomPick(["risk", "trade", "blessing", "item"]);
    if (mode === "risk") {
      el.rewardDesc.textContent = `你遇到一位神秘旅者：失去 10 生命，换取一张稀有卡【${signatureCard?.name || "列车终点一击"}】。`;
      const gainBtn = document.createElement("button");
      gainBtn.className = "reward-card";
      gainBtn.textContent = "接受交易";
      gainBtn.onclick = () => {
        state.player.hp -= 10;
        state.deck.push(signatureRare);
        addLog(`你支付了 10 生命，获得 ${signatureCard?.name || "列车终点一击"}。`);
        if (state.player.hp <= 0) {
          triggerGameOver();
          return;
        }
        advanceFloor();
        renderMap();
      };
      el.rewardChoices.appendChild(gainBtn);
    } else if (mode === "trade") {
      el.rewardDesc.textContent = "旧货商递来强化零件：删除 1 张【开拓击】并恢复 12 生命。";
      const btn = document.createElement("button");
      btn.className = "reward-card";
      btn.textContent = "进行改装";
      btn.onclick = () => {
        removeOneFromDeck("strike");
        const before = state.player.hp;
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + 12);
        addLog(`你删除了 1 张开拓击，恢复 ${state.player.hp - before} 点生命。`);
        advanceFloor();
        renderMap();
      };
      el.rewardChoices.appendChild(btn);
    } else {
      if (mode === "item") {
        el.rewardDesc.textContent = "巡海游商拿出三件道具：任选其一加入收藏。";
        const itemPicks = randomItemChoices(3);
        itemPicks.forEach((itemId) => {
          const item = ITEM_LIBRARY[itemId];
          const btn = document.createElement("button");
          btn.className = "reward-card";
          btn.innerHTML = `<strong>${item.icon} ${item.name}</strong><small>${item.description}</small>`;
          btn.onclick = () => {
            addItemToRun(itemId);
            advanceFloor();
            renderMap();
          };
          el.rewardChoices.appendChild(btn);
        });
      } else {
        el.rewardDesc.textContent = "巡海游商送上祝福：从三张卡中选择一张加入卡组。";
        const picks = randomRewardCards(3);
        picks.forEach((cardId) => {
          const card = CARD_LIBRARY[cardId];
          const btn = document.createElement("button");
        const rarityLabel = RARITY_META[card.rarity]?.label || "普通";
        const ownerLabel = OWNER_META[card.owner]?.label || "中立";
        btn.className = `reward-card rarity-${card.rarity || "common"} owner-${card.owner || "trailblazer"}`;
        btn.innerHTML = `<strong>${card.name}</strong><small>${rarityLabel} · ${ownerLabel} · ${card.text}</small>`;
          btn.onclick = () => {
            state.deck.push(cardId);
            addLog(`你接受祝福，获得 ${card.name}。`);
            advanceFloor();
            renderMap();
          };
          el.rewardChoices.appendChild(btn);
        });
      }
    }
    el.skipRewardBtn.textContent = "离开";
    el.skipRewardBtn.onclick = () => {
      addLog("你选择继续前进。");
      advanceFloor();
      renderMap();
    };
    updatePanels();
    return;
  }
}

function removeOneFromDeck(cardId) {
  const idx = state.deck.findIndex((id) => getBaseCardId(id) === getBaseCardId(cardId));
  if (idx < 0) return null;
  const removedInstance = state.deck[idx];
  const removedBase = getBaseCardId(removedInstance);
  state.deck.splice(idx, 1);
  const removeFromPile = (pile) => {
    const p = pile.findIndex((id) => getBaseCardId(id) === removedBase);
    if (p >= 0) pile.splice(p, 1);
  };
  removeFromPile(state.drawPile);
  removeFromPile(state.hand);
  removeFromPile(state.discardPile);
  const name = getCardByInstance(removedInstance)?.name || removedBase;
  return name;
}

function upgradeDeckCardByIndex(deckIndex) {
  const current = state.deck[deckIndex];
  if (!current || isUpgradedCard(current)) return null;
  const upgraded = toUpgradedCardId(current);
  state.deck[deckIndex] = upgraded;
  const base = getBaseCardId(current);
  const upgradePileCopy = (pile) => {
    const idx = pile.findIndex((id) => id === current || id === base);
    if (idx >= 0 && !isUpgradedCard(pile[idx])) {
      pile[idx] = toUpgradedCardId(pile[idx]);
    }
  };
  upgradePileCopy(state.drawPile);
  upgradePileCopy(state.hand);
  upgradePileCopy(state.discardPile);
  return upgraded;
}

function renderHand() {
  el.hand.innerHTML = "";
  const cardCount = state.hand.length;
  state.hand.forEach((cardId, idx) => {
    const card = getCardByInstance(cardId);
    if (!card) return;
    const node = el.cardTemplate.content.firstElementChild.cloneNode(true);
    const visual = cardVisualMeta(card);
    const rarityPair = RARITY_COLORS[card.rarity] || RARITY_COLORS.common;
    const ownerPair = OWNER_COLORS[card.owner] || OWNER_COLORS.trailblazer;
    const offset = idx - (cardCount - 1) / 2;
    const rotate = offset * 5;
    const lift = Math.abs(offset) * 5;
    node.style.setProperty("--rot", `${rotate}deg`);
    node.style.setProperty("--lift", `${lift}px`);
    node.style.setProperty("--deal-delay", `${idx * 40}ms`);
    node.style.setProperty("--rarity-a", rarityPair[0]);
    node.style.setProperty("--rarity-b", rarityPair[1]);
    node.style.setProperty("--owner-a", ownerPair[0]);
    node.style.setProperty("--owner-b", ownerPair[1]);
    node.classList.add(visual.kind, `rarity-${card.rarity || "common"}`, `owner-${card.owner || "trailblazer"}`);
    node.querySelector(".card-art-icon").textContent = visual.icon;
    node.querySelector(".card-type-badge").textContent =
      visual.kind === "attack" ? "攻击" : visual.kind === "power" ? "能力" : "技能";
    node.querySelector(".card-cost").textContent = card.cost;
    node.querySelector(".card-name").textContent = getCardDisplayName(cardId);
    node.querySelector(".card-text").textContent = getCardDisplayText(cardId, card);
    node.disabled = card.cost > state.player.energy;
    node.onclick = () => playCard(idx);
    el.hand.appendChild(node);
  });
}

function renderBattle() {
  if (!state.battle) return;
  const enemy = state.battle.enemy;
  el.enemyName.textContent = enemy.name;
  el.enemyHp.textContent = `${Math.max(0, enemy.hp)} / ${enemy.maxHp}`;
  if (el.enemyHpBar) {
    const ratio = Math.max(0, Math.min(100, (enemy.hp / enemy.maxHp) * 100));
    el.enemyHpBar.style.width = `${ratio}%`;
  }
  el.enemyBlock.textContent = enemy.block;
  el.enemyIntent.textContent = intentText(enemy.intent);
  renderHand();
  updatePanels();
}

function advanceFloor() {
  state.floor += 1;
  state.status = "map";
  state.player.block = 0;
  state.player.energy = state.player.maxEnergy;
  updatePanels();
}

function triggerGameOver() {
  state.status = "gameover";
  showSection("reward");
  el.rewardTitle.textContent = "开拓失败";
  el.rewardDesc.textContent = "列车偏离航线，本次开拓结束。";
  el.rewardChoices.innerHTML = "";
  el.skipRewardBtn.textContent = "返回主菜单";
  el.skipRewardBtn.onclick = () => {
    clearSaveGame(state.saveSlotId);
    showStartMenu();
  };
  addLog('<span class="danger">你的生命归零，挑战失败。</span>');
  updatePanels();
}

function triggerVictory() {
  state.status = "victory";
  showSection("reward");
  el.rewardTitle.textContent = "开拓成功";
  el.rewardDesc.textContent = "你击碎了星核回响，完成本轮远征。";
  el.rewardChoices.innerHTML = "";
  el.skipRewardBtn.textContent = "返回主菜单";
  el.skipRewardBtn.onclick = () => {
    clearSaveGame(state.saveSlotId);
    showStartMenu();
  };
  addLog('<span class="ok">你获得了胜利！</span>');
  updatePanels();
}

function bindEvents() {
  el.endTurnBtn.addEventListener("click", endPlayerTurn);
  el.singleModeBtn.addEventListener("click", showCharacterMenu);
  el.loadMenuBtn.addEventListener("click", renderLoadMenu);
  el.backFromLoadBtn.addEventListener("click", showStartMenu);
  el.backFromCodexBtn.addEventListener("click", showStartMenu);
  el.backToMenuBtn.addEventListener("click", showStartMenu);
  el.startSlotSelect.addEventListener("change", () => {
    state.saveSlotId = Number(el.startSlotSelect.value) || 1;
  });
  el.settingsBtn.addEventListener("click", () => {
    alert("设置功能开发中：后续可加入音量、分辨率和动画强度选项。");
  });
  el.codexBtn.addEventListener("click", renderCodexMenu);
  el.codexSearch.addEventListener("input", () => {
    codexState.query = el.codexSearch.value || "";
    if (codexState.mode === "cards") renderCodexView();
  });
  el.codexTypeFilter.addEventListener("change", () => {
    codexState.type = el.codexTypeFilter.value;
    if (codexState.mode === "cards") renderCodexView();
  });
  el.codexRarityFilter.addEventListener("change", () => {
    codexState.rarity = el.codexRarityFilter.value;
    if (codexState.mode === "cards") renderCodexView();
  });
  el.codexCostFilter.addEventListener("change", () => {
    codexState.cost = el.codexCostFilter.value;
    if (codexState.mode === "cards") renderCodexView();
  });
  el.codexOwnerFilter.addEventListener("change", () => {
    codexState.owner = el.codexOwnerFilter.value;
    if (codexState.mode === "cards") renderCodexView();
  });
  el.codexModeCardsBtn.addEventListener("click", () => {
    codexState.mode = "cards";
    renderCodexView();
  });
  el.codexModeItemsBtn.addEventListener("click", () => {
    codexState.mode = "items";
    renderCodexView();
  });
  el.codexModeEnemiesBtn.addEventListener("click", () => {
    codexState.mode = "enemies";
    renderCodexView();
  });
  el.codexModeCharactersBtn.addEventListener("click", () => {
    codexState.mode = "characters";
    renderCodexView();
  });
  el.quitBtn.addEventListener("click", () => {
    window.close();
  });
  el.startRunBtn.addEventListener("click", () => {
    if (!state.characterId) return;
    startRun(state.characterId);
  });
}

function init() {
  bindEvents();
  showStartMenu();
}

init();
