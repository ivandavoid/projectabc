import * as THREE from 'three';

/**
 * Factory for detailed procedural 3D reconstructed historical artifact models.
 * Every model created here is used both inside the 3D museum exhibition halls
 * and inside the interactive 360° 3D inspection viewer modal.
 */
export function createArtifactModel(modelType) {
  switch (modelType) {
    case 'vietnam_map':
      return buildVietnamMapModel();
    case 'le_dai_1945':
      return buildLeDai1945Model();
    case 'an_kiem':
      return buildAnKiemModel();
    case 'phao_105mm':
      return buildPhao105mmModel();
    case 'xe_dap_tho':
      return buildXeDapThoModel();
    case 'tank_843':
      return buildTank843Model();
    case 'sam2':
      return buildSam2Model();
    case 'cot_moc_truong_sa':
      return buildCotMocTruongSaModel();
    case 'cot_moc_bien_gioi':
      return buildCotMocBienGioiModel();
    case 'tau_011':
      return buildTau011Model();
    case 'hoi_nhap':
      return buildHoiNhapModel();
    case 'trong_dong':
      return buildTrongDongModel();
    case 'co_do_sao_vang':
      return buildCoDoSaoVangModel();
    case 'may_in_cuu_quoc':
      return buildMayInCuuQuocModel();
    case 'bom_ba_cang':
      return buildBomBaCangModel();
    case 'sa_ban_dbp':
      return buildSaBanDbpModel();
    case 'xe_tai_truong_son':
      return buildXeTaiTruongSonModel();
    case 'mig21_4324':
      return buildMig21Model();
    case 'nha_gian_dk1':
      return buildNhaGianDk1Model();
    case 'gac_ma_monument':
      return buildGacMaMonumentModel();
    case 'cau_nhat_tan':
      return buildCauNhatTanModel();
    case 'tau_ngam_kilo':
      return buildTauNgamKiloModel();
    default:
      return buildFallbackSculpture();
  }
}

function makeStarMesh(outerR, innerR, depth, color = 0xf4c842) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.center();
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.25,
    metalness: 0.72,
    emissive: 0x3b2a08,
    emissiveIntensity: 0.25,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * 1. Sa bàn 3D Lãnh thổ Việt Nam (đất liền hình chữ S + quần đảo Hoàng Sa & Trường Sa)
 */
function buildVietnamMapModel() {
  const g = new THREE.Group();

  // Deep East Sea base slab
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x10273c,
    roughness: 0.22,
    metalness: 0.35,
  });
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.09, 1.45), seaMat);
  base.position.y = 0.045;
  g.add(base);

  // Brass perimeter frame
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc99f4a, roughness: 0.3, metalness: 0.82 });
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.04, 1.54), bronzeMat);
  frameTop.position.y = 0.02;
  g.add(frameTop);

  // Sculpted S-shaped Vietnam mainland relief
  const pts = [
    [-0.18, 0.56], [-0.04, 0.59], [0.1, 0.52], [0.16, 0.42], [0.06, 0.33],
    [0.08, 0.2], [0.16, 0.08], [0.24, -0.05], [0.27, -0.22], [0.21, -0.37],
    [0.09, -0.46], [-0.03, -0.57], [-0.11, -0.51], [-0.05, -0.39], [0.06, -0.31],
    [0.12, -0.18], [0.11, -0.02], [0.02, 0.12], [-0.06, 0.26], [-0.17, 0.38],
    [-0.24, 0.48],
  ];
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const landGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  const landMat = new THREE.MeshStandardMaterial({
    color: 0xb98a38,
    roughness: 0.36,
    metalness: 0.58,
  });
  const land = new THREE.Mesh(landGeo, landMat);
  land.rotation.x = -Math.PI / 2;
  land.position.set(-0.22, 0.09, 0.02);
  land.castShadow = true;
  g.add(land);

  // Hoàng Sa & Trường Sa archipelagos (golden markers in the East Sea)
  const islandMat = new THREE.MeshStandardMaterial({
    color: 0xf2c94c,
    emissive: 0x5c420c,
    emissiveIntensity: 0.4,
    roughness: 0.25,
    metalness: 0.8,
  });
  const archipelagos = [
    // Hoàng Sa
    [0.34, 0.12, -0.06], [0.4, 0.12, -0.02], [0.37, 0.12, -0.11],
    // Trường Sa
    [0.44, 0.12, 0.32], [0.52, 0.12, 0.38], [0.47, 0.12, 0.44], [0.58, 0.12, 0.33],
  ];
  for (const [ix, iy, iz] of archipelagos) {
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.045, 10), islandMat);
    dot.position.set(ix, iy, iz);
    g.add(dot);
  }

  // Highlight pins for Hà Nội, Huế, Sài Gòn
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xb81d24, emissive: 0x4f0a0d, roughness: 0.3 });
  const cities = [
    [-0.19, 0.22, -0.39], // Hà Nội
    [-0.08, 0.2, -0.07],  // Huế
    [-0.16, 0.2, 0.42],   // TP.HCM
  ];
  for (const [cx, cy, cz] of cities) {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), pinMat);
    pin.position.set(cx, cy, cz);
    g.add(pin);
  }

  // Floating brass compass ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 10, 32), bronzeMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0.76, 0.11, -0.45);
  g.add(ring);

  return g;
}

/**
 * 2. Lễ đài Tuyên ngôn Độc lập 2/9/1945 (Mô hình 3D tái dựng)
 */
function buildLeDai1945Model() {
  const g = new THREE.Group();
  const whiteWood = new THREE.MeshStandardMaterial({ color: 0xf0eae0, roughness: 0.6 });
  const crimsonCloth = new THREE.MeshStandardMaterial({ color: 0x99161b, roughness: 0.72 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd4aa4f, roughness: 0.28, metalness: 0.85 });

  // Stepped white podium base
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.3), whiteWood);
  step1.position.y = 0.06;
  g.add(step1);

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.78, 0.96), crimsonCloth);
  body.position.y = 0.51;
  body.castShadow = true;
  g.add(body);

  // Upper white parapet railing
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.22, 1.02), whiteWood);
  parapet.position.y = 0.98;
  g.add(parapet);

  // Golden 5-pointed star on front crimson banner
  const star = makeStarMesh(0.24, 0.095, 0.03);
  star.position.set(0, 0.52, 0.49);
  g.add(star);

  // Twin vintage broadcast microphones on lectern
  const lectern = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.24), whiteWood);
  lectern.position.set(0, 1.18, 0.26);
  g.add(lectern);

  for (const mx of [-0.07, 0.07]) {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.22, 8), brass);
    stand.position.set(mx, 1.38, 0.3);
    g.add(stand);
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 12), brass);
    mic.position.set(mx, 1.5, 0.3);
    g.add(mic);
  }

  // Flagpole & golden-star national flag behind podium
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 2.25, 12), whiteWood);
  pole.position.set(0, 1.12, -0.44);
  g.add(pole);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), brass);
  finial.position.set(0, 2.26, -0.44);
  g.add(finial);

  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48, 0.015), crimsonCloth);
  flag.position.set(0.38, 1.98, -0.44);
  g.add(flag);

  const flagStar = makeStarMesh(0.11, 0.045, 0.022);
  flagStar.position.set(0.38, 1.98, -0.44);
  g.add(flagStar);

  return g;
}

