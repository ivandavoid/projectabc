import * as THREE from 'three';
import { EXHIBITS } from '../data/exhibits.js';
import { createArtifactModel } from './ArtifactModels.js';

/**
 * Populates every museum room with:
 * - Wall-mounted framed historical photographs, archival documents, and maps (with bronze frames, glass sheen, and caption plaques)
 * - Pedestal-mounted custom 3D reconstructed artifact models (with optional glass vitrines, caption lecterns, and subtle rotation)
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
}
