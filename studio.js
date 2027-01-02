(() => {
  "use strict";

  // =========================================================================
  // STATIC CATALOG OF 2.5D ARCHITECTURAL & SCENERY ASSETS (INSPECTOR DATA)
  // =========================================================================
  const STAGE1_BUILDINGS_CATALOG = [
    {
      id: "predio-1",
      name: "Prédio 1 — Épicerie / Quincaillerie (HQ)",
      file: "franceBuildings3d.js",
      desc: "Casa francesa de 2 andares em pedra calcária clara, telhado mansarda ardósia, persianas azul-acinzentadas, lanterna pendente, sacos de areia, arame farpado, barris e antena de rádio.",
      swatches: ["#d8ccb2", "#4e5b68", "#6f8799", "#69553e", "#4b543b"],
    },
    {
      id: "predio-2",
      name: "Prédio 2 — Poste de Commandement",
      file: "franceBuildings3d.js",
      desc: "Edifício de esquina de 3 andares com Boulangerie/Pâtisserie (vermelho) e Hôtel de la Poste (azul), sacada central, 4 chaminés, redes de camuflagem no terraço e perímetro fortificado.",
      swatches: ["#d6c9ae", "#7d352e", "#3c5b75", "#4c5966", "#6c7050"],
    },
    {
      id: "predio-3",
      name: "Prédio 3 — Le Café de la Place",
      file: "franceBuildings3d.js",
      desc: "Esquina parisiense com toldo listrado vermelho/creme, mesas de café externas, janelas em arco, relógio de fachada e mansarda com janelas dormer.",
      swatches: ["#dfd2b8", "#a8332c", "#505d6b", "#7c6548", "#3d4c39"],
    },
    {
      id: "predio-4",
      name: "Prédio 4 — Mairie / Prefeitura Municipal",
      file: "franceBuildings3d.js",
      desc: "Fachada cívica simétrica com frontão triangular, relógio central dourado, bandeira francesa hasteada, colunas calcárias e escadaria protegida por barricadas.",
      swatches: ["#d9ceb6", "#234a8a", "#c6322b", "#495663", "#c9a452"],
    },
    {
      id: "predio-5",
      name: "Prédio 5 — Hôpital de Campagne",
      file: "franceBuildings3d.js",
      desc: "Edifício hospitalar com faixas e insígnia da Cruz Vermelha, lonas médicas estendidas, caixotes de suprimentos e janelas vedadas contra estilhaços.",
      swatches: ["#dad2be", "#c42e28", "#f0eee6", "#5b6553", "#4e5964"],
    },
    {
      id: "predio-6",
      name: "Prédio 6 — Gare / Estação Ferroviária",
      file: "franceBuildings3d.js",
      desc: "Galpão arqueado com cobertura envidraçada/metálica, grande relógio frontal, marquise de ferro forjado e empilhamento de caixas militares.",
      swatches: ["#cbbda2", "#3e4b56", "#6d5b4a", "#7f92a0", "#4d5543"],
    },
    {
      id: "predio-7",
      name: "Prédio 7 — Église / Igreja Normanda",
      file: "franceBuildings3d.js",
      desc: "Torre sineira alta em pedra rústica com agulha de ardósia, rosácea gótica frontal, contrafortes laterais e telhado inclinado em duas águas.",
      swatches: ["#c9bea6", "#454f5a", "#887c66", "#596878", "#3d3b38"],
    },
    {
      id: "predio-8",
      name: "Prédio 8 — Dépôt / Armazém Industrial",
      file: "franceBuildings3d.js",
      desc: "Armazém de tijolo envelhecido com telhado dente-de-serra (shed), chaminé fabril alta, portões de carga, guindaste de topo e barris de combustível.",
      swatches: ["#8c5540", "#514a45", "#3a4249", "#5c6648", "#c29248"],
    },
    {
      id: "predio-9",
      name: "Prédio 9 — Villa Normande (Enxaimel)",
      file: "franceBuildings3d.js",
      desc: "Residência tradicional normanda com vigas aparentes em madeira escura (colombage), telhado inclinado em telha cerâmica/ardósia e muro de pedra.",
      swatches: ["#dfd4bc", "#543e2d", "#874736", "#5e7482", "#4c5c38"],
    },
  ];

  const STAGE1_MONUMENTS_CATALOG = [
    {
      id: "mon-eiffel",
      name: "Torre Eiffel (2.5D Treliçada)",
      file: "franceMonuments3d.js",
      desc: "Estrutura em treliça de ferro bronze-envelhecido com 4 pilares arqueados, 3 plataformas, cúpula de vidro e farol rotativo no topo (brilho calibrado para nitidez).",
      swatches: ["#6c5944", "#4b3d2e", "#947c5d", "#ffe7a3"],
    },
    {
      id: "mon-arc",
      name: "Arco do Triunfo (2.5D Esculpido)",
      file: "franceMonuments3d.js",
      desc: "Monumento em calcário parisiense com arco central abobadado, relevos de fachada, friso superior esculpido, chama eterna e bandeira Tricolore animada.",
      swatches: ["#d8ccb2", "#b3a487", "#234a8a", "#c8322b"],
    },
  ];

  const STAGE1_AIRFIELD_CATALOG = [
    {
      id: "af-runway",
      name: "Pista de Asfalto Rachado + Meio-Fio Zebrado",
      file: "airfieldAndBg3d.js",
      desc: "Asfalto envelhecido com rachaduras PBR, marcas de pneus, faixa tracejada amarela, guia zebrada amarelo/preto na frente e lâmpadas âmbar pulsantes.",
      swatches: ["#3e4144", "#d6ad3e", "#222528", "#ffbb4d"],
    },
    {
      id: "af-hangar",
      name: "Hangar Quonset de Aço Corrugado",
      file: "airfieldAndBg3d.js",
      desc: "Abrigo semicircular de chapas metálicas verde-oliva com ferrugem, rede de camuflagem no teto, portas abertas, sacos de areia, caixotes e barris.",
      swatches: ["#5b6b51", "#7a5338", "#9a8966", "#353c31"],
    },
    {
      id: "af-tent",
      name: "Tenda Militar de Lona",
      file: "airfieldAndBg3d.js",
      desc: "Barraca de campanha em lona cáqui com janelas laterais, estacas, cordas de amarração e suprimentos de campo.",
      swatches: ["#8c8462", "#5f5a42", "#474333"],
    },
    {
      id: "af-tower",
      name: "Torre de Controle de Concreto",
      file: "airfieldAndBg3d.js",
      desc: "Torre fortificada com cabine envidraçada, varanda metálica, escada externa, antena de radar/rádio e luz de sinalização.",
      swatches: ["#8c8a80", "#556873", "#414540", "#e6533c"],
    },
    {
      id: "af-aa",
      name: "Canhão Antiaéreo com Sacos de Areia",
      file: "airfieldAndBg3d.js",
      desc: "Bateria flak cercada por muro circular de sacos de areia e cano elevado apontado ao céu.",
      swatches: ["#525949", "#a3916c", "#2d302c"],
    },
    {
      id: "af-searchlight",
      name: "Refletor Antiaéreo em Tripé (Só Noturno)",
      file: "airfieldAndBg3d.js",
      desc: "Holofote militar com função isNightStage(stage): flash e feixe desligados na Fase 1 (dia) e acesos automaticamente nas fases noturnas.",
      swatches: ["#4a5244", "#2f342d", "#fff2bd"],
    },
  ];

  const STAGE1_CLOUDS_CATALOG = [
    "Modelo 1 · Cumulus Clássica",
    "Modelo 2 · Horizontal Longa (Parallax)",
    "Modelo 3 · Estratificada (Camadas)",
    "Modelo 4 · Desfeita / Difusa",
    "Modelo 5 · Tempestade / Flak (Densa)",
    "Modelo 6 · Brilho de Holofote",
    "Modelo 7 · Altitude / Cirrus-Stratus",
    "Modelo 8 · Meia-Altura / Cumulus Baixo",
  ];

  const ENEMY_SQUADRONS_CATALOG = [
    {
      kind: "scout",
      name: "Zero X-133 (Caça Leve)",
      stages: "Todas as fases",
      desc: "Ágil, camuflagem verde-escuro com faixas amarelas e insígnia vermelha; dispara rajadas rápidas.",
      swatches: ["#1b3c2f", "#8f9d98", "#c92b2b"],
    },
    {
      kind: "interceptor",
      name: "Bf 109E-14 (Interceptador)",
      stages: "Fases 1 a 5",
      desc: "Caça de ataque veloz com nariz amarelo, camuflagem cinza-oliva e tiros de canhão energético.",
      swatches: ["#364036", "#f5b618", "#5f6c75"],
    },
    {
      kind: "stuka",
      name: "Ju 87 Stuka (Bombardeiro de Mergulho)",
      stages: "Fases 2 a 5",
      desc: "Asas em gaivota invertida, trem fixo e lançamento de bombas aéreas + mísseis.",
      swatches: ["#354231", "#f0bc32", "#753229"],
    },
    {
      kind: "heavy_gunship",
      name: "Canhoneira Pesada (Twin-Boom)",
      stages: "Fases 3 a 5",
      desc: "Aeronave bimotora blindada com alta resistência, disparos duplos e maior taxa de drop.",
      swatches: ["#4b4c3b", "#f4be34", "#2e312d"],
    },
  ];

  const BG_FLEET_CATALOG = [
    {
      id: "fleet-airship",
      name: "Dirigível Militar DB-42",
      file: "airship3d.js",
      desc: "Casco camuflado em verde-oliva/cinza com anéis metálicos, estrela aliada, marcação 'DB-42 AIRSHIP', nacele dupla com hélices, torre dorsal e gôndola armada.",
      swatches: ["#6d7254", "#49534c", "#3a4033", "#e6e2cf", "#ff9e44"],
    },
    {
      id: "fleet-lancaster",
      name: "Bombardeiro Avro Lancaster RAF",
      file: "airfieldAndBg3d.js",
      desc: "Bombardeiro quadrimotor em camuflagem britânica marrom/oliva, barriga cinza-escuro, 4 hélices giratórias, deriva dupla e cocares RAF.",
      swatches: ["#5b4c35", "#47553b", "#24272b", "#1e4b8f", "#c92b27"],
    },
  ];

  // =========================================================================
  // SIDEBAR HIERARCHICAL TREE DEFINITION
  // =========================================================================
  const NAV_TREE = [
    {
      id: "start",
      label: "Tela de Início",
      icon: "🏠",
      defaultOpen: true,
      items: [
        { id: "start_overview", label: "Visão Geral & Textos", badge: "Menu" },
        { id: "start_garage_liveries", label: "Garagem · Pinturas", badge: "4" },
        { id: "start_garage_shop", label: "Garagem · Loja", badge: "4" },
        { id: "start_trophies", label: "Troféus & Medalhas", badge: "8" },
        { id: "start_profile", label: "Perfil & Esquadrão" },
        { id: "start_settings", label: "Configurações" },
        { id: "start_flow", label: "Telas de Fluxo", badge: "4" },
      ],
    },
    {
      id: "modes",
      label: "Modos de Jogo",
      icon: "🎮",
      defaultOpen: false,
      items: [
        { id: "mode_classic", label: "Voo Rasante (Clássico)" },
        { id: "mode_dogfight", label: "Combate Aéreo (Dogfight)" },
        { id: "mode_hud", label: "HUD & Controles" },
      ],
    },
    {
      id: "stages",
      label: "Fases & Cenários",
      icon: "🗺",
      defaultOpen: true,
      items: [
        { id: "stage_1", label: "Fase 1 · França", badge: "Dia" },
        { id: "stage_2", label: "Fase 2 · Reino Unido", badge: "Noite" },
        { id: "stage_3", label: "Fase 3 · Egito", badge: "Deserto" },
        { id: "stage_4", label: "Fase 4 · URSS", badge: "Neve" },
        { id: "stage_5", label: "Fase 5 · Alemanha", badge: "Final" },
      ],
    },
    {
      id: "aircraft",
      label: "Aeronaves & Inimigos",
      icon: "✈",
      defaultOpen: false,
      items: [
        { id: "air_player", label: "Avião do Jogador (Spitfire)" },
        { id: "air_enemies", label: "Esquadrões Inimigos", badge: "4" },
        { id: "air_bosses", label: "Chefes das 5 Fases", badge: "5" },
        { id: "air_bgfleet", label: "Frota de Fundo", badge: "2" },
      ],
    },
    {
      id: "items",
      label: "Itens & Armas",
      icon: "🎁",
      defaultOpen: false,
      items: [
        { id: "items_weapons", label: "Armas Especiais", badge: "4" },
        { id: "items_collectibles", label: "Coletáveis & Power-ups", badge: "9" },
        { id: "items_loot", label: "Balanceamento de Drops", badge: "5 Fases" },
      ],
    },
    {
      id: "engine",
      label: "Desempenho & 3D",
      icon: "⚙",
      defaultOpen: false,
      items: [
        { id: "engine_visuals", label: "Motor 3D, Luzes & FPS" },
      ],
    },
    {
      id: "sync",
      label: "Exportar & Antigravity",
      icon: "📦",
      defaultOpen: false,
      items: [
        { id: "sync_export", label: "Prompt, Diff & JSON" },
      ],
    },
  ];

  // =========================================================================
  // STUDIO RUNTIME STATE
  // =========================================================================
  const frame = document.getElementById("gameFrame");
  const sidebarNav = document.getElementById("sidebarNav");
  const sidebarSearch = document.getElementById("sidebarSearch");
  const inspectorBreadcrumb = document.getElementById("inspectorBreadcrumb");
  const inspectorTitle = document.getElementById("inspectorTitle");
  const inspectorSubtitle = document.getElementById("inspectorSubtitle");
  const inspectorActions = document.getElementById("inspectorActions");
  const inspectorContent = document.getElementById("inspectorContent");
  const changesCounter = document.getElementById("changesCounter");
  const quickStageSelect = document.getElementById("quickStageSelect");
  const godModeBtn = document.getElementById("godModeBtn");
  const studioToast = document.getElementById("studioToast");

  let bridge = null;
  let activeSection = "start_overview";
  const openGroups = new Set(NAV_TREE.filter((g) => g.defaultOpen).map((g) => g.id));
  let overrides = {};
  let toastTimer = null;

  // Helpers
  function showToast(msg) {
    studioToast.textContent = msg;
    studioToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => studioToast.classList.add("hidden"), 2600);
  }

  function rgbToHex(arr) {
    if (!Array.isArray(arr) || arr.length < 3) return "#445566";
    return (
      "#" +
      arr
        .slice(0, 3)
        .map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0"))
        .join("")
    );
  }

  function hexToRgb(hex) {
    const clean = String(hex || "#000000").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0");
    return [
      parseInt(full.slice(0, 2), 16) || 0,
      parseInt(full.slice(2, 4), 16) || 0,
      parseInt(full.slice(4, 6), 16) || 0,
    ];
  }

  function setOverridePath(bucket, keyOrPatch, maybePatch) {
    if (maybePatch === undefined) {
      overrides[bucket] = { ...(overrides[bucket] || {}), ...keyOrPatch };
    } else {
      if (!overrides[bucket]) overrides[bucket] = {};
      overrides[bucket][keyOrPatch] = { ...(overrides[bucket][keyOrPatch] || {}), ...maybePatch };
    }
    updateChangesBadge();
  }

  function computeDiffEntries() {
    if (!bridge) return [];
    const defs = bridge.getDefaults();
    const cat = bridge.getCatalog();
    const diffs = [];

    // Physics
    for (const [k, v] of Object.entries(cat.physics)) {
      if (defs.physics[k] !== v) {
        diffs.push({ path: `Física.${k}`, oldVal: defs.physics[k], newVal: v });
      }
    }
    // UI texts
    for (const [k, v] of Object.entries(cat.uiTexts)) {
      if (defs.uiTexts[k] !== v) {
        diffs.push({ path: `TelaInício.${k}`, oldVal: defs.uiTexts[k], newVal: v });
      }
    }
    // Stages
    cat.stages.forEach((st, idx) => {
      const dst = defs.stages[idx];
      if (!dst) return;
      for (const k of Object.keys(st)) {
        const a = JSON.stringify(dst[k]);
        const b = JSON.stringify(st[k]);
        if (a !== b) {
          diffs.push({ path: `Fase${st.id}.${k}`, oldVal: dst[k], newVal: st[k] });
        }
      }
    });
    // Liveries
    cat.liveries.forEach((lv, idx) => {
      const dlv = defs.liveries[idx];
      if (!dlv) return;
      for (const k of Object.keys(lv)) {
        if (dlv[k] !== lv[k]) {
          diffs.push({ path: `Pintura(${lv.id}).${k}`, oldVal: dlv[k], newVal: lv[k] });
        }
      }
    });
    // Upgrades
    cat.upgrades.forEach((up, idx) => {
      const dup = defs.upgrades[idx];
      if (!dup) return;
      for (const k of Object.keys(up)) {
        if (dup[k] !== up[k]) {
          diffs.push({ path: `Loja(${up.id}).${k}`, oldVal: dup[k], newVal: up[k] });
        }
      }
    });
    // Weapons
    for (const [wk, wv] of Object.entries(cat.weapons)) {
      const dw = defs.weapons[wk];
      if (!dw) continue;
      for (const k of Object.keys(wv)) {
        if (dw[k] !== wv[k]) {
          diffs.push({ path: `Arma(${wk}).${k}`, oldVal: dw[k], newVal: wv[k] });
        }
      }
    }
    // Bosses
    cat.bosses.forEach((b, idx) => {
      const db = defs.bosses[idx];
      if (!db) return;
      for (const k of ["name", "subtitle", "top", "bot", "accent"]) {
        if (db[k] !== b[k]) {
          diffs.push({ path: `ChefeFase${idx + 1}.${k}`, oldVal: db[k], newVal: b[k] });
        }
      }
    });
    // Items
    for (const [ik, iv] of Object.entries(cat.items)) {
      const di = defs.items[ik];
      if (!di) continue;
      for (const k of Object.keys(iv)) {
        if (di[k] !== iv[k]) {
          diffs.push({ path: `Item(${ik}).${k}`, oldVal: di[k], newVal: iv[k] });
        }
      }
    }
    // Loot profiles
    for (const [stId, lp] of Object.entries(cat.lootProfiles)) {
      const dlp = defs.lootProfiles[stId];
      if (!dlp) continue;
      for (const k of ["maxActive", "dropBonus", "powerupCooldown", "classicCooldown", "classicPowerupSectors"]) {
        if (dlp[k] !== lp[k]) {
          diffs.push({ path: `DropsFase${stId}.${k}`, oldVal: dlp[k], newVal: lp[k] });
        }
      }
    }
    // Scene 3D overrides
    if (overrides.scene3d) {
      for (const [k, v] of Object.entries(overrides.scene3d)) {
        if (defs.scene3d[k] !== v) {
          diffs.push({ path: `Motor3D.${k}`, oldVal: defs.scene3d[k], newVal: v });
        }
      }
    }
    return diffs;
  }

  function updateChangesBadge() {
    const diffs = computeDiffEntries();
    changesCounter.textContent =
      diffs.length === 0
        ? "Nenhuma alteração pendente"
        : `${diffs.length} alteração${diffs.length > 1 ? "ões" : ""} ativa${diffs.length > 1 ? "s" : ""}`;
    changesCounter.classList.toggle("has-changes", diffs.length > 0);
  }

  function buildAntigravityPrompt(customFocusNote = "") {
    const diffs = computeDiffEntries();
    const lines = [
      "Aplique permanentemente no código do projeto Asas de Ferro as seguintes alterações configuradas na Central de Edição (Studio):",
      "",
    ];
    if (customFocusNote) {
      lines.push(`Foco principal: ${customFocusNote}`, "");
    }
    if (diffs.length === 0) {
      lines.push("(Nenhuma propriedade numérica/visual foi alterada ainda — descreva aqui o ajuste desejado.)");
    } else {
      for (const d of diffs) {
        lines.push(`- ${d.path}: ${JSON.stringify(d.oldVal)} -> ${JSON.stringify(d.newVal)}`);
      }
      lines.push("", "JSON de referência das alterações:", "```json", JSON.stringify(overrides, null, 2), "```");
    }
    return lines.join("\n");
  }

  function copyTextToClipboard(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch {
      showToast("Não foi possível copiar automaticamente.");
    }
    ta.remove();
  }

  // =========================================================================
  // SIDEBAR RENDERING & NAVIGATION
  // =========================================================================
  function renderSidebar(filterText = "") {
    const q = filterText.trim().toLowerCase();
    sidebarNav.innerHTML = "";

    for (const group of NAV_TREE) {
      const matchedItems = q
        ? group.items.filter(
            (it) =>
              it.label.toLowerCase().includes(q) ||
              group.label.toLowerCase().includes(q) ||
              (it.badge && it.badge.toLowerCase().includes(q))
          )
        : group.items;

      if (q && matchedItems.length === 0) continue;

      const isOpen = q ? true : openGroups.has(group.id);
      const grpEl = document.createElement("div");
      grpEl.className = "nav-group" + (isOpen ? " open" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-group-btn";
      btn.innerHTML = `
        <span class="nav-group-left">
          <span class="nav-group-ico">${group.icon}</span>
          <span>${group.label}</span>
        </span>
        <span class="nav-caret">▶</span>
      `;
      btn.addEventListener("click", () => {
        if (openGroups.has(group.id)) openGroups.delete(group.id);
        else openGroups.add(group.id);
        grpEl.classList.toggle("open", openGroups.has(group.id));
      });

      const sub = document.createElement("div");
      sub.className = "nav-sublist";
      for (const it of matchedItems) {
        const ib = document.createElement("button");
        ib.type = "button";
        ib.className = "nav-item-btn" + (activeSection === it.id ? " active" : "");
        ib.innerHTML = `<span>${it.label}</span>${it.badge ? `<span class="nav-badge">${it.badge}</span>` : ""}`;
        ib.addEventListener("click", () => selectSection(it.id));
        sub.appendChild(ib);
      }

      grpEl.appendChild(btn);
      grpEl.appendChild(sub);
      sidebarNav.appendChild(grpEl);
    }
  }

  function findSectionMeta(sectionId) {
    for (const g of NAV_TREE) {
      for (const it of g.items) {
        if (it.id === sectionId) return { group: g, item: it };
      }
    }
    return { group: NAV_TREE[0], item: NAV_TREE[0].items[0] };
  }

  function selectSection(sectionId, syncPreview = true) {
    activeSection = sectionId;
    const meta = findSectionMeta(sectionId);
    openGroups.add(meta.group.id);
    renderSidebar(sidebarSearch.value);

    if (bridge && syncPreview) {
      autoNavigatePreviewForSection(sectionId);
    }
    renderInspector();
  }

  function autoNavigatePreviewForSection(id) {
    if (!bridge) return;
    if (id === "start_overview") bridge.navigate({ screen: "menu" });
    else if (id === "start_garage_liveries") bridge.navigate({ screen: "garage_liveries" });
    else if (id === "start_garage_shop") bridge.navigate({ screen: "garage_shop" });
    else if (id === "start_trophies") bridge.navigate({ screen: "trophies" });
    else if (id === "start_profile") bridge.navigate({ screen: "profile" });
    else if (id === "start_settings") bridge.navigate({ screen: "settings" });
    else if (id === "mode_classic") bridge.navigate({ screen: "playing", mode: "classic", stageId: Number(quickStageSelect.value) || 1, autoPlay: true });
    else if (id === "mode_dogfight") bridge.navigate({ screen: "playing", mode: "dogfight", stageId: Number(quickStageSelect.value) || 1, autoPlay: true });
    else if (id.startsWith("stage_")) {
      const stId = Number(id.split("_")[1]) || 1;
      quickStageSelect.value = String(stId);
      bridge.navigate({ screen: "playing", mode: "dogfight", stageId: stId, autoPlay: true });
    }
  }

  // =========================================================================
  // UI BUILDER HELPERS
  // =========================================================================
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null) node.setAttribute(k, v);
    }
    for (const c of Array.isArray(children) ? children : [children]) {
      if (c === null || c === undefined) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function makeCard(title, subtitle, badgeText, bodyNodes) {
    const headLeft = el("div", {}, [
      el("h3", { text: title }),
      subtitle ? el("small", { text: subtitle }) : null,
    ]);
    const head = el("div", { class: "ed-card-head" }, [
      headLeft,
      badgeText ? el("span", { class: "pill gold", text: badgeText }) : null,
    ]);
    return el("div", { class: "ed-card" }, [head, ...(Array.isArray(bodyNodes) ? bodyNodes : [bodyNodes])]);
  }

  function makeRangeField(label, hint, value, min, max, step, onChange) {
    const badge = el("span", { class: "val-badge", text: String(value) });
    const range = el("input", {
      type: "range",
      class: "ed-range",
      min,
      max,
      step,
      value,
    });
    range.addEventListener("input", () => {
      const num = Number(range.value);
      badge.textContent = String(num);
      onChange(num);
    });
    return el("div", { class: "field-row" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      el("div", { class: "field-ctrl" }, [range, badge]),
    ]);
  }

  function makeNumberField(label, hint, value, min, max, step, onChange) {
    const inp = el("input", {
      type: "number",
      class: "ed-input num",
      min,
      max,
      step,
      value,
    });
    inp.addEventListener("change", () => {
      const num = Number(inp.value);
      if (!Number.isNaN(num)) onChange(num);
    });
    return el("div", { class: "field-row" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      inp,
    ]);
  }

  function makeTextField(label, hint, value, onChange) {
    const inp = el("input", { type: "text", class: "ed-input wide", value: value || "" });
    inp.addEventListener("input", () => onChange(inp.value));
    return el("div", { class: "field-row stack" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      inp,
    ]);
  }

  function makeColorField(label, hint, hexValue, onChange) {
    const hexTag = el("span", { class: "val-badge", text: hexValue });
    const inp = el("input", { type: "color", class: "ed-color", value: hexValue });
    inp.addEventListener("input", () => {
      hexTag.textContent = inp.value;
      onChange(inp.value);
    });
    return el("div", { class: "field-row" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      el("div", { class: "field-ctrl" }, [hexTag, inp]),
    ]);
  }

  function makeToggleField(label, hint, checked, onChange) {
    const chk = el("input", { type: "checkbox", class: "ed-check" });
    chk.checked = Boolean(checked);
    chk.addEventListener("change", () => onChange(chk.checked));
    return el("div", { class: "field-row" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      chk,
    ]);
  }

  function makeSelectField(label, hint, value, options, onChange) {
    const sel = el(
      "select",
      { class: "ed-select" },
      options.map((o) => {
        const opt = el("option", { value: o.value, text: o.label });
        if (String(o.value) === String(value)) opt.selected = true;
        return opt;
      })
    );
    sel.addEventListener("change", () => onChange(sel.value));
    return el("div", { class: "field-row" }, [
      el("div", { class: "field-label" }, [
        el("strong", { text: label }),
        hint ? el("small", { text: hint }) : null,
      ]),
      sel,
    ]);
  }

  // =========================================================================
  // INSPECTOR RENDERERS FOR EVERY SECTION
  // =========================================================================
  function renderInspector() {
    if (!bridge) return;
    const cat = bridge.getCatalog();
    const meta = findSectionMeta(activeSection);
    inspectorBreadcrumb.textContent = `${meta.group.label} › ${meta.item.label}`;
    inspectorActions.innerHTML = "";
    inspectorContent.innerHTML = "";

    const routes = {
      start_overview: () => renderStartOverview(cat),
      start_garage_liveries: () => renderGarageLiveries(cat),
      start_garage_shop: () => renderGarageShop(cat),
      start_trophies: () => renderTrophiesSection(cat),
      start_profile: () => renderProfileSection(cat),
      start_settings: () => renderSettingsSection(cat),
      start_flow: () => renderFlowScreens(cat),
      mode_classic: () => renderModeClassic(cat),
      mode_dogfight: () => renderModeDogfight(cat),
      mode_hud: () => renderModeHud(cat),
      stage_1: () => renderStageEditor(cat, 1),
      stage_2: () => renderStageEditor(cat, 2),
      stage_3: () => renderStageEditor(cat, 3),
      stage_4: () => renderStageEditor(cat, 4),
      stage_5: () => renderStageEditor(cat, 5),
      air_player: () => renderPlayerAircraft(cat),
      air_enemies: () => renderEnemySquadrons(cat),
      air_bosses: () => renderBossesSection(cat),
      air_bgfleet: () => renderBgFleetSection(cat),
      items_weapons: () => renderWeaponsSection(cat),
      items_collectibles: () => renderCollectiblesSection(cat),
      items_loot: () => renderLootProfilesSection(cat),
      engine_visuals: () => renderEngineVisuals(cat),
      sync_export: () => renderSyncExport(cat),
    };

    const fn = routes[activeSection] || routes.start_overview;
    fn();
  }

  // --- 1. TELA DE INÍCIO ---
  function renderStartOverview(cat) {
    inspectorTitle.textContent = "Tela de Início — Textos, Botões & Ações Rápidas";
    inspectorSubtitle.textContent = "Edite ao vivo os títulos do hangar inicial, navegue pelos submenus e libere recursos para testes.";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Ver Tela Inicial", onclick: () => bridge.navigate({ screen: "menu" }) })
    );

    const textsCard = makeCard("Identidade & Textos Principais", "Alterações aparecem instantaneamente no preview", "AO VIVO", [
      el("div", { class: "field-list" }, [
        makeTextField("Título Principal (Logo)", ".logo-plate h1", cat.uiTexts.logoTitle, (v) => {
          bridge.updateUiTexts({ logoTitle: v });
          setOverridePath("uiTexts", { logoTitle: v });
        }),
        makeTextField("Faixa Superior (Ribbon)", ".logo-ribbon", cat.uiTexts.logoRibbon, (v) => {
          bridge.updateUiTexts({ logoRibbon: v });
          setOverridePath("uiTexts", { logoRibbon: v });
        }),
        makeTextField("Botão Principal de Início", "#startMatchBtn", cat.uiTexts.startBtnLabel, (v) => {
          bridge.updateUiTexts({ startBtnLabel: v });
          setOverridePath("uiTexts", { startBtnLabel: v });
        }),
        makeTextField("Aba Modo Clássico", "#modeClassicBtn", cat.uiTexts.modeClassicLabel, (v) => {
          bridge.updateUiTexts({ modeClassicLabel: v });
          setOverridePath("uiTexts", { modeClassicLabel: v });
        }),
        makeTextField("Aba Modo Combate Aéreo", "#modeDogfightBtn", cat.uiTexts.modeDogfightLabel, (v) => {
          bridge.updateUiTexts({ modeDogfightLabel: v });
          setOverridePath("uiTexts", { modeDogfightLabel: v });
        }),
      ]),
    ]);

    const shortcutsCard = makeCard("Atalhos da Tela de Início", "Abrir diretamente cada janela do menu inicial", "NAVEGAÇÃO", [
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn", text: "✈ Garagem (Pinturas)", onclick: () => selectSection("start_garage_liveries") }),
        el("button", { class: "tb-btn", text: "🛒 Garagem (Loja)", onclick: () => selectSection("start_garage_shop") }),
        el("button", { class: "tb-btn", text: "🏆 Troféus", onclick: () => selectSection("start_trophies") }),
        el("button", { class: "tb-btn", text: "👤 Perfil", onclick: () => selectSection("start_profile") }),
        el("button", { class: "tb-btn", text: "⚙ Configurações", onclick: () => selectSection("start_settings") }),
        el("button", { class: "tb-btn gold", text: "🔓 Liberar Todas as Fases & Pinturas", onclick: () => {
          bridge.updateSave({ unlockAllStages: true, unlockAllLiveries: true, coins: Math.max(cat.saveData.coins, 5000) });
          showToast("Todas as 5 fases, pinturas e 5000 moedas liberadas!");
          renderInspector();
        } }),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [textsCard, shortcutsCard]));
  }

  function renderGarageLiveries(cat) {
    inspectorTitle.textContent = "Garagem — Pinturas do Caça (Liveries)";
    inspectorSubtitle.textContent = "Customize cores de fuselagem, asas, barriga, hélice e preço. O Spitfire 3D é repintado em tempo real!";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Abrir Garagem no Preview", onclick: () => bridge.navigate({ screen: "garage_liveries" }) })
    );
    inspectorActions.appendChild(
      el("button", { class: "tb-btn primary", text: "🔓 Liberar Todas", onclick: () => {
        bridge.updateSave({ unlockAllLiveries: true });
        showToast("Todas as pinturas liberadas!");
        renderInspector();
      } })
    );

    const grid = el("div", { class: "card-grid" });
    for (const lv of cat.liveries) {
      const bar = el("div", { class: "livery-bar" });
      bar.style.background = `linear-gradient(90deg, ${lv.top} 0%, ${lv.mid} 45%, ${lv.belly} 75%, ${lv.spinner} 100%)`;

      const updateLv = (patch) => {
        bridge.updateLivery(lv.id, patch, true);
        setOverridePath("liveries", lv.id, patch);
        Object.assign(lv, patch);
        bar.style.background = `linear-gradient(90deg, ${lv.top} 0%, ${lv.mid} 45%, ${lv.belly} 75%, ${lv.spinner} 100%)`;
      };

      const card = makeCard(lv.name, lv.desc, cat.saveData.liveryId === lv.id ? "EQUIPADA" : `🪙 ${lv.price}`, [
        bar,
        el("div", { class: "field-list" }, [
          makeTextField("Nome da Pintura", "", lv.name, (v) => updateLv({ name: v })),
          makeNumberField("Preço (Moedas)", "0 = gratuita", lv.price, 0, 9999, 50, (v) => updateLv({ price: v })),
          makeColorField("Camuflagem Topo", "top", lv.top, (v) => updateLv({ top: v })),
          makeColorField("Camuflagem Média", "mid", lv.mid, (v) => updateLv({ mid: v })),
          makeColorField("Barriga / Ventre", "belly", lv.belly, (v) => updateLv({ belly: v })),
          makeColorField("Asas", "wing", lv.wing, (v) => updateLv({ wing: v })),
          makeColorField("Cone da Hélice (Spinner)", "spinner", lv.spinner, (v) => updateLv({ spinner: v })),
          makeColorField("Ponta do Spinner", "spinnerTip", lv.spinnerTip, (v) => updateLv({ spinnerTip: v })),
          makeToggleField("Boca de Tubarão (Nose Art)", "sharkTeeth", lv.sharkTeeth, (v) => updateLv({ sharkTeeth: v })),
        ]),
        el("div", { class: "btn-row" }, [
          el("button", { class: "tb-btn primary small", text: "✈ Equipar e Ver no Avião", onclick: () => {
            bridge.selectLivery(lv.id);
            showToast(`Pintura "${lv.name}" equipada!`);
            renderInspector();
          } }),
        ]),
      ]);
      grid.appendChild(card);
    }
    inspectorContent.appendChild(grid);
  }

  function renderGarageShop(cat) {
    inspectorTitle.textContent = "Garagem — Loja de Melhorias Permanentes";
    inspectorSubtitle.textContent = "Edite preços, níveis máximos e descrições das melhorias ou teste níveis direto no seu perfil.";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Abrir Loja no Preview", onclick: () => bridge.navigate({ screen: "garage_shop" }) })
    );
    inspectorActions.appendChild(
      el("button", { class: "tb-btn gold", text: "⚡ Maximizar Todas as Melhorias", onclick: () => {
        bridge.updateSave({ maxUpgrades: true });
        showToast("Todas as melhorias colocadas no nível máximo!");
        renderInspector();
      } })
    );

    const grid = el("div", { class: "card-grid" });
    for (const up of cat.upgrades) {
      const curLv = (cat.saveData.upgrades && cat.saveData.upgrades[up.id]) || 0;
      const updateUp = (patch) => {
        bridge.updateUpgrade(up.id, patch);
        setOverridePath("upgrades", up.id, patch);
      };
      grid.appendChild(
        makeCard(up.name, up.desc, `Nv. ${curLv}/${up.maxLevel}`, [
          el("div", { class: "field-list" }, [
            makeTextField("Nome da Melhoria", "", up.name, (v) => updateUp({ name: v })),
            makeTextField("Descrição", "", up.desc, (v) => updateUp({ desc: v })),
            makeNumberField("Nível Máximo", "maxLevel", up.maxLevel, 1, 10, 1, (v) => updateUp({ maxLevel: v })),
            makeNumberField("Preço Base (Moedas)", "basePrice", up.basePrice, 0, 5000, 10, (v) => updateUp({ basePrice: v })),
            makeNumberField("Aumento por Nível", "stepPrice", up.stepPrice, 0, 5000, 10, (v) => updateUp({ stepPrice: v })),
            makeRangeField("Nível Atual do Jogador (Teste)", "saveData.upgrades", curLv, 0, up.maxLevel, 1, (v) => {
              bridge.updateSave({ upgrades: { [up.id]: v } });
            }),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderTrophiesSection(cat) {
    inspectorTitle.textContent = "Troféus e Condecorações de Guerra";
    inspectorSubtitle.textContent = "Visualize todas as 8 medalhas do jogo e alterne o estado de desbloqueio para testar a vitrine.";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Abrir Troféus no Preview", onclick: () => bridge.navigate({ screen: "trophies" }) })
    );
    inspectorActions.appendChild(
      el("button", { class: "tb-btn gold", text: "🏆 Desbloquear Todos", onclick: () => {
        bridge.updateSave({ unlockAllTrophies: true });
        showToast("Todos os 8 troféus desbloqueados!");
        renderInspector();
      } })
    );

    const grid = el("div", { class: "card-grid compact" });
    for (const tr of cat.trophies) {
      const unlocked = cat.saveData.trophies.includes(tr.id);
      grid.appendChild(
        makeCard(`${tr.icon} ${tr.title}`, tr.desc, unlocked ? "DESBLOQUEADO" : "BLOQUEADO", [
          el("button", {
            class: `tb-btn small ${unlocked ? "danger" : "primary"}`,
            text: unlocked ? "Bloquear" : "Desbloquear",
            onclick: () => {
              bridge.updateSave({ toggleTrophy: tr.id });
              renderInspector();
            },
          }),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderProfileSection(cat) {
    inspectorTitle.textContent = "Perfil do Jogador, Esquadrão & Progresso";
    inspectorSubtitle.textContent = "Modifique codinome, saldo de moedas, recorde e fases desbloqueadas no save local.";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Abrir Perfil no Preview", onclick: () => bridge.navigate({ screen: "profile" }) })
    );

    const s = cat.saveData;
    const card = makeCard("Dados do Piloto", "Persistidos em localStorage (asas_de_ferro_save_v3)", "SAVE LOCAL", [
      el("div", { class: "field-list" }, [
        makeTextField("Codinome (Login)", "callsign", s.callsign, (v) => bridge.updateSave({ callsign: v })),
        makeSelectField(
          "Esquadrão",
          "squadron",
          s.squadron,
          [
            { value: "Esquadrão Águia", label: "Esquadrão Águia" },
            { value: "Força Relâmpago", label: "Força Relâmpago" },
            { value: "Asas da Liberdade", label: "Asas da Liberdade" },
            { value: "Guardas do Atlântico", label: "Guardas do Atlântico" },
          ],
          (v) => bridge.updateSave({ squadron: v })
        ),
        makeNumberField("Moedas Acumuladas", "coins", s.coins, 0, 999999, 100, (v) => bridge.updateSave({ coins: v })),
        makeNumberField("Recorde (Best Score)", "bestScore", s.bestScore, 0, 999999, 100, (v) => bridge.updateSave({ bestScore: v })),
      ]),
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn primary", text: "+1.000 Moedas", onclick: () => { bridge.updateSave({ coins: (s.coins || 0) + 1000 }); renderInspector(); } }),
        el("button", { class: "tb-btn gold", text: "🔓 Liberar 5 Fases (Ambos os Modos)", onclick: () => { bridge.updateSave({ unlockAllStages: true }); showToast("Todas as 5 fases liberadas!"); renderInspector(); } }),
      ]),
    ]);
    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [card]));
  }

  function renderSettingsSection(cat) {
    inspectorTitle.textContent = "Configurações do Jogo";
    inspectorSubtitle.textContent = "Alterne áudio, vibração de câmera, efeitos atmosféricos, controles mobile e auto-tiro ao vivo.";
    inspectorActions.appendChild(
      el("button", { class: "tb-btn", text: "👁 Abrir Configurações no Preview", onclick: () => bridge.navigate({ screen: "settings" }) })
    );

    const s = cat.saveData;
    const card = makeCard("Opções de Sistema & Acessibilidade", "Reflete imediatamente no painel de configurações", "CONFIG", [
      el("div", { class: "field-list" }, [
        makeToggleField("Efeitos Sonoros (Web Audio)", "Motor Merlin V12, armas e explosões", !s.muted, (v) => bridge.updateSave({ muted: !v })),
        makeToggleField("Vibração de Câmera (Screen Shake)", "Tremor em impactos e explosões", s.shake, (v) => bridge.updateSave({ shake: v })),
        makeToggleField("Efeitos Atmosféricos Intensos", "Holofotes e flak ao fundo", s.fx, (v) => bridge.updateSave({ fx: v })),
        makeToggleField("Controles Mobile na Tela", "Analógico virtual e botões táteis", s.touchControls !== false, (v) => bridge.updateSave({ touchControls: v })),
        makeToggleField("Tela Cheia (Salva)", "Mantém tela cheia ativada; alterável apenas em Configurações", Boolean(s.fullscreen), (v) => bridge.updateSave({ fullscreen: v })),
        makeToggleField("Auto-Tiro Ativo", "Disparo contínuo no Combate Aéreo", Boolean(s.autoFire), (v) => bridge.updateSave({ autoFire: v })),
      ]),
    ]);
    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [card]));
  }

  function renderFlowScreens(cat) {
    inspectorTitle.textContent = "Telas de Fluxo (Briefing, Decolagem, Pausa & Game Over)";
    inspectorSubtitle.textContent = "Visualize qualquer tela intermediária com 1 clique e edite seus títulos principais.";

    const navCard = makeCard("Abrir Tela no Preview", "Salto instantâneo sem precisar jogar até o estado", "PREVIEW", [
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn", text: "📋 Pronto para Decolar", onclick: () => bridge.navigate({ screen: "ready", stageId: Number(quickStageSelect.value) }) }),
        el("button", { class: "tb-btn primary", text: "🛫 Animação de Decolagem", onclick: () => bridge.navigate({ screen: "takeoff", stageId: Number(quickStageSelect.value) }) }),
        el("button", { class: "tb-btn", text: "❚❚ Missão Pausada", onclick: () => bridge.navigate({ screen: "paused", stageId: Number(quickStageSelect.value) }) }),
        el("button", { class: "tb-btn danger", text: "☠ Fim da Missão (Game Over)", onclick: () => bridge.navigate({ screen: "gameover", stageId: Number(quickStageSelect.value) }) }),
      ]),
    ]);

    const txtCard = makeCard("Títulos das Telas de Fluxo", "Edição ao vivo do texto exibido nos modais 2.5D", "TEXTOS", [
      el("div", { class: "field-list" }, [
        makeTextField("Título: Pronto para Decolar", ".ready-title", cat.uiTexts.readyTitle, (v) => {
          bridge.updateUiTexts({ readyTitle: v });
          setOverridePath("uiTexts", { readyTitle: v });
        }),
        makeTextField("Título: Pausa", ".pause-title", cat.uiTexts.pauseTitle, (v) => {
          bridge.updateUiTexts({ pauseTitle: v });
          setOverridePath("uiTexts", { pauseTitle: v });
        }),
        makeTextField("Título: Fim da Missão", ".go-title", cat.uiTexts.gameOverTitle, (v) => {
          bridge.updateUiTexts({ gameOverTitle: v });
          setOverridePath("uiTexts", { gameOverTitle: v });
        }),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [navCard, txtCard]));
  }

  // --- 2. MODOS DE JOGO ---
  function renderModeClassic(cat) {
    inspectorTitle.textContent = "Modo Voo Rasante (Clássico) — Física & Obstáculos";
    inspectorSubtitle.textContent = "Ajuste gravidade, impulso de subida, queda máxima e espaçamento das torres em tempo real.";
    inspectorActions.appendChild(
      el("button", {
        class: "tb-btn primary",
        text: "✈ Testar Voo Rasante Agora",
        onclick: () => bridge.navigate({ screen: "playing", mode: "classic", stageId: Number(quickStageSelect.value) || 1 }),
      })
    );

    const p = cat.physics;
    const updP = (patch) => {
      bridge.updatePhysics(patch);
      setOverridePath("physics", patch);
    };

    const card = makeCard("Parâmetros de Física do Voo", "Aplicados imediatamente durante o voo", "FÍSICA", [
      el("div", { class: "field-list" }, [
        makeRangeField("Gravidade", "GRAVITY (padrão: 1120)", p.GRAVITY, 500, 1800, 20, (v) => updP({ GRAVITY: v })),
        makeRangeField("Impulso de Subida (Flap)", "FLAP_IMPULSE (padrão: -365)", p.FLAP_IMPULSE, -550, -200, 5, (v) => updP({ FLAP_IMPULSE: v })),
        makeRangeField("Velocidade Máx. de Queda", "MAX_FALL_SPEED (padrão: 560)", p.MAX_FALL_SPEED, 300, 900, 10, (v) => updP({ MAX_FALL_SPEED: v })),
        makeRangeField("Largura da Torre", "OBSTACLE_WIDTH (padrão: 78)", p.OBSTACLE_WIDTH, 48, 120, 2, (v) => updP({ OBSTACLE_WIDTH: v })),
        makeRangeField("Espaçamento entre Torres", "OBSTACLE_SPACING (padrão: 310)", p.OBSTACLE_SPACING, 210, 480, 10, (v) => updP({ OBSTACLE_SPACING: v })),
      ]),
    ]);
    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [card]));
  }

  function renderModeDogfight(cat) {
    inspectorTitle.textContent = "Modo Combate Aéreo (Dogfight) — Blindagem & Ações";
    inspectorSubtitle.textContent = "Configure HP máximo, dano sofrido por impacto e teste armas, foguetes, escudo e inimigos ao vivo.";
    inspectorActions.appendChild(
      el("button", {
        class: "tb-btn primary",
        text: "🎯 Testar Combate Aéreo Agora",
        onclick: () => bridge.navigate({ screen: "playing", mode: "dogfight", stageId: Number(quickStageSelect.value) || 1 }),
      })
    );

    const p = cat.physics;
    const updP = (patch) => {
      bridge.updatePhysics(patch);
      setOverridePath("physics", patch);
    };

    const vitalsCard = makeCard("Blindagem, Agilidade & Loop 360°", "Velocidade, manobra no botão Loop/Q/E e resistência em combate", "VITAIS & VOO", [
      el("div", { class: "field-list" }, [
        makeRangeField("Velocidade do Avião", "DOGFIGHT_MOVE_SPEED (padrão: 520)", p.DOGFIGHT_MOVE_SPEED || 520, 260, 740, 10, (v) => updP({ DOGFIGHT_MOVE_SPEED: v })),
        makeRangeField("Raio do Loop 360°", "LOOP_RADIUS (padrão: 82)", p.LOOP_RADIUS || 82, 48, 125, 2, (v) => updP({ LOOP_RADIUS: v })),
        makeRangeField("Duração do Loop (s)", "LOOP_DURATION (padrão: 0.72)", p.LOOP_DURATION || 0.72, 0.45, 1.2, 0.02, (v) => updP({ LOOP_DURATION: v })),
        makeRangeField("Recarga do Loop (s)", "LOOP_COOLDOWN (padrão: 2.0)", p.LOOP_COOLDOWN || 2.0, 0.5, 5.0, 0.1, (v) => updP({ LOOP_COOLDOWN: v })),
        makeRangeField("Blindagem Máxima (HP)", "maxPlayerHp (padrão: 150)", p.maxPlayerHp, 60, 400, 10, (v) => updP({ maxPlayerHp: v })),
        makeRangeField("Dano por Acerto Inimigo", "PLAYER_HIT_DAMAGE (padrão: 33)", p.PLAYER_HIT_DAMAGE, 5, 100, 1, (v) => updP({ PLAYER_HIT_DAMAGE: v })),
      ]),
    ]);

    const actionsCard = makeCard("Painel Tático ao Vivo (Sandbox)", "Ações instantâneas na partida em execução", "SANDBOX", [
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn gold small", text: "↺ Testar Loop 360°", onclick: () => { bridge.triggerBackLoop(); } }),
        el("button", { class: "tb-btn primary small", text: "❤ Curar 100%", onclick: () => { bridge.healFull(); showToast("Blindagem restaurada!"); } }),
        el("button", { class: "tb-btn small", text: "🛡 Ativar Escudo", onclick: () => { bridge.setShield(true); showToast("Escudo ativado!"); } }),
        el("button", { class: "tb-btn small", text: "🚀 +5 Foguetes", onclick: () => { bridge.setRockets((cat.runtime.rockets || 0) + 5); showToast("Foguetes abastecidos!"); } }),
        el("button", { class: "tb-btn warn small", text: "☠ Invocar Chefe da Fase", onclick: () => { bridge.spawnTestEnemy("bomber"); showToast("Chefe invocado!"); } }),
      ]),
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn small", text: "Equipar .50 CAL", onclick: () => bridge.equipWeapon("standard") }),
        el("button", { class: "tb-btn small", text: "Equipar Tiro Triplo", onclick: () => bridge.equipWeapon("spread") }),
        el("button", { class: "tb-btn small", text: "Equipar Canhão 20mm", onclick: () => bridge.equipWeapon("cannon") }),
        el("button", { class: "tb-btn small", text: "Equipar Rajada Rápida", onclick: () => bridge.equipWeapon("rapid") }),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [vitalsCard, actionsCard]));
  }

  function renderModeHud(cat) {
    inspectorTitle.textContent = "HUD de Voo & Controles Táteis";
    inspectorSubtitle.textContent = "Inspecione as 3 placas de aço rebitado da HUD e teste a exibição dos controles mobile.";

    const s = cat.saveData;
    const card = makeCard("Controles & Visibilidade HUD", "Testa o modo mobile e auto-tiro em tempo real", "HUD 2.5D", [
      el("div", { class: "field-list" }, [
        makeToggleField("Exibir Controles Mobile na Tela", "Analógico esquerdo + botões de tiro/foguete", s.touchControls !== false, (v) => bridge.updateSave({ touchControls: v })),
        makeToggleField("Auto-Tiro Ativo", "Disparo contínuo no Combate Aéreo", Boolean(s.autoFire), (v) => bridge.updateSave({ autoFire: v })),
      ]),
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn small", text: "📱 Simular Viewport Mobile", onclick: () => setViewportMode("mobile") }),
        el("button", { class: "tb-btn small", text: "🖥 Voltar Viewport 16:9", onclick: () => setViewportMode("desktop") }),
      ]),
    ]);

    const platesInfo = makeCard("Estrutura da HUD 2.5D", "Elementos em index.html e style.css", "ARQUITETURA", [
      el("p", { class: "asset-desc", text: "• Placa 1 (#stageHudPlate): Fase, bandeira em relevo, barra de progresso calibrada e meta de abates/setores." }),
      el("p", { class: "asset-desc", text: "• Placa 2 (#dogfightVitals): Barra de blindagem (+50% HP) com barra fantasma de dano (scaleX na GPU) e contador de foguetes." }),
      el("p", { class: "asset-desc", text: "• Placa 3 (#statusHudPlate): Placa de cobre da arma ativa, barra de duração, estrelas coletadas, moedas e selos 2X / Escudo." }),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [card, platesInfo]));
  }

  // --- 3. FASES & CENÁRIOS (FASES 1–5) ---
  function renderStageEditor(cat, stageId) {
    const st = cat.stages.find((s) => s.id === stageId) || cat.stages[0];
    inspectorTitle.textContent = `Fase ${st.id} · ${st.name}`;
    inspectorSubtitle.textContent = "Edite velocidade, abertura das torres, clima, modo noturno (refletores) e paleta do céu/terreno em tempo real.";

    inspectorActions.appendChild(
      el("button", {
        class: "tb-btn primary",
        text: "✈ Voar nesta Fase (Combate)",
        onclick: () => bridge.navigate({ screen: "playing", mode: "dogfight", stageId: st.id }),
      })
    );
    inspectorActions.appendChild(
      el("button", {
        class: "tb-btn",
        text: "🛫 Ver Decolagem",
        onclick: () => bridge.navigate({ screen: "takeoff", mode: "classic", stageId: st.id }),
      })
    );
    inspectorActions.appendChild(
      el("button", {
        class: "tb-btn warn",
        text: "☠ Invocar Chefe",
        onclick: () => {
          bridge.navigate({ screen: "playing", mode: "dogfight", stageId: st.id });
          setTimeout(() => bridge.spawnTestEnemy("bomber"), 120);
        },
      })
    );

    const updSt = (patch) => {
      bridge.updateStage(st.id, patch);
      setOverridePath("stages", String(st.id), patch);
      Object.assign(st, patch);
    };

    const isInf = st.targetSectors === "__INF__" || !Number.isFinite(Number(st.targetSectors));

    const gameplayCard = makeCard("Jogabilidade & Ritmo da Fase", "Velocidade, dificuldade e meta", `FASE ${st.id}`, [
      el("div", { class: "field-list" }, [
        makeTextField("Nome Completo da Fase", "name", st.name, (v) => updSt({ name: v })),
        makeTextField("Nome Curto (HUD)", "shortName", st.shortName, (v) => updSt({ shortName: v })),
        makeRangeField("Velocidade Base de Voo", "baseSpeed (px/s)", st.baseSpeed, 160, 420, 4, (v) => updSt({ baseSpeed: v })),
        makeRangeField("Abertura das Torres (Voo Rasante)", "gap (px)", st.gap, 115, 250, 2, (v) => updSt({ gap: v })),
        makeRangeField("Intervalo de Flak (Art. Antiaérea)", "flakRate (seg)", st.flakRate, 0.3, 4.0, 0.05, (v) => updSt({ flakRate: v })),
        isInf
          ? el("div", { class: "field-row" }, [
              el("div", { class: "field-label" }, [el("strong", { text: "Meta de Setores" }), el("small", { text: "Fase final configurada como infinita" })]),
              el("span", { class: "pill gold", text: "∞ INFINITO" }),
            ])
          : makeNumberField("Meta de Setores (Clássico)", "targetSectors", Number(st.targetSectors), 4, 120, 2, (v) => updSt({ targetSectors: v })),
      ]),
    ]);

    const atmosphereCard = makeCard("Atmosfera, Céu, Terreno & Refletores", "Reconstrói o céu 3D e luzes instantaneamente", st.isNight ? "NOTURNA" : "DIURNA", [
      el("div", { class: "field-list" }, [
        makeToggleField("Fase Noturna (Acende Refletores)", "isNightStage(stage)", Boolean(st.isNight), (v) => {
          updSt({ isNight: v });
          renderInspector();
        }),
        makeSelectField(
          "Clima / Tempo",
          "weather",
          st.weather,
          [
            { value: "clear", label: "Céu Limpo (clear)" },
            { value: "fog", label: "Neblina (fog)" },
            { value: "sand", label: "Areia do Deserto (sand)" },
            { value: "snow", label: "Neve / Inverno (snow)" },
            { value: "storm", label: "Tempestade de Fogo (storm)" },
          ],
          (v) => updSt({ weather: v })
        ),
        makeRangeField("Intensidade dos Holofotes", "searchlightAlpha", st.searchlightAlpha, 0.02, 0.5, 0.01, (v) => updSt({ searchlightAlpha: v })),
        makeColorField("Céu — Topo", "skyTop", rgbToHex(st.skyTop), (hex) => updSt({ skyTop: hexToRgb(hex) })),
        makeColorField("Céu — Meio", "skyMid", rgbToHex(st.skyMid), (hex) => updSt({ skyMid: hexToRgb(hex) })),
        makeColorField("Céu — Horizonte", "skyLow", rgbToHex(st.skyLow), (hex) => updSt({ skyLow: hexToRgb(hex) })),
        makeColorField("Solo Principal", "groundMain", st.groundMain, (hex) => updSt({ groundMain: hex })),
        makeColorField("Faixa Superior do Solo", "groundTop", st.groundTop, (hex) => updSt({ groundTop: hex })),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [gameplayCard, atmosphereCard]));

    // Stage 1 Special Architectural & Scenery Breakdown!
    if (stageId === 1) {
      inspectorContent.appendChild(
        el("div", { class: "section-title" }, [
          el("span", { text: "🏛 Prédios 2.5D da Fase 1 (9 Edifícios — franceBuildings3d.js)" }),
          el("span", { class: "pill green", text: "OTIMIZADO · BATCHED" }),
        ])
      );
      const bGrid = el("div", { class: "card-grid" });
      for (const b of STAGE1_BUILDINGS_CATALOG) {
        bGrid.appendChild(makeAssetCard(b));
      }
      inspectorContent.appendChild(bGrid);

      inspectorContent.appendChild(
        el("div", { class: "section-title" }, [
          el("span", { text: "🗼 Monumentos da Fase 1 (franceMonuments3d.js)" }),
        ])
      );
      const mGrid = el("div", { class: "card-grid wide" });
      for (const m of STAGE1_MONUMENTS_CATALOG) mGrid.appendChild(makeAssetCard(m));
      inspectorContent.appendChild(mGrid);

      inspectorContent.appendChild(
        el("div", { class: "section-title" }, [
          el("span", { text: "🛫 Aeroporto, Pista & Construções (airfieldAndBg3d.js)" }),
        ])
      );
      const aGrid = el("div", { class: "card-grid" });
      for (const a of STAGE1_AIRFIELD_CATALOG) aGrid.appendChild(makeAssetCard(a));
      inspectorContent.appendChild(aGrid);

      inspectorContent.appendChild(
        el("div", { class: "section-title" }, [
          el("span", { text: "☁ 8 Modelos de Nuvens Volumétricas (clouds3d.js)" }),
        ])
      );
      const cGrid = el("div", { class: "card-grid compact" });
      STAGE1_CLOUDS_CATALOG.forEach((lbl, idx) => {
        cGrid.appendChild(
          el("div", { class: "asset-card" }, [
            el("div", { class: "asset-card-top" }, [
              el("strong", { text: lbl }),
              el("span", { class: "pill", text: `#${idx + 1}` }),
            ]),
            el("span", { class: "file-tag", text: "clouds3d.js" }),
          ])
        );
      });
      inspectorContent.appendChild(cGrid);
    } else {
      const stageNotes = {
        2: "Cenário noturno da Batalha de Londres com Big Ben / Tower Bridge ao fundo, lua cheia, holofotes antiaéreos ativos e brilho de incêndios no horizonte.",
        3: "Deserto de El Alamein com dunas esculpidas em PBR, Pirâmides e Esfinge ao fundo, sol dourado baixo e tempestade de areia leve.",
        4: "Inverno rigoroso em Stalingrado com solo nevado reflexivo, ruínas industriais soviéticas, flocos de neve e brilho laranja no horizonte.",
        5: "Ataque final a Berlim com céu em tempestade de fogo, Portão de Brandemburgo, flak pesado e progressão infinita de setores/abates.",
      };
      inspectorContent.appendChild(
        makeCard(`Cenário 2.5D — Fase ${stageId}`, `Landmark: "${st.landmark}" · Defesa: "${st.defenseStyle}"`, "CENÁRIO", [
          el("p", { class: "asset-desc", text: stageNotes[stageId] || "" }),
          el("div", { class: "btn-row" }, [
            el("button", {
              class: "tb-btn gold small",
              text: "📋 Copiar Prompt p/ Redesenhar Cenário no Antigravity",
              onclick: () =>
                copyTextToClipboard(
                  `Quero personalizar o cenário da Fase ${stageId} (${st.name}, landmark "${st.landmark}") em scene3d.js seguindo minhas novas referências visuais.`,
                  "Prompt do cenário copiado!"
                ),
            }),
          ]),
        ])
      );
    }
  }

  function makeAssetCard(item) {
    const swatches = el(
      "div",
      { class: "swatch-row" },
      (item.swatches || []).map((hex) => {
        const dot = el("span", { class: "swatch-dot", title: hex });
        dot.style.background = hex;
        return dot;
      })
    );
    return el("div", { class: "asset-card" }, [
      el("div", { class: "asset-card-top" }, [
        el("strong", { text: item.name }),
      ]),
      el("p", { class: "asset-desc", text: item.desc }),
      el("div", { class: "field-row" }, [
        swatches,
        el("span", { class: "file-tag", text: item.file }),
      ]),
      el("div", { class: "btn-row" }, [
        el("button", {
          class: "tb-btn small",
          text: "📋 Pedir Ajuste no Antigravity",
          onclick: () =>
            copyTextToClipboard(
              `No arquivo ${item.file}, quero ajustar o elemento "${item.name}": `,
              `Prompt pronto para "${item.name}" copiado!`
            ),
        }),
      ]),
    ]);
  }

  // --- 4. AERONAVES & INIMIGOS ---
  function renderPlayerAircraft(cat) {
    inspectorTitle.textContent = "Avião do Jogador — Spitfire Mk.I (2.5D)";
    inspectorSubtitle.textContent = "Alterne pinturas ao vivo, ajuste blindagem e teste armas diretamente no caça principal.";

    const livBtns = el(
      "div",
      { class: "btn-row" },
      cat.liveries.map((lv) =>
        el("button", {
          class: `tb-btn small ${cat.saveData.liveryId === lv.id ? "gold" : ""}`,
          text: lv.name,
          onclick: () => {
            bridge.selectLivery(lv.id);
            renderInspector();
          },
        })
      )
    );

    const card = makeCard("Spitfire Mk.I — Controles Rápidos", "Modelo 3D em scene3d.js (setupPlayerPlane)", "JOGADOR", [
      el("p", { class: "asset-desc", text: "Caça britânico WWII com hélice animada, trem de pouso retrátil na decolagem, canhões alares, escape flamejante e escudo de energia opcional." }),
      livBtns,
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn primary small", text: "🎨 Editar Cores das Pinturas", onclick: () => selectSection("start_garage_liveries") }),
        el("button", { class: "tb-btn small", text: "🛡 Alternar Escudo", onclick: () => bridge.setShield(!cat.runtime.hasShield) }),
        el("button", { class: "tb-btn small", text: "🛫 Ver na Pista de Decolagem", onclick: () => bridge.navigate({ screen: "takeoff", stageId: Number(quickStageSelect.value) }) }),
      ]),
    ]);
    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [card]));
  }

  function renderEnemySquadrons() {
    inspectorTitle.textContent = "Esquadrões Inimigos (4 Classes)";
    inspectorSubtitle.textContent = "Inspecione cada aeronave hostil e invoque diretamente na tela de combate aéreo para testar visual e IA.";

    const grid = el("div", { class: "card-grid" });
    for (const en of ENEMY_SQUADRONS_CATALOG) {
      const swatches = el(
        "div",
        { class: "swatch-row" },
        en.swatches.map((hex) => {
          const d = el("span", { class: "swatch-dot", title: hex });
          d.style.background = hex;
          return d;
        })
      );
      grid.appendChild(
        makeCard(en.name, en.stages, en.kind.toUpperCase(), [
          el("p", { class: "asset-desc", text: en.desc }),
          swatches,
          el("div", { class: "btn-row" }, [
            el("button", {
              class: "tb-btn warn small",
              text: "🎯 Invocar na Tela",
              onclick: () => {
                bridge.spawnTestEnemy(en.kind);
                showToast(`${en.name} invocado no combate!`);
              },
            }),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderBossesSection(cat) {
    inspectorTitle.textContent = "Chefes das 5 Fases (BOSS_SPECS)";
    inspectorSubtitle.textContent = "Edite nomes, subtítulos e cores de cada chefe e invoque qualquer um ao vivo na sua fase correspondente.";

    const grid = el("div", { class: "card-grid" });
    for (const b of cat.bosses) {
      const updB = (patch) => {
        bridge.updateBoss(b.index, patch);
        setOverridePath("bosses", String(b.index), patch);
      };
      grid.appendChild(
        makeCard(`Fase ${b.stageId} — ${b.name}`, b.subtitle, "CHEFE", [
          el("div", { class: "field-list" }, [
            makeTextField("Nome do Chefe", "name", b.name, (v) => updB({ name: v })),
            makeTextField("Subtítulo", "subtitle", b.subtitle, (v) => updB({ subtitle: v })),
            makeColorField("Cor Superior", "top", b.top, (v) => updB({ top: v })),
            makeColorField("Cor Inferior", "bot", b.bot, (v) => updB({ bot: v })),
            makeColorField("Cor de Destaque", "accent", b.accent, (v) => updB({ accent: v })),
          ]),
          el("div", { class: "btn-row" }, [
            el("button", {
              class: "tb-btn warn small",
              text: `☠ Invocar na Fase ${b.stageId}`,
              onclick: () => {
                quickStageSelect.value = String(b.stageId);
                bridge.navigate({ screen: "playing", mode: "dogfight", stageId: b.stageId });
                setTimeout(() => bridge.spawnTestEnemy("bomber"), 140);
                showToast(`Chefe "${b.name}" invocado na Fase ${b.stageId}!`);
              },
            }),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderBgFleetSection() {
    inspectorTitle.textContent = "Frota Aérea de Fundo (Cenário 2.5D)";
    inspectorSubtitle.textContent = "Dirigíveis DB-42 e Bombardeiros Avro Lancaster que patrulham o céu ao fundo das fases.";

    const grid = el("div", { class: "card-grid wide" });
    for (const f of BG_FLEET_CATALOG) grid.appendChild(makeAssetCard(f));
    inspectorContent.appendChild(grid);
  }

  // --- 5. ITENS COLETÁVEIS & ARMAS ---
  function renderWeaponsSection(cat) {
    inspectorTitle.textContent = "Armas Especiais (WEAPON_SYSTEMS)";
    inspectorSubtitle.textContent = "Edite cadência (cooldown), rótulo e cor dos projéteis, e equipe qualquer arma instantaneamente no preview.";

    const grid = el("div", { class: "card-grid" });
    for (const [key, w] of Object.entries(cat.weapons)) {
      const updW = (patch) => {
        bridge.updateWeapon(key, patch);
        setOverridePath("weapons", key, patch);
      };
      grid.appendChild(
        makeCard(w.label, `Chave interna: ${key}`, `${w.cooldown}s`, [
          el("div", { class: "field-list" }, [
            makeTextField("Rótulo da Arma", "label", w.label, (v) => updW({ label: v })),
            makeRangeField("Cadência (Cooldown em s)", "Menor = mais rápido", w.cooldown, 0.04, 0.5, 0.01, (v) => updW({ cooldown: v })),
            makeColorField("Cor Principal", "color", w.color, (v) => updW({ color: v })),
          ]),
          el("div", { class: "btn-row" }, [
            el("button", {
              class: "tb-btn primary small",
              text: "🔥 Equipar no Avião",
              onclick: () => {
                bridge.navigate({ screen: "playing", mode: "dogfight", stageId: Number(quickStageSelect.value) || 1 });
                bridge.equipWeapon(key);
                showToast(`Arma "${w.label}" equipada!`);
              },
            }),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderCollectiblesSection(cat) {
    inspectorTitle.textContent = "Itens Coletáveis & Power-ups (ITEM_TYPES)";
    inspectorSubtitle.textContent = "Edite pontuação, moedas e cores de cada coletável, ou faça surgir o item diretamente à frente do avião.";

    const grid = el("div", { class: "card-grid" });
    for (const [key, it] of Object.entries(cat.items)) {
      const updI = (patch) => {
        bridge.updateItem(key, patch);
        setOverridePath("items", key, patch);
      };
      grid.appendChild(
        makeCard(`${it.symbol} ${it.label}`, `ID: ${key}`, `+${it.points} pts`, [
          el("div", { class: "field-list" }, [
            makeTextField("Nome / Rótulo", "label", it.label, (v) => updI({ label: v })),
            makeNumberField("Pontos", "points", it.points, 0, 5000, 10, (v) => updI({ points: v })),
            makeNumberField("Moedas", "coins", it.coins || 0, 0, 500, 1, (v) => updI({ coins: v })),
            makeColorField("Cor Principal", "color", it.color, (v) => updI({ color: v })),
            makeColorField("Cor do Anel", "ring", it.ring, (v) => updI({ ring: v })),
          ]),
          el("div", { class: "btn-row" }, [
            el("button", {
              class: "tb-btn gold small",
              text: "✨ Spawnar na Frente do Avião",
              onclick: () => {
                bridge.spawnTestItem(key);
                showToast(`Item "${it.label}" gerado no voo!`);
              },
            }),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  function renderLootProfilesSection(cat) {
    inspectorTitle.textContent = "Balanceamento de Drops por Fase (STAGE_LOOT_PROFILES)";
    inspectorSubtitle.textContent = "Controle o limite simultâneo de itens na tela, bônus de queda e intervalos de cooldown em cada fase.";

    const grid = el("div", { class: "card-grid" });
    for (const [stId, lp] of Object.entries(cat.lootProfiles)) {
      const updL = (patch) => {
        bridge.updateLootProfile(stId, patch);
        setOverridePath("lootProfiles", stId, patch);
      };
      grid.appendChild(
        makeCard(`Drops — Fase ${stId}`, "Frequência e limites de itens coletáveis", `MÁX ${lp.maxActive}`, [
          el("div", { class: "field-list" }, [
            makeRangeField("Máx. Itens Simultâneos", "maxActive", lp.maxActive, 1, 8, 1, (v) => updL({ maxActive: v })),
            makeRangeField("Bônus de Chance de Drop", "dropBonus", lp.dropBonus, 0, 0.5, 0.01, (v) => updL({ dropBonus: v })),
            makeRangeField("Cooldown Power-up (Combate)", "powerupCooldown (s)", lp.powerupCooldown, 1, 20, 0.5, (v) => updL({ powerupCooldown: v })),
            makeRangeField("Cooldown Power-up (Clássico)", "classicCooldown (s)", lp.classicCooldown, 1, 25, 0.5, (v) => updL({ classicCooldown: v })),
            makeRangeField("Setores entre Power-ups", "classicPowerupSectors", lp.classicPowerupSectors, 1, 10, 1, (v) => updL({ classicPowerupSectors: v })),
          ]),
        ])
      );
    }
    inspectorContent.appendChild(grid);
  }

  // --- 6. DESEMPENHO & VISUAL 2.5D ---
  function renderEngineVisuals(cat) {
    inspectorTitle.textContent = "Motor 3D, Iluminação PBR, Neblina & FPS";
    inspectorSubtitle.textContent = "Ajuste exposição ACES Filmic, intensidade das luzes, neblina, refletores noturnos e travamento de DPR ao vivo.";

    const s3 = cat.scene3d;
    const upd3 = (patch) => {
      bridge.updateScene3D(patch);
      setOverridePath("scene3d", patch);
    };

    const lightCard = makeCard("Iluminação & Exposição (Three.js)", "Aplicado a cada quadro sem reconstruir a cena", "PBR 2.5D", [
      el("div", { class: "field-list" }, [
        makeRangeField("Exposição (ToneMapping)", "toneMappingExposure (padrão: 1.04)", s3.toneMappingExposure, 0.6, 1.8, 0.02, (v) => upd3({ toneMappingExposure: v })),
        makeRangeField("Luz Solar Principal (Sun)", "sunLight.intensity", s3.sunIntensity, 0.4, 3.2, 0.04, (v) => upd3({ sunIntensity: v })),
        makeRangeField("Luz de Contorno (Rim Light)", "rimLight.intensity", s3.rimIntensity, 0, 2.4, 0.04, (v) => upd3({ rimIntensity: v })),
        makeRangeField("Luz Hemisférica (Céu/Chão)", "hemiLight.intensity", s3.hemiIntensity, 0.1, 2.0, 0.05, (v) => upd3({ hemiIntensity: v })),
        makeRangeField("Reflexo Metálico (IBL Env)", "environmentIntensity", s3.envIntensity, 0, 0.8, 0.02, (v) => upd3({ envIntensity: v })),
      ]),
    ]);

    const fogCard = makeCard("Neblina, Refletores & Resolução (DPR)", "Nitidez e desempenho em tempo real", `${s3.maxAniso || 8}x ANISO`, [
      el("div", { class: "field-list" }, [
        makeRangeField("Neblina — Início (Near)", "scene.fog.near (padrão: 1480)", s3.fogNear, 600, 2400, 40, (v) => upd3({ fogNear: v })),
        makeRangeField("Neblina — Fim (Far)", "scene.fog.far (padrão: 2400)", s3.fogFar, 1200, 3800, 40, (v) => upd3({ fogFar: v })),
        makeSelectField(
          "Modo dos Refletores Antiaéreos",
          "Padrão: ligados apenas em fases noturnas",
          s3.searchlightMode || "auto",
          [
            { value: "auto", label: "Automático (Só Fases Noturnas)" },
            { value: "on", label: "Forçar LIGADOS (Teste)" },
            { value: "off", label: "Forçar DESLIGADOS" },
          ],
          (v) => upd3({ searchlightMode: v })
        ),
        makeSelectField(
          "Resolução Dinâmica (DPR)",
          `Atual: ${s3.currentDpr}x · Máx: ${s3.maxDpr}x`,
          s3.dprLocked ? String(s3.currentDpr) : "auto",
          [
            { value: "auto", label: "Automático (DPR Dinâmico)" },
            { value: "1", label: "Travado 1.0x (Máximo FPS)" },
            { value: "1.25", label: "Travado 1.25x (Equilibrado)" },
            { value: "1.5", label: "Travado 1.5x (Alta Nitidez)" },
            { value: "2", label: "Travado 2.0x (Ultra Retina)" },
          ],
          (v) => upd3({ dprMode: v })
        ),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [lightCard, fogCard]));
  }

  // --- 7. EXPORTAR & SINCRONIZAR COM O ANTIGRAVITY ---
  function renderSyncExport() {
    inspectorTitle.textContent = "Exportar & Sincronizar com o Antigravity";
    inspectorSubtitle.textContent = "Salve alterações no navegador, exporte/importe JSON ou copie o prompt pronto para aplicar permanentemente no código via Antigravity.";

    const diffs = computeDiffEntries();
    const diffList = el("div", { class: "diff-list" });
    if (diffs.length === 0) {
      diffList.appendChild(el("div", { class: "loading-box", text: "Nenhuma alteração em relação aos valores padrão do código." }));
    } else {
      for (const d of diffs) {
        diffList.appendChild(
          el("div", { class: "diff-item" }, [
            el("span", { text: d.path }),
            el("span", {}, [
              el("span", { class: "diff-old", text: JSON.stringify(d.oldVal) }),
              " → ",
              el("span", { class: "diff-new", text: JSON.stringify(d.newVal) }),
            ]),
          ])
        );
      }
    }

    const promptArea = el("textarea", { class: "ed-textarea" });
    promptArea.value = buildAntigravityPrompt();

    const jsonArea = el("textarea", { class: "ed-textarea" });
    jsonArea.value = JSON.stringify(overrides, null, 2);

    const diffCard = makeCard(`Resumo das Alterações (${diffs.length})`, "Diferenças ao vivo em relação ao código atual", "DIFF", [
      diffList,
      el("div", { class: "btn-row" }, [
        el("button", { class: "tb-btn primary", text: "💾 Salvar no Jogo (LocalStorage)", onclick: saveOverridesNow }),
        el("button", { class: "tb-btn danger", text: "↺ Restaurar Todos os Padrões", onclick: resetAllNow }),
      ]),
    ]);

    const promptCard = makeCard("Prompt Pronto para o Antigravity", "Cole no chat para transformar suas edições visuais em código definitivo", "ANTIGRAVITY", [
      promptArea,
      el("div", { class: "btn-row" }, [
        el("button", {
          class: "tb-btn gold",
          text: "📋 Copiar Prompt para o Antigravity",
          onclick: () => copyTextToClipboard(promptArea.value, "Prompt copiado! Cole no chat do Antigravity."),
        }),
      ]),
    ]);

    const jsonCard = makeCard("Backup JSON (Exportar / Importar)", "Salve presets de balanceamento ou importe configurações", "JSON", [
      jsonArea,
      el("div", { class: "btn-row" }, [
        el("button", {
          class: "tb-btn small",
          text: "📋 Copiar JSON",
          onclick: () => copyTextToClipboard(jsonArea.value, "JSON copiado!"),
        }),
        el("button", {
          class: "tb-btn small",
          text: "⬇ Baixar .json",
          onclick: () => {
            const blob = new Blob([jsonArea.value], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "asas-de-ferro-studio-preset.json";
            a.click();
            URL.revokeObjectURL(url);
          },
        }),
        el("button", {
          class: "tb-btn primary small",
          text: "⬆ Aplicar JSON Colado",
          onclick: () => {
            try {
              const parsed = JSON.parse(jsonArea.value);
              overrides = parsed || {};
              bridge.saveOverrides(overrides);
              frame.contentWindow.location.reload();
              showToast("Preset JSON salvo e recarregado no jogo!");
            } catch {
              showToast("JSON inválido! Verifique a sintaxe.");
            }
          },
        }),
      ]),
    ]);

    inspectorContent.appendChild(el("div", { class: "card-grid wide" }, [diffCard, promptCard, jsonCard]));
  }

  // =========================================================================
  // GLOBAL STUDIO CONTROLS & TELEMETRY LOOP
  // =========================================================================
  function saveOverridesNow() {
    if (!bridge) return;
    bridge.saveOverrides(overrides);
    showToast("Alterações salvas! Elas serão aplicadas automaticamente ao abrir o jogo.");
  }

  function resetAllNow() {
    if (!bridge) return;
    overrides = {};
    bridge.resetAllOverrides();
    updateChangesBadge();
    renderInspector();
    showToast("Todos os valores foram restaurados ao padrão do código!");
  }

  function setViewportMode(mode) {
    const stageWrap = document.getElementById("previewStageWrap");
    const previewPane = document.getElementById("previewPane");
    stageWrap.dataset.viewport = mode;
    previewPane.classList.toggle("expanded", mode === "full");
    document.querySelectorAll("[data-viewport]").forEach((b) => {
      if (b.tagName === "BUTTON") b.classList.toggle("active", b.dataset.viewport === mode);
    });
  }

  // Topbar & Toolbar listeners
  document.getElementById("toggleSidebarBtn").addEventListener("click", () => {
    document.getElementById("studioSidebar").classList.toggle("collapsed");
  });

  sidebarSearch.addEventListener("input", () => renderSidebar(sidebarSearch.value));

  document.querySelectorAll("button[data-viewport]").forEach((btn) => {
    btn.addEventListener("click", () => setViewportMode(btn.dataset.viewport));
  });

  document.querySelectorAll("button[data-layout-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const layout = btn.dataset.layoutBtn;
      document.getElementById("studioWorkspace").dataset.layout = layout;
      document.getElementById("previewPane").classList.remove("expanded");
      document.querySelectorAll("button[data-layout-btn]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  quickStageSelect.addEventListener("change", () => {
    if (!bridge) return;
    const stId = Number(quickStageSelect.value) || 1;
    bridge.navigate({ stageId: stId });
    if (activeSection.startsWith("stage_")) {
      selectSection(`stage_${stId}`, false);
    }
  });

  document.getElementById("quickFlyClassicBtn").addEventListener("click", () => {
    if (!bridge) return;
    bridge.navigate({ screen: "playing", mode: "classic", stageId: Number(quickStageSelect.value) || 1 });
  });

  document.getElementById("quickFlyDogfightBtn").addEventListener("click", () => {
    if (!bridge) return;
    bridge.navigate({ screen: "playing", mode: "dogfight", stageId: Number(quickStageSelect.value) || 1 });
  });

  document.getElementById("quickPauseBtn").addEventListener("click", () => {
    if (!bridge) return;
    bridge.togglePause();
  });

  document.getElementById("quickBossBtn").addEventListener("click", () => {
    if (!bridge) return;
    bridge.spawnTestEnemy("bomber");
    showToast("Chefe da fase invocado!");
  });

  document.getElementById("reloadPreviewBtn").addEventListener("click", () => {
    frame.contentWindow.location.reload();
  });

  godModeBtn.addEventListener("click", () => {
    if (!bridge) return;
    const cur = bridge.getRuntimeMetrics().godMode;
    const next = bridge.setGodMode(!cur);
    godModeBtn.textContent = next ? "🛡 Imortal: ON" : "🛡 Imortal: OFF";
    godModeBtn.classList.toggle("active-toggle", next);
    showToast(next ? "Modo Imortal ativado — explore os cenários sem morrer!" : "Modo Imortal desativado.");
  });

  document.getElementById("saveOverridesBtn").addEventListener("click", saveOverridesNow);
  document.getElementById("resetAllBtn").addEventListener("click", resetAllNow);
  document.getElementById("copyPromptTopBtn").addEventListener("click", () => {
    copyTextToClipboard(buildAntigravityPrompt(), "Prompt com todas as alterações copiado para o Antigravity!");
  });

  // Telemetry polling (2x per second, ultra-lightweight)
  const telFps = document.getElementById("telFps");
  const telDpr = document.getElementById("telDpr");
  const telCalls = document.getElementById("telCalls");
  const telTris = document.getElementById("telTris");
  const telState = document.getElementById("telState");

  setInterval(() => {
    if (!bridge) return;
    try {
      const m = bridge.getRuntimeMetrics();
      telFps.textContent = String(m.fps || "--");
      telDpr.textContent = m.currentDpr ? `${m.currentDpr}x` : "--";
      telCalls.textContent = String(m.drawCalls ?? "--");
      telTris.textContent = m.triangles ? `${(m.triangles / 1000).toFixed(1)}k` : "--";
      const modeTxt = m.activeMode === "dogfight" ? "COMBATE" : "RASANTE";
      telState.textContent = `${String(m.state || "menu").toUpperCase()} · ${modeTxt} · F${m.stageId || 1}`;
    } catch {
      // Frame might be reloading
    }
  }, 500);

  // Connect to embedded game iframe
  function connectToGameFrame() {
    let attempts = 0;
    const tryAttach = () => {
      attempts += 1;
      try {
        const win = frame.contentWindow;
        if (win && win.AsasStudioBridge) {
          bridge = win.AsasStudioBridge;
          overrides = bridge.loadOverrides() || {};
          updateChangesBadge();
          renderSidebar();
          renderInspector();
          return;
        }
      } catch {
        // Wait for iframe boot
      }
      if (attempts < 80) setTimeout(tryAttach, 100);
      else inspectorContent.innerHTML = `<div class="loading-box">Não foi possível conectar ao jogo. Recarregue a página.</div>`;
    };
    tryAttach();
  }

  frame.addEventListener("load", connectToGameFrame);
  renderSidebar();
  connectToGameFrame();
})();
