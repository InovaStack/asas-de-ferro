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
  colorCanvas.width = 1024;
  colorCanvas.height = 512;
  const ctx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 1024;
  bumpCanvas.height = 512;
  const btx = bumpCanvas.getContext("2d");

  // Richer military camouflage wrap (top/mid camo + luminous pale sky-grey belly)
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, liv.top || "#587544");
  bg.addColorStop(0.42, liv.mid || "#3e5730");
  bg.addColorStop(0.7, liv.belly || "#9cb0a0");
  bg.addColorStop(1, liv.mid || "#3e5730");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);

  // Sculpted camouflage patches with subtle tonal contrast
  ctx.fillStyle = liv.mid || "#3a502d";
  ctx.globalAlpha = 0.62;
  [
    [80, 44, 195, 118],
    [370, 132, 225, 136],
    [640, 32, 185, 112],
    [220, 312, 240, 112],
    [590, 352, 215, 102],
  ].forEach(([cx, cy, rw, rh]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw * 0.5, rh * 0.5, 0.25, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Crisp metallic skin panel sheen variation
  ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
  for (let x = 96; x < 920; x += 144) {
    ctx.fillRect(x, 0, 68, 512);
  }

  // Iconic D-Day Invasion Stripes (black & white tactical bands) on Spitfire Oliva, or crisp sky band on others
  if (liv.id === "spitfire") {
    const sx = 684;
    const sw = 18;
    ["#f2efe4", "#1b1e1b", "#f2efe4", "#1b1e1b", "#f2efe4"].forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.fillRect(sx + idx * sw, 0, sw, 512);
    });
  } else {
    ctx.fillStyle = liv.id === "crimson" ? "#f2cb72" : "#d8d3bc";
    ctx.fillRect(736, 0, 42, 512);
  }

  // Soot weathering around nose cowling & exhaust zone
  const soot = ctx.createLinearGradient(130, 0, 370, 0);
  soot.addColorStop(0, "rgba(16, 14, 12, 0.45)");
  soot.addColorStop(1, "rgba(16, 14, 12, 0)");
  ctx.fillStyle = soot;
  ctx.fillRect(130, 88, 240, 336);

  // Panel lines & rivets (both diffuse darkening & crisp bump map)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = "rgba(12, 16, 12, 0.44)";
  ctx.lineWidth = 2.4;
  btx.strokeStyle = "#323232";
  btx.lineWidth = 3;

  for (let x = 96; x < 960; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }
  for (let y = 64; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }

  // Draw High-Contrast Type-C1 RAF Roundel (Yellow -> Royal Blue -> White -> Crimson) & "AF · 44" on both flanks
  [128, 384].forEach((cy) => {
    ctx.fillStyle = "rgba(242, 236, 212, 0.92)";
    ctx.font = "900 48px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AF", 520, cy);
    ctx.fillText("44", 662, cy);

    // Type-C1 RAF Roundel with vibrant golden outer ring
    ctx.fillStyle = "#f2c344";
    ctx.beginPath();
    ctx.arc(592, cy, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1d458a";
    ctx.beginPath();
    ctx.arc(592, cy, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4f1e6";
    ctx.beginPath();
    ctx.arc(592, cy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#cf2c24";
    ctx.beginPath();
    ctx.arc(592, cy, 13, 0, Math.PI * 2);
    ctx.fill();

    // Nose Art: Fierce Shark Mouth on "shark" livery, or golden winged squadron crest!
    if (liv.sharkTeeth) {
      ctx.save();
      ctx.fillStyle = "#bf261e";
      ctx.beginPath();
      ctx.moveTo(118, cy + 8);
      ctx.quadraticCurveTo(195, cy + 44, 272, cy + 16);
      ctx.quadraticCurveTo(195, cy - 6, 118, cy + 8);
      ctx.fill();
      ctx.fillStyle = "#f7f5ee";
      for (let t = 0; t < 6; t++) {
        const tx = 136 + t * 21;
        ctx.beginPath();
        ctx.moveTo(tx, cy + 6);
        ctx.lineTo(tx + 9, cy + 20);
        ctx.lineTo(tx + 17, cy + 8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(178, cy - 16, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#16181c";
      ctx.beginPath();
      ctx.arc(174, cy - 16, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = "#f2be46";
      ctx.beginPath();
      ctx.ellipse(356, cy + 8, 22, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5c3d0c";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  });

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.ClampToEdgeWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createMK1WingTexture(liv) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = liv.wing || "#4c693c";
  ctx.fillRect(0, 0, 512, 512);

  // Sculpted wing camouflage patches
  ctx.fillStyle = liv.mid || "#3a522d";
  ctx.globalAlpha = 0.68;
  ctx.beginPath();
  ctx.ellipse(220, 240, 152, 104, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(390, 140, 104, 78, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // D-Day invasion stripes near wing root on default Spitfire livery
  if (liv.id === "spitfire") {
    const sw = 24;
    ["#f2efe4", "#1b1e1b", "#f2efe4", "#1b1e1b", "#f2efe4"].forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, 22 + idx * sw, 396, sw);
    });
  }

  // Crisp wing panel seams & control surfaces
  ctx.strokeStyle = "rgba(14, 18, 12, 0.48)";
  ctx.lineWidth = 2.6;
  for (let i = 64; i < 512; i += 88) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Bright golden-yellow combat leading edge strip along top (+X) + red gun port patches
  ctx.fillStyle = "#f2c344";
  ctx.fillRect(402, 0, 110, 512);
  ctx.fillStyle = "#cf2c24";
  ctx.fillRect(410, 160, 92, 24);
  ctx.fillRect(410, 304, 92, 24);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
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

function createSparkleSpriteTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const cx = 64;
  const cy = 64;

  const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, 52);
  halo.addColorStop(0, "rgba(255,255,255,1)");
  halo.addColorStop(0.25, "rgba(255,255,255,0.65)");
  halo.addColorStop(0.65, "rgba(255,255,255,0.12)");
  halo.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 128, 128);

  // Crisp 4-point diamond star glint
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(cx, 6);
  ctx.quadraticCurveTo(cx + 6, cy - 6, 122, cy);
  ctx.quadraticCurveTo(cx + 6, cy + 6, cx, 122);
  ctx.quadraticCurveTo(cx - 6, cy + 6, 6, cy);
  ctx.quadraticCurveTo(cx - 6, cy - 6, cx, 6);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCollectibleEmblemTextures() {
  const makeTex = (drawFn) => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    drawFn(ctx, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    // 1. ESTRELA DE HONRA (sculpted beveled 5-point golden-ivory star)
    medal: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.shadowColor = "rgba(92, 48, 0, 0.72)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      const g = ctx.createLinearGradient(cx - 56, cy - 64, cx + 56, cy + 64);
      g.addColorStop(0, "#fffbe0");
      g.addColorStop(0.45, "#ffe066");
      g.addColorStop(1, "#d98d16");
      drawCoinStar(ctx, cx, cy + 4, 74, 31);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 7;
      ctx.strokeStyle = "#5c3406";
      ctx.stroke();

      // Faceted star ridges (3D bevel illusion)
      for (let i = 0; i < 5; i++) {
        const aOuter = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
        const aInner = aOuter + Math.PI / 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 4);
        ctx.lineTo(cx + Math.cos(aOuter) * 70, cy + 4 + Math.sin(aOuter) * 70);
        ctx.lineTo(cx + Math.cos(aInner) * 29, cy + 4 + Math.sin(aInner) * 29);
        ctx.closePath();
        ctx.fillStyle = "rgba(155, 86, 6, 0.24)";
        ctx.fill();
      }
      ctx.restore();
    }),

    // 2. RÁDIO TÁTICO 2X (bold beveled cream-gold "2x")
    combo: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "900 112px 'Segoe UI', 'Arial Black', sans-serif";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(92, 24, 0, 0.8)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#5e2204";
      ctx.strokeText("2x", cx, cy + 6);
      ctx.shadowBlur = 0;
      const g = ctx.createLinearGradient(0, cy - 52, 0, cy + 54);
      g.addColorStop(0, "#fffbe8");
      g.addColorStop(0.5, "#ffdd80");
      g.addColorStop(1, "#ff9e2e");
      ctx.fillStyle = g;
      ctx.fillText("2x", cx, cy + 6);
      ctx.restore();
    }),

    // 3. ESCUDO PROTETOR (beveled metallic heraldic WWII shield)
    shield: makeTex((ctx, cx, cy) => {
      ctx.save();
      const traceShield = (s) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 68 * s);
        ctx.quadraticCurveTo(cx + 34 * s, cy - 58 * s, cx + 56 * s, cy - 52 * s);
        ctx.lineTo(cx + 52 * s, cy + 4 * s);
        ctx.quadraticCurveTo(cx + 46 * s, cy + 50 * s, cx, cy + 74 * s);
        ctx.quadraticCurveTo(cx - 46 * s, cy + 50 * s, cx - 52 * s, cy + 4 * s);
        ctx.lineTo(cx - 56 * s, cy - 52 * s);
        ctx.quadraticCurveTo(cx - 34 * s, cy - 58 * s, cx, cy - 68 * s);
        ctx.closePath();
      };

      ctx.shadowColor = "rgba(8, 36, 78, 0.78)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      traceShield(1.0);
      const rimGrad = ctx.createLinearGradient(cx - 56, cy - 68, cx + 56, cy + 74);
      rimGrad.addColorStop(0, "#f2fbff");
      rimGrad.addColorStop(0.5, "#9ed4fa");
      rimGrad.addColorStop(1, "#376ea8");
      ctx.fillStyle = rimGrad;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 7;
      ctx.strokeStyle = "#12325c";
      ctx.stroke();

      // Inner shield face split light/dark bevel
      traceShield(0.76);
      ctx.fillStyle = "#5aa8e8";
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = "rgba(255, 255, 255, 0.36)";
      ctx.fillRect(cx - 60, cy - 75, 60, 155);
      ctx.fillStyle = "rgba(12, 42, 84, 0.24)";
      ctx.fillRect(cx, cy - 75, 60, 155);
      ctx.restore();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#d9f3ff";
      ctx.stroke();
      ctx.restore();
    }),

    // 4. KIT DE REPARO (thick beveled white medical cross)
    repair: makeTex((ctx, cx, cy) => {
      ctx.save();
      const arm = 23;
      const len = 62;
      ctx.beginPath();
      ctx.moveTo(cx - arm, cy - len);
      ctx.lineTo(cx + arm, cy - len);
      ctx.lineTo(cx + arm, cy - arm);
      ctx.lineTo(cx + len, cy - arm);
      ctx.lineTo(cx + len, cy + arm);
      ctx.lineTo(cx + arm, cy + arm);
      ctx.lineTo(cx + arm, cy + len);
      ctx.lineTo(cx - arm, cy + len);
      ctx.lineTo(cx - arm, cy + arm);
      ctx.lineTo(cx - len, cy + arm);
      ctx.lineTo(cx - len, cy - arm);
      ctx.lineTo(cx - arm, cy - arm);
      ctx.closePath();

      ctx.shadowColor = "rgba(6, 56, 22, 0.78)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      const g = ctx.createLinearGradient(cx - 60, cy - 60, cx + 60, cy + 60);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.7, "#ecfff2");
      g.addColorStop(1, "#bde8ca");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 7.5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#0e4d23";
      ctx.stroke();
      ctx.restore();
    }),

    // 5. TIRO TRIPLO + FOGUETE (3 fanned arrows + mini angled rocket accent)
    spread: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.shadowColor = "rgba(92, 18, 4, 0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;

      const drawArrow = (angle, length) => {
        ctx.save();
        ctx.translate(cx - 6, cy + 44);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-7, 0);
        ctx.lineTo(-7, -length + 28);
        ctx.lineTo(-20, -length + 28);
        ctx.lineTo(0, -length);
        ctx.lineTo(20, -length + 28);
        ctx.lineTo(7, -length + 28);
        ctx.lineTo(7, 0);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, -length, 0, 0);
        ag.addColorStop(0, "#fff8e0");
        ag.addColorStop(0.55, "#ffd08a");
        ag.addColorStop(1, "#ff8b4d");
        ctx.fillStyle = ag;
        ctx.fill();
        ctx.lineWidth = 5.5;
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#5c1706";
        ctx.stroke();
        ctx.restore();
      };

      drawArrow(-0.46, 98);
      drawArrow(0.46, 98);
      drawArrow(0, 114);

      // Mini angled rocket tucked at lower-right (faithful to reference card)
      ctx.shadowBlur = 0;
      ctx.save();
      ctx.translate(cx + 56, cy + 56);
      ctx.rotate(-0.72);
      // Exhaust flame
      ctx.fillStyle = "#ffdd55";
      ctx.beginPath();
      ctx.moveTo(-8, 22);
      ctx.lineTo(0, 42);
      ctx.lineTo(8, 22);
      ctx.closePath();
      ctx.fill();
      // Rocket fins
      ctx.fillStyle = "#d93b26";
      ctx.strokeStyle = "#4d1208";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-10, 8);
      ctx.lineTo(-19, 24);
      ctx.lineTo(-8, 22);
      ctx.moveTo(10, 8);
      ctx.lineTo(19, 24);
      ctx.lineTo(8, 22);
      ctx.fill();
      ctx.stroke();
      // Rocket body & warhead
      ctx.fillStyle = "#fff1d6";
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(12, -12, 10, 22);
      ctx.lineTo(-10, 22);
      ctx.quadraticCurveTo(-12, -12, 0, -28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e84a2a";
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(9, -15, 9, -6);
      ctx.lineTo(-9, -6);
      ctx.quadraticCurveTo(-9, -15, 0, -28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }),

    // 6. CANHÃO 20mm (twin parallel angled heavy artillery shells)
    cannon: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.68);
      ctx.shadowColor = "rgba(10, 26, 72, 0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;

      [-26, 26].forEach((ox) => {
        ctx.save();
        ctx.translate(ox, ox > 0 ? 12 : -12);
        // Heavy 20mm shell silhouette
        ctx.beginPath();
        ctx.moveTo(0, -56);
        ctx.quadraticCurveTo(18, -32, 16, -6);
        ctx.lineTo(16, 48);
        ctx.lineTo(-16, 48);
        ctx.lineTo(-16, -6);
        ctx.quadraticCurveTo(-18, -32, 0, -56);
        ctx.closePath();

        const g = ctx.createLinearGradient(-16, 0, 16, 0);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.42, "#c2ddff");
        g.addColorStop(1, "#5c88cc");
        ctx.fillStyle = g;
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#122652";
        ctx.stroke();

        // Driving bands near base
        ctx.fillStyle = "#2b4d8a";
        ctx.fillRect(-13, 18, 26, 7);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-13, 30, 26, 6);
        ctx.restore();
      });
      ctx.restore();
    }),

    // 7. RAJADA RÁPIDA (4 staggered high-speed diagonal bullets with motion streaks)
    rapid: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.72);
      ctx.shadowColor = "rgba(4, 54, 56, 0.78)";
      ctx.shadowBlur = 10;

      const shots = [
        { x: -34, y: -6 },
        { x: -11, y: -26 },
        { x: 12, y: 2 },
        { x: 35, y: -18 },
      ];
      for (const s of shots) {
        // Motion streak tail
        const tg = ctx.createLinearGradient(s.x, s.y + 18, s.x, s.y + 68);
        tg.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        tg.addColorStop(1, "rgba(110, 255, 245, 0)");
        ctx.fillStyle = tg;
        ctx.fillRect(s.x - 4, s.y + 16, 8, 52);

        // Sleek bullet head
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - 30);
        ctx.quadraticCurveTo(s.x + 10, s.y - 12, s.x + 8.5, s.y + 18);
        ctx.lineTo(s.x - 8.5, s.y + 18);
        ctx.quadraticCurveTo(s.x - 10, s.y - 12, s.x, s.y - 30);
        ctx.closePath();
        const bg = ctx.createLinearGradient(s.x - 9, 0, s.x + 9, 0);
        bg.addColorStop(0, "#ffffff");
        bg.addColorStop(0.55, "#b3fff7");
        bg.addColorStop(1, "#3ec7bd");
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = "#084447";
        ctx.stroke();
      }
      ctx.restore();
    }),

    // 8. INSÍGNIA DE ÁS (winged dark Iron Cross with white border & golden-red spread wings)
    ace: makeTex((ctx, cx, cy) => {
      ctx.save();
      ctx.shadowColor = "rgba(72, 6, 10, 0.84)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;

      // Spread golden-amber wings (Left & Right)
      [-1, 1].forEach((side) => {
        for (let f = 0; f < 3; f++) {
          const wLen = 96 - f * 16;
          const yOff = -12 + f * 14;
          ctx.beginPath();
          ctx.moveTo(cx + side * 14, cy + yOff - 7);
          ctx.lineTo(cx + side * wLen, cy + yOff - 14 + f * 3);
          ctx.quadraticCurveTo(cx + side * (wLen + 5), cy + yOff + 3, cx + side * (wLen - 12), cy + yOff + 8);
          ctx.lineTo(cx + side * 12, cy + yOff + 7);
          ctx.closePath();
          const wg = ctx.createLinearGradient(cx, cy + yOff - 12, cx + side * wLen, cy + yOff + 10);
          wg.addColorStop(0, "#fff2a8");
          wg.addColorStop(0.5, "#f5be3b");
          wg.addColorStop(1, "#c45e16");
          ctx.fillStyle = wg;
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = "#52140a";
          ctx.stroke();
        }
      });

      // Flared WWII Iron Cross (Balkenkreuz / Eisernes Kreuz)
      const drawIronCross = (scale) => {
        const o = 44 * scale;
        const flare = 24 * scale;
        const waist = 13 * scale;
        ctx.beginPath();
        ctx.moveTo(cx - flare, cy - o);
        ctx.lineTo(cx + flare, cy - o);
        ctx.quadraticCurveTo(cx + waist, cy - waist, cx + o, cy - flare);
        ctx.lineTo(cx + o, cy + flare);
        ctx.quadraticCurveTo(cx + waist, cy + waist, cx + flare, cy + o);
        ctx.lineTo(cx - flare, cy + o);
        ctx.quadraticCurveTo(cx - waist, cy + waist, cx - o, cy + flare);
        ctx.lineTo(cx - o, cy - flare);
        ctx.quadraticCurveTo(cx - waist, cy - waist, cx - flare, cy - o);
        ctx.closePath();
      };

      drawIronCross(1.06);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#4d0b0e";
      ctx.stroke();

      ctx.shadowBlur = 0;
      drawIronCross(0.84);
      const cg = ctx.createLinearGradient(cx - 34, cy - 34, cx + 34, cy + 34);
      cg.addColorStop(0, "#3b3e42");
      cg.addColorStop(0.5, "#1a1c1f");
      cg.addColorStop(1, "#0d0e10");
      ctx.fillStyle = cg;
      ctx.fill();
      ctx.restore();
    }),
  };
}

const CRYSTAL_PALETTES = {
  medal: { base: 0xffd23f, emissive: 0xc27208, inner: 0xfff8c7, ring: 0xfff1a3, halo: 0xffd94a, sparkle: 0xfff8c4, doubleRing: false },
  combo: { base: 0xff8c1f, emissive: 0xb33b05, inner: 0xffe4a8, ring: 0xffce73, halo: 0xff9a2e, sparkle: 0xffe6a8, doubleRing: false },
  shield: { base: 0x3ac0ff, emissive: 0x0d5bb5, inner: 0xd9f7ff, ring: 0xa6ecff, halo: 0x4ecbff, sparkle: 0xdbf8ff, doubleRing: true },
  repair: { base: 0x3de374, emissive: 0x0c732e, inner: 0xdbffe6, ring: 0xa8ffc2, halo: 0x4ce67d, sparkle: 0xdfffe8, doubleRing: false },
  spread: { base: 0xff6b3d, emissive: 0xa8270a, inner: 0xffe2c7, ring: 0xffbe94, halo: 0xff7847, sparkle: 0xffe2c4, doubleRing: false },
  cannon: { base: 0x5496ff, emissive: 0x16419c, inner: 0xdeecff, ring: 0xa8d0ff, halo: 0x63a4ff, sparkle: 0xe3f0ff, doubleRing: false },
  rapid: { base: 0x36ebd8, emissive: 0x097a75, inner: 0xd9fffb, ring: 0xa6fff4, halo: 0x4bf2de, sparkle: 0xdffffc, doubleRing: false },
  ace: { base: 0xf0353d, emissive: 0x8c0c14, inner: 0xffd9d9, ring: 0xff8f8f, halo: 0xff4242, sparkle: 0xffe694, doubleRing: false },
};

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

  // 1. Radiant Sculpted Gold Medallion Base (faithful to pure-gold Merit 1944 reference)
  const bg = ctx.createRadialGradient(204, 184, 16, cx, cy, 256);
  bg.addColorStop(0, "#fff5bd");
  bg.addColorStop(0.32, "#f5cc5d");
  bg.addColorStop(0.68, "#c78e2a");
  bg.addColorStop(0.9, "#946317");
  bg.addColorStop(1, "#66410b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  btx.fillStyle = "#6c6c6c";
  btx.fillRect(0, 0, 512, 512);

  // Subtle radial brushed gold luster
  ctx.strokeStyle = "rgba(255, 248, 210, 0.16)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI * 2) / 48;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60);
    ctx.lineTo(cx + Math.cos(a) * 218, cy + Math.sin(a) * 218);
    ctx.stroke();
  }

  // 2. Serrated Milled Outer Rim + Double Beveled Border
  for (let t = 0; t < 48; t++) {
    const a = (t * Math.PI * 2) / 48;
    const x1 = cx + Math.cos(a) * 226;
    const y1 = cy + Math.sin(a) * 226;
    const x2 = cx + Math.cos(a) * 244;
    const y2 = cy + Math.sin(a) * 244;
    ctx.strokeStyle = t % 2 === 0 ? "#ffe999" : "#6b430b";
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    btx.strokeStyle = t % 2 === 0 ? "#ffffff" : "#3a3a3a";
    btx.lineWidth = 6.5;
    btx.beginPath();
    btx.moveTo(x1, y1);
    btx.lineTo(x2, y2);
    btx.stroke();
  }

  ctx.strokeStyle = "#543308";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#ffec9e";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 214, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#7a4e10";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 204, 0, Math.PI * 2);
  ctx.stroke();

  btx.strokeStyle = "#f2f2f2";
  btx.lineWidth = 14;
  btx.beginPath();
  btx.arc(cx, cy, 216, 0, Math.PI * 2);
  btx.stroke();

  // 3. Sculpted Golden Laurel Wreath curving along left & right sides
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const ang = (side > 0 ? 0.16 : Math.PI - 0.16) + side * (t * 1.15 - 0.25);
      const r = 166;
      const lx = cx + Math.cos(ang) * r;
      const ly = cy + Math.sin(ang) * r + 18;
      const leafRot = ang + side * 0.55;

      [
        { dr: -8, da: -0.35 },
        { dr: 8, da: 0.35 },
      ].forEach((pair) => {
        ctx.save();
        ctx.translate(lx + Math.cos(ang) * pair.dr, ly + Math.sin(ang) * pair.dr);
        ctx.rotate(leafRot + pair.da);
        ctx.fillStyle = "#f5ce62";
        ctx.strokeStyle = "#5c390a";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 15, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        btx.save();
        btx.translate(lx + Math.cos(ang) * pair.dr, ly + Math.sin(ang) * pair.dr);
        btx.rotate(leafRot + pair.da);
        btx.fillStyle = "#e6e6e6";
        btx.beginPath();
        btx.ellipse(0, 0, 15, 6.2, 0, 0, Math.PI * 2);
        btx.fill();
        btx.restore();
      });
    }
  });

  // 4. Sculpted Top "Merit" and Bottom "1944" Raised Relief Lettering
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 44px Georgia, 'Times New Roman', serif";
  ctx.strokeStyle = "#4d2d06";
  ctx.lineWidth = 7;
  ctx.fillStyle = "#fff1a6";
  ctx.strokeText("Merit", cx, 114);
  ctx.fillText("Merit", cx, 114);

  btx.textAlign = "center";
  btx.textBaseline = "middle";
  btx.font = "900 44px Georgia, 'Times New Roman', serif";
  btx.fillStyle = "#ffffff";
  btx.fillText("Merit", cx, 114);

  ctx.font = "900 40px 'Segoe UI', sans-serif";
  ctx.strokeText("1944", cx, 404);
  ctx.fillText("1944", cx, 404);
  btx.font = "900 40px 'Segoe UI', sans-serif";
  btx.fillText("1944", cx, 404);

  // 5. Broad Sculpted Feathered Golden Wings spanning across center
  [-1, 1].forEach((side) => {
    for (let f = 0; f < 5; f++) {
      const len = 148 - f * 18;
      const yOff = -28 + f * 15;
      ctx.fillStyle = f % 2 === 0 ? "#ffe184" : "#d99e32";
      ctx.strokeStyle = "#4d2d06";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx + side * 34, cy + yOff - 7);
      ctx.lineTo(cx + side * (56 + len), cy + yOff - 14 + f * 2);
      ctx.quadraticCurveTo(cx + side * (62 + len), cy + yOff + 4, cx + side * (44 + len * 0.88), cy + yOff + 11);
      ctx.lineTo(cx + side * 30, cy + yOff + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      btx.fillStyle = "#f4f4f4";
      btx.beginPath();
      btx.moveTo(cx + side * 34, cy + yOff - 7);
      btx.lineTo(cx + side * (56 + len), cy + yOff - 14 + f * 2);
      btx.lineTo(cx + side * 30, cy + yOff + 8);
      btx.closePath();
      btx.fill();
    }
  });

  // 6. Central Sculpted Faceted 5-Point Golden Star (Hero Relief!)
  ctx.save();
  ctx.shadowColor = "rgba(62, 34, 4, 0.72)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  const starGrad = ctx.createLinearGradient(cx - 72, cy - 72, cx + 72, cy + 72);
  starGrad.addColorStop(0, "#fffbe0");
  starGrad.addColorStop(0.45, "#ffd866");
  starGrad.addColorStop(1, "#c48418");
  drawCoinStar(ctx, cx, cy, 80, 33);
  ctx.fillStyle = starGrad;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#4d2d06";
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Beveled 3D facets on the star
  for (let i = 0; i < 5; i++) {
    const aOuter = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
    const aInner = aOuter + Math.PI / 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(aOuter) * 76, cy + Math.sin(aOuter) * 76);
    ctx.lineTo(cx + Math.cos(aInner) * 31, cy + Math.sin(aInner) * 31);
    ctx.closePath();
    ctx.fillStyle = "rgba(125, 72, 6, 0.28)";
    ctx.fill();
  }
  ctx.restore();

  btx.fillStyle = "#ffffff";
  drawCoinStar(btx, cx, cy, 82, 34);
  btx.fill();

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

