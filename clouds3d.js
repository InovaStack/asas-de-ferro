import * as THREE from "three";

// ============================================================================
// 8 Faithful High-Definition Painterly Volumetric Cloud Models (512x256 each)
// Cached once on startup & shared across cloudPool (1 sprite per cloud = ultra-fast!)
// ============================================================================

let _cloudModelsCache = null;

// Painterly sculpted cumulus puff with crisp sunlit top crest & cool volumetric base shadow
function paintPuff(ctx, cx, cy, rx, ry, pal) {
  // 1. Base cool shadow body
  const baseG = ctx.createRadialGradient(
    cx - rx * 0.1,
    cy - ry * 0.28,
    Math.min(rx, ry) * 0.08,
    cx,
    cy + ry * 0.18,
    Math.max(rx, ry) * 1.05
  );
  baseG.addColorStop(0, pal.mid);
  baseG.addColorStop(0.58, pal.shadow);
  baseG.addColorStop(0.88, pal.deep);
  baseG.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = baseG;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Crisp sunlit upper-left cauliflower highlight crest
  const hiG = ctx.createRadialGradient(
    cx - rx * 0.16,
    cy - ry * 0.34,
    Math.min(rx, ry) * 0.04,
    cx - rx * 0.06,
    cy - ry * 0.16,
    Math.max(rx, ry) * 0.82
  );
  hiG.addColorStop(0, pal.hi);
  hiG.addColorStop(0.52, pal.lit);
  hiG.addColorStop(0.86, pal.litFade);
  hiG.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hiG;
  ctx.beginPath();
  ctx.ellipse(cx - rx * 0.05, cy - ry * 0.14, rx * 0.84, ry * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Soft flat base shading pass to give clouds crisp atmospheric undersides
function paintFlatUnderside(ctx, cx, cy, rx, ry, colorCore, colorEdge) {
  const g = ctx.createRadialGradient(cx, cy - ry * 0.15, rx * 0.08, cx, cy, rx);
  g.addColorStop(0, colorCore);
  g.addColorStop(0.68, colorEdge);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Delicate wind-swept filament ribbon for Model 4 & Model 7 (Cirrus-Stratus)
function paintSilkWisp(ctx, pts, width, colStart, colMid, colEnd) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1]);
  g.addColorStop(0, colStart);
  g.addColorStop(0.42, colMid);
  g.addColorStop(1, colEnd);
  ctx.strokeStyle = g;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i += 2) {
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
  }
  ctx.stroke();
  ctx.restore();
}

function makeCanvas(w = 512, h = 256) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext("2d") };
}

