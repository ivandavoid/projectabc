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
    case 'canon_ft_pistol':
      return buildCanonFtAndPistolModel();
    case 'polpot_compass':
      return buildPolPotCompassModel();
    case 'typewriter_341':
      return buildTypewriter341Model();
    case 'renault_juvaquatre':
      return buildRenaultJuvaquatreModel();
    case 'duong_kach_menh':
      return buildDuongKachMenhModel();
    case 'tien_quan_ca':
      return buildTienQuanCaModel();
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

/**
 * 23. Súng ngắn (hiện vật tĩnh bảo tàng) và Máy ảnh film Canon FT — Trung úy Triệu Xuân Hòa
 * Tiểu đoàn Trinh sát 47, Phòng Quân báo Mặt trận 479 (2/1978 – 7/1989)
 */
function buildCanonFtAndPistolModel() {
  const g = new THREE.Group();

  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x3b1216, roughness: 0.9, metalness: 0.02 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89d47, roughness: 0.28, metalness: 0.82 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.22, metalness: 0.88 });
  const leatherBlackMat = new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.72, metalness: 0.08 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.42, metalness: 0.72 });
  const lensGlassMat = new THREE.MeshStandardMaterial({ color: 0x16293d, roughness: 0.08, metalness: 0.4 });
  const woodGripMat = new THREE.MeshStandardMaterial({ color: 0x5c3620, roughness: 0.62, metalness: 0.06 });
  const holsterMat = new THREE.MeshStandardMaterial({ color: 0x4b2f1c, roughness: 0.75, metalness: 0.05 });

  // Museum velvet display tray
  const trayBase = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.045, 0.72), brassMat);
  trayBase.position.y = 0.0225;
  g.add(trayBase);
  const velvet = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.025, 0.66), velvetMat);
  velvet.position.y = 0.052;
  g.add(velvet);

  // --- LEFT SIDE: Classic 1966 Canon FT 35mm Film SLR Camera ---
  const cam = new THREE.Group();
  cam.position.set(-0.27, 0.065, 0.04);
  cam.rotation.y = 0.16;

  // Main black leatherette chassis body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.14), leatherBlackMat);
  body.position.y = 0.125;
  body.castShadow = true;
  cam.add(body);

  // Satin-chrome top & bottom plates (signature Canon FT look)
  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.425, 0.045, 0.146), chromeMat);
  topPlate.position.y = 0.235;
  cam.add(topPlate);
  const botPlate = new THREE.Mesh(new THREE.BoxGeometry(0.425, 0.026, 0.146), chromeMat);
  botPlate.position.y = 0.015;
  cam.add(botPlate);

  // Angular pentaprism viewfinder housing + front CANON FT badge
  const prismShape = new THREE.Shape();
  prismShape.moveTo(-0.095, 0);
  prismShape.lineTo(0.095, 0);
  prismShape.lineTo(0.065, 0.085);
  prismShape.lineTo(-0.065, 0.085);
  prismShape.closePath();
  const prismGeo = new THREE.ExtrudeGeometry(prismShape, { depth: 0.15, bevelEnabled: false });
  prismGeo.center();
  const prism = new THREE.Mesh(prismGeo, chromeMat);
  prism.position.set(0, 0.292, -0.005);
  cam.add(prism);

  // Crisp CANON FT nameplate texture on front of pentaprism
  const plateCanvas = document.createElement('canvas');
  plateCanvas.width = 256;
  plateCanvas.height = 64;
  const pctx = plateCanvas.getContext('2d');
  pctx.fillStyle = '#1c1d20';
  pctx.fillRect(0, 0, 256, 64);
  pctx.fillStyle = '#e5e8ec';
  pctx.font = '700 34px Georgia, serif';
  pctx.textAlign = 'center';
  pctx.fillText('Canon FT', 128, 44);
  const plateTex = new THREE.CanvasTexture(plateCanvas);
  plateTex.colorSpace = THREE.SRGBColorSpace;
  const nameplate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.11, 0.032),
    new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.35 })
  );
  nameplate.position.set(0, 0.285, 0.072);
  cam.add(nameplate);

  // Canon FL 50mm multi-step detachable lens barrel
  const mountRing = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.092, 0.032, 28), chromeMat);
  mountRing.rotation.x = Math.PI / 2;
  mountRing.position.set(0, 0.135, 0.084);
  cam.add(mountRing);

  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.084, 0.125, 28), darkMetalMat);
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0.135, 0.155);
  lensBarrel.castShadow = true;
  cam.add(lensBarrel);

  const focusRing = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.026, 28), chromeMat);
  focusRing.rotation.x = Math.PI / 2;
  focusRing.position.set(0, 0.135, 0.185);
  cam.add(focusRing);

  const frontRim = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.082, 0.022, 28), darkMetalMat);
  frontRim.rotation.x = Math.PI / 2;
  frontRim.position.set(0, 0.135, 0.222);
  cam.add(frontRim);

  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.012, 24), lensGlassMat);
  glass.rotation.x = Math.PI / 2;
  glass.position.set(0, 0.135, 0.228);
  cam.add(glass);

  // Top controls: rewind crank (left), shutter dial + film advance lever (right)
  const rewindKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.036, 18), chromeMat);
  rewindKnob.position.set(-0.155, 0.275, 0);
  cam.add(rewindKnob);

  const shutterDial = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.026, 18), darkMetalMat);
  shutterDial.position.set(0.115, 0.27, 0.01);
  cam.add(shutterDial);

  const windLever = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.012, 0.022), chromeMat);
  windLever.position.set(0.165, 0.272, -0.02);
  windLever.rotation.y = 0.28;
  cam.add(windLever);

  const shutterBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.028, 14), chromeMat);
  shutterBtn.position.set(0.16, 0.278, 0.026);
  cam.add(shutterBtn);

  // Coiled 35mm film canister resting beside camera
  const filmCan = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.085, 18), brassMat);
  filmCan.position.set(-0.26, 0.045, 0.16);
  cam.add(filmCan);

  g.add(cam);

  // --- RIGHT SIDE: Static Historical Sidearm Silhouette on Brass Museum Cradles (non-functional artifact) ---
  const pistolGroup = new THREE.Group();
  pistolGroup.position.set(0.28, 0.065, 0.02);
  pistolGroup.rotation.y = -0.18;

  // Two brass display cradles supporting the static museum piece
  for (const cx of [-0.12, 0.1]) {
    const cradlePost = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.12, 10), brassMat);
    cradlePost.position.set(cx, 0.06, 0);
    pistolGroup.add(cradlePost);
    const cradleFork = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.022, 0.055), brassMat);
    cradleFork.position.set(cx, 0.12, 0);
    pistolGroup.add(cradleFork);
  }

  // Static sculpted historical service sidearm profile (solid blued-steel silhouette + wooden grip)
  const slide = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.056, 0.044), darkMetalMat);
  slide.position.set(0.0, 0.21, 0);
  slide.castShadow = true;
  pistolGroup.add(slide);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.036, 0.042), darkMetalMat);
  frame.position.set(-0.02, 0.168, 0);
  pistolGroup.add(frame);

  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.15, 0.048), woodGripMat);
  grip.position.set(-0.125, 0.105, 0);
  grip.rotation.z = -0.24;
  grip.castShadow = true;
  pistolGroup.add(grip);

  const guard = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.006, 8, 18, Math.PI), darkMetalMat);
  guard.position.set(-0.02, 0.145, 0);
  guard.rotation.z = Math.PI;
  pistolGroup.add(guard);

  // Vintage stitched brown leather holster resting flat behind the cradles
  const holster = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.048, 0.14), holsterMat);
  holster.position.set(0.02, 0.026, -0.17);
  holster.rotation.y = 0.12;
  pistolGroup.add(holster);

  g.add(pistolGroup);
  return g;
}

