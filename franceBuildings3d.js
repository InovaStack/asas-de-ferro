import * as THREE from "three";

// ============================================================================
// Stage 1 (França · Normandia & Paris) — 9 Bespoke 2.5D WWII Buildings
// Optimized with cached procedural PBR+Bump textures, shared geometries,
// shared glossy clearcoat materials (verniz, brilhos & alto contraste),
// and zero-leak disposal flags (userData.sharedGeo / userData.sharedMat).
// ============================================================================

let _kitCache = null;

function markSharedGeo(geo) {
  geo.userData = geo.userData || {};
  geo.userData.sharedGeo = true;
  return geo;
}

function markSharedMat(mat) {
  mat.userData = mat.userData || {};
  mat.userData.sharedMat = true;
  return mat;
}

function makeCanvasTex(canvas, isColor = true, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// Shared Canvas2D Architectural Painting Helpers (High-Contrast Stylized 2.5D)
// ============================================================================

function paintNormandyWallBase(ctx, btx, w, h, opts = {}) {
  const topCol = opts.topCol || "#dfd2b4";
  const midCol = opts.midCol || "#ebe0c6";
  const botCol = opts.botCol || "#d2c1a0";
  const plinthCol = opts.plinthCol || "#aea48e";
  const plinthH = opts.plinthH ?? 34;
  const seed = opts.seed || 1;

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, topCol);
  g.addColorStop(0.14, midCol);
  g.addColorStop(0.62, "#e1d3b5");
  g.addColorStop(0.88, botCol);
  g.addColorStop(1, plinthCol);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  btx.fillStyle = "#848484";
  btx.fillRect(0, 0, w, h);

  // Subtle vertical grime & warm ochre weathering mottles for crisp contrast
  for (let i = 0; i < 34; i++) {
    const sx = (i * 193 + seed * 67) % w;
    const sy = ((i * 109 + seed * 37) % Math.max(40, h - 40)) + 12;
    const rx = 20 + (i % 5) * 16;
    const ry = 16 + (i % 4) * 14;
    ctx.fillStyle = i % 2 === 0 ? "rgba(148, 124, 88, 0.17)" : "rgba(92, 80, 62, 0.13)";
    ctx.beginPath();
    ctx.ellipse(sx, sy, rx, ry, (i % 3) * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Deep AO shadow directly under roof cornice
  const eaveAO = ctx.createLinearGradient(0, 0, 0, 26);
  eaveAO.addColorStop(0, "rgba(22, 19, 15, 0.62)");
  eaveAO.addColorStop(1, "rgba(22, 19, 15, 0)");
  ctx.fillStyle = eaveAO;
  ctx.fillRect(0, 0, w, 26);

  // Lower stone foundation plinth
  if (plinthH > 0) {
    const py = h - plinthH;
    ctx.fillStyle = plinthCol;
    ctx.fillRect(0, py, w, plinthH);
    ctx.fillStyle = "#5c5344";
    ctx.fillRect(0, py, w, 3.5);
    ctx.fillStyle = "rgba(255, 250, 236, 0.25)";
    ctx.fillRect(0, py + 3.5, w, 2);
    ctx.fillStyle = "rgba(64, 56, 46, 0.45)";
    for (let x = 0; x < w; x += 44) ctx.fillRect(x, py, 2, plinthH);
    btx.fillStyle = "#a8a8a8";
    btx.fillRect(0, py, w, plinthH);
  }
}

function drawStonePatch(ctx, btx, px, py, pw, ph, brickTone = "stone") {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(px, py + ph * 0.25);
  ctx.lineTo(px + pw * 0.24, py);
  ctx.lineTo(px + pw * 0.8, py + ph * 0.08);
  ctx.lineTo(px + pw, py + ph * 0.36);
  ctx.lineTo(px + pw * 0.9, py + ph * 0.92);
  ctx.lineTo(px + pw * 0.35, py + ph);
  ctx.lineTo(px + pw * 0.05, py + ph * 0.76);
  ctx.closePath();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(52, 44, 34, 0.72)";
  ctx.stroke();
  ctx.clip();

  ctx.fillStyle = brickTone === "red" ? "#7a4c3b" : "#8f816a";
  ctx.fillRect(px, py, pw, ph);

  const rowH = 10;
  const brickW = 22;
  const cols =
    brickTone === "red"
      ? ["#b66e52", "#9e5a42", "#c47c5d"]
      : ["#cfc0a4", "#baa98b", "#a9987b"];
  for (let r = 0; r * rowH < ph + rowH; r++) {
    const ry = py + r * rowH;
    const off = (r % 2) * (brickW * 0.5);
    for (let x = px - brickW; x < px + pw + brickW; x += brickW) {
      const idx = Math.abs(Math.floor(x) * 7 + r * 13) % cols.length;
      ctx.fillStyle = cols[idx];
      ctx.fillRect(x + off + 1.5, ry + 1.5, brickW - 3, rowH - 3);
    }
  }
  ctx.restore();
  btx.fillStyle = "#525252";
  btx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
}

function drawQuoins(ctx, btx, w, h, qW = 26, qH = 22, bottomMargin = 34) {
  for (let y = 8; y < h - bottomMargin; y += qH) {
    const wide = Math.floor(y / qH) % 2 === 0;
    const bw = wide ? qW : Math.round(qW * 0.62);
    const paint = (x) => {
      ctx.fillStyle = wide ? "#dfd3b8" : "#cec0a2";
      ctx.fillRect(x, y + 1.5, bw, qH - 3);
      ctx.strokeStyle = "#5a5041";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y + 1.5, bw, qH - 3);
      ctx.fillStyle = "rgba(255, 252, 240, 0.36)";
      ctx.fillRect(x + 2, y + 3, bw - 4, 2.5);
      btx.fillStyle = "#d8d8d8";
      btx.fillRect(x + 1, y + 2, bw - 2, qH - 4);
    };
    paint(0);
    paint(w - bw);
  }
}

function drawBeltCourse(ctx, btx, w, y, thickness = 11) {
  ctx.fillStyle = "#e3d8be";
  ctx.fillRect(0, y, w, thickness);
  ctx.fillStyle = "rgba(255, 252, 242, 0.48)";
  ctx.fillRect(0, y, w, 2.5);
  ctx.fillStyle = "rgba(38, 33, 26, 0.68)";
  ctx.fillRect(0, y + thickness, w, 4.5);
  btx.fillStyle = "#ebebeb";
  btx.fillRect(0, y, w, thickness);
}

function drawShutter(ctx, btx, sx, sy, sw, sh, isLeft, palette = "blue") {
  const pals = {
    blue: { hi: "#829cb0", mid: "#627c90", lo: "#455a6b", frame: "#2c3a45", slatHi: "#8aa5b8", slatLo: "#27343e" },
    brown: { hi: "#8a6b4d", mid: "#6e533a", lo: "#523c28", frame: "#2f2115", slatHi: "#947454", slatLo: "#332418" },
    grey: { hi: "#8f989e", mid: "#707980", lo: "#535b61", frame: "#33393d", slatHi: "#9ba4aa", slatLo: "#373d42" },
  };
  const p = pals[palette] || pals.blue;

  // Deep drop shadow for strong 2.5D pop
  ctx.fillStyle = "rgba(24, 20, 16, 0.48)";
  ctx.fillRect(sx + (isLeft ? 3 : 4), sy + 4, sw, sh);

  const sg = ctx.createLinearGradient(sx, sy, sx + sw, sy);
  sg.addColorStop(0, p.hi);
  sg.addColorStop(0.55, p.mid);
  sg.addColorStop(1, p.lo);
  ctx.fillStyle = sg;
  ctx.fillRect(sx, sy, sw, sh);

  ctx.strokeStyle = p.frame;
  ctx.lineWidth = 2;
  ctx.strokeRect(sx + 1, sy + 1, sw - 2, sh - 2);

  const pad = Math.max(3, sw * 0.16);
  ctx.fillStyle = p.lo;
  ctx.fillRect(sx + pad, sy + pad, sw - pad * 2, sh - pad * 2);

  const step = Math.max(6, Math.round(sh / 14));
  for (let y = sy + pad + 3; y < sy + sh - pad - 2; y += step) {
    ctx.fillStyle = p.slatHi;
    ctx.fillRect(sx + pad + 1, y, sw - pad * 2 - 2, Math.max(2, step * 0.42));
    ctx.fillStyle = p.slatLo;
    ctx.fillRect(sx + pad + 1, y + step * 0.44, sw - pad * 2 - 2, Math.max(1.5, step * 0.28));
  }

  // Mid rail + iron hinges
  ctx.fillStyle = p.mid;
  ctx.fillRect(sx + 2, sy + sh * 0.5 - 2.5, sw - 4, 5);
  const hx = isLeft ? sx + 1 : sx + sw - 7;
  ctx.fillStyle = "#202428";
  ctx.fillRect(hx, sy + sh * 0.18, 6, 3.5);
  ctx.fillRect(hx, sy + sh * 0.78, 6, 3.5);

  btx.fillStyle = "#dcdcdc";
  btx.fillRect(sx, sy, sw, sh);
}

function drawFrenchWindow(ctx, btx, cx, topY, winW, winH, opts = {}) {
  const wx = cx - winW * 0.5;
  const shutter = opts.shutter || null; // "blue" | "brown" | "grey" | null
  const arched = Boolean(opts.arched);
  const brickArch = Boolean(opts.brickArch);
  const pediment = Boolean(opts.pediment);
  const balconette = Boolean(opts.balconette);
  const boarded = Boolean(opts.boarded);
  const sandbags = Boolean(opts.sandbags);
  const warmLit = Boolean(opts.warmLit);

  // Classical triangular stone pediment above window (Town Hall / Haussmann)
  if (pediment) {
    ctx.fillStyle = "#dfd4bc";
    ctx.beginPath();
    ctx.moveTo(wx - 7, topY - 4);
    ctx.lineTo(cx, topY - 17);
    ctx.lineTo(wx + winW + 7, topY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#5a5042";
    ctx.lineWidth = 2;
    ctx.stroke();
    btx.fillStyle = "#ececec";
    btx.fillRect(wx - 6, topY - 14, winW + 12, 11);
  }

  // Stone or red-brick arched surround
  if (brickArch) {
    ctx.fillStyle = "#a65c42";
    ctx.beginPath();
    ctx.arc(cx, topY + winW * 0.34, winW * 0.62, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = "#523226";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.fillStyle = "#d5c9af";
    ctx.fillRect(wx - 4, topY - 4, winW + 8, winH + 8);
    ctx.strokeStyle = "#5e5344";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(wx - 4, topY - 4, winW + 8, winH + 8);
  }

  // Window opening path (arched or rectangular)
  ctx.save();
  ctx.beginPath();
  if (arched) {
    const r = winW * 0.5;
    ctx.moveTo(wx, topY + winH);
    ctx.lineTo(wx, topY + r);
    ctx.arc(cx, topY + r, r, Math.PI, 0);
    ctx.lineTo(wx + winW, topY + winH);
    ctx.closePath();
  } else {
    ctx.rect(wx, topY, winW, winH);
  }
  ctx.clip();

  // High-contrast glossy dark glazing (or warm amber interior accent)
  const gg = ctx.createLinearGradient(wx, topY, wx, topY + winH);
  if (warmLit) {
    gg.addColorStop(0, "#5e4a2b");
    gg.addColorStop(0.5, "#d8a855");
    gg.addColorStop(1, "#70532c");
  } else {
    gg.addColorStop(0, "#1c242b");
    gg.addColorStop(0.45, "#384654");
    gg.addColorStop(1, "#14191e");
  }
  ctx.fillStyle = gg;
  ctx.fillRect(wx, topY, winW, winH);

  // Crisp glossy sky reflection streak on glass
  ctx.fillStyle = warmLit ? "rgba(255, 245, 210, 0.34)" : "rgba(176, 206, 232, 0.3)";
  ctx.beginPath();
  ctx.moveTo(wx + 2, topY + winH * 0.38);
  ctx.lineTo(wx + winW * 0.68, topY + 2);
  ctx.lineTo(wx + winW - 2, topY + 2);
  ctx.lineTo(wx + winW * 0.24, topY + winH * 0.66);
  ctx.closePath();
  ctx.fill();

  // Crisp wooden/iron muntins
  ctx.strokeStyle = "#4d453a";
  ctx.lineWidth = Math.max(2, winW * 0.055);
  ctx.strokeRect(wx + 1.5, topY + 1.5, winW - 3, winH - 3);
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx, topY + winH);
  ctx.moveTo(wx, topY + winH * 0.34);
  ctx.lineTo(wx + winW, topY + winH * 0.34);
  ctx.moveTo(wx, topY + winH * 0.67);
  ctx.lineTo(wx + winW, topY + winH * 0.67);
  ctx.stroke();

  if (sandbags) {
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      const by = topY + winH - 8 - r * Math.max(9, winH * 0.12);
      const cols = r % 2 === 0 ? 2 : 3;
      for (let c = 0; c < cols; c++) {
        const bw = (winW - 4) / cols;
        const bx = wx + 2 + c * bw + bw * 0.5;
        ctx.fillStyle = r % 2 === 0 ? "#c8b286" : "#b39b6e";
        ctx.beginPath();
        ctx.ellipse(bx, by, bw * 0.54, Math.max(5.5, winH * 0.075), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#54452e";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  }

  if (boarded) {
    const plank = (x1, y1, x2, y2) => {
      ctx.strokeStyle = "#362517";
      ctx.lineWidth = Math.max(8, winH * 0.13);
      ctx.beginPath();
      ctx.moveTo(x1, y1 + 2);
      ctx.lineTo(x2, y2 + 2);
      ctx.stroke();
      ctx.strokeStyle = "#8e6a44";
      ctx.lineWidth = Math.max(6, winH * 0.1);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.strokeStyle = "#b08a5e";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1 - 1.5);
      ctx.lineTo(x2, y2 - 1.5);
      ctx.stroke();
    };
    if (sandbags) {
      plank(wx - 2, topY + winH * 0.58, wx + winW + 2, topY + winH * 0.42);
      plank(wx - 2, topY + winH * 0.46, wx + winW + 2, topY + winH * 0.62);
    } else {
      plank(wx - 2, topY + winH * 0.28, wx + winW + 2, topY + winH * 0.36);
      plank(wx - 2, topY + winH * 0.56, wx + winW + 2, topY + winH * 0.48);
      plank(wx - 2, topY + winH * 0.78, wx + winW + 2, topY + winH * 0.84);
    }
  }

  ctx.restore();

  // Wrought-iron French balconette railing on bottom third of window
  if (balconette) {
    const ry = topY + winH * 0.7;
    const rh = winH * 0.3;
    ctx.strokeStyle = "#1f2326";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(wx - 2, ry, winW + 4, rh);
    for (let bx = wx + 4; bx < wx + winW; bx += 7) {
      ctx.beginPath();
      ctx.moveTo(bx, ry);
      ctx.lineTo(bx, ry + rh);
      ctx.stroke();
    }
  }

  // Crisp stone window sill
  ctx.fillStyle = "#dfd4bc";
  ctx.fillRect(wx - 5, topY + winH, winW + 10, 6);
  ctx.fillStyle = "#52483b";
  ctx.fillRect(wx - 5, topY + winH + 6, winW + 10, 3);

  btx.fillStyle = "#2c2c2c";
  btx.fillRect(wx, topY, winW, winH);

  // Paired shutters
  if (shutter) {
    const shW = winW * 0.52;
    drawShutter(ctx, btx, wx - shW - 2, topY - 1, shW, winH + 2, true, shutter);
    drawShutter(ctx, btx, wx + winW + 2, topY - 1, shW, winH + 2, false, shutter);
  }
}

function drawWoodenDoor(ctx, btx, cx, topY, dw, dh, arched = false) {
  const dx = cx - dw * 0.5;
  ctx.fillStyle = "#d5c9af";
  ctx.fillRect(dx - 6, topY - 6, dw + 12, dh + 6);
  ctx.strokeStyle = "#574d3e";
  ctx.lineWidth = 2;
  ctx.strokeRect(dx - 6, topY - 6, dw + 12, dh + 6);

  ctx.save();
  ctx.beginPath();
  if (arched) {
    const r = dw * 0.5;
    ctx.moveTo(dx, topY + dh);
    ctx.lineTo(dx, topY + r * 0.72);
    ctx.ellipse(cx, topY + r * 0.72, r, r * 0.72, 0, Math.PI, 0);
    ctx.lineTo(dx + dw, topY + dh);
    ctx.closePath();
  } else {
    ctx.rect(dx, topY, dw, dh);
  }
  ctx.clip();

  ctx.fillStyle = "#3a2b1e";
  ctx.fillRect(dx, topY, dw, dh);

  // Glazed transom bar
  const tH = Math.round(dh * 0.16);
  ctx.fillStyle = "#20272d";
  ctx.fillRect(dx + 5, topY + 5, dw - 10, tH);
  ctx.fillStyle = "#5e4a36";
  ctx.fillRect(dx + dw * 0.36, topY + 5, 3, tH);
  ctx.fillRect(dx + dw * 0.64, topY + 5, 3, tH);

  // Double oak leaves
  const ly = topY + tH + 8;
  const lh = dh - tH - 10;
  const lw = (dw - 14) * 0.5;
  for (let s = 0; s < 2; s++) {
    const lx = dx + 5 + s * (lw + 4);
    const dg = ctx.createLinearGradient(lx, ly, lx + lw, ly);
    dg.addColorStop(0, "#8c6846");
    dg.addColorStop(0.5, "#785739");
    dg.addColorStop(1, "#593e27");
    ctx.fillStyle = dg;
    ctx.fillRect(lx, ly, lw, lh);
    ctx.strokeStyle = "#332316";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(lx, ly, lw, lh);

    ctx.fillStyle = "#2a2722";
    ctx.fillRect(lx + 4, ly + 8, lw - 8, lh * 0.3);
    ctx.fillStyle = "#61442c";
    ctx.fillRect(lx + 4, ly + lh * 0.44, lw - 8, lh * 0.48);
    ctx.strokeStyle = "#3b2819";
    ctx.strokeRect(lx + 4, ly + lh * 0.44, lw - 8, lh * 0.48);

    // Brass handle
    ctx.fillStyle = "#e0be6a";
    ctx.fillRect(s === 0 ? lx + lw - 6 : lx + 2, ly + lh * 0.46, 3.5, 9);
  }
  ctx.restore();

  btx.fillStyle = "#363636";
  btx.fillRect(dx, topY, dw, dh);
}

// ============================================================================
// Shared Roof & Camo Texture Generators
// ============================================================================

function createSlateRoofTextures() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const btx = b.getContext("2d");

  ctx.fillStyle = "#4d5b68";
  ctx.fillRect(0, 0, 512, 512);
  btx.fillStyle = "#767676";
  btx.fillRect(0, 0, 512, 512);

  const th = 22;
  const tw = 26;
  const pal = ["#5a6b7a", "#4b5a68", "#697b8c", "#42505d", "#5f7080"];
  for (let row = 0; row * th < 512 + th; row++) {
    const y = row * th;
    const off = (row % 2) * (tw * 0.5);
    for (let col = -1; col * tw < 512 + tw; col++) {
      const x = col * tw + off;
      ctx.fillStyle = pal[Math.abs(row * 31 + col * 17) % pal.length];
      ctx.fillRect(x + 1, y + 1, tw - 2, th - 2);
      ctx.fillStyle = "rgba(220, 236, 250, 0.18)";
      ctx.fillRect(x + 1, y + 1, tw - 2, 2.6);
      ctx.fillStyle = "rgba(16, 22, 28, 0.52)";
      ctx.fillRect(x, y + th - 3, tw, 3);
      ctx.fillRect(x, y, 1.8, th);

      btx.fillStyle = "#d2d2d2";
      btx.fillRect(x + 1, y + 2, tw - 2, th - 5);
      btx.fillStyle = "#222222";
      btx.fillRect(x, y + th - 3, tw, 3);
    }
  }

  // Subtle warm rust/moss weathering patches
  [
    [120, 128, 38, 20, -0.2],
    [352, 290, 42, 20, 0.18],
    [210, 400, 32, 16, -0.1],
  ].forEach(([wx, wy, rx, ry, rot]) => {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(rot);
    ctx.fillStyle = "rgba(122, 90, 62, 0.42)";
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  return { map: makeCanvasTex(c, true), bump: makeCanvasTex(b, false) };
}

function createZincSeamRoofTextures() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 256;
  b.height = 256;
  const btx = b.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#8f9aa3");
  g.addColorStop(0.5, "#78838c");
  g.addColorStop(1, "#626c75");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  btx.fillStyle = "#787878";
  btx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 28) {
    ctx.fillStyle = "rgba(235, 245, 255, 0.24)";
    ctx.fillRect(x, 0, 3, 256);
    ctx.fillStyle = "rgba(26, 32, 38, 0.52)";
    ctx.fillRect(x + 3, 0, 3, 256);
    btx.fillStyle = "#ececec";
    btx.fillRect(x, 0, 4, 256);
  }
  return { map: makeCanvasTex(c, true), bump: makeCanvasTex(b, false) };
}

function createMixedTerracottaZincRoofTextures() {
  // Prédio 4 signature roof: terracotta clay tiles at both ends, weathered zinc sheets patched across middle!
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 256;
  const btx = b.getContext("2d");

  // Full terracotta clay tile base first
  const th = 14;
  const tw = 16;
  const tPal = ["#c26a44", "#b05b38", "#cb754e", "#9d4e30"];
  btx.fillStyle = "#707070";
  btx.fillRect(0, 0, 512, 256);
  for (let r = 0; r * th < 256 + th; r++) {
    for (let col = 0; col * tw < 512 + tw; col++) {
      const x = col * tw;
      const y = r * th;
      ctx.fillStyle = tPal[(r * 13 + col * 7) % tPal.length];
      ctx.fillRect(x + 1, y + 1, tw - 2, th - 2);
      ctx.fillStyle = "rgba(255, 212, 175, 0.2)";
      ctx.fillRect(x + 1, y + 1, tw - 2, 2);
      ctx.fillStyle = "rgba(42, 18, 10, 0.45)";
      ctx.fillRect(x, y + th - 2.5, tw, 2.5);
      btx.fillStyle = "#d4d4d4";
      btx.fillRect(x + 1, y + 1, tw - 3, th - 3);
    }
  }

  // Patched corrugated grey-zinc center zone with jagged ragged terracotta edge (exact to reference!)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(118, 0);
  ctx.lineTo(356, 0);
  ctx.lineTo(334, 68);
  ctx.lineTo(318, 128);
  ctx.lineTo(344, 186);
  ctx.lineTo(322, 256);
  ctx.lineTo(96, 256);
  ctx.lineTo(132, 175);
  ctx.lineTo(106, 98);
  ctx.closePath();
  ctx.clip();

  const zg = ctx.createLinearGradient(0, 0, 0, 256);
  zg.addColorStop(0, "#979fa6");
  zg.addColorStop(0.5, "#808890");
  zg.addColorStop(1, "#6b737a");
  ctx.fillStyle = zg;
  ctx.fillRect(90, 0, 280, 256);

  for (let x = 96; x < 360; x += 22) {
    ctx.fillStyle = "rgba(235, 245, 255, 0.24)";
    ctx.fillRect(x, 0, 2.5, 256);
    ctx.fillStyle = "rgba(24, 28, 32, 0.48)";
    ctx.fillRect(x + 2.5, 0, 3, 256);
    btx.fillStyle = "#e6e6e6";
    btx.fillRect(x, 0, 3, 256);
  }
  // Rust stains on zinc sheets
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = "rgba(138, 84, 52, 0.36)";
    ctx.fillRect(118 + i * 22, (i * 53) % 180, 18, 48);
  }
  ctx.restore();

  return { map: makeCanvasTex(c, true), bump: makeCanvasTex(b, false) };
}

function createRustedCorrugatedRoofTextures() {
  // Prédio 6 signature roof: rusted corrugated galvanized iron sheets + 2 dark exposed rafter patches
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 256;
  const btx = b.getContext("2d");

  ctx.fillStyle = "#8a8f90";
  ctx.fillRect(0, 0, 512, 256);
  btx.fillStyle = "#808080";
  btx.fillRect(0, 0, 512, 256);

  for (let x = 0; x < 512; x += 10) {
    const g = ctx.createLinearGradient(x, 0, x + 10, 0);
    g.addColorStop(0, "#5e6366");
    g.addColorStop(0.4, "#9ea4a6");
    g.addColorStop(1, "#555a5c");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 10, 256);

    btx.fillStyle = "#e2e2e2";
    btx.fillRect(x + 2, 0, 4, 256);
    btx.fillStyle = "#343434";
    btx.fillRect(x + 7, 0, 3, 256);
  }

  // Horizontal overlapping iron sheet seams
  for (let y = 64; y < 256; y += 64) {
    ctx.fillStyle = "rgba(28, 22, 18, 0.56)";
    ctx.fillRect(0, y, 512, 3.5);
  }

  // Rich rusty brown-orange vertical corrosion bands (faithful to Prédio 6 reference!)
  const rustStrips = [
    [26, 0, 54, 256],
    [136, 18, 48, 220],
    [248, 0, 62, 256],
    [354, 30, 52, 210],
    [448, 0, 48, 256],
  ];
  for (const [rx, ry, rw, rh] of rustStrips) {
    const rg = ctx.createLinearGradient(rx, ry, rx + rw, ry);
    rg.addColorStop(0, "rgba(136, 76, 48, 0)");
    rg.addColorStop(0.45, "rgba(148, 78, 46, 0.62)");
    rg.addColorStop(0.7, "rgba(116, 62, 38, 0.52)");
    rg.addColorStop(1, "rgba(136, 76, 48, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(rx, ry, rw, rh);
  }

  // 2 Small dark exposed wooden rafter patches where metal sheets peeled off
  [
    [194, 48, 34, 26],
    [282, 154, 38, 28],
  ].forEach(([dx, dy, dw, dh]) => {
    ctx.fillStyle = "#2b211a";
    ctx.fillRect(dx, dy, dw, dh);
    ctx.fillStyle = "#6c523c";
    for (let k = 4; k < dh; k += 7) ctx.fillRect(dx + 2, dy + k, dw - 4, 2.5);
  });

  return { map: makeCanvasTex(c, true), bump: makeCanvasTex(b, false) };
}

function createCamoNetTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(18, 32);
  ctx.quadraticCurveTo(128, 10, 236, 36);
  ctx.quadraticCurveTo(248, 130, 224, 226);
  ctx.quadraticCurveTo(128, 248, 28, 220);
  ctx.quadraticCurveTo(8, 128, 18, 32);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = "rgba(86, 89, 52, 0.78)";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "#2d301a";
  ctx.lineWidth = 2.8;
  for (let i = -256; i < 512; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.moveTo(i + 256, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }
  for (let k = 0; k < 48; k++) {
    const kx = ((k * 67 + 19) % 230) + 12;
    const ky = ((k * 43 + 27) % 230) + 12;
    ctx.fillStyle = k % 2 === 0 ? "rgba(150, 146, 94, 0.78)" : "rgba(56, 60, 34, 0.74)";
    ctx.fillRect(kx, ky, 13, 5.5);
  }
  ctx.restore();
  return makeCanvasTex(c, true);
}

// ============================================================================
// Per-Building Bespoke Procedural Textures (Prédios 1 through 9)
// ============================================================================

function makePredio1Textures() {
  // PRÉDIO 1: ÉPICERIE / QUINCAILLERIE + HQ / PRÉDIO 1 + Normandy Colombage Side
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 384;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 384;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 384, { seed: 1, plinthH: 28 });
  drawStonePatch(fctx, fbtx, 20, 54, 48, 94);
  drawStonePatch(fctx, fbtx, 18, 218, 44, 114);
  drawStonePatch(fctx, fbtx, 306, 96, 52, 74);
  drawStonePatch(fctx, fbtx, 438, 86, 42, 66);
  drawStonePatch(fctx, fbtx, 580, 148, 48, 36);
  drawStonePatch(fctx, fbtx, 672, 46, 54, 82);
  drawQuoins(fctx, fbtx, 768, 384, 26, 20, 28);
  drawBeltCourse(fctx, fbtx, 768, 176, 10);

  // 5 upper shuttered windows
  [111, 246, 394, 538, 664].forEach((ux, i) => {
    drawFrenchWindow(fctx, fbtx, ux, 34, 49, 99, { shutter: "blue", warmLit: i === 2 });
  });

  // Blue enameled French street sign plaque
  fctx.fillStyle = "#263f5e";
  fctx.fillRect(31, 200, 42, 21);
  fctx.strokeStyle = "#f2eee2";
  fctx.lineWidth = 1.8;
  fctx.strokeRect(33.5, 202.5, 37, 16);
  fctx.fillStyle = "#f5f2e8";
  fctx.font = "bold 7px 'Segoe UI', sans-serif";
  fctx.textAlign = "center";
  fctx.fillText("RUE", 52, 210);
  fctx.fillText("DE LA GARE", 52, 217);

  // "ÉPICERIE / QUINCAILLERIE" + "HQ / PRÉDIO 1"
  fctx.font = "800 21px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.textAlign = "left";
  fctx.textBaseline = "middle";
  fctx.fillStyle = "rgba(44, 42, 38, 0.92)";
  fctx.fillText("ÉPICERIE / QUINCAILLERIE", 84, 206);

  fctx.textAlign = "center";
  fctx.font = "800 17px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("HQ /", 468, 268);
  fctx.font = "800 13px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("PRÉDIO 1", 468, 287);

  // Utility wire & electrical box
  fctx.strokeStyle = "#24221e";
  fctx.lineWidth = 2.6;
  fctx.beginPath();
  fctx.moveTo(351, 264);
  fctx.lineTo(351, 204);
  fctx.quadraticCurveTo(351, 195, 362, 195);
  fctx.quadraticCurveTo(420, 202, 474, 195);
  fctx.quadraticCurveTo(540, 206, 603, 196);
  fctx.quadraticCurveTo(682, 208, 768, 196);
  fctx.stroke();
  fctx.fillStyle = "#423f38";
  fctx.fillRect(343, 258, 14, 20);

  // 4 fortified ground windows + center oak door
  [111, 246, 555, 673].forEach((lx) => {
    drawFrenchWindow(fctx, fbtx, lx, 236, 49, 96, { shutter: "blue", sandbags: true, boarded: true });
  });
  drawWoodenDoor(fctx, fbtx, 399, 231, 64, 147, false);

  // Side wall: Normandy half-timbered colombage
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 384;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 384;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 384, { seed: 2, plinthH: 28 });
  drawStonePatch(sctx, sbtx, 14, 220, 52, 98);
  drawQuoins(sctx, sbtx, 384, 384, 22, 20, 28);
  drawBeltCourse(sctx, sbtx, 384, 176, 10);

  const timber = (x1, y1, x2, y2, lw = 11) => {
    sctx.strokeStyle = "#2b2016";
    sctx.lineWidth = lw + 2.5;
    sctx.beginPath();
    sctx.moveTo(x1, y1);
    sctx.lineTo(x2, y2);
    sctx.stroke();
    sctx.strokeStyle = "#5c4834";
    sctx.lineWidth = lw;
    sctx.stroke();
    sbtx.strokeStyle = "#e6e6e6";
    sbtx.lineWidth = lw;
    sbtx.beginPath();
    sbtx.moveTo(x1, y1);
    sbtx.lineTo(x2, y2);
    sbtx.stroke();
  };
  timber(18, 16, 366, 16, 10);
  timber(18, 134, 366, 134, 9);
  timber(18, 170, 366, 170, 10);
  timber(30, 16, 30, 170, 10);
  timber(192, 16, 192, 170, 10);
  timber(354, 16, 354, 170, 10);
  timber(30, 134, 70, 16, 8);
  timber(354, 134, 314, 16, 8);
  [111, 273].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 34, 46, 94, { shutter: "blue" });
    drawFrenchWindow(sctx, sbtx, sx, 236, 46, 94, { shutter: "blue" });
  });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio2Textures() {
  // PRÉDIO 2: BOULANGERIE/PATISSERIE (red) + HOTEL DE LA POSTE (blue) + PRÉDIO 2 / POSTE DE COMMANDEMENT
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 512;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 512;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 512, { seed: 21, plinthH: 24 });
  drawStonePatch(fctx, fbtx, 210, 62, 54, 86);
  drawStonePatch(fctx, fbtx, 580, 185, 62, 74);
  drawQuoins(fctx, fbtx, 768, 512, 24, 22, 24);
  // Vertical stone dividing pier between left boulangerie wing & main building
  fctx.fillStyle = "#cfc2a6";
  fctx.fillRect(216, 0, 16, 512);
  fctx.strokeStyle = "#5c5243";
  fctx.lineWidth = 2;
  fctx.strokeRect(216, 0, 16, 512);

  drawBeltCourse(fctx, fbtx, 768, 174, 10);
  drawBeltCourse(fctx, fbtx, 768, 336, 10);

  // 3rd Floor (top) windows with slate-blue shutters
  [68, 162, 294, 412, 536, 678].forEach((ux, i) => {
    drawFrenchWindow(fctx, fbtx, ux, 32, 46, 108, { shutter: "blue", balconette: true, warmLit: i === 3 });
  });

  // 2nd Floor windows + central "PRÉDIO 2 / POSTE DE COMMANDEMENT" banner space
  [68, 162, 294, 536, 678].forEach((ux) => {
    drawFrenchWindow(fctx, fbtx, ux, 198, 46, 108, { shutter: "blue", balconette: true });
  });
  fctx.save();
  fctx.textAlign = "center";
  fctx.textBaseline = "middle";
  fctx.fillStyle = "rgba(42, 40, 36, 0.94)";
  fctx.font = "900 32px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("PRÉDIO 2", 412, 232);
  fctx.font = "800 13.5px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("POSTE DE COMMANDEMENT", 412, 266);
  fctx.restore();

  // Ground Floor LEFT: Terracotta-Red "BOULANGERIE / PATISSERIE" wooden shopfront
  const bX = 24, bY = 352, bW = 186, bH = 152;
  fctx.fillStyle = "#9c4b3d";
  fctx.fillRect(bX, bY, bW, bH);
  fctx.strokeStyle = "#4d231b";
  fctx.lineWidth = 3;
  fctx.strokeRect(bX, bY, bW, bH);
  fctx.fillStyle = "#7a3529";
  fctx.fillRect(bX + 6, bY + 6, bW - 12, 24);
  fctx.fillStyle = "#f2e5c6";
  fctx.font = "800 11.5px 'Trebuchet MS', sans-serif";
  fctx.textAlign = "center";
  fctx.fillText("BOULANGERIE / PATISSERIE", bX + bW * 0.5, bY + 21);
  // Display windows & center glass door
  fctx.fillStyle = "#262c30";
  fctx.fillRect(bX + 12, bY + 38, 52, 86);
  fctx.fillRect(bX + 122, bY + 38, 52, 86);
  fctx.fillStyle = "#8a7052";
  fctx.fillRect(bX + 16, bY + 98, 44, 22);
  fctx.fillRect(bX + 126, bY + 98, 44, 22);
  drawWoodenDoor(fctx, fbtx, bX + bW * 0.5, bY + 38, 44, 112, false);

  // Ground Floor CENTER-LEFT: Dusty Slate-Blue "HOTEL DE LA POSTE" shopfront
  const hX = 238, hY = 352, hW = 128, hH = 152;
  fctx.fillStyle = "#536c82";
  fctx.fillRect(hX, hY, hW, hH);
  fctx.strokeStyle = "#2b3a47";
  fctx.lineWidth = 3;
  fctx.strokeRect(hX, hY, hW, hH);
  fctx.fillStyle = "#3e5366";
  fctx.fillRect(hX + 6, hY + 6, hW - 12, 22);
  fctx.fillStyle = "#f0eadc";
  fctx.font = "800 11px 'Trebuchet MS', sans-serif";
  fctx.textAlign = "center";
  fctx.fillText("HOTEL DE LA POSTE", hX + hW * 0.5, hY + 19);
  fctx.fillStyle = "#1c2228";
  fctx.fillRect(hX + 12, hY + 36, hW - 24, 86);
  // Subtle jagged dark broken glass silhouette
  fctx.fillStyle = "rgba(155, 185, 210, 0.28)";
  fctx.beginPath();
  fctx.moveTo(hX + 12, hY + 36);
  fctx.lineTo(hX + 76, hY + 36);
  fctx.lineTo(hX + 42, hY + 84);
  fctx.lineTo(hX + 12, hY + 68);
  fctx.closePath();
  fctx.fill();

  // Center arched entrance door + boarded ground window + corner arched window
  drawWoodenDoor(fctx, fbtx, 424, 366, 56, 138, true);
  drawFrenchWindow(fctx, fbtx, 536, 376, 68, 92, { boarded: true });
  drawFrenchWindow(fctx, fbtx, 678, 378, 48, 94, { arched: true });

  // Side wall (3-story shuttered Parisian corner)
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 512;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 512;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 512, { seed: 22, plinthH: 24 });
  drawQuoins(sctx, sbtx, 384, 512, 22, 22, 24);
  drawBeltCourse(sctx, sbtx, 384, 174, 10);
  drawBeltCourse(sctx, sbtx, 384, 336, 10);
  [96, 192, 288].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 32, 42, 106, { shutter: "blue" });
    drawFrenchWindow(sctx, sbtx, sx, 198, 42, 106, { shutter: "blue" });
  });
  drawFrenchWindow(sctx, sbtx, 96, 374, 46, 92, { boarded: true });
  drawWoodenDoor(sctx, sbtx, 192, 366, 48, 138, true);
  drawFrenchWindow(sctx, sbtx, 288, 374, 46, 92, { boarded: true });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio3Textures() {
  // PRÉDIO 3: 5-Story Parisian Haussmann (3 bays, blue & brown shutters, red plaque, side "PRÉDIO 3")
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 512;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 512;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 512, { seed: 31, plinthH: 22 });
  drawQuoins(fctx, fbtx, 768, 512, 20, 18, 22);

  // 2 vertical Haussmann bay divider pilasters separating the 3 wings
  [234, 528].forEach((px) => {
    fctx.fillStyle = "#d9ccb0";
    fctx.fillRect(px, 0, 14, 512);
    fctx.strokeStyle = "#5c5243";
    fctx.lineWidth = 1.8;
    fctx.strokeRect(px, 0, 14, 512);
  });

  // 4 horizontal floor moldings
  [124, 248, 372].forEach((by) => drawBeltCourse(fctx, fbtx, 768, by, 8));

  const bayXs = [78, 168, 300, 384, 468, 596, 668, 728];
  const floorYs = [20, 144, 268];
  floorYs.forEach((fy, fIdx) => {
    bayXs.forEach((bx, i) => {
      let sh = null;
      if (i <= 1) sh = fIdx < 2 ? "blue" : null;
      else if (i <= 4) sh = fIdx === 0 ? "blue" : fIdx === 1 ? "brown" : i === 3 ? null : "brown";
      drawFrenchWindow(fctx, fbtx, bx, fy, 36, 86, {
        shutter: sh,
        balconette: true,
        pediment: fIdx === 2 && i === 3,
        warmLit: (fIdx === 0 && i === 3) || (fIdx === 1 && i === 6),
      });
    });
  });

  // Ground floor: brown shutters left/right, center arched door + 2 boarded windows + red plaque
  drawFrenchWindow(fctx, fbtx, 78, 396, 38, 86, { shutter: "brown", boarded: true });
  drawFrenchWindow(fctx, fbtx, 168, 396, 38, 86, { shutter: "brown", boarded: true });
  drawFrenchWindow(fctx, fbtx, 300, 400, 42, 82, { arched: true, boarded: true });
  drawWoodenDoor(fctx, fbtx, 384, 392, 50, 114, true);
  drawFrenchWindow(fctx, fbtx, 468, 400, 42, 82, { arched: true, boarded: true });
  drawFrenchWindow(fctx, fbtx, 596, 396, 38, 86, { boarded: true });
  drawFrenchWindow(fctx, fbtx, 668, 396, 38, 86, { boarded: true });
  drawFrenchWindow(fctx, fbtx, 728, 396, 34, 86, { boarded: true });

  // Distinctive small burgundy-red wall plaque on right ground floor
  fctx.fillStyle = "#8c4242";
  fctx.fillRect(614, 412, 34, 24);
  fctx.strokeStyle = "#e6d8c4";
  fctx.lineWidth = 1.5;
  fctx.strokeRect(616, 414, 30, 20);

  // Side Wall with bold "PRÉDIO 3" stencil!
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 512;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 512;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 512, { seed: 32, plinthH: 22 });
  drawStonePatch(sctx, sbtx, 160, 280, 96, 110);
  drawQuoins(sctx, sbtx, 384, 512, 20, 18, 22);
  [124, 248, 372].forEach((by) => drawBeltCourse(sctx, sbtx, 384, by, 8));

  drawFrenchWindow(sctx, sbtx, 84, 22, 42, 86, { balconette: true });
  drawFrenchWindow(sctx, sbtx, 294, 22, 42, 86, { balconette: true });
  drawFrenchWindow(sctx, sbtx, 84, 146, 42, 86, { balconette: true });
  drawFrenchWindow(sctx, sbtx, 84, 270, 42, 86, { balconette: true });
  drawFrenchWindow(sctx, sbtx, 84, 396, 44, 84, { boarded: true });
  drawFrenchWindow(sctx, sbtx, 294, 396, 44, 84, { boarded: true });

  sctx.fillStyle = "rgba(42, 40, 36, 0.92)";
  sctx.font = "900 44px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.textAlign = "center";
  sctx.fillText("PRÉDIO 3", 236, 214);

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio4Textures() {
  // PRÉDIO 4: DEPOT DE MARCHANDISES — Brick arches, 2 open freight bays w/ sliding wooden doors, "PRÉDIO 4" chevron badge
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 320;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 320;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 320, { seed: 41, plinthH: 20 });
  drawStonePatch(fctx, fbtx, 16, 126, 78, 128, "red");
  drawStonePatch(fctx, fbtx, 344, 148, 72, 118, "red");
  drawStonePatch(fctx, fbtx, 646, 152, 88, 126, "red");
  drawQuoins(fctx, fbtx, 768, 320, 24, 20, 20);

  // 6 upper arched industrial windows with red-brick lintel arches
  [72, 186, 300, 414, 528, 642].forEach((ux) => {
    drawFrenchWindow(fctx, fbtx, ux, 36, 40, 62, { arched: true, brickArch: true });
  });

  // Sagging dark utility cable across upper facade
  fctx.strokeStyle = "#262320";
  fctx.lineWidth = 2.4;
  fctx.beginPath();
  fctx.moveTo(0, 48);
  fctx.quadraticCurveTo(150, 82, 300, 56);
  fctx.quadraticCurveTo(460, 88, 640, 58);
  fctx.lineTo(768, 48);
  fctx.stroke();

  // "DEPOT DE MARCHANDISES" stenciled across center
  fctx.font = "800 22px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.textAlign = "center";
  fctx.textBaseline = "middle";
  fctx.fillStyle = "rgba(44, 41, 36, 0.9)";
  fctx.fillText("DEPOT DE MARCHANDISES", 364, 146);

  // 2 Large Arched Freight Bays with dark interior cargo + open sliding wooden barn doors
  const drawFreightBay = (cx) => {
    const bw = 124;
    const bh = 132;
    const bx = cx - bw * 0.5;
    const by = 320 - bh;

    // Red-brick segmental arch crowning the bay
    fctx.fillStyle = "#a85c40";
    fctx.beginPath();
    fctx.ellipse(cx, by + 26, bw * 0.58, 34, 0, Math.PI, 0);
    fctx.fill();
    fctx.strokeStyle = "#4d2c1e";
    fctx.lineWidth = 2;
    fctx.stroke();

    // Deep dark warehouse cargo interior
    fctx.fillStyle = "#1d1a16";
    fctx.fillRect(bx, by + 16, bw, bh - 16);
    // Stacked cargo crates inside shadow
    fctx.fillStyle = "#52412c";
    fctx.fillRect(bx + 12, by + 76, 36, 48);
    fctx.fillStyle = "#69553a";
    fctx.fillRect(bx + 20, by + 48, 28, 28);
    fctx.fillStyle = "#8a7858";
    fctx.fillRect(bx + 76, by + 88, 34, 36);

    // Overhead iron sliding track rail
    fctx.fillStyle = "#26282b";
    fctx.fillRect(bx - 56, by + 14, bw + 112, 6);

    // Twin open sliding wooden barn doors flanking the opening
    const drawBarnLeaf = (lx) => {
      fctx.fillStyle = "#7a5b3e";
      fctx.fillRect(lx, by + 20, 48, bh - 22);
      fctx.strokeStyle = "#3b2a1b";
      fctx.lineWidth = 2.4;
      fctx.strokeRect(lx, by + 20, 48, bh - 22);
      fctx.beginPath();
      fctx.moveTo(lx + 4, by + 24);
      fctx.lineTo(lx + 44, by + bh - 6);
      fctx.moveTo(lx + 4, by + bh * 0.55);
      fctx.lineTo(lx + 44, by + bh * 0.55);
      fctx.stroke();
      fbtx.fillStyle = "#dcdcdc";
      fbtx.fillRect(lx, by + 20, 48, bh - 22);
    };
    drawBarnLeaf(bx - 48);
    drawBarnLeaf(bx + bw);

    fbtx.fillStyle = "#242424";
    fbtx.fillRect(bx, by + 16, bw, bh - 16);
  };
  drawFreightBay(192);
  drawFreightBay(524);

  // "PRÉDIO 4" + Military Shield/Chevron Stencil on Right
  fctx.fillStyle = "rgba(44, 42, 36, 0.92)";
  fctx.font = "900 18px 'Trebuchet MS', sans-serif";
  fctx.fillText("PRÉDIO 4", 688, 206);
  // Shield chevron emblem
  fctx.strokeStyle = "#3e3c36";
  fctx.fillStyle = "#545248";
  fctx.lineWidth = 2;
  fctx.beginPath();
  fctx.moveTo(672, 222);
  fctx.lineTo(704, 222);
  fctx.lineTo(704, 246);
  fctx.lineTo(688, 260);
  fctx.lineTo(672, 246);
  fctx.closePath();
  fctx.fill();
  fctx.stroke();
  fctx.strokeStyle = "#e6dcc2";
  fctx.lineWidth = 2.4;
  fctx.beginPath();
  fctx.moveTo(678, 234);
  fctx.lineTo(688, 242);
  fctx.lineTo(698, 234);
  fctx.stroke();

  // Side wall (brick-arched windows)
  const sc = document.createElement("canvas");
  sc.width = 320;
  sc.height = 320;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 320;
  sb.height = 320;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 320, 320, { seed: 42, plinthH: 20 });
  drawQuoins(sctx, sbtx, 320, 320, 22, 20, 20);
  [82, 160, 238].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 44, 38, 66, { arched: true, brickArch: true });
  });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio5Textures() {
  // PRÉDIO 5: 5-Story Haussmann + Sandbag Balcony + Right Gable Mural ("CAFÉ DE L'EUROPE / HOTEL DU NORD / PRÉDIO 5 →")
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 512;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 512;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 512, { seed: 51, plinthH: 20 });
  drawQuoins(fctx, fbtx, 768, 512, 22, 18, 20);

  // Horizontal rusticated stone lines on ground floor
  fctx.strokeStyle = "rgba(96, 86, 70, 0.42)";
  fctx.lineWidth = 1.6;
  for (let y = 382; y < 500; y += 16) {
    fctx.beginPath();
    fctx.moveTo(0, y);
    fctx.lineTo(768, y);
    fctx.stroke();
  }
  [124, 248, 372].forEach((by) => drawBeltCourse(fctx, fbtx, 768, by, 8));

  const cols = [82, 174, 286, 384, 482, 594, 686];
  // 4th floor (top below mansard): grey shutters on outer 2 pairs, plain on center 3
  cols.forEach((cx, i) => {
    drawFrenchWindow(fctx, fbtx, cx, 20, 42, 86, {
      shutter: i <= 1 || i >= 5 ? "grey" : null,
      balconette: true,
      warmLit: i === 3,
    });
  });
  // 3rd floor: grey shutters on left 2, center 3 open onto long 3D iron balcony
  cols.forEach((cx, i) => {
    drawFrenchWindow(fctx, fbtx, cx, 144, 42, 86, {
      shutter: i <= 1 ? "grey" : null,
      balconette: i < 2 || i > 4,
    });
  });
  // 2nd floor: grey shutters on left 2, center 3 behind 3D sandbag parapet
  cols.forEach((cx, i) => {
    drawFrenchWindow(fctx, fbtx, cx, 268, 42, 86, {
      shutter: i <= 1 ? "grey" : null,
      balconette: i > 4,
      boarded: i === 4,
    });
  });
  // Ground floor: center-left oak arched entrance + 6 sandbag-filled windows!
  [82, 174, 384, 482, 594, 686].forEach((cx) => {
    drawFrenchWindow(fctx, fbtx, cx, 398, 46, 82, { sandbags: true });
  });
  drawWoodenDoor(fctx, fbtx, 286, 388, 56, 120, true);

  // Right Gable Wall — Iconic Painted French Signage Mural ("CAFÉ DE L'EUROPE / HOTEL DU NORD / PRÉDIO 5 →")
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 512;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 512;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 512, { seed: 52, plinthH: 20 });
  drawQuoins(sctx, sbtx, 384, 512, 22, 18, 20);
  [124, 248, 372].forEach((by) => drawBeltCourse(sctx, sbtx, 384, by, 8));

  sctx.save();
  sctx.textAlign = "center";
  sctx.textBaseline = "middle";
  sctx.fillStyle = "rgba(44, 41, 36, 0.9)";
  sctx.font = "900 30px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.fillText("CAFÉ DE L'EUROPE", 192, 54);
  sctx.font = "800 24px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.fillText("HOTEL DU NORD", 192, 92);

  sctx.font = "900 38px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.fillText("PRÉDIO 5", 192, 174);
  // Crisp directional military arrows (right arrow + lower left arrow)
  sctx.fillStyle = "rgba(44, 41, 36, 0.88)";
  sctx.fillRect(108, 212, 134, 10);
  sctx.beginPath();
  sctx.moveTo(240, 200);
  sctx.lineTo(274, 217);
  sctx.lineTo(240, 234);
  sctx.closePath();
  sctx.fill();

  sctx.font = "800 20px 'Trebuchet MS', sans-serif";
  sctx.fillText("POSTE / SECTEUR", 192, 294);
  sctx.fillRect(142, 326, 128, 9);
  sctx.beginPath();
  sctx.moveTo(144, 315);
  sctx.lineTo(112, 330.5);
  sctx.lineTo(144, 346);
  sctx.closePath();
  sctx.fill();
  sctx.restore();

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio6Textures() {
  // PRÉDIO 6: COOPÉRATIVE AGRICOLE / ENTREPÔT — 3 open cargo bays w/ double hinged doors + PRÉDIO 6
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 256;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 256;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 256, { seed: 61, plinthH: 18 });
  drawStonePatch(fctx, fbtx, 26, 110, 56, 98);
  drawStonePatch(fctx, fbtx, 668, 124, 72, 92);
  drawQuoins(fctx, fbtx, 768, 256, 22, 18, 18);

  // "COOPÉRATIVE AGRICOLE / ENTREPÔT" + "PRÉDIO 6"
  fctx.fillStyle = "rgba(44, 41, 36, 0.92)";
  fctx.textAlign = "center";
  fctx.textBaseline = "middle";
  fctx.font = "800 21px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("COOPÉRATIVE AGRICOLE / ENTREPÔT", 384, 52);
  fctx.font = "900 18px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("PRÉDIO 6", 468, 128);

  // 3 Wide Open Loading Bays with Hinged Double Wooden Doors
  const drawBay = (cx) => {
    const bw = 96;
    const bh = 152;
    const bx = cx - bw * 0.5;
    const by = 256 - bh;
    fctx.fillStyle = "#1c1915";
    fctx.fillRect(bx, by, bw, bh);
    // Cargo crates inside dark bay
    fctx.fillStyle = "#5c4a32";
    fctx.fillRect(bx + 10, by + 92, 34, 52);
    fctx.fillStyle = "#7a6648";
    fctx.fillRect(bx + 54, by + 108, 28, 36);

    const doorLeaf = (lx) => {
      fctx.fillStyle = "#7d5e40";
      fctx.fillRect(lx, by, 38, bh - 4);
      fctx.strokeStyle = "#3a291a";
      fctx.lineWidth = 2;
      fctx.strokeRect(lx, by, 38, bh - 4);
      fctx.beginPath();
      fctx.moveTo(lx + 4, by + 4);
      fctx.lineTo(lx + 34, by + bh - 8);
      fctx.moveTo(lx + 4, by + bh * 0.5);
      fctx.lineTo(lx + 34, by + bh * 0.5);
      fctx.stroke();
    };
    doorLeaf(bx - 38);
    doorLeaf(bx + bw);
    fbtx.fillStyle = "#242424";
    fbtx.fillRect(bx, by, bw, bh);
  };
  drawBay(168);
  drawBay(364);
  drawBay(568);

  // Arched industrial windows between bays
  [54, 266, 704].forEach((wx) => {
    drawFrenchWindow(fctx, fbtx, wx, 92, 42, 82, { arched: true });
  });

  // Side wall
  const sc = document.createElement("canvas");
  sc.width = 256;
  sc.height = 256;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 256;
  sb.height = 256;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 256, 256, { seed: 62, plinthH: 18 });
  drawQuoins(sctx, sbtx, 256, 256, 20, 18, 18);
  drawFrenchWindow(sctx, sbtx, 128, 72, 44, 72, { arched: true });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio7Textures() {
  // PRÉDIO 7: Grand Neoclassical French Town Hall / Mairie — Symmetrical 3-story, pilasters, boarded arched ground floor, "PRÉDIO 7"
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 448;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 448;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 1024, 448, { seed: 71, plinthH: 22 });
  drawQuoins(fctx, fbtx, 1024, 448, 22, 18, 22);

  // Rusticated stone ashlar horizontal joints on ground floor
  fctx.strokeStyle = "rgba(92, 82, 66, 0.44)";
  fctx.lineWidth = 1.6;
  for (let y = 296; y < 432; y += 16) {
    fctx.beginPath();
    fctx.moveTo(0, y);
    fctx.lineTo(1024, y);
    fctx.stroke();
  }

  // Classical vertical stone pilasters separating outer wings & center pavilion
  [208, 412, 600, 804].forEach((px) => {
    fctx.fillStyle = "#dfd4bc";
    fctx.fillRect(px, 0, 14, 448);
    fctx.strokeStyle = "#5c5243";
    fctx.lineWidth = 1.8;
    fctx.strokeRect(px, 0, 14, 448);
    fbtx.fillStyle = "#e6e6e6";
    fbtx.fillRect(px, 0, 14, 448);
  });

  drawBeltCourse(fctx, fbtx, 1024, 142, 10);
  drawBeltCourse(fctx, fbtx, 1024, 286, 10);

  // Symmetrical 13-bay neoclassical windows across 3 floors
  const xs = [64, 124, 182, 260, 320, 380, 456, 512, 568, 644, 704, 764, 842, 900, 960];
  xs.forEach((wx, idx) => {
    const isCenter = idx >= 6 && idx <= 8;
    // 3rd Floor
    drawFrenchWindow(fctx, fbtx, wx, 34, 34, 82, { balconette: true, warmLit: idx === 7 });
    // 2nd Floor (classical triangular pediments!)
    drawFrenchWindow(fctx, fbtx, wx, 174, 34, 92, {
      pediment: true,
      balconette: !isCenter,
      warmLit: idx === 6 || idx === 8,
    });
    // Ground Floor (arched windows — outer 12 boarded up with crossed planks!)
    if (idx === 7) {
      drawWoodenDoor(fctx, fbtx, wx, 304, 52, 138, true);
    } else if (idx === 6 || idx === 8) {
      drawFrenchWindow(fctx, fbtx, wx, 314, 34, 106, { arched: true });
    } else {
      drawFrenchWindow(fctx, fbtx, wx, 312, 38, 106, { arched: true, boarded: true });
    }
  });

  // Crisp classical inscription "PRÉDIO 7" on central architrave!
  fctx.fillStyle = "#e6dcc2";
  fctx.fillRect(442, 4, 140, 24);
  fctx.strokeStyle = "#5c5242";
  fctx.lineWidth = 1.6;
  fctx.strokeRect(442, 4, 140, 24);
  fctx.fillStyle = "#36332d";
  fctx.font = "900 17px Georgia, 'Times New Roman', serif";
  fctx.textAlign = "center";
  fctx.textBaseline = "middle";
  fctx.fillText("PRÉDIO 7", 512, 16);

  // Side wall
  const sc = document.createElement("canvas");
  sc.width = 320;
  sc.height = 448;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 320;
  sb.height = 448;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 320, 448, { seed: 72, plinthH: 22 });
  drawQuoins(sctx, sbtx, 320, 448, 20, 18, 22);
  drawBeltCourse(sctx, sbtx, 320, 142, 10);
  drawBeltCourse(sctx, sbtx, 320, 286, 10);
  [92, 228].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 34, 42, 82, { balconette: true });
    drawFrenchWindow(sctx, sbtx, sx, 174, 42, 92, { pediment: true, balconette: true });
    drawFrenchWindow(sctx, sbtx, sx, 312, 44, 106, { arched: true, boarded: true });
  });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio8Textures() {
  // PRÉDIO 8: Grand Red-Brick & Limestone 5-Story Barracks + Giant "PRÉDIO / 8" Stencil on Left Side!
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 512;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 512;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 512, { seed: 81, plinthH: 20 });

  // Signature warm red-brick upper panels on the twin projecting end pavilions & upper courses!
  const paintBrickPanel = (ctx, btx, rx, ry, rw, rh) => {
    ctx.fillStyle = "#8a523e";
    ctx.fillRect(rx, ry, rw, rh);
    const bh = 9;
    const bw = 18;
    const cols = ["#b56c4e", "#a25d42", "#c27858", "#945239"];
    for (let r = 0; r * bh < rh; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let x = rx - bw; x < rx + rw; x += bw) {
        const bx = Math.max(rx, x + off);
        const w2 = Math.min(rx + rw, x + off + bw - 1.5) - bx;
        if (w2 <= 1) continue;
        ctx.fillStyle = cols[Math.abs(r * 13 + Math.floor(x) * 7) % cols.length];
        ctx.fillRect(bx, ry + r * bh + 1, w2, bh - 2);
      }
    }
    // Weathered plaster patches clinging over brick
    ctx.fillStyle = "rgba(222, 208, 178, 0.36)";
    ctx.beginPath();
    ctx.ellipse(rx + rw * 0.35, ry + rh * 0.4, rw * 0.25, rh * 0.16, 0.2, 0, Math.PI * 2);
    ctx.fill();
    btx.fillStyle = "#6e6e6e";
    btx.fillRect(rx, ry, rw, rh);
  };
  paintBrickPanel(fctx, fbtx, 18, 12, 168, 356);
  paintBrickPanel(fctx, fbtx, 582, 12, 168, 356);
  paintBrickPanel(fctx, fbtx, 210, 12, 348, 114);

  // Cream limestone piers framing the 3 sections + corner quoins
  [184, 566].forEach((px) => {
    fctx.fillStyle = "#dfd3b8";
    fctx.fillRect(px, 0, 18, 512);
    fctx.strokeStyle = "#5c5141";
    fctx.lineWidth = 2;
    fctx.strokeRect(px, 0, 18, 512);
  });
  drawQuoins(fctx, fbtx, 768, 512, 22, 18, 20);
  [124, 248, 372].forEach((by) => drawBeltCourse(fctx, fbtx, 768, by, 9));

  const xs = [66, 140, 248, 316, 384, 452, 520, 628, 702];
  [22, 144, 268].forEach((fy, fIdx) => {
    xs.forEach((wx, idx) => {
      drawFrenchWindow(fctx, fbtx, wx, fy, 36, 84, {
        arched: true,
        warmLit: fIdx === 1 && idx === 4,
      });
    });
  });

  // Ground floor: center pedimented arched door + 8 boarded arched windows!
  xs.forEach((wx, idx) => {
    if (idx === 4) {
      drawWoodenDoor(fctx, fbtx, wx, 392, 50, 116, true);
    } else {
      drawFrenchWindow(fctx, fbtx, wx, 398, 40, 86, { arched: true, boarded: true });
    }
  });

  // Left Side Wall: Red-brick framed panels + GIANT "PRÉDIO / 8" Stencil!
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 512;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 512;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 512, { seed: 82, plinthH: 20 });
  paintBrickPanel(sctx, sbtx, 22, 14, 340, 354);
  drawQuoins(sctx, sbtx, 384, 512, 22, 18, 20);
  [124, 248, 372].forEach((by) => drawBeltCourse(sctx, sbtx, 384, by, 9));

  // Cream plaster vertical center panel for bold "PRÉDIO / 8"
  sctx.fillStyle = "#ded2b6";
  sctx.fillRect(114, 18, 156, 350);
  sctx.strokeStyle = "#5c5243";
  sctx.lineWidth = 2;
  sctx.strokeRect(114, 18, 156, 350);

  [68, 316].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 22, 42, 84, { arched: true });
    drawFrenchWindow(sctx, sbtx, sx, 144, 42, 84, { arched: true });
    drawFrenchWindow(sctx, sbtx, sx, 268, 42, 84, { arched: true });
    drawFrenchWindow(sctx, sbtx, sx, 398, 44, 86, { arched: true, boarded: true });
  });

  sctx.fillStyle = "rgba(40, 38, 34, 0.94)";
  sctx.textAlign = "center";
  sctx.textBaseline = "middle";
  sctx.font = "900 34px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.fillText("PRÉDIO", 192, 92);
  sctx.font = "900 108px 'Trebuchet MS', 'Segoe UI', sans-serif";
  sctx.fillText("8", 192, 208);

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