/**
 * 3. Ấn vàng và Bảo kiếm thoái vị 30/8/1945 (Mô hình 3D tái dựng)
 */
function buildAnKiemModel() {
  const g = new THREE.Group();
  const velvet = new THREE.MeshStandardMaterial({ color: 0x5c0f15, roughness: 0.92 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe3b84c, roughness: 0.22, metalness: 0.92 });
  const jade = new THREE.MeshStandardMaterial({ color: 0x2c6e58, roughness: 0.28, metalness: 0.2 });

  // Velvet cushion tray
  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.68), velvet);
  tray.position.y = 0.04;
  g.add(tray);

  // Imperial Golden Seal ("Hoàng đế chi bảo") — stepped square base + coiled dragon handle
  const sealGroup = new THREE.Group();
  sealGroup.position.set(-0.26, 0.08, 0.04);
  const sealBase1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.26), gold);
  sealBase1.position.y = 0.035;
  sealGroup.add(sealBase1);
  const sealBase2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.22), gold);
  sealBase2.position.y = 0.1;
  sealGroup.add(sealBase2);
  const dragonArch = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.028, 12, 24, Math.PI), gold);
  dragonArch.position.y = 0.13;
  sealGroup.add(dragonArch);
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), jade);
  pearl.position.set(0, 0.22, 0);
  sealGroup.add(pearl);
  g.add(sealGroup);

  // Ceremonial Sword resting horizontally on two wooden cradles
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.14, 0.16, -0.04);
  swordGroup.rotation.y = 0.12;
  const scabbard = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.042, 0.068), gold);
  swordGroup.add(scabbard);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.14), gold);
  guard.position.x = -0.35;
  swordGroup.add(guard);
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.18, 12), jade);
  hilt.rotation.z = Math.PI / 2;
  hilt.position.x = -0.45;
  swordGroup.add(hilt);
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), gold);
  pommel.position.x = -0.55;
  swordGroup.add(pommel);
  g.add(swordGroup);

  return g;
}

/**
 * 4. Lựu pháo 105mm Điện Biên Phủ (Mô hình 3D tái dựng)
 */
function buildPhao105mmModel() {
  const g = new THREE.Group();
  const olive = new THREE.MeshStandardMaterial({ color: 0x454f34, roughness: 0.62, metalness: 0.35 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x333633, roughness: 0.45, metalness: 0.65 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e1e1d, roughness: 0.85, metalness: 0.08 });

  // Main axle & two artillery wheels
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.12, 12), steel);
  axle.rotation.x = Math.PI / 2;
  axle.position.set(0, 0.42, 0);
  g.add(axle);

  for (const wz of [-0.54, 0.54]) {
    const wheel = new THREE.Group();
    wheel.position.set(0, 0.42, wz);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.075, 12, 24), tireMat);
    wheel.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16), olive);
    rim.rotation.x = Math.PI / 2;
    wheel.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 12), steel);
    hub.rotation.x = Math.PI / 2;
    wheel.add(hub);
    g.add(wheel);
  }

  // Split trail legs extending backward (-X)
  for (const side of [-1, 1]) {
    const trail = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.11, 0.1), olive);
    trail.position.set(-0.68, 0.22, side * 0.26);
    trail.rotation.y = side * -0.22;
    trail.rotation.z = 0.25;
    g.add(trail);

    const spade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), steel);
    spade.position.set(-1.32, 0.09, side * 0.42);
    g.add(spade);
  }

  // Sloped gun shield
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.72, 0.96), olive);
  shield.position.set(0.18, 0.72, 0);
  shield.rotation.z = -0.24;
  shield.castShadow = true;
  g.add(shield);

  // Recoil cradle + 105mm barrel elevated at 18 degrees
  const gunAssembly = new THREE.Group();
  gunAssembly.position.set(0.05, 0.66, 0);
  gunAssembly.rotation.z = 0.3;

  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.18, 0.2), olive);
  cradle.position.x = 0.15;
  gunAssembly.add(cradle);

  const breech = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.22), steel);
  breech.position.x = -0.28;
  gunAssembly.add(breech);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.078, 1.55, 16), steel);
  barrel.rotation.z = -Math.PI / 2;
  barrel.position.x = 0.78;
  barrel.castShadow = true;
  gunAssembly.add(barrel);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.068, 0.14, 16), steel);
  muzzle.rotation.z = -Math.PI / 2;
  muzzle.position.x = 1.55;
  gunAssembly.add(muzzle);

  g.add(gunAssembly);
  return g;
}

/**
 * 5. Xe đạp thồ dân công hỏa tuyến Điện Biên Phủ (Mô hình 3D tái dựng)
 */
function buildXeDapThoModel() {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x262926, roughness: 0.45, metalness: 0.65 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1b1a19, roughness: 0.85 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xa68952, roughness: 0.75 });
  const sackMat = new THREE.MeshStandardMaterial({ color: 0xc8b594, roughness: 0.92 });

  // Front & rear spoked wheels
  for (const wx of [-0.52, 0.52]) {
    const wheel = new THREE.Group();
    wheel.position.set(wx, 0.34, 0);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.028, 10, 28), tireMat);
    wheel.add(tire);
    for (let s = 0; s < 6; s++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.62, 6), frameMat);
      spoke.rotation.z = (s * Math.PI) / 6;
      wheel.add(spoke);
    }
    g.add(wheel);
  }

  // Reinforced diamond bicycle frame
  const addTube = (p1, p2, r = 0.018, mat = frameMat) => {
    const v1 = new THREE.Vector3(...p1);
    const v2 = new THREE.Vector3(...p2);
    const dist = v1.distanceTo(v2);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dist, 8), mat);
    mesh.position.copy(v1).add(v2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
    g.add(mesh);
  };

  addTube([-0.52, 0.34, 0], [-0.08, 0.36, 0]);
  addTube([-0.52, 0.34, 0], [-0.14, 0.74, 0]);
  addTube([-0.08, 0.36, 0], [-0.14, 0.78, 0]);
  addTube([-0.14, 0.74, 0], [0.38, 0.76, 0]);
  addTube([-0.08, 0.36, 0], [0.38, 0.74, 0]);
  addTube([0.52, 0.34, 0], [0.36, 0.86, 0]);

  // Iconic extended bamboo steering stick ("tay ngai") & balance pole
  addTube([0.36, 0.86, -0.22], [0.36, 0.86, 0.22], 0.016, frameMat);
  addTube([0.36, 0.86, 0.2], [0.22, 1.38, 0.34], 0.022, bambooMat);
  addTube([-0.14, 0.78, 0], [-0.14, 1.25, 0.05], 0.022, bambooMat);

  // Stacked rice sacks strapped to both sides & top of frame
  const sacks = [
    [-0.12, 0.78, 0.24, 0.72, 0.24, 0.26],
    [-0.12, 0.78, -0.24, 0.72, 0.24, 0.26],
    [-0.12, 0.98, 0, 0.68, 0.22, 0.42],
  ];
  for (const [sx, sy, sz, sw, sh, sd] of sacks) {
    const sack = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), sackMat);
    sack.position.set(sx, sy, sz);
    sack.castShadow = true;
    g.add(sack);
  }

  return g;
}