/**
 * 24. La bàn thu được từ quân Pol Pot (Người thu được: Đồng chí Nguyễn Minh, 01/05/1978)
 */
function buildPolPotCompassModel() {
  const g = new THREE.Group();

  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x362317, roughness: 0.55, metalness: 0.08 });
  const oliveMetal = new THREE.MeshStandardMaterial({ color: 0x3b4430, roughness: 0.48, metalness: 0.55 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.3, metalness: 0.82 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf4ff,
    roughness: 0.06,
    metalness: 0.0,
    transparent: true,
    opacity: 0.24,
  });

  // Angled museum wooden display stand
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.62), walnutMat);
  standBase.position.y = 0.025;
  g.add(standBase);

  const cradle = new THREE.Group();
  cradle.position.set(0, 0.18, 0.02);
  cradle.rotation.x = 0.48; // Tilted toward viewer so compass rose is immediately readable

  // Main folding military lensatic compass lower housing
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.42), oliveMetal);
  body.castShadow = true;
  cradle.add(body);

  // Milled rotating brass azimuth bezel
  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.172, 0.045, 36), brassMat);
  bezel.position.set(0, 0.048, 0.01);
  cradle.add(bezel);

  // High-DPI vintage military compass dial CanvasTexture
  const dc = document.createElement('canvas');
  dc.width = 512;
  dc.height = 512;
  const ctx = dc.getContext('2d');
  ctx.fillStyle = '#151814';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#d4c89e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(256, 256, 232, 0, Math.PI * 2);
  ctx.stroke();

  // Degree tick marks around outer ring
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180;
    const rOuter = 228;
    const rInner = deg % 30 === 0 ? 196 : deg % 10 === 0 ? 208 : 217;
    ctx.strokeStyle = deg % 90 === 0 ? '#f2c94c' : '#cfc49e';
    ctx.lineWidth = deg % 30 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(256 + Math.sin(rad) * rInner, 256 - Math.cos(rad) * rInner);
    ctx.lineTo(256 + Math.sin(rad) * rOuter, 256 - Math.cos(rad) * rOuter);
    ctx.stroke();
  }

  // Cardinal labels N / E / S / W
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 48px Georgia, serif';
  ctx.fillStyle = '#e04f4f';
  ctx.fillText('N', 256, 98);
  ctx.fillStyle = '#efe6cb';
  ctx.fillText('S', 256, 416);
  ctx.fillText('E', 414, 256);
  ctx.fillText('W', 98, 256);

  // Subtle compass rose cross
  ctx.strokeStyle = 'rgba(212, 175, 90, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 136);
  ctx.lineTo(256, 376);
  ctx.moveTo(136, 256);
  ctx.lineTo(376, 256);
  ctx.stroke();

  const dialTex = new THREE.CanvasTexture(dc);
  dialTex.colorSpace = THREE.SRGBColorSpace;
  const dialFace = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.012, 36),
    new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.45 })
  );
  dialFace.rotation.y = Math.PI / 2;
  dialFace.position.set(0, 0.068, 0.01);
  cradle.add(dialFace);

  // Physical 3D magnetic needle (red North tip + ivory South tail + brass center cap)
  const northNeedle = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.115, 4),
    new THREE.MeshStandardMaterial({ color: 0xc93030, roughness: 0.35 })
  );
  northNeedle.rotation.x = -Math.PI / 2;
  northNeedle.position.set(0, 0.08, -0.045);
  cradle.add(northNeedle);

  const southNeedle = new THREE.Mesh(
    new THREE.ConeGeometry(0.016, 0.105, 4),
    new THREE.MeshStandardMaterial({ color: 0xded5be, roughness: 0.4 })
  );
  southNeedle.rotation.x = Math.PI / 2;
  southNeedle.position.set(0, 0.08, 0.06);
  cradle.add(southNeedle);

  const pivotPin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.018, 12), brassMat);
  pivotPin.position.set(0, 0.082, 0.01);
  cradle.add(pivotPin);

  // Protective glass crystal
  const crystal = new THREE.Mesh(new THREE.CylinderGeometry(0.154, 0.154, 0.01, 32), glassMat);
  crystal.position.set(0, 0.09, 0.01);
  cradle.add(crystal);

  // Open hinged sighting cover lid with vertical sighting wire
  const lid = new THREE.Group();
  lid.position.set(0, 0.035, -0.21);
  lid.rotation.x = -1.25;

  const lidLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.34), oliveMetal);
  lidLeft.position.set(-0.11, 0, -0.17);
  lid.add(lidLeft);
  const lidRight = lidLeft.clone();
  lidRight.position.x = 0.11;
  lid.add(lidRight);
  const lidTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.022, 0.08), oliveMetal);
  lidTop.position.set(0, 0, -0.31);
  lid.add(lidTop);
  const sightWire = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.24, 6), brassMat);
  sightWire.rotation.x = Math.PI / 2;
  sightWire.position.set(0, 0.004, -0.17);
  lid.add(sightWire);
  cradle.add(lid);

  // Brass thumb loop at bottom hinge
  const thumbLoop = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.009, 8, 20), brassMat);
  thumbLoop.rotation.x = Math.PI / 2;
  thumbLoop.position.set(0, 0.01, 0.265);
  cradle.add(thumbLoop);

  g.add(cradle);
  return g;
}

