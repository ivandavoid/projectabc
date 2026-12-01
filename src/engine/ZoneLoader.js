import * as THREE from 'three';
import { ZONE_MAP } from '../config/layout.js';

/**
 * Zone-based dynamic resource loader and lighting budget manager.
 * Loads historical artwork textures on demand per zone (plus immediate neighbors),
 * caches loaded textures, gracefully falls back on errors, and toggles active lights
 * by proximity so WebGL stays fast and crisp on both desktop and mobile devices.
 */
export class ZoneLoader {
  constructor(textureFactory, onZoneError) {
    this.textureFactory = textureFactory;
    this.onZoneError = onZoneError;
    this.loader = new THREE.TextureLoader();

    // Map<zoneId, { frames: Array<{mesh, exhibit, loaded}>, lights: Light[], group: Group, state }>
    this.zoneRegistry = new Map();
    this.textureCache = new Map();
    this.activeZoneId = null;
  }

  registerZone(zoneId, data) {
    this.zoneRegistry.set(zoneId, {
      frames: data.frames || [],
      lights: data.lights || [],
      state: 'idle', // idle | loading | loaded
    });
  }

  /**
   * Activate a zone: stream its textures + immediate neighbors' textures,
   * and optimize active lights to only keep current + adjacent zones powered.
   */
  async activateZone(zoneId, onProgress) {
    const zone = ZONE_MAP[zoneId];
    if (!zone) return;

    this.activeZoneId = zoneId;
    const activeSet = new Set([zoneId, ...(zone.neighbors || [])]);

    // Update light activation budget (keeps shader uniforms small & GPU fast)
    for (const [id, entry] of this.zoneRegistry.entries()) {
      const shouldBeLit = activeSet.has(id);
      for (const light of entry.lights) {
        light.visible = shouldBeLit;
      }
    }

    // Prioritize current zone first
    await this.loadZoneAssets(zoneId, onProgress);

    // Preload immediate neighbors silently in background
    for (const neighborId of zone.neighbors || []) {
      this.loadZoneAssets(neighborId);
    }
  }

  async loadZoneAssets(zoneId, onProgress) {
    const entry = this.zoneRegistry.get(zoneId);
    if (!entry || entry.state === 'loaded' || entry.state === 'loading') {
      if (onProgress) onProgress(1);
      return;
    }

    entry.state = 'loading';
    const frames = entry.frames;
    if (frames.length === 0) {
      entry.state = 'loaded';
      if (onProgress) onProgress(1);
      return;
    }

    let completed = 0;
    const promises = frames.map((item) =>
      this._loadFrameTexture(item).finally(() => {
        completed++;
        if (onProgress) onProgress(completed / frames.length);
      })
    );

    await Promise.all(promises);
    entry.state = 'loaded';
  }

  _loadFrameTexture(item) {
    const { mesh, exhibit } = item;
    if (!exhibit.image) return Promise.resolve();

    if (this.textureCache.has(exhibit.image)) {
      this._applyTexture(mesh, this.textureCache.get(exhibit.image));
      item.loaded = true;
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      this.loader.load(
        exhibit.image,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = this.textureFactory.maxAnisotropy;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.generateMipmaps = true;
          this.textureCache.set(exhibit.image, tex);
          this._applyTexture(mesh, tex);
          item.loaded = true;
          resolve();
        },
        undefined,
        (err) => {
          console.warn(`Không tải được tư liệu ảnh: ${exhibit.image}`, err);
          const fallback = this.textureFactory.createFallbackImageTexture(exhibit);
          this._applyTexture(mesh, fallback);
          item.loaded = true;
          item.failed = true;
          if (this.onZoneError) this.onZoneError(exhibit);
          resolve();
        }
      );
    });
  }

  _applyTexture(mesh, tex) {
    if (mesh.material) {
      mesh.material.map = tex;
      mesh.material.color.setHex(0xffffff);
      mesh.material.needsUpdate = true;
    }
  }
}