/**
 * 6. Xe tăng T-54B số hiệu 843 (Mô hình 3D tái dựng)
 */
function buildTank843Model() {
  const g = new THREE.Group();
  const armorMat = new THREE.MeshStandardMaterial({ color: 0x3b4a2f, roughness: 0.56, metalness: 0.35 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x20231e, roughness: 0.55, metalness: 0.65 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xa8191e, roughness: 0.65 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x2f6a9e, roughness: 0.65 });

  // Lower hull + sloped glacis plate
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.42, 1.15), armorMat);
  hull.position.set(0, 0.42, 0);
  hull.castShadow = true;
  g.add(hull);

  const glacis = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 1.13), armorMat);
  glacis.position.set(1.16, 0.36, 0);
  glacis.rotation.z = -0.58;
  g.add(glacis);

  // Side fenders & tracks + 5 road wheels per side
  for (const side of [-1, 1]) {
    const trackBelt = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.34, 0.22), darkSteel);
    trackBelt.position.set(0, 0.2, side * 0.58);
    g.add(trackBelt);

    const fender = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.05, 0.26), armorMat);
    fender.position.set(0, 0.45, side * 0.58);
    g.add(fender);

    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.25, 14), armorMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(-0.92 + i * 0.46, 0.18, side * 0.58);
      g.add(wheel);
    }
  }

  // Iconic rounded cast T-54 turret
  const turretGroup = new THREE.Group();
  turretGroup.position.set(0.08, 0.64, 0);
  turretGroup.rotation.y = 0.14;

  const turretDome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), armorMat);
  turretDome.scale.set(1.18, 0.72, 1.0);
  turretDome.castShadow = true;
  turretGroup.add(turretDome);

  // Commander cupola & hatch
  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.1, 14), armorMat);
  cupola.position.set(-0.14, 0.4, -0.14);
  turretGroup.add(cupola);

  // 100mm D-10T2S rifled barrel with bore evacuator
  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.28), armorMat);
  mantlet.position.set(0.62, 0.16, 0);
  turretGroup.add(mantlet);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.058, 1.85, 14), darkSteel);
  barrel.rotation.z = -Math.PI / 2;
  barrel.position.set(1.52, 0.18, 0);
  barrel.castShadow = true;
  turretGroup.add(barrel);

  const boreEvac = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.24, 14), armorMat);
  boreEvac.rotation.z = -Math.PI / 2;
  boreEvac.position.set(2.15, 0.18, 0);
  turretGroup.add(boreEvac);

  // White "843" turret stencil plaque on both sides
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256;
  numCanvas.height = 96;
  const nctx = numCanvas.getContext('2d');
  nctx.fillStyle = '#3b4a2f';
  nctx.fillRect(0, 0, 256, 96);
  nctx.fillStyle = '#f2ede0';
  nctx.font = 'bold 64px sans-serif';
  nctx.textAlign = 'center';
  nctx.fillText('843', 128, 72);
  const numTex = new THREE.CanvasTexture(numCanvas);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const numMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.6 });
  for (const s of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.14), numMat);
    plate.position.set(-0.08, 0.18, s * 0.56);
    plate.rotation.y = s > 0 ? 0 : Math.PI;
    turretGroup.add(plate);
  }

  // Flag of the National Liberation Front of South Vietnam (half red / half blue + golden star)
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 1.05, 8), darkSteel);
  antenna.position.set(-0.34, 0.78, 0.22);
  turretGroup.add(antenna);

  const flagTop = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.012), redMat);
  flagTop.position.set(-0.56, 1.18, 0.22);
  turretGroup.add(flagTop);

  const flagBot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.012), blueMat);
  flagBot.position.set(-0.56, 1.04, 0.22);
  turretGroup.add(flagBot);

  const fStar = makeStarMesh(0.08, 0.032, 0.018);
  fStar.position.set(-0.56, 1.11, 0.22);
  turretGroup.add(fStar);

  g.add(turretGroup);
  return g;
}

/**
 * 7. Bệ phóng Tên lửa Phòng không SAM-2 (Mô hình 3D tái dựng)
 */
function buildSam2Model() {
  const g = new THREE.Group();
  const olive = new THREE.MeshStandardMaterial({ color: 0x47523a, roughness: 0.55, metalness: 0.4 });
  const missileWhite = new THREE.MeshStandardMaterial({ color: 0xd8d8d2, roughness: 0.35, metalness: 0.45 });
  const redTip = new THREE.MeshStandardMaterial({ color: 0x8f191e, roughness: 0.4 });

  // Cruciform launcher base & rotating pedestal
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.24), olive);
  base1.position.y = 0.05;
  g.add(base1);
  const base2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 1.4), olive);
  base2.position.y = 0.05;
  g.add(base2);

  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.42, 14), olive);
  ped.position.y = 0.3;
  g.add(ped);

  // Tilted rail + 2-stage S-75 Dvina missile
  const railGroup = new THREE.Group();
  railGroup.position.set(0, 0.56, 0);
  railGroup.rotation.z = 0.52;

  const rail = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.08, 0.12), olive);
  railGroup.add(rail);

  const booster = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 16), olive);
  booster.rotation.z = -Math.PI / 2;
  booster.position.set(-0.58, 0.16, 0);
  railGroup.add(booster);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.15, 16), missileWhite);
  body.rotation.z = -Math.PI / 2;
  body.position.set(0.25, 0.16, 0);
  body.castShadow = true;
  railGroup.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.34, 16), redTip);
  nose.rotation.z = -Math.PI / 2;
  nose.position.set(0.99, 0.16, 0);
  railGroup.add(nose);

  // Delta fins (4x booster + 4x mid-body)
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.018), olive);
    fin.position.set(-0.7, 0.16, 0);
    fin.rotation.x = (i * Math.PI) / 2;
    fin.translateY(0.18);
    railGroup.add(fin);

    const midFin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.016), missileWhite);
    midFin.position.set(0.15, 0.16, 0);
    midFin.rotation.x = (i * Math.PI) / 2;
    midFin.translateY(0.14);
    railGroup.add(midFin);
  }

  g.add(railGroup);
  return g;
}

/**
 * 8. Cột mốc Chủ quyền Quần đảo Trường Sa (Mô hình 3D tái dựng)
 */