/**
 * 25. Máy đánh chữ cơ Đoàn 341, Quân khu 4 (Nghĩa vụ quốc tế Campuchia, 1979–1989)
 */
function buildTypewriter341Model() {
  const g = new THREE.Group();

  const bodyEnamel = new THREE.MeshStandardMaterial({ color: 0x3b423c, roughness: 0.44, metalness: 0.42 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1d2022, roughness: 0.42, metalness: 0.65 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.2, metalness: 0.88 });
  const keyCapMat = new THREE.MeshStandardMaterial({ color: 0xeae1cf, roughness: 0.45, metalness: 0.06 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.85, metalness: 0.05 });

  // Cast iron base chassis
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.12, 0.72), bodyEnamel);
  base.position.set(0, 0.08, 0.02);
  base.castShadow = true;
  g.add(base);

  // Rubber feet
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [-0.28, 0.3]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.025, 12), rubberMat);
      foot.position.set(sx, 0.0125, sz);
      g.add(foot);
    }
  }

  // Upper rear hood enclosing ribbon spools & typebar basket
  const rearHood = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.22, 0.36), bodyEnamel);
  rearHood.position.set(0, 0.23, -0.15);
  rearHood.castShadow = true;
  g.add(rearHood);

  // Side wing cheeks framing the keyboard deck
  for (const sx of [-0.39, 0.39]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.42), bodyEnamel);
    cheek.position.set(sx, 0.17, 0.16);
    g.add(cheek);
  }

  // Semicircular typebar basket & ribbon guide
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.025, 24, 1, false, 0, Math.PI), darkMetal);
  basket.position.set(0, 0.26, -0.02);
  basket.rotation.y = Math.PI;
  g.add(basket);

  // Carriage & black rubber platen roller
  const carriageBar = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.075, 0.12), darkMetal);
  carriageBar.position.set(0, 0.36, -0.2);
  g.add(carriageBar);

  const platen = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.94, 24), rubberMat);
  platen.rotation.z = Math.PI / 2;
  platen.position.set(0, 0.405, -0.2);
  platen.castShadow = true;
  g.add(platen);

  // Left & right platen turn knobs
  for (const sx of [-0.53, 0.53]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.06, 18), darkMetal);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(sx, 0.405, -0.2);
    g.add(knob);
  }

  // Chrome paper bail bar & carriage return lever
  const paperBail = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.88, 10), chromeMat);
  paperBail.rotation.z = Math.PI / 2;
  paperBail.position.set(0, 0.445, -0.155);
  g.add(paperBail);

  const retLever = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.018, 0.22), chromeMat);
  retLever.position.set(-0.43, 0.445, -0.09);
  retLever.rotation.y = 0.22;
  g.add(retLever);

  // Vintage typed dispatch paper emerging from platen roller
  const docC = document.createElement('canvas');
  docC.width = 512;
  docC.height = 512;
  const dctx = docC.getContext('2d');
  dctx.fillStyle = '#efe4c8';
  dctx.fillRect(0, 0, 512, 512);
  dctx.fillStyle = '#242220';
  dctx.font = '700 26px "Courier New", monospace';
  dctx.textAlign = 'center';
  dctx.fillText('ĐOÀN 341 — QUÂN KHU 4', 256, 78);
  dctx.font = '600 20px "Courier New", monospace';
  dctx.fillText('NHIỆM VỤ QUỐC TẾ TẠI CAMPUCHIA', 256, 118);
  dctx.fillText('GIAI ĐOẠN 1979 – 1989', 256, 152);
  dctx.fillRect(96, 174, 320, 2);
  dctx.textAlign = 'left';
  dctx.font = '400 17px "Courier New", monospace';
  for (let line = 0; line < 7; line++) {
    dctx.fillStyle = 'rgba(36, 34, 32, 0.65)';
    dctx.fillRect(58, 212 + line * 32, 360 - (line % 3) * 45, 7);
  }
  const docTex = new THREE.CanvasTexture(docC);
  docTex.colorSpace = THREE.SRGBColorSpace;
  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.44),
    new THREE.MeshStandardMaterial({ map: docTex, roughness: 0.88, side: THREE.DoubleSide })
  );
  paper.position.set(0, 0.61, -0.25);
  paper.rotation.x = -0.22;
  g.add(paper);

  // 4 stepped rows of mechanical round keys + long spacebar
  const keyGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.018, 12);
  const rows = [
    { count: 10, y: 0.215, z: 0.045 },
    { count: 10, y: 0.19, z: 0.115 },
    { count: 9, y: 0.165, z: 0.185 },
    { count: 9, y: 0.142, z: 0.255 },
  ];
  for (const r of rows) {
    const startX = -((r.count - 1) * 0.064) / 2;
    for (let i = 0; i < r.count; i++) {
      const k = new THREE.Mesh(keyGeo, keyCapMat);
      k.position.set(startX + i * 0.064, r.y, r.z);
      g.add(k);
    }
  }
  const spaceBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.036), darkMetal);
  spaceBar.position.set(0, 0.125, 0.325);
  g.add(spaceBar);

  return g;
}

