import * as THREE from "three";
import { mergeStaticMeshesByMaterial } from "./meshBatcher3d.js";

// ============================================================================
// DB-42 WWII Military Airship (2.5D Stylized PBR + Clearcoat Varnish & Gloss)
// Shared textures, geometries, and materials across all background airships.
// Orientation: Nose faces -X (left), Tail faces +X (right), matching bg flight.
// ============================================================================

let _airshipKit = null;

function createHullTextures() {
  // 1024x512 equirectangular-like UV for LatheGeometry rotated around Z:
  // Lathe U wraps around circumference (0..1), V runs from tail (+X, v=0) to nose (-X, v=1)
  // Let's map cleanly: u = angle around X axis, v = 0 (tail +X) -> 1 (nose -X)
  const w = 1024;
  const h = 512;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  const btx = b.getContext("2d");

  // 1. Base Olive-Khaki Drab Envelope Gradient (richer contrast top-to-bottom)
  ctx.fillStyle = "#8a8d6a";
  ctx.fillRect(0, 0, w, h);
  btx.fillStyle = "#848484";
  btx.fillRect(0, 0, w, h);

  // Broad flowing 2-tone WWII Camouflage Patches (Slate-Grey-Green #56605e & Olive-Drab #8d906b)
  // Note: X axis on canvas = circumference U (0..1024), Y axis = length V (0 = nose top of canvas, 512 = tail bottom)
  // Three.js CanvasTexture flipY=true: canvas y=0 -> v=1 (nose -X), canvas y=512 -> v=0 (tail +X)
  const camoBlobs = [
    // Forward slate-grey camo band sweeping down across nose-left & belly
    [180, 128, 220, 74, 0.25],
    [680, 128, 220, 74, -0.25],
    [450, 92, 165, 58, 0.12],
    [940, 96, 170, 56, -0.15],
    // Mid-section sweeping slate-grey camo band
    [290, 260, 195, 68, -0.22],
    [790, 260, 195, 68, 0.22],
    [520, 240, 140, 54, 0.18],
    [30, 250, 140, 54, -0.18],
    // Rear dark-slate tapering patches near tail fins
    [220, 392, 230, 68, 0.15],
    [730, 392, 230, 68, -0.15],
    [480, 446, 260, 56, 0],
    [980, 446, 240, 56, 0],
  ];
  for (const [bx, by, rx, ry, rot] of camoBlobs) {
    for (const shift of [-w, 0, w]) {
      ctx.save();
      ctx.translate(bx + shift, by);
      ctx.rotate(rot);
      ctx.fillStyle = "#56605e";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Darker shaded underside gradient around belly circumference (u ≈ 0.75 is bottom, u ≈ 0.25 is top; verify below)
  // Subtle warm olive-sunlit mottling
  for (let i = 0; i < 40; i++) {
    const mx = (i * 173 + 41) % w;
    const my = 48 + ((i * 97) % 416);
    ctx.fillStyle = i % 2 === 0 ? "rgba(176, 180, 138, 0.13)" : "rgba(38, 44, 34, 0.14)";
    ctx.beginPath();
    ctx.ellipse(mx, my, 46, 22, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Riveted Structural Hull Plating Grid (Circumferential Rings & Longitudinal Gores)
  // Circumferential frame ribs (horizontal lines along canvas X, spaced along length Y)
  for (let y = 52; y < 480; y += 28) {
    ctx.fillStyle = "rgba(28, 32, 26, 0.56)";
    ctx.fillRect(0, y, w, 2.2);
    ctx.fillStyle = "rgba(218, 224, 196, 0.22)";
    ctx.fillRect(0, y + 2.2, w, 1.4);

    btx.fillStyle = "#484848";
    btx.fillRect(0, y, w, 2.4);
    btx.fillStyle = "#b8b8b8";
    btx.fillRect(0, y + 2.4, w, 1.8);

    // Fine rivet dots along every rib
    ctx.fillStyle = "rgba(32, 36, 30, 0.45)";
    for (let x = 8; x < w; x += 18) {
      ctx.fillRect(x, y - 3.5, 2, 2);
      ctx.fillRect(x, y + 4.5, 2, 2);
    }
  }

  // Longitudinal gore seams (vertical lines along canvas Y, spaced around circumference X)
  for (let x = 0; x < w; x += 42.666) {
    ctx.fillStyle = "rgba(26, 30, 24, 0.44)";
    ctx.fillRect(x, 0, 1.8, h);
    ctx.fillStyle = "rgba(215, 222, 192, 0.16)";
    ctx.fillRect(x + 1.8, 0, 1.2, h);
    btx.fillStyle = "#565656";
    btx.fillRect(x, 0, 2, h);
  }

  // 3. Gunmetal-Silver Nose Cone Cap (top of canvas, y = 0..56) with radiating ribs
  const noseGrad = ctx.createLinearGradient(0, 0, 0, 58);
  noseGrad.addColorStop(0, "#aeb8bc");
  noseGrad.addColorStop(0.55, "#7c8588");
  noseGrad.addColorStop(1, "#52595c");
  ctx.fillStyle = noseGrad;
  ctx.fillRect(0, 0, w, 54);
  ctx.fillStyle = "#2b3032";
  ctx.fillRect(0, 53, w, 4);
  btx.fillStyle = "#d8d8d8";
  btx.fillRect(0, 0, w, 52);

  // 4. Two Heavy Raised Structural Girder Belly-Bands (mid-forward & mid-aft)
  [230, 314].forEach((by) => {
    const bg = ctx.createLinearGradient(0, by - 7, 0, by + 7);
    bg.addColorStop(0, "#353a30");
    bg.addColorStop(0.25, "#9ea288");
    bg.addColorStop(0.55, "#787c66");
    bg.addColorStop(0.85, "#4d5244");
    bg.addColorStop(1, "#242822");
    ctx.fillStyle = bg;
    ctx.fillRect(0, by - 7, w, 14);
    btx.fillStyle = "#f2f2f2";
    btx.fillRect(0, by - 6, w, 12);
  });

  // 5. Iconic USAAF Star-and-Bar Roundel + "DB-42 / AIRSHIP" + Aft Winged Emblem on BOTH Flanks!
  // On LatheGeometry rotated -PI/2 around Z (nose at -X, tail at +X):
  // Let's verify which U values face +Z (camera) and -Z (back):
  // LatheGeometry: x_lathe = r * sin(phi), y_lathe = y, z_lathe = r * cos(phi), where phi = u * 2*PI.
  // After rotateZ(+PI/2): x' = -y (so y>0 -> -X nose!), y' = r * sin(phi), z' = r * cos(phi)!
  // CHECK THAT:
  //   u = 0.0 (phi = 0):    y' = 0,  z' = +r  -> EXACT +Z FRONT FLANK FACING THE CAMERA!!
  //   u = 0.25 (phi = PI/2): y' = +r, z' = 0  -> TOP SPINE (+Y)
  //   u = 0.5 (phi = PI):   y' = 0,  z' = -r  -> EXACT -Z BACK FLANK
  //   u = 0.75 (phi = 3PI/2):y' = -r, z' = 0  -> BOTTOM BELLY (-Y)
  // Let's paint the insignia centered cleanly at u = 0 (wrapped across x=0/1024) AND u = 0.5 (x=512)!
  // Wait: to avoid seam splitting right through the insignia at x=0, we can rotate the hull mesh around X by -PI/2
  // OR simply offset phi by PI/2 in LatheGeometry (or rotate mesh around X by +PI/2 so u=0.25 faces +Z)!
  // YES! If we rotate the LatheGeometry around X by +PI/2 AFTER rotateZ(+PI/2):
  //   u = 0.25 (x = 256 on canvas) -> EXACT +Z FRONT FLANK (zero UV seam anywhere near it!)
  //   u = 0.75 (x = 768 on canvas) -> EXACT -Z BACK FLANK
  //   u = 0.0  (x = 0/1024)        -> BOTTOM BELLY (-Y)
  //   u = 0.5  (x = 512)           -> TOP SPINE (+Y)
  // Let's double check!
  // Start: (r*sin(phi), y, r*cos(phi))
  // 1) rotateZ(+PI/2): (-y, r*sin(phi), r*cos(phi))
  // 2) rotateX(+PI/2): (x, y, z) -> (x, -z, y) = (-y, -r*cos(phi), r*sin(phi))!
  // Verify every angle phi = u * 2*PI:
  //   u = 0.00 (phi = 0):     x = -y, y' = -r (BOTTOM), z' = 0
  //   u = 0.25 (phi = PI/2):  x = -y, y' = 0  (MID),    z' = +r (+Z FRONT FLANK!)
  //   u = 0.50 (phi = PI):    x = -y, y' = +r (TOP),    z' = 0
  //   u = 0.75 (phi = 3PI/2): x = -y, y' = 0  (MID),    z' = -r (-Z BACK FLANK!)
  // And check orientation of text at u = 0.25 (canvas x = 256, y going down = nose -> tail):
  //   Increasing canvas x (increasing u/phi near PI/2): y' = -r*cos(phi) INCREASES (+Y = UP)!
  //   Increasing canvas y (decreasing v = nose -> tail): x' = -y INCREASES (-X -> +X = LEFT TO RIGHT)!
  //   So on the +Z flank (around canvas x = 256), +canvas_y is LEFT->RIGHT (+X) and +canvas_x is DOWN->UP (+Y)!
  //   Therefore, to draw upright text reading LEFT-TO-RIGHT on the +Z flank:
  //   translate(256, centerY), rotate(+PI/2), scale(1, -1)? Let's verify!
  //   Local (+1, 0) [reading right] needs to map to +canvas_y (0, +1).
  //   Local (0, +1) [down in Canvas2D text] needs to map to -canvas_x (-1, 0) [since +canvas_x is UP!].
  //   Standard ctx.rotate(+Math.PI / 2) maps:
  //     local (1, 0) -> (cos 90, sin 90) = (0, +1) [+canvas_y = LEFT->RIGHT!]
  //     local (0, 1) -> (-sin 90, cos 90) = (-1, 0) [-canvas_x = TOP->BOTTOM!]
  //   BINGO!! `ctx.rotate(Math.PI / 2)` is an EXACT rigid rotation with ZERO mirroring!!

  // Add subtle belly underside darkening around u = 0 (x = 0 and x = 1024) & top sunlit sheen around u = 0.5 (x = 512)
  const bellyDarkL = ctx.createLinearGradient(0, 0, 170, 0);
  bellyDarkL.addColorStop(0, "rgba(22, 26, 22, 0.52)");
  bellyDarkL.addColorStop(1, "rgba(22, 26, 22, 0)");
  ctx.fillStyle = bellyDarkL;
  ctx.fillRect(0, 0, 170, h);
  const bellyDarkR = ctx.createLinearGradient(w, 0, w - 170, 0);
  bellyDarkR.addColorStop(0, "rgba(22, 26, 22, 0.52)");
  bellyDarkR.addColorStop(1, "rgba(22, 26, 22, 0)");
  ctx.fillStyle = bellyDarkR;
  ctx.fillRect(w - 170, 0, 170, h);

  const drawFlankMarkings = (cx, flipSide) => {
    ctx.save();
    ctx.translate(cx, 174);
    ctx.rotate(flipSide ? -Math.PI * 0.5 : Math.PI * 0.5);
    if (flipSide) ctx.scale(-1, 1);

    // USAAF WWII Star-and-Bar Roundel
    // Outer navy bars
    ctx.fillStyle = "#26364d";
    ctx.fillRect(-44, -10.5, 88, 21);
    ctx.fillStyle = "#eef0e6";
    ctx.fillRect(-41, -7.2, 82, 14.4);
    ctx.fillStyle = "#26364d";
    ctx.fillRect(-41, -2.2, 82, 4.4);
    ctx.fillStyle = "#eef0e6";
    ctx.fillRect(-41, -5.2, 82, 10.4);

    // Navy center disc
    ctx.fillStyle = "#26364d";
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fill();

    // Crisp 5-pointed white star
    ctx.fillStyle = "#f2f4ec";
    ctx.beginPath();
    for (let s = 0; s < 10; s++) {
      const ang = -Math.PI * 0.5 + (s * Math.PI) / 5;
      const rad = s % 2 === 0 ? 18.5 : 7.4;
      const sx = Math.cos(ang) * rad;
      const sy = Math.sin(ang) * rad;
      if (s === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();

    // Crisp military stencil "DB-42" / "AIRSHIP" immediately aft (+right) of roundel
    ctx.fillStyle = "#e6e8dc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 18px 'Trebuchet MS', 'Segoe UI', sans-serif";
    ctx.fillText("DB-42", 44, 18);
    ctx.font = "700 10.5px 'Trebuchet MS', 'Segoe UI', sans-serif";
    ctx.fillText("AIRSHIP", 44, 33);

    // Small secondary winged insignia aft near the tail fins
    const ax = 205;
    ctx.fillStyle = "rgba(232, 236, 224, 0.84)";
    ctx.fillRect(ax - 14, -14, 28, 3);
    ctx.fillRect(ax - 10, -9, 20, 2.5);
    ctx.beginPath();
    ctx.arc(ax, -11, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4d564c";
    ctx.beginPath();
    ctx.arc(ax, -11, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  drawFlankMarkings(256, false); // +Z front flank (facing camera)
  drawFlankMarkings(768, true);  // -Z back flank

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const bump = new THREE.CanvasTexture(b);
  bump.minFilter = THREE.LinearMipmapLinearFilter;
  bump.magFilter = THREE.LinearFilter;
  bump.anisotropy = 8;
  bump.needsUpdate = true;

  return { map, bump };
}

function createGondolaSideTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "#7f8264");
  g.addColorStop(0.55, "#6b6e52");
  g.addColorStop(1, "#4c503b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle vertical panel rivets & olive camo blotches
  ctx.fillStyle = "rgba(74, 84, 82, 0.32)";
  ctx.fillRect(140, 0, 96, 128);
  ctx.fillRect(340, 0, 110, 128);
  ctx.strokeStyle = "rgba(28, 32, 24, 0.52)";
  ctx.lineWidth = 2;
  for (let x = 32; x < 512; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }

  // Row of armored square cabin windows + small round portholes (faithful to DB-42 gondola!)
  const winXs = [132, 168, 204, 240, 276, 312];
  for (const wx of winXs) {
    ctx.fillStyle = "#262d32";
    ctx.fillRect(wx - 11, 34, 22, 28);
    ctx.fillStyle = "rgba(176, 208, 232, 0.36)";
    ctx.fillRect(wx - 9, 36, 12, 10);
    ctx.strokeStyle = "#3c4032";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(wx - 11, 34, 22, 28);
  }
  // Round portholes near nose door
  [68, 98].forEach((px) => {
    ctx.fillStyle = "#22292f";
    ctx.beginPath();
    ctx.arc(px, 48, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#484d3e";
    ctx.lineWidth = 2.4;
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function getAirshipKit(glowSpriteTex) {
  if (_airshipKit) return _airshipKit;

  const hullTex = createHullTextures();
  const gondolaTex = createGondolaSideTexture();

  // Custom sculpted rigid-airship hull profile (plump nose at +y -> -X, sleek tapered tail at -y -> +X)
  const pts = [];
  const halfLen = 40;
  const maxR = 14.8;
  const segs = 26;
  const rawProfile = (t) => Math.pow(1 - t, 0.48) * Math.pow(t, 0.72);
  const normR = maxR / rawProfile(0.6);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs; // 0 = tail (-halfLen), 1 = nose (+halfLen)
    const y = (t * 2 - 1) * halfLen;
    // Asymmetric streamlined WWII rigid-airship profile: fuller near nose (t~0.60), sleek taper at tail
    const r = t <= 0 || t >= 1 ? 0.01 : Math.min(maxR, normR * rawProfile(t));
    pts.push(new THREE.Vector2(r, y));
  }
  const hullGeo = new THREE.LatheGeometry(pts, 28);
  // Orient so nose (y=+halfLen) is at -X, u=0.25 is +Z (facing camera), u=0.5 is +Y (top)
  hullGeo.rotateZ(Math.PI * 0.5);
  hullGeo.rotateX(Math.PI * 0.5);
  hullGeo.computeVertexNormals();

  // Swept WWII dirigible tail fin shape (extruded thin airfoil plate)
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(14.5, 11.2);
  finShape.quadraticCurveTo(16.8, 12.2, 22.5, 11.4);
  finShape.lineTo(23.2, 0);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 1.1,
    bevelEnabled: true,
    bevelThickness: 0.25,
    bevelSize: 0.25,
    bevelSegments: 2,
  });
  finGeo.translate(0, 0, -0.55);

  const mats = {
    hull: new THREE.MeshPhysicalMaterial({
      map: hullTex.map,
      bumpMap: hullTex.bump,
      bumpScale: 1.6,
      roughness: 0.34,
      metalness: 0.24,
      clearcoat: 0.72,
      clearcoatRoughness: 0.22,
    }),
    oliveMetal: new THREE.MeshPhysicalMaterial({
      color: 0x747759,
      roughness: 0.36,
      metalness: 0.36,
      clearcoat: 0.68,
      clearcoatRoughness: 0.22,
    }),
    oliveDark: new THREE.MeshPhysicalMaterial({
      color: 0x4f533f,
      roughness: 0.4,
      metalness: 0.42,
      clearcoat: 0.62,
      clearcoatRoughness: 0.26,
    }),
    gondolaSide: new THREE.MeshPhysicalMaterial({
      map: gondolaTex,
      roughness: 0.38,
      metalness: 0.34,
      clearcoat: 0.66,
      clearcoatRoughness: 0.24,
    }),
    gunmetal: new THREE.MeshPhysicalMaterial({
      color: 0x626a6d,
      roughness: 0.28,
      metalness: 0.74,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    }),
    spinnerChrome: new THREE.MeshPhysicalMaterial({
      color: 0xcbd4d8,
      roughness: 0.16,
      metalness: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    }),
    darkIron: new THREE.MeshPhysicalMaterial({
      color: 0x24282b,
      roughness: 0.3,
      metalness: 0.78,
      clearcoat: 0.8,
      clearcoatRoughness: 0.16,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x3b586e,
      emissive: 0x162c3d,
      emissiveIntensity: 0.38,
      roughness: 0.06,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
    }),
    propDisc: new THREE.MeshBasicMaterial({
      color: 0x1f2326,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    searchlightLens: new THREE.MeshBasicMaterial({ color: 0xfff4bd }),
    exhaustFlame: new THREE.MeshBasicMaterial({
      color: 0xff9238,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    exhaustCore: new THREE.MeshBasicMaterial({
      color: 0xfff0aa,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    wire: new THREE.MeshBasicMaterial({ color: 0x262a2c, transparent: true, opacity: 0.72 }),
    searchGlow: glowSpriteTex
      ? new THREE.SpriteMaterial({
          map: glowSpriteTex,
          color: 0xffe896,
          transparent: true,
          opacity: 0.76,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      : null,
  };

  const geos = {
    hull: hullGeo,
    fin: finGeo,
    unitBox: new THREE.BoxGeometry(1, 1, 1),
    noseTip: new THREE.ConeGeometry(2.2, 4.4, 12),
    ribRing: new THREE.TorusGeometry(14.5, 0.45, 6, 26),
    nacelleBody: new THREE.CylinderGeometry(2.0, 2.7, 9.6, 12),
    nacelleNose: new THREE.ConeGeometry(1.75, 2.8, 12),
    propBlade: new THREE.BoxGeometry(0.32, 8.2, 0.85),
    propDisc: new THREE.CircleGeometry(4.4, 14),
    exhaustCone: new THREE.ConeGeometry(1.3, 4.8, 8),
    turretDome: new THREE.SphereGeometry(2.4, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
    gunBarrel: new THREE.CylinderGeometry(0.18, 0.22, 4.2, 6),
    bubbleDome: new THREE.SphereGeometry(2.15, 10, 8),
    bombBody: new THREE.SphereGeometry(1.15, 8, 6),
    searchHousing: new THREE.CylinderGeometry(1.35, 1.0, 2.0, 10),
    searchLens: new THREE.CircleGeometry(1.22, 10),
    wheel: new THREE.CylinderGeometry(0.95, 0.95, 0.55, 8),
  };

  _airshipKit = { mats, geos };
  return _airshipKit;
}

export function createAirshipDB42Group(glowSpriteTex) {
  const kit = getAirshipKit(glowSpriteTex);
  const { mats, geos } = kit;
  const grp = new THREE.Group();
  const propellers = [];
  const exhaustFlames = [];

  // ===========================================================================
  // 1. MAIN SCULPTED CAMO HULL + GUNMETAL NOSE TIP + 2 RAISED GIRDER RINGS
  // ===========================================================================
  const hull = new THREE.Mesh(geos.hull, mats.hull);
  hull.castShadow = false;
  hull.receiveShadow = false;
  grp.add(hull);

  // Pointed gunmetal mooring nose tip at -X
  const noseTip = new THREE.Mesh(geos.noseTip, mats.gunmetal);
  noseTip.rotation.z = Math.PI * 0.5;
  noseTip.position.set(-40.8, 0, 0);
  grp.add(noseTip);

  // 2 Raised Structural Steel Rib Rings encircling the hull midsection (flush to profile radii)
  const ringFwd = new THREE.Mesh(geos.ribRing, mats.oliveDark);
  ringFwd.rotation.y = Math.PI * 0.5;
  ringFwd.position.set(-3.5, 0, 0);
  ringFwd.scale.set(1.018, 1.018, 1);

  const ringAft = new THREE.Mesh(geos.ribRing, mats.oliveDark);
  ringAft.rotation.y = Math.PI * 0.5;
  ringAft.position.set(11.5, 0, 0);
  ringAft.scale.set(0.886, 0.886, 1);
  grp.add(ringFwd, ringAft);

  // ===========================================================================
  // 2. DORSAL ARMORED TWIN-GUN TURRET + TOP RADIO AERIAL WIRE
  // ===========================================================================
  const dorsalTurret = new THREE.Group();
  dorsalTurret.position.set(11.2, 12.6, 0);
  const dDome = new THREE.Mesh(geos.turretDome, mats.oliveDark);
  dorsalTurret.add(dDome);
  [-0.42, 0.42].forEach((bz) => {
    const gun = new THREE.Mesh(geos.gunBarrel, mats.darkIron);
    gun.rotation.z = -Math.PI * 0.44;
    gun.position.set(2.8, 1.4, bz);
    dorsalTurret.add(gun);
  });
  grp.add(dorsalTurret);

  // Upper spine radio wire + mast stanchion
  const mast = new THREE.Mesh(geos.unitBox, mats.darkIron);
  mast.scale.set(0.35, 2.2, 0.35);
  mast.position.set(-14, 15.2, 0);
  const topWire = new THREE.Mesh(geos.unitBox, mats.wire);
  topWire.scale.set(25, 0.16, 0.16);
  topWire.position.set(-1.5, 15.4, 0);
  topWire.rotation.z = -0.07;
  grp.add(mast, topWire);

  // ===========================================================================
  // 3. CRUCIFORM TAIL FINS (Top, Bottom, Front-Side, Back-Side)
  // ===========================================================================
  const finTop = new THREE.Mesh(geos.fin, mats.oliveMetal);
  finTop.position.set(16.5, 6.2, 0);
  const finBot = new THREE.Mesh(geos.fin, mats.oliveMetal);
  finBot.scale.y = -1;
  finBot.position.set(16.5, -6.2, 0);
  const finFront = new THREE.Mesh(geos.fin, mats.oliveMetal);
  finFront.rotation.x = Math.PI * 0.5;
  finFront.scale.set(0.88, 0.72, 1);
  finFront.position.set(18.5, 0, 5.2);
  const finBack = new THREE.Mesh(geos.fin, mats.oliveMetal);
  finBack.rotation.x = -Math.PI * 0.5;
  finBack.scale.set(0.88, 0.72, 1);
  finBack.position.set(18.5, 0, -5.2);
  grp.add(finTop, finBot, finFront, finBack);

  // Rudder trim accent line on vertical tail fins
  [11.8, -11.8].forEach((fy) => {
    const seam = new THREE.Mesh(geos.unitBox, mats.oliveDark);
    seam.scale.set(0.5, 11.0, 1.35);
    seam.position.set(35.8, fy, 0);
    grp.add(seam);
  });

  // ===========================================================================
  // 4. TWIN SIDE OUTRIGGER ENGINE NACELLES (Both +Z and -Z Flanks) + SPINNING PROPS
  // ===========================================================================
  const addEngineNacelle = (nx, ny, nz, isForward) => {
    const ng = new THREE.Group();
    ng.position.set(nx, ny, nz);

    // Streamlined olive nacelle body
    const body = new THREE.Mesh(geos.nacelleBody, mats.oliveMetal);
    body.rotation.z = Math.PI * 0.5;
    ng.add(body);

    // Cooling louver vent strip
    const vent = new THREE.Mesh(geos.unitBox, mats.darkIron);
    vent.scale.set(3.2, 1.1, 0.45);
    vent.position.set(0.5, 0.4, nz > 0 ? 2.25 : -2.25);
    ng.add(vent);

    // Glossy chrome-silver propeller spinner cone at front (-X)
    const spinner = new THREE.Mesh(geos.nacelleNose, mats.spinnerChrome);
    spinner.rotation.z = Math.PI * 0.5;
    spinner.position.set(-6.0, 0, 0);
    ng.add(spinner);

    // Spinning 3-blade propeller + translucent blur disc
    const propGrp = new THREE.Group();
    propGrp.position.set(-5.3, 0, 0);
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(geos.propBlade, mats.darkIron);
      blade.rotation.x = (b * Math.PI) / 3;
      propGrp.add(blade);
    }
    const disc = new THREE.Mesh(geos.propDisc, mats.propDisc);
    disc.rotation.y = Math.PI * 0.5;
    propGrp.add(disc);
    ng.add(propGrp);
    propellers.push(propGrp);

    // Rear warm orange-amber exhaust jet flame (+X)
    const exGrp = new THREE.Group();
    exGrp.position.set(6.8, 0, 0);
    const outerFlame = new THREE.Mesh(geos.exhaustCone, mats.exhaustFlame);
    outerFlame.rotation.z = -Math.PI * 0.5;
    const coreFlame = new THREE.Mesh(geos.exhaustCone, mats.exhaustCore);
    coreFlame.rotation.z = -Math.PI * 0.5;
    coreFlame.scale.set(0.55, 0.65, 0.55);
    exGrp.add(outerFlame, coreFlame);
    ng.add(exGrp);
    exhaustFlames.push(exGrp);

    // Mounting strut / stub wing connecting nacelle back to hull flank
    const sideSign = nz > 0 ? 1 : -1;
    if (isForward) {
      // Sculpted forward stub wing fairing
      const stub = new THREE.Mesh(geos.unitBox, mats.oliveMetal);
      stub.scale.set(4.8, 7.2, 2.2);
      stub.position.set(-2.4, 3.6, -sideSign * 1.4);
      stub.rotation.z = 0.52;
      stub.rotation.x = -sideSign * 0.32;
      ng.add(stub);
    } else {
      // Twin angled dark-steel V-struts (aft nacelle)
      [-2.2, 2.2].forEach((sx) => {
        const strut = new THREE.Mesh(geos.unitBox, mats.darkIron);
        strut.scale.set(0.55, 6.8, 0.55);
        strut.position.set(sx - 1.2, 3.5, -sideSign * 1.5);
        strut.rotation.z = 0.38;
        strut.rotation.x = -sideSign * 0.32;
        ng.add(strut);
      });
    }

    grp.add(ng);
  };

  for (const side of [1, -1]) {
    addEngineNacelle(4.8, -5.8, side * 14.4, true);   // Forward outrigger nacelle
    addEngineNacelle(18.5, -5.4, side * 11.8, false); // Aft strut-mounted nacelle
  }

  // ===========================================================================
  // 5. UNDERSLUNG ARMORED CONTROL GONDOLA (Cockpit, Searchlight, Dome, Turret, Bombs & Rear Prop)
  // ===========================================================================
  const gon = new THREE.Group();
  gon.position.set(-4.0, -18.8, 0);

  // Main gondola armored hull
  const gonBody = new THREE.Mesh(geos.unitBox, [
    mats.oliveDark,
    mats.oliveDark,
    mats.oliveDark,
    mats.oliveDark,
    mats.gondolaSide,
    mats.gondolaSide,
  ]);
  gonBody.scale.set(30, 5.2, 5.2);
  gon.add(gonBody);

  // Raised mid-cabin roof deckhouse
  const deckHouse = new THREE.Mesh(geos.unitBox, mats.oliveDark);
  deckHouse.scale.set(8.5, 1.8, 4.0);
  deckHouse.position.set(1.5, 3.4, 0);
  gon.add(deckHouse);

  // Multi-pane Glass Greenhouse Cockpit Nose (-X) + Chin Gun + Ventral Glass Blister
  const cockpit = new THREE.Mesh(geos.unitBox, mats.glass);
  cockpit.scale.set(6.4, 4.6, 4.8);
  cockpit.position.set(-17.8, -0.1, 0);
  gon.add(cockpit);
  // Crisp olive canopy mullions framing cockpit glass
  [-15.6, -18.2, -20.8].forEach((mx) => {
    const mullion = new THREE.Mesh(geos.unitBox, mats.oliveDark);
    mullion.scale.set(0.32, 4.8, 5.05);
    mullion.position.set(mx, -0.1, 0);
    gon.add(mullion);
  });
  const midFrame = new THREE.Mesh(geos.unitBox, mats.oliveDark);
  midFrame.scale.set(6.6, 0.35, 5.05);
  midFrame.position.set(-17.8, 0.2, 0);
  gon.add(midFrame);

  // Chin machine gun + underslung observation turret under cockpit
  const chinGun = new THREE.Mesh(geos.gunBarrel, mats.darkIron);
  chinGun.rotation.z = Math.PI * 0.5;
  chinGun.position.set(-22.2, -1.6, 0);
  const chinPod = new THREE.Mesh(geos.unitBox, mats.glass);
  chinPod.scale.set(4.2, 1.8, 3.2);
  chinPod.position.set(-15.5, -3.2, 0);
  gon.add(chinGun, chinPod);

  // Glowing Bow Searchlight mounted on top of cockpit brow!
  const lampGrp = new THREE.Group();
  lampGrp.position.set(-15.6, 3.6, 0);
  const lHouse = new THREE.Mesh(geos.searchHousing, mats.oliveDark);
  lHouse.rotation.z = Math.PI * 0.5;
  const lLens = new THREE.Mesh(geos.searchLens, mats.searchlightLens);
  lLens.rotation.y = -Math.PI * 0.5;
  lLens.position.x = -1.05;
  lampGrp.add(lHouse, lLens);
  let searchGlowSprite = null;
  if (mats.searchGlow) {
    searchGlowSprite = new THREE.Sprite(mats.searchGlow);
    searchGlowSprite.position.set(-1.6, 0, 0);
    searchGlowSprite.scale.set(11, 11, 1);
    lampGrp.add(searchGlowSprite);
  }
  gon.add(lampGrp);

  // Iconic Glossy Spherical Side Glass Observation Bubbles (+Z and -Z)
  [2.1, -2.1].forEach((bz) => {
    const bub = new THREE.Mesh(geos.bubbleDome, mats.glass);
    bub.position.set(8.6, -0.2, bz);
    gon.add(bub);
  });

  // Aft Gondola Twin-Gun Turret
  const aftTurret = new THREE.Group();
  aftTurret.position.set(12.2, 3.2, 0);
  aftTurret.add(new THREE.Mesh(geos.turretDome, mats.oliveDark));
  [-0.38, 0.38].forEach((bz) => {
    const g2 = new THREE.Mesh(geos.gunBarrel, mats.darkIron);
    g2.rotation.z = -Math.PI * 0.44;
    g2.position.set(2.4, 1.2, bz);
    aftTurret.add(g2);
  });
  gon.add(aftTurret);

  // Gondola Tapered Tail Cone + Small Cruciform Tail Fins + Rear Pusher Propeller
  const gonTail = new THREE.Mesh(geos.nacelleNose, mats.oliveMetal);
  gonTail.rotation.z = -Math.PI * 0.5;
  gonTail.scale.set(1.4, 2.4, 1.2);
  gonTail.position.set(17.8, -0.2, 0);
  const gonVFin = new THREE.Mesh(geos.unitBox, mats.oliveMetal);
  gonVFin.scale.set(3.2, 5.2, 0.45);
  gonVFin.position.set(17.2, -0.2, 0);
  const gonHFin = new THREE.Mesh(geos.unitBox, mats.oliveMetal);
  gonHFin.scale.set(3.0, 0.45, 5.6);
  gonHFin.position.set(17.2, -0.2, 0);
  gon.add(gonTail, gonVFin, gonHFin);

  const rearProp = new THREE.Group();
  rearProp.position.set(19.6, -0.2, 0);
  rearProp.scale.setScalar(0.55);
  for (let b = 0; b < 3; b++) {
    const bl = new THREE.Mesh(geos.propBlade, mats.darkIron);
    bl.rotation.x = (b * Math.PI) / 3;
    rearProp.add(bl);
  }
  const rDisc = new THREE.Mesh(geos.propDisc, mats.propDisc);
  rDisc.rotation.y = Math.PI * 0.5;
  rearProp.add(rDisc);
  gon.add(rearProp);
  propellers.push(rearProp);

  // 2 Underslung Olive Aerial Bombs + Rear Tail Wheel beneath Gondola
  [-6.8, 4.2].forEach((bx) => {
    const bomb = new THREE.Mesh(geos.bombBody, mats.oliveDark);
    bomb.scale.set(3.1, 0.95, 0.95);
    bomb.position.set(bx, -3.5, 0);
    const bFin = new THREE.Mesh(geos.unitBox, mats.darkIron);
    bFin.scale.set(1.2, 1.8, 1.8);
    bFin.position.set(bx + 3.0, -3.5, 0);
    gon.add(bomb, bFin);
  });
  const wheelStrut = new THREE.Mesh(geos.unitBox, mats.darkIron);
  wheelStrut.scale.set(0.45, 2.6, 0.45);
  wheelStrut.position.set(11.6, -3.5, 0);
  const wheel = new THREE.Mesh(geos.wheel, mats.darkIron);
  wheel.rotation.x = Math.PI * 0.5;
  wheel.position.set(11.6, -4.8, 0);
  gon.add(wheelStrut, wheel);

  grp.add(gon);

  // ===========================================================================
  // 6. RIGGING STRUTS, ACCESS LADDER & SUSPENSION CABLES (Hull <-> Gondola)
  // ===========================================================================
  const addCable = (x1, y1, z1, x2, y2, z2, thickness = 0.24) => {
    const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
    const len = Math.hypot(dx, dy, dz);
    const m = new THREE.Mesh(geos.unitBox, mats.wire);
    m.scale.set(thickness, len, thickness);
    m.position.set((x1 + x2) * 0.5, (y1 + y2) * 0.5, (z1 + z2) * 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
    grp.add(m);
  };

  for (const sz of [2.4, -2.4]) {
    // Diagonal nose & tail bracing cables anchored flush into hull belly
    addCable(-33, -9.2, sz * 0.5, -21, -16.2, sz, 0.22);
    addCable(-25, -12.4, sz * 0.9, -18, -16.2, sz, 0.24);
    addCable(-15, -14.1, sz * 1.1, -12, -16.2, sz, 0.24);
    addCable(-5, -14.4, sz * 1.1, -4, -16.2, sz, 0.24);
    addCable(5, -13.6, sz * 1.0, 4, -16.2, sz, 0.24);
    addCable(20, -10.4, sz * 0.8, 10, -16.0, sz, 0.22);
  }
  // Vertical access ladder between gondola roof and hull belly
  addCable(1.8, -13.8, 1.8, 3.2, -16.2, 1.8, 0.32);
  addCable(3.4, -13.8, 1.8, 4.8, -16.2, 1.8, 0.32);

  grp.userData = { propellers, exhaustFlames, searchGlowSprite };
  const animSet = new Set([...propellers, ...exhaustFlames]);
  if (searchGlowSprite) animSet.add(searchGlowSprite);
  mergeStaticMeshesByMaterial(grp, animSet);
  return grp;
}
