import * as THREE from "three";

// ============================================================================
// Faithful 2.5D WWII Airfield, Runway, AA Battery, Searchlight & RAF Lancaster
// Shared cached PBR+Bump textures, geometries & glossy clearcoat materials.
// ============================================================================

let _afKit = null;

function markGeo(geo) {
  geo.userData = geo.userData || {};
  geo.userData.sharedGeo = true;
  return geo;
}

function markMat(mat) {
  mat.userData = mat.userData || {};
  mat.userData.sharedMat = true;
  return mat;
}

function makeTex(canvas, isColor = true, rx = 1, ry = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// Night-Stage Searchlight Logic: Flash & Beams OFF in Stage 1 & Daytime Stages,
// ON ONLY in Night Stages (Stage 2 UK Night Blitz & Stage 5 Berlin Night Storm)
// ============================================================================
export function isNightStage(stage) {
  if (!stage) return false;
  if (typeof stage.isNight === "boolean") return stage.isNight;
  return stage.id === 2 || stage.id === 5;
}

// ============================================================================
// 1. IMAGE 1 — Cracked Weathered Asphalt Runway + Diagonal Hazard Curb Textures
// ============================================================================
export function createRunwayTextures() {
  // Cracked Charcoal-Grey Asphalt + Oil Stains + Tire Skids + Pale Edge Stripes (512x256)
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 256;
  const btx = b.getContext("2d");

  // Asphalt gradient (slightly darker near curbs, worn lighter grey along center)
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#424549");
  g.addColorStop(0.18, "#4c5054");
  g.addColorStop(0.5, "#54585c");
  g.addColorStop(0.82, "#4b4e52");
  g.addColorStop(1, "#3d4044");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);
  btx.fillStyle = "#848484";
  btx.fillRect(0, 0, 512, 256);

  // Subtle gritty aggregate speckle
  for (let i = 0; i < 1400; i++) {
    const px = (i * 197 + 17) % 512;
    const py = (i * 131 + 29) % 256;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(15,17,19,0.09)";
    ctx.fillRect(px, py, 2.2, 2.2);
  }

  // Dark tire skid streaks & oil/fuel stains (faithful to Image 1!)
  ctx.strokeStyle = "rgba(24, 26, 28, 0.24)";
  ctx.lineWidth = 5;
  for (let s = 0; s < 5; s++) {
    ctx.beginPath();
    ctx.moveTo(0, 56 + s * 34);
    ctx.bezierCurveTo(160, 44 + s * 36, 340, 70 + s * 32, 512, 56 + s * 34);
    ctx.stroke();
  }
  [
    [140, 82, 28, 12],
    [325, 178, 36, 15],
    [418, 118, 22, 10],
    [72, 188, 24, 11],
  ].forEach(([ox, oy, rx, ry]) => {
    ctx.fillStyle = "rgba(28, 26, 24, 0.34)";
    ctx.beginPath();
    ctx.ellipse(ox, oy, rx, ry, 0.15, 0, Math.PI * 2);
    ctx.fill();
  });

  // Crisp branching asphalt cracks (Image 1 signature detail!)
  const cracks = [
    [[48, 22], [74, 58], [62, 92], [86, 118]],
    [[210, 236], [228, 196], [262, 174], [278, 146]],
    [[310, 18], [336, 56], [372, 74], [390, 110]],
    [[424, 242], [442, 202], [468, 188]],
    [[140, 142], [176, 156], [198, 186]],
  ];
  for (const pts of cracks) {
    ctx.strokeStyle = "rgba(20, 22, 24, 0.72)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();

    btx.strokeStyle = "#222222";
    btx.lineWidth = 2.6;
    btx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? btx.moveTo(x, y) : btx.lineTo(x, y)));
    btx.stroke();
  }

  // Pale-grey painted solid runway edge stripes near top & bottom borders
  ctx.fillStyle = "rgba(186, 190, 186, 0.56)";
  ctx.fillRect(0, 14, 512, 6);
  ctx.fillRect(0, 236, 512, 6);

  // Diagonal Black-and-Yellow Hazard Striped Concrete Curb Texture (256x64)
  const hc = document.createElement("canvas");
  hc.width = 256;
  hc.height = 64;
  const hctx = hc.getContext("2d");
  hctx.fillStyle = "#2a2c2e";
  hctx.fillRect(0, 0, 256, 64);
  hctx.fillStyle = "#d9b04a";
  for (let x = -64; x < 320; x += 32) {
    hctx.beginPath();
    hctx.moveTo(x, 64);
    hctx.lineTo(x + 15, 64);
    hctx.lineTo(x + 33, 0);
    hctx.lineTo(x + 18, 0);
    hctx.closePath();
    hctx.fill();
  }
  // Weathered grime, vertical concrete block seams & dark rocky edge
  hctx.fillStyle = "rgba(24, 22, 20, 0.24)";
  hctx.fillRect(0, 0, 256, 10);
  hctx.fillStyle = "rgba(18, 18, 18, 0.72)";
  for (let x = 0; x < 256; x += 64) hctx.fillRect(x, 0, 3, 64);
  hctx.fillStyle = "#5c5244";
  hctx.fillRect(0, 52, 256, 12);

  // Segmented Grey Concrete Back Curb Texture (256x64)
  const bc = document.createElement("canvas");
  bc.width = 256;
  bc.height = 64;
  const bctx = bc.getContext("2d");
  bctx.fillStyle = "#8d9092";
  bctx.fillRect(0, 0, 256, 64);
  bctx.fillStyle = "#a8abac";
  bctx.fillRect(0, 0, 256, 14);
  bctx.fillStyle = "#484b4d";
  for (let x = 0; x < 256; x += 64) bctx.fillRect(x, 0, 3, 64);

  return {
    tarmacMap: makeTex(c, true, 14, 1),
    tarmacBump: makeTex(b, false, 14, 1),
    hazardCurbMap: makeTex(hc, true, 24, 1),
    backCurbMap: makeTex(bc, true, 24, 1),
  };
}

