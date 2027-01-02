import * as THREE from "three";

// ============================================================================
// Stage 1 (França · Normandia & Paris) — Faithful 2.5D Historical Monuments
// 1. Eiffel Tower: Openwork bronze-iron lattice, 4 curved legs & arches,
//    stone footings + WWII sandbags & camo nets, 3 decks, glowing golden
//    summit lighthouse dome + twin volumetric sweeping light beams & spire.
// 2. Arc de Triomphe: Classical cream limestone, true central + side arches,
//    coffered vault, sculpted high-relief piers, bas-relief panels, gleaming
//    golden battle frieze, shield attic, French Tricolore flag & WWII props.
// Optimized with shared cached PBR+Bump textures, shared geometries & mats.
// ============================================================================

let _monKit = null;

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

function makeTex(canvas, isColor = true, repX = 1, repY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, repY);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// 1. Eiffel Tower Procedural Openwork Iron Lattice Texture + Volumetric Beam
// ============================================================================

function createEiffelLatticeTextures() {
  // Alpha-cutout iron X-truss lattice (shows sky through authentic openwork girders!)
  const w = 256;
  const h = 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  const btx = b.getContext("2d");

  ctx.clearRect(0, 0, w, h);
  btx.fillStyle = "#202020";
  btx.fillRect(0, 0, w, h);

  const drawGirder = (x1, y1, x2, y2, lw) => {
    // Dark outline shadow
    ctx.strokeStyle = "#2b2217";
    ctx.lineWidth = lw + 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // Warm antique bronze-brown iron core
    ctx.strokeStyle = "#6e5a42";
    ctx.lineWidth = lw;
    ctx.stroke();
    // Sunlit specular bevel highlight
    ctx.strokeStyle = "#9c8462";
    ctx.lineWidth = Math.max(1.5, lw * 0.28);
    ctx.beginPath();
    ctx.moveTo(x1 - 1.5, y1 - 1.5);
    ctx.lineTo(x2 - 1.5, y2 - 1.5);
    ctx.stroke();

    btx.strokeStyle = "#e8e8e8";
    btx.lineWidth = lw;
    btx.beginPath();
    btx.moveTo(x1, y1);
    btx.lineTo(x2, y2);
    btx.stroke();
  };

  // Heavy outer corner chords
  drawGirder(10, 0, 10, h, 14);
  drawGirder(w - 10, 0, w - 10, h, 14);
  drawGirder(w * 0.5, 0, w * 0.5, h, 8);

  // 4 stacked X-braced truss bays per tile
  const bays = 4;
  const bayH = h / bays;
  for (let i = 0; i < bays; i++) {
    const y0 = i * bayH;
    const y1 = y0 + bayH;
    drawGirder(8, y0 + 2, w - 8, y0 + 2, 10);
    // Double-bay X braces
    drawGirder(12, y0 + 4, w * 0.5, y1 - 4, 7.5);
    drawGirder(w * 0.5, y0 + 4, 12, y1 - 4, 7.5);
    drawGirder(w * 0.5, y0 + 4, w - 12, y1 - 4, 7.5);
    drawGirder(w - 12, y0 + 4, w * 0.5, y1 - 4, 7.5);
    // Secondary fine cross tie
    drawGirder(12, y0 + bayH * 0.5, w - 12, y0 + bayH * 0.5, 4.5);
  }
  drawGirder(8, h - 2, w - 8, h - 2, 10);

  return { map: makeTex(c, true), bump: makeTex(b, false) };
}

function createEiffelDeckFriezeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "#877153");
  g.addColorStop(0.5, "#65523b");
  g.addColorStop(1, "#3f3223");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 128);

  // Upper cornice molding & lower iron border
  ctx.fillStyle = "#a68e6a";
  ctx.fillRect(0, 0, 512, 14);
  ctx.fillStyle = "#2b2217";
  ctx.fillRect(0, 14, 512, 6);
  ctx.fillRect(0, 110, 512, 8);

  // Intricate decorative X-lattice band across the deck frieze
  ctx.strokeStyle = "#2d2318";
  ctx.lineWidth = 4;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 22);
    ctx.lineTo(x + 32, 108);
    ctx.moveTo(x + 32, 22);
    ctx.lineTo(x, 108);
    ctx.moveTo(x, 22);
    ctx.lineTo(x, 108);
    ctx.stroke();
    ctx.fillStyle = "#8f7858";
    ctx.beginPath();
    ctx.arc(x + 16, 65, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  return makeTex(c, true, 2, 1);
}