function makePredio9Textures() {
  // PRÉDIO 9: Corner Building — MAGASIN GÉNÉRAL + BRASSERIE + PRÉDIO 9 + Blue Shutters
  const fc = document.createElement("canvas");
  fc.width = 768;
  fc.height = 512;
  const fctx = fc.getContext("2d");
  const fb = document.createElement("canvas");
  fb.width = 768;
  fb.height = 512;
  const fbtx = fb.getContext("2d");

  paintNormandyWallBase(fctx, fbtx, 768, 512, { seed: 91, plinthH: 20 });
  drawStonePatch(fctx, fbtx, 488, 420, 62, 68);
  drawQuoins(fctx, fbtx, 768, 512, 22, 20, 20);

  // Vertical stone dividing piers (Magasin Général | Brasserie | Corner Prédio 9)
  [376, 560].forEach((px) => {
    fctx.fillStyle = "#d9ccb0";
    fctx.fillRect(px, 0, 14, 512);
    fctx.strokeStyle = "#5c5141";
    fctx.lineWidth = 1.8;
    fctx.strokeRect(px, 0, 14, 512);
  });
  drawBeltCourse(fctx, fbtx, 768, 168, 9);
  drawBeltCourse(fctx, fbtx, 768, 332, 9);

  // 2nd & 3rd Floor Windows with crisp slate-blue shutters
  [78, 196, 314, 470, 664].forEach((ux, i) => {
    drawFrenchWindow(fctx, fbtx, ux, 28, 48, 110, { shutter: "blue", balconette: true, warmLit: i === 4 });
    drawFrenchWindow(fctx, fbtx, ux, 192, 48, 110, { shutter: "blue", balconette: true });
  });

  // Ground Floor Left: "MAGASIN GÉNÉRAL" broad glazed storefront
  fctx.fillStyle = "#e6dbc0";
  fctx.fillRect(24, 344, 344, 34);
  fctx.strokeStyle = "#5c5243";
  fctx.lineWidth = 2;
  fctx.strokeRect(24, 344, 344, 34);
  fctx.fillStyle = "rgba(42, 40, 36, 0.94)";
  fctx.font = "900 26px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.textAlign = "center";
  fctx.textBaseline = "middle";
  fctx.fillText("MAGASIN GÉNÉRAL", 196, 362);

  // Twin broad display windows + central double door
  [84, 308].forEach((wx) => {
    fctx.fillStyle = "#222930";
    fctx.fillRect(wx - 50, 384, 100, 104);
    fctx.strokeStyle = "#54483a";
    fctx.lineWidth = 4;
    fctx.strokeRect(wx - 50, 384, 100, 104);
    fctx.fillStyle = "rgba(170, 196, 218, 0.24)";
    fctx.beginPath();
    fctx.moveTo(wx - 46, 424);
    fctx.lineTo(wx + 18, 388);
    fctx.lineTo(wx + 46, 388);
    fctx.lineTo(wx - 18, 456);
    fctx.closePath();
    fctx.fill();
  });
  drawWoodenDoor(fctx, fbtx, 196, 384, 58, 122, false);

  // Center-right bay: "BRASSERIE" + boarded window
  fctx.fillStyle = "rgba(46, 42, 36, 0.92)";
  fctx.font = "800 18px 'Trebuchet MS', sans-serif";
  fctx.fillText("BRASSERIE", 470, 376);
  drawFrenchWindow(fctx, fbtx, 470, 398, 56, 86, { boarded: true });

  // Right corner bay: "PRÉDIO 9" + recessed double oak entrance door
  fctx.font = "900 24px 'Trebuchet MS', 'Segoe UI', sans-serif";
  fctx.fillText("PRÉDIO 9", 664, 370);
  drawWoodenDoor(fctx, fbtx, 664, 392, 66, 114, false);

  // Side wall (right wing of corner building)
  const sc = document.createElement("canvas");
  sc.width = 384;
  sc.height = 512;
  const sctx = sc.getContext("2d");
  const sb = document.createElement("canvas");
  sb.width = 384;
  sb.height = 512;
  const sbtx = sb.getContext("2d");
  paintNormandyWallBase(sctx, sbtx, 384, 512, { seed: 92, plinthH: 20 });
  drawQuoins(sctx, sbtx, 384, 512, 22, 20, 20);
  drawBeltCourse(sctx, sbtx, 384, 168, 9);
  drawBeltCourse(sctx, sbtx, 384, 332, 9);
  [96, 192, 288].forEach((sx) => {
    drawFrenchWindow(sctx, sbtx, sx, 28, 42, 108, { shutter: "blue" });
    drawFrenchWindow(sctx, sbtx, sx, 192, 42, 108, { shutter: "blue" });
  });
  drawFrenchWindow(sctx, sbtx, 96, 392, 44, 86, { boarded: true });
  drawWoodenDoor(sctx, sbtx, 192, 384, 50, 122, false);
  drawFrenchWindow(sctx, sbtx, 288, 392, 44, 86, { boarded: true });

  return {
    frontMap: makeCanvasTex(fc, true),
    frontBump: makeCanvasTex(fb, false),
    sideMap: makeCanvasTex(sc, true),
    sideBump: makeCanvasTex(sb, false),
  };
}