// ============================================================================
// 2. Procedural Textures for Quonset Hangar, Canvas Tent, Concrete Watchtower & Lancaster
// ============================================================================

function createQuonsetTextures() {
  // Olive-green corrugated rusted sheet steel (Image 2)
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const btx = b.getContext("2d");

  for (let x = 0; x < 512; x += 12) {
    const g = ctx.createLinearGradient(x, 0, x + 12, 0);
    g.addColorStop(0, "#46523e");
    g.addColorStop(0.35, "#748466");
    g.addColorStop(0.65, "#67765b");
    g.addColorStop(1, "#3b4534");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 12, 512);
    btx.fillStyle = "#e0e0e0";
    btx.fillRect(x + 2, 0, 5, 512);
    btx.fillStyle = "#363636";
    btx.fillRect(x + 8, 0, 4, 512);
  }
  // Horizontal overlapping metal panel seams + rivets
  for (let y = 128; y < 512; y += 128) {
    ctx.fillStyle = "rgba(24, 28, 20, 0.56)";
    ctx.fillRect(0, y, 512, 4);
  }
  // Authentic brownish-rust weathering patches (faithful to Image 2!)
  for (let i = 0; i < 18; i++) {
    const rx = (i * 137 + 28) % 480;
    const ry = (i * 93 + 32) % 460;
    const rg = ctx.createRadialGradient(rx, ry, 4, rx, ry, 48 + (i % 3) * 18);
    rg.addColorStop(0, "rgba(138, 86, 52, 0.55)");
    rg.addColorStop(0.6, "rgba(116, 74, 46, 0.28)");
    rg.addColorStop(1, "rgba(116, 74, 46, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(rx - 75, ry - 75, 150, 150);
  }
  return { map: makeTex(c, true, 2, 1.5), bump: makeTex(b, false, 2, 1.5) };
}

function createCanvasTentTexture() {
  // Stitched weathered olive-khaki canvas (Image 3)
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#878e66");
  g.addColorStop(0.55, "#747a56");
  g.addColorStop(1, "#555a3e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  // Subtle canvas folds & stitched panel seams
  ctx.strokeStyle = "rgba(38, 42, 28, 0.45)";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  for (let x = 64; x < 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.lineTo(256, 140);
  ctx.stroke();
  ctx.setLineDash([]);
  // Diagonal fabric sag folds
  ctx.strokeStyle = "rgba(255, 252, 232, 0.14)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(10, 12);
  ctx.quadraticCurveTo(128, 72, 246, 18);
  ctx.stroke();
  return makeTex(c, true);
}

function createWatchtowerConcreteTextures() {
  // Weathered concrete formwork with vertical streaks, barred slit windows & steel door (Image 4)
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 256;
  b.height = 512;
  const btx = b.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#d4ccbc");
  g.addColorStop(0.5, "#c4bba8");
  g.addColorStop(1, "#9f9786");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);
  btx.fillStyle = "#848484";
  btx.fillRect(0, 0, 256, 512);

  // Horizontal concrete formwork joints + damp rust streaks
  for (let y = 96; y < 512; y += 96) {
    ctx.fillStyle = "rgba(52, 46, 38, 0.45)";
    ctx.fillRect(0, y, 256, 3);
    btx.fillStyle = "#484848";
    btx.fillRect(0, y, 256, 3);
  }
  for (let i = 0; i < 16; i++) {
    const sx = (i * 79 + 18) % 240;
    const sy = (i * 61 + 20) % 440;
    ctx.fillStyle = "rgba(124, 96, 66, 0.18)";
    ctx.fillRect(sx, sy, 10 + (i % 3) * 8, 44 + (i % 4) * 20);
  }

  // 3 Stacked Horizontal Barred Slit Windows
  [66, 178, 294].forEach((wy) => {
    ctx.fillStyle = "#22272c";
    ctx.fillRect(88, wy, 80, 24);
    ctx.strokeStyle = "#4a463d";
    ctx.lineWidth = 3;
    ctx.strokeRect(88, wy, 80, 24);
    ctx.fillStyle = "#565a5c";
    for (let bx = 102; bx < 164; bx += 14) ctx.fillRect(bx, wy, 3, 24);
    btx.fillStyle = "#282828";
    btx.fillRect(88, wy, 80, 24);
  });

  // Armored Steel Base Entrance Door + Exterior Electrical Conduit Box
  ctx.fillStyle = "#62686c";
  ctx.fillRect(96, 404, 64, 104);
  ctx.strokeStyle = "#2c3032";
  ctx.lineWidth = 4;
  ctx.strokeRect(96, 404, 64, 104);
  ctx.fillStyle = "#23282c";
  ctx.fillRect(114, 422, 28, 16);

  // Dark conduit cable & junction box
  ctx.strokeStyle = "#2e2c28";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 278);
  ctx.quadraticCurveTo(96, 292, 186, 276);
  ctx.lineTo(186, 456);
  ctx.stroke();
  ctx.fillStyle = "#5a5c58";
  ctx.fillRect(172, 266, 24, 30);

  return { map: makeTex(c, true), bump: makeTex(b, false) };
}

