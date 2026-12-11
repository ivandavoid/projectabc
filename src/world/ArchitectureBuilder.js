import * as THREE from 'three';
import { ZONES, CORRIDORS } from '../config/layout.js';

const WALL_THICKNESS = 0.24;

/**
 * Constructs the entire 3D museum architecture:
 * - Sảnh chính (grand hall with skylight dome, columns, monumental banner, directory board)
 * - 5 distinct themed exhibition halls (unique materials, lighting moods, ceiling architecture, intro & chronology wall boards)
 * - 6 connecting architectural corridors with bronze arch portals, directional lintel signs, and floor guide strips
 * - Registers all structural AABB colliders into CollisionSystem and zone lights into ZoneLoader.
 */
export class ArchitectureBuilder {
  constructor(scene, textureFactory, collisionSystem, zoneLoader) {
    this.scene = scene;
    this.textureFactory = textureFactory;
    this.collisionSystem = collisionSystem;
    this.zoneLoader = zoneLoader;

    this.root = new THREE.Group();
    this.root.name = 'MuseumArchitecture';
    this.scene.add(this.root);

    this.sharedBronzeMat = new THREE.MeshStandardMaterial({
      color: 0xc69c47,
      roughness: 0.32,
      metalness: 0.78,
    });
    this.sharedDarkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x1b1715,
      roughness: 0.55,
      metalness: 0.25,
    });
    this.sharedCrimsonMat = new THREE.MeshStandardMaterial({
      color: 0x7a1419,
      roughness: 0.5,
      metalness: 0.12,
    });
    this.sharedSkylightMat = new THREE.MeshBasicMaterial({
      color: 0xfff6e5,
    });

    this.zoneLightsMap = new Map();
    this.wallOccluders = [];
  }

  build() {
    for (const zone of ZONES) {
      this._buildZone(zone);
    }
    for (const cor of CORRIDORS) {
      this._buildCorridor(cor);
    }
    return {
      zoneLightsMap: this.zoneLightsMap,
      wallOccluders: this.wallOccluders,
    };
  }

  _buildZone(zone) {
    const group = new THREE.Group();
    group.name = `Room_${zone.id}`;
    const b = zone.bounds;
    const width = b.maxX - b.minX;
    const depth = b.maxZ - b.minZ;
    const cx = (b.minX + b.maxX) / 2;
    const cz = (b.minZ + b.maxZ) / 2;
    const h = zone.height;
    const t = zone.theme;
    const lights = [];

    // 1. Floor
    const floorMat = this.textureFactory.getFloorMaterial(t.floorStyle, Math.round(width / 3), Math.round(depth / 3));
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0, cz);
    floor.receiveShadow = true;
    group.add(floor);

    // 2. Ceiling
    const ceilMat = new THREE.MeshStandardMaterial({
      color: t.ceilingColor,
      roughness: 0.85,
      metalness: 0.1,
    });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(cx, h, cz);
    group.add(ceil);

    // Architectural ceiling details: skylight atrium and/or structural ribs
    if (t.skylight) {
      const skyW = width * 0.44;
      const skyD = depth * 0.44;
      // Recessed glowing skylight diffuser
      const skyPane = new THREE.Mesh(new THREE.PlaneGeometry(skyW, skyD), this.sharedSkylightMat);
      skyPane.rotation.x = Math.PI / 2;
      skyPane.position.set(cx, h - 0.04, cz);
      group.add(skyPane);

      // Bronze coffered skylight frame & cross-mullions
      const frameH = 0.22;
      const edges = [
        [skyW + 0.3, frameH, 0.22, cx, h - frameH / 2, cz - skyD / 2],
        [skyW + 0.3, frameH, 0.22, cx, h - frameH / 2, cz + skyD / 2],
        [0.22, frameH, skyD + 0.3, cx - skyW / 2, h - frameH / 2, cz],
        [0.22, frameH, skyD + 0.3, cx + skyW / 2, h - frameH / 2, cz],
        [skyW, 0.12, 0.12, cx, h - 0.08, cz],
        [0.12, 0.12, skyD, cx, h - 0.08, cz],
      ];
      for (const [ew, eh, ed, ex, ey, ez] of edges) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(ew, eh, ed), this.sharedBronzeMat);
        m.position.set(ex, ey, ez);
        group.add(m);
      }
    }

    if (t.ribbedCeiling) {
      const count = 4;
      for (let i = 1; i <= count; i++) {
        const zPos = b.minZ + (depth / (count + 1)) * i;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(width - 0.4, 0.28, 0.24), this.sharedDarkTrimMat);
        beam.position.set(cx, h - 0.14, zPos);
        group.add(beam);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(width - 0.6, 0.04, 0.26), this.sharedBronzeMat);
        strip.position.set(cx, h - 0.29, zPos);
        group.add(strip);
      }
    }

    // 3. Perimeter Walls with Doorway Cutouts & Collision Boxes
    const plasterMaps = this.textureFactory.getWallPlasterMaps(4, 2);
    const baseWallMat = new THREE.MeshStandardMaterial({
      color: t.wallColor,
      bumpMap: plasterMaps.bumpMap,
      bumpScale: 0.008,
      roughness: 0.78,
      metalness: 0.04,
    });
    const accentWallMat = new THREE.MeshStandardMaterial({
      color: t.accentColor,
      bumpMap: plasterMaps.bumpMap,
      bumpScale: 0.008,
      roughness: 0.68,
      metalness: 0.08,
    });

    const sides = ['north', 'south', 'west', 'east'];
    for (const side of sides) {
      const mat = t.accentWall === side ? accentWallMat : baseWallMat;
      const doorway = (zone.doorways || []).find((d) => d.wall === side);
      this._buildWallWithOptionalDoor(group, zone, side, mat, doorway);
    }

    // 4. Special Hall / Zone Architectural Features
    if (zone.id === 'hall') {
      this._buildMainHallFeatures(group, zone, lights);
    } else {
      this._buildZoneInfoWalls(group, zone);
    }

    // 5. Room Lighting (balanced key + accent lights registered to ZoneLoader)
    const keyLight = new THREE.PointLight(t.keyLightColor, t.keyLightIntensity * 18, Math.max(width, depth) * 1.45, 1.45);
    keyLight.position.set(cx, h - 0.75, cz);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(512, 512);
    keyLight.shadow.bias = -0.001;
    group.add(keyLight);
    lights.push(keyLight);

    // Secondary fill lights positioned toward the focal exhibit areas
    const subOffsets = [
      [-width * 0.28, -depth * 0.25],
      [width * 0.28, depth * 0.25],
    ];
    for (const [ox, oz] of subOffsets) {
      const fill = new THREE.PointLight(t.accentLightColor, t.keyLightIntensity * 11.5, Math.max(width, depth) * 1.25, 1.45);
      fill.position.set(cx + ox, h - 1.0, cz + oz);
      group.add(fill);
      lights.push(fill);
    }

    this.zoneLightsMap.set(zone.id, lights);
    this.root.add(group);
  }

  _buildWallWithOptionalDoor(group, zone, side, mat, doorway) {
    const b = zone.bounds;
    const h = zone.height;
    const thick = WALL_THICKNESS;

    const addSegment = (x1, x2, z1, z2, yBottom, yTop, registerCollision = true) => {
      const sw = Math.abs(x2 - x1);
      const sd = Math.abs(z2 - z1);
      const sh = yTop - yBottom;
      if (sw < 0.02 || sd < 0.02 || sh < 0.02) return;

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), mat);
      mesh.position.set((x1 + x2) / 2, yBottom + sh / 2, (z1 + z2) / 2);
      mesh.receiveShadow = true;
      group.add(mesh);
      this.wallOccluders.push(mesh);

      // Baseboard & crown trim for full-height wall segments
      if (yBottom === 0) {
        const isHoriz = sw > sd;
        const baseMesh = new THREE.Mesh(
          new THREE.BoxGeometry(sw + (isHoriz ? 0 : 0.05), 0.2, sd + (isHoriz ? 0.05 : 0)),
          this.sharedDarkTrimMat
        );
        baseMesh.position.set((x1 + x2) / 2, 0.1, (z1 + z2) / 2);
        group.add(baseMesh);

        const crown = new THREE.Mesh(
          new THREE.BoxGeometry(sw + (isHoriz ? 0 : 0.05), 0.12, sd + (isHoriz ? 0.05 : 0)),
          this.sharedBronzeMat
        );
        crown.position.set((x1 + x2) / 2, yTop - 0.06, (z1 + z2) / 2);
        group.add(crown);
      }

      if (registerCollision && yBottom === 0) {
        this.collisionSystem.addBox(x1, x2, z1, z2, `wall_${zone.id}_${side}`);
      }
    };

    if (side === 'north' || side === 'south') {
      const zCenter = side === 'north' ? b.minZ - thick / 2 : b.maxZ + thick / 2;
      const z1 = zCenter - thick / 2;
      const z2 = zCenter + thick / 2;
      if (!doorway) {
        addSegment(b.minX, b.maxX, z1, z2, 0, h, true);
      } else {
        addSegment(b.minX, doorway.min, z1, z2, 0, h, true);
        addSegment(doorway.max, b.maxX, z1, z2, 0, h, true);
        addSegment(doorway.min, doorway.max, z1, z2, doorway.height, h, false);
        this._buildDoorPortal(group, (doorway.min + doorway.max) / 2, side === 'north' ? b.minZ : b.maxZ, doorway.max - doorway.min, doorway.height, side, doorway.label);
      }
    } else {
      const xCenter = side === 'west' ? b.minX - thick / 2 : b.maxX + thick / 2;
      const x1 = xCenter - thick / 2;
      const x2 = xCenter + thick / 2;
      if (!doorway) {
        addSegment(x1, x2, b.minZ, b.maxZ, 0, h, true);
      } else {
        addSegment(x1, x2, b.minZ, doorway.min, 0, h, true);
        addSegment(x1, x2, doorway.max, b.maxZ, 0, h, true);
        addSegment(x1, x2, doorway.min, doorway.max, doorway.height, h, false);
        this._buildDoorPortal(group, side === 'west' ? b.minX : b.maxX, (doorway.min + doorway.max) / 2, doorway.max - doorway.min, doorway.height, side, doorway.label);
      }
    }
  }

  _buildDoorPortal(group, px, pz, span, height, side, label) {
    const portal = new THREE.Group();
    portal.position.set(px, 0, pz);

    // Orient portal so local +Z points INTO the room
    const rotMap = { north: 0, south: Math.PI, west: Math.PI / 2, east: -Math.PI / 2 };
    portal.rotation.y = rotMap[side] || 0;

    // Bronze jamb pillars & lintel beam
    const jambGeo = new THREE.BoxGeometry(0.18, height, 0.34);
    const leftJamb = new THREE.Mesh(jambGeo, this.sharedBronzeMat);
    leftJamb.position.set(-span / 2 + 0.08, height / 2, 0);
    portal.add(leftJamb);

    const rightJamb = new THREE.Mesh(jambGeo, this.sharedBronzeMat);
    rightJamb.position.set(span / 2 - 0.08, height / 2, 0);
    portal.add(rightJamb);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(span + 0.16, 0.2, 0.38), this.sharedBronzeMat);
    lintel.position.set(0, height + 0.06, 0);
    portal.add(lintel);

    // Overhead directional sign facing into the room
    if (label) {
      const signTex = this.textureFactory.createSignTexture(label);
      const signMat = new THREE.MeshStandardMaterial({
        map: signTex,
        roughness: 0.4,
        metalness: 0.1,
        emissive: 0x221b10,
        emissiveIntensity: 0.35,
      });
      const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.64), signMat);
      signMesh.position.set(0, height + 0.56, 0.16);
      portal.add(signMesh);
    }

    group.add(portal);
  }

  _buildMainHallFeatures(group, zone, lights) {
    // 1. Monumental 3D Sculpted Ho Chi Minh Quote Frieze (Top Center North Wall — visible immediately on entry)
    const quoteGroup = new THREE.Group();
    quoteGroup.position.set(0, 6.55, -8.76);

    const quoteW = 10.6;
    const quoteH = 2.05;

    // Stepped obsidian architectural stone plinth
    const stoneBack = new THREE.Mesh(
      new THREE.BoxGeometry(quoteW + 0.65, quoteH + 0.48, 0.24),
      this.sharedDarkTrimMat
    );
    stoneBack.position.z = -0.14;
    quoteGroup.add(stoneBack);

    // Beveled solid gold bronze outer frame
    const goldFrame = new THREE.Mesh(
      new THREE.BoxGeometry(quoteW + 0.28, quoteH + 0.24, 0.16),
      this.sharedBronzeMat
    );
    goldFrame.position.z = -0.05;
    quoteGroup.add(goldFrame);

    // Embossed gold relief plaque with exact quote: “KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP TỰ DO” — HỒ CHÍ MINH
    const monumentTex = this.textureFactory.createQuoteMonumentTexture();
    const monumentFace = new THREE.Mesh(
      new THREE.PlaneGeometry(quoteW, quoteH),
      new THREE.MeshStandardMaterial({
        map: monumentTex,
        roughness: 0.34,
        metalness: 0.28,
        emissive: 0x2b1804,
        emissiveIntensity: 0.35,
      })
    );
    monumentFace.position.z = 0.04;
    quoteGroup.add(monumentFace);

    // 3D Extruded Gold Stars flanking the ceremonial quote
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 0.26 : 0.11;
      const a = (i * Math.PI) / 5 + Math.PI / 2;
      if (i === 0) starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    starShape.closePath();
    const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 });
    starGeo.center();
    const brightGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf4c842,
      roughness: 0.22,
      metalness: 0.85,
      emissive: 0x4a3208,
      emissiveIntensity: 0.35,
    });
    for (const sx of [-quoteW / 2 - 0.68, quoteW / 2 + 0.68]) {
      const star = new THREE.Mesh(starGeo, brightGoldMat);
      star.position.set(sx, 0, 0.06);
      quoteGroup.add(star);
    }

    // Overhead brass gallery track + 3 dedicated spotlights illuminating the quote
    const trackBar = new THREE.Mesh(new THREE.BoxGeometry(quoteW - 0.8, 0.06, 0.08), this.sharedBronzeMat);
    trackBar.position.set(0, quoteH / 2 + 0.34, 0.72);
    quoteGroup.add(trackBar);

    for (const lx of [-3.4, 0, 3.4]) {
      const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 12), this.sharedDarkTrimMat);
      lampHousing.position.set(lx, quoteH / 2 + 0.24, 0.72);
      lampHousing.rotation.x = 0.55;
      quoteGroup.add(lampHousing);

      const spot = new THREE.SpotLight(0xffe6a8, 12, 9.5, Math.PI / 4, 0.55, 1.4);
      spot.position.set(lx, 7.65, -7.75);
      const target = new THREE.Object3D();
      target.position.set(lx * 0.8, 6.45, -8.72);
      group.add(target);
      spot.target = target;
      group.add(spot);
      if (lights) lights.push(spot);
    }

    group.add(quoteGroup);

    // 2. Monumental North Title Banner (cleanly framed below the Ho Chi Minh Quote)
    const bannerTex = this.textureFactory.createMainHallBannerTexture();
    const bannerMat = new THREE.MeshStandardMaterial({
      map: bannerTex,
      roughness: 0.42,
      metalness: 0.1,
    });
    const bannerW = 7.6;
    const bannerH = 3.1;
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(bannerW, bannerH), bannerMat);
    banner.position.set(0, 3.3, -8.84);
    group.add(banner);

    const bannerFrame = new THREE.Mesh(new THREE.BoxGeometry(bannerW + 0.24, bannerH + 0.24, 0.1), this.sharedBronzeMat);
    bannerFrame.position.set(0, 3.3, -8.9);
    group.add(bannerFrame);

    // 3. Right-side Directory Wall Board on North Wall
    const dirTex = this.textureFactory.createDirectoryBoardTexture(ZONES);
    const dirBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 2.32),
      new THREE.MeshStandardMaterial({ map: dirTex, roughness: 0.45 })
    );
    dirBoard.position.set(6.2, 2.55, -8.84);
    group.add(dirBoard);

    const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(3.26, 2.48, 0.08), this.sharedBronzeMat);
    dirFrame.position.set(6.2, 2.55, -8.89);
    group.add(dirFrame);

    // 4. South Entrance Wall Quote Plaque (matching exact text)
    const quoteTex = this.textureFactory.createQuoteMonumentTexture();
    const quoteMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 1.6),
      new THREE.MeshStandardMaterial({ map: quoteTex, roughness: 0.36, metalness: 0.2 })
    );
    quoteMesh.rotation.y = Math.PI;
    quoteMesh.position.set(0, 3.4, 8.85);
    group.add(quoteMesh);

    // 4. Four Grand Ceremonial Marble & Bronze Columns
    const colPositions = [
      [-6.2, -4.6],
      [6.2, -4.6],
      [-6.2, 4.6],
      [6.2, 4.6],
    ];
    const colMat = new THREE.MeshStandardMaterial({
      color: 0xe6dfd1,
      roughness: 0.35,
      metalness: 0.08,
    });
    for (const [cx, cz] of colPositions) {
      const colGroup = new THREE.Group();
      colGroup.position.set(cx, 0, cz);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 1.15), this.sharedDarkTrimMat);
      plinth.position.y = 0.275;
      colGroup.add(plinth);

      const ringBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.14, 20), this.sharedBronzeMat);
      ringBottom.position.y = 0.62;
      colGroup.add(ringBottom);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.41, zone.height - 1.3, 20), colMat);
      shaft.position.y = 0.69 + (zone.height - 1.3) / 2;
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      colGroup.add(shaft);

      const capital = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.36, 1.12), this.sharedBronzeMat);
      capital.position.y = zone.height - 0.18;
      colGroup.add(capital);

      group.add(colGroup);
      this.collisionSystem.addCenteredBox(cx, cz, 1.18, 1.18, 'hall_column');
    }

    // 5. Floor Brass Guidance Strip pointing West to Khu I
    const guideStrip = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.18), this.sharedBronzeMat);
    guideStrip.rotation.x = -Math.PI / 2;
    guideStrip.position.set(-6.3, 0.008, 0);
    group.add(guideStrip);
  }

  /**
   * Place dedicated in-world 3D Intro Panel + Chronological Milestone Wall inside each of the 5 zones.
   */
  _buildZoneInfoWalls(group, zone) {
    const placements = {
      zone1: {
        intro: { x: -18.14, y: 2.35, z: 6.0, rotY: -Math.PI / 2 },
        timeline: { x: -18.14, y: 2.35, z: -6.0, rotY: -Math.PI / 2 },
      },
      zone2: {
        intro: { x: -32.6, y: 2.35, z: -18.14, rotY: Math.PI },
        timeline: { x: -21.4, y: 2.35, z: -18.14, rotY: Math.PI },
      },
      zone3: {
        intro: { x: -9.86, y: 2.4, z: -21.8, rotY: Math.PI / 2 },
        timeline: { x: -9.86, y: 2.4, z: -34.2, rotY: Math.PI / 2 },
      },
      zone4: {
        intro: { x: 18.14, y: 2.35, z: -21.8, rotY: Math.PI / 2 },
        timeline: { x: 18.14, y: 2.35, z: -34.2, rotY: Math.PI / 2 },
      },
      zone4b: {
        intro: { x: 18.14, y: 2.35, z: -53.0, rotY: Math.PI / 2 },
        timeline: { x: 35.86, y: 2.35, z: -53.0, rotY: -Math.PI / 2 },
      },
      diorama_1944: {
        intro: { x: -33.2, y: 2.35, z: 18.14, rotY: 0 },
        timeline: { x: -20.8, y: 2.35, z: 18.14, rotY: 0 },
      },
      diorama_1946: {
        intro: { x: -44.14, y: 2.35, z: -20.4, rotY: -Math.PI / 2 },
        timeline: { x: -44.14, y: 2.35, z: -35.6, rotY: -Math.PI / 2 },
      },
      zone5: {
        intro: { x: 21.4, y: 2.4, z: -9.86, rotY: 0 },
        timeline: { x: 32.6, y: 2.4, z: -9.86, rotY: 0 },
      },
    };

    const cfg = placements[zone.id];
    if (!cfg) return;

    const mountBoard = (tex, pos) => {
      const boardGroup = new THREE.Group();
      boardGroup.position.set(pos.x, pos.y, pos.z);
      boardGroup.rotation.y = pos.rotY;

      const bw = 3.2;
      const bh = 2.4;
      const backing = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.14, bh + 0.14, 0.08), this.sharedBronzeMat);
      backing.position.z = -0.05;
      boardGroup.add(backing);

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(bw, bh),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.44, metalness: 0.06 })
      );
      boardGroup.add(face);
      group.add(boardGroup);
    };

    mountBoard(this.textureFactory.createIntroPanelTexture(zone), cfg.intro);
    mountBoard(this.textureFactory.createMilestonePanelTexture(zone), cfg.timeline);
  }

  _buildCorridor(cor) {
    const group = new THREE.Group();
    group.name = `Corridor_${cor.id}`;
    const b = cor.bounds;
    const w = b.maxX - b.minX;
    const d = b.maxZ - b.minZ;
    const cx = (b.minX + b.maxX) / 2;
    const cz = (b.minZ + b.maxZ) / 2;
    const h = cor.height;

    // Floor
    const floorMat = this.textureFactory.getFloorMaterial('corridor', Math.max(2, Math.round(w / 2)), Math.max(2, Math.round(d / 2)));
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0.002, cz);
    floor.receiveShadow = true;
    group.add(floor);

    // Center bronze guide line along corridor floor
    const stripW = cor.axis === 'x' ? w : 0.16;
    const stripD = cor.axis === 'x' ? 0.16 : d;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(stripW, stripD), this.sharedBronzeMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(cx, 0.009, cz);
    group.add(strip);

    // Ceiling
    const ceil = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ color: 0x181513, roughness: 0.85 })
    );
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(cx, h, cz);
    group.add(ceil);

    // Side walls + collision boxes
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x26211e,
      roughness: 0.72,
      metalness: 0.06,
    });

    if (cor.axis === 'x') {
      // North and South side walls
      for (const zWall of [b.minZ - WALL_THICKNESS / 2, b.maxZ + WALL_THICKNESS / 2]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, WALL_THICKNESS), wallMat);
        wall.position.set(cx, h / 2, zWall);
        group.add(wall);
        this.wallOccluders.push(wall);
        this.collisionSystem.addBox(b.minX, b.maxX, zWall - WALL_THICKNESS / 2, zWall + WALL_THICKNESS / 2, `cor_${cor.id}`);
      }
      // Architectural archway ribs inside corridor
      for (const rx of [b.minX + w * 0.33, b.minX + w * 0.67]) {
        const ribTop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, d), this.sharedBronzeMat);
        ribTop.position.set(rx, h - 0.11, cz);
        group.add(ribTop);
      }
    } else {
      // West and East side walls
      for (const xWall of [b.minX - WALL_THICKNESS / 2, b.maxX + WALL_THICKNESS / 2]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(WALL_THICKNESS, h, d), wallMat);
        wall.position.set(xWall, h / 2, cz);
        group.add(wall);
        this.wallOccluders.push(wall);
        this.collisionSystem.addBox(xWall - WALL_THICKNESS / 2, xWall + WALL_THICKNESS / 2, b.minZ, b.maxZ, `cor_${cor.id}`);
      }
      for (const rz of [b.minZ + d * 0.33, b.minZ + d * 0.67]) {
        const ribTop = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 0.18), this.sharedBronzeMat);
        ribTop.position.set(cx, h - 0.11, rz);
        group.add(ribTop);
      }
    }

    // Subtle warm ceiling light inside corridor (always softly lit for clear wayfinding)
    const corLight = new THREE.PointLight(0xffdfaa, 8.0, 12, 1.6);
    corLight.position.set(cx, h - 0.45, cz);
    group.add(corLight);

    // Attach corridor light to its origin zone so ZoneLoader manages it
    const fromLights = this.zoneLightsMap.get(cor.from);
    if (fromLights) fromLights.push(corLight);

    this.root.add(group);
  }
}