function buildCotMocTruongSaModel() {
  const g = new THREE.Group();
  const darkGranite = new THREE.MeshStandardMaterial({ color: 0x262c33, roughness: 0.35, metalness: 0.2 });
  const warmStone = new THREE.MeshStandardMaterial({ color: 0xd8c8b6, roughness: 0.45, metalness: 0.1 });
  const crimsonTile = new THREE.MeshStandardMaterial({ color: 0x7f1920, roughness: 0.38, metalness: 0.15 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0xcba146, roughness: 0.28, metalness: 0.85 });

  // Square granite plinth with 4 bronze Dong Son drum medallions
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.68, 0.84), darkGranite);
  plinth.position.y = 0.34;
  plinth.castShadow = true;
  g.add(plinth);

  for (let i = 0; i < 4; i++) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 24), bronze);
    const angle = (i * Math.PI) / 2;
    drum.position.set(Math.sin(angle) * 0.42, 0.34, Math.cos(angle) * 0.42);
    drum.rotation.x = Math.PI / 2;
    drum.rotation.z = -angle;
    g.add(drum);
  }

  // Tapered middle stone section (inscribed ĐẢO TRƯỜNG SA & coordinates)
  const midTexCanvas = document.createElement('canvas');
  midTexCanvas.width = 512;
  midTexCanvas.height = 512;
  const ctx = midTexCanvas.getContext('2d');
  ctx.fillStyle = '#d8c8b6';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = '#5a4320';
  ctx.textAlign = 'center';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('ĐẢO', 256, 115);
  ctx.font = 'bold 54px sans-serif';
  ctx.fillText('TRƯỜNG SA', 256, 188);
  ctx.fillStyle = '#2d241b';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('VĨ ĐỘ:   08°38\'30"N', 256, 290);
  ctx.fillText('KINH ĐỘ: 111°55\'55"E', 256, 345);
  const midTex = new THREE.CanvasTexture(midTexCanvas);
  midTex.colorSpace = THREE.SRGBColorSpace;
  const midMat = new THREE.MeshStandardMaterial({ map: midTex, roughness: 0.42 });

  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.12, 0.76), crimsonTile);
  collar.position.y = 0.74;
  g.add(collar);

  const midSection = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.78, 0.68),
    [midMat, midMat, warmStone, warmStone, midMat, midMat]
  );
  midSection.position.y = 1.19;
  midSection.castShadow = true;
  g.add(midSection);

  // Crimson star band
  const starBand = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.46, 0.54), crimsonTile);
  starBand.position.y = 1.81;
  g.add(starBand);

  for (let i = 0; i < 4; i++) {
    const s = makeStarMesh(0.11, 0.045, 0.025);
    const angle = (i * Math.PI) / 2;
    s.position.set(Math.sin(angle) * 0.285, 1.81, Math.cos(angle) * 0.285);
    s.rotation.y = angle;
    g.add(s);
  }

  // Top obelisk cap + stainless flagpole tip
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 0.48, 4), warmStone);
  topCap.rotation.y = Math.PI / 4;
  topCap.position.y = 2.28;
  g.add(topCap);

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.42, 8), bronze);
  finial.position.y = 2.72;
  g.add(finial);

  return g;
}

/**
 * 9. Cột mốc Chủ quyền Biên giới Quốc gia (Mô hình 3D tái dựng)
 */
function buildCotMocBienGioiModel() {
  const g = new THREE.Group();
  const granite = new THREE.MeshStandardMaterial({ color: 0xbcb7ae, roughness: 0.48, metalness: 0.1 });
  const baseStone = new THREE.MeshStandardMaterial({ color: 0x3b3d40, roughness: 0.55 });

  const step = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.86), baseStone);
  step.position.y = 0.07;
  g.add(step);

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c5c0b6';
  ctx.fillRect(0, 0, 256, 512);
  ctx.fillStyle = '#7a1419';
  ctx.beginPath();
  ctx.arc(128, 130, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 46px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', 128, 146);
  ctx.fillStyle = '#1b1a18';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('VIỆT NAM', 128, 252);
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('CHỦ QUYỀN', 128, 330);
  ctx.font = 'bold 32px sans-serif';
  ctx.fillText('BIÊN GIỚI', 128, 382);
  const faceTex = new THREE.CanvasTexture(c);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.45 });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 1.32, 0.42),
    [granite, granite, granite, granite, faceMat, faceMat]
  );
  body.position.y = 0.8;
  body.castShadow = true;
  g.add(body);

  const pyramid = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.24, 4), granite);
  pyramid.rotation.y = Math.PI / 4;
  pyramid.position.y = 1.58;
  g.add(pyramid);

  return g;
}

/**
 * 10. Tàu Hộ vệ Tên lửa 011 Đinh Tiên Hoàng – Gepard 3.9 (Mô hình 3D tái dựng)
 */
function buildTau011Model() {
  const g = new THREE.Group();
  const hullGrey = new THREE.MeshStandardMaterial({ color: 0x879099, roughness: 0.42, metalness: 0.48 });
  const redBottom = new THREE.MeshStandardMaterial({ color: 0x7b2323, roughness: 0.55 });
  const deckDark = new THREE.MeshStandardMaterial({ color: 0x3b434b, roughness: 0.6 });
  const domeWhite = new THREE.MeshStandardMaterial({ color: 0xebeae6, roughness: 0.32 });

  // Waterline crimson keel + stealth-angled frigate hull
  const keel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.34), redBottom);
  keel.position.set(-0.05, 0.08, 0);
  g.add(keel);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 0.38), hullGrey);
  hull.position.set(-0.08, 0.21, 0);
  hull.castShadow = true;
  g.add(hull);

  // Sharp bow prow
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.58, 4), hullGrey);
  bow.rotation.z = -Math.PI / 2;
  bow.rotation.x = Math.PI / 4;
  bow.position.set(1.22, 0.22, 0);
  g.add(bow);

  // Dark flight deck at stern
  const helipad = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.34), deckDark);
  helipad.position.set(-0.82, 0.32, 0);
  g.add(helipad);

  // Forward bridge superstructure + radar radome + main mast
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.28), hullGrey);
  bridge.position.set(0.32, 0.42, 0);
  g.add(bridge);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.06, 0.52, 8), hullGrey);
  mast.position.set(0.28, 0.78, 0);
  g.add(mast);

  const radome = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), domeWhite);
  radome.position.set(0.46, 0.6, 0);
  g.add(radome);

  // Aft hangar + funnel
  const hangar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.26), hullGrey);
  hangar.position.set(-0.34, 0.41, 0);
  g.add(hangar);

  // Forward AK-176 naval gun turret
  const turret = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.14), hullGrey);
  turret.position.set(0.84, 0.36, 0);
  g.add(turret);
  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.24, 8), deckDark);
  gun.rotation.z = -Math.PI / 2 + 0.2;
  gun.position.set(0.98, 0.39, 0);
  g.add(gun);

  // Midship angled anti-ship missile canisters (Uran-E)
  for (const mz of [-0.08, 0.08]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 10), hullGrey);
    pod.rotation.z = -0.65;
    pod.position.set(-0.04, 0.4, mz);
    g.add(pod);
  }

  // Twin brass display cradles beneath hull
  const brass = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.3, metalness: 0.85 });
  for (const cx of [-0.55, 0.55]) {
    const cradle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.08, 10), brass);
    cradle.position.set(cx, 0.03, 0);
    g.add(cradle);
  }

  return g;
}

/**
 * 11. Biểu tượng Việt Nam Đổi mới & Hội nhập Quốc tế (Mô hình 3D tái dựng)
 */