function createLancasterCamoTexture() {
  // RAF Temperate Land Scheme (Dark Earth #7a6346 + Dark Olive-Green #4f5c3e) + RAF Roundels (Image 7)
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#7d6547"; // Dark Earth brown base
  ctx.fillRect(0, 0, 512, 512);

  // Flowing RAF Dark Green camouflage bands
  const greenPatches = [
    [90, 90, 115, 76, 0.3],
    [340, 110, 128, 84, -0.25],
    [180, 270, 134, 88, 0.2],
    [420, 310, 118, 82, -0.3],
    [80, 420, 122, 74, 0.15],
    [310, 445, 112, 68, -0.2],
  ];
  for (const [x, y, rx, ry, rot] of greenPatches) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = "#4d5c3d";
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Subtle metallic panel lines & rivets
  ctx.strokeStyle = "rgba(22, 26, 20, 0.32)";
  ctx.lineWidth = 1.6;
  for (let i = 32; i < 512; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  return makeTex(c, true);
}

function createCamoNetAlphaTex() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.beginPath();
  ctx.moveTo(8, 14);
  ctx.lineTo(120, 18);
  ctx.lineTo(116, 116);
  ctx.lineTo(12, 114);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = "rgba(86, 90, 52, 0.8)";
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#2b2e18";
  ctx.lineWidth = 2;
  for (let i = -128; i < 256; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  return makeTex(c, true);
}

function createRAFRoundelTex(withYellowRing = false) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  if (withYellowRing) {
    ctx.fillStyle = "#e0b844";
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#2b426b";
  ctx.beginPath();
  ctx.arc(64, 64, withYellowRing ? 48 : 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f2f0e6";
  ctx.beginPath();
  ctx.arc(64, 64, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#b0322b";
  ctx.beginPath();
  ctx.arc(64, 64, 18, 0, Math.PI * 2);
  ctx.fill();
  return makeTex(c, true);
}

// ============================================================================
// Shared Cached Kit
// ============================================================================
function getAFKit(glowSpriteTex) {
  if (_afKit) return _afKit;

  const qTex = createQuonsetTextures();
  const tentTex = createCanvasTentTexture();
  const wtTex = createWatchtowerConcreteTextures();
  const lancTex = createLancasterCamoTexture();
  const camoTex = createCamoNetAlphaTex();
  const wingRoundelTex = createRAFRoundelTex(false);
  const fuseRoundelTex = createRAFRoundelTex(true);

  const mats = {
    quonset: markMat(
      new THREE.MeshPhysicalMaterial({
        map: qTex.map,
        bumpMap: qTex.bump,
        bumpScale: 2.0,
        roughness: 0.42,
        metalness: 0.48,
        clearcoat: 0.62,
        clearcoatRoughness: 0.28,
      })
    ),
    oliveSteel: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x5d6a4e,
        roughness: 0.36,
        metalness: 0.54,
        clearcoat: 0.72,
        clearcoatRoughness: 0.22,
      })
    ),
    oliveDark: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x3b4432,
        roughness: 0.38,
        metalness: 0.58,
        clearcoat: 0.68,
        clearcoatRoughness: 0.24,
      })
    ),
    tentCanvas: markMat(
      new THREE.MeshPhysicalMaterial({
        map: tentTex,
        roughness: 0.68,
        metalness: 0.04,
        clearcoat: 0.24,
        side: THREE.DoubleSide,
      })
    ),
    watchtower: markMat(
      new THREE.MeshPhysicalMaterial({
        map: wtTex.map,
        bumpMap: wtTex.bump,
        bumpScale: 2.0,
        roughness: 0.54,
        metalness: 0.14,
        clearcoat: 0.38,
        clearcoatRoughness: 0.34,
      })
    ),
    concrete: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xbcb4a4,
        roughness: 0.62,
        metalness: 0.08,
        clearcoat: 0.32,
      })
    ),
    darkIron: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2a2e32,
        roughness: 0.3,
        metalness: 0.76,
        clearcoat: 0.82,
        clearcoatRoughness: 0.16,
      })
    ),
    darkInterior: markMat(new THREE.MeshBasicMaterial({ color: 0x161914 })),
    wood: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x7e5e3e,
        roughness: 0.58,
        metalness: 0.06,
        clearcoat: 0.34,
      })
    ),
    sandbag: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc6af82,
        roughness: 0.68,
        clearcoat: 0.22,
      })
    ),
    crate: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x5d6846,
        roughness: 0.54,
        metalness: 0.12,
        clearcoat: 0.42,
      })
    ),
    rustDrum: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x626668,
        roughness: 0.38,
        metalness: 0.62,
        clearcoat: 0.7,
      })
    ),
    camo: markMat(
      new THREE.MeshStandardMaterial({
        map: camoTex,
        transparent: true,
        alphaTest: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.8,
      })
    ),
    brass: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xdcb452,
        roughness: 0.28,
        metalness: 0.82,
        clearcoat: 0.85,
      })
    ),
    redBeacon: markMat(new THREE.MeshBasicMaterial({ color: 0xff4638 })),
    litSearchLens: markMat(new THREE.MeshBasicMaterial({ color: 0xfff8d4 })),
    unlitSearchLens: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x6f7c82,
        roughness: 0.12,
        metalness: 0.62,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      })
    ),
    lancCamo: markMat(
      new THREE.MeshPhysicalMaterial({
        map: lancTex,
        roughness: 0.36,
        metalness: 0.28,
        clearcoat: 0.68,
        clearcoatRoughness: 0.22,
      })
    ),
    lancBelly: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x24292c,
        roughness: 0.44,
        metalness: 0.34,
        clearcoat: 0.56,
      })
    ),
    glass: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x3b586e,
        emissive: 0x162c3d,
        emissiveIntensity: 0.32,
        roughness: 0.08,
        metalness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      })
    ),
    propDisc: markMat(
      new THREE.MeshBasicMaterial({
        color: 0x1f2326,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    ),
    wingRoundel: markMat(new THREE.MeshBasicMaterial({ map: wingRoundelTex, transparent: true, depthWrite: false })),
    fuseRoundel: markMat(new THREE.MeshBasicMaterial({ map: fuseRoundelTex, transparent: true, depthWrite: false })),
    finRed: markMat(new THREE.MeshBasicMaterial({ color: 0xb0322b })),
    finWhite: markMat(new THREE.MeshBasicMaterial({ color: 0xf0eee4 })),
    finBlue: markMat(new THREE.MeshBasicMaterial({ color: 0x2b426b })),
    glowTex: glowSpriteTex,
  };

  // Quonset Arch Geometry (faithful semicircular corrugated steel shell)
  const archGeo = markGeo(new THREE.CylinderGeometry(22, 22, 48, 18, 1, false, 0, Math.PI));
  archGeo.rotateZ(Math.PI * 0.5);
  archGeo.rotateY(Math.PI * 0.5);

  // Lancaster Oval Tail Fin Shape
  const ovalFin = new THREE.Shape();
  ovalFin.absellipse(0, 0, 5.2, 10.5, 0, Math.PI * 2, false, 0);
  const ovalFinGeo = markGeo(new THREE.ExtrudeGeometry(ovalFin, { depth: 0.7, bevelEnabled: false }));
  ovalFinGeo.translate(0, 0, -0.35);

  const geos = {
    unitBox: markGeo(new THREE.BoxGeometry(1, 1, 1)),
    plane1: markGeo(new THREE.PlaneGeometry(1, 1)),
    arch: archGeo,
    bag: markGeo(new THREE.SphereGeometry(2.1, 7, 5)),
    drum: markGeo(new THREE.CylinderGeometry(1.9, 1.9, 5.8, 10)),
    aaBarrel: markGeo(new THREE.CylinderGeometry(0.65, 1.15, 22, 8)),
    aaFlashTip: markGeo(new THREE.CylinderGeometry(1.1, 0.7, 2.6, 8)),
    aaFlash: markGeo(new THREE.SphereGeometry(5.5, 8, 8)),
    slDrum: markGeo(new THREE.CylinderGeometry(7.2, 6.8, 9.5, 16)),
    slBezel: markGeo(new THREE.TorusGeometry(7.1, 0.85, 6, 16)),
    slLens: markGeo(new THREE.CircleGeometry(6.6, 14)),
    slWheel: markGeo(new THREE.TorusGeometry(1.8, 0.28, 5, 10)),
    ovalFin: ovalFinGeo,
    turretDome: markGeo(new THREE.SphereGeometry(2.2, 9, 7)),
    propBlade: markGeo(new THREE.BoxGeometry(0.28, 6.2, 0.72)),
    propDisc: markGeo(new THREE.CircleGeometry(3.2, 12)),
    nacelle: markGeo(new THREE.CylinderGeometry(1.6, 2.0, 9.0, 8)),
    spinner: markGeo(new THREE.ConeGeometry(1.5, 2.4, 8)),
    sphere1: markGeo(new THREE.SphereGeometry(1, 8, 8)),
  };

  _afKit = { mats, geos };
  return _afKit;
}