/**
 * 26. Mô hình xe ô tô Renault Juvaquatre màu trắng sữa (Tết Mậu Thân, đêm 31/01/1968)
 * Xe của đồng chí Nguyễn Tấn Miêng chở đội Biệt động 6 tiến công Bộ Tổng tham mưu ngụy.
 * Tỷ lệ xác minh theo nguyên mẫu Renault Juvaquatre 4 cửa (dài 3,72m × rộng 1,40m × cao 1,52m).
 */
function buildRenaultJuvaquatreModel() {
  const g = new THREE.Group();

  // Authentic cream-white ("màu trắng sữa") enamel per Bảo tàng Lịch sử Quân sự Việt Nam
  const creamPaint = new THREE.MeshStandardMaterial({ color: 0xeee6d3, roughness: 0.3, metalness: 0.18 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdce0e5, roughness: 0.16, metalness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1a2833, roughness: 0.12, metalness: 0.65 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.88, metalness: 0.04 });
  const trimDark = new THREE.MeshStandardMaterial({ color: 0x242322, roughness: 0.55, metalness: 0.35 });
  const lampGlass = new THREE.MeshStandardMaterial({
    color: 0xfff6d6,
    emissive: 0x6b5824,
    emissiveIntensity: 0.4,
    roughness: 0.12,
  });
  const tailRed = new THREE.MeshStandardMaterial({ color: 0xa81c22, roughness: 0.25, emissive: 0x35080a, emissiveIntensity: 0.3 });

  // Vehicle faces +X, scaled ~0.78:1 for generous museum pedestal showcase (length ~2.88m)
  // Chassis underside & running boards
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.14, 0.94), trimDark);
  chassis.position.set(0, 0.28, 0);
  g.add(chassis);

  for (const sz of [-0.54, 0.54]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 0.16), trimDark);
    board.position.set(-0.02, 0.24, sz);
    g.add(board);
  }

  // Main sculpted lower body + curved fastback rear profile (ExtrudeGeometry side silhouette!)
  const bodyProfile = new THREE.Shape();
  bodyProfile.moveTo(-1.32, 0.3);
  bodyProfile.lineTo(1.26, 0.3);
  // Upright curved nose & sloping crocodile hood
  bodyProfile.quadraticCurveTo(1.34, 0.52, 1.24, 0.72);
  bodyProfile.lineTo(0.56, 0.82);
  // Sloped windshield & rounded 1938-52 Juvaquatre roof + fastback rear
  bodyProfile.lineTo(0.32, 1.18);
  bodyProfile.quadraticCurveTo(-0.18, 1.25, -0.78, 1.14);
  bodyProfile.quadraticCurveTo(-1.26, 0.95, -1.36, 0.52);
  bodyProfile.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyProfile, {
    depth: 0.96,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  bodyGeo.translate(0, 0, -0.48);
  const bodyMesh = new THREE.Mesh(bodyGeo, creamPaint);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  g.add(bodyMesh);

  // Tapered classic narrow engine hood crown
  const hoodCrown = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.12, 0.62), creamPaint);
  hoodCrown.position.set(0.88, 0.76, 0);
  hoodCrown.rotation.z = -0.14;
  g.add(hoodCrown);

  // Iconic vertical chrome radiator grille bars + Renault diamond badge on front nose (+X)
  const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.44), chromeMat);
  grilleFrame.position.set(1.31, 0.52, 0);
  g.add(grilleFrame);

  for (let gz = -0.18; gz <= 0.18; gz += 0.045) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.014), trimDark);
    slat.position.set(1.32, 0.52, gz);
    g.add(slat);
  }

  // Windshield & rear window + 4 side cabin windows (4-door saloon)
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.33, 0.84), glassMat);
  windshield.position.set(0.45, 0.99, 0);
  windshield.rotation.z = 0.58;
  g.add(windshield);

  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.72), glassMat);
  rearGlass.position.set(-1.02, 0.99, 0);
  rearGlass.rotation.z = -0.78;
  g.add(rearGlass);

  for (const sz of [-0.525, 0.525]) {
    // Front door window
    const winF = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.02), glassMat);
    winF.position.set(0.08, 0.97, sz);
    g.add(winF);
    // Rear door window
    const winR = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.25, 0.02), glassMat);
    winR.position.set(-0.46, 0.96, sz);
    g.add(winR);
    // Chrome side body beltline trim strip
    const belt = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.024, 0.025), chromeMat);
    belt.position.set(-0.02, 0.77, sz + (sz > 0 ? 0.01 : -0.01));
    g.add(belt);
    // Chrome door handles
    for (const hx of [0.22, -0.26]) {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.016, 0.03), chromeMat);
      handle.position.set(hx, 0.71, sz + (sz > 0 ? 0.02 : -0.02));
      g.add(handle);
    }
  }

  // Teardrop sculpted fenders (front & rear) + 4 vintage wheels with cream hubcaps & chrome center caps
  const wheelPositions = [
    [0.84, 0.24, -0.54],
    [0.84, 0.24, 0.54],
    [-0.84, 0.24, -0.54],
    [-0.84, 0.24, 0.54],
  ];
  for (const [wx, wy, wz] of wheelPositions) {
    // Sculpted arched wheel fender framing the top half of each tire cleanly
    const fender = new THREE.Mesh(
      new THREE.TorusGeometry(0.295, 0.068, 12, 24, Math.PI),
      creamPaint
    );
    fender.position.set(wx, wy + 0.01, wz * 0.96);
    fender.castShadow = true;
    g.add(fender);

    // Inner dark wheel well backing so fender arch looks solid
    const well = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.12, 20),
      trimDark
    );
    well.rotation.x = Math.PI / 2;
    well.position.set(wx, wy + 0.01, wz * 0.86);
    g.add(well);

    // Tire
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(wx, wy, wz);
    tire.castShadow = true;
    g.add(tire);

    // Cream painted rim + chrome center hubcap
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.148, 20), creamPaint);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(wx, wy, wz);
    g.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 16), chromeMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(wx, wy, wz);
    g.add(hub);
  }

  // Twin round vintage headlamps integrated into front fenders (iconic Juvaquatre feature!)
  for (const sz of [-0.43, 0.43]) {
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.088, 0.16, 18), creamPaint);
    housing.rotation.z = Math.PI / 2;
    housing.position.set(1.22, 0.54, sz);
    g.add(housing);

    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.012, 8, 18), chromeMat);
    bezel.rotation.y = Math.PI / 2;
    bezel.position.set(1.3, 0.54, sz);
    g.add(bezel);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16), lampGlass);
    lens.rotation.z = Math.PI / 2;
    lens.position.set(1.3, 0.54, sz);
    g.add(lens);

    // Small rear round ruby taillights
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 14), tailRed);
    tail.rotation.z = Math.PI / 2;
    tail.position.set(-1.35, 0.48, sz * 0.92);
    g.add(tail);
  }

  // Chrome front & rear bumpers with vertical overrider guards
  for (const bx of [1.4, -1.42]) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.075, 1.14), chromeMat);
    bumper.position.set(bx, 0.28, 0);
    g.add(bumper);
    for (const oz of [-0.28, 0.28]) {
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.04), chromeMat);
      guard.position.set(bx, 0.3, oz);
      g.add(guard);
    }
  }

  return g;
}