function buildHoiNhapModel() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9ae4c, roughness: 0.25, metalness: 0.88 });
  const crimson = new THREE.MeshStandardMaterial({ color: 0x84161b, roughness: 0.35, metalness: 0.25 });
  const crystal = new THREE.MeshStandardMaterial({
    color: 0x3b76a8,
    roughness: 0.16,
    metalness: 0.45,
    emissive: 0x102842,
    emissiveIntensity: 0.35,
  });

  // Stylized Lotus petal base
  const stemBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.16, 20), crimson);
  stemBase.position.y = 0.08;
  g.add(stemBase);

  for (let i = 0; i < 8; i++) {
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.36, 4), gold);
    const a = (i * Math.PI) / 4;
    petal.position.set(Math.cos(a) * 0.24, 0.28, Math.sin(a) * 0.24);
    petal.rotation.z = -Math.cos(a) * 0.55;
    petal.rotation.x = Math.sin(a) * 0.55;
    g.add(petal);
  }

  // Stylized Globe + orbiting integration rings (ASEAN, APEC, WTO, UN)
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), crystal);
  globe.position.y = 0.72;
  globe.castShadow = true;
  g.add(globe);

  const ringAngles = [
    [0.5, 0.2, 0],
    [-0.6, 0.5, 0.3],
    [1.1, -0.3, 0.7],
  ];
  for (const [rx, ry, rz] of ringAngles) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.015, 10, 40), gold);
    ring.position.y = 0.72;
    ring.rotation.set(rx, ry, rz);
    g.add(ring);
  }

  // Rising golden star crowning the sculpture
  const crownStar = makeStarMesh(0.11, 0.045, 0.028);
  crownStar.position.y = 1.24;
  g.add(crownStar);

  return g;
}

/**
 * 12. Trống đồng Đông Sơn – Ngọc Lũ (Mô hình 3D tái dựng)
 */
function buildTrongDongModel() {
  const g = new THREE.Group();
  const patinaBronze = new THREE.MeshStandardMaterial({ color: 0x7c673b, roughness: 0.42, metalness: 0.78 });
  const brightBronze = new THREE.MeshStandardMaterial({ color: 0xc8a14c, roughness: 0.3, metalness: 0.86 });

  // Classic Dong Son drum profile (flared foot -> waist -> bulbous shoulder -> overhanging tympanum)
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.28, 32), patinaBronze);
  foot.position.y = 0.14;
  foot.castShadow = true;
  g.add(foot);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.36, 0.22, 32), patinaBronze);
  waist.position.y = 0.39;
  g.add(waist);

  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.36, 0.22, 32), patinaBronze);
  shoulder.position.y = 0.61;
  shoulder.castShadow = true;
  g.add(shoulder);

  // Sculpted tympanum top with painted sun & concentric Dong Son motifs
  const topCanvas = document.createElement('canvas');
  topCanvas.width = 512;
  topCanvas.height = 512;
  const ctx = topCanvas.getContext('2d');
  ctx.fillStyle = '#8b7341';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#e6c56e';
  for (const r of [68, 108, 152, 196, 234]) {
    ctx.lineWidth = r === 234 ? 6 : 3;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // 14-ray central sun star
  ctx.fillStyle = '#f0cf78';
  ctx.beginPath();
  for (let i = 0; i < 28; i++) {
    const r = i % 2 === 0 ? 64 : 26;
    const a = (i * Math.PI) / 14;
    const x = 256 + Math.cos(a) * r;
    const y = 256 + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  const topTex = new THREE.CanvasTexture(topCanvas);
  topTex.colorSpace = THREE.SRGBColorSpace;
  const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.35, metalness: 0.78 });
  const tympanum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.51, 0.5, 0.04, 36),
    [brightBronze, topMat, patinaBronze]
  );
  tympanum.position.y = 0.74;
  g.add(tympanum);

  // Four pairs of braided bronze handles
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.015, 8, 16, Math.PI), brightBronze);
    handle.position.set(Math.cos(a) * 0.41, 0.54, Math.sin(a) * 0.41);
    handle.rotation.y = -a + Math.PI / 2;
    handle.rotation.z = -Math.PI / 2;
    g.add(handle);
  }

  return g;
}

/**
 * 13. Cột cờ Nghi lễ & Lá cờ Đỏ Sao Vàng Cách mạng tháng Tám 1945 (Mô hình 3D tái dựng)
 */
function buildCoDoSaoVangModel() {
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: 0xc9c0b2, roughness: 0.52 });
  const crimson = new THREE.MeshStandardMaterial({ color: 0xae151a, roughness: 0.65 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0xd4aa4f, roughness: 0.28, metalness: 0.85 });

  // Stepped ceremonial flag pedestal
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.95), stone);
  step1.position.y = 0.07;
  g.add(step1);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.68), crimson);
  step2.position.y = 0.25;
  g.add(step2);

  // Tall brass flagpole
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 1.95, 14), bronze);
  pole.position.y = 1.24;
  pole.castShadow = true;
  g.add(pole);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), bronze);
  finial.position.y = 2.24;
  g.add(finial);

  // Gently waved crimson banner (segmented cloth)
  const flagGroup = new THREE.Group();
  flagGroup.position.set(0.02, 1.88, 0);
  const panel1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.018), crimson);
  panel1.position.set(0.23, 0, 0);
  panel1.castShadow = true;
  flagGroup.add(panel1);

  const panel2 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.018), crimson);
  panel2.position.set(0.66, 0, 0.04);
  panel2.rotation.y = -0.18;
  panel2.castShadow = true;
  flagGroup.add(panel2);

  const star = makeStarMesh(0.15, 0.06, 0.028);
  star.position.set(0.44, 0, 0.012);
  flagGroup.add(star);

  g.add(flagGroup);
  return g;
}

/**
 * 14. Máy in đá / Bàn in Báo Cứu Quốc 1945 (Mô hình 3D tái dựng)
 */
function buildMayInCuuQuocModel() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x5c3a22, roughness: 0.7 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x26282a, roughness: 0.45, metalness: 0.72 });
  const paper = new THREE.MeshStandardMaterial({ color: 0xefe7d3, roughness: 0.88 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0xc29845, roughness: 0.32, metalness: 0.8 });

  // Heavy timber press table
  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.76), wood);
  tabletop.position.y = 0.52;
  tabletop.castShadow = true;
  g.add(tabletop);

  for (const sx of [-0.52, 0.52]) {
    for (const sz of [-0.32, 0.32]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.52, 0.07), wood);
      leg.position.set(sx, 0.26, sz);
      g.add(leg);
    }
  }

  // Cast-iron hand-press arch & screw platen
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.1), iron);
  leftPost.position.set(-0.36, 0.86, 0);
  g.add(leftPost);
  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.1), iron);
  rightPost.position.set(0.36, 0.86, 0);
  g.add(rightPost);
  const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.1, 0.12), iron);
  crossBeam.position.set(0, 1.18, 0);
  g.add(crossBeam);

  const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.45, 12), bronze);
  screw.position.set(0, 1.0, 0);
  g.add(screw);
  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.58, 10), iron);
  lever.rotation.z = Math.PI / 2;
  lever.position.set(0.18, 1.24, 0.06);
  g.add(lever);

  const platen = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.42), iron);
  platen.position.set(0, 0.76, 0);
  g.add(platen);

  // Printed newspaper sheets ("CỨU QUỐC") stacked beside the press bed
  const sheetCanvas = document.createElement('canvas');
  sheetCanvas.width = 256;
  sheetCanvas.height = 192;
  const ctx = sheetCanvas.getContext('2d');
  ctx.fillStyle = '#efe5cf';
  ctx.fillRect(0, 0, 256, 192);
  ctx.fillStyle = '#7a1419';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CỨU QUỐC', 128, 46);
  ctx.fillStyle = '#222';
  ctx.fillRect(20, 58, 216, 3);
  for (let y = 76; y < 176; y += 16) {
    ctx.fillRect(22, y, 96, 5);
    ctx.fillRect(136, y, 98, 5);
  }
  const sheetTex = new THREE.CanvasTexture(sheetCanvas);
  sheetTex.colorSpace = THREE.SRGBColorSpace;
  const stack = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.06, 0.24),
    [paper, paper, new THREE.MeshStandardMaterial({ map: sheetTex, roughness: 0.85 }), paper, paper, paper]
  );
  stack.position.set(0.38, 0.59, 0.2);
  stack.rotation.y = -0.18;
  g.add(stack);

  // Ink roller
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.28, 12), iron);
  roller.rotation.x = Math.PI / 2;
  roller.position.set(-0.42, 0.6, 0.16);
  g.add(roller);

  return g;
}