function addBox(kit, parent, sx, sy, sz, mat, x, y, z) {
  const m = new THREE.Mesh(kit.geos.unitBox, mat);
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  m.castShadow = false;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function addSandbagCluster(kit, parent, x, y, z, count = 4, tiers = 2, rotY = 0) {
  const sg = new THREE.Group();
  sg.position.set(x, y, z);
  sg.rotation.y = rotY;
  for (let r = 0; r < tiers; r++) {
    const n = Math.max(1, count - Math.floor(r * 0.5));
    for (let i = 0; i < n; i++) {
      const b = new THREE.Mesh(kit.geos.bag, kit.mats.sandbag);
      b.scale.set(1.45, 0.52, 0.85);
      b.position.set((i - (n - 1) * 0.5) * 3.4, 0.8 + r * 1.45, (i % 2) * 0.28);
      sg.add(b);
    }
  }
  parent.add(sg);
}

// ============================================================================
// IMAGE 2 — Corrugated Rusted Quonset Hangar + Camo Net, Doors, Cupola & Props
// ============================================================================
export function createAirbaseQuonsetHangar(glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();

  // Concrete foundation plinth + Main corrugated rusted steel arch
  addBox(kit, grp, 46, 2.2, 50, mats.concrete, 0, 1.1, 0);
  const arch = new THREE.Mesh(geos.arch, mats.quonset);
  arch.position.y = 1.6;
  grp.add(arch);

  // Dark recessed open doorway + twin cross-braced sliding barn doors pushed partly open
  addBox(kit, grp, 14, 15.5, 1.4, mats.darkInterior, 0, 8.8, 23.8);
  addBox(kit, grp, 32, 1.4, 1.8, mats.oliveDark, 0, 17.2, 24.4); // overhead track beam
  [-11.2, 11.2].forEach((dx) => {
    addBox(kit, grp, 9.6, 15.2, 1.2, mats.oliveSteel, dx, 8.8, 24.3);
    const diag = addBox(kit, grp, 1.0, 16.5, 1.5, mats.oliveDark, dx, 8.8, 24.4);
    diag.rotation.z = dx < 0 ? 0.56 : -0.56;
  });

  // Upper louvered rectangular vent + 2 flanking hood vents + gooseneck lamp + fuse box
  addBox(kit, grp, 5.2, 3.6, 1.4, mats.darkIron, 0, 20.0, 24.2);
  [-10.5, 10.5].forEach((vx) => addBox(kit, grp, 3.4, 2.8, 2.2, mats.darkIron, vx, 18.8, 24.5));
  addBox(kit, grp, 2.2, 1.2, 2.8, mats.darkIron, -2.5, 18.2, 25.0);
  addBox(kit, grp, 2.2, 3.4, 1.2, mats.concrete, 16.5, 10.2, 24.3);

  // Peaked rooftop ventilator cupola
  addBox(kit, grp, 6.2, 3.2, 7.2, mats.oliveDark, 0, 24.4, 0);
  addBox(kit, grp, 7.4, 1.2, 8.4, mats.wood, 0, 26.4, 0);

  // Draped camouflage net on upper-right roof curve weighed down by sandbags!
  const net = new THREE.Mesh(geos.plane1, mats.camo);
  net.scale.set(16, 14, 1);
  net.position.set(11.5, 18.8, 12.5);
  net.rotation.set(-0.62, 0.2, -0.58);
  grp.add(net);
  addSandbagCluster(kit, grp, 10.5, 19.6, 14.2, 2, 1, -0.4);

  // Ground props: sandbag piles flanking doors, wooden crates & steel fuel drums
  addSandbagCluster(kit, grp, -17.5, 0, 27.5, 3, 2, 0.12);
  addSandbagCluster(kit, grp, 13.5, 0, 27.5, 3, 2, -0.1);
  addBox(kit, grp, 5.4, 4.2, 4.6, mats.wood, -19.5, 2.1, 25.2);
  const d1 = new THREE.Mesh(geos.drum, mats.oliveSteel);
  d1.position.set(19.5, 2.9, 26.2);
  const d2 = new THREE.Mesh(geos.drum, mats.rustDrum);
  d2.position.set(22.8, 2.9, 25.6);
  grp.add(d1, d2);
  grp.traverse((obj) => {
    if (obj !== grp) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });
  return grp;
}

// ============================================================================
// IMAGE 3 — WWII Olive-Khaki A-Frame Canvas Military Tent + Guy Ropes & Crates
// ============================================================================
export function createAirbaseMilitaryTent(glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();

  // Pitched A-frame canvas roof slopes + side walls
  const w = 18, hWall = 6.5, hPeak = 14.8, d = 22;
  const slopeLen = Math.hypot(w * 0.5 + 1.2, hPeak - hWall);
  const ang = Math.atan2(hPeak - hWall, w * 0.5 + 1.2);

  const rL = new THREE.Mesh(geos.plane1, mats.tentCanvas);
  rL.scale.set(d + 1.4, slopeLen, 1);
  rL.rotation.set(0, Math.PI * 0.5, 0);
  rL.position.set(-w * 0.25 - 0.3, (hWall + hPeak) * 0.5, 0);
  rL.rotation.order = "YXZ";
  rL.rotation.x = -(Math.PI * 0.5 - ang);

  const rR = new THREE.Mesh(geos.plane1, mats.tentCanvas);
  rR.scale.set(d + 1.4, slopeLen, 1);
  rR.rotation.order = "YXZ";
  rR.rotation.y = -Math.PI * 0.5;
  rR.rotation.x = -(Math.PI * 0.5 - ang);
  rR.position.set(w * 0.25 + 0.3, (hWall + hPeak) * 0.5, 0);

  // Side walls & dark shadowed open front tent entrance with wooden center pole
  addBox(kit, grp, 0.7, hWall, d, mats.tentCanvas, -w * 0.5, hWall * 0.5, 0);
  addBox(kit, grp, 0.7, hWall, d, mats.tentCanvas, w * 0.5, hWall * 0.5, 0);
  addBox(kit, grp, w - 0.6, hWall, 0.8, mats.tentCanvas, 0, hWall * 0.5, -d * 0.5);
  addBox(kit, grp, w * 0.62, hWall + 3.2, 0.8, mats.darkInterior, 0, 5.2, d * 0.5 - 0.6);
  // Tied-back angled entrance flaps + wooden ridge & center posts
  [-5.6, 5.6].forEach((fx) => {
    const fl = addBox(kit, grp, 4.4, 9.6, 0.9, mats.tentCanvas, fx, 5.4, d * 0.5);
    fl.rotation.z = fx < 0 ? -0.22 : 0.22;
  });
  addBox(kit, grp, 0.85, hPeak + 1.6, 0.85, mats.wood, 0, (hPeak + 1.6) * 0.5, d * 0.5 + 0.2);
  addBox(kit, grp, 0.85, hPeak + 1.6, 0.85, mats.wood, 0, (hPeak + 1.6) * 0.5, -d * 0.5 - 0.2);
  addBox(kit, grp, 0.8, 0.8, d + 2.2, mats.wood, 0, hPeak + 0.2, 0);

  // Corner wooden stakes & guy ropes + wooden supply crates beside tent
  [[-12.5, 10], [12.5, 10], [-12.5, -10], [12.5, -10]].forEach(([sx, sz]) => {
    addBox(kit, grp, 0.6, 2.8, 0.6, mats.wood, sx, 1.4, sz);
    const rope = addBox(kit, grp, 0.22, 7.6, 0.22, mats.sandbag, (sx + Math.sign(sx) * 8.5) * 0.5, 4.2, sz);
    rope.rotation.z = sx < 0 ? -0.58 : 0.58;
  });
  addBox(kit, grp, 4.8, 3.6, 3.8, mats.wood, 12.2, 1.8, 3.2);
  addBox(kit, grp, 5.2, 3.4, 3.8, mats.crate, 12.4, 1.7, -3.5);

  grp.add(rL, rR);
  grp.traverse((obj) => {
    if (obj !== grp) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });
  return grp;
}

// ============================================================================
// IMAGE 4 — Tapered Concrete WWII Watchtower + Zigzag Steel Stairs, Deck & Beacon
// ============================================================================
export function createAirbaseWatchtower(glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();

  // Concrete base pad + heavy angled base buttresses
  addBox(kit, grp, 26, 1.6, 26, mats.concrete, 0, 0.8, 0);
  addBox(kit, grp, 19.5, 11.5, 19.5, mats.concrete, 0, 6.8, 0, true);

  // Tapered 3-story weathered concrete shaft
  const shaft = new THREE.Mesh(geos.unitBox, mats.watchtower);
  shaft.scale.set(16.5, 44, 16.5);
  shaft.position.set(0, 23, 0);
  grp.add(shaft);

  // Cantilevered Observation Deck + Diagonal Corbel Brackets + Iron Wrap Railing
  addBox(kit, grp, 25.5, 2.2, 25.5, mats.concrete, 0, 45.8, 0, true);
  [-9.5, 9.5].forEach((bx) => {
    const br = addBox(kit, grp, 1.6, 6.0, 1.6, mats.concrete, bx, 42.6, 9.2);
    br.rotation.x = 0.55;
  });
  // Perimeter dark-iron deck handrail
  addBox(kit, grp, 25.2, 0.7, 0.7, mats.darkIron, 0, 50.6, 12.2);
  addBox(kit, grp, 25.2, 0.7, 0.7, mats.darkIron, 0, 48.6, 12.2);
  [-12, -6, 0, 6, 12].forEach((rx) => addBox(kit, grp, 0.65, 4.4, 0.65, mats.darkIron, rx, 48.8, 12.2));

  // Open-sided Pillared Concrete Observation Cab + Overhanging Flat Roof
  addBox(kit, grp, 16.5, 3.6, 16.5, mats.concrete, 0, 48.6, 0); // low parapet wall
  [[-7.4, -7.4], [7.4, -7.4], [-7.4, 7.4], [7.4, 7.4]].forEach(([px, pz]) => {
    addBox(kit, grp, 1.8, 7.2, 1.8, mats.concrete, px, 53.6, pz);
  });
  addBox(kit, grp, 24.5, 2.0, 24.5, mats.concrete, 0, 57.6, 0, true);

  // Exterior Dark-Steel Zigzag Staircase & Vertical Ladder climbing right side!
  addBox(kit, grp, 0.7, 36, 0.7, mats.darkIron, 9.2, 26, 2.4);
  addBox(kit, grp, 0.7, 36, 0.7, mats.darkIron, 9.2, 26, -1.6);
  const st1 = addBox(kit, grp, 13.5, 1.1, 3.2, mats.darkIron, 13.2, 14, 0);
  st1.rotation.z = 0.72;
  const st2 = addBox(kit, grp, 13.5, 1.1, 3.2, mats.darkIron, 13.2, 27, 0);
  st2.rotation.z = -0.72;
  addBox(kit, grp, 6.5, 1.0, 5.2, mats.darkIron, 16.5, 20.5, 0); // mid landing
  addBox(kit, grp, 6.5, 1.0, 5.2, mats.darkIron, 10.5, 34.5, 0); // upper landing

  // Rooftop Glowing Red Aviation Beacon + Radio Whip Antenna + Left Railing Spotlight
  addBox(kit, grp, 0.7, 5.2, 0.7, mats.darkIron, -3.5, 60.8, 0);
  const beacon = new THREE.Mesh(geos.sphere1, mats.redBeacon);
  beacon.scale.setScalar(2.1);
  beacon.position.set(-3.5, 64.0, 0);
  grp.add(beacon);

  let beaconGlowMat = null;
  if (mats.glowTex) {
    beaconGlowMat = new THREE.SpriteMaterial({
      map: mats.glowTex,
      color: 0xff4638,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bg = new THREE.Sprite(beaconGlowMat);
    bg.position.set(-3.5, 64.0, 1.5);
    bg.scale.set(18, 18, 1);
    grp.add(bg);
  }

  // Radio whip antenna on right roof + small searchlight on left railing
  addBox(kit, grp, 0.45, 9.5, 0.45, mats.darkIron, 6.5, 62.5, 0);
  addBox(kit, grp, 3.2, 3.2, 3.2, mats.darkIron, -10.5, 52.0, 11.2);

  // Base sandbag bunkers + crates
  addSandbagCluster(kit, grp, -7.8, 1.2, 11.2, 3, 2, 0.12);
  addSandbagCluster(kit, grp, 6.5, 1.2, 11.4, 3, 2, -0.1);
  addBox(kit, grp, 4.2, 2.8, 3.2, mats.crate, 10.5, 2.6, 8.5);
  grp.traverse((obj) => {
    if (obj !== grp) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });

  return { group: grp, beaconGlowMat };
}

// ============================================================================
// IMAGE 5 — Circular Sandbag Revetment + 40mm Bofors-Style AA Autocannon!
// ============================================================================
export function createSandbagAACannon(glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();

  // Circular multi-tier sandbag revetment wall (with open rear gap & inner wooden retaining posts)
  const ringR = 13.5;
  const bagCount = 13;
  for (let i = 0; i < bagCount; i++) {
    const a = (i / (bagCount + 2)) * Math.PI * 1.72 + 0.35;
    const bx = Math.cos(a) * ringR;
    const bz = Math.sin(a) * ringR;
    for (let tier = 0; tier < 3; tier++) {
      const b = new THREE.Mesh(geos.bag, mats.sandbag);
      b.scale.set(1.65, 0.56, 0.92);
      b.position.set(bx, 0.9 + tier * 1.55, bz);
      b.rotation.y = -a + Math.PI * 0.5;
      grp.add(b);
    }
    if (i % 3 === 0) {
      addBox(kit, grp, 0.9, 5.2, 0.9, mats.wood, Math.cos(a) * (ringR - 2.2), 2.6, Math.sin(a) * (ringR - 2.2));
    }
  }

  // Draped camo net patch on top rim of sandbag bunker + ammo crates
  const cNet = new THREE.Mesh(geos.plane1, mats.camo);
  cNet.scale.set(9.0, 5.6, 1);
  cNet.position.set(-7.5, 5.4, -10.2);
  cNet.rotation.set(-0.9, 0.4, 0.2);
  grp.add(cNet);
  addBox(kit, grp, 4.6, 3.0, 3.2, mats.wood, -8.5, 1.5, 6.2);
  addBox(kit, grp, 4.2, 2.8, 3.0, mats.crate, 8.8, 1.4, -4.5);

  // 4-Legged Cruciform Olive-Steel AA Outrigger Base
  addBox(kit, grp, 18.5, 1.4, 2.2, mats.oliveSteel, 0, 1.0, 0);
  addBox(kit, grp, 2.2, 1.4, 18.5, mats.oliveSteel, 0, 1.0, 0);
  addBox(kit, grp, 5.2, 4.2, 5.2, mats.oliveDark, 0, 2.8, 0);

  // Pivoting AA Gun Turret (armored shield, twin seats, brass ammo clip, long barrel + flash suppressor!)
  const turret = new THREE.Group();
  turret.position.set(0, 5.6, 0);

  // Sloped armored gun shield + elevating cradle
  const shield = addBox(kit, turret, 2.2, 8.2, 7.6, mats.oliveSteel, 1.2, 2.4, 0);
  shield.rotation.z = -0.22;
  addBox(kit, turret, 5.2, 3.6, 3.2, mats.oliveDark, -1.2, 2.0, 0);
  // Brass shell clip feeder on breech
  addBox(kit, turret, 2.4, 2.8, 1.8, mats.brass, -2.6, 3.4, 0);
  // Twin crew gunner seats
  [-2.6, 2.6].forEach((sz) => addBox(kit, turret, 2.4, 0.7, 2.2, mats.wood, -4.4, -0.8, sz));

  // Long tapered AA autocannon barrel + flared muzzle flash suppressor
  const barrel = new THREE.Mesh(geos.aaBarrel, mats.oliveDark);
  barrel.position.set(0, 12.6, 0);
  const tip = new THREE.Mesh(geos.aaFlashTip, mats.darkIron);
  tip.position.set(0, 24.0, 0);
  turret.add(barrel, tip);

  // Bright muzzle flash sphere at barrel tip
  const flash = new THREE.Mesh(
    geos.aaFlash,
    new THREE.MeshBasicMaterial({
      color: 0xffd66e,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  flash.position.set(0, 26.2, 0);
  flash.visible = false;
  turret.add(flash);

  grp.add(turret);
  grp.userData = { turret, flash };
  return grp;
}

// ============================================================================
// IMAGE 6 — Heavy Tripod WWII Carbon-Arc Searchlight (with Night-Only Beam/Flash!)
// ============================================================================
export function createWW2SearchlightUnit(outerBeamGeo, coreBeamGeo, beamMat, beamCoreMat, glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();

  // 3-Legged Heavy Riveted Olive-Steel Tripod + Sandbags Weighting the Feet + Junction Box
  addBox(kit, grp, 2.8, 9.5, 2.8, mats.oliveDark, 0, 5.2, 0); // center column
  for (let l = 0; l < 3; l++) {
    const a = (l * Math.PI * 2) / 3 + 0.52;
    const lx = Math.cos(a) * 6.8;
    const lz = Math.sin(a) * 6.8;
    const dx = lx, dy = -8.8, dz = lz;
    const len = Math.hypot(dx, dy, dz);
    const leg = addBox(kit, grp, 1.45, len, 1.45, mats.oliveSteel, lx * 0.5, 5.2, lz * 0.5);
    leg.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(dx / len, dy / len, dz / len)
    );
    // Leveling screw jack & footpad
    addBox(kit, grp, 3.2, 1.0, 3.2, mats.darkIron, lx, 0.5, lz);
    // Tan sandbag weighting down the tripod foot!
    const bag = new THREE.Mesh(geos.bag, mats.sandbag);
    bag.scale.set(1.8, 0.52, 1.05);
    bag.position.set(lx * 0.85, 1.1, lz * 0.85);
    bag.rotation.y = a;
    grp.add(bag);
  }
  addBox(kit, grp, 3.2, 2.2, 2.4, mats.oliveDark, -9.2, 1.1, 2.5); // power junction box

  // Rotating Turntable Pedestal + U-Shaped Trunnion Yoke Cradle
  const pivot = new THREE.Group();
  pivot.position.set(0, 11.2, 0);

  addBox(kit, pivot, 10.6, 1.6, 3.2, mats.oliveSteel, 0, 0, 0);
  [-5.2, 5.2].forEach((ax) => {
    addBox(kit, pivot, 1.6, 8.6, 2.4, mats.oliveSteel, ax, 4.4, 0);
    const wheel = new THREE.Mesh(geos.slWheel, mats.darkIron);
    wheel.rotation.y = Math.PI * 0.5;
    wheel.position.set(ax + (ax < 0 ? -1.2 : 1.2), 1.6, 0);
    pivot.add(wheel);
  });

  // Large Ribbed Cylindrical Searchlight Drum + Riveted Front Bezel + Parabolic Glass Lens
  const drum = new THREE.Mesh(geos.slDrum, mats.oliveSteel);
  drum.position.set(0, 6.2, 0);
  const bezel = new THREE.Mesh(geos.slBezel, mats.oliveDark);
  bezel.rotation.x = Math.PI * 0.5;
  bezel.position.set(0, 11.0, 0);
  const lensMesh = new THREE.Mesh(geos.slLens, mats.unlitSearchLens);
  lensMesh.rotation.x = -Math.PI * 0.5;
  lensMesh.position.set(0, 11.15, 0);
  pivot.add(drum, bezel, lensMesh);

  // Volumetric Night Beams + Lens Flash Flare (controlled by isNightStage!)
  const outerBeam = new THREE.Mesh(outerBeamGeo, beamMat);
  outerBeam.position.y = 10.8;
  const coreBeam = new THREE.Mesh(coreBeamGeo, beamCoreMat);
  coreBeam.position.y = 10.8;

  const flareMat = new THREE.SpriteMaterial({
    map: glowSpriteTex,
    color: 0xfff4c4,
    transparent: true,
    opacity: 0.56,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flare = new THREE.Sprite(flareMat);
  flare.position.y = 12.2;
  flare.scale.set(32, 32, 1);

  pivot.add(outerBeam, coreBeam, flare);
  grp.add(pivot);
  grp.userData = {
    pivot,
    outerBeam,
    coreBeam,
    flare,
    flareMat,
    lensMesh,
    litLensMat: mats.litSearchLens,
    unlitLensMat: mats.unlitSearchLens,
  };
  return grp;
}

// ============================================================================
// IMAGE 7 — Distant 4-Engine RAF Avro Lancaster Heavy Bomber (Camo, Twin Fins, Turrets, 4 Props!)
// Nose faces +X (right), matching player Spitfire flight direction & Image 7!
// ============================================================================
export function createLancasterBomberGroup(glowSpriteTex) {
  const kit = getAFKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();
  const propellers = [];

  // 1. Long Slab-Sided Fuselage (Upper RAF Camo + Charcoal-Black Night-Bomber Belly)
  addBox(kit, grp, 46, 4.6, 5.4, mats.lancCamo, 0, 1.2, 0);
  addBox(kit, grp, 44, 2.4, 5.0, mats.lancBelly, -0.5, -2.0, 0);
  // Tapered tail fuselage cone (-X)
  const tailCone = addBox(kit, grp, 14, 4.0, 4.2, mats.lancCamo, -26, 0.8, 0);
  tailCone.rotation.z = -0.06;

  // RAF Fuselage Roundels (Yellow-Blue-White-Red) on both flanks!
  [-1, 1].forEach((side) => {
    const rF = new THREE.Mesh(geos.plane1, mats.fuseRoundel);
    rF.scale.set(5.4, 5.4, 1);
    rF.position.set(-10, 0.4, side * 2.82);
    if (side < 0) rF.rotation.y = Math.PI;
    grp.add(rF);
  });

  // 2. Multi-Frame Greenhouse Cockpit + Nose Turret + Lower Bomb-Aimer Blister (+X)
  addBox(kit, grp, 11.5, 2.6, 4.2, mats.glass, 14.5, 4.2, 0);
  addBox(kit, grp, 11.8, 0.45, 4.4, mats.oliveDark, 14.5, 5.5, 0);
  // Glazed nose gun turret + lower chin blister
  const noseTur = new THREE.Mesh(geos.turretDome, mats.glass);
  noseTur.scale.set(1.25, 1.15, 1.15);
  noseTur.position.set(23.5, 1.4, 0);
  const chinGlass = new THREE.Mesh(geos.turretDome, mats.glass);
  chinGlass.scale.set(1.0, 0.9, 1.0);
  chinGlass.position.set(23.8, -1.2, 0);
  addBox(kit, grp, 3.8, 0.35, 0.9, mats.darkIron, 26.8, 1.6, 0); // nose twin guns
  grp.add(noseTur, chinGlass);

  // Dorsal Mid-Upper Turret, Ventral Belly Turret & Rear Tail Turret (with twin gun barrels!)
  const midTur = new THREE.Mesh(geos.turretDome, mats.glass);
  midTur.position.set(-9.5, 4.2, 0);
  addBox(kit, grp, 4.2, 0.35, 0.9, mats.darkIron, -12.8, 4.8, 0);

  const bellyTur = new THREE.Mesh(geos.turretDome, mats.glass);
  bellyTur.scale.setScalar(0.95);
  bellyTur.position.set(-10.5, -3.6, 0);
  addBox(kit, grp, 3.8, 0.32, 0.85, mats.darkIron, -13.6, -4.0, 0);

  const tailTur = new THREE.Mesh(geos.turretDome, mats.glass);
  tailTur.scale.set(1.15, 1.1, 1.05);
  tailTur.position.set(-34.2, 0.6, 0);
  addBox(kit, grp, 4.2, 0.35, 1.1, mats.darkIron, -37.2, 0.8, 0);
  grp.add(midTur, bellyTur, tailTur);

  // 3. Broad Camo Main Wings + Upper RAF Wing Roundels + 4 Merlin V12 Engines w/ Spinning Props!
  addBox(kit, grp, 12.5, 1.6, 62, mats.lancCamo, 3.5, 0.4, 0);
  addBox(kit, grp, 11.8, 0.7, 60, mats.lancBelly, 3.5, -0.6, 0);
  [-21, 21].forEach((wz) => {
    const rw = new THREE.Mesh(geos.plane1, mats.wingRoundel);
    rw.rotation.x = -Math.PI * 0.5;
    rw.scale.set(7.6, 7.6, 1);
    rw.position.set(3.8, 1.32, wz);
    grp.add(rw);
  });

  // 4 Underslung Engine Nacelles (2 per wing) + Chrome/Dark Spinners + Spinning Propellers
  [-18.5, -9.8, 9.8, 18.5].forEach((ez, idx) => {
    const isInner = Math.abs(ez) < 12;
    const ex = isInner ? 10.2 : 8.4;
    const nac = new THREE.Mesh(geos.nacelle, mats.lancCamo);
    nac.rotation.z = Math.PI * 0.5;
    nac.position.set(ex, -0.8, ez);
    const spn = new THREE.Mesh(geos.spinner, mats.darkIron);
    spn.rotation.z = -Math.PI * 0.5;
    spn.position.set(ex + 5.2, -0.8, ez);
    grp.add(nac, spn);

    const pGrp = new THREE.Group();
    pGrp.position.set(ex + 4.7, -0.8, ez);
    for (let b = 0; b < 3; b++) {
      const bl = new THREE.Mesh(geos.propBlade, mats.darkIron);
      bl.rotation.x = (b * Math.PI) / 3 + idx * 0.5;
      pGrp.add(bl);
    }
    const pDisc = new THREE.Mesh(geos.propDisc, mats.propDisc);
    pDisc.rotation.y = Math.PI * 0.5;
    pGrp.add(pDisc);
    grp.add(pGrp);
    propellers.push(pGrp);
  });

  // 4. Iconic Lancaster Twin Oval Vertical Tail Fins + RAF Red-White-Blue Fin Flashes!
  addBox(kit, grp, 7.2, 1.1, 22.5, mats.lancCamo, -29.5, 2.2, 0);
  [-11.2, 11.2].forEach((fz) => {
    const fin = new THREE.Mesh(geos.ovalFin, mats.lancCamo);
    fin.position.set(-29.5, 2.8, fz);
    grp.add(fin);
    // Crisp RAF Tricolor Fin Flash (Blue / White / Red) on outer face of each oval fin
    const outZ = fz + (fz > 0 ? 0.45 : -0.45);
    addBox(kit, grp, 1.2, 3.8, 0.16, mats.finBlue, -28.0, 2.4, outZ);
    addBox(kit, grp, 1.2, 3.8, 0.16, mats.finWhite, -29.2, 2.4, outZ);
    addBox(kit, grp, 1.2, 3.8, 0.16, mats.finRed, -30.4, 2.4, outZ);
  });

  // Small tailwheel under rear fuselage
  addBox(kit, grp, 1.8, 1.8, 0.8, mats.darkIron, -26.5, -3.2, 0);

  grp.userData = { propellers };
  const animSet = new Set([grp, ...propellers]);
  grp.traverse((obj) => {
    if (!animSet.has(obj)) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });
  return grp;
}