/**
 * 27. Tác phẩm "Đường Kách Mệnh" của Nguyễn Ái Quốc (Quảng Châu, 1927 — Bảo vật Quốc gia)
 */
function buildDuongKachMenhModel() {
  const g = new THREE.Group();

  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x5c1116, roughness: 0.88, metalness: 0.04 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89d47, roughness: 0.28, metalness: 0.82 });
  const pageMat = new THREE.MeshStandardMaterial({ color: 0xe6d8b8, roughness: 0.82, metalness: 0.02 });
  const coverBackMat = new THREE.MeshStandardMaterial({ color: 0xd4c196, roughness: 0.85, metalness: 0.02 });

  // Velvet museum base pad
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.72), velvetMat);
  pad.position.y = 0.02;
  g.add(pad);

  // Brass display easel supporting the book at a crisp readable reading angle
  const easelBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.34), brassMat);
  easelBase.position.set(-0.14, 0.052, 0.02);
  g.add(easelBase);
  const easelLip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.025), brassMat);
  easelLip.position.set(-0.14, 0.072, 0.175);
  g.add(easelLip);

  // High-DPI reconstructed 1927 lithograph cover of "ĐƯỜNG KÁCH MỆNH"
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 720;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dfd0ab';
  ctx.fillRect(0, 0, 512, 720);
  // Subtle aged paper fibers & foxing
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130,104,64,0.08)' : 'rgba(92,70,38,0.06)';
    ctx.fillRect((i * 79) % 512, (i * 113) % 720, 6, 4);
  }
  ctx.strokeStyle = '#362718';
  ctx.lineWidth = 6;
  ctx.strokeRect(26, 26, 460, 668);
  ctx.lineWidth = 2;
  ctx.strokeRect(38, 38, 436, 644);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#241910';
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('ĐƯỜNG', 256, 146);
  ctx.font = '700 50px Georgia, serif';
  ctx.fillText('KÁCH MỆNH', 256, 212);

  // Classic horizontal rule + globe/rising sun emblem motif
  ctx.fillStyle = '#5c2018';
  ctx.fillRect(110, 248, 292, 3);
  ctx.strokeStyle = '#362718';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 360, 68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(256, 360, 34, 68, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(188, 360);
  ctx.lineTo(324, 360);
  ctx.stroke();

  ctx.fillStyle = '#241910';
  ctx.font = '600 24px Georgia, serif';
  ctx.fillText('NGUYỄN ÁI QUỐC', 256, 495);
  ctx.font = '400 20px Georgia, serif';
  ctx.fillText('Bộ Tuyên truyền Hội Liên hiệp', 256, 558);
  ctx.fillText('các dân tộc bị áp bức ấn hành', 256, 588);
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText('1927', 256, 642);

  const coverTex = new THREE.CanvasTexture(c);
  coverTex.colorSpace = THREE.SRGBColorSpace;

  const bookGroup = new THREE.Group();
  bookGroup.position.set(-0.14, 0.28, 0.02);
  bookGroup.rotation.x = -0.34;
  bookGroup.rotation.y = 0.18;

  // Book block (pages)
  const pages = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.49, 0.055), pageMat);
  pages.castShadow = true;
  bookGroup.add(pages);

  // Front cover with lithograph texture
  const frontCover = new THREE.Mesh(
    new THREE.PlaneGeometry(0.356, 0.496),
    new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.78 })
  );
  frontCover.position.z = 0.03;
  bookGroup.add(frontCover);

  // Stitched left spine
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.498, 0.062), coverBackMat);
  spine.position.x = -0.176;
  bookGroup.add(spine);
  g.add(bookGroup);

  // Companion open-page reading facsimile on right side of display tray
  const openGroup = new THREE.Group();
  openGroup.position.set(0.24, 0.07, 0.08);
  openGroup.rotation.y = -0.22;

  const openC = document.createElement('canvas');
  openC.width = 512;
  openC.height = 384;
  const octx = openC.getContext('2d');
  octx.fillStyle = '#e8dbb9';
  octx.fillRect(0, 0, 512, 384);
  octx.fillStyle = '#c4b187';
  octx.fillRect(253, 0, 6, 384);
  octx.fillStyle = '#2d2218';
  octx.font = '700 20px Georgia, serif';
  octx.fillText('TƯ CÁCH MỘT NGƯỜI', 24, 52);
  octx.fillText('KÁCH MỆNH', 58, 78);
  octx.fillText('KÁCH MỆNH LÀ GÌ?', 284, 52);
  for (let i = 0; i < 9; i++) {
    octx.fillStyle = 'rgba(45, 34, 24, 0.58)';
    octx.fillRect(24, 108 + i * 26, 200 - (i % 3) * 24, 6);
    octx.fillRect(284, 86 + i * 28, 198 - ((i + 1) % 3) * 22, 6);
  }
  const openTex = new THREE.CanvasTexture(openC);
  openTex.colorSpace = THREE.SRGBColorSpace;

  const openBook = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.032, 0.28), pageMat);
  openBook.castShadow = true;
  openGroup.add(openBook);
  const openTop = new THREE.Mesh(
    new THREE.PlaneGeometry(0.37, 0.27),
    new THREE.MeshStandardMaterial({ map: openTex, roughness: 0.85 })
  );
  openTop.rotation.x = -Math.PI / 2;
  openTop.position.y = 0.017;
  openGroup.add(openTop);
  g.add(openGroup);

  return g;
}