function createLighthouseBeamTexture() {
  // Smooth volumetric warm-golden beacon ray gradient (bright near summit lantern, soft feathering outward)
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");

  const horiz = ctx.createLinearGradient(0, 0, 256, 0);
  horiz.addColorStop(0, "rgba(255, 248, 205, 0.96)");
  horiz.addColorStop(0.18, "rgba(255, 236, 162, 0.56)");
  horiz.addColorStop(0.55, "rgba(255, 224, 136, 0.22)");
  horiz.addColorStop(1, "rgba(255, 214, 120, 0)");
  ctx.fillStyle = horiz;
  ctx.fillRect(0, 0, 256, 128);

  // Soft vertical edge feathering so the cone edges fade organically into the sky
  ctx.globalCompositeOperation = "destination-in";
  const vert = ctx.createLinearGradient(0, 0, 0, 128);
  vert.addColorStop(0, "rgba(0,0,0,0)");
  vert.addColorStop(0.28, "rgba(0,0,0,0.85)");
  vert.addColorStop(0.5, "rgba(0,0,0,1)");
  vert.addColorStop(0.72, "rgba(0,0,0,0.85)");
  vert.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = vert;
  ctx.fillRect(0, 0, 256, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// 2. Arc de Triomphe Procedural Sculpted Stone & Golden Frieze PBR Textures
// ============================================================================

function createArcPierTextures() {
  // Classical Parisian cream limestone ashlar + sculpted high-relief monument panel (La Marseillaise / Le Triomphe)
  const w = 512;
  const h = 768;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  const btx = b.getContext("2d");

  // Warm sunlit Parisian limestone base
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#eae2d0");
  g.addColorStop(0.45, "#dfd5be");
  g.addColorStop(0.85, "#cfc3aa");
  g.addColorStop(1, "#b8ab92");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  btx.fillStyle = "#828282";
  btx.fillRect(0, 0, w, h);

  // Subtle carved ashlar stone courses
  ctx.strokeStyle = "rgba(96, 86, 68, 0.28)";
  ctx.lineWidth = 2;
  for (let y = 24; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
    const off = (Math.floor(y / 36) % 2) * 48;
    for (let x = off; x < w; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 36);
      ctx.stroke();
    }
  }

  // Upper framed rectangular bas-relief battle panel (above imposta molding)
  const rx = 54, ry = 56, rw = 404, rh = 166;
  ctx.fillStyle = "#bfb296";
  ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeStyle = "#5c513e";
  ctx.lineWidth = 6;
  ctx.strokeRect(rx, ry, rw, rh);
  ctx.strokeStyle = "#f2ead8";
  ctx.lineWidth = 3;
  ctx.strokeRect(rx + 8, ry + 8, rw - 16, rh - 16);
  // Stylized carved classical relief figures inside panel
  for (let f = 0; f < 10; f++) {
    const fx = rx + 34 + f * 37;
    const fh = 74 + ((f * 19) % 34);
    ctx.fillStyle = "rgba(72, 62, 48, 0.56)";
    ctx.beginPath();
    ctx.ellipse(fx + 3, ry + rh - 24 - fh * 0.45, 13, fh * 0.46, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e6dcc5";
    ctx.beginPath();
    ctx.ellipse(fx, ry + rh - 26 - fh * 0.45, 11, fh * 0.44, 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(fx, ry + rh - 26 - fh * 0.92, 8.5, 0, Math.PI * 2);
    ctx.fill();
  }
  btx.fillStyle = "#c8c8c8";
  btx.fillRect(rx + 12, ry + 12, rw - 24, rh - 24);

  // Horizontal decorative imposta molding dividing upper bas-relief from lower sculptural group
  ctx.fillStyle = "#e8e0cc";
  ctx.fillRect(0, 268, w, 26);
  ctx.fillStyle = "#6c604c";
  ctx.fillRect(0, 294, w, 8);
  ctx.fillStyle = "#8a7c64";
  for (let x = 10; x < w; x += 22) ctx.fillRect(x, 274, 12, 14);
  btx.fillStyle = "#eeeeee";
  btx.fillRect(0, 268, w, 26);

  // Lower Monumental High-Relief Sculptural Group ("La Marseillaise" / "Le Triomphe")
  const sx = w * 0.5;
  const sy = 528;
  // Carved pedestal block beneath sculpture
  ctx.fillStyle = "#d2c6ad";
  ctx.fillRect(sx - 122, 650, 244, 88);
  ctx.strokeStyle = "#5c513e";
  ctx.lineWidth = 4;
  ctx.strokeRect(sx - 122, 650, 244, 88);
  ctx.fillStyle = "#ebe3cf";
  ctx.fillRect(sx - 134, 636, 268, 18);

  // Deep shadow backdrop behind sculpted figures
  ctx.fillStyle = "rgba(62, 54, 42, 0.52)";
  ctx.beginPath();
  ctx.ellipse(sx + 10, sy + 6, 118, 152, 0, 0, Math.PI * 2);
  ctx.fill();

  // Winged Genius / Victory figure crowning the relief (sweeping wings + raised arms)
  ctx.fillStyle = "#ebe3d0";
  ctx.strokeStyle = "#635744";
  ctx.lineWidth = 3;
  // Outstretched sculpted wings
  ctx.beginPath();
  ctx.moveTo(sx, sy - 92);
  ctx.quadraticCurveTo(sx - 115, sy - 154, sx - 96, sy - 42);
  ctx.quadraticCurveTo(sx - 44, sy - 58, sx, sy - 68);
  ctx.quadraticCurveTo(sx + 44, sy - 58, sx + 98, sy - 46);
  ctx.quadraticCurveTo(sx + 118, sy - 152, sx, sy - 92);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cluster of classical draped warrior figures standing on pedestal
  const figs = [
    [-68, 60, 26, 112],
    [-26, 38, 30, 134],
    [24, 44, 30, 128],
    [68, 64, 26, 108],
    [0, -44, 28, 110],
  ];
  for (const [ox, oy, fw, fh] of figs) {
    ctx.fillStyle = "rgba(74, 64, 50, 0.58)";
    ctx.beginPath();
    ctx.ellipse(sx + ox + 5, sy + oy + 5, fw, fh * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e6dec8";
    ctx.beginPath();
    ctx.ellipse(sx + ox, sy + oy, fw * 0.88, fh * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx + ox, sy + oy - fh * 0.54, fw * 0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  btx.fillStyle = "#f2f2f2";
  btx.beginPath();
  btx.ellipse(sx, sy, 108, 146, 0, 0, Math.PI * 2);
  btx.fill();

  return { map: makeTex(c, true), bump: makeTex(b, false) };
}

function createArcGoldenFriezeTextures() {
  // Signature gleaming antique-gold carved battle-procession frieze running beneath the cornice!
  const w = 512;
  const h = 96;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  const btx = b.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#755924");
  g.addColorStop(0.22, "#d8b252");
  g.addColorStop(0.55, "#f0cf72");
  g.addColorStop(0.84, "#b88d34");
  g.addColorStop(1, "#5c4214");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  btx.fillStyle = "#686868";
  btx.fillRect(0, 0, w, h);

  // Dense row of gilded relief warriors/horses marching along the frieze
  for (let x = 8; x < w; x += 16) {
    const hh = 42 + ((x * 13) % 24);
    ctx.fillStyle = "rgba(68, 46, 12, 0.72)";
    ctx.fillRect(x + 2, h - 10 - hh, 10, hh);
    ctx.fillStyle = "#f7df8c";
    ctx.fillRect(x, h - 12 - hh, 8, hh - 2);
    ctx.beginPath();
    ctx.arc(x + 4, h - 15 - hh, 4.5, 0, Math.PI * 2);
    ctx.fill();

    btx.fillStyle = "#f0f0f0";
    btx.fillRect(x, h - 12 - hh, 9, hh);
  }
  // Top & bottom carved bead moldings
  ctx.fillStyle = "#4d3812";
  ctx.fillRect(0, 0, w, 6);
  ctx.fillRect(0, h - 6, w, 6);

  return { map: makeTex(c, true, 2, 1), bump: makeTex(b, false, 2, 1) };
}

function createArcAtticShieldsTexture() {
  // Upper Attic Story: vertical pilasters framing 30 carved circular victory shield medallions!
  const w = 512;
  const h = 128;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  const btx = b.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#ede5d2");
  g.addColorStop(0.55, "#ddd3bc");
  g.addColorStop(1, "#c4b89f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  btx.fillStyle = "#808080";
  btx.fillRect(0, 0, w, h);

  const bays = 11;
  const bw = w / bays;
  for (let i = 0; i < bays; i++) {
    const bx = i * bw;
    // Recessed vertical pilaster divider with sword motif
    ctx.fillStyle = "#c8bca3";
    ctx.fillRect(bx, 8, 9, h - 16);
    ctx.strokeStyle = "#6c614d";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(bx, 8, 9, h - 16);

    // Sculpted circular shield medallion in center of bay
    const cx = bx + bw * 0.54;
    const cy = h * 0.52;
    const rad = Math.min(bw * 0.34, 28);
    ctx.fillStyle = "rgba(74, 65, 50, 0.55)";
    ctx.beginPath();
    ctx.arc(cx + 3, cy + 3, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#eae2ce";
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#6c604c";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.strokeStyle = "#a69a82";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    btx.fillStyle = "#ececec";
    btx.beginPath();
    btx.arc(cx, cy, rad, 0, Math.PI * 2);
    btx.fill();
  }
  return { map: makeTex(c, true), bump: makeTex(b, false) };
}

function createCofferedVaultTexture() {
  // Deeply recessed classical stone rosette coffers lining the inside of the central & side arches!
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#b8ac94";
  ctx.fillRect(0, 0, 256, 256);
  const step = 64;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      ctx.fillStyle = "#8a7e68";
      ctx.fillRect(x + 6, y + 6, step - 12, step - 12);
      ctx.fillStyle = "#645a48";
      ctx.fillRect(x + 12, y + 12, step - 24, step - 24);
      ctx.fillStyle = "#cfc3aa";
      ctx.beginPath();
      ctx.arc(x + step * 0.5, y + step * 0.5, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#4d4436";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  return makeTex(c, true, 2, 2);
}

function createCamoNetSmallTex() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.beginPath();
  ctx.moveTo(8, 12);
  ctx.lineTo(120, 18);
  ctx.lineTo(114, 118);
  ctx.lineTo(12, 112);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = "rgba(86, 90, 52, 0.78)";
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#2d301a";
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

// ============================================================================
// Shared Monument Kit (Cached Textures, Geometries & Varnished PBR Materials)
// ============================================================================

function getMonumentKit(glowSpriteTex) {
  if (_monKit) return _monKit;

  const lat = createEiffelLatticeTextures();
  const deckFrieze = createEiffelDeckFriezeTexture();
  const beamTex = createLighthouseBeamTexture();
  const pierTex = createArcPierTextures();
  const friezeTex = createArcGoldenFriezeTextures();
  const atticTex = createArcAtticShieldsTexture();
  const vaultTex = createCofferedVaultTexture();
  const camoTex = createCamoNetSmallTex();

  const mats = {
    eiffelLattice: markMat(
      new THREE.MeshPhysicalMaterial({
        map: lat.map,
        bumpMap: lat.bump,
        bumpScale: 1.8,
        alphaTest: 0.25,
        side: THREE.DoubleSide,
        roughness: 0.36,
        metalness: 0.68,
        clearcoat: 0.78,
        clearcoatRoughness: 0.2,
      })
    ),
    eiffelBronze: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x6b573e,
        roughness: 0.34,
        metalness: 0.7,
        clearcoat: 0.78,
        clearcoatRoughness: 0.2,
      })
    ),
    eiffelDeck: markMat(
      new THREE.MeshPhysicalMaterial({
        map: deckFrieze,
        roughness: 0.38,
        metalness: 0.6,
        clearcoat: 0.72,
        clearcoatRoughness: 0.22,
      })
    ),
    eiffelGoldTrim: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc29e58,
        roughness: 0.28,
        metalness: 0.78,
        clearcoat: 0.88,
        clearcoatRoughness: 0.16,
      })
    ),
    eiffelGlass: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2f3e48,
        emissive: 0x16242c,
        emissiveIntensity: 0.3,
        roughness: 0.08,
        metalness: 0.3,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      })
    ),
    summitDome: markMat(
      new THREE.MeshBasicMaterial({
        color: 0xfff5c0,
      })
    ),
    summitCage: markMat(
      new THREE.MeshBasicMaterial({
        color: 0x7c6442,
        wireframe: true,
      })
    ),
    summitBeam: markMat(
      new THREE.MeshBasicMaterial({
        map: beamTex,
        color: 0xfff0b0,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    ),
    summitHalo: glowSpriteTex
      ? markMat(
          new THREE.SpriteMaterial({
            map: glowSpriteTex,
            color: 0xffe488,
            transparent: true,
            opacity: 0.52,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            fog: false,
          })
        )
      : null,

    // Arc de Triomphe Materials (Warm Sunlit Classical Parisian Limestone + Gleaming Gold Frieze)
    arcStone: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe2d8c2,
        roughness: 0.48,
        metalness: 0.08,
        clearcoat: 0.44,
        clearcoatRoughness: 0.3,
      })
    ),
    arcStoneLight: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xede5d2,
        roughness: 0.44,
        metalness: 0.08,
        clearcoat: 0.48,
        clearcoatRoughness: 0.28,
      })
    ),
    arcPier: markMat(
      new THREE.MeshPhysicalMaterial({
        map: pierTex.map,
        bumpMap: pierTex.bump,
        bumpScale: 2.2,
        roughness: 0.48,
        metalness: 0.08,
        clearcoat: 0.46,
        clearcoatRoughness: 0.28,
      })
    ),
    arcGoldenFrieze: markMat(
      new THREE.MeshPhysicalMaterial({
        map: friezeTex.map,
        bumpMap: friezeTex.bump,
        bumpScale: 2.4,
        emissive: 0x5c3e08,
        emissiveIntensity: 0.24,
        roughness: 0.24,
        metalness: 0.82,
        clearcoat: 0.92,
        clearcoatRoughness: 0.14,
      })
    ),
    arcAttic: markMat(
      new THREE.MeshPhysicalMaterial({
        map: atticTex.map,
        bumpMap: atticTex.bump,
        bumpScale: 2.0,
        roughness: 0.46,
        metalness: 0.08,
        clearcoat: 0.46,
        clearcoatRoughness: 0.3,
      })
    ),
    arcVault: markMat(
      new THREE.MeshPhysicalMaterial({
        map: vaultTex,
        roughness: 0.62,
        metalness: 0.06,
        clearcoat: 0.24,
        side: THREE.DoubleSide,
      })
    ),
    arcFooting: markMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc2b69c,
        roughness: 0.56,
        metalness: 0.06,
        clearcoat: 0.34,
      })
    ),

    // Shared WWII Fortification & Tricolore Flag Materials
    sandbag: markMat(new THREE.MeshPhysicalMaterial({ color: 0xc8b082, roughness: 0.68, clearcoat: 0.22 })),
    wood: markMat(new THREE.MeshPhysicalMaterial({ color: 0x7a593a, roughness: 0.58, clearcoat: 0.36 })),
    crate: markMat(new THREE.MeshPhysicalMaterial({ color: 0x586442, roughness: 0.54, clearcoat: 0.42 })),
    camo: markMat(
      new THREE.MeshStandardMaterial({
        map: camoTex,
        transparent: true,
        alphaTest: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.8,
      })
    ),
    flagBlue: markMat(new THREE.MeshPhysicalMaterial({ color: 0x22468e, roughness: 0.4, clearcoat: 0.5 })),
    flagWhite: markMat(new THREE.MeshPhysicalMaterial({ color: 0xf6f2e8, roughness: 0.4, clearcoat: 0.5 })),
    flagRed: markMat(new THREE.MeshPhysicalMaterial({ color: 0xc6322b, roughness: 0.4, clearcoat: 0.5 })),
  };

  // Sculpted True-Arch Central Span bridging cleanly between the two piers (zero overlap with pier bas-reliefs!)
  const archW = 23.0;
  const archH = 16.8;
  const holeR = 11.2;
  const frontArchShape = new THREE.Shape();
  frontArchShape.moveTo(-archW * 0.5, 0);
  frontArchShape.lineTo(-holeR, 0);
  frontArchShape.absarc(0, 0, holeR, Math.PI, 0, true);
  frontArchShape.lineTo(archW * 0.5, 0);
  frontArchShape.lineTo(archW * 0.5, archH);
  frontArchShape.lineTo(-archW * 0.5, archH);
  frontArchShape.closePath();
  const frontArchGeo = markGeo(
    new THREE.ExtrudeGeometry(frontArchShape, {
      depth: 28,
      bevelEnabled: false,
      curveSegments: 16,
    })
  );
  frontArchGeo.translate(0, 0, -14);

  // Coffered semicircular barrel vault lining inside the central arch
  const vaultGeo = markGeo(new THREE.CylinderGeometry(holeR - 0.15, holeR - 0.15, 28.2, 16, 1, true, 0, Math.PI));
  vaultGeo.rotateZ(Math.PI * 0.5);
  vaultGeo.rotateY(Math.PI * 0.5);

  // Custom curved Eiffel Tower lower leg strut & tapering upper shaft
  const makeTapered4Side = (rTop, rBot, h, uvY) => {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, 4, 1, true);
    g.rotateY(Math.PI * 0.25);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * uvY);
    uv.needsUpdate = true;
    return markGeo(g);
  };

  // Compact, refined golden lighthouse light beam fan
  const beamGeo = markGeo(new THREE.PlaneGeometry(72, 16));
  beamGeo.translate(36, 0, 0);

  const geos = {
    unitBox: markGeo(new THREE.BoxGeometry(1, 1, 1)),
    bag: markGeo(new THREE.SphereGeometry(1.75, 7, 5)),
    plane1: markGeo(new THREE.PlaneGeometry(1, 1)),
    frontArch: frontArchGeo,
    vault: vaultGeo,
    eiffelLeg: makeTapered4Side(4.4, 7.6, 66, 2.5),
    eiffelMidLeg: makeTapered4Side(2.8, 4.6, 56, 2.2),
    eiffelUpperLower: makeTapered4Side(7.2, 13.8, 74, 3.2),
    eiffelUpperTop: makeTapered4Side(4.0, 7.2, 72, 3.6),
    eiffelArch: markGeo(new THREE.TorusGeometry(18.5, 2.4, 6, 18, Math.PI)),
    eiffelArchInner: markGeo(new THREE.TorusGeometry(16.2, 0.75, 5, 18, Math.PI)),
    summitDome: markGeo(new THREE.SphereGeometry(6.8, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62)),
    summitCage: markGeo(new THREE.SphereGeometry(7.2, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.62)),
    spire: markGeo(new THREE.ConeGeometry(1.8, 28, 6)),
    beam: beamGeo,
  };

  _monKit = { mats, geos };
  return _monKit;
}