/**
 * 15. Bom ba càng Cảm tử quân Hà Nội 1946 (Mô hình 3D tái dựng)
 */
function buildBomBaCangModel() {
  const g = new THREE.Group();
  const darkOlive = new THREE.MeshStandardMaterial({ color: 0x3b442d, roughness: 0.55, metalness: 0.45 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x4b4e50, roughness: 0.42, metalness: 0.72 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x6f4c2c, roughness: 0.76 });
  const velvet = new THREE.MeshStandardMaterial({ color: 0x521216, roughness: 0.9 });

  // Museum cradle base
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.56), velvet);
  board.position.y = 0.03;
  g.add(board);

  for (const cx of [-0.34, 0.34]) {
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.22), wood);
    cradle.position.set(cx, 0.12, 0);
    g.add(cradle);
  }

  // Tilted lunge mine assembly (long wooden handle + shaped-charge cone + 3 contact prongs)
  const mine = new THREE.Group();
  mine.position.set(-0.08, 0.26, 0);
  mine.rotation.z = 0.08;

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.92, 12), wood);
  pole.rotation.z = Math.PI / 2;
  pole.position.x = -0.12;
  mine.add(pole);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.032, 0.14, 12), steel);
  collar.rotation.z = Math.PI / 2;
  collar.position.x = 0.34;
  mine.add(collar);

  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 20), darkOlive);
  cone.rotation.z = Math.PI / 2;
  cone.position.x = 0.52;
  cone.castShadow = true;
  mine.add(cone);

  // Three iconic front prongs
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.17, 8), steel);
    prong.rotation.z = Math.PI / 2;
    prong.position.set(0.75, Math.sin(a) * 0.12, Math.cos(a) * 0.12);
    mine.add(prong);
  }

  g.add(mine);
  return g;
}

/**
 * 16. Sa bàn Địa hình Lòng chảo Điện Biên Phủ 1954 (Mô hình 3D tái dựng)
 */
function buildSaBanDbpModel() {
  const g = new THREE.Group();
  const valleyMat = new THREE.MeshStandardMaterial({ color: 0x5f6b47, roughness: 0.85 });
  const hillMat = new THREE.MeshStandardMaterial({ color: 0x455233, roughness: 0.88 });
  const riverMat = new THREE.MeshStandardMaterial({ color: 0x356484, roughness: 0.28, metalness: 0.2 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xb81a20, emissive: 0x44080a, roughness: 0.4 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.35, metalness: 0.8 });

  // Framed relief base
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 1.55), bronzeMat);
  frame.position.y = 0.04;
  g.add(frame);

  const basin = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.06, 1.44), valleyMat);
  basin.position.y = 0.08;
  g.add(basin);

  // Surrounding mountain ring of Muong Thanh basin
  const peaks = [
    [-0.78, -0.52, 0.36, 0.34], [-0.28, -0.58, 0.34, 0.3], [0.35, -0.56, 0.38, 0.36], [0.78, -0.45, 0.35, 0.32],
    [-0.82, 0.02, 0.34, 0.28], [0.82, 0.08, 0.38, 0.35],
    [-0.74, 0.52, 0.36, 0.32], [-0.15, 0.56, 0.35, 0.28], [0.55, 0.52, 0.38, 0.34],
  ];
  for (const [px, pz, r, h] of peaks) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), hillMat);
    m.position.set(px, 0.1 + h / 2, pz);
    m.castShadow = true;
    g.add(m);
  }

  // Nam Rom river ribbon & Muong Thanh airstrip
  const river = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 1.38), riverMat);
  river.position.set(0.08, 0.115, 0);
  river.rotation.y = 0.14;
  g.add(river);

  const runway = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.02, 0.62),
    new THREE.MeshStandardMaterial({ color: 0x7c776e, roughness: 0.75 })
  );
  runway.position.set(-0.14, 0.116, -0.06);
  g.add(runway);

  // Red tactical markers for Him Lam, Doc Lap, Doi A1, and De Castries HQ
  const strongpoints = [
    [0.34, 0.18, -0.32], // Him Lam
    [-0.18, 0.18, -0.4], // Độc Lập
    [0.24, 0.22, 0.14],  // Đồi A1
    [-0.02, 0.19, 0.06], // Hầm Đờ Cát
  ];
  for (const [sx, sy, sz] of strongpoints) {
    const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.09, 12), crimsonMat);
    marker.position.set(sx, sy, sz);
    g.add(marker);
  }

  // Victory flag on central HQ
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 8), bronzeMat);
  flagPole.position.set(-0.02, 0.32, 0.06);
  g.add(flagPole);
  const vFlag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.01), crimsonMat);
  vFlag.position.set(0.06, 0.42, 0.06);
  g.add(vFlag);

  return g;
}

/**
 * 17. Xe tải vận tải quân sự Đường Trường Sơn – ZIL-157 (Mô hình 3D tái dựng)
 */
function buildXeTaiTruongSonModel() {
  const g = new THREE.Group();
  const olive = new THREE.MeshStandardMaterial({ color: 0x3e4d31, roughness: 0.62, metalness: 0.32 });
  const canvasMat = new THREE.MeshStandardMaterial({ color: 0x5c6348, roughness: 0.88 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.88 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x2a2d2b, roughness: 0.5, metalness: 0.65 });

  // Chassis rails
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.12, 0.66), steel);
  chassis.position.set(0, 0.26, 0);
  g.add(chassis);

  // 6x6 rugged military wheels (3 axles)
  for (const wx of [-0.72, -0.32, 0.62]) {
    for (const wz of [-0.39, 0.39]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 16), tireMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.22, wz);
      wheel.castShadow = true;
      g.add(wheel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 12), olive);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.22, wz);
      g.add(hub);
    }
  }

  // Long engine hood & front cab (evoking "Tiểu đội xe không kính")
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.58), olive);
  hood.position.set(0.66, 0.49, 0);
  hood.castShadow = true;
  g.add(hood);

  const cabLower = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.72), olive);
  cabLower.position.set(0.18, 0.5, 0);
  g.add(cabLower);

  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.72), olive);
  cabRoof.position.set(0.18, 0.9, 0);
  g.add(cabRoof);

  // Open windshield pillars
  for (const pz of [-0.33, 0.33]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.04), olive);
    pillar.position.set(0.38, 0.76, pz);
    g.add(pillar);
    const backPillar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.05), olive);
    backPillar.position.set(-0.02, 0.76, pz);
    g.add(backPillar);
  }

  // Cargo bed with arched canvas canopy
  const cargoBed = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.3, 0.78), olive);
  cargoBed.position.set(-0.56, 0.47, 0);
  cargoBed.castShadow = true;
  g.add(cargoBed);

  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.39, 1.12, 14, 1, false, 0, Math.PI), canvasMat);
  canopy.rotation.z = Math.PI / 2;
  canopy.rotation.x = Math.PI / 2;
  canopy.position.set(-0.56, 0.64, 0);
  canopy.castShadow = true;
  g.add(canopy);

  // Headlights
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffe4a8, emissive: 0x554218 });
  for (const lz of [-0.24, 0.24]) {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 10), lampMat);
    lamp.rotation.z = Math.PI / 2;
    lamp.position.set(0.98, 0.44, lz);
    g.add(lamp);
  }

  return g;
}

