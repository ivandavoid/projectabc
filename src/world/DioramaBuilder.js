import * as THREE from 'three';

/**
 * Constructs the two large-scale 1:1 walkable historical reconstruction halls:
 * 1. `diorama_1946` — 60 Ngày Đêm Bảo Vệ Thủ Đô Hà Nội (19/12/1946 – 17/02/1947)
 *    Full walkable 1946 Old Quarter Hanoi street, two-story shophouses, tram tracks,
 *    street barricades ("chiến lũy"), non-graphic defender figures, warm twilight lamps.
 * 2. `diorama_1944` — Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)
 *    Walkable 360° Tran Hung Dao forest clearing (Cao Bằng) with 34 fighters in 3 squads,
 *    Commander Võ Nguyên Giáp, bamboo flagpole, highland trees, and post-ceremony campfire.
 *
 * Uses shared geometries & materials to keep GPU draw calls and memory lean.
 */
export class DioramaBuilder {
  constructor(scene, textureFactory, collisionSystem, zoneLightsMap) {
    this.scene = scene;
    this.textureFactory = textureFactory;
    this.collisionSystem = collisionSystem;
    this.zoneLightsMap = zoneLightsMap;

    this.root = new THREE.Group();
    this.root.name = 'HistoricalDioramas';
    this.scene.add(this.root);

    this.flickerLights = [];
    this.interactables = [];

    // Shared stylized human figure geometries (clean museum mannequin proportions, non-graphic)
    this.sharedGeo = {
      head: new THREE.SphereGeometry(0.115, 10, 10),
      torso: new THREE.CylinderGeometry(0.155, 0.14, 0.56, 10),
      leg: new THREE.CylinderGeometry(0.06, 0.052, 0.78, 8),
      arm: new THREE.CylinderGeometry(0.044, 0.04, 0.52, 8),
      rifle: new THREE.CylinderGeometry(0.016, 0.019, 1.18, 6),
      rifleStock: new THREE.BoxGeometry(0.045, 0.28, 0.06),
      hatBrim: new THREE.CylinderGeometry(0.18, 0.19, 0.025, 12),
      hatCrown: new THREE.CylinderGeometry(0.11, 0.125, 0.1, 12),
      conicalHat: new THREE.ConeGeometry(0.24, 0.14, 14),
      caloCap: new THREE.BoxGeometry(0.14, 0.085, 0.22),
      sandbag: new THREE.BoxGeometry(0.62, 0.2, 0.34),
      trunk: new THREE.CylinderGeometry(0.14, 0.22, 4.4, 8),
      canopyLg: new THREE.ConeGeometry(1.55, 2.8, 9),
      canopySm: new THREE.ConeGeometry(1.15, 2.2, 9),
      bamboo: new THREE.CylinderGeometry(0.036, 0.044, 5.4, 6),
    };
  }

  build(dioramaExhibits = []) {
    const mapById = Object.fromEntries(dioramaExhibits.map((e) => [e.id, e]));
    this._buildDiorama1946(mapById.diorama_1946_scene);
    this._buildDiorama1944(mapById.diorama_1944_scene);
    return {
      interactables: this.interactables,
      flickerLights: this.flickerLights,
    };
  }