function addBox(kit, parent, sx, sy, sz, mat, x, y, z, cast = false) {
  const m = new THREE.Mesh(kit.geos.unitBox, mat);
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  if (cast) m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function addSmallSandbags(kit, parent, x, y, z, count = 3, tiers = 2, rotY = 0) {
  const sg = new THREE.Group();
  sg.position.set(x, y, z);
  sg.rotation.y = rotY;
  for (let r = 0; r < tiers; r++) {
    const n = Math.max(1, count - Math.floor(r * 0.5));
    for (let i = 0; i < n; i++) {
      const b = new THREE.Mesh(kit.geos.bag, kit.mats.sandbag);
      b.scale.set(1.5, 0.52, 0.85);
      b.position.set((i - (n - 1) * 0.5) * 2.9, 0.7 + r * 1.25, (i % 2) * 0.25);
      sg.add(b);
    }
  }
  parent.add(sg);
}

// ============================================================================
// 1. Faithful 2.5D Eiffel Tower Builder
// ============================================================================

function buildEiffelTower(kit) {
  const grp = new THREE.Group();
  const { mats, geos } = kit;

  // 1. 4 Stone Masonry Footing Pedestals + Sweeping Openwork Lattice Legs (y = 0..60)
  const legDefs = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];
  for (const [sx, sz] of legDefs) {
    // Stepped warm stone footing plinth
    addBox(kit, grp, 12.5, 3.6, 12.5, mats.arcFooting, sx * 23.5, 1.8, sz * 23.5, true);
    addBox(kit, grp, 10.2, 2.2, 10.2, mats.arcStone, sx * 22.8, 4.5, sz * 22.8);

    // Lower splayed openwork iron lattice leg
    const leg = new THREE.Mesh(geos.eiffelLeg, mats.eiffelLattice);
    leg.position.set(sx * 19.2, 32, sz * 19.2);
    leg.rotation.z = sx * 0.28;
    leg.rotation.x = -sz * 0.28;
    leg.castShadow = true;
    grp.add(leg);

    // 2nd-stage steeply angled lattice pier (y = 66..118)
    const midLeg = new THREE.Mesh(geos.eiffelMidLeg, mats.eiffelLattice);
    midLeg.position.set(sx * 12.2, 92, sz * 12.2);
    midLeg.rotation.z = sx * 0.16;
    midLeg.rotation.x = -sz * 0.16;
    midLeg.castShadow = true;
    grp.add(midLeg);
  }

  // 4 Iconic Semicircular Decorative Openwork Arches spanning the 4 lower legs!
  const archDefs = [
    { x: 0, z: 18.2, ry: 0 },
    { x: 0, z: -18.2, ry: 0 },
    { x: 18.2, z: 0, ry: Math.PI * 0.5 },
    { x: -18.2, z: 0, ry: Math.PI * 0.5 },
  ];
  for (const ad of archDefs) {
    const aOut = new THREE.Mesh(geos.eiffelArch, mats.eiffelBronze);
    aOut.position.set(ad.x, 22, ad.z);
    aOut.rotation.y = ad.ry;
    const aIn = new THREE.Mesh(geos.eiffelArchInner, mats.eiffelGoldTrim);
    aIn.position.set(ad.x, 22, ad.z);
    aIn.rotation.y = ad.ry;
    grp.add(aOut, aIn);
  }

  // WWII Sandbags & Draped Camo Nets at the Base & Lower Legs (faithful to reference!)
  addSmallSandbags(kit, grp, -23.5, 0, 29.8, 3, 2, 0.15);
  addSmallSandbags(kit, grp, 23.5, 0, 29.8, 3, 2, -0.15);
  const cLeft = new THREE.Mesh(geos.plane1, mats.camo);
  cLeft.scale.set(11, 8, 1);
  cLeft.position.set(-22.0, 44, 21.5);
  cLeft.rotation.set(-0.22, 0, 0.35);
  const cRight = new THREE.Mesh(geos.plane1, mats.camo);
  cRight.scale.set(11, 8, 1);
  cRight.position.set(22.0, 44, 21.5);
  cRight.rotation.set(-0.22, 0, -0.35);
  const cDeck = new THREE.Mesh(geos.plane1, mats.camo);
  cDeck.scale.set(9.5, 5.2, 1);
  cDeck.position.set(-18.5, 67.5, 22.8);
  cDeck.rotation.z = 0.08;
  grp.add(cLeft, cRight, cDeck);

  // 2. 1st Observation Deck (Ornate Frieze + Glazed Gallery + Balustrade, y = 56..70)
  addBox(kit, grp, 44, 6.2, 44, mats.eiffelDeck, 0, 59, 0, true);
  addBox(kit, grp, 46.5, 2.2, 46.5, mats.eiffelBronze, 0, 63, 0);
  addBox(kit, grp, 41.5, 4.4, 41.5, mats.eiffelGlass, 0, 66.2, 0);
  addBox(kit, grp, 46.2, 2.0, 46.2, mats.eiffelGoldTrim, 0, 69.2, 0);

  // 3. 2nd Observation Deck (y = 116..126)
  addBox(kit, grp, 27, 5.0, 27, mats.eiffelDeck, 0, 118.5, 0, true);
  addBox(kit, grp, 29.2, 2.0, 29.2, mats.eiffelBronze, 0, 122, 0);
  addBox(kit, grp, 28.6, 1.8, 28.6, mats.eiffelGoldTrim, 0, 124.8, 0);

  // 4. Concave-Tapered Openwork Upper Shaft (2 stacked tapered lattice sections, y = 124..268)
  const upBot = new THREE.Mesh(geos.eiffelUpperLower, mats.eiffelLattice);
  upBot.position.set(0, 161, 0);
  upBot.castShadow = true;
  const upTop = new THREE.Mesh(geos.eiffelUpperTop, mats.eiffelLattice);
  upTop.position.set(0, 234, 0);
  upTop.castShadow = true;
  grp.add(upBot, upTop);

  // Subtle internal bronze corner ribs giving crisp silhouette definition against golden sky
  for (const [sx, sz] of legDefs) {
    const rib = addBox(kit, grp, 1.3, 144, 1.3, mats.eiffelBronze, sx * 5.2, 196, sz * 5.2);
    rib.rotation.z = sx * 0.05;
    rib.rotation.x = -sz * 0.05;
  }

  // 5. 3rd Summit Balcony + Glowing Golden Lighthouse Dome + Twin Volumetric Light Beams + Spire!
  addBox(kit, grp, 14.5, 4.2, 14.5, mats.eiffelDeck, 0, 266, 0);
  addBox(kit, grp, 16.4, 2.0, 16.4, mats.eiffelGoldTrim, 0, 269.2, 0);
  // Twin tiny flanking radio aerial needles on summit balcony (matching reference!)
  addBox(kit, grp, 0.55, 8.5, 0.55, mats.eiffelBronze, -7.8, 274, 0);
  addBox(kit, grp, 0.55, 8.5, 0.55, mats.eiffelBronze, 7.8, 274, 0);

  // Glowing Golden Glass Lighthouse Dome + Bronze Lattice Dome Cage
  const dome = new THREE.Mesh(geos.summitDome, mats.summitDome);
  dome.position.set(0, 271.5, 0);
  const cage = new THREE.Mesh(geos.summitCage, mats.summitCage);
  cage.position.set(0, 271.5, 0);
  grp.add(dome, cage);

  // Subtle Warm Golden Halo Sprite around the Summit Lighthouse Dome
  let beaconHalo = null;
  if (mats.summitHalo) {
    beaconHalo = new THREE.Sprite(mats.summitHalo);
    beaconHalo.position.set(0, 275, 2);
    beaconHalo.scale.set(20, 20, 1);
    grp.add(beaconHalo);
  }

  // Compact Twin Horizontal Golden Lighthouse Light Beams (Left & Right)
  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, 275.5, 1.5);
  const beamR = new THREE.Mesh(geos.beam, mats.summitBeam);
  beamR.rotation.z = 0.04;
  const beamL = new THREE.Mesh(geos.beam, mats.summitBeam);
  beamL.rotation.y = Math.PI;
  beamL.rotation.z = 0.04;
  beamPivot.add(beamR, beamL);
  grp.add(beamPivot);

  // Tall Summit Spire & Radio Crossbar
  const spire = new THREE.Mesh(geos.spire, mats.eiffelBronze);
  spire.position.set(0, 292, 0);
  addBox(kit, grp, 4.6, 0.85, 0.85, mats.eiffelGoldTrim, 0, 301, 0);
  grp.add(spire);

  return { group: grp, beamPivot, beaconHalo };
}

