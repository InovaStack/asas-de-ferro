import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const W = 1120;
const H = 630;
const GROUND_H = 74;
const PLAY_H = H - GROUND_H;
const HALF_W = W * 0.5;
const HALF_H = H * 0.5;
const FOV_DEG = 34;
const CAMERA_Z = HALF_H / Math.tan((FOV_DEG * Math.PI) / 360);

function toX(x) {
  return x - HALF_W;
}

function toY(y) {
  return HALF_H - y;
}

function rgbColor(arr) {
  if (!arr || arr.length < 3) return new THREE.Color(0x28384a);
  return new THREE.Color(arr[0] / 255, arr[1] / 255, arr[2] / 255);
}

function createSkyTexture(top, mid, low) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d");

  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, `rgb(${top[0]}, ${top[1]}, ${top[2]})`);
  grad.addColorStop(0.54, `rgb(${mid[0]}, ${mid[1]}, ${mid[2]})`);
  grad.addColorStop(1, `rgb(${low[0]}, ${low[1]}, ${low[2]})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);

  // Golden atmospheric sun glow near distant horizon
  const sunGlow = g.createRadialGradient(840, 420, 14, 840, 420, 420);
  sunGlow.addColorStop(0, "rgba(255, 232, 175, 0.72)");
  sunGlow.addColorStop(0.32, "rgba(255, 192, 118, 0.36)");
  sunGlow.addColorStop(1, "rgba(255, 160, 90, 0)");
  g.fillStyle = sunGlow;
  g.fillRect(0, 0, 1024, 512);

  // Painted volumetric-look distant sky clouds (sunlit cream tops + slate bottoms)
  for (let i = 0; i < 34; i++) {
    const cx = (i * 173 + 60) % 1024;
    const cy = 65 + ((i * 89) % 270);
    const rw = 85 + (i % 5) * 34;
    const rh = 24 + (i % 4) * 10;

    // Cloud shadow underbelly
    const darkC = g.createRadialGradient(cx, cy + 8, 4, cx, cy + 8, rw * 0.7);
    darkC.addColorStop(0, "rgba(62, 68, 82, 0.24)");
    darkC.addColorStop(1, "rgba(62, 68, 82, 0)");
    g.fillStyle = darkC;
    g.beginPath();
    g.ellipse(cx, cy + 8, rw * 0.75, rh * 0.7, 0, 0, Math.PI * 2);
    g.fill();

    // Sunlit cloud crown
    const lightC = g.createRadialGradient(cx - 10, cy - 4, 4, cx, cy, rw * 0.65);
    lightC.addColorStop(0, "rgba(255, 236, 204, 0.34)");
    lightC.addColorStop(1, "rgba(255, 224, 185, 0)");
    g.fillStyle = lightC;
    g.beginPath();
    g.ellipse(cx, cy - 2, rw * 0.65, rh * 0.65, 0, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCountrysidePBRTextures(stage) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const bg = b.getContext("2d");

  const style = stage.defenseStyle || "bunker";
  const baseHex =
    style === "desert"
      ? "#9c7b4a"
      : style === "winter"
        ? "#b4c0cc"
        : style === "flak"
          ? "#38342e"
          : "#465836";
  const fieldA =
    style === "desert"
      ? "#b5915b"
      : style === "winter"
        ? "#d4e0eb"
        : style === "flak"
          ? "#4a4338"
          : "#566a3d";
  const fieldB =
    style === "desert"
      ? "#806238"
      : style === "winter"
        ? "#7b8896"
        : style === "flak"
          ? "#2a2824"
          : "#354529";
  const hedge =
    style === "desert"
      ? "#634c2c"
      : style === "winter"
        ? "#4d5966"
        : "#24311c";

  g.fillStyle = baseHex;
  g.fillRect(0, 0, 512, 512);
  bg.fillStyle = "#7c7c7c";
  bg.fillRect(0, 0, 512, 512);

  // Patchwork WWII fields & dirt roads
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const x = col * 128;
      const y = row * 128;
      g.fillStyle = (row + col) % 2 === 0 ? fieldA : fieldB;
      g.fillRect(x + 6, y + 6, 116, 116);

      // Furrows / plowed lines
      g.strokeStyle = "rgba(0,0,0,0.08)";
      g.lineWidth = 2;
      bg.strokeStyle = "#929292";
      bg.lineWidth = 2;
      const horiz = (row + col) % 2 === 0;
      for (let k = 14; k < 114; k += 12) {
        g.beginPath();
        bg.beginPath();
        if (horiz) {
          g.moveTo(x + 8, y + k);
          g.lineTo(x + 120, y + k);
          bg.moveTo(x + 8, y + k);
          bg.lineTo(x + 120, y + k);
        } else {
          g.moveTo(x + k, y + 8);
          g.lineTo(x + k, y + 120);
          bg.moveTo(x + k, y + 8);
          bg.lineTo(x + k, y + 120);
        }
        g.stroke();
        bg.stroke();
      }

      // Hedgerow borders
      g.strokeStyle = hedge;
      g.lineWidth = 8;
      g.strokeRect(x + 2, y + 2, 124, 124);
      bg.strokeStyle = "#cfcfcf";
      bg.lineWidth = 7;
      bg.strokeRect(x + 2, y + 2, 124, 124);
    }
  }

  // Organic soil/grass speckle
  for (let i = 0; i < 900; i++) {
    const px = (i * 197) % 512;
    const py = (i * 313) % 512;
    g.fillStyle = i % 3 === 0 ? "rgba(255,245,210,0.06)" : "rgba(18,22,14,0.1)";
    g.fillRect(px, py, 3, 3);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 2);

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(5, 2);

  return { map, bumpMap };
}

function createWaterBumpTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    for (let x = 0; x < 256; x += 24) {
      const shade = 110 + Math.floor(36 * Math.sin((x + y * 2) * 0.14));
      g.fillStyle = `rgb(${shade},${shade},${shade})`;
      g.fillRect(x, y, 18, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 2);
  return tex;
}

function createCityBuildingTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#484542";
  g.fillRect(0, 0, 256, 256);
  // Roof band
  g.fillStyle = "#6e473b";
  g.fillRect(0, 0, 256, 28);
  // Windows lit softly in sunset amber or shadowed
  for (let y = 40; y < 240; y += 26) {
    for (let x = 14; x < 242; x += 24) {
      const lit = ((x * 13 + y * 7) % 11) < 3;
      g.fillStyle = lit ? "#ffcb7d" : "#222428";
      g.fillRect(x, y, 12, 16);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createSoftParticleSpriteTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");

  const lobes =
    kind === "glow"
      ? [[128, 128, 118]]
      : [
          [128, 128, 86],
          [94, 114, 62],
          [160, 118, 58],
          [116, 156, 60],
          [148, 150, 54],
          [126, 92, 54],
        ];

  for (const [cx, cy, r] of lobes) {
    const grad = g.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    if (kind === "fire") {
      grad.addColorStop(0, "rgba(255, 252, 220, 0.98)");
      grad.addColorStop(0.32, "rgba(255, 194, 78, 0.85)");
      grad.addColorStop(0.68, "rgba(255, 86, 28, 0.42)");
      grad.addColorStop(1, "rgba(180, 30, 10, 0)");
    } else if (kind === "cloud") {
      grad.addColorStop(0, "rgba(255, 245, 232, 0.78)");
      grad.addColorStop(0.55, "rgba(220, 214, 206, 0.45)");
      grad.addColorStop(1, "rgba(180, 178, 176, 0)");
    } else if (kind === "glow") {
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.35, "rgba(255, 220, 130, 0.7)");
      grad.addColorStop(1, "rgba(255, 150, 50, 0)");
    } else {
      // Soft smoke puff
      grad.addColorStop(0, "rgba(255, 255, 255, 0.82)");
      grad.addColorStop(0.5, "rgba(215, 215, 220, 0.45)");
      grad.addColorStop(1, "rgba(160, 160, 165, 0)");
    }
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMK1FuselageTextures(liv) {
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = 512;
  colorCanvas.height = 256;
  const ctx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 256;
  const btx = bumpCanvas.getContext("2d");

  // Base military camouflage wrap (top/mid camo + pale grey/slate belly)
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, liv.top || "#657550");
  bg.addColorStop(0.42, liv.mid || "#4a573b");
  bg.addColorStop(0.7, liv.belly || "#8c9684");
  bg.addColorStop(1, liv.mid || "#4a573b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle realistic camo patches
  ctx.fillStyle = liv.mid || "#424d36";
  ctx.globalAlpha = 0.55;
  [
    [40, 20, 95, 58],
    [185, 65, 110, 66],
    [320, 14, 90, 56],
    [110, 155, 120, 54],
    [295, 175, 105, 50],
  ].forEach(([cx, cy, rw, rh]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw * 0.5, rh * 0.5, 0.25, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Rear sky fuselage band (Spitfire Mk-I tactical band)
  ctx.fillStyle = "#cfc9b2";
  ctx.fillRect(368, 0, 22, 256);

  // Soot weathering around nose cowling & exhaust zone
  const soot = ctx.createLinearGradient(65, 0, 185, 0);
  soot.addColorStop(0, "rgba(18, 16, 14, 0.42)");
  soot.addColorStop(1, "rgba(18, 16, 14, 0)");
  ctx.fillStyle = soot;
  ctx.fillRect(65, 45, 120, 166);

  // Panel lines & rivets (both diffuse darkening & bump map)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(16, 20, 16, 0.42)";
  ctx.lineWidth = 1.6;
  btx.strokeStyle = "#363636";
  btx.lineWidth = 2;

  for (let x = 48; x < 480; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 256);
    btx.stroke();
  }
  for (let y = 32; y < 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(512, y);
    btx.stroke();
  }

  // Draw RAF Roundel & "AF · 44" squadron stencil on both flanks (v ≈ 0.25 & 0.75)
  [64, 192].forEach((cy) => {
    // Squadron code "AF" & "44"
    ctx.fillStyle = "rgba(225, 220, 200, 0.86)";
    ctx.font = "900 26px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AF", 268, cy);
    ctx.fillText("44", 342, cy);

    // Roundel
    ctx.fillStyle = "#204070";
    ctx.beginPath();
    ctx.arc(305, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ede6d3";
    ctx.beginPath();
    ctx.arc(305, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b43229";
    ctx.beginPath();
    ctx.arc(305, cy, 6.8, 0, Math.PI * 2);
    ctx.fill();

    // Nose squadron crest
    ctx.fillStyle = "#d9a94b";
    ctx.beginPath();
    ctx.ellipse(178, cy + 4, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.ClampToEdgeWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createMK1WingTexture(liv) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = liv.wing || "#576746";
  ctx.fillRect(0, 0, 256, 256);

  // Subtle wing camo patch
  ctx.fillStyle = liv.mid || "#455238";
  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.ellipse(110, 120, 74, 52, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(195, 70, 50, 38, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Panel lines
  ctx.strokeStyle = "rgba(18, 22, 16, 0.45)";
  ctx.lineWidth = 2;
  for (let i = 32; i < 256; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  // Yellow combat leading edge strip along top (+X)
  ctx.fillStyle = "#e0b63e";
  ctx.fillRect(198, 0, 58, 256);
  ctx.fillStyle = "#b43229";
  ctx.fillRect(204, 80, 46, 12);
  ctx.fillRect(204, 152, 46, 12);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeamGradientTexture() {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0, "rgba(255, 244, 198, 0.92)");
  grad.addColorStop(0.35, "rgba(255, 240, 190, 0.38)");
  grad.addColorStop(0.78, "rgba(255, 236, 185, 0.08)");
  grad.addColorStop(1, "rgba(255, 236, 185, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTarmacTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1f231e";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(14, 16, 14, 0.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.07)";
    ctx.fillRect((i * 53) % 254, (i * 97) % 254, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 2);
  return tex;
}

function drawArcText(ctx, text, cx, cy, radius, startAngle, endAngle, flip = false) {
  ctx.save();
  const len = text.length;
  const step = len > 1 ? (endAngle - startAngle) / (len - 1) : 0;
  for (let i = 0; i < len; i++) {
    const ch = text[i];
    const ang = startAngle + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
    ctx.rotate(ang + (flip ? -Math.PI * 0.5 : Math.PI * 0.5));
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawCoinStar(ctx, x, y, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = x + Math.cos(ang) * r;
    const py = y + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function createMeritCoinTextures() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const btx = b.getContext("2d");

  const cx = 256;
  const cy = 256;

  // 1. Antique Bronze/Gold Metallic Base with radial sheen
  const bg = ctx.createRadialGradient(210, 190, 20, cx, cy, 256);
  bg.addColorStop(0, "#dfbc72");
  bg.addColorStop(0.5, "#ad8644");
  bg.addColorStop(0.85, "#7d5e2c");
  bg.addColorStop(1, "#543d1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  btx.fillStyle = "#707070";
  btx.fillRect(0, 0, 512, 512);

  // Subtle brushed metal patina scratches
  ctx.strokeStyle = "rgba(255, 240, 195, 0.14)";
  ctx.lineWidth = 1.4;
  for (let s = 0; s < 36; s++) {
    const sy = 90 + ((s * 31) % 330);
    ctx.beginPath();
    ctx.moveTo(70 + (s % 5) * 18, sy);
    ctx.lineTo(440 - (s % 4) * 20, sy + ((s % 3) - 1) * 8);
    ctx.stroke();
  }

  // 2. Serrated Coin Outer Rim + Riveted Border
  ctx.strokeStyle = "#3c2a10";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#ecc97d";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  btx.strokeStyle = "#e6e6e6";
  btx.lineWidth = 14;
  btx.beginPath();
  btx.arc(cx, cy, 228, 0, Math.PI * 2);
  btx.stroke();

  // Inner engraved rings
  [184, 152].forEach((r) => {
    ctx.strokeStyle = "#4d3817";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    btx.strokeStyle = "#b8b8b8";
    btx.lineWidth = 3;
    btx.beginPath();
    btx.arc(cx, cy, r, 0, Math.PI * 2);
    btx.stroke();
  });

  // Small embossed stars & rivets on perimeter
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    const rx = cx + Math.cos(ang) * 204;
    const ry = cy + Math.sin(ang) * 204;
    if (i % 3 === 0) {
      ctx.fillStyle = "#f2d388";
      drawCoinStar(ctx, rx, ry, 9, 4);
      ctx.fill();
      btx.fillStyle = "#ffffff";
      drawCoinStar(btx, rx, ry, 9, 4);
      btx.fill();
    } else {
      ctx.fillStyle = "#e3c176";
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Curved Military Stencil Lettering
  ctx.fillStyle = "#2b1d0a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 22px Segoe UI, sans-serif";
  drawArcText(ctx, "INSÍGNIA DE COMBATE", cx, cy, 198, -Math.PI * 0.84, -Math.PI * 0.16, false);
  ctx.font = "900 18px Segoe UI, sans-serif";
  drawArcText(ctx, "MÉRITO MILITAR", cx, cy, 166, -Math.PI * 0.78, -Math.PI * 0.22, false);
  ctx.font = "900 22px Segoe UI, sans-serif";
  drawArcText(ctx, "1944 • ASAS DE FERRO", cx, cy, 198, Math.PI * 0.84, Math.PI * 0.16, true);

  // 4. Sculpted Feathered Wings (Left & Right)
  [-1, 1].forEach((side) => {
    for (let f = 0; f < 5; f++) {
      const len = 135 - f * 16;
      const yOff = -22 + f * 13;
      ctx.fillStyle = f % 2 === 0 ? "#d9b468" : "#9c7838";
      ctx.strokeStyle = "#33220c";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + side * 48, cy + yOff - 5);
      ctx.lineTo(cx + side * (56 + len), cy + yOff - 10 + f * 2);
      ctx.quadraticCurveTo(cx + side * (62 + len), cy + yOff + 5, cx + side * (46 + len * 0.88), cy + yOff + 10);
      ctx.lineTo(cx + side * 44, cy + yOff + 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      btx.fillStyle = "#ececec";
      btx.beginPath();
      btx.moveTo(cx + side * 48, cy + yOff - 5);
      btx.lineTo(cx + side * (56 + len), cy + yOff - 10 + f * 2);
      btx.lineTo(cx + side * 44, cy + yOff + 7);
      btx.closePath();
      btx.fill();
    }
  });

  // 5. Center Blue / White / Red Roundel + Raised 5-Point Star
  ctx.fillStyle = "#d9b86c";
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#204070";
  ctx.beginPath();
  ctx.arc(cx, cy, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#efe8d4";
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#b43229";
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fill();

  // Raised gold-bronze center star
  ctx.fillStyle = "#f4d786";
  ctx.strokeStyle = "#3b280d";
  ctx.lineWidth = 3;
  drawCoinStar(ctx, cx, cy, 31, 13);
  ctx.fill();
  ctx.stroke();

  btx.fillStyle = "#ffffff";
  drawCoinStar(btx, cx, cy, 32, 13);
  btx.fill();

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

class WarbirdScene3DEngine {
  constructor() {
    this.canvas = document.getElementById("threeCanvas");
    this.ready = false;
    this.renderer = null;
    this.scene = null;
    this.camera = null;

    this.composer = null;
    this.bloomPass = null;
    this.waterBumpTex = null;
    this.smokeSpriteTex = null;
    this.fireSpriteTex = null;
    this.cloudSpriteTex = null;
    this.glowSpriteTex = null;
    this.cityTex = null;
    this.coinTextures = null;
    this.lastStageKey = "";
    this.lastLiveryKey = "";
    this.lastBossKey = "";

    this.obstaclePool = [];
    this.enemyPools = {
      scout: [],
      interceptor: [],
      stuka: [],
      heavy_gunship: [],
    };
    this.coinPool = [];
    this.cratePool = [];
    this.bulletPool = [];
    this.rocketPool = [];
    this.particlePool = [];
    this.shockwavePool = [];
    this.debrisPool = [];
    this.cloudPool = [];
    this.distantBomberPool = [];
    this.landmarkPool = [];
    this.airbasePool = [];
    this.searchlightPool = [];
    this.flakPool = [];
    this.runwayStripePool = [];

    this.bgBalloonPool = [];
    this.bgAAPool = [];
    this.bgFighterPool = [];
    this.bgTracerPool = [];
    this.bgBombPool = [];
    this.bgExplosionPool = [];
    this.bgSmokePool = [];
    this.bgGroundFirePool = [];

    this.init();
  }

  init() {
    if (!this.canvas) return;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (_) {
      this.ready = false;
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(W, H, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x7c604c, 1270, 1950);

    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      this.scene.environmentIntensity = 0.18;
      pmrem.dispose();
    } catch (_) {
      // Optional metallic IBL fallback
    }

    this.camera = new THREE.PerspectiveCamera(FOV_DEG, W / H, 80, 4200);
    this.camera.position.set(0, 0, CAMERA_Z);
    this.camera.lookAt(0, 0, 0);

    this.smokeSpriteTex = createSoftParticleSpriteTexture("smoke");
    this.fireSpriteTex = createSoftParticleSpriteTexture("fire");
    this.cloudSpriteTex = createSoftParticleSpriteTexture("cloud");
    this.glowSpriteTex = createSoftParticleSpriteTexture("glow");
    this.cityTex = createCityBuildingTexture();
    this.coinTextures = createMeritCoinTextures();

    this.setupLights();
    this.setupSkyAndGround();
    this.setupBackdropPools();
    this.setupPlayerPlane();
    this.setupBossGroup();

    try {
      this.composer = new EffectComposer(this.renderer);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(W, H);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), 0.28, 0.35, 0.92);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    } catch (_) {
      this.composer = null;
    }

    this.ready = true;
  }

  isReady() {
    return this.ready;
  }

  setVisible(visible) {
    if (!this.canvas) return;
    this.canvas.style.opacity = visible ? "1" : "0";
  }

  setupLights() {
    // Crisp cinematic contrast: rich deep shadows + warm directional sunlight + cool edge rim
    this.hemiLight = new THREE.HemisphereLight(0xffe0b8, 0x161d22, 0.62);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff0d4, 2.05);
    this.sunLight.position.set(280, 480, 480);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.left = -640;
    this.sunLight.shadow.camera.right = 640;
    this.sunLight.shadow.camera.top = 360;
    this.sunLight.shadow.camera.bottom = -360;
    this.sunLight.shadow.camera.near = 120;
    this.sunLight.shadow.camera.far = 1600;
    this.sunLight.shadow.bias = -0.0007;
    this.scene.add(this.sunLight);

    // Cool metallic rim light to carve vibrant aircraft silhouettes cleanly
    this.rimLight = new THREE.DirectionalLight(0x7abfff, 0.95);
    this.rimLight.position.set(-420, 210, -280);
    this.scene.add(this.rimLight);

    // Subtle ground bounce fill
    this.bounceLight = new THREE.DirectionalLight(0xc29054, 0.32);
    this.bounceLight.position.set(40, -340, 120);
    this.scene.add(this.bounceLight);

    this.fxPointLight = new THREE.PointLight(0xff9c42, 0, 660, 1.3);
    this.fxPointLight.position.set(0, 0, 80);
    this.scene.add(this.fxPointLight);
  }

  setupSkyAndGround() {
    const skyGeo = new THREE.PlaneGeometry(3600, 1950);
    this.skyMat = new THREE.MeshBasicMaterial({ depthWrite: false, fog: false });
    this.skyMesh = new THREE.Mesh(skyGeo, this.skyMat);
    this.skyMesh.position.set(0, 95, -1100);
    this.scene.add(this.skyMesh);

    this.groundGroup = new THREE.Group();
    const groundY = toY(PLAY_H);

    this.groundTopMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.05,
      bumpScale: 2.2,
    });
    this.groundSideMat = new THREE.MeshStandardMaterial({
      color: 0x383728,
      roughness: 0.92,
      metalness: 0.05,
    });
    this.runwayMat = new THREE.MeshStandardMaterial({
      map: createTarmacTexture(),
      roughness: 0.68,
      metalness: 0.22,
    });

    // Displaced 3D Rolling Countryside Heightmap behind runway
    const hillGeo = new THREE.PlaneGeometry(2600, 760, 56, 22);
    hillGeo.rotateX(-Math.PI * 0.5);
    const posAttr = hillGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      // Flat near runway/river, rolling hills farther back (-Z)
      const distFactor = Math.max(0, Math.min(1, (-vz - 120) / 360));
      const h =
        distFactor *
        (16 + Math.sin(vx * 0.008) * 14 + Math.cos(vz * 0.015 + vx * 0.004) * 12);
      posAttr.setY(i, h);
    }
    hillGeo.computeVertexNormals();
    this.countrysideMesh = new THREE.Mesh(hillGeo, this.groundTopMat);
    this.countrysideMesh.position.set(0, groundY - 2, -410);
    this.countrysideMesh.receiveShadow = true;
    this.groundGroup.add(this.countrysideMesh);

    // Reflective animated River surface with scrolling water ripples
    this.waterBumpTex = createWaterBumpTexture();
    this.riverMat = new THREE.MeshStandardMaterial({
      color: 0x3d5b73,
      emissive: 0x182a38,
      emissiveIntensity: 0.28,
      bumpMap: this.waterBumpTex,
      bumpScale: 1.4,
      roughness: 0.14,
      metalness: 0.72,
    });
    this.riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(2600, 72), this.riverMat);
    this.riverMesh.rotation.x = -Math.PI * 0.5;
    this.riverMesh.position.set(0, groundY + 1.2, -255);
    this.riverMesh.receiveShadow = true;
    this.groundGroup.add(this.riverMesh);

    const terrainFront = new THREE.Mesh(new THREE.BoxGeometry(2400, GROUND_H, 160), this.groundSideMat);
    terrainFront.position.set(0, groundY - GROUND_H * 0.5 - 4, -20);
    terrainFront.receiveShadow = true;
    this.groundGroup.add(terrainFront);

    const tarmac = new THREE.Mesh(new THREE.BoxGeometry(2400, 4, 150), this.runwayMat);
    tarmac.position.set(0, groundY + 1, -24);
    tarmac.receiveShadow = true;
    this.groundGroup.add(tarmac);

    const chevronMat = new THREE.MeshStandardMaterial({
      color: 0xd4a84f,
      roughness: 0.52,
      metalness: 0.28,
    });
    const edgeLightMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
    const darkCurbMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e18,
      roughness: 0.8,
    });

    for (let i = 0; i < 36; i++) {
      const stripeGroup = new THREE.Group();
      const yellowBlock = new THREE.Mesh(new THREE.BoxGeometry(18, 5, 16), chevronMat);
      yellowBlock.position.set(0, groundY - 2.5, 48);
      yellowBlock.receiveShadow = true;
      const darkBlock = new THREE.Mesh(new THREE.BoxGeometry(18, 5, 16), darkCurbMat);
      darkBlock.position.set(18, groundY - 2.5, 48);
      darkBlock.receiveShadow = true;

      const midDash = new THREE.Mesh(new THREE.BoxGeometry(20, 2, 12), chevronMat);
      midDash.position.set(6, groundY + 2.5, -24);
      midDash.receiveShadow = true;

      stripeGroup.add(yellowBlock, darkBlock, midDash);
      if (i % 3 === 0) {
        const lampNear = new THREE.Mesh(new THREE.SphereGeometry(2.0, 6, 6), edgeLightMat);
        lampNear.position.set(0, groundY + 4, 34);
        const lampFar = new THREE.Mesh(new THREE.SphereGeometry(1.8, 6, 6), edgeLightMat);
        lampFar.position.set(0, groundY + 4, -84);
        stripeGroup.add(lampNear, lampFar);
      }
      this.groundGroup.add(stripeGroup);
      this.runwayStripePool.push(stripeGroup);
    }

    this.scene.add(this.groundGroup);
  }

  setupBackdropPools() {
    // Fluffy textured 3D cloud sprite clusters (no hard polygonal edges)
    for (let i = 0; i < 12; i++) {
      const cg = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.cloudSpriteTex,
            color: 0xe6d4be,
            transparent: true,
            opacity: 0.56,
            depthWrite: false,
          })
        );
        sp.position.set((p - 1) * 0.55, p === 1 ? 0.08 : -0.06, 0);
        sp.scale.set(p === 1 ? 2.1 : 1.5, p === 1 ? 0.95 : 0.72, 1);
        cg.add(sp);
      }
      cg.visible = false;
      this.scene.add(cg);
      this.cloudPool.push(cg);
    }

    for (let i = 0; i < 2; i++) {
      const cluster = new THREE.Group();
      cluster.visible = false;
      this.scene.add(cluster);
      this.landmarkPool.push(cluster);
    }

    // 2 Scrolling WWII Airfield Base Clusters (hangars, tents, trees, sandbags, bridges, watchtower)
    const hangarSteel = new THREE.MeshStandardMaterial({ color: 0x5d645a, roughness: 0.48, metalness: 0.42 });
    const tentMat = new THREE.MeshStandardMaterial({ color: 0x4b533e, roughness: 0.88 });
    const bagMat = new THREE.MeshStandardMaterial({ color: 0x8d7956, roughness: 0.92 });
    const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x6f685a, roughness: 0.85 });
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x2c3c22, roughness: 0.9 });
    const treeMatLight = new THREE.MeshStandardMaterial({ color: 0x3b4d2a, roughness: 0.88 });

    for (let i = 0; i < 2; i++) {
      const base = new THREE.Group();
      for (let h = 0; h < 2; h++) {
        const arch = new THREE.Mesh(
          new THREE.CylinderGeometry(20, 20, 44, 16, 1, false, 0, Math.PI),
          hangarSteel
        );
        arch.rotation.z = Math.PI * 0.5;
        arch.rotation.y = Math.PI * 0.5;
        arch.position.set(170 + h * 92, 0, -135);
        arch.receiveShadow = true;
        arch.castShadow = true;
        base.add(arch);
      }
      for (let t = 0; t < 3; t++) {
        const tent = new THREE.Mesh(new THREE.ConeGeometry(13, 14, 4), tentMat);
        tent.rotation.y = Math.PI * 0.25;
        tent.position.set(55 + t * 34, 7, -120);
        base.add(tent);
      }
      // Hedgerow & riverbank 3D foliage trees
      for (let tr = 0; tr < 14; tr++) {
        const radius = 8 + ((tr * 5) % 6);
        const bush = new THREE.Mesh(
          new THREE.DodecahedronGeometry(radius, 0),
          tr % 2 === 0 ? treeMat : treeMatLight
        );
        bush.scale.set(1.15, 0.88, 1.0);
        bush.position.set(22 + tr * 38, radius * 0.65, tr % 3 === 0 ? -198 : -295 - (tr % 4) * 26);
        bush.castShadow = true;
        base.add(bush);
      }

      const sandbag = new THREE.Mesh(new THREE.TorusGeometry(14, 3.2, 6, 12), bagMat);
      sandbag.rotation.x = Math.PI * 0.5;
      sandbag.position.set(345, 2.5, -112);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(14, 38, 14), hangarSteel);
      tower.position.set(420, 19, -145);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(36, 9, 74), bridgeMat);
      bridge.position.set(280, 3.5, -255);
      base.add(sandbag, tower, bridge);
      this.scene.add(base);
      this.airbasePool.push(base);
    }

    const beamGeo = new THREE.ConeGeometry(46, 680, 14, 1, true);
    beamGeo.translate(0, 340, 0);
    this.beamMat = new THREE.MeshBasicMaterial({
      map: createBeamGradientTexture(),
      color: 0xfff0be,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 4; i++) {
      const beam = new THREE.Mesh(beamGeo, this.beamMat);
      beam.visible = false;
      this.scene.add(beam);
      this.searchlightPool.push(beam);
    }

    const silhouetteMat = new THREE.MeshStandardMaterial({
      color: 0x1c2128,
      roughness: 0.8,
      transparent: true,
      opacity: 0.68,
    });
    for (let i = 0; i < 6; i++) {
      const db = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(38, 6, 8), silhouetteMat);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(10, 2, 48), silhouetteMat);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(7, 10, 3), silhouetteMat);
      tail.position.set(-16, 5, 0);
      db.add(body, wing, tail);
      db.visible = false;
      this.scene.add(db);
      this.distantBomberPool.push(db);
    }
  }

  buildLandmarkGeometry(cluster, landmark) {
    while (cluster.children.length > 0) {
      cluster.remove(cluster.children[0]);
    }
    const baseMat = new THREE.MeshStandardMaterial({
      map: this.cityTex,
      roughness: 0.82,
      metalness: 0.14,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x8a7d65,
      roughness: 0.72,
      metalness: 0.2,
    });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffe29a });

    if (landmark === "france") {
      // Open-lattice 4-leg Eiffel Tower connected seamlessly into observation decks & spire
      const towerMat = new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.58, metalness: 0.45 });
      const legOffsets = [
        [-16, -16, 0.14, -0.14],
        [16, -16, -0.14, -0.14],
        [-16, 16, 0.14, 0.14],
        [16, 16, -0.14, 0.14],
      ];
      for (const [lx, lz, rz, rx] of legOffsets) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 4.2, 134, 6), towerMat);
        leg.position.set(160 + lx * 0.68, 65, lz * 0.68);
        leg.rotation.z = rz;
        leg.rotation.x = rx;
        cluster.add(leg);
      }
      const upperTaper = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 10.5, 132, 4), towerMat);
      upperTaper.position.set(160, 180, 0);
      upperTaper.rotation.y = Math.PI * 0.25;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(2.4, 48, 4), towerMat);
      spire.position.set(160, 266, 0);
      const deck1 = new THREE.Mesh(new THREE.BoxGeometry(36, 6, 36), accentMat);
      deck1.position.set(160, 62, 0);
      const deck2 = new THREE.Mesh(new THREE.BoxGeometry(22, 6, 22), accentMat);
      deck2.position.set(160, 118, 0);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(3.5, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd478 }));
      beacon.position.set(160, 292, 0);
      cluster.add(upperTaper, spire, deck1, deck2, beacon);
    } else if (landmark === "britain") {
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x323b4a, roughness: 0.8 });
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(36, 175, 36), stoneMat);
      shaft.position.set(170, 87.5, 0);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(28, 62, 4), stoneMat);
      roof.position.set(170, 206, 0);
      roof.rotation.y = Math.PI * 0.25;
      const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 38, 16), glowMat);
      clockFace.rotation.x = Math.PI * 0.5;
      clockFace.position.set(170, 152, 0);
      const hall = new THREE.Mesh(new THREE.BoxGeometry(110, 75, 48), stoneMat);
      hall.position.set(245, 37.5, -16);
      cluster.add(shaft, roof, clockFace, hall);
    } else if (landmark === "africa") {
      const sandMat = new THREE.MeshStandardMaterial({ color: 0x7d5d38, roughness: 0.92 });
      const p1 = new THREE.Mesh(new THREE.ConeGeometry(115, 130, 4), sandMat);
      p1.position.set(140, 65, -20);
      p1.rotation.y = Math.PI * 0.25;
      const p2 = new THREE.Mesh(new THREE.ConeGeometry(88, 96, 4), sandMat);
      p2.position.set(300, 48, 12);
      p2.rotation.y = Math.PI * 0.25;
      const p3 = new THREE.Mesh(new THREE.ConeGeometry(64, 72, 4), sandMat);
      p3.position.set(420, 36, -10);
      p3.rotation.y = Math.PI * 0.25;
      cluster.add(p1, p2, p3);
    } else if (landmark === "stalingrad") {
      const ruMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, roughness: 0.88 });
      const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xdce6f0, roughness: 0.7 });
      const f1 = new THREE.Mesh(new THREE.BoxGeometry(130, 88, 52), ruMat);
      f1.position.set(160, 44, 0);
      const fSnow = new THREE.Mesh(new THREE.BoxGeometry(132, 7, 54), snowCapMat);
      fSnow.position.set(160, 91, 0);
      for (let k = 0; k < 3; k++) {
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(8, 11, 135 - k * 14, 10), ruMat);
        stack.position.set(120 + k * 42, 110 - k * 6, -8);
        cluster.add(stack);
      }
      cluster.add(f1, fSnow);
    } else {
      const stone = new THREE.MeshStandardMaterial({ color: 0x2f252b, roughness: 0.85 });
      for (let c = 0; c < 5; c++) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(6, 7, 86, 10), stone);
        col.position.set(130 + c * 28, 43, 0);
        cluster.add(col);
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(142, 22, 34), stone);
      lintel.position.set(186, 96, 0);
      const quadriga = new THREE.Mesh(new THREE.BoxGeometry(36, 22, 18), accentMat);
      quadriga.position.set(186, 116, 0);
      cluster.add(lintel, quadriga);
    }

    for (let b = 0; b < 8; b++) {
      const h = 32 + ((b * 29) % 72);
      const blk = new THREE.Mesh(new THREE.BoxGeometry(48, h, 38), baseMat);
      blk.position.set(28 + b * 66, h * 0.5, -24 - (b % 2) * 32);
      cluster.add(blk);
    }
  }

  setupPlayerPlane() {
    this.playerRoot = new THREE.Group();
    this.playerBodyGroup = new THREE.Group();
    this.playerBodyGroup.scale.setScalar(1.14);
    this.playerRoot.add(this.playerBodyGroup);

    const defaultLiv = {
      id: "spitfire",
      top: "#657550",
      mid: "#4a573b",
      belly: "#8c9684",
      wing: "#576746",
      spinner: "#c8d0aa",
      spinnerTip: "#b6342c",
    };
    const fuseTex = createMK1FuselageTextures(defaultLiv);
    const wingTex = createMK1WingTexture(defaultLiv);

    this.playerFuseMat = new THREE.MeshStandardMaterial({
      map: fuseTex.map,
      bumpMap: fuseTex.bumpMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: fuseTex.map,
      emissiveIntensity: 0.17,
      bumpScale: 0.55,
      roughness: 0.32,
      metalness: 0.36,
    });
    this.playerWingMat = new THREE.MeshStandardMaterial({
      map: wingTex,
      bumpMap: fuseTex.bumpMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: wingTex,
      emissiveIntensity: 0.17,
      bumpScale: 0.35,
      roughness: 0.34,
      metalness: 0.34,
    });
    this.playerSpinnerMat = new THREE.MeshStandardMaterial({
      color: 0xc8d2aa,
      emissive: 0xc8d2aa,
      emissiveIntensity: 0.14,
      roughness: 0.28,
      metalness: 0.45,
    });
    this.playerSpinnerTipMat = new THREE.MeshStandardMaterial({
      color: 0xb6342c,
      emissive: 0xb6342c,
      emissiveIntensity: 0.16,
      roughness: 0.3,
      metalness: 0.38,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1e1a, roughness: 0.38, metalness: 0.72 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0x9c5934, roughness: 0.36, metalness: 0.68 });
    const yellowTipMat = new THREE.MeshStandardMaterial({ color: 0xf0c654, roughness: 0.35, metalness: 0.25 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf2ebd9, roughness: 0.5 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xb6342c, roughness: 0.45 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x204070, roughness: 0.45 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x9ae2f5,
      roughness: 0.08,
      metalness: 0.12,
      transmission: 0.45,
      transparent: true,
      opacity: 0.84,
    });

    // 1. Sculpted Lathe Spitfire MK-1 Fuselage (tail at -30 -> nose cowl at +23)
    const fuseProfile = [
      new THREE.Vector2(1.4, -31),
      new THREE.Vector2(3.6, -24),
      new THREE.Vector2(5.4, -15),
      new THREE.Vector2(7.6, -4),
      new THREE.Vector2(8.4, 5),
      new THREE.Vector2(8.0, 15),
      new THREE.Vector2(6.6, 22),
      new THREE.Vector2(0.0, 23),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 22);
    fuseGeo.rotateZ(-Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, this.playerFuseMat);
    fuseMesh.scale.set(1, 1.06, 0.88);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    this.playerBodyGroup.add(fuseMesh);

    // Belly radiator scoop & chin carburetor intake
    const radScoop = new THREE.Mesh(new THREE.BoxGeometry(13, 4.2, 7.4), darkMetal);
    radScoop.position.set(1, -7.8, 0);
    radScoop.castShadow = true;
    const chinScoop = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, 5.2), darkMetal);
    chinScoop.position.set(16, -6.5, 0);
    this.playerBodyGroup.add(radScoop, chinScoop);

    // 2. Side Copper Exhaust Manifold Stubs (6 staggered pipes on each side!)
    [-1, 1].forEach((side) => {
      for (let e = 0; e < 6; e++) {
        const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 3.4, 7), copperMat);
        stub.position.set(16 - e * 2.1, 1.4, side * 6.8);
        stub.rotation.z = 0.72;
        stub.rotation.x = side * 0.3;
        this.playerBodyGroup.add(stub);
      }
    });

    // 3. Framed Glass Canopy + Pilot Silhouette + Antenna Mast
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(6.6, 16, 12), glassMat);
    canopy.scale.set(1.65, 0.82, 0.68);
    canopy.position.set(-1.5, 7.4, 0);
    canopy.castShadow = true;
    this.playerBodyGroup.add(canopy);

    // Metal canopy rollbars
    [-3.2, 2.2].forEach((rx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.45, 6, 12, Math.PI), darkMetal);
      frame.position.set(rx, 6.2, 0);
      frame.scale.set(0.65, 1, 0.9);
      this.playerBodyGroup.add(frame);
    });

    // Pilot leather helmet + goggles inside cockpit
    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.65 })
    );
    helmet.position.set(-1.2, 8.2, 0);
    const goggles = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.1, 3.0),
      new THREE.MeshStandardMaterial({ color: 0x22262a, metalness: 0.6 })
    );
    goggles.position.set(0.5, 8.5, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 8.5, 6), darkMetal);
    mast.position.set(-10.5, 9.5, 0);
    mast.rotation.z = 0.12;
    this.playerBodyGroup.add(helmet, goggles, mast);

    // 4. Sculpted Elliptical Spitfire Wings + Roundels + Wingtip Lights + 20mm Cannons
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-7, 0);
    wingShape.bezierCurveTo(-10, 14, -9, 34, -2, 39);
    wingShape.bezierCurveTo(4, 41, 9, 34, 10, 18);
    wingShape.bezierCurveTo(10.5, 8, 9, 2, 7, 0);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 2.0,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.55,
      bevelThickness: 0.65,
    });
    // Rotate so flat extruded wing extends along +Z / -Z with airfoil chord along X
    wingGeo.rotateX(Math.PI * 0.5);

    const wingR = new THREE.Mesh(wingGeo, this.playerWingMat);
    wingR.position.set(3.5, -1.6, 3);
    wingR.rotation.x = 0.06;
    wingR.castShadow = true;
    wingR.receiveShadow = true;

    const wingL = new THREE.Mesh(wingGeo, this.playerWingMat);
    wingL.position.set(3.5, -1.6, -3);
    wingL.scale.z = -1;
    wingL.rotation.x = -0.06;
    wingL.castShadow = true;
    wingL.receiveShadow = true;
    this.playerBodyGroup.add(wingR, wingL);

    // Bright yellow leading-edge trim strips + wingtip nav lights
    [1, -1].forEach((side) => {
      const leadTrim = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 25), yellowTipMat);
      leadTrim.position.set(11.2, -2.0, side * 22);
      leadTrim.rotation.y = side * -0.14;
      this.playerBodyGroup.add(leadTrim);

      // RAF upper wing roundel
      const rOuter = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.7, 16), blueMat);
      rOuter.position.set(3.2, -0.2, side * 22);
      const rMid = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.85, 16), whiteMat);
      rMid.position.set(3.2, -0.15, side * 22);
      const rIn = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 1.0, 16), redMat);
      rIn.position.set(3.2, -0.1, side * 22);
      this.playerBodyGroup.add(rOuter, rMid, rIn);

      // Navigation tip light (red port -Z, green starboard +Z)
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 8, 8),
        new THREE.MeshBasicMaterial({ color: side < 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(4.5, 0.5, side * 41.5);
      this.playerBodyGroup.add(navLight);

      // Prominent Twin 20mm Wing Cannons!
      const cannonBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 16, 10), darkMetal);
      cannonBarrel.rotation.z = -Math.PI * 0.5;
      cannonBarrel.position.set(16.5, -2.8, side * 16.5);
      cannonBarrel.castShadow = true;
      const cannonCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 4.5, 10), copperMat);
      cannonCollar.rotation.z = -Math.PI * 0.5;
      cannonCollar.position.set(11.5, -2.8, side * 16.5);
      this.playerBodyGroup.add(cannonBarrel, cannonCollar);
    });

    // 5. Rounded Vertical Tail Fin with Tricolor Flash + Horizontal Tailplanes
    const finShape = new THREE.Shape();
    finShape.moveTo(-6, 0);
    finShape.quadraticCurveTo(-8, 13, -1, 14.5);
    finShape.quadraticCurveTo(5, 12, 6, 0);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 1.4,
      bevelEnabled: true,
      bevelSize: 0.35,
      bevelThickness: 0.35,
    });
    finGeo.translate(0, 0, -0.7);
    const tailFin = new THREE.Mesh(finGeo, this.playerFuseMat);
    tailFin.position.set(-25, 2.2, 0);
    tailFin.castShadow = true;
    this.playerBodyGroup.add(tailFin);

    // Tricolor fin flash (Red / White / Blue)
    [
      { x: -23.5, mat: redMat },
      { x: -25.1, mat: whiteMat },
      { x: -26.7, mat: blueMat },
    ].forEach((bar) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 7.6, 2.3), bar.mat);
      strip.position.set(bar.x, 8.2, 0);
      this.playerBodyGroup.add(strip);
    });

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(10, 1.6, 24), this.playerWingMat);
    hStab.position.set(-25, 1.8, 0);
    hStab.castShadow = true;
    this.playerBodyGroup.add(hStab);

    // 6. Spitfire Nose Spinner Cone + 3-Blade Yellow-Tipped Propeller
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(6.7, 11.5, 18), this.playerSpinnerMat);
    spinner.rotation.z = -Math.PI * 0.5;
    spinner.position.set(25.2, 0, 0);
    spinner.castShadow = true;
    const spinnerCap = new THREE.Mesh(new THREE.ConeGeometry(3.4, 5.2, 14), this.playerSpinnerTipMat);
    spinnerCap.rotation.z = -Math.PI * 0.5;
    spinnerCap.position.set(28.6, 0, 0);
    this.playerBodyGroup.add(spinner, spinnerCap);

    this.playerPropGroup = new THREE.Group();
    this.playerPropGroup.position.set(27.8, 0, 0);
    for (let b = 0; b < 3; b++) {
      const holder = new THREE.Group();
      holder.rotation.x = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.3, 15.5, 3.0), darkMetal);
      blade.position.y = 8.4;
      const yellowTip = new THREE.Mesh(new THREE.BoxGeometry(1.35, 3.4, 2.8), yellowTipMat);
      yellowTip.position.y = 17.5;
      holder.add(blade, yellowTip);
      this.playerPropGroup.add(holder);
    }
    const propBlurDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(19.5, 19.5, 0.5, 24),
      new THREE.MeshBasicMaterial({ color: 0xe6ecdc, transparent: true, opacity: 0.2 })
    );
    propBlurDisc.rotation.z = Math.PI * 0.5;
    this.playerPropGroup.add(propBlurDisc);
    this.playerBodyGroup.add(this.playerPropGroup);

    // Crash Fire Plume shown while player aircraft spirals down in flames
    this.playerCrashFireGroup = new THREE.Group();
    const crashCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(9, 0),
      new THREE.MeshBasicMaterial({
        color: 0xffea8a,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const crashHalo = new THREE.Mesh(
      new THREE.IcosahedronGeometry(16, 0),
      new THREE.MeshBasicMaterial({
        color: 0xff4d22,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.playerCrashFireGroup.add(crashCore, crashHalo);
    this.playerCrashFireGroup.position.set(10, 4, 0);
    this.playerCrashFireGroup.visible = false;
    this.playerBodyGroup.add(this.playerCrashFireGroup);

    // Energy Shield Sphere
    this.playerShieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(40, 22, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0x5ec2f7,
        emissive: 0x1b6ca8,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.32,
      })
    );
    this.playerShieldMesh.scale.set(1.18, 0.85, 1.0);
    this.playerShieldMesh.visible = false;
    this.playerRoot.add(this.playerShieldMesh);

    this.scene.add(this.playerRoot);
  }

  applyLiveryColors(liv) {
    const key = `${liv.id}`;
    if (this.lastLiveryKey === key) return;
    this.lastLiveryKey = key;

    const fuseTex = createMK1FuselageTextures(liv);
    const wingTex = createMK1WingTexture(liv);
    if (this.playerFuseMat.map) this.playerFuseMat.map.dispose();
    if (this.playerFuseMat.bumpMap) this.playerFuseMat.bumpMap.dispose();
    if (this.playerWingMat.map) this.playerWingMat.map.dispose();

    this.playerFuseMat.map = fuseTex.map;
    this.playerFuseMat.emissiveMap = fuseTex.map;
    this.playerFuseMat.bumpMap = fuseTex.bumpMap;
    this.playerFuseMat.needsUpdate = true;

    this.playerWingMat.map = wingTex;
    this.playerWingMat.emissiveMap = wingTex;
    this.playerWingMat.bumpMap = fuseTex.bumpMap;
    this.playerWingMat.needsUpdate = true;

    const spColor = liv.id === "spitfire" ? "#c8d2aa" : liv.spinner;
    this.playerSpinnerMat.color.set(spColor);
    this.playerSpinnerMat.emissive.set(spColor);
    this.playerSpinnerTipMat.color.set(liv.spinnerTip);
    this.playerSpinnerTipMat.emissive.set(liv.spinnerTip);
  }

  createEnemyPlaneGroup(kind) {
    const g = new THREE.Group();
    const isGunship = kind === "heavy_gunship";
    const isStuka = kind === "stuka";
    const isInt = kind === "interceptor";

    const topHex = isGunship ? 0x3a4a57 : isStuka ? 0x7d744d : isInt ? 0x7c2e28 : 0x4f565c;
    const botHex = isGunship ? 0x222b33 : isStuka ? 0x4c472f : isInt ? 0x4a1c18 : 0x2e3338;
    const bodyMat = new THREE.MeshStandardMaterial({
      color: topHex,
      emissive: topHex,
      emissiveIntensity: 0.17,
      roughness: 0.34,
      metalness: 0.38,
    });
    const botMat = new THREE.MeshStandardMaterial({
      color: botHex,
      emissive: botHex,
      emissiveIntensity: 0.15,
      roughness: 0.42,
      metalness: 0.3,
    });
    const redNose = new THREE.MeshStandardMaterial({
      color: 0xb6342c,
      emissive: 0xb6342c,
      emissiveIntensity: 0.18,
      roughness: 0.32,
    });
    const glass = new THREE.MeshStandardMaterial({ color: 0x90d0e0, roughness: 0.12, metalness: 0.45 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x16181b, roughness: 0.42, metalness: 0.65 });

    const scale = isGunship ? 1.24 : isInt ? 0.94 : 1.04;
    g.scale.set(scale, scale, scale);

    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 4.2, 42, 12), bodyMat);
    fuse.rotation.z = Math.PI * 0.5;
    fuse.castShadow = true;
    g.add(fuse);

    const canopy = new THREE.Mesh(new THREE.SphereGeometry(5.8, 12, 8), glass);
    canopy.scale.set(1.45, 0.8, 0.72);
    canopy.position.set(-2, 6.2, 0);
    g.add(canopy);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(15, 2.2, isGunship ? 66 : 54), botMat);
    wing.position.set(-3, -1.5, 0);
    wing.castShadow = true;
    g.add(wing);

    if (isStuka) {
      [-14, 14].forEach((zOff) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(6, 9, 4), darkMetal);
        leg.position.set(-5, -8, zOff);
        g.add(leg);
      });
    }

    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(11, 13, 2), bodyMat);
    tailFin.position.set(19, 7, 0);
    tailFin.rotation.z = -0.2;
    tailFin.castShadow = true;
    g.add(tailFin);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(6.6, 10, 12), redNose);
    nose.rotation.z = Math.PI * 0.5;
    nose.position.set(-24, 0, 0);
    nose.castShadow = true;
    g.add(nose);

    const prop = new THREE.Group();
    prop.position.set(-29, 0, 0);
    const bladeA = new THREE.Mesh(new THREE.BoxGeometry(1.2, 26, 2.2), darkMetal);
    const bladeB = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 26), darkMetal);
    prop.add(bladeA, bladeB);
    g.add(prop);

    g.userData = { bodyMat, botMat, prop, baseTopHex: topHex, baseBotHex: botHex };
    g.visible = false;
    this.scene.add(g);
    return g;
  }

  getEnemyMesh(kind, idx) {
    const k = this.enemyPools[kind] ? kind : "scout";
    const pool = this.enemyPools[k];
    while (pool.length <= idx) {
      pool.push(this.createEnemyPlaneGroup(k));
    }
    return pool[idx];
  }

  setupBossGroup() {
    this.bossGroup = new THREE.Group();
    this.bossTopMat = new THREE.MeshStandardMaterial({
      color: 0x4e5946,
      emissive: 0x4e5946,
      emissiveIntensity: 0.16,
      roughness: 0.34,
      metalness: 0.38,
    });
    this.bossBotMat = new THREE.MeshStandardMaterial({
      color: 0x2b3228,
      emissive: 0x2b3228,
      emissiveIntensity: 0.14,
      roughness: 0.42,
      metalness: 0.32,
    });
    this.bossAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd4a84f,
      emissive: 0x4a3208,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.4,
    });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x99d9f0, roughness: 0.1, metalness: 0.45 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.42, metalness: 0.65 });

    const mainHull = new THREE.Mesh(new THREE.CylinderGeometry(18, 13, 128, 18), this.bossTopMat);
    mainHull.rotation.z = Math.PI * 0.5;
    mainHull.castShadow = true;
    mainHull.receiveShadow = true;
    this.bossGroup.add(mainHull);

    const bellyArmor = new THREE.Mesh(new THREE.BoxGeometry(92, 12, 24), this.bossBotMat);
    bellyArmor.position.set(2, -13, 0);
    bellyArmor.castShadow = true;
    this.bossGroup.add(bellyArmor);

    const noseDome = new THREE.Mesh(new THREE.SphereGeometry(18, 16, 12), glassMat);
    noseDome.scale.set(1.25, 0.9, 0.9);
    noseDome.position.set(-64, 0, 0);
    this.bossGroup.add(noseDome);

    const flightDeck = new THREE.Mesh(new THREE.BoxGeometry(28, 11, 18), glassMat);
    flightDeck.position.set(-40, 15, 0);
    this.bossGroup.add(flightDeck);

    const bigWing = new THREE.Mesh(new THREE.BoxGeometry(36, 5, 196), this.bossTopMat);
    bigWing.position.set(-4, -2, 0);
    bigWing.castShadow = true;
    bigWing.receiveShadow = true;
    this.bossGroup.add(bigWing);

    const fin = new THREE.Mesh(new THREE.BoxGeometry(26, 36, 5), this.bossTopMat);
    fin.position.set(56, 20, 0);
    fin.rotation.z = -0.18;
    fin.castShadow = true;
    const hTail = new THREE.Mesh(new THREE.BoxGeometry(18, 4, 68), this.bossBotMat);
    hTail.position.set(54, 4, 0);
    hTail.castShadow = true;
    this.bossGroup.add(fin, hTail);

    this.bossCoreShield = new THREE.Mesh(
      new THREE.TorusGeometry(24, 3, 10, 26),
      new THREE.MeshBasicMaterial({ color: 0x5ec2f7, transparent: true, opacity: 0.72 })
    );
    this.bossCoreShield.position.set(-8, 0, 24);
    this.bossGroup.add(this.bossCoreShield);

    this.bossPodMeshes = [];
    for (let i = 0; i < 3; i++) {
      const podGroup = new THREE.Group();
      const housingMat = new THREE.MeshStandardMaterial({
        color: 0x3a4048,
        emissive: 0x802216,
        emissiveIntensity: 0.45,
        roughness: 0.4,
        metalness: 0.45,
      });
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 26, 12), housingMat);
      pod.rotation.z = Math.PI * 0.5;
      pod.castShadow = true;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(16, 2.2, 8, 22),
        new THREE.MeshBasicMaterial({ color: 0xff5c4d })
      );
      ring.position.z = 16;
      const prop = new THREE.Group();
      prop.position.set(-14, 0, 0);
      prop.add(
        new THREE.Mesh(new THREE.BoxGeometry(1.5, 32, 2.6), darkMetal),
        new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.6, 32), darkMetal)
      );
      podGroup.add(pod, ring, prop);
      podGroup.userData = { housingMat, ring, prop };
      this.bossGroup.add(podGroup);
      this.bossPodMeshes.push(podGroup);
    }

    this.bossGroup.visible = false;
    this.scene.add(this.bossGroup);
  }

  getObstacleGroup(idx) {
    while (this.obstaclePool.length <= idx) {
      const g = new THREE.Group();

      const towerMat = new THREE.MeshStandardMaterial({ color: 0x5c6456, roughness: 0.78, metalness: 0.16 });
      const lipMat = new THREE.MeshStandardMaterial({ color: 0x424a3e, roughness: 0.65, metalness: 0.25 });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0xd4a84f,
        emissive: 0x382805,
        emissiveIntensity: 0.28,
        roughness: 0.4,
      });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1c19, roughness: 0.5, metalness: 0.5 });

      const topShaft = new THREE.Mesh(new THREE.BoxGeometry(66, 1, 56), towerMat);
      topShaft.castShadow = true;
      topShaft.receiveShadow = true;
      const topLip = new THREE.Mesh(new THREE.BoxGeometry(78, 28, 66), lipMat);
      topLip.castShadow = true;
      topLip.receiveShadow = true;
      const topBand = new THREE.Mesh(new THREE.BoxGeometry(79, 5, 67), accentMat);

      const botShaft = new THREE.Mesh(new THREE.BoxGeometry(66, 1, 56), towerMat);
      botShaft.castShadow = true;
      botShaft.receiveShadow = true;
      const botLip = new THREE.Mesh(new THREE.BoxGeometry(78, 28, 66), lipMat);
      botLip.castShadow = true;
      botLip.receiveShadow = true;
      const botBand = new THREE.Mesh(new THREE.BoxGeometry(79, 5, 67), accentMat);
      const barrelL = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 4), darkMat);
      const barrelR = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 4), darkMat);

      const barGroup = new THREE.Group();
      const barMat = new THREE.MeshStandardMaterial({ color: 0x735638, roughness: 0.72, metalness: 0.18 });
      const barSlab = new THREE.Mesh(new THREE.BoxGeometry(22, 1, 44), barMat);
      barSlab.castShadow = true;
      const barStripe = new THREE.Mesh(new THREE.BoxGeometry(23, 1, 45), accentMat);
      barGroup.add(barSlab, barStripe);

      const patrolPlane = this.createEnemyPlaneGroup("scout");
      this.scene.remove(patrolPlane);
      patrolPlane.scale.set(0.84, 0.84, 0.84);

      g.add(
        topShaft,
        topLip,
        topBand,
        botShaft,
        botLip,
        botBand,
        barrelL,
        barrelR,
        barGroup,
        patrolPlane
      );

      g.userData = {
        towerMat,
        lipMat,
        accentMat,
        barMat,
        topShaft,
        topLip,
        topBand,
        botShaft,
        botLip,
        botBand,
        barrelL,
        barrelR,
        barGroup,
        patrolPlane,
      };
      g.visible = false;
      this.scene.add(g);
      this.obstaclePool.push(g);
    }
    return this.obstaclePool[idx];
  }

  getCoinMesh(idx) {
    while (this.coinPool.length <= idx) {
      const edgeMat = new THREE.MeshStandardMaterial({
        color: 0xc99c4a,
        emissive: 0x6b470c,
        emissiveIntensity: 0.25,
        roughness: 0.26,
        metalness: 0.88,
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: this.coinTextures.map,
        bumpMap: this.coinTextures.bumpMap,
        bumpScale: 0.9,
        emissive: 0xffffff,
        emissiveMap: this.coinTextures.map,
        emissiveIntensity: 0.22,
        roughness: 0.28,
        metalness: 0.82,
      });

      const coin = new THREE.Group();
      // Serrated milled edge cylinder (28 fluted teeth look)
      const edge = new THREE.Mesh(new THREE.CylinderGeometry(14.6, 14.6, 3.6, 28), edgeMat);
      edge.rotation.x = Math.PI * 0.5;
      edge.castShadow = true;

      const frontFace = new THREE.Mesh(new THREE.CircleGeometry(14.1, 28), faceMat);
      frontFace.position.z = 1.95;

      const backFace = new THREE.Mesh(new THREE.CircleGeometry(14.1, 28), faceMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -1.95;

      // Clean luminous golden shimmer aura behind medallion
      const aura = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowSpriteTex,
          color: 0xffe488,
          transparent: true,
          opacity: 0.48,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      aura.scale.set(44, 44, 1);

      coin.add(edge, frontFace, backFace, aura);
      coin.userData = { aura };
      coin.visible = false;
      this.scene.add(coin);
      this.coinPool.push(coin);
    }
    return this.coinPool[idx];
  }

  getCrateMesh(idx) {
    while (this.cratePool.length <= idx) {
      const grp = new THREE.Group();
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x5ec2f7,
        emissive: 0x164a70,
        emissiveIntensity: 0.45,
        roughness: 0.28,
        metalness: 0.5,
      });
      const box = new THREE.Mesh(new THREE.OctahedronGeometry(12, 0), coreMat);
      box.castShadow = true;
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(16, 1.6, 8, 22), ringMat);
      grp.add(box, ring);
      grp.userData = { coreMat, ringMat, box, ring };
      grp.visible = false;
      this.scene.add(grp);
      this.cratePool.push(grp);
    }
    return this.cratePool[idx];
  }

  getBulletMesh(idx) {
    while (this.bulletPool.length <= idx) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffe588,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(new THREE.BoxGeometry(19, 4.2, 4.2), mat);
      m.visible = false;
      this.scene.add(m);
      this.bulletPool.push(m);
    }
    return this.bulletPool[idx];
  }

  getRocketMesh(idx) {
    while (this.rocketPool.length <= idx) {
      const grp = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd9d4c5, roughness: 0.35, metalness: 0.55 });
      const tipMat = new THREE.MeshStandardMaterial({ color: 0xc9483b, roughness: 0.4 });
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa83b });

      const body = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 16, 10), bodyMat);
      body.rotation.z = Math.PI * 0.5;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(3.8, 8, 10), tipMat);
      tip.rotation.z = -Math.PI * 0.5;
      tip.position.x = 12;
      const flame = new THREE.Mesh(new THREE.SphereGeometry(4.8, 8, 8), flameMat);
      flame.position.x = -10;
      grp.add(body, tip, flame);
      grp.userData = { bodyMat, tipMat, flame };
      grp.visible = false;
      this.scene.add(grp);
      this.rocketPool.push(grp);
    }
    return this.rocketPool[idx];
  }

  getParticleMesh(idx) {
    while (this.particlePool.length <= idx) {
      const mat = new THREE.SpriteMaterial({
        map: this.fireSpriteTex,
        color: 0xffae42,
        transparent: true,
        opacity: 1,
        depthWrite: false,
      });
      const m = new THREE.Sprite(mat);
      m.visible = false;
      this.scene.add(m);
      this.particlePool.push(m);
    }
    return this.particlePool[idx];
  }

  getShockwaveMesh(idx) {
    while (this.shockwavePool.length <= idx) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffc864,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(new THREE.RingGeometry(0.76, 1.0, 26), mat);
      m.visible = false;
      this.scene.add(m);
      this.shockwavePool.push(m);
    }
    return this.shockwavePool[idx];
  }

  getDebrisMesh(idx) {
    while (this.debrisPool.length <= idx) {
      const grp = new THREE.Group();
      const metalMat = new THREE.MeshStandardMaterial({
        color: 0x4f565c,
        emissive: 0x6e2006,
        emissiveIntensity: 0.72,
        roughness: 0.44,
        metalness: 0.5,
      });
      const chunk = new THREE.Mesh(new THREE.BoxGeometry(18, 6, 9), metalMat);
      chunk.castShadow = true;

      const fireCoreMat = new THREE.MeshBasicMaterial({
        color: 0xfff0a0,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const fireCore = new THREE.Mesh(new THREE.IcosahedronGeometry(6.8, 0), fireCoreMat);

      const fireHaloMat = new THREE.MeshBasicMaterial({
        color: 0xff5a22,
        transparent: true,
        opacity: 0.84,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const fireHalo = new THREE.Mesh(new THREE.IcosahedronGeometry(11.8, 0), fireHaloMat);

      grp.add(chunk, fireCore, fireHalo);
      grp.userData = { metalMat, chunk, fireCore, fireHalo };
      grp.visible = false;
      this.scene.add(grp);
      this.debrisPool.push(grp);
    }
    return this.debrisPool[idx];
  }

  getFlakMesh(idx) {
    while (this.flakPool.length <= idx) {
      const mat = new THREE.SpriteMaterial({
        map: this.smokeSpriteTex,
        color: 0x26262a,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const m = new THREE.Sprite(mat);
      m.visible = false;
      this.scene.add(m);
      this.flakPool.push(m);
    }
    return this.flakPool[idx];
  }

  getBgBalloonMesh(idx) {
    while (this.bgBalloonPool.length <= idx) {
      const grp = new THREE.Group();
      const silverMat = new THREE.MeshStandardMaterial({
        color: 0xc2c8cc,
        emissive: 0x3b4046,
        emissiveIntensity: 0.18,
        roughness: 0.36,
        metalness: 0.52,
      });
      const hull = new THREE.Mesh(new THREE.SphereGeometry(22, 16, 12), silverMat);
      hull.scale.set(1.55, 0.72, 0.72);
      grp.add(hull);

      for (let f = 0; f < 4; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(12, 11, 2), silverMat);
        fin.position.set(-24, 0, 0);
        fin.rotation.x = (f * Math.PI) / 2;
        grp.add(fin);
      }

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 340, 4),
        new THREE.MeshBasicMaterial({ color: 0x202428, transparent: true, opacity: 0.48 })
      );
      cable.position.set(0, -172, 0);
      grp.add(cable);

      grp.visible = false;
      this.scene.add(grp);
      this.bgBalloonPool.push(grp);
    }
    return this.bgBalloonPool[idx];
  }

  getBgAAMesh(idx) {
    while (this.bgAAPool.length <= idx) {
      const grp = new THREE.Group();
      const bagMat = new THREE.MeshStandardMaterial({ color: 0x6e6045, roughness: 0.9 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0x292d2a, roughness: 0.45, metalness: 0.6 });
      const base = new THREE.Mesh(new THREE.TorusGeometry(11, 3, 6, 12), bagMat);
      base.rotation.x = Math.PI * 0.5;
      const turret = new THREE.Group();
      const shield = new THREE.Mesh(new THREE.BoxGeometry(10, 7, 8), metalMat);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 22, 8), metalMat);
      barrel.position.set(0, 12, 0);
      const flash = new THREE.Mesh(
        new THREE.SphereGeometry(5.5, 8, 8),
        new THREE.MeshBasicMaterial({
          color: 0xffd26a,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      flash.position.set(0, 23, 0);
      flash.visible = false;
      turret.add(shield, barrel, flash);
      grp.add(base, turret);
      grp.userData = { turret, flash };
      grp.visible = false;
      this.scene.add(grp);
      this.bgAAPool.push(grp);
    }
    return this.bgAAPool[idx];
  }

  getBgFighterMesh(idx) {
    while (this.bgFighterPool.length <= idx) {
      const grp = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: 0x4f5a44,
        emissive: 0x242a1e,
        emissiveIntensity: 0.2,
        roughness: 0.4,
        metalness: 0.35,
      });
      const fuse = new THREE.Mesh(new THREE.BoxGeometry(28, 5, 5), mat);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(9, 1.5, 34), mat);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(7, 8, 1.6), mat);
      tail.position.set(-12, 4, 0);
      const fire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(7, 0),
        new THREE.MeshBasicMaterial({
          color: 0xff702b,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      fire.visible = false;
      grp.add(fuse, wing, tail, fire);
      grp.userData = { mat, fire };
      grp.visible = false;
      this.scene.add(grp);
      this.bgFighterPool.push(grp);
    }
    return this.bgFighterPool[idx];
  }

  getBgTracerMesh(idx) {
    while (this.bgTracerPool.length <= idx) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffe47a,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(new THREE.BoxGeometry(18, 2.2, 2.2), mat);
      m.visible = false;
      this.scene.add(m);
      this.bgTracerPool.push(m);
    }
    return this.bgTracerPool[idx];
  }

  getBgBombMesh(idx) {
    while (this.bgBombPool.length <= idx) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(4.2, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.4, metalness: 0.6 })
      );
      m.scale.set(0.75, 1.65, 0.75);
      m.visible = false;
      this.scene.add(m);
      this.bgBombPool.push(m);
    }
    return this.bgBombPool[idx];
  }

  getBgExplosionMesh(idx) {
    while (this.bgExplosionPool.length <= idx) {
      const grp = new THREE.Group();
      const core = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.fireSpriteTex,
          color: 0xfff0aa,
          transparent: true,
          opacity: 0.98,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      core.scale.set(36, 36, 1);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowSpriteTex,
          color: 0xff6828,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(58, 58, 1);
      grp.add(core, halo);
      grp.userData = { core, halo };
      grp.visible = false;
      this.scene.add(grp);
      this.bgExplosionPool.push(grp);
    }
    return this.bgExplosionPool[idx];
  }

  getBgSmokeMesh(idx) {
    while (this.bgSmokePool.length <= idx) {
      const mat = new THREE.SpriteMaterial({
        map: this.smokeSpriteTex,
        color: 0x2c2e32,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      });
      const m = new THREE.Sprite(mat);
      m.visible = false;
      this.scene.add(m);
      this.bgSmokePool.push(m);
    }
    return this.bgSmokePool[idx];
  }

  getBgGroundFireMesh(idx) {
    while (this.bgGroundFirePool.length <= idx) {
      const m = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.fireSpriteTex,
          color: 0xff7b2e,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      m.scale.set(28, 36, 1);
      m.visible = false;
      this.scene.add(m);
      this.bgGroundFirePool.push(m);
    }
    return this.bgGroundFirePool[idx];
  }

  syncStageTheme(stage) {
    const key = `${stage.id}-${stage.landmark}-${stage.defenseStyle}`;
    if (this.lastStageKey === key) return;
    this.lastStageKey = key;

    if (this.skyMat.map) this.skyMat.map.dispose();
    this.skyMat.map = createSkyTexture(stage.skyTop, stage.skyMid, stage.skyLow);
    this.skyMat.needsUpdate = true;

    const pbrTerrain = createCountrysidePBRTextures(stage);
    if (this.groundTopMat.map) this.groundTopMat.map.dispose();
    if (this.groundTopMat.bumpMap) this.groundTopMat.bumpMap.dispose();
    this.groundTopMat.map = pbrTerrain.map;
    this.groundTopMat.bumpMap = pbrTerrain.bumpMap;
    this.groundTopMat.needsUpdate = true;

    this.groundSideMat.color.set(stage.groundMain);
    this.hemiLight.color.copy(rgbColor(stage.skyMid)).lerp(new THREE.Color(0xffffff), 0.28);
    this.hemiLight.groundColor.set(stage.groundMain);
    this.beamMat.opacity = Math.max(0.18, (stage.searchlightAlpha || 0.14) * 1.4);

    if (this.scene.fog) {
      this.scene.fog.color.copy(rgbColor(stage.skyLow)).lerp(rgbColor(stage.skyMid), 0.35);
    }

    for (const cluster of this.landmarkPool) {
      this.buildLandmarkGeometry(cluster, stage.landmark);
    }
  }

  getDefenseHex(style) {
    if (style === "desert") return { tower: 0xa68452, lip: 0x6b5234, accent: 0xc9483b };
    if (style === "winter") return { tower: 0x6b7885, lip: 0x3b444d, accent: 0x58b4e6 };
    if (style === "blitz") return { tower: 0x454d59, lip: 0x2c323b, accent: 0xe6a139 };
    if (style === "flak") return { tower: 0x444247, lip: 0x262429, accent: 0xe05344 };
    return { tower: 0x5c6456, lip: 0x3f473a, accent: 0xd4a84f };
  }

  render(snapshot) {
    if (!this.ready || !snapshot) return;

    const {
      stage,
      elapsed,
      shakeX = 0,
      shakeY = 0,
      groundOffset = 0,
      skylineOffset = 0,
      plane,
      isDying = false,
      planeDestroyed = false,
      livery,
      hasShield,
      invulnTimer,
      activeMode,
      clouds = [],
      distantBombers = [],
      searchlights = [],
      flakBursts = [],
      obstacles = [],
      enemies = [],
      collectibles = [],
      playerBullets = [],
      enemyBullets = [],
      particles = [],
      debris = [],
      bgWar = null,
    } = snapshot;

    this.camera.position.set(shakeX * 0.7, -shakeY * 0.7, CAMERA_Z);
    this.syncStageTheme(stage);
    this.applyLiveryColors(livery);

    // Runway stripes scrolling
    const stripeCycle = 36 * 36;
    for (let i = 0; i < this.runwayStripePool.length; i++) {
      const worldX = (((i * 36 - groundOffset * 1.4) % stripeCycle) + stripeCycle) % stripeCycle - 650;
      this.runwayStripePool[i].position.x = worldX;
    }

    // Parallax 3D landmarks & Airfield base clusters
    const landmarkCycle = 560;
    const baseOffset = -(skylineOffset % landmarkCycle);
    for (let i = 0; i < this.landmarkPool.length; i++) {
      const cluster = this.landmarkPool[i];
      cluster.visible = true;
      cluster.position.set(toX(baseOffset + i * landmarkCycle), toY(PLAY_H), -340);
    }
    const airbaseOffset = -((groundOffset * 1.4 + skylineOffset * 0.8) % landmarkCycle);
    for (let i = 0; i < this.airbasePool.length; i++) {
      this.airbasePool[i].position.set(toX(airbaseOffset + i * landmarkCycle), toY(PLAY_H), 0);
    }

    // Scroll water ripple normal/bump & countryside PBR texture seamlessly
    if (this.waterBumpTex) {
      this.waterBumpTex.offset.x = (groundOffset * 0.0028) % 1;
      this.waterBumpTex.offset.y = (elapsed * 0.04) % 1;
    }
    if (this.groundTopMat.map) {
      const uvOffset = (skylineOffset * 0.0018) % 1;
      this.groundTopMat.map.offset.x = uvOffset;
      if (this.groundTopMat.bumpMap) this.groundTopMat.bumpMap.offset.x = uvOffset;
    }

    // 3D clouds (soft textured sprites)
    for (let i = 0; i < this.cloudPool.length; i++) {
      const cm = this.cloudPool[i];
      if (i < clouds.length) {
        const c = clouds[i];
        cm.visible = true;
        cm.position.set(toX(c.x), toY(c.y), -180 - (i % 3) * 55);
        cm.scale.set(c.w * 0.44, c.h * 0.72, 1);
      } else {
        cm.visible = false;
      }
    }

    // Distant bombers
    for (let i = 0; i < this.distantBomberPool.length; i++) {
      const db = this.distantBomberPool[i];
      if (i < distantBombers.length) {
        const b = distantBombers[i];
        db.visible = true;
        db.position.set(toX(b.x), toY(b.y), -420);
        db.scale.setScalar(b.scale * 1.15);
      } else {
        db.visible = false;
      }
    }

    // Searchlights
    for (let i = 0; i < this.searchlightPool.length; i++) {
      const sl = this.searchlightPool[i];
      if (i < searchlights.length && snapshot.fxEnabled !== false) {
        const s = searchlights[i];
        sl.visible = true;
        sl.position.set(toX(s.x), toY(PLAY_H), -240);
        sl.rotation.z = -s.angle;
      } else {
        sl.visible = false;
      }
    }

    // Flak bursts
    for (let i = 0; i < this.flakPool.length; i++) {
      this.flakPool[i].visible = false;
    }
    for (let i = 0; i < flakBursts.length; i++) {
      const fm = this.getFlakMesh(i);
      const f = flakBursts[i];
      const p = f.life / f.maxLife;
      fm.visible = true;
      fm.position.set(toX(f.x), toY(f.y), -110);
      fm.scale.setScalar(f.radius * (2.2 + p * 2.4));
      fm.material.map = p < 0.25 ? this.fireSpriteTex : this.smokeSpriteTex;
      fm.material.color.setHex(p < 0.25 ? 0xffd270 : 0x2a2b2f);
      fm.material.opacity = Math.max(0.08, (1 - p) * 0.78);
    }

    // Living Background WWII Battlefield (Balloons, AA Turrets, Dogfighters, Bombs & Fires)
    for (const m of this.bgBalloonPool) m.visible = false;
    for (const m of this.bgAAPool) m.visible = false;
    for (const m of this.bgFighterPool) m.visible = false;
    for (const m of this.bgTracerPool) m.visible = false;
    for (const m of this.bgBombPool) m.visible = false;
    for (const m of this.bgExplosionPool) m.visible = false;
    for (const m of this.bgSmokePool) m.visible = false;
    for (const m of this.bgGroundFirePool) m.visible = false;

    if (bgWar && snapshot.fxEnabled !== false) {
      const balloons = bgWar.balloons || [];
      for (let i = 0; i < balloons.length; i++) {
        const bl = balloons[i];
        const bm = this.getBgBalloonMesh(i);
        bm.visible = true;
        bm.position.set(toX(bl.x), toY(bl.y + Math.sin(bl.phase) * 7), bl.z || -160);
        bm.rotation.z = Math.sin(bl.phase * 0.8) * 0.08;
        bm.scale.setScalar(bl.scale || 1);
      }

      const aaList = bgWar.aaBatteries || [];
      for (let i = 0; i < aaList.length; i++) {
        const aa = aaList[i];
        const am = this.getBgAAMesh(i);
        am.visible = true;
        am.position.set(toX(aa.x), toY(PLAY_H - 4), aa.z || -150);
        am.userData.turret.rotation.z = -aa.angle;
        am.userData.flash.visible = aa.flash > 0;
      }

      const bgFighters = bgWar.fighters || [];
      for (let i = 0; i < bgFighters.length; i++) {
        const f = bgFighters[i];
        const fm = this.getBgFighterMesh(i);
        fm.visible = true;
        fm.position.set(toX(f.x), toY(f.y), f.z || -260);
        fm.scale.set((f.dir > 0 ? 1 : -1) * f.scale, f.scale, f.scale);
        fm.rotation.x = 0.25 + (f.roll || 0);
        fm.rotation.z = f.crashing ? -0.55 : f.dir * -0.05;
        fm.userData.mat.color.setHex(f.allied ? 0x5c6d4d : 0x4b4244);
        fm.userData.fire.visible = Boolean(f.crashing);
        if (f.crashing) {
          fm.userData.fire.scale.setScalar(0.85 + Math.sin(elapsed * 32 + i) * 0.3);
        }
      }

      const tracers = bgWar.tracers || [];
      for (let i = 0; i < tracers.length; i++) {
        const tr = tracers[i];
        const tm = this.getBgTracerMesh(i);
        tm.visible = true;
        tm.position.set(toX(tr.x), toY(tr.y), tr.z || -220);
        tm.rotation.z = Math.atan2(-tr.vy, tr.vx);
        tm.material.color.set(tr.color || "#ffe47a");
      }

      const bombs = bgWar.bombs || [];
      for (let i = 0; i < bombs.length; i++) {
        const bm = bombs[i];
        const bMesh = this.getBgBombMesh(i);
        bMesh.visible = true;
        bMesh.position.set(toX(bm.x), toY(bm.y), bm.z || -340);
        bMesh.rotation.z = 0.25;
      }

      const gfList = bgWar.groundFires || [];
      for (let i = 0; i < gfList.length; i++) {
        const gf = gfList[i];
        const gm = this.getBgGroundFireMesh(i);
        gm.visible = true;
        gm.position.set(toX(gf.x), toY(PLAY_H - 8), gf.z || -320);
        const pulse = 0.8 + Math.sin(elapsed * 16 + gf.phase) * 0.28;
        gm.scale.set(pulse, 0.8 + pulse * 0.4, pulse);
      }

      const smokes = bgWar.smoke || [];
      for (let i = 0; i < smokes.length; i++) {
        const sm = smokes[i];
        const sMesh = this.getBgSmokeMesh(i);
        const ratio = Math.max(0, 1 - sm.life / sm.maxLife);
        sMesh.visible = true;
        sMesh.position.set(toX(sm.x), toY(sm.y), sm.z || -310);
        sMesh.scale.setScalar(sm.size * (2.2 + 2.1 * (1 - ratio)));
        sMesh.material.opacity = ratio * 0.66;
      }

      const exps = bgWar.explosions || [];
      for (let i = 0; i < exps.length; i++) {
        const ex = exps[i];
        const eMesh = this.getBgExplosionMesh(i);
        const ratio = Math.max(0, 1 - ex.life / ex.maxLife);
        const grow = 0.55 + (1 - ratio) * 1.1;
        eMesh.visible = true;
        eMesh.position.set(toX(ex.x), toY(ex.y), ex.z || -300);
        eMesh.scale.setScalar(ex.scale * grow);
        eMesh.userData.core.material.opacity = ratio * 0.95;
        eMesh.userData.halo.material.opacity = ratio * 0.8;
      }
    }

    // Player Warbird (with corkscrew fire dive & disappearance upon ground shatter)
    const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 18) % 2 === 0;
    this.playerRoot.visible = !planeDestroyed && !blinkHide;
    this.playerRoot.position.set(toX(plane.x), toY(plane.y), 0);
    this.playerBodyGroup.rotation.z = -plane.rotation;

    const bankRoll = isDying
      ? plane.crashRoll || 0
      : Math.max(-0.55, Math.min(0.55, (plane.vy || 0) * 0.0014));
    this.playerBodyGroup.rotation.x = 0.24 + bankRoll;
    this.playerPropGroup.rotation.x = plane.propPhase * 1.45;

    this.playerCrashFireGroup.visible = Boolean(isDying && !planeDestroyed);
    if (this.playerCrashFireGroup.visible) {
      const fPulse = 0.85 + Math.sin(elapsed * 36) * 0.28;
      this.playerCrashFireGroup.scale.setScalar(fPulse);
      this.playerCrashFireGroup.rotation.z = elapsed * 8;
    }

    this.playerShieldMesh.visible = Boolean(hasShield);
    if (hasShield) {
      this.playerShieldMesh.rotation.y = elapsed * 1.8;
    }

    // Obstacles
    const defHex = this.getDefenseHex(stage.defenseStyle);
    for (let i = 0; i < this.obstaclePool.length; i++) {
      this.obstaclePool[i].visible = false;
    }
    if (activeMode !== "dogfight") {
      for (let i = 0; i < obstacles.length; i++) {
        const obs = obstacles[i];
        const og = this.getObstacleGroup(i);
        const ud = og.userData;
        og.visible = true;

        ud.towerMat.color.setHex(defHex.tower);
        ud.lipMat.color.setHex(defHex.lip);
        ud.accentMat.color.setHex(defHex.accent);

        const cx = toX(obs.x + 39);
        const topH = Math.max(2, obs.gapTop);
        const botH = Math.max(2, PLAY_H - obs.gapBottom);

        const topShaftH = Math.max(1, topH - 26);
        ud.topShaft.scale.y = topShaftH;
        ud.topShaft.position.set(cx, toY(topShaftH * 0.5), 0);
        ud.topLip.position.set(cx, toY(Math.max(14, topH - 14)), 0);
        ud.topBand.position.set(cx, toY(Math.max(10, topH - 18)), 0);

        const botShaftH = Math.max(1, botH - 26);
        ud.botShaft.scale.y = botShaftH;
        ud.botShaft.position.set(cx, toY(obs.gapBottom + 26 + botShaftH * 0.5), 0);
        ud.botLip.position.set(cx, toY(obs.gapBottom + 14), 0);
        ud.botBand.position.set(cx, toY(obs.gapBottom + 18), 0);
        ud.barrelL.position.set(cx - 24, toY(obs.gapBottom + 8), 18);
        ud.barrelR.position.set(cx - 24, toY(obs.gapBottom + 8), -18);

        if (obs.barricade && !obs.barricade.broken) {
          const bh = Math.max(4, obs.gapBottom - obs.gapTop);
          ud.barGroup.visible = true;
          ud.barGroup.position.set(cx, toY(obs.gapTop + bh * 0.5), 0);
          ud.barGroup.children[0].scale.y = bh;
          ud.barGroup.children[1].scale.y = bh * 0.25;
          ud.barMat.color.setHex(obs.barricade.hitFlash > 0 ? 0xffffff : 0x735638);
        } else {
          ud.barGroup.visible = false;
        }

        if (obs.enemy && obs.enemy.alive) {
          const pe = ud.patrolPlane;
          pe.visible = true;
          pe.position.set(cx, toY(obs.enemy.y), 0);
          pe.rotation.x = 0.2 + Math.sin(elapsed * 4 + obs.enemy.phase) * 0.14;
          pe.userData.prop.rotation.x = elapsed * 24 + obs.enemy.phase;
          pe.userData.bodyMat.color.setHex(obs.enemy.hitFlash > 0 ? 0xffffff : pe.userData.baseTopHex);
        } else {
          ud.patrolPlane.visible = false;
        }
      }
    }

    // Dogfight Enemies + Boss
    for (const k of Object.keys(this.enemyPools)) {
      for (const m of this.enemyPools[k]) m.visible = false;
    }
    this.bossGroup.visible = false;

    const counters = { scout: 0, interceptor: 0, stuka: 0, heavy_gunship: 0 };
    if (activeMode === "dogfight") {
      for (const en of enemies) {
        if (en.kind === "bomber") {
          this.bossGroup.visible = true;
          this.bossGroup.position.set(toX(en.x), toY(en.y), 0);
          this.bossGroup.rotation.x = 0.16 + Math.sin(elapsed * 1.4) * 0.06;
          this.bossGroup.rotation.z = Math.sin(elapsed * 1.8) * 0.03;

          if (en.bossSpec) {
            const bKey = `${en.bossSpec.name}-${en.hitFlash > 0 ? 1 : 0}`;
            if (this.lastBossKey !== bKey) {
              this.lastBossKey = bKey;
              this.bossTopMat.color.set(en.hitFlash > 0 ? "#ffffff" : en.bossSpec.top);
              this.bossTopMat.emissive.set(en.hitFlash > 0 ? "#ffffff" : en.bossSpec.top);
              this.bossBotMat.color.set(en.hitFlash > 0 ? "#eeeeee" : en.bossSpec.bot);
              this.bossBotMat.emissive.set(en.hitFlash > 0 ? "#cccccc" : en.bossSpec.bot);
              this.bossAccentMat.color.set(en.bossSpec.accent);
            }
          }

          this.bossCoreShield.visible = !en.coreExposed;
          if (!en.coreExposed) {
            this.bossCoreShield.rotation.z = elapsed * 2.2;
          }

          const wps = en.weakPoints || [];
          for (let w = 0; w < this.bossPodMeshes.length; w++) {
            const pm = this.bossPodMeshes[w];
            if (w < wps.length) {
              const wp = wps[w];
              pm.visible = true;
              pm.position.set(wp.offsetX, -wp.offsetY, 10);
              if (wp.destroyed) {
                pm.userData.housingMat.color.setHex(0x1b1918);
                pm.userData.housingMat.emissive.setHex(0x2a140c);
                pm.userData.ring.visible = false;
              } else {
                pm.userData.housingMat.color.setHex(wp.hitFlash > 0 ? 0xffffff : 0x3a4048);
                pm.userData.housingMat.emissive.setHex(0x9a2614);
                pm.userData.ring.visible = true;
                const sc = 1 + Math.sin(elapsed * 7 + w) * 0.14;
                pm.userData.ring.scale.setScalar(sc);
                pm.userData.prop.rotation.x = elapsed * 26 + w;
              }
            } else {
              pm.visible = false;
            }
          }
        } else {
          const k = this.enemyPools[en.kind] ? en.kind : "scout";
          const em = this.getEnemyMesh(k, counters[k]++);
          em.visible = true;
          em.position.set(toX(en.x), toY(en.y), 0);
          em.rotation.x = 0.24 + Math.sin(elapsed * 3.5 + (en.phase || 0)) * 0.16;
          em.rotation.z = Math.max(-0.35, Math.min(0.35, -(en.vy || 0) * 0.0018));
          em.userData.prop.rotation.x = elapsed * 28 + (en.phase || 0);
          em.userData.bodyMat.color.setHex(en.hitFlash > 0 ? 0xffffff : em.userData.baseTopHex);
          em.userData.bodyMat.emissive.setHex(en.hitFlash > 0 ? 0xffffff : em.userData.baseTopHex);
          em.userData.botMat.color.setHex(en.hitFlash > 0 ? 0xeeeeee : em.userData.baseBotHex);
          em.userData.botMat.emissive.setHex(en.hitFlash > 0 ? 0xcccccc : em.userData.baseBotHex);
        }
      }
    }

    // Collectibles
    let coinIdx = 0;
    let crateIdx = 0;
    for (const c of this.coinPool) c.visible = false;
    for (const cr of this.cratePool) cr.visible = false;

    for (const item of collectibles) {
      if (item.type === "coin") {
        const cm = this.getCoinMesh(coinIdx++);
        cm.visible = true;
        cm.position.set(toX(item.x), toY(item.y), 0);
        cm.rotation.y = elapsed * 3.4 + item.phase;
        cm.rotation.x = 0.2;
        if (cm.userData && cm.userData.aura) {
          const shimmer = 42 + Math.sin(elapsed * 6 + item.phase) * 7;
          cm.userData.aura.scale.set(shimmer, shimmer, 1);
        }
      } else {
        const cr = this.getCrateMesh(crateIdx++);
        cr.visible = true;
        cr.position.set(toX(item.x), toY(item.y), 0);
        cr.userData.box.rotation.y = elapsed * 2.4 + item.phase;
        cr.userData.box.rotation.x = elapsed * 1.4;
        cr.userData.ring.rotation.z = -elapsed * 2.2;
        if (item.specColor) {
          cr.userData.coreMat.color.set(item.specColor);
          cr.userData.ringMat.color.set(item.specRing || "#ffffff");
        }
      }
    }

    // Bullets & Rockets
    let bulletIdx = 0;
    let rocketIdx = 0;
    for (const b of this.bulletPool) b.visible = false;
    for (const r of this.rocketPool) r.visible = false;

    for (const b of playerBullets) {
      if (b.isRocket) {
        const rm = this.getRocketMesh(rocketIdx++);
        rm.visible = true;
        rm.position.set(toX(b.x), toY(b.y), 0);
        rm.rotation.z = 0;
        rm.userData.bodyMat.color.setHex(0xd9d4c5);
        rm.userData.flame.scale.setScalar(0.85 + Math.sin(elapsed * 45) * 0.25);
      } else {
        const bm = this.getBulletMesh(bulletIdx++);
        bm.visible = true;
        bm.position.set(toX(b.x), toY(b.y), 0);
        bm.scale.set(1, b.style === "cannon" ? 1.5 : 1, 1);
        bm.material.color.setHex(
          b.style === "cannon" ? 0x79a8ff : b.style === "rapid" ? 0x5ce6d0 : b.style === "spread" ? 0xff9e5e : 0xffe588
        );
      }
    }

    if (activeMode === "dogfight") {
      for (const eb of enemyBullets) {
        if (eb.kind === "missile" || eb.kind === "bomb") {
          const rm = this.getRocketMesh(rocketIdx++);
          rm.visible = true;
          rm.position.set(toX(eb.x), toY(eb.y), 0);
          rm.rotation.z = eb.kind === "bomb" ? -0.45 : Math.PI;
          rm.userData.bodyMat.color.setHex(eb.kind === "bomb" ? 0x33373d : 0xc9483b);
        } else {
          const bm = this.getBulletMesh(bulletIdx++);
          bm.visible = true;
          bm.position.set(toX(eb.x), toY(eb.y), 0);
          bm.scale.set(eb.kind === "laser" ? 1.15 : 0.7, 1.15, 1.15);
          bm.material.color.setHex(eb.kind === "laser" ? 0xff4066 : eb.kind === "cannon" ? 0xff9d42 : 0xff5b49);
        }
      }
    }

    // Burning Tumbling Aircraft Debris falling toward the ground
    for (let i = 0; i < this.debrisPool.length; i++) {
      this.debrisPool[i].visible = false;
    }
    for (let i = 0; i < debris.length; i++) {
      const d = debris[i];
      const dm = this.getDebrisMesh(i);
      const ud = dm.userData;
      dm.visible = true;
      dm.position.set(toX(d.x), toY(d.y), d.z || 0);
      dm.rotation.set(d.rotX, d.rotY, d.rotZ);
      dm.scale.setScalar(d.scale || 1);

      ud.metalMat.color.set(d.color || "#4f565c");
      if (d.part === "wing") {
        ud.chunk.scale.set(0.9, 0.45, 2.6);
      } else if (d.part === "fuselage") {
        ud.chunk.scale.set(1.4, 1.35, 1.15);
      } else if (d.part === "tail") {
        ud.chunk.scale.set(0.7, 1.6, 0.45);
      } else if (d.part === "engine") {
        ud.chunk.scale.set(0.75, 1.25, 1.25);
      } else {
        ud.chunk.scale.set(0.85, 0.4, 1.1);
      }

      const fade = Math.max(0.15, Math.min(1, (d.maxLife - d.life) * 1.4));
      const flicker = 0.8 + Math.sin(elapsed * 34 + i * 1.7) * 0.28;
      ud.fireCore.scale.setScalar(flicker * (d.hitGround ? 0.65 : 1.0));
      ud.fireHalo.scale.setScalar(flicker * (d.hitGround ? 0.72 : 1.15));
      ud.fireCore.material.opacity = 0.9 * fade;
      ud.fireHalo.material.opacity = 0.65 * fade;
    }

    // Particles, Luminous Additive Explosions, Shockwave Rings & Dynamic Flash Light
    let maxFlash = 0;
    let flashX = 0;
    let flashY = 0;
    let pMeshIdx = 0;
    let ringIdx = 0;
    const smokeHexes = {
      "#26282b": true,
      "#2d3033": true,
      "#3c3f3c": true,
      "#3d403d": true,
      "#4a4540": true,
      "#4b4e4a": true,
      "#5c5448": true,
      "#222426": true,
      "#594834": true,
      "#9aa197": true,
      "#262825": true,
    };

    for (let i = 0; i < this.particlePool.length; i++) {
      this.particlePool[i].visible = false;
    }
    for (let i = 0; i < this.shockwavePool.length; i++) {
      this.shockwavePool[i].visible = false;
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const ratio = Math.max(0, 1 - p.life / p.maxLife);
      if (p.isRing) {
        const rm = this.getShockwaveMesh(ringIdx++);
        const progress = 1 - ratio;
        rm.visible = true;
        rm.position.set(toX(p.x), toY(p.y), 14);
        rm.scale.setScalar(Math.max(4, p.size * (0.25 + progress * 0.9)));
        rm.material.color.set(p.color || "#ffe28a");
        rm.material.opacity = ratio * 0.9;
        if (ratio > maxFlash) {
          maxFlash = Math.min(1, ratio * 1.15);
          flashX = toX(p.x);
          flashY = toY(p.y);
        }
        continue;
      }

      const pm = this.getParticleMesh(pMeshIdx++);
      const isSmoke = Boolean(smokeHexes[p.color]);
      const targetBlend = isSmoke ? THREE.NormalBlending : THREE.AdditiveBlending;
      const targetTex = isSmoke ? this.smokeSpriteTex : this.fireSpriteTex;
      if (pm.material.blending !== targetBlend || pm.material.map !== targetTex) {
        pm.material.blending = targetBlend;
        pm.material.map = targetTex;
        pm.material.needsUpdate = true;
      }

      pm.visible = true;
      pm.position.set(toX(p.x), toY(p.y), ((i % 5) - 2) * 5);
      const spriteScale = p.size * (isSmoke ? 2.5 : 2.95) * (0.75 + 0.55 * (1 - ratio));
      pm.scale.setScalar(spriteScale);
      pm.material.color.set(p.color);
      pm.material.opacity = isSmoke ? ratio * 0.85 : Math.min(1, ratio * 1.15);
      if (!isSmoke && ratio > maxFlash) {
        maxFlash = ratio;
        flashX = toX(p.x);
        flashY = toY(p.y);
      }
    }
    if (isDying && !planeDestroyed) {
      maxFlash = Math.max(maxFlash, 0.72);
      flashX = toX(plane.x);
      flashY = toY(plane.y);
    }
    if (maxFlash < 0.55 && debris.length > 0) {
      maxFlash = 0.55;
      flashX = toX(debris[0].x);
      flashY = toY(debris[0].y);
    }
    this.fxPointLight.intensity = maxFlash * 16.5;
    this.fxPointLight.position.set(flashX, flashY, 75);

    if (this.composer) {
      try {
        this.composer.render();
      } catch (_) {
        this.renderer.render(this.scene, this.camera);
      }
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

window.WarbirdScene3D = new WarbirdScene3DEngine();
