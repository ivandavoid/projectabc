import * as THREE from 'three';
import { EXHIBITS } from '../data/exhibits.js';
import { createArtifactModel } from './ArtifactModels.js';

export const LEARNING_KIOSKS = [
  {
    id: 'kiosk_hall',
    kind: 'kiosk',
    zoneId: 'hall',
    quizZoneId: 'comprehensive',
    badge: 'SẢNH CHÍNH · KIỂM TRA TỔNG HỢP',
    title: 'Trạm Ôn tập Tổng hợp (5 Giai đoạn)',
    subtitle: 'Bài kiểm tra tổng hợp kiến thức lịch sử Việt Nam 1945–Nay',
    placement: { x: -5.2, z: -0.4, rotY: 0.45 },
  },
  {
    id: 'kiosk_zone1',
    kind: 'kiosk',
    zoneId: 'zone1',
    quizZoneId: 'zone1',
    badge: 'KHU I · 1927 – 9/1945',
    title: 'Trạm Ôn tập Khu I — Cách mạng tháng Tám',
    subtitle: 'Đường Kách Mệnh, Tiến quân ca, Tổng khởi nghĩa & Quốc khánh 2/9',
    placement: { x: -19.6, z: -3.4, rotY: -Math.PI / 2 },
  },
  {
    id: 'kiosk_zone2',
    kind: 'kiosk',
    zoneId: 'zone2',
    quizZoneId: 'zone2',
    badge: 'KHU II · 1945 – 1954',
    title: 'Trạm Ôn tập Khu II — Kháng chiến chống Pháp',
    subtitle: '60 ngày đêm Hà Nội, Biên giới 1950, Điện Biên Phủ & Genève',
    placement: { x: -19.6, z: -33.8, rotY: -Math.PI / 2 },
  },
  {
    id: 'kiosk_zone3',
    kind: 'kiosk',
    zoneId: 'zone3',
    quizZoneId: 'zone3',
    badge: 'KHU III · 1954 – 1975',
    title: 'Trạm Ôn tập Khu III — Kháng chiến chống Mỹ',
    subtitle: 'Trường Sơn, Tết Mậu Thân 1968, 12 ngày đêm 1972 & 30/4/1975',
    placement: { x: 8.4, z: -22.2, rotY: -Math.PI / 2 },
  },
  {
    id: 'kiosk_zone4',
    kind: 'kiosk',
    zoneId: 'zone4',
    quizZoneId: 'zone4',
    badge: 'KHU IV · 1975 – 1989',
    title: 'Trạm Ôn tập Khu IV — Bảo vệ Tổ quốc',
    subtitle: 'Biên giới Tây Nam, Biên giới phía Bắc, Trường Sa & Gạc Ma',
    placement: { x: 33.0, z: -19.8, rotY: Math.PI },
  },
  {
    id: 'kiosk_zone4b',
    kind: 'kiosk',
    zoneId: 'zone4b',
    quizZoneId: 'zone4',
    badge: 'KHU IV-B · 1978 – 1989',
    title: 'Trạm Ôn tập Nghĩa vụ Quốc tế & Bảo vệ Tổ quốc',
    subtitle: 'Quân tình nguyện Việt Nam tại Campuchia & bảo vệ biên giới',
    placement: { x: 20.4, z: -48.2, rotY: Math.PI * 0.25 },
  },
  {
    id: 'kiosk_zone5',
    kind: 'kiosk',
    zoneId: 'zone5',
    quizZoneId: 'zone5',
    badge: 'KHU V · 1986 – NAY',
    title: 'Trạm Ôn tập Khu V — Đổi mới & Hội nhập',
    subtitle: 'Đại hội VI, hội nhập ASEAN/APEC/WTO & Quốc phòng hiện đại',
    placement: { x: 19.8, z: 5.4, rotY: Math.PI / 2 },
  },
];