/**
 * 28. Bản nhạc "Tiến quân ca" (Văn Cao, 1944) & Bộ kèn đồng Ban nhạc Giải phóng quân (2/9/1945)
 */
function buildTienQuanCaModel() {
  const g = new THREE.Group();

  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x5c1116, roughness: 0.86, metalness: 0.04 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdcb04b, roughness: 0.2, metalness: 0.9 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.52, metalness: 0.1 });
  const pearlMat = new THREE.MeshStandardMaterial({ color: 0xf7f2e4, roughness: 0.25, metalness: 0.1 });
  const drumRedMat = new THREE.MeshStandardMaterial({ color: 0x8d181e, roughness: 0.45, metalness: 0.15 });
  const drumHeadMat = new THREE.MeshStandardMaterial({ color: 0xede2c6, roughness: 0.72, metalness: 0.02 });

  // Velvet ceremonial base cloth
  const basePad = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.04, 0.96), velvetMat);
  basePad.position.y = 0.02;
  g.add(basePad);

  // --- CENTER: Wooden & Brass Music Stand holding "Tiến quân ca" musical score ---
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.04, 18), brassMat);
  standBase.position.set(0, 0.06, -0.06);
  g.add(standBase);
  const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.56, 12), brassMat);
  standPole.position.set(0, 0.34, -0.06);
  g.add(standPole);

  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, 0.62, -0.02);
  deskGroup.rotation.x = -0.45;

  const deskBoard = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.024), darkWoodMat);
  deskBoard.castShadow = true;
  deskGroup.add(deskBoard);
  const deskLip = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.032, 0.045), brassMat);
  deskLip.position.set(0, -0.21, 0.025);
  deskGroup.add(deskLip);

  // High-resolution musical score CanvasTexture for Tiến quân ca (Văn Cao, 1944)
  const sc = document.createElement('canvas');
  sc.width = 640;
  sc.height = 480;
  const sctx = sc.getContext('2d');
  sctx.fillStyle = '#efe5ca';
  sctx.fillRect(0, 0, 640, 480);
  sctx.strokeStyle = '#6b4c24';
  sctx.lineWidth = 4;
  sctx.strokeRect(14, 14, 612, 452);

  sctx.textAlign = 'center';
  sctx.fillStyle = '#1d1610';
  sctx.font = '700 38px Georgia, serif';
  sctx.fillText('TIẾN QUÂN CA', 320, 64);
  sctx.font = 'italic 21px Georgia, serif';
  sctx.fillText('Nhạc và lời: Văn Cao (11/1944) · Quốc ca Việt Nam', 320, 98);

  // Draw 4 crisp musical staves with notes, barlines, and opening lyrics
  const lyrics = [
    'Đoàn quân Việt Nam đi, chung lòng cứu quốc...',
    'Bước chân dồn vang trên đường gập ghềnh xa...',
    'Cờ in máu chiến thắng mang hồn nước...',
    'Súng ngoài xa chen khúc quân hành ca...',
  ];
  for (let st = 0; st < 4; st++) {
    const sy = 140 + st * 80;
    sctx.strokeStyle = '#33281e';
    sctx.lineWidth = 1.5;
    for (let l = 0; l < 5; l++) {
      sctx.beginPath();
      sctx.moveTo(42, sy + l * 7);
      sctx.lineTo(598, sy + l * 7);
      sctx.stroke();
    }
    // Bar lines
    for (const bx of [42, 225, 412, 598]) {
      sctx.beginPath();
      sctx.moveTo(bx, sy);
      sctx.lineTo(bx, sy + 28);
      sctx.stroke();
    }
    // Stylized musical notes along staff
    sctx.fillStyle = '#1b140e';
    for (let n = 0; n < 12; n++) {
      const nx = 76 + n * 44;
      const ny = sy + ((n * 7 + st * 5) % 24);
      sctx.beginPath();
      sctx.ellipse(nx, ny, 5.5, 4, -0.35, 0, Math.PI * 2);
      sctx.fill();
      sctx.fillRect(nx + 4, ny - 22, 1.8, 22);
    }
    sctx.textAlign = 'left';
    sctx.font = 'italic 16px Georgia, serif';
    sctx.fillStyle = '#3e2d1e';
    sctx.fillText(lyrics[st], 54, sy + 49);
  }
  const scoreTex = new THREE.CanvasTexture(sc);
  scoreTex.colorSpace = THREE.SRGBColorSpace;

  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.4),
    new THREE.MeshStandardMaterial({ map: scoreTex, roughness: 0.78 })
  );
  sheet.position.z = 0.015;
  deskGroup.add(sheet);
  g.add(deskGroup);

  // --- LEFT: Historical Brass Trumpet / Cornet (LatheGeometry bell + piston valves) ---
  const trumpet = new THREE.Group();
  trumpet.position.set(-0.5, 0.16, 0.14);
  trumpet.rotation.y = 0.42;
  trumpet.rotation.z = 0.16;

  // Bell profile via LatheGeometry
  const bellPts = [
    new THREE.Vector2(0.014, 0),
    new THREE.Vector2(0.016, 0.12),
    new THREE.Vector2(0.025, 0.22),
    new THREE.Vector2(0.048, 0.29),
    new THREE.Vector2(0.095, 0.34),
  ];
  const bellGeo = new THREE.LatheGeometry(bellPts, 24);
  const bell = new THREE.Mesh(bellGeo, brassMat);
  bell.rotation.z = -Math.PI / 2;
  bell.position.x = 0.06;
  bell.castShadow = true;
  trumpet.add(bell);

  // Leadpipe & coiled lower tubing loop
  const pipeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.42, 12), brassMat);
  pipeTop.rotation.z = Math.PI / 2;
  pipeTop.position.set(-0.14, 0.025, 0);
  trumpet.add(pipeTop);

  const pipeBot = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.34, 12), brassMat);
  pipeBot.rotation.z = Math.PI / 2;
  pipeBot.position.set(-0.08, -0.045, 0);
  trumpet.add(pipeBot);

  const bendFront = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 10, 16, Math.PI), brassMat);
  bendFront.rotation.z = -Math.PI / 2;
  bendFront.position.set(0.08, -0.01, 0);
  trumpet.add(bendFront);

  const bendBack = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 10, 16, Math.PI), brassMat);
  bendBack.rotation.z = Math.PI / 2;
  bendBack.position.set(-0.24, -0.01, 0);
  trumpet.add(bendBack);

  // 3 Piston valves with pearl buttons
  for (const vx of [-0.07, -0.03, 0.01]) {
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 12), brassMat);
    valve.position.set(vx, 0.005, 0);
    trumpet.add(valve);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.014, 12), pearlMat);
    cap.position.set(vx, 0.068, 0);
    trumpet.add(cap);
  }
  // Mouthpiece
  const mp = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.009, 0.055, 14), brassMat);
  mp.rotation.z = Math.PI / 2;
  mp.position.set(-0.36, 0.025, 0);
  trumpet.add(mp);

  // Low stand supporting the trumpet
  const tStand = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.04, 0.13, 12), darkWoodMat);
  tStand.position.set(-0.5, 0.09, 0.14);
  g.add(tStand);
  g.add(trumpet);

  // --- RIGHT FRONT: Brass French Horn (Coiled Military Band Horn) ---
  const horn = new THREE.Group();
  horn.position.set(0.48, 0.27, 0.08);
  horn.rotation.y = -0.45;

  const coilOuter = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.016, 12, 32), brassMat);
  coilOuter.castShadow = true;
  horn.add(coilOuter);
  const coilInner = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 10, 28), brassMat);
  horn.add(coilInner);

  const hornBell = new THREE.Mesh(bellGeo, brassMat);
  hornBell.scale.setScalar(1.25);
  hornBell.position.set(0.14, -0.14, 0.02);
  hornBell.rotation.z = -2.1;
  hornBell.castShadow = true;
  horn.add(hornBell);

  const hStand = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.05, 0.14, 12), darkWoodMat);
  hStand.position.set(0.48, 0.09, 0.08);
  g.add(hStand);
  g.add(horn);

  // --- FRONT RIGHT-CENTER: Ceremonial Marching Snare Drum & Crossed Drumsticks ---
  const drum = new THREE.Group();
  drum.position.set(0.0, 0.16, 0.28);

  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 24), drumRedMat);
  shell.castShadow = true;
  drum.add(shell);
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.012, 10, 24), brassMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 0.11;
  drum.add(topRim);
  const botRim = topRim.clone();
  botRim.position.y = -0.11;
  drum.add(botRim);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.146, 0.146, 0.01, 24), drumHeadMat);
  head.position.y = 0.11;
  drum.add(head);

  // Brass tension rods around shell
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.22, 6), brassMat);
    rod.position.set(Math.cos(a) * 0.156, 0, Math.sin(a) * 0.156);
    drum.add(rod);
  }
  // Crossed wooden drumsticks resting on top drumhead
  for (const ang of [0.45, -0.45]) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.005, 0.34, 8), darkWoodMat);
    stick.rotation.z = Math.PI / 2;
    stick.rotation.y = ang;
    stick.position.set(0, 0.125, 0);
    drum.add(stick);
  }
  g.add(drum);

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