function toCloudTex(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const PAL_CLASSIC = {
  hi: "rgba(255, 255, 255, 0.98)",
  lit: "rgba(244, 248, 253, 0.88)",
  litFade: "rgba(222, 232, 242, 0.25)",
  mid: "rgba(218, 227, 237, 0.92)",
  shadow: "rgba(156, 171, 188, 0.76)",
  deep: "rgba(104, 120, 138, 0.42)",
};

const PAL_STORM = {
  hi: "rgba(170, 176, 184, 0.94)",
  lit: "rgba(130, 138, 148, 0.86)",
  litFade: "rgba(94, 102, 114, 0.3)",
  mid: "rgba(92, 98, 108, 0.94)",
  shadow: "rgba(58, 64, 74, 0.88)",
  deep: "rgba(36, 40, 48, 0.68)",
};

const PAL_SEARCHLIGHT = {
  hi: "rgba(255, 254, 244, 0.98)",
  lit: "rgba(250, 245, 230, 0.9)",
  litFade: "rgba(232, 222, 198, 0.28)",
  mid: "rgba(216, 214, 206, 0.92)",
  shadow: "rgba(158, 164, 174, 0.76)",
  deep: "rgba(116, 122, 134, 0.44)",
};

// ============================================================================
// MODELO 1 — Nuvem Cumulus Clássica (Towering Sculpted Cauliflower Cumulus)
// ============================================================================
function buildModel1() {
  const { c, ctx } = makeCanvas(512, 288);
  // Deep flat base shadow foundation
  paintFlatUnderside(ctx, 256, 232, 198, 34, "rgba(102, 118, 136, 0.84)", "rgba(126, 142, 160, 0.36)");

  // Back-layer billowed lobes
  const backPuffs = [
    [136, 198, 56, 38],
    [184, 142, 64, 58],
    [252, 86, 62, 62],
    [304, 128, 58, 54],
    [362, 176, 54, 46],
    [408, 214, 44, 28],
    [92, 218, 48, 26],
  ];
  for (const [x, y, rx, ry] of backPuffs) paintPuff(ctx, x, y, rx, ry, PAL_CLASSIC);

  // Foreground sculpted cauliflower domes (rich volumetric depth!)
  const frontPuffs = [
    [156, 184, 52, 46],
    [214, 136, 54, 52],
    [256, 76, 48, 48],
    [232, 176, 58, 48],
    [292, 152, 52, 48],
    [340, 188, 50, 42],
    [118, 214, 46, 28],
    [194, 212, 54, 34],
    [274, 210, 56, 34],
    [348, 216, 48, 30],
    [392, 224, 38, 22],
    // Crisp bright sunlit crown sub-lobes
    [244, 58, 32, 30],
    [274, 72, 28, 26],
    [212, 110, 32, 30],
    [164, 148, 30, 28],
    [304, 126, 28, 26],
    [356, 166, 28, 26],
    [248, 154, 34, 32],
    [292, 184, 34, 30],
  ];
  for (const [x, y, rx, ry] of frontPuffs) paintPuff(ctx, x, y, rx, ry, PAL_CLASSIC);

  // Smooth cool-blue atmospheric base grounding
  paintFlatUnderside(ctx, 252, 236, 184, 22, "rgba(116, 132, 150, 0.56)", "rgba(128, 144, 162, 0.14)");
  return { tex: toCloudTex(c), aspect: 1.78, baseScale: 1.12, kind: "classic" };
}

// ============================================================================
// MODELO 2 — Nuvem Horizontal Longa (Parallax Stratocumulus Bank + Trailing Wisps)
// ============================================================================
function buildModel2() {
  const { c, ctx } = makeCanvas(512, 224);
  // Long flat horizontal underside
  paintFlatUnderside(ctx, 235, 148, 200, 22, "rgba(110, 126, 144, 0.72)", "rgba(126, 142, 160, 0.24)");

  // Main left-center elongated stratocumulus ridge
  const mainPuffs = [
    [98, 138, 56, 20],
    [146, 114, 52, 32],
    [194, 92, 54, 38],
    [246, 108, 56, 36],
    [302, 122, 54, 28],
    [358, 136, 52, 20],
    [172, 128, 54, 26],
    [232, 132, 58, 26],
    [292, 138, 52, 22],
    [188, 76, 34, 26],
    [236, 86, 32, 24],
    [282, 104, 30, 22],
  ];
  for (const [x, y, rx, ry] of mainPuffs) paintPuff(ctx, x, y, rx, ry, PAL_CLASSIC);

  // Detached upper-right & lower-right/left parallax satellite wisps (faithful to Model 2!)
  const satellites = [
    [356, 74, 42, 13],
    [388, 78, 30, 10],
    [438, 106, 34, 10],
    [382, 174, 54, 15],
    [426, 180, 38, 11],
    [136, 182, 48, 12],
    [246, 178, 42, 10],
  ];
  for (const [x, y, rx, ry] of satellites) paintPuff(ctx, x, y, rx, ry, PAL_CLASSIC);

  return { tex: toCloudTex(c), aspect: 2.35, baseScale: 1.24, kind: "classic" };
}

// ============================================================================
// MODELO 3 — Nuvem Estratificada (Stacked Horizontal Layered Cloud Shelves)
// ============================================================================
function buildModel3() {
  const { c, ctx } = makeCanvas(512, 256);
  const drawShelf = (cx, cy, halfW, h) => {
    paintFlatUnderside(ctx, cx, cy + h * 0.34, halfW, h * 0.44, "rgba(104, 120, 138, 0.78)", "rgba(124, 140, 158, 0.2)");
    const lobes = 5;
    for (let i = 0; i < lobes; i++) {
      const t = i / (lobes - 1) - 0.5; // -0.5..0.5
      const lx = cx + t * halfW * 1.45;
      const arch = 1 - Math.abs(t) * 1.15;
      const rx = halfW * (0.34 + arch * 0.14);
      const ry = h * (0.45 + arch * 0.45);
      paintPuff(ctx, lx, cy - arch * h * 0.24, rx, ry, PAL_CLASSIC);
    }
  };

  // 4 distinct stacked horizontal cloud strata matching Model 3!
  drawShelf(266, 70, 148, 34);
  drawShelf(218, 108, 118, 22);
  drawShelf(336, 132, 110, 22);
  drawShelf(204, 168, 144, 30);
  drawShelf(328, 198, 96, 20);
  drawShelf(242, 212, 82, 16);

  return { tex: toCloudTex(c), aspect: 2.08, baseScale: 1.18, kind: "classic" };
}

// ============================================================================
// MODELO 4 — Nuvem Desfeita / Difusa (Windswept Frayed Misty Cloud)
// ============================================================================
function buildModel4() {
  const { c, ctx } = makeCanvas(512, 256);
  const PAL_MIST = {
    hi: "rgba(250, 252, 255, 0.78)",
    lit: "rgba(228, 236, 244, 0.62)",
    litFade: "rgba(196, 208, 222, 0.18)",
    mid: "rgba(194, 206, 218, 0.68)",
    shadow: "rgba(142, 156, 172, 0.48)",
    deep: "rgba(96, 112, 128, 0.22)",
  };

  // Frayed irregular windswept cloud puffs
  const puffs = [
    [130, 156, 62, 34],
    [192, 116, 68, 46],
    [256, 108, 66, 44],
    [324, 118, 62, 36],
    [224, 158, 64, 38],
    [296, 168, 62, 36],
    [364, 146, 54, 28],
    [172, 182, 54, 28],
    [342, 192, 48, 24],
  ];
  for (const [x, y, rx, ry] of puffs) paintPuff(ctx, x, y, rx, ry, PAL_MIST);

  // Diagonal wind-blown frayed tendrils streaming off upper-right & lower-left
  const wisps = [
    [[118, 176], [190, 146], [268, 126], [356, 92], [446, 62]],
    [[154, 140], [234, 112], [320, 96], [408, 72], [462, 48]],
    [[198, 174], [286, 154], [372, 134], [430, 108], [468, 86]],
    [[78, 192], [148, 176], [220, 170], [300, 184], [386, 206]],
  ];
  for (const pts of wisps) {
    paintSilkWisp(ctx, pts, 18, "rgba(218, 228, 238, 0.04)", "rgba(240, 246, 252, 0.34)", "rgba(218, 228, 238, 0)");
    paintSilkWisp(ctx, pts, 7, "rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.44)", "rgba(255, 255, 255, 0)");
  }
  return { tex: toCloudTex(c), aspect: 2.0, baseScale: 1.16, kind: "diffuse" };
}

// ============================================================================
// MODELO 5 — Nuvem de Tempestade / Flak (Heavy Dark Storm + Copper-Amber Underglow!)
// ============================================================================
function buildModel5() {
  const { c, ctx } = makeCanvas(512, 288);
  // Heavy dark storm foundation
  paintFlatUnderside(ctx, 252, 232, 206, 40, "rgba(32, 36, 44, 0.92)", "rgba(44, 48, 56, 0.36)");

  // Towering dense slate-charcoal cumulonimbus billows
  const darkPuffs = [
    [122, 186, 62, 52],
    [176, 132, 68, 60],
    [244, 82, 66, 64],
    [298, 120, 62, 56],
    [354, 172, 62, 52],
    [156, 178, 58, 50],
    [226, 148, 64, 56],
    [282, 166, 64, 54],
    [336, 200, 62, 42],
    [194, 208, 64, 40],
    [266, 212, 68, 40],
    [94, 218, 52, 30],
    [396, 216, 54, 32],
    // Crisp high-contrast turbulent inner storm lobes
    [238, 64, 38, 36],
    [274, 84, 34, 32],
    [178, 114, 36, 34],
    [238, 130, 38, 34],
    [292, 152, 36, 32],
    [136, 166, 34, 32],
  ];
  for (const [x, y, rx, ry] of darkPuffs) paintPuff(ctx, x, y, rx, ry, PAL_STORM);

  // Signature Warm Copper-Amber Sunset / Firelight Underglow along right-lower flank & belly!
  const glowSpots = [
    [334, 178, 62, 42, "rgba(218, 140, 88, 0.56)"],
    [366, 208, 58, 34, "rgba(205, 116, 66, 0.48)"],
    [264, 240, 112, 28, "rgba(186, 102, 58, 0.42)"],
    [186, 242, 82, 24, "rgba(154, 82, 48, 0.32)"],
  ];
  for (const [gx, gy, rx, ry, col] of glowSpots) {
    const gg = ctx.createRadialGradient(gx, gy, 4, gx, gy, rx);
    gg.addColorStop(0, col);
    gg.addColorStop(0.6, "rgba(164, 88, 48, 0.16)");
    gg.addColorStop(1, "rgba(120, 60, 32, 0)");
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return { tex: toCloudTex(c), aspect: 1.78, baseScale: 1.18, kind: "storm" };
}

// ============================================================================
// MODELO 6 — Nuvem com Brilho de Holofote (Cumulus with Golden Searchlight Belly & Twin Rays!)
// ============================================================================
function buildModel6() {
  const { c, ctx } = makeCanvas(512, 288);

  // 1. Two Volumetric Golden Light Beams illuminating the cloud belly from below!
  const drawRay = (topX, botX, wTop, wBot) => {
    const rg = ctx.createLinearGradient(topX, 186, botX, 286);
    rg.addColorStop(0, "rgba(255, 232, 148, 0.62)");
    rg.addColorStop(0.45, "rgba(255, 214, 116, 0.28)");
    rg.addColorStop(1, "rgba(255, 198, 96, 0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(topX - wTop * 0.5, 188);
    ctx.lineTo(topX + wTop * 0.5, 188);
    ctx.lineTo(botX + wBot * 0.5, 284);
    ctx.lineTo(botX - wBot * 0.5, 284);
    ctx.closePath();
    ctx.fill();
  };
  drawRay(186, 206, 48, 72);
  drawRay(334, 306, 52, 78);

  // 2. Classic Cumulus Cloud Body
  paintFlatUnderside(ctx, 256, 204, 190, 28, "rgba(148, 144, 134, 0.78)", "rgba(148, 144, 134, 0.2)");
  const puffs = [
    [136, 174, 54, 40],
    [194, 126, 62, 54],
    [256, 82, 60, 58],
    [314, 128, 56, 50],
    [368, 168, 52, 38],
    [168, 170, 54, 42],
    [232, 152, 58, 48],
    [296, 156, 56, 46],
    [344, 184, 52, 34],
    [114, 194, 44, 24],
    [200, 192, 58, 30],
    [282, 192, 58, 30],
    [388, 196, 42, 22],
    // Crisp crown lobes
    [250, 64, 34, 32],
    [216, 104, 32, 30],
    [286, 108, 32, 28],
    [162, 144, 30, 28],
    [332, 150, 30, 28],
  ];
  for (const [x, y, rx, ry] of puffs) paintPuff(ctx, x, y, rx, ry, PAL_SEARCHLIGHT);

  // 3. Intense Warm Golden-Amber Searchlight Underglow pooling across the entire lower belly!
  const underGlows = [
    [188, 202, 74, 26, "rgba(255, 224, 132, 0.82)"],
    [328, 202, 76, 26, "rgba(255, 220, 126, 0.85)"],
    [258, 204, 128, 26, "rgba(255, 206, 112, 0.58)"],
    [258, 168, 110, 44, "rgba(255, 234, 166, 0.24)"],
  ];
  for (const [gx, gy, rx, ry, col] of underGlows) {
    const gg = ctx.createRadialGradient(gx, gy, 4, gx, gy, rx);
    gg.addColorStop(0, col);
    gg.addColorStop(0.55, "rgba(255, 208, 114, 0.24)");
    gg.addColorStop(1, "rgba(255, 192, 92, 0)");
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return { tex: toCloudTex(c), aspect: 1.78, baseScale: 1.15, kind: "searchlight" };
}

// ============================================================================
// MODELO 7 — Nuvem de Altitude / Cirrus-Stratus (Graceful Silk-Like High-Altitude Wisps)
// ============================================================================
function buildModel7() {
  const { c, ctx } = makeCanvas(512, 224);
  // Sweeping S-curve main silk cirrus ribbon curling gracefully upward to the right!
  const ribbons = [
    { pts: [[48, 174], [134, 112], [234, 118], [340, 114], [434, 34]], w: 28, a: 0.55 },
    { pts: [[74, 162], [156, 108], [248, 114], [348, 106], [420, 44]], w: 14, a: 0.85 },
    { pts: [[38, 152], [116, 104], [204, 106], [298, 100], [362, 54]], w: 11, a: 0.65 },
    { pts: [[92, 180], [186, 134], [278, 130], [376, 114], [456, 46]], w: 10, a: 0.68 },
    { pts: [[138, 188], [228, 148], [308, 144], [388, 128], [462, 68]], w: 7, a: 0.52 },
    // Lower trailing companion cirrus curl (faithful to Model 7!)
    { pts: [[254, 186], [314, 168], [364, 154], [404, 138], [436, 114]], w: 13, a: 0.62 },
    { pts: [[274, 184], [326, 170], [370, 156], [406, 142], [432, 122]], w: 5.5, a: 0.84 },
    { pts: [[64, 188], [132, 164], [198, 162], [262, 156], [314, 144]], w: 6, a: 0.42 },
  ];
  for (const r of ribbons) {
    paintSilkWisp(
      ctx,
      r.pts,
      r.w,
      "rgba(225, 236, 248, 0)",
      `rgba(248, 252, 255, ${r.a})`,
      "rgba(225, 236, 248, 0)"
    );
  }
  return { tex: toCloudTex(c), aspect: 2.32, baseScale: 1.22, kind: "cirrus" };
}

// ============================================================================
// MODELO 8 — Nuvem de Meia-Altura / Cumulus Baixo (Compact Cumulus + Sleek Side Wings)
// ============================================================================
function buildModel8() {
  const { c, ctx } = makeCanvas(512, 240);
  // Crisp flat base shadow
  paintFlatUnderside(ctx, 256, 188, 188, 26, "rgba(104, 120, 138, 0.82)", "rgba(124, 140, 158, 0.28)");

  // Sleek upper-left and lower-right horizontal wing shelves (characteristic of Model 8!)
  paintPuff(ctx, 134, 126, 56, 18, PAL_CLASSIC);
  paintPuff(ctx, 108, 132, 38, 13, PAL_CLASSIC);
  paintPuff(ctx, 388, 154, 52, 16, PAL_CLASSIC);

  // Main rounded central cumulus dome + side shoulders
  const puffs = [
    [136, 168, 54, 30],
    [194, 134, 56, 46],
    [264, 104, 62, 56],
    [324, 136, 54, 44],
    [366, 168, 52, 32],
    [98, 182, 44, 20],
    [174, 174, 56, 30],
    [248, 162, 60, 42],
    [312, 174, 54, 32],
    [396, 182, 42, 20],
    // Bright top rim sub-lobes
    [262, 86, 36, 32],
    [224, 114, 32, 28],
    [304, 118, 30, 28],
    [152, 154, 30, 24],
    [252, 144, 36, 32],
  ];
  for (const [x, y, rx, ry] of puffs) paintPuff(ctx, x, y, rx, ry, PAL_CLASSIC);

  paintFlatUnderside(ctx, 256, 192, 174, 18, "rgba(116, 132, 150, 0.52)", "rgba(128, 144, 162, 0.12)");
  return { tex: toCloudTex(c), aspect: 2.12, baseScale: 1.14, kind: "classic" };
}

// ============================================================================
// Public Cloud Kit: Returns All 8 Cached Cloud Models (Textures + Aspect Metadata)
// ============================================================================

export function getCloudModels() {
  if (_cloudModelsCache) return _cloudModelsCache;
  _cloudModelsCache = [
    buildModel1(), // 0: Modelo 1 — Nuvem Cumulus Clássica
    buildModel2(), // 1: Modelo 2 — Nuvem Horizontal Longa (Parallax)
    buildModel3(), // 2: Modelo 3 — Nuvem Estratificada (Camadas)
    buildModel4(), // 3: Modelo 4 — Nuvem Desfeita / Difusa
    buildModel5(), // 4: Modelo 5 — Nuvem de Tempestade / Flak (Densa)
    buildModel6(), // 5: Modelo 6 — Nuvem com Brilho de Holofote
    buildModel7(), // 6: Modelo 7 — Nuvem de Altitude / Cirrus-Stratus
    buildModel8(), // 7: Modelo 8 — Nuvem de Meia-Altura / Cumulus Baixo
  ];
  return _cloudModelsCache;
}

// Ordered distribution across 12 sky cloud slots so ALL 8 models appear naturally by altitude & depth!
export const CLOUD_SLOT_ASSIGNMENT = [
  0, // Slot 0:  Modelo 1 — Cumulus Clássica
  6, // Slot 1:  Modelo 7 — Altitude / Cirrus-Stratus
  1, // Slot 2:  Modelo 2 — Horizontal Longa (Parallax)
  5, // Slot 3:  Modelo 6 — Brilho de Holofote
  2, // Slot 4:  Modelo 3 — Estratificada (Camadas)
  7, // Slot 5:  Modelo 8 — Meia-Altura / Cumulus Baixo
  4, // Slot 6:  Modelo 5 — Tempestade / Flak (Densa)
  3, // Slot 7:  Modelo 4 — Desfeita / Difusa
  0, // Slot 8:  Modelo 1 — Cumulus Clássica
  6, // Slot 9:  Modelo 7 — Altitude / Cirrus-Stratus
  5, // Slot 10: Modelo 6 — Brilho de Holofote
  1, // Slot 11: Modelo 2 — Horizontal Longa (Parallax)
];

// Stage-tailored crisp color grading per cloud kind (keeps storm & searchlight glows vivid!)
export function applyCloudStageTint(mat, kind, stageId) {
  if (kind === "storm") {
    // Keep Model 5's dramatic dark storm + copper underglow rich across every stage
    const hex =
      stageId === 2 ? 0x9aa8be
      : stageId === 3 ? 0xe8cfb0
      : stageId === 4 ? 0xc2d0de
      : stageId === 5 ? 0xe8b29c
      : 0xf0f4f8;
    mat.color.setHex(hex);
    mat.opacity = 0.94;
    return;
  }
  if (kind === "searchlight") {
    // Keep Model 6's golden underbelly & light beams luminous
    const hex =
      stageId === 2 ? 0xd2e4fa
      : stageId === 3 ? 0xfff0d4
      : stageId === 4 ? 0xf2f6ff
      : stageId === 5 ? 0xffd2b0
      : 0xfffaf0;
    mat.color.setHex(hex);
    mat.opacity = 0.96;
    return;
  }
  if (kind === "cirrus") {
    const hex =
      stageId === 2 ? 0x9cb8db
      : stageId === 3 ? 0xffe4bc
      : stageId === 4 ? 0xeaf4ff
      : stageId === 5 ? 0xe2a898
      : 0xf8fbff;
    mat.color.setHex(hex);
    mat.opacity = 0.86;
    return;
  }
  // Classic, Layered, Diffuse & Mid-Height Cumulus
  const hex =
    stageId === 2 ? 0x98b2d4
    : stageId === 3 ? 0xffe6c2
    : stageId === 4 ? 0xe6f1fc
    : stageId === 5 ? 0xdca08e
    : 0xffffff;
  mat.color.setHex(hex);
  mat.opacity = kind === "diffuse" ? 0.86 : 0.96;
}