/**
 * 18. Máy bay tiêm kích MiG-21 số hiệu 4324 (Mô hình 3D tái dựng)
 */
function buildMig21Model() {
  const g = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({ color: 0xc2c7cc, roughness: 0.28, metalness: 0.78 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x454b52, roughness: 0.42, metalness: 0.72 });
  const canopyGlass = new THREE.MeshStandardMaterial({ color: 0x223b52, roughness: 0.14, metalness: 0.65 });
  const greenCone = new THREE.MeshStandardMaterial({ color: 0x2f5e3a, roughness: 0.45 });
  const crimson = new THREE.MeshStandardMaterial({ color: 0xb3191e, roughness: 0.45 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.3, metalness: 0.85 });

  // Angled museum display pylon
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.08, 20), bronze);
  standBase.position.y = 0.04;
  g.add(standBase);
  const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.62, 12), bronze);
  pylon.position.set(0, 0.34, 0);
  pylon.rotation.z = -0.18;
  g.add(pylon);

  // Climbing MiG-21 jet group
  const jet = new THREE.Group();
  jet.position.set(0, 0.72, 0);
  jet.rotation.z = 0.22;
  jet.rotation.x = -0.1;

  // Tubular supersonic fuselage
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 1.95, 20), silver);
  fuselage.rotation.z = -Math.PI / 2;
  fuselage.castShadow = true;
  jet.add(fuselage);

  // Iconic green nose shock cone inside air intake
  const noseCone = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24, 16), greenCone);
  noseCone.rotation.z = -Math.PI / 2;
  noseCone.position.x = 1.04;
  jet.add(noseCone);

  // Afterburner nozzle
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.22, 16), darkMetal);
  nozzle.rotation.z = -Math.PI / 2;
  nozzle.position.x = -1.04;
  jet.add(nozzle);

  // Dorsal spine & bubble cockpit canopy
  const spine = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.09, 0.09), silver);
  spine.position.set(-0.22, 0.12, 0);
  jet.add(spine);

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), canopyGlass);
  canopy.scale.set(2.2, 0.72, 0.78);
  canopy.position.set(0.36, 0.11, 0);
  jet.add(canopy);

  // Delta wings (extruded triangular wings)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.34, 0.1);
  wingShape.lineTo(-0.46, 0.72);
  wingShape.lineTo(-0.56, 0.72);
  wingShape.lineTo(-0.52, 0.1);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.024, bevelEnabled: false });

  const rightWing = new THREE.Mesh(wingGeo, silver);
  rightWing.rotation.x = Math.PI / 2;
  rightWing.position.set(0, 0.0, 0);
  rightWing.castShadow = true;
  jet.add(rightWing);

  const leftWing = new THREE.Mesh(wingGeo, silver);
  leftWing.rotation.x = -Math.PI / 2;
  leftWing.position.set(0, 0.024, 0);
  leftWing.castShadow = true;
  jet.add(leftWing);

  // Swept vertical tail fin
  const finShape = new THREE.Shape();
  finShape.moveTo(-0.44, 0.1);
  finShape.lineTo(-0.92, 0.56);
  finShape.lineTo(-1.02, 0.56);
  finShape.lineTo(-0.94, 0.1);
  finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.024, bevelEnabled: false }), silver);
  fin.position.z = -0.012;
  jet.add(fin);

  // Horizontal tailplanes
  for (const s of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.018, 0.34), silver);
    tail.position.set(-0.84, 0, s * 0.24);
    tail.rotation.y = s * -0.45;
    jet.add(tail);
  }

  // Red star roundels on wings + tail
  for (const s of [-1, 1]) {
    const roundel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.032, 16), crimson);
    roundel.position.set(-0.28, 0.015, s * 0.44);
    jet.add(roundel);
  }

  g.add(jet);
  return g;
}

/**
 * 19. Nhà giàn DK1 trên thềm lục địa phía Nam (Mô hình 3D tái dựng)
 */
function buildNhaGianDk1Model() {
  const g = new THREE.Group();
  const seaMat = new THREE.MeshStandardMaterial({ color: 0x123e61, roughness: 0.2, metalness: 0.35 });
  const steelBlue = new THREE.MeshStandardMaterial({ color: 0x2e5b88, roughness: 0.45, metalness: 0.62 });
  const deckGrey = new THREE.MeshStandardMaterial({ color: 0x5c6670, roughness: 0.6 });
  const wallWhite = new THREE.MeshStandardMaterial({ color: 0xeeeae2, roughness: 0.45 });
  const yellowH = new THREE.MeshStandardMaterial({ color: 0xe6b938, roughness: 0.35 });
  const crimson = new THREE.MeshStandardMaterial({ color: 0xa8191e, roughness: 0.55 });

  // Ocean slab base
  const ocean = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 1.35), seaMat);
  ocean.position.y = 0.06;
  g.add(ocean);

  // 4 steel jacket legs rising out of East Sea + diagonal cross-bracing
  const legPos = [
    [-0.44, -0.36], [0.44, -0.36],
    [-0.44, 0.36], [0.44, 0.36],
  ];
  for (const [lx, lz] of legPos) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.86, 12), steelBlue);
    leg.position.set(lx, 0.52, lz);
    leg.castShadow = true;
    g.add(leg);
  }
  // Horizontal brace frame
  const braceX1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.035, 0.035), steelBlue);
  braceX1.position.set(0, 0.46, -0.36);
  g.add(braceX1);
  const braceX2 = braceX1.clone();
  braceX2.position.z = 0.36;
  g.add(braceX2);

  // Main offshore steel platform deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 1.02), deckGrey);
  deck.position.y = 0.96;
  deck.castShadow = true;
  g.add(deck);

  // Two-story living & command quarters
  const quarters = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.64), wallWhite);
  quarters.position.set(-0.22, 1.22, 0);
  quarters.castShadow = true;
  g.add(quarters);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.05, 0.68), steelBlue);
  roof.position.set(-0.22, 1.46, 0);
  g.add(roof);

  // Helipad ("H") on starboard wing
  const helipad = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.56), deckGrey);
  helipad.position.set(0.36, 1.02, 0);
  g.add(helipad);
  const hRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.014, 8, 24), yellowH);
  hRing.rotation.x = Math.PI / 2;
  hRing.position.set(0.36, 1.045, 0);
  g.add(hRing);

  // Communications mast & Vietnamese National Flag flying proudly atop DK1
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.58, 8), wallWhite);
  mast.position.set(-0.22, 1.75, 0);
  g.add(mast);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.012), crimson);
  flag.position.set(-0.08, 1.94, 0);
  g.add(flag);
  const star = makeStarMesh(0.042, 0.018, 0.016);
  star.position.set(-0.08, 1.94, 0);
  g.add(star);

  return g;
}