// ============================================================================
// 2. Faithful 2.5D Arc de Triomphe Builder
// ============================================================================

function buildArcDeTriomphe(kit) {
  const grp = new THREE.Group();
  const { mats, geos } = kit;

  // Dimensions: Width 62, Total Height ~69, Depth 28 (fits cleanly between Prédio 6 & Prédio 7!)
  const pierW = 19.6;
  const pierH = 44.0;
  const depth = 28.0;

  // 1. Twin Monumental Sculpted Limestone Piers (with High-Relief Panels on Front & Back!)
  for (const side of [-1, 1]) {
    const px = side * 21.0;
    // Stepped classical stone base plinth
    addBox(kit, grp, pierW + 3.2, 2.6, depth + 3.2, mats.arcFooting, px, 1.3, 0, true);
    addBox(kit, grp, pierW + 1.8, 2.0, depth + 1.8, mats.arcStone, px, 3.6, 0);

    // Main sculpted pier shaft (front & back carry La Marseillaise / Le Triomphe & upper bas-relief)
    const pier = new THREE.Mesh(geos.unitBox, [
      mats.arcStone,
      mats.arcStone,
      mats.arcStone,
      mats.arcStone,
      mats.arcPier,
      mats.arcPier,
    ]);
    pier.scale.set(pierW, pierH, depth);
    pier.position.set(px, 4.6 + pierH * 0.5, 0);
    pier.castShadow = true;
    pier.receiveShadow = true;
    grp.add(pier);

    // Raised 3D Sculpted Imposta Molding wrapping each pier horizontally at arch springline
    addBox(kit, grp, pierW + 2.2, 2.2, depth + 2.2, mats.arcStoneLight, px, 31.8, 0);

    // Recessed Dark Transverse Side Arch Opening on outer Left/Right flanks!
    const sideDark = addBox(kit, grp, 1.2, 20, 11.5, mats.arcVault, px + side * (pierW * 0.5 + 0.1), 15.5, 0);
    sideDark.castShadow = false;
    addBox(kit, grp, 1.8, 2.2, 13.5, mats.arcStoneLight, px + side * (pierW * 0.5 + 0.2), 26.2, 0);

    // Sculpted 3D Relief Pedestal Projection on Front Face (gives real shadow depth to La Marseillaise!)
    addBox(kit, grp, 10.6, 4.2, 1.6, mats.arcStoneLight, px, 9.2, depth * 0.5 + 0.7);
  }

  // 2. True Curved Central Arch Crown + Coffered Barrel-Vault Ceiling + Keystone!
  const archWall = new THREE.Mesh(geos.frontArch, mats.arcStone);
  archWall.position.set(0, 31.8, 0);
  archWall.castShadow = true;
  archWall.receiveShadow = true;
  grp.add(archWall);

  // Deeply Coffered Rosette Barrel Vault lining the curved arch underside!
  const vault = new THREE.Mesh(geos.vault, mats.arcVault);
  vault.position.set(0, 31.8, 0);
  grp.add(vault);

  // Raised Central Arch Keystone & Archivolts
  addBox(kit, grp, 3.8, 5.2, depth + 2.4, mats.arcStoneLight, 0, 44.2, 0);

  // 3. Signature Gleaming Golden Carved Battle Frieze (wrapping all 4 sides!)
  const friezeY = 50.8;
  const friezeMesh = new THREE.Mesh(geos.unitBox, mats.arcGoldenFrieze);
  friezeMesh.scale.set(63.4, 5.4, depth + 1.4);
  friezeMesh.position.set(0, friezeY, 0);
  friezeMesh.castShadow = true;
  grp.add(friezeMesh);

  // 4. Grand Projecting Classical Dentil Cornice casting crisp shadow over the golden frieze!
  addBox(kit, grp, 67.6, 2.4, depth + 5.6, mats.arcStoneLight, 0, 54.6, 0, true);
  addBox(kit, grp, 69.2, 1.8, depth + 7.2, mats.arcStone, 0, 56.6, 0);

  // 5. Attic Story with Carved Victory Shield Medallions + Crown Acroteria Cresting!
  const attic = new THREE.Mesh(geos.unitBox, [
    mats.arcAttic,
    mats.arcAttic,
    mats.arcStone,
    mats.arcStone,
    mats.arcAttic,
    mats.arcAttic,
  ]);
  attic.scale.set(63.2, 8.2, depth + 1.2);
  attic.position.set(0, 61.6, 0);
  attic.castShadow = true;
  attic.receiveShadow = true;
  grp.add(attic);

  // Top Stepped Attic Cornice & Ornamental Parapet Cresting Blocks
  addBox(kit, grp, 65.4, 1.8, depth + 3.4, mats.arcStoneLight, 0, 66.6, 0);
  for (let cx = -30; cx <= 30; cx += 6) {
    addBox(kit, grp, 2.2, 1.6, 1.6, mats.arcStoneLight, cx, 68.2, depth * 0.5 + 1.2);
  }
  addBox(kit, grp, 46, 1.6, 18, mats.arcFooting, 0, 68.0, 0); // Low roof deck

  // 6. Iconic French Tricolore Flag inside the Left Archway + WWII Sandbags, Camo Nets & Barriers!
  const flagPivot = new THREE.Group();
  flagPivot.position.set(-10.8, 10.2, depth * 0.5 - 1.5);
  flagPivot.rotation.z = -0.34;
  addBox(kit, flagPivot, 0.45, 11.5, 0.45, mats.wood, 0, 5.5, 0);
  // Crisp vertical Tricolore bands (Blue, White, Red)
  addBox(kit, flagPivot, 2.0, 4.6, 0.35, mats.flagBlue, 1.1, 8.8, 0);
  addBox(kit, flagPivot, 2.0, 4.6, 0.35, mats.flagWhite, 3.1, 8.8, 0);
  addBox(kit, flagPivot, 2.0, 4.6, 0.35, mats.flagRed, 5.1, 8.8, 0);
  grp.add(flagPivot);

  // Sandbag Bunkers around front & inner piers (faithful to reference!)
  addSmallSandbags(kit, grp, -24.5, 0, depth * 0.5 + 3.0, 4, 2, 0.08);
  addSmallSandbags(kit, grp, -11.5, 0, depth * 0.5 + 3.6, 3, 2, -0.05);
  addSmallSandbags(kit, grp, 12.5, 0, depth * 0.5 + 3.2, 3, 2, 0.06);
  addSmallSandbags(kit, grp, 25.5, 0, depth * 0.5 + 3.0, 4, 2, -0.08);

  // Draped Olive Camouflage Nets on outer-left & outer-right lower pedestal corners
  const netL = new THREE.Mesh(geos.plane1, mats.camo);
  netL.scale.set(9.5, 7.8, 1);
  netL.position.set(-28.5, 4.2, depth * 0.5 + 1.8);
  netL.rotation.set(-0.26, 0.25, 0.14);
  const netR = new THREE.Mesh(geos.plane1, mats.camo);
  netR.scale.set(9.5, 7.8, 1);
  netR.position.set(28.5, 4.2, depth * 0.5 + 1.8);
  netR.rotation.set(-0.26, -0.25, -0.14);
  grp.add(netL, netR);

  // Small Olive Crates & Wooden X-Post Barriers flanking outer corners
  addBox(kit, grp, 3.2, 3.2, 3.0, mats.crate, -21.5, 1.6, depth * 0.5 + 2.8);
  addBox(kit, grp, 3.2, 3.2, 3.0, mats.crate, 29.8, 1.6, depth * 0.5 + 2.6);
  [-32.5, 20.0].forEach((bx, idx) => {
    const p1 = addBox(kit, grp, 0.7, 5.4, 0.7, mats.wood, bx, 2.2, depth * 0.5 + 2.8);
    p1.rotation.z = 0.55;
    const p2 = addBox(kit, grp, 0.7, 5.4, 0.7, mats.wood, bx, 2.2, depth * 0.5 + 2.8);
    p2.rotation.z = -0.55;
    if (idx === 1) {
      addBox(kit, grp, 5.2, 0.7, 0.7, mats.wood, bx + 2.0, 2.2, depth * 0.5 + 2.8);
    }
  });

  return { group: grp, flagPivot };
}

// ============================================================================
// Public Builder: Adds Faithful Eiffel Tower + Arc de Triomphe to Stage 1 Cluster
// ============================================================================

export function addStage1FranceMonuments(cluster, glowSpriteTex) {
  const kit = getMonumentKit(glowSpriteTex);

  const eiffel = buildEiffelTower(kit);
  eiffel.group.position.set(156, 0, 0);
  const dynamicNodes = new Set([eiffel.beamPivot, eiffel.beaconHalo]);
  eiffel.group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
      obj.receiveShadow = false;
    }
    if (!dynamicNodes.has(obj)) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });
  cluster.add(eiffel.group);

  const arc = buildArcDeTriomphe(kit);
  arc.group.position.set(402, 0, -12);
  arc.group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
      obj.receiveShadow = false;
    }
    if (obj !== arc.flagPivot) {
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    }
  });
  cluster.add(arc.group);

  return {
    eiffelBeamPivot: eiffel.beamPivot,
    eiffelBeaconHalo: eiffel.beaconHalo,
    arcFlagPivot: arc.flagPivot,
  };
}