function createZeroTextures() {
  // 1. Two-tone Mitsubishi A6M Zero fuselage texture (1024x512)
  // After LatheGeometry.rotateZ(+PI/2): u=0/1 -> top (+Y), u=0.25 -> far (-Z), u=0.5 -> belly (-Y), u=0.75 -> camera (+Z)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  // Base glossy IJN Dark Forest-Teal Green
  const greenGrad = ctx.createLinearGradient(0, 0, 0, 512);
  greenGrad.addColorStop(0, "#173328");
  greenGrad.addColorStop(0.5, "#1d4033");
  greenGrad.addColorStop(1, "#152d23");
  ctx.fillStyle = greenGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Authentic pale ash-grey/silver-green underbelly (u in ~0.31..0.69)
  const bellyGrad = ctx.createLinearGradient(310, 0, 714, 0);
  bellyGrad.addColorStop(0, "#7c8c87");
  bellyGrad.addColorStop(0.5, "#98a7a2");
  bellyGrad.addColorStop(1, "#7c8c87");
  ctx.fillStyle = bellyGrad;
  ctx.beginPath();
  ctx.moveTo(318, 0);
  ctx.quadraticCurveTo(334, 240, 352, 512);
  ctx.lineTo(672, 512);
  ctx.quadraticCurveTo(690, 240, 706, 0);
  ctx.closePath();
  ctx.fill();

  // Subtle metallic panel tone variation
  ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
  for (let y = 40; y < 480; y += 72) {
    ctx.fillRect(0, y, 1024, 34);
  }

  // Crisp riveted panel lines (diffuse + bump)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(8, 16, 12, 0.42)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#3c3c3c";
  btx.lineWidth = 2.5;

  for (let y = 44; y < 490; y += 56) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Subtle exhaust soot streak aft of cowl along both lower flanks
  [280, 744].forEach((cx) => {
    const soot = ctx.createLinearGradient(0, 0, 0, 240);
    soot.addColorStop(0, "rgba(18, 16, 14, 0.42)");
    soot.addColorStop(1, "rgba(18, 16, 14, 0)");
    ctx.fillStyle = soot;
    ctx.fillRect(cx - 34, 0, 68, 220);
  });

  // Razor-sharp fuselage Hinomaru (crimson sun + crisp white border) on BOTH flanks (u=0.25 & u=0.75)
  // Aspect ratio compensated for Lathe UV (1024 circumference vs 512 length -> rx ≈ 2.24 * ry)
  const hinoY = 236;
  [248, 776].forEach((cx) => {
    ctx.fillStyle = "#f2f5f5";
    ctx.beginPath();
    ctx.ellipse(cx, hinoY, 108, 49, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#c81f25";
    ctx.beginPath();
    ctx.ellipse(cx, hinoY, 82, 37, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  // 2. Vertical Tail Fin Texture ("X-133" + Two Royal Blue Horizontal Stripes)
  const tc = document.createElement("canvas");
  tc.width = 256;
  tc.height = 256;
  const tctx = tc.getContext("2d");

  tctx.clearRect(0, 0, 256, 256);
  // Rounded Zero tail fin silhouette clip
  tctx.save();
  tctx.beginPath();
  tctx.moveTo(22, 248);
  tctx.lineTo(68, 62);
  tctx.quadraticCurveTo(106, 10, 152, 16);
  tctx.quadraticCurveTo(202, 22, 222, 112);
  tctx.lineTo(234, 248);
  tctx.closePath();
  tctx.clip();

  // Deep dark IJN green fin paint with vertical sheen
  const finGrad = tctx.createLinearGradient(0, 0, 256, 256);
  finGrad.addColorStop(0, "#12241d");
  finGrad.addColorStop(0.5, "#193429");
  finGrad.addColorStop(1, "#11221b");
  tctx.fillStyle = finGrad;
  tctx.fillRect(0, 0, 256, 256);

  // Two parallel royal-blue horizontal stripes across lower-mid fin
  tctx.fillStyle = "#1952a6";
  tctx.fillRect(0, 164, 256, 16);
  tctx.fillRect(0, 192, 256, 16);
  tctx.fillStyle = "rgba(110, 175, 255, 0.25)";
  tctx.fillRect(0, 164, 256, 3);
  tctx.fillRect(0, 192, 256, 3);

  // Bold amber-gold "X-133" tail code right above the blue stripes
  tctx.font = "900 50px 'Segoe UI', Arial, sans-serif";
  tctx.textAlign = "center";
  tctx.textBaseline = "middle";
  tctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  tctx.fillText("X-133", 136, 128);
  tctx.fillStyle = "#eca92d";
  tctx.fillText("X-133", 134, 126);

  // Subtle vertical rudder hinge seam
  tctx.strokeStyle = "rgba(8, 12, 10, 0.5)";
  tctx.lineWidth = 3;
  tctx.beginPath();
  tctx.moveTo(176, 12);
  tctx.lineTo(186, 248);
  tctx.stroke();
  tctx.restore();

  const tailFinMap = new THREE.CanvasTexture(tc);
  tailFinMap.colorSpace = THREE.SRGBColorSpace;
  tailFinMap.anisotropy = 4;
  tailFinMap.needsUpdate = true;

  // 3. Radial Spinning Propeller Motion-Blur Disc Texture
  const pc = document.createElement("canvas");
  pc.width = 128;
  pc.height = 128;
  const pctx = pc.getContext("2d");
  const pg = pctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  pg.addColorStop(0, "rgba(20, 24, 26, 0)");
  pg.addColorStop(0.25, "rgba(26, 30, 34, 0.24)");
  pg.addColorStop(0.78, "rgba(22, 26, 30, 0.2)");
  pg.addColorStop(0.88, "rgba(242, 184, 54, 0.48)");
  pg.addColorStop(0.96, "rgba(242, 184, 54, 0.16)");
  pg.addColorStop(1, "rgba(242, 184, 54, 0)");
  pctx.fillStyle = pg;
  pctx.fillRect(0, 0, 128, 128);

  // Subtle motion streaks
  pctx.strokeStyle = "rgba(220, 232, 240, 0.22)";
  pctx.lineWidth = 5;
  for (let a = 0; a < 3; a++) {
    const start = a * ((Math.PI * 2) / 3);
    pctx.beginPath();
    pctx.arc(64, 64, 42, start, start + 0.55);
    pctx.stroke();
  }

  const propBlurMap = new THREE.CanvasTexture(pc);
  propBlurMap.colorSpace = THREE.SRGBColorSpace;
  propBlurMap.needsUpdate = true;

  return { fuseMap, fuseBump, tailFinMap, propBlurMap };
}

function createBf109Textures() {
  // Helper to paint a crisp Luftwaffe Balkenkreuz centered at (0,0) with half-size s
  const drawBalkenkreuz = (ctx, s) => {
    const armW = s * 0.44;
    const whitePad = s * 0.14;
    // White outer right-angle frame
    ctx.fillStyle = "#f2f4f2";
    ctx.fillRect(-s, -armW * 0.5 - whitePad, s * 2, armW + whitePad * 2);
    ctx.fillRect(-armW * 0.5 - whitePad, -s, armW + whitePad * 2, s * 2);
    // Solid black inner cross
    ctx.fillStyle = "#141618";
    ctx.fillRect(-s * 0.94, -armW * 0.5, s * 1.88, armW);
    ctx.fillRect(-armW * 0.5, -s * 0.94, armW, s * 1.88);
  };

  // 1. Messerschmitt Bf 109E "Yellow Nose / White 14" Splinter Camo Fuselage (1024x512)
  // After LatheGeometry.rotateZ(+PI/2):
  //   canvas y=0 -> nose (-X), canvas y=512 -> tail (+X)
  //   u=0/1 (x=0/1024) -> top (+Y), u=0.25 (x=256) -> far (-Z), u=0.5 (x=512) -> belly (-Y), u=0.75 (x=768) -> camera (+Z)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  // Base RLM 02 Light Khaki-Sage Grey on upper fuselage
  ctx.fillStyle = "#8c937d";
  ctx.fillRect(0, 0, 1024, 512);

  // Geometric angular Luftwaffe RLM 71 Dark Olive-Slate Splinter Camo polygons
  ctx.fillStyle = "#364036";
  // Dorsal dark splinter band across cockpit & mid-fuselage (wraps across top u=0 & u=1)
  ctx.beginPath();
  ctx.moveTo(0, 155);
  ctx.lineTo(295, 175);
  ctx.lineTo(240, 315);
  ctx.lineTo(0, 290);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(1024, 155);
  ctx.lineTo(729, 175);
  ctx.lineTo(784, 315);
  ctx.lineTo(1024, 290);
  ctx.closePath();
  ctx.fill();

  // Rear dark olive splinter patch near tail
  ctx.beginPath();
  ctx.moveTo(0, 365);
  ctx.lineTo(265, 390);
  ctx.lineTo(310, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(1024, 365);
  ctx.lineTo(759, 390);
  ctx.lineTo(714, 512);
  ctx.lineTo(1024, 512);
  ctx.closePath();
  ctx.fill();

  // Pale RLM 65 Sky-Grey/Blue underside along belly (u in ~0.30..0.70)
  const bellyGrad = ctx.createLinearGradient(310, 0, 714, 0);
  bellyGrad.addColorStop(0, "#7c8d94");
  bellyGrad.addColorStop(0.5, "#98acb4");
  bellyGrad.addColorStop(1, "#7c8d94");
  ctx.fillStyle = bellyGrad;
  ctx.fillRect(318, 166, 388, 346);

  // Iconic Vibrant Battle of Britain RLM 04 Yellow Nose Cowling (y=0..168)
  const yellowGrad = ctx.createLinearGradient(0, 0, 1024, 0);
  yellowGrad.addColorStop(0, "#f8be24");
  yellowGrad.addColorStop(0.25, "#f0ad14");
  yellowGrad.addColorStop(0.5, "#d8920c");
  yellowGrad.addColorStop(0.75, "#f2b216");
  yellowGrad.addColorStop(1, "#f8be24");
  ctx.fillStyle = yellowGrad;
  ctx.fillRect(0, 0, 1024, 168);

  // Subtle top cowling gun trough shading on yellow nose
  ctx.fillStyle = "rgba(32, 24, 8, 0.35)";
  ctx.fillRect(24, 24, 36, 125);
  ctx.fillRect(964, 24, 36, 125);

  // Exhaust soot streaks streaming aft from cowling along both flanks
  [255, 769].forEach((cx) => {
    const soot = ctx.createLinearGradient(0, 120, 0, 280);
    soot.addColorStop(0, "rgba(18, 16, 14, 0.48)");
    soot.addColorStop(1, "rgba(18, 16, 14, 0)");
    ctx.fillStyle = soot;
    ctx.fillRect(cx - 28, 120, 56, 160);
  });

  // Crisp riveted fuselage panel lines (diffuse + bump)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(12, 14, 12, 0.38)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#3a3a3a";
  btx.lineWidth = 2.5;

  for (let y = 52; y < 490; y += 56) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();

    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Paint "14" + Balkenkreuz + Small Circular Cross Squadron Emblem on BOTH flanks
  // Camera-facing flank (+Z) is at cx=768 (upright with rotate(+PI/2)); Far flank (-Z) at cx=256 (rotate(-PI/2))
  [
    { cx: 768, rot: Math.PI * 0.5 },
    { cx: 256, rot: -Math.PI * 0.5 },
  ].forEach(({ cx, rot }) => {
    // 1. Bold White/Light-Grey Tactical Number "14" right behind cockpit
    ctx.save();
    ctx.translate(cx, 250);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    ctx.font = "900 44px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(18, 20, 18, 0.45)";
    ctx.fillText("14", 2, 2);
    ctx.fillStyle = "#e0e4de";
    ctx.fillText("14", 0, 0);
    ctx.restore();

    // 2. Crisp Luftwaffe Balkenkreuz behind "14"
    ctx.save();
    ctx.translate(cx, 326);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    drawBalkenkreuz(ctx, 24);
    ctx.restore();

    // 3. Small circular squadron crest (dark disc + crisp white X) behind Balkenkreuz
    ctx.save();
    ctx.translate(cx, 384);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    ctx.fillStyle = "#161a1c";
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f2f4f2";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.lineTo(6, 6);
    ctx.moveTo(6, -6);
    ctx.lineTo(-6, 6);
    ctx.stroke();
    ctx.restore();
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  // 2. Vertical Tail Fin Texture (Olive-Sage Front Fin + Bright Yellow Rudder + Tactical Emblem)
  const tc = document.createElement("canvas");
  tc.width = 256;
  tc.height = 256;
  const tctx = tc.getContext("2d");
  tctx.clearRect(0, 0, 256, 256);

  tctx.save();
  tctx.beginPath();
  tctx.moveTo(16, 248);
  tctx.lineTo(74, 56);
  tctx.quadraticCurveTo(120, 8, 174, 16);
  tctx.quadraticCurveTo(222, 26, 232, 118);
  tctx.lineTo(234, 248);
  tctx.closePath();
  tctx.clip();

  // Front half: Luftwaffe olive-sage splinter grey
  const finFront = tctx.createLinearGradient(0, 0, 155, 256);
  finFront.addColorStop(0, "#757d6a");
  finFront.addColorStop(0.55, "#5c6454");
  finFront.addColorStop(1, "#454e41");
  tctx.fillStyle = finFront;
  tctx.fillRect(0, 0, 158, 256);

  // Rear half (entire rudder): vibrant RLM 04 Yellow
  const rudderGrad = tctx.createLinearGradient(154, 0, 240, 256);
  rudderGrad.addColorStop(0, "#f8be24");
  rudderGrad.addColorStop(0.6, "#ebb016");
  rudderGrad.addColorStop(1, "#cf920c");
  tctx.fillStyle = rudderGrad;
  tctx.fillRect(156, 0, 100, 256);

  // Subtle rudder hinge seam + circular weathered patch on lower yellow rudder (as in photo)
  tctx.strokeStyle = "rgba(18, 20, 18, 0.55)";
  tctx.lineWidth = 3;
  tctx.beginPath();
  tctx.moveTo(156, 12);
  tctx.lineTo(156, 248);
  tctx.stroke();

  tctx.fillStyle = "rgba(92, 74, 28, 0.42)";
  tctx.beginPath();
  tctx.arc(198, 152, 20, 0, Math.PI * 2);
  tctx.fill();

  // Clean historical Iron Cross / Balkenkreuz tactical crest on upper fin (game-safe WWII marking)
  tctx.save();
  tctx.translate(114, 96);
  drawBalkenkreuz(tctx, 26);
  tctx.restore();
  tctx.restore();

  const tailFinMap = new THREE.CanvasTexture(tc);
  tailFinMap.colorSpace = THREE.SRGBColorSpace;
  tailFinMap.anisotropy = 4;
  tailFinMap.needsUpdate = true;

  // 3. Wing Balkenkreuz Decal Texture (sharp alpha-cutout decal for upper & lower wings)
  const wc = document.createElement("canvas");
  wc.width = 128;
  wc.height = 128;
  const wctx = wc.getContext("2d");
  wctx.clearRect(0, 0, 128, 128);
  wctx.save();
  wctx.translate(64, 64);
  drawBalkenkreuz(wctx, 52);
  wctx.restore();

  const wingCrossMap = new THREE.CanvasTexture(wc);
  wingCrossMap.colorSpace = THREE.SRGBColorSpace;
  wingCrossMap.anisotropy = 4;
  wingCrossMap.needsUpdate = true;

  return { fuseMap, fuseBump, tailFinMap, wingCrossMap };
}

function createStukaTextures() {
  const drawBalkenkreuz = (ctx, s) => {
    const armW = s * 0.44;
    const whitePad = s * 0.14;
    ctx.fillStyle = "#f2f4f2";
    ctx.fillRect(-s, -armW * 0.5 - whitePad, s * 2, armW + whitePad * 2);
    ctx.fillRect(-armW * 0.5 - whitePad, -s, armW + whitePad * 2, s * 2);
    ctx.fillStyle = "#141618";
    ctx.fillRect(-s * 0.94, -armW * 0.5, s * 1.88, armW);
    ctx.fillRect(-armW * 0.5, -s * 0.94, armW, s * 1.88);
  };

  // 1. Ju 87 Stuka Two-Tone RLM 70/71 Splinter Camo + Yellow Rear Band + Balkenkreuz (1024x512)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  // Base lighter moss-olive RLM 71
  ctx.fillStyle = "#626e53";
  ctx.fillRect(0, 0, 1024, 512);

  // Geometric dark pine-olive RLM 70 splinter polygons across upper hull & flanks
  ctx.fillStyle = "#344130";
  [
    [[0, 0], [320, 0], [285, 130], [0, 105]],
    [[1024, 0], [704, 0], [739, 130], [1024, 105]],
    [[0, 175], [300, 200], [250, 325], [0, 295]],
    [[1024, 175], [724, 200], [774, 325], [1024, 295]],
    [[0, 390], [280, 410], [315, 512], [0, 512]],
    [[1024, 390], [744, 410], [709, 512], [1024, 512]],
  ].forEach((pts) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  });

  // Pale sky-blue-grey RLM 65 underside (u in 0.31..0.69)
  const bellyGrad = ctx.createLinearGradient(315, 0, 709, 0);
  bellyGrad.addColorStop(0, "#7c919a");
  bellyGrad.addColorStop(0.5, "#94aab3");
  bellyGrad.addColorStop(1, "#7c919a");
  ctx.fillStyle = bellyGrad;
  ctx.fillRect(322, 0, 380, 512);

  // Iconic Bright Yellow Rear Fuselage Theater Band (right behind the Balkenkreuz!)
  const yBandGrad = ctx.createLinearGradient(0, 344, 0, 386);
  yBandGrad.addColorStop(0, "#f5c238");
  yBandGrad.addColorStop(0.6, "#e0a520");
  yBandGrad.addColorStop(1, "#c48814");
  ctx.fillStyle = yBandGrad;
  ctx.fillRect(0, 344, 1024, 40);

  // Exhaust soot streak behind nose manifold
  [258, 766].forEach((cx) => {
    const soot = ctx.createLinearGradient(0, 75, 0, 225);
    soot.addColorStop(0, "rgba(18, 16, 14, 0.48)");
    soot.addColorStop(1, "rgba(18, 16, 14, 0)");
    ctx.fillStyle = soot;
    ctx.fillRect(cx - 26, 75, 52, 150);
  });

  // Riveted aluminum panel lines (diffuse + bump)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(12, 16, 10, 0.42)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#383838";
  btx.lineWidth = 2.5;
  for (let y = 44; y < 495; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Paint Fuselage Balkenkreuz (ahead of yellow band) + Small Red-Triangle & Yellow Dot Nose Badges on BOTH flanks
  [
    { cx: 768, rot: Math.PI * 0.5 },
    { cx: 256, rot: -Math.PI * 0.5 },
  ].forEach(({ cx, rot }) => {
    // Balkenkreuz right ahead of the yellow rear band
    ctx.save();
    ctx.translate(cx, 304);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    drawBalkenkreuz(ctx, 25);
    ctx.restore();

    // Small red triangle emblem & yellow octane/tactical dot ahead of cockpit (matching photo!)
    ctx.save();
    ctx.translate(cx, 138);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    ctx.fillStyle = "#b8362c";
    ctx.strokeStyle = "#e8e4d8";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-10, 7);
    ctx.lineTo(-3, -7);
    ctx.lineTo(4, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e6b432";
    ctx.beginPath();
    ctx.arc(16, 2, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  // 2. Squared-off Stuka Vertical Tail Fin Texture (Olive Splinter + Pale Diamond Tactical Crest)
  const tc = document.createElement("canvas");
  tc.width = 256;
  tc.height = 256;
  const tctx = tc.getContext("2d");
  tctx.clearRect(0, 0, 256, 256);

  tctx.save();
  tctx.beginPath();
  tctx.moveTo(14, 248);
  tctx.lineTo(86, 28);
  tctx.quadraticCurveTo(100, 12, 198, 12);
  tctx.quadraticCurveTo(222, 14, 226, 38);
  tctx.lineTo(232, 248);
  tctx.closePath();
  tctx.clip();

  tctx.fillStyle = "#5c684f";
  tctx.fillRect(0, 0, 256, 256);
  tctx.fillStyle = "#344130";
  tctx.beginPath();
  tctx.moveTo(0, 0);
  tctx.lineTo(175, 0);
  tctx.lineTo(118, 256);
  tctx.lineTo(0, 256);
  tctx.closePath();
  tctx.fill();

  // Rudder hinge seam
  tctx.strokeStyle = "rgba(14, 18, 12, 0.55)";
  tctx.lineWidth = 3;
  tctx.beginPath();
  tctx.moveTo(164, 10);
  tctx.lineTo(172, 248);
  tctx.stroke();

  // Crisp pale geometric diamond emblem on fin (matching reference photo!)
  tctx.strokeStyle = "rgba(218, 224, 208, 0.72)";
  tctx.lineWidth = 6;
  tctx.beginPath();
  tctx.moveTo(138, 62);
  tctx.lineTo(174, 108);
  tctx.lineTo(138, 154);
  tctx.lineTo(102, 108);
  tctx.closePath();
  tctx.stroke();
  tctx.restore();

  const tailFinMap = new THREE.CanvasTexture(tc);
  tailFinMap.colorSpace = THREE.SRGBColorSpace;
  tailFinMap.anisotropy = 4;
  tailFinMap.needsUpdate = true;

  return { fuseMap, fuseBump, tailFinMap };
}

function createHeavyGunshipTextures() {
  const drawBalkenkreuz = (ctx, s) => {
    const armW = s * 0.44;
    const whitePad = s * 0.14;
    ctx.fillStyle = "#f2f4f2";
    ctx.fillRect(-s, -armW * 0.5 - whitePad, s * 2, armW + whitePad * 2);
    ctx.fillRect(-armW * 0.5 - whitePad, -s, armW + whitePad * 2, s * 2);
    ctx.fillStyle = "#141618";
    ctx.fillRect(-s * 0.94, -armW * 0.5, s * 1.88, armW);
    ctx.fillRect(-armW * 0.5, -s * 0.94, armW, s * 1.88);
  };

  // Bf 110 Heavy Gunship Mottled Olive-Brown & Slate-Grey Camo + Yellow Rear Band (1024x512)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  ctx.fillStyle = "#5a533e";
  ctx.fillRect(0, 0, 1024, 512);

  // Dark olive-slate & warm brown mottling across fuselage
  ctx.fillStyle = "#363b34";
  [
    [120, 70, 240, 120],
    [880, 70, 240, 120],
    [140, 240, 260, 130],
    [860, 240, 260, 130],
    [110, 420, 220, 110],
    [890, 420, 220, 110],
  ].forEach(([cx, cy, rw, rh]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw * 0.5, rh * 0.5, 0.25, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle khaki-tan mottled dapple spots
  ctx.fillStyle = "rgba(138, 122, 86, 0.45)";
  for (let i = 0; i < 28; i++) {
    const mx = (i * 157 + 40) % 1024;
    const my = (i * 97 + 30) % 480;
    ctx.beginPath();
    ctx.ellipse(mx, my, 24 + (i % 4) * 9, 14 + (i % 3) * 6, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pale slate-grey belly
  ctx.fillStyle = "#7d8b8e";
  ctx.fillRect(326, 0, 372, 512);

  // Iconic Bold Yellow Rear Fuselage Band right behind the Balkenkreuz
  const yg = ctx.createLinearGradient(0, 342, 0, 384);
  yg.addColorStop(0, "#f5c238");
  yg.addColorStop(0.6, "#dfa21e");
  yg.addColorStop(1, "#bd8212");
  ctx.fillStyle = yg;
  ctx.fillRect(0, 342, 1024, 40);

  // Riveted panels + bump
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(14, 16, 12, 0.42)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#363636";
  btx.lineWidth = 2.5;
  for (let y = 44; y < 495; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Balkenkreuz + Golden Nose Squadron Emblem on BOTH flanks
  [
    { cx: 768, rot: Math.PI * 0.5 },
    { cx: 256, rot: -Math.PI * 0.5 },
  ].forEach(({ cx, rot }) => {
    ctx.save();
    ctx.translate(cx, 302);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    drawBalkenkreuz(ctx, 25);
    ctx.restore();

    ctx.save();
    ctx.translate(cx, 128);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    ctx.fillStyle = "#e6b432";
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b1f08";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  return { fuseMap, fuseBump };
}

function createBossVariantTextures(cfg) {
  const drawBalkenkreuz = (ctx, s) => {
    const armW = s * 0.44;
    const whitePad = s * 0.14;
    ctx.fillStyle = "#f2f4f2";
    ctx.fillRect(-s, -armW * 0.5 - whitePad, s * 2, armW + whitePad * 2);
    ctx.fillRect(-armW * 0.5 - whitePad, -s, armW + whitePad * 2, s * 2);
    ctx.fillStyle = "#141618";
    ctx.fillRect(-s * 0.94, -armW * 0.5, s * 1.88, armW);
    ctx.fillRect(-armW * 0.5, -s * 0.94, armW, s * 1.88);
  };

  // 1. Fuselage Camouflage Map + Bump (1024x512)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  ctx.fillStyle = cfg.baseHex;
  ctx.fillRect(0, 0, 1024, 512);

  // Mottled / Blotched theater camouflage
  ctx.fillStyle = cfg.mottleHex;
  for (let i = 0; i < 24; i++) {
    const cx = (i * 173 + 45) % 1024;
    const cy = (i * 89 + 28) % 480;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 55 + (i % 4) * 24, 28 + (i % 3) * 14, (i % 5) * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  if (cfg.mottle2Hex) {
    ctx.fillStyle = cfg.mottle2Hex;
    for (let i = 0; i < 16; i++) {
      const cx = (i * 211 + 80) % 1024;
      const cy = (i * 113 + 50) % 480;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 38 + (i % 3) * 18, 22 + (i % 3) * 10, -0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Underside belly tone
  ctx.fillStyle = cfg.bellyHex;
  ctx.fillRect(326, 0, 372, 512);

  // Riveted aluminum panel lines + bump map
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(12, 16, 18, 0.36)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#3a3a3a";
  btx.lineWidth = 2.5;
  for (let y = 38; y < 500; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Fuselage insignia on BOTH flanks (night roundel for He 177, crisp Balkenkreuz for Ju 290/390/Me 264)
  [
    { cx: 768, rot: Math.PI * 0.5 },
    { cx: 256, rot: -Math.PI * 0.5 },
  ].forEach(({ cx, rot }) => {
    ctx.save();
    ctx.translate(cx, 320);
    ctx.rotate(rot);
    ctx.scale(1.0, 2.25);
    if (cfg.insignia === "night_roundel") {
      ctx.fillStyle = "#1b3460";
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#cfd6dc";
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#a8332c";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawBalkenkreuz(ctx, 26);
    }
    ctx.restore();
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  // 2. Wing Camouflage Map (512x512)
  const wc = document.createElement("canvas");
  wc.width = 512;
  wc.height = 512;
  const wctx = wc.getContext("2d");
  wctx.fillStyle = cfg.baseHex;
  wctx.fillRect(0, 0, 512, 512);
  wctx.fillStyle = cfg.mottleHex;
  for (let i = 0; i < 14; i++) {
    const x = (i * 117 + 25) % 512;
    const y = (i * 79 + 30) % 512;
    wctx.beginPath();
    wctx.ellipse(x, y, 52 + (i % 3) * 22, 34 + (i % 3) * 16, 0.28, 0, Math.PI * 2);
    wctx.fill();
  }
  if (cfg.mottle2Hex) {
    wctx.fillStyle = cfg.mottle2Hex;
    for (let i = 0; i < 9; i++) {
      const x = (i * 149 + 40) % 512;
      const y = (i * 97 + 20) % 512;
      wctx.beginPath();
      wctx.ellipse(x, y, 36 + (i % 3) * 14, 24 + (i % 2) * 12, -0.25, 0, Math.PI * 2);
      wctx.fill();
    }
  }
  wctx.strokeStyle = "rgba(12, 16, 18, 0.34)";
  wctx.lineWidth = 2;
  for (let i = 48; i < 512; i += 56) {
    wctx.beginPath();
    wctx.moveTo(i, 0);
    wctx.lineTo(i, 512);
    wctx.stroke();
    wctx.beginPath();
    wctx.moveTo(0, i);
    wctx.lineTo(512, i);
    wctx.stroke();
  }

  const wingMap = new THREE.CanvasTexture(wc);
  wingMap.colorSpace = THREE.SRGBColorSpace;
  wingMap.anisotropy = 4;
  wingMap.needsUpdate = true;

  return { fuseMap, fuseBump, wingMap };
}

function createFortressTextures() {
  // 1. Two-tone Olive-Drab & Khaki-Tan Camouflage Fuselage Texture (1024x512)
  const fc = document.createElement("canvas");
  fc.width = 1024;
  fc.height = 512;
  const ctx = fc.getContext("2d");

  const fb = document.createElement("canvas");
  fb.width = 1024;
  fb.height = 512;
  const btx = fb.getContext("2d");

  // Rich WWII Olive-Drab Green base
  ctx.fillStyle = "#4d5a38";
  ctx.fillRect(0, 0, 1024, 512);

  // Warm Khaki-Tan camouflage bands wrapping organically across the fuselage
  ctx.fillStyle = "#837954";
  [
    [0, 55, 340, 115],
    [684, 55, 340, 115],
    [0, 225, 325, 130],
    [699, 225, 325, 130],
    [0, 395, 290, 95],
    [734, 395, 290, 95],
  ].forEach(([x, y, w, h]) => {
    ctx.beginPath();
    ctx.ellipse(x + w * 0.5, y + h * 0.5, w * 0.56, h * 0.52, 0.16, 0, Math.PI * 2);
    ctx.fill();
  });

  // Darker slate-olive belly (u in 0.32..0.68)
  const bellyGrad = ctx.createLinearGradient(320, 0, 704, 0);
  bellyGrad.addColorStop(0, "#38422d");
  bellyGrad.addColorStop(0.5, "#2b3323");
  bellyGrad.addColorStop(1, "#38422d");
  ctx.fillStyle = bellyGrad;
  ctx.fillRect(326, 0, 372, 512);

  // Riveted aluminum panel seams (diffuse + bump)
  btx.fillStyle = "#888888";
  btx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "rgba(18, 22, 14, 0.42)";
  ctx.lineWidth = 2;
  btx.strokeStyle = "#3a3a3a";
  btx.lineWidth = 2.5;
  for (let y = 36; y < 500; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(0, y);
    btx.lineTo(1024, y);
    btx.stroke();
  }
  for (let x = 64; x < 1024; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
    btx.beginPath();
    btx.moveTo(x, 0);
    btx.lineTo(x, 512);
    btx.stroke();
  }

  // Muted crimson tactical emblem patches on mid-rear fuselage flanks (matching reference!)
  [248, 776].forEach((cx) => {
    ctx.fillStyle = "#a33930";
    ctx.fillRect(cx - 48, 305, 96, 48);
    ctx.strokeStyle = "rgba(220, 195, 140, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 44, 309, 88, 40);
  });

  const fuseMap = new THREE.CanvasTexture(fc);
  fuseMap.colorSpace = THREE.SRGBColorSpace;
  fuseMap.anisotropy = 4;
  fuseMap.needsUpdate = true;

  const fuseBump = new THREE.CanvasTexture(fb);
  fuseBump.needsUpdate = true;

  // 2. Camouflaged Wing Surface Texture (Olive + Khaki bands + Red tactical insignia + Yellow wingtip)
  const wc = document.createElement("canvas");
  wc.width = 512;
  wc.height = 512;
  const wctx = wc.getContext("2d");
  wctx.fillStyle = "#4d5a38";
  wctx.fillRect(0, 0, 512, 512);

  // Diagonal khaki-tan camo stripes across the wing
  wctx.fillStyle = "#837954";
  [
    [40, -20, 115, 560],
    [255, -20, 125, 560],
  ].forEach(([x, y, w, h]) => {
    wctx.save();
    wctx.translate(x + w * 0.5, y + h * 0.5);
    wctx.rotate(0.26);
    wctx.fillRect(-w * 0.5, -h * 0.5, w, h);
    wctx.restore();
  });

  // Panel grid + control surface lines
  wctx.strokeStyle = "rgba(18, 22, 14, 0.42)";
  wctx.lineWidth = 2;
  for (let i = 48; i < 512; i += 56) {
    wctx.beginPath();
    wctx.moveTo(i, 0);
    wctx.lineTo(i, 512);
    wctx.stroke();
    wctx.beginPath();
    wctx.moveTo(0, i);
    wctx.lineTo(512, i);
    wctx.stroke();
  }

  const wingMap = new THREE.CanvasTexture(wc);
  wingMap.colorSpace = THREE.SRGBColorSpace;
  wingMap.anisotropy = 4;
  wingMap.needsUpdate = true;

  // 3. Faceted B-17 Bombardier Glass Nose Greenhouse Texture (spiderweb ribs!)
  const nc = document.createElement("canvas");
  nc.width = 256;
  nc.height = 256;
  const nctx = nc.getContext("2d");
  const nGrad = nctx.createLinearGradient(0, 0, 0, 256);
  nGrad.addColorStop(0, "#75a8be");
  nGrad.addColorStop(0.5, "#3e5c6e");
  nGrad.addColorStop(1, "#21333e");
  nctx.fillStyle = nGrad;
  nctx.fillRect(0, 0, 256, 256);

  // Crisp light-grey spiderweb glass framing ribs
  nctx.strokeStyle = "#cbd6d4";
  nctx.lineWidth = 5;
  for (let x = 0; x <= 256; x += 32) {
    nctx.beginPath();
    nctx.moveTo(x, 0);
    nctx.lineTo(x, 256);
    nctx.stroke();
  }
  for (let y = 44; y <= 220; y += 54) {
    nctx.beginPath();
    nctx.moveTo(0, y);
    nctx.lineTo(256, y);
    nctx.stroke();
  }

  const noseGlassMap = new THREE.CanvasTexture(nc);
  noseGlassMap.colorSpace = THREE.SRGBColorSpace;
  noseGlassMap.needsUpdate = true;

  // 4. Giant Underwing Fuel/Bomb Pod Texture (olive-grey segments + crimson striped warning bands!)
  const pc = document.createElement("canvas");
  pc.width = 256;
  pc.height = 256;
  const pctx = pc.getContext("2d");

  const podGrad = pctx.createLinearGradient(0, 0, 0, 256);
  podGrad.addColorStop(0, "#8d9488");
  podGrad.addColorStop(0.32, "#747b70");
  podGrad.addColorStop(0.7, "#5a6156");
  podGrad.addColorStop(1, "#444a41");
  pctx.fillStyle = podGrad;
  pctx.fillRect(0, 0, 256, 256);

  // Faceted armor panel lines
  pctx.strokeStyle = "rgba(22, 26, 20, 0.45)";
  pctx.lineWidth = 3;
  for (let x = 0; x < 256; x += 32) {
    pctx.beginPath();
    pctx.moveTo(x, 0);
    pctx.lineTo(x, 256);
    pctx.stroke();
  }
  for (let y = 64; y < 256; y += 64) {
    pctx.beginPath();
    pctx.moveTo(0, y);
    pctx.lineTo(256, y);
    pctx.stroke();
  }

  // Iconic crimson-red hatched hazard ring around the rounded nose cap & mid-rear seam (matching photo!)
  const drawHazardBand = (yPos, h) => {
    pctx.fillStyle = "#c93f32";
    pctx.fillRect(0, yPos, 256, h);
    pctx.fillStyle = "rgba(240, 232, 215, 0.45)";
    for (let x = 0; x < 256; x += 18) {
      pctx.fillRect(x, yPos + 2, 6, h - 4);
    }
  };
  drawHazardBand(52, 16);
  drawHazardBand(168, 12);

  const podMap = new THREE.CanvasTexture(pc);
  podMap.colorSpace = THREE.SRGBColorSpace;
  podMap.needsUpdate = true;

  return { fuseMap, fuseBump, wingMap, noseGlassMap, podMap };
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
    this.zeroTextures = null;
    this.bf109Textures = null;
    this.stukaTextures = null;
    this.gunshipTextures = null;
    this.fortressTextures = null;
    this.bossStage1Group = null;
    this.bossVariants = {};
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
    this.spreadPool = [];
    this.cannonPool = [];
    this.rocketPool = [];
    this.bombPool = [];
    this.enemyOrbPool = [];
    this.enemyLaserPool = [];
    this.particlePool = [];
    this.projectileGeos = null;
    this.muzzleFlashes = null;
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
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x7c604c, 1340, 2100);

    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
      this.scene.environmentIntensity = 0.64;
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
    this.sparkleSpriteTex = createSparkleSpriteTexture();
    this.cityTex = createCityBuildingTexture();
    this.coinTextures = createMeritCoinTextures();
    this.collectibleEmblems = createCollectibleEmblemTextures();
    this.zeroTextures = createZeroTextures();
    this.bf109Textures = createBf109Textures();
    this.stukaTextures = createStukaTextures();
    this.gunshipTextures = createHeavyGunshipTextures();
    this.fortressTextures = createFortressTextures();

    this.setupLights();
    this.setupSkyAndGround();
    this.setupBackdropPools();
    this.setupDepartureAirfield();
    this.setupProjectileGeometries();
    this.setupPlayerPlane();
    this.setupBossGroup();
    this.setupStage1BossGroup();
    this.setupStageBossVariants();

    try {
      this.composer = new EffectComposer(this.renderer);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(W, H);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), 0.42, 0.45, 0.80);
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
    // High-contrast 2.5D studio-grade WWII lighting: vibrant illumination + deep sculpted shadows + gleaming clearcoat rim
    this.hemiLight = new THREE.HemisphereLight(0xfff0d4, 0x1b242c, 0.84);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff5e0, 2.68);
    this.sunLight.position.set(290, 500, 520);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1536, 1536);
    this.sunLight.shadow.camera.left = -640;
    this.sunLight.shadow.camera.right = 640;
    this.sunLight.shadow.camera.top = 360;
    this.sunLight.shadow.camera.bottom = -360;
    this.sunLight.shadow.camera.near = 120;
    this.sunLight.shadow.camera.far = 1650;
    this.sunLight.shadow.bias = -0.00055;
    this.scene.add(this.sunLight);

    // Crisp cool-silver rim light carving aircraft wings, canopies, and metallic contours
    this.rimLight = new THREE.DirectionalLight(0x9ed4ff, 1.58);
    this.rimLight.position.set(-440, 250, -240);
    this.scene.add(this.rimLight);

    // Specular sky key fill from camera-upper angle to bring out glossy 2.5D lacquer varnish
    this.skyFillLight = new THREE.DirectionalLight(0xe8f4ff, 0.84);
    this.skyFillLight.position.set(-120, 340, 460);
    this.scene.add(this.skyFillLight);

    // Warm ground bounce fill for rich lower-fuselage readability
    this.bounceLight = new THREE.DirectionalLight(0xd9a864, 0.44);
    this.bounceLight.position.set(40, -340, 140);
    this.scene.add(this.bounceLight);

    this.fxPointLight = new THREE.PointLight(0xffa64d, 0, 700, 1.25);
    this.fxPointLight.position.set(0, 0, 85);
    this.scene.add(this.fxPointLight);

    // Dedicated hero key light tracking the player warbird so colors & clearcoat stay luminous in every theater
    this.playerKeyLight = new THREE.PointLight(0xfff6e2, 2.9, 320, 1.35);
    this.playerKeyLight.position.set(-220, 40, 125);
    this.scene.add(this.playerKeyLight);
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
    this.runwayMat = new THREE.MeshPhysicalMaterial({
      map: createTarmacTexture(),
      roughness: 0.54,
      metalness: 0.24,
      clearcoat: 0.36,
      clearcoatRoughness: 0.42,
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
      top: "#587544",
      mid: "#3e5730",
      belly: "#9cb0a0",
      wing: "#4c693c",
      spinner: "#f0c44d",
      spinnerTip: "#d4332a",
    };
    const fuseTex = createMK1FuselageTextures(defaultLiv);
    const wingTex = createMK1WingTexture(defaultLiv);

    this.playerFuseMat = new THREE.MeshPhysicalMaterial({
      map: fuseTex.map,
      bumpMap: fuseTex.bumpMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: fuseTex.map,
      emissiveIntensity: 0.28,
      bumpScale: 0.5,
      roughness: 0.26,
      metalness: 0.3,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
      envMapIntensity: 2.35,
    });
    this.playerWingMat = new THREE.MeshPhysicalMaterial({
      map: wingTex,
      bumpMap: fuseTex.bumpMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: wingTex,
      emissiveIntensity: 0.26,
      bumpScale: 0.35,
      roughness: 0.28,
      metalness: 0.28,
      clearcoat: 0.74,
      clearcoatRoughness: 0.18,
      envMapIntensity: 2.25,
    });
    this.playerSpinnerMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0c44d,
      emissive: 0xf0c44d,
      emissiveIntensity: 0.24,
      roughness: 0.2,
      metalness: 0.55,
      clearcoat: 0.88,
      clearcoatRoughness: 0.12,
      envMapIntensity: 2.4,
    });
    this.playerSpinnerTipMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4332a,
      emissive: 0xd4332a,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.42,
      clearcoat: 0.88,
      clearcoatRoughness: 0.12,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1e1a, roughness: 0.3, metalness: 0.8 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xb86a3a, emissive: 0x3b1c08, emissiveIntensity: 0.25, roughness: 0.28, metalness: 0.76 });
    const yellowTipMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7ca48,
      emissive: 0x6b4b08,
      emissiveIntensity: 0.35,
      roughness: 0.24,
      metalness: 0.22,
      clearcoat: 0.7,
    });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf6f2e4, emissive: 0x3a3832, emissiveIntensity: 0.18, roughness: 0.32 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xd4332a, emissive: 0x4f0e0a, emissiveIntensity: 0.28, roughness: 0.28 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x1e478c, emissive: 0x0b1f44, emissiveIntensity: 0.25, roughness: 0.3 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa8ecff,
      emissive: 0x1a4a5e,
      emissiveIntensity: 0.22,
      roughness: 0.05,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transmission: 0.46,
      transparent: true,
      opacity: 0.86,
      envMapIntensity: 2.5,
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

    // 2. Side Copper Exhaust Manifold Stubs (6 staggered pipes + lively Merlin V12 exhaust flames!)
    this.playerExhaustFlames = [];
    const exhFlameGeo = new THREE.ConeGeometry(1.15, 6.2, 7);
    [-1, 1].forEach((side) => {
      for (let e = 0; e < 6; e++) {
        const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 3.4, 7), copperMat);
        stub.position.set(16 - e * 2.1, 1.4, side * 6.8);
        stub.rotation.z = 0.72;
        stub.rotation.x = side * 0.3;
        this.playerBodyGroup.add(stub);
      }

      // Lively flickering engine exhaust flame cone + warm-blue combustion glow along the manifold!
      const flameMat = new THREE.MeshBasicMaterial({
        color: 0xffa63d,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameMesh = new THREE.Mesh(exhFlameGeo, flameMat);
      flameMesh.rotation.z = Math.PI * 0.5;
      flameMesh.position.set(7.5, 1.3, side * 7.4);

      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xc2ecff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameCore = new THREE.Mesh(exhFlameGeo, coreMat);
      flameCore.rotation.z = Math.PI * 0.5;
      flameCore.scale.set(0.55, 0.62, 0.55);
      flameCore.position.set(9.2, 1.3, side * 7.4);

      const exhHaloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff9a38,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const exhHalo = new THREE.Sprite(exhHaloMat);
      exhHalo.position.set(9.5, 1.4, side * 7.8);
      exhHalo.scale.set(13, 8, 1);

      this.playerBodyGroup.add(flameMesh, flameCore, exhHalo);
      this.playerExhaustFlames.push({ flameMesh, flameCore, exhHalo, flameMat, exhHaloMat });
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

      // Navigation tip light (red port -Z, green starboard +Z) + luminous 2.5D glow halo + wingtip vapor ribbon!
      const navHex = side < 0 ? 0xff3b2f : 0x45ff8e;
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(1.25, 8, 8),
        new THREE.MeshBasicMaterial({ color: navHex })
      );
      navLight.position.set(4.5, 0.5, side * 41.5);
      const navGlowMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: navHex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const navGlow = new THREE.Sprite(navGlowMat);
      navGlow.position.set(4.5, 0.5, side * 41.8);
      navGlow.scale.set(11, 11, 1);

      // Sleek aerodynamic wingtip air-vortex trail cone (intensifies dynamically during climbs/dives!)
      const trailMat = new THREE.MeshBasicMaterial({
        color: 0xeaf6ff,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const trailMesh = new THREE.Mesh(new THREE.ConeGeometry(1.35, 34, 6), trailMat);
      trailMesh.rotation.z = Math.PI * 0.5;
      trailMesh.position.set(-14, 0.4, side * 41.4);

      if (!this.playerWingTrails) this.playerWingTrails = [];
      this.playerWingTrails.push({ trailMesh, trailMat, navGlowMat, navGlow });
      this.playerBodyGroup.add(navLight, navGlow, trailMesh);

      // Prominent Twin 20mm Wing Cannons + Underwing Rocket Launch Pylons!
      const cannonBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 16, 10), darkMetal);
      cannonBarrel.rotation.z = -Math.PI * 0.5;
      cannonBarrel.position.set(16.5, -2.8, side * 16.5);
      cannonBarrel.castShadow = true;
      const cannonCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 4.5, 10), copperMat);
      cannonCollar.rotation.z = -Math.PI * 0.5;
      cannonCollar.position.set(11.5, -2.8, side * 16.5);
      const rocketRail = new THREE.Mesh(new THREE.BoxGeometry(14, 1.6, 1.6), darkMetal);
      rocketRail.position.set(1.5, -4.6, side * 22.5);
      const railBracket = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.2, 1.4), copperMat);
      railBracket.position.set(2.5, -3.0, side * 22.5);
      this.playerBodyGroup.add(cannonBarrel, cannonCollar, rocketRail, railBracket);
    });

    // 4b. 3D Muzzle Flash assemblies attached to twin wing cannons + center/underbelly launcher
    const buildMuzzleFlash = (posX, posY, posZ) => {
      const grp = new THREE.Group();
      grp.position.set(posX, posY, posZ);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flareMat = new THREE.MeshBasicMaterial({
        color: 0xffd466,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const cone = new THREE.Mesh(this.projectileGeos.muzzleCone, flareMat);
      cone.rotation.z = -Math.PI * 0.5;
      cone.position.x = 7.5;
      const starA = new THREE.Mesh(this.projectileGeos.muzzleSpike, coreMat);
      const starB = new THREE.Mesh(this.projectileGeos.muzzleSpike, coreMat);
      starB.rotation.x = Math.PI * 0.5;
      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xffbe52,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(22, 22, 1);
      halo.position.x = 3;
      grp.add(cone, starA, starB, halo);
      grp.visible = false;
      grp.userData = { coreMat, flareMat, haloMat, halo };
      this.playerBodyGroup.add(grp);
      return grp;
    };

    this.muzzleFlashes = {
      left: buildMuzzleFlash(25.2, -2.8, -16.5),
      right: buildMuzzleFlash(25.2, -2.8, 16.5),
      center: buildMuzzleFlash(27.5, -2.2, 0),
    };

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

    // Sculpted elliptical horizontal tailplanes matching the iconic Spitfire silhouette
    const hStabShape = new THREE.Shape();
    hStabShape.moveTo(-4.8, 0);
    hStabShape.bezierCurveTo(-5.8, 6, -4.4, 13.2, -0.4, 14.5);
    hStabShape.bezierCurveTo(3.2, 14.2, 5.2, 8.5, 4.8, 0);
    hStabShape.closePath();
    const hStabGeo = new THREE.ExtrudeGeometry(hStabShape, {
      depth: 1.2,
      bevelEnabled: true,
      bevelSize: 0.3,
      bevelThickness: 0.3,
    });
    hStabGeo.rotateX(Math.PI * 0.5);
    const hStabR = new THREE.Mesh(hStabGeo, this.playerWingMat);
    hStabR.position.set(-25, 2.2, 1.4);
    hStabR.castShadow = true;
    const hStabL = new THREE.Mesh(hStabGeo, this.playerWingMat);
    hStabL.position.set(-25, 2.2, -1.4);
    hStabL.scale.z = -1;
    hStabL.castShadow = true;
    this.playerBodyGroup.add(hStabR, hStabL);

    // 6. Spitfire Nose Spinner Cone + 3-Blade Yellow-Tipped Propeller + Radial Motion-Blur Disc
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
      blade.rotation.y = 0.22;
      const yellowTip = new THREE.Mesh(new THREE.BoxGeometry(1.35, 3.4, 2.8), yellowTipMat);
      yellowTip.position.y = 17.5;
      yellowTip.rotation.y = 0.22;
      holder.add(blade, yellowTip);
      this.playerPropGroup.add(holder);
    }
    const propBlurDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshBasicMaterial({
        map: this.zeroTextures ? this.zeroTextures.propBlurMap : null,
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    propBlurDisc.rotation.y = Math.PI * 0.5;
    propBlurDisc.position.x = 0.6;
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
    this.playerShieldMesh = new THREE.Group();
    const shieldDome = new THREE.Mesh(
      new THREE.SphereGeometry(40, 24, 18),
      new THREE.MeshPhysicalMaterial({
        color: 0x62d0ff,
        emissive: 0x1b7ec4,
        emissiveIntensity: 0.72,
        transparent: true,
        opacity: 0.26,
        roughness: 0.08,
        clearcoat: 1.0,
        depthWrite: false,
      })
    );
    const shieldRingA = new THREE.Mesh(
      new THREE.TorusGeometry(41, 1.15, 8, 36),
      new THREE.MeshBasicMaterial({
        color: 0x9ce8ff,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const shieldRingB = new THREE.Mesh(
      new THREE.TorusGeometry(39, 0.9, 8, 32),
      new THREE.MeshBasicMaterial({
        color: 0x5cc4ff,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    shieldRingB.rotation.x = Math.PI * 0.5;
    this.playerShieldMesh.add(shieldDome, shieldRingA, shieldRingB);
    this.playerShieldMesh.userData = { shieldRingA, shieldRingB };
    this.playerShieldMesh.scale.set(1.18, 0.85, 1.0);
    this.playerShieldMesh.visible = false;
    this.playerRoot.add(this.playerShieldMesh);

    // 7. Retractable Main Landing Gear + Tailwheel (deployed on runway, folds smoothly into wings on liftoff!)
    this.playerLandingGear = new THREE.Group();
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x151718, roughness: 0.82, metalness: 0.12 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x9ca49a, roughness: 0.35, metalness: 0.72 });
    const mainGearLegs = [];
    [-1, 1].forEach((side) => {
      const legGrp = new THREE.Group();
      legGrp.position.set(8.2, -3.5, side * 11.5);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.95, 11.5, 8), darkMetal);
      strut.position.y = -5.5;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 2.2, 14), tireMat);
      wheel.rotation.x = Math.PI * 0.5;
      wheel.position.set(0.8, -11.2, 0);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 2.4, 10), hubMat);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(0.8, -11.2, 0);
      legGrp.add(strut, wheel, hub);
      this.playerLandingGear.add(legGrp);
      mainGearLegs.push({ legGrp, side });
    });
    const tailLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 5.2, 6), darkMetal);
    tailLeg.position.set(-22.5, -5.2, 0);
    const tailTire = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 1.2, 10), tireMat);
    tailTire.rotation.x = Math.PI * 0.5;
    tailTire.position.set(-23.0, -7.8, 0);
    this.playerLandingGear.add(tailLeg, tailTire);
    this.playerLandingGear.userData = { mainGearLegs, tailLeg, tailTire };
    this.playerBodyGroup.add(this.playerLandingGear);

    this.scene.add(this.playerRoot);
  }

  setupDepartureAirfield() {
    this.departureAirfieldGroup = new THREE.Group();
    const grp = this.departureAirfieldGroup;

    const hangarMat = new THREE.MeshStandardMaterial({ color: 0x3b4336, roughness: 0.58, metalness: 0.42 });
    const darkBayMat = new THREE.MeshBasicMaterial({ color: 0x121510 });
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x525949, roughness: 0.65, metalness: 0.22 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x30362b, roughness: 0.55, metalness: 0.4 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ac0d6,
      emissive: 0x1a3d4d,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      clearcoat: 0.9,
    });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xe6b53a, roughness: 0.45 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xb8362a, roughness: 0.48 });
    const sandMat = new THREE.MeshStandardMaterial({ color: 0x9c865b, roughness: 0.92 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x20241d, roughness: 0.42, metalness: 0.7 });

    // 1. Arched Corrugated WWII Hangar ("HANGAR 01") behind departure apron
    const hangarWrap = new THREE.Group();
    hangarWrap.position.set(125, 0, -112);
    const archShape = new THREE.Shape();
    archShape.moveTo(-88, 0);
    archShape.lineTo(-88, 36);
    archShape.quadraticCurveTo(0, 104, 88, 36);
    archShape.lineTo(88, 0);
    archShape.closePath();
    const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 112, bevelEnabled: false });
    archGeo.translate(0, 0, -56);
    const archBody = new THREE.Mesh(archGeo, hangarMat);
    archBody.castShadow = true;
    archBody.receiveShadow = true;

    const openBay = new THREE.Mesh(new THREE.BoxGeometry(118, 44, 4), darkBayMat);
    openBay.position.set(0, 22, 56.5);
    const lampGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xffd97a,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    lampGlow.position.set(0, 40, 60);
    lampGlow.scale.set(66, 36, 1);

    // Painted "HANGAR 01" sign board
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 256;
    signCanvas.height = 64;
    const sctx = signCanvas.getContext("2d");
    sctx.fillStyle = "#262b21";
    sctx.fillRect(0, 0, 256, 64);
    sctx.strokeStyle = "#d9b452";
    sctx.lineWidth = 4;
    sctx.strokeRect(4, 4, 248, 56);
    sctx.fillStyle = "#f0e5c2";
    sctx.font = "900 32px 'Segoe UI', sans-serif";
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.fillText("HANGAR 01", 128, 34);
    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(76, 18),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signBoard.position.set(0, 54, 57.5);
    hangarWrap.add(archBody, openBay, lampGlow, signBoard);
    grp.add(hangarWrap);

    // 2. WWII Control Tower with Checkered Collar, Panoramic Cab, Spinning Radar & Blinking Beacon
    const towerWrap = new THREE.Group();
    towerWrap.position.set(290, 0, -78);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(44, 96, 42), towerMat);
    shaft.position.y = 48;
    shaft.castShadow = true;
    const warnBand = new THREE.Mesh(new THREE.BoxGeometry(48, 8, 46), yellowMat);
    warnBand.position.y = 98;
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(31, 25, 22, 6), glassMat);
    cab.position.y = 113;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(58, 7, 54), roofMat);
    roof.position.y = 127;
    roof.castShadow = true;

    const radarGroup = new THREE.Group();
    radarGroup.position.set(0, 142, 0);
    const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 16, 6), darkMetal);
    radarPole.position.y = -6;
    const radarBar = new THREE.Mesh(new THREE.BoxGeometry(28, 6, 3.2), new THREE.MeshStandardMaterial({ color: 0xbac2b4, metalness: 0.65, roughness: 0.35 }));
    radarGroup.add(radarPole, radarBar);

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff4638 });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(3.4, 8, 8), beaconMat);
    beacon.position.set(22, 134, 14);
    const beaconGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0xff4638,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beaconGlow = new THREE.Sprite(beaconGlowMat);
    beaconGlow.position.set(22, 134, 16);
    beaconGlow.scale.set(24, 24, 1);

    towerWrap.add(shaft, warnBand, cab, roof, radarGroup, beacon, beaconGlow);
    grp.add(towerWrap);

    // 3. Animated Orange-White Striped Windsock on Pole
    const sockWrap = new THREE.Group();
    sockWrap.position.set(362, 0, -56);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.4, 58, 8), darkMetal);
    pole.position.y = 29;
    const sockCloth = new THREE.Group();
    sockCloth.position.set(1, 56, 0);
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xe86428, roughness: 0.6 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e4, roughness: 0.6 });
    for (let s = 0; s < 4; s++) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(4.2 - s * 0.65, 4.8 - s * 0.65, 6.5, 8),
        s % 2 === 0 ? orangeMat : whiteMat
      );
      seg.rotation.z = Math.PI * 0.5;
      seg.position.x = 4 + s * 6.2;
      sockCloth.add(seg);
    }
    sockWrap.add(pole, sockCloth);
    grp.add(sockWrap);

    // 4. Fuel Drums & Sandbags near Apron
    [232, 246].forEach((dx, i) => {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 16, 10), i === 0 ? redMat : hangarMat);
      drum.position.set(dx, 8, -54);
      grp.add(drum);
    });
    for (let b = 0; b < 5; b++) {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(6.5, 8, 6), sandMat);
      bag.scale.set(1.25, 0.72, 0.9);
      bag.position.set(394 + b * 12, 4, -52);
      grp.add(bag);
    }

    // 5. Runway Threshold "09" Painted Plate & Green/Amber Threshold Lights
    const threshCanvas = document.createElement("canvas");
    threshCanvas.width = 256;
    threshCanvas.height = 128;
    const tctx = threshCanvas.getContext("2d");
    tctx.clearRect(0, 0, 256, 128);
    tctx.fillStyle = "rgba(242, 236, 214, 0.85)";
    for (let k = 0; k < 4; k++) {
      tctx.fillRect(14, 14 + k * 27, 74, 14);
    }
    tctx.font = "900 76px 'Segoe UI', sans-serif";
    tctx.textAlign = "left";
    tctx.textBaseline = "middle";
    tctx.fillText("09", 112, 66);
    const threshTex = new THREE.CanvasTexture(threshCanvas);
    threshTex.colorSpace = THREE.SRGBColorSpace;
    const threshPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(118, 56),
      new THREE.MeshBasicMaterial({ map: threshTex, transparent: true, depthWrite: false })
    );
    threshPlane.rotation.x = -Math.PI * 0.5;
    threshPlane.position.set(110, 3.2, 6);
    grp.add(threshPlane);

    grp.userData = { radarGroup, beaconMat, beaconGlowMat, sockCloth };
    grp.position.set(toX(0), toY(PLAY_H), 0);
    this.scene.add(grp);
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

    const spColor = liv.spinner || "#f0c44d";
    this.playerSpinnerMat.color.set(spColor);
    this.playerSpinnerMat.emissive.set(spColor);
    this.playerSpinnerTipMat.color.set(liv.spinnerTip);
    this.playerSpinnerTipMat.emissive.set(liv.spinnerTip);
  }

  createZeroEnemyGroup() {
    const g = new THREE.Group();
    g.scale.set(1.06, 1.06, 1.06);

    const zt = this.zeroTextures;
    const baseFuseHex = 0xffffff;
    const baseGreenHex = 0x1b3c2f;
    const baseBellyHex = 0x909f9a;
    const baseCowlHex = 0x111519;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: baseFuseHex,
      map: zt.fuseMap,
      bumpMap: zt.fuseBump,
      bumpScale: 0.35,
      emissive: 0x0e241b,
      emissiveIntensity: 0.32,
      roughness: 0.28,
      metalness: 0.24,
      clearcoat: 0.82,
      clearcoatRoughness: 0.18,
      envMapIntensity: 2.2,
    });

    const wingTopMat = new THREE.MeshPhysicalMaterial({
      color: baseGreenHex,
      emissive: 0x0f271d,
      emissiveIntensity: 0.3,
      roughness: 0.26,
      metalness: 0.25,
      clearcoat: 0.84,
      clearcoatRoughness: 0.16,
      envMapIntensity: 2.25,
    });

    const bellyMat = new THREE.MeshStandardMaterial({
      color: baseBellyHex,
      emissive: 0x3b4441,
      emissiveIntensity: 0.18,
      roughness: 0.36,
      metalness: 0.35,
    });

    const cowlMat = new THREE.MeshPhysicalMaterial({
      color: baseCowlHex,
      emissive: 0x090c10,
      emissiveIntensity: 0.2,
      roughness: 0.2,
      metalness: 0.45,
      clearcoat: 0.92,
      clearcoatRoughness: 0.12,
      envMapIntensity: 2.4,
    });

    const spinnerMat = new THREE.MeshStandardMaterial({
      color: 0xd8dfe5,
      emissive: 0x3a4046,
      emissiveIntensity: 0.15,
      roughness: 0.18,
      metalness: 0.86,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1e22, roughness: 0.34, metalness: 0.72 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x9aa4ae, roughness: 0.32, metalness: 0.82 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f6, emissive: 0x404444, emissiveIntensity: 0.18, roughness: 0.28 });
    const redSunMat = new THREE.MeshStandardMaterial({ color: 0xc91e24, emissive: 0x4d0a0d, emissiveIntensity: 0.28, roughness: 0.26 });
    const yellowIffMat = new THREE.MeshStandardMaterial({
      color: 0xf2b22e,
      emissive: 0x5c3c08,
      emissiveIntensity: 0.3,
      roughness: 0.28,
      metalness: 0.18,
    });
    const frameGreenMat = new THREE.MeshStandardMaterial({ color: 0x173127, roughness: 0.32, metalness: 0.35 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa6d8e8,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transmission: 0.42,
      transparent: true,
      opacity: 0.84,
    });

    // 1. Sculpted Lathe Fuselage (uniformly spaced y from tail -28 to firewall +17 -> x from +28 to -17)
    const fuseProfile = [
      new THREE.Vector2(0.8, -28),
      new THREE.Vector2(2.3, -23),
      new THREE.Vector2(3.7, -18),
      new THREE.Vector2(4.9, -13),
      new THREE.Vector2(5.9, -8),
      new THREE.Vector2(6.7, -3),
      new THREE.Vector2(7.3, 2),
      new THREE.Vector2(7.6, 7),
      new THREE.Vector2(7.6, 12),
      new THREE.Vector2(6.9, 17),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.04, 0.92);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    g.add(fuseMesh);

    // 2. Iconic Glossy Jet-Black Blunt Radial Engine Cowling (x = -14.5 to -25.2)
    const cowlProfile = [
      new THREE.Vector2(7.1, 14.2),
      new THREE.Vector2(7.75, 15.6),
      new THREE.Vector2(7.85, 19.2),
      new THREE.Vector2(7.55, 22.8),
      new THREE.Vector2(6.85, 24.6),
      new THREE.Vector2(5.35, 25.3),
      new THREE.Vector2(4.85, 23.2),
    ];
    const cowlGeo = new THREE.LatheGeometry(cowlProfile, 22);
    cowlGeo.rotateZ(Math.PI * 0.5);
    const cowlMesh = new THREE.Mesh(cowlGeo, cowlMat);
    cowlMesh.scale.set(1, 1.03, 0.95);
    cowlMesh.castShadow = true;
    g.add(cowlMesh);

    // Radial engine intake baffle + silver engine cylinders inside cowling nose
    const engineBaffle = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.1, 1.2, 16), darkMetal);
    engineBaffle.rotation.z = Math.PI * 0.5;
    engineBaffle.position.set(-22.8, 0, 0);
    g.add(engineBaffle);
    for (let c = 0; c < 7; c++) {
      const ca = (c / 7) * Math.PI * 2;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.85, 3.6, 6), steelMat);
      cyl.position.set(-23.4, Math.cos(ca) * 3.1, Math.sin(ca) * 3.1);
      cyl.rotation.x = ca;
      g.add(cyl);
    }

    // Subtle under-cowl carburetor chin scoop
    const chinScoop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.2, 3.6), cowlMat);
    chinScoop.position.set(-19.2, -7.2, 0);
    g.add(chinScoop);

    // Recessed warm exhaust ports behind the black cowling + subtle heat glow
    const exhaustGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0xff8c3a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const exhaustGlow = new THREE.Sprite(exhaustGlowMat);
    exhaustGlow.position.set(-13.8, -2.5, 6.2);
    exhaustGlow.scale.set(9, 7, 1);
    g.add(exhaustGlow);

    [-1, 1].forEach((side) => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 3.4, 7), darkMetal);
      pipe.rotation.z = -0.6;
      pipe.position.set(-14.2, -2.4, side * 6.4);
      g.add(pipe);
    });

    // 3. Silver Conical Spinner + 3-Blade Propeller + Translucent Spinning Blur Disc
    const prop = new THREE.Group();
    prop.position.set(-25.8, 0, 0);
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(3.05, 6.4, 14), spinnerMat);
    spinner.rotation.z = Math.PI * 0.5;
    spinner.position.x = -1.6;
    prop.add(spinner);

    for (let b = 0; b < 3; b++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.x = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.1, 14.5, 2.3), darkMetal);
      blade.position.y = 7.4;
      blade.rotation.y = 0.24;
      const tip = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.2, 2.15), yellowIffMat);
      tip.position.y = 13.7;
      tip.rotation.y = 0.24;
      bladeWrap.add(blade, tip);
      prop.add(bladeWrap);
    }

    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const propDisc = new THREE.Mesh(new THREE.PlaneGeometry(31, 31), propBlurMat);
    propDisc.rotation.y = Math.PI * 0.5;
    propDisc.position.x = -0.5;
    prop.add(propDisc);
    g.add(prop);

    // 4. Multi-Frame Greenhouse Canopy + Pilot + Angled Radio Antenna Mast
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(5.9, 16, 12), glassMat);
    canopy.scale.set(1.9, 0.76, 0.66);
    canopy.position.set(-3.2, 6.4, 0);
    g.add(canopy);

    // Iconic Zero multi-ribbed greenhouse framing
    [-8.4, -5.2, -1.8, 1.8].forEach((rx, idx) => {
      const archR = idx === 0 ? 3.5 : idx === 3 ? 3.6 : 4.2;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.38, 6, 12, Math.PI), frameGreenMat);
      arch.rotation.y = Math.PI * 0.5;
      arch.position.set(rx, 5.7, 0);
      arch.scale.set(0.85, 1.05, 1);
      g.add(arch);
    });
    [-1, 1].forEach((side) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.48, 0.5), frameGreenMat);
      rail.position.set(-3.0, 6.5, side * 3.4);
      g.add(rail);
    });

    // Pilot inside cockpit
    const pilotHead = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x4d3624, roughness: 0.65 })
    );
    pilotHead.position.set(-3.8, 7.2, 0);
    const pilotGoggles = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 2.5), darkMetal);
    pilotGoggles.position.set(-5.2, 7.4, 0);
    g.add(pilotHead, pilotGoggles);

    // Tall angled radio antenna mast directly behind the canopy (tilted forward toward -X)
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 9.6, 6), darkMetal);
    mast.position.set(4.8, 9.6, 0);
    mast.rotation.z = 0.2;
    g.add(mast);

    // 5. Sculpted Zero Trapezoidal-Elliptical Wings (Glossy Green Top + Ash-Grey Belly + Yellow IFF + Wing Hinomaru + Red Walk Box)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-12.5, 0);
    wingShape.lineTo(-8.2, 29.5);
    wingShape.bezierCurveTo(-6.2, 34.8, 2.2, 35.2, 4.4, 29.5);
    wingShape.lineTo(6.8, 0);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 1.7,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.48,
      bevelThickness: 0.55,
    });
    wingGeo.rotateX(Math.PI * 0.5);

    const wingR = new THREE.Mesh(wingGeo, wingTopMat);
    wingR.position.set(-2.5, -1.5, 2.8);
    wingR.rotation.x = 0.055;
    wingR.castShadow = true;
    wingR.receiveShadow = true;

    const wingL = new THREE.Mesh(wingGeo, wingTopMat);
    wingL.position.set(-2.5, -1.5, -2.8);
    wingL.scale.z = -1;
    wingL.rotation.x = -0.055;
    wingL.castShadow = true;
    wingL.receiveShadow = true;
    g.add(wingR, wingL);

    // Pale ash-grey wing undersides + faithful markings on BOTH wings
    const hinomaruWhiteGeo = new THREE.CircleGeometry(6.1, 20);
    const hinomaruRedGeo = new THREE.CircleGeometry(4.75, 20);
    const walkLongGeo = new THREE.BoxGeometry(9.6, 0.25, 0.48);
    const walkShortGeo = new THREE.BoxGeometry(0.48, 0.25, 7.6);

    [1, -1].forEach((side) => {
      const wingGrp = new THREE.Group();
      wingGrp.position.set(-2.5, -1.5, side * 2.8);
      wingGrp.rotation.x = side * 0.055;

      // Pale grey underwing plate
      const underSkin = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.55, 29), bellyMat);
      underSkin.position.set(-2.2, -2.1, side * 15.2);
      wingGrp.add(underSkin);

      // Bold amber-yellow IFF leading-edge stripe (matching photo!)
      const iffStrip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 17.5), yellowIffMat);
      iffStrip.position.set(-10.5, -0.75, side * 13.8);
      iffStrip.rotation.y = side * 0.145;
      wingGrp.add(iffStrip);

      // Upper Wing Hinomaru (red sun + crisp white border)
      const wTopWhite = new THREE.Mesh(hinomaruWhiteGeo, whiteMat);
      wTopWhite.rotation.x = -Math.PI * 0.5;
      wTopWhite.position.set(-2.1, 0.65, side * 23.8);
      const wTopRed = new THREE.Mesh(hinomaruRedGeo, redSunMat);
      wTopRed.rotation.x = -Math.PI * 0.5;
      wTopRed.position.set(-2.1, 0.76, side * 23.8);
      wingGrp.add(wTopWhite, wTopRed);

      // Lower Wing Hinomaru
      const wBotWhite = new THREE.Mesh(hinomaruWhiteGeo, whiteMat);
      wBotWhite.rotation.x = Math.PI * 0.5;
      wBotWhite.position.set(-2.1, -2.42, side * 23.8);
      const wBotRed = new THREE.Mesh(hinomaruRedGeo, redSunMat);
      wBotRed.rotation.x = Math.PI * 0.5;
      wBotRed.position.set(-2.1, -2.52, side * 23.8);
      wingGrp.add(wBotWhite, wBotRed);

      // Crisp red rectangular wing-walk stencil outline on inner wing root (matching photo!)
      const walkInnerZ = side * 4.4;
      const walkOuterZ = side * 12.0;
      const walkMidZ = side * 8.2;
      const walkFront = new THREE.Mesh(walkShortGeo, redSunMat);
      walkFront.position.set(-6.4, 0.66, walkMidZ);
      const walkRear = new THREE.Mesh(walkShortGeo, redSunMat);
      walkRear.position.set(3.2, 0.66, walkMidZ);
      const walkIn = new THREE.Mesh(walkLongGeo, redSunMat);
      walkIn.position.set(-1.6, 0.66, walkInnerZ);
      const walkOut = new THREE.Mesh(walkLongGeo, redSunMat);
      walkOut.position.set(-1.6, 0.66, walkOuterZ);
      wingGrp.add(walkFront, walkRear, walkIn, walkOut);

      // Outer wingtip navigation lens
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-2.4, -0.4, side * 34.0);
      wingGrp.add(navLight);

      // Pitot tube needle on far/starboard outer leading edge (as seen in reference photo!)
      if (side < 0) {
        const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 6.2, 6), darkMetal);
        pitot.rotation.z = Math.PI * 0.5;
        pitot.position.set(-10.8, -0.6, -26.5);
        wingGrp.add(pitot);
      }

      g.add(wingGrp);
    });

    // 6. Rounded Vertical Tail Fin with Faithful "X-133" + Dual Royal-Blue Stripes on Both Sides
    const finShape = new THREE.Shape();
    finShape.moveTo(-6.5, 0);
    finShape.lineTo(-3.2, 11.2);
    finShape.quadraticCurveTo(0.2, 15.2, 3.6, 14.5);
    finShape.quadraticCurveTo(7.2, 13.5, 8.2, 6.5);
    finShape.lineTo(8.8, 0);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 1.2,
      bevelEnabled: true,
      bevelSize: 0.3,
      bevelThickness: 0.3,
    });
    finGeo.translate(0, 0, -0.6);
    const tailFin = new THREE.Mesh(finGeo, wingTopMat);
    tailFin.position.set(20.0, 2.2, 0);
    tailFin.castShadow = true;
    g.add(tailFin);

    const finDecalMat = new THREE.MeshPhysicalMaterial({
      map: zt.tailFinMap,
      transparent: true,
      alphaTest: 0.15,
      emissive: 0x16261e,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.2,
      clearcoat: 0.72,
    });
    const finDecalGeo = new THREE.PlaneGeometry(16.6, 15.4);
    const finDecalFront = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalFront.position.set(21.1, 9.7, 0.96);
    const finDecalBack = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalBack.rotation.y = Math.PI;
    finDecalBack.position.set(21.1, 9.7, -0.96);
    g.add(finDecalFront, finDecalBack);

    // 7. Rounded Low-Mounted Horizontal Tailplanes
    const stabShape = new THREE.Shape();
    stabShape.moveTo(-4.8, 0);
    stabShape.lineTo(-2.5, 11.2);
    stabShape.quadraticCurveTo(0.8, 13.2, 3.2, 10.6);
    stabShape.lineTo(4.2, 0);
    stabShape.closePath();
    const stabGeo = new THREE.ExtrudeGeometry(stabShape, { depth: 1.0, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.25 });
    stabGeo.rotateX(Math.PI * 0.5);

    const stabR = new THREE.Mesh(stabGeo, wingTopMat);
    stabR.position.set(21.5, 1.4, 1.6);
    const stabL = new THREE.Mesh(stabGeo, wingTopMat);
    stabL.position.set(21.5, 1.4, -1.6);
    stabL.scale.z = -1;
    g.add(stabR, stabL);

    g.userData = {
      isZero: true,
      bodyMat: fuseMat,
      botMat: wingTopMat,
      cowlMat,
      finDecalMat,
      prop,
      propDisc,
      exhaustGlow,
      exhaustGlowMat,
      baseTopHex: baseFuseHex,
      baseBotHex: baseGreenHex,
      baseFuseEmissive: 0x0e241b,
      baseWingEmissive: 0x0f271d,
    };
    g.visible = false;
    this.scene.add(g);
    return g;
  }

  createBf109EnemyGroup() {
    const g = new THREE.Group();
    g.scale.set(1.02, 1.02, 1.02);

    const bt = this.bf109Textures;
    const zt = this.zeroTextures;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: bt.fuseMap,
      bumpMap: bt.fuseBump,
      bumpScale: 0.35,
      emissive: 0x1a1e18,
      emissiveIntensity: 0.24,
      roughness: 0.34,
      metalness: 0.24,
      clearcoat: 0.56,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.9,
    });

    const darkOliveMat = new THREE.MeshPhysicalMaterial({
      color: 0x364036,
      emissive: 0x121812,
      emissiveIntensity: 0.24,
      roughness: 0.36,
      metalness: 0.22,
      clearcoat: 0.52,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.85,
    });

    const lightSageMat = new THREE.MeshPhysicalMaterial({
      color: 0x909782,
      emissive: 0x242820,
      emissiveIntensity: 0.22,
      roughness: 0.38,
      metalness: 0.2,
      clearcoat: 0.45,
      clearcoatRoughness: 0.32,
      envMapIntensity: 1.75,
    });

    const yellowMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5b618,
      emissive: 0x6b4704,
      emissiveIntensity: 0.32,
      roughness: 0.26,
      metalness: 0.18,
      clearcoat: 0.72,
      clearcoatRoughness: 0.2,
      envMapIntensity: 2.0,
    });

    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0x92a6ae,
      emissive: 0x2e393e,
      emissiveIntensity: 0.18,
      roughness: 0.4,
      metalness: 0.28,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x181c1e, roughness: 0.34, metalness: 0.74 });
    const spinnerMat = new THREE.MeshPhysicalMaterial({
      color: 0x15191b,
      emissive: 0x0a0d0f,
      emissiveIntensity: 0.15,
      roughness: 0.22,
      metalness: 0.55,
      clearcoat: 0.85,
    });
    const exhaustIronMat = new THREE.MeshStandardMaterial({ color: 0x3b2c22, roughness: 0.55, metalness: 0.65 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa4d2e0,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transmission: 0.4,
      transparent: true,
      opacity: 0.82,
    });

    // 1. Sleek Tapered Bf 109E Inline-Engine Fuselage (uniformly spaced y: -28 tail -> +20 yellow nose tip)
    const fuseProfile = [
      new THREE.Vector2(0.85, -28),
      new THREE.Vector2(2.3, -22.6),
      new THREE.Vector2(3.6, -17.3),
      new THREE.Vector2(4.7, -12.0),
      new THREE.Vector2(5.6, -6.6),
      new THREE.Vector2(6.5, -1.3),
      new THREE.Vector2(7.0, 4.0),
      new THREE.Vector2(6.8, 9.3),
      new THREE.Vector2(6.0, 14.6),
      new THREE.Vector2(4.5, 20.0),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.08, 0.84);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    g.add(fuseMesh);

    // Distinctive Yellow Boxy Chin Oil-Cooler Scoop under the Bf 109E Nose!
    const chinScoop = new THREE.Mesh(new THREE.BoxGeometry(10.5, 3.6, 5.2), yellowMat);
    chinScoop.position.set(-14.2, -6.4, 0);
    chinScoop.rotation.z = 0.08;
    chinScoop.castShadow = true;
    const chinIntake = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.5, 4.2), darkMetal);
    chinIntake.position.set(-19.2, -6.3, 0);
    g.add(chinScoop, chinIntake);

    // Twin recessed nose MG troughs + staggered inline exhaust stacks along the yellow cowling
    [-1, 1].forEach((side) => {
      const gunBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 6.2, 6), darkMetal);
      gunBarrel.rotation.z = Math.PI * 0.5;
      gunBarrel.position.set(-14.5, 5.4, side * 2.0);
      g.add(gunBarrel);

      for (let e = 0; e < 5; e++) {
        const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 2.4, 6), exhaustIronMat);
        stub.position.set(-17.2 + e * 2.1, -0.4, side * 5.6);
        stub.rotation.z = -0.65;
        stub.rotation.x = side * 0.25;
        g.add(stub);
      }
    });

    // Subtle warm engine exhaust glow behind the yellow nose exhaust stacks
    const exhaustGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0xff9b3d,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const exhaustGlow = new THREE.Sprite(exhaustGlowMat);
    exhaustGlow.position.set(-12.5, -0.6, 5.8);
    exhaustGlow.scale.set(10, 6, 1);
    g.add(exhaustGlow);

    // 2. Glossy Dark Spinner + 3-Blade Propeller + Translucent Motion-Blur Disc
    const prop = new THREE.Group();
    prop.position.set(-20.4, 0, 0);
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(4.35, 8.6, 16), spinnerMat);
    spinner.rotation.z = Math.PI * 0.5;
    spinner.position.x = -3.6;
    prop.add(spinner);

    for (let b = 0; b < 3; b++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.x = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.1, 14.2, 2.4), darkMetal);
      blade.position.y = 7.4;
      blade.rotation.y = 0.24;
      bladeWrap.add(blade);
      prop.add(bladeWrap);
    }

    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const propDisc = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), propBlurMat);
    propDisc.rotation.y = Math.PI * 0.5;
    propDisc.position.x = -1.6;
    prop.add(propDisc);
    g.add(prop);

    // 3. Angular Boxy Framed Bf 109E Canopy + Pilot + Antenna Mast with L-top
    const canopyBody = new THREE.Mesh(new THREE.BoxGeometry(13.2, 5.0, 6.2), glassMat);
    canopyBody.position.set(-0.6, 7.6, 0);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.6, 5.9), glassMat);
    windshield.position.set(-7.6, 6.8, 0);
    windshield.rotation.z = 0.56;
    const rearPane = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.2, 5.6), glassMat);
    rearPane.position.set(6.4, 6.6, 0);
    rearPane.rotation.z = -0.45;
    g.add(canopyBody, windshield, rearPane);

    // Heavy angular Bf 109E metal canopy frame struts
    const roofSpine = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.55, 6.5), darkOliveMat);
    roofSpine.position.set(-0.6, 10.0, 0);
    g.add(roofSpine);
    [-6.6, -2.5, 1.8, 5.8].forEach((rx) => {
      [-1, 1].forEach((side) => {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.2, 0.55), darkOliveMat);
        pillar.position.set(rx, 7.5, side * 3.1);
        g.add(pillar);
      });
    });

    // Pilot inside cockpit
    const pilotHead = new THREE.Mesh(
      new THREE.SphereGeometry(2.0, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.65 })
    );
    pilotHead.position.set(-1.2, 7.6, 0);
    const pilotGoggles = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 2.4), darkMetal);
    pilotGoggles.position.set(-2.6, 7.8, 0);
    g.add(pilotHead, pilotGoggles);

    // Forward-angled Bf 109E radio antenna mast with tiny top L-arm
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.5, 9.2, 6), darkMetal);
    mast.position.set(8.6, 9.2, 0);
    mast.rotation.z = 0.24;
    const mastTip = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.4, 0.4), darkMetal);
    mastTip.position.set(9.8, 13.6, 0);
    g.add(mast, mastTip);

    // 4. Narrow Straight-Tapered Bf 109E Wings with Squared-Off BRIGHT YELLOW Wingtips & Balkenkreuz!
    const wingInnerShape = new THREE.Shape();
    wingInnerShape.moveTo(-10.5, 0);
    wingInnerShape.lineTo(-6.8, 26.5);
    wingInnerShape.lineTo(3.2, 26.5);
    wingInnerShape.lineTo(6.2, 0);
    wingInnerShape.closePath();

    const wingInnerGeo = new THREE.ExtrudeGeometry(wingInnerShape, {
      depth: 1.45,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.42,
      bevelThickness: 0.45,
    });
    wingInnerGeo.rotateX(Math.PI * 0.5);

    // Squared-off bright yellow wingtip section (z = 26.2 .. 34.5)
    const wingTipShape = new THREE.Shape();
    wingTipShape.moveTo(-6.8, 26.2);
    wingTipShape.lineTo(-5.4, 34.2);
    wingTipShape.lineTo(2.0, 34.2);
    wingTipShape.lineTo(3.2, 26.2);
    wingTipShape.closePath();

    const wingTipGeo = new THREE.ExtrudeGeometry(wingTipShape, {
      depth: 1.35,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.38,
      bevelThickness: 0.42,
    });
    wingTipGeo.rotateX(Math.PI * 0.5);

    const wingCrossMat = new THREE.MeshBasicMaterial({
      map: bt.wingCrossMap,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    });
    const wingCrossGeo = new THREE.PlaneGeometry(10.2, 10.2);

    [1, -1].forEach((side) => {
      const wingGrp = new THREE.Group();
      wingGrp.position.set(-4.5, -2.0, side * 2.4);
      wingGrp.rotation.x = side * 0.065;

      const innerMesh = new THREE.Mesh(wingInnerGeo, darkOliveMat);
      innerMesh.scale.z = side;
      innerMesh.castShadow = true;
      innerMesh.receiveShadow = true;
      wingGrp.add(innerMesh);

      // Angular light khaki-sage splinter camo overlay panel on mid-outer wing
      const splinterPatch = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.35, 13.5), lightSageMat);
      splinterPatch.position.set(-2.2, 0.38, side * 19.2);
      splinterPatch.rotation.y = side * 0.16;
      wingGrp.add(splinterPatch);

      // Squared-off bright yellow wingtip!
      const tipMesh = new THREE.Mesh(wingTipGeo, yellowMat);
      tipMesh.scale.z = side;
      tipMesh.castShadow = true;
      wingGrp.add(tipMesh);

      // Pale sky-grey underwing skin + iconic underwing radiator box
      const underSkin = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.45, 25.0), bellyMat);
      underSkin.position.set(-2.2, -1.85, side * 13.0);
      const wingRad = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.9, 4.4), darkMetal);
      wingRad.position.set(1.2, -2.7, side * 9.5);
      wingGrp.add(underSkin, wingRad);

      // Crisp Wing Balkenkreuz (Upper & Lower)
      const crossTop = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      crossTop.rotation.x = -Math.PI * 0.5;
      crossTop.position.set(-1.8, 0.64, side * 20.5);
      const crossBot = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      crossBot.rotation.x = Math.PI * 0.5;
      crossBot.position.set(-1.8, -2.14, side * 20.5);
      wingGrp.add(crossTop, crossBot);

      // Wingtip navigation lens
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-2.2, -0.4, side * 34.4);
      wingGrp.add(navLight);

      g.add(wingGrp);
    });

    // 5. Rounded Bf 109E Vertical Tail Fin (Olive-Sage Front + Bright Yellow Rudder)
    const finShape = new THREE.Shape();
    finShape.moveTo(-6.2, 0);
    finShape.lineTo(-2.6, 11.4);
    finShape.quadraticCurveTo(0.8, 15.0, 4.6, 14.0);
    finShape.quadraticCurveTo(8.0, 12.8, 8.6, 6.0);
    finShape.lineTo(8.8, 0);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 1.15,
      bevelEnabled: true,
      bevelSize: 0.28,
      bevelThickness: 0.28,
    });
    finGeo.translate(0, 0, -0.58);
    const tailFin = new THREE.Mesh(finGeo, yellowMat);
    tailFin.position.set(19.6, 2.0, 0);
    tailFin.castShadow = true;
    g.add(tailFin);

    const finDecalMat = new THREE.MeshPhysicalMaterial({
      map: bt.tailFinMap,
      transparent: true,
      alphaTest: 0.15,
      emissive: 0x242014,
      emissiveIntensity: 0.22,
      roughness: 0.3,
      metalness: 0.2,
      clearcoat: 0.6,
    });
    const finDecalGeo = new THREE.PlaneGeometry(16.4, 15.0);
    const finDecalFront = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalFront.position.set(20.8, 9.4, 0.92);
    const finDecalBack = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalBack.rotation.y = Math.PI;
    finDecalBack.position.set(20.8, 9.4, -0.92);
    g.add(finDecalFront, finDecalBack);

    // 6. Strut-Braced High Horizontal Tailplanes (Classic Bf 109E feature!)
    const stabShape = new THREE.Shape();
    stabShape.moveTo(-4.4, 0);
    stabShape.lineTo(-2.6, 11.4);
    stabShape.lineTo(2.4, 11.4);
    stabShape.lineTo(3.8, 0);
    stabShape.closePath();
    const stabGeo = new THREE.ExtrudeGeometry(stabShape, { depth: 0.9, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.22 });
    stabGeo.rotateX(Math.PI * 0.5);

    [1, -1].forEach((side) => {
      const stab = new THREE.Mesh(stabGeo, lightSageMat);
      stab.position.set(21.2, 4.0, side * 1.1);
      stab.scale.z = side;
      g.add(stab);

      // Diagonal Bf 109E tailplane support strut underneath!
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 7.6, 6), darkMetal);
      strut.position.set(21.4, 1.4, side * 4.5);
      strut.rotation.x = side * 0.88;
      g.add(strut);
    });

    // 7. Fixed Small Tailwheel under Rear Fuselage (as seen in reference photo!)
    const tailStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.6, 6), darkMetal);
    tailStrut.position.set(21.4, -2.8, 0);
    tailStrut.rotation.z = 0.25;
    const tailWheel = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.9, 10), darkMetal);
    tailWheel.rotation.x = Math.PI * 0.5;
    tailWheel.position.set(21.9, -4.6, 0);
    g.add(tailStrut, tailWheel);

    g.userData = {
      isCustomFighter: true,
      bodyMat: fuseMat,
      botMat: darkOliveMat,
      cowlMat: yellowMat,
      extraMats: [lightSageMat, finDecalMat],
      prop,
      propDisc,
      exhaustGlow,
      exhaustGlowMat,
      baseTopHex: 0xffffff,
      baseBotHex: 0x364036,
      baseFuseEmissive: 0x1a1e18,
      baseWingEmissive: 0x121812,
      baseCowlEmissive: 0x6b4704,
      baseExtraEmissives: [0x242820, 0x242014],
    };
    g.visible = false;
    this.scene.add(g);
    return g;
  }

  createStukaEnemyGroup() {
    const g = new THREE.Group();
    g.scale.set(1.06, 1.06, 1.06);

    const st = this.stukaTextures;
    const bt = this.bf109Textures;
    const zt = this.zeroTextures;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: st.fuseMap,
      bumpMap: st.fuseBump,
      bumpScale: 0.38,
      emissive: 0x161d13,
      emissiveIntensity: 0.26,
      roughness: 0.3,
      metalness: 0.26,
      clearcoat: 0.68,
      clearcoatRoughness: 0.22,
      envMapIntensity: 2.1,
    });

    const darkOliveMat = new THREE.MeshPhysicalMaterial({
      color: 0x354231,
      emissive: 0x11180f,
      emissiveIntensity: 0.25,
      roughness: 0.32,
      metalness: 0.24,
      clearcoat: 0.64,
      clearcoatRoughness: 0.24,
      envMapIntensity: 2.0,
    });

    const lightOliveMat = new THREE.MeshPhysicalMaterial({
      color: 0x626e53,
      emissive: 0x1d2318,
      emissiveIntensity: 0.24,
      roughness: 0.34,
      metalness: 0.22,
      clearcoat: 0.58,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.9,
    });

    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0x8ea4ad,
      emissive: 0x2c383e,
      emissiveIntensity: 0.18,
      roughness: 0.38,
      metalness: 0.28,
    });

    const yellowRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4be34,
      emissive: 0x6b4b06,
      emissiveIntensity: 0.36,
      roughness: 0.24,
      metalness: 0.2,
      clearcoat: 0.78,
    });

    const spinnerDarkMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c211b,
      emissive: 0x0a0d0a,
      emissiveIntensity: 0.16,
      roughness: 0.22,
      metalness: 0.52,
      clearcoat: 0.88,
    });

    const bombBronzeMat = new THREE.MeshStandardMaterial({ color: 0x7a5432, roughness: 0.42, metalness: 0.52 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x181c19, roughness: 0.34, metalness: 0.74 });
    const exhaustIronMat = new THREE.MeshStandardMaterial({ color: 0x3b2c22, roughness: 0.54, metalness: 0.66 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xa2d2e0,
      emissive: 0x1a3846,
      emissiveIntensity: 0.22,
      roughness: 0.06,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transmission: 0.42,
      transparent: true,
      opacity: 0.84,
    });

    // 1. Sculpted Ju 87 Stuka Fuselage (tail +29 -> nose -20, uniform spacing for exact Lathe UVs)
    const fuseProfile = [
      new THREE.Vector2(1.0, -29),
      new THREE.Vector2(2.6, -23.5),
      new THREE.Vector2(4.0, -18.0),
      new THREE.Vector2(5.1, -12.5),
      new THREE.Vector2(6.0, -7.0),
      new THREE.Vector2(6.9, -1.5),
      new THREE.Vector2(7.4, 4.0),
      new THREE.Vector2(7.4, 9.5),
      new THREE.Vector2(6.8, 15.0),
      new THREE.Vector2(5.2, 20.5),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.08, 0.86);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    g.add(fuseMesh);

    // Iconic Deep Blocky Chin Radiator + Dorsal Engine Intake Scoop
    const chinRad = new THREE.Mesh(new THREE.BoxGeometry(10.5, 6.2, 6.6), bellyMat);
    chinRad.position.set(-15.2, -6.5, 0);
    chinRad.castShadow = true;
    const chinGrille = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.6, 5.4), darkMetal);
    chinGrille.position.set(-20.4, -6.5, 0);
    const noseIntake = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.2, 3.0), darkOliveMat);
    noseIntake.position.set(-15.5, 6.6, 0);
    g.add(chinRad, chinGrille, noseIntake);

    // Centerline Heavy SC500 Dive-Bomb slung cleanly beneath the belly!
    const centerBomb = new THREE.Mesh(new THREE.SphereGeometry(3.4, 12, 10), darkMetal);
    centerBomb.scale.set(2.5, 0.92, 0.92);
    centerBomb.position.set(-2.5, -9.2, 0);
    const bombFork = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.6, 4.2), darkMetal);
    bombFork.position.set(-2.5, -7.2, 0);
    g.add(centerBomb, bombFork);

    // Exhaust manifold stubs + warm glowing exhaust sprite
    [-1, 1].forEach((side) => {
      for (let e = 0; e < 5; e++) {
        const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 2.5, 6), exhaustIronMat);
        stub.position.set(-17.8 + e * 2.1, 0.8, side * 5.8);
        stub.rotation.z = -0.68;
        stub.rotation.x = side * 0.28;
        g.add(stub);
      }
    });
    const exhaustGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0xff9238,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const exhaustGlow = new THREE.Sprite(exhaustGlowMat);
    exhaustGlow.position.set(-12.8, 0.6, 6.2);
    exhaustGlow.scale.set(10, 6.5, 1);
    g.add(exhaustGlow);

    // 2. Dark Spinner with Iconic GOLDEN-YELLOW Base Ring + 3 Yellow-Tipped Blades + Motion-Blur Disc
    const prop = new THREE.Group();
    prop.position.set(-20.6, 0, 0);
    const spinnerRing = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 2.5, 16), yellowRingMat);
    spinnerRing.rotation.z = Math.PI * 0.5;
    spinnerRing.position.x = -1.1;
    const spinnerTip = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6.8, 16), spinnerDarkMat);
    spinnerTip.rotation.z = Math.PI * 0.5;
    spinnerTip.position.x = -5.6;
    prop.add(spinnerRing, spinnerTip);

    for (let b = 0; b < 3; b++) {
      const bw = new THREE.Group();
      bw.rotation.x = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.15, 14.5, 2.5), darkMetal);
      blade.position.y = 7.4;
      blade.rotation.y = 0.24;
      const tip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 2.3), yellowRingMat);
      tip.position.y = 13.8;
      tip.rotation.y = 0.24;
      bw.add(blade, tip);
      prop.add(bw);
    }
    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.56,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const propDisc = new THREE.Mesh(new THREE.PlaneGeometry(31, 31), propBlurMat);
    propDisc.rotation.y = Math.PI * 0.5;
    propDisc.position.x = -1.8;
    prop.add(propDisc);
    g.add(prop);

    // 3. Long Tandem Multi-Pane Stuka "Greenhouse" Canopy + Rear Gunner MG + Mast & Wire
    const canopyMain = new THREE.Mesh(new THREE.BoxGeometry(18.5, 5.2, 6.0), glassMat);
    canopyMain.position.set(-1.2, 7.6, 0);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.8, 5.8), glassMat);
    windshield.position.set(-10.6, 6.8, 0);
    windshield.rotation.z = 0.52;
    g.add(canopyMain, windshield);

    // Heavy Stuka greenhouse roof & rib frame
    const roofRail = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.55, 6.3), darkOliveMat);
    roofRail.position.set(-1.2, 10.2, 0);
    g.add(roofRail);
    [-9.6, -5.6, -1.6, 2.6, 7.2].forEach((rx) => {
      [-1, 1].forEach((side) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.4, 0.55), darkOliveMat);
        post.position.set(rx, 7.5, side * 3.0);
        g.add(post);
      });
    });

    // Pilot + Rear Gunner + Rear-facing Defensive Machine Gun!
    [-4.8, 3.2].forEach((px) => {
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(1.9, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x523c28, roughness: 0.65 })
      );
      head.position.set(px, 7.6, 0);
      g.add(head);
    });
    const rearMg = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.48, 6.8, 6), darkMetal);
    rearMg.rotation.z = -Math.PI * 0.42;
    rearMg.position.set(10.6, 9.6, 0);
    g.add(rearMg);

    // Tall vertical radio mast + taut wire back to vertical tail fin top!
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 9.8, 6), darkMetal);
    mast.position.set(3.2, 13.8, 0);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 21.5, 4), darkMetal);
    wire.rotation.z = Math.PI * 0.5 + 0.08;
    wire.position.set(13.8, 17.8, 0);
    g.add(mast, wire);

    // 4. ICONIC INVERTED GULL WINGS ("W" SHAPE) + SPATTED LANDING GEAR ("POLAINAS") + UNDERWING BOMBS!
    const innerWingGeo = new THREE.BoxGeometry(15.5, 1.9, 10.6);
    const outerWingShape = new THREE.Shape();
    outerWingShape.moveTo(-8.2, 0);
    outerWingShape.lineTo(-5.8, 25.5);
    outerWingShape.quadraticCurveTo(-1.0, 27.6, 3.4, 25.2);
    outerWingShape.lineTo(6.4, 0);
    outerWingShape.closePath();
    const outerWingGeo = new THREE.ExtrudeGeometry(outerWingShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.4,
      bevelThickness: 0.42,
    });
    outerWingGeo.rotateX(Math.PI * 0.5);

    const wingCrossMat = new THREE.MeshBasicMaterial({
      map: bt.wingCrossMap,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    });
    const wingCrossGeo = new THREE.PlaneGeometry(10.0, 10.0);

    [1, -1].forEach((side) => {
      // Inner wing sloping DOWNWARD (anhedral: rotation.x = side * +0.34)
      const innerGrp = new THREE.Group();
      innerGrp.position.set(-4.5, -1.6, side * 3.0);
      innerGrp.rotation.x = side * 0.34;
      const innerSlab = new THREE.Mesh(innerWingGeo, lightOliveMat);
      innerSlab.position.set(0, 0, side * 5.0);
      innerSlab.castShadow = true;
      innerSlab.receiveShadow = true;
      innerGrp.add(innerSlab);
      g.add(innerGrp);

      // Spatted Fixed Landing Gear ("Polaina") descending directly from the gull-wing elbow!
      const gearGrp = new THREE.Group();
      gearGrp.position.set(-5.8, -5.0, side * 12.2);
      const legFairing = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.2, 8.6, 10), darkOliveMat);
      legFairing.scale.set(1.45, 1, 0.72);
      legFairing.position.y = -4.2;
      legFairing.castShadow = true;
      const spat = new THREE.Mesh(new THREE.SphereGeometry(4.4, 14, 10), lightOliveMat);
      spat.scale.set(1.75, 0.88, 0.58);
      spat.position.set(0.4, -9.2, 0);
      spat.castShadow = true;
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 1.5, 12), darkMetal);
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(0.4, -12.0, 0);
      gearGrp.add(legFairing, spat, tire);
      g.add(gearGrp);

      // Outer wing angling sharply UPWARD (dihedral: rotation.x = side * -0.22)
      const outerGrp = new THREE.Group();
      outerGrp.position.set(-4.5, -5.0, side * 12.4);
      outerGrp.rotation.x = side * -0.22;

      const outerMesh = new THREE.Mesh(outerWingGeo, darkOliveMat);
      outerMesh.scale.z = side;
      outerMesh.castShadow = true;
      outerMesh.receiveShadow = true;
      outerGrp.add(outerMesh);

      // Angular lighter moss-olive splinter patch on mid outer wing
      const splinter = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.35, 12.8), lightOliveMat);
      splinter.position.set(-1.5, 0.42, side * 11.5);
      splinter.rotation.y = side * 0.2;
      outerGrp.add(splinter);

      // Pale sky-blue-grey underwing skin + dive brake bar + twin SC50 bronze mini-bombs!
      const underSkin = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.42, 23.0), bellyMat);
      underSkin.position.set(-1.4, -1.9, side * 12.2);
      const diveBrake = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 11.0), darkMetal);
      diveBrake.position.set(-6.2, -3.1, side * 9.5);
      outerGrp.add(underSkin, diveBrake);

      [14.2, 17.6].forEach((bz) => {
        const miniBomb = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.9, 6.2, 8), bombBronzeMat);
        miniBomb.rotation.z = Math.PI * 0.5;
        miniBomb.position.set(-2.2, -3.1, side * bz);
        outerGrp.add(miniBomb);
      });

      // Crisp Wing Balkenkreuz (Upper & Lower)
      const crossTop = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      crossTop.rotation.x = -Math.PI * 0.5;
      crossTop.position.set(-1.4, 0.68, side * 17.8);
      const crossBot = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      crossBot.rotation.x = Math.PI * 0.5;
      crossBot.position.set(-1.4, -2.2, side * 17.8);
      outerGrp.add(crossTop, crossBot);

      // Pitot tube on far/starboard outer wingtip + nav light
      if (side < 0) {
        const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 5.5, 6), darkMetal);
        pitot.rotation.z = Math.PI * 0.5;
        pitot.position.set(-8.6, -0.5, -22.5);
        outerGrp.add(pitot);
      }
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-2.0, -0.4, side * 26.8);
      outerGrp.add(navLight);

      g.add(outerGrp);
    });

    // 5. Squared-Off Tall Ju 87 Vertical Tail Fin with Diamond Crest + Strut-Braced Rectangular Tailplanes + Tailwheel
    const finShape = new THREE.Shape();
    finShape.moveTo(-6.2, 0);
    finShape.lineTo(-1.2, 13.8);
    finShape.quadraticCurveTo(0.2, 15.6, 6.2, 15.4);
    finShape.quadraticCurveTo(8.2, 15.2, 8.6, 13.0);
    finShape.lineTo(9.0, 0);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 1.25,
      bevelEnabled: true,
      bevelSize: 0.28,
      bevelThickness: 0.28,
    });
    finGeo.translate(0, 0, -0.62);
    const tailFin = new THREE.Mesh(finGeo, darkOliveMat);
    tailFin.position.set(20.0, 2.2, 0);
    tailFin.castShadow = true;
    g.add(tailFin);

    const finDecalMat = new THREE.MeshPhysicalMaterial({
      map: st.tailFinMap,
      transparent: true,
      alphaTest: 0.15,
      emissive: 0x161d14,
      emissiveIntensity: 0.24,
      roughness: 0.32,
      metalness: 0.2,
      clearcoat: 0.6,
    });
    const finDecalGeo = new THREE.PlaneGeometry(16.6, 16.0);
    const finDecalFront = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalFront.position.set(21.4, 10.0, 0.96);
    const finDecalBack = new THREE.Mesh(finDecalGeo, finDecalMat);
    finDecalBack.rotation.y = Math.PI;
    finDecalBack.position.set(21.4, 10.0, -0.96);
    g.add(finDecalFront, finDecalBack);

    // Strut-braced rectangular horizontal tailplanes
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.15, 25.0), lightOliveMat);
    hStab.position.set(22.4, 4.4, 0);
    hStab.castShadow = true;
    g.add(hStab);
    [-1, 1].forEach((side) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 8.2, 6), darkMetal);
      strut.position.set(22.4, 1.6, side * 5.2);
      strut.rotation.x = side * 0.92;
      g.add(strut);
    });

    // Fixed rear tailwheel
    const tailStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.6, 6), darkMetal);
    tailStrut.position.set(22.5, -2.6, 0);
    const tailWheel = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.9, 10), darkMetal);
    tailWheel.rotation.x = Math.PI * 0.5;
    tailWheel.position.set(22.8, -4.6, 0);
    g.add(tailStrut, tailWheel);

    g.userData = {
      isCustomFighter: true,
      bodyMat: fuseMat,
      botMat: darkOliveMat,
      cowlMat: yellowRingMat,
      extraMats: [lightOliveMat, finDecalMat],
      prop,
      propDisc,
      exhaustGlow,
      exhaustGlowMat,
      baseTopHex: 0xffffff,
      baseBotHex: 0x354231,
      baseFuseEmissive: 0x161d13,
      baseWingEmissive: 0x11180f,
      baseCowlEmissive: 0x6b4b06,
      baseExtraEmissives: [0x1d2318, 0x161d14],
    };
    g.visible = false;
    this.scene.add(g);
    return g;
  }

  createHeavyGunshipGroup() {
    const g = new THREE.Group();
    g.scale.set(1.16, 1.16, 1.16);

    const gt = this.gunshipTextures;
    const bt = this.bf109Textures;
    const zt = this.zeroTextures;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: gt.fuseMap,
      bumpMap: gt.fuseBump,
      bumpScale: 0.4,
      emissive: 0x1a1913,
      emissiveIntensity: 0.25,
      roughness: 0.32,
      metalness: 0.28,
      clearcoat: 0.64,
      clearcoatRoughness: 0.24,
      envMapIntensity: 2.05,
    });

    const wingOliveMat = new THREE.MeshPhysicalMaterial({
      color: 0x4b4c3b,
      emissive: 0x171812,
      emissiveIntensity: 0.24,
      roughness: 0.34,
      metalness: 0.26,
      clearcoat: 0.58,
      envMapIntensity: 1.95,
    });

    const mottleDarkMat = new THREE.MeshPhysicalMaterial({
      color: 0x353a34,
      emissive: 0x111411,
      emissiveIntensity: 0.22,
      roughness: 0.36,
      metalness: 0.28,
      clearcoat: 0.55,
    });

    const yellowRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4be34,
      emissive: 0x6b4b06,
      emissiveIntensity: 0.36,
      roughness: 0.24,
      metalness: 0.2,
      clearcoat: 0.78,
    });

    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0x7e8c8f,
      emissive: 0x262f32,
      emissiveIntensity: 0.18,
      roughness: 0.38,
      metalness: 0.3,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x181b19, roughness: 0.32, metalness: 0.76 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x9bd0de,
      emissive: 0x1a3846,
      emissiveIntensity: 0.24,
      roughness: 0.06,
      metalness: 0.14,
      clearcoat: 1.0,
      transmission: 0.42,
      transparent: true,
      opacity: 0.84,
    });

    // 1. Sleek Twin-Engine Heavy Destroyer Fuselage (Bf 110 style: tail +30 -> pointed armed nose -24)
    const fuseProfile = [
      new THREE.Vector2(1.2, -30),
      new THREE.Vector2(2.6, -24),
      new THREE.Vector2(3.9, -18),
      new THREE.Vector2(5.1, -12),
      new THREE.Vector2(6.0, -6),
      new THREE.Vector2(6.6, 0),
      new THREE.Vector2(6.9, 6),
      new THREE.Vector2(6.7, 12),
      new THREE.Vector2(5.8, 18),
      new THREE.Vector2(3.6, 23.5),
      new THREE.Vector2(0.4, 25.5),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.04, 0.88);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    g.add(fuseMesh);

    // Quad Heavy Forward Nose Cannons + Pulsing Orange Nose Gun Flash Glow!
    [
      { y: 1.5, z: -2.2 },
      { y: 1.5, z: 2.2 },
      { y: -1.6, z: -1.6 },
      { y: -1.6, z: 1.6 },
    ].forEach((pos) => {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 11.5, 6), darkMetal);
      barrel.rotation.z = Math.PI * 0.5;
      barrel.position.set(-26.5, pos.y, pos.z);
      g.add(barrel);
    });

    const exhaustGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0xff8c30,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const exhaustGlow = new THREE.Sprite(exhaustGlowMat);
    exhaustGlow.position.set(-32, -0.2, 0);
    exhaustGlow.scale.set(14, 10, 1);
    g.add(exhaustGlow);

    // 2. Long Multi-Pane Tandem Greenhouse Canopy + Rear Gunner Barrel + Mast
    const canopyBody = new THREE.Mesh(new THREE.BoxGeometry(20.5, 5.0, 6.2), glassMat);
    canopyBody.position.set(-2.5, 7.2, 0);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(5.0, 4.6, 5.9), glassMat);
    windshield.position.set(-13.2, 6.4, 0);
    windshield.rotation.z = 0.54;
    g.add(canopyBody, windshield);

    const roofBar = new THREE.Mesh(new THREE.BoxGeometry(21.0, 0.55, 6.5), mottleDarkMat);
    roofBar.position.set(-2.5, 9.7, 0);
    g.add(roofBar);
    [-11.8, -7.2, -2.5, 2.4, 7.4].forEach((rx) => {
      [-1, 1].forEach((side) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.0, 0.55), mottleDarkMat);
        post.position.set(rx, 7.1, side * 3.1);
        g.add(post);
      });
    });
    const rearMg = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 6.5, 6), darkMetal);
    rearMg.rotation.z = -Math.PI * 0.42;
    rearMg.position.set(10.8, 9.2, 0);
    g.add(rearMg);

    // 3. Long Tapered Wings + TWIN WING ENGINES (Yellow Spinner Rings + Dual 3-Blade Props!) + Underwing Pods
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-12.5, 0);
    wingShape.lineTo(-6.5, 36);
    wingShape.quadraticCurveTo(-1.0, 38.5, 3.8, 35.5);
    wingShape.lineTo(7.5, 0);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 1.85,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.45,
      bevelThickness: 0.48,
    });
    wingGeo.rotateX(Math.PI * 0.5);

    const wingCrossMat = new THREE.MeshBasicMaterial({
      map: bt.wingCrossMap,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    });
    const wingCrossGeo = new THREE.PlaneGeometry(10.4, 10.4);
    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const props = [];
    [1, -1].forEach((side) => {
      const wingGrp = new THREE.Group();
      wingGrp.position.set(-4.5, -1.6, side * 3.0);
      wingGrp.rotation.x = side * 0.05;

      const wMesh = new THREE.Mesh(wingGeo, wingOliveMat);
      wMesh.scale.z = side;
      wMesh.castShadow = true;
      wMesh.receiveShadow = true;
      wingGrp.add(wMesh);

      const mottlePatch = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.35, 16.0), mottleDarkMat);
      mottlePatch.position.set(-2.0, 0.48, side * 20.5);
      mottlePatch.rotation.y = side * 0.16;
      wingGrp.add(mottlePatch);

      const underSkin = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.45, 33.0), bellyMat);
      underSkin.position.set(-2.2, -2.0, side * 17.5);
      wingGrp.add(underSkin);

      // Wing-mounted Heavy Engine Nacelle + Dark Spinner with GOLDEN-YELLOW Base Ring + 3-Blade Prop!
      const eng = new THREE.Group();
      eng.position.set(-10.5, -0.8, side * 13.5);
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.2, 22, 14), mottleDarkMat);
      nacelle.rotation.z = Math.PI * 0.5;
      nacelle.position.x = 5.5;
      nacelle.castShadow = true;
      const chinCooler = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.0, 4.8), bellyMat);
      chinCooler.position.set(-2.0, -4.6, 0);
      eng.add(nacelle, chinCooler);

      const pr = new THREE.Group();
      pr.position.x = -6.0;
      const spRing = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 2.2, 14), yellowRingMat);
      spRing.rotation.z = Math.PI * 0.5;
      spRing.position.x = -1.0;
      const spCone = new THREE.Mesh(new THREE.ConeGeometry(3.4, 5.8, 14), darkMetal);
      spCone.rotation.z = Math.PI * 0.5;
      spCone.position.x = -4.8;
      pr.add(spRing, spCone);

      for (let b = 0; b < 3; b++) {
        const bw = new THREE.Group();
        bw.rotation.x = (b * Math.PI * 2) / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.0, 12.2, 2.2), darkMetal);
        blade.position.y = 6.2;
        blade.rotation.y = 0.24;
        const tip = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.8, 2.0), yellowRingMat);
        tip.position.y = 11.6;
        tip.rotation.y = 0.24;
        bw.add(blade, tip);
        pr.add(bw);
      }
      const pDisc = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), propBlurMat);
      pDisc.rotation.y = Math.PI * 0.5;
      pDisc.position.x = -1.4;
      pr.add(pDisc);
      props.push(pr);
      eng.add(pr);
      wingGrp.add(eng);

      // Underwing twin weapon/rocket pods
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 9.5, 8), darkMetal);
      pod.rotation.z = Math.PI * 0.5;
      pod.position.set(-4.5, -3.4, side * 24.5);
      wingGrp.add(pod);

      // Wing Balkenkreuz (Upper & Lower)
      const cTop = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      cTop.rotation.x = -Math.PI * 0.5;
      cTop.position.set(-2.0, 0.72, side * 26.5);
      const cBot = new THREE.Mesh(wingCrossGeo, wingCrossMat);
      cBot.rotation.x = Math.PI * 0.5;
      cBot.position.set(-2.0, -2.28, side * 26.5);
      wingGrp.add(cTop, cBot);

      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.9, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-2.0, -0.4, side * 37.2);
      wingGrp.add(navLight);

      g.add(wingGrp);
    });

    // 4. ICONIC TWIN VERTICAL OVAL H-TAIL FINS (Bf 110 Signature Tail!)
    const hTail = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.35, 30.0), wingOliveMat);
    hTail.position.set(25.5, 2.4, 0);
    hTail.castShadow = true;
    g.add(hTail);

    const endFinShape = new THREE.Shape();
    endFinShape.moveTo(-5.2, -5.0);
    endFinShape.quadraticCurveTo(-7.2, 2.0, -2.0, 11.5);
    endFinShape.quadraticCurveTo(3.8, 13.0, 6.2, 6.5);
    endFinShape.lineTo(6.2, -4.5);
    endFinShape.quadraticCurveTo(0.5, -7.2, -5.2, -5.0);
    endFinShape.closePath();
    const endFinGeo = new THREE.ExtrudeGeometry(endFinShape, {
      depth: 1.15,
      bevelEnabled: true,
      bevelSize: 0.26,
      bevelThickness: 0.26,
    });
    endFinGeo.translate(0, 0, -0.58);

    [-1, 1].forEach((side) => {
      const fin = new THREE.Mesh(endFinGeo, mottleDarkMat);
      fin.position.set(25.8, 4.8, side * 15.2);
      fin.castShadow = true;
      g.add(fin);
    });

    g.userData = {
      isCustomFighter: true,
      bodyMat: fuseMat,
      botMat: wingOliveMat,
      cowlMat: yellowRingMat,
      extraMats: [mottleDarkMat],
      prop: props[0],
      props,
      exhaustGlow,
      exhaustGlowMat,
      baseTopHex: 0xffffff,
      baseBotHex: 0x4b4c3b,
      baseFuseEmissive: 0x1a1913,
      baseWingEmissive: 0x171812,
      baseCowlEmissive: 0x6b4b06,
      baseExtraEmissives: [0x111411],
    };
    g.visible = false;
    this.scene.add(g);
    return g;
  }

  createEnemyPlaneGroup(kind) {
    if (kind === "scout") {
      return this.createZeroEnemyGroup();
    }
    if (kind === "interceptor") {
      return this.createBf109EnemyGroup();
    }
    if (kind === "stuka") {
      return this.createStukaEnemyGroup();
    }
    if (kind === "heavy_gunship") {
      return this.createHeavyGunshipGroup();
    }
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

  setupStage1BossGroup() {
    this.bossStage1Group = new THREE.Group();
    const airframe = new THREE.Group();
    airframe.scale.setScalar(0.94);
    airframe.position.set(4, 6, 0);
    this.bossStage1Group.add(airframe);

    const ft = this.fortressTextures;
    const zt = this.zeroTextures;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: ft.fuseMap,
      bumpMap: ft.fuseBump,
      bumpScale: 0.45,
      emissive: 0x1a2012,
      emissiveIntensity: 0.28,
      roughness: 0.34,
      metalness: 0.28,
      clearcoat: 0.48,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.95,
    });

    const wingMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: ft.wingMap,
      bumpMap: ft.fuseBump,
      bumpScale: 0.3,
      emissive: 0x181f12,
      emissiveIntensity: 0.26,
      roughness: 0.36,
      metalness: 0.26,
      clearcoat: 0.44,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1.9,
    });

    const oliveMat = new THREE.MeshPhysicalMaterial({
      color: 0x4d5a38,
      emissive: 0x161d10,
      emissiveIntensity: 0.24,
      roughness: 0.38,
      metalness: 0.25,
      clearcoat: 0.42,
      envMapIntensity: 1.8,
    });

    const yellowMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0be32,
      emissive: 0x6b4b06,
      emissiveIntensity: 0.35,
      roughness: 0.26,
      metalness: 0.2,
      clearcoat: 0.72,
      clearcoatRoughness: 0.18,
      envMapIntensity: 2.1,
    });

    const darkCowlMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a3026,
      emissive: 0x0e120c,
      emissiveIntensity: 0.2,
      roughness: 0.32,
      metalness: 0.48,
      clearcoat: 0.6,
    });

    const crimsonPatchMat = new THREE.MeshStandardMaterial({
      color: 0xa83830,
      emissive: 0x3b100c,
      emissiveIntensity: 0.28,
      roughness: 0.4,
      metalness: 0.18,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1e1c, roughness: 0.38, metalness: 0.72 });
    const turretArmorMat = new THREE.MeshStandardMaterial({
      color: 0x646b60,
      emissive: 0x181c16,
      emissiveIntensity: 0.24,
      roughness: 0.34,
      metalness: 0.55,
    });
    const noseGlassMat = new THREE.MeshPhysicalMaterial({
      map: ft.noseGlassMap,
      emissive: 0x1e3848,
      emissiveIntensity: 0.32,
      roughness: 0.12,
      metalness: 0.18,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    });
    const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x73a6bd,
      emissive: 0x1a3646,
      emissiveIntensity: 0.32,
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
    });

    // 1. Sculpted Heavy Fortress Lathe Fuselage (tail at +74 -> nose junction at -62)
    const fuseProfile = [
      new THREE.Vector2(3.0, -74),
      new THREE.Vector2(6.5, -58),
      new THREE.Vector2(10.0, -38),
      new THREE.Vector2(13.2, -16),
      new THREE.Vector2(15.2, 6),
      new THREE.Vector2(15.4, 28),
      new THREE.Vector2(14.6, 48),
      new THREE.Vector2(12.2, 60),
      new THREE.Vector2(9.2, 64),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.06, 0.92);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    airframe.add(fuseMesh);

    // 2. Iconic Faceted Glass Bombardier Nose Dome + Twin Chin Turret Barrels
    const noseDome = new THREE.Mesh(new THREE.SphereGeometry(11.6, 16, 12), noseGlassMat);
    noseDome.scale.set(1.38, 0.94, 0.88);
    noseDome.position.set(-64, -0.5, 0);
    airframe.add(noseDome);

    const chinTurretGroup = new THREE.Group();
    chinTurretGroup.position.set(-60, -10.5, 0);
    const chinHousing = new THREE.Mesh(new THREE.SphereGeometry(5.2, 12, 10), turretArmorMat);
    [-1.8, 1.8].forEach((zOff) => {
      const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 14, 7), darkMetal);
      gun.rotation.z = Math.PI * 0.5;
      gun.position.set(-7.5, -0.5, zOff);
      chinTurretGroup.add(gun);
    });
    chinTurretGroup.add(chinHousing);
    airframe.add(chinTurretGroup);

    // 3. Stepped Multi-Pane Pilot Cockpit + Rotating Dorsal Top Turret + Astro-Dome + Waist & Tail Guns
    const cockpitFrame = new THREE.Mesh(new THREE.BoxGeometry(20, 8.5, 16), oliveMat);
    cockpitFrame.position.set(-44, 12.2, 0);
    cockpitFrame.castShadow = true;
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(9, 6.2, 15.2), cockpitGlassMat);
    windshield.position.set(-51, 13.0, 0);
    windshield.rotation.z = 0.42;
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(14, 4.6, 16.6), cockpitGlassMat);
    sideGlass.position.set(-42, 13.2, 0);
    airframe.add(cockpitFrame, windshield, sideGlass);

    // Rotating Dorsal Upper Gun Turret (right behind cockpit — Center Weak Point visual!)
    const dorsalTurret = new THREE.Group();
    dorsalTurret.position.set(-28, 17.5, 0);
    const turretDome = new THREE.Mesh(new THREE.SphereGeometry(6.8, 14, 10), turretArmorMat);
    turretDome.scale.set(1.05, 0.85, 1.05);
    const turretGlass = new THREE.Mesh(new THREE.SphereGeometry(4.4, 10, 8), cockpitGlassMat);
    turretGlass.position.set(-2.4, 2.2, 0);
    [-2.0, 2.0].forEach((zOff) => {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 15, 7), darkMetal);
      barrel.rotation.z = Math.PI * 0.5;
      barrel.position.set(-8.5, 1.2, zOff);
      dorsalTurret.add(barrel);
    });
    dorsalTurret.add(turretDome, turretGlass);
    airframe.add(dorsalTurret);

    // Secondary dorsal astro-dome + spine antenna + twin waist guns + twin tail guns
    const astroDome = new THREE.Mesh(new THREE.SphereGeometry(4.8, 12, 8), turretArmorMat);
    astroDome.scale.set(1.1, 0.65, 1.1);
    astroDome.position.set(10, 14.5, 0);
    const spineAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 10, 6), darkMetal);
    spineAntenna.position.set(28, 16.5, 0);
    spineAntenna.rotation.z = 0.16;
    airframe.add(astroDome, spineAntenna);

    [-1, 1].forEach((side) => {
      const waistGun = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 11, 6), darkMetal);
      waistGun.rotation.x = side * Math.PI * 0.42;
      waistGun.position.set(34, 2.0, side * 12.5);
      airframe.add(waistGun);

      const tailGun = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 11, 6), darkMetal);
      tailGun.rotation.z = Math.PI * 0.5;
      tailGun.position.set(76, 1.5, side * 2.0);
      airframe.add(tailGun);
    });

    // 4. Massive Swept-Tapered Fortress Wings + Bright Yellow Wingtips + Crimson Wing Insignia
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-28, 0);
    wingShape.lineTo(-14, 104);
    wingShape.lineTo(8, 104);
    wingShape.lineTo(18, 0);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 3.4,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.85,
      bevelThickness: 0.9,
    });
    wingGeo.rotateX(Math.PI * 0.5);

    const tipShape = new THREE.Shape();
    tipShape.moveTo(-14, 103.5);
    tipShape.lineTo(-11.5, 116);
    tipShape.quadraticCurveTo(-2, 119.5, 6.5, 115.5);
    tipShape.lineTo(8, 103.5);
    tipShape.closePath();
    const tipGeo = new THREE.ExtrudeGeometry(tipShape, {
      depth: 2.8,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.7,
      bevelThickness: 0.75,
    });
    tipGeo.rotateX(Math.PI * 0.5);

    this.bossS1Props = [];
    this.bossS1EngineGlows = [];
    this.bossS1GiantPods = []; // index 0 -> Upper (-Z), index 1 -> Lower (+Z)

    const enginePositions = [
      { z: -36, isOuter: false, x: -24 },
      { z: -68, isOuter: true, x: -20 },
      { z: 36, isOuter: false, x: -24 },
      { z: 68, isOuter: true, x: -20 },
    ];

    [-1, 1].forEach((side) => {
      const wMesh = new THREE.Mesh(wingGeo, wingMat);
      wMesh.position.set(-4, 1.5, side * 7);
      wMesh.scale.z = side;
      wMesh.castShadow = true;
      wMesh.receiveShadow = true;
      airframe.add(wMesh);

      // Bright golden-yellow wingtips (matching reference image!)
      const tipMesh = new THREE.Mesh(tipGeo, yellowMat);
      tipMesh.position.set(-4, 1.3, side * 7);
      tipMesh.scale.z = side;
      tipMesh.castShadow = true;
      airframe.add(tipMesh);

      // Crimson red square wing emblem near outer wing
      const wingInsignia = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 11.5), crimsonPatchMat);
      wingInsignia.position.set(-7, 2.7, side * 96);
      airframe.add(wingInsignia);

      // Wingtip navigation light
      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(1.6, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-8, 0.5, side * 123);
      airframe.add(navLight);
    });

    // 5. Four Radial Engines (2 Inner Dark Cowlings + 2 Outer BRIGHT YELLOW Cowlings!)
    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    for (const ep of enginePositions) {
      const engGrp = new THREE.Group();
      engGrp.position.set(ep.x, -1.5, ep.z);

      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.4, 24, 14), oliveMat);
      nacelle.rotation.z = Math.PI * 0.5;
      nacelle.position.x = 6;
      nacelle.castShadow = true;

      // Iconic yellow cowling ring on outer engines, dark olive-charcoal on inner engines!
      const cowl = new THREE.Mesh(
        new THREE.CylinderGeometry(6.1, 6.6, 9.5, 14),
        ep.isOuter ? yellowMat : darkCowlMat
      );
      cowl.rotation.z = Math.PI * 0.5;
      cowl.position.x = -7.5;
      cowl.castShadow = true;

      const intake = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 1.5, 12), darkMetal);
      intake.rotation.z = Math.PI * 0.5;
      intake.position.x = -12.0;

      // 3-blade spinning propeller + motion blur disc
      const prop = new THREE.Group();
      prop.position.x = -13.6;
      const spinner = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.2, 10), darkMetal);
      spinner.rotation.z = Math.PI * 0.5;
      spinner.position.x = -1.6;
      prop.add(spinner);

      for (let b = 0; b < 3; b++) {
        const bw = new THREE.Group();
        bw.rotation.x = (b * Math.PI * 2) / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.1, 13.5, 2.2), darkMetal);
        blade.position.y = 6.8;
        blade.rotation.y = 0.24;
        bw.add(blade);
        prop.add(bw);
      }
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(29, 29), propBlurMat);
      disc.rotation.y = Math.PI * 0.5;
      disc.position.x = -0.6;
      prop.add(disc);
      this.bossS1Props.push(prop);

      // Subtle warm engine exhaust glow
      const glowMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: ep.isOuter ? 0xffa838 : 0xff7e30,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.position.set(16, -1.0, 0);
      glow.scale.set(12, 9, 1);
      this.bossS1EngineGlows.push(glowMat);

      engGrp.add(nacelle, cowl, intake, prop, glow);
      airframe.add(engGrp);
    }

    // 6. TWO MASSIVE UNDERWING BOMB/FUEL GONDOLA PODS WITH RED HAZARD RINGS (Upper & Lower Weak Points!)
    [-1, 1].forEach((side) => {
      const podWrap = new THREE.Group();
      podWrap.position.set(-22, -13.5, side * 98);

      // Twin angled dark pylon struts attaching the giant pod beneath the outer wing
      [-7, 7].forEach((px) => {
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 15, 8), darkMetal);
        strut.position.set(px, 8.5, -side * 1.5);
        strut.rotation.z = px < 0 ? -0.18 : 0.14;
        podWrap.add(strut);
      });

      const podMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        map: ft.podMap,
        emissive: 0x1e1814,
        emissiveIntensity: 0.28,
        roughness: 0.36,
        metalness: 0.42,
        clearcoat: 0.5,
      });

      const podBody = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 10.6, 28, 16), podMat);
      podBody.rotation.z = Math.PI * 0.5;
      podBody.castShadow = true;
      const podNose = new THREE.Mesh(new THREE.SphereGeometry(11.8, 16, 12), podMat);
      podNose.scale.set(1.05, 1, 1);
      podNose.position.x = -14;
      const podTail = new THREE.Mesh(new THREE.ConeGeometry(10.6, 12, 14), podMat);
      podTail.rotation.z = -Math.PI * 0.5;
      podTail.position.x = 19;

      // Crisp bright red 3D hazard collar ring around the front dome (unmistakable from reference!)
      const redBand = new THREE.Mesh(
        new THREE.TorusGeometry(11.9, 1.05, 8, 22),
        new THREE.MeshBasicMaterial({ color: 0xd64034 })
      );
      redBand.rotation.y = Math.PI * 0.5;
      redBand.position.x = -11.5;

      // Damage fire glow (shown when pod is destroyed!)
      const burnMat = new THREE.SpriteMaterial({
        map: this.fireSpriteTex,
        color: 0xff6b26,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const burnSprite = new THREE.Sprite(burnMat);
      burnSprite.scale.set(34, 34, 1);
      burnSprite.position.set(-4, 2, 0);

      podWrap.add(podBody, podNose, podTail, redBand, burnSprite);
      podWrap.userData = { podMat, redBand, burnMat, burnSprite };
      airframe.add(podWrap);
      this.bossS1GiantPods.push(podWrap);
    });

    // 7. ICONIC TRIPLE TAIL FIN ASSEMBLY (Tall Central Rounded Fin + Wide Stabilizer + Twin Vertical Endplates!)
    const centralFinShape = new THREE.Shape();
    centralFinShape.moveTo(-26, 0);
    centralFinShape.quadraticCurveTo(-8, 10, 4, 34);
    centralFinShape.quadraticCurveTo(10, 42, 18, 36);
    centralFinShape.lineTo(22, 0);
    centralFinShape.closePath();
    const centralFinGeo = new THREE.ExtrudeGeometry(centralFinShape, {
      depth: 2.6,
      bevelEnabled: true,
      bevelSize: 0.55,
      bevelThickness: 0.55,
    });
    centralFinGeo.translate(0, 0, -1.3);
    const centralFin = new THREE.Mesh(centralFinGeo, oliveMat);
    centralFin.position.set(52, 6, 0);
    centralFin.castShadow = true;
    airframe.add(centralFin);

    // Muted crimson tactical insignia on central tall vertical fin
    [-1, 1].forEach((side) => {
      const finMark = new THREE.Mesh(new THREE.BoxGeometry(8.5, 9.5, 0.4), crimsonPatchMat);
      finMark.position.set(63, 25, side * 1.9);
      airframe.add(finMark);
    });

    // Wide camouflaged horizontal tailplane
    const hTail = new THREE.Mesh(new THREE.BoxGeometry(19, 2.8, 76), wingMat);
    hTail.position.set(62, 6.5, 0);
    hTail.castShadow = true;
    airframe.add(hTail);

    // Twin rounded vertical oval endplate fins at BOTH tips of the horizontal stabilizer!
    const endFinShape = new THREE.Shape();
    endFinShape.moveTo(-8, -9);
    endFinShape.quadraticCurveTo(-11, 2, -3, 14);
    endFinShape.quadraticCurveTo(5, 17, 9, 8);
    endFinShape.lineTo(9, -8);
    endFinShape.quadraticCurveTo(0, -12, -8, -9);
    endFinShape.closePath();
    const endFinGeo = new THREE.ExtrudeGeometry(endFinShape, {
      depth: 2.0,
      bevelEnabled: true,
      bevelSize: 0.4,
      bevelThickness: 0.4,
    });
    endFinGeo.translate(0, 0, -1.0);

    [-1, 1].forEach((side) => {
      const endFin = new THREE.Mesh(endFinGeo, oliveMat);
      endFin.position.set(62, 9.5, side * 38.5);
      endFin.castShadow = true;
      const endMark = new THREE.Mesh(new THREE.BoxGeometry(5.5, 6.2, 0.4), crimsonPatchMat);
      endMark.position.set(63, 11, side * 39.8);
      airframe.add(endFin, endMark);
    });

    // 8. Camera-Facing Blue Core Shield Ring & Red Tactical Crosshair Target Reticles (matching reference UI!)
    this.bossS1CoreRing = new THREE.Group();
    this.bossS1CoreRing.position.set(-8, 4, 54);
    const coreRingMat = new THREE.MeshBasicMaterial({
      color: 0x5cc4ff,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const coreTorus = new THREE.Mesh(new THREE.TorusGeometry(22, 3.2, 10, 32), coreRingMat);
    const coreGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0x5cc4ff,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGlow = new THREE.Sprite(coreGlowMat);
    coreGlow.scale.set(64, 64, 1);
    this.bossS1CoreRing.add(coreTorus, coreGlow);
    this.bossS1CoreRing.userData = { coreRingMat, coreGlowMat };
    this.bossStage1Group.add(this.bossS1CoreRing);

    // 3 Red Tactical Crosshair Reticles (ring + 4 cardinal ticks — exact look from the uploaded image!)
    this.bossS1Reticles = [];
    for (let i = 0; i < 3; i++) {
      const rGrp = new THREE.Group();
      const rMat = new THREE.MeshBasicMaterial({
        color: 0xff4b42,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
      });
      const rRing = new THREE.Mesh(new THREE.TorusGeometry(19, 2.4, 8, 28), rMat);
      const tickV = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11, 1.5), rMat);
      const tickT = tickV.clone();
      tickT.position.y = 21;
      const tickB = tickV.clone();
      tickB.position.y = -21;
      const tickH = new THREE.Mesh(new THREE.BoxGeometry(11, 3.2, 1.5), rMat);
      const tickL = tickH.clone();
      tickL.position.x = -21;
      const tickR = tickH.clone();
      tickR.position.x = 21;
      const rGlowMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff5245,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rGlow = new THREE.Sprite(rGlowMat);
      rGlow.scale.set(52, 52, 1);
      rGrp.add(rRing, tickT, tickB, tickL, tickR, rGlow);
      rGrp.userData = { rMat, rGlowMat };
      this.bossStage1Group.add(rGrp);
      this.bossS1Reticles.push(rGrp);
    }

    this.bossStage1Group.userData = {
      airframe,
      dorsalTurret,
      fuseMat,
      wingMat,
      oliveMat,
      yellowMat,
      turretArmorMat,
    };
    this.bossStage1Group.visible = false;
    this.scene.add(this.bossStage1Group);
  }

  createThemedBossGroup(cfg) {
    const group = new THREE.Group();
    const airframe = new THREE.Group();
    airframe.scale.setScalar(cfg.scale || 0.94);
    airframe.position.set(4, 4, 0);
    group.add(airframe);

    const tex = createBossVariantTextures(cfg);
    const ft = this.fortressTextures;
    const bt = this.bf109Textures;
    const zt = this.zeroTextures;

    const fuseMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: tex.fuseMap,
      bumpMap: tex.fuseBump,
      bumpScale: 0.45,
      emissive: cfg.emissiveHex,
      emissiveIntensity: 0.28,
      roughness: cfg.roughness || 0.3,
      metalness: 0.3,
      clearcoat: cfg.clearcoat || 0.62,
      clearcoatRoughness: 0.22,
      envMapIntensity: 2.1,
    });

    const wingMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: tex.wingMap,
      bumpMap: tex.fuseBump,
      bumpScale: 0.32,
      emissive: cfg.emissiveHex,
      emissiveIntensity: 0.26,
      roughness: cfg.roughness || 0.32,
      metalness: 0.28,
      clearcoat: cfg.clearcoat || 0.58,
      clearcoatRoughness: 0.24,
      envMapIntensity: 2.0,
    });

    const hullAccentMat = new THREE.MeshPhysicalMaterial({
      color: cfg.solidHex,
      emissive: cfg.emissiveHex,
      emissiveIntensity: 0.24,
      roughness: 0.34,
      metalness: 0.3,
      clearcoat: 0.55,
      envMapIntensity: 1.9,
    });

    const spinnerMat = new THREE.MeshPhysicalMaterial({
      color: cfg.spinnerHex,
      emissive: cfg.spinnerEmissiveHex,
      emissiveIntensity: 0.38,
      roughness: 0.22,
      metalness: 0.32,
      clearcoat: 0.85,
    });

    const cowlRingMat = new THREE.MeshPhysicalMaterial({
      color: cfg.cowlHex,
      emissive: cfg.cowlEmissiveHex || 0x101214,
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.48,
      clearcoat: 0.72,
    });

    const turretArmorMat = new THREE.MeshStandardMaterial({
      color: cfg.turretHex,
      emissive: cfg.emissiveHex,
      emissiveIntensity: 0.25,
      roughness: 0.32,
      metalness: 0.56,
    });

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x171a1c, roughness: 0.36, metalness: 0.76 });
    const noseGlassMat = new THREE.MeshPhysicalMaterial({
      map: ft.noseGlassMap,
      color: cfg.glassTint || 0xffffff,
      emissive: cfg.glassEmissive || 0x1d3848,
      emissiveIntensity: 0.35,
      roughness: 0.08,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
      color: cfg.glassTint || 0x7cb4cc,
      emissive: cfg.glassEmissive || 0x1b3b4c,
      emissiveIntensity: 0.34,
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
    });

    // 1. Sculpted Heavy Bomber Fuselage
    const fuseProfile = [
      new THREE.Vector2(2.8, -76),
      new THREE.Vector2(6.2, -58),
      new THREE.Vector2(9.6, -38),
      new THREE.Vector2(12.8, -16),
      new THREE.Vector2(14.8, 8),
      new THREE.Vector2(15.0, 30),
      new THREE.Vector2(14.2, 50),
      new THREE.Vector2(11.6, 62),
      new THREE.Vector2(8.5, 66),
    ];
    const fuseGeo = new THREE.LatheGeometry(fuseProfile, 24);
    fuseGeo.rotateZ(Math.PI * 0.5);
    const fuseMesh = new THREE.Mesh(fuseGeo, fuseMat);
    fuseMesh.scale.set(1, 1.04, 0.9);
    fuseMesh.castShadow = true;
    fuseMesh.receiveShadow = true;
    airframe.add(fuseMesh);

    // 2. Nose & Cockpit (Stepless Bullet Glass Nose for He 177 & Me 264, Stepped Cockpit for Ju 290 & Ju 390)
    const noseDome = new THREE.Mesh(new THREE.SphereGeometry(11.2, 16, 12), noseGlassMat);
    noseDome.scale.set(cfg.steplessNose ? 1.65 : 1.32, 0.92, 0.88);
    noseDome.position.set(cfg.steplessNose ? -66 : -64, -0.4, 0);
    airframe.add(noseDome);

    if (!cfg.steplessNose) {
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(20, 8.2, 15.5), hullAccentMat);
      bridge.position.set(-44, 11.8, 0);
      const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(9.5, 5.8, 14.8), cockpitGlassMat);
      bridgeGlass.position.set(-51, 12.6, 0);
      bridgeGlass.rotation.z = 0.44;
      airframe.add(bridge, bridgeGlass);
    }

    // Chin twin cannon turret
    const chinHousing = new THREE.Mesh(new THREE.SphereGeometry(5.0, 12, 10), turretArmorMat);
    chinHousing.position.set(-58, -10.2, 0);
    airframe.add(chinHousing);
    [-1.8, 1.8].forEach((zOff) => {
      const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 14, 7), darkMetal);
      gun.rotation.z = Math.PI * 0.5;
      gun.position.set(-66, -10.6, zOff);
      airframe.add(gun);
    });

    // Rotating Dorsal Turret + Rear Dorsal Turret + Tail Guns
    const dorsalTurret = new THREE.Group();
    dorsalTurret.position.set(-28, 16.5, 0);
    const tDome = new THREE.Mesh(new THREE.SphereGeometry(6.6, 14, 10), turretArmorMat);
    tDome.scale.set(1.05, 0.84, 1.05);
    const tGlass = new THREE.Mesh(new THREE.SphereGeometry(4.2, 10, 8), cockpitGlassMat);
    tGlass.position.set(-2.2, 2.2, 0);
    [-1.9, 1.9].forEach((zOff) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.78, 14.5, 7), darkMetal);
      b.rotation.z = Math.PI * 0.5;
      b.position.set(-8.2, 1.2, zOff);
      dorsalTurret.add(b);
    });
    dorsalTurret.add(tDome, tGlass);
    airframe.add(dorsalTurret);

    const rearTurret = new THREE.Mesh(new THREE.SphereGeometry(5.0, 12, 8), turretArmorMat);
    rearTurret.scale.set(1.1, 0.72, 1.1);
    rearTurret.position.set(12, 14.5, 0);
    airframe.add(rearTurret);

    [-1.8, 1.8].forEach((zOff) => {
      const tGun = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 11, 6), darkMetal);
      tGun.rotation.z = Math.PI * 0.5;
      tGun.position.set(78, 1.5, zOff);
      airframe.add(tGun);
    });

    // 3. Swept-Tapered Giant Wings + Wing Insignia (Roundel for He 177, Balkenkreuz for Ju 290/390/Me 264)
    const span = cfg.wingHalfSpan || 110;
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-26, 0);
    wingShape.lineTo(-11, span);
    wingShape.quadraticCurveTo(-2, span + 6, 7, span - 1);
    wingShape.lineTo(17, 0);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 3.2,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.8,
      bevelThickness: 0.85,
    });
    wingGeo.rotateX(Math.PI * 0.5);

    const wingCrossMat = new THREE.MeshBasicMaterial({
      map: bt.wingCrossMap,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    });
    const wingCrossGeo = new THREE.PlaneGeometry(18, 18);

    [-1, 1].forEach((side) => {
      const wMesh = new THREE.Mesh(wingGeo, wingMat);
      wMesh.position.set(-4, 1.4, side * 7);
      wMesh.scale.z = side;
      wMesh.castShadow = true;
      wMesh.receiveShadow = true;
      airframe.add(wMesh);

      if (cfg.insignia === "night_roundel") {
        const rOut = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 0.5, 18), new THREE.MeshBasicMaterial({ color: 0x1e3866 }));
        rOut.position.set(-6, 2.6, side * (span - 24));
        const rIn = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.7, 16), new THREE.MeshBasicMaterial({ color: 0xb0322b }));
        rIn.position.set(-6, 2.7, side * (span - 24));
        airframe.add(rOut, rIn);
      } else {
        const cr = new THREE.Mesh(wingCrossGeo, wingCrossMat);
        cr.rotation.x = -Math.PI * 0.5;
        cr.position.set(-6, 2.6, side * (span - 24));
        airframe.add(cr);
      }

      // Optional underwing triple missile/bomb racks (He 177 & Me 264!)
      if (cfg.underwingRacks) {
        [-4.5, 0, 4.5].forEach((rz) => {
          const ord = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.4, 15, 8), darkMetal);
          ord.rotation.z = Math.PI * 0.5;
          ord.position.set(-14, -5.5, side * (span - 32) + rz);
          const ordTip = new THREE.Mesh(new THREE.ConeGeometry(1.7, 4.2, 8), spinnerMat);
          ordTip.rotation.z = Math.PI * 0.5;
          ordTip.position.set(-23.2, -5.5, side * (span - 32) + rz);
          airframe.add(ord, ordTip);
        });
      }

      const navLight = new THREE.Mesh(
        new THREE.SphereGeometry(1.6, 8, 8),
        new THREE.MeshBasicMaterial({ color: side > 0 ? 0xff3b2f : 0x45ff8e })
      );
      navLight.position.set(-6, 0.6, side * (span + 9));
      airframe.add(navLight);
    });

    // 4. Heavy Engine Pods (2 Massive Coupled Pods for He 177, OR 4 Strategic Engines for Ju 290/390/Me 264!)
    const props = [];
    const engineGlows = [];
    const wpPods = []; // index 0 = Upper (-Z), index 1 = Lower (+Z)

    const propBlurMat = new THREE.MeshBasicMaterial({
      map: zt.propBlurMap,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const engines = cfg.twinCoupled
      ? [
          { z: -48, x: -24, r: 9.2, blades: 4, isWp: 0 },
          { z: 48, x: -24, r: 9.2, blades: 4, isWp: 1 },
        ]
      : [
          { z: -36, x: -24, r: 6.2, blades: 3, isWp: -1 },
          { z: -76, x: -20, r: 6.8, blades: 3, isWp: 0 },
          { z: 36, x: -24, r: 6.2, blades: 3, isWp: -1 },
          { z: 76, x: -20, r: 6.8, blades: 3, isWp: 1 },
        ];

    for (const ep of engines) {
      const engGrp = new THREE.Group();
      engGrp.position.set(ep.x, -2.0, ep.z);

      const podMat = ep.isWp >= 0 ? hullAccentMat.clone() : hullAccentMat;
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(ep.r * 0.92, ep.r * 1.05, 28, 14), podMat);
      nacelle.rotation.z = Math.PI * 0.5;
      nacelle.position.x = 6;
      nacelle.castShadow = true;

      const cowl = new THREE.Mesh(new THREE.CylinderGeometry(ep.r * 0.98, ep.r * 1.06, 9.5, 14), cowlRingMat);
      cowl.rotation.z = Math.PI * 0.5;
      cowl.position.x = -8.5;
      cowl.castShadow = true;

      const pr = new THREE.Group();
      pr.position.x = -14.2;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(ep.r * 0.46, 7.6, 12), spinnerMat);
      sp.rotation.z = Math.PI * 0.5;
      sp.position.x = -2.6;
      pr.add(sp);

      for (let b = 0; b < ep.blades; b++) {
        const bw = new THREE.Group();
        bw.rotation.x = (b * Math.PI * 2) / ep.blades;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.15, ep.r * 2.15, 2.3), darkMetal);
        blade.position.y = ep.r * 1.08;
        blade.rotation.y = 0.24;
        bw.add(blade);
        pr.add(bw);
      }
      const pDisc = new THREE.Mesh(new THREE.PlaneGeometry(ep.r * 4.5, ep.r * 4.5), propBlurMat);
      pDisc.rotation.y = Math.PI * 0.5;
      pDisc.position.x = -0.8;
      pr.add(pDisc);
      props.push(pr);

      const glowMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: cfg.exhaustHex || 0xff9238,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.position.set(17, -1.0, 0);
      glow.scale.set(15, 10, 1);
      engineGlows.push(glowMat);

      engGrp.add(nacelle, cowl, pr, glow);

      if (ep.isWp >= 0) {
        const burnMat = new THREE.SpriteMaterial({
          map: this.fireSpriteTex,
          color: 0xff6b26,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const burnSprite = new THREE.Sprite(burnMat);
        burnSprite.scale.set(34, 34, 1);
        burnSprite.position.set(-2, 3, 0);
        engGrp.add(burnSprite);
        engGrp.userData = { podMat, burnMat, burnSprite, basePodHex: cfg.accentHex };
        wpPods[ep.isWp] = engGrp;
      }

      airframe.add(engGrp);
    }

    // 5. Tail Assembly (Single Tall Swept Fin for He 177, OR Iconic Twin Vertical H-Tail Endplates for Ju 290/390/Me 264!)
    const hTail = new THREE.Mesh(new THREE.BoxGeometry(19, 2.8, 72), wingMat);
    hTail.position.set(64, 5.5, 0);
    hTail.castShadow = true;
    airframe.add(hTail);

    if (cfg.singleTail) {
      const finShape = new THREE.Shape();
      finShape.moveTo(-24, 0);
      finShape.quadraticCurveTo(-6, 12, 6, 38);
      finShape.quadraticCurveTo(14, 44, 20, 34);
      finShape.lineTo(22, 0);
      finShape.closePath();
      const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 2.6, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.5 });
      finGeo.translate(0, 0, -1.3);
      const fin = new THREE.Mesh(finGeo, hullAccentMat);
      fin.position.set(54, 5, 0);
      fin.castShadow = true;
      airframe.add(fin);
    } else {
      const endShape = new THREE.Shape();
      endShape.moveTo(-9, -10);
      endShape.quadraticCurveTo(-11, 4, -2, 22);
      endShape.quadraticCurveTo(7, 25, 11, 14);
      endShape.lineTo(11, -9);
      endShape.quadraticCurveTo(1, -13, -9, -10);
      endShape.closePath();
      const endGeo = new THREE.ExtrudeGeometry(endShape, { depth: 2.2, bevelEnabled: true, bevelSize: 0.4, bevelThickness: 0.4 });
      endGeo.translate(0, 0, -1.1);
      [-1, 1].forEach((side) => {
        const endFin = new THREE.Mesh(endGeo, hullAccentMat);
        endFin.position.set(64, 11, side * 36.5);
        endFin.castShadow = true;
        airframe.add(endFin);
      });
    }

    // 6. Camera-Facing Blue Core Shield Ring & 3 Red 4-Tick Tactical Crosshair Reticles
    const coreRing = new THREE.Group();
    coreRing.position.set(-8, 4, 54);
    const coreRingMat = new THREE.MeshBasicMaterial({ color: 0x5cc4ff, transparent: true, opacity: 0.88, depthWrite: false });
    const coreTorus = new THREE.Mesh(new THREE.TorusGeometry(22, 3.2, 10, 32), coreRingMat);
    const coreGlowMat = new THREE.SpriteMaterial({
      map: this.glowSpriteTex,
      color: 0x5cc4ff,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGlow = new THREE.Sprite(coreGlowMat);
    coreGlow.scale.set(64, 64, 1);
    coreRing.add(coreTorus, coreGlow);
    coreRing.userData = { coreRingMat, coreGlowMat };
    group.add(coreRing);

    const reticles = [];
    for (let i = 0; i < 3; i++) {
      const rGrp = new THREE.Group();
      const rMat = new THREE.MeshBasicMaterial({ color: 0xff4b42, transparent: true, opacity: 0.94, depthWrite: false });
      const rRing = new THREE.Mesh(new THREE.TorusGeometry(19, 2.4, 8, 28), rMat);
      const tickV = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11, 1.5), rMat);
      const tickT = tickV.clone();
      tickT.position.y = 21;
      const tickB = tickV.clone();
      tickB.position.y = -21;
      const tickH = new THREE.Mesh(new THREE.BoxGeometry(11, 3.2, 1.5), rMat);
      const tickL = tickH.clone();
      tickL.position.x = -21;
      const tickR = tickH.clone();
      tickR.position.x = 21;
      const rGlowMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff5245,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rGlow = new THREE.Sprite(rGlowMat);
      rGlow.scale.set(52, 52, 1);
      rGrp.add(rRing, tickT, tickB, tickL, tickR, rGlow);
      rGrp.userData = { rMat, rGlowMat };
      group.add(rGrp);
      reticles.push(rGrp);
    }

    group.userData = {
      airframe,
      dorsalTurret,
      fuseMat,
      wingMat,
      hullAccentMat,
      cowlRingMat,
      turretArmorMat,
      baseEmissiveHex: cfg.emissiveHex,
      baseTurretHex: cfg.turretHex,
      props,
      engineGlows,
      wpPods,
      coreRing,
      reticles,
    };
    group.visible = false;
    this.scene.add(group);
    return group;
  }

  setupStageBossVariants() {
    this.bossVariants = {
      // Fase 2: Heinkel He 177 Greif (Reino Unido · Bombardeiro Noturno)
      2: this.createThemedBossGroup({
        scale: 0.94,
        wingHalfSpan: 108,
        baseHex: "#303d4d",
        mottleHex: "#445569",
        mottle2Hex: "#1d2530",
        bellyHex: "#182029",
        solidHex: 0x2f3b4a,
        emissiveHex: 0x101824,
        cowlHex: 0x252e3a,
        spinnerHex: 0xff6647,
        spinnerEmissiveHex: 0x7a2010,
        turretHex: 0x455261,
        exhaustHex: 0xff7848,
        glassTint: 0x8bc2de,
        clearcoat: 0.72,
        steplessNose: true,
        twinCoupled: true,
        singleTail: true,
        underwingRacks: true,
        insignia: "night_roundel",
      }),
      // Fase 3: Junkers Ju 290 Desert (Egito · Quadrimotor de Deserto)
      3: this.createThemedBossGroup({
        scale: 0.95,
        wingHalfSpan: 112,
        baseHex: "#caa66c",
        mottleHex: "#96743f",
        mottle2Hex: "#6e5229",
        bellyHex: "#bdb091",
        solidHex: 0xb08d54,
        emissiveHex: 0x2e220e,
        cowlHex: 0x4a3c28,
        spinnerHex: 0x3b3022,
        spinnerEmissiveHex: 0x18120c,
        turretHex: 0x9c8256,
        exhaustHex: 0xffaa44,
        glassTint: 0x9bd2e0,
        clearcoat: 0.52,
        steplessNose: false,
        twinCoupled: false,
        singleTail: false,
        underwingRacks: false,
        insignia: "balkenkreuz",
      }),
      // Fase 4: Junkers Ju 390 Inverno (URSS · Super-Bombardeiro)
      4: this.createThemedBossGroup({
        scale: 0.97,
        wingHalfSpan: 116,
        baseHex: "#e0e8ef",
        mottleHex: "#8c9ca8",
        mottle2Hex: "#5d6c78",
        bellyHex: "#a0b4c2",
        solidHex: 0xc8d4de,
        emissiveHex: 0x20303d,
        cowlHex: 0x45525e,
        spinnerHex: 0x2a333b,
        spinnerEmissiveHex: 0x14202b,
        turretHex: 0x9eb0bd,
        exhaustHex: 0x8fd4ff,
        glassTint: 0xaee4ff,
        glassEmissive: 0x224b64,
        clearcoat: 0.78,
        steplessNose: false,
        twinCoupled: false,
        singleTail: false,
        underwingRacks: false,
        insignia: "balkenkreuz",
      }),
      // Fase 5: Messerschmitt Me 264 Amerika (Alemanha · Bombardeiro Estratégico Final)
      5: this.createThemedBossGroup({
        scale: 1.0,
        wingHalfSpan: 120,
        baseHex: "#6e2227",
        mottleHex: "#301c20",
        mottle2Hex: "#1c1316",
        bellyHex: "#151012",
        solidHex: 0x4a1e22,
        emissiveHex: 0x260b0e,
        cowlHex: 0x2c1a1d,
        cowlEmissiveHex: 0x3b100e,
        spinnerHex: 0xff5a36,
        spinnerEmissiveHex: 0x851b0c,
        turretHex: 0x482c30,
        exhaustHex: 0xff562e,
        glassTint: 0xd99c92,
        glassEmissive: 0x4a1c1a,
        clearcoat: 0.82,
        steplessNose: true,
        twinCoupled: false,
        singleTail: false,
        underwingRacks: true,
        insignia: "balkenkreuz",
      }),
    };
  }

  getObstacleGroup(idx) {
    if (!this._obsSharedGeos) {
      this._obsSharedGeos = {
        shaft: new THREE.BoxGeometry(66, 1, 56),
        lip: new THREE.BoxGeometry(78, 28, 66),
        band: new THREE.BoxGeometry(79, 5, 67),
        barrel: new THREE.BoxGeometry(16, 4, 4),
        barSlab: new THREE.BoxGeometry(22, 1, 44),
        barStripe: new THREE.BoxGeometry(23, 1, 45),
      };
    }
    const sg = this._obsSharedGeos;

    while (this.obstaclePool.length <= idx) {
      const g = new THREE.Group();

      const towerMat = new THREE.MeshPhysicalMaterial({
        color: 0x5c6456,
        roughness: 0.48,
        metalness: 0.24,
        clearcoat: 0.58,
        clearcoatRoughness: 0.32,
      });
      const lipMat = new THREE.MeshPhysicalMaterial({
        color: 0x424a3e,
        roughness: 0.38,
        metalness: 0.36,
        clearcoat: 0.72,
        clearcoatRoughness: 0.24,
      });
      const accentMat = new THREE.MeshPhysicalMaterial({
        color: 0xd4a84f,
        emissive: 0x4a3408,
        emissiveIntensity: 0.36,
        roughness: 0.26,
        metalness: 0.55,
        clearcoat: 0.88,
        clearcoatRoughness: 0.16,
      });
      const darkMat = new THREE.MeshPhysicalMaterial({
        color: 0x1a1c19,
        roughness: 0.34,
        metalness: 0.62,
        clearcoat: 0.6,
        clearcoatRoughness: 0.28,
      });

      const topShaft = new THREE.Mesh(sg.shaft, towerMat);
      topShaft.castShadow = true;
      topShaft.receiveShadow = true;
      const topLip = new THREE.Mesh(sg.lip, lipMat);
      topLip.castShadow = true;
      topLip.receiveShadow = true;
      const topBand = new THREE.Mesh(sg.band, accentMat);

      const botShaft = new THREE.Mesh(sg.shaft, towerMat);
      botShaft.castShadow = true;
      botShaft.receiveShadow = true;
      const botLip = new THREE.Mesh(sg.lip, lipMat);
      botLip.castShadow = true;
      botLip.receiveShadow = true;
      const botBand = new THREE.Mesh(sg.band, accentMat);
      const barrelL = new THREE.Mesh(sg.barrel, darkMat);
      const barrelR = new THREE.Mesh(sg.barrel, darkMat);

      const barGroup = new THREE.Group();
      const barMat = new THREE.MeshPhysicalMaterial({
        color: 0x7a5c3c,
        roughness: 0.44,
        metalness: 0.26,
        clearcoat: 0.65,
        clearcoatRoughness: 0.26,
      });
      const barSlab = new THREE.Mesh(sg.barSlab, barMat);
      barSlab.castShadow = true;
      const barStripe = new THREE.Mesh(sg.barStripe, accentMat);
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
      const edgeMat = new THREE.MeshPhysicalMaterial({
        color: 0xe6b23e,
        emissive: 0x8f5908,
        emissiveIntensity: 0.34,
        roughness: 0.2,
        metalness: 0.9,
        clearcoat: 0.92,
        clearcoatRoughness: 0.14,
      });
      const faceMat = new THREE.MeshPhysicalMaterial({
        map: this.coinTextures.map,
        bumpMap: this.coinTextures.bumpMap,
        bumpScale: 1.35,
        emissive: 0xffe49e,
        emissiveMap: this.coinTextures.map,
        emissiveIntensity: 0.28,
        roughness: 0.22,
        metalness: 0.86,
        clearcoat: 0.95,
        clearcoatRoughness: 0.12,
      });

      const coin = new THREE.Group();
      const coinBody = new THREE.Group();
      // Serrated milled edge cylinder
      const edge = new THREE.Mesh(new THREE.CylinderGeometry(16.2, 16.2, 4.0, 32), edgeMat);
      edge.rotation.x = Math.PI * 0.5;
      edge.castShadow = true;

      const frontFace = new THREE.Mesh(new THREE.CircleGeometry(15.6, 32), faceMat);
      frontFace.position.z = 2.12;

      const backFace = new THREE.Mesh(new THREE.CircleGeometry(15.6, 32), faceMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -2.12;

      coinBody.add(edge, frontFace, backFace);

      // Radiant warm golden shimmer aura behind medallion
      const aura = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowSpriteTex,
          color: 0xffe27a,
          transparent: true,
          opacity: 0.56,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      aura.scale.set(52, 52, 1);
      aura.position.z = -5;

      // 3 twinkling 4-point golden star sparkles orbiting the medallion
      const sparkles = [];
      for (let s = 0; s < 3; s++) {
        const spMat = new THREE.SpriteMaterial({
          map: this.sparkleSpriteTex,
          color: 0xfff8c7,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(spMat);
        sp.scale.set(11, 11, 1);
        coin.add(sp);
        sparkles.push({ sprite: sp, mat: spMat, angleOffset: (s * Math.PI * 2) / 3, radius: 19 + s * 2.5 });
      }

      coin.add(aura, coinBody);
      coin.userData = { coinBody, aura, sparkles };
      coin.visible = false;
      this.scene.add(coin);
      this.coinPool.push(coin);
    }
    return this.coinPool[idx];
  }

  getCrateMesh(idx) {
    while (this.cratePool.length <= idx) {
      const grp = new THREE.Group();

      // 1. Glossy Clearcoat Faceted 2.5D Diamond Crystal
      const crystalGeo = new THREE.OctahedronGeometry(15.2, 0);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x5ec2f7,
        emissive: 0x164a70,
        emissiveIntensity: 0.52,
        roughness: 0.14,
        metalness: 0.24,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
        flatShading: true,
        transparent: true,
        opacity: 0.94,
      });
      const crystal = new THREE.Mesh(crystalGeo, coreMat);
      crystal.scale.set(1.0, 1.18, 0.86);
      crystal.castShadow = true;

      // Crisp faceted edge highlights
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.58,
      });
      const crystalEdges = new THREE.LineSegments(new THREE.EdgesGeometry(crystalGeo), edgeMat);
      crystal.add(crystalEdges);

      // Luminous inner diamond core
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(9.0, 0), innerMat);
      innerCore.scale.set(1.0, 1.16, 0.84);
      crystal.add(innerCore);

      // 2. Primary Tilted Glowing Energy Orbital Ring + Soft Bloom Ribbon
      const ringGrp1 = new THREE.Group();
      ringGrp1.rotation.set(1.16, -0.34, 0.36);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(21.5, 1.45, 10, 44), ringMat1);
      const ringGlowMat1 = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ringGlow1 = new THREE.Mesh(new THREE.TorusGeometry(21.5, 3.2, 8, 44), ringGlowMat1);
      ringGrp1.add(ring1, ringGlow1);

      // 3. Secondary Crossed Orbital Ring (activated on Shield crystal!)
      const ringGrp2 = new THREE.Group();
      ringGrp2.rotation.set(1.16, 0.38, -0.44);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa6ecff,
        transparent: true,
        opacity: 0.86,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(20.5, 1.25, 10, 44), ringMat2);
      const ringGlowMat2 = new THREE.MeshBasicMaterial({
        color: 0x4ecbff,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ringGlow2 = new THREE.Mesh(new THREE.TorusGeometry(20.5, 2.7, 8, 44), ringGlowMat2);
      ringGrp2.add(ring2, ringGlow2);
      ringGrp2.visible = false;

      // 4. Radiant Backlight Glow Halo
      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0x5ec2f7,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(56, 56, 1);
      halo.position.z = -8;

      // 5. Camera-Facing Sculpted Emblem Sprite (Star, 2x, Shield, Cross, 3-Arrows+Rocket, Twin 20mm, 4-Rapid, Winged Ace)
      const emblemMat = new THREE.SpriteMaterial({
        map: this.collectibleEmblems.medal,
        transparent: true,
        opacity: 1.0,
        depthTest: false,
        depthWrite: false,
      });
      const emblem = new THREE.Sprite(emblemMat);
      emblem.scale.set(25.5, 25.5, 1);
      emblem.position.z = 17;
      emblem.renderOrder = 8;

      // 6. Three Orbiting 4-Point Twinkling Sparkles
      const sparkles = [];
      for (let s = 0; s < 3; s++) {
        const spMat = new THREE.SpriteMaterial({
          map: this.sparkleSpriteTex,
          color: 0xffffff,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(spMat);
        sp.scale.set(11.5, 11.5, 1);
        grp.add(sp);
        sparkles.push({ sprite: sp, mat: spMat, angleOffset: (s * Math.PI * 2) / 3 + 0.5, radius: 22 + s * 2.5 });
      }

      grp.add(halo, crystal, ringGrp1, ringGrp2, emblem);
      grp.userData = {
        crystal,
        coreMat,
        edgeMat,
        innerMat,
        ringGrp1,
        ringMat1,
        ringGlowMat1,
        ringGrp2,
        ringMat2,
        ringGlowMat2,
        halo,
        haloMat,
        emblem,
        emblemMat,
        sparkles,
        lastType: null,
      };
      grp.visible = false;
      this.scene.add(grp);
      this.cratePool.push(grp);
    }
    return this.cratePool[idx];
  }

  setupProjectileGeometries() {
    this.projectileGeos = {
      // Muzzle flash
      muzzleCone: new THREE.ConeGeometry(4.2, 16, 8),
      muzzleSpike: new THREE.BoxGeometry(3.2, 13, 1.8),
      // Standard & Rapid Tracer (3-layer 2.5D ogive + white core + tapered wake)
      tracerTip: new THREE.ConeGeometry(2.3, 8.5, 8),
      tracerBody: new THREE.CylinderGeometry(2.1, 1.8, 7.5, 8),
      tracerCore: new THREE.CylinderGeometry(1.35, 1.0, 14, 8),
      tracerTail: new THREE.ConeGeometry(2.5, 24, 8),
      // Spread incendiary dart
      spreadHead: new THREE.OctahedronGeometry(4.4, 0),
      spreadFin: new THREE.BoxGeometry(7.5, 0.9, 8.6),
      spreadCore: new THREE.ConeGeometry(2.2, 11.5, 6),
      spreadTail: new THREE.ConeGeometry(3.2, 19, 8),
      // 20mm Heavy Cannon AP shell + spinning energy rings
      cannonNose: new THREE.ConeGeometry(4.1, 11, 10),
      cannonBody: new THREE.CylinderGeometry(3.9, 3.6, 13, 10),
      cannonCore: new THREE.CylinderGeometry(2.1, 1.6, 17, 10),
      cannonRing: new THREE.TorusGeometry(6.1, 0.85, 6, 16),
      cannonTail: new THREE.ConeGeometry(4.2, 22, 10),
      // Rocket & Boss Homing Missile
      rocketBody: new THREE.CylinderGeometry(3.2, 3.4, 17, 10),
      rocketBand: new THREE.CylinderGeometry(3.45, 3.45, 3.4, 10),
      rocketNose: new THREE.ConeGeometry(3.6, 9.5, 10),
      rocketSeeker: new THREE.SphereGeometry(1.65, 8, 8),
      rocketFin: new THREE.BoxGeometry(5.6, 10.6, 0.9),
      rocketNozzle: new THREE.CylinderGeometry(2.3, 3.1, 3.0, 8),
      rocketFlameOuter: new THREE.ConeGeometry(4.2, 18, 8),
      rocketFlameInner: new THREE.ConeGeometry(2.3, 12, 8),
      // Stuka WWII Aerial Bomb
      bombBody: new THREE.SphereGeometry(5.4, 12, 10),
      bombBand: new THREE.TorusGeometry(5.1, 0.85, 6, 14),
      bombShroud: new THREE.CylinderGeometry(2.3, 3.8, 6.5, 10),
      bombFin: new THREE.BoxGeometry(6.0, 10.5, 0.9),
      // Enemy High-Contrast Orbs (Scout Tracer & Heavy Gunship/Boss Cannon)
      orbRim: new THREE.SphereGeometry(5.6, 12, 10),
      orbOuter: new THREE.SphereGeometry(4.7, 12, 10),
      orbCore: new THREE.SphereGeometry(2.5, 10, 8),
      orbRing: new THREE.TorusGeometry(6.8, 1.0, 6, 16),
      orbTail: new THREE.ConeGeometry(3.2, 17, 8),
      // Enemy Interceptor Twin Laser
      laserEdge: new THREE.BoxGeometry(25, 4.6, 2.2),
      laserOuter: new THREE.CylinderGeometry(1.8, 1.8, 25, 8),
      laserCore: new THREE.CylinderGeometry(0.95, 0.95, 22, 8),
    };
  }

  getBulletMesh(idx) {
    while (this.bulletPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const shellMat = new THREE.MeshStandardMaterial({
        color: 0xd89b3c,
        emissive: 0x5c3608,
        emissiveIntensity: 0.45,
        roughness: 0.28,
        metalness: 0.72,
      });
      const tip = new THREE.Mesh(g.tracerTip, shellMat);
      tip.rotation.z = -Math.PI * 0.5;
      tip.position.x = 7.5;

      const body = new THREE.Mesh(g.tracerBody, shellMat);
      body.rotation.z = Math.PI * 0.5;
      body.position.x = 0.5;

      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
      });
      const core = new THREE.Mesh(g.tracerCore, coreMat);
      core.rotation.z = Math.PI * 0.5;
      core.position.x = 1.5;

      const tailMat = new THREE.MeshBasicMaterial({
        color: 0xffd25a,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const tail = new THREE.Mesh(g.tracerTail, tailMat);
      tail.rotation.z = Math.PI * 0.5;
      tail.position.x = -13.5;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xffb84d,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.x = 2;
      halo.scale.set(22, 12, 1);

      grp.add(tail, body, tip, core, halo);
      grp.userData = { shellMat, coreMat, tailMat, haloMat, tail, core, halo };
      grp.visible = false;
      this.scene.add(grp);
      this.bulletPool.push(grp);
    }
    return this.bulletPool[idx];
  }

  getSpreadMesh(idx) {
    while (this.spreadPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const shellMat = new THREE.MeshStandardMaterial({
        color: 0x5c2310,
        emissive: 0xb83f12,
        emissiveIntensity: 0.75,
        roughness: 0.3,
        metalness: 0.65,
      });
      const head = new THREE.Mesh(g.spreadHead, shellMat);
      head.scale.set(1.85, 0.78, 0.78);
      head.position.x = 4.5;

      const fins = new THREE.Mesh(g.spreadFin, shellMat);
      fins.position.x = -1.5;

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff8db });
      const core = new THREE.Mesh(g.spreadCore, coreMat);
      core.rotation.z = -Math.PI * 0.5;
      core.position.x = 4.0;

      const tailMat = new THREE.MeshBasicMaterial({
        color: 0xff772e,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const tail = new THREE.Mesh(g.spreadTail, tailMat);
      tail.rotation.z = Math.PI * 0.5;
      tail.position.x = -10.5;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff8a3d,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.x = 2.5;
      halo.scale.set(24, 16, 1);

      const spinGroup = new THREE.Group();
      spinGroup.add(head, fins, core);
      grp.add(tail, spinGroup, halo);
      grp.userData = { spinGroup, tail, halo, tailMat };
      grp.visible = false;
      this.scene.add(grp);
      this.spreadPool.push(grp);
    }
    return this.spreadPool[idx];
  }

  getCannonMesh(idx) {
    while (this.cannonPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x26446e,
        emissive: 0x1c4a8a,
        emissiveIntensity: 0.6,
        roughness: 0.24,
        metalness: 0.8,
      });
      const body = new THREE.Mesh(g.cannonBody, bodyMat);
      body.rotation.z = Math.PI * 0.5;
      body.position.x = -1;

      const nose = new THREE.Mesh(g.cannonNose, bodyMat);
      nose.rotation.z = -Math.PI * 0.5;
      nose.position.x = 10.5;

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xf0f8ff });
      const core = new THREE.Mesh(g.cannonCore, coreMat);
      core.rotation.z = Math.PI * 0.5;
      core.position.x = 3;

      const ringMatA = new THREE.MeshBasicMaterial({
        color: 0x62abff,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ringMatB = new THREE.MeshBasicMaterial({
        color: 0xc2e2ff,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring1 = new THREE.Mesh(g.cannonRing, ringMatA);
      ring1.rotation.y = Math.PI * 0.5;
      ring1.rotation.x = 0.45;
      ring1.position.x = 2;

      const ring2 = new THREE.Mesh(g.cannonRing, ringMatB);
      ring2.rotation.y = Math.PI * 0.5;
      ring2.rotation.x = -0.45;
      ring2.scale.setScalar(0.78);
      ring2.position.x = -3;

      const tailMat = new THREE.MeshBasicMaterial({
        color: 0x4f94ff,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const tail = new THREE.Mesh(g.cannonTail, tailMat);
      tail.rotation.z = Math.PI * 0.5;
      tail.position.x = -14;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0x6eb2ff,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.x = 3;
      halo.scale.set(34, 24, 1);

      grp.add(tail, body, nose, core, ring1, ring2, halo);
      grp.userData = { ring1, ring2, tail, halo };
      grp.visible = false;
      this.scene.add(grp);
      this.cannonPool.push(grp);
    }
    return this.cannonPool[idx];
  }

  getRocketMesh(idx) {
    while (this.rocketPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xded9ca, roughness: 0.32, metalness: 0.62 });
      const bandMat = new THREE.MeshStandardMaterial({ color: 0xd43b2c, roughness: 0.38, metalness: 0.35 });
      const tipMat = new THREE.MeshStandardMaterial({ color: 0xc93b2e, roughness: 0.34, metalness: 0.45 });
      const finMat = new THREE.MeshStandardMaterial({ color: 0x4a5058, roughness: 0.42, metalness: 0.68 });
      const seekerMat = new THREE.MeshBasicMaterial({ color: 0xffd066 });
      const flameOuterMat = new THREE.MeshBasicMaterial({
        color: 0xff7b26,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameInnerMat = new THREE.MeshBasicMaterial({
        color: 0xfff8dc,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const spinBody = new THREE.Group();
      const body = new THREE.Mesh(g.rocketBody, bodyMat);
      body.rotation.z = Math.PI * 0.5;
      const band = new THREE.Mesh(g.rocketBand, bandMat);
      band.rotation.z = Math.PI * 0.5;
      band.position.x = 4.2;
      const tip = new THREE.Mesh(g.rocketNose, tipMat);
      tip.rotation.z = -Math.PI * 0.5;
      tip.position.x = 13.0;
      const seeker = new THREE.Mesh(g.rocketSeeker, seekerMat);
      seeker.position.x = 17.4;
      const nozzle = new THREE.Mesh(g.rocketNozzle, finMat);
      nozzle.rotation.z = Math.PI * 0.5;
      nozzle.position.x = -9.6;

      const finV = new THREE.Mesh(g.rocketFin, finMat);
      finV.position.x = -6.8;
      const finH = new THREE.Mesh(g.rocketFin, finMat);
      finH.rotation.x = Math.PI * 0.5;
      finH.position.x = -6.8;
      spinBody.add(body, band, tip, seeker, nozzle, finV, finH);

      const flameOuter = new THREE.Mesh(g.rocketFlameOuter, flameOuterMat);
      flameOuter.rotation.z = Math.PI * 0.5;
      flameOuter.position.x = -19.5;
      const flameInner = new THREE.Mesh(g.rocketFlameInner, flameInnerMat);
      flameInner.rotation.z = Math.PI * 0.5;
      flameInner.position.x = -16.5;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff9a38,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.x = -13.5;
      halo.scale.set(24, 20, 1);

      grp.add(spinBody, flameOuter, flameInner, halo);
      grp.userData = {
        spinBody,
        bodyMat,
        bandMat,
        tipMat,
        finMat,
        seeker,
        seekerMat,
        flameOuter,
        flameInner,
        flameOuterMat,
        halo,
        haloMat,
      };
      grp.visible = false;
      this.scene.add(grp);
      this.rocketPool.push(grp);
    }
    return this.rocketPool[idx];
  }

  getBombMesh(idx) {
    while (this.bombPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x2a2f36,
        emissive: 0x1a0b06,
        emissiveIntensity: 0.45,
        roughness: 0.36,
        metalness: 0.72,
      });
      const finMat = new THREE.MeshStandardMaterial({
        color: 0x454d58,
        roughness: 0.42,
        metalness: 0.65,
      });
      const bandMat = new THREE.MeshBasicMaterial({ color: 0xff5a24 });

      const spinBody = new THREE.Group();
      const body = new THREE.Mesh(g.bombBody, bodyMat);
      body.scale.set(1.55, 0.92, 0.92);
      body.position.x = 2.2;

      const band = new THREE.Mesh(g.bombBand, bandMat);
      band.rotation.y = Math.PI * 0.5;
      band.position.x = 4.0;

      const shroud = new THREE.Mesh(g.bombShroud, finMat);
      shroud.rotation.z = Math.PI * 0.5;
      shroud.position.x = -6.4;

      const finV = new THREE.Mesh(g.bombFin, finMat);
      finV.position.x = -8.6;
      const finH = new THREE.Mesh(g.bombFin, finMat);
      finH.rotation.x = Math.PI * 0.5;
      finH.position.x = -8.6;

      spinBody.add(body, band, shroud, finV, finH);

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff6229,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.x = 2.0;
      halo.scale.set(22, 22, 1);

      grp.add(spinBody, halo);
      grp.userData = { spinBody, bandMat, halo, haloMat };
      grp.visible = false;
      this.scene.add(grp);
      this.bombPool.push(grp);
    }
    return this.bombPool[idx];
  }

  getEnemyOrbMesh(idx) {
    while (this.enemyOrbPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const rimMat = new THREE.MeshBasicMaterial({
        color: 0x2a080d,
        transparent: true,
        opacity: 0.85,
      });
      const rim = new THREE.Mesh(g.orbRim, rimMat);
      rim.position.z = -1.5;

      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xff4038,
        transparent: true,
        opacity: 0.94,
      });
      const outer = new THREE.Mesh(g.orbOuter, outerMat);

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff6d4 });
      const core = new THREE.Mesh(g.orbCore, coreMat);
      core.position.z = 1.5;

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffa638,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spinRing = new THREE.Mesh(g.orbRing, ringMat);

      const tailMat = new THREE.MeshBasicMaterial({
        color: 0xff4d3b,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const tail = new THREE.Mesh(g.orbTail, tailMat);
      tail.rotation.z = Math.PI * 0.5;
      tail.position.x = -10.5;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff5238,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(22, 22, 1);

      grp.add(rim, tail, outer, core, spinRing, halo);
      grp.userData = { rim, rimMat, outer, outerMat, core, spinRing, ringMat, tail, tailMat, halo, haloMat };
      grp.visible = false;
      this.scene.add(grp);
      this.enemyOrbPool.push(grp);
    }
    return this.enemyOrbPool[idx];
  }

  getEnemyLaserMesh(idx) {
    while (this.enemyLaserPool.length <= idx) {
      const g = this.projectileGeos;
      const grp = new THREE.Group();

      const edgeMat = new THREE.MeshBasicMaterial({
        color: 0x3b071a,
        transparent: true,
        opacity: 0.85,
      });
      const edge = new THREE.Mesh(g.laserEdge, edgeMat);
      edge.position.z = -1.2;

      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xff2868,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const outer = new THREE.Mesh(g.laserOuter, outerMat);
      outer.rotation.z = Math.PI * 0.5;

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffe4ef });
      const core = new THREE.Mesh(g.laserCore, coreMat);
      core.rotation.z = Math.PI * 0.5;
      core.position.z = 1.0;

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowSpriteTex,
        color: 0xff2d6f,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(30, 11, 1);

      grp.add(edge, outer, core, halo);
      grp.userData = { halo };
      grp.visible = false;
      this.scene.add(grp);
      this.enemyLaserPool.push(grp);
    }
    return this.enemyLaserPool[idx];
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
    this.hemiLight.color.copy(rgbColor(stage.skyMid)).lerp(new THREE.Color(0xffffff), 0.44);
    this.hemiLight.groundColor.set(stage.groundMain);
    this.beamMat.opacity = Math.max(0.18, (stage.searchlightAlpha || 0.14) * 1.45);

    // Stage-tuned high-contrast 2.5D lighting so even night & winter stages stay crisp, vivid, and glossy
    if (stage.id === 2) {
      this.sunLight.color.setHex(0xffe8c2);
      this.sunLight.intensity = 2.48;
      this.rimLight.color.setHex(0x88ccff);
      this.rimLight.intensity = 1.78;
      this.skyFillLight.intensity = 0.92;
    } else if (stage.id === 3) {
      this.sunLight.color.setHex(0xfff1cc);
      this.sunLight.intensity = 2.82;
      this.rimLight.color.setHex(0xffe0a3);
      this.rimLight.intensity = 1.48;
      this.skyFillLight.intensity = 0.86;
    } else if (stage.id === 4) {
      this.sunLight.color.setHex(0xf2f8ff);
      this.sunLight.intensity = 2.75;
      this.rimLight.color.setHex(0x9ee0ff);
      this.rimLight.intensity = 1.68;
      this.skyFillLight.intensity = 0.94;
    } else if (stage.id === 5) {
      this.sunLight.color.setHex(0xffdfc0);
      this.sunLight.intensity = 2.68;
      this.rimLight.color.setHex(0xff9b6a);
      this.rimLight.intensity = 1.66;
      this.skyFillLight.intensity = 0.88;
    } else {
      this.sunLight.color.setHex(0xfff5e0);
      this.sunLight.intensity = 2.68;
      this.rimLight.color.setHex(0x9ed4ff);
      this.rimLight.intensity = 1.58;
      this.skyFillLight.intensity = 0.84;
    }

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
      muzzleFlash = null,
      takeoff = null,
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

    // Sync Departure WWII Airfield (Hangar 01, Control Tower, Radar, Beacon, Windsock & Threshold "09")
    if (this.departureAirfieldGroup) {
      const afX = takeoff ? takeoff.airfieldX : -2000;
      const showAf = afX > -1400;
      this.departureAirfieldGroup.visible = showAf;
      if (showAf) {
        const aud = this.departureAirfieldGroup.userData;
        this.departureAirfieldGroup.position.set(toX(afX), toY(PLAY_H), 0);
        aud.radarGroup.rotation.y = elapsed * 2.4;
        const bOn = Math.sin(elapsed * 6.5) > -0.1;
        aud.beaconMat.color.setHex(bOn ? 0xff4c3d : 0x5c1814);
        aud.beaconGlowMat.opacity = bOn ? 0.88 : 0.12;
        aud.sockCloth.rotation.z = -0.14 + Math.sin(elapsed * 8.5) * 0.12;
        aud.sockCloth.rotation.y = Math.cos(elapsed * 5.2) * 0.15;
      }
    }

    // Retractable Spitfire Landing Gear synced to takeoff.gearDeploy
    if (this.playerLandingGear) {
      const gd = takeoff ? takeoff.gearDeploy : 0;
      const showGear = gd > 0.02 && !planeDestroyed && !isDying;
      this.playerLandingGear.visible = showGear;
      if (showGear) {
        const gud = this.playerLandingGear.userData;
        const fold = 1 - gd;
        for (const item of gud.mainGearLegs) {
          item.legGrp.rotation.x = item.side * fold * 1.45;
          item.legGrp.scale.setScalar(0.35 + gd * 0.65);
        }
        gud.tailLeg.scale.y = gd;
        gud.tailTire.scale.setScalar(gd);
      }
    }

    // Player Warbird (with hero tracking key light, lively exhaust flames, wingtip trails & holographic shield)
    const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 18) % 2 === 0;
    this.playerRoot.visible = !planeDestroyed && !blinkHide;
    const px3d = toX(plane.x);
    const py3d = toY(plane.y);
    this.playerRoot.position.set(px3d, py3d, 0);
    this.playerBodyGroup.rotation.z = -plane.rotation;

    if (this.playerKeyLight) {
      this.playerKeyLight.position.set(px3d + 36, py3d + 54, 128);
      this.playerKeyLight.intensity = planeDestroyed ? 0 : 2.35;
    }

    const bankRoll = isDying
      ? plane.crashRoll || 0
      : Math.max(-0.58, Math.min(0.58, (plane.vy || 0) * 0.0015));
    this.playerBodyGroup.rotation.x = 0.28 + bankRoll;
    this.playerPropGroup.rotation.x = plane.propPhase * 1.65;

    // Lively Merlin V12 exhaust manifold flames (flicker & surge dynamically during climbs/maneuvers)
    const maneuverLoad = Math.min(1, Math.abs(plane.vy || 0) / 260);
    if (this.playerExhaustFlames) {
      for (let e = 0; e < this.playerExhaustFlames.length; e++) {
        const ef = this.playerExhaustFlames[e];
        const flick = 0.78 + Math.sin(elapsed * 58 + e * 2.4) * 0.26 + maneuverLoad * 0.32;
        ef.flameMesh.visible = !isDying && !planeDestroyed;
        ef.flameCore.visible = !isDying && !planeDestroyed;
        ef.exhHalo.visible = !isDying && !planeDestroyed;
        ef.flameMesh.scale.set(0.95, flick * 1.15, 0.95);
        ef.flameCore.scale.set(0.55, flick * 0.75, 0.55);
        ef.flameMat.opacity = 0.68 + maneuverLoad * 0.25;
        ef.exhHaloMat.opacity = 0.38 + Math.sin(elapsed * 42 + e) * 0.14 + maneuverLoad * 0.22;
        ef.exhHalo.scale.set(12 * flick, 7.5 * flick, 1);
      }
    }

    // Wingtip vapor trails & pulsing navigation light halos
    if (this.playerWingTrails) {
      for (let w = 0; w < this.playerWingTrails.length; w++) {
        const wt = this.playerWingTrails[w];
        const activeTrail = !isDying && !planeDestroyed && snapshot.fxEnabled !== false;
        wt.trailMesh.visible = activeTrail;
        if (activeTrail) {
          const streak = 0.75 + maneuverLoad * 0.95 + Math.sin(elapsed * 22 + w) * 0.12;
          wt.trailMesh.scale.set(1, streak, 1);
          wt.trailMat.opacity = 0.14 + maneuverLoad * 0.28;
        }
        const navPulse = 0.65 + Math.sin(elapsed * 8 + w * 2.2) * 0.25;
        wt.navGlowMat.opacity = navPulse;
        wt.navGlow.scale.setScalar(10 + navPulse * 3);
      }
    }

    this.playerCrashFireGroup.visible = Boolean(isDying && !planeDestroyed);
    if (this.playerCrashFireGroup.visible) {
      const fPulse = 0.85 + Math.sin(elapsed * 36) * 0.28;
      this.playerCrashFireGroup.scale.setScalar(fPulse);
      this.playerCrashFireGroup.rotation.z = elapsed * 8;
    }

    this.playerShieldMesh.visible = Boolean(hasShield);
    if (hasShield) {
      const sp = 1 + Math.sin(elapsed * 6) * 0.03;
      this.playerShieldMesh.scale.set(1.18 * sp, 0.85 * sp, sp);
      this.playerShieldMesh.rotation.y = elapsed * 1.4;
      if (this.playerShieldMesh.userData.shieldRingA) {
        this.playerShieldMesh.userData.shieldRingA.rotation.z = elapsed * 2.6;
        this.playerShieldMesh.userData.shieldRingB.rotation.y = -elapsed * 2.1;
      }
    }

    // 3D Weapon Muzzle Flash synced to aircraft wing cannons / launcher
    if (this.muzzleFlashes) {
      const mf = muzzleFlash;
      const activeMf = Boolean(mf && mf.timer > 0 && !planeDestroyed && !isDying);
      const mfRatio = activeMf ? Math.max(0, Math.min(1, mf.timer / (mf.maxTimer || 0.08))) : 0;
      const style = mf ? mf.style : "standard";
      const mfColor =
        style === "cannon"
          ? 0x66b0ff
          : style === "rapid"
          ? 0x45f7dc
          : style === "spread"
          ? 0xff7b36
          : style === "rocket"
          ? 0xff8d2e
          : 0xffd562;
      const baseScale = style === "cannon" ? 1.45 : style === "rocket" ? 1.7 : style === "spread" ? 1.25 : style === "rapid" ? 0.95 : 1.1;
      const showLeft = activeMf && (style === "cannon" || style === "spread" || style === "standard" || (style === "rapid" && mf.side < 0));
      const showRight = activeMf && (style === "cannon" || style === "spread" || style === "standard" || (style === "rapid" && mf.side >= 0));
      const showCenter = activeMf && (style === "rocket" || style === "spread");

      const applyMf = (grp, visible, phaseOff) => {
        grp.visible = visible;
        if (!visible) return;
        const sc = baseScale * (0.55 + mfRatio * 0.75);
        grp.scale.set(sc * (0.9 + Math.sin(elapsed * 90 + phaseOff) * 0.18), sc, sc);
        grp.rotation.x = elapsed * 35 + phaseOff;
        grp.userData.flareMat.color.setHex(mfColor);
        grp.userData.haloMat.color.setHex(mfColor);
        grp.userData.flareMat.opacity = mfRatio * 0.95;
        grp.userData.coreMat.opacity = mfRatio;
        grp.userData.haloMat.opacity = mfRatio * 0.9;
      };
      applyMf(this.muzzleFlashes.left, showLeft, 0);
      applyMf(this.muzzleFlashes.right, showRight, 1.7);
      applyMf(this.muzzleFlashes.center, showCenter, 3.1);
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
          const pud = pe.userData;
          pe.visible = true;
          pe.position.set(cx, toY(obs.enemy.y), 0);
          pe.rotation.x = 0.24 + Math.sin(elapsed * 4 + obs.enemy.phase) * 0.16;
          pud.prop.rotation.x = elapsed * 28 + obs.enemy.phase;
          const flash = obs.enemy.hitFlash > 0;
          if (pud.isZero) {
            pud.bodyMat.emissive.setHex(flash ? 0xffffff : pud.baseFuseEmissive);
            pud.bodyMat.emissiveIntensity = flash ? 0.95 : 0.32;
            pud.botMat.color.setHex(flash ? 0xffffff : pud.baseBotHex);
            pud.botMat.emissive.setHex(flash ? 0xffffff : pud.baseWingEmissive);
            pud.botMat.emissiveIntensity = flash ? 0.95 : 0.3;
            pud.cowlMat.emissive.setHex(flash ? 0xffffff : 0x090c10);
            pud.cowlMat.emissiveIntensity = flash ? 0.85 : 0.2;
            pud.exhaustGlowMat.opacity = 0.32 + Math.sin(elapsed * 32 + obs.enemy.phase) * 0.14;
          } else {
            pud.bodyMat.color.setHex(flash ? 0xffffff : pud.baseTopHex);
          }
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
    if (this.bossStage1Group) this.bossStage1Group.visible = false;
    if (this.bossVariants) {
      for (const k of Object.keys(this.bossVariants)) this.bossVariants[k].visible = false;
    }

    const counters = { scout: 0, interceptor: 0, stuka: 0, heavy_gunship: 0 };
    if (activeMode === "dogfight") {
      for (const en of enemies) {
        if (en.kind === "bomber") {
          const variantBg = stage && stage.id >= 2 && this.bossVariants ? this.bossVariants[stage.id] : null;
          if (variantBg) {
            const vud = variantBg.userData;
            variantBg.visible = true;
            variantBg.position.set(toX(en.x), toY(en.y), 0);
            vud.airframe.rotation.x = 0.64 + Math.sin(elapsed * 1.35) * 0.055;
            vud.airframe.rotation.z = Math.sin(elapsed * 1.6) * 0.025;
            vud.dorsalTurret.rotation.y = Math.sin(elapsed * 1.9) * 0.42;

            for (let p = 0; p < vud.props.length; p++) {
              vud.props[p].rotation.x = elapsed * 28 + p * 1.4;
              vud.engineGlows[p].opacity = 0.34 + Math.sin(elapsed * 30 + p * 1.7) * 0.14;
            }

            const hullFlash = en.hitFlash > 0;
            vud.fuseMat.emissive.setHex(hullFlash ? 0xffffff : vud.baseEmissiveHex);
            vud.fuseMat.emissiveIntensity = hullFlash ? 0.92 : 0.28;
            vud.wingMat.emissive.setHex(hullFlash ? 0xffffff : vud.baseEmissiveHex);
            vud.wingMat.emissiveIntensity = hullFlash ? 0.92 : 0.26;
            vud.hullAccentMat.emissive.setHex(hullFlash ? 0xffffff : vud.baseEmissiveHex);
            vud.hullAccentMat.emissiveIntensity = hullFlash ? 0.92 : 0.24;

            const cud = vud.coreRing.userData;
            vud.coreRing.visible = true;
            if (!en.coreExposed) {
              const pulse = 0.96 + Math.sin(elapsed * 4.5) * 0.06;
              vud.coreRing.scale.setScalar(pulse);
              vud.coreRing.rotation.z = elapsed * 0.8;
              cud.coreRingMat.color.setHex(0x5cc4ff);
              cud.coreRingMat.opacity = 0.86;
              cud.coreGlowMat.color.setHex(0x5cc4ff);
              cud.coreGlowMat.opacity = 0.38;
            } else {
              const pulse = 1.05 + Math.sin(elapsed * 11) * 0.14;
              vud.coreRing.scale.setScalar(pulse);
              vud.coreRing.rotation.z = -elapsed * 2.6;
              cud.coreRingMat.color.setHex(Math.sin(elapsed * 16) > 0 ? 0xff4b3a : 0xffd65c);
              cud.coreRingMat.opacity = 0.96;
              cud.coreGlowMat.color.setHex(0xff5a36);
              cud.coreGlowMat.opacity = 0.62;
            }

            const wps = en.weakPoints || [];
            const syncPod = (podIdx, wp) => {
              const pod = vud.wpPods[podIdx];
              if (!pod || !wp) return;
              const pud = pod.userData;
              if (wp.destroyed) {
                pud.podMat.color.setHex(0x282422);
                pud.podMat.emissive.setHex(0x4a1608);
                pud.podMat.emissiveIntensity = 0.55;
                pud.burnMat.opacity = 0.65 + Math.sin(elapsed * 24 + podIdx) * 0.25;
                pud.burnSprite.scale.setScalar(30 + Math.sin(elapsed * 20 + podIdx) * 7);
              } else {
                const wf = wp.hitFlash > 0;
                pud.podMat.color.setHex(pud.basePodHex);
                pud.podMat.emissive.setHex(wf ? 0xffffff : vud.baseEmissiveHex);
                pud.podMat.emissiveIntensity = wf ? 0.95 : 0.24;
                pud.burnMat.opacity = 0;
              }
            };
            syncPod(0, wps[0]);
            syncPod(1, wps[2]);

            if (wps[1]) {
              const cf = wps[1].hitFlash > 0;
              vud.turretArmorMat.color.setHex(wps[1].destroyed ? 0x262320 : vud.baseTurretHex);
              vud.turretArmorMat.emissive.setHex(cf ? 0xffffff : wps[1].destroyed ? 0x521808 : vud.baseEmissiveHex);
              vud.turretArmorMat.emissiveIntensity = cf ? 0.95 : wps[1].destroyed ? 0.5 : 0.25;
            }

            for (let w = 0; w < vud.reticles.length; w++) {
              const ret = vud.reticles[w];
              const wp = wps[w];
              if (wp && !wp.destroyed) {
                ret.visible = true;
                ret.position.set(wp.offsetX, -wp.offsetY, 56);
                const rScale = (w === 1 ? 0.85 : 1.04) + Math.sin(elapsed * 6.5 + w * 1.4) * 0.08;
                ret.scale.setScalar(rScale);
                ret.rotation.z = Math.sin(elapsed * 2.2 + w) * 0.14;
                ret.userData.rMat.color.setHex(wp.hitFlash > 0 ? 0xffffff : 0xff4b42);
              } else {
                ret.visible = false;
              }
            }
            continue;
          }

          if (stage && stage.id === 1 && this.bossStage1Group) {
            const bg = this.bossStage1Group;
            const bud = bg.userData;
            bg.visible = true;
            bg.position.set(toX(en.x), toY(en.y), 0);

            // Heroic 2.5D isometric-style bank angle revealing wings, 4 engines, giant pods & triple tail!
            bud.airframe.rotation.x = 0.66 + Math.sin(elapsed * 1.35) * 0.055;
            bud.airframe.rotation.z = Math.sin(elapsed * 1.6) * 0.025;
            bud.dorsalTurret.rotation.y = Math.sin(elapsed * 1.9) * 0.42;

            // 4-engine spinning propellers + subtle warm exhaust glow pulse
            for (let p = 0; p < this.bossS1Props.length; p++) {
              this.bossS1Props[p].rotation.x = elapsed * 28 + p * 1.3;
              this.bossS1EngineGlows[p].opacity = 0.3 + Math.sin(elapsed * 30 + p * 1.7) * 0.14;
            }

            // Hull hit-flash response
            const hullFlash = en.hitFlash > 0;
            bud.fuseMat.emissive.setHex(hullFlash ? 0xffffff : 0x1a2012);
            bud.fuseMat.emissiveIntensity = hullFlash ? 0.92 : 0.28;
            bud.wingMat.emissive.setHex(hullFlash ? 0xffffff : 0x181f12);
            bud.wingMat.emissiveIntensity = hullFlash ? 0.92 : 0.26;
            bud.oliveMat.emissive.setHex(hullFlash ? 0xffffff : 0x161d10);
            bud.oliveMat.emissiveIntensity = hullFlash ? 0.92 : 0.24;
            bud.yellowMat.emissive.setHex(hullFlash ? 0xffffff : 0x6b4b06);
            bud.yellowMat.emissiveIntensity = hullFlash ? 0.92 : 0.35;

            // Blue armored core ring -> transitions to urgent red-gold exposed core target once unlocked!
            const cud = this.bossS1CoreRing.userData;
            this.bossS1CoreRing.visible = true;
            if (!en.coreExposed) {
              const pulse = 0.96 + Math.sin(elapsed * 4.5) * 0.06;
              this.bossS1CoreRing.scale.setScalar(pulse);
              this.bossS1CoreRing.rotation.z = elapsed * 0.8;
              cud.coreRingMat.color.setHex(0x5cc4ff);
              cud.coreRingMat.opacity = 0.86;
              cud.coreGlowMat.color.setHex(0x5cc4ff);
              cud.coreGlowMat.opacity = 0.38;
            } else {
              const pulse = 1.05 + Math.sin(elapsed * 11) * 0.14;
              this.bossS1CoreRing.scale.setScalar(pulse);
              this.bossS1CoreRing.rotation.z = -elapsed * 2.6;
              cud.coreRingMat.color.setHex(Math.sin(elapsed * 16) > 0 ? 0xff4b3a : 0xffd65c);
              cud.coreRingMat.opacity = 0.96;
              cud.coreGlowMat.color.setHex(0xff5a36);
              cud.coreGlowMat.opacity = 0.62;
            }

            // Sync 3 Weak Points: wp[0] = Upper Giant Pod, wp[1] = Center Dorsal/Nose Turret, wp[2] = Lower Giant Pod
            const wps = en.weakPoints || [];
            const syncGiantPod = (podIdx, wp) => {
              const pod = this.bossS1GiantPods[podIdx];
              if (!pod || !wp) return;
              const pud = pod.userData;
              if (wp.destroyed) {
                pud.podMat.color.setHex(0x2d2926);
                pud.podMat.emissive.setHex(0x4a1608);
                pud.podMat.emissiveIntensity = 0.55;
                pud.redBand.visible = false;
                pud.burnMat.opacity = 0.65 + Math.sin(elapsed * 24 + podIdx) * 0.25;
                pud.burnSprite.scale.setScalar(30 + Math.sin(elapsed * 20 + podIdx) * 7);
              } else {
                const wf = wp.hitFlash > 0;
                pud.podMat.color.setHex(wf ? 0xffffff : 0xffffff);
                pud.podMat.emissive.setHex(wf ? 0xffffff : 0x1e1814);
                pud.podMat.emissiveIntensity = wf ? 0.95 : 0.28;
                pud.redBand.visible = true;
                pud.burnMat.opacity = 0;
              }
            };
            syncGiantPod(0, wps[0]);
            syncGiantPod(1, wps[2]);

            // Center Turret flash/destroyed feedback
            if (wps[1]) {
              const cf = wps[1].hitFlash > 0;
              bud.turretArmorMat.color.setHex(wps[1].destroyed ? 0x262320 : 0x646b60);
              bud.turretArmorMat.emissive.setHex(cf ? 0xffffff : wps[1].destroyed ? 0x521808 : 0x181c16);
              bud.turretArmorMat.emissiveIntensity = cf ? 0.95 : wps[1].destroyed ? 0.5 : 0.24;
            }

            // Red Tactical Crosshair Target Reticles over each surviving weak point
            for (let w = 0; w < this.bossS1Reticles.length; w++) {
              const ret = this.bossS1Reticles[w];
              const wp = wps[w];
              if (wp && !wp.destroyed) {
                ret.visible = true;
                ret.position.set(wp.offsetX, -wp.offsetY, 56);
                const rScale = (w === 1 ? 0.85 : 1.04) + Math.sin(elapsed * 6.5 + w * 1.4) * 0.08;
                ret.scale.setScalar(rScale);
                ret.rotation.z = Math.sin(elapsed * 2.2 + w) * 0.14;
                ret.userData.rMat.color.setHex(wp.hitFlash > 0 ? 0xffffff : 0xff4b42);
              } else {
                ret.visible = false;
              }
            }
            continue;
          }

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
          const eud = em.userData;
          em.visible = true;
          em.position.set(toX(en.x), toY(en.y), 0);
          em.rotation.x = (eud.isZero || eud.isCustomFighter ? 0.28 : 0.24) + Math.sin(elapsed * 3.5 + (en.phase || 0)) * 0.18;
          em.rotation.z = Math.max(-0.35, Math.min(0.35, -(en.vy || 0) * 0.0018));
          if (eud.props) {
            for (let p = 0; p < eud.props.length; p++) {
              eud.props[p].rotation.x = elapsed * 32 + (en.phase || 0) + p * 1.5;
            }
          } else {
            eud.prop.rotation.x = elapsed * 32 + (en.phase || 0);
          }
          const flash = en.hitFlash > 0;
          if (eud.isZero || eud.isCustomFighter) {
            eud.bodyMat.emissive.setHex(flash ? 0xffffff : eud.baseFuseEmissive);
            eud.bodyMat.emissiveIntensity = flash ? 0.95 : eud.isZero ? 0.32 : 0.24;
            eud.botMat.color.setHex(flash ? 0xffffff : eud.baseBotHex);
            eud.botMat.emissive.setHex(flash ? 0xffffff : eud.baseWingEmissive);
            eud.botMat.emissiveIntensity = flash ? 0.95 : eud.isZero ? 0.3 : 0.24;
            eud.cowlMat.emissive.setHex(flash ? 0xffffff : eud.baseCowlEmissive !== undefined ? eud.baseCowlEmissive : 0x090c10);
            eud.cowlMat.emissiveIntensity = flash ? 0.85 : eud.isZero ? 0.2 : 0.32;
            if (eud.extraMats) {
              for (let m = 0; m < eud.extraMats.length; m++) {
                eud.extraMats[m].emissive.setHex(flash ? 0xffffff : eud.baseExtraEmissives[m]);
                eud.extraMats[m].emissiveIntensity = flash ? 0.9 : 0.22;
              }
            }
            eud.exhaustGlowMat.opacity = 0.34 + Math.sin(elapsed * 36 + (en.phase || 0)) * 0.16;
            eud.exhaustGlow.scale.setScalar(8.5 + Math.sin(elapsed * 28 + (en.phase || 0)) * 1.5);
          } else {
            eud.bodyMat.color.setHex(flash ? 0xffffff : eud.baseTopHex);
            eud.bodyMat.emissive.setHex(flash ? 0xffffff : eud.baseTopHex);
            eud.botMat.color.setHex(flash ? 0xeeeeee : eud.baseBotHex);
            eud.botMat.emissive.setHex(flash ? 0xcccccc : eud.baseBotHex);
          }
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
        const cud = cm.userData;
        cm.visible = true;
        cm.position.set(toX(item.x), toY(item.y), 2);
        cud.coinBody.rotation.y = elapsed * 2.8 + item.phase;
        cud.coinBody.rotation.x = 0.16 + Math.sin(elapsed * 2.2 + item.phase) * 0.08;
        const shimmer = 50 + Math.sin(elapsed * 6.5 + item.phase) * 8;
        cud.aura.scale.set(shimmer, shimmer, 1);
        for (let s = 0; s < cud.sparkles.length; s++) {
          const sp = cud.sparkles[s];
          const a = elapsed * (1.8 + s * 0.45) + sp.angleOffset + item.phase;
          sp.sprite.position.set(Math.cos(a) * sp.radius, Math.sin(a) * (sp.radius * 0.82), 14);
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 5.2 + s * 2.1 + item.phase));
          sp.sprite.scale.set(8 + tw * 7, 8 + tw * 7, 1);
          sp.mat.opacity = 0.35 + tw * 0.65;
        }
      } else {
        const cr = this.getCrateMesh(crateIdx++);
        const ud = cr.userData;
        cr.visible = true;
        cr.position.set(toX(item.x), toY(item.y), 2);

        if (ud.lastType !== item.type) {
          ud.lastType = item.type;
          const pal = CRYSTAL_PALETTES[item.type] || CRYSTAL_PALETTES.medal;
          ud.coreMat.color.setHex(pal.base);
          ud.coreMat.emissive.setHex(pal.emissive);
          ud.innerMat.color.setHex(pal.inner);
          ud.edgeMat.color.setHex(pal.inner);
          ud.ringMat1.color.setHex(pal.ring);
          ud.ringGlowMat1.color.setHex(pal.halo);
          ud.ringMat2.color.setHex(pal.ring);
          ud.ringGlowMat2.color.setHex(pal.halo);
          ud.ringGrp2.visible = Boolean(pal.doubleRing);
          ud.haloMat.color.setHex(pal.halo);
          ud.emblemMat.map = this.collectibleEmblems[item.type] || this.collectibleEmblems.medal;
          ud.emblemMat.needsUpdate = true;
          for (const sp of ud.sparkles) {
            sp.mat.color.setHex(pal.sparkle);
          }
        }

        // Elegant 2.5D faceted crystal shimmer + orbital energy sweep + twinkling sparkles
        ud.crystal.rotation.y = elapsed * 1.9 + item.phase;
        ud.crystal.rotation.z = Math.sin(elapsed * 2.4 + item.phase) * 0.08;
        ud.ringGrp1.rotation.z = 0.36 + Math.sin(elapsed * 2.1 + item.phase) * 0.16;
        ud.ringGrp1.rotation.y = -0.34 + elapsed * 1.4;
        if (ud.ringGrp2.visible) {
          ud.ringGrp2.rotation.z = -0.44 - Math.sin(elapsed * 2.1 + item.phase) * 0.16;
          ud.ringGrp2.rotation.y = 0.38 - elapsed * 1.65;
        }
        const pulse = 1.0 + Math.sin(elapsed * 5.2 + item.phase) * 0.07;
        ud.halo.scale.set(56 * pulse, 56 * pulse, 1);
        ud.emblem.scale.set(25.5 * (0.97 + Math.sin(elapsed * 4.5 + item.phase) * 0.05), 25.5 * (0.97 + Math.sin(elapsed * 4.5 + item.phase) * 0.05), 1);

        for (let s = 0; s < ud.sparkles.length; s++) {
          const sp = ud.sparkles[s];
          const a = elapsed * (1.7 + s * 0.5) + sp.angleOffset + item.phase;
          sp.sprite.position.set(Math.cos(a) * sp.radius, Math.sin(a) * (sp.radius * 0.88), 16);
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 5.8 + s * 2.3 + item.phase));
          sp.sprite.scale.set(7.5 + tw * 7.5, 7.5 + tw * 7.5, 1);
          sp.mat.opacity = 0.3 + tw * 0.7;
        }
      }
    }

    // 2.5D Stylized Bullets, Cannons, Spread Darts, Rockets, Aerial Bombs & Enemy Projectiles
    let bulletIdx = 0;
    let spreadIdx = 0;
    let cannonIdx = 0;
    let rocketIdx = 0;
    let bombIdx = 0;
    let enemyOrbIdx = 0;
    let enemyLaserIdx = 0;

    for (const b of this.bulletPool) b.visible = false;
    for (const s of this.spreadPool) s.visible = false;
    for (const c of this.cannonPool) c.visible = false;
    for (const r of this.rocketPool) r.visible = false;
    for (const bm of this.bombPool) bm.visible = false;
    for (const eo of this.enemyOrbPool) eo.visible = false;
    for (const el of this.enemyLaserPool) el.visible = false;

    for (let i = 0; i < playerBullets.length; i++) {
      const b = playerBullets[i];
      const ang = Math.atan2(-(b.vy || 0), b.vx || 1);
      if (b.isRocket) {
        // Player rockets render with high-craft 2D missile model, Mach-diamond booster & curved smoke ribbon on overlay canvas
        continue;
      } else if (b.style === "cannon") {
        const cm = this.getCannonMesh(cannonIdx++);
        const ud = cm.userData;
        cm.visible = true;
        cm.position.set(toX(b.x), toY(b.y), 2);
        cm.rotation.z = ang;
        ud.ring1.rotation.z = elapsed * 12 + i;
        ud.ring2.rotation.z = -elapsed * 15 + i * 1.3;
        const pulse = 0.92 + Math.sin(elapsed * 32 + i) * 0.14;
        ud.tail.scale.set(1, pulse * 1.15, 1);
        ud.halo.scale.set(34 * pulse, 24 * pulse, 1);
      } else if (b.style === "spread") {
        const sm = this.getSpreadMesh(spreadIdx++);
        const ud = sm.userData;
        sm.visible = true;
        sm.position.set(toX(b.x), toY(b.y), 2);
        sm.rotation.z = ang;
        ud.spinGroup.rotation.x = elapsed * 16 + i * 1.4;
        const flicker = 0.88 + Math.sin(elapsed * 48 + i * 2) * 0.2;
        ud.tail.scale.set(1, flicker, 1);
        ud.halo.scale.set(24 * flicker, 16 * flicker, 1);
      } else {
        const isRapid = b.style === "rapid";
        const bm = this.getBulletMesh(bulletIdx++);
        const ud = bm.userData;
        bm.visible = true;
        bm.position.set(toX(b.x), toY(b.y), 2);
        bm.rotation.z = ang;
        if (isRapid) {
          bm.scale.set(1.45, 0.72, 0.72);
          ud.shellMat.color.setHex(0x1f5a63);
          ud.shellMat.emissive.setHex(0x149c8e);
          ud.tailMat.color.setHex(0x47fae0);
          ud.haloMat.color.setHex(0x5ce6d0);
          ud.halo.scale.set(26, 10, 1);
        } else {
          bm.scale.set(1.08, 1.0, 1.0);
          ud.shellMat.color.setHex(0xd89b3c);
          ud.shellMat.emissive.setHex(0x6b3f0a);
          ud.tailMat.color.setHex(0xffd054);
          ud.haloMat.color.setHex(0xffb542);
          ud.halo.scale.set(22, 13, 1);
        }
        const flicker = 0.9 + Math.sin(elapsed * 42 + i * 1.9) * 0.16;
        ud.tail.scale.set(1, flicker, 1);
      }
    }

    if (activeMode === "dogfight") {
      for (let i = 0; i < enemyBullets.length; i++) {
        const eb = enemyBullets[i];
        const ang = Math.atan2(-(eb.vy || 0), eb.vx || -1);
        if (eb.kind === "missile") {
          const rm = this.getRocketMesh(rocketIdx++);
          const ud = rm.userData;
          rm.visible = true;
          rm.position.set(toX(eb.x), toY(eb.y), 2);
          rm.rotation.z = ang;
          rm.scale.setScalar(1.08);
          ud.spinBody.rotation.x = -elapsed * 9 + i;
          ud.bodyMat.color.setHex(0x8e2420);
          ud.bandMat.color.setHex(0xffc94d);
          ud.tipMat.color.setHex(0x2e2e34);
          ud.finMat.color.setHex(0x3a2626);
          ud.seeker.visible = true;
          const blink = Math.sin(elapsed * 26 + i * 2) > 0;
          ud.seekerMat.color.setHex(blink ? 0xfff0a8 : 0xff3b2f);
          ud.flameOuterMat.color.setHex(0xff4a24);
          ud.haloMat.color.setHex(0xff5226);
          const flicker = 0.85 + Math.sin(elapsed * 46 + i * 1.5) * 0.28;
          ud.flameOuter.scale.set(1, flicker * 1.15, 1);
          ud.flameInner.scale.set(1, flicker, 1);
          ud.halo.scale.set(24 * flicker, 20 * flicker, 1);
        } else if (eb.kind === "bomb") {
          const bm = this.getBombMesh(bombIdx++);
          const ud = bm.userData;
          bm.visible = true;
          bm.position.set(toX(eb.x), toY(eb.y), 2);
          bm.rotation.z = ang;
          ud.spinBody.rotation.x = elapsed * 4.5 + i;
          const warn = 0.5 + 0.5 * Math.sin(elapsed * 18 + i);
          ud.bandMat.color.setHex(warn > 0.5 ? 0xff6229 : 0xffc145);
          ud.haloMat.opacity = 0.35 + warn * 0.35;
          ud.halo.scale.setScalar(19 + warn * 6);
        } else if (eb.kind === "laser") {
          const lm = this.getEnemyLaserMesh(enemyLaserIdx++);
          lm.visible = true;
          lm.position.set(toX(eb.x), toY(eb.y), 2);
          lm.rotation.z = ang;
          const pulse = 0.9 + Math.sin(elapsed * 40 + i) * 0.16;
          lm.userData.halo.scale.set(30 * pulse, 11 * pulse, 1);
        } else {
          const isCannon = eb.kind === "cannon";
          const om = this.getEnemyOrbMesh(enemyOrbIdx++);
          const ud = om.userData;
          om.visible = true;
          om.position.set(toX(eb.x), toY(eb.y), 2);
          om.rotation.z = ang;
          if (isCannon) {
            om.scale.setScalar(1.24);
            ud.outerMat.color.setHex(0xff8429);
            ud.tailMat.color.setHex(0xff6b26);
            ud.haloMat.color.setHex(0xff8f38);
            ud.spinRing.visible = true;
            ud.spinRing.rotation.x = elapsed * 10 + i;
            ud.spinRing.rotation.y = elapsed * 7 + i * 1.5;
            ud.halo.scale.setScalar(26 + Math.sin(elapsed * 24 + i) * 4);
          } else {
            om.scale.setScalar(0.92);
            ud.outerMat.color.setHex(0xff3b3b);
            ud.tailMat.color.setHex(0xff4238);
            ud.haloMat.color.setHex(0xff4a3b);
            ud.spinRing.visible = false;
            ud.halo.scale.setScalar(19);
          }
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
      "#cfcfcf": true,
      "#d8d8d8": true,
      "#b8bcc2": true,
      "#b8b4aa": true,
      "#9c9992": true,
      "#c6c4be": true,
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