/**
 * 20. Tượng đài "Vòng tròn bất tử" Gạc Ma 14/3/1988 (Mô hình 3D tái dựng)
 */
function buildGacMaMonumentModel() {
  const g = new THREE.Group();
  const granite = new THREE.MeshStandardMaterial({ color: 0x3b424b, roughness: 0.42, metalness: 0.18 });
  const whiteMarble = new THREE.MeshStandardMaterial({ color: 0xe6e2da, roughness: 0.36, metalness: 0.1 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.3, metalness: 0.85 });
  const crimson = new THREE.MeshStandardMaterial({ color: 0x99181d, roughness: 0.5 });

  // Circular stepped memorial plaza base
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.1, 32), granite);
  step1.position.y = 0.05;
  g.add(step1);
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.1, 32), whiteMarble);
  step2.position.y = 0.15;
  g.add(step2);

  // Iconic soaring Memorial Arch ("Vòng tròn bất tử")
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.052, 14, 36, Math.PI * 1.15), whiteMarble);
  arch.position.set(0, 0.62, -0.06);
  arch.rotation.z = -0.24;
  arch.castShadow = true;
  g.add(arch);

  // Inner golden commemorative ring
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 10, 32), bronze);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = 0.22;
  g.add(innerRing);

  // Stylized circle of defending sailors holding up the national flag at the center
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const fig = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.34, 10), bronze);
    fig.position.set(Math.cos(a) * 0.16, 0.37, Math.sin(a) * 0.16);
    fig.castShadow = true;
    g.add(fig);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), bronze);
    head.position.set(Math.cos(a) * 0.16, 0.58, Math.sin(a) * 0.16);
    g.add(head);
  }

  // Flag rising firmly above the immortal circle
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.92, 8), bronze);
  pole.position.set(0, 0.66, 0);
  g.add(pole);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.014), crimson);
  flag.position.set(0.16, 1.0, 0);
  g.add(flag);
  const star = makeStarMesh(0.055, 0.022, 0.018);
  star.position.set(0.16, 1.0, 0);
  g.add(star);

  return g;
}

/**
 * 21. Mô hình Cầu dây văng 5 trụ tháp Nhật Tân (Mô hình 3D tái dựng)
 */
function buildCauNhatTanModel() {
  const g = new THREE.Group();
  const riverMat = new THREE.MeshStandardMaterial({ color: 0x265475, roughness: 0.25, metalness: 0.25 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x3b3f44, roughness: 0.6 });
  const pylonWhite = new THREE.MeshStandardMaterial({ color: 0xedeae3, roughness: 0.38, metalness: 0.15 });
  const cableGold = new THREE.MeshStandardMaterial({ color: 0xd9b35a, roughness: 0.3, metalness: 0.8 });

  // Red River water slab
  const river = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.06, 0.85), riverMat);
  river.position.y = 0.03;
  g.add(river);

  // Bridge roadway deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 0.28), deckMat);
  deck.position.y = 0.26;
  deck.castShadow = true;
  g.add(deck);

  // 5 iconic diamond A-frame towers symbolizing the 5 historic gates of Hanoi
  const towerXs = [-0.92, -0.46, 0.0, 0.46, 0.92];
  for (const tx of towerXs) {
    // Concrete pier below deck
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.3), pylonWhite);
    pier.position.set(tx, 0.14, 0);
    g.add(pier);

    // Twin inclined pylon legs forming diamond A-frame
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.62, 0.042), pylonWhite);
      leg.position.set(tx, 0.54, s * 0.1);
      leg.rotation.x = s * 0.24;
      leg.castShadow = true;
      g.add(leg);
    }
    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.06), pylonWhite);
    crown.position.set(tx, 0.86, 0);
    g.add(crown);

    // Harp cable stays fanning down to deck on both sides
    for (const dir of [-1, 1]) {
      for (let c = 1; c <= 3; c++) {
        const p1 = new THREE.Vector3(tx, 0.84 - c * 0.08, 0);
        const p2 = new THREE.Vector3(tx + dir * (c * 0.072), 0.28, 0);
        const dist = p1.distanceTo(p2);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, dist, 5), cableGold);
        cable.position.copy(p1).add(p2).multiplyScalar(0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
        g.add(cable);
      }
    }
  }

  return g;
}

/**
 * 22. Tàu ngầm Kilo 636 số hiệu 182 Hà Nội (Mô hình 3D tái dựng)
 */
function buildTauNgamKiloModel() {
  const g = new THREE.Group();
  const hullBlack = new THREE.MeshStandardMaterial({ color: 0x1d2126, roughness: 0.34, metalness: 0.55 });
  const redKeel = new THREE.MeshStandardMaterial({ color: 0x732024, roughness: 0.5 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.28, metalness: 0.86 });

  // Twin brass museum display cradles
  for (const cx of [-0.52, 0.52]) {
    const cradle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.048, 0.16, 10), brass);
    cradle.position.set(cx, 0.08, 0);
    g.add(cradle);
  }

  // Teardrop Kilo 636 pressure hull
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.45, 22), hullBlack);
  body.rotation.z = Math.PI / 2;
  body.position.set(0.02, 0.32, 0);
  body.castShadow = true;
  g.add(body);

  // Rounded bow nose
  const bow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), hullBlack);
  bow.scale.set(1.6, 1.0, 1.0);
  bow.position.set(0.74, 0.32, 0);
  g.add(bow);

  // Tapered stern cone
  const stern = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.58, 20), hullBlack);
  stern.rotation.z = Math.PI / 2;
  stern.position.set(-0.98, 0.32, 0);
  g.add(stern);

  // Subtle lower anti-fouling red belly strip
  const belly = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.04, 0.18), redKeel);
  belly.position.set(0.02, 0.17, 0);
  g.add(belly);

  // Conning tower (sail) with periscope & radar masts
  const sail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.12), hullBlack);
  sail.position.set(0.24, 0.54, 0);
  sail.castShadow = true;
  g.add(sail);

  for (const [mx, mh] of [[0.32, 0.22], [0.22, 0.18], [0.14, 0.14]]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, mh, 8), brass);
    mast.position.set(mx, 0.67 + mh / 2, 0);
    g.add(mast);
  }

  // Cruciform stern stabilizers & 7-blade brass propeller
  const rudderV = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.36, 0.02), hullBlack);
  rudderV.position.set(-1.08, 0.32, 0);
  g.add(rudderV);
  const rudderH = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.34), hullBlack);
  rudderH.position.set(-1.08, 0.32, 0);
  g.add(rudderH);

  const propHub = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.08, 12), brass);
  propHub.rotation.z = Math.PI / 2;
  propHub.position.set(-1.26, 0.32, 0);
  g.add(propHub);

  return g;
}

function buildFallbackSculpture() {
  const g = new THREE.Group();
  const mesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.4),
    new THREE.MeshStandardMaterial({ color: 0xc69c47, metalness: 0.7, roughness: 0.3 })
  );
  mesh.position.y = 0.5;
  g.add(mesh);
  return g;
}