// ============================================================================
// Cached Shared Kit (Geometries + Glossy Varnished 2.5D Physical Materials)
// ============================================================================

function getKit(glowSpriteTex) {
  if (_kitCache) return _kitCache;

  const slate = createSlateRoofTextures();
  const zincSeam = createZincSeamRoofTextures();
  const mixedRoof = createMixedTerracottaZincRoofTextures();
  const rustedRoof = createRustedCorrugatedRoofTextures();
  const camoNetMap = createCamoNetTexture();

  // Upgraded Varnish / Clearcoat / Specular Gloss Materials
  const makeWallMat = (map, bump) =>
    markSharedMat(
      new THREE.MeshPhysicalMaterial({
        map,
        bumpMap: bump,
        bumpScale: 2.2,
        roughness: 0.48,
        metalness: 0.08,
        clearcoat: 0.44,
        clearcoatRoughness: 0.28,
      })
    );

  const p1Tex = makePredio1Textures();
  const p2Tex = makePredio2Textures();
  const p3Tex = makePredio3Textures();
  const p4Tex = makePredio4Textures();
  const p5Tex = makePredio5Textures();
  const p6Tex = makePredio6Textures();
  const p7Tex = makePredio7Textures();
  const p8Tex = makePredio8Textures();
  const p9Tex = makePredio9Textures();

  const mats = {
    p1Front: makeWallMat(p1Tex.frontMap, p1Tex.frontBump),
    p1Side: makeWallMat(p1Tex.sideMap, p1Tex.sideBump),
    p2Front: makeWallMat(p2Tex.frontMap, p2Tex.frontBump),
    p2Side: makeWallMat(p2Tex.sideMap, p2Tex.sideBump),
    p3Front: makeWallMat(p3Tex.frontMap, p3Tex.frontBump),
    p3Side: makeWallMat(p3Tex.sideMap, p3Tex.sideBump),
    p4Front: makeWallMat(p4Tex.frontMap, p4Tex.frontBump),
    p4Side: makeWallMat(p4Tex.sideMap, p4Tex.sideBump),
    p5Front: makeWallMat(p5Tex.frontMap, p5Tex.frontBump),
    p5Side: makeWallMat(p5Tex.sideMap, p5Tex.sideBump),
    p6Front: makeWallMat(p6Tex.frontMap, p6Tex.frontBump),
    p6Side: makeWallMat(p6Tex.sideMap, p6Tex.sideBump),
    p7Front: makeWallMat(p7Tex.frontMap, p7Tex.frontBump),
    p7Side: makeWallMat(p7Tex.sideMap, p7Tex.sideBump),
    p8Front: makeWallMat(p8Tex.frontMap, p8Tex.frontBump),
    p8Side: makeWallMat(p8Tex.sideMap, p8Tex.sideBump),
    p9Front: makeWallMat(p9Tex.frontMap, p9Tex.frontBump),
    p9Side: makeWallMat(p9Tex.sideMap, p9Tex.sideBump),

    slateRoof: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        map: slate.map,
        bumpMap: slate.bump,
        bumpScale: 2.3,
        roughness: 0.34,
        metalness: 0.32,
        clearcoat: 0.72,
        clearcoatRoughness: 0.2,
      })
    ),
    zincRoof: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        map: zincSeam.map,
        bumpMap: zincSeam.bump,
        bumpScale: 2.0,
        roughness: 0.3,
        metalness: 0.54,
        clearcoat: 0.76,
        clearcoatRoughness: 0.18,
      })
    ),
    mixedRoof: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        map: mixedRoof.map,
        bumpMap: mixedRoof.bump,
        bumpScale: 2.4,
        roughness: 0.38,
        metalness: 0.26,
        clearcoat: 0.66,
        clearcoatRoughness: 0.22,
      })
    ),
    rustedRoof: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        map: rustedRoof.map,
        bumpMap: rustedRoof.bump,
        bumpScale: 2.4,
        roughness: 0.42,
        metalness: 0.46,
        clearcoat: 0.58,
        clearcoatRoughness: 0.28,
      })
    ),
    stoneTrim: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd8ccb2,
        roughness: 0.5,
        metalness: 0.08,
        clearcoat: 0.42,
        clearcoatRoughness: 0.32,
      })
    ),
    sidewalk: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc9c0b2,
        roughness: 0.62,
        metalness: 0.06,
        clearcoat: 0.28,
      })
    ),
    curb: markSharedMat(
      new THREE.MeshStandardMaterial({ color: 0x8a8173, roughness: 0.78 })
    ),
    zinc: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x454e56,
        roughness: 0.32,
        metalness: 0.64,
        clearcoat: 0.75,
        clearcoatRoughness: 0.18,
      })
    ),
    darkIron: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x22262a,
        roughness: 0.28,
        metalness: 0.76,
        clearcoat: 0.84,
        clearcoatRoughness: 0.15,
      })
    ),
    wood: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x825f3c,
        roughness: 0.56,
        metalness: 0.08,
        clearcoat: 0.38,
        clearcoatRoughness: 0.36,
      })
    ),
    flowerBox: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x87563f,
        roughness: 0.52,
        clearcoat: 0.42,
      })
    ),
    foliage: markSharedMat(
      new THREE.MeshPhysicalMaterial({ color: 0x5c6d42, roughness: 0.64, clearcoat: 0.28 })
    ),
    chimneyStone: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4c6ab,
        roughness: 0.54,
        metalness: 0.06,
        clearcoat: 0.38,
      })
    ),
    chimneyBrick: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xa66248,
        roughness: 0.52,
        metalness: 0.08,
        clearcoat: 0.42,
      })
    ),
    terracotta: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc4643f,
        roughness: 0.38,
        metalness: 0.12,
        clearcoat: 0.68,
        clearcoatRoughness: 0.22,
      })
    ),
    sandbag: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc6af80,
        roughness: 0.68,
        metalness: 0.04,
        clearcoat: 0.24,
      })
    ),
    oliveDrum: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x4d5a40,
        roughness: 0.3,
        metalness: 0.58,
        clearcoat: 0.82,
        clearcoatRoughness: 0.16,
      })
    ),
    redDrum: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xa8382e,
        roughness: 0.28,
        metalness: 0.56,
        clearcoat: 0.86,
        clearcoatRoughness: 0.15,
      })
    ),
    crate: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x5d6946,
        roughness: 0.54,
        metalness: 0.14,
        clearcoat: 0.42,
      })
    ),
    camo: markSharedMat(
      new THREE.MeshStandardMaterial({
        map: camoNetMap,
        transparent: true,
        alphaTest: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.78,
      })
    ),
    glass: markSharedMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2a3846,
        emissive: 0x0e1d2b,
        emissiveIntensity: 0.24,
        roughness: 0.08,
        metalness: 0.34,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
      })
    ),
    clockFace: markSharedMat(new THREE.MeshBasicMaterial({ color: 0xfaf4e4 })),
    warmLamp: markSharedMat(new THREE.MeshBasicMaterial({ color: 0xfff0c4 })),
    wire: markSharedMat(
      new THREE.MeshPhysicalMaterial({ color: 0x3b4248, roughness: 0.34, metalness: 0.78, clearcoat: 0.72 })
    ),
    wireframeMast: markSharedMat(new THREE.MeshBasicMaterial({ color: 0x2d3238, wireframe: true })),
    flagBlue: markSharedMat(new THREE.MeshPhysicalMaterial({ color: 0x24468c, roughness: 0.42, clearcoat: 0.48 })),
    flagWhite: markSharedMat(new THREE.MeshPhysicalMaterial({ color: 0xf4f0e6, roughness: 0.42, clearcoat: 0.48 })),
    flagRed: markSharedMat(new THREE.MeshPhysicalMaterial({ color: 0xc4342c, roughness: 0.42, clearcoat: 0.48 })),
    lampGlow: glowSpriteTex
      ? markSharedMat(
          new THREE.SpriteMaterial({
            map: glowSpriteTex,
            color: 0xffe49e,
            transparent: true,
            opacity: 0.56,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      : null,
  };

  // Shared Unit & Prop Geometries (massive GPU & memory savings across 27 buildings!)
  const geos = {
    unitBox: markSharedGeo(new THREE.BoxGeometry(1, 1, 1)),
    bag: markSharedGeo(new THREE.SphereGeometry(2.3, 7, 5)),
    drum: markSharedGeo(new THREE.CylinderGeometry(2.1, 2.1, 6.2, 10)),
    drumRib: markSharedGeo(new THREE.TorusGeometry(2.15, 0.22, 5, 10)),
    coil: markSharedGeo(new THREE.TorusGeometry(2.8, 0.2, 4, 12)),
    pot: markSharedGeo(new THREE.CylinderGeometry(0.62, 0.76, 3.0, 7)),
    finial: markSharedGeo(new THREE.ConeGeometry(0.45, 5.2, 5)),
    plane1: markSharedGeo(new THREE.PlaneGeometry(1, 1)),
    tripod: markSharedGeo(new THREE.ConeGeometry(2.6, 9.0, 4, 1, true)),
    mastPole: markSharedGeo(new THREE.CylinderGeometry(0.24, 0.36, 18.5, 6)),
    lampCap: markSharedGeo(new THREE.ConeGeometry(1.9, 1.4, 6)),
    lampGlass: markSharedGeo(new THREE.CylinderGeometry(1.3, 0.9, 2.2, 6)),
    ventHood: markSharedGeo(new THREE.CylinderGeometry(1.9, 2.2, 3.2, 8, 1, false, 0, Math.PI)),
    clockDisc: markSharedGeo(new THREE.CylinderGeometry(3.2, 3.2, 0.8, 14)),
    cupolaDome: markSharedGeo(new THREE.SphereGeometry(4.6, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55)),
    cupolaPyramid: markSharedGeo(new THREE.ConeGeometry(6.8, 4.4, 4)),
  };

  _kitCache = { mats, geos };
  return _kitCache;
}

// ============================================================================
// Reusable Optimized 3D Architectural Builders (Shared Geos & Mats!)
// ============================================================================

function boxMesh(kit, sx, sy, sz, mat, x, y, z, cast = false) {
  const m = new THREE.Mesh(kit.geos.unitBox, mat);
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  if (cast) m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function makeHippedRoofGeo(rw, rd, y0, rH, ridgeX, uvScaleX = 2.6, uvScaleY = 1.0) {
  const y1 = y0 + rH;
  const FL = [-rw, y0, rd], FR = [rw, y0, rd];
  const BL = [-rw, y0, -rd], BR = [rw, y0, -rd];
  const RL = [-ridgeX, y1, 0], RR = [ridgeX, y1, 0];
  const insetU = ((rw - ridgeX) / (rw * 2)) * uvScaleX;

  const verts = new Float32Array([
    ...FL, ...FR, ...RR, ...FL, ...RR, ...RL,
    ...BR, ...BL, ...RL, ...BR, ...RL, ...RR,
    ...BL, ...FL, ...RL,
    ...FR, ...BR, ...RR,
  ]);
  const uvs = new Float32Array([
    0, 0, uvScaleX, 0, uvScaleX - insetU, uvScaleY,
    0, 0, uvScaleX - insetU, uvScaleY, insetU, uvScaleY,
    0, 0, uvScaleX, 0, uvScaleX - insetU, uvScaleY,
    0, 0, uvScaleX - insetU, uvScaleY, insetU, uvScaleY,
    0, 0, uvScaleX * 0.5, 0, uvScaleX * 0.25, uvScaleY,
    0, 0, uvScaleX * 0.5, 0, uvScaleX * 0.25, uvScaleY,
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function makeMansardRoof(kit, w, d, y0, lowerH, upperH) {
  // Authentic Parisian 2-tier Mansard: steep dark slate lower frustum + lighter zinc-seam upper cap
  const grp = new THREE.Group();
  const rw0 = w * 0.5 + 2.0, rd0 = d * 0.5 + 2.0;
  const rw1 = w * 0.5 - 4.2, rd1 = d * 0.5 - 4.5;
  const rw2 = Math.max(4, rw1 - 5.5), rd2 = Math.max(2, rd1 - 5.5);

  const buildFrustum = (aW, aD, bW, bD, yA, yB, mat, uvX) => {
    const FL0 = [-aW, yA, aD], FR0 = [aW, yA, aD], BL0 = [-aW, yA, -aD], BR0 = [aW, yA, -aD];
    const FL1 = [-bW, yB, bD], FR1 = [bW, yB, bD], BL1 = [-bW, yB, -bD], BR1 = [bW, yB, -bD];
    const v = new Float32Array([
      ...FL0, ...FR0, ...FR1, ...FL0, ...FR1, ...FL1,
      ...BR0, ...BL0, ...BL1, ...BR0, ...BL1, ...BR1,
      ...BL0, ...FL0, ...FL1, ...BL0, ...FL1, ...BL1,
      ...FR0, ...BR0, ...BR1, ...FR0, ...BR1, ...FR1,
    ]);
    const u = new Float32Array([
      0, 0, uvX, 0, uvX, 0.85, 0, 0, uvX, 0.85, 0, 0.85,
      0, 0, uvX, 0, uvX, 0.85, 0, 0, uvX, 0.85, 0, 0.85,
      0, 0, 1.2, 0, 1.2, 0.85, 0, 0, 1.2, 0.85, 0, 0.85,
      0, 0, 1.2, 0, 1.2, 0.85, 0, 0, 1.2, 0.85, 0, 0.85,
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(v, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(u, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  grp.add(buildFrustum(rw0, rd0, rw1, rd1, y0, y0 + lowerH, kit.mats.slateRoof, 2.8));
  grp.add(buildFrustum(rw1, rd1, rw2, rd2, y0 + lowerH, y0 + lowerH + upperH, kit.mats.zincRoof, 3.0));
  // Top zinc deck + eave cornice
  grp.add(boxMesh(kit, rw2 * 2 + 0.6, 1.2, rd2 * 2 + 0.6, kit.mats.zinc, 0, y0 + lowerH + upperH, 0));
  grp.add(boxMesh(kit, rw0 * 2 + 0.8, 1.6, rd0 * 2 + 0.8, kit.mats.stoneTrim, 0, y0 - 0.5, 0));
  return grp;
}

function makeGableRoof(kit, w, d, y0, rH, roofMat, gableWallMat) {
  const grp = new THREE.Group();
  const rw = w * 0.5 + 2.4;
  const rd = d * 0.5 + 2.4;
  const slopeLen = Math.hypot(rd, rH);
  const angle = Math.atan2(rH, rd);

  const frontP = new THREE.Mesh(kit.geos.plane1, roofMat);
  frontP.scale.set(rw * 2, slopeLen, 1);
  frontP.position.set(0, y0 + rH * 0.5, rd * 0.5);
  frontP.rotation.x = -(Math.PI * 0.5 - angle);
  frontP.castShadow = true;
  frontP.receiveShadow = true;

  const backP = new THREE.Mesh(kit.geos.plane1, roofMat);
  backP.scale.set(rw * 2, slopeLen, 1);
  backP.position.set(0, y0 + rH * 0.5, -rd * 0.5);
  backP.rotation.x = Math.PI * 0.5 - angle;
  backP.rotation.y = Math.PI;
  backP.castShadow = true;

  // Triangular gable end walls (left & right)
  const gShape = new THREE.Shape();
  gShape.moveTo(-d * 0.5, 0);
  gShape.lineTo(d * 0.5, 0);
  gShape.lineTo(0, rH);
  gShape.closePath();
  const gGeo = new THREE.ShapeGeometry(gShape);
  const gL = new THREE.Mesh(gGeo, gableWallMat);
  gL.rotation.y = -Math.PI * 0.5;
  gL.position.set(-w * 0.5, y0, 0);
  const gR = new THREE.Mesh(gGeo, gableWallMat);
  gR.rotation.y = Math.PI * 0.5;
  gR.position.set(w * 0.5, y0, 0);

  const ridge = boxMesh(kit, rw * 2 + 0.8, 1.2, 1.4, kit.mats.zinc, 0, y0 + rH + 0.3, 0);
  grp.add(frontP, backP, gL, gR, ridge);
  return grp;
}

function addDormer(kit, parent, x, y, z, scale = 1, rotY = 0) {
  const dg = new THREE.Group();
  dg.position.set(x, y, z);
  dg.rotation.y = rotY;
  dg.scale.setScalar(scale);
  dg.add(boxMesh(kit, 7.6, 6.6, 7.4, kit.mats.stoneTrim, 0, 3.3, -1.8));
  dg.add(boxMesh(kit, 4.6, 4.8, 0.9, kit.mats.wood, 0, 3.3, 1.9));
  dg.add(boxMesh(kit, 3.6, 3.8, 1.1, kit.mats.glass, 0, 3.3, 1.95));
  dg.add(boxMesh(kit, 0.4, 3.8, 1.25, kit.mats.stoneTrim, 0, 3.3, 2.0));
  dg.add(boxMesh(kit, 3.6, 0.4, 1.25, kit.mats.stoneTrim, 0, 3.3, 2.0));
  // Pitched dark-slate gable cap
  const sL = boxMesh(kit, 5.6, 0.7, 9.0, kit.mats.zinc, -2.1, 7.8, -1.5);
  sL.rotation.z = 0.62;
  const sR = boxMesh(kit, 5.6, 0.7, 9.0, kit.mats.zinc, 2.1, 7.8, -1.5);
  sR.rotation.z = -0.62;
  dg.add(sL, sR);
  parent.add(dg);
}

function addChimney(kit, parent, x, y, z, h = 10.5, potCount = 3, isBrick = false) {
  const cg = new THREE.Group();
  cg.position.set(x, y, z);
  const w = Math.max(5.6, potCount * 2.1 + 1.8);
  cg.add(boxMesh(kit, w, h, 4.8, isBrick ? kit.mats.chimneyBrick : kit.mats.chimneyStone, 0, h * 0.5, 0));
  cg.add(boxMesh(kit, w + 1.2, 1.4, 5.8, kit.mats.stoneTrim, 0, h + 0.4, 0));
  for (let p = 0; p < potCount; p++) {
    const px = (p - (potCount - 1) * 0.5) * 1.85;
    const pot = new THREE.Mesh(kit.geos.pot, kit.mats.terracotta);
    pot.position.set(px, h + 2.2, 0);
    cg.add(pot);
  }
  parent.add(cg);
}

function addRadioMast(kit, parent, x, y, z, scale = 1.0) {
  const mg = new THREE.Group();
  mg.position.set(x, y, z);
  mg.scale.setScalar(scale);
  const tripod = new THREE.Mesh(kit.geos.tripod, kit.mats.wireframeMast);
  tripod.position.y = 4.5;
  const pole = new THREE.Mesh(kit.geos.mastPole, kit.mats.darkIron);
  pole.position.y = 9.5;
  mg.add(tripod, pole);
  mg.add(boxMesh(kit, 4.2, 0.35, 0.35, kit.mats.darkIron, 0, 12.2, 0));
  mg.add(boxMesh(kit, 2.8, 0.32, 0.32, kit.mats.darkIron, 0, 15.2, 0));
  mg.add(boxMesh(kit, 0.25, 4.4, 0.25, kit.mats.darkIron, -1.4, 14.2, 0));
  mg.add(boxMesh(kit, 0.25, 4.4, 0.25, kit.mats.darkIron, 1.4, 14.2, 0));
  parent.add(mg);
}

function addSandbagWall(kit, parent, x, y, z, count = 4, tiers = 2, rotY = 0) {
  const sg = new THREE.Group();
  sg.position.set(x, y, z);
  sg.rotation.y = rotY;
  for (let r = 0; r < tiers; r++) {
    const n = Math.max(1, count - Math.floor(r * 0.5));
    for (let i = 0; i < n; i++) {
      const bag = new THREE.Mesh(kit.geos.bag, kit.mats.sandbag);
      bag.scale.set(1.5, 0.54, 0.85);
      bag.position.set((i - (n - 1) * 0.5) * 3.8, 0.9 + r * 1.65, (i % 2) * 0.32);
      sg.add(bag);
    }
  }
  parent.add(sg);
}

function addDrum(kit, parent, x, y, z, isRed = false) {
  const d = new THREE.Group();
  d.position.set(x, y, z);
  const body = new THREE.Mesh(kit.geos.drum, isRed ? kit.mats.redDrum : kit.mats.oliveDrum);
  body.position.y = 3.1;
  const r1 = new THREE.Mesh(kit.geos.drumRib, kit.mats.darkIron);
  r1.rotation.x = Math.PI * 0.5;
  r1.position.y = 2.0;
  const r2 = new THREE.Mesh(kit.geos.drumRib, kit.mats.darkIron);
  r2.rotation.x = Math.PI * 0.5;
  r2.position.y = 4.2;
  d.add(body, r1, r2);
  parent.add(d);
}

function addCrate(kit, parent, x, y, z, w = 5.4, h = 3.6, d = 3.8, ry = 0) {
  const cr = boxMesh(kit, w, h, d, kit.mats.crate, x, y + h * 0.5, z);
  cr.rotation.y = ry;
  parent.add(cr);
}

function addBarbedWireRun(kit, parent, x, y, z, count = 4, rotY = 0) {
  const wg = new THREE.Group();
  wg.position.set(x, y, z);
  wg.rotation.y = rotY;
  for (let i = 0; i < count; i++) {
    const coil = new THREE.Mesh(kit.geos.coil, kit.mats.wire);
    coil.position.set((i - (count - 1) * 0.5) * 3.4, 2.7, 0);
    coil.rotation.y = 0.4 + (i % 2) * 0.28;
    wg.add(coil);
  }
  parent.add(wg);
}

function addXBarrier(kit, parent, x, y, z, rotY = 0) {
  const bg = new THREE.Group();
  bg.position.set(x, y, z);
  bg.rotation.y = rotY;
  for (const ox of [-3.8, 3.8]) {
    const p1 = boxMesh(kit, 0.85, 7.8, 0.85, kit.mats.wood, ox, 3.4, 0);
    p1.rotation.x = 0.52;
    const p2 = boxMesh(kit, 0.85, 7.8, 0.85, kit.mats.wood, ox, 3.4, 0);
    p2.rotation.x = -0.52;
    bg.add(p1, p2);
  }
  bg.add(boxMesh(kit, 9.6, 0.85, 0.85, kit.mats.wood, 0, 3.4, 0));
  for (let i = -1; i <= 1; i++) {
    const c = new THREE.Mesh(kit.geos.coil, kit.mats.wire);
    c.scale.setScalar(0.82);
    c.position.set(i * 2.8, 3.4, 0);
    c.rotation.y = 0.5;
    bg.add(c);
  }
  parent.add(bg);
}

function addIronBalcony(kit, parent, x, y, z, w = 24, d = 4.6) {
  const bg = new THREE.Group();
  bg.position.set(x, y, z);
  bg.add(boxMesh(kit, w, 1.2, d, kit.mats.stoneTrim, 0, 0, 0));
  bg.add(boxMesh(kit, w, 0.5, 0.5, kit.mats.darkIron, 0, 4.6, d * 0.5 - 0.3));
  bg.add(boxMesh(kit, w, 0.4, 0.4, kit.mats.darkIron, 0, 2.4, d * 0.5 - 0.3));
  const bars = Math.max(4, Math.floor(w / 2.8));
  for (let i = 0; i <= bars; i++) {
    const bx = -w * 0.5 + (i / bars) * w;
    bg.add(boxMesh(kit, 0.35, 4.6, 0.35, kit.mats.darkIron, bx, 2.3, d * 0.5 - 0.3));
  }
  bg.add(boxMesh(kit, 0.4, 4.6, d, kit.mats.darkIron, -w * 0.5 + 0.2, 2.3, 0));
  bg.add(boxMesh(kit, 0.4, 4.6, d, kit.mats.darkIron, w * 0.5 - 0.2, 2.3, 0));
  parent.add(bg);
}

function addHangingLantern(kit, parent, x, y, z) {
  parent.add(boxMesh(kit, 0.75, 0.75, 4.2, kit.mats.darkIron, x, y + 1.0, z + 2.0));
  const cap = new THREE.Mesh(kit.geos.lampCap, kit.mats.darkIron);
  cap.position.set(x, y - 0.1, z + 3.8);
  const glass = new THREE.Mesh(kit.geos.lampGlass, kit.mats.warmLamp);
  glass.position.set(x, y - 1.6, z + 3.8);
  parent.add(cap, glass);
  if (kit.mats.lampGlow) {
    const sp = new THREE.Sprite(kit.mats.lampGlow);
    sp.position.set(x, y - 1.6, z + 4.4);
    sp.scale.set(13, 13, 1);
    parent.add(sp);
  }
}

function addCamoPatch(kit, parent, x, y, z, w, h, rotX = 0, rotZ = 0) {
  const m = new THREE.Mesh(kit.geos.plane1, kit.mats.camo);
  m.scale.set(w, h, 1);
  m.position.set(x, y, z);
  m.rotation.set(rotX, 0, rotZ);
  parent.add(m);
}

// ============================================================================
// 9 Bespoke Stage 1 Building Constructors
// ============================================================================

function buildPredio1(kit) {
  // PRÉDIO 1: ÉPICERIE / QUINCAILLERIE + HQ / PRÉDIO 1
  const grp = new THREE.Group();
  const W = 84, H = 42, D = 38, P = 2.2;

  grp.add(boxMesh(kit, W + 18, P, D + 14, kit.mats.sidewalk, 0, P * 0.5, 2));
  grp.add(boxMesh(kit, W + 19, 1.0, D + 15, kit.mats.curb, 0, 0.5, 2));

  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p1Side, kit.mats.p1Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p1Front, kit.mats.p1Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Stringcourse + 3 flower boxes + hanging lantern + gutters/downspouts
  grp.add(boxMesh(kit, W + 1.2, 1.3, D + 1.2, kit.mats.stoneTrim, 0, P + H * 0.535, 0));
  [-29.8, -15.1, 30.6].forEach((fx) => {
    grp.add(boxMesh(kit, 6.4, 2.0, 2.2, kit.mats.flowerBox, fx, P + H * 0.625, D * 0.5 + 1.0));
    grp.add(boxMesh(kit, 5.8, 1.2, 1.6, kit.mats.foliage, fx, P + H * 0.625 + 1.3, D * 0.5 + 1.0));
  });
  addHangingLantern(kit, grp, 1.6, P + H * 0.51, D * 0.5);
  grp.add(boxMesh(kit, W + 4.8, 1.2, 1.4, kit.mats.zinc, 0, P + H - 0.3, D * 0.5 + 2.2));
  grp.add(boxMesh(kit, 1.1, H, 1.1, kit.mats.zinc, W * 0.5 + 0.5, P + H * 0.5, D * 0.5 + 0.5));

  // Hipped Slate Roof
  const rw = W * 0.5 + 2.4, rd = D * 0.5 + 2.4, rY0 = P + H - 0.3, rH = 20, ridgeX = 23;
  const roof = new THREE.Mesh(makeHippedRoofGeo(rw, rd, rY0, rH, ridgeX, 2.5, 1.0), kit.mats.slateRoof);
  roof.castShadow = true;
  roof.receiveShadow = true;
  grp.add(roof);
  grp.add(boxMesh(kit, rw * 2, 1.4, rd * 2, kit.mats.zinc, 0, rY0 - 0.6, 0));
  grp.add(boxMesh(kit, ridgeX * 2 + 1.2, 1.2, 1.4, kit.mats.zinc, 0, rY0 + rH + 0.3, 0));
  const fin = new THREE.Mesh(kit.geos.finial, kit.mats.zinc);
  fin.position.set(-ridgeX, rY0 + rH + 2.8, 0);
  grp.add(fin);

  const fSlopeY = (z) => rY0 + ((rd - z) / rd) * rH;
  const tilt = -Math.atan2(rd, rH);
  addDormer(kit, grp, -13.5, fSlopeY(10.2) - 1.0, 10.2, 0.94, 0);
  addDormer(kit, grp, 23.5, fSlopeY(11.6) - 1.0, 11.6, 0.94, 0);
  addDormer(kit, grp, -33.2, rY0 + ((rw - 33.2) / (rw - ridgeX)) * rH - 1.0, 0, 0.9, -Math.PI * 0.5);

  [1.2, 11.6].forEach((vx) => {
    const vh = new THREE.Mesh(kit.geos.ventHood, kit.mats.zinc);
    vh.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    vh.position.set(vx, fSlopeY(9.8) + 0.4, 9.8);
    grp.add(vh);
  });

  addChimney(kit, grp, -14.5, rY0 + rH - 3.6, -1, 10.2, 2);
  addChimney(kit, grp, 21.5, rY0 + rH - 3.6, -1, 9.6, 3);
  addRadioMast(kit, grp, 15.2, rY0 + rH - 1.4, 2, 0.92);

  // 3 Draped Camo Nets
  addCamoPatch(kit, grp, -33.5, fSlopeY(17.5) + 0.6, 17.8, 17, 11, tilt, 0.16);
  addCamoPatch(kit, grp, -33.5, rY0 - 1.6, rd + 0.2, 15, 5.5, -0.16, 0.08);
  addCamoPatch(kit, grp, 9.2, fSlopeY(4.6) + 0.6, 4.9, 14, 10, tilt, -0.2);
  addCamoPatch(kit, grp, 35.8, fSlopeY(17.8) + 0.6, 18.1, 14, 10, tilt, -0.18);
  addCamoPatch(kit, grp, 35.8, rY0 - 1.5, rd + 0.2, 13, 5.0, -0.16, -0.08);

  // Ground Props
  addSandbagWall(kit, grp, -9.5, P, D * 0.5 + 3.0, 4, 3);
  // Wooden horse barricade
  grp.add(boxMesh(kit, 14, 1.2, 1.0, kit.mats.wood, -29.5, P + 5.6, D * 0.5 + 5.0));
  grp.add(boxMesh(kit, 14, 1.1, 0.9, kit.mats.wood, -29.5, P + 3.2, D * 0.5 + 5.6));
  [-35, -24].forEach((lx) => {
    const la = boxMesh(kit, 0.95, 7.6, 0.95, kit.mats.wood, lx, P + 3.6, D * 0.5 + 5.0);
    la.rotation.x = 0.4;
    const lb = boxMesh(kit, 0.95, 7.6, 0.95, kit.mats.wood, lx, P + 3.6, D * 0.5 + 5.0);
    lb.rotation.x = -0.4;
    grp.add(la, lb);
  });
  addDrum(kit, grp, 10.6, P, D * 0.5 + 2.4, false);
  addDrum(kit, grp, 14.4, P, D * 0.5 + 2.2, false);
  addCrate(kit, grp, 15.0, P, D * 0.5 + 5.0, 5.0, 3.2, 3.4, 0.08);
  addCrate(kit, grp, 20.0, P, D * 0.5 + 3.0, 4.8, 3.2, 3.4, -0.06);
  addCrate(kit, grp, 36.6, P, D * 0.5 + 3.0, 5.4, 3.6, 3.8, 0.04);
  addBarbedWireRun(kit, grp, -W * 0.5 - 3.6, P, 4, 5, Math.PI * 0.5);
  addXBarrier(kit, grp, -W * 0.5 - 5.2, P, -11.5, Math.PI * 0.42);
  addXBarrier(kit, grp, W * 0.5 + 4.4, P, D * 0.5 + 1.4, -0.32);

  return grp;
}

function buildPredio2(kit) {
  // PRÉDIO 2: Corner Command Post — Boulangerie (Red) + Hotel de la Poste (Blue) + Rooftop Camo Terraces
  const grp = new THREE.Group();
  const W = 84, H = 50, D = 36, P = 2.2;

  grp.add(boxMesh(kit, W + 16, P, D + 14, kit.mats.sidewalk, 0, P * 0.5, 2));
  grp.add(boxMesh(kit, W + 17, 1.0, D + 15, kit.mats.curb, 0, 0.5, 2));

  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p2Side, kit.mats.p2Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p2Front, kit.mats.p2Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Raised stringcourses + 3rd floor iron balcony above "PRÉDIO 2" + corner hanging lantern
  grp.add(boxMesh(kit, W + 1.2, 1.2, D + 1.2, kit.mats.stoneTrim, 0, P + H * 0.66, 0));
  grp.add(boxMesh(kit, W + 1.2, 1.2, D + 1.2, kit.mats.stoneTrim, 0, P + H * 0.34, 0));
  addIronBalcony(kit, grp, 3.0, P + H * 0.66, D * 0.5 + 2.2, 16, 4.4);
  addHangingLantern(kit, grp, 22, P + H * 0.44, D * 0.5);

  // Main Center-Right Hipped Slate Roof (leaving left Boulangerie flat roof terrace!)
  const mW = 58, mX = 11;
  const rw = mW * 0.5 + 2.0, rd = D * 0.5 + 2.0, rY0 = P + H - 0.2, rH = 18.5, ridgeX = 16;
  const roof = new THREE.Mesh(makeHippedRoofGeo(rw, rd, rY0, rH, ridgeX, 2.2, 1.0), kit.mats.slateRoof);
  roof.position.x = mX;
  roof.castShadow = true;
  roof.receiveShadow = true;
  grp.add(roof);
  grp.add(boxMesh(kit, ridgeX * 2 + 1.2, 1.2, 1.4, kit.mats.zinc, mX, rY0 + rH + 0.3, 0));

  // 3 Front Dormers on main roof
  const fSlopeY = (z) => rY0 + ((rd - z) / rd) * rH;
  [-6, 10, 26].forEach((dx) => addDormer(kit, grp, dx, fSlopeY(10.5) - 1.0, 10.5, 0.88, 0));
  addDormer(kit, grp, mX + rw - 8.5, rY0 + 8.5, 0, 0.84, Math.PI * 0.5);

  // 4 Chimneys with terracotta pots + Tall Radio Antenna Mast behind ridge
  addChimney(kit, grp, mX - 18, rY0 + rH - 4.0, 4, 10.0, 3);
  addChimney(kit, grp, mX - 4, rY0 + rH - 3.6, -5, 9.4, 3);
  addChimney(kit, grp, mX + 16, rY0 + rH - 4.0, 4, 10.0, 3);
  addChimney(kit, grp, mX + 26, rY0 + rH - 4.0, -4, 9.4, 3);
  addRadioMast(kit, grp, mX + 20, rY0 + rH - 1.5, -5, 1.05);

  // Left Rooftop Military Supply Terrace (crates + iron rail + pitched camo net canopy!)
  const tX = -30, tY = P + H;
  addIronBalcony(kit, grp, tX, tY, D * 0.5 - 1.5, 22, 3.0);
  addCrate(kit, grp, tX - 5, tY, 4, 6.2, 4.4, 4.4, 0.1);
  addCrate(kit, grp, tX + 3, tY, 2, 5.8, 4.2, 4.2, -0.08);
  addCrate(kit, grp, tX - 2, tY + 4.4, 3, 5.0, 3.4, 3.6, 0.04);
  // Camo tent canopy over left terrace
  [-9, 9].forEach((px) => grp.add(boxMesh(kit, 0.7, 10.5, 0.7, kit.mats.wood, tX + px, tY + 5.2, 12)));
  addCamoPatch(kit, grp, tX, tY + 10.5, 6, 22, 14, -1.15, 0.04);
  addCamoPatch(kit, grp, tX, tY + 8.6, 13.5, 22, 5.5, -0.15, 0);

  // Ground Fortifications: L-shaped sandbags flanking door + corner sandbags + drums + barbed wire
  addSandbagWall(kit, grp, -10, P, D * 0.5 + 3.2, 4, 3);
  addSandbagWall(kit, grp, 14, P, D * 0.5 + 3.2, 4, 3);
  addSandbagWall(kit, grp, 34, P, D * 0.5 + 3.0, 3, 2);
  addDrum(kit, grp, 24, P, D * 0.5 + 2.5, false);
  addDrum(kit, grp, 27.6, P, D * 0.5 + 2.5, false);
  addDrum(kit, grp, -W * 0.5 - 2.6, P, D * 0.5 - 2.5, false);
  addBarbedWireRun(kit, grp, -30, P, D * 0.5 + 5.0, 4, 0);
  addBarbedWireRun(kit, grp, 32, P, D * 0.5 + 5.2, 4, 0);
  addXBarrier(kit, grp, -W * 0.5 - 4.0, P, D * 0.5 + 3.2, 0.35);
  addXBarrier(kit, grp, W * 0.5 + 4.0, P, D * 0.5 + 3.2, -0.35);

  return grp;
}

function buildPredio3(kit) {
  // PRÉDIO 3: Tall 5-Story Parisian Haussmann Block (3 Bays, Double Mansard, 4 Chimneys, Radio Tower)
  const grp = new THREE.Group();
  const W = 92, H = 80, D = 36, P = 1.8;

  grp.add(boxMesh(kit, W + 8, P, D + 10, kit.mats.sidewalk, 0, P * 0.5, 1));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p3Side, kit.mats.p3Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p3Front, kit.mats.p3Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Protruding central 2nd-floor iron balcony + floor moldings
  addIronBalcony(kit, grp, 0, P + H * 0.28, D * 0.5 + 2.2, 16, 4.4);
  [0.27, 0.52, 0.76].forEach((f) => grp.add(boxMesh(kit, W + 1.2, 1.1, D + 1.2, kit.mats.stoneTrim, 0, P + H * f, 0)));

  // Double-tier Parisian Mansard Roof (slate lower + zinc seam upper)
  const rY0 = P + H - 0.2;
  grp.add(makeMansardRoof(kit, W, D, rY0, 12.5, 10.5));

  // 2 Raised stone firewall dividers stepping up across the roof (separating the 3 bays)
  [-17, 17].forEach((px) => {
    grp.add(boxMesh(kit, 2.2, 19.5, D + 1.6, kit.mats.stoneTrim, px, rY0 + 10.0, 0));
  });

  // 7 Lower Mansard Dormers + 4 Upper Roof Dormers
  [-36, -24, -10, 0, 10, 26, 38].forEach((dx) => {
    addDormer(kit, grp, dx, rY0 + 0.8, D * 0.5 - 0.8, 0.84, 0);
  });
  [-30, -8, 6, 32].forEach((dx) => {
    addDormer(kit, grp, dx, rY0 + 12.2, D * 0.5 - 7.0, 0.68, 0);
  });

  // 4 Tall Stone Chimneys + Tall Radio Communications Lattice Tower + 2 Camo Nets
  [-42, -17, 17, 42].forEach((cx) => addChimney(kit, grp, cx, rY0 + 19.0, -3, 11.5, 4));
  addRadioMast(kit, grp, 29, rY0 + 21.5, -2, 1.2);
  addCamoPatch(kit, grp, 0, rY0 + 18.5, 6.5, 22, 14, -1.08, 0.08);
  addCamoPatch(kit, grp, 30, rY0 + 10.0, D * 0.5 - 1.2, 20, 11, -0.35, -0.06);

  // Ground Fortifications flanking central entrance
  addSandbagWall(kit, grp, -16, P, D * 0.5 + 2.8, 4, 3);
  addSandbagWall(kit, grp, 16, P, D * 0.5 + 2.8, 4, 3);
  addCrate(kit, grp, -25, P, D * 0.5 + 2.8, 5.4, 4.0, 3.8, 0.06);
  addCrate(kit, grp, 25, P, D * 0.5 + 2.8, 5.2, 3.8, 3.8, -0.05);

  return grp;
}

function buildPredio4(kit) {
  // PRÉDIO 4: DEPOT DE MARCHANDISES — Mixed Terracotta+Zinc Gable Roof, Cupola, Skylights, MG Sandbag Nest & Side Camo Tent
  const grp = new THREE.Group();
  const W = 84, H = 31, D = 34, P = 1.6;

  grp.add(boxMesh(kit, W + 16, P, D + 14, kit.mats.sidewalk, 0, P * 0.5, 2));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p4Side, kit.mats.p4Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p4Front, kit.mats.p4Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Pitched Gable Roof with Mixed Terracotta & Patched Zinc Sheets!
  const rY0 = P + H - 0.2, rH = 16.5;
  grp.add(makeGableRoof(kit, W, D, rY0, rH, kit.mats.mixedRoof, kit.mats.stoneTrim));

  // Signature Rooftop Louvered Cupola Ventilator (left-center ridge)
  const cup = new THREE.Group();
  cup.position.set(-16, rY0 + rH - 1.2, 0);
  cup.add(boxMesh(kit, 8.2, 6.4, 8.2, kit.mats.zinc, 0, 3.2, 0));
  cup.add(boxMesh(kit, 9.6, 1.0, 9.6, kit.mats.darkIron, 0, 6.6, 0));
  const cupCap = new THREE.Mesh(kit.geos.cupolaPyramid, kit.mats.zinc);
  cupCap.position.y = 9.0;
  cupCap.rotation.y = Math.PI * 0.25;
  const cupFin = new THREE.Mesh(kit.geos.finial, kit.mats.darkIron);
  cupFin.scale.setScalar(0.65);
  cupFin.position.y = 12.6;
  cup.add(cupCap, cupFin);
  grp.add(cup);

  // Raised Ridge Skylight (right-center) + 4 Flush Glass Roof Skylights
  const rd = D * 0.5 + 2.4;
  const slopeAngle = -(Math.PI * 0.5 - Math.atan2(rH, rd));
  const ridgeSky = boxMesh(kit, 16, 2.6, 6.4, kit.mats.glass, 16, rY0 + rH - 1.8, 3.6);
  ridgeSky.rotation.x = slopeAngle * 0.6;
  grp.add(ridgeSky);
  [-30, -8, 6, 30].forEach((sx) => {
    const sk = boxMesh(kit, 6.2, 0.9, 5.2, kit.mats.glass, sx, rY0 + rH * 0.52, rd * 0.48);
    sk.rotation.x = slopeAngle;
    grp.add(sk);
  });

  // Right-side Camo Net Canopy Tent sheltering crates & drums
  const tentX = W * 0.5 + 7.5;
  [10, -10].forEach((tz) => grp.add(boxMesh(kit, 0.7, 13.5, 0.7, kit.mats.wood, tentX + 5.5, P + 6.75, tz)));
  addCamoPatch(kit, grp, tentX, P + 14.5, 0, 15, 24, -1.32, -0.22);
  addCrate(kit, grp, tentX, P, 4, 5.6, 4.4, 4.4, 0.1);
  addDrum(kit, grp, tentX + 2, P, 10, false);

  // Front Fortifications: Left sandbag antenna pit, Center wooden plank barricades + red/olive drums, Right sandbag MG nest!
  addSandbagWall(kit, grp, -W * 0.5 - 4.5, P, 8, 4, 3, Math.PI * 0.5);
  addSandbagWall(kit, grp, -W * 0.5 - 1.0, P, D * 0.5 + 3.4, 3, 3, 0);
  addRadioMast(kit, grp, -W * 0.5 - 5.5, P, 4, 0.55);

  // Center wooden plank barricade + crates + red/olive drums
  grp.add(boxMesh(kit, 16, 6.2, 1.4, kit.mats.wood, -14, P + 3.1, D * 0.5 + 6.8));
  addCrate(kit, grp, -2, P, D * 0.5 + 2.8, 6.2, 4.4, 4.0, 0.05);
  addDrum(kit, grp, 4.2, P, D * 0.5 + 2.8, true);
  addDrum(kit, grp, 8.2, P, D * 0.5 + 2.8, false);

  // Right-front sandbag MG bunker + tripod machine gun + drums
  addSandbagWall(kit, grp, 22, P, D * 0.5 + 6.8, 6, 3, 0);
  addSandbagWall(kit, grp, 36, P, D * 0.5 + 4.4, 4, 3, -0.45);
  // Tripod Heavy Machine Gun silhouette
  grp.add(boxMesh(kit, 5.4, 0.9, 0.9, kit.mats.darkIron, 19, P + 6.2, D * 0.5 + 5.6));
  grp.add(boxMesh(kit, 0.7, 3.6, 0.7, kit.mats.darkIron, 19, P + 4.2, D * 0.5 + 5.6));
  addDrum(kit, grp, 34, P, D * 0.5 + 2.4, true);
  addDrum(kit, grp, 30.2, P, D * 0.5 + 2.4, false);

  return grp;
}

function buildPredio5(kit) {
  // PRÉDIO 5: 5-Story Corner Building — Sandbag 2nd-Floor Balcony + Long 3rd-Floor Iron Balcony + Right Gable Mural
  const grp = new THREE.Group();
  const W = 82, H = 76, D = 36, P = 1.8;

  grp.add(boxMesh(kit, W + 12, P, D + 10, kit.mats.sidewalk, 0, P * 0.5, 1));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p5Side, kit.mats.p5Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p5Front, kit.mats.p5Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Signature 3rd-Floor Long Iron Balcony + 2nd-Floor Fortified Sandbag Parapet Balcony right beneath it!
  addIronBalcony(kit, grp, 0, P + H * 0.52, D * 0.5 + 2.2, 34, 4.4);
  grp.add(boxMesh(kit, 34, 1.4, 4.6, kit.mats.stoneTrim, 0, P + H * 0.27, D * 0.5 + 2.2));
  addSandbagWall(kit, grp, 0, P + H * 0.27 + 0.6, D * 0.5 + 3.2, 8, 3);

  // Parisian Mansard Roof + 6 Front Dormers + 5 Chimneys + 2 Camo Nets + Tall Radio Mast
  const rY0 = P + H - 0.2;
  grp.add(makeMansardRoof(kit, W, D, rY0, 11.5, 8.5));
  [-32, -20, -6, 6, 20, 32].forEach((dx) => addDormer(kit, grp, dx, rY0 + 0.8, D * 0.5 - 0.8, 0.8, 0));
  addDormer(kit, grp, W * 0.5 - 0.8, rY0 + 0.8, 0, 0.8, Math.PI * 0.5);

  [-36, -16, -2, 16, 36].forEach((cx, i) => addChimney(kit, grp, cx, rY0 + 17.0, i % 2 === 0 ? -4 : 2, 10.5, 4));
  addRadioMast(kit, grp, 22, rY0 + 19.0, -2, 1.15);
  addCamoPatch(kit, grp, -14, rY0 + 14.5, 7.5, 20, 13, -1.05, 0.1);
  addCamoPatch(kit, grp, 32, rY0 + 14.5, 6.5, 18, 13, -1.05, -0.14);

  // Ground Fortifications: Twin L-shaped sandbags + corner X-barriers + side crates
  addSandbagWall(kit, grp, -24, P, D * 0.5 + 3.2, 4, 3);
  addSandbagWall(kit, grp, 12, P, D * 0.5 + 3.2, 4, 3);
  addXBarrier(kit, grp, -W * 0.5 - 3.5, P, D * 0.5 + 2.5, 0.35);
  addXBarrier(kit, grp, 29, P, D * 0.5 + 3.8, -0.12);
  addCrate(kit, grp, W * 0.5 + 4.0, P, -4, 6.0, 4.4, 4.8, 0.04);
  addCrate(kit, grp, W * 0.5 + 4.0, P + 4.4, -4, 5.2, 3.6, 4.0, -0.05);

  return grp;
}

function buildPredio6(kit) {
  // PRÉDIO 6: COOPÉRATIVE AGRICOLE / ENTREPÔT — Rusted Corrugated Roof, 2 Ridge Monitors, Loading Dock, Side Awning
  const grp = new THREE.Group();
  const W = 88, H = 29, D = 34, P = 3.6;

  // Raised Concrete Loading Dock Platform running across the entire front + Right Stairs!
  grp.add(boxMesh(kit, W + 8, P, D + 14, kit.mats.sidewalk, 0, P * 0.5, 4));
  grp.add(boxMesh(kit, W + 9, 1.2, D + 15, kit.mats.curb, 0, 0.6, 4));
  for (let s = 0; s < 3; s++) {
    grp.add(boxMesh(kit, 5.5, 1.1, 2.2, kit.mats.sidewalk, W * 0.5 - 2, 0.6 + s * 1.1, D * 0.5 + 11.2 - s * 1.4));
  }

  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p6Side, kit.mats.p6Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p6Front, kit.mats.p6Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Small attached left lean-to annex + wooden utility pole
  grp.add(boxMesh(kit, 10, 16, 18, kit.mats.stoneTrim, -W * 0.5 - 5, P + 8, -2));
  grp.add(boxMesh(kit, 11, 1.4, 20, kit.mats.rustedRoof, -W * 0.5 - 5, P + 16.5, -2));
  grp.add(boxMesh(kit, 0.9, 26, 0.9, kit.mats.wood, -W * 0.5 - 12, 13, 8));
  grp.add(boxMesh(kit, 4.4, 0.6, 0.6, kit.mats.wood, -W * 0.5 - 12, 24, 8));

  // Right-side open wooden awning / lean-to shed roof + metal stovepipe
  const awX = W * 0.5 + 7.5;
  const awRoof = boxMesh(kit, 16, 1.1, D + 2, kit.mats.rustedRoof, awX, P + 15.5, 0);
  awRoof.rotation.z = -0.32;
  grp.add(awRoof);
  [-12, 0, 12].forEach((az) => grp.add(boxMesh(kit, 0.9, 13.5, 0.9, kit.mats.wood, awX + 6.5, P + 6.7, az)));
  grp.add(boxMesh(kit, 1.2, 14, 1.2, kit.mats.zinc, W * 0.5 + 1.8, P + H + 4, 0));

  // Rusted Corrugated Gable Roof + 2 Long Louvered Ridge Monitor Vents
  const rY0 = P + H - 0.2, rH = 14.5;
  grp.add(makeGableRoof(kit, W, D, rY0, rH, kit.mats.rustedRoof, kit.mats.stoneTrim));
  [-18, 18].forEach((mx) => {
    grp.add(boxMesh(kit, 22, 4.2, 8.6, kit.mats.zinc, mx, rY0 + rH + 1.2, 0));
    grp.add(boxMesh(kit, 23.6, 1.0, 9.8, kit.mats.rustedRoof, mx, rY0 + rH + 3.6, 0));
  });

  // 2 Large Draped Camo Nets (far-left slope + front-right eave)
  const rd = D * 0.5 + 2.4;
  const tilt = -Math.atan2(rd, rH);
  addCamoPatch(kit, grp, -32, rY0 + rH * 0.62, 7.0, 22, 16, tilt, 0.14);
  addCamoPatch(kit, grp, 30, rY0 + rH * 0.34, 13.2, 26, 16, tilt, -0.08);
  addCamoPatch(kit, grp, 30, rY0 - 2.2, rd + 0.2, 24, 6.2, -0.15, 0);

  // 4 Sandbag Bunkers along the Loading Dock + Crates + Drums + Barbed Wire
  [-36, -12, 12, 34].forEach((sx) => addSandbagWall(kit, grp, sx, 0.4, D * 0.5 + 11.5, 3, 3));
  addCrate(kit, grp, -20, P, D * 0.5 + 4.0, 5.2, 3.8, 3.8, 0.08);
  addCrate(kit, grp, 6, P, D * 0.5 + 4.0, 5.8, 4.0, 4.0, -0.06);
  addDrum(kit, grp, awX - 2, 0.4, D * 0.5 - 2, false);
  addDrum(kit, grp, awX + 2, 0.4, D * 0.5 - 2, true);
  addBarbedWireRun(kit, grp, W * 0.5 + 9, 0.4, D * 0.5 + 8, 4, -0.2);

  return grp;
}

function buildPredio7(kit) {
  // PRÉDIO 7: Grand Symmetrical Neoclassical French Town Hall (Mairie) — Clock Pediment, Cupola Bell-Tower & French Flag!
  const grp = new THREE.Group();
  const W = 94, H = 50, D = 34, P = 1.8;

  grp.add(boxMesh(kit, W + 14, P, D + 12, kit.mats.sidewalk, 0, P * 0.5, 2));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p7Side, kit.mats.p7Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p7Front, kit.mats.p7Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Projecting Central Classical Pavilion Trim + Steps + French Tricolore Flag!
  for (let s = 0; s < 3; s++) {
    grp.add(boxMesh(kit, 16 + s * 2.4, 0.9, 2.2, kit.mats.stoneTrim, 0, 0.5 + (2 - s) * 0.85, D * 0.5 + 1.8 + s * 1.4));
  }
  addIronBalcony(kit, grp, 0, P + H * 0.36, D * 0.5 + 1.8, 12, 3.4);

  // Iconic French Tricolore Flag (Blue, White, Red) flying from central 2nd-floor balcony!
  const flagG = new THREE.Group();
  flagG.position.set(0, P + H * 0.56, D * 0.5 + 2.8);
  flagG.rotation.x = 0.38;
  flagG.add(boxMesh(kit, 0.5, 11.5, 0.5, kit.mats.wood, 0, 0, 0));
  flagG.add(boxMesh(kit, 2.4, 7.6, 0.4, kit.mats.flagBlue, -2.4, -1.2, 1.2));
  flagG.add(boxMesh(kit, 2.4, 7.6, 0.4, kit.mats.flagWhite, 0, -1.2, 1.2));
  flagG.add(boxMesh(kit, 2.4, 7.6, 0.4, kit.mats.flagRed, 2.4, -1.2, 1.2));
  grp.add(flagG);

  // Central Classical Triangular Pediment crowning "PRÉDIO 7"
  const pedShape = new THREE.Shape();
  pedShape.moveTo(-14, 0);
  pedShape.lineTo(14, 0);
  pedShape.lineTo(0, 7.5);
  pedShape.closePath();
  const pedMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(pedShape, { depth: 3.0, bevelEnabled: false }), kit.mats.stoneTrim);
  pedMesh.position.set(0, P + H - 0.2, D * 0.5 - 1.2);
  grp.add(pedMesh);

  // Main Continuous Mansard Slate Roof + Taller Central Pavilion Roof + Clock Dormer + Cupola Bell-Tower!
  const rY0 = P + H - 0.2;
  grp.add(makeMansardRoof(kit, W, D, rY0, 11.0, 5.5));
  grp.add(makeMansardRoof(kit, 28, D + 2, rY0 + 1.5, 13.5, 5.0));

  // Ornate Stone Clock Pediment with Glowing Crisp Round Clock Face!
  const clkY = rY0 + 10.5;
  grp.add(boxMesh(kit, 9.6, 9.6, 4.4, kit.mats.stoneTrim, 0, clkY, D * 0.5 - 0.6));
  const clkDisc = new THREE.Mesh(kit.geos.clockDisc, kit.mats.clockFace);
  clkDisc.rotation.x = Math.PI * 0.5;
  clkDisc.position.set(0, clkY + 0.4, D * 0.5 + 1.6);
  grp.add(clkDisc);
  // Crisp dark clock hands
  grp.add(boxMesh(kit, 0.5, 2.2, 0.3, kit.mats.darkIron, 0, clkY + 1.1, D * 0.5 + 2.1));
  grp.add(boxMesh(kit, 1.8, 0.45, 0.3, kit.mats.darkIron, 0.7, clkY + 0.4, D * 0.5 + 2.1));

  // Octagonal Slate Cupola Bell-Tower + Spire Finial crowning the Town Hall!
  const cupY = rY0 + 20.0;
  grp.add(boxMesh(kit, 16, 2.4, 14, kit.mats.darkIron, 0, cupY + 1.0, 0)); // roof cresting base
  grp.add(boxMesh(kit, 7.6, 7.6, 7.6, kit.mats.stoneTrim, 0, cupY + 5.2, 0));
  grp.add(boxMesh(kit, 4.2, 4.8, 8.2, kit.mats.glass, 0, cupY + 5.2, 0));
  const dome = new THREE.Mesh(kit.geos.cupolaDome, kit.mats.slateRoof);
  dome.position.set(0, cupY + 8.8, 0);
  const spire = new THREE.Mesh(kit.geos.finial, kit.mats.zinc);
  spire.scale.setScalar(1.35);
  spire.position.set(0, cupY + 15.6, 0);
  grp.add(dome, spire);

  // 8 Symmetrical Dormers + 6 Chimneys + 2 Symmetrical Camo Nets + Left Radio Mast
  [-38, -26, -18, 18, 26, 38].forEach((dx) => addDormer(kit, grp, dx, rY0 + 0.8, D * 0.5 - 0.8, 0.8, 0));
  [-42, -30, -14, 14, 30, 42].forEach((cx) => addChimney(kit, grp, cx, rY0 + 13.5, -2, 8.5, 3));
  addCamoPatch(kit, grp, -24, rY0 + 13.5, 7.0, 18, 11, -1.0, 0.06);
  addCamoPatch(kit, grp, 24, rY0 + 13.5, 7.0, 18, 11, -1.0, -0.06);
  addRadioMast(kit, grp, -28, rY0 + 15.5, -5, 1.05);

  // Symmetrical Ground Fortifications flanking steps
  addSandbagWall(kit, grp, -14, P, D * 0.5 + 3.4, 4, 3);
  addSandbagWall(kit, grp, 14, P, D * 0.5 + 3.4, 4, 3);
  addSandbagWall(kit, grp, -22, P, D * 0.5 + 7.2, 4, 2);
  addSandbagWall(kit, grp, 22, P, D * 0.5 + 7.2, 4, 2);
  addCrate(kit, grp, -32, P, D * 0.5 + 2.8, 5.2, 3.8, 3.6, 0.05);
  addCrate(kit, grp, 32, P, D * 0.5 + 2.8, 5.2, 3.8, 3.6, -0.05);
  addDrum(kit, grp, 37, P, D * 0.5 + 2.8, false);
  addXBarrier(kit, grp, -W * 0.5 - 4.5, P, D * 0.5 + 2.2, 0.35);
  addXBarrier(kit, grp, W * 0.5 + 4.5, P, D * 0.5 + 2.2, -0.35);

  return grp;
}

function buildPredio8(kit) {
  // PRÉDIO 8: Tallest 5-Story Red-Brick & Limestone Barracks — Twin Projecting Pavilions, Roof Sandbags, Draped Camo Hides & Radio Tower!
  const grp = new THREE.Group();
  const W = 90, H = 84, D = 36, P = 1.8;

  grp.add(boxMesh(kit, W + 12, P, D + 12, kit.mats.sidewalk, 0, P * 0.5, 2));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p8Side, kit.mats.p8Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p8Front, kit.mats.p8Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Twin slightly projecting stone end-pavilion corner ribs + central 2nd-floor iron balcony
  addIronBalcony(kit, grp, 0, P + H * 0.28, D * 0.5 + 2.2, 14, 4.2);
  [0.27, 0.52, 0.76].forEach((f) => grp.add(boxMesh(kit, W + 1.2, 1.2, D + 1.2, kit.mats.stoneTrim, 0, P + H * f, 0)));

  // Grand 3-Section Mansard Roof (2 taller end pavilion roofs + center mansard)
  const rY0 = P + H - 0.2;
  grp.add(makeMansardRoof(kit, W, D, rY0, 13.0, 7.5));
  const pL = makeMansardRoof(kit, 22, D + 3, rY0 + 1.5, 14.5, 6.5);
  pL.position.x = -34;
  const pR = makeMansardRoof(kit, 22, D + 3, rY0 + 1.5, 14.5, 6.5);
  pR.position.x = 34;
  grp.add(pL, pR);

  // Dormers + Tall Red-Brick Chimneys + Finials + Tall Radio Communications Tower
  [-34, -14, 0, 14, 34].forEach((dx) => addDormer(kit, grp, dx, rY0 + 1.6, D * 0.5 - 0.2, 0.85, 0));
  [-40, -24, 24, 40].forEach((cx) => addChimney(kit, grp, cx, rY0 + 19.5, -2, 11.5, 3, true));
  addChimney(kit, grp, 4, rY0 + 18.0, -4, 9.0, 2, true);
  addRadioMast(kit, grp, 12, rY0 + 19.5, -3, 1.28);

  // Iconic Roofline Sandbag Positions + Dramatic Draped Camo Net Hides hanging over upper facade!
  addSandbagWall(kit, grp, -14, rY0 + 0.5, D * 0.5 + 0.6, 4, 2);
  addSandbagWall(kit, grp, 14, rY0 + 0.5, D * 0.5 + 0.6, 4, 2);
  addCamoPatch(kit, grp, -6, rY0 + 16.0, 7.0, 22, 14, -1.05, 0.12);
  addCamoPatch(kit, grp, -14, rY0 - 6.5, D * 0.5 + 1.2, 18, 12, -0.06, 0.24);
  addCamoPatch(kit, grp, 14, rY0 - 6.0, D * 0.5 + 1.2, 18, 12, -0.06, -0.22);

  // Ground Fortifications: Corrugated yard perimeter fences + sandbag bunkers + drums/crates
  grp.add(boxMesh(kit, 10, 10.5, 1.4, kit.mats.zinc, -W * 0.5 - 5, P + 5.2, D * 0.5 + 2.0));
  grp.add(boxMesh(kit, 10, 10.5, 1.4, kit.mats.zinc, W * 0.5 + 5, P + 5.2, D * 0.5 + 2.0));
  addSandbagWall(kit, grp, -20, P, D * 0.5 + 3.4, 5, 3);
  addSandbagWall(kit, grp, 20, P, D * 0.5 + 3.4, 5, 3);
  addCrate(kit, grp, -W * 0.5 - 4.5, P, 4, 6.2, 4.4, 4.4, 0.08);
  addDrum(kit, grp, -W * 0.5 - 4.0, P, 11, false);
  addDrum(kit, grp, -W * 0.5 - 4.0, P, 14.8, false);

  return grp;
}

function buildPredio9(kit) {
  // PRÉDIO 9: Parisian Corner Shop Building (MAGASIN GÉNÉRAL / BRASSERIE / PRÉDIO 9) + Rooftop Barbed Wire Perimeter!
  const grp = new THREE.Group();
  const W = 82, H = 56, D = 36, P = 1.8;

  grp.add(boxMesh(kit, W + 10, P, D + 10, kit.mats.sidewalk, 0, P * 0.5, 1));
  const body = new THREE.Mesh(kit.geos.unitBox, [
    kit.mats.p9Side, kit.mats.p9Side, kit.mats.stoneTrim, kit.mats.stoneTrim, kit.mats.p9Front, kit.mats.p9Front,
  ]);
  body.scale.set(W, H, D);
  body.position.set(0, P + H * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  grp.add(body);

  // Floor moldings
  [0.35, 0.67].forEach((f) => grp.add(boxMesh(kit, W + 1.2, 1.1, D + 1.2, kit.mats.stoneTrim, 0, P + H * f, 0)));

  // Mansard Slate & Zinc-Seam Roof + 6 Front Dormers + 2 Side Dormers
  const rY0 = P + H - 0.2;
  grp.add(makeMansardRoof(kit, W, D, rY0, 12.0, 9.0));
  [-32, -18, -4, 12, 28].forEach((dx) => addDormer(kit, grp, dx, rY0 + 0.8, D * 0.5 - 0.8, 0.84, 0));
  [-8, 8].forEach((dz) => addDormer(kit, grp, W * 0.5 - 0.8, rY0 + 0.8, dz, 0.8, Math.PI * 0.5));

  // 3 Tall Stone Chimneys + 1 Olive Camo Net on Left Roof + Signature Rooftop Concertina Barbed Wire!
  addChimney(kit, grp, -35, rY0 + 18.5, -2, 10.5, 4);
  addChimney(kit, grp, 2, rY0 + 18.5, -2, 10.5, 4);
  addChimney(kit, grp, 35, rY0 + 18.5, -2, 10.5, 4);
  addCamoPatch(kit, grp, -22, rY0 + 16.5, 6.2, 22, 14, -1.05, 0.1);

  // Iconic rooftop barbed wire fence strung between the chimneys!
  addBarbedWireRun(kit, grp, -16, rY0 + 21.0, -2, 5, 0);
  addBarbedWireRun(kit, grp, 18, rY0 + 21.0, -2, 5, 0);

  // Ground Fortifications: 2 Sandbag Walls guarding Magasin Général display windows + Olive Ammo Crates
  addSandbagWall(kit, grp, -29, P, D * 0.5 + 3.0, 4, 3);
  addSandbagWall(kit, grp, -8, P, D * 0.5 + 3.0, 4, 3);
  addCrate(kit, grp, 12, P, D * 0.5 + 2.8, 6.2, 4.2, 4.0, 0.04);
  addCrate(kit, grp, W * 0.5 + 3.4, P, 8, 5.4, 4.0, 4.2, -0.05);

  return grp;
}

// ============================================================================
// Public Builder: Adds All 9 Bespoke Stage 1 Buildings in Their Exact Spots!
// ============================================================================

export function addStage1FranceBuildings(cluster, glowSpriteTex) {
  const kit = getKit(glowSpriteTex);

  // Exact balanced 2.5D skyline placement across the 560-unit seamless parallax cluster:
  // Cleanly layered (Front / Mid / Back) with zero collisions against Eiffel Tower (x=156) & Arc de Triomphe (x=402)
  const placements = [
    { fn: buildPredio1, x: 34, z: -8 },     // Prédio 1: Épicerie / Quincaillerie · HQ (Front)
    { fn: buildPredio2, x: 100, z: -60 },   // Prédio 2: Boulangerie / Hotel de la Poste · PC (Mid)
    { fn: buildPredio3, x: 176, z: -108 },  // Prédio 3: 5-Story Parisian Haussmann (Back, tall)
    { fn: buildPredio4, x: 228, z: -10 },   // Prédio 4: Depot de Marchandises (Front)
    { fn: buildPredio5, x: 278, z: -62 },   // Prédio 5: Café de l'Europe / Hotel du Nord (Mid, tall)
    { fn: buildPredio6, x: 326, z: -12 },   // Prédio 6: Coopérative Agricole / Entrepôt (Front)
    { fn: buildPredio7, x: 484, z: -10 },   // Prédio 7: Town Hall / Mairie (Front, grand)
    { fn: buildPredio8, x: 424, z: -62 },   // Prédio 8: Red-Brick Grand Barracks (Mid, tallest)
    { fn: buildPredio9, x: 536, z: -62 },   // Prédio 9: Magasin Général / Brasserie (Mid)
  ];

  for (const item of placements) {
    const bldg = item.fn(kit);
    bldg.position.set(item.x, 0, item.z);
    // Freeze static skyline meshes & skip shadow-map pass for distant horizon (huge CPU+GPU FPS win!)
    bldg.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = false;
        obj.receiveShadow = false;
      }
      obj.updateMatrix();
      obj.matrixAutoUpdate = false;
    });
    cluster.add(bldg);
  }
}
