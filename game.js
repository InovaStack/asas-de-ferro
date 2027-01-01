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
  const hudStageName = document.getElementById("hudStageName");
  const stageProgressBar = document.getElementById("stageProgressBar");
  const hudStageProgress = document.getElementById("hudStageProgress");
  const scoreValueEl = document.getElementById("scoreValue");
  const multiplierBadge = document.getElementById("multiplierBadge");
  const shieldBadge = document.getElementById("shieldBadge");
  const weaponBadge = document.getElementById("weaponBadge");
  const dogfightVitals = document.getElementById("dogfightVitals");
  const hudHpHearts = document.getElementById("hudHpHearts");
  const hudRocketCount = document.getElementById("hudRocketCount");
  const hudCollectCount = document.getElementById("hudCollectCount");
  const hudCoinCount = document.getElementById("hudCoinCount");

  const mobileControlsLayer = document.getElementById("mobileControlsLayer");
  const virtualJoystick = document.getElementById("virtualJoystick");
  const joystickKnob = document.getElementById("joystickKnob");
  const classicFlapBtn = document.getElementById("classicFlapBtn");
  const autoFireToggleBtn = document.getElementById("autoFireToggleBtn");
  const dogfightActionPad = document.getElementById("dogfightActionPad");
  const dogfightRocketBtn = document.getElementById("dogfightRocketBtn");
  const touchRocketCount = document.getElementById("touchRocketCount");
  const dogfightFireBtn = document.getElementById("dogfightFireBtn");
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
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const readyOverlay = document.getElementById("readyOverlay");
  const readyStageTag = document.getElementById("readyStageTag");
  const readyStageGoal = document.getElementById("readyStageGoal");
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

  // Physics & horizontal widescreen constants
  const GRAVITY = 1120;
  const FLAP_IMPULSE = -365;
  const MAX_FALL_SPEED = 560;
  const OBSTACLE_WIDTH = 78;
  const OBSTACLE_SPACING = 310;

  // 5 Historical WWII Stages
  const STAGES = [
    {
      id: 1,
      shortName: "França",
      name: "França · Normandia & Paris",
      landmark: "france",
      defenseStyle: "bunker",
      weather: "clear",
      targetSectors: 16,
      baseSpeed: 238,
      gap: 178,
      flakRate: 2.2,
      skyTop: [46, 68, 96],
      skyMid: [112, 95, 92],
      skyLow: [198, 128, 76],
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
      targetSectors: 20,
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
      targetSectors: 22,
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
      targetSectors: 24,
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

  // Aircraft Liveries (Garage with Coin Prices)
  const LIVERIES = [
    {
      id: "spitfire",
      name: "Spitfire Oliva",
      desc: "Camuflagem padrão aliada com listras de invasão.",
      price: 0,
      top: "#657550",
      mid: "#4a573b",
      belly: "#8c9684",
      wing: "#576746",
      spinner: "#d4a84f",
      spinnerTip: "#b6342c",
      sharkTeeth: false,
    },
    {
      id: "shark",
      name: "Tubarão do Pacífico",
      desc: "Aço naval azulado com pintura de mandíbula no nariz.",
      price: 80,
      top: "#4a657d",
      mid: "#364b5e",
      belly: "#a3aeb8",
      wing: "#3f576d",
      spinner: "#d9503b",
      spinnerTip: "#f2ebd9",
      sharkTeeth: true,
    },
    {
      id: "crimson",
      name: "Barão Escarlate",
      desc: "Fuselagem carmesim com detalhes em ouro de combate.",
      price: 160,
      top: "#9c3028",
      mid: "#75221d",
      belly: "#423a39",
      wing: "#872922",
      spinner: "#f2cb72",
      spinnerTip: "#1e1a18",
      sharkTeeth: false,
    },
    {
      id: "nighthawk",
      name: "Falcão Noturno",
      desc: "Pintura tática preta para ataques noturnos.",
      price: 250,
      top: "#333840",
      mid: "#22262c",
      belly: "#17191e",
      wing: "#2b3038",
      spinner: "#d4a84f",
      spinnerTip: "#3b424c",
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
      top: "#333c48",
      bot: "#1d222a",
      accent: "#ff7256",
      wingSpan: 90,
    },
    {
      name: "Junkers Ju 290 Desert",
      top: "#947c4f",
      bot: "#59482c",
      accent: "#f2cb72",
      wingSpan: 92,
    },
    {
      name: "Junkers Ju 390 Inverno",
      top: "#6b7782",
      bot: "#363e47",
      accent: "#8fd4ff",
      wingSpan: 96,
    },
    {
      name: "Messerschmitt Me 264 Amerika",
      top: "#3b282e",
      bot: "#1d1417",
      accent: "#ff5a36",
      wingSpan: 102,
    },
  ];

  // Collectibles
  const ITEM_TYPES = {
    coin: { label: "Moeda de Ouro", points: 25, coins: 10, symbol: "¢", color: "#ffd85e", ring: "#fff1a8", textColor: "#ffe47a" },
    medal: { label: "Estrela de Honra", points: 100, coins: 5, symbol: "★", color: "#ffd65c", ring: "#f2a93b", textColor: "#ffe78f" },
    combo: { label: "Rádio Tático 2X", points: 150, coins: 5, symbol: "2X", color: "#ff8c42", ring: "#ffd275", textColor: "#ffbe73" },
    shield: { label: "Escudo Protetor", points: 50, coins: 5, symbol: "🛡", color: "#5ec2f7", ring: "#bdeaff", textColor: "#8fe0ff" },
    repair: { label: "Kit de Reparo", points: 75, coins: 5, symbol: "✚", color: "#68d97c", ring: "#d4ffdc", textColor: "#9ef5ae" },
    spread: { label: "Tiro Triplo + Foguete", points: 100, coins: 8, symbol: "⚡", color: "#ff7854", ring: "#ffd4c2", textColor: "#ffb8a1" },
    cannon: { label: "Canhão 20mm", points: 100, coins: 8, symbol: "◆", color: "#79a8ff", ring: "#d1e3ff", textColor: "#a8c7ff" },
    rapid: { label: "Rajada Rápida", points: 100, coins: 8, symbol: "◈", color: "#5ce6d0", ring: "#c7fff5", textColor: "#96fff0" },
    ace: { label: "Insígnia de Ás", points: 300, coins: 20, symbol: "✠", color: "#ff5c4d", ring: "#ffd1c7", textColor: "#ff9b8f" },
  };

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

  // Web Audio Engine
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.noiseBuffer = null;
    }

    ensureContext() {
      if (saveData.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        const len = this.ctx.sampleRate;
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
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
      const now = ac.currentTime;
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
        gain.connect(ac.destination);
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
      bGain.connect(ac.destination);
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

  // Dogfight (Combate Aéreo) state
  let activeMode = "classic"; // 'classic' | 'dogfight'
  let playerHp = 3;
  const maxPlayerHp = 3;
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
  const MAX_ACTIVE_COLLECTIBLES = 2;
  let wave = 1;
  let waveKills = 0;
  let waveTarget = 20;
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

  let lastTime = 0;
  let elapsed = 0;
  let gameOverAt = 0;
  let shakeTime = 0;
  let shakeStrength = 0;
  let planeDestroyed = false;
  let crashRevealTimer = 0;
  let crashSmokeTimer = 0;

  const plane = {
    x: 240,
    y: PLAY_H * 0.46,
    vy: 0,
    rotation: 0,
    crashRoll: 0,
    propPhase: 0,
    radiusX: 24,
    radiusY: 12,
  };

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
    clouds = Array.from({ length: 11 }, (_, i) => ({
      x: i * 115 + Math.random() * 50,
      y: 45 + Math.random() * 210,
      w: 80 + Math.random() * 80,
      h: 22 + Math.random() * 14,
      speed: 14 + Math.random() * 18,
      alpha: 0.14 + Math.random() * 0.16,
    }));

    distantBombers = Array.from({ length: 5 }, (_, i) => ({
      x: 110 + i * 220,
      y: 75 + (i % 3) * 46,
      speed: 18 + i * 4,
      scale: 0.65 + (i % 3) * 0.14,
    }));

    searchlights = [
      { x: 140, angle: -0.36, dir: 1, speed: 0.42, width: 78 },
      { x: 430, angle: 0.08, dir: -1, speed: 0.34, width: 72 },
      { x: 720, angle: -0.14, dir: 1, speed: 0.38, width: 76 },
      { x: 990, angle: 0.34, dir: -1, speed: 0.4, width: 80 },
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
      { x: 110, y: 150, z: -155, scale: 0.92, phase: 0.4 },
      { x: 315, y: 108, z: -135, scale: 1.15, phase: 1.7 },
      { x: 470, y: 195, z: -265, scale: 0.72, phase: 3.1 },
      { x: 980, y: 215, z: -175, scale: 1.02, phase: 4.5 },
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

    // 1. Tethered Silver Barrage Balloons swaying gently
    for (const bl of bgWar.balloons) {
      bl.x -= scrollSpeed * 0.24 * dt;
      bl.phase += dt * 1.4;
      if (bl.x < -120) bl.x = W + 120;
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
        bgWar.tracers.splice(i, 1);
      }
    }

    // 6. Background Explosions & Lingering City Ground Fires/Smoke
    for (let i = bgWar.explosions.length - 1; i >= 0; i--) {
      const ex = bgWar.explosions[i];
      ex.life += dt;
      ex.x -= scrollSpeed * 0.25 * dt;
      if (ex.life >= ex.maxLife) bgWar.explosions.splice(i, 1);
    }

    for (let i = bgWar.groundFires.length - 1; i >= 0; i--) {
      const gf = bgWar.groundFires[i];
      gf.x -= scrollSpeed * 0.3 * dt;
      if (gf.x < -90) gf.x = W + 90;
      if (gf.maxLife) {
        gf.life += dt;
        if (gf.life >= gf.maxLife) {
          bgWar.groundFires.splice(i, 1);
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
      if (sm.life >= sm.maxLife) bgWar.smoke.splice(i, 1);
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
    const showControls = saveData.touchControls !== false && state === "playing";
    mobileControlsLayer.classList.toggle("hidden", !showControls);

    const isDogfight = activeMode === "dogfight";
    virtualJoystick.classList.toggle("hidden", !(showControls && isDogfight));
    dogfightActionPad.classList.toggle("hidden", !(showControls && isDogfight));
    autoFireToggleBtn.classList.toggle("hidden", !(showControls && isDogfight));
    classicFlapBtn.classList.toggle("hidden", !(showControls && !isDogfight));
    classicFireBtn.classList.toggle("hidden", !(showControls && !isDogfight));

    const autoOn = Boolean(saveData.autoFire);
    autoFireToggleBtn.classList.toggle("active", autoOn);
    autoFireToggleBtn.textContent = autoOn ? "AUTO-TIRO: ON" : "AUTO-TIRO: OFF";
  }

  function updateFlightHUD() {
    const st = getCurrentStage();
    setTextCached(scoreValueEl, "score", String(score));
    setTextCached(hudCollectCount, "collect", `★ ${collectedCount}`);
    setTextCached(hudCoinCount, "coins", `🪙 ${runCoins}`);
    syncMobileControlsVisibility();

    if (activeMode === "dogfight") {
      setTextCached(hudStageName, "stageName", `FASE ${st.id} · ${st.shortName.toUpperCase()}`);
      if (Number.isFinite(waveTarget)) {
        const pct = Math.min(100, (waveKills / waveTarget) * 100);
        const pctStr = `${pct}%`;
        if (hudCache.barW !== pctStr) {
          hudCache.barW = pctStr;
          stageProgressBar.style.width = pctStr;
        }
        setTextCached(
          hudStageProgress,
          "stageProg",
          bossSpawnedInWave ? `${waveKills}/${waveTarget} · CHEFE` : `${waveKills}/${waveTarget} abates`
        );
      } else {
        if (hudCache.barW !== "100%") {
          hudCache.barW = "100%";
          stageProgressBar.style.width = "100%";
        }
        setTextCached(hudStageProgress, "stageProg", `${waveKills} abates · ∞`);
      }

      dogfightVitals.classList.remove("hidden");
      setTextCached(
        hudHpHearts,
        "hearts",
        "♥".repeat(Math.max(0, playerHp)) + "♡".repeat(Math.max(0, maxPlayerHp - playerHp))
      );
      setTextCached(hudRocketCount, "rockets", `🚀 ${rockets}`);
      setTextCached(touchRocketCount, "touchRockets", `FOGUETE (${rockets})`);
      weaponBadge.classList.remove("hidden");
      const wSpec = WEAPON_SYSTEMS[activeWeapon] || WEAPON_SYSTEMS.standard;
      setTextCached(
        weaponBadge,
        "weapon",
        weaponTimer > 0 && activeWeapon !== "standard"
          ? `${wSpec.label} · ${Math.ceil(weaponTimer)}s`
          : wSpec.label
      );
    } else {
      dogfightVitals.classList.add("hidden");
      weaponBadge.classList.add("hidden");
      setTextCached(hudStageName, "stageName", `FASE ${st.id} · ${st.shortName.toUpperCase()}`);
      if (Number.isFinite(st.targetSectors)) {
        const pct = Math.min(100, (stageSectors / st.targetSectors) * 100);
        const pctStr = `${pct}%`;
        if (hudCache.barW !== pctStr) {
          hudCache.barW = pctStr;
          stageProgressBar.style.width = pctStr;
        }
        setTextCached(hudStageProgress, "stageProg", `${stageSectors}/${st.targetSectors}`);
      } else {
        if (hudCache.barW !== "100%") {
          hudCache.barW = "100%";
          stageProgressBar.style.width = "100%";
        }
        setTextCached(hudStageProgress, "stageProg", `${stageSectors} · ∞`);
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
    return Number.isFinite(stageObj.targetSectors) ? stageObj.targetSectors + 4 : Infinity;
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

    plane.x = activeMode === "dogfight" ? 180 : 240;
    plane.y = PLAY_H * 0.46;
    plane.vy = 0;
    plane.rotation = 0;
    plane.crashRoll = 0;
    planeDestroyed = false;
    crashRevealTimer = 0;
    crashSmokeTimer = 0;
    obstacles = [];
    collectibles = [];
    particles = [];
    enemyDebris = [];
    floatingTexts = [];
    flakBursts = [];
    phaseBanner.classList.add("hidden");

    const st = getCurrentStage();
    state = "ready";
    if (activeMode === "dogfight") {
      readyStageTag.textContent = `COMBATE AÉREO · FASE ${st.id} (${st.name.toUpperCase()})`;
      readyStageGoal.textContent = Number.isFinite(waveTarget)
        ? `Meta: abata ${waveTarget} inimigos (e o chefe!) para avançar. WASD/Setas voa · Espaço/Clique atira · Shift foguete.`
        : "Fase Final Infinita: enfrente todos os esquadrões e acumule moedas!";
    } else {
      readyStageTag.textContent = `FASE ${st.id} · ${st.name.toUpperCase()}`;
      readyStageGoal.textContent = Number.isFinite(st.targetSectors)
        ? `Meta: ${st.targetSectors} setores. Atire com F/Shift/Botão Direito para destruir barreiras e inimigos!`
        : "Modo Infinito: quebre barreiras, abata inimigos e junte moedas!";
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
    state = "playing";
    hideCombatOverlays();
    syncMobileControlsVisibility();
    updatePauseUI();
    if (activeMode === "dogfight") {
      spawnEnemy("scout");
    } else {
      spawnObstacle(W + 80);
      spawnObstacle(W + 80 + OBSTACLE_SPACING);
      spawnObstacle(W + 80 + OBSTACLE_SPACING * 2);
      flap();
    }
  }

  function chooseItemType() {
    const canPowerup = sectorsSincePowerup >= 5 && powerupDropCooldown <= 0;
    if (!canPowerup) {
      return Math.random() < 0.78 ? "coin" : "medal";
    }
    const roll = Math.random();
    if (roll < 0.48) return "coin";
    if (roll < 0.68 && !hasShield) return "shield";
    if (roll < 0.85) return "combo";
    if (roll < 0.95) return "medal";
    return "ace";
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
      } else if (hazardRoll < 0.54) {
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

    // Controlled Voo Rasante item pacing: never flood consecutive pillars, max 2 items active
    const allowClassicSpawn =
      collectibles.length < MAX_ACTIVE_COLLECTIBLES &&
      sectorsSinceItem >= 2 &&
      (sectorsSinceItem >= 3 || Math.random() < 0.45);

    if (allowClassicSpawn) {
      const inGap = !barricade && !enemy && (!prevObs || Math.random() < 0.42);
      const itemType = chooseItemType();
      sectorsSinceItem = 0;
      if (itemType === "shield" || itemType === "combo" || itemType === "ace") {
        sectorsSincePowerup = 0;
        powerupDropCooldown = 7.5;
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

      collectibles.push({
        x: itemX,
        baseY: itemY,
        y: itemY,
        type: itemType,
        radius: 15,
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
              const pts = addPoints(120);
              const c = awardCoins(10);
              emitBurst(
                obs.x + OBSTACLE_WIDTH * 0.5,
                (obs.gapTop + obs.gapBottom) * 0.5,
                ["#c99c58", "#735838", "#ffd85e", "#4a4e47"],
                24,
                190
              );
              addFloatingText(obs.x + 38, (obs.gapTop + obs.gapBottom) * 0.5, `+${pts} · +${c}🪙`, "#ffd86b");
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
              const pts = addPoints(150);
              const c = awardCoins(15);
              spawnEnemyWreckage(ex, ey, "scout", null);
              addFloatingText(ex, ey - 16, `+${pts} · +${c}🪙`, "#ffd86b");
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
    if (kind === "heavy_gunship") return { top: "#3a4a57", bot: "#222b33" };
    if (kind === "stuka") return { top: "#7d744d", bot: "#4c472f" };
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
    if (state !== "playing") return;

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
    medalBadgeEl.className = `medal ${medal.cls}`;
    medalBadgeEl.textContent = medal.symbol;
    medalTitleEl.textContent = medal.title;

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
    for (let i = collectibles.length - 1; i >= 0; i--) {
      const item = collectibles[i];
      item.x -= speed * dt;
      item.phase += dt * 4.5;
      item.y = item.baseY + Math.sin(item.phase) * 7;

      const dx = plane.x - item.x;
      const dy = plane.y - item.y;
      const dist = Math.hypot(dx, dy);

      if (magnetRange > 0 && dist < magnetRange && dist > 1) {
        item.x += (dx / dist) * 260 * dt;
        item.baseY += (dy / dist) * 260 * dt;
        item.y = item.baseY;
      }

      const hitDist = item.radius + 24;
      if (!item.collected && dist <= hitDist) {
        item.collected = true;
        collectedCount += 1;
        const spec = ITEM_TYPES[item.type];
        const gained = addPoints(spec.points);
        const coinsGained = awardCoins(spec.coins || 5);

        if (item.type === "coin") {
          addFloatingText(item.x, item.y - 14, `+${coinsGained} 🪙`, spec.textColor);
          // Clean, bright golden starburst & luminous halo burst on coin pickup
          emitBurst(item.x, item.y, ["#fff6bd", "#ffffff", "#ffe26a", "#ffd147"], 20, 145);
        } else if (item.type === "combo") {
          multiplierTimer = 8.0;
          addFloatingText(item.x, item.y - 14, `+${gained} · 2X!`, spec.textColor);
        } else if (item.type === "shield") {
          hasShield = true;
          addFloatingText(item.x, item.y - 14, `+${gained} · ESCUDO!`, spec.textColor);
        } else if (item.type === "repair") {
          if (activeMode === "dogfight") {
            playerHp = Math.min(maxPlayerHp, playerHp + 1);
          }
          addFloatingText(item.x, item.y - 14, `+${gained} · +1 REPARO!`, spec.textColor);
        } else if (item.type === "spread" || item.type === "cannon" || item.type === "rapid") {
          if (activeWeapon === item.type) {
            weaponTimer = Math.min(12.0, weaponTimer + 5.0);
          } else {
            activeWeapon = item.type;
            weaponTimer = 9.5;
          }
          if (rockets < 4) rockets += 1;
          addFloatingText(item.x, item.y - 14, `${WEAPON_SYSTEMS[item.type].label}!`, spec.textColor);
        } else {
          addFloatingText(item.x, item.y - 14, `+${gained} · +${coinsGained}🪙`, spec.textColor);
        }

        if (item.type !== "coin") {
          emitBurst(item.x, item.y, [spec.color, spec.ring, "#ffffff"], 14, 120);
        }
        sfx.playCollect(item.type);
        updateFlightHUD();
        collectibles.splice(i, 1);
        continue;
      }

      if (item.x < -40) collectibles.splice(i, 1);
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
    const spec = WEAPON_SYSTEMS[activeWeapon] || WEAPON_SYSTEMS.standard;
    fireCooldown = spec.cooldown;

    const muzzleX = plane.x + 28;
    const muzzleY = plane.y + 2;
    const baseDmg = getBulletDamage();

    if (activeWeapon === "spread") {
      for (const ang of [-0.18, 0, 0.18]) {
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
          x: muzzleX,
          y: muzzleY + dy,
          vx: 720,
          vy: 0,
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
      playerBullets.push({
        x: muzzleX,
        y: muzzleY + (Math.random() - 0.5) * 6,
        vx: Math.cos(jitter) * 920,
        vy: Math.sin(jitter) * 920,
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
        vx: 780,
        vy: 0,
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
    rocketCooldown = 0.45;
    playerBullets.push({
      x: plane.x + 24,
      y: plane.y + 6,
      vx: 540,
      vy: 0,
      damage: 7,
      isRocket: true,
      life: 0,
    });
    triggerMuzzleFlash("rocket", 0.12);
    emitExhaust(6, true);
    sfx.playRocket();
    updateFlightHUD();
  }

  function damagePlayer() {
    if (invulnTimer > 0 || state !== "playing") return;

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

    playerHp -= 1;
    invulnTimer = 1.35;
    if (saveData.shake) {
      shakeTime = 0.26;
      shakeStrength = 8;
    }
    emitBurst(plane.x, plane.y, ["#ff6959", "#ffb347", "#4b4e4a"], 20, 175);
    addFloatingText(plane.x, plane.y - 26, "-1 INTEGRIDADE!", "#ff8f84");
    sfx.playEnemyHit();
    updateFlightHUD();

    if (playerHp <= 0) {
      triggerGameOver();
    }
  }

  function dropCombatItem(x, y, guaranteed = false, baseChance = 0.22) {
    if (collectibles.length >= MAX_ACTIVE_COLLECTIBLES + (guaranteed ? 1 : 0)) return;
    if (!guaranteed) {
      if (combatDropCooldown > 0) return;
      if (Math.random() > baseChance) return;
    }

    const canPowerup = powerupDropCooldown <= 0 || guaranteed;
    const roll = Math.random();
    let itemType = "coin";

    if (!canPowerup) {
      itemType = roll < 0.72 ? "coin" : "medal";
    } else if (roll < 0.44) {
      itemType = "coin";
    } else if (roll < 0.54) {
      itemType = "spread";
    } else if (roll < 0.64) {
      itemType = "cannon";
    } else if (roll < 0.73) {
      itemType = "rapid";
    } else if (roll < 0.83 && !hasShield) {
      itemType = "shield";
    } else if (roll < 0.92 && playerHp < maxPlayerHp) {
      itemType = "repair";
    } else if (roll < 0.97) {
      itemType = "combo";
    } else {
      itemType = "ace";
    }

    // Avoid redundant weapon drop if already carrying same weapon with ample time left
    if (itemType === activeWeapon && weaponTimer > 4.5) {
      itemType = "coin";
    }

    combatDropCooldown = guaranteed ? 2.0 : 3.6;
    if (itemType !== "coin" && itemType !== "medal") {
      powerupDropCooldown = guaranteed ? 6.5 : 10.0;
    }

    const safeX = Math.max(80, Math.min(W - 80, x));
    const safeY = Math.max(76, Math.min(PLAY_H - 70, y));

    collectibles.push({
      x: safeX,
      baseY: safeY,
      y: safeY,
      type: itemType,
      radius: 15,
      phase: Math.random() * Math.PI * 2,
      collected: false,
    });
  }

  function destroyEnemy(idx) {
    const en = enemies[idx];
    const gained = addPoints(en.points);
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
    addFloatingText(en.x, en.y - 18, `+${gained} · +${coinsGained}🪙`, "#ffe78f");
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
        playerHp = Math.min(maxPlayerHp, playerHp + 1);
        const stageBonus = 250 * nextStage.id;
        const stageCoins = awardCoins(25 * nextStage.id);
        score += stageBonus;

        phaseBannerKicker.textContent = "CHEFE DERROTADO · NOVA FASE";
        phaseBannerTitle.textContent = `FASE ${nextStage.id} · ${nextStage.name.toUpperCase()}`;
        phaseBannerBonus.textContent = `+${stageBonus} PTS · +${stageCoins} MOEDAS · +1 HP`;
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

    // Periodic sky supply crate (controlled spacing, max 2 items active)
    supplySpawnTimer -= dt;
    if (supplySpawnTimer <= 0) {
      supplySpawnTimer = 14.5 + Math.random() * 4.5;
      if (collectibles.length < MAX_ACTIVE_COLLECTIBLES) {
        dropCombatItem(W - 40, 90 + Math.random() * (PLAY_H - 180), true);
      }
    }

    // Player movement via keyboard, virtual analog joystick, or canvas pointer drag
    let moveX = 0;
    let moveY = 0;
    if (keysDown.has("KeyW") || keysDown.has("ArrowUp")) moveY -= 1;
    if (keysDown.has("KeyS") || keysDown.has("ArrowDown")) moveY += 1;
    if (keysDown.has("KeyA") || keysDown.has("ArrowLeft")) moveX -= 1;
    if (keysDown.has("KeyD") || keysDown.has("ArrowRight")) moveX += 1;

    const moveSpeed = 340;
    if (moveX !== 0 || moveY !== 0) {
      const len = Math.hypot(moveX, moveY);
      plane.x += (moveX / len) * moveSpeed * dt;
      plane.y += (moveY / len) * moveSpeed * dt;
      plane.vy = (moveY / len) * 220;
    } else if (joyState.pointerId !== null && (joyState.x !== 0 || joyState.y !== 0)) {
      plane.x += joyState.x * moveSpeed * dt;
      plane.y += joyState.y * moveSpeed * dt;
      plane.vy = joyState.y * 230;
    } else if (pointerState.active) {
      const dx = pointerState.x - plane.x;
      const dy = pointerState.y - plane.y;
      plane.x += dx * Math.min(1, dt * 10);
      plane.y += dy * Math.min(1, dt * 10);
      plane.vy = Math.max(-240, Math.min(240, dy * 4));
      firePlayerWeapons();
    } else {
      plane.vy *= Math.max(0, 1 - dt * 10);
    }

    if (
      fireHoldPointerId !== null ||
      saveData.autoFire ||
      keysDown.has("Space") ||
      keysDown.has("KeyJ")
    ) {
      firePlayerWeapons();
    }

    plane.x = Math.max(46, Math.min(W * 0.68, plane.x));
    plane.y = Math.max(36, Math.min(PLAY_H - 26, plane.y));
    const targetRot = Math.max(-0.35, Math.min(0.35, plane.vy / 520));
    plane.rotation += (targetRot - plane.rotation) * Math.min(1, dt * 12);

    // Spawn enemy waves gradually + stationary Boss per phase
    const stageId = getCurrentStage().id;
    const activeBoss = enemies.find((e) => e.kind === "bomber");
    enemySpawnTimer -= dt;
    if (!activeBoss && enemySpawnTimer <= 0) {
      const nearPhaseEnd = !Number.isFinite(waveTarget)
        ? runKills > 0 && runKills % 24 === 0
        : waveKills >= waveTarget - 1;

      if (nearPhaseEnd && !bossSpawnedInWave) {
        bossSpawnedInWave = true;
        spawnEnemy("bomber");
        const bossSpec = BOSS_SPECS[Math.min(BOSS_SPECS.length - 1, stageId - 1)];
        addFloatingText(W * 0.62, 94, `CHEFE: ${bossSpec.name.toUpperCase()}!`, "#ff8f84");
      } else {
        const progress = Number.isFinite(waveTarget)
          ? waveKills / Math.max(1, waveTarget)
          : Math.min(1, (runKills % 24) / 24);
        const maxEnemies = progress < 0.35 ? 2 : progress < 0.7 ? 3 : stageId >= 5 ? 5 : 4;
        const spawnGap = progress < 0.35 ? 2.35 : progress < 0.7 ? 1.8 : 1.4;
        if (enemies.length < maxEnemies) {
          spawnEnemy();
        }
        enemySpawnTimer = Math.max(1.05, spawnGap - (stageId - 1) * 0.08);
      }
    }

    // Update player projectiles
    for (let i = playerBullets.length - 1; i >= 0; i--) {
      const b = playerBullets[i];
      b.life += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.isRocket) {
        if (Math.random() < dt * 55) {
          emitProjectileTrail(
            b.x - 14,
            b.y + (Math.random() - 0.5) * 3,
            Math.random() < 0.72 ? "#d8d8d8" : "#b8bcc2",
            4.6 + Math.random() * 2.4,
            0.34,
            -95,
            (Math.random() - 0.5) * 28,
            -12
          );
        }
        if (Math.random() < dt * 36) {
          emitProjectileTrail(
            b.x - 12,
            b.y + (Math.random() - 0.5) * 2,
            Math.random() < 0.5 ? "#ffae42" : "#ff622e",
            2.8 + Math.random() * 1.6,
            0.16,
            -130,
            (Math.random() - 0.5) * 38
          );
        }
      } else if (b.style === "cannon" && Math.random() < dt * 28) {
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
                const wpPts = addPoints(150);
                const wpCoins = awardCoins(12);
                emitBurst(wx, wy, ["#ff5a36", "#ffae42", "#ffe28a", "#262825"], 28, 210);
                spawnWeakPointDebris(wx, wy);
                addFloatingText(wx, wy - 18, `${wp.label} DESTRUÍDO! +${wpPts} · +${wpCoins}🪙`, "#ffd86b");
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

      if (hit || b.x > W + 40 || b.y < -20 || b.y > PLAY_H + 20) {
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
          const engOffY = Math.random() < 0.5 ? -44 : 44;
          emitProjectileTrail(
            en.x - 10,
            en.y + engOffY + (Math.random() - 0.5) * 8,
            "#d8d8d8",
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
      } else if (en.kind === "stuka") {
        en.x += en.vx * dt;
        en.y += Math.sin(en.phase * 1.2) * 55 * dt + en.vy * dt;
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
        enemyBullets.splice(i, 1);
        damagePlayer();
        continue;
      }

      if (eb.x < -30 || eb.x > W + 30 || eb.y < -20 || eb.y > PLAY_H + 20) {
        enemyBullets.splice(i, 1);
      }
    }

    updateCollectibles(dt, 140);
  }

  function update(dt) {
    elapsed += dt;
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (muzzleFlash.timer > 0) muzzleFlash.timer = Math.max(0, muzzleFlash.timer - dt);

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
      state === "gameover" || planeDestroyed
        ? 0
        : state === "dying"
          ? 140
          : state === "playing"
            ? getCurrentSpeed()
            : 105;

    groundOffset = (groundOffset + scrollSpeed * dt) % 48;
    skylineOffset = (skylineOffset + scrollSpeed * 0.22 * dt) % W;

    for (const cloud of clouds) {
      cloud.x -= (cloud.speed + scrollSpeed * 0.12) * dt;
      if (cloud.x + cloud.w < -30) {
        cloud.x = W + 40 + Math.random() * 60;
        cloud.y = 45 + Math.random() * 210;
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
      plane.y = PLAY_H * 0.46 + Math.sin(elapsed * 3.1) * 10;
      plane.rotation = Math.sin(elapsed * 3.1) * 0.06;
      plane.propPhase += dt * 42;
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

    plane.vy = Math.min(MAX_FALL_SPEED, plane.vy + GRAVITY * dt);
    plane.y += plane.vy * dt;

    const targetRot =
      plane.vy < 0
        ? Math.max(-0.46, (plane.vy / Math.abs(FLAP_IMPULSE)) * 0.42)
        : Math.min(1.05, (plane.vy / MAX_FALL_SPEED) * 1.05);
    plane.rotation += (targetRot - plane.rotation) * Math.min(1, dt * 11);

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
        const gained = addPoints(50);
        const coinBonus = awardCoins(5);
        addFloatingText(plane.x + 14, plane.y - 22, `+${gained} · +${coinBonus}🪙`, "#f5e9c8");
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
        particles.splice(i, 1);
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
        enemyDebris.splice(i, 1);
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
      if (ft.life >= ft.maxLife) floatingTexts.splice(i, 1);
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

  function drawSky() {
    const st = getCurrentStage();
    const grad = ctx.createLinearGradient(0, 0, 0, PLAY_H);
    grad.addColorStop(0, toRgb(st.skyTop));
    grad.addColorStop(0.62, toRgb(st.skyMid));
    grad.addColorStop(1, toRgb(st.skyLow));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, PLAY_H);

    if (saveData.fx) {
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
        const by = bl.y + Math.sin(bl.phase) * 7;
        ctx.strokeStyle = "rgba(30, 34, 38, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bl.x, by + 12 * bl.scale);
        ctx.lineTo(bl.x - 10, PLAY_H);
        ctx.stroke();

        ctx.fillStyle = "#b8bec4";
        ctx.beginPath();
        ctx.ellipse(bl.x, by, 26 * bl.scale, 13 * bl.scale, 0, 0, Math.PI * 2);
        ctx.fill();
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
    for (const item of collectibles) {
      const spec = ITEM_TYPES[item.type];
      const pulse = 1 + Math.sin(item.phase * 1.4) * 0.1;

      ctx.save();
      ctx.translate(item.x, item.y);

      if (item.type === "coin") {
        // Winged Military Merit 1944 Medallion Coin (2D fallback)
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 24 * pulse);
        aura.addColorStop(0, "rgba(255, 244, 178, 0.72)");
        aura.addColorStop(1, "rgba(255, 210, 80, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 24 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#9c7838";
        ctx.strokeStyle = "#f2d388";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spread wings
        ctx.fillStyle = "#e3c176";
        ctx.fillRect(-11, -3, 22, 5);
        // Central blue-white-red roundel + star
        ctx.fillStyle = "#204070";
        ctx.beginPath();
        ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#efe8d4";
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#b43229";
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff2a8";
        ctx.font = "900 8px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("★", 0, 0.5);
        ctx.restore();
        continue;
      }

      ctx.fillStyle = spec.color;
      ctx.globalAlpha = 0.22;
      ctx.beginPath();
      ctx.arc(0, 0, item.radius * 1.45 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#1b2019";
      ctx.beginPath();
      ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 2.6;
      ctx.strokeStyle = spec.ring;
      ctx.stroke();

      ctx.fillStyle = spec.color;
      ctx.beginPath();
      ctx.arc(0, 0, item.radius - 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1b160c";
      ctx.font = item.type === "combo" ? "900 11px Segoe UI, sans-serif" : "900 13px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(spec.symbol, 0, 1);

      ctx.restore();
    }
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

      // Broken metal fragment silhouette
      ctx.fillStyle = d.color;
      ctx.strokeStyle = "#141618";
      ctx.lineWidth = 1.4;
      if (d.part === "wing") {
        ctx.fillRect(-13, -3.5, 26, 7);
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
      } else {
        ctx.fillRect(-9, -4, 18, 8);
        ctx.strokeRect(-9, -4, 18, 8);
      }
      ctx.restore();
    }
  }

  function drawFloatingTexts() {
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "900 14px Segoe UI, sans-serif";
    for (const ft of floatingTexts) {
      const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#101411";
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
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

    // Swept giant upper & lower wings (top-side & bottom-side tactical profile)
    ctx.fillStyle = en.hitFlash > 0 ? "#ffffff" : spec.bot;
    ctx.strokeStyle = "#121416";
    ctx.lineWidth = 2.2;

    // Upper wing
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.lineTo(-42, -span);
    ctx.lineTo(-10, -span);
    ctx.lineTo(28, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lower wing
    ctx.beginPath();
    ctx.moveTo(-12, 16);
    ctx.lineTo(-42, span);
    ctx.lineTo(-10, span);
    ctx.lineTo(28, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Outer propellers (4-engine silhouette)
    for (const ey of [-span * 0.82, span * 0.82]) {
      ctx.fillStyle = "#22252a";
      ctx.fillRect(-38, ey - 5, 22, 10);
      const b = 12 * Math.sin(elapsed * 38 + ey);
      ctx.strokeStyle = "#181a1c";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-40, ey - b);
      ctx.lineTo(-40, ey + b);
      ctx.stroke();
    }

    // Twin tail stabilizer & vertical fin
    ctx.fillStyle = en.hitFlash > 0 ? "#ffffff" : spec.top;
    ctx.strokeStyle = "#121416";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, -5);
    ctx.lineTo(86, -34);
    ctx.lineTo(54, -34);
    ctx.lineTo(38, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Giant Armored Fuselage
    const fuseGrad = ctx.createLinearGradient(0, -24, 0, 24);
    fuseGrad.addColorStop(0, en.hitFlash > 0 ? "#ffffff" : spec.top);
    fuseGrad.addColorStop(1, en.hitFlash > 0 ? "#f0f0f0" : spec.bot);
    ctx.fillStyle = fuseGrad;
    ctx.beginPath();
    ctx.moveTo(74, 4);
    ctx.quadraticCurveTo(46, -22, -16, -22);
    ctx.lineTo(-68, -12);
    ctx.quadraticCurveTo(-84, 0, -68, 14);
    ctx.lineTo(-14, 22);
    ctx.quadraticCurveTo(46, 20, 74, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cockpit glass & iron markings
    ctx.fillStyle = "#d97b54";
    ctx.beginPath();
    ctx.moveTo(-36, -16);
    ctx.quadraticCurveTo(-52, -24, -64, -10);
    ctx.lineTo(-34, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(14, -6);
    ctx.lineTo(28, -6);
    ctx.moveTo(21, -13);
    ctx.lineTo(21, 1);
    ctx.stroke();

    // Exposed Core Glow once all weak points are destroyed
    if (en.coreExposed) {
      const pulse = 0.6 + 0.4 * Math.sin(elapsed * 9);
      ctx.fillStyle = `rgba(255, 92, 62, ${0.35 + pulse * 0.4})`;
      ctx.beginPath();
      ctx.arc(-8, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffe28a";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-8, 0, 15 + pulse * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Weak Points (Engines & Central Turret)
    for (const wp of en.weakPoints) {
      const wx = wp.offsetX;
      const wy = wp.offsetY;
      if (wp.destroyed) {
        // Charred destroyed pod
        ctx.fillStyle = "#1b1918";
        ctx.beginPath();
        ctx.arc(wx, wy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5c3b28";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        // Active engine/turret pod
        ctx.fillStyle = wp.hitFlash > 0 ? "#ffffff" : "#3a3f46";
        ctx.strokeStyle = "#121416";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wx, wy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spinning prop on engine weak points
        if (wy !== 0) {
          const pb = 18 * Math.sin(elapsed * 45 + wy);
          ctx.strokeStyle = "#15171a";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(wx - 13, wy - pb);
          ctx.lineTo(wx - 13, wy + pb);
          ctx.stroke();
        }

        // Pulsing Tactical Target Reticle
        const ringR = 19 + Math.sin(elapsed * 7) * 3;
        ctx.strokeStyle = "#ff5c4d";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(wx, wy, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Mini HP bar next to weak point
        const pct = Math.max(0, wp.hp / wp.maxHp);
        ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
        ctx.fillRect(wx - 16, wy - 28, 32, 5);
        ctx.fillStyle = "#ffd65c";
        ctx.fillRect(wx - 15, wy - 27, 30 * pct, 3);
      }
    }

    ctx.restore();

    // Top-center Tactical Boss HUD Bar
    drawBossTacticalHud(en);
  }

  function drawBossTacticalHud(en) {
    const remaining = en.weakPoints.filter((p) => !p.destroyed).length;
    const barW = 340;
    const barX = W * 0.5 - barW * 0.5;
    const barY = 74;

    ctx.save();
    ctx.fillStyle = "rgba(14, 18, 15, 0.84)";
    ctx.strokeStyle = en.coreExposed ? "#ff6c56" : "#d4a84f";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(barX - 10, barY - 4, barW + 20, 40, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fff6df";
    ctx.font = "900 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`CHEFE: ${en.name.toUpperCase()}`, W * 0.5, barY + 10);

    // Hull HP bar
    const hullPct = Math.max(0, en.hp / en.maxHp);
    ctx.fillStyle = "#222624";
    ctx.fillRect(barX, barY + 16, barW, 8);
    ctx.fillStyle = en.coreExposed ? "#ff5c4d" : "#58b4e6";
    ctx.fillRect(barX + 1, barY + 17, (barW - 2) * hullPct, 6);

    ctx.fillStyle = en.coreExposed ? "#9ae68f" : "#ffd86b";
    ctx.font = "800 10px Segoe UI, sans-serif";
    ctx.fillText(
      en.coreExposed
        ? "BLINDAGEM QUEBRADA! DESTRUA A FUSELAGEM!"
        : `PLANO DE ATAQUE: DESTRUA OS ALVOS (${remaining} RESTANTES)`,
      W * 0.5,
      barY + 34
    );
    ctx.restore();
  }

  function drawStyledPlayerBullet2D(b) {
    const ang = Math.atan2(b.vy || 0, b.vx || 1);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(ang);

    if (b.isRocket) {
      // Layered exhaust flame
      const fl = 9 + Math.sin(elapsed * 48) * 3;
      const g = ctx.createRadialGradient(-10, 0, 1, -10, 0, 13);
      g.addColorStop(0, "rgba(255, 245, 210, 0.95)");
      g.addColorStop(0.45, "rgba(255, 138, 42, 0.7)");
      g.addColorStop(1, "rgba(255, 90, 24, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(-10, 0, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ff7c29";
      ctx.beginPath();
      ctx.moveTo(-8, -3.5);
      ctx.lineTo(-8 - fl, 0);
      ctx.lineTo(-8, 3.5);
      ctx.closePath();
      ctx.fill();

      // Tail fins
      ctx.fillStyle = "#485058";
      ctx.fillRect(-9, -6, 5, 12);
      // Metallic body + red stripe + warhead
      ctx.fillStyle = "#e0dbd0";
      ctx.fillRect(-8, -3.2, 16, 6.4);
      ctx.fillStyle = "#d43b2c";
      ctx.fillRect(2, -3.2, 3, 6.4);
      ctx.beginPath();
      ctx.moveTo(8, -3.8);
      ctx.lineTo(16, 0);
      ctx.lineTo(8, 3.8);
      ctx.closePath();
      ctx.fill();
    } else if (b.style === "cannon") {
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
          ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
          ctx.fillRect(en.x - 19, en.y - 24, 38, 5);
          ctx.fillStyle = "#ff5c4d";
          ctx.fillRect(en.x - 18, en.y - 23, 36 * pct, 3);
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

  function draw3DOverlayHUD(shakeX, shakeY) {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(shakeX, shakeY);

    // Collectible labels for non-coin supply crates
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const item of collectibles) {
      if (item.type === "coin") continue;
      const spec = ITEM_TYPES[item.type];
      ctx.fillStyle = "rgba(14, 18, 15, 0.85)";
      ctx.beginPath();
      ctx.arc(item.x, item.y - item.radius - 8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = spec.color;
      ctx.font = item.type === "combo" ? "900 9px Segoe UI, sans-serif" : "900 11px Segoe UI, sans-serif";
      ctx.fillText(spec.symbol, item.x, item.y - item.radius - 7.5);
    }

    if (activeMode !== "dogfight") {
      for (const obs of obstacles) {
        if (obs.barricade && !obs.barricade.broken) {
          const bx = obs.x + OBSTACLE_WIDTH * 0.36;
          const bw = OBSTACLE_WIDTH * 0.28;
          const pct = Math.max(0, obs.barricade.hp / obs.barricade.maxHp);
          ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
          ctx.fillRect(bx - 6, obs.gapTop + 6, bw + 12, 6);
          ctx.fillStyle = "#f2b84b";
          ctx.fillRect(bx - 5, obs.gapTop + 7, (bw + 10) * pct, 4);
        }
        if (obs.enemy && obs.enemy.alive) {
          const ex = obs.x + OBSTACLE_WIDTH * 0.5;
          const ey = obs.enemy.y;
          const pct = Math.max(0, obs.enemy.hp / obs.enemy.maxHp);
          ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
          ctx.fillRect(ex - 18, ey - 22, 36, 5);
          ctx.fillStyle = "#ff5c4d";
          ctx.fillRect(ex - 17, ey - 21, 34 * pct, 3);
        }
      }
    } else {
      for (const en of enemies) {
        if (en.kind === "bomber") {
          for (const wp of en.weakPoints) {
            if (wp.destroyed) continue;
            const wx = en.x + wp.offsetX;
            const wy = en.y + wp.offsetY;
            const ringR = 19 + Math.sin(elapsed * 7) * 3;
            ctx.strokeStyle = "#ff5c4d";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(wx, wy, ringR, 0, Math.PI * 2);
            ctx.stroke();

            const pct = Math.max(0, wp.hp / wp.maxHp);
            ctx.fillStyle = "rgba(10, 12, 14, 0.85)";
            ctx.fillRect(wx - 16, wy - 28, 32, 5);
            ctx.fillStyle = "#ffd65c";
            ctx.fillRect(wx - 15, wy - 27, 30 * pct, 3);
          }
          drawBossTacticalHud(en);
        } else if (en.maxHp > 2) {
          const barW = 42;
          const pct = Math.max(0, en.hp / en.maxHp);
          ctx.fillStyle = "rgba(10, 12, 14, 0.8)";
          ctx.fillRect(en.x - barW * 0.5, en.y - 24, barW, 6);
          ctx.fillStyle = "#e05344";
          ctx.fillRect(en.x - barW * 0.5 + 1, en.y - 23, (barW - 2) * pct, 4);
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
      scene3d.render({
        stage: getCurrentStage(),
        elapsed,
        shakeX,
        shakeY,
        groundOffset,
        skylineOffset,
        plane,
        isDying: state === "dying",
        planeDestroyed,
        livery: getLivery(),
        hasShield,
        invulnTimer,
        activeMode,
        fxEnabled: saveData.fx,
        clouds,
        distantBombers,
        searchlights,
        flakBursts,
        obstacles,
        enemies,
        collectibles: collectibles.map((c) => ({
          x: c.x,
          y: c.y,
          type: c.type,
          phase: c.phase,
          specColor: ITEM_TYPES[c.type].color,
          specRing: ITEM_TYPES[c.type].ring,
        })),
        playerBullets,
        enemyBullets,
        muzzleFlash,
        particles,
        debris: enemyDebris,
        bgWar,
      });
      draw3DOverlayHUD(shakeX, shakeY);
      return;
    }

    if (scene3d && scene3d.setVisible) {
      scene3d.setVisible(false);
    }

    ctx.save();
    ctx.translate(shakeX, shakeY);
    drawSky();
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
    drawFloatingTexts();
    ctx.restore();
  }

  function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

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
    if (mag < 0.12) {
      joyState.x = 0;
      joyState.y = 0;
    } else {
      joyState.x = normX;
      joyState.y = normY;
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

  function toggleFullscreenLandscape(e) {
    if (e && e.currentTarget) e.currentTarget.blur();
    const target = stageWrap || document.documentElement;
    if (!document.fullscreenElement) {
      if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
      if (screen && screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function checkOrientation() {
    if (!rotateOverlay) return;
    const w = window.innerWidth || 1120;
    const h = window.innerHeight || 630;
    const isNarrowPortrait = !rotateDismissed && w < 820 && h > w * 1.1;
    rotateOverlay.classList.toggle("hidden", !isNarrowPortrait);
  }

  fullscreenHudBtn.addEventListener("click", toggleFullscreenLandscape);
  startFullscreenBtn.addEventListener("click", toggleFullscreenLandscape);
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

  // Combat / Canvas Controls
  function updatePointerPos(e) {
    if (!canvas.getBoundingClientRect) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerState.x = ((e.clientX - rect.left) / rect.width) * W;
    pointerState.y = ((e.clientY - rect.top) / rect.height) * H;
  }

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (activeMode === "dogfight" && state === "playing") {
      if (e.button === 2) {
        firePlayerRocket();
      } else {
        updatePointerPos(e);
        pointerState.active = true;
        firePlayerWeapons();
      }
      return;
    }
    if (activeMode === "classic" && state === "playing" && e.button === 2) {
      fireClassicGuns();
      return;
    }
    if (state === "ready" || state === "playing" || state === "gameover") {
      flap();
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (joyState.pointerId === e.pointerId) {
      updateJoystickFromPointer(e.clientX, e.clientY);
      return;
    }
    if (pointerState.active && activeMode === "dogfight" && state === "playing") {
      updatePointerPos(e);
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

  // Boot
  setupCanvasDPI();
  initBackdrop();
  updateMuteUI();
  updateSettingsUI();
  checkOrientation();
  openStartScreen();
  requestAnimationFrame(loop);
})();
