(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  // Horizontal 16:9 widescreen logical dimensions
  const W = 1120;
  const H = 630;
  const GROUND_H = 74;
  const PLAY_H = H - GROUND_H;

  // UI elements
  const stageWrap = document.getElementById("stageWrap");
  const flightHud = document.getElementById("flightHud");
  const stageHudPlate = document.getElementById("stageHudPlate");
  const hudStageName = document.getElementById("hudStageName");
  const hudStageFlag = document.getElementById("hudStageFlag");
  const stageProgressBar = document.getElementById("stageProgressBar");
  const hudStageProgress = document.getElementById("hudStageProgress");
  const scoreValueEl = document.getElementById("scoreValue");
  const multiplierBadge = document.getElementById("multiplierBadge");
  const shieldBadge = document.getElementById("shieldBadge");
  const weaponBadge = document.getElementById("weaponBadge");
  const weaponIconSlot = document.getElementById("weaponIconSlot");
  const weaponLabelText = document.getElementById("weaponLabelText");
  const weaponTimerFill = document.getElementById("weaponTimerFill");
  const dogfightVitals = document.getElementById("dogfightVitals");
  const armorBarBox = document.getElementById("armorBarBox");
  const hudArmorText = document.getElementById("hudArmorText");
  const hudArmorFill = document.getElementById("hudArmorFill");
  const hudArmorGhost = document.getElementById("hudArmorGhost");
  const rocketStatBox = document.getElementById("rocketStatBox");
  const hudRocketCount = document.getElementById("hudRocketCount");
  const collectStatItem = document.getElementById("collectStatItem");
  const coinStatItem = document.getElementById("coinStatItem");
  const hudCollectCount = document.getElementById("hudCollectCount");
  const hudCoinCount = document.getElementById("hudCoinCount");

  const mobileControlsLayer = document.getElementById("mobileControlsLayer");
  const virtualJoystick = document.getElementById("virtualJoystick");
  const joystickKnob = document.getElementById("joystickKnob");
  const classicFlapBtn = document.getElementById("classicFlapBtn");
  const autoFireToggleBtn = document.getElementById("autoFireToggleBtn");
  const dogfightActionPad = document.getElementById("dogfightActionPad");
  const dogfightLoopBtn = document.getElementById("dogfightLoopBtn");
  const touchLoopLabel = document.getElementById("touchLoopLabel");
  const dogfightRocketBtn = document.getElementById("dogfightRocketBtn");
  const touchRocketCount = document.getElementById("touchRocketCount");
  const dogfightFireBtn = document.getElementById("dogfightFireBtn");
  const classicActionPad = document.getElementById("classicActionPad");
  const classicLoopBtn = document.getElementById("classicLoopBtn");
  const touchClassicLoopLabel = document.getElementById("touchClassicLoopLabel");
  const classicFireBtn = document.getElementById("classicFireBtn");

  const phaseBanner = document.getElementById("phaseBanner");
  const phaseBannerKicker = document.getElementById("phaseBannerKicker");
  const phaseBannerTitle = document.getElementById("phaseBannerTitle");
  const phaseBannerBonus = document.getElementById("phaseBannerBonus");

  const startScreenOverlay = document.getElementById("startScreenOverlay");
  const startPilotRank = document.getElementById("startPilotRank");
  const startPilotName = document.getElementById("startPilotName");
  const quickLoginForm = document.getElementById("quickLoginForm");
  const quickCallsignInput = document.getElementById("quickCallsignInput");
  const startCoinsEl = document.getElementById("startCoins");
  const startBestScoreEl = document.getElementById("startBestScore");
  const startFullscreenBtn = document.getElementById("startFullscreenBtn");
  const startMuteBtn = document.getElementById("startMuteBtn");
  const startMuteIcon = document.getElementById("startMuteIcon");

  const modeClassicBtn = document.getElementById("modeClassicBtn");
  const modeDogfightBtn = document.getElementById("modeDogfightBtn");
  const pickerSectionTitle = document.getElementById("pickerSectionTitle");
  const stageCycleRow = document.getElementById("stageCycleRow");
  const dogfightModeNote = document.getElementById("dogfightModeNote");
  const prevStageBtn = document.getElementById("prevStageBtn");
  const nextStageBtn = document.getElementById("nextStageBtn");
  const selectedStageTitle = document.getElementById("selectedStageTitle");
  const selectedStageMeta = document.getElementById("selectedStageMeta");
  const selectedLiveryLabel = document.getElementById("selectedLiveryLabel");

  const navGarageBtn = document.getElementById("navGarageBtn");
  const navTrophiesBtn = document.getElementById("navTrophiesBtn");
  const startMatchBtn = document.getElementById("startMatchBtn");
  const navProfileBtn = document.getElementById("navProfileBtn");
  const navSettingsBtn = document.getElementById("navSettingsBtn");

  const garageModal = document.getElementById("garageModal");
  const garageCoinBalance = document.getElementById("garageCoinBalance");
  const tabLiveriesBtn = document.getElementById("tabLiveriesBtn");
  const tabShopBtn = document.getElementById("tabShopBtn");
  const garageSubText = document.getElementById("garageSubText");
  const liveryGrid = document.getElementById("liveryGrid");
  const shopGrid = document.getElementById("shopGrid");
  const trophiesModal = document.getElementById("trophiesModal");
  const trophiesSummary = document.getElementById("trophiesSummary");
  const trophiesGrid = document.getElementById("trophiesGrid");
  const profileModal = document.getElementById("profileModal");
  const profileForm = document.getElementById("profileForm");
  const profileNameInput = document.getElementById("profileNameInput");
  const profileSquadronSelect = document.getElementById("profileSquadronSelect");
  const profRank = document.getElementById("profRank");
  const profBest = document.getElementById("profBest");
  const profCoins = document.getElementById("profCoins");
  const profFlights = document.getElementById("profFlights");
  const profSectors = document.getElementById("profSectors");
  const profStages = document.getElementById("profStages");

  const settingsModal = document.getElementById("settingsModal");
  const settingSoundToggle = document.getElementById("settingSoundToggle");
  const settingShakeToggle = document.getElementById("settingShakeToggle");
  const settingFxToggle = document.getElementById("settingFxToggle");
  const settingTouchControlsToggle = document.getElementById("settingTouchControlsToggle");
  const settingFullscreenToggle = document.getElementById("settingFullscreenToggle");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const readyOverlay = document.getElementById("readyOverlay");
  const readyStageRoundel = document.getElementById("readyStageRoundel");
  const readyStageTag = document.getElementById("readyStageTag");
  const readyStageGoal = document.getElementById("readyStageGoal");
  const readyControlsLine = document.getElementById("readyControlsLine");
  const readyStartBtn = document.getElementById("readyStartBtn");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const resumeBtn = document.getElementById("resumeBtn");
  const pauseToMenuBtn = document.getElementById("pauseToMenuBtn");

  const gameOverOverlay = document.getElementById("gameOverOverlay");
  const finalScoreEl = document.getElementById("finalScore");
  const finalBestScoreEl = document.getElementById("finalBestScore");
  const finalDetailsLabel = document.getElementById("finalDetailsLabel");
  const finalDetailsEl = document.getElementById("finalDetails");
  const finalCoinsEarnedEl = document.getElementById("finalCoinsEarned");
  const finalStageLabel = document.getElementById("finalStageLabel");
  const finalStageEl = document.getElementById("finalStage");
  const finalStageFlagEl = document.getElementById("finalStageFlag");
  const medalBadgeEl = document.getElementById("medalBadge");
  const medalTitleEl = document.getElementById("medalTitle");
  const newRecordBadgeEl = document.getElementById("newRecordBadge");
  const restartBtn = document.getElementById("restartBtn");
  const gameOverToMenuBtn = document.getElementById("gameOverToMenuBtn");

  const fullscreenHudBtn = document.getElementById("fullscreenHudBtn");
  const menuQuickBtn = document.getElementById("menuQuickBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const pauseIcon = document.getElementById("pauseIcon");
  const muteBtn = document.getElementById("muteBtn");
  const muteIcon = document.getElementById("muteIcon");
  const rotateOverlay = document.getElementById("rotateOverlay");
  const dismissRotateBtn = document.getElementById("dismissRotateBtn");

  const STORAGE_KEY = "asas_de_ferro_save_v3";

  // Physics & horizontal widescreen constants (mutable via Central de Edição / Studio)
  let GRAVITY = 1120;
  let FLAP_IMPULSE = -378;
  let MAX_FALL_SPEED = 560;
  let OBSTACLE_WIDTH = 78;
  let OBSTACLE_SPACING = 310;
  let DOGFIGHT_MOVE_SPEED = 520;
  let DOGFIGHT_ACCEL = 20;
  let DOGFIGHT_DRAG = 10.5;
  let LOOP_DURATION = 0.72;
  let LOOP_COOLDOWN = 2.0;
  let LOOP_RADIUS = 82;

  // Strict platform input detection: Mobile = touch controls (analog + buttons only), PC = keyboard only
  function isTouchMobileDevice() {
    return Boolean(
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
        (navigator.maxTouchPoints || 0) > 0 ||
        "ontouchstart" in window
    );
  }

  // 5 Historical WWII Stages
  const STAGES = [
    {
      id: 1,
      shortName: "França",
      name: "França · Normandia & Paris",
      landmark: "france",
      defenseStyle: "bunker",
      weather: "clear",
      isNight: false,
      targetSectors: 32,
      baseSpeed: 266,
      gap: 178,
      flakRate: 2.2,
      skyTop: [78, 106, 132],
      skyMid: [124, 148, 170],
      skyLow: [188, 192, 184],
      searchlightAlpha: 0.08,
      groundMain: "#383728",
      groundTop: "#756d4c",
    },
    {
      id: 2,
      shortName: "Reino Unido",
      name: "Reino Unido · Batalha de Londres",
      landmark: "britain",
      defenseStyle: "blitz",
      weather: "fog",
      isNight: true,
      targetSectors: 40,
      baseSpeed: 266,
      gap: 164,
      flakRate: 1.45,
      skyTop: [10, 18, 36],
      skyMid: [24, 35, 60],
      skyLow: [58, 66, 88],
      searchlightAlpha: 0.24,
      groundMain: "#24282e",
      groundTop: "#49515c",
    },
    {
      id: 3,
      shortName: "Norte da África",
      name: "Egito · El Alamein",
      landmark: "africa",
      defenseStyle: "desert",
      weather: "sand",
      isNight: false,
      targetSectors: 44,
      baseSpeed: 288,
      gap: 156,
      flakRate: 1.25,
      skyTop: [72, 46, 32],
      skyMid: [158, 92, 48],
      skyLow: [224, 158, 82],
      searchlightAlpha: 0.05,
      groundMain: "#5e462a",
      groundTop: "#b88e52",
    },
    {
      id: 4,
      shortName: "Stalingrado",
      name: "URSS · Frente de Stalingrado",
      landmark: "stalingrad",
      defenseStyle: "winter",
      weather: "snow",
      isNight: false,
      targetSectors: 48,
      baseSpeed: 306,
      gap: 148,
      flakRate: 0.95,
      skyTop: [24, 34, 48],
      skyMid: [66, 74, 88],
      skyLow: [156, 98, 72],
      searchlightAlpha: 0.14,
      groundMain: "#363d46",
      groundTop: "#bcc9d6",
    },
    {
      id: 5,
      shortName: "Alemanha",
      name: "Alemanha · Berlim",
      landmark: "germany",
      defenseStyle: "flak",
      weather: "storm",
      isNight: true,
      targetSectors: Infinity,
      baseSpeed: 324,
      gap: 140,
      flakRate: 0.65,
      skyTop: [18, 12, 28],
      skyMid: [54, 24, 48],
      skyLow: [134, 44, 54],
      searchlightAlpha: 0.26,
      groundMain: "#221a1e",
      groundTop: "#573838",
    },
  ];

  // Aircraft Liveries (Garage with Coin Prices — vibrant 2.5D palettes)
  const LIVERIES = [
    {
      id: "spitfire",
      name: "Spitfire Oliva",
      desc: "Camuflagem padrão aliada com listras de invasão.",
      price: 0,
      top: "#587544",
      mid: "#3e5730",
      belly: "#9cb0a0",
      wing: "#4c693c",
      spinner: "#f0c44d",
      spinnerTip: "#d4332a",
      sharkTeeth: false,
    },
    {
      id: "shark",
      name: "Tubarão do Pacífico",
      desc: "Aço naval azulado com pintura de mandíbula no nariz.",
      price: 80,
      top: "#376591",
      mid: "#234669",
      belly: "#b2c2cf",
      wing: "#2e5880",
      spinner: "#e64a35",
      spinnerTip: "#f7f3e6",
      sharkTeeth: true,
    },
    {
      id: "crimson",
      name: "Barão Escarlate",
      desc: "Fuselagem carmesim com detalhes em ouro de combate.",
      price: 160,
      top: "#c42c24",
      mid: "#871914",
      belly: "#4f4644",
      wing: "#a8241d",
      spinner: "#f7d06b",
      spinnerTip: "#1c1816",
      sharkTeeth: false,
    },
    {
      id: "nighthawk",
      name: "Falcão Noturno",
      desc: "Pintura tática preta para ataques noturnos.",
      price: 250,
      top: "#2d3645",
      mid: "#1b212b",
      belly: "#141820",
      wing: "#242c38",
      spinner: "#f2c344",
      spinnerTip: "#465163",
      sharkTeeth: false,
    },
  ];

  // Shop Upgrades (spend accumulated coins)
  const SHOP_UPGRADES = [
    {
      id: "damage",
      name: "Munição Perfurante",
      desc: "Aumenta o dano das balas para quebrar barreiras e abater inimigos mais rápido.",
      maxLevel: 3,
      basePrice: 70,
      stepPrice: 60,
    },
    {
      id: "startShield",
      name: "Blindagem de Hangar",
      desc: "Comece cada missão já equipado com um escudo protetor ativo.",
      maxLevel: 1,
      basePrice: 120,
      stepPrice: 0,
    },
    {
      id: "magnet",
      name: "Ímã de Suprimentos",
      desc: "Atrai moedas e medalhas próximas automaticamente para o seu avião.",
      maxLevel: 2,
      basePrice: 90,
      stepPrice: 90,
    },
    {
      id: "coinBonus",
      name: "Bônus de Esquadrão",
      desc: "+25% de moedas extras ganhas em recompensas por nível.",
      maxLevel: 3,
      basePrice: 100,
      stepPrice: 80,
    },
  ];

  // Trophies
  const TROPHIES = [
    {
      id: "first_flight",
      icon: "✈",
      title: "Batismo de Fogo",
      desc: "Complete sua primeira missão de voo.",
    },
    {
      id: "collector_10",
      icon: "★",
      title: "Caçador de Suprimentos",
      desc: "Colete 10 itens ao longo das missões.",
    },
    {
      id: "blitz_unlock",
      icon: "🔦",
      title: "Guardião de Londres",
      desc: "Avance até a Fase 2 (Reino Unido).",
    },
    {
      id: "ruhr_unlock",
      icon: "🏜",
      title: "Raposa do Deserto",
      desc: "Avance até a Fase 3 (Norte da África).",
    },
    {
      id: "berlin_unlock",
      icon: "✠",
      title: "Asa Imortal",
      desc: "Alcance a Fase 5 (Alemanha · Berlim).",
    },
    {
      id: "score_2000",
      icon: "🏆",
      title: "Ás Condecorado",
      desc: "Atinja 2.000 pontos em uma única partida.",
    },
    {
      id: "dogfight_ace15",
      icon: "🎯",
      title: "Ás da Metralhadora",
      desc: "Abata 15 aeronaves no modo Combate Aéreo.",
    },
    {
      id: "boss_slayer",
      icon: "💥",
      title: "Caçador de Bombardeiros",
      desc: "Destrua um Bombardeiro Pesado em Combate Aéreo.",
    },
  ];

  const WEAPON_SYSTEMS = {
    standard: { label: "🔫 .50 CAL", cooldown: 0.15 },
    spread: { label: "⚡ TIRO TRIPLO", cooldown: 0.14 },
    cannon: { label: "◆ CANHÃO 20MM", cooldown: 0.22 },
    rapid: { label: "◈ RAJADA RÁPIDA", cooldown: 0.075 },
  };

  const BOSS_SPECS = [
    {
      name: "Focke-Wulf Fw 200 Condor",
      top: "#4d5a38",
      bot: "#333c29",
      accent: "#f0be32",
      wingSpan: 92,
    },
    {
      name: "Heinkel He 177 Greif",
      top: "#303d4d",
      bot: "#1d2530",
      accent: "#ff6647",
      wingSpan: 92,
    },
    {
      name: "Junkers Ju 290 Desert",
      top: "#caa66c",
      bot: "#6e5229",
      accent: "#f2cb72",
      wingSpan: 94,
    },
    {
      name: "Junkers Ju 390 Inverno",
      top: "#e0e8ef",
      bot: "#5d6c78",
      accent: "#8fd4ff",
      wingSpan: 98,
    },
    {
      name: "Messerschmitt Me 264 Amerika",
      top: "#6e2227",
      bot: "#1c1316",
      accent: "#ff5a36",
      wingSpan: 102,
    },
  ];

  // Collectibles (aligned with 2.5D Merit 1944 Coin & 8 Faceted Crystal Power-ups)
  const ITEM_TYPES = {
    coin: { label: "Moeda de Ouro", points: 25, coins: 10, symbol: "¢", color: "#ffd85e", ring: "#fff1a8", textColor: "#ffe47a" },
    medal: { label: "Estrela de Honra", points: 100, coins: 5, symbol: "★", color: "#ffd23f", ring: "#fff1a3", textColor: "#ffe78f" },
    combo: { label: "Rádio Tático 2X", points: 150, coins: 5, symbol: "2X", color: "#ff8c1f", ring: "#ffce73", textColor: "#ffbe73" },
    shield: { label: "Escudo Protetor", points: 50, coins: 5, symbol: "🛡", color: "#3ac0ff", ring: "#a6ecff", textColor: "#8fe0ff" },
    repair: { label: "Kit de Reparo", points: 75, coins: 5, symbol: "✚", color: "#3de374", ring: "#a8ffc2", textColor: "#9ef5ae" },
    spread: { label: "Tiro Triplo + Foguete", points: 100, coins: 8, symbol: "⚡", color: "#ff6b3d", ring: "#ffbe94", textColor: "#ffb8a1" },
    cannon: { label: "Canhão 20mm", points: 100, coins: 8, symbol: "◆", color: "#5496ff", ring: "#a8d0ff", textColor: "#a8c7ff" },
    rapid: { label: "Rajada Rápida", points: 100, coins: 8, symbol: "◈", color: "#36ebd8", ring: "#a6fff4", textColor: "#96fff0" },
    ace: { label: "Insígnia de Ás", points: 300, coins: 20, symbol: "✠", color: "#f0353d", ring: "#ff8f8f", textColor: "#ff9b8f" },
  };

  // Balanced 5-Stage Collectible Distribution Profiles (progressively scaled from Stage 1 to Stage 5)
  const STAGE_LOOT_PROFILES = {
    1: {
      maxActive: 2,
      supplyInterval: [14.5, 18.0],
      dropBonus: 0.0,
      powerupCooldown: 9.0,
      classicPowerupSectors: 5,
      classicCooldown: 7.5,
      classicWeights: { coin: 46, medal: 20, shield: 18, combo: 11, ace: 5 },
      combatWeights: { coin: 36, medal: 11, spread: 14, cannon: 7, rapid: 8, shield: 11, repair: 6, combo: 5, ace: 2 },
    },
    2: {
      maxActive: 2,
      supplyInterval: [13.2, 16.8],
      dropBonus: 0.03,
      powerupCooldown: 8.2,
      classicPowerupSectors: 4,
      classicCooldown: 6.8,
      classicWeights: { coin: 40, medal: 19, shield: 19, combo: 15, ace: 7 },
      combatWeights: { coin: 30, medal: 10, spread: 14, cannon: 10, rapid: 13, shield: 10, repair: 8, combo: 7, ace: 4 },
    },
    3: {
      maxActive: 3,
      supplyInterval: [12.0, 15.2],
      dropBonus: 0.06,
      powerupCooldown: 7.4,
      classicPowerupSectors: 4,
      classicCooldown: 6.2,
      classicWeights: { coin: 36, medal: 18, shield: 20, combo: 17, ace: 9 },
      combatWeights: { coin: 25, medal: 9, spread: 12, cannon: 16, rapid: 12, shield: 10, repair: 11, combo: 7, ace: 6 },
    },
    4: {
      maxActive: 3,
      supplyInterval: [11.0, 14.0],
      dropBonus: 0.09,
      powerupCooldown: 6.8,
      classicPowerupSectors: 3,
      classicCooldown: 5.6,
      classicWeights: { coin: 32, medal: 17, shield: 22, combo: 18, ace: 11 },
      combatWeights: { coin: 22, medal: 8, spread: 12, cannon: 17, rapid: 14, shield: 11, repair: 13, combo: 8, ace: 7 },
    },
    5: {
      maxActive: 3,
      supplyInterval: [10.0, 13.0],
      dropBonus: 0.12,
      powerupCooldown: 6.0,
      classicPowerupSectors: 3,
      classicCooldown: 5.0,
      classicWeights: { coin: 28, medal: 16, shield: 22, combo: 20, ace: 14 },
      combatWeights: { coin: 19, medal: 8, spread: 13, cannon: 18, rapid: 15, shield: 11, repair: 14, combo: 9, ace: 9 },
    },
  };

  function getStageLootProfile() {
    const id = Math.max(1, Math.min(5, getCurrentStage().id || 1));
    return STAGE_LOOT_PROFILES[id] || STAGE_LOOT_PROFILES[1];
  }

  function pickWeightedLoot(rawWeights, lastType) {
    let total = 0;
    const entries = [];
    for (const key of Object.keys(rawWeights)) {
      let w = rawWeights[key];
      if (w <= 0) continue;
      // Anti-repetition: halve weight if same non-coin item dropped immediately before
      if (key !== "coin" && key === lastType) w *= 0.45;
      total += w;
      entries.push([key, w]);
    }
    if (total <= 0) return "coin";
    let r = Math.random() * total;
    for (const [key, w] of entries) {
      r -= w;
      if (r <= 0) return key;
    }
    return entries[entries.length - 1][0];
  }

  // Persistent save data
  function loadSave() {
    const defaults = {
      callsign: "Piloto Convidado",
      squadron: "Esquadrão Águia",
      selectedMode: "classic",
      bestScore: 0,
      coins: 0,
      unlockedStage: 1,
      selectedStage: 1,
      unlockedDogfightStage: 1,
      selectedDogfightStage: 1,
      liveryId: "spitfire",
      ownedLiveries: ["spitfire"],
      upgrades: {
        damage: 0,
        startShield: 0,
        magnet: 0,
        coinBonus: 0,
      },
      flights: 0,
      lifetimeSectors: 0,
      lifetimeItems: 0,
      dogfightKills: 0,
      bossKills: 0,
      trophies: [],
      muted: false,
      shake: true,
      fx: true,
      touchControls: true,
      autoFire: false,
      fullscreen: false,
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        ...parsed,
        ownedLiveries: Array.isArray(parsed.ownedLiveries) ? parsed.ownedLiveries : defaults.ownedLiveries,
        upgrades: { ...defaults.upgrades, ...(parsed.upgrades || {}) },
      };
    } catch {
      return defaults;
    }
  }

  let saveData = loadSave();

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch {
      // Ignore storage quota issues
    }
  }

  // Web Audio Engine (with High-Fidelity Multi-Layer Merlin V12 Propeller Engine Synth)
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.noiseBuffer = null;
      this.pinkNoiseBuffer = null;
      this.masterComp = null;
      this.masterGain = null;
      this.engine = null;
      this.engineInitialized = false;
    }

    ensureContext() {
      if (saveData.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        // Warm master dynamics compressor so continuous engine never clips or masks combat SFX
        this.masterComp = this.ctx.createDynamicsCompressor();
        this.masterComp.threshold.value = -14;
        this.masterComp.knee.value = 14;
        this.masterComp.ratio.value = 3.8;
        this.masterComp.attack.value = 0.008;
        this.masterComp.release.value = 0.16;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.92;
        this.masterComp.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        // 1-second white noise buffer (explosions / impacts)
        const sr = this.ctx.sampleRate;
        this.noiseBuffer = this.ctx.createBuffer(1, sr, sr);
        const wData = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < sr; i++) wData[i] = Math.random() * 2 - 1;

        // 3-second seamless Paul Kellet pink noise buffer (warm organic airflow & prop chop)
        const pLen = sr * 3;
        this.pinkNoiseBuffer = this.ctx.createBuffer(1, pLen, sr);
        const pData = this.pinkNoiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < pLen; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        }
        // Crossfade last 2048 samples into first 2048 samples for zero-click seamless looping
        const fadeN = Math.min(2048, Math.floor(pLen * 0.05));
        for (let i = 0; i < fadeN; i++) {
          const t = i / fadeN;
          pData[pLen - fadeN + i] = pData[pLen - fadeN + i] * (1 - t) + pData[i] * t;
        }
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    makeWarmDriveCurve(amount = 2.4) {
      const n = 512;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        curve[i] = Math.tanh(x * amount);
      }
      return curve;
    }

    ensureEngineRig() {
      if (this.engineInitialized) return this.engine;
      const ac = this.ensureContext();
      if (!ac || ac.state === "suspended") return null;

      const now = ac.currentTime;
      const engineBus = ac.createGain();
      engineBus.gain.setValueAtTime(1.0, now);

      const engineMasterGain = ac.createGain();
      engineMasterGain.gain.setValueAtTime(0.0001, now);

      // Gentle master engine warmth EQ (tames harsh upper-mids so long flights never fatigue ears)
      const masterTone = ac.createBiquadFilter();
      masterTone.type = "lowpass";
      masterTone.frequency.setValueAtTime(1450, now);
      masterTone.Q.setValueAtTime(0.7, now);

      engineBus.connect(masterTone);
      masterTone.connect(engineMasterGain);
      engineMasterGain.connect(this.masterComp || ac.destination);

      // LAYER 1: Dual Detuned V12 Cylinder Firing Oscillators -> Warm Soft-Clip Exhaust Manifold
      const v12OscA = ac.createOscillator();
      const v12OscB = ac.createOscillator();
      v12OscA.type = "sawtooth";
      v12OscB.type = "sawtooth";
      v12OscA.frequency.setValueAtTime(64, now);
      v12OscB.frequency.setValueAtTime(64.5, now);

      const v12PreGain = ac.createGain();
      v12PreGain.gain.setValueAtTime(0.42, now);

      const exhaustDrive = ac.createWaveShaper();
      exhaustDrive.curve = this.makeWarmDriveCurve(2.35);
      exhaustDrive.oversample = "2x";

      const exhaustFilter = ac.createBiquadFilter();
      exhaustFilter.type = "lowpass";
      exhaustFilter.frequency.setValueAtTime(240, now);
      exhaustFilter.Q.setValueAtTime(2.1, now);

      const v12Gain = ac.createGain();
      v12Gain.gain.setValueAtTime(0.32, now);

      v12OscA.connect(v12PreGain);
      v12OscB.connect(v12PreGain);
      v12PreGain.connect(exhaustDrive);
      exhaustDrive.connect(exhaustFilter);
      exhaustFilter.connect(v12Gain);
      v12Gain.connect(engineBus);

      // LAYER 2: Deep Sub-Harmonic Engine Block Thrum (0.5x firing freq, boosted near ground)
      const subOsc = ac.createOscillator();
      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(32, now);
      const subFilter = ac.createBiquadFilter();
      subFilter.type = "lowpass";
      subFilter.frequency.setValueAtTime(135, now);
      const subGain = ac.createGain();
      subGain.gain.setValueAtTime(0.36, now);
      subOsc.connect(subFilter);
      subFilter.connect(subGain);
      subGain.connect(engineBus);

      // LAYER 3: Rhythmic 3-Blade Propeller Chop (AM-Modulated Pink Noise)
      const propNoise = ac.createBufferSource();
      propNoise.buffer = this.pinkNoiseBuffer;
      propNoise.loop = true;

      const propFilter = ac.createBiquadFilter();
      propFilter.type = "bandpass";
      propFilter.frequency.setValueAtTime(320, now);
      propFilter.Q.setValueAtTime(1.5, now);

      const propAmp = ac.createGain();
      propAmp.gain.setValueAtTime(0.28, now);

      const propLfo = ac.createOscillator();
      propLfo.type = "sine";
      propLfo.frequency.setValueAtTime(16, now);
      const propLfoDepth = ac.createGain();
      propLfoDepth.gain.setValueAtTime(0.18, now);
      propLfo.connect(propLfoDepth);
      propLfoDepth.connect(propAmp.gain);

      const propOutGain = ac.createGain();
      propOutGain.gain.setValueAtTime(0.45, now);

      propNoise.connect(propFilter);
      propFilter.connect(propAmp);
      propAmp.connect(propOutGain);
      propOutGain.connect(engineBus);

      // LAYER 4: Subtle Rolls-Royce Merlin Supercharger Harmonic Whine (blooms on takeoff & high altitude)
      const scOsc = ac.createOscillator();
      scOsc.type = "sine";
      scOsc.frequency.setValueAtTime(280, now);
      const scGain = ac.createGain();
      scGain.gain.setValueAtTime(0.004, now);
      scOsc.connect(scGain);
      scGain.connect(engineBus);

      // LAYER 5: Cockpit Slipstream & High-Altitude Air Rush (scales with altitude, speed & dive)
      const windNoise = ac.createBufferSource();
      windNoise.buffer = this.pinkNoiseBuffer;
      windNoise.loop = true;

      const windFilter = ac.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.setValueAtTime(520, now);
      windFilter.Q.setValueAtTime(0.85, now);

      const windGain = ac.createGain();
      windGain.gain.setValueAtTime(0.02, now);

      windNoise.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(engineBus);

      v12OscA.start(now);
      v12OscB.start(now);
      subOsc.start(now);
      propNoise.start(now);
      propLfo.start(now);
      scOsc.start(now);
      windNoise.start(now);

      this.engine = {
        engineBus,
        engineMasterGain,
        masterTone,
        v12OscA,
        v12OscB,
        exhaustFilter,
        v12Gain,
        subOsc,
        subGain,
        propFilter,
        propLfo,
        propLfoDepth,
        propOutGain,
        scOsc,
        scGain,
        windFilter,
        windGain,
      };
      this.engineInitialized = true;
      return this.engine;
    }

    updateEngine(params) {
      if (!params || !params.active || saveData.muted || document.hidden) {
        if (this.engine && this.ctx) {
          const now = this.ctx.currentTime;
          this.engine.engineMasterGain.gain.setTargetAtTime(0.0001, now, 0.065);
        }
        return;
      }

      const rig = this.ensureEngineRig();
      if (!rig || !this.ctx) return;

      const now = this.ctx.currentTime;
      const rpm = Math.max(0.12, Math.min(1.18, params.rpm || 0.55));
      const throttle = Math.max(0.08, Math.min(1.1, params.throttle || 0.5));
      const altitude = Math.max(0, Math.min(1, params.altitude || 0));
      const speedNorm = Math.max(0, Math.min(1.15, params.speedNorm || 0.4));
      const diveFactor = Math.max(0, Math.min(1, params.diveFactor || 0));
      const sputter = params.sputter !== undefined ? params.sputter : 1.0;

      // V12 fundamental firing frequency: ~54 Hz warm tarmac idle -> ~138 Hz cruise -> ~168 Hz peak takeoff/climb
      const baseFreq = 46 + rpm * 108 + altitude * 9 + diveFactor * 14;
      rig.v12OscA.frequency.setTargetAtTime(baseFreq, now, 0.055);
      rig.v12OscB.frequency.setTargetAtTime(baseFreq * 1.0072, now, 0.055);
      rig.subOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.06);

      // Exhaust manifold tone opens crisply with throttle & climbs; deepens near ground (ground acoustic reflection)
      const lowAltGroundBass = 1.0 - altitude * 0.55;
      const exhaustCutoff = 165 + throttle * 310 + rpm * 130 + altitude * 95;
      rig.exhaustFilter.frequency.setTargetAtTime(exhaustCutoff, now, 0.06);
      rig.v12Gain.gain.setTargetAtTime((0.24 + throttle * 0.16) * sputter, now, 0.05);
      rig.subGain.gain.setTargetAtTime((0.24 + lowAltGroundBass * 0.18 + throttle * 0.08) * sputter, now, 0.07);

      // 3-blade propeller chop speed & acoustic bite (distinct runway spool-up thump -> smooth flight whirr)
      const bladePassHz = 12.5 + rpm * 22.5 + diveFactor * 4.5;
      rig.propLfo.frequency.setTargetAtTime(bladePassHz, now, 0.05);
      const chopDepth = 0.24 - Math.min(0.11, rpm * 0.09);
      rig.propLfoDepth.gain.setTargetAtTime(chopDepth, now, 0.07);
      rig.propFilter.frequency.setTargetAtTime(220 + rpm * 360 + altitude * 140, now, 0.06);
      rig.propOutGain.gain.setTargetAtTime((0.28 + throttle * 0.34) * sputter, now, 0.06);

      // Subtle Merlin supercharger harmonic bloom during takeoff & high-altitude combat
      rig.scOsc.frequency.setTargetAtTime(baseFreq * 3.15 + altitude * 75, now, 0.08);
      const scLevel = (0.004 + Math.max(0, throttle - 0.45) * 0.022 + altitude * 0.014 + diveFactor * 0.012) * sputter;
      rig.scGain.gain.setTargetAtTime(scLevel, now, 0.09);

      // Slipstream & high-altitude air rush (crisper & airier higher up, swells in dives & fast flight)
      rig.windFilter.frequency.setTargetAtTime(340 + speedNorm * 420 + altitude * 460 + diveFactor * 260, now, 0.08);
      const windLevel = (0.018 + speedNorm * 0.12 + altitude * 0.13 + diveFactor * 0.11) * (0.4 + 0.6 * sputter);
      rig.windGain.gain.setTargetAtTime(windLevel, now, 0.08);

      // Master engine volume sits comfortably beneath gunfire & explosions while feeling powerful during takeoff
      const targetMaster = (params.idle ? 0.11 : 0.145 + throttle * 0.078) * (0.35 + 0.65 * sputter);
      rig.masterTone.frequency.setTargetAtTime(980 + throttle * 520 + altitude * 360, now, 0.08);
      rig.engineMasterGain.gain.setTargetAtTime(targetMaster, now, 0.07);
    }

    duckEngineForExplosion() {
      if (!this.engine || !this.ctx) return;
      const now = this.ctx.currentTime;
      const g = this.engine.engineBus.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(0.62, now + 0.04);
      g.linearRampToValueAtTime(1.0, now + 0.48);
    }

    silenceEngineImmediate() {
      if (!this.engine || !this.ctx) return;
      const now = this.ctx.currentTime;
      this.engine.engineMasterGain.gain.setTargetAtTime(0.0001, now, 0.03);
    }

    playThrottle() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(168, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(84, now + 0.16);
      const filter = ac.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playSector() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.setValueAtTime(880, now + 0.05);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }

    playCollect(type) {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const notes =
        type === "ace" ? [784, 988, 1318] : type === "combo" ? [587, 784, 1046] : type === "shield" ? [523, 659, 988] : [880, 1174];
      notes.forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.16);
      });
    }

    playStageUp() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        const t = now + idx * 0.085;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    }

    playShieldBreak() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    playExplosion() {
      const ac = this.ensureContext();
      if (!ac) return;
      this.duckEngineForExplosion();
      const now = ac.currentTime;
      const dest = this.masterComp || ac.destination;
      if (this.noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = this.noiseBuffer;
        const lp = ac.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(950, now);
        lp.frequency.exponentialRampToValueAtTime(110, now + 0.55);
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        src.connect(lp);
        lp.connect(gain);
        gain.connect(dest);
        src.start(now);
        src.stop(now + 0.62);
      }
      const boom = ac.createOscillator();
      const bGain = ac.createGain();
      boom.type = "sine";
      boom.frequency.setValueAtTime(135, now);
      boom.frequency.exponentialRampToValueAtTime(34, now + 0.45);
      bGain.gain.setValueAtTime(0.24, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      boom.connect(bGain);
      bGain.connect(dest);
      boom.start(now);
      boom.stop(now + 0.5);
    }

    playGunshot() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.055);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    playRocket() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.18);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    playEnemyHit() {
      const ac = this.ensureContext();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.05);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  const sfx = new SoundEngine();

  // Game State
  let state = "menu"; // 'menu' | 'ready' | 'playing' | 'paused' | 'gameover'
  let currentStageIdx = 0;
  let score = 0;
  let runCoins = 0;
  let totalSectors = 0;
  let stageSectors = 0;
  let collectedCount = 0;
  let garageTab = "liveries"; // 'liveries' | 'shop'
  let multiplierTimer = 0;
  let hasShield = false;
  let invulnTimer = 0;
  let phaseBannerTimer = 0;

  // Dogfight (Combate Aéreo) state (+50% aircraft armor durability: 150 vs old 100/3-hit scale)
  let activeMode = "classic"; // 'classic' | 'dogfight'
  let maxPlayerHp = 150;
  let PLAYER_HIT_DAMAGE = 33;
  let studioGodMode = false;
  let playerHp = maxPlayerHp;
  let rockets = 2;
  let activeWeapon = "standard"; // 'standard' | 'spread' | 'cannon' | 'rapid'
  let weaponTimer = 0;
  let fireCooldown = 0;
  let rocketCooldown = 0;
  let supplySpawnTimer = 12.0;
  let combatDropCooldown = 0;
  let powerupDropCooldown = 0;
  let sectorsSinceItem = 0;
  let sectorsSincePowerup = 0;
  let lastCollectibleType = null;
  const MAX_ACTIVE_COLLECTIBLES = 2;
  let wave = 1;
  let waveKills = 0;
  let waveTarget = 40;
  let runKills = 0;
  let runBossKills = 0;
  let enemySpawnTimer = 0.8;
  let bossSpawnedInWave = false;
  let enemies = [];
  let playerBullets = [];
  let enemyBullets = [];
  const muzzleFlash = { timer: 0, maxTimer: 0.08, style: "standard", side: 1 };
  const keysDown = new Set();
  const pointerState = { active: false, x: 240, y: PLAY_H * 0.46 };

  // Multi-touch Mobile Controls State
  const MAX_PARTICLES = 340;
  const MAX_DEBRIS = 64;
  const joyState = { pointerId: null, x: 0, y: 0, centerX: 0, centerY: 0, maxR: 42 };
  let fireHoldPointerId = null;
  let classicFireHoldPointerId = null;
  let rotateDismissed = false;
  const hudCache = {};
  const sceneSnapshot = {};

  let lastTime = 0;
  let elapsed = 0;
  let gameOverAt = 0;
  let shakeTime = 0;
  let shakeStrength = 0;
  let planeDestroyed = false;
  let crashRevealTimer = 0;
  let crashSmokeTimer = 0;

  // Automatic Airfield Takeoff Sequence state
  const takeoff = {
    active: false,
    timer: 0,
    duration: 2.65,
    airfieldX: 0,
    gearDeploy: 1,
    liftedOff: false,
    speed: 0,
  };

  const plane = {
    x: 240,
    y: PLAY_H * 0.46,
    vx: 0,
    vy: 0,
    rotation: 0,
    crashRoll: 0,
    propPhase: 0,
    radiusX: 24,
    radiusY: 12,
    flight: {
      gLoad: 0,
      bankRoll: 0,
      throttle: 0.5,
    },
    loop: {
      active: false,
      timer: 0,
      duration: 0.72,
      cooldown: 0,
      radius: 82,
      centerX: 240,
      centerY: PLAY_H * 0.46,
      driftBack: 0,
      progress: 0,
      trailTimer: 0,
    },
  };

  function resetPlaneFlightState() {
    plane.vx = 0;
    plane.vy = 0;
    plane.flight.gLoad = 0;
    plane.flight.bankRoll = 0;
    plane.flight.throttle = 0.5;
    plane.loop.active = false;
    plane.loop.timer = 0;
    plane.loop.cooldown = 0;
    plane.loop.progress = 0;
    plane.loop.trailTimer = 0;
  }

  function isPlaneInLoopFlip() {
    return Boolean(plane.loop && plane.loop.active);
  }

  let obstacles = [];
  let collectibles = [];
  let particles = [];
  let enemyDebris = [];
  let floatingTexts = [];
  let flakBursts = [];
  let clouds = [];
  let distantBombers = [];
  let searchlights = [];
  let dustMotes = [];
  let snowflakes = [];
  let bgWar = {
    balloons: [],
    aaBatteries: [],
    fighters: [],
    tracers: [],
    bombs: [],
    explosions: [],
    smoke: [],
    groundFires: [],
  };
  let groundOffset = 0;
  let skylineOffset = 0;
  let worldScroll = 0;
  let nextFlakTimer = 1.6;
  let spawnCounter = 0;

  let hangarBgImg = null;
  if (typeof Image !== "undefined") {
    hangarBgImg = new Image();
    hangarBgImg.src = "assets/hangar-bg.jpg";
  }

  function setupCanvasDPI() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initBackdrop() {
    // 12 clouds distributed naturally by altitude to showcase all 8 crisp volumetric cloud models
    const cloudAltitudes = [125, 48, 86, 152, 74, 178, 168, 118, 136, 54, 144, 96];
    clouds = Array.from({ length: 12 }, (_, i) => ({
      x: i * 108 + Math.random() * 38,
      y: cloudAltitudes[i] + (Math.random() - 0.5) * 18,
      w: 92 + (i % 4) * 22 + Math.random() * 18,
      h: 26 + (i % 3) * 8,
      speed: (i === 1 || i === 9 ? 10 : 14) + (i % 4) * 4,
      alpha: 0.18 + Math.random() * 0.14,
      baseY: cloudAltitudes[i],
    }));

    distantBombers = Array.from({ length: 5 }, (_, i) => ({
      x: 110 + i * 220,
      y: 75 + (i % 3) * 46,
      speed: 18 + i * 4,
      scale: 0.65 + (i % 3) * 0.14,
    }));

    searchlights = [
      { x: 110, angle: -0.42, dir: 1, speed: 0.46, width: 78 },
      { x: 295, angle: 0.14, dir: -1, speed: 0.35, width: 72 },
      { x: 485, angle: -0.18, dir: 1, speed: 0.41, width: 76 },
      { x: 675, angle: 0.28, dir: -1, speed: 0.37, width: 74 },
      { x: 865, angle: -0.26, dir: 1, speed: 0.44, width: 78 },
      { x: 1030, angle: 0.38, dir: -1, speed: 0.39, width: 80 },
    ];

    initBackgroundWar();

    dustMotes = Array.from({ length: 28 }, () => ({
      x: W * 0.25 + Math.random() * W * 0.5,
      y: H * 0.15 + Math.random() * H * 0.65,
      r: 1 + Math.random() * 2.2,
      vy: -8 - Math.random() * 14,
      vx: (Math.random() - 0.5) * 10,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    snowflakes = Array.from({ length: 48 }, () => ({
      x: Math.random() * W,
      y: Math.random() * PLAY_H,
      r: 1.4 + Math.random() * 2.4,
      vy: 38 + Math.random() * 50,
      vx: -45 - Math.random() * 45,
      alpha: 0.45 + Math.random() * 0.45,
    }));
  }

  function spawnBgFighter(offscreen = false) {
    const dir = Math.random() < 0.55 ? 1 : -1;
    const zDepth = -210 - Math.random() * 190;
    return {
      x: offscreen ? (dir > 0 ? -90 : W + 90) : 80 + Math.random() * (W - 160),
      y: 70 + Math.random() * 210,
      z: zDepth,
      dir,
      speed: (125 + Math.random() * 110) * dir,
      vy: (Math.random() - 0.5) * 28,
      scale: 0.62 + Math.random() * 0.34,
      allied: dir > 0,
      fireTimer: 0.4 + Math.random() * 1.4,
      crashing: false,
      crashLife: 0,
      smokeTimer: 0,
      roll: 0,
    };
  }

  function initBackgroundWar() {
    bgWar.balloons = [
      { x: 130, y: 148, z: -165, scale: 0.88, phase: 0.4 },
      { x: 390, y: 102, z: -135, scale: 1.08, phase: 1.7 },
      { x: 640, y: 186, z: -275, scale: 0.62, phase: 3.1 },
      { x: 960, y: 162, z: -205, scale: 0.78, phase: 4.5 },
    ];

    bgWar.aaBatteries = [
      { x: 260, z: -145, angle: 0.35, fireTimer: 0.7, flash: 0 },
      { x: 525, z: -160, angle: -0.22, fireTimer: 1.5, flash: 0 },
      { x: 760, z: -150, angle: 0.18, fireTimer: 2.2, flash: 0 },
      { x: 1040, z: -165, angle: -0.38, fireTimer: 1.1, flash: 0 },
    ];

    bgWar.fighters = Array.from({ length: 6 }, () => spawnBgFighter(false));
    bgWar.tracers = [];
    bgWar.bombs = [];
    bgWar.explosions = [];
    bgWar.smoke = [];
    bgWar.groundFires = [
      { x: 220, z: -310, phase: 0.3, smokeTimer: 0.1 },
      { x: 455, z: -340, phase: 1.8, smokeTimer: 0.2 },
      { x: 895, z: -320, phase: 3.2, smokeTimer: 0.15 },
    ];
  }

  // O(1) swap-and-pop helper for hot unordered simulation arrays (avoids O(n) splice shifts!)
  function swapPop(arr, idx) {
    const last = arr.length - 1;
    if (idx !== last) arr[idx] = arr[last];
    arr.pop();
  }

  function spawnBgExplosion(x, y, z, scale = 1, isGround = false) {
    if (bgWar.explosions.length >= 16) bgWar.explosions.shift();
    bgWar.explosions.push({
      x,
      y,
      z,
      life: 0,
      maxLife: isGround ? 0.65 : 0.48,
      scale,
      isGround,
    });
    const puffCount = isGround ? 5 : 3;
    for (let i = 0; i < puffCount && bgWar.smoke.length < 48; i++) {
      bgWar.smoke.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y - Math.random() * 8,
        z: z + (Math.random() - 0.5) * 12,
        vx: -14 + (Math.random() - 0.5) * 18,
        vy: -26 - Math.random() * 26,
        size: (isGround ? 12 : 8) + Math.random() * 10,
        life: 0,
        maxLife: (isGround ? 2.1 : 1.1) + Math.random() * 0.7,
      });
    }
  }

  function updateBackgroundWar(dt, scrollSpeed) {
    if (!saveData.fx) return;

    // 1. Powered WWII Military Airships (DB-42) patrolling at varied altitudes & scales
    for (const bl of bgWar.balloons) {
      bl.x -= scrollSpeed * 0.24 * dt;
      bl.phase += dt * 1.4;
      if (bl.x < -150) bl.x = W + 150;
    }

    // 2. AA Ground Turrets tracking and firing glowing tracer rounds skyward
    for (const aa of bgWar.aaBatteries) {
      aa.x -= scrollSpeed * 0.55 * dt;
      if (aa.x < -90) aa.x = W + 110;
      if (aa.flash > 0) aa.flash = Math.max(0, aa.flash - dt);
      aa.angle = Math.sin(elapsed * 0.9 + aa.z) * 0.48;
      aa.fireTimer -= dt;
      if (aa.fireTimer <= 0) {
        aa.fireTimer = 1.2 + Math.random() * 1.9;
        aa.flash = 0.14;
        if (bgWar.tracers.length < 36) {
          const spd = 460 + Math.random() * 140;
          const aim = aa.angle;
          bgWar.tracers.push({
            x: aa.x,
            y: PLAY_H - 12,
            z: aa.z,
            vx: Math.sin(aim) * spd,
            vy: -Math.cos(aim) * spd,
            life: 0,
            maxLife: 0.72 + Math.random() * 0.45,
            color: "#ffd970",
            isAA: true,
          });
        }
      }
    }

    // 3. Distant Bomber Squadrons dropping background bombs
    for (const b of distantBombers) {
      if (Math.random() < dt * 0.34 && bgWar.bombs.length < 10) {
        bgWar.bombs.push({
          x: b.x,
          y: b.y + 6,
          z: -330 - Math.random() * 70,
          vx: -18 - scrollSpeed * 0.15,
          vy: 35,
          gravity: 195,
        });
      }
    }

    for (let i = bgWar.bombs.length - 1; i >= 0; i--) {
      const bm = bgWar.bombs[i];
      bm.vy += bm.gravity * dt;
      bm.x += bm.vx * dt;
      bm.y += bm.vy * dt;
      if (bm.y >= PLAY_H - 14) {
        spawnBgExplosion(bm.x, PLAY_H - 16, bm.z, 1.35, true);
        if (bgWar.groundFires.length < 6) {
          bgWar.groundFires.push({
            x: bm.x,
            z: bm.z,
            phase: Math.random() * 6,
            smokeTimer: 0.05,
            life: 0,
            maxLife: 7.5,
          });
        }
        bgWar.bombs.splice(i, 1);
      } else if (bm.x < -80) {
        bgWar.bombs.splice(i, 1);
      }
    }

    // 4. Background Dogfighters flying, shooting, catching fire, & crashing!
    for (let i = bgWar.fighters.length - 1; i >= 0; i--) {
      const f = bgWar.fighters[i];
      if (!f.crashing) {
        f.x += (f.speed - scrollSpeed * 0.16) * dt;
        f.y += (f.vy + Math.sin(elapsed * 2.2 + i) * 18) * dt;
        f.y = Math.max(48, Math.min(PLAY_H - 140, f.y));
        f.roll = Math.sin(elapsed * 2.4 + i) * 0.35;

        f.fireTimer -= dt;
        if (f.fireTimer <= 0 && bgWar.tracers.length < 36) {
          f.fireTimer = 0.8 + Math.random() * 1.4;
          bgWar.tracers.push({
            x: f.x + f.dir * 18,
            y: f.y,
            z: f.z,
            vx: f.dir * 520,
            vy: (Math.random() - 0.5) * 65,
            life: 0,
            maxLife: 0.65,
            color: f.allied ? "#ffe47a" : "#ff5c42",
            isAA: false,
          });
        }

        // Occasional aerial shootdown / AA flak hit -> crashes in flames!
        if (Math.random() < dt * 0.11 && f.x > 120 && f.x < W - 120) {
          f.crashing = true;
          f.vy = 45;
          spawnBgExplosion(f.x, f.y, f.z, 0.9, false);
        }

        if (f.x < -140 || f.x > W + 140) {
          bgWar.fighters[i] = spawnBgFighter(true);
        }
      } else {
        f.crashLife += dt;
        f.vy += 260 * dt;
        f.x += f.speed * 0.65 * dt;
        f.y += f.vy * dt;
        f.roll += dt * 7.2;
        f.smokeTimer -= dt;
        if (f.smokeTimer <= 0 && bgWar.smoke.length < 48) {
          f.smokeTimer = 0.055;
          bgWar.smoke.push({
            x: f.x,
            y: f.y,
            z: f.z,
            vx: -25,
            vy: -22,
            size: 7.5 + Math.random() * 4,
            life: 0,
            maxLife: 0.85,
          });
        }
        if (f.y >= PLAY_H - 12) {
          spawnBgExplosion(f.x, PLAY_H - 14, f.z, 1.35, true);
          bgWar.fighters[i] = spawnBgFighter(true);
        }
      }
    }

    // 5. Background AA & Dogfight Tracers
    for (let i = bgWar.tracers.length - 1; i >= 0; i--) {
      const tr = bgWar.tracers[i];
      tr.life += dt;
      tr.x += tr.vx * dt;
      tr.y += tr.vy * dt;
      if (tr.life >= tr.maxLife || tr.y < 10 || tr.x < -50 || tr.x > W + 50) {
        if (tr.isAA && tr.y < PLAY_H - 120 && flakBursts.length < 10) {
          flakBursts.push({
            x: tr.x,
            y: tr.y,
            life: 0,
            maxLife: 0.65,
            radius: 14 + Math.random() * 12,
          });
        }
        swapPop(bgWar.tracers, i);
      }
    }

    // 6. Background Explosions & Lingering City Ground Fires/Smoke
    for (let i = bgWar.explosions.length - 1; i >= 0; i--) {
      const ex = bgWar.explosions[i];
      ex.life += dt;
      ex.x -= scrollSpeed * 0.25 * dt;
      if (ex.life >= ex.maxLife) swapPop(bgWar.explosions, i);
    }

    for (let i = bgWar.groundFires.length - 1; i >= 0; i--) {
      const gf = bgWar.groundFires[i];
      gf.x -= scrollSpeed * 0.3 * dt;
      if (gf.x < -90) gf.x = W + 90;
      if (gf.maxLife) {
        gf.life += dt;
        if (gf.life >= gf.maxLife) {
          swapPop(bgWar.groundFires, i);
          continue;
        }
      }
      gf.smokeTimer -= dt;
      if (gf.smokeTimer <= 0 && bgWar.smoke.length < 48) {
        gf.smokeTimer = 0.26;
        bgWar.smoke.push({
          x: gf.x + (Math.random() - 0.5) * 10,
          y: PLAY_H - 18,
          z: gf.z,
          vx: -18 - Math.random() * 12,
          vy: -30 - Math.random() * 18,
          size: 11 + Math.random() * 9,
          life: 0,
          maxLife: 2.2,
        });
      }
    }

    for (let i = bgWar.smoke.length - 1; i >= 0; i--) {
      const sm = bgWar.smoke[i];
      sm.life += dt;
      sm.x += (sm.vx - scrollSpeed * 0.22) * dt;
      sm.y += sm.vy * dt;
      if (sm.life >= sm.maxLife) swapPop(bgWar.smoke, i);
    }
  }

  function getLivery() {
    return LIVERIES.find((l) => l.id === saveData.liveryId) || LIVERIES[0];
  }

  function getCurrentStage() {
    return STAGES[currentStageIdx] || STAGES[0];
  }

  function getPilotRank() {
    const s = saveData.bestScore;
    if (s >= 3500) return "COMANDANTE ÁS";
    if (s >= 2000) return "MAJOR";
    if (s >= 1000) return "CAPITÃO";
    if (s >= 400) return "TENENTE";
    return "CADETE";
  }

  function closeAllModals() {
    garageModal.classList.add("hidden");
    trophiesModal.classList.add("hidden");
    profileModal.classList.add("hidden");
    settingsModal.classList.add("hidden");
  }

  function hideCombatOverlays() {
    readyOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    gameOverOverlay.classList.add("hidden");
  }

  function hasModalOpen() {
    return (
      !garageModal.classList.contains("hidden") ||
      !trophiesModal.classList.contains("hidden") ||
      !profileModal.classList.contains("hidden") ||
      !settingsModal.classList.contains("hidden")
    );
  }

  function unlockTrophy(id) {
    if (!saveData.trophies.includes(id)) {
      saveData.trophies.push(id);
      persistSave();
    }
  }

  function evaluateTrophies() {
    if (saveData.flights >= 1) unlockTrophy("first_flight");
    if (saveData.lifetimeItems >= 10) unlockTrophy("collector_10");
    if (saveData.unlockedStage >= 2) unlockTrophy("blitz_unlock");
    if (saveData.unlockedStage >= 3) unlockTrophy("ruhr_unlock");
    if (saveData.unlockedStage >= 5) unlockTrophy("berlin_unlock");
    if (saveData.bestScore >= 2000) unlockTrophy("score_2000");
    if (saveData.dogfightKills >= 15) unlockTrophy("dogfight_ace15");
    if (saveData.bossKills >= 1) unlockTrophy("boss_slayer");
  }

  function getUpgradePrice(upg, level) {
    return upg.basePrice + level * upg.stepPrice;
  }

  function getBulletDamage() {
    return 1 + (saveData.upgrades.damage || 0);
  }

  function awardCoins(baseAmount) {
    const mult = 1 + (saveData.upgrades.coinBonus || 0) * 0.25;
    const gained = Math.max(1, Math.round(baseAmount * mult));
    runCoins += gained;
    return gained;
  }

  function refreshStartScreenUI() {
    startPilotRank.textContent = getPilotRank();
    startPilotName.textContent = saveData.callsign;
    startBestScoreEl.textContent = String(saveData.bestScore);
    startCoinsEl.textContent = String(saveData.coins);

    const isDogfight = saveData.selectedMode === "dogfight";
    modeClassicBtn.classList.toggle("active", !isDogfight);
    modeDogfightBtn.classList.toggle("active", isDogfight);
    pickerSectionTitle.textContent = isDogfight ? "TEATRO DE COMBATE AÉREO" : "TEATRO DE OPERAÇÃO";
    stageCycleRow.classList.remove("hidden");
    dogfightModeNote.classList.toggle("hidden", !isDogfight);

    if (isDogfight) {
      const dst = STAGES[(saveData.selectedDogfightStage || 1) - 1] || STAGES[0];
      const dgTarget = getDogfightPhaseTarget(dst);
      const goal = Number.isFinite(dgTarget) ? `${dgTarget} abates + Chefe` : "Infinito";
      selectedStageTitle.textContent = `Fase ${dst.id} • ${dst.shortName}`;
      selectedStageMeta.textContent = `Meta: ${goal}`;
      dogfightModeNote.textContent = "WASD/Setas voa · Espaço/Clique atira · Shift foguete";
    } else {
      const st = STAGES[saveData.selectedStage - 1] || STAGES[0];
      selectedStageTitle.textContent = `Fase ${st.id} • ${st.shortName}`;
      selectedStageMeta.textContent = Number.isFinite(st.targetSectors)
        ? `Meta: ${st.targetSectors} setores`
        : "Modo Infinito";
    }
    selectedLiveryLabel.textContent = `Pintura: ${getLivery().name}`;
  }

  function renderGarage() {
    garageCoinBalance.textContent = String(saveData.coins);
    tabLiveriesBtn.classList.toggle("active", garageTab === "liveries");
    tabShopBtn.classList.toggle("active", garageTab === "shop");
    liveryGrid.classList.toggle("hidden", garageTab !== "liveries");
    shopGrid.classList.toggle("hidden", garageTab !== "shop");
    garageSubText.textContent =
      garageTab === "liveries"
        ? "Escolha ou desbloqueie novas pinturas para o seu caça usando suas moedas."
        : "Invista suas moedas em melhorias permanentes para todas as missões.";

    liveryGrid.innerHTML = "";
    for (const liv of LIVERIES) {
      const owned = saveData.ownedLiveries.includes(liv.id) || liv.price === 0;
      const selected = saveData.liveryId === liv.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "livery-card" + (selected ? " selected" : "");

      const mainWrap = document.createElement("div");
      mainWrap.className = "livery-main";

      const swatch = document.createElement("div");
      swatch.className = "livery-swatch";
      swatch.style.background = `linear-gradient(135deg, ${liv.top} 0%, ${liv.mid} 60%, ${liv.spinner} 100%)`;

      const txt = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = liv.name;
      const desc = document.createElement("span");
      desc.textContent = liv.desc;
      txt.appendChild(title);
      txt.appendChild(desc);

      mainWrap.appendChild(swatch);
      mainWrap.appendChild(txt);

      const pill = document.createElement("span");
      pill.className = "shop-price-pill" + (owned ? " owned" : "");
      pill.textContent = selected ? "EQUIPADA" : owned ? "LIBERADA" : `🪙 ${liv.price}`;

      btn.appendChild(mainWrap);
      btn.appendChild(pill);
      btn.addEventListener("click", () => {
        if (owned) {
          saveData.liveryId = liv.id;
          persistSave();
          renderGarage();
          refreshStartScreenUI();
        } else if (saveData.coins >= liv.price) {
          saveData.coins -= liv.price;
          saveData.ownedLiveries.push(liv.id);
          saveData.liveryId = liv.id;
          persistSave();
          sfx.playStageUp();
          renderGarage();
          refreshStartScreenUI();
        }
      });
      liveryGrid.appendChild(btn);
    }

    renderShop();
  }

  function renderShop() {
    shopGrid.innerHTML = "";
    for (const upg of SHOP_UPGRADES) {
      const level = saveData.upgrades[upg.id] || 0;
      const maxed = level >= upg.maxLevel;
      const price = getUpgradePrice(upg, level);

      const card = document.createElement("div");
      card.className = "shop-card";

      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `${upg.name} (Nv. ${level}/${upg.maxLevel})`;
      const desc = document.createElement("span");
      desc.textContent = upg.desc;
      info.appendChild(title);
      info.appendChild(desc);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-buy-btn";
      btn.disabled = maxed || saveData.coins < price;
      btn.textContent = maxed ? "MÁXIMO" : `COMPRAR 🪙 ${price}`;
      btn.addEventListener("click", () => {
        if (!maxed && saveData.coins >= price) {
          saveData.coins -= price;
          saveData.upgrades[upg.id] = level + 1;
          persistSave();
          sfx.playStageUp();
          renderGarage();
          refreshStartScreenUI();
        }
      });

      card.appendChild(info);
      card.appendChild(btn);
      shopGrid.appendChild(card);
    }
  }

  function renderTrophies() {
    evaluateTrophies();
    trophiesSummary.textContent = `${saveData.trophies.length} / ${TROPHIES.length} Troféus Desbloqueados`;
    trophiesGrid.innerHTML = "";
    for (const tr of TROPHIES) {
      const unlocked = saveData.trophies.includes(tr.id);
      const card = document.createElement("div");
      card.className = `trophy-card ${unlocked ? "unlocked" : "locked"}`;

      const ico = document.createElement("div");
      ico.className = "trophy-ico";
      ico.textContent = unlocked ? tr.icon : "🔒";

      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = tr.title;
      const desc = document.createElement("span");
      desc.textContent = tr.desc;
      info.appendChild(title);
      info.appendChild(desc);

      card.appendChild(ico);
      card.appendChild(info);
      trophiesGrid.appendChild(card);
    }
  }

  function renderProfile() {
    profileNameInput.value = saveData.callsign;
    profileSquadronSelect.value = saveData.squadron;
    profRank.textContent = getPilotRank();
    profBest.textContent = String(saveData.bestScore);
    profCoins.textContent = String(saveData.coins);
    profFlights.textContent = String(saveData.flights);
    profSectors.textContent = `${saveData.lifetimeSectors} / ${saveData.dogfightKills}`;
    profStages.textContent = `${saveData.unlockedStage} / ${STAGES.length}`;
  }

  function updateMuteUI() {
    const ico = saveData.muted ? "🔇" : "🔊";
    muteIcon.textContent = ico;
    startMuteIcon.textContent = ico;
    settingSoundToggle.checked = !saveData.muted;
  }

  function updateSettingsUI() {
    settingSoundToggle.checked = !saveData.muted;
    settingShakeToggle.checked = saveData.shake;
    settingFxToggle.checked = saveData.fx;
    settingTouchControlsToggle.checked = saveData.touchControls !== false;
    if (settingFullscreenToggle) {
      settingFullscreenToggle.checked = Boolean(saveData.fullscreen);
    }
  }

  function updatePauseUI() {
    pauseIcon.textContent = state === "paused" ? "▶" : "❚❚";
  }

  function setTextCached(el, key, value) {
    if (hudCache[key] !== value) {
      hudCache[key] = value;
      el.textContent = value;
    }
  }

  function resetTouchControls() {
    joyState.pointerId = null;
    joyState.x = 0;
    joyState.y = 0;
    fireHoldPointerId = null;
    classicFireHoldPointerId = null;
    pointerState.active = false;
    if (joystickKnob && joystickKnob.style) {
      joystickKnob.style.transform = "translate(0px, 0px)";
    }
    dogfightFireBtn.classList.remove("pressed");
    classicFireBtn.classList.remove("pressed");
  }

  function syncMobileControlsVisibility() {
    const mobileDevice = isTouchMobileDevice();
    const showControls = mobileDevice && saveData.touchControls !== false && state === "playing";
    mobileControlsLayer.classList.toggle("hidden", !showControls);

    const isDogfight = activeMode === "dogfight";
    virtualJoystick.classList.toggle("hidden", !(showControls && isDogfight));
    dogfightActionPad.classList.toggle("hidden", !(showControls && isDogfight));
    autoFireToggleBtn.classList.toggle("hidden", !(showControls && isDogfight));
    classicFlapBtn.classList.toggle("hidden", !(showControls && !isDogfight));
    if (classicActionPad) classicActionPad.classList.toggle("hidden", !(showControls && !isDogfight));
    else classicFireBtn.classList.toggle("hidden", !(showControls && !isDogfight));

    const autoOn = Boolean(saveData.autoFire);
    autoFireToggleBtn.classList.toggle("active", autoOn);
    autoFireToggleBtn.textContent = autoOn ? "AUTO-TIRO: ON" : "AUTO-TIRO: OFF";
  }

  const STAGE_FLAGS_SVG = {
    1: `<svg viewBox="0 0 24 24"><rect x="0" y="0" width="8.2" height="24" fill="#1e4fa3"/><rect x="8" y="0" width="8" height="24" fill="#f2f3f0"/><rect x="15.8" y="0" width="8.2" height="24" fill="#cf2a2a"/><ellipse cx="9" cy="6" rx="7" ry="4" fill="#ffffff" opacity="0.28"/></svg>`,
    2: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#193b87"/><path d="M0 0L24 24M24 0L0 24" stroke="#f2f3f0" stroke-width="4.2"/><path d="M0 0L24 24M24 0L0 24" stroke="#cc2626" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#f2f3f0" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#cc2626" stroke-width="3.2"/><ellipse cx="9" cy="6" rx="7" ry="4" fill="#ffffff" opacity="0.22"/></svg>`,
    3: `<svg viewBox="0 0 24 24"><rect y="0" width="24" height="8.2" fill="#c92828"/><rect y="8" width="24" height="8" fill="#f2f3f0"/><rect y="15.8" width="24" height="8.2" fill="#1d2024"/><circle cx="12" cy="12" r="2.6" fill="#d9a32b"/><ellipse cx="9" cy="6" rx="7" ry="4" fill="#ffffff" opacity="0.22"/></svg>`,
    4: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#b82020"/><path d="M12 5.5l1.6 4.2 4.5.3-3.5 2.8 1.1 4.4L12 14.7l-3.7 2.5 1.1-4.4-3.5-2.8 4.5-.3z" fill="#f5c842"/><ellipse cx="9" cy="6" rx="7" ry="4" fill="#ffffff" opacity="0.22"/></svg>`,
    5: `<svg viewBox="0 0 24 24"><rect y="0" width="24" height="8.2" fill="#1f2226"/><rect y="8" width="24" height="8" fill="#d63229"/><rect y="15.8" width="24" height="8.2" fill="#ebb534"/><ellipse cx="9" cy="6" rx="7" ry="4" fill="#ffffff" opacity="0.22"/></svg>`,
  };

  const WEAPON_ICONS_SVG = {
    standard: `<svg viewBox="0 0 32 20" width="24" height="16"><g transform="rotate(-14 16 10)"><rect x="13" y="6.5" width="15" height="2.4" rx="0.8" fill="#2c3133" stroke="#111415" stroke-width="0.9"/><rect x="5" y="5.5" width="11" height="5.5" rx="1.2" fill="#4e5559" stroke="#121517" stroke-width="1"/><rect x="1" y="7" width="4.5" height="3.2" rx="0.8" fill="#3a3f42" stroke="#121517" stroke-width="0.9"/><rect x="9.5" y="10.8" width="4.2" height="5.8" rx="0.8" fill="#b8842e" stroke="#2c1d07" stroke-width="0.9"/><line x1="10.5" y1="12.4" x2="12.8" y2="12.4" stroke="#f5d57a" stroke-width="0.8"/><line x1="10.5" y1="14.2" x2="12.8" y2="14.2" stroke="#f5d57a" stroke-width="0.8"/><rect x="7" y="6.8" width="6.5" height="1.4" fill="#8e979c" opacity="0.55"/></g></svg>`,
    spread: `<svg viewBox="0 0 32 20" width="24" height="16"><path d="M5 10L17 4M5 10H24M5 10L17 16" stroke="#ffd27a" stroke-width="2.2" stroke-linecap="round"/><path d="M18 2.5l5 1.8-4.5 2.5zM22 8l6 2-6 2zM18 17.5l5-1.8-4.5-2.5z" fill="#fff3c2"/><circle cx="6" cy="10" r="3.4" fill="#ff8938" stroke="#361404" stroke-width="1"/></svg>`,
    cannon: `<svg viewBox="0 0 32 20" width="24" height="16"><rect x="12" y="4.5" width="16" height="3.4" rx="1" fill="#9bc6ff" stroke="#122440" stroke-width="1"/><rect x="12" y="11.5" width="16" height="3.4" rx="1" fill="#9bc6ff" stroke="#122440" stroke-width="1"/><rect x="3" y="4" width="11" height="11.5" rx="2" fill="#3b5e8f" stroke="#101e33" stroke-width="1.1"/><circle cx="28" cy="6.2" r="1.8" fill="#ffffff"/><circle cx="28" cy="13.2" r="1.8" fill="#ffffff"/></svg>`,
    rapid: `<svg viewBox="0 0 32 20" width="24" height="16"><rect x="11" y="5" width="16" height="2" rx="0.8" fill="#9efff0"/><rect x="11" y="9" width="18" height="2" rx="0.8" fill="#ffffff"/><rect x="11" y="13" width="16" height="2" rx="0.8" fill="#9efff0"/><rect x="3" y="4.5" width="9.5" height="11" rx="2" fill="#1f6e64" stroke="#092925" stroke-width="1.1"/><rect x="20" y="4.2" width="2.4" height="11.6" rx="0.6" fill="#5ce6d0" stroke="#0b3630" stroke-width="0.8"/></svg>`,
  };

  const WEAPON_SHORT_LABELS = {
    standard: ".50 CAL",
    spread: "TIRO TRIPLO",
    cannon: "CANHÃO 20MM",
    rapid: "RAJADA RÁPIDA",
  };

  function triggerHudAnim(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function updateFlightHUD() {
    const st = getCurrentStage();
    if (scoreValueEl) setTextCached(scoreValueEl, "score", String(score));

    if (hudCache.collectVal !== collectedCount) {
      const grew = hudCache.collectVal !== undefined && collectedCount > hudCache.collectVal;
      hudCache.collectVal = collectedCount;
      setTextCached(hudCollectCount, "collect", String(collectedCount));
      if (grew) triggerHudAnim(collectStatItem, "hud-pop");
    }
    if (hudCache.coinVal !== runCoins) {
      const grew = hudCache.coinVal !== undefined && runCoins > hudCache.coinVal;
      hudCache.coinVal = runCoins;
      setTextCached(hudCoinCount, "coins", String(runCoins));
      if (grew) triggerHudAnim(coinStatItem, "hud-pop");
    }

    // Stage header + 3D glossy country flag roundel
    setTextCached(hudStageName, "stageName", `FASE ${st.id} · ${st.shortName.toUpperCase()}`);
    if (hudStageFlag && hudCache.flagId !== st.id) {
      hudCache.flagId = st.id;
      hudStageFlag.innerHTML = STAGE_FLAGS_SVG[st.id] || STAGE_FLAGS_SVG[1];
    }

    syncMobileControlsVisibility();

    if (activeMode === "dogfight") {
      if (Number.isFinite(waveTarget)) {
        const pct = Math.min(100, (waveKills / waveTarget) * 100);
        const pctStr = `${pct}%`;
        if (hudCache.barW !== pctStr) {
          const grew = hudCache.prevKills !== undefined && waveKills > hudCache.prevKills;
          hudCache.prevKills = waveKills;
          hudCache.barW = pctStr;
          stageProgressBar.style.width = pctStr;
          if (grew) triggerHudAnim(stageHudPlate, "hud-pop");
        }
        setTextCached(
          hudStageProgress,
          "stageProg",
          bossSpawnedInWave ? `${waveKills}/${waveTarget} · CHEFE` : `${waveKills}/${waveTarget} ABATES`
        );
      } else {
        if (hudCache.barW !== "100%") {
          hudCache.barW = "100%";
          stageProgressBar.style.width = "100%";
        }
        setTextCached(hudStageProgress, "stageProg", `${waveKills} ABATES · ∞`);
      }

      // Plate 2: Blindagem (+50% HP bar) & Foguetes
      dogfightVitals.classList.remove("hidden");
      const hpClamped = Math.max(0, Math.min(maxPlayerHp, Math.round(playerHp)));
      const hpPct = (hpClamped / maxPlayerHp) * 100;
      const hpPctStr = `${hpPct}%`;
      if (hudCache.hpPct !== hpPctStr) {
        const healed = hudCache.prevHp !== undefined && hpClamped > hudCache.prevHp;
        hudCache.prevHp = hpClamped;
        hudCache.hpPct = hpPctStr;
        if (hudArmorFill) hudArmorFill.style.width = hpPctStr;
        if (hudArmorGhost) hudArmorGhost.style.transform = `scaleX(${(hpClamped / maxPlayerHp).toFixed(3)})`;
        if (healed) triggerHudAnim(armorBarBox, "hud-pop");
      }
      setTextCached(hudArmorText, "armorVal", `${hpClamped}/${maxPlayerHp}`);
      const isLow = hpPct <= 30;
      const isMid = !isLow && hpPct <= 60;
      if (armorBarBox) {
        armorBarBox.classList.toggle("low-armor", isLow);
        armorBarBox.classList.toggle("mid-armor", isMid);
        armorBarBox.classList.toggle("has-shield", Boolean(hasShield));
      }
      dogfightVitals.classList.toggle("low-armor", isLow);

      if (hudCache.rocketVal !== rockets) {
        const changed = hudCache.rocketVal !== undefined;
        hudCache.rocketVal = rockets;
        setTextCached(hudRocketCount, "rockets", `x${rockets}`);
        if (changed) triggerHudAnim(rocketStatBox, "hud-pop");
      }
      setTextCached(touchRocketCount, "touchRockets", `FOGUETE (${rockets})`);

      // Plate 3: Copper Riveted Weapon Plaque
      const wKey = WEAPON_SHORT_LABELS[activeWeapon] ? activeWeapon : "standard";
      const isTimed = weaponTimer > 0 && wKey !== "standard";
      if (hudCache.weaponKey !== wKey) {
        const switched = hudCache.weaponKey !== undefined;
        hudCache.weaponKey = wKey;
        weaponBadge.dataset.weapon = wKey;
        if (weaponIconSlot) weaponIconSlot.innerHTML = WEAPON_ICONS_SVG[wKey] || WEAPON_ICONS_SVG.standard;
        if (switched) triggerHudAnim(weaponBadge, "hud-pop");
      }
      weaponBadge.classList.toggle("timed", isTimed);
      setTextCached(
        weaponLabelText,
        "weaponLabel",
        isTimed ? `${WEAPON_SHORT_LABELS[wKey]} · ${Math.ceil(weaponTimer)}s` : WEAPON_SHORT_LABELS[wKey]
      );
      if (weaponTimerFill) {
        const tScale = isTimed ? Math.round(Math.max(0, Math.min(1, weaponTimer / 12.0)) * 200) / 200 : 0;
        if (hudCache.wTimerScale !== tScale) {
          hudCache.wTimerScale = tScale;
          weaponTimerFill.style.transform = `scaleX(${tScale})`;
        }
      }
    } else {
      dogfightVitals.classList.add("hidden");
      if (hudCache.weaponKey !== "standard") {
        hudCache.weaponKey = "standard";
        weaponBadge.dataset.weapon = "standard";
        if (weaponIconSlot) weaponIconSlot.innerHTML = WEAPON_ICONS_SVG.standard;
      }
      weaponBadge.classList.remove("timed");
      setTextCached(weaponLabelText, "weaponLabel", ".50 CAL");
      if (weaponTimerFill && hudCache.wTimerScale !== 0) {
        hudCache.wTimerScale = 0;
        weaponTimerFill.style.transform = "scaleX(0)";
      }

      if (Number.isFinite(st.targetSectors)) {
        const pct = Math.min(100, (stageSectors / st.targetSectors) * 100);
        const pctStr = `${pct}%`;
        if (hudCache.barW !== pctStr) {
          hudCache.barW = pctStr;
          stageProgressBar.style.width = pctStr;
        }
        setTextCached(hudStageProgress, "stageProg", `${stageSectors}/${st.targetSectors} SETORES`);
      } else {
        if (hudCache.barW !== "100%") {
          hudCache.barW = "100%";
          stageProgressBar.style.width = "100%";
        }
        setTextCached(hudStageProgress, "stageProg", `${stageSectors} SETORES · ∞`);
      }
    }

    if (multiplierTimer > 0) {
      multiplierBadge.classList.remove("hidden");
      setTextCached(multiplierBadge, "mult", `2X · ${Math.ceil(multiplierTimer)}s`);
    } else {
      multiplierBadge.classList.add("hidden");
    }

    shieldBadge.classList.toggle("hidden", !hasShield);
  }

  function openStartScreen() {
    state = "menu";
    activeMode = saveData.selectedMode || "classic";
    currentStageIdx = Math.max(0, saveData.selectedStage - 1);
    plane.x = 240;
    planeDestroyed = false;
    crashRevealTimer = 0;
    plane.crashRoll = 0;
    obstacles = [];
    collectibles = [];
    enemies = [];
    playerBullets = [];
    enemyBullets = [];
    particles = [];
    enemyDebris = [];
    floatingTexts = [];
    resetTouchControls();
    keysDown.clear();
    phaseBannerTimer = 0;
    phaseBanner.classList.add("hidden");
    flightHud.classList.add("hidden");
    syncMobileControlsVisibility();
    hideCombatOverlays();
    closeAllModals();
    startScreenOverlay.classList.remove("hidden");
    refreshStartScreenUI();
    updatePauseUI();
  }

  function getDogfightPhaseTarget(stageObj) {
    return Number.isFinite(stageObj.targetSectors) ? stageObj.targetSectors + 8 : Infinity;
  }

  function prepareMission(startStageId) {
    activeMode = saveData.selectedMode || "classic";
    const chosenId = activeMode === "dogfight" ? saveData.selectedDogfightStage || 1 : startStageId;
    currentStageIdx = Math.max(0, Math.min(STAGES.length - 1, chosenId - 1));
    score = 0;
    runCoins = 0;
    totalSectors = 0;
    stageSectors = 0;
    collectedCount = 0;
    multiplierTimer = 0;
    hasShield = (saveData.upgrades.startShield || 0) > 0;
    invulnTimer = 0;
    phaseBannerTimer = 0;
    spawnCounter = 0;
    shakeTime = 0;
    shakeStrength = 0;

    // Dogfight resets
    const startSt = getCurrentStage();
    playerHp = maxPlayerHp;
    rockets = 2;
    activeWeapon = "standard";
    weaponTimer = 0;
    fireCooldown = 0;
    rocketCooldown = 0;
    supplySpawnTimer = 12.0;
    combatDropCooldown = 0;
    powerupDropCooldown = 0;
    sectorsSinceItem = 1;
    sectorsSincePowerup = 2;
    lastCollectibleType = null;
    wave = startSt.id;
    waveKills = 0;
    waveTarget = getDogfightPhaseTarget(startSt);
    runKills = 0;
    runBossKills = 0;
    enemySpawnTimer = 0.6;
    bossSpawnedInWave = false;
    enemies = [];
    playerBullets = [];
    enemyBullets = [];
    muzzleFlash.timer = 0;
    pointerState.active = false;
    keysDown.clear();

    // Park player warbird on the WWII airfield runway ready for automatic takeoff
    plane.x = 128;
    plane.y = PLAY_H - 22;
    resetPlaneFlightState();
    plane.rotation = -0.09;
    plane.crashRoll = 0;
    planeDestroyed = false;
    crashRevealTimer = 0;
    crashSmokeTimer = 0;
    takeoff.active = false;
    takeoff.timer = 0;
    takeoff.airfieldX = 0;
    takeoff.gearDeploy = 1;
    takeoff.liftedOff = false;
    takeoff.speed = 0;
    obstacles = [];
    collectibles = [];
    particles = [];
    enemyDebris = [];
    floatingTexts = [];
    flakBursts = [];
    phaseBanner.classList.add("hidden");

    const st = getCurrentStage();
    state = "ready";
    if (readyStageRoundel) {
      readyStageRoundel.innerHTML =
        st.id === 1
          ? `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#c92d25"/><circle cx="12" cy="12" r="7" fill="#f2f1ec"/><circle cx="12" cy="12" r="3.8" fill="#1d4d9c"/><ellipse cx="9.5" cy="7.5" rx="5" ry="2.6" fill="#ffffff" opacity="0.32"/></svg>`
          : STAGE_FLAGS_SVG[st.id] || STAGE_FLAGS_SVG[1];
    }

    if (activeMode === "dogfight") {
      readyStageTag.textContent = `COMBATE AÉREO · FASE ${st.id} (${st.name.toUpperCase()})`;
      readyStageGoal.textContent = Number.isFinite(waveTarget)
        ? `Meta: abata ${waveTarget} inimigos (e o chefe!) para avançar.`
        : "Fase Final Infinita: enfrente todos os esquadrões e acumule moedas!";
      if (readyControlsLine) {
        readyControlsLine.innerHTML = isTouchMobileDevice()
          ? `<strong>Analógico</strong> voa <span class="ready-dot">·</span> <strong>Botões</strong> atiram, foguete e loop ↺.`
          : `<kbd class="go-keycap">WASD</kbd>/<kbd class="go-keycap">Setas</kbd> voa <span class="ready-dot">·</span> ` +
            `<kbd class="go-keycap">Espaço</kbd> atira <span class="ready-dot">·</span> ` +
            `<kbd class="go-keycap">Shift</kbd> foguete <span class="ready-dot">·</span> ` +
            `<kbd class="go-keycap">Q</kbd>/<kbd class="go-keycap">E</kbd> loop.`;
      }
    } else {
      readyStageTag.textContent = `VOO RASANTE · FASE ${st.id} (${st.name.toUpperCase()})`;
      readyStageGoal.textContent = Number.isFinite(st.targetSectors)
        ? `Meta: atravesse ${st.targetSectors} setores para avançar.`
        : "Modo Infinito: quebre barreiras, abata inimigos e junte moedas!";
      if (readyControlsLine) {
        readyControlsLine.innerHTML = isTouchMobileDevice()
          ? `Botão <strong>SUBIR</strong> voa <span class="ready-dot">·</span> <strong>ATIRAR</strong> dispara <span class="ready-dot">·</span> <strong>LOOP ↺</strong> gira 360°.`
          : `<kbd class="go-keycap">Espaço</kbd>/<kbd class="go-keycap">W</kbd> sobe <span class="ready-dot">·</span> ` +
            `<kbd class="go-keycap">F</kbd>/<kbd class="go-keycap">Shift</kbd> atira <span class="ready-dot">·</span> ` +
            `<kbd class="go-keycap">Q</kbd>/<kbd class="go-keycap">E</kbd> loop.`;
      }
    }

    startScreenOverlay.classList.add("hidden");
    closeAllModals();
    hideCombatOverlays();
    readyOverlay.classList.remove("hidden");
    flightHud.classList.remove("hidden");
    updateFlightHUD();
    updatePauseUI();
  }

  function beginFlight() {
    state = "takeoff";
    takeoff.active = true;
    takeoff.timer = 0;
    takeoff.airfieldX = 0;
    takeoff.gearDeploy = 1;
    takeoff.liftedOff = false;
    takeoff.speed = 26;
    plane.x = 128;
    plane.y = PLAY_H - 22;
    plane.vy = 0;
    plane.rotation = -0.09;

    hideCombatOverlays();
    syncMobileControlsVisibility();
    updatePauseUI();
    emitExhaust(10, true);
    sfx.playThrottle();
  }

  function completeTakeoff() {
    const targetX = activeMode === "dogfight" ? 180 : 240;
    const targetY = PLAY_H * 0.46;
    takeoff.active = false;
    takeoff.gearDeploy = 0;
    plane.x = targetX;
    plane.y = targetY;
    resetPlaneFlightState();
    plane.rotation = 0;
    updateLoopButtonUI();

    state = "playing";
    syncMobileControlsVisibility();
    updatePauseUI();
    addFloatingText(plane.x + 26, plane.y - 28, "EM VOO! ASSUMA O CONTROLE!", "#ffe89a");

    if (activeMode === "dogfight") {
      enemySpawnTimer = 0.45;
      spawnEnemy("scout");
    } else {
      spawnObstacle(W + 170);
      spawnObstacle(W + 170 + OBSTACLE_SPACING);
      spawnObstacle(W + 170 + OBSTACLE_SPACING * 2);
      plane.vy = FLAP_IMPULSE * 0.52;
      emitExhaust(5, true);
    }
  }

  function chooseItemType() {
    const profile = getStageLootProfile();
    const canPowerup = sectorsSincePowerup >= profile.classicPowerupSectors && powerupDropCooldown <= 0;
    if (!canPowerup) {
      return Math.random() < 0.74 ? "coin" : "medal";
    }
    const w = { ...profile.classicWeights };
    if (hasShield) w.shield = 0;
    if (multiplierTimer > 3.0) w.combo = Math.round(w.combo * 0.2);
    const chosen = pickWeightedLoot(w, lastCollectibleType);
    lastCollectibleType = chosen;
    return chosen;
  }

  function spawnObstacle(xPos) {
    const st = getCurrentStage();
    const gap = st.gap;
    const minTop = 82;
    const maxTop = PLAY_H - gap - 92;
    const prevObs = obstacles[obstacles.length - 1] || null;

    // Keep consecutive obstacle openings within a smooth vertical step
    let gapTop = minTop + Math.random() * Math.max(20, maxTop - minTop);
    if (prevObs) {
      const maxDelta = 175;
      const lowBound = Math.max(minTop, prevObs.gapTop - maxDelta);
      const highBound = Math.min(maxTop, prevObs.gapTop + maxDelta);
      gapTop = lowBound + Math.random() * Math.max(20, highBound - lowBound);
    }
    const gapBottom = gapTop + gap;

    spawnCounter += 1;

    // After first couple of openings, spawn either a destructible blocked gate or a hovering enemy between pillars!
    let barricade = null;
    let enemy = null;
    if (spawnCounter >= 3) {
      const hazardRoll = Math.random();
      if (hazardRoll < 0.28) {
        const hp = 2 + Math.floor(currentStageIdx / 2);
        barricade = {
          hp,
          maxHp: hp,
          broken: false,
          hitFlash: 0,
        };
      } else if (hazardRoll < 0.67) {
        const hp = 2 + Math.floor(currentStageIdx / 2);
        enemy = {
          y: gapTop + gap * 0.5,
          baseY: gapTop + gap * 0.5,
          hp,
          maxHp: hp,
          alive: true,
          hitFlash: 0,
          phase: Math.random() * Math.PI * 2,
        };
      }
    }

    obstacles.push({
      x: xPos,
      gapTop,
      gapBottom,
      passed: false,
      beaconPhase: Math.random() * Math.PI * 2,
      barricade,
      enemy,
    });

    sectorsSinceItem += 1;
    sectorsSincePowerup += 1;

    // Controlled stage-balanced Voo Rasante item pacing
    const lootProfile = getStageLootProfile();
    const allowClassicSpawn =
      collectibles.length < lootProfile.maxActive &&
      sectorsSinceItem >= 2 &&
      (sectorsSinceItem >= 3 || Math.random() < 0.48 + lootProfile.dropBonus);

    if (allowClassicSpawn) {
      const inGap = !barricade && !enemy && (!prevObs || Math.random() < 0.42);
      const itemType = chooseItemType();
      sectorsSinceItem = 0;
      if (itemType === "shield" || itemType === "combo" || itemType === "ace") {
        sectorsSincePowerup = 0;
        powerupDropCooldown = lootProfile.classicCooldown;
      }
      const currCenter = (gapTop + gapBottom) * 0.5;
      let itemX;
      let itemY;

      if (inGap) {
        itemX = xPos + OBSTACLE_WIDTH * 0.5;
        itemY = gapTop + gap * (0.42 + Math.random() * 0.16);
      } else {
        // Place along the safe flight corridor between prevObs and current obs
        const prevCenter = prevObs ? (prevObs.gapTop + prevObs.gapBottom) * 0.5 : PLAY_H * 0.46;
        const startX = prevObs ? prevObs.x + OBSTACLE_WIDTH : xPos - (OBSTACLE_SPACING - OBSTACLE_WIDTH);
        itemX = startX + (xPos - startX) * 0.5;

        const avgCenter = (prevCenter + currCenter) * 0.5;
        const minCorridor = Math.max(96, Math.min(prevCenter, currCenter) - 18);
        const maxCorridor = Math.min(PLAY_H - 96, Math.max(prevCenter, currCenter) + 18);
        itemY = Math.max(minCorridor, Math.min(maxCorridor, avgCenter + (Math.random() - 0.5) * 32));
      }

      const initVy = (Math.random() < 0.5 ? -1 : 1) * (46 + Math.random() * 28);
      collectibles.push({
        x: itemX,
        baseY: itemY,
        y: itemY,
        vx: (Math.random() - 0.5) * 32,
        vy: initVy,
        cruiseSpeed: 58 + Math.random() * 24,
        steerTimer: 0.8 + Math.random() * 1.1,
        life: 0,
        maxLife: 16,
        type: itemType,
        radius: 16,
        phase: Math.random() * Math.PI * 2,
        collected: false,
      });
    }
  }

  function triggerMuzzleFlash(style, duration = 0.075) {
    muzzleFlash.style = style || "standard";
    muzzleFlash.maxTimer = duration;
    muzzleFlash.timer = duration;
    muzzleFlash.side = -muzzleFlash.side;
  }

  function fireClassicGuns() {
    if (state !== "playing" || activeMode !== "classic" || fireCooldown > 0) return;
    fireCooldown = 0.14;
    const dmg = getBulletDamage();
    playerBullets.push({
      x: plane.x + 28,
      y: plane.y + 2,
      vx: 820,
      vy: 0,
      damage: dmg,
      style: "standard",
      isRocket: false,
      life: 0,
    });
    triggerMuzzleFlash("standard", 0.07);
    sfx.playGunshot();
  }

  function updateClassicProjectiles(dt) {
    if (fireCooldown > 0) fireCooldown = Math.max(0, fireCooldown - dt);
    if (
      classicFireHoldPointerId !== null ||
      keysDown.has("KeyF") ||
      keysDown.has("KeyJ") ||
      keysDown.has("ShiftLeft") ||
      keysDown.has("ShiftRight")
    ) {
      fireClassicGuns();
    }

    for (let i = playerBullets.length - 1; i >= 0; i--) {
      const b = playerBullets[i];
      b.life += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      let hit = false;
      for (const obs of obstacles) {
        // Check destructible gate (barricade)
        if (obs.barricade && !obs.barricade.broken) {
          const gateLeft = obs.x + OBSTACLE_WIDTH * 0.35;
          const gateRight = obs.x + OBSTACLE_WIDTH * 0.65;
          if (b.x + 8 >= gateLeft && b.x - 8 <= gateRight && b.y >= obs.gapTop && b.y <= obs.gapBottom) {
            obs.barricade.hp -= b.damage;
            obs.barricade.hitFlash = 0.12;
            hit = true;
            emitWeaponImpact(b.x, b.y, b);
            if (obs.barricade.hp <= 0) {
              obs.barricade.broken = true;
              addPoints(120);
              const c = awardCoins(10);
              emitBurst(
                obs.x + OBSTACLE_WIDTH * 0.5,
                (obs.gapTop + obs.gapBottom) * 0.5,
                ["#c99c58", "#735838", "#ffd85e", "#4a4e47"],
                24,
                190
              );
              addFloatingText(obs.x + 38, (obs.gapTop + obs.gapBottom) * 0.5, `+${c} 🪙`, "#ffd86b");
              sfx.playEnemyHit();
              updateFlightHUD();
            } else {
              sfx.playEnemyHit();
            }
            break;
          }
        }

        // Check enemy between pillars
        if (obs.enemy && obs.enemy.alive) {
          const ex = obs.x + OBSTACLE_WIDTH * 0.5;
          const ey = obs.enemy.y;
          if (Math.abs(b.x - ex) <= 26 && Math.abs(b.y - ey) <= 18) {
            obs.enemy.hp -= b.damage;
            obs.enemy.hitFlash = 0.12;
            hit = true;
            emitWeaponImpact(b.x, b.y, b);
            if (obs.enemy.hp <= 0) {
              obs.enemy.alive = false;
              addPoints(150);
              const c = awardCoins(15);
              spawnEnemyWreckage(ex, ey, "scout", null);
              addFloatingText(ex, ey - 16, `+${c} 🪙`, "#ffd86b");
              sfx.playExplosion();
              updateFlightHUD();
            } else {
              sfx.playEnemyHit();
            }
            break;
          }
        }
      }

      if (hit || b.x > W + 30) {
        playerBullets.splice(i, 1);
      }
    }
  }

  function addFloatingText(x, y, text, color = "#fff6df") {
    floatingTexts.push({ x, y, text, color, life: 0, maxLife: 0.9 });
  }

  function addPoints(basePoints) {
    const mult = multiplierTimer > 0 ? 2 : 1;
    const gained = basePoints * mult;
    score += gained;
    return gained;
  }

  function emitExhaust(count = 4, burst = false) {
    if (particles.length >= MAX_PARTICLES) return;
    const cos = Math.cos(plane.rotation);
    const sin = Math.sin(plane.rotation);
    const tailX = plane.x - cos * 24;
    const tailY = plane.y - sin * 24;

    for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
      particles.push({
        x: tailX + (Math.random() - 0.5) * 4,
        y: tailY + (Math.random() - 0.5) * 4,
        vx: -110 - Math.random() * (burst ? 95 : 40),
        vy: (Math.random() - 0.5) * (burst ? 65 : 24) + (burst ? 25 : 0),
        size: (burst ? 4.5 : 3) + Math.random() * 4,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.25,
        color: burst && i < 2 ? "#ffb347" : "#9aa197",
      });
    }
  }

  function getEnemyDebrisColors(kind, bossSpec) {
    if (kind === "bomber" && bossSpec) {
      return { top: bossSpec.top || "#4e5946", bot: bossSpec.bot || "#2b3228" };
    }
    if (kind === "heavy_gunship") return { top: "#4b4c3b", bot: "#f4be34" };
    if (kind === "stuka") return { top: "#354231", bot: "#f0bc32" };
    if (kind === "interceptor") return { top: "#364036", bot: "#f5b618" };
    return { top: "#1b3c2f", bot: "#8f9d98" };
  }

  function pushDebrisPiece(piece) {
    if (enemyDebris.length >= MAX_DEBRIS) {
      enemyDebris.shift();
    }
    enemyDebris.push(piece);
  }

  function spawnEnemyWreckage(x, y, kind = "scout", bossSpec = null) {
    const isBoss = kind === "bomber";
    const colors = getEnemyDebrisColors(kind, bossSpec);

    emitBurst(
      x,
      y,
      ["#ff4d2e", "#ff9e36", "#ffe99e", "#2d3033"],
      isBoss ? 54 : 32,
      isBoss ? 290 : 215
    );

    const parts = isBoss
      ? [
          "fuselage",
          "fuselage",
          "wing",
          "wing",
          "wing",
          "wing",
          "tail",
          "tail",
          "engine",
          "engine",
          "panel",
          "panel",
          "panel",
          "panel",
        ]
      : ["fuselage", "wing", "wing", "tail", "engine", "panel", "panel"];

    const spreadX = isBoss ? 68 : 16;
    const spreadY = isBoss ? 34 : 12;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      pushDebrisPiece({
        x: x + (Math.random() - 0.5) * spreadX,
        y: y + (Math.random() - 0.5) * spreadY,
        z: (Math.random() - 0.5) * (isBoss ? 56 : 32),
        vx: (Math.random() - 0.5) * (isBoss ? 230 : 170) - 42,
        vy: -55 - Math.random() * 115 + (Math.random() - 0.35) * 95,
        vz: (Math.random() - 0.5) * 65,
        gravity: 390 + Math.random() * 135,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 11,
        vRotY: (Math.random() - 0.5) * 11,
        vRotZ: (Math.random() - 0.5) * 13,
        scale: (isBoss ? 1.32 : 1) * (0.86 + Math.random() * 0.42),
        part,
        color: i % 2 === 0 ? colors.top : colors.bot,
        life: 0,
        maxLife: 2.8 + Math.random() * 1.1,
        smokeTimer: Math.random() * 0.035,
        hitGround: false,
      });
    }
  }

  function spawnWeakPointDebris(x, y) {
    for (let i = 0; i < 3; i++) {
      pushDebrisPiece({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 140 - 35,
        vy: -40 - Math.random() * 85,
        vz: (Math.random() - 0.5) * 45,
        gravity: 400 + Math.random() * 120,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 12,
        vRotY: (Math.random() - 0.5) * 12,
        vRotZ: (Math.random() - 0.5) * 12,
        scale: 0.92 + Math.random() * 0.25,
        part: i === 0 ? "engine" : "panel",
        color: "#3a4048",
        life: 0,
        maxLife: 2.4 + Math.random() * 0.7,
        smokeTimer: Math.random() * 0.035,
        hitGround: false,
      });
    }
  }

  function spawnPlayerWreckage(x, y, liv) {
    const parts = [
      "fuselage",
      "fuselage",
      "wing",
      "wing",
      "tail",
      "engine",
      "panel",
      "panel",
      "panel",
      "panel",
      "wing",
    ];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      pushDebrisPiece({
        x: x + (Math.random() - 0.5) * 28,
        y: y - 4 - Math.random() * 14,
        z: (Math.random() - 0.5) * 36,
        vx: (Math.random() - 0.5) * 280,
        vy: -135 - Math.random() * 215,
        vz: (Math.random() - 0.5) * 85,
        gravity: 430 + Math.random() * 130,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 14,
        vRotY: (Math.random() - 0.5) * 14,
        vRotZ: (Math.random() - 0.5) * 16,
        scale: 0.95 + Math.random() * 0.45,
        part,
        color: i % 3 === 0 ? liv.top : i % 3 === 1 ? liv.wing : liv.mid,
        life: 0,
        maxLife: 3.1 + Math.random() * 0.9,
        smokeTimer: 0.01,
        hitGround: false,
      });
    }
  }

  function emitBurst(x, y, colors, count = 22, speedMax = 180) {
    if (count >= 18 && particles.length < MAX_PARTICLES) {
      particles.push({
        isRing: true,
        x,
        y,
        vx: 0,
        vy: 0,
        size: count >= 40 ? 96 : 62,
        life: 0,
        maxLife: 0.34,
        color: colors[0] || "#ffe28a",
        gravity: 0,
      });
    }
    for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * speedMax;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        size: 3.5 + Math.random() * 6.5,
        life: 0,
        maxLife: 0.38 + Math.random() * 0.42,
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: 220,
      });
    }
  }

  function emitWeaponImpact(x, y, bullet, armored = false) {
    if (armored) {
      emitBurst(x, y, ["#9fe4ff", "#ffffff", "#5fa8c9"], 6, 115);
      return;
    }
    if (bullet && bullet.isRocket) {
      emitBurst(x, y, ["#ff6e2e", "#ffb84d", "#fff6d6", "#4b4e4a"], 22, 195);
      if (particles.length < MAX_PARTICLES) {
        particles.push({
          isRing: true,
          x,
          y,
          vx: 0,
          vy: 0,
          size: 46,
          life: 0,
          maxLife: 0.24,
          color: "#fff3cc",
          gravity: 0,
        });
      }
      if (saveData.shake && shakeTime < 0.08) {
        shakeTime = 0.12;
        shakeStrength = Math.max(shakeStrength, 3.6);
      }
      return;
    }

    const style = bullet ? bullet.style : "standard";
    if (style === "cannon") {
      if (particles.length < MAX_PARTICLES) {
        particles.push({
          isRing: true,
          x,
          y,
          vx: 0,
          vy: 0,
          size: 44,
          life: 0,
          maxLife: 0.22,
          color: "#79a8ff",
          gravity: 0,
        });
      }
      emitBurst(x, y, ["#79a8ff", "#d4e8ff", "#ffffff"], 11, 145);
    } else if (style === "spread") {
      emitBurst(x, y, ["#ff7330", "#ffbd59", "#fff4cc"], 9, 130);
    } else if (style === "rapid") {
      emitBurst(x, y, ["#5ce6d0", "#c4fff5", "#ffffff"], 6, 115);
    } else {
      emitBurst(x, y, ["#ffe588", "#ffae42", "#ffffff"], 7, 105);
    }
  }

  function emitProjectileTrail(x, y, color, size, maxLife, vx = -60, vy = 0, gravity = 0) {
    if (!saveData.fx || particles.length >= MAX_PARTICLES - 50) return;
    particles.push({
      x,
      y,
      vx,
      vy,
      size,
      life: 0,
      maxLife,
      color,
      gravity,
    });
  }

  function spawnFlakBurst() {
    flakBursts.push({
      x: W + 30,
      y: 60 + Math.random() * (PLAY_H - 160),
      life: 0,
      maxLife: 0.75,
      radius: 14 + Math.random() * 14,
    });
  }

  function updateLoopButtonUI() {
    const lp = plane.loop;
    const cooling = !lp.active && lp.cooldown > 0;
    const lbl = lp.active ? "360°!" : cooling ? `${lp.cooldown.toFixed(1)}s` : "LOOP";
    if (dogfightLoopBtn) {
      dogfightLoopBtn.classList.toggle("cooling", cooling);
      dogfightLoopBtn.classList.toggle("active-loop", lp.active);
    }
    if (classicLoopBtn) {
      classicLoopBtn.classList.toggle("cooling", cooling);
      classicLoopBtn.classList.toggle("active-loop", lp.active);
    }
    if (touchLoopLabel) setTextCached(touchLoopLabel, "loopBtnLbl", lbl);
    if (touchClassicLoopLabel) setTextCached(touchClassicLoopLabel, "classicLoopBtnLbl", lbl);
  }

  function startBackLoop() {
    if (state !== "playing") return false;
    const lp = plane.loop;
    if (lp.active || lp.cooldown > 0) return false;

    const availTop = Math.max(46, (plane.y - 44) * 0.5);
    const radius = Math.max(48, Math.min(LOOP_RADIUS, availTop));
    lp.active = true;
    lp.timer = 0;
    lp.duration = LOOP_DURATION;
    lp.radius = radius;
    lp.centerX = plane.x;
    lp.centerY = plane.y - radius;
    lp.driftBack = activeMode === "dogfight" ? Math.min(68, Math.max(0, plane.x - 95)) : 0;
    lp.progress = 0;
    lp.trailTimer = 0;

    emitExhaust(10, true);
    addFloatingText(plane.x, plane.y - 26, "LOOP 360°!", "#8fe8ff");
    sfx.playThrottle();
    updateLoopButtonUI();
    return true;
  }

  function updateBackLoop(dt) {
    const lp = plane.loop;
    if (lp.cooldown > 0 && !lp.active) {
      lp.cooldown = Math.max(0, lp.cooldown - dt);
      updateLoopButtonUI();
    }
    if (!lp.active) return false;

    lp.timer += dt;
    const rawT = Math.min(1, lp.timer / Math.max(0.25, lp.duration));
    const smoothT = 0.5 - 0.5 * Math.cos(rawT * Math.PI);
    const u = rawT * 0.45 + smoothT * 0.55;
    lp.progress = u;

    const theta = u * Math.PI * 2;
    const prevX = plane.x;
    const prevY = plane.y;

    const targetX = lp.centerX + Math.sin(theta) * lp.radius - lp.driftBack * u;
    const targetY = lp.centerY + Math.cos(theta) * lp.radius;

    const minX = activeMode === "dogfight" ? 46 : 96;
    const maxX = activeMode === "dogfight" ? W * 0.72 : 360;
    plane.x = Math.max(minX, Math.min(maxX, targetX));
    plane.y = Math.max(36, Math.min(PLAY_H - 26, targetY));
    plane.vx = (plane.x - prevX) / Math.max(0.001, dt);
    plane.vy = (plane.y - prevY) / Math.max(0.001, dt);
    plane.rotation = -theta;

    lp.trailTimer -= dt;
    if (lp.trailTimer <= 0 && particles.length < MAX_PARTICLES - 12) {
      lp.trailTimer = 0.018;
      const cos = Math.cos(plane.rotation);
      const sin = Math.sin(plane.rotation);
      const tailX = plane.x - cos * 24;
      const tailY = plane.y - sin * 24;
      particles.push({
        x: tailX,
        y: tailY,
        vx: -95 + (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 16,
        size: 5.0 + Math.random() * 2.2,
        life: 0,
        maxLife: 0.44,
        color: "#d8d8d8",
        gravity: 0,
      });
    }

    if (rawT >= 1) {
      lp.active = false;
      lp.progress = 0;
      lp.cooldown = LOOP_COOLDOWN;
      plane.rotation = 0;
      plane.vx = activeMode === "dogfight" ? 110 : 0;
      plane.vy = activeMode === "classic" ? -90 : 0;
      emitExhaust(7, true);
      updateLoopButtonUI();
    }
    return true;
  }

  function flap() {
    if (state === "ready") {
      beginFlight();
      return;
    }
    if (state === "gameover") {
      if (performance.now() - gameOverAt > 380) {
        prepareMission(saveData.selectedStage);
      }
      return;
    }
    if (state !== "playing" || plane.loop.active) return;

    plane.vy = FLAP_IMPULSE;
    emitExhaust(6, true);
    sfx.playThrottle();
  }

  function togglePause() {
    if (state === "playing") {
      state = "paused";
      resetTouchControls();
      syncMobileControlsVisibility();
      hideCombatOverlays();
      pauseOverlay.classList.remove("hidden");
      updatePauseUI();
    } else if (state === "paused") {
      state = "playing";
      syncMobileControlsVisibility();
      hideCombatOverlays();
      updatePauseUI();
    }
  }

  function advanceStageIfNeeded() {
    const st = getCurrentStage();
    if (!Number.isFinite(st.targetSectors)) return;
    if (stageSectors < st.targetSectors) return;
    if (currentStageIdx >= STAGES.length - 1) return;

    currentStageIdx += 1;
    stageSectors = 0;
    const nextStage = getCurrentStage();

    if (nextStage.id > saveData.unlockedStage) {
      saveData.unlockedStage = nextStage.id;
      persistSave();
    }

    const bonus = 150 * nextStage.id;
    score += bonus;
    const bonusCoins = awardCoins(20 * nextStage.id);

    phaseBannerKicker.textContent = "NOVA ZONA DE COMBATE";
    phaseBannerTitle.textContent = `FASE ${nextStage.id} · ${nextStage.name.toUpperCase()}`;
    phaseBannerBonus.textContent = `+${bonus} PTS · +${bonusCoins} MOEDAS`;
    phaseBanner.classList.remove("hidden");
    phaseBannerTimer = 2.8;

    sfx.playStageUp();
    addFloatingText(plane.x, plane.y - 36, `FASE ${nextStage.id}! +${bonusCoins}🪙`, "#9ae68f");
  }

  function getMedalInfo(pts) {
    if (pts >= 3500) return { cls: "ace", symbol: "✠", title: "ÁS DOS CÉUS" };
    if (pts >= 2000) return { cls: "gold", symbol: "★", title: "OURO" };
    if (pts >= 1000) return { cls: "silver", symbol: "★", title: "PRATA" };
    if (pts >= 400) return { cls: "bronze", symbol: "★", title: "BRONZE" };
    return { cls: "none", symbol: "✦", title: "RECRUTA" };
  }

  function shatterPlayerOnGround() {
    if (planeDestroyed) return;
    plane.y = PLAY_H - plane.radiusY;
    planeDestroyed = true;
    crashRevealTimer = 0.72;
    if (saveData.shake) {
      shakeTime = 0.55;
      shakeStrength = 14;
    }

    emitBurst(
      plane.x,
      PLAY_H - 10,
      ["#ff4d2e", "#ff9e36", "#fff0a8", "#2d3033", "#222426"],
      58,
      320
    );
    spawnPlayerWreckage(plane.x, PLAY_H - 8, getLivery());
    sfx.playExplosion();
  }

  function finalizeGameOver() {
    if (state === "gameover") return;
    state = "gameover";
    gameOverAt = performance.now();

    const st = getCurrentStage();
    finalScoreEl.textContent = String(score);
    finalBestScoreEl.textContent = String(saveData.bestScore);
    finalCoinsEarnedEl.textContent = `+${runCoins} (Total: ${saveData.coins})`;
    if (activeMode === "dogfight") {
      finalDetailsLabel.textContent = "ABATES / ITENS";
      finalDetailsEl.textContent = `${runKills} / ${collectedCount}`;
      finalStageLabel.textContent = "FASE ALCANÇADA";
      finalStageEl.textContent = `Fase ${st.id} · ${st.shortName}`;
    } else {
      finalDetailsLabel.textContent = "SETORES / ITENS";
      finalDetailsEl.textContent = `${totalSectors} / ${collectedCount}`;
      finalStageLabel.textContent = "FASE ALCANÇADA";
      finalStageEl.textContent = `Fase ${st.id} · ${st.shortName}`;
    }
    newRecordBadgeEl.classList.toggle("hidden", !window.__lastRunIsNewRecord);

    const medal = getMedalInfo(score);
    medalBadgeEl.className = `go-medal-wrap ${medal.cls}`;
    medalTitleEl.textContent = medal.title;
    if (finalStageFlagEl) {
      finalStageFlagEl.innerHTML = STAGE_FLAGS_SVG[st.id] || STAGE_FLAGS_SVG[1];
    }

    phaseBanner.classList.add("hidden");
    flightHud.classList.add("hidden");
    resetTouchControls();
    syncMobileControlsVisibility();
    updatePauseUI();
    hideCombatOverlays();
    gameOverOverlay.classList.remove("hidden");
  }

  function triggerGameOver() {
    if (state === "dying" || state === "gameover") return;
    state = "dying";
    planeDestroyed = false;
    hasShield = false;
    invulnTimer = 0;
    plane.crashRoll = 0;
    crashSmokeTimer = 0;

    // Persist progression immediately while crash plays out
    saveData.flights += 1;
    saveData.coins += runCoins;
    if (activeMode === "dogfight") {
      saveData.dogfightKills += runKills;
      saveData.bossKills += runBossKills;
    } else {
      saveData.lifetimeSectors += totalSectors;
    }
    saveData.lifetimeItems += collectedCount;

    const isNewRecord = score > saveData.bestScore;
    window.__lastRunIsNewRecord = isNewRecord;
    if (isNewRecord) {
      saveData.bestScore = score;
    }
    evaluateTrophies();
    persistSave();

    phaseBanner.classList.add("hidden");
    flightHud.classList.add("hidden");
    resetTouchControls();
    syncMobileControlsVisibility();
    hideCombatOverlays();

    if (plane.y + plane.radiusY >= PLAY_H - 3) {
      shatterPlayerOnGround();
    } else {
      plane.vy = Math.max(-75, Math.min(plane.vy, 45));
      if (saveData.shake) {
        shakeTime = 0.25;
        shakeStrength = 8;
      }
      emitBurst(plane.x, plane.y, ["#ff5a36", "#ffae42", "#2d3033"], 20, 165);
      addFloatingText(plane.x, plane.y - 26, "ABATIDO! EM CHAMAS!", "#ff7854");
      sfx.playEnemyHit();
    }
  }

  function handleCollision() {
    if (studioGodMode || isPlaneInLoopFlip()) {
      if (plane.y + plane.radiusY >= PLAY_H) {
        plane.y = PLAY_H - plane.radiusY - 6;
        plane.vy = Math.min(plane.vy, -240);
      }
      if (plane.y - plane.radiusY < 4) {
        plane.y = 4 + plane.radiusY;
        plane.vy = 40;
      }
      return;
    }
    if (plane.y + plane.radiusY >= PLAY_H) {
      if (hasShield) {
        hasShield = false;
        invulnTimer = 1.15;
        plane.y = PLAY_H - plane.radiusY - 6;
        plane.vy = -310;
        if (saveData.shake) {
          shakeTime = 0.18;
          shakeStrength = 5;
        }
        emitBurst(plane.x, plane.y, ["#66c2f5", "#dff4ff", "#ffd65c"], 20, 160);
        addFloatingText(plane.x, plane.y - 26, "BLINDAGEM ABSORVEU!", "#8fe0ff");
        sfx.playShieldBreak();
        updateFlightHUD();
        return;
      }
      plane.y = PLAY_H - plane.radiusY;
      triggerGameOver();
      return;
    }

    if (plane.y - plane.radiusY < 4) {
      plane.y = 4 + plane.radiusY;
      plane.vy = 40;
    }

    if (invulnTimer > 0) return;

    const left = plane.x - plane.radiusX + 4;
    const right = plane.x + plane.radiusX - 2;
    const top = plane.y - plane.radiusY + 2;
    const bottom = plane.y + plane.radiusY - 2;

    for (const obs of obstacles) {
      const obsLeft = obs.x + 4;
      const obsRight = obs.x + OBSTACLE_WIDTH - 4;
      if (right > obsLeft && left < obsRight) {
        const hitTower = top < obs.gapTop || bottom > obs.gapBottom;
        const hitBarricade =
          obs.barricade &&
          !obs.barricade.broken &&
          right > obs.x + OBSTACLE_WIDTH * 0.34 &&
          left < obs.x + OBSTACLE_WIDTH * 0.66;
        const hitGapEnemy =
          obs.enemy &&
          obs.enemy.alive &&
          Math.abs(plane.x - (obs.x + OBSTACLE_WIDTH * 0.5)) < plane.radiusX + 18 &&
          Math.abs(plane.y - obs.enemy.y) < plane.radiusY + 12;

        if (hitTower || hitBarricade || hitGapEnemy) {
          if (hasShield) {
            hasShield = false;
            invulnTimer = 1.25;
            if (obs.barricade && !obs.barricade.broken) obs.barricade.broken = true;
            if (obs.enemy && obs.enemy.alive) obs.enemy.alive = false;
            if (saveData.shake) {
              shakeTime = 0.2;
              shakeStrength = 6;
            }
            emitBurst(plane.x, plane.y, ["#66c2f5", "#dff4ff", "#ffd65c"], 22, 175);
            addFloatingText(plane.x, plane.y - 28, "BLINDAGEM ABSORVEU!", "#8fe0ff");
            sfx.playShieldBreak();
            updateFlightHUD();
            return;
          }
          triggerGameOver();
          return;
        }
      }
    }
  }

  function updateCollectibles(dt, speed) {
    if (powerupDropCooldown > 0) powerupDropCooldown = Math.max(0, powerupDropCooldown - dt);
    if (combatDropCooldown > 0) combatDropCooldown = Math.max(0, combatDropCooldown - dt);
    const magnetRange = 28 + (saveData.upgrades.magnet || 0) * 85;
    const minX = 92;
    const maxX = W - 92;
    const minY = 78;
    const maxY = PLAY_H - 76;

    for (let i = collectibles.length - 1; i >= 0; i--) {
      const item = collectibles[i];
      item.phase += dt * 4.2;
      item.life = (item.life || 0) + dt;
      item.steerTimer = (item.steerTimer || 0) - dt;

      if (activeMode === "dogfight") {
        // Free-roaming aerial flight across all directions so the pilot actively chases the item (gentle, readable speed)
        const expiring = item.life >= (item.maxLife || 13.5);
        if (expiring) {
          item.vx += (-150 - item.vx) * Math.min(1, dt * 2.2);
          item.vy *= Math.max(0, 1 - dt * 1.5);
        } else {
          if (item.steerTimer <= 0) {
            item.steerTimer = 1.25 + Math.random() * 1.2;
            const ang = Math.random() * Math.PI * 2;
            const spd = item.cruiseSpeed || 84;
            item.targetVx = Math.cos(ang) * spd;
            item.targetVy = Math.sin(ang) * spd;
          }
          const tvx = item.targetVx !== undefined ? item.targetVx : item.vx || -78;
          const tvy = item.targetVy !== undefined ? item.targetVy : item.vy || 42;
          item.vx = (item.vx || tvx) + (tvx - (item.vx || tvx)) * Math.min(1, dt * 2.4);
          item.vy = (item.vy || tvy) + (tvy - (item.vy || tvy)) * Math.min(1, dt * 2.4);

          // Soft curved boundary steering so items fly to all sides of the screen without escaping early
          if (item.x < minX) {
            item.x = minX;
            item.vx = Math.abs(item.vx);
            item.targetVx = Math.abs(tvx);
          } else if (item.x > maxX) {
            item.x = maxX;
            item.vx = -Math.abs(item.vx);
            item.targetVx = -Math.abs(tvx);
          }
          if (item.baseY < minY) {
            item.baseY = minY;
            item.vy = Math.abs(item.vy);
            item.targetVy = Math.abs(tvy);
          } else if (item.baseY > maxY) {
            item.baseY = maxY;
            item.vy = -Math.abs(item.vy);
            item.targetVy = -Math.abs(tvy);
          }
        }
        item.x += (item.vx || 0) * dt;
        item.baseY += (item.vy || 0) * dt;
        item.y = item.baseY + Math.sin(item.phase) * 5.5;
      } else {
        // Voo Rasante: scrolls with stage while weaving gently up/down & slightly sideways so pilot must pursue it
        if (item.steerTimer <= 0) {
          item.steerTimer = 0.85 + Math.random() * 0.9;
          item.vy = (Math.random() < 0.5 ? -1 : 1) * (44 + Math.random() * 34);
          item.vx = (Math.random() - 0.5) * 34;
        }
        item.x -= (speed - (item.vx || 0)) * dt;
        item.baseY += (item.vy || 0) * dt;
        if (item.baseY < minY + 12) {
          item.baseY = minY + 12;
          item.vy = Math.abs(item.vy || 50);
        } else if (item.baseY > maxY - 12) {
          item.baseY = maxY - 12;
          item.vy = -Math.abs(item.vy || 50);
        }
        item.y = item.baseY + Math.sin(item.phase) * 6;
      }

      const dx = plane.x - item.x;
      const dy = plane.y - item.y;
      const dist = Math.hypot(dx, dy);

      if (magnetRange > 0 && dist < magnetRange && dist > 1) {
        item.x += (dx / dist) * 285 * dt;
        item.baseY += (dy / dist) * 285 * dt;
        item.y = item.baseY;
      }

      const hitDist = item.radius + 25;
      if (!item.collected && dist <= hitDist) {
        item.collected = true;
        collectedCount += 1;
        const spec = ITEM_TYPES[item.type];
        addPoints(spec.points);
        const coinsGained = awardCoins(spec.coins || 5);

        if (item.type === "coin") {
          addFloatingText(item.x, item.y - 14, `+${coinsGained} 🪙`, spec.textColor);
          emitBurst(item.x, item.y, ["#fff6bd", "#ffffff", "#ffe26a", "#ffd147"], 20, 145);
        } else if (item.type === "combo") {
          multiplierTimer = 8.0;
          addFloatingText(item.x, item.y - 14, "2X ATIVO!", spec.textColor);
        } else if (item.type === "shield") {
          hasShield = true;
          addFloatingText(item.x, item.y - 14, "ESCUDO ATIVO!", spec.textColor);
        } else if (item.type === "repair") {
          if (activeMode === "dogfight") {
            playerHp = Math.min(maxPlayerHp, playerHp + 35);
          }
          addFloatingText(item.x, item.y - 14, "+35 BLINDAGEM!", spec.textColor);
        } else if (item.type === "spread" || item.type === "cannon" || item.type === "rapid") {
          if (activeWeapon === item.type) {
            weaponTimer = Math.min(12.0, weaponTimer + 5.0);
          } else {
            activeWeapon = item.type;
            weaponTimer = 9.5;
          }
          if (rockets < 4) rockets += 1;
          addFloatingText(item.x, item.y - 14, `${WEAPON_SYSTEMS[item.type].label}!`, spec.textColor);
        } else if (item.type === "ace") {
          addFloatingText(item.x, item.y - 14, `INSÍGNIA DE ÁS! +${coinsGained} 🪙`, spec.textColor);
        } else {
          addFloatingText(item.x, item.y - 14, `ESTRELA! +${coinsGained} 🪙`, spec.textColor);
        }

        if (item.type !== "coin") {
          emitBurst(item.x, item.y, [spec.color, spec.ring, "#ffffff"], 14, 120);
        }
        sfx.playCollect(item.type);
        updateFlightHUD();
        collectibles.splice(i, 1);
        continue;
      }

      if (item.x < -55 || item.x > W + 90) collectibles.splice(i, 1);
    }
  }

  function getCurrentSpeed() {
    const st = getCurrentStage();
    if (st.id === STAGES.length) return Math.min(365, st.baseSpeed + stageSectors * 1.6);
    return st.baseSpeed;
  }

  /* =========================================================
     AERIAL COMBAT MODE (DOGFIGHT)
     ========================================================= */
  function chooseDogfightEnemyKind() {
    const stageId = getCurrentStage().id;
    const roll = Math.random();
    if (stageId === 1) {
      return roll < 0.35 ? "interceptor" : "scout";
    }
    if (stageId === 2) {
      if (roll < 0.3) return "stuka";
      if (roll < 0.65) return "interceptor";
      return "scout";
    }
    if (stageId === 3) {
      if (roll < 0.28) return "heavy_gunship";
      if (roll < 0.58) return "stuka";
      if (roll < 0.85) return "interceptor";
      return "scout";
    }
    // Stages 4 & 5: full enemy variety
    if (roll < 0.3) return "heavy_gunship";
    if (roll < 0.56) return "stuka";
    if (roll < 0.84) return "interceptor";
    return "scout";
  }

  function spawnEnemy(forceKind = null) {
    const stageId = getCurrentStage().id;
    const kind = forceKind || chooseDogfightEnemyKind();

    if (kind === "bomber") {
      const spec = BOSS_SPECS[Math.min(BOSS_SPECS.length - 1, stageId - 1)];
      const wpHp = 4 + stageId * 2;
      const hullHp = 10 + stageId * 4;
      enemies.push({
        kind: "bomber",
        name: spec.name,
        spec,
        x: W + 115,
        y: PLAY_H * 0.48,
        targetX: W - 210,
        stationed: false,
        vx: -135,
        vy: 0,
        hp: hullHp,
        maxHp: hullHp,
        radiusX: 74,
        radiusY: 42,
        fireTimer: 1.4,
        salvoCycle: 0,
        hitFlash: 0,
        armorMsgCooldown: 0,
        coreExposed: false,
        weakPoints: [
          { label: "Motor Sup.", offsetX: -36, offsetY: -64, radius: 22, hp: wpHp, maxHp: wpHp, destroyed: false, hitFlash: 0 },
          { label: "Torre Central", offsetX: -58, offsetY: 0, radius: 22, hp: wpHp + 1, maxHp: wpHp + 1, destroyed: false, hitFlash: 0 },
          { label: "Motor Inf.", offsetX: -36, offsetY: 64, radius: 22, hp: wpHp, maxHp: wpHp, destroyed: false, hitFlash: 0 },
        ],
        phase: 0,
        points: 600 + stageId * 150,
        coins: 40 + stageId * 10,
      });
      return;
    }

    if (kind === "heavy_gunship") {
      const y = 95 + Math.random() * (PLAY_H - 190);
      const hp = 5 + Math.floor(stageId / 2);
      enemies.push({
        kind: "heavy_gunship",
        x: W + 60,
        y,
        baseY: y,
        vx: -(72 + stageId * 4),
        vy: 0,
        hp,
        maxHp: hp,
        radiusX: 30,
        radiusY: 16,
        fireTimer: 1.3,
        hitFlash: 0,
        phase: Math.random() * Math.PI * 2,
        points: 240,
        coins: 15,
      });
      return;
    }

    if (kind === "stuka") {
      const y = 85 + Math.random() * (PLAY_H * 0.45);
      const hp = 3 + Math.floor(stageId / 3);
      enemies.push({
        kind: "stuka",
        x: W + 50,
        y,
        baseY: y,
        vx: -(105 + stageId * 6),
        vy: 16,
        hp,
        maxHp: hp,
        radiusX: 24,
        radiusY: 13,
        fireTimer: 1.15,
        hitFlash: 0,
        phase: Math.random() * Math.PI * 2,
        points: 190,
        coins: 12,
      });
      return;
    }

    if (kind === "interceptor") {
      const y = 85 + Math.random() * (PLAY_H - 170);
      const hp = 2 + Math.floor(stageId / 4);
      enemies.push({
        kind: "interceptor",
        x: W + 45,
        y,
        baseY: y,
        vx: -(145 + stageId * 7),
        vy: (Math.random() - 0.5) * 48,
        hp,
        maxHp: hp,
        radiusX: 20,
        radiusY: 11,
        fireTimer: 1.1 + Math.random() * 0.7,
        hitFlash: 0,
        phase: Math.random() * Math.PI * 2,
        points: 160,
        coins: 10,
      });
      return;
    }

    // Default: scout light fighter
    const y = 85 + Math.random() * (PLAY_H - 170);
    const hp = 2 + Math.floor(stageId / 3);
    enemies.push({
      kind: "scout",
      x: W + 50,
      y,
      baseY: y,
      vx: -(92 + stageId * 5),
      vy: 0,
      hp,
      maxHp: hp,
      radiusX: 24,
      radiusY: 12,
      fireTimer: 1.05 + Math.random() * 0.9,
      hitFlash: 0,
      phase: Math.random() * Math.PI * 2,
      points: 120,
      coins: 8,
    });
  }

  function firePlayerWeapons() {
    if (fireCooldown > 0 || state !== "playing" || activeMode !== "dogfight") return;
    if (isPlaneInLoopFlip()) return;
    const spec = WEAPON_SYSTEMS[activeWeapon] || WEAPON_SYSTEMS.standard;
    fireCooldown = spec.cooldown;

    const baseAim = plane.rotation * 0.18;
    const aimCos = Math.cos(baseAim);
    const aimSin = Math.sin(baseAim);
    const perpX = -aimSin;
    const perpY = aimCos;
    const muzzleX = plane.x + 28;
    const muzzleY = plane.y + 2;
    const baseDmg = getBulletDamage();

    if (activeWeapon === "spread") {
      for (const offsetAng of [-0.18, 0, 0.18]) {
        const ang = baseAim + offsetAng;
        playerBullets.push({
          x: muzzleX,
          y: muzzleY,
          vx: Math.cos(ang) * 780,
          vy: Math.sin(ang) * 780,
          damage: baseDmg,
          style: "spread",
          isRocket: false,
          life: 0,
        });
      }
      triggerMuzzleFlash("spread", 0.08);
      sfx.playGunshot();
    } else if (activeWeapon === "cannon") {
      for (const dy of [-7, 7]) {
        playerBullets.push({
          x: muzzleX + perpX * dy,
          y: muzzleY + perpY * dy,
          vx: aimCos * 720,
          vy: aimSin * 720,
          damage: baseDmg * 2,
          style: "cannon",
          isRocket: false,
          life: 0,
        });
      }
      triggerMuzzleFlash("cannon", 0.1);
      sfx.playEnemyHit();
    } else if (activeWeapon === "rapid") {
      const jitter = (Math.random() - 0.5) * 0.08;
      const ang = baseAim + jitter;
      playerBullets.push({
        x: muzzleX,
        y: muzzleY + (Math.random() - 0.5) * 6,
        vx: Math.cos(ang) * 920,
        vy: Math.sin(ang) * 920,
        damage: baseDmg,
        style: "rapid",
        isRocket: false,
        life: 0,
      });
      triggerMuzzleFlash("rapid", 0.055);
      sfx.playGunshot();
    } else {
      playerBullets.push({
        x: muzzleX,
        y: muzzleY,
        vx: aimCos * 780,
        vy: aimSin * 780,
        damage: baseDmg,
        style: "standard",
        isRocket: false,
        life: 0,
      });
      triggerMuzzleFlash("standard", 0.075);
      sfx.playGunshot();
    }
  }

  function firePlayerRocket() {
    if (rocketCooldown > 0 || rockets <= 0 || state !== "playing" || activeMode !== "dogfight") return;
    rockets -= 1;
    rocketCooldown = 0.48;
    const dropX = plane.x - 2;
    const dropY = plane.y + 15;
    playerBullets.push({
      x: dropX,
      y: dropY,
      vx: -125, // Starts slower than the aircraft (lags behind after detaching from under wing!)
      vy: 96,   // Clean downward release separation from the underwing pylon
      damage: 8,
      isRocket: true,
      life: 0,
      igniteAt: 0.3,
      ignited: false,
      boostTime: 0,
      ignitionFlash: 0,
      igniteX: dropX,
      igniteY: dropY,
      visualAngle: 0.16,
      trail: [{ x: dropX, y: dropY, age: 0, ignited: false }],
    });

    // Subtle pneumatic release vapor puff right beneath the wing pylon
    for (let k = 0; k < 4; k++) {
      emitProjectileTrail(
        dropX - 4 + (Math.random() - 0.5) * 8,
        dropY - 3,
        "#d8d8d8",
        3.2 + Math.random() * 1.8,
        0.24,
        -95 - Math.random() * 35,
        10 + Math.random() * 20,
        -6
      );
    }
    sfx.playThrottle();
    updateFlightHUD();
  }

  function damagePlayer() {
    if (studioGodMode || isPlaneInLoopFlip() || invulnTimer > 0 || state !== "playing") return;

    if (hasShield) {
      hasShield = false;
      invulnTimer = 1.25;
      if (saveData.shake) {
        shakeTime = 0.2;
        shakeStrength = 6;
      }
      emitBurst(plane.x, plane.y, ["#66c2f5", "#dff4ff", "#ffd65c"], 20, 165);
      addFloatingText(plane.x, plane.y - 26, "BLINDAGEM ABSORVEU!", "#8fe0ff");
      sfx.playShieldBreak();
      updateFlightHUD();
      return;
    }

    playerHp = Math.max(0, playerHp - PLAYER_HIT_DAMAGE);
    invulnTimer = 1.35;
    if (saveData.shake) {
      shakeTime = 0.26;
      shakeStrength = 8;
    }
    emitBurst(plane.x, plane.y, ["#ff6959", "#ffb347", "#4b4e4a"], 20, 175);
    addFloatingText(plane.x, plane.y - 26, `-${PLAYER_HIT_DAMAGE} BLINDAGEM!`, "#ff8f84");
    triggerHudAnim(dogfightVitals, "hud-hit-shake");
    sfx.playEnemyHit();
    updateFlightHUD();

    if (playerHp <= 0) {
      triggerGameOver();
    }
  }

  function dropCombatItem(x, y, guaranteed = false, baseChance = 0.22) {
    const profile = getStageLootProfile();
    const cap = profile.maxActive + (guaranteed ? 1 : 0);
    if (collectibles.length >= cap) return;
    if (!guaranteed) {
      if (combatDropCooldown > 0) return;
      if (Math.random() > baseChance + profile.dropBonus) return;
    }

    const canPowerup = powerupDropCooldown <= 0 || guaranteed;
    let itemType = "coin";

    if (!canPowerup) {
      itemType = Math.random() < 0.68 ? "coin" : "medal";
    } else {
      const w = { ...profile.combatWeights };
      const hpRatio = playerHp / maxPlayerHp;
      const bossActive = enemies.some((e) => e.kind === "bomber");

      // Smart survival & combat balancing
      if (hasShield) w.shield = 0;
      if (playerHp >= maxPlayerHp) w.repair = 0;
      else if (hpRatio <= 0.45) {
        w.repair = Math.round(w.repair * 2.4);
        if (!hasShield) w.shield = Math.round(w.shield * 1.5);
      } else if (hpRatio <= 0.72) {
        w.repair = Math.round(w.repair * 1.35);
      }

      if (multiplierTimer > 3.0) w.combo = Math.round(w.combo * 0.2);

      // Avoid redundant weapon drop if player already carries same weapon with ample time left
      if (activeWeapon !== "standard" && weaponTimer > 4.5 && w[activeWeapon]) {
        w[activeWeapon] = Math.round(w[activeWeapon] * 0.15);
      }

      // If low on rockets or fighting a stage Boss, prioritize tactical weapons & survival over plain coins
      if (rockets === 0) {
        w.spread = Math.round(w.spread * 1.25);
        w.cannon = Math.round(w.cannon * 1.25);
        w.rapid = Math.round(w.rapid * 1.25);
      }
      if (bossActive) {
        w.coin = Math.round(w.coin * 0.55);
        w.cannon = Math.round(w.cannon * 1.35);
        w.spread = Math.round(w.spread * 1.2);
        w.rapid = Math.round(w.rapid * 1.2);
      }

      itemType = pickWeightedLoot(w, lastCollectibleType);
    }

    lastCollectibleType = itemType;
    combatDropCooldown = guaranteed ? 1.8 : 3.2;
    if (itemType !== "coin" && itemType !== "medal") {
      powerupDropCooldown = guaranteed ? profile.powerupCooldown * 0.65 : profile.powerupCooldown;
    }

    const safeX = Math.max(96, Math.min(W - 96, x));
    const safeY = Math.max(82, Math.min(PLAY_H - 80, y));
    // Launch into a gentle varied diagonal flight path across the map so the pilot actively chases it
    const launchAng = Math.random() * Math.PI * 2;
    const cruiseSpeed = 68 + Math.random() * 34;

    collectibles.push({
      x: safeX,
      baseY: safeY,
      y: safeY,
      vx: Math.cos(launchAng) * cruiseSpeed,
      vy: Math.sin(launchAng) * cruiseSpeed,
      targetVx: Math.cos(launchAng) * cruiseSpeed,
      targetVy: Math.sin(launchAng) * cruiseSpeed,
      cruiseSpeed,
      steerTimer: 1.1 + Math.random() * 1.1,
      life: 0,
      maxLife: 13.5,
      type: itemType,
      radius: 16,
      phase: Math.random() * Math.PI * 2,
      collected: false,
    });
  }

  function destroyEnemy(idx) {
    const en = enemies[idx];
    addPoints(en.points);
    const coinsGained = awardCoins(en.coins || 8);
    runKills += 1;
    if (en.kind === "bomber") {
      runBossKills += 1;
      waveKills = Number.isFinite(waveTarget) ? waveTarget : waveKills + 1;
    } else if (!Number.isFinite(waveTarget) || !bossSpawnedInWave) {
      waveKills = Number.isFinite(waveTarget)
        ? Math.min(waveTarget - 1, waveKills + 1)
        : waveKills + 1;
    }

    spawnEnemyWreckage(en.x, en.y, en.kind, en.spec || en.bossSpec || null);
    addFloatingText(en.x, en.y - 18, `+${coinsGained} 🪙`, "#ffe78f");
    if (en.kind === "bomber") {
      sfx.playExplosion();
      if (saveData.shake) {
        shakeTime = 0.32;
        shakeStrength = 9;
      }
    } else {
      sfx.playExplosion();
    }

    const dropChance =
      en.kind === "heavy_gunship" ? 0.3 : en.kind === "stuka" ? 0.24 : 0.18;
    dropCombatItem(en.x, en.y, en.kind === "bomber", dropChance);
    enemies.splice(idx, 1);

    // Advance historical phase immediately upon defeating the phase Boss!
    if (en.kind === "bomber") {
      if (currentStageIdx < STAGES.length - 1) {
        currentStageIdx += 1;
        const nextStage = getCurrentStage();
        wave = nextStage.id;
        waveKills = 0;
        waveTarget = getDogfightPhaseTarget(nextStage);
        bossSpawnedInWave = false;
        enemyBullets = [];
        enemySpawnTimer = 1.6;

        if (nextStage.id > (saveData.unlockedDogfightStage || 1)) {
          saveData.unlockedDogfightStage = nextStage.id;
          persistSave();
        }

        rockets = Math.min(6, rockets + 1);
        playerHp = Math.min(maxPlayerHp, playerHp + 40);
        const stageBonus = 250 * nextStage.id;
        const stageCoins = awardCoins(25 * nextStage.id);
        score += stageBonus;

        phaseBannerKicker.textContent = "CHEFE DERROTADO · NOVA FASE";
        phaseBannerTitle.textContent = `FASE ${nextStage.id} · ${nextStage.name.toUpperCase()}`;
        phaseBannerBonus.textContent = `+${stageBonus} PTS · +${stageCoins} MOEDAS · +40 BLINDAGEM`;
        phaseBanner.classList.remove("hidden");
        phaseBannerTimer = 2.8;
        sfx.playStageUp();
      } else {
        // Endless Stage 5: allow another 24-kill wave + Boss cycle
        bossSpawnedInWave = false;
        enemySpawnTimer = 2.2;
      }
    }
    updateFlightHUD();
  }

  function updateDogfight(dt) {
    if (fireCooldown > 0) fireCooldown = Math.max(0, fireCooldown - dt);
    if (rocketCooldown > 0) rocketCooldown = Math.max(0, rocketCooldown - dt);
    if (weaponTimer > 0) {
      weaponTimer = Math.max(0, weaponTimer - dt);
      if (weaponTimer === 0 && activeWeapon !== "standard") {
        activeWeapon = "standard";
        addFloatingText(plane.x, plane.y - 24, "MUNIÇÃO PADRÃO", "#e6dfc8");
      }
      updateFlightHUD();
    }

    // Periodic stage-balanced sky supply drop (faster during intense later stages & Boss battles)
    supplySpawnTimer -= dt;
    if (supplySpawnTimer <= 0) {
      const lp = getStageLootProfile();
      const bossActive = enemies.some((e) => e.kind === "bomber");
      const [minT, maxT] = lp.supplyInterval;
      supplySpawnTimer = (minT + Math.random() * (maxT - minT)) * (bossActive ? 0.82 : 1.0);
      if (collectibles.length < lp.maxActive) {
        dropCombatItem(W - 40, 90 + Math.random() * (PLAY_H - 180), true);
      }
    }

    // =========================================================================
    // FAST AERODYNAMIC FLIGHT + BUTTON/KEY 360° BACK-LOOP
    // Mobile: ONLY Virtual Analog Joystick controls the plane (no free canvas tap/drag!)
    // PC: ONLY Keyboard (WASD/Arrows) controls the plane!
    // =========================================================================
    const inBackLoop = updateBackLoop(dt);
    const fl = plane.flight;
    const prevRot = plane.rotation;

    if (!inBackLoop) {
      const mobileDevice = isTouchMobileDevice();
      let inputX = 0;
      let inputY = 0;
      let hasInput = false;

      if (mobileDevice) {
        if (joyState.pointerId !== null && (joyState.x !== 0 || joyState.y !== 0)) {
          inputX = joyState.x;
          inputY = joyState.y;
          hasInput = true;
        }
      } else {
        let keyX = 0;
        let keyY = 0;
        if (keysDown.has("KeyW") || keysDown.has("ArrowUp")) keyY -= 1;
        if (keysDown.has("KeyS") || keysDown.has("ArrowDown")) keyY += 1;
        if (keysDown.has("KeyA") || keysDown.has("ArrowLeft")) keyX -= 1;
        if (keysDown.has("KeyD") || keysDown.has("ArrowRight")) keyX += 1;
        if (keyX !== 0 || keyY !== 0) {
          const len = Math.hypot(keyX, keyY);
          inputX = keyX / len;
          inputY = keyY / len;
          hasInput = true;
        }
      }

      const moveSpeed = DOGFIGHT_MOVE_SPEED;
      const accelBlend = 1 - Math.exp(-DOGFIGHT_ACCEL * dt);
      const dragBlend = 1 - Math.exp(-DOGFIGHT_DRAG * dt);
      const rotBlend = 1 - Math.exp(-16 * dt);

      const targetVx = hasInput ? inputX * moveSpeed : 0;
      const idleAirLift = hasInput ? 0 : Math.sin(elapsed * 3.1) * 14;
      const targetVy = hasInput ? inputY * moveSpeed * 0.96 : idleAirLift;
      const blend = hasInput ? accelBlend : dragBlend;

      plane.vx += (targetVx - plane.vx) * blend;
      plane.vy += (targetVy - plane.vy) * blend;
      plane.x += plane.vx * dt;
      plane.y += plane.vy * dt;

      plane.x = Math.max(46, Math.min(W * 0.72, plane.x));
      plane.y = Math.max(36, Math.min(PLAY_H - 26, plane.y));

      const targetRot = Math.max(-0.46, Math.min(0.46, plane.vy / 560));
      plane.rotation += (targetRot - plane.rotation) * rotBlend;

      const targetBank = Math.max(-0.62, Math.min(0.62, plane.vy * 0.00135 + (targetVx - plane.vx) * 0.00025));
      fl.bankRoll += (targetBank - fl.bankRoll) * (1 - Math.exp(-14 * dt));
    }

    const angSpeed = Math.abs(plane.rotation - prevRot) / Math.max(0.001, dt);
    const instantG = Math.min(1.5, angSpeed * 0.22 + Math.hypot(plane.vx, plane.vy) / 900);
    fl.gLoad += (instantG - fl.gLoad) * (1 - Math.exp(-10 * dt));

    if (
      !inBackLoop &&
      (fireHoldPointerId !== null ||
        saveData.autoFire ||
        (!isTouchMobileDevice() && (keysDown.has("Space") || keysDown.has("KeyJ"))))
    ) {
      firePlayerWeapons();
    }

    // Spawn enemy waves gradually + stationary Boss per phase
    const stageId = getCurrentStage().id;
    const activeBoss = enemies.find((e) => e.kind === "bomber");
    enemySpawnTimer -= dt;
    if (!activeBoss && enemySpawnTimer <= 0) {
      const nearPhaseEnd = !Number.isFinite(waveTarget)
        ? runKills > 0 && runKills % 48 === 0
        : waveKills >= waveTarget - 1;

      if (nearPhaseEnd && !bossSpawnedInWave) {
        bossSpawnedInWave = true;
        spawnEnemy("bomber");
        const bossSpec = BOSS_SPECS[Math.min(BOSS_SPECS.length - 1, stageId - 1)];
        addFloatingText(W * 0.62, 94, `CHEFE: ${bossSpec.name.toUpperCase()}!`, "#ff8f84");
      } else {
        const progress = Number.isFinite(waveTarget)
          ? waveKills / Math.max(1, waveTarget)
          : Math.min(1, (runKills % 48) / 48);
        // +50% simultaneous enemy aircraft & +50% spawn cadence
        const maxEnemies = progress < 0.35 ? 3 : progress < 0.7 ? 5 : stageId >= 5 ? 8 : 6;
        const spawnGap = progress < 0.35 ? 1.55 : progress < 0.7 ? 1.2 : 0.95;
        if (enemies.length < maxEnemies) {
          spawnEnemy();
        }
        enemySpawnTimer = Math.max(0.7, spawnGap - (stageId - 1) * 0.055);
      }
    }

    // Update player projectiles
    for (let i = playerBullets.length - 1; i >= 0; i--) {
      const b = playerBullets[i];
      b.life += dt;

      if (b.isRocket) {
        if (!b.ignited) {
          // Stage 1: Underwing release drop & drag lag behind the aircraft
          b.vy *= Math.max(0, 1 - dt * 5.2);
          b.vx += (-45 - b.vx) * Math.min(1, dt * 3.8);
          b.visualAngle = Math.max(0.01, b.visualAngle * Math.max(0, 1 - dt * 4.5));

          // Small pilot igniter spark before booster lights
          if (Math.random() < dt * 24) {
            emitProjectileTrail(
              b.x - 14,
              b.y,
              Math.random() < 0.5 ? "#ffe28a" : "#d8d8d8",
              2.2 + Math.random() * 1.2,
              0.14,
              -110,
              (Math.random() - 0.5) * 26
            );
          }

          if (b.life >= (b.igniteAt || 0.3)) {
            // Stage 2: BOOSTER IGNITION BOOM!
            b.ignited = true;
            b.ignitionFlash = 0.24;
            b.igniteX = b.x - 16;
            b.igniteY = b.y;
            b.vx = Math.max(b.vx, 95);
            emitBurst(b.x - 15, b.y, ["#fff6d4", "#ff9e38", "#ff5226", "#d8d8d8"], 12, 130);
            if (saveData.shake && shakeTime < 0.08) {
              shakeTime = 0.09;
              shakeStrength = Math.max(shakeStrength, 2.5);
            }
            sfx.playRocket();
          }
        } else {
          // Stage 2: Explosive supersonic missile thrust acceleration!
          b.boostTime = (b.boostTime || 0) + dt;
          if (b.ignitionFlash > 0) b.ignitionFlash = Math.max(0, b.ignitionFlash - dt);
          const accel = 2550 + b.boostTime * 2400;
          b.vx = Math.min(1320, b.vx + accel * dt);
          b.vy *= Math.max(0, 1 - dt * 11);
          b.visualAngle = Math.atan2(b.vy, Math.max(240, b.vx));

          // Dense fuel-burn smoke & glowing embers lighting up the scene
          if (Math.random() < dt * 68) {
            emitProjectileTrail(
              b.x - 18,
              b.y + (Math.random() - 0.5) * 3.5,
              Math.random() < 0.72 ? "#d8d8d8" : "#b8bcc2",
              4.8 + Math.random() * 2.8,
              0.42,
              -120,
              (Math.random() - 0.5) * 30,
              -10
            );
          }
          if (Math.random() < dt * 44) {
            emitProjectileTrail(
              b.x - 16,
              b.y + (Math.random() - 0.5) * 2.5,
              Math.random() < 0.5 ? "#ffba42" : "#ff5a26",
              2.8 + Math.random() * 1.8,
              0.18,
              -165,
              (Math.random() - 0.5) * 44
            );
          }
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Update curved 2D smoke-and-fire propulsion ribbon behind the missile
        if (!b.trail) b.trail = [];
        for (let t = b.trail.length - 1; t >= 0; t--) {
          const pt = b.trail[t];
          pt.age += dt;
          pt.x -= (pt.ignited ? 135 : 85) * dt;
          pt.y += (Math.sin(elapsed * 9 + t * 0.7) * 8 - 4) * dt;
          if (pt.age > 0.52) b.trail.splice(t, 1);
        }
        const lastPt = b.trail[b.trail.length - 1];
        if (!lastPt || Math.hypot(b.x - 15 - lastPt.x, b.y - lastPt.y) >= 6) {
          b.trail.push({ x: b.x - 15, y: b.y, age: 0, ignited: b.ignited });
          if (b.trail.length > 34) b.trail.shift();
        }
      } else {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }

      if (!b.isRocket && b.style === "cannon" && Math.random() < dt * 28) {
        emitProjectileTrail(
          b.x - 11,
          b.y + (Math.random() - 0.5) * 3,
          Math.random() < 0.5 ? "#79a8ff" : "#dff0ff",
          3.0 + Math.random() * 1.6,
          0.14,
          -75,
          (Math.random() - 0.5) * 26
        );
      } else if (b.style === "spread" && Math.random() < dt * 22) {
        emitProjectileTrail(
          b.x - 8,
          b.y,
          Math.random() < 0.55 ? "#ff8438" : "#ffe082",
          2.4 + Math.random() * 1.3,
          0.12,
          -b.vx * 0.08,
          -b.vy * 0.08 + (Math.random() - 0.5) * 30
        );
      } else if (b.style === "rapid" && Math.random() < dt * 16) {
        emitProjectileTrail(b.x - 10, b.y, "#5ce6d0", 2.0, 0.09, -65, (Math.random() - 0.5) * 18);
      }

      let hit = false;
      for (let j = enemies.length - 1; j >= 0; j--) {
        const en = enemies[j];
        if (en.kind === "bomber") {
          // 1. Check weak points first!
          let hitWeakPoint = false;
          for (const wp of en.weakPoints) {
            if (wp.destroyed) continue;
            const wx = en.x + wp.offsetX;
            const wy = en.y + wp.offsetY;
            const pad = b.isRocket ? 14 : 6;
            if (Math.hypot(b.x - wx, b.y - wy) <= wp.radius + pad) {
              wp.hp -= b.damage;
              wp.hitFlash = 0.14;
              hit = true;
              hitWeakPoint = true;
              emitWeaponImpact(wx, wy, b);

              if (wp.hp <= 0) {
                wp.destroyed = true;
                addPoints(150);
                const wpCoins = awardCoins(12);
                emitBurst(wx, wy, ["#ff5a36", "#ffae42", "#ffe28a", "#262825"], 28, 210);
                spawnWeakPointDebris(wx, wy);
                addFloatingText(wx, wy - 18, `${wp.label} DESTRUÍDO! +${wpCoins} 🪙`, "#ffd86b");
                dropCombatItem(wx, wy, false, 0.45);
                sfx.playExplosion();

                if (en.weakPoints.every((p) => p.destroyed)) {
                  en.coreExposed = true;
                  addFloatingText(en.x - 40, en.y - 45, "BLINDAGEM QUEBRADA! ATIRE NO NÚCLEO!", "#9ae68f");
                  sfx.playStageUp();
                }
                updateFlightHUD();
              } else {
                sfx.playEnemyHit();
              }
              break;
            }
          }

          if (hitWeakPoint) break;

          // 2. Check main Boss fuselage
          if (
            Math.abs(b.x - en.x) < en.radiusX + (b.isRocket ? 12 : 4) &&
            Math.abs(b.y - en.y) < en.radiusY + (b.isRocket ? 12 : 4)
          ) {
            hit = true;
            if (en.coreExposed) {
              en.hp -= b.damage;
              en.hitFlash = 0.12;
              emitWeaponImpact(b.x, b.y, b);
              if (en.hp <= 0) {
                destroyEnemy(j);
              } else {
                sfx.playEnemyHit();
              }
            } else {
              // Armored deflection until weak points are cleared
              emitWeaponImpact(b.x, b.y, b, true);
              if (en.armorMsgCooldown <= 0) {
                en.armorMsgCooldown = 1.25;
                addFloatingText(b.x - 20, b.y - 18, "BLINDADO! ATIRE NOS ALVOS!", "#8fe0ff");
              }
            }
            break;
          }
          continue;
        }

        if (
          Math.abs(b.x - en.x) < en.radiusX + (b.isRocket ? 14 : 6) &&
          Math.abs(b.y - en.y) < en.radiusY + (b.isRocket ? 14 : 6)
        ) {
          en.hp -= b.damage;
          en.hitFlash = 0.12;
          hit = true;
          emitWeaponImpact(b.x, b.y, b);
          if (en.hp <= 0) {
            destroyEnemy(j);
          } else {
            sfx.playEnemyHit();
          }
          break;
        }
      }

      if (hit || b.x < -40 || b.x > W + 40 || b.y < -20 || b.y > PLAY_H + 20) {
        playerBullets.splice(i, 1);
      }
    }

    // Update enemies & enemy gunfire
    for (let i = enemies.length - 1; i >= 0; i--) {
      const en = enemies[i];
      en.phase += dt * 3;
      if (en.hitFlash > 0) en.hitFlash = Math.max(0, en.hitFlash - dt);

      if (en.kind === "bomber") {
        if (en.armorMsgCooldown > 0) en.armorMsgCooldown = Math.max(0, en.armorMsgCooldown - dt);
        for (const wp of en.weakPoints) {
          if (wp.hitFlash > 0) wp.hitFlash = Math.max(0, wp.hitFlash - dt);
        }
        // Stationary Boss: glides to combat station and HOLDS position!
        if (!en.stationed) {
          en.x += en.vx * dt;
          if (en.x <= en.targetX) {
            en.x = en.targetX;
            en.vx = 0;
            en.stationed = true;
          }
        }
        // Engine exhaust contrails & burning smoke plumes from destroyed weak-point pods
        if (Math.random() < dt * 22) {
          const bStageId = getCurrentStage().id;
          const engOffY = Math.random() < 0.5 ? -44 : 44;
          const contrailCol =
            bStageId === 5
              ? Math.random() < 0.72
                ? "#4b4e4a"
                : "#ff6e2e"
              : bStageId === 4
                ? "#dce8f0"
                : "#d8d8d8";
          emitProjectileTrail(
            en.x - 10,
            en.y + engOffY + (Math.random() - 0.5) * 8,
            contrailCol,
            4.6 + Math.random() * 2.8,
            0.46,
            95 + Math.random() * 35,
            (Math.random() - 0.5) * 14,
            -5
          );
        }
        for (const wp of en.weakPoints) {
          if (wp.destroyed && Math.random() < dt * 20) {
            emitProjectileTrail(
              en.x + wp.offsetX + (Math.random() - 0.5) * 8,
              en.y + wp.offsetY + (Math.random() - 0.5) * 8,
              Math.random() < 0.65 ? "#2d3033" : "#ff6e2e",
              5.5 + Math.random() * 3.5,
              0.42,
              85 + Math.random() * 35,
              -12 + (Math.random() - 0.5) * 24,
              -14
            );
          }
        }
      } else if (en.kind === "heavy_gunship") {
        if (en.x > W * 0.72) en.x += en.vx * dt;
        else en.x += en.vx * 0.25 * dt;
        en.y = en.baseY + Math.sin(en.phase * 0.8) * 45;
        // Twin wing-engine exhaust smoke wisps for Bf 110 Heavy Gunship
        if (Math.random() < dt * 24) {
          const engSide = Math.random() < 0.5 ? -16 : 16;
          emitProjectileTrail(
            en.x - 6,
            en.y + engSide + (Math.random() - 0.5) * 3,
            Math.random() < 0.65 ? "#a8a69e" : "#8b8a84",
            3.6 + Math.random() * 2.2,
            0.38,
            82 + Math.random() * 28,
            (Math.random() - 0.5) * 16,
            -5
          );
        }
      } else if (en.kind === "stuka") {
        en.x += en.vx * dt;
        en.y += Math.sin(en.phase * 1.2) * 55 * dt + en.vy * dt;
        if (Math.random() < dt * 22) {
          emitProjectileTrail(
            en.x - 10,
            en.y + 2 + (Math.random() - 0.5) * 2.5,
            Math.random() < 0.68 ? "#b8b4aa" : "#9c9992",
            3.8 + Math.random() * 2.2,
            0.38,
            84 + Math.random() * 26,
            (Math.random() - 0.5) * 18,
            -5
          );
        }
      } else if (en.kind === "scout") {
        en.x += en.vx * dt;
        en.y = en.baseY + Math.sin(en.phase) * 38;
        // Authentic warm-grey exhaust smoke plume trailing from the Zero X-133 cowling
        if (Math.random() < dt * 24) {
          emitProjectileTrail(
            en.x - 10,
            en.y + 4 + (Math.random() - 0.5) * 2.5,
            Math.random() < 0.68 ? "#b8b4aa" : "#9c9992",
            4.2 + Math.random() * 2.8,
            0.42,
            78 + Math.random() * 26,
            (Math.random() - 0.5) * 18,
            -6
          );
        }
      } else {
        en.x += en.vx * dt;
        en.y += en.vy * dt;
        if (en.kind === "interceptor" && Math.random() < dt * 20) {
          emitProjectileTrail(
            en.x - 10,
            en.y + 1 + (Math.random() - 0.5) * 2,
            Math.random() < 0.7 ? "#c6c4be" : "#9c9992",
            3.4 + Math.random() * 2.0,
            0.34,
            92 + Math.random() * 24,
            (Math.random() - 0.5) * 16,
            -4
          );
        }
      }
      en.y = Math.max(44, Math.min(PLAY_H - 44, en.y));

      // Unique enemy weapon per aircraft category
      en.fireTimer -= dt;
      if (en.fireTimer <= 0 && en.x < W - 36 && en.x > plane.x + 36) {
        const dx = plane.x - en.x;
        const dy = plane.y - en.y;
        const dist = Math.max(1, Math.hypot(dx, dy));

        if (en.kind === "bomber") {
          en.salvoCycle = (en.salvoCycle || 0) + 1;
          const activePts = en.weakPoints.filter((wp) => !wp.destroyed);
          if (en.salvoCycle % 2 === 1) {
            // Fire from surviving weak point turrets/engines!
            const shooters = activePts.length > 0 ? activePts : [{ offsetX: -48, offsetY: 0 }];
            for (const wp of shooters) {
              const sx = en.x + wp.offsetX;
              const sy = en.y + wp.offsetY;
              const ang = Math.atan2(plane.y - sy, plane.x - sx);
              enemyBullets.push({
                x: sx - 12,
                y: sy,
                vx: Math.cos(ang) * 290,
                vy: Math.sin(ang) * 290,
                kind: "cannon",
              });
            }
          } else {
            // Homing heavy rockets
            for (const dyOff of [-22, 22]) {
              enemyBullets.push({
                x: en.x - 42,
                y: en.y + dyOff,
                vx: -215,
                vy: dyOff * 1.2,
                kind: "missile",
                life: 0,
              });
            }
          }
          en.fireTimer = en.coreExposed ? 1.2 : 1.55;
        } else if (en.kind === "heavy_gunship") {
          // 3-way spread cannon
          for (const offset of [-0.18, 0, 0.18]) {
            const ang = Math.atan2(dy, dx) + offset;
            enemyBullets.push({
              x: en.x - 24,
              y: en.y,
              vx: Math.cos(ang) * 330,
              vy: Math.sin(ang) * 330,
              kind: "cannon",
            });
          }
          en.fireTimer = 1.55;
        } else if (en.kind === "stuka") {
          // Heavy arcing artillery bomb
          enemyBullets.push({
            x: en.x - 10,
            y: en.y + 10,
            vx: -170,
            vy: -70,
            gravity: 230,
            kind: "bomb",
          });
          en.fireTimer = 1.35;
        } else if (en.kind === "interceptor") {
          // Twin parallel high-speed bolts
          for (const dyOff of [-7, 7]) {
            enemyBullets.push({
              x: en.x - 20,
              y: en.y + dyOff,
              vx: (dx / dist) * 420,
              vy: (dy / dist) * 420,
              kind: "laser",
            });
          }
          en.fireTimer = 1.2;
        } else {
          // Scout single aimed tracer
          enemyBullets.push({
            x: en.x - 22,
            y: en.y,
            vx: (dx / dist) * 340,
            vy: (dy / dist) * 340,
            kind: "tracer",
          });
          en.fireTimer = Math.max(0.9, 1.75 - stageId * 0.1);
        }
      }

      // Collision with player plane
      if (
        Math.abs(plane.x - en.x) < plane.radiusX + en.radiusX - 6 &&
        Math.abs(plane.y - en.y) < plane.radiusY + en.radiusY - 4
      ) {
        damagePlayer();
        if (en.kind !== "bomber") {
          en.hp = 0;
          destroyEnemy(i);
        }
        continue;
      }

      if (en.x < -90) {
        enemies.splice(i, 1);
      }
    }

    // Update enemy bullets, bombs, and missiles
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
      const eb = enemyBullets[i];
      if (eb.gravity) eb.vy += eb.gravity * dt;
      if (eb.kind === "missile") {
        eb.life = (eb.life || 0) + dt;
        if (eb.life < 1.5) {
          const toPlayerY = plane.y - eb.y;
          eb.vy += Math.sign(toPlayerY) * 180 * dt;
          eb.vy = Math.max(-160, Math.min(160, eb.vy));
        }
      }
      eb.x += eb.vx * dt;
      eb.y += eb.vy * dt;

      // Distinct in-flight enemy projectile trails
      if (eb.kind === "missile") {
        if (Math.random() < dt * 45) {
          emitProjectileTrail(
            eb.x + 12,
            eb.y + (Math.random() - 0.5) * 3,
            Math.random() < 0.65 ? "#3d403d" : "#ff622e",
            4.2 + Math.random() * 2.2,
            0.3,
            75,
            (Math.random() - 0.5) * 24,
            -10
          );
        }
      } else if (eb.kind === "bomb" && Math.random() < dt * 20) {
        emitProjectileTrail(eb.x + 6, eb.y - 4, "#4b4e4a", 3.0 + Math.random() * 1.4, 0.24, 30, -18, 0);
      } else if (eb.kind === "cannon" && Math.random() < dt * 16) {
        emitProjectileTrail(eb.x + 4, eb.y, "#ff9d42", 2.4, 0.12, 40, (Math.random() - 0.5) * 20);
      }

      const hitPad = eb.kind === "bomb" || eb.kind === "missile" ? 6 : 0;
      if (
        Math.abs(eb.x - plane.x) < plane.radiusX - 2 + hitPad &&
        Math.abs(eb.y - plane.y) < plane.radiusY + hitPad
      ) {
        swapPop(enemyBullets, i);
        damagePlayer();
        continue;
      }

      if (eb.x < -30 || eb.x > W + 30 || eb.y < -20 || eb.y > PLAY_H + 20) {
        swapPop(enemyBullets, i);
      }
    }

    updateCollectibles(dt, 140);
  }

  const engineAudioParams = {
    active: false,
    idle: false,
    rpm: 0.2,
    throttle: 0.16,
    altitude: 0,
    speedNorm: 0,
    diveFactor: 0,
    sputter: 1,
  };

  function updateEngineAudio() {
    if (
      saveData.muted ||
      document.hidden ||
      state === "menu" ||
      state === "paused" ||
      state === "gameover" ||
      planeDestroyed
    ) {
      engineAudioParams.active = false;
      sfx.updateEngine(engineAudioParams);
      return;
    }

    const altitude = Math.max(0, Math.min(1, 1 - plane.y / PLAY_H));
    engineAudioParams.active = true;
    engineAudioParams.idle = false;
    engineAudioParams.altitude = altitude;
    engineAudioParams.sputter = 1.0;

    if (state === "ready") {
      // Warm Spitfire Merlin V12 tarmac idle waiting on runway
      engineAudioParams.idle = true;
      engineAudioParams.rpm = 0.19 + Math.sin(elapsed * 3.2) * 0.014;
      engineAudioParams.throttle = 0.14 + Math.sin(elapsed * 2.1) * 0.012;
      engineAudioParams.speedNorm = 0.03;
      engineAudioParams.diveFactor = 0;
    } else if (state === "takeoff") {
      // Dramatic runway spool-up -> full-throttle liftoff climb -> smooth cruise settle
      const t = takeoff.timer;
      const rollEnd = 1.05;
      const climbEnd = 2.0;
      const cruiseSpeed = Math.max(180, getCurrentSpeed());
      const spdNorm = Math.max(0, Math.min(1.05, takeoff.speed / cruiseSpeed));

      if (t < rollEnd) {
        const p = Math.min(1, t / rollEnd);
        engineAudioParams.rpm = 0.22 + Math.pow(p, 0.85) * 0.74;
        engineAudioParams.throttle = 0.28 + Math.pow(p, 0.65) * 0.72;
      } else if (t < climbEnd) {
        const p = Math.min(1, (t - rollEnd) / (climbEnd - rollEnd));
        engineAudioParams.rpm = 0.96 + Math.sin(p * Math.PI) * 0.10;
        engineAudioParams.throttle = 1.0;
      } else {
        const p = Math.min(1, (t - climbEnd) / Math.max(0.01, takeoff.duration - climbEnd));
        engineAudioParams.rpm = 0.96 - p * 0.28;
        engineAudioParams.throttle = 0.95 - p * 0.32;
      }
      engineAudioParams.speedNorm = spdNorm;
      engineAudioParams.diveFactor = 0;
    } else if (state === "dying") {
      // Sputtering, stalling engine whining down while falling in flames
      const fallProgress = Math.max(0, Math.min(1, plane.y / PLAY_H));
      const cough = Math.sin(elapsed * 27) + Math.sin(elapsed * 43) * 0.5 > -0.15 ? 0.85 : 0.18;
      engineAudioParams.rpm = Math.max(0.14, 0.58 - fallProgress * 0.38);
      engineAudioParams.throttle = 0.25;
      engineAudioParams.speedNorm = 0.65;
      engineAudioParams.diveFactor = Math.min(1, Math.max(0, plane.vy / 420));
      engineAudioParams.sputter = cough;
    } else {
      // Active Flight: varies continuously with stage cruise speed, altitude, climb torque, G-load/loop & dive overspeed
      const spdNorm = Math.max(0.32, Math.min(1.0, (getCurrentSpeed() - 140) / 225));
      const loopBoost = plane.loop && plane.loop.active ? 0.36 : 0;
      const gBoost = plane.flight ? Math.min(0.18, (plane.flight.gLoad || 0) * 0.14) : 0;
      const climbLoad = Math.max(0, Math.min(0.45, -plane.vy / 340)) + loopBoost + gBoost;
      const diveFactor = Math.max(0, Math.min(0.85, plane.vy / 420));
      const subtleWave = Math.sin(elapsed * 2.4) * 0.012;

      engineAudioParams.rpm = 0.58 + spdNorm * 0.24 + climbLoad * 0.26 + altitude * 0.08 + subtleWave;
      engineAudioParams.throttle = 0.52 + spdNorm * 0.20 + climbLoad * 0.34 - diveFactor * 0.14;
      engineAudioParams.speedNorm = spdNorm + diveFactor * 0.18 + loopBoost * 0.5;
      engineAudioParams.diveFactor = diveFactor;
    }

    sfx.updateEngine(engineAudioParams);
  }

  function update(dt) {
    elapsed += dt;
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (muzzleFlash.timer > 0) muzzleFlash.timer = Math.max(0, muzzleFlash.timer - dt);
    updateEngineAudio();

    if (state === "menu") {
      // Animate dust motes and idle propeller on the 3D hangar tarmac
      plane.propPhase += dt * 11;
      for (const m of dustMotes) {
        m.y += m.vy * dt;
        m.x += m.vx * dt;
        if (m.y < H * 0.12) {
          m.y = H * 0.78;
          m.x = W * 0.25 + Math.random() * W * 0.5;
        }
      }
      return;
    }

    if (state !== "paused") {
      updateParticles(dt);
      updateDebris(dt);
      updateFloatingTexts(dt);
    }
    if (state === "paused") return;

    const st = getCurrentStage();
    const scrollSpeed =
      state === "gameover" || planeDestroyed || state === "ready"
        ? 0
        : state === "takeoff"
          ? takeoff.speed
          : state === "dying"
            ? 140
            : state === "playing"
              ? getCurrentSpeed()
              : 105;

    groundOffset = (groundOffset + scrollSpeed * dt) % 48;
    skylineOffset = (skylineOffset + scrollSpeed * 0.22 * dt) % W;
    worldScroll += scrollSpeed * dt;
    if ((state === "takeoff" || state === "playing") && takeoff.airfieldX > -1450) {
      takeoff.airfieldX -= scrollSpeed * dt;
    }

    for (const cloud of clouds) {
      cloud.x -= (cloud.speed + scrollSpeed * 0.12) * dt;
      if (cloud.x + cloud.w < -120) {
        cloud.x = W + 130 + Math.random() * 70;
        cloud.y = (cloud.baseY || 110) + (Math.random() - 0.5) * 28;
      }
    }

    for (const b of distantBombers) {
      b.x -= (b.speed + scrollSpeed * 0.08) * dt;
      if (b.x < -70) {
        b.x = W + 60 + Math.random() * 120;
        b.y = 65 + Math.random() * 140;
      }
    }

    for (const s of searchlights) {
      s.angle += s.dir * s.speed * dt;
      if (s.angle > 0.52) {
        s.angle = 0.52;
        s.dir = -1;
      } else if (s.angle < -0.52) {
        s.angle = -0.52;
        s.dir = 1;
      }
    }

    updateBackgroundWar(dt, scrollSpeed);

    if (saveData.fx) {
      nextFlakTimer -= dt;
      if (nextFlakTimer <= 0) {
        spawnFlakBurst();
        nextFlakTimer = st.flakRate + Math.random() * 1.1;
      }
    }

    for (let i = flakBursts.length - 1; i >= 0; i--) {
      const f = flakBursts[i];
      f.life += dt;
      f.x -= scrollSpeed * 0.45 * dt;
      if (f.life >= f.maxLife) flakBursts.splice(i, 1);
    }

    if (st.weather === "snow") {
      for (const fl of snowflakes) {
        fl.x += (fl.vx - scrollSpeed * 0.15) * dt;
        fl.y += fl.vy * dt;
        if (fl.y > PLAY_H) {
          fl.y = -4;
          fl.x = Math.random() * (W + 120);
        }
        if (fl.x < -10) fl.x = W + 10;
      }
    }

    if (state === "ready") {
      // Idling on the airfield tarmac waiting for launch clearance
      plane.x = 128;
      plane.y = PLAY_H - 22 + Math.sin(elapsed * 28) * 0.45;
      plane.rotation = -0.09 + Math.sin(elapsed * 22) * 0.006;
      plane.propPhase += dt * 26;
      if (Math.random() < dt * 7) {
        emitProjectileTrail(
          plane.x - 16,
          plane.y + 4,
          "#9aa197",
          3.2 + Math.random() * 1.8,
          0.42,
          -45 - Math.random() * 20,
          -14 - Math.random() * 12,
          -6
        );
      }
      return;
    }

    if (state === "takeoff") {
      takeoff.timer += dt;
      const t = takeoff.timer;
      const rollEnd = 1.05;
      const climbEnd = 2.0;
      const totalDur = takeoff.duration;
      const cruiseSpeed = getCurrentSpeed();
      const targetX = activeMode === "dogfight" ? 180 : 240;
      const startY = PLAY_H - 22;
      const targetY = PLAY_H * 0.46;

      if (t < rollEnd) {
        // Phase A: Full-throttle acceleration along runway tarmac, tail lifting horizontal
        const p = Math.min(1, t / rollEnd);
        const ease = p * p;
        takeoff.speed = 26 + ease * (cruiseSpeed * 0.92);
        plane.x = 128 + ease * (targetX - 128) * 0.58;
        plane.y = startY + Math.sin(elapsed * 42) * (0.75 * (1 - p * 0.5));
        plane.vy = 0;
        plane.rotation = -0.09 * (1 - Math.min(1, p * 1.35));
        takeoff.gearDeploy = 1;
        plane.propPhase += dt * (28 + p * 38);

        // Runway dust & exhaust trail kicking up behind tires during acceleration
        if (Math.random() < dt * (22 + p * 30)) {
          emitProjectileTrail(
            plane.x - 14,
            PLAY_H - 3,
            Math.random() < 0.65 ? "#9aa197" : "#b8b4aa",
            3.8 + Math.random() * 3.0,
            0.38,
            -90 - takeoff.speed * 0.55,
            -18 - Math.random() * 26,
            -8
          );
        }
        if (Math.random() < dt * 18) {
          emitProjectileTrail(
            plane.x - 20,
            plane.y + 3,
            Math.random() < 0.35 ? "#ffb347" : "#9aa197",
            3.2 + Math.random() * 2.0,
            0.24,
            -130,
            (Math.random() - 0.5) * 20,
            -5
          );
        }
      } else if (t < climbEnd) {
        // Phase B: Smooth nose-up rotation, liftoff, climb & landing gear retraction
        if (!takeoff.liftedOff) {
          takeoff.liftedOff = true;
          emitExhaust(10, true);
          sfx.playThrottle();
        }
        const p = Math.min(1, (t - rollEnd) / (climbEnd - rollEnd));
        const smooth = p * p * (3 - 2 * p);
        takeoff.speed = cruiseSpeed * (0.92 + 0.08 * p);
        const prevY = plane.y;
        plane.x = 128 + (targetX - 128) * (0.58 + 0.34 * smooth);
        plane.y = startY + (targetY - startY) * smooth;
        plane.vy = (plane.y - prevY) / Math.max(0.001, dt);
        plane.rotation = -0.31 * Math.sin(p * Math.PI);
        takeoff.gearDeploy = Math.max(0, 1 - p * 1.65);
        plane.propPhase += dt * 64;

        if (Math.random() < dt * 24) {
          emitExhaust(1, false);
        }
      } else {
        // Phase C: Level-off at combat altitude before handing control to player
        const p = Math.min(1, (t - climbEnd) / Math.max(0.01, totalDur - climbEnd));
        const smooth = 1 - Math.pow(1 - p, 3);
        takeoff.speed = cruiseSpeed;
        plane.x = plane.x + (targetX - plane.x) * Math.min(1, dt * 8);
        plane.y = plane.y + (targetY - plane.y) * Math.min(1, dt * 8);
        plane.vy *= Math.max(0, 1 - dt * 10);
        plane.rotation = plane.rotation * (1 - smooth * 0.35);
        takeoff.gearDeploy = 0;
        plane.propPhase += dt * 58;
      }

      if (takeoff.timer >= totalDur) {
        completeTakeoff();
      }
      return;
    }

    if (state === "dying") {
      if (!planeDestroyed) {
        plane.vy = Math.min(MAX_FALL_SPEED * 1.18, plane.vy + GRAVITY * 0.95 * dt);
        plane.y += plane.vy * dt;
        plane.x = Math.min(W - 85, plane.x + 52 * dt);
        plane.rotation = Math.min(Math.PI * 0.44, plane.rotation + dt * 2.9);
        plane.crashRoll = (plane.crashRoll || 0) + dt * 7.8;
        plane.propPhase += dt * 16;

        crashSmokeTimer -= dt;
        if (crashSmokeTimer <= 0 && particles.length < MAX_PARTICLES) {
          crashSmokeTimer = 0.028;
          // Bright fire sparks + thick dark smoke trailing from crashing aircraft
          particles.push({
            x: plane.x + (Math.random() - 0.5) * 10,
            y: plane.y + (Math.random() - 0.5) * 8,
            vx: -70 - Math.random() * 55,
            vy: -35 - Math.random() * 45,
            size: 6 + Math.random() * 5,
            life: 0,
            maxLife: 0.28 + Math.random() * 0.14,
            color: Math.random() < 0.55 ? "#ff5a36" : "#ffba42",
            gravity: -25,
          });
          if (particles.length < MAX_PARTICLES) {
            particles.push({
              x: plane.x - 8,
              y: plane.y - 4,
              vx: -90 - Math.random() * 50,
              vy: -25 - Math.random() * 35,
              size: 7.5 + Math.random() * 6,
              life: 0,
              maxLife: 0.55 + Math.random() * 0.25,
              color: Math.random() < 0.7 ? "#26282b" : "#4a4540",
              gravity: -18,
            });
          }
        }

        if (plane.y + plane.radiusY >= PLAY_H - 3) {
          shatterPlayerOnGround();
        }
      } else {
        crashRevealTimer -= dt;
        if (crashRevealTimer <= 0) {
          finalizeGameOver();
        }
      }
      return;
    }

    if (state === "gameover") {
      return;
    }

    // Playing state
    if (phaseBannerTimer > 0) {
      phaseBannerTimer -= dt;
      if (phaseBannerTimer <= 0) phaseBanner.classList.add("hidden");
    }

    if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);

    const prevMult = multiplierTimer > 0;
    if (multiplierTimer > 0) {
      multiplierTimer = Math.max(0, multiplierTimer - dt);
      if (prevMult || multiplierTimer === 0) updateFlightHUD();
    }

    plane.propPhase += dt * 52;
    if (Math.random() < dt * 18) emitExhaust(1, false);

    if (activeMode === "dogfight") {
      updateDogfight(dt);
      return;
    }

    // Enhanced Classic Mode aerodynamics + button/key 360° back-loop
    if (!updateBackLoop(dt)) {
      const apexLift = Math.abs(plane.vy) < 110 ? 0.86 : 1.0;
      plane.vy = Math.min(MAX_FALL_SPEED, plane.vy + GRAVITY * apexLift * dt);
      plane.y += plane.vy * dt;

      if (!isTouchMobileDevice()) {
        let hMove = 0;
        if (keysDown.has("KeyA") || keysDown.has("ArrowLeft")) hMove -= 1;
        if (keysDown.has("KeyD") || keysDown.has("ArrowRight")) hMove += 1;
        const targetClassicVx = hMove * 300;
        plane.vx += (targetClassicVx - plane.vx) * (1 - Math.exp(-16 * dt));
        plane.x = Math.max(130, Math.min(350, plane.x + plane.vx * dt));
      }

      const targetRot =
        plane.vy < 0
          ? Math.max(-0.46, (plane.vy / Math.abs(FLAP_IMPULSE)) * 0.42)
          : Math.min(1.02, (plane.vy / MAX_FALL_SPEED) * 1.02);
      plane.rotation += (targetRot - plane.rotation) * (1 - Math.exp(-15 * dt));
      plane.flight.bankRoll += (Math.max(-0.55, Math.min(0.55, plane.vy * 0.0013)) - plane.flight.bankRoll) * (1 - Math.exp(-12 * dt));
    }

    const speed = getCurrentSpeed();
    updateClassicProjectiles(dt);

    for (const obs of obstacles) {
      obs.x -= speed * dt;
      obs.beaconPhase += dt * 5;
      if (obs.barricade && obs.barricade.hitFlash > 0) {
        obs.barricade.hitFlash = Math.max(0, obs.barricade.hitFlash - dt);
      }
      if (obs.enemy && obs.enemy.alive) {
        obs.enemy.phase += dt * 3.4;
        obs.enemy.y = obs.enemy.baseY + Math.sin(obs.enemy.phase) * 16;
        if (obs.enemy.hitFlash > 0) {
          obs.enemy.hitFlash = Math.max(0, obs.enemy.hitFlash - dt);
        }
        if (obs.x > -40 && obs.x < W + 40 && Math.random() < dt * 16) {
          emitProjectileTrail(
            obs.x + OBSTACLE_WIDTH * 0.5 - 8,
            obs.enemy.y + 3,
            "#b8b4aa",
            3.6 + Math.random() * 2.2,
            0.36,
            70,
            (Math.random() - 0.5) * 14,
            -5
          );
        }
      }

      if (!obs.passed && obs.x + OBSTACLE_WIDTH < plane.x) {
        obs.passed = true;
        totalSectors += 1;
        stageSectors += 1;
        addPoints(50);
        const coinBonus = awardCoins(5);
        addFloatingText(plane.x + 14, plane.y - 22, `+${coinBonus} 🪙`, "#f5e9c8");
        sfx.playSector();
        advanceStageIfNeeded();
        updateFlightHUD();
      }
    }

    if (obstacles.length && obstacles[0].x + OBSTACLE_WIDTH < -40) {
      obstacles.shift();
    }

    const lastObs = obstacles[obstacles.length - 1];
    if (lastObs && lastObs.x < W - OBSTACLE_SPACING + 60) {
      spawnObstacle(lastObs.x + OBSTACLE_SPACING);
    }

    updateCollectibles(dt, speed);
    handleCollision();
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        swapPop(particles, i);
        continue;
      }
      if (p.gravity) p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  function updateDebris(dt) {
    for (let i = enemyDebris.length - 1; i >= 0; i--) {
      const d = enemyDebris[i];
      d.life += dt;
      if (d.life >= d.maxLife || d.x < -140) {
        swapPop(enemyDebris, i);
        continue;
      }

      if (!d.hitGround || d.y < PLAY_H - 4) {
        d.vy += d.gravity * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.z += d.vz * dt;
      } else {
        d.x -= 110 * dt;
      }

      d.rotX += d.vRotX * dt;
      d.rotY += d.vRotY * dt;
      d.rotZ += d.vRotZ * dt;

      if (d.y >= PLAY_H - 4) {
        d.y = PLAY_H - 4;
        if (!d.hitGround) {
          d.hitGround = true;
          d.vy = -Math.min(105, Math.abs(d.vy) * 0.26);
          d.vx = d.vx * 0.4 - 85;
          d.vRotX *= 0.25;
          d.vRotY *= 0.25;
          d.vRotZ *= 0.25;
          emitBurst(d.x, PLAY_H - 6, ["#ff5a36", "#ffae42", "#5c5448", "#222426"], 7, 105);
        } else {
          d.vy = 0;
          d.vx = 0;
        }
      }

      d.smokeTimer -= dt;
      if (d.smokeTimer <= 0 && particles.length < MAX_PARTICLES) {
        d.smokeTimer = d.hitGround ? 0.085 : 0.036;
        // Trailing flame core
        particles.push({
          x: d.x + (Math.random() - 0.5) * 6,
          y: d.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 28 - 25,
          vy: -25 - Math.random() * 45,
          size: (d.hitGround ? 3.5 : 5.2) * d.scale,
          life: 0,
          maxLife: 0.24 + Math.random() * 0.14,
          color: Math.random() < 0.5 ? "#ff5a36" : "#ffba42",
          gravity: -35,
        });
        // Thick black smoke puff
        if (particles.length < MAX_PARTICLES) {
          particles.push({
            x: d.x,
            y: d.y,
            vx: -35 - Math.random() * 30,
            vy: -18 - Math.random() * 32,
            size: (d.hitGround ? 5 : 6.5) * d.scale,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.25,
            color: Math.random() < 0.65 ? "#26282b" : "#4a4540",
            gravity: -20,
          });
        }
      }
    }
  }

  function updateFloatingTexts(dt) {
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.life += dt;
      ft.y -= 36 * dt;
      if (ft.life >= ft.maxLife) swapPop(floatingTexts, i);
    }
  }

  /* =========================================================
     3D-PERSPECTIVE PARKED WARPLANE HANGAR SCENE (START SCREEN)
     ========================================================= */
  function drawHangar3DScene() {
    if (hangarBgImg && hangarBgImg.complete && hangarBgImg.naturalWidth > 0) {
      ctx.drawImage(hangarBgImg, 0, 0, W, H);

      // Subtle atmospheric spotlight & livery mood tint
      const liv = getLivery();
      if (liv.id !== "spitfire") {
        ctx.save();
        ctx.globalAlpha = liv.id === "nighthawk" ? 0.28 : 0.16;
        ctx.fillStyle = liv.top;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }

      // Soft pulsing overhead spotlight & dust motes for living 3D depth
      const glowAlpha = 0.08 + Math.sin(elapsed * 1.8) * 0.025;
      const spot = ctx.createRadialGradient(W * 0.5, H * 0.54, 40, W * 0.5, H * 0.54, 380);
      spot.addColorStop(0, `rgba(255, 224, 158, ${glowAlpha})`);
      spot.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      for (const m of dustMotes) {
        ctx.fillStyle = `rgba(255, 234, 180, ${m.alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    const vpX = W * 0.5;
    const vpY = H * 0.43;

    // 1. Deep Atmospheric Horizon Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, vpY + 30);
    skyGrad.addColorStop(0, "#0b111b");
    skyGrad.addColorStop(0.55, "#232e3d");
    skyGrad.addColorStop(0.84, "#7a4c3d");
    skyGrad.addColorStop(1, "#d98b52");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, vpY + 30);

    // Distant sunset glow behind open hangar bay
    const sunGlow = ctx.createRadialGradient(vpX, vpY - 8, 12, vpX, vpY - 8, 340);
    sunGlow.addColorStop(0, "rgba(255, 206, 126, 0.52)");
    sunGlow.addColorStop(0.45, "rgba(222, 120, 68, 0.2)");
    sunGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, W, vpY + 40);

    // Distant airfield control tower & mountains on horizon
    ctx.fillStyle = "#191c20";
    ctx.beginPath();
    ctx.moveTo(0, vpY);
    ctx.lineTo(140, vpY - 22);
    ctx.lineTo(310, vpY - 8);
    ctx.lineTo(440, vpY - 18);
    ctx.lineTo(720, vpY - 14);
    ctx.lineTo(920, vpY - 26);
    ctx.lineTo(W, vpY - 10);
    ctx.lineTo(W, vpY + 20);
    ctx.lineTo(0, vpY + 20);
    ctx.closePath();
    ctx.fill();

    // Control tower silhouette at right distance
    ctx.fillStyle = "#15181c";
    ctx.fillRect(W * 0.72, vpY - 68, 22, 68);
    ctx.fillRect(W * 0.71, vpY - 82, 44, 16);
    ctx.fillStyle = "rgba(255, 204, 102, 0.55)";
    ctx.fillRect(W * 0.715, vpY - 78, 34, 6);

    // 2. 3D Perspective Runway / Tarmac Floor
    const floorGrad = ctx.createLinearGradient(0, vpY, 0, H);
    floorGrad.addColorStop(0, "#23272b");
    floorGrad.addColorStop(0.3, "#1a1e22");
    floorGrad.addColorStop(1, "#0d1012");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, vpY, W, H - vpY);

    // Converging runway shoulders
    ctx.fillStyle = "#14181b";
    ctx.beginPath();
    ctx.moveTo(0, vpY);
    ctx.lineTo(vpX - 95, vpY);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W, vpY);
    ctx.lineTo(vpX + 95, vpY);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Perspective tarmac grid lines & runway markings
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1.5;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(vpX + i * 24, vpY);
      ctx.lineTo(vpX + i * 220, H);
      ctx.stroke();
    }

    // Horizontal perspective concrete joints (quadratic spacing for true depth)
    for (let i = 1; i <= 10; i++) {
      const t = (i / 10) * (i / 10);
      const y = vpY + t * (H - vpY);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + t * 0.06})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Dashed centerline & golden runway edge lights receding in 3D
    for (let i = 1; i <= 9; i++) {
      const t0 = (i / 10) * (i / 10);
      const t1 = ((i + 0.5) / 10) * ((i + 0.5) / 10);
      const y0 = vpY + t0 * (H - vpY);
      const y1 = vpY + t1 * (H - vpY);
      ctx.fillStyle = `rgba(218, 178, 92, ${0.25 + t0 * 0.4})`;
      ctx.beginPath();
      ctx.moveTo(vpX - 2 - t0 * 7, y0);
      ctx.lineTo(vpX + 2 + t0 * 7, y0);
      ctx.lineTo(vpX + 2 + t1 * 7, y1);
      ctx.lineTo(vpX - 2 - t1 * 7, y1);
      ctx.closePath();
      ctx.fill();

      // Side runway beacon lights
      const lxLeft = vpX - (95 + t0 * 500);
      const lxRight = vpX + (95 + t0 * 500);
      ctx.fillStyle = "rgba(255, 198, 92, 0.75)";
      ctx.beginPath();
      ctx.arc(lxLeft, y0, 1.5 + t0 * 3, 0, Math.PI * 2);
      ctx.arc(lxRight, y0, 1.5 + t0 * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. 3D Hangar Arch Ribs framing the scene in perspective depth
    const depths = [0.22, 0.45, 0.72, 0.96];
    for (const d of depths) {
      const archW = 140 + d * 560;
      const archTop = vpY - 48 - d * 240;
      const baseY = vpY + d * (H - vpY) * 0.62;
      const lw = 3 + d * 12;

      ctx.strokeStyle = `rgba(18, 22, 20, ${0.35 + d * 0.48})`;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(vpX - archW, baseY);
      ctx.lineTo(vpX - archW * 0.88, archTop + 70 * d);
      ctx.quadraticCurveTo(vpX, archTop - 45 * d, vpX + archW * 0.88, archTop + 70 * d);
      ctx.lineTo(vpX + archW, baseY);
      ctx.stroke();
    }

    // 4. Overhead Volumetric Hangar Spotlights illuminating center plane
    const spotPositions = [W * 0.38, W * 0.62];
    for (const sx of spotPositions) {
      const cone = ctx.createLinearGradient(sx, 0, vpX, H * 0.74);
      cone.addColorStop(0, "rgba(255, 232, 178, 0.24)");
      cone.addColorStop(0.7, "rgba(255, 220, 150, 0.08)");
      cone.addColorStop(1, "rgba(255, 220, 150, 0)");
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(sx - 24, 0);
      ctx.lineTo(sx + 24, 0);
      ctx.lineTo(vpX + 260, H * 0.76);
      ctx.lineTo(vpX - 260, H * 0.76);
      ctx.closePath();
      ctx.fill();
    }

    // Tarmac pool of light under the aircraft
    const pool = ctx.createRadialGradient(vpX, H * 0.64, 20, vpX, H * 0.64, 300);
    pool.addColorStop(0, "rgba(255, 218, 145, 0.22)");
    pool.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = pool;
    ctx.fillRect(vpX - 320, H * 0.45, 640, 260);

    // 5. Parked 3D-Perspective Warplane at Center!
    drawParkedPlane3D(vpX, H * 0.59);

    // 6. Floating Dust Motes in spotlight beams
    for (const m of dustMotes) {
      ctx.fillStyle = `rgba(255, 234, 180, ${m.alpha})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawParkedPlane3D(cx, cy) {
    const liv = getLivery();
    const bob = Math.sin(elapsed * 1.4) * 1.5;

    ctx.save();
    ctx.translate(cx, cy + bob);

    // Perspective ground shadow beneath parked aircraft & wings
    ctx.save();
    ctx.fillStyle = "rgba(5, 7, 6, 0.68)";
    ctx.beginPath();
    ctx.ellipse(6, 56, 225, 28, -0.02, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
    ctx.beginPath();
    ctx.ellipse(2, 54, 120, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Far-side / rear tail fin receding into depth (3/4 front-right angle)
    ctx.fillStyle = liv.mid;
    ctx.strokeStyle = "#141713";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-66, -18);
    ctx.lineTo(-82, -74);
    ctx.lineTo(-54, -72);
    ctx.lineTo(-34, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Horizontal rear stabilizer wings
    ctx.fillStyle = liv.wing;
    ctx.beginPath();
    ctx.moveTo(-48, -16);
    ctx.lineTo(-108, -12);
    ctx.lineTo(-98, -2);
    ctx.lineTo(-34, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-38, -16);
    ctx.lineTo(14, -24);
    ctx.lineTo(18, -16);
    ctx.lineTo(-32, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Main Far Wing (left side of screen, foreshortened in 3D perspective)
    const leftWingGrad = ctx.createLinearGradient(-220, -10, -20, 20);
    leftWingGrad.addColorStop(0, liv.mid);
    leftWingGrad.addColorStop(1, liv.top);
    ctx.fillStyle = leftWingGrad;
    ctx.beginPath();
    ctx.moveTo(-20, 4);
    ctx.lineTo(-228, -2);
    ctx.quadraticCurveTo(-238, 10, -214, 18);
    ctx.lineTo(-16, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Left Wing Roundel (perspective oval)
    drawPerspectiveRoundel(-138, 8, 22, 7.5);

    // Main Near Wing (right side, sweeping closer to camera!)
    const rightWingGrad = ctx.createLinearGradient(25, 0, 250, 28);
    rightWingGrad.addColorStop(0, liv.top);
    rightWingGrad.addColorStop(1, liv.wing);
    ctx.fillStyle = rightWingGrad;
    ctx.beginPath();
    ctx.moveTo(22, 6);
    ctx.lineTo(248, 18);
    ctx.quadraticCurveTo(254, 30, 224, 36);
    ctx.lineTo(14, 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right Wing Roundel (larger because nearer to camera!)
    drawPerspectiveRoundel(142, 20, 28, 9.5);

    // Landing Gear Struts & Wheels resting on tarmac
    drawLandingGear(-64, 18, -74, 54, 14);
    drawLandingGear(64, 20, 74, 56, 16);

    // 3D Cylindrical Fuselage (tail to nose approaching camera)
    const fuseGrad = ctx.createLinearGradient(0, -34, 0, 34);
    fuseGrad.addColorStop(0, liv.top);
    fuseGrad.addColorStop(0.55, liv.mid);
    fuseGrad.addColorStop(0.68, liv.belly);
    fuseGrad.addColorStop(1, "#2a2d28");

    ctx.fillStyle = fuseGrad;
    ctx.beginPath();
    ctx.moveTo(-68, -16);
    ctx.quadraticCurveTo(-18, -32, 34, -22);
    ctx.quadraticCurveTo(72, -14, 84, 6);
    ctx.quadraticCurveTo(74, 28, 28, 30);
    ctx.quadraticCurveTo(-24, 26, -68, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular highlight ridge along upper cowling
    ctx.strokeStyle = "rgba(255, 245, 220, 0.35)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-40, -19);
    ctx.quadraticCurveTo(24, -22, 68, -10);
    ctx.stroke();

    // Exhaust manifold pipes along engine cowling
    ctx.fillStyle = "#22201e";
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(34 + i * 9, -2 + i * 1.5, 6, 4);
    }

    // Optional Shark Teeth nose art
    if (liv.sharkTeeth) {
      ctx.fillStyle = "#b82d24";
      ctx.beginPath();
      ctx.moveTo(46, 12);
      ctx.quadraticCurveTo(68, 12, 74, 20);
      ctx.quadraticCurveTo(56, 28, 42, 20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f4efe4";
      for (let t = 0; t < 4; t++) {
        ctx.beginPath();
        ctx.moveTo(48 + t * 6, 14);
        ctx.lineTo(51 + t * 6, 20);
        ctx.lineTo(54 + t * 6, 14);
        ctx.fill();
      }
    }

    // Bubble Glass Canopy with 3D glare
    const glassGrad = ctx.createLinearGradient(0, -52, 0, -14);
    glassGrad.addColorStop(0, "#a8e6ff");
    glassGrad.addColorStop(0.55, "#427791");
    glassGrad.addColorStop(1, "#1e3745");
    ctx.fillStyle = glassGrad;
    ctx.strokeStyle = "#141816";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-26, -21);
    ctx.quadraticCurveTo(-2, -56, 28, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Canopy frame bars & specular streak
    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-10, -34);
    ctx.quadraticCurveTo(4, -44, 16, -32);
    ctx.stroke();

    // 3D Nose Spinner Cone (closest point to camera!)
    const noseX = 82;
    const noseY = 8;
    const spinGrad = ctx.createRadialGradient(noseX + 4, noseY - 4, 2, noseX, noseY, 24);
    spinGrad.addColorStop(0, "#fff2c6");
    spinGrad.addColorStop(0.35, liv.spinner);
    spinGrad.addColorStop(1, liv.spinnerTip);

    ctx.fillStyle = spinGrad;
    ctx.strokeStyle = "#141713";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(noseX, noseY, 17, 15, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3-Blade Propeller rotating slowly on idle
    for (let b = 0; b < 3; b++) {
      const ang = plane.propPhase + (b * Math.PI * 2) / 3;
      const bx = noseX + Math.cos(ang) * 78;
      const by = noseY + Math.sin(ang) * 66;
      const perpX = -Math.sin(ang) * 6;
      const perpY = Math.cos(ang) * 5;

      ctx.fillStyle = "#191c1a";
      ctx.beginPath();
      ctx.moveTo(noseX + perpX * 0.4, noseY + perpY * 0.4);
      ctx.lineTo(bx + perpX, by + perpY);
      ctx.lineTo(bx - perpX, by - perpY);
      ctx.lineTo(noseX - perpX * 0.4, noseY - perpY * 0.4);
      ctx.closePath();
      ctx.fill();

      // Yellow propeller safety tip
      ctx.fillStyle = "#f2cb72";
      ctx.beginPath();
      ctx.arc(bx * 0.96 + noseX * 0.04, by * 0.96 + noseY * 0.04, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center hub cap
    ctx.fillStyle = liv.spinnerTip;
    ctx.beginPath();
    ctx.arc(noseX + 4, noseY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawPerspectiveRoundel(x, y, rx, ry) {
    ctx.save();
    ctx.fillStyle = "#254b7c";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f0ead8";
    ctx.beginPath();
    ctx.ellipse(x, y, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b6342c";
    ctx.beginPath();
    ctx.ellipse(x, y, rx * 0.3, ry * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLandingGear(sx, sy, wx, wy, wheelR) {
    ctx.strokeStyle = "#2a2f2b";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(wx, wy);
    ctx.stroke();

    // Rubber tire
    ctx.fillStyle = "#141615";
    ctx.beginPath();
    ctx.ellipse(wx, wy, wheelR * 0.72, wheelR, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#484e4a";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Wheel rim
    ctx.fillStyle = "#777e73";
    ctx.beginPath();
    ctx.ellipse(wx, wy, wheelR * 0.3, wheelR * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  /* =========================================================
     IN-FLIGHT HORIZONTAL 16:9 RENDERING
     ========================================================= */
  function toRgb(arr) {
    return `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`;
  }

  function isNightStage(stage) {
    if (!stage) return false;
    return typeof stage.isNight === "boolean" ? stage.isNight : stage.id === 2 || stage.id === 5;
  }

  function drawSky() {
    const st = getCurrentStage();
    const grad = ctx.createLinearGradient(0, 0, 0, PLAY_H);
    grad.addColorStop(0, toRgb(st.skyTop));
    grad.addColorStop(0.62, toRgb(st.skyMid));
    grad.addColorStop(1, toRgb(st.skyLow));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, PLAY_H);

    if (saveData.fx && isNightStage(st)) {
      for (const s of searchlights) {
        ctx.save();
        ctx.translate(s.x, PLAY_H);
        ctx.rotate(s.angle);
        const beamGrad = ctx.createLinearGradient(0, 0, 0, -PLAY_H * 1.1);
        beamGrad.addColorStop(0, `rgba(255, 244, 194, ${st.searchlightAlpha * 1.4})`);
        beamGrad.addColorStop(1, "rgba(255, 244, 194, 0)");
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(-s.width, -PLAY_H * 1.1);
        ctx.lineTo(s.width, -PLAY_H * 1.1);
        ctx.lineTo(12, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.fillStyle = "rgba(18, 22, 28, 0.42)";
    for (const b of distantBombers) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(b.scale, b.scale);
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(20, -2);
      ctx.lineTo(24, 1);
      ctx.lineTo(8, 3);
      ctx.lineTo(-6, 12);
      ctx.lineTo(-10, 12);
      ctx.lineTo(-2, 3);
      ctx.lineTo(-20, 3);
      ctx.lineTo(-25, -7);
      ctx.lineTo(-21, -7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    for (const c of clouds) {
      ctx.fillStyle = `rgba(215, 210, 198, ${c.alpha})`;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.w * 0.5, c.h * 0.5, 0, 0, Math.PI * 2);
      ctx.ellipse(c.x - c.w * 0.24, c.y + 4, c.w * 0.3, c.h * 0.42, 0, 0, Math.PI * 2);
      ctx.ellipse(c.x + c.w * 0.25, c.y + 5, c.w * 0.28, c.h * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const f of flakBursts) {
      const p = f.life / f.maxLife;
      const alpha = (1 - p) * 0.65;
      if (p < 0.25) {
        ctx.fillStyle = `rgba(255, 210, 115, ${alpha * 1.4})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = `rgba(38, 38, 42, ${alpha})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * (0.4 + p * 0.8), 0, Math.PI * 2);
      ctx.fill();
    }

    drawSkyline();

    // 2D fallback animated barrage balloons, background fighters, bombs, tracers & explosions
    if (saveData.fx) {
      for (const bl of bgWar.balloons) {
        const by = bl.y + Math.sin(bl.phase) * 6;
        const sc = bl.scale || 1;
        // DB-42 Camo Airship 2D fallback (envelope, tail fins, underslung gondola & searchlight)
        ctx.save();
        ctx.translate(bl.x, by);
        ctx.scale(sc, sc);
        ctx.fillStyle = "#6c7054";
        ctx.beginPath();
        ctx.moveTo(14, -8);
        ctx.lineTo(34, -18);
        ctx.lineTo(36, -6);
        ctx.moveTo(14, 8);
        ctx.lineTo(34, 18);
        ctx.lineTo(36, 6);
        ctx.fill();
        ctx.fillStyle = "#858867";
        ctx.beginPath();
        ctx.ellipse(0, 0, 36, 13.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#56605e";
        ctx.beginPath();
        ctx.ellipse(-10, -2, 11, 10, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#5e6248";
        ctx.fillRect(-19, 15, 28, 6);
        ctx.fillStyle = "#fff2b0";
        ctx.beginPath();
        ctx.arc(-18, 15, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const tr of bgWar.tracers) {
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tr.x, tr.y);
        ctx.lineTo(tr.x - tr.vx * 0.03, tr.y - tr.vy * 0.03);
        ctx.stroke();
      }
      for (const f of bgWar.fighters) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.scale(f.dir * f.scale, f.scale);
        ctx.fillStyle = f.crashing ? "#ff7b3b" : f.allied ? "#556448" : "#44484e";
        ctx.fillRect(-14, -3, 28, 6);
        ctx.fillRect(-4, -10, 7, 20);
        ctx.restore();
      }
      for (const bm of bgWar.bombs) {
        ctx.fillStyle = "#202326";
        ctx.beginPath();
        ctx.ellipse(bm.x, bm.y, 3, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const sm of bgWar.smoke) {
        const alpha = Math.max(0, 1 - sm.life / sm.maxLife) * 0.55;
        ctx.fillStyle = `rgba(38, 38, 42, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.size * (0.7 + 0.6 * (sm.life / sm.maxLife)), 0, Math.PI * 2);
        ctx.fill();
      }
      for (const ex of bgWar.explosions) {
        const alpha = Math.max(0, 1 - ex.life / ex.maxLife);
        ctx.fillStyle = `rgba(255, 165, 64, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, 18 * ex.scale * (0.6 + (1 - alpha) * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (st.weather === "snow") {
      ctx.fillStyle = "rgba(236, 244, 255, 0.8)";
      for (const fl of snowflakes) {
        ctx.globalAlpha = fl.alpha;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (st.weather === "sand") {
      ctx.fillStyle = "rgba(232, 180, 108, 0.12)";
      ctx.fillRect(0, PLAY_H - 95, W, 95);
    }
  }

  function drawLandmark(kind, x, baseY) {
    ctx.save();
    ctx.translate(x, baseY);
    if (kind === "france") {
      // Eiffel Tower silhouette
      ctx.beginPath();
      ctx.moveTo(-36, 0);
      ctx.quadraticCurveTo(-18, -55, -7, -142);
      ctx.lineTo(7, -142);
      ctx.quadraticCurveTo(18, -55, 36, 0);
      ctx.lineTo(18, 0);
      ctx.quadraticCurveTo(0, -34, -18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-3, -162, 6, 22);
      ctx.fillRect(-19, -56, 38, 6);
      ctx.fillRect(-12, -98, 24, 5);
    } else if (kind === "britain") {
      // Big Ben + Parliament wing
      ctx.fillRect(-70, -42, 70, 42);
      ctx.fillRect(-14, -138, 28, 138);
      ctx.beginPath();
      ctx.moveTo(-16, -138);
      ctx.lineTo(0, -172);
      ctx.lineTo(16, -138);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255, 224, 138, 0.72)";
      ctx.beginPath();
      ctx.arc(0, -120, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === "africa") {
      // Great Pyramids of Giza
      ctx.beginPath();
      ctx.moveTo(-90, 0);
      ctx.lineTo(-32, -88);
      ctx.lineTo(26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(54, -68);
      ctx.lineTo(104, 0);
      ctx.closePath();
      ctx.fill();
    } else if (kind === "stalingrad") {
      // Soviet industrial factory & onion domes
      ctx.fillRect(-62, -62, 66, 62);
      ctx.fillRect(-52, -112, 10, 52);
      ctx.fillRect(-30, -124, 12, 64);
      ctx.fillRect(14, -74, 48, 74);
      ctx.beginPath();
      ctx.arc(38, -86, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(36, -112, 4, 16);
    } else if (kind === "germany") {
      // Brandenburg Gate / Reichstag silhouette
      ctx.fillRect(-66, -68, 132, 14);
      for (let c = -56; c <= 56; c += 22) {
        ctx.fillRect(c - 4, -54, 8, 54);
      }
      ctx.fillRect(-20, -84, 40, 16);
      ctx.fillRect(-8, -96, 16, 14);
    }
    ctx.restore();
  }

  function drawSkyline() {
    const st = getCurrentStage();
    const heights = [42, 66, 36, 82, 50, 92, 46, 74, 58, 80, 42, 62, 72, 48, 86, 54];
    const step = W / heights.length;

    ctx.fillStyle =
      st.landmark === "africa"
        ? "rgba(74, 48, 28, 0.72)"
        : st.landmark === "stalingrad"
          ? "rgba(28, 34, 44, 0.76)"
          : "rgba(16, 18, 20, 0.74)";

    for (let repeat = 0; repeat < 2; repeat++) {
      const startX = -skylineOffset + repeat * W;
      // Distinct historical landmark per region
      drawLandmark(st.landmark, startX + W * 0.52, PLAY_H);

      for (let i = 0; i < heights.length; i++) {
        const bx = startX + i * step;
        const bh = st.landmark === "africa" ? heights[i] * 0.38 : heights[i];
        ctx.fillRect(bx, PLAY_H - bh, step + 1, bh);
        if (i % 3 === 1 && st.landmark !== "africa") {
          ctx.beginPath();
          ctx.moveTo(bx + step * 0.3, PLAY_H - bh);
          ctx.lineTo(bx + step * 0.5, PLAY_H - bh - 16);
          ctx.lineTo(bx + step * 0.7, PLAY_H - bh);
          ctx.fill();
        }
      }
    }
  }

  function drawObstacles() {
    for (const obs of obstacles) {
      drawTopObstacle(obs);
      drawBottomTower(obs);

      // Destructible blocked gate across passage
      if (obs.barricade && !obs.barricade.broken) {
        const bar = obs.barricade;
        const bx = obs.x + OBSTACLE_WIDTH * 0.36;
        const bw = OBSTACLE_WIDTH * 0.28;
        const bh = obs.gapBottom - obs.gapTop;

        ctx.save();
        ctx.fillStyle = bar.hitFlash > 0 ? "#ffffff" : "#6b5134";
        ctx.fillRect(bx, obs.gapTop, bw, bh);
        ctx.strokeStyle = "#1c1814";
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, obs.gapTop, bw, bh);

        // Reinforced steel cross-bars & hazard pattern
        ctx.fillStyle = "#d4a84f";
        for (let py = obs.gapTop + 12; py < obs.gapBottom - 10; py += 26) {
          ctx.fillRect(bx + 2, py, bw - 4, 6);
        }

        // Damage cracks as HP drops
        if (bar.hp < bar.maxHp) {
          ctx.strokeStyle = "#14100c";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(bx + 4, obs.gapTop + bh * 0.3);
          ctx.lineTo(bx + bw - 3, obs.gapTop + bh * 0.45);
          ctx.lineTo(bx + 5, obs.gapTop + bh * 0.68);
          ctx.stroke();
        }

        // HP bar
        const pct = Math.max(0, bar.hp / bar.maxHp);
        ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
        ctx.fillRect(bx - 6, obs.gapTop + 6, bw + 12, 6);
        ctx.fillStyle = "#f2b84b";
        ctx.fillRect(bx - 5, obs.gapTop + 7, (bw + 10) * pct, 4);
        ctx.restore();
      }

      // Enemy hovering between pillars (Mitsubishi A6M Zero X-133)
      if (obs.enemy && obs.enemy.alive) {
        const en = obs.enemy;
        const ex = obs.x + OBSTACLE_WIDTH * 0.5;
        const ey = en.y;

        drawZeroEnemy2D(ex, ey, en.phase, en.hitFlash > 0, 0.86);

        // Enemy HP bar
        const pct = Math.max(0, en.hp / en.maxHp);
        ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
        ctx.fillRect(ex - 18, ey - 22, 36, 5);
        ctx.fillStyle = "#ff5c4d";
        ctx.fillRect(ex - 17, ey - 21, 34 * pct, 3);
      }
    }
  }

  function getDefenseColors(style) {
    if (style === "desert") return { dark: "#634c30", mid: "#a68452", trim: "#d4a84f", accent: "#c9483b" };
    if (style === "winter") return { dark: "#363e47", mid: "#6b7885", trim: "#dce6f0", accent: "#58b4e6" };
    if (style === "blitz") return { dark: "#222730", mid: "#475161", trim: "#f2cb72", accent: "#ff7256" };
    if (style === "flak") return { dark: "#261d20", mid: "#523d42", trim: "#c9483b", accent: "#ff5a36" };
    return { dark: "#2f352e", mid: "#5c6657", trim: "#d4a84f", accent: "#c9483b" };
  }

  function drawTopObstacle(obs) {
    const st = getCurrentStage();
    const pal = getDefenseColors(st.defenseStyle);
    const x = obs.x;
    const h = obs.gapTop;
    const w = OBSTACLE_WIDTH;
    const colW = w - 16;
    const colX = x + 8;

    const metalGrad = ctx.createLinearGradient(colX, 0, colX + colW, 0);
    metalGrad.addColorStop(0, pal.dark);
    metalGrad.addColorStop(0.45, pal.mid);
    metalGrad.addColorStop(1, pal.dark);
    ctx.fillStyle = metalGrad;
    ctx.fillRect(colX, 0, colW, Math.max(0, h - 34));

    ctx.strokeStyle = "rgba(18, 21, 18, 0.7)";
    ctx.lineWidth = 2;
    for (let y = 12; y < h - 42; y += 26) {
      ctx.beginPath();
      ctx.moveTo(colX + 4, y);
      ctx.lineTo(colX + colW - 4, y + 20);
      ctx.moveTo(colX + colW - 4, y);
      ctx.lineTo(colX + 4, y + 20);
      ctx.stroke();
    }

    const capH = Math.min(36, h);
    const capY = h - capH;
    const capGrad = ctx.createLinearGradient(x, capY, x + w, capY);
    capGrad.addColorStop(0, pal.dark);
    capGrad.addColorStop(0.4, pal.mid);
    capGrad.addColorStop(1, pal.dark);

    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(x, capY, w, capH, [6, 6, 12, 12]);
    ctx.fill();
    ctx.strokeStyle = "#181c17";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 4, h - 12, w - 8, 7);
    ctx.clip();
    ctx.fillStyle = pal.trim;
    ctx.fillRect(x + 4, h - 12, w - 8, 7);
    ctx.fillStyle = "#1b1e19";
    for (let sx = -10; sx < w + 10; sx += 14) {
      ctx.beginPath();
      ctx.moveTo(x + sx, h - 5);
      ctx.lineTo(x + sx + 6, h - 5);
      ctx.lineTo(x + sx + 11, h - 12);
      ctx.lineTo(x + sx + 5, h - 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    const pulse = 0.45 + 0.55 * Math.sin(obs.beaconPhase);
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, h - 20, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawBottomTower(obs) {
    const st = getCurrentStage();
    const pal = getDefenseColors(st.defenseStyle);
    const x = obs.x;
    const y = obs.gapBottom;
    const h = PLAY_H - y;
    const w = OBSTACLE_WIDTH;

    const bodyX = x + 6;
    const bodyW = w - 12;
    const towerGrad = ctx.createLinearGradient(bodyX, 0, bodyX + bodyW, 0);
    towerGrad.addColorStop(0, pal.dark);
    towerGrad.addColorStop(0.4, pal.mid);
    towerGrad.addColorStop(1, pal.dark);

    ctx.fillStyle = towerGrad;
    ctx.fillRect(bodyX, y + 26, bodyW, Math.max(0, h - 26));

    ctx.strokeStyle = "rgba(20, 22, 19, 0.55)";
    ctx.lineWidth = 1.5;
    for (let py = y + 54; py < PLAY_H - 10; py += 32) {
      ctx.beginPath();
      ctx.moveTo(bodyX, py);
      ctx.lineTo(bodyX + bodyW, py);
      ctx.stroke();
    }

    const lipH = Math.min(28, h);
    const lipGrad = ctx.createLinearGradient(x, y, x + w, y);
    lipGrad.addColorStop(0, pal.dark);
    lipGrad.addColorStop(0.38, pal.mid);
    lipGrad.addColorStop(1, pal.dark);

    ctx.fillStyle = lipGrad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, lipH, [6, 6, 3, 3]);
    ctx.fill();
    ctx.strokeStyle = "#171915";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Snow cap in Stalingrad or twin AA barrels elsewhere
    if (st.defenseStyle === "winter") {
      ctx.fillStyle = "#dce6f0";
      ctx.fillRect(x + 4, y + 2, w - 8, 5);
    } else if (st.defenseStyle === "desert") {
      // Radar dish accent on desert fort
      ctx.strokeStyle = "#f2cb72";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + 8, 7, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#1d201b";
      ctx.fillRect(x + 14, y + 6, 16, 4);
      ctx.fillRect(x + w - 30, y + 6, 16, 4);
    }

    ctx.fillStyle = pal.accent;
    ctx.fillRect(x + 8, y + 16, w - 16, 4);
  }

  function drawCollectibles() {
    const drawSparkle2D = (sx, sy, sz, col) => {
      ctx.save();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sz);
      ctx.quadraticCurveTo(sx + sz * 0.22, sy - sz * 0.22, sx + sz, sy);
      ctx.quadraticCurveTo(sx + sz * 0.22, sy + sz * 0.22, sx, sy + sz);
      ctx.quadraticCurveTo(sx - sz * 0.22, sy + sz * 0.22, sx - sz, sy);
      ctx.quadraticCurveTo(sx - sz * 0.22, sy - sz * 0.22, sx, sy - sz);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawStar2D = (cx, cy, outerR, innerR) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outerR : innerR;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    for (const item of collectibles) {
      const spec = ITEM_TYPES[item.type];
      const pulse = 1 + Math.sin(item.phase * 1.4) * 0.08;

      ctx.save();
      ctx.translate(item.x, item.y);

      if (item.type === "coin") {
        // Pure Sculpted Gold Merit 1944 Winged-Star Medallion (2D fallback matching 2.5D reference)
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 26 * pulse);
        aura.addColorStop(0, "rgba(255, 244, 178, 0.78)");
        aura.addColorStop(0.55, "rgba(255, 206, 72, 0.28)");
        aura.addColorStop(1, "rgba(255, 200, 60, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 26 * pulse, 0, Math.PI * 2);
        ctx.fill();

        const cg = ctx.createRadialGradient(-4, -5, 2, 0, 0, 15.5);
        cg.addColorStop(0, "#fff5bd");
        cg.addColorStop(0.45, "#f5cc5d");
        cg.addColorStop(1, "#946317");
        ctx.fillStyle = cg;
        ctx.strokeStyle = "#543308";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "#ffec9e";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, 12.6, 0, Math.PI * 2);
        ctx.stroke();

        // Sculpted golden spread wings
        ctx.fillStyle = "#ffe184";
        ctx.strokeStyle = "#543308";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-12.5, -2.5);
        ctx.lineTo(12.5, -2.5);
        ctx.lineTo(10, 3);
        ctx.lineTo(-10, 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Raised 5-point center gold star
        drawStar2D(0, 0, 7.2, 3.1);
        ctx.fillStyle = "#fff7c9";
        ctx.fill();
        ctx.stroke();

        drawSparkle2D(-13, -11, 3.8 * pulse, "#fff8c7");
        drawSparkle2D(13, 9, 3.0 * pulse, "#ffe488");
        ctx.restore();
        continue;
      }

      // Faceted 2.5D Glowing Diamond Crystal (matches all 8 reference crystals)
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 28 * pulse);
      aura.addColorStop(0, spec.ring);
      aura.addColorStop(0.45, spec.color + "66");
      aura.addColorStop(1, spec.color + "00");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 28 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Back half of tilted glowing orbital ring
      ctx.save();
      ctx.rotate(-0.42);
      ctx.strokeStyle = spec.ring;
      ctx.lineWidth = 2.4;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 7.2, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      if (item.type === "shield") {
        ctx.rotate(0.84);
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 6.8, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Faceted Upright Diamond Crystal Body (4-facet specular crystal shading)
      const rx = 14.5;
      const ry = 17.5;
      const drawFacet = (pts, fill) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let p = 1; p < pts.length; p++) ctx.lineTo(pts[p][0], pts[p][1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      };
      // Top-left bright facet, top-right mid-bright, bottom-left mid, bottom-right deep shaded
      drawFacet([[0, -ry], [-rx, 0], [0, 2]], spec.ring);
      drawFacet([[0, -ry], [rx, 0], [0, 2]], spec.color);
      drawFacet([[-rx, 0], [0, ry], [0, 2]], spec.color);
      drawFacet([[rx, 0], [0, ry], [0, 2]], "#1a1f24");
      ctx.globalAlpha = 0.55;
      drawFacet([[rx, 0], [0, ry], [0, 2]], spec.color);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.lineTo(rx, 0);
      ctx.lineTo(0, ry);
      ctx.lineTo(-rx, 0);
      ctx.closePath();
      ctx.stroke();

      // Front half of tilted glowing orbital ring
      ctx.save();
      ctx.rotate(-0.42);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.2;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 7.2, 0, 0, Math.PI);
      ctx.stroke();
      if (item.type === "shield") {
        ctx.rotate(0.84);
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 6.8, 0, 0, Math.PI);
        ctx.stroke();
      }
      ctx.restore();

      // Sculpted Center Emblem per Item Type
      ctx.save();
      if (item.type === "medal") {
        drawStar2D(0, 0.5, 8.2, 3.6);
        ctx.fillStyle = "#fff8cc";
        ctx.strokeStyle = "#5c3406";
        ctx.lineWidth = 1.6;
        ctx.fill();
        ctx.stroke();
      } else if (item.type === "combo") {
        ctx.font = "900 13px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.strokeStyle = "#5e2204";
        ctx.lineWidth = 3;
        ctx.strokeText("2x", 0, 1);
        ctx.fillStyle = "#fff6cf";
        ctx.fillText("2x", 0, 1);
      } else if (item.type === "shield") {
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(6.5, -5.5);
        ctx.lineTo(5.8, 1.5);
        ctx.quadraticCurveTo(4.5, 6.5, 0, 8.8);
        ctx.quadraticCurveTo(-4.5, 6.5, -5.8, 1.5);
        ctx.lineTo(-6.5, -5.5);
        ctx.closePath();
        ctx.fillStyle = "#dff6ff";
        ctx.strokeStyle = "#12325c";
        ctx.lineWidth = 1.6;
        ctx.fill();
        ctx.stroke();
      } else if (item.type === "repair") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#0e4d23";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-3, -8, 6, 16);
        ctx.fillRect(-8, -3, 16, 6);
        ctx.strokeRect(-3, -8, 6, 16);
        ctx.strokeRect(-8, -3, 16, 6);
      } else if (item.type === "spread") {
        ctx.strokeStyle = "#5c1706";
        ctx.fillStyle = "#fff3d6";
        ctx.lineWidth = 1.5;
        [-0.45, 0, 0.45].forEach((a) => {
          ctx.save();
          ctx.translate(0, 6);
          ctx.rotate(a);
          ctx.beginPath();
          ctx.moveTo(0, -13);
          ctx.lineTo(3, -8);
          ctx.lineTo(-3, -8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -8);
          ctx.stroke();
          ctx.restore();
        });
      } else if (item.type === "cannon") {
        ctx.rotate(-0.68);
        ctx.fillStyle = "#e8f3ff";
        ctx.strokeStyle = "#122652";
        ctx.lineWidth = 1.4;
        [-3.4, 3.4].forEach((ox) => {
          ctx.fillRect(ox - 2.1, -6.5, 4.2, 13);
          ctx.strokeRect(ox - 2.1, -6.5, 4.2, 13);
        });
      } else if (item.type === "rapid") {
        ctx.rotate(-0.7);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#084447";
        ctx.lineWidth = 1.1;
        [-4.5, -1.5, 1.5, 4.5].forEach((ox, idx) => {
          const oy = idx % 2 === 0 ? -4 : -7;
          ctx.fillRect(ox - 1.2, oy, 2.4, 9);
          ctx.strokeRect(ox - 1.2, oy, 2.4, 9);
        });
      } else if (item.type === "ace") {
        ctx.fillStyle = "#ffe066";
        ctx.fillRect(-11, -2.2, 22, 4.4);
        ctx.fillStyle = "#1b1c1f";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-2.5, -6.5, 5, 13);
        ctx.fillRect(-6.5, -2.5, 13, 5);
        ctx.strokeRect(-2.5, -6.5, 5, 13);
        ctx.strokeRect(-6.5, -2.5, 13, 5);
      }
      ctx.restore();

      // Twinkling 4-point sparkles
      drawSparkle2D(-14, -12, 3.8 * pulse, "#ffffff");
      drawSparkle2D(14, 10, 3.2 * pulse, spec.ring);

      ctx.restore();
    }
  }

  function drawDepartureAirfield2D() {
    if (takeoff.airfieldX <= -1400) return;
    const ox = takeoff.airfieldX;
    const gy = PLAY_H;

    ctx.save();
    ctx.translate(ox, 0);

    // 1. Corrugated Olive-Steel Arch Hangar ("HANGAR 01") — Faithful to Reference
    const hx = 14;
    const hw = 212;
    const hh = 94;
    const archGrad = ctx.createLinearGradient(0, gy - hh, 0, gy);
    archGrad.addColorStop(0, "#5c684d");
    archGrad.addColorStop(0.55, "#424d37");
    archGrad.addColorStop(1, "#2d3525");
    ctx.fillStyle = archGrad;
    ctx.strokeStyle = "#181d15";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx, gy);
    ctx.lineTo(hx, gy - hh * 0.44);
    ctx.quadraticCurveTo(hx + hw * 0.5, gy - hh * 1.24, hx + hw, gy - hh * 0.44);
    ctx.lineTo(hx + hw, gy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp corrugated flutes + draped camo net accent on roof right
    ctx.strokeStyle = "rgba(18, 22, 14, 0.45)";
    ctx.lineWidth = 1.6;
    for (let rx = hx + 12; rx < hx + hw - 8; rx += 12) {
      ctx.beginPath();
      ctx.moveTo(rx, gy);
      ctx.lineTo(rx, gy - hh * 0.72);
      ctx.stroke();
    }

    // Recessed Open Hangar Bay with Warm Illuminated Workshop Interior
    const bx = hx + 32;
    const bw = hw - 64;
    const bh = 54;
    const bayGrad = ctx.createLinearGradient(0, gy - bh, 0, gy);
    bayGrad.addColorStop(0, "#1d2018");
    bayGrad.addColorStop(0.62, "#2f2c22");
    bayGrad.addColorStop(0.68, "#7d6b4f");
    bayGrad.addColorStop(1, "#9c8766");
    ctx.fillStyle = bayGrad;
    ctx.fillRect(bx, gy - bh, bw, bh);
    // Interior warm light glow + shelves & red drum silhouette
    const intGlow = ctx.createRadialGradient(bx + bw * 0.5, gy - 20, 4, bx + bw * 0.5, gy - 20, 68);
    intGlow.addColorStop(0, "rgba(255, 214, 130, 0.52)");
    intGlow.addColorStop(1, "rgba(255, 190, 90, 0)");
    ctx.fillStyle = intGlow;
    ctx.fillRect(bx, gy - bh, bw, bh);
    ctx.fillStyle = "#594129";
    ctx.fillRect(bx + bw * 0.54, gy - 36, 36, 34);
    ctx.fillStyle = "#9e2d24";
    ctx.fillRect(bx + bw * 0.42, gy - 16, 10, 14);
    // Dark steel bay frame
    ctx.strokeStyle = "#20251c";
    ctx.lineWidth = 3.2;
    ctx.strokeRect(bx, gy - bh, bw, bh);

    // Riveted Olive-Steel "HANGAR 01" Signboard + Twin Caged Sconce Lanterns
    const sw = 88;
    const sx = hx + hw * 0.5 - sw * 0.5;
    const sy = gy - bh - 20;
    ctx.fillStyle = "#464b3d";
    ctx.fillRect(sx, sy, sw, 18);
    ctx.strokeStyle = "#1e2219";
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, sw, 18);
    ctx.fillStyle = "#f2ead2";
    ctx.font = "900 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("HANGAR 01", hx + hw * 0.5, sy + 9.5);

    [sx - 8, sx + sw + 8].forEach((lx) => {
      const lg = ctx.createRadialGradient(lx, sy + 10, 1, lx, sy + 10, 18);
      lg.addColorStop(0, "rgba(255, 232, 150, 0.85)");
      lg.addColorStop(1, "rgba(255, 200, 90, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, sy + 10, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe8a6";
      ctx.fillRect(lx - 2.2, sy + 6, 4.4, 7);
    });

    // Ammo crates + Crimson Red & Olive Ribbed Steel Fuel Drums
    ctx.fillStyle = "#4f5a38";
    ctx.strokeStyle = "#1b2016";
    ctx.lineWidth = 1.4;
    ctx.fillRect(hx + 8, gy - 11, 14, 11);
    ctx.strokeRect(hx + 8, gy - 11, 14, 11);
    ctx.fillRect(hx + hw - 26, gy - 11, 18, 11);
    ctx.strokeRect(hx + hw - 26, gy - 11, 18, 11);
    ctx.fillRect(hx + hw + 2, gy - 18, 14, 18);
    ctx.strokeRect(hx + hw + 2, gy - 18, 14, 18);
    ctx.fillStyle = "#b82e26";
    ctx.fillRect(hx + hw + 18, gy - 19, 12, 19);
    ctx.strokeRect(hx + hw + 18, gy - 19, 12, 19);
    ctx.fillStyle = "#4a5438";
    ctx.fillRect(hx + hw + 33, gy - 19, 12, 19);
    ctx.strokeRect(hx + hw + 33, gy - 19, 12, 19);

    // 2. Heavy X-Braced Armored WWII Control Tower + Blue Glass Cab + Side Catwalk
    const tx = 296;
    const tw = 52;
    const th = 112;
    ctx.fillStyle = "#565a52";
    ctx.strokeStyle = "#1e221b";
    ctx.lineWidth = 2;
    ctx.fillRect(tx, gy - th, tw, th);
    ctx.strokeRect(tx, gy - th, tw, th);

    // 3 Recessed X-Braced Steel Bays
    for (let r = 0; r < 3; r++) {
      const by = gy - th + 6 + r * 35;
      ctx.strokeStyle = "#2b2f28";
      ctx.lineWidth = 2.4;
      ctx.strokeRect(tx + 5, by, tw - 10, 30);
      ctx.beginPath();
      ctx.moveTo(tx + 6, by + 1);
      ctx.lineTo(tx + tw - 6, by + 29);
      ctx.moveTo(tx + tw - 6, by + 1);
      ctx.lineTo(tx + 6, by + 29);
      ctx.stroke();
    }

    // Golden-Olive Cantilever Collar
    ctx.fillStyle = "#b09446";
    ctx.fillRect(tx - 5, gy - th - 10, tw + 10, 10);
    ctx.strokeRect(tx - 5, gy - th - 10, tw + 10, 10);

    // Angled Tinted Blue-Steel Observation Glass Cab + Mullions + Roof + Side Catwalk
    ctx.fillStyle = "#2c6082";
    ctx.beginPath();
    ctx.moveTo(tx - 10, gy - th - 32);
    ctx.lineTo(tx + tw + 10, gy - th - 32);
    ctx.lineTo(tx + tw + 4, gy - th - 10);
    ctx.lineTo(tx - 4, gy - th - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#3b4434";
    ctx.fillRect(tx - 13, gy - th - 39, tw + 26, 7);
    ctx.strokeRect(tx - 13, gy - th - 39, tw + 26, 7);
    // Side Catwalk Bridge
    ctx.fillStyle = "#2a3026";
    ctx.fillRect(tx + tw + 6, gy - th - 20, 62, 5);
    ctx.strokeStyle = "#6e7466";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(tx + tw + 6, gy - th - 31, 62, 11);

    // Spinning Radar + Blinking Red Beacon
    const radarW = 13 * Math.abs(Math.cos(elapsed * 2.6)) + 3;
    ctx.strokeStyle = "#1b1f18";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx + tw * 0.5, gy - th - 39);
    ctx.lineTo(tx + tw * 0.5, gy - th - 58);
    ctx.stroke();
    ctx.fillStyle = "#c2cab8";
    ctx.fillRect(tx + tw * 0.5 - radarW, gy - th - 60, radarW * 2, 5);
    const beaconOn = Math.sin(elapsed * 6.5) > -0.1;
    if (beaconOn) {
      ctx.fillStyle = "rgba(255, 68, 52, 0.35)";
      ctx.beginPath();
      ctx.arc(tx + tw + 4, gy - th - 45, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = beaconOn ? "#ff4e3d" : "#661b16";
    ctx.beginPath();
    ctx.arc(tx + tw + 4, gy - th - 45, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted 2-Tier Sandbag Bunker Piles at Tower Base & Right Verge
    ctx.fillStyle = "#baa06e";
    ctx.strokeStyle = "#4d3e24";
    ctx.lineWidth = 1.1;
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.ellipse(tx + 6 + b * 13, gy - 4, 8, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    for (let b = 0; b < 3; b++) {
      ctx.beginPath();
      ctx.ellipse(tx + 12 + b * 13, gy - 9.5, 7.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 3. Animated Fluttering Orange-White Windsock
    const wx = 408;
    ctx.strokeStyle = "#2b3027";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(wx, gy);
    ctx.lineTo(wx, gy - 58);
    ctx.stroke();
    const wave = Math.sin(elapsed * 8.5) * 3.5;
    for (let s = 0; s < 4; s++) {
      ctx.fillStyle = s % 2 === 0 ? "#e85a22" : "#f2efe4";
      ctx.beginPath();
      ctx.moveTo(wx + 2 + s * 6, gy - 57 + s * 0.5 + wave * (s * 0.2));
      ctx.lineTo(wx + 8 + s * 6, gy - 56 + s * 0.7 + wave * ((s + 1) * 0.25));
      ctx.lineTo(wx + 8 + s * 6, gy - 48 - s * 0.7 + wave * ((s + 1) * 0.25));
      ctx.lineTo(wx + 2 + s * 6, gy - 47 - s * 0.5 + wave * (s * 0.2));
      ctx.closePath();
      ctx.fill();
    }

    // 4. Runway Threshold "09", Zebra Stripes & Glowing Amber Marker Cones
    ctx.fillStyle = "#2b3029";
    ctx.fillRect(-10, gy, 1180, 34);
    ctx.fillStyle = "rgba(242, 236, 214, 0.85)";
    for (let k = 0; k < 4; k++) {
      ctx.fillRect(54, gy + 4 + k * 7, 26, 4);
    }
    ctx.font = "900 18px 'Segoe UI', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("09", 94, gy + 24);
    for (let dx = 160; dx < 1140; dx += 64) {
      ctx.fillRect(dx, gy + 15, 32, 3.5);
    }
    for (let lx = 42; lx < 1120; lx += 140) {
      const pulse = 0.65 + 0.35 * Math.sin(elapsed * 5.2 - lx * 0.02);
      ctx.fillStyle = `rgba(255, 224, 128, ${0.34 * pulse})`;
      ctx.beginPath();
      ctx.arc(lx, gy + 4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d99b2e";
      ctx.fillRect(lx - 3.5, gy + 4, 7, 6);
      ctx.fillStyle = "#fff0b3";
      ctx.beginPath();
      ctx.arc(lx, gy + 3, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Shared 2.5D Riveted Steel Plate & Calibrated Gauge Canvas Helpers
  function drawRivetedPlate25D(x, y, w, h, borderHex = "#747361", dangerGlow = false) {
    ctx.save();
    // 2.5D elevation shadow
    ctx.shadowColor = dangerGlow ? "rgba(255, 68, 48, 0.52)" : "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = dangerGlow ? 16 : 12;
    ctx.shadowOffsetY = 4;

    const bg = ctx.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, "#3b4234");
    bg.addColorStop(0.45, "#2b3025");
    bg.addColorStop(1, "#1e2219");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 6);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Warm subtle rust-bronze lower edge patina
    const patina = ctx.createLinearGradient(x, y + h * 0.55, x, y + h);
    patina.addColorStop(0, "rgba(140, 80, 32, 0)");
    patina.addColorStop(1, "rgba(140, 80, 32, 0.22)");
    ctx.fillStyle = patina;
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 2, w - 4, h - 4, 4);
    ctx.fill();

    // Outer metallic bevel & inner recess line
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 6);
    ctx.stroke();

    ctx.strokeStyle = "rgba(242, 236, 206, 0.26)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 5, y + 1.5);
    ctx.lineTo(x + w - 5, y + 1.5);
    ctx.stroke();

    ctx.strokeStyle = "rgba(16, 19, 13, 0.88)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x + 3, y + 3, w - 6, h - 6, 4);
    ctx.stroke();

    // 4 Corner Recessed Steel Rivets
    const pad = 7;
    [
      [x + pad, y + pad],
      [x + w - pad, y + pad],
      [x + pad, y + h - pad],
      [x + w - pad, y + h - pad],
    ].forEach(([rx, ry]) => {
      ctx.fillStyle = "#181b14";
      ctx.beginPath();
      ctx.arc(rx + 0.6, ry + 0.6, 2.3, 0, Math.PI * 2);
      ctx.fill();
      const rg = ctx.createRadialGradient(rx - 0.8, ry - 0.8, 0.4, rx, ry, 2.2);
      rg.addColorStop(0, "#cbc8b0");
      rg.addColorStop(0.6, "#707262");
      rg.addColorStop(1, "#2a2e25");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(rx, ry, 2.1, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawMiniHpBar25D(cx, y, w, h, pct, topCol = "#ffea8c", botCol = "#c77d1a") {
    const clamped = Math.max(0, Math.min(1, pct));
    const x = cx - w * 0.5;
    ctx.save();
    // Outer metallic bevel housing
    ctx.fillStyle = "rgba(14, 17, 13, 0.92)";
    ctx.strokeStyle = "#767768";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x - 1.5, y - 1.5, w + 3, h + 3, 3);
    ctx.fill();
    ctx.stroke();

    // Inner recessed dark channel
    ctx.fillStyle = "#181c15";
    ctx.fillRect(x, y, w, h);

    // 2.5D glossy bar fill + leading-edge glow
    const fillW = Math.max(0, w * clamped);
    if (fillW > 0.5) {
      const fg = ctx.createLinearGradient(x, y, x, y + h);
      fg.addColorStop(0, topCol);
      fg.addColorStop(1, botCol);
      ctx.fillStyle = fg;
      ctx.fillRect(x, y, fillW, h);

      ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
      ctx.fillRect(x, y, fillW, Math.max(1, h * 0.34));
    }

    // Subtle calibration tick marks
    ctx.fillStyle = "rgba(12, 14, 10, 0.45)";
    for (let tx = x + 8; tx < x + w - 4; tx += 8) {
      ctx.fillRect(tx, y + h * 0.5, 1, h * 0.5);
    }
    ctx.restore();
  }

  function drawTakeoffTelemetry2D() {
    if (state !== "takeoff") return;
    const pct = Math.min(1, takeoff.timer / takeoff.duration);
    const knots = Math.round(45 + Math.min(1, takeoff.timer / 1.45) * 145);
    const alt = Math.max(0, Math.round((PLAY_H - 22 - plane.y) * 1.4));
    const phaseTxt =
      takeoff.timer < 1.05
        ? "ACELERANDO NA PISTA 09"
        : takeoff.timer < 2.0
          ? "DECOLAGEM · RECOLHENDO TREM DE POUSO"
          : "ALTITUDE DE COMBATE ATINGIDA";

    ctx.save();
    const bw = 376;
    const bh = 48;
    const bx = W * 0.5 - bw * 0.5;
    const by = H - 66;

    drawRivetedPlate25D(bx, by, bw, bh, "#8d7e52", false);

    // Header text
    ctx.fillStyle = "#f2c652";
    ctx.font = "900 10.5px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`✈  ${phaseTxt}`, W * 0.5, by + 13);

    // 3 Recessed Mini Digital Cockpit Telemetry Cells
    const cells = [
      `VEL: ${knots} KT`,
      `ALT: ${alt} M`,
      "PILOTO AUTOMÁTICO",
    ];
    const cellW = 108;
    const gap = 8;
    const startX = W * 0.5 - (cellW * 3 + gap * 2) * 0.5;
    for (let c = 0; c < 3; c++) {
      const cx = startX + c * (cellW + gap);
      ctx.fillStyle = "#171b14";
      ctx.strokeStyle = "#4c5142";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(cx, by + 20, cellW, 13, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c === 2 ? "#a6f09c" : "#eee7d2";
      ctx.font = "800 8.5px 'Segoe UI', sans-serif";
      ctx.fillText(cells[c], cx + cellW * 0.5, by + 26.8);
    }

    // Calibrated 2.5D golden takeoff progress gauge
    drawMiniHpBar25D(W * 0.5, by + bh - 10, bw - 28, 5, pct, "#fff1a8", "#be781c");
    ctx.restore();
  }

  function drawGround() {
    const st = getCurrentStage();
    const y = PLAY_H;

    ctx.fillStyle = st.groundMain;
    ctx.fillRect(0, y, W, GROUND_H);
    ctx.fillStyle = st.groundTop;
    ctx.fillRect(0, y, W, 10);
    ctx.fillStyle = "#1b2017";
    ctx.fillRect(0, y + 10, W, 3);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, y + 13, W, 12);
    ctx.clip();
    ctx.fillStyle = "#3a4033";
    ctx.fillRect(0, y + 13, W, 12);
    ctx.fillStyle = "#b88e3d";
    for (let sx = -groundOffset; sx < W + 48; sx += 24) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 25);
      ctx.lineTo(sx + 10, y + 25);
      ctx.lineTo(sx + 18, y + 13);
      ctx.lineTo(sx + 8, y + 13);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = "rgba(18, 20, 16, 0.55)";
    for (let sx = -groundOffset * 1.5; sx < W + 48; sx += 48) {
      ctx.fillRect(sx, y + 36, 26, 6);
      ctx.fillRect(sx + 20, y + 52, 22, 6);
    }
  }

  function drawParticles() {
    for (const p of particles) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      if (p.isRing) {
        const progress = 1 - alpha;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, 5 * alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(6, p.size * (0.2 + progress * 0.85)), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        continue;
      }
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.7 + 0.5 * (p.life / p.maxLife)), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawDebris() {
    for (const d of enemyDebris) {
      const alpha = Math.max(0, Math.min(1, (d.maxLife - d.life) * 1.4));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rotZ);
      ctx.scale(d.scale, d.scale);

      // Flame glow around falling wreckage piece
      const fl = 0.8 + 0.25 * Math.sin(elapsed * 32 + d.rotX);
      const fireGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 13 * fl);
      fireGrad.addColorStop(0, "rgba(255, 224, 128, 0.92)");
      fireGrad.addColorStop(0.55, "rgba(255, 92, 42, 0.72)");
      fireGrad.addColorStop(1, "rgba(255, 60, 20, 0)");
      ctx.fillStyle = fireGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 13 * fl, 0, Math.PI * 2);
      ctx.fill();

      // Broken 2.5D beveled metallic wreckage piece with top specular sheen
      ctx.fillStyle = d.color;
      ctx.strokeStyle = "#121518";
      ctx.lineWidth = 1.6;
      if (d.part === "wing") {
        ctx.fillRect(-13, -3.5, 26, 7);
        ctx.fillStyle = "rgba(255, 248, 224, 0.34)";
        ctx.fillRect(-12, -3.0, 24, 2.2);
        ctx.strokeRect(-13, -3.5, 26, 7);
      } else if (d.part === "tail") {
        ctx.beginPath();
        ctx.moveTo(-7, 6);
        ctx.lineTo(0, -8);
        ctx.lineTo(7, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (d.part === "engine") {
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 245, 215, 0.38)";
        ctx.beginPath();
        ctx.arc(-2, -2, 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-9, -4, 18, 8);
        ctx.fillStyle = "rgba(255, 248, 224, 0.32)";
        ctx.fillRect(-8, -3.4, 16, 2.4);
        ctx.strokeRect(-9, -4, 18, 8);
      }
      ctx.restore();
    }
  }

  function drawFloatingTexts() {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 14px 'Segoe UI', sans-serif";
    ctx.lineJoin = "round";
    for (const ft of floatingTexts) {
      const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
      ctx.globalAlpha = alpha;
      // 2.5D extruded metallic shadow + bold dark contour + crisp glowing label
      ctx.fillStyle = "rgba(8, 11, 9, 0.82)";
      ctx.fillText(ft.text, ft.x + 1.5, ft.y + 2.5);
      ctx.strokeStyle = "#101411";
      ctx.lineWidth = 3.6;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }

  function drawWarplane() {
    if (planeDestroyed) return;
    if (invulnTimer > 0 && Math.floor(invulnTimer * 18) % 2 === 0) return;

    const liv = getLivery();
    ctx.save();
    ctx.translate(plane.x, plane.y);

    if (state === "dying") {
      const fl = 0.85 + 0.25 * Math.sin(elapsed * 32);
      const fireGrad = ctx.createRadialGradient(4, -2, 2, 4, -2, 34 * fl);
      fireGrad.addColorStop(0, "rgba(255, 240, 160, 0.92)");
      fireGrad.addColorStop(0.5, "rgba(255, 92, 42, 0.78)");
      fireGrad.addColorStop(1, "rgba(255, 50, 20, 0)");
      ctx.fillStyle = fireGrad;
      ctx.beginPath();
      ctx.arc(4, -2, 34 * fl, 0, Math.PI * 2);
      ctx.fill();
    }

    if (hasShield) {
      ctx.save();
      ctx.strokeStyle = "rgba(94, 194, 247, 0.85)";
      ctx.fillStyle = "rgba(94, 194, 247, 0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(2, 0, 34, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.rotate(plane.rotation);

    // Retractable Main Landing Gear & Tailwheel during runway roll & liftoff
    if (takeoff.gearDeploy > 0.05) {
      const gScale = takeoff.gearDeploy;
      ctx.save();
      ctx.strokeStyle = "#262b24";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(8, 6);
      ctx.lineTo(10, 6 + 11 * gScale);
      ctx.moveTo(-21, 5);
      ctx.lineTo(-22, 5 + 6 * gScale);
      ctx.stroke();
      ctx.fillStyle = "#141714";
      ctx.beginPath();
      ctx.arc(10, 6 + 12 * gScale, 4.2 * gScale, 0, Math.PI * 2);
      ctx.arc(-22, 5 + 7 * gScale, 2.4 * gScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = liv.mid;
    ctx.strokeStyle = "#181d15";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-25, -2);
    ctx.lineTo(-29, -15);
    ctx.lineTo(-17, -15);
    ctx.lineTo(-12, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#b6342c";
    ctx.fillRect(-26, -13, 3, 9);
    ctx.fillStyle = "#f2ebd9";
    ctx.fillRect(-23, -13, 3, 9);
    ctx.fillStyle = "#254b7c";
    ctx.fillRect(-20, -13, 3, 9);

    const bodyGrad = ctx.createLinearGradient(0, -12, 0, 12);
    bodyGrad.addColorStop(0, liv.top);
    bodyGrad.addColorStop(0.55, liv.mid);
    bodyGrad.addColorStop(0.6, liv.belly);
    bodyGrad.addColorStop(1, liv.mid);

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.quadraticCurveTo(-18, -8, 4, -9);
    ctx.lineTo(22, -6);
    ctx.quadraticCurveTo(28, 0, 22, 7);
    ctx.lineTo(2, 9);
    ctx.quadraticCurveTo(-16, 8, -26, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ede6d3";
    ctx.fillRect(-13, -5, 3, 11);
    ctx.fillStyle = "#1d201c";
    ctx.fillRect(-10, -5, 3, 11);
    ctx.fillStyle = "#ede6d3";
    ctx.fillRect(-7, -5, 3, 11);

    // Side copper exhaust manifold stubs
    ctx.fillStyle = "#9c5934";
    for (let e = 0; e < 4; e++) {
      ctx.fillRect(8 + e * 3.2, -3.5, 2.2, 2.5);
    }

    ctx.fillStyle = "#7bc4db";
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.quadraticCurveTo(2, -17, 11, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = liv.wing;
    ctx.strokeStyle = "#181d15";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.lineTo(14, 1);
    ctx.lineTo(9, 10);
    ctx.lineTo(-7, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Yellow combat leading edge & 20mm wing cannon barrel
    ctx.fillStyle = "#e0b63e";
    ctx.fillRect(9, 1.5, 4, 7.5);
    ctx.fillStyle = "#1c201d";
    ctx.fillRect(12, 3.2, 11, 2.4);

    ctx.fillStyle = "#254b7c";
    ctx.beginPath();
    ctx.arc(3, 4.5, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2ebd9";
    ctx.beginPath();
    ctx.arc(3, 4.5, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b6342c";
    ctx.beginPath();
    ctx.arc(3, 4.5, 1.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = liv.spinner;
    ctx.beginPath();
    ctx.moveTo(21, -6);
    ctx.quadraticCurveTo(31, 0, 21, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = liv.spinnerTip;
    ctx.beginPath();
    ctx.moveTo(25, -3.5);
    ctx.quadraticCurveTo(31, 0, 25, 4);
    ctx.closePath();
    ctx.fill();

    const bladeLen = 18 * Math.sin(plane.propPhase);
    ctx.strokeStyle = "#191c18";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(29, -bladeLen);
    ctx.lineTo(29, bladeLen);
    ctx.stroke();
    ctx.fillStyle = "#f0c654";
    ctx.fillRect(27.5, -bladeLen - 2, 3, 3);
    ctx.fillRect(27.5, bladeLen - 1, 3, 3);

    ctx.strokeStyle = "rgba(235, 240, 230, 0.32)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(29, 0, 2.2, 18, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function drawBossAircraft(en) {
    const spec = en.spec || BOSS_SPECS[0];
    const span = spec.wingSpan || 90;
    const isStage1Fortress = spec === BOSS_SPECS[0];

    ctx.save();
    ctx.translate(en.x, en.y);

    if (isStage1Fortress) {
      const olive = en.hitFlash > 0 ? "#ffffff" : "#4d5a38";
      const khaki = en.hitFlash > 0 ? "#f2f2f2" : "#837954";
      const darkOlive = en.hitFlash > 0 ? "#e6e6e6" : "#333c29";
      const yellow = en.hitFlash > 0 ? "#ffffff" : "#f0be32";

      // Massive swept-tapered wings with khaki camo bands & bright yellow wingtips
      ctx.strokeStyle = "#161a12";
      ctx.lineWidth = 2;
      [-1, 1].forEach((side) => {
        ctx.fillStyle = olive;
        ctx.beginPath();
        ctx.moveTo(-24, side * 12);
        ctx.lineTo(-14, side * (span - 14));
        ctx.lineTo(8, side * (span - 14));
        ctx.lineTo(18, side * 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (en.hitFlash <= 0) {
          ctx.fillStyle = khaki;
          ctx.fillRect(-16, side * 34, 24, side * 22);
          ctx.fillStyle = "#a33930";
          ctx.fillRect(-10, side * (span - 28), 10, side * 10);
        }

        // Bright golden-yellow wingtip
        ctx.fillStyle = yellow;
        ctx.beginPath();
        ctx.moveTo(-14, side * (span - 14));
        ctx.lineTo(-11, side * span);
        ctx.lineTo(6, side * span);
        ctx.lineTo(8, side * (span - 14));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner engine (dark cowl) + Outer engine (bright yellow cowl)
        [
          { y: side * 32, outer: false },
          { y: side * 56, outer: true },
        ].forEach((eng) => {
          ctx.fillStyle = olive;
          ctx.fillRect(-26, eng.y - 5, 20, 10);
          ctx.fillStyle = eng.outer ? yellow : "#2a3026";
          ctx.fillRect(-32, eng.y - 5.5, 8, 11);
          const pb = 11 * Math.sin(elapsed * 42 + eng.y);
          ctx.strokeStyle = "#16181a";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(-34, eng.y - pb);
          ctx.lineTo(-34, eng.y + pb);
          ctx.stroke();
        });
      });

      // Iconic Triple Tail Fin Assembly (wide horizontal tail + twin endplates + tall central fin)
      ctx.fillStyle = olive;
      ctx.fillRect(52, -32, 16, 64);
      ctx.strokeRect(52, -32, 16, 64);
      [-32, 32].forEach((ty) => {
        ctx.fillStyle = olive;
        ctx.beginPath();
        ctx.ellipse(60, ty, 9, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = olive;
      ctx.beginPath();
      ctx.moveTo(40, -6);
      ctx.quadraticCurveTo(56, -12, 64, -34);
      ctx.quadraticCurveTo(72, -38, 74, -22);
      ctx.lineTo(74, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (en.hitFlash <= 0) {
        ctx.fillStyle = "#a33930";
        ctx.fillRect(61, -26, 7, 8);
      }

      // Giant Olive/Khaki Fortress Fuselage
      const fg = ctx.createLinearGradient(0, -18, 0, 18);
      fg.addColorStop(0, olive);
      fg.addColorStop(0.55, khaki);
      fg.addColorStop(1, darkOlive);
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(74, 0);
      ctx.quadraticCurveTo(46, -17, -46, -16);
      ctx.lineTo(-62, -10);
      ctx.lineTo(-62, 10);
      ctx.lineTo(-46, 16);
      ctx.quadraticCurveTo(46, 17, 74, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Faceted B-17 Spiderweb Glass Nose Dome + Twin Chin Guns + Stepped Cockpit + Dorsal Turret
      ctx.fillStyle = "#4d7488";
      ctx.beginPath();
      ctx.ellipse(-62, 0, 14, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d0dad8";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-76, 0);
      ctx.lineTo(-54, 0);
      ctx.moveTo(-66, -10);
      ctx.lineTo(-66, 10);
      ctx.stroke();

      ctx.fillStyle = "#6c9eb5";
      ctx.fillRect(-50, -14, 16, 8);
      ctx.fillStyle = "#646b60";
      ctx.beginPath();
      ctx.arc(-28, -14, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Blue Core Shield Ring (matching uploaded image) or Exposed Red/Gold Target
      ctx.strokeStyle = en.coreExposed ? (Math.sin(elapsed * 14) > 0 ? "#ff4b3a" : "#ffd65c") : "#5cc4ff";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(-8, 0, 21 + Math.sin(elapsed * 5) * 2, 0, Math.PI * 2);
      ctx.stroke();

      // Weak Points: Twin Giant Red-Ringed Underwing Pods & Central Turret with Red Crosshair Reticles
      for (let w = 0; w < en.weakPoints.length; w++) {
        const wp = en.weakPoints[w];
        const wx = wp.offsetX;
        const wy = wp.offsetY;
        if (w !== 1) {
          // Giant grey-olive underwing pod with crimson hazard band
          ctx.fillStyle = wp.destroyed ? "#24211f" : wp.hitFlash > 0 ? "#ffffff" : "#788074";
          ctx.strokeStyle = "#161a14";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(wx, wy, 19, 10.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (!wp.destroyed && wp.hitFlash <= 0) {
            ctx.fillStyle = "#c93f32";
            ctx.fillRect(wx - 11, wy - 9.5, 4, 19);
          }
        }
        if (!wp.destroyed) {
          const r = 19 + Math.sin(elapsed * 6.5 + w) * 2.5;
          ctx.strokeStyle = wp.hitFlash > 0 ? "#ffffff" : "#ff4b42";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(wx, wy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(wx, wy - r - 6);
          ctx.lineTo(wx, wy - r + 4);
          ctx.moveTo(wx, wy + r - 4);
          ctx.lineTo(wx, wy + r + 6);
          ctx.moveTo(wx - r - 6, wy);
          ctx.lineTo(wx - r + 4, wy);
          ctx.moveTo(wx + r - 4, wy);
          ctx.lineTo(wx + r + 6, wy);
          ctx.stroke();

          const pct = Math.max(0, wp.hp / wp.maxHp);
          ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
          ctx.fillRect(wx - 18, wy - 31, 36, 5);
          ctx.fillStyle = "#ffd65c";
          ctx.fillRect(wx - 17, wy - 30, 34 * pct, 3);
        }
      }

      ctx.restore();
      drawBossTacticalHud(en);
      return;
    }

    const bossIdx = Math.max(1, BOSS_SPECS.indexOf(spec));
    const isHe177 = bossIdx === 1;
    const isJu290 = bossIdx === 2;
    const isJu390 = bossIdx === 3;
    const isMe264 = bossIdx === 4;

    const topCol = en.hitFlash > 0 ? "#ffffff" : spec.top;
    const botCol = en.hitFlash > 0 ? "#ebebeb" : spec.bot;
    const spinnerCol = en.hitFlash > 0 ? "#ffffff" : isHe177 ? "#ff6647" : isMe264 ? "#ff5a36" : isJu390 ? "#9ab5c9" : "#2d2a25";

    // Swept giant upper & lower wings (Stage 2-5 bespoke 2.5D fallback)
    ctx.strokeStyle = "#121416";
    ctx.lineWidth = 2.0;
    [-1, 1].forEach((side) => {
      ctx.fillStyle = topCol;
      ctx.beginPath();
      ctx.moveTo(-24, side * 12);
      ctx.lineTo(-14, side * span);
      ctx.lineTo(10, side * span);
      ctx.lineTo(20, side * 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Stage-specific wing mottling & markings
      if (en.hitFlash <= 0) {
        ctx.fillStyle = botCol;
        ctx.globalAlpha = isJu390 ? 0.35 : 0.48;
        ctx.fillRect(-14, side * 34, 20, side * 24);
        ctx.globalAlpha = 1;

        // Wing insignia (Night roundel for He 177, Balkenkreuz for Ju 290/390/Me 264)
        const wy = side * (span * 0.68);
        if (isHe177) {
          ctx.fillStyle = "#22344d";
          ctx.beginPath();
          ctx.arc(-2, wy, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#8a2b2b";
          ctx.beginPath();
          ctx.arc(-2, wy, 3.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#f2efe4";
          ctx.fillRect(-8, wy - 2.2, 12, 4.4);
          ctx.fillRect(-4.2, wy - 6, 4.4, 12);
          ctx.fillStyle = "#181a1c";
          ctx.fillRect(-7, wy - 1.3, 10, 2.6);
          ctx.fillRect(-3.3, wy - 5, 2.6, 10);
        }
      }

      // Engines: 2 massive coupled pods for He 177, 4 radial engines for Ju 290/390/Me 264
      const engYs = isHe177 ? [side * 42] : [side * 30, side * 56];
      for (const ey of engYs) {
        const ew = isHe177 ? 24 : 18;
        const eh = isHe177 ? 13 : 9.5;
        ctx.fillStyle = botCol;
        ctx.fillRect(-26, ey - eh * 0.5, ew, eh);
        ctx.strokeRect(-26, ey - eh * 0.5, ew, eh);
        ctx.fillStyle = spinnerCol;
        ctx.beginPath();
        ctx.ellipse(-28, ey, 5.2, eh * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        const pb = (isHe177 ? 14 : 11) * Math.sin(elapsed * 42 + ey);
        ctx.strokeStyle = "#16181a";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-33, ey - pb);
        ctx.lineTo(-33, ey + pb);
        ctx.stroke();
      }
    });

    // Tail Assembly: Single tall swept fin for He 177, Twin H-tail for Ju 290/390/Me 264
    ctx.fillStyle = topCol;
    ctx.strokeStyle = "#121416";
    ctx.lineWidth = 1.9;
    ctx.fillRect(50, -30, 15, 60);
    ctx.strokeRect(50, -30, 15, 60);
    if (isHe177) {
      ctx.beginPath();
      ctx.moveTo(42, -5);
      ctx.quadraticCurveTo(58, -12, 65, -34);
      ctx.quadraticCurveTo(73, -36, 74, -20);
      ctx.lineTo(74, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      [-30, 30].forEach((ty) => {
        ctx.fillStyle = topCol;
        ctx.beginPath();
        ctx.ellipse(58, ty, 10, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }

    // Giant Armored Fuselage
    const fuseGrad = ctx.createLinearGradient(0, -20, 0, 20);
    fuseGrad.addColorStop(0, topCol);
    fuseGrad.addColorStop(0.55, isJu390 && en.hitFlash <= 0 ? "#c8d6e2" : topCol);
    fuseGrad.addColorStop(1, botCol);
    ctx.fillStyle = fuseGrad;
    ctx.beginPath();
    ctx.moveTo(74, 0);
    ctx.quadraticCurveTo(46, -18, -46, -16);
    ctx.lineTo(-64, -10);
    ctx.quadraticCurveTo(-76, 0, -64, 10);
    ctx.lineTo(-46, 16);
    ctx.quadraticCurveTo(46, 18, 74, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nose Greenhouse & Cockpit
    ctx.fillStyle = isMe264 ? "#446273" : isJu390 ? "#7bb8d9" : "#4d7488";
    ctx.beginPath();
    ctx.ellipse(-62, 0, 13, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#cfd8dc";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-74, 0);
    ctx.lineTo(-54, 0);
    ctx.moveTo(-64, -9);
    ctx.lineTo(-64, 9);
    ctx.stroke();

    if (isJu290 || isJu390) {
      ctx.fillStyle = "#6c9eb5";
      ctx.fillRect(-48, -14, 15, 7);
    }

    // Blue Core Shield Ring or Exposed Core Alert
    ctx.strokeStyle = en.coreExposed ? (Math.sin(elapsed * 14) > 0 ? "#ff4b3a" : "#ffd65c") : spec.accent || "#5cc4ff";
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.arc(-8, 0, 21 + Math.sin(elapsed * 5) * 2, 0, Math.PI * 2);
    ctx.stroke();

    // Weak Points with 4-tick Red Tactical Crosshair Reticles
    for (let w = 0; w < en.weakPoints.length; w++) {
      const wp = en.weakPoints[w];
      const wx = wp.offsetX;
      const wy = wp.offsetY;
      if (wp.destroyed) {
        ctx.fillStyle = "#1b1918";
        ctx.beginPath();
        ctx.arc(wx, wy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5c3b28";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = wp.hitFlash > 0 ? "#ffffff" : botCol;
        ctx.strokeStyle = "#121416";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(wx, wy, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const r = 19 + Math.sin(elapsed * 6.5 + w) * 2.5;
        ctx.strokeStyle = wp.hitFlash > 0 ? "#ffffff" : "#ff4b42";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(wx, wy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(wx, wy - r - 6);
        ctx.lineTo(wx, wy - r + 4);
        ctx.moveTo(wx, wy + r - 4);
        ctx.lineTo(wx, wy + r + 6);
        ctx.moveTo(wx - r - 6, wy);
        ctx.lineTo(wx - r + 4, wy);
        ctx.moveTo(wx + r - 4, wy);
        ctx.lineTo(wx + r + 6, wy);
        ctx.stroke();

        const pct = Math.max(0, wp.hp / wp.maxHp);
        drawMiniHpBar25D(wx, wy - 30, 36, 5, pct, "#fff0a0", "#d49120");
      }
    }

    ctx.restore();

    // Top-center Tactical Boss HUD Bar
    drawBossTacticalHud(en);
  }

  function drawBossTacticalHud(en) {
    const remaining = en.weakPoints.filter((p) => !p.destroyed).length;
    const plateW = 396;
    const plateH = 54;
    const plateX = W * 0.5 - plateW * 0.5;
    const plateY = 66;
    const barW = 344;
    const barX = W * 0.5 - barW * 0.5;
    const barY = plateY + 23;
    const exposed = Boolean(en.coreExposed);

    ctx.save();
    drawRivetedPlate25D(plateX, plateY, plateW, plateH, exposed ? "#d94d3b" : "#96824e", exposed);

    // Header Row: Crimson danger icon + Boss Name + 3 Weak-Point Status Pips
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = exposed ? "#ff8b78" : "#f2c652";
    ctx.font = "900 11px 'Segoe UI', sans-serif";
    ctx.fillText(`☠ CHEFE: ${en.name.toUpperCase()}`, plateX + 18, plateY + 13);

    // 3 Illuminated Weak-Point Indicator Pips on top-right
    for (let p = 0; p < en.weakPoints.length; p++) {
      const wp = en.weakPoints[p];
      const px = plateX + plateW - 50 + p * 14;
      const py = plateY + 13;
      ctx.fillStyle = "#161a14";
      ctx.strokeStyle = "#6c6d5e";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (!wp.destroyed) {
        const pulse = 0.72 + 0.28 * Math.sin(elapsed * 8 + p * 1.4);
        ctx.fillStyle = `rgba(255, 78, 62, ${pulse})`;
        ctx.beginPath();
        ctx.arc(px, py, 3.0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "#5c6055";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px - 2.2, py - 2.2);
        ctx.lineTo(px + 2.2, py + 2.2);
        ctx.moveTo(px + 2.2, py - 2.2);
        ctx.lineTo(px - 2.2, py + 2.2);
        ctx.stroke();
      }
    }

    // Calibrated 2.5D Metallic Hull HP Gauge
    const hullPct = Math.max(0, en.hp / en.maxHp);
    const barTop = exposed ? "#ff9e8f" : "#9be0ff";
    const barBot = exposed ? "#b8241c" : "#2476b5";
    drawMiniHpBar25D(W * 0.5, barY, barW, 10, hullPct, barTop, barBot);

    // Animated specular sweep across active Boss HP bar
    const fillW = barW * hullPct;
    if (fillW > 18) {
      const sheenX = barX + ((elapsed * 140) % (fillW + 40)) - 20;
      ctx.save();
      ctx.beginPath();
      ctx.rect(barX, barY, fillW, 10);
      ctx.clip();
      const sg = ctx.createLinearGradient(sheenX - 16, barY, sheenX + 16, barY);
      sg.addColorStop(0, "rgba(255,255,255,0)");
      sg.addColorStop(0.5, "rgba(255,255,255,0.42)");
      sg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(sheenX - 16, barY, 32, 10);
      ctx.restore();
    }

    // Tactical directive footer
    ctx.textAlign = "center";
    ctx.fillStyle = exposed ? "#a6f598" : "#ebdba9";
    ctx.font = "800 9.5px 'Segoe UI', sans-serif";
    ctx.fillText(
      exposed
        ? "BLINDAGEM QUEBRADA! DESTRUA O NÚCLEO DA FUSELAGEM!"
        : `PLANO DE ATAQUE: DESTRUA OS ALVOS (${remaining} RESTANTES)`,
      W * 0.5,
      plateY + 43
    );
    ctx.restore();
  }

  function drawDetailedPlayerRocket2D(b) {
    ctx.save();

    // 1. Billowing Tapered 2D Missile Smoke Ribbon + Fuel Burn Core Streak
    if (b.trail && b.trail.length > 1) {
      for (let t = 0; t < b.trail.length; t++) {
        const pt = b.trail[t];
        const ratio = Math.max(0, 1 - pt.age / 0.52);
        const radius = pt.ignited ? 3.5 + (1 - ratio) * 11.5 : 2.2 + (1 - ratio) * 5.0;
        const alpha = ratio * (pt.ignited ? 0.55 : 0.28);
        const sg = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, radius);
        if (pt.ignited && pt.age < 0.11) {
          sg.addColorStop(0, `rgba(255, 224, 138, ${alpha * 1.3})`);
          sg.addColorStop(0.5, `rgba(255, 130, 46, ${alpha * 0.85})`);
          sg.addColorStop(1, "rgba(215, 212, 204, 0)");
        } else {
          sg.addColorStop(0, `rgba(238, 236, 228, ${alpha})`);
          sg.addColorStop(0.55, `rgba(176, 178, 172, ${alpha * 0.65})`);
          sg.addColorStop(1, "rgba(130, 134, 128, 0)");
        }
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Booster Ignition Flash Shockwave right where the rocket engine lit!
    if (b.ignitionFlash > 0) {
      const fRatio = b.ignitionFlash / 0.24;
      const r = 10 + (1 - fRatio) * 28;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const ig = ctx.createRadialGradient(b.igniteX, b.igniteY, 1, b.igniteX, b.igniteY, r);
      ig.addColorStop(0, `rgba(255, 252, 230, ${fRatio * 0.95})`);
      ig.addColorStop(0.45, `rgba(255, 152, 46, ${fRatio * 0.72})`);
      ig.addColorStop(1, "rgba(255, 80, 24, 0)");
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.arc(b.igniteX, b.igniteY, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const ang = b.visualAngle !== undefined ? b.visualAngle : Math.atan2(b.vy || 0, Math.max(1, b.vx || 1));
    ctx.translate(b.x, b.y);
    ctx.rotate(ang);

    // 3. Propulsion Fuel Burn Plume (Pilot Spark during underwing lag -> Supersonic Mach-Diamond Jet after ignition!)
    if (b.ignited) {
      const thrustNorm = Math.min(1, Math.max(0.25, b.vx / 1150));
      const flicker = 0.86 + Math.sin(elapsed * 68 + b.life * 20) * 0.18;
      const flameLen = (24 + thrustNorm * 24) * flicker;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Wide ambient propulsion bloom halo
      const haloR = 18 + thrustNorm * 14;
      const hg = ctx.createRadialGradient(-16, 0, 2, -16, 0, haloR);
      hg.addColorStop(0, "rgba(255, 248, 214, 0.95)");
      hg.addColorStop(0.42, "rgba(255, 148, 42, 0.65)");
      hg.addColorStop(1, "rgba(255, 72, 20, 0)");
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(-16, 0, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Outer crimson-orange supersonic exhaust cone
      const og = ctx.createLinearGradient(-13, 0, -13 - flameLen, 0);
      og.addColorStop(0, "rgba(255, 184, 62, 0.95)");
      og.addColorStop(0.45, "rgba(255, 92, 32, 0.85)");
      og.addColorStop(1, "rgba(220, 38, 18, 0)");
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.moveTo(-13, -4.8);
      ctx.quadraticCurveTo(-13 - flameLen * 0.45, -3.4, -13 - flameLen, 0);
      ctx.quadraticCurveTo(-13 - flameLen * 0.45, 3.4, -13, 4.8);
      ctx.closePath();
      ctx.fill();

      // Inner blinding white-gold fuel combustion core
      const innerLen = flameLen * 0.64;
      ctx.fillStyle = "rgba(255, 250, 224, 0.96)";
      ctx.beginPath();
      ctx.moveTo(-13, -2.5);
      ctx.lineTo(-13 - innerLen, 0);
      ctx.lineTo(-13, 2.5);
      ctx.closePath();
      ctx.fill();

      // 3 Crisp Supersonic Mach Shock Diamonds inside the jet!
      ctx.fillStyle = "rgba(218, 246, 255, 0.9)";
      for (let d = 0; d < 3; d++) {
        const dx = -17 - d * (flameLen * 0.22);
        const ds = (2.6 - d * 0.55) * flicker;
        ctx.beginPath();
        ctx.moveTo(dx + ds * 1.4, 0);
        ctx.lineTo(dx, -ds);
        ctx.lineTo(dx - ds * 1.4, 0);
        ctx.lineTo(dx, ds);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else {
      // Pre-ignition underwing pilot spark
      const sp = 4 + Math.sin(elapsed * 80) * 2;
      ctx.fillStyle = "rgba(255, 212, 92, 0.85)";
      ctx.beginPath();
      ctx.arc(-14, 0, sp, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-14, 0, sp * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. High-Craft 2D Air-to-Air Missile Silhouette
    // Swept dark-steel rear stabilizer fins
    ctx.fillStyle = "#3a4046";
    ctx.strokeStyle = "#121517";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-7, -3.5);
    ctx.lineTo(-14, -8.5);
    ctx.lineTo(-11, -3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-7, 3.5);
    ctx.lineTo(-14, 8.5);
    ctx.lineTo(-11, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Exhaust nozzle bell
    ctx.fillStyle = "#262a2e";
    ctx.fillRect(-14.5, -2.8, 3.5, 5.6);

    // Cylindrical metallic fuselage with 2.5D top highlight & bottom shading
    const bodyGrad = ctx.createLinearGradient(0, -4, 0, 4);
    bodyGrad.addColorStop(0, "#f2eee2");
    bodyGrad.addColorStop(0.35, "#d8d4c5");
    bodyGrad.addColorStop(0.75, "#8b8f84");
    bodyGrad.addColorStop(1, "#4e534b");
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(-11, -3.8, 21, 7.6);
    ctx.strokeRect(-11, -3.8, 21, 7.6);

    // Tactical gold & crimson identification bands + mid-body guidance strake
    ctx.fillStyle = "#e8b43c";
    ctx.fillRect(-4, -3.6, 2.6, 7.2);
    ctx.fillStyle = "#c9342b";
    ctx.fillRect(4.5, -3.6, 3.2, 7.2);
    ctx.fillStyle = "#2d3238";
    ctx.fillRect(-11.5, -0.8, 8.5, 1.6);

    // Pointed glossy crimson-red warhead cone + bright specular glint
    const noseGrad = ctx.createLinearGradient(10, -4, 18, 4);
    noseGrad.addColorStop(0, "#ff6854");
    noseGrad.addColorStop(0.5, "#cc2c22");
    noseGrad.addColorStop(1, "#7d140e");
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(10, -3.9);
    ctx.quadraticCurveTo(16, -2.6, 21, 0);
    ctx.quadraticCurveTo(16, 2.6, 10, 3.9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp metallic top highlight along fuselage & nose
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-9, -2.1);
    ctx.lineTo(15, -1.6);
    ctx.stroke();

    ctx.restore();
  }

  function drawStyledPlayerBullet2D(b) {
    if (b.isRocket) {
      drawDetailedPlayerRocket2D(b);
      return;
    }
    const ang = Math.atan2(b.vy || 0, b.vx || 1);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(ang);

    if (b.style === "cannon") {
      // Blue aura + tapered wake + metallic shell + orbiting energy rings
      const g = ctx.createRadialGradient(2, 0, 2, 2, 0, 16);
      g.addColorStop(0, "rgba(180, 224, 255, 0.85)");
      g.addColorStop(0.5, "rgba(92, 162, 255, 0.35)");
      g.addColorStop(1, "rgba(92, 162, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(2, 0, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(95, 160, 255, 0.72)";
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(-2, -4.5);
      ctx.lineTo(-2, 4.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#26446e";
      ctx.fillRect(-7, -3.8, 16, 7.6);
      ctx.beginPath();
      ctx.moveTo(9, -3.8);
      ctx.lineTo(16, 0);
      ctx.lineTo(9, 3.8);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#8cc2ff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(2, 0, 3, 7, Math.sin(elapsed * 14) * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#f2f8ff";
      ctx.fillRect(-3, -1.7, 13, 3.4);
    } else if (b.style === "spread") {
      // Incendiary dart with fiery wake
      ctx.fillStyle = "rgba(255, 120, 44, 0.78)";
      ctx.beginPath();
      ctx.moveTo(-19, 0);
      ctx.lineTo(0, -3.6);
      ctx.lineTo(0, 3.6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#6e2912";
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(1, -5);
      ctx.lineTo(-4, 0);
      ctx.lineTo(1, 5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#fff8db";
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(1, -2.2);
      ctx.lineTo(-2, 0);
      ctx.lineTo(1, 2.2);
      ctx.closePath();
      ctx.fill();
    } else if (b.style === "rapid") {
      // Hyper-velocity cyan needle
      ctx.fillStyle = "rgba(71, 250, 224, 0.72)";
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(4, -2.2);
      ctx.lineTo(4, 2.2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1b5961";
      ctx.fillRect(1, -2.2, 11, 4.4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-2, -1.1, 13, 2.2);
    } else {
      // .50 CAL golden brass tracer
      ctx.fillStyle = "rgba(255, 208, 84, 0.76)";
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(2, -2.6);
      ctx.lineTo(2, 2.6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#d89b3c";
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(4, -2.6);
      ctx.lineTo(-2, -2.4);
      ctx.lineTo(-2, 2.4);
      ctx.lineTo(4, 2.6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-1, -1.2, 9, 2.4);
    }
    ctx.restore();
  }

  function drawZeroEnemy2D(x, y, phase, hitFlash, scale = 1.0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const greenTop = hitFlash ? "#ffffff" : "#1b3c2f";
    const greenDark = hitFlash ? "#eeeeee" : "#12261e";
    const bellyGrey = hitFlash ? "#f5f5f5" : "#8f9e99";
    const cowlBlack = hitFlash ? "#ffffff" : "#111519";

    // Far/upper wing (visible in 2.5D bank)
    ctx.fillStyle = greenTop;
    ctx.strokeStyle = "#0b1612";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(-6, -21);
    ctx.quadraticCurveTo(-1, -24, 4, -20);
    ctx.lineTo(5, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Far wing yellow IFF leading edge + Hinomaru
    if (!hitFlash) {
      ctx.fillStyle = "#f2b22e";
      ctx.fillRect(-10.5, -14, 2.5, 9);
      ctx.fillStyle = "#f2f5f5";
      ctx.beginPath();
      ctx.ellipse(-1.5, -16, 4.6, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c81f25";
      ctx.beginPath();
      ctx.ellipse(-1.5, -16, 3.4, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rounded vertical tail fin with twin royal-blue stripes & "X-133"
    ctx.fillStyle = greenDark;
    ctx.beginPath();
    ctx.moveTo(15, -2);
    ctx.lineTo(18, -12);
    ctx.quadraticCurveTo(22, -16.5, 26, -13);
    ctx.lineTo(27.5, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = "#1952a6";
      ctx.fillRect(16.8, -5.8, 9.8, 1.5);
      ctx.fillRect(16.2, -3.5, 10.6, 1.5);
      ctx.fillStyle = "#eca92d";
      ctx.font = "900 5.2px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("X-133", 21.8, -8.2);
    }

    // Two-tone fuselage (glossy IJN dark green upper + pale ash-grey belly)
    const fuseGrad = ctx.createLinearGradient(0, -8, 0, 8);
    fuseGrad.addColorStop(0, greenTop);
    fuseGrad.addColorStop(0.58, greenDark);
    fuseGrad.addColorStop(0.62, bellyGrey);
    fuseGrad.addColorStop(1, bellyGrey);
    ctx.fillStyle = fuseGrad;
    ctx.beginPath();
    ctx.moveTo(27, 1);
    ctx.quadraticCurveTo(16, -6.5, -15, -7.2);
    ctx.lineTo(-15, 7.2);
    ctx.quadraticCurveTo(14, 6.5, 27, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fuselage Hinomaru (crimson red + crisp white ring)
    if (!hitFlash) {
      ctx.fillStyle = "#f2f5f5";
      ctx.beginPath();
      ctx.arc(3, 0.2, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c81f25";
      ctx.beginPath();
      ctx.arc(3, 0.2, 4.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Blunt glossy jet-black radial engine cowling + silver spinner
    ctx.fillStyle = cowlBlack;
    ctx.beginPath();
    ctx.roundRect(-24.5, -7.4, 10.2, 14.8, 3.2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hitFlash ? "#ffffff" : "#d8dfe5";
    ctx.beginPath();
    ctx.moveTo(-24.5, -3);
    ctx.lineTo(-29.5, 0);
    ctx.lineTo(-24.5, 3);
    ctx.closePath();
    ctx.fill();

    // Multi-frame greenhouse canopy + antenna mast
    ctx.fillStyle = hitFlash ? "#ffffff" : "#9bd4e6";
    ctx.beginPath();
    ctx.moveTo(-10, -6.4);
    ctx.quadraticCurveTo(-3, -13.5, 5, -6.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!hitFlash) {
      ctx.strokeStyle = "#162d24";
      ctx.lineWidth = 1.1;
      [-6.5, -2.8, 1].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(rx, -6.5);
        ctx.lineTo(rx, -10.5);
        ctx.stroke();
      });
      ctx.strokeStyle = "#16191c";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(5.5, -6.2);
      ctx.lineTo(4.0, -13.5);
      ctx.stroke();
    }

    // Near/lower wing with yellow IFF leading edge, red wing-walk box & Hinomaru
    ctx.fillStyle = greenTop;
    ctx.strokeStyle = "#0b1612";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-11, 2.5);
    ctx.lineTo(-7, 20.5);
    ctx.quadraticCurveTo(-1, 23.5, 4, 19.5);
    ctx.lineTo(6, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = "#f2b22e";
      ctx.fillRect(-11.2, 5.5, 2.6, 10);
      ctx.strokeStyle = "#c82628";
      ctx.lineWidth = 1.0;
      ctx.strokeRect(-6.5, 4.2, 8.5, 6.2);
      ctx.fillStyle = "#f2f5f5";
      ctx.beginPath();
      ctx.ellipse(-1.5, 16, 4.8, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c81f25";
      ctx.beginPath();
      ctx.ellipse(-1.5, 16, 3.5, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Spinning 3-blade propeller + blur
    const blade = 15 * Math.sin(elapsed * 48 + (phase || 0));
    ctx.strokeStyle = "rgba(242, 184, 54, 0.35)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-26.5, 0, 2.2, 15.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#16191c";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-26.5, -blade);
    ctx.lineTo(-26.5, blade);
    ctx.stroke();

    ctx.restore();
  }

  function drawBf109Enemy2D(x, y, phase, hitFlash, scale = 1.0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const olive = hitFlash ? "#ffffff" : "#364036";
    const sage = hitFlash ? "#f2f2f2" : "#909782";
    const belly = hitFlash ? "#f5f5f5" : "#92a6ae";
    const yellow = hitFlash ? "#ffffff" : "#f5b618";

    const drawCross2D = (cx, cy, s) => {
      const a = s * 0.44;
      const p = s * 0.16;
      ctx.fillStyle = "#f2f4f2";
      ctx.fillRect(cx - s, cy - a * 0.5 - p, s * 2, a + p * 2);
      ctx.fillRect(cx - a * 0.5 - p, cy - s, a + p * 2, s * 2);
      ctx.fillStyle = "#141618";
      ctx.fillRect(cx - s * 0.92, cy - a * 0.5, s * 1.84, a);
      ctx.fillRect(cx - a * 0.5, cy - s * 0.92, a, s * 1.84);
    };

    // Far/upper straight-tapered wing with squared-off yellow tip + Balkenkreuz
    ctx.fillStyle = olive;
    ctx.strokeStyle = "#141814";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-10, -3);
    ctx.lineTo(-6, -22);
    ctx.lineTo(1, -22);
    ctx.lineTo(4, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = sage;
      ctx.beginPath();
      ctx.moveTo(-8, -11);
      ctx.lineTo(-6.5, -18);
      ctx.lineTo(1.5, -18);
      ctx.lineTo(2.5, -11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = yellow;
      ctx.beginPath();
      ctx.moveTo(-6.5, -18);
      ctx.lineTo(-6, -22);
      ctx.lineTo(1, -22);
      ctx.lineTo(1.5, -18);
      ctx.closePath();
      ctx.fill();

      drawCross2D(-2.5, -14.5, 3.4);
    }

    // Tailwheel
    ctx.fillStyle = "#181c1e";
    ctx.beginPath();
    ctx.arc(22, 4.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Vertical tail fin (olive-sage front + bright yellow rudder)
    ctx.fillStyle = sage;
    ctx.beginPath();
    ctx.moveTo(15, -2);
    ctx.lineTo(18.5, -12.5);
    ctx.quadraticCurveTo(22.5, -15.8, 26.2, -12.5);
    ctx.lineTo(27.2, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = yellow;
      ctx.beginPath();
      ctx.moveTo(22.2, -14.2);
      ctx.quadraticCurveTo(25.8, -13.8, 26.8, -8);
      ctx.lineTo(27.2, -1);
      ctx.lineTo(22.2, -1);
      ctx.closePath();
      ctx.fill();
      drawCross2D(19.5, -8.5, 2.2);
    }

    // Fuselage (splinter camo rear + vibrant yellow nose + chin radiator)
    const fuseGrad = ctx.createLinearGradient(0, -7, 0, 7);
    fuseGrad.addColorStop(0, olive);
    fuseGrad.addColorStop(0.55, sage);
    fuseGrad.addColorStop(0.65, belly);
    fuseGrad.addColorStop(1, belly);
    ctx.fillStyle = fuseGrad;
    ctx.beginPath();
    ctx.moveTo(27, 0.5);
    ctx.lineTo(10, -5.5);
    ctx.lineTo(-21, -6.2);
    ctx.lineTo(-21, 5.2);
    ctx.lineTo(-10, 7.6);
    ctx.lineTo(12, 5.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      // Vibrant yellow nose cowling + boxy chin radiator
      ctx.fillStyle = yellow;
      ctx.beginPath();
      ctx.moveTo(-6, -6.0);
      ctx.lineTo(-21, -6.2);
      ctx.lineTo(-21, 5.2);
      ctx.lineTo(-10, 7.6);
      ctx.lineTo(-6, 5.8);
      ctx.closePath();
      ctx.fill();

      // White "14" + Balkenkreuz + small X badge
      ctx.fillStyle = "#e0e4de";
      ctx.font = "900 7px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("14", 2.5, 2.6);
      drawCross2D(10.5, 0.2, 4.0);
      ctx.fillStyle = "#161a1c";
      ctx.beginPath();
      ctx.arc(16.8, 0.4, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dark conical spinner + propeller blur
    ctx.fillStyle = hitFlash ? "#ffffff" : "#15191b";
    ctx.beginPath();
    ctx.moveTo(-21, -4.0);
    ctx.lineTo(-28.5, 0);
    ctx.lineTo(-21, 4.0);
    ctx.closePath();
    ctx.fill();

    // Angular boxy Bf 109E canopy + L-antenna mast
    ctx.fillStyle = hitFlash ? "#ffffff" : "#9bd0de";
    ctx.beginPath();
    ctx.moveTo(-8, -5.8);
    ctx.lineTo(-5, -10.8);
    ctx.lineTo(4.5, -10.8);
    ctx.lineTo(7, -5.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.strokeStyle = "#161a1c";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(8.5, -5.6);
      ctx.lineTo(7.2, -13);
      ctx.lineTo(9.2, -13);
      ctx.stroke();
    }

    // Near/lower straight-tapered wing with squared-off yellow tip + Balkenkreuz
    ctx.fillStyle = olive;
    ctx.strokeStyle = "#141814";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-10, 2.5);
    ctx.lineTo(-6, 22);
    ctx.lineTo(1, 22);
    ctx.lineTo(4, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = sage;
      ctx.beginPath();
      ctx.moveTo(-8, 11);
      ctx.lineTo(-6.5, 18);
      ctx.lineTo(1.5, 18);
      ctx.lineTo(2.5, 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = yellow;
      ctx.beginPath();
      ctx.moveTo(-6.5, 18);
      ctx.lineTo(-6, 22);
      ctx.lineTo(1, 22);
      ctx.lineTo(1.5, 18);
      ctx.closePath();
      ctx.fill();

      drawCross2D(-2.5, 14.5, 3.5);
    }

    const blade = 14.5 * Math.sin(elapsed * 52 + (phase || 0));
    ctx.strokeStyle = "rgba(220, 228, 232, 0.25)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(-24, 0, 2.0, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#16191c";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-24, -blade);
    ctx.lineTo(-24, blade);
    ctx.stroke();

    ctx.restore();
  }

  function drawStukaEnemy2D(x, y, phase, hitFlash, scale = 1.0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const darkOlive = hitFlash ? "#ffffff" : "#354231";
    const lightOlive = hitFlash ? "#f2f2f2" : "#626e53";
    const belly = hitFlash ? "#f5f5f5" : "#8ea4ad";
    const yellow = hitFlash ? "#ffffff" : "#f4be34";

    const drawCross2D = (cx, cy, s) => {
      const a = s * 0.44;
      const p = s * 0.16;
      ctx.fillStyle = "#f2f4f2";
      ctx.fillRect(cx - s, cy - a * 0.5 - p, s * 2, a + p * 2);
      ctx.fillRect(cx - a * 0.5 - p, cy - s, a + p * 2, s * 2);
      ctx.fillStyle = "#141618";
      ctx.fillRect(cx - s * 0.92, cy - a * 0.5, s * 1.84, a);
      ctx.fillRect(cx - a * 0.5, cy - s * 0.92, a, s * 1.84);
    };

    // Far/upper inverted-gull wing + Balkenkreuz
    ctx.fillStyle = darkOlive;
    ctx.strokeStyle = "#121610";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-10, -3);
    ctx.lineTo(-6, -22);
    ctx.lineTo(2, -21);
    ctx.lineTo(4, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!hitFlash) {
      drawCross2D(-2, -15, 3.2);
    }

    // Squared-off tall Ju 87 vertical tail fin with diamond outline + tailwheel
    ctx.fillStyle = "#181c19";
    ctx.beginPath();
    ctx.arc(23, 4.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = darkOlive;
    ctx.beginPath();
    ctx.moveTo(15, -2);
    ctx.lineTo(19, -15);
    ctx.lineTo(26.5, -15);
    ctx.lineTo(27.5, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!hitFlash) {
      ctx.strokeStyle = "rgba(220, 226, 210, 0.72)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(22.5, -12.5);
      ctx.lineTo(25.2, -9.2);
      ctx.lineTo(22.5, -6);
      ctx.lineTo(19.8, -9.2);
      ctx.closePath();
      ctx.stroke();
    }

    // Centerline SC500 belly bomb
    ctx.fillStyle = "#1b1f1c";
    ctx.beginPath();
    ctx.ellipse(-2, 9.2, 7.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fuselage with splinter olive top, pale belly & deep blocky chin radiator
    const fg = ctx.createLinearGradient(0, -7, 0, 7);
    fg.addColorStop(0, darkOlive);
    fg.addColorStop(0.55, lightOlive);
    fg.addColorStop(0.65, belly);
    fg.addColorStop(1, belly);
    ctx.fillStyle = fg;
    ctx.strokeStyle = "#121610";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(27.5, 0.5);
    ctx.lineTo(10, -5.5);
    ctx.lineTo(-21, -6.5);
    ctx.lineTo(-21, 7.5);
    ctx.lineTo(-10, 8.8);
    ctx.lineTo(-7, 6.0);
    ctx.lineTo(14, 5.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      // Iconic Yellow Rear Band + Balkenkreuz
      ctx.fillStyle = yellow;
      ctx.fillRect(14.5, -4.4, 3.2, 9.2);
      drawCross2D(9.2, 0.2, 3.8);
    }

    // Dark spinner with GOLDEN-YELLOW base ring
    ctx.fillStyle = yellow;
    ctx.fillRect(-23.2, -4.0, 2.4, 8.0);
    ctx.fillStyle = hitFlash ? "#ffffff" : "#1c211b";
    ctx.beginPath();
    ctx.moveTo(-23.2, -3.8);
    ctx.lineTo(-29.2, 0);
    ctx.lineTo(-23.2, 3.8);
    ctx.closePath();
    ctx.fill();

    // Long tandem Stuka greenhouse canopy + antenna mast & wire to tail
    ctx.fillStyle = hitFlash ? "#ffffff" : "#9bd0de";
    ctx.beginPath();
    ctx.moveTo(-10, -5.8);
    ctx.lineTo(-7.2, -11.2);
    ctx.lineTo(6.5, -11.2);
    ctx.lineTo(8.5, -5.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.strokeStyle = "#181c19";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(3, -11.2);
      ctx.lineTo(3, -16.2);
      ctx.lineTo(22.5, -14.8);
      ctx.stroke();
    }

    // Iconic fixed spatted landing gear ("polaina") + near inverted-gull wing + Balkenkreuz
    ctx.fillStyle = lightOlive;
    ctx.strokeStyle = "#121610";
    ctx.lineWidth = 1.2;
    ctx.fillRect(-8, 4.5, 4.2, 8.5);
    ctx.beginPath();
    ctx.ellipse(-5.5, 13.5, 6.2, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#141714";
    ctx.beginPath();
    ctx.arc(-5.5, 16.5, 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = darkOlive;
    ctx.beginPath();
    ctx.moveTo(-10, 2.5);
    ctx.lineTo(-6, 21.5);
    ctx.lineTo(2, 20.5);
    ctx.lineTo(4, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!hitFlash) {
      drawCross2D(-2, 14.5, 3.3);
    }

    // Spinning 3-blade yellow-tipped propeller
    const blade = 14.5 * Math.sin(elapsed * 50 + (phase || 0));
    ctx.strokeStyle = "rgba(244, 190, 52, 0.35)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(-24.5, 0, 2.0, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#16191c";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-24.5, -blade);
    ctx.lineTo(-24.5, blade);
    ctx.stroke();

    ctx.restore();
  }

  // Bespoke 2D Fallback for Heavy Gunship (Twin-Engine Bf 110 Destroyer)
  function drawHeavyGunship2D(x, y, phase, hitFlash, scale = 1.0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const olive = hitFlash ? "#ffffff" : "#4b4c3b";
    const darkSlate = hitFlash ? "#f0f0f0" : "#2f3536";
    const yellowBand = hitFlash ? "#ffffff" : "#f4be34";

    const drawCross2D = (cx, cy, s) => {
      ctx.fillStyle = "#f2efe4";
      ctx.fillRect(cx - s, cy - s * 0.35, s * 2, s * 0.7);
      ctx.fillRect(cx - s * 0.35, cy - s, s * 0.7, s * 2);
      ctx.fillStyle = "#181a1c";
      ctx.fillRect(cx - s * 0.85, cy - s * 0.22, s * 1.7, s * 0.44);
      ctx.fillRect(cx - s * 0.22, cy - s * 0.85, s * 0.44, s * 1.7);
    };

    // Far & Near broad twin-engine wings with Balkenkreuz + twin engine pods
    [-1, 1].forEach((side) => {
      ctx.fillStyle = side < 0 ? darkSlate : olive;
      ctx.strokeStyle = "#121514";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-10, side * 3);
      ctx.lineTo(-6, side * 28);
      ctx.lineTo(6, side * 27);
      ctx.lineTo(8, side * 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (!hitFlash) {
        drawCross2D(0, side * 19, 3.4);
      }

      // Twin engine nacelle + dark spinner + golden-yellow collar ring
      const ey = side * 14;
      ctx.fillStyle = darkSlate;
      ctx.fillRect(-16, ey - 4.2, 16, 8.4);
      ctx.strokeRect(-16, ey - 4.2, 16, 8.4);
      ctx.fillStyle = yellowBand;
      ctx.fillRect(-17.5, ey - 3.6, 2.4, 7.2);
      ctx.fillStyle = "#1e2226";
      ctx.beginPath();
      ctx.ellipse(-20, ey, 4.2, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      const pb = 10.5 * Math.sin(elapsed * 48 + (phase || 0) + side);
      ctx.strokeStyle = "#15171a";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-23, ey - pb);
      ctx.lineTo(-23, ey + pb);
      ctx.stroke();
    });

    // Twin Oval H-Tail Assembly
    ctx.fillStyle = olive;
    ctx.strokeStyle = "#121514";
    ctx.lineWidth = 1.3;
    ctx.fillRect(22, -13, 7, 26);
    ctx.strokeRect(22, -13, 7, 26);
    [-13, 13].forEach((ty) => {
      ctx.fillStyle = darkSlate;
      ctx.beginPath();
      ctx.ellipse(25.5, ty, 5.2, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Sleek Heavy Destroyer Fuselage
    const fg = ctx.createLinearGradient(0, -8, 0, 8);
    fg.addColorStop(0, olive);
    fg.addColorStop(1, darkSlate);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.quadraticCurveTo(16, -7, -14, -7);
    ctx.lineTo(-26, -3.5);
    ctx.lineTo(-26, 3.5);
    ctx.lineTo(-14, 7);
    ctx.quadraticCurveTo(16, 7, 28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Yellow rear fuselage theater band + Balkenkreuz
    if (!hitFlash) {
      ctx.fillStyle = yellowBand;
      ctx.fillRect(14.5, -5.2, 4.2, 10.4);
      drawCross2D(9.5, 0, 3.8);
    }

    // Long Tandem Greenhouse Canopy
    ctx.fillStyle = "#76a8bf";
    ctx.beginPath();
    ctx.moveTo(-11, -5.5);
    ctx.quadraticCurveTo(-2, -11.5, 8, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Quad Forward Nose Cannons + Orange Muzzle Glint
    ctx.fillStyle = "#181a1c";
    ctx.fillRect(-33, -2.6, 8, 1.5);
    ctx.fillRect(-33, 1.1, 8, 1.5);
    if (Math.sin(elapsed * 22 + (phase || 0)) > 0.35) {
      ctx.fillStyle = "rgba(255, 160, 52, 0.85)";
      ctx.beginPath();
      ctx.ellipse(-36, 0, 4.5, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawDogfightEntities() {
    // Player tracer rounds, spread darts, 20mm cannons, rapid needles & rockets
    for (const b of playerBullets) {
      drawStyledPlayerBullet2D(b);
    }

    // Enemy projectiles (high-contrast tracers, spinning artillery orbs, twin lasers, WWII bombs, homing missiles)
    for (const eb of enemyBullets) {
      const ang = Math.atan2(eb.vy || 0, eb.vx || -1);
      ctx.save();
      ctx.translate(eb.x, eb.y);
      ctx.rotate(ang);

      if (eb.kind === "bomb") {
        // WWII aerial bomb aligned to gravity arc (no rocket flame!)
        ctx.fillStyle = "#454d58";
        ctx.fillRect(-11, -5.5, 4.5, 11);
        ctx.fillStyle = "#2a2f36";
        ctx.strokeStyle = "#ff5a24";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(2, 0, 8.5, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ff6a2b";
        ctx.fillRect(3, -4.8, 2.6, 9.6);
      } else if (eb.kind === "missile") {
        const fl = 8 + Math.sin(elapsed * 46) * 3;
        ctx.fillStyle = "#ff4e26";
        ctx.beginPath();
        ctx.moveTo(-8, -3.5);
        ctx.lineTo(-8 - fl, 0);
        ctx.lineTo(-8, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#3a2626";
        ctx.fillRect(-9, -6, 4.5, 12);
        ctx.fillStyle = "#8e2420";
        ctx.fillRect(-8, -3.2, 16, 6.4);
        ctx.fillStyle = "#ffc94d";
        ctx.fillRect(2, -3.2, 2.8, 6.4);
        ctx.fillStyle = "#2e2e34";
        ctx.beginPath();
        ctx.moveTo(8, -3.6);
        ctx.lineTo(15, 0);
        ctx.lineTo(8, 3.6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = Math.sin(elapsed * 26) > 0 ? "#fff0a8" : "#ff3b2f";
        ctx.beginPath();
        ctx.arc(15, 0, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (eb.kind === "laser") {
        ctx.fillStyle = "#3b071a";
        ctx.fillRect(-12, -3, 24, 6);
        ctx.fillStyle = "#ff2868";
        ctx.fillRect(-11, -2, 22, 4);
        ctx.fillStyle = "#ffe4ef";
        ctx.fillRect(-9, -0.9, 18, 1.8);
      } else if (eb.kind === "cannon") {
        ctx.fillStyle = "rgba(255, 108, 38, 0.72)";
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.lineTo(0, -4);
        ctx.lineTo(0, 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#2a080d";
        ctx.beginPath();
        ctx.arc(0, 0, 6.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff8429";
        ctx.beginPath();
        ctx.arc(0, 0, 5.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffc25c";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 8.2, 4.2, elapsed * 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fff6d4";
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(255, 66, 56, 0.7)";
        ctx.beginPath();
        ctx.moveTo(-13, 0);
        ctx.lineTo(0, -3.2);
        ctx.lineTo(0, 3.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#2a080d";
        ctx.beginPath();
        ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff3b3b";
        ctx.beginPath();
        ctx.arc(0, 0, 4.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff2db";
        ctx.beginPath();
        ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5 Enemy Warplane Categories (facing left)
    for (const en of enemies) {
      if (en.kind === "bomber") {
        drawBossAircraft(en);
        continue;
      }
      if (en.kind === "scout") {
        drawZeroEnemy2D(en.x, en.y, en.phase, en.hitFlash > 0, 1.02);
        // Enemy health bar for damaged ships
        if (en.hp < en.maxHp) {
          const pct = Math.max(0, en.hp / en.maxHp);
          ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
          ctx.fillRect(en.x - 19, en.y - 24, 38, 5);
          ctx.fillStyle = "#ff5c4d";
          ctx.fillRect(en.x - 18, en.y - 23, 36 * pct, 3);
        }
        continue;
      }
      if (en.kind === "interceptor") {
        drawBf109Enemy2D(en.x, en.y, en.phase, en.hitFlash > 0, 0.98);
        if (en.hp < en.maxHp) {
          const pct = Math.max(0, en.hp / en.maxHp);
          drawMiniHpBar25D(en.x, en.y - 24, 38, 5, pct, "#ff9e8f", "#c92b22");
        }
        continue;
      }
      if (en.kind === "stuka") {
        drawStukaEnemy2D(en.x, en.y, en.phase, en.hitFlash > 0, 1.02);
        if (en.hp < en.maxHp) {
          const pct = Math.max(0, en.hp / en.maxHp);
          drawMiniHpBar25D(en.x, en.y - 25, 40, 5, pct, "#ff9e8f", "#c92b22");
        }
        continue;
      }
      if (en.kind === "heavy_gunship") {
        drawHeavyGunship2D(en.x, en.y, en.phase, en.hitFlash > 0, 1.08);
        if (en.hp < en.maxHp) {
          const pct = Math.max(0, en.hp / en.maxHp);
          drawMiniHpBar25D(en.x, en.y - 28, 44, 5.5, pct, "#ff9e8f", "#c92b22");
        }
        continue;
      }

      ctx.save();
      ctx.translate(en.x, en.y);

      const isBomber = en.kind === "bomber";
      const isGunship = en.kind === "heavy_gunship";
      const isStuka = en.kind === "stuka";
      const isInt = en.kind === "interceptor";

      if (isBomber) ctx.scale(1.65, 1.65);
      else if (isGunship) ctx.scale(1.22, 1.22);
      else if (isInt) ctx.scale(0.92, 0.92);

      const bodyTop =
        en.hitFlash > 0
          ? "#ffffff"
          : isBomber
            ? "#3f4348"
            : isGunship
              ? "#34424d"
              : isStuka
                ? "#78704a"
                : isInt
                  ? "#6e2a26"
                  : "#4b5156";
      const bodyBot =
        en.hitFlash > 0
          ? "#f0f0f0"
          : isBomber
            ? "#25282b"
            : isGunship
              ? "#1f272e"
              : isStuka
                ? "#4c472f"
                : isInt
                  ? "#451b18"
                  : "#2f3337";

      // Tail fin
      ctx.fillStyle = bodyTop;
      ctx.strokeStyle = "#121416";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(22, -2);
      ctx.lineTo(27, -14);
      ctx.lineTo(15, -14);
      ctx.lineTo(10, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fuselage
      const grad = ctx.createLinearGradient(0, -10, 0, 10);
      grad.addColorStop(0, bodyTop);
      grad.addColorStop(1, bodyBot);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(25, 2);
      ctx.quadraticCurveTo(16, -8, -4, -8);
      ctx.lineTo(-22, -5);
      ctx.quadraticCurveTo(-28, 0, -22, 6);
      ctx.lineTo(-2, 8);
      ctx.quadraticCurveTo(16, 7, 25, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Canopy
      ctx.fillStyle = isGunship ? "#8ecae6" : "#d97b54";
      ctx.beginPath();
      ctx.moveTo(6, -7);
      ctx.quadraticCurveTo(-2, -15, -10, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wing & distinctive markings
      ctx.fillStyle = bodyBot;
      ctx.beginPath();
      ctx.moveTo(2, 1);
      ctx.lineTo(-13, 1);
      ctx.lineTo(-8, 10);
      ctx.lineTo(7, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (isStuka) {
        // Underwing dive-bomber landing gear spats / bomb pod
        ctx.fillStyle = "#262822";
        ctx.fillRect(-10, 7, 10, 5);
      }

      ctx.strokeStyle = "#e6e2d5";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4, 5);
      ctx.lineTo(2, 5);
      ctx.moveTo(-1, 2);
      ctx.lineTo(-1, 8);
      ctx.stroke();

      // Nose & propeller
      ctx.fillStyle = isStuka || isInt ? "#ffae42" : isGunship ? "#5ec2f7" : "#b6342c";
      ctx.beginPath();
      ctx.arc(-23, 0.5, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const blade = 15 * Math.sin(elapsed * 45 + en.phase);
      ctx.strokeStyle = "#16181a";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-27, -blade);
      ctx.lineTo(-27, blade);
      ctx.stroke();

      ctx.restore();

      // HP bar for multi-HP enemies
      if (en.maxHp > 2) {
        const barW = isBomber ? 76 : 42;
        const yOff = isBomber ? 44 : 24;
        const pct = Math.max(0, en.hp / en.maxHp);
        ctx.fillStyle = "rgba(10, 12, 14, 0.8)";
        ctx.fillRect(en.x - barW * 0.5, en.y - yOff, barW, 6);
        ctx.fillStyle = "#e05344";
        ctx.fillRect(en.x - barW * 0.5 + 1, en.y - yOff + 1, (barW - 2) * pct, 4);
      }
    }
  }

  let overlay2DDirty = true;

  function draw3DOverlayHUD(shakeX, shakeY) {
    const isSnow = getCurrentStage().weather === "snow";
    let hasRocket = false;
    for (let i = 0; i < playerBullets.length; i++) {
      if (playerBullets[i].isRocket) { hasRocket = true; break; }
    }
    const hasWork =
      isSnow ||
      hasRocket ||
      floatingTexts.length > 0 ||
      state === "takeoff" ||
      (activeMode !== "dogfight" && obstacles.length > 0) ||
      (activeMode === "dogfight" && enemies.length > 0);

    if (!hasWork) {
      if (overlay2DDirty) {
        ctx.clearRect(0, 0, W, H);
        overlay2DDirty = false;
      }
      return;
    }

    overlay2DDirty = true;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(shakeX, shakeY);

    // All 9 collectibles now render their own bespoke 2.5D Merit 1944 medallion or faceted glowing crystal + emblem directly in scene3d.js
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (activeMode !== "dogfight") {
      for (const obs of obstacles) {
        if (obs.barricade && !obs.barricade.broken) {
          const cx = obs.x + OBSTACLE_WIDTH * 0.5;
          const pct = Math.max(0, obs.barricade.hp / obs.barricade.maxHp);
          drawMiniHpBar25D(cx, obs.gapTop + 7, 36, 5, pct, "#fff0a6", "#c98520");
        }
        if (obs.enemy && obs.enemy.alive) {
          const ex = obs.x + OBSTACLE_WIDTH * 0.5;
          const ey = obs.enemy.y;
          const pct = Math.max(0, obs.enemy.hp / obs.enemy.maxHp);
          drawMiniHpBar25D(ex, ey - 24, 36, 5, pct, "#ff9e8f", "#c92b22");
        }
      }
    } else {
      for (const en of enemies) {
        if (en.kind === "bomber") {
          for (const wp of en.weakPoints) {
            if (wp.destroyed) continue;
            const wx = en.x + wp.offsetX;
            const wy = en.y + wp.offsetY;
            // All 5 Stage Bosses render bespoke 3D 4-tick red crosshair reticles in scene3d.js
            const pct = Math.max(0, wp.hp / wp.maxHp);
            drawMiniHpBar25D(wx, wy - 30, 38, 5.5, pct, "#fff0a0", "#d49120");
          }
          drawBossTacticalHud(en);
        } else if (en.maxHp > 2) {
          const pct = Math.max(0, en.hp / en.maxHp);
          drawMiniHpBar25D(en.x, en.y - 25, 42, 5.5, pct, "#ff9e8f", "#c92b22");
        }
      }
    }

    if (getCurrentStage().weather === "snow") {
      ctx.fillStyle = "rgba(236, 244, 255, 0.8)";
      for (const fl of snowflakes) {
        ctx.globalAlpha = fl.alpha;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Crisp 2D Underwing Drop-Launch Missiles + Billowing Smoke Ribbons & Mach-Diamond Propulsion
    for (const b of playerBullets) {
      if (b.isRocket) {
        drawDetailedPlayerRocket2D(b);
      }
    }

    drawTakeoffTelemetry2D();
    drawFloatingTexts();
    ctx.restore();
  }

  function render() {
    let shakeX = 0;
    let shakeY = 0;
    if (shakeTime > 0) {
      const mag = shakeStrength * (shakeTime / 0.38);
      shakeX = (Math.random() - 0.5) * mag;
      shakeY = (Math.random() - 0.5) * mag;
    }

    const scene3d = window.WarbirdScene3D;
    if (state === "menu") {
      if (scene3d && scene3d.setVisible) {
        scene3d.setVisible(false);
      }
      ctx.save();
      ctx.translate(shakeX, shakeY);
      drawHangar3DScene();
      ctx.restore();
      return;
    }

    if (scene3d && scene3d.isReady()) {
      scene3d.setVisible(true);
      const snap = sceneSnapshot;
      snap.stage = getCurrentStage();
      snap.elapsed = elapsed;
      snap.shakeX = shakeX;
      snap.shakeY = shakeY;
      snap.groundOffset = groundOffset;
      snap.skylineOffset = skylineOffset;
      snap.worldScroll = worldScroll;
      snap.plane = plane;
      snap.isDying = state === "dying";
      snap.planeDestroyed = planeDestroyed;
      snap.livery = getLivery();
      snap.hasShield = hasShield;
      snap.invulnTimer = invulnTimer;
      snap.activeMode = activeMode;
      snap.fxEnabled = saveData.fx;
      snap.clouds = clouds;
      snap.distantBombers = distantBombers;
      snap.searchlights = searchlights;
      snap.flakBursts = flakBursts;
      snap.obstacles = obstacles;
      snap.enemies = enemies;
      snap.collectibles = collectibles;
      snap.playerBullets = playerBullets;
      snap.enemyBullets = enemyBullets;
      snap.muzzleFlash = muzzleFlash;
      snap.takeoff = takeoff;
      snap.particles = particles;
      snap.debris = enemyDebris;
      snap.bgWar = bgWar;
      scene3d.render(snap);
      draw3DOverlayHUD(shakeX, shakeY);
      return;
    }

    if (scene3d && scene3d.setVisible) {
      scene3d.setVisible(false);
    }

    ctx.save();
    ctx.translate(shakeX, shakeY);
    drawSky();
    drawDepartureAirfield2D();
    if (activeMode === "dogfight") {
      drawDogfightEntities();
    } else {
      drawObstacles();
      for (const b of playerBullets) {
        drawStyledPlayerBullet2D(b);
      }
    }
    drawCollectibles();
    drawDebris();
    drawParticles();
    drawGround();
    drawWarplane();
    drawTakeoffTelemetry2D();
    drawFloatingTexts();
    ctx.restore();
  }

  function loop(timestamp) {
    if (document.hidden) {
      lastTime = 0;
      requestAnimationFrame(loop);
      return;
    }
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      lastTime = 0;
      if (state === "playing") {
        togglePause();
      }
    }
  });

  // Start Screen & Modal Interactions
  quickLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = quickCallsignInput.value.trim();
    if (val) {
      saveData.callsign = val;
      persistSave();
      quickCallsignInput.value = "";
      refreshStartScreenUI();
    }
  });

  modeClassicBtn.addEventListener("click", () => {
    saveData.selectedMode = "classic";
    persistSave();
    refreshStartScreenUI();
  });

  modeDogfightBtn.addEventListener("click", () => {
    saveData.selectedMode = "dogfight";
    persistSave();
    refreshStartScreenUI();
  });

  prevStageBtn.addEventListener("click", () => {
    if (saveData.selectedMode === "dogfight") {
      const maxD = saveData.unlockedDogfightStage || 1;
      saveData.selectedDogfightStage =
        (saveData.selectedDogfightStage || 1) > 1 ? saveData.selectedDogfightStage - 1 : maxD;
    } else {
      saveData.selectedStage =
        saveData.selectedStage > 1 ? saveData.selectedStage - 1 : saveData.unlockedStage;
    }
    persistSave();
    refreshStartScreenUI();
  });

  nextStageBtn.addEventListener("click", () => {
    if (saveData.selectedMode === "dogfight") {
      const maxD = saveData.unlockedDogfightStage || 1;
      saveData.selectedDogfightStage =
        (saveData.selectedDogfightStage || 1) < maxD ? saveData.selectedDogfightStage + 1 : 1;
    } else {
      saveData.selectedStage =
        saveData.selectedStage < saveData.unlockedStage ? saveData.selectedStage + 1 : 1;
    }
    persistSave();
    refreshStartScreenUI();
  });

  startMatchBtn.addEventListener("click", () => prepareMission(saveData.selectedStage));

  navGarageBtn.addEventListener("click", () => {
    closeAllModals();
    renderGarage();
    garageModal.classList.remove("hidden");
  });

  tabLiveriesBtn.addEventListener("click", () => {
    garageTab = "liveries";
    renderGarage();
  });

  tabShopBtn.addEventListener("click", () => {
    garageTab = "shop";
    renderGarage();
  });

  // Multi-touch Virtual Analog Joystick & Mobile Action Pad
  function updateJoystickFromPointer(clientX, clientY) {
    const dx = clientX - joyState.centerX;
    const dy = clientY - joyState.centerY;
    const dist = Math.hypot(dx, dy);
    const maxR = joyState.maxR;
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 0 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 0 ? Math.sin(ang) * clamped : 0;

    const normX = kx / maxR;
    const normY = ky / maxR;
    const mag = Math.hypot(normX, normY);
    if (mag < 0.06) {
      joyState.x = 0;
      joyState.y = 0;
    } else {
      // Silky responsive analog curve: pinpoint micro-dodges near center, instant full-speed & reverse-loop snap at rim
      const curved = Math.min(1, Math.pow((mag - 0.06) / 0.94, 0.8));
      joyState.x = (normX / mag) * curved;
      joyState.y = (normY / mag) * curved;
    }
    if (joystickKnob && joystickKnob.style) {
      joystickKnob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;
    }
  }

  virtualJoystick.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (state !== "playing" || activeMode !== "dogfight") return;
    joyState.pointerId = e.pointerId;
    if (virtualJoystick.getBoundingClientRect) {
      const rect = virtualJoystick.getBoundingClientRect();
      joyState.centerX = rect.left + rect.width * 0.5;
      joyState.centerY = rect.top + rect.height * 0.5;
      joyState.maxR = Math.max(30, rect.width * 0.36);
    }
    updateJoystickFromPointer(e.clientX, e.clientY);
  });

  dogfightFireBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (state !== "playing" || activeMode !== "dogfight") return;
    fireHoldPointerId = e.pointerId;
    dogfightFireBtn.classList.add("pressed");
    firePlayerWeapons();
  });

  if (dogfightLoopBtn) {
    dogfightLoopBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      startBackLoop();
    });
  }

  if (classicLoopBtn) {
    classicLoopBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      startBackLoop();
    });
  }

  dogfightRocketBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    firePlayerRocket();
  });

  classicFlapBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    flap();
  });

  classicFireBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    classicFireHoldPointerId = e.pointerId;
    classicFireBtn.classList.add("pressed");
    fireClassicGuns();
  });

  autoFireToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    e.currentTarget.blur();
    saveData.autoFire = !saveData.autoFire;
    persistSave();
    syncMobileControlsVisibility();
  });

  readyStartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state === "ready") beginFlight();
  });

  navTrophiesBtn.addEventListener("click", () => {
    closeAllModals();
    renderTrophies();
    trophiesModal.classList.remove("hidden");
  });

  navProfileBtn.addEventListener("click", () => {
    closeAllModals();
    renderProfile();
    profileModal.classList.remove("hidden");
  });

  navSettingsBtn.addEventListener("click", () => {
    closeAllModals();
    updateSettingsUI();
    settingsModal.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close");
      const target = document.getElementById(targetId);
      if (target) target.classList.add("hidden");
    });
  });

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = profileNameInput.value.trim();
    if (name) saveData.callsign = name;
    saveData.squadron = profileSquadronSelect.value;
    persistSave();
    renderProfile();
    refreshStartScreenUI();
  });

  settingSoundToggle.addEventListener("change", () => {
    saveData.muted = !settingSoundToggle.checked;
    persistSave();
    updateMuteUI();
  });

  settingShakeToggle.addEventListener("change", () => {
    saveData.shake = settingShakeToggle.checked;
    persistSave();
  });

  settingFxToggle.addEventListener("change", () => {
    saveData.fx = settingFxToggle.checked;
    persistSave();
  });

  settingTouchControlsToggle.addEventListener("change", () => {
    saveData.touchControls = settingTouchControlsToggle.checked;
    persistSave();
    syncMobileControlsVisibility();
  });

  function isDocumentFullscreen() {
    return Boolean(
      document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement
    );
  }

  function enterNativeFullscreen() {
    if (isDocumentFullscreen()) return;
    const target = stageWrap || document.documentElement;
    if (!target) return;
    try {
      const req =
        target.requestFullscreen ||
        target.webkitRequestFullscreen ||
        target.msRequestFullscreen;
      if (req) {
        const res = req.call(target);
        if (res && typeof res.catch === "function") res.catch(() => {});
      }
      if (screen && screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => {});
      }
    } catch {
      // Ignore browser gesture restrictions until next tap
    }
  }

  function exitNativeFullscreen() {
    try {
      if (isDocumentFullscreen()) {
        const exitFn =
          document.exitFullscreen ||
          document.webkitExitFullscreen ||
          document.msExitFullscreen;
        if (exitFn) {
          const res = exitFn.call(document);
          if (res && typeof res.catch === "function") res.catch(() => {});
        }
      }
      if (screen && screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch {
      // Ignore unsupported orientation unlock
    }
  }

  function applyFullscreenPreference(fromUserGesture = false) {
    const enabled = Boolean(saveData.fullscreen);
    document.body.classList.toggle("pref-fullscreen", enabled);
    if (enabled) {
      if (fromUserGesture) enterNativeFullscreen();
    } else {
      exitNativeFullscreen();
    }
    setupCanvasDPI();
  }

  if (settingFullscreenToggle) {
    settingFullscreenToggle.addEventListener("change", () => {
      saveData.fullscreen = settingFullscreenToggle.checked;
      persistSave();
      applyFullscreenPreference(true);
    });
  }

  function checkOrientation() {
    if (!rotateOverlay) return;
    const w = window.innerWidth || 1120;
    const h = window.innerHeight || 630;
    const isNarrowPortrait = !rotateDismissed && w < 820 && h > w * 1.1;
    rotateOverlay.classList.toggle("hidden", !isNarrowPortrait);
  }

  if (fullscreenHudBtn) fullscreenHudBtn.classList.add("hidden");
  if (startFullscreenBtn) startFullscreenBtn.classList.add("hidden");
  dismissRotateBtn.addEventListener("click", () => {
    rotateDismissed = true;
    rotateOverlay.classList.add("hidden");
  });

  resetProgressBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    saveData = loadSave();
    persistSave();
    renderProfile();
    renderTrophies();
    renderGarage();
    updateSettingsUI();
    updateMuteUI();
    refreshStartScreenUI();
  });

  // Strict screen lock: tapping/dragging free canvas NEVER controls the plane
  // (Mobile uses ONLY the analog joystick & touch buttons; PC uses ONLY the keyboard!)
  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
  });

  window.addEventListener("pointermove", (e) => {
    if (joyState.pointerId === e.pointerId) {
      updateJoystickFromPointer(e.clientX, e.clientY);
    }
  });

  function releasePointer(e) {
    if (joyState.pointerId === e.pointerId) {
      joyState.pointerId = null;
      joyState.x = 0;
      joyState.y = 0;
      if (joystickKnob && joystickKnob.style) {
        joystickKnob.style.transform = "translate(0px, 0px)";
      }
    }
    if (fireHoldPointerId === e.pointerId) {
      fireHoldPointerId = null;
      dogfightFireBtn.classList.remove("pressed");
    }
    if (classicFireHoldPointerId === e.pointerId) {
      classicFireHoldPointerId = null;
      classicFireBtn.classList.remove("pressed");
    }
    pointerState.active = false;
  }

  window.addEventListener("pointerup", releasePointer);
  window.addEventListener("pointercancel", releasePointer);

  canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  resumeBtn.addEventListener("click", () => togglePause());
  pauseToMenuBtn.addEventListener("click", () => openStartScreen());
  restartBtn.addEventListener("click", () => prepareMission(saveData.selectedStage));
  gameOverToMenuBtn.addEventListener("click", () => openStartScreen());
  menuQuickBtn.addEventListener("click", (e) => {
    e.currentTarget.blur();
    openStartScreen();
  });

  pauseBtn.addEventListener("click", (e) => {
    e.currentTarget.blur();
    if (state === "playing" || state === "paused") togglePause();
  });

  function toggleMute(e) {
    if (e && e.currentTarget) e.currentTarget.blur();
    saveData.muted = !saveData.muted;
    if (saveData.muted) sfx.silenceEngineImmediate();
    persistSave();
    updateMuteUI();
  }

  muteBtn.addEventListener("click", toggleMute);
  startMuteBtn.addEventListener("click", toggleMute);

  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    if (activeTag === "INPUT" || activeTag === "SELECT") return;

    keysDown.add(e.code);

    if (e.code === "Escape" && hasModalOpen()) {
      closeAllModals();
      return;
    }

    if (e.code === "KeyP" || e.code === "Escape") {
      if (state === "playing" || state === "paused") {
        e.preventDefault();
        togglePause();
        return;
      }
    }

    if (e.code === "KeyM") {
      e.preventDefault();
      toggleMute();
      return;
    }

    if (e.code === "F9" && !e.repeat) {
      e.preventDefault();
      window.open("studio.html", "_blank", "noopener");
      return;
    }

    if (state === "playing" && !e.repeat && (e.code === "KeyQ" || e.code === "KeyE" || e.code === "KeyC")) {
      e.preventDefault();
      startBackLoop();
      return;
    }

    if (activeMode === "dogfight" && state === "playing") {
      if (
        e.code === "Space" ||
        e.code === "ArrowUp" ||
        e.code === "ArrowDown" ||
        e.code === "ArrowLeft" ||
        e.code === "ArrowRight"
      ) {
        e.preventDefault();
      }
      if ((e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyK") && !e.repeat) {
        e.preventDefault();
        firePlayerRocket();
      }
      return;
    }

    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
      if (state === "ready" || state === "playing" || state === "gameover") {
        e.preventDefault();
        if (!e.repeat) flap();
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    keysDown.delete(e.code);
  });

  window.addEventListener("resize", () => {
    setupCanvasDPI();
    checkOrientation();
  });
  window.addEventListener("blur", () => {
    keysDown.clear();
    resetTouchControls();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sfx.silenceEngineImmediate();
  });
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (!saveData.muted) sfx.ensureContext();
      // If user saved Fullscreen ON in Settings, keep it active automatically on interaction
      // (only turning it OFF inside Settings exits fullscreen)
      if (
        saveData.fullscreen &&
        !isDocumentFullscreen() &&
        !(e.target && e.target.closest && e.target.closest("#settingsModal"))
      ) {
        enterNativeFullscreen();
      }
    },
    { passive: true }
  );

  document.addEventListener("fullscreenchange", () => {
    setupCanvasDPI();
    checkOrientation();
  });

  // =========================================================================
  // CENTRAL DE EDIÇÃO (STUDIO) — LIVE BRIDGE & PERSISTENT OVERRIDES
  // =========================================================================
  const STUDIO_OVERRIDES_KEY = "asas_studio_overrides_v1";
  const STUDIO_DEFAULTS = {
    physics: {
      GRAVITY,
      FLAP_IMPULSE,
      MAX_FALL_SPEED,
      OBSTACLE_WIDTH,
      OBSTACLE_SPACING,
      maxPlayerHp,
      PLAYER_HIT_DAMAGE,
      DOGFIGHT_MOVE_SPEED,
      LOOP_DURATION,
      LOOP_COOLDOWN,
      LOOP_RADIUS,
    },
    stages: JSON.parse(
      JSON.stringify(STAGES, (_, v) => (v === Infinity ? "__INF__" : v))
    ),
    liveries: JSON.parse(JSON.stringify(LIVERIES)),
    upgrades: JSON.parse(JSON.stringify(SHOP_UPGRADES)),
    weapons: JSON.parse(JSON.stringify(WEAPON_SYSTEMS)),
    bosses: JSON.parse(JSON.stringify(BOSS_SPECS)),
    items: JSON.parse(JSON.stringify(ITEM_TYPES)),
    lootProfiles: JSON.parse(JSON.stringify(STAGE_LOOT_PROFILES)),
    uiTexts: {
      logoRibbon: document.querySelector(".logo-ribbon")?.textContent?.trim() || "OPERAÇÃO CÉU DE AÇO - 1944",
      logoTitle: document.querySelector(".logo-plate h1")?.textContent?.trim() || "ASAS DE FERRO",
      startBtnLabel: document.querySelector("#startMatchBtn span:last-child")?.textContent?.trim() || "INICIAR A PARTIDA",
      modeClassicLabel: document.getElementById("modeClassicBtn")?.textContent?.trim() || "VOO RASANTE",
      modeDogfightLabel: document.getElementById("modeDogfightBtn")?.textContent?.trim() || "COMBATE AÉREO",
      readyTitle: document.querySelector(".ready-title")?.textContent?.trim() || "PRONTO PARA DECOLAR",
      pauseTitle: document.querySelector(".pause-title")?.textContent?.trim() || "MISSÃO PAUSADA",
      gameOverTitle: document.querySelector(".go-title")?.textContent?.trim() || "FIM DA MISSÃO",
    },
    scene3d: {
      toneMappingExposure: 1.04,
      sunIntensity: 1.88,
      rimIntensity: 0.92,
      hemiIntensity: 0.65,
      envIntensity: 0.16,
      fogNear: 1480,
      fogFar: 2400,
      searchlightMode: "auto",
      dprMode: "auto",
    },
  };

  let activeStudioUiTexts = { ...STUDIO_DEFAULTS.uiTexts };
  let activeStudioScene3d = { ...STUDIO_DEFAULTS.scene3d };

  function reviveInf(val) {
    return val === "__INF__" || val === "Infinity" || val === null ? Infinity : val;
  }

  function applyStartScreenTexts(patch) {
    if (!patch) return;
    activeStudioUiTexts = { ...activeStudioUiTexts, ...patch };
    const map = [
      [".logo-ribbon", activeStudioUiTexts.logoRibbon],
      [".logo-plate h1", activeStudioUiTexts.logoTitle],
      ["#startMatchBtn span:last-child", activeStudioUiTexts.startBtnLabel],
      ["#modeClassicBtn", activeStudioUiTexts.modeClassicLabel],
      ["#modeDogfightBtn", activeStudioUiTexts.modeDogfightLabel],
      [".ready-title", activeStudioUiTexts.readyTitle],
      [".pause-title", activeStudioUiTexts.pauseTitle],
      [".go-title", activeStudioUiTexts.gameOverTitle],
    ];
    for (const [sel, val] of map) {
      const el = document.querySelector(sel);
      if (el && typeof val === "string") el.textContent = val;
    }
  }

  function applyStudioOverridesObject(ov) {
    if (!ov || typeof ov !== "object") return;
    if (ov.physics) {
      if (typeof ov.physics.GRAVITY === "number") GRAVITY = ov.physics.GRAVITY;
      if (typeof ov.physics.FLAP_IMPULSE === "number") FLAP_IMPULSE = ov.physics.FLAP_IMPULSE;
      if (typeof ov.physics.MAX_FALL_SPEED === "number") MAX_FALL_SPEED = ov.physics.MAX_FALL_SPEED;
      if (typeof ov.physics.OBSTACLE_WIDTH === "number") OBSTACLE_WIDTH = ov.physics.OBSTACLE_WIDTH;
      if (typeof ov.physics.OBSTACLE_SPACING === "number") OBSTACLE_SPACING = ov.physics.OBSTACLE_SPACING;
      if (typeof ov.physics.maxPlayerHp === "number") {
        maxPlayerHp = ov.physics.maxPlayerHp;
        playerHp = Math.min(maxPlayerHp, Math.max(playerHp, maxPlayerHp));
      }
      if (typeof ov.physics.PLAYER_HIT_DAMAGE === "number") PLAYER_HIT_DAMAGE = ov.physics.PLAYER_HIT_DAMAGE;
      if (typeof ov.physics.DOGFIGHT_MOVE_SPEED === "number") DOGFIGHT_MOVE_SPEED = ov.physics.DOGFIGHT_MOVE_SPEED;
      if (typeof ov.physics.LOOP_DURATION === "number") LOOP_DURATION = ov.physics.LOOP_DURATION;
      if (typeof ov.physics.LOOP_COOLDOWN === "number") LOOP_COOLDOWN = ov.physics.LOOP_COOLDOWN;
      if (typeof ov.physics.LOOP_RADIUS === "number") LOOP_RADIUS = ov.physics.LOOP_RADIUS;
    }
    if (ov.stages && typeof ov.stages === "object") {
      for (const [idStr, patch] of Object.entries(ov.stages)) {
        const st = STAGES.find((s) => String(s.id) === String(idStr));
        if (st && patch) {
          const clean = { ...patch };
          if ("targetSectors" in clean) clean.targetSectors = reviveInf(clean.targetSectors);
          Object.assign(st, clean);
        }
      }
    }
    if (ov.liveries && typeof ov.liveries === "object") {
      for (const [id, patch] of Object.entries(ov.liveries)) {
        const lv = LIVERIES.find((l) => l.id === id);
        if (lv && patch) Object.assign(lv, patch);
      }
    }
    if (ov.upgrades && typeof ov.upgrades === "object") {
      for (const [id, patch] of Object.entries(ov.upgrades)) {
        const up = SHOP_UPGRADES.find((u) => u.id === id);
        if (up && patch) Object.assign(up, patch);
      }
    }
    if (ov.weapons && typeof ov.weapons === "object") {
      for (const [key, patch] of Object.entries(ov.weapons)) {
        if (WEAPON_SYSTEMS[key] && patch) Object.assign(WEAPON_SYSTEMS[key], patch);
      }
    }
    if (ov.bosses && typeof ov.bosses === "object") {
      for (const [idxStr, patch] of Object.entries(ov.bosses)) {
        const b = BOSS_SPECS[Number(idxStr)];
        if (b && patch) Object.assign(b, patch);
      }
    }
    if (ov.items && typeof ov.items === "object") {
      for (const [key, patch] of Object.entries(ov.items)) {
        if (ITEM_TYPES[key] && patch) Object.assign(ITEM_TYPES[key], patch);
      }
    }
    if (ov.lootProfiles && typeof ov.lootProfiles === "object") {
      for (const [stId, patch] of Object.entries(ov.lootProfiles)) {
        if (STAGE_LOOT_PROFILES[stId] && patch) {
          const target = STAGE_LOOT_PROFILES[stId];
          for (const [k, v] of Object.entries(patch)) {
            if (k === "combatWeights" || k === "classicWeights") {
              Object.assign(target[k], v);
            } else {
              target[k] = v;
            }
          }
        }
      }
    }
    if (ov.uiTexts) applyStartScreenTexts(ov.uiTexts);
    if (ov.scene3d) {
      activeStudioScene3d = { ...activeStudioScene3d, ...ov.scene3d };
      if (window.WarbirdScene3D && window.WarbirdScene3D.applyStudioVisuals) {
        window.WarbirdScene3D.applyStudioVisuals(activeStudioScene3d);
      }
    }
    if (window.WarbirdScene3D) {
      window.WarbirdScene3D.lastStageKey = "";
      window.WarbirdScene3D.lastLiveryKey = "";
    }
  }

  function loadStudioOverridesOnBoot() {
    try {
      const raw = localStorage.getItem(STUDIO_OVERRIDES_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      applyStudioOverridesObject(parsed);
    } catch {
      // Ignore malformed overrides
    }
  }

  window.AsasStudioBridge = {
    version: "1.0",
    getDefaults() {
      return STUDIO_DEFAULTS;
    },
    getCatalog() {
      return {
        physics: {
          GRAVITY,
          FLAP_IMPULSE,
          MAX_FALL_SPEED,
          OBSTACLE_WIDTH,
          OBSTACLE_SPACING,
          maxPlayerHp,
          PLAYER_HIT_DAMAGE,
          DOGFIGHT_MOVE_SPEED,
          LOOP_DURATION,
          LOOP_COOLDOWN,
          LOOP_RADIUS,
        },
        stages: STAGES.map((s) => ({
          ...s,
          targetSectors: Number.isFinite(s.targetSectors) ? s.targetSectors : "__INF__",
          skyTop: [...s.skyTop],
          skyMid: [...s.skyMid],
          skyLow: [...s.skyLow],
        })),
        liveries: LIVERIES.map((l) => ({ ...l })),
        upgrades: SHOP_UPGRADES.map((u) => ({ ...u })),
        trophies: TROPHIES.map((t) => ({ ...t })),
        weapons: JSON.parse(JSON.stringify(WEAPON_SYSTEMS)),
        bosses: BOSS_SPECS.map((b, idx) => ({ index: idx, stageId: idx + 1, ...b })),
        items: JSON.parse(JSON.stringify(ITEM_TYPES)),
        lootProfiles: JSON.parse(JSON.stringify(STAGE_LOOT_PROFILES)),
        uiTexts: { ...activeStudioUiTexts },
        scene3d: window.WarbirdScene3D?.getStudioMetrics ? window.WarbirdScene3D.getStudioMetrics() : { ...activeStudioScene3d },
        saveData: JSON.parse(JSON.stringify(saveData)),
        runtime: {
          state,
          activeMode,
          currentStageId: getCurrentStage().id,
          score,
          runCoins,
          playerHp,
          maxPlayerHp,
          rockets,
          activeWeapon,
          hasShield,
          godMode: studioGodMode,
          enemiesCount: enemies.length,
          collectiblesCount: collectibles.length,
        },
      };
    },
    getRuntimeMetrics() {
      const m = window.WarbirdScene3D?.getStudioMetrics ? window.WarbirdScene3D.getStudioMetrics() : {};
      return {
        ...m,
        state,
        activeMode,
        stageId: getCurrentStage().id,
        stageName: getCurrentStage().shortName,
        score,
        playerHp: Math.round(playerHp),
        maxPlayerHp,
        rockets,
        activeWeapon,
        hasShield,
        godMode: studioGodMode,
        enemies: enemies.length,
        collectibles: collectibles.length,
        particles: particles.length,
      };
    },
    navigate({ screen, mode, stageId, autoPlay } = {}) {
      if (mode === "classic" || mode === "dogfight") {
        saveData.selectedMode = mode;
        activeMode = mode;
      }
      if (typeof stageId === "number" && stageId >= 1 && stageId <= STAGES.length) {
        currentStageIdx = stageId - 1;
        if (saveData.selectedMode === "dogfight") {
          saveData.selectedDogfightStage = stageId;
          saveData.unlockedDogfightStage = Math.max(saveData.unlockedDogfightStage || 1, stageId);
        } else {
          saveData.selectedStage = stageId;
          saveData.unlockedStage = Math.max(saveData.unlockedStage || 1, stageId);
        }
        persistSave();
      }
      if (screen === "menu") {
        openStartScreen();
      } else if (screen === "garage_liveries") {
        openStartScreen();
        garageTab = "liveries";
        renderGarage();
        garageModal.classList.remove("hidden");
      } else if (screen === "garage_shop") {
        openStartScreen();
        garageTab = "shop";
        renderGarage();
        garageModal.classList.remove("hidden");
      } else if (screen === "trophies") {
        openStartScreen();
        renderTrophies();
        trophiesModal.classList.remove("hidden");
      } else if (screen === "profile") {
        openStartScreen();
        renderProfile();
        profileModal.classList.remove("hidden");
      } else if (screen === "settings") {
        openStartScreen();
        updateSettingsUI();
        settingsModal.classList.remove("hidden");
      } else if (screen === "ready") {
        prepareMission(stageId || currentStageIdx + 1);
      } else if (screen === "playing") {
        prepareMission(stageId || currentStageIdx + 1);
        beginFlight();
        if (autoPlay !== false) completeTakeoff();
      } else if (screen === "takeoff") {
        prepareMission(stageId || currentStageIdx + 1);
        beginFlight();
      } else if (screen === "paused") {
        if (state !== "playing" && state !== "paused") {
          prepareMission(stageId || currentStageIdx + 1);
          beginFlight();
          completeTakeoff();
        }
        if (state === "playing") togglePause();
      } else if (screen === "gameover") {
        if (state === "menu") prepareMission(stageId || currentStageIdx + 1);
        finalizeGameOver();
      } else if (typeof stageId === "number") {
        refreshStartScreenUI();
        updateFlightHUD();
        if (window.WarbirdScene3D) window.WarbirdScene3D.lastStageKey = "";
      }
      return this.getRuntimeMetrics();
    },
    updateStage(stageId, patch) {
      const st = STAGES.find((s) => s.id === Number(stageId));
      if (!st || !patch) return;
      const clean = { ...patch };
      if ("targetSectors" in clean) clean.targetSectors = reviveInf(clean.targetSectors);
      Object.assign(st, clean);
      if (window.WarbirdScene3D) window.WarbirdScene3D.lastStageKey = "";
      refreshStartScreenUI();
      updateFlightHUD();
    },
    updateLivery(liveryId, patch, selectIt = true) {
      const lv = LIVERIES.find((l) => l.id === liveryId);
      if (!lv || !patch) return;
      Object.assign(lv, patch);
      if (selectIt) {
        if (!saveData.ownedLiveries.includes(liveryId)) saveData.ownedLiveries.push(liveryId);
        saveData.liveryId = liveryId;
        persistSave();
      }
      if (window.WarbirdScene3D) window.WarbirdScene3D.lastLiveryKey = "";
      renderGarage();
      refreshStartScreenUI();
    },
    selectLivery(liveryId) {
      if (!LIVERIES.some((l) => l.id === liveryId)) return;
      if (!saveData.ownedLiveries.includes(liveryId)) saveData.ownedLiveries.push(liveryId);
      saveData.liveryId = liveryId;
      persistSave();
      if (window.WarbirdScene3D) window.WarbirdScene3D.lastLiveryKey = "";
      renderGarage();
      refreshStartScreenUI();
    },
    updateUpgrade(id, patch) {
      const up = SHOP_UPGRADES.find((u) => u.id === id);
      if (!up || !patch) return;
      Object.assign(up, patch);
      renderGarage();
    },
    updateWeapon(key, patch) {
      if (!WEAPON_SYSTEMS[key] || !patch) return;
      Object.assign(WEAPON_SYSTEMS[key], patch);
      updateFlightHUD();
    },
    updateBoss(index, patch) {
      const b = BOSS_SPECS[Number(index)];
      if (!b || !patch) return;
      Object.assign(b, patch);
      if (window.WarbirdScene3D) window.WarbirdScene3D.lastBossKey = "";
    },
    updateItem(key, patch) {
      if (!ITEM_TYPES[key] || !patch) return;
      Object.assign(ITEM_TYPES[key], patch);
    },
    updateLootProfile(stageId, patch) {
      const lp = STAGE_LOOT_PROFILES[stageId];
      if (!lp || !patch) return;
      for (const [k, v] of Object.entries(patch)) {
        if (k === "combatWeights" || k === "classicWeights") {
          Object.assign(lp[k], v);
        } else {
          lp[k] = v;
        }
      }
    },
    updatePhysics(patch) {
      if (!patch) return;
      if (typeof patch.GRAVITY === "number") GRAVITY = patch.GRAVITY;
      if (typeof patch.FLAP_IMPULSE === "number") FLAP_IMPULSE = patch.FLAP_IMPULSE;
      if (typeof patch.MAX_FALL_SPEED === "number") MAX_FALL_SPEED = patch.MAX_FALL_SPEED;
      if (typeof patch.OBSTACLE_WIDTH === "number") OBSTACLE_WIDTH = patch.OBSTACLE_WIDTH;
      if (typeof patch.OBSTACLE_SPACING === "number") OBSTACLE_SPACING = patch.OBSTACLE_SPACING;
      if (typeof patch.maxPlayerHp === "number") {
        maxPlayerHp = patch.maxPlayerHp;
        playerHp = Math.min(maxPlayerHp, Math.max(1, playerHp));
        updateFlightHUD();
      }
      if (typeof patch.PLAYER_HIT_DAMAGE === "number") PLAYER_HIT_DAMAGE = patch.PLAYER_HIT_DAMAGE;
      if (typeof patch.DOGFIGHT_MOVE_SPEED === "number") DOGFIGHT_MOVE_SPEED = patch.DOGFIGHT_MOVE_SPEED;
      if (typeof patch.LOOP_DURATION === "number") LOOP_DURATION = patch.LOOP_DURATION;
      if (typeof patch.LOOP_COOLDOWN === "number") LOOP_COOLDOWN = patch.LOOP_COOLDOWN;
      if (typeof patch.LOOP_RADIUS === "number") LOOP_RADIUS = patch.LOOP_RADIUS;
    },
    updateUiTexts(patch) {
      applyStartScreenTexts(patch);
    },
    updateScene3D(patch) {
      activeStudioScene3d = { ...activeStudioScene3d, ...(patch || {}) };
      if (window.WarbirdScene3D && window.WarbirdScene3D.applyStudioVisuals) {
        window.WarbirdScene3D.applyStudioVisuals(activeStudioScene3d);
      }
    },
    updateSave(patch) {
      if (!patch) return;
      if (patch.unlockAllStages) {
        saveData.unlockedStage = STAGES.length;
        saveData.unlockedDogfightStage = STAGES.length;
      }
      if (patch.unlockAllLiveries) {
        saveData.ownedLiveries = LIVERIES.map((l) => l.id);
      }
      if (patch.unlockAllTrophies) {
        saveData.trophies = TROPHIES.map((t) => t.id);
      }
      if (patch.maxUpgrades) {
        for (const u of SHOP_UPGRADES) saveData.upgrades[u.id] = u.maxLevel;
      }
      const directKeys = ["callsign", "squadron", "coins", "bestScore", "muted", "shake", "fx", "touchControls", "autoFire", "fullscreen", "liveryId"];
      for (const k of directKeys) {
        if (k in patch) saveData[k] = patch[k];
      }
      if ("fullscreen" in patch) applyFullscreenPreference(true);
      if (patch.upgrades) Object.assign(saveData.upgrades, patch.upgrades);
      if (patch.toggleTrophy) {
        const id = patch.toggleTrophy;
        if (saveData.trophies.includes(id)) {
          saveData.trophies = saveData.trophies.filter((x) => x !== id);
        } else {
          saveData.trophies.push(id);
        }
      }
      if (saveData.muted) sfx.silenceEngineImmediate();
      persistSave();
      updateMuteUI();
      updateSettingsUI();
      renderGarage();
      renderTrophies();
      renderProfile();
      refreshStartScreenUI();
      syncMobileControlsVisibility();
      if (window.WarbirdScene3D) window.WarbirdScene3D.lastLiveryKey = "";
    },
    setGodMode(flag) {
      studioGodMode = Boolean(flag);
      if (studioGodMode) {
        playerHp = maxPlayerHp;
        updateFlightHUD();
      }
      return studioGodMode;
    },
    togglePause() {
      if (state === "playing" || state === "paused") togglePause();
      return state;
    },
    equipWeapon(key) {
      if (!WEAPON_SYSTEMS[key]) return;
      activeWeapon = key;
      weaponTimer = key === "standard" ? 0 : 30;
      updateFlightHUD();
    },
    setShield(flag) {
      hasShield = Boolean(flag);
      updateFlightHUD();
    },
    setRockets(n) {
      rockets = Math.max(0, Math.min(99, Number(n) || 0));
      updateFlightHUD();
    },
    healFull() {
      playerHp = maxPlayerHp;
      updateFlightHUD();
    },
    triggerBackLoop() {
      plane.loop.cooldown = 0;
      return startBackLoop();
    },
    spawnTestEnemy(kind = "scout") {
      if (state !== "playing" || activeMode !== "dogfight") {
        this.navigate({ screen: "playing", mode: "dogfight", stageId: getCurrentStage().id, autoPlay: true });
      }
      if (kind === "bomber") {
        enemies = enemies.filter((e) => e.kind !== "bomber");
        bossSpawnedInWave = true;
      }
      spawnEnemy(kind);
    },
    spawnTestItem(kind = "coin") {
      if (!ITEM_TYPES[kind]) return;
      if (state !== "playing") {
        this.navigate({ screen: "playing", mode: activeMode, stageId: getCurrentStage().id, autoPlay: true });
      }
      collectibles.push({
        x: Math.min(W - 140, plane.x + 260),
        baseY: Math.max(100, Math.min(PLAY_H - 100, plane.y)),
        y: Math.max(100, Math.min(PLAY_H - 100, plane.y)),
        vx: -40,
        vy: 0,
        cruiseSpeed: 55,
        steerTimer: 2.0,
        life: 0,
        maxLife: 18,
        type: kind,
        radius: 16,
        phase: 0,
        collected: false,
      });
    },
    saveOverrides(overridesObj) {
      try {
        localStorage.setItem(STUDIO_OVERRIDES_KEY, JSON.stringify(overridesObj || {}));
        return true;
      } catch {
        return false;
      }
    },
    loadOverrides() {
      try {
        const raw = localStorage.getItem(STUDIO_OVERRIDES_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    },
    resetAllOverrides() {
      localStorage.removeItem(STUDIO_OVERRIDES_KEY);
      applyStudioOverridesObject(STUDIO_DEFAULTS);
      if (window.WarbirdScene3D && window.WarbirdScene3D.applyStudioVisuals) {
        window.WarbirdScene3D.applyStudioVisuals(null);
      }
      refreshStartScreenUI();
      renderGarage();
      updateFlightHUD();
    },
  };

  // Boot
  loadStudioOverridesOnBoot();
  applyFullscreenPreference(false);
  setupCanvasDPI();
  initBackdrop();
  updateMuteUI();
  updateSettingsUI();
  checkOrientation();
  openStartScreen();
  requestAnimationFrame(loop);
})();