  // =========================================================================
  // HELPER: Build a clean, respectful, non-graphic museum human figure (1.68m)
  // =========================================================================
  _makeHumanFigure({
    shirtColor = 0x3b4836,
    pantsColor = 0x262926,
    hatType = 'calo', // 'calo' | 'fedora' | 'conical' | 'pith' | 'bare'
    hasRifle = true,
    stance = 'attention', // 'attention' | 'crouch' | 'commander'
    skinColor = 0xd4a984,
  }) {
    const fig = new THREE.Group();
    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.85 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.88 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x4d311d, roughness: 0.65 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.45, metalness: 0.6 });

    const yShift = stance === 'crouch' ? -0.34 : 0;

    // Legs
    for (const sx of [-0.095, 0.095]) {
      const leg = new THREE.Mesh(this.sharedGeo.leg, pantsMat);
      if (stance === 'crouch') {
        leg.position.set(sx, 0.3, sx > 0 ? 0.14 : -0.06);
        leg.rotation.x = sx > 0 ? 0.65 : -0.35;
      } else {
        leg.position.set(sx, 0.39, 0);
      }
      leg.castShadow = true;
      fig.add(leg);
    }

    // Torso
    const torso = new THREE.Mesh(this.sharedGeo.torso, shirtMat);
    torso.position.set(0, 1.04 + yShift, 0);
    torso.castShadow = true;
    fig.add(torso);

    // Arms
    const armL = new THREE.Mesh(this.sharedGeo.arm, shirtMat);
    const armR = new THREE.Mesh(this.sharedGeo.arm, shirtMat);
    if (stance === 'commander') {
      // Holding founding directive folder in front
      armL.position.set(-0.2, 1.04, 0.14);
      armL.rotation.x = -0.85;
      armR.position.set(0.2, 1.04, 0.14);
      armR.rotation.x = -0.85;
      const folder = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.03, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x8d1b20, roughness: 0.6 })
      );
      folder.position.set(0, 1.02, 0.3);
      folder.rotation.x = 0.42;
      fig.add(folder);
    } else if (stance === 'crouch') {
      armL.position.set(-0.2, 1.05 + yShift, 0.14);
      armL.rotation.x = -1.1;
      armR.position.set(0.2, 1.05 + yShift, 0.14);
      armR.rotation.x = -1.1;
    } else {
      armL.position.set(-0.2, 1.02, 0);
      armR.position.set(0.2, 1.02, 0.04);
      armR.rotation.x = -0.18;
    }
    fig.add(armL);
    fig.add(armR);

    // Head
    const head = new THREE.Mesh(this.sharedGeo.head, skinMat);
    head.position.set(0, 1.44 + yShift, 0);
    head.castShadow = true;
    fig.add(head);

    // Historic headgear
    if (hatType === 'fedora') {
      const hMat = new THREE.MeshStandardMaterial({ color: 0x3b332b, roughness: 0.8 });
      const brim = new THREE.Mesh(this.sharedGeo.hatBrim, hMat);
      brim.position.set(0, 1.52 + yShift, 0);
      fig.add(brim);
      const crown = new THREE.Mesh(this.sharedGeo.hatCrown, hMat);
      crown.position.set(0, 1.57 + yShift, 0);
      fig.add(crown);
    } else if (hatType === 'conical') {
      const nMat = new THREE.MeshStandardMaterial({ color: 0xc2aa74, roughness: 0.88 });
      const cone = new THREE.Mesh(this.sharedGeo.conicalHat, nMat);
      cone.position.set(0, 1.56 + yShift, 0);
      fig.add(cone);
    } else if (hatType === 'pith') {
      const pMat = new THREE.MeshStandardMaterial({ color: 0x626b4c, roughness: 0.8 });
      const brim = new THREE.Mesh(this.sharedGeo.hatBrim, pMat);
      brim.position.set(0, 1.52 + yShift, 0);
      fig.add(brim);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.125, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        pMat
      );
      dome.position.set(0, 1.52 + yShift, 0);
      fig.add(dome);
    } else if (hatType === 'calo') {
      const cMat = new THREE.MeshStandardMaterial({ color: 0x47523a, roughness: 0.82 });
      const cap = new THREE.Mesh(this.sharedGeo.caloCap, cMat);
      cap.position.set(0, 1.54 + yShift, 0);
      fig.add(cap);
    }

    // Static historical rifle silhouette held upright or at ready
    if (hasRifle) {
      const gun = new THREE.Group();
      const barrel = new THREE.Mesh(this.sharedGeo.rifle, ironMat);
      gun.add(barrel);
      const stock = new THREE.Mesh(this.sharedGeo.rifleStock, woodMat);
      stock.position.y = -0.45;
      gun.add(stock);

      if (stance === 'crouch') {
        gun.rotation.x = Math.PI / 2 - 0.12;
        gun.position.set(0.14, 1.06 + yShift, 0.36);
      } else {
        gun.position.set(0.24, 0.88, 0.08);
      }
      fig.add(gun);
    }

    return fig;
  }

  _makeSignMesh(text, subtext = '', w = 2.6, h = 0.56) {
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 170;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#261b14';
    ctx.fillRect(0, 0, 768, 170);
    ctx.strokeStyle = '#d4af5a';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 752, 154);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5ebd6';
    ctx.font = '700 48px Georgia, serif';
    ctx.fillText(text, 384, subtext ? 82 : 102);
    if (subtext) {
      ctx.fillStyle = '#d9b562';
      ctx.font = '500 28px sans-serif';
      ctx.fillText(subtext, 384, 134);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })
    );
  }

  /**
   * Interactive curatorial lectern inside each walkable 1:1 reconstruction hall.
   */
  _buildCuratorialLectern(parent, exhibit, x, z, rotY) {
    if (!exhibit) return;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotY;

    const bronze = new THREE.MeshStandardMaterial({ color: 0xc89d47, roughness: 0.3, metalness: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b1816, roughness: 0.45, metalness: 0.3 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.65), bronze);
    base.position.y = 0.05;
    group.add(base);

    const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.24), dark);
    post.position.y = 0.52;
    group.add(post);

    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.56), bronze);
    topPlate.position.set(0, 1.0, 0.04);
    topPlate.rotation.x = 0.42;
    group.add(topPlate);

    const plaqueTex = this.textureFactory.createPlaqueTexture(exhibit);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 0.48),
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.38, emissive: 0x1e1608, emissiveIntensity: 0.35 })
    );
    face.position.set(0, 1.035, 0.055);
    face.rotation.x = -Math.PI / 2 + 0.42;
    group.add(face);

    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.4, 0.85),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.y = 0.7;
    hitBox.userData = { exhibitId: exhibit.id, exhibit, highlightTarget: topPlate };
    group.add(hitBox);
    this.interactables.push(hitBox);

    this.collisionSystem.addCenteredBox(x, z, 1.1, 0.78, `lectern_${exhibit.id}`);
    parent.add(group);
  }

  // =========================================================================
  // 1. WALKABLE 1:1 SPACE: 60 NGÀY ĐÊM BẢO VỆ THỦ ĐÔ HÀ NỘI (12/1946)
  // Bounds: X [-72, -44], Z [-42, -14], Entry from East (x=-44, z=-28)
  // =========================================================================
  _buildDiorama1946(lecternExhibit) {
    const g = new THREE.Group();
    g.name = 'Diorama_Hanoi_1946';
    const lights = this.zoneLightsMap.get('diorama_1946') || [];

    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x5c574f, roughness: 0.85 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x6f757c, roughness: 0.35, metalness: 0.85 });
    const roofTileMat = new THREE.MeshStandardMaterial({ color: 0x6e3123, roughness: 0.82 });
    const shutterGreen = new THREE.MeshStandardMaterial({ color: 0x264833, roughness: 0.65 });
    const darkWood = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.72 });
    const warmWindowGlow = new THREE.MeshStandardMaterial({
      color: 0xffd58a,
      emissive: 0xd68c32,
      emissiveIntensity: 0.55,
      roughness: 0.4,
    });
    const sandbagMat = new THREE.MeshStandardMaterial({ color: 0x8f7d5e, roughness: 0.94 });
    const brickMat = new THREE.MeshStandardMaterial({ color: 0x7d3b2b, roughness: 0.88 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.48, metalness: 0.75 });

    // Raised stone sidewalks flanking both sides of the 1:1 street (center street z = -28)
    for (const sz of [-33.2, -22.8]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(22.4, 0.14, 1.8), sidewalkMat);
      curb.position.set(-59.2, 0.07, sz);
      curb.receiveShadow = true;
      g.add(curb);
    }

    // Iconic 1946 Hanoi Steel Tram Tracks running down the middle of the street
    for (const rz of [-28.55, -27.45]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(24.5, 0.03, 0.07), railMat);
      rail.position.set(-58.2, 0.015, rz);
      g.add(rail);
    }

    // Two rows of 1:1 Old Quarter Hanoi 2-story tube houses (North row z=-36.6, South row z=-19.4)
    const houseColors = [0xc9a86b, 0xb89660, 0xd4be92, 0xb68a5c, 0xc3a678];
    const shopSignsNorth = [
      ['PHỐ HÀNG ĐÀO', 'LIÊN KHU I · HÀ NỘI'],
      ['HIỆU THUỐC BẮC', 'CỬA HÀNG PHỐ CỔ'],
      ['PHỐ HÀNG NGANG', 'HÀ NỘI 1946'],
      ['NHÀ IN ĐỒNG XUÂN', 'PHỐ CỔ HÀ NỘI'],
    ];
    const shopSignsSouth = [
      ['HÀNG BẠC', 'TRUNG ĐOÀN THỦ ĐÔ'],
      ['HIỆU VẢI LỤA', 'LIÊN KHU I'],
      ['TIỆM CÀ PHÊ CŨ', 'MÙA ĐÔNG 1946'],
      ['KHU CHỢ ĐỒNG XUÂN', 'CHIẾN LŨY PHỐ CỔ'],
    ];

    const buildHouseRow = (zCenter, facingSign, signs, rowTag) => {
      const startX = -69.5;
      const houseW = 4.6;
      const houseD = 4.2;
      for (let i = 0; i < 4; i++) {
        const hx = startX + i * 5.05 + houseW / 2;
        const hHeight = 5.4 + (i % 2) * 0.65;
        const facadeMat = new THREE.MeshStandardMaterial({
          color: houseColors[(i + (facingSign > 0 ? 0 : 2)) % houseColors.length],
          roughness: 0.85,
        });

        const house = new THREE.Group();
        house.position.set(hx, 0, zCenter);

        // Main 2-story body
        const body = new THREE.Mesh(new THREE.BoxGeometry(houseW, hHeight, houseD), facadeMat);
        body.position.y = hHeight / 2;
        body.castShadow = true;
        body.receiveShadow = true;
        house.add(body);

        // Sloped clay tiled roof
        const roof = new THREE.Mesh(new THREE.ConeGeometry(houseW * 0.72, 1.4, 4), roofTileMat);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(1.05, 1, houseD / houseW);
        roof.position.y = hHeight + 0.68;
        house.add(roof);

        // Cornice & second-floor balcony ledge facing street
        const faceZ = facingSign * (houseD / 2 + 0.04);
        const balcony = new THREE.Mesh(new THREE.BoxGeometry(houseW + 0.16, 0.14, 0.62), facadeMat);
        balcony.position.set(0, 3.05, facingSign * (houseD / 2 + 0.28));
        house.add(balcony);

        // Balcony railing bars
        const railTop = new THREE.Mesh(new THREE.BoxGeometry(houseW + 0.12, 0.06, 0.06), ironMat);
        railTop.position.set(0, 3.72, facingSign * (houseD / 2 + 0.55));
        house.add(railTop);

        // Ground floor wooden shopfront doors + warm lamp lit interior crack
        const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.35, 0.1), darkWood);
        door.position.set(0, 1.18, faceZ);
        house.add(door);

        // Second-floor green louvered French-Indochinese shutter windows
        for (const wx of [-1.15, 1.15]) {
          const winBacking = new THREE.Mesh(
            new THREE.PlaneGeometry(0.84, 1.38),
            i % 2 === 0 ? warmWindowGlow : darkWood
          );
          winBacking.position.set(wx, 4.12, faceZ + facingSign * 0.01);
          if (facingSign < 0) winBacking.rotation.y = Math.PI;
          house.add(winBacking);

          // Twin open shutters flanking window
          for (const side of [-0.55, 0.55]) {
            const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.42, 0.05), shutterGreen);
            shutter.position.set(wx + side, 4.12, faceZ + facingSign * 0.04);
            house.add(shutter);
          }
        }

        // Vintage Vietnamese street signboard above ground floor
        const [sTitle, sSub] = signs[i];
        const signMesh = this._makeSignMesh(sTitle, sSub, 2.5, 0.52);
        signMesh.position.set(0, 2.72, faceZ + facingSign * 0.05);
        if (facingSign < 0) signMesh.rotation.y = Math.PI;
        house.add(signMesh);

        g.add(house);
        this.collisionSystem.addCenteredBox(hx, zCenter, houseW + 0.25, houseD + 0.25, `house_${rowTag}_${i}`);
      }
    };

    buildHouseRow(-36.8, 1, shopSignsNorth, 'N');
    buildHouseRow(-19.2, -1, shopSignsSouth, 'S');

    // Iconic crimson cloth street banner stretched overhead between the Old Quarter facades
    const bannerC = document.createElement('canvas');
    bannerC.width = 1024;
    bannerC.height = 180;
    const bctx = bannerC.getContext('2d');
    bctx.fillStyle = '#8b151a';
    bctx.fillRect(0, 0, 1024, 180);
    bctx.strokeStyle = '#f2c94c';
    bctx.lineWidth = 6;
    bctx.strokeRect(10, 10, 1004, 160);
    bctx.textAlign = 'center';
    bctx.fillStyle = '#fff3cf';
    bctx.font = '700 44px "Be Vietnam Pro", sans-serif';
    bctx.fillText('QUYẾT TỬ CHO TỔ QUỐC QUYẾT SINH', 512, 108);
    const bannerTex = new THREE.CanvasTexture(bannerC);
    bannerTex.colorSpace = THREE.SRGBColorSpace;
    const streetBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(11.2, 1.3),
      new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.72, side: THREE.DoubleSide })
    );
    streetBanner.rotation.y = Math.PI / 2;
    streetBanner.position.set(-54.5, 4.95, -28.0);
    g.add(streetBanner);

    // --- HEROIC 1:1 STREET BARRICADE ("CHIẾN LŨY PHỐ CỔ") at x = -58.6 ---
    // Spans z = [-30.9, -25.1], leaving wide walkable sidewalks on BOTH North & South sides!
    const barricade = new THREE.Group();
    barricade.position.set(-58.6, 0, -28.0);

    // Layered sandbag breastwork wall
    for (let layer = 0; layer < 4; layer++) {
      const count = 8 - layer;
      for (let i = 0; i < count; i++) {
        const bag = new THREE.Mesh(this.sharedGeo.sandbag, sandbagMat);
        const zPos = -2.4 + (i + layer * 0.45) * 0.64;
        bag.position.set((layer % 2) * 0.08 - 0.1, 0.1 + layer * 0.19, zPos);
        bag.rotation.y = Math.PI / 2 + ((i % 3) - 1) * 0.08;
        bag.castShadow = true;
        barricade.add(bag);
      }
    }

    // Overturned wooden cart + household wooden wardrobe/table reinforcing barricade
    const cartBed = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.15), darkWood);
    cartBed.position.set(-0.55, 0.72, -1.65);
    cartBed.rotation.z = 0.55;
    cartBed.castShadow = true;
    barricade.add(cartBed);

    const cartWheel = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 8, 20), darkWood);
    cartWheel.position.set(-0.72, 0.95, -2.18);
    cartWheel.rotation.y = 0.4;
    barricade.add(cartWheel);

    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.25, 1.18), darkWood);
    cabinet.position.set(-0.42, 0.62, 1.75);
    cabinet.rotation.y = 0.25;
    cabinet.castShadow = true;
    barricade.add(cabinet);

    // Brick rubble piles along barricade front
    for (let i = 0; i < 9; i++) {
      const rubble = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.34), brickMat);
      rubble.position.set(-0.82 - (i % 2) * 0.28, 0.11, -2.2 + i * 0.55);
      rubble.rotation.y = i * 0.5;
      barricade.add(rubble);
    }

    // Heroic red flag planted on top of the street barricade
    const barPole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 2.8, 8), darkWood);
    barPole.position.set(0.15, 1.85, 0.15);
    barPole.rotation.z = 0.12;
    barricade.add(barPole);
    const barFlag = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 0.7),
      new THREE.MeshStandardMaterial({ color: 0xc21b22, roughness: 0.72, side: THREE.DoubleSide })
    );
    barFlag.position.set(0.02, 2.85, 0.68);
    barFlag.rotation.y = Math.PI / 2;
    barricade.add(barFlag);

    g.add(barricade);
    this.collisionSystem.addCenteredBox(-58.8, -28.0, 1.9, 5.6, 'barricade_1946');

    // --- HEROIC 1:1 DEFENDER FIGURES (Trung đoàn Thủ đô & Tự vệ chiến đấu, non-graphic) ---
    const defenders = [
      // Behind barricade facing West (-X)
      { x: -57.1, z: -29.2, rotY: -Math.PI / 2, shirt: 0x47523a, pants: 0x2a2e25, hat: 'calo', stance: 'crouch', rifle: true },
      { x: -57.0, z: -27.5, rotY: -Math.PI / 2 + 0.12, shirt: 0x564636, pants: 0x262626, hat: 'pith', stance: 'crouch', rifle: true },
      { x: -57.2, z: -26.1, rotY: -Math.PI / 2 - 0.1, shirt: 0x3b4836, pants: 0x282c26, hat: 'calo', stance: 'attention', rifle: true },
      // Sidewalk flank sentry & messenger near East street entry
      { x: -55.4, z: -32.4, rotY: -Math.PI / 2, shirt: 0x4b3b2c, pants: 0x242424, hat: 'pith', stance: 'attention', rifle: true },
      { x: -55.2, z: -23.5, rotY: -Math.PI / 2 + 0.35, shirt: 0x3c4c39, pants: 0x262926, hat: 'calo', stance: 'attention', rifle: true },
    ];
    for (const d of defenders) {
      const fig = this._makeHumanFigure({
        shirtColor: d.shirt,
        pantsColor: d.pants,
        hatType: d.hat,
        hasRifle: d.rifle,
        stance: d.stance,
      });
      fig.position.set(d.x, 0, d.z);
      fig.rotation.y = d.rotY;
      g.add(fig);
    }

    // --- STATIC VINTAGE ARMORED VEHICLE SILHOUETTE stopped west of barricade (x = -66.8) ---
    const armored = new THREE.Group();
    armored.position.set(-66.8, 0, -28.0);
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x4e5446, roughness: 0.72, metalness: 0.35 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.88 });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.9, 1.05, 1.85), armorMat);
    hull.position.y = 1.02;
    hull.castShadow = true;
    armored.add(hull);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.65, 1.55), armorMat);
    cab.position.set(-0.2, 1.82, 0);
    armored.add(cab);
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.54, 0.42, 12), armorMat);
    turret.position.set(0.25, 2.28, 0);
    armored.add(turret);
    const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.3, 8), ironMat);
    gun.rotation.z = Math.PI / 2;
    gun.position.set(1.05, 2.3, 0);
    armored.add(gun);
    for (const wx of [-1.25, 1.25]) {
      for (const wz of [-0.94, 0.94]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.26, 16), tireMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.45, wz);
        armored.add(wheel);
      }
    }
    g.add(armored);
    this.collisionSystem.addCenteredBox(-66.8, -28.0, 4.3, 2.3, 'armored_1946');

    // Vintage Hanoi Cast-Iron Streetlamps + warm atmospheric lighting
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffd280, emissive: 0xffa838, emissiveIntensity: 1.0 });
    for (const [lx, lz] of [[-51.8, -32.4], [-63.2, -32.4], [-51.8, -23.6], [-63.2, -23.6]]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 4.1, 10), ironMat);
      pole.position.set(lx, 2.05, lz);
      g.add(pole);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), lampMat);
      globe.position.set(lx, 4.18, lz);
      g.add(globe);
      const pl = new THREE.PointLight(0xffb45c, 10.5, 13, 1.55);
      pl.position.set(lx, 3.9, lz);
      g.add(pl);
      lights.push(pl);
      this.flickerLights.push({ light: pl, base: 10.5, speed: 3.2 + Math.abs(lx) * 0.1 });
    }

    // Interactive curatorial lectern inside the 1946 street entrance
    this._buildCuratorialLectern(g, lecternExhibit, -48.6, -24.0, Math.PI * 0.72);

    this.root.add(g);
  }

  // =========================================================================
  // 2. WALKABLE 1:1 SPACE: LỄ THÀNH LẬP ĐỘI VIỆT NAM TUYÊN TRUYỀN GIẢI PHÓNG QUÂN
  // 22/12/1944 · Khu rừng Trần Hưng Đạo, huyện Nguyên Bình, tỉnh Cao Bằng
  // Bounds: X [-38, -16], Z [18, 38], Entry from North (x=-27, z=18)
  // =========================================================================
  _buildDiorama1944(lecternExhibit) {
    const g = new THREE.Group();
    g.name = 'Diorama_VNTTGPQ_1944';
    const lights = this.zoneLightsMap.get('diorama_1944') || [];

    const barkMat = new THREE.MeshStandardMaterial({ color: 0x453222, roughness: 0.92 });
    const leafDark = new THREE.MeshStandardMaterial({ color: 0x244225, roughness: 0.88 });
    const leafMid = new THREE.MeshStandardMaterial({ color: 0x32592f, roughness: 0.85 });
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0x5c7538, roughness: 0.65 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57564e, roughness: 0.9 });
    const dirtMat = new THREE.MeshStandardMaterial({ color: 0x5c4b34, roughness: 0.95 });

    // Raised earthen ceremonial clearing pad at center (walkable 360° perimeter trail surrounds it!)
    const clearing = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.9, 0.06, 36), dirtMat);
    clearing.position.set(-27.0, 0.03, 28.2);
    clearing.receiveShadow = true;
    g.add(clearing);

    // Tall bamboo flagpole with vibrant Red Flag & Golden Star at the ceremony head (z = 31.8)
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 5.2, 10), bambooMat);
    flagPole.position.set(-25.7, 2.6, 31.4);
    flagPole.castShadow = true;
    g.add(flagPole);

    const flagC = document.createElement('canvas');
    flagC.width = 512;
    flagC.height = 340;
    const fctx = flagC.getContext('2d');
    fctx.fillStyle = '#c81c22';
    fctx.fillRect(0, 0, 512, 340);
    // Five-pointed golden star
    fctx.fillStyle = '#f4c842';
    fctx.beginPath();
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / 5;
    fctx.moveTo(256, 170 - 82);
    for (let i = 0; i < 5; i++) {
      fctx.lineTo(256 + Math.cos(rot) * 82, 170 + Math.sin(rot) * 82);
      rot += step;
      fctx.lineTo(256 + Math.cos(rot) * 32, 170 + Math.sin(rot) * 32);
      rot += step;
    }
    fctx.closePath();
    fctx.fill();
    const flagTex = new THREE.CanvasTexture(flagC);
    flagTex.colorSpace = THREE.SRGBColorSpace;

    const flagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 1.04),
      new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.7, side: THREE.DoubleSide })
    );
    flagMesh.position.set(-24.92, 4.6, 31.4);
    g.add(flagMesh);

    // --- COMMANDER ĐỒNG CHÍ VÕ NGUYÊN GIÁP standing before the 34 fighters (x=-27, z=31.1) ---
    const commander = this._makeHumanFigure({
      shirtColor: 0x4a4337, // Historic trench coat / jacket silhouette
      pantsColor: 0x35312a,
      hatType: 'fedora', // Classic hat seen in the original 22/12/1944 photograph
      hasRifle: false,
      stance: 'commander',
    });
    commander.position.set(-27.0, 0.06, 31.1);
    commander.rotation.y = Math.PI; // Facing North (-Z) toward the 3 squads
    g.add(commander);

    // Đội trưởng Hoàng Sâm & Chính trị viên Xích Thắng flanking front-left and front-right
    const officers = [
      { x: -28.6, z: 30.6, shirt: 0x263242, hat: 'calo' },
      { x: -25.4, z: 30.6, shirt: 0x3b3328, hat: 'pith' },
    ];
    for (const off of officers) {
      const fig = this._makeHumanFigure({
        shirtColor: off.shirt,
        pantsColor: 0x24292e,
        hatType: off.hat,
        hasRifle: true,
        stance: 'attention',
      });
      fig.position.set(off.x, 0.06, off.z);
      fig.rotation.y = Math.PI;
      g.add(fig);
    }

    // --- ALL 34 FIGHTERS ("34 chiến sĩ" organized into 3 squads / 3 tiểu đội) ---
    // Historically varied indigo Nùng/Tày mountain garments (áo chàm), brown clothes (áo nâu), cloth caps & conical hats
    const shirtPalette = [0x1f2b3d, 0x253247, 0x4b3b2c, 0x3e4735, 0x2c3845, 0x594533];
    const hatPalette = ['calo', 'conical', 'bare', 'pith', 'calo', 'conical'];
    const rowConfigs = [
      { z: 28.8, count: 12 }, // Tiểu đội 1
      { z: 27.3, count: 11 }, // Tiểu đội 2
      { z: 25.8, count: 11 }, // Tiểu đội 3
    ];
    let fighterIdx = 0;
    for (const row of rowConfigs) {
      const spacing = 0.68;
      const startX = -27.0 - ((row.count - 1) * spacing) / 2;
      for (let i = 0; i < row.count; i++) {
        const fig = this._makeHumanFigure({
          shirtColor: shirtPalette[fighterIdx % shirtPalette.length],
          pantsColor: fighterIdx % 3 === 0 ? 0x1e2530 : 0x2a2622,
          hatType: hatPalette[fighterIdx % hatPalette.length],
          hasRifle: fighterIdx % 4 !== 3, // Mix of rifles/flintlocks & unarmed/machete fighters per 1944 record
          stance: 'attention',
        });
        fig.position.set(startX + i * spacing, 0.06, row.z);
        fig.rotation.y = 0; // Facing South (+Z) toward Commander Võ Nguyên Giáp & the Flag
        g.add(fig);
        fighterIdx++;
      }
    }

    // Gentle collision zone around central ceremony formation (leaves generous 360° walkable forest trail!)
    this.collisionSystem.addCenteredBox(-27.0, 28.6, 8.6, 6.4, 'ceremony_1944_formation');

    // --- POST-CEREMONY CAMPFIRE ("Bữa cơm nhạt không rau, không muối") on West forest edge ---
    const fireGroup = new THREE.Group();
    fireGroup.position.set(-34.6, 0, 28.4);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), stoneMat);
      rock.position.set(Math.cos(a) * 0.45, 0.1, Math.sin(a) * 0.45);
      fireGroup.add(rock);
    }
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.55, 8),
      new THREE.MeshBasicMaterial({ color: 0xff8c28 })
    );
    flame.position.y = 0.3;
    fireGroup.add(flame);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.24, 0.24, 14),
      new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.7, metalness: 0.5 })
    );
    pot.position.y = 0.55;
    fireGroup.add(pot);
    const fireLight = new THREE.PointLight(0xff8e36, 9.5, 10, 1.6);
    fireLight.position.set(0, 0.9, 0);
    fireGroup.add(fireLight);
    lights.push(fireLight);
    this.flickerLights.push({ light: fireLight, base: 9.5, speed: 6.2 });
    g.add(fireGroup);
    this.collisionSystem.addCenteredBox(-34.6, 28.4, 1.3, 1.3, 'campfire_1944');

    // --- TRAN HUNG DAO HIGHLAND FOREST TREES & CAO BẰNG BAMBOO GROVES around outer perimeter ---
    const treePositions = [
      [-36.2, 20.6], [-36.4, 24.4], [-36.3, 32.2], [-35.8, 35.8],
      [-32.2, 36.2], [-21.8, 36.2], [-18.2, 35.6], [-17.6, 31.8],
      [-17.8, 26.8], [-17.8, 21.8], [-20.8, 19.8], [-33.2, 19.8],
    ];
    for (let i = 0; i < treePositions.length; i++) {
      const [tx, tz] = treePositions[i];
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      const scaleH = 0.92 + (i % 3) * 0.16;

      const trunk = new THREE.Mesh(this.sharedGeo.trunk, barkMat);
      trunk.scale.y = scaleH;
      trunk.position.y = 2.2 * scaleH;
      trunk.castShadow = true;
      tree.add(trunk);

      const c1 = new THREE.Mesh(this.sharedGeo.canopyLg, i % 2 === 0 ? leafDark : leafMid);
      c1.position.y = 4.1 * scaleH;
      tree.add(c1);

      const c2 = new THREE.Mesh(this.sharedGeo.canopySm, i % 2 === 0 ? leafMid : leafDark);
      c2.position.y = 5.4 * scaleH;
      tree.add(c2);

      g.add(tree);
      this.collisionSystem.addCenteredBox(tx, tz, 0.72, 0.72, `tree_1944_${i}`);
    }

    // Slender bamboo clusters framing the highland forest corners
    const bambooClusters = [[-35.0, 22.4], [-19.0, 23.6], [-34.2, 34.4], [-19.4, 34.2]];
    for (const [bx, bz] of bambooClusters) {
      for (let k = 0; k < 5; k++) {
        const stalk = new THREE.Mesh(this.sharedGeo.bamboo, bambooMat);
        stalk.position.set(bx + Math.cos(k * 1.3) * 0.35, 2.7, bz + Math.sin(k * 1.3) * 0.35);
        stalk.rotation.z = (k - 2) * 0.04;
        g.add(stalk);
      }
    }

    // Overhead warm highland sunbeam spotlight shining onto Commander Võ Nguyên Giáp & the Flag
    const sunSpot = new THREE.SpotLight(0xfff0c4, 18, 18, Math.PI / 4, 0.5, 1.3);
    sunSpot.position.set(-26.5, 7.1, 29.5);
    const sunTarget = new THREE.Object3D();
    sunTarget.position.set(-27.0, 1.0, 29.0);
    g.add(sunTarget);
    sunSpot.target = sunTarget;
    g.add(sunSpot);
    lights.push(sunSpot);

    // Interactive curatorial lectern right at the clearing entry (clearly marked as 3D Historical Reconstruction!)
    this._buildCuratorialLectern(g, lecternExhibit, -27.0, 22.5, Math.PI);

    this.root.add(g);
  }
}