/**
 * Populates every museum room with:
 * - Wall-mounted framed historical photographs, archival documents, and maps
 * - Pedestal-mounted custom 3D reconstructed artifact models
 * - Physical 3D Learning Center Kiosks inside each exhibition hall
 * - Registers raycastable interactable targets, collision boxes, and lazy-loaded artwork textures with ZoneLoader.
 */
export class ExhibitBuilder {
  constructor(scene, textureFactory, collisionSystem, zoneLoader, zoneLightsMap) {
    this.scene = scene;
    this.textureFactory = textureFactory;
    this.collisionSystem = collisionSystem;
    this.zoneLoader = zoneLoader;
    this.zoneLightsMap = zoneLightsMap;

    this.root = new THREE.Group();
    this.root.name = 'MuseumExhibits';
    this.scene.add(this.root);

    this.interactables = []; // Meshes carrying userData.exhibitId
    this.animatedModels = []; // Slow gently-rotating sculptural highlights if desired
    this.zoneFramesMap = new Map();

    this.frameMat = new THREE.MeshStandardMaterial({
      color: 0x2a2018,
      roughness: 0.42,
      metalness: 0.35,
    });
    this.goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xc89d47,
      roughness: 0.28,
      metalness: 0.82,
    });
    this.pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.38,
      metalness: 0.18,
    });
    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.0,
      transmission: 0.0,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
  }

  build() {
    for (const exhibit of EXHIBITS) {
      if (exhibit.kind === 'frame') {
        this._buildFramedExhibit(exhibit);
      } else if (exhibit.kind === 'model3d') {
        this._buildModelPedestal(exhibit);
      }
    }

    // Place physical 3D Learning Center Kiosks inside Sảnh chính and all exhibition zones
    for (const kiosk of LEARNING_KIOSKS) {
      this._buildLearningKiosk(kiosk);
    }

    // Register all zones' frame textures + lights into ZoneLoader
    for (const [zoneId, lights] of this.zoneLightsMap.entries()) {
      this.zoneLoader.registerZone(zoneId, {
        frames: this.zoneFramesMap.get(zoneId) || [],
        lights,
      });
    }

    return {
      interactables: this.interactables,
      animatedModels: this.animatedModels,
    };
  }

  _buildFramedExhibit(exhibit) {
    const p = exhibit.placement;
    const w = p.width || 2.6;
    const aspect = exhibit.aspect || 1.5;
    const h = Math.min(Math.max(w / aspect, 1.15), 2.55);
    const actualW = h * aspect;

    const group = new THREE.Group();
    group.position.set(p.x, p.y, p.z);
    group.rotation.y = p.rotY || 0;

    // Outer dark timber frame
    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(actualW + 0.22, h + 0.22, 0.09),
      this.frameMat
    );
    outerFrame.position.z = -0.02;
    outerFrame.castShadow = true;
    group.add(outerFrame);

    // Inner antique bronze fillet
    const innerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(actualW + 0.08, h + 0.08, 0.095),
      this.goldTrimMat
    );
    innerFrame.position.z = -0.015;
    group.add(innerFrame);

    // Artwork plane (starts with crisp placeholder, streamed per zone by ZoneLoader)
    const artMat = new THREE.MeshStandardMaterial({
      map: this.textureFactory.createPlaceholderTexture(),
      roughness: 0.42,
      metalness: 0.04,
    });
    const artMesh = new THREE.Mesh(new THREE.PlaneGeometry(actualW, h), artMat);
    artMesh.position.z = 0.036;
    artMesh.userData = { exhibitId: exhibit.id, exhibit, highlightTarget: innerFrame };
    group.add(artMesh);
    this.interactables.push(artMesh);

    // Track for ZoneLoader
    if (!this.zoneFramesMap.has(exhibit.zoneId)) this.zoneFramesMap.set(exhibit.zoneId, []);
    this.zoneFramesMap.get(exhibit.zoneId).push({ mesh: artMesh, exhibit, loaded: false });

    // Overhead gallery brass picture light bar
    const lampBar = new THREE.Mesh(new THREE.BoxGeometry(Math.min(actualW * 0.55, 1.2), 0.045, 0.08), this.goldTrimMat);
    lampBar.position.set(0, h / 2 + 0.24, 0.22);
    group.add(lampBar);

    const lampArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.24), this.goldTrimMat);
    lampArm.position.set(0, h / 2 + 0.24, 0.1);
    group.add(lampArm);

    // Mounted bronze caption plaque directly beneath artwork
    const plaqueTex = this.textureFactory.createPlaqueTexture(exhibit);
    const plaqueW = Math.min(actualW, 1.48);
    const plaqueH = plaqueW / 3;
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(plaqueW, plaqueH),
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.45 })
    );
    plaque.position.set(0, -h / 2 - plaqueH / 2 - 0.18, 0.025);
    plaque.userData = { exhibitId: exhibit.id, exhibit, highlightTarget: innerFrame };
    group.add(plaque);
    this.interactables.push(plaque);

    this.root.add(group);
  }

  _buildModelPedestal(exhibit) {
    const p = exhibit.placement;
    const pw = p.pedestalW || 2.0;
    const pd = p.pedestalD || 1.6;
    const ph = p.pedestalH || 0.85;

    const group = new THREE.Group();
    group.position.set(p.x, 0, p.z);
    group.rotation.y = p.rotY || 0;

    // Stepped museum stone & bronze pedestal
    const plinthStep = new THREE.Mesh(
      new THREE.BoxGeometry(pw + 0.22, 0.12, pd + 0.22),
      this.goldTrimMat
    );
    plinthStep.position.y = 0.06;
    plinthStep.receiveShadow = true;
    group.add(plinthStep);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(pw, ph - 0.12, pd),
      this.pedestalMat
    );
    body.position.y = 0.12 + (ph - 0.12) / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const topTrim = new THREE.Mesh(
      new THREE.BoxGeometry(pw + 0.06, 0.05, pd + 0.06),
      this.goldTrimMat
    );
    topTrim.position.y = ph + 0.025;
    group.add(topTrim);

    // Instantiate the custom 3D reconstructed artifact model
    const model = createArtifactModel(exhibit.modelType);
    model.position.y = ph + 0.05;
    group.add(model);

    if (exhibit.modelType === 'hoi_nhap') {
      this.animatedModels.push(model);
    }

    // Optional museum glass vitrine
    if (p.glassCase) {
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      const gh = Math.max(size.y + 0.25, 0.95);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.06, gh, pd - 0.06), this.glassMat);
      glass.position.y = ph + 0.05 + gh / 2;
      group.add(glass);

      // Subtle brass corner posts for vitrine
      const postGeo = new THREE.BoxGeometry(0.024, gh, 0.024);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(postGeo, this.goldTrimMat);
          post.position.set(sx * (pw / 2 - 0.04), ph + 0.05 + gh / 2, sz * (pd / 2 - 0.04));
          group.add(post);
        }
      }
    }

    // Angled bronze caption plaque on front face of pedestal
    const plaqueTex = this.textureFactory.createPlaqueTexture(exhibit);
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(pw * 0.78, 1.35), 0.42),
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.42 })
    );
    plaque.position.set(0, ph * 0.62, pd / 2 + 0.04);
    plaque.rotation.x = -0.22;
    group.add(plaque);

    // Invisible unified raycast collider box around pedestal + artifact for smooth E/tap interaction
    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(pw + 0.15, ph + 1.8, pd + 0.15),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.y = (ph + 1.8) / 2;
    hitBox.userData = { exhibitId: exhibit.id, exhibit, highlightTarget: topTrim };
    group.add(hitBox);
    this.interactables.push(hitBox);

    // Register AABB collision for pedestal (conservative bounding box accounting for rotation)
    const rot = Math.abs(p.rotY || 0);
    const effW = Math.abs(pw * Math.cos(rot)) + Math.abs(pd * Math.sin(rot)) + 0.24;
    const effD = Math.abs(pw * Math.sin(rot)) + Math.abs(pd * Math.cos(rot)) + 0.24;
    this.collisionSystem.addCenteredBox(p.x, p.z, effW, effD, `pedestal_${exhibit.id}`);

    this.root.add(group);
  }

  /**
   * Build a physical 3D Learning Center Kiosk terminal inside an exhibition hall.
   * Visitors must walk close to the kiosk, aim at it, and press [E] to launch that zone's quiz.
   */
  _buildLearningKiosk(kiosk) {
    const p = kiosk.placement;
    const group = new THREE.Group();
    group.name = `Kiosk_${kiosk.id}`;
    group.position.set(p.x, 0, p.z);
    group.rotation.y = p.rotY || 0;

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e24,
      roughness: 0.36,
      metalness: 0.65,
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: 0x7c151b,
      roughness: 0.42,
      metalness: 0.2,
    });

    // Weighted stepped stone/bronze floor base
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.1, 0.78), this.goldTrimMat);
    base.position.y = 0.05;
    base.receiveShadow = true;
    group.add(base);

    const lowerPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.14, 0.66), steelMat);
    lowerPlinth.position.y = 0.17;
    group.add(lowerPlinth);

    // Ergonomic kiosk body column
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.02, 0.42), steelMat);
    body.position.set(0, 0.74, -0.04);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Crimson & gold vertical front fascia strip
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.88, 0.03), crimsonAccentMat);
    fascia.position.set(0, 0.72, 0.18);
    group.add(fascia);

    const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.96, 0.44), this.goldTrimMat);
    trimLeft.position.set(-0.29, 0.74, -0.04);
    group.add(trimLeft);
    const trimRight = trimLeft.clone();
    trimRight.position.x = 0.29;
    group.add(trimRight);

    // Slanted touchscreen console head (angled 38° ergonomically toward standing visitor)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.32, 0.04);
    headGroup.rotation.x = -0.62;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.62, 0.08), this.goldTrimMat);
    bezel.castShadow = true;
    headGroup.add(bezel);

    const innerHousing = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.56, 0.09), steelMat);
    headGroup.add(innerHousing);

    const screenTex = this.textureFactory.createKioskScreenTexture(kiosk);
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      roughness: 0.25,
      metalness: 0.05,
      emissive: 0x382d1a,
      emissiveMap: screenTex,
      emissiveIntensity: 0.62,
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.52), screenMat);
    screenPlane.position.z = 0.05;
    headGroup.add(screenPlane);
    group.add(headGroup);

    // Overhead tall wayfinding pylon arch + glowing gold "TRẠM ÔN TẬP" crown bar
    const mastL = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 1.15, 10), this.goldTrimMat);
    mastL.position.set(-0.42, 1.65, -0.18);
    group.add(mastL);
    const mastR = mastL.clone();
    mastR.position.x = 0.42;
    group.add(mastR);

    const crownSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.22, 0.07),
      crimsonAccentMat
    );
    crownSign.position.set(0, 2.24, -0.18);
    group.add(crownSign);

    const crownTextTex = this.textureFactory.createSignTexture('KIOSK ÔN TẬP · [E]');
    const crownFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.17),
      new THREE.MeshStandardMaterial({
        map: crownTextTex,
        emissive: 0x3b2c12,
        emissiveIntensity: 0.5,
      })
    );
    crownFace.position.set(0, 2.24, -0.14);
    group.add(crownFace);

    const crownBack = crownFace.clone();
    crownBack.rotation.y = Math.PI;
    crownBack.position.z = -0.22;
    group.add(crownBack);

    // Unified raycast hitbox for [E] and tap interaction
    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.04, 2.35, 0.92),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.y = 1.18;
    hitBox.userData = { kioskId: kiosk.id, target: kiosk, highlightTarget: bezel };
    group.add(hitBox);
    this.interactables.push(hitBox);

    // AABB collision so visitor cannot walk through the kiosk
    this.collisionSystem.addCenteredBox(p.x, p.z, 1.02, 0.88, `kiosk_${kiosk.id}`);
    this.root.add(group);
  }
}
