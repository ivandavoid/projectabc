import * as THREE from 'three';
import { PLAYER_EYE_HEIGHT } from '../config/layout.js';

/**
 * Manages the Three.js WebGLRenderer, Scene, PerspectiveCamera, lighting environment,
 * responsive resize, and adaptive quality tiers (high/medium) for desktop and mobile.
 */
export class SceneManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 820;
    this.quality = this.isMobile ? 'medium' : 'high';

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0b0a);
    this.scene.fog = new THREE.FogExp2(0x110f0d, 0.0115);

    this.camera = new THREE.PerspectiveCamera(
      this.isMobile ? 64 : 58,
      window.innerWidth / window.innerHeight,
      0.1,
      95
    );
    this.camera.position.set(0, PLAYER_EYE_HEIGHT, 6.2);
    this.camera.rotation.order = 'YXZ';

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.applyQuality(this.quality);
    this._setupGlobalLight();
    this._setupResize();

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      console.warn('WebGL context lost');
    });
  }

  _setupGlobalLight() {
    // Soft architectural hemisphere light so shadowed corners retain museum depth
    this.hemiLight = new THREE.HemisphereLight(0xfff4e0, 0x2a2420, 0.52);
    this.scene.add(this.hemiLight);

    // Subtle warm gallery fill light attached near camera (very short range, prevents dark plaques)
    this.visitorFill = new THREE.PointLight(0xfff1dc, 0.35, 8.5, 1.8);
    this.visitorFill.position.set(0, 0.25, 0);
    this.camera.add(this.visitorFill);
    this.scene.add(this.camera);
  }

  applyQuality(level) {
    this.quality = level;
    const maxDpr = level === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : Math.min(window.devicePixelRatio || 1, 1.35);
    this.renderer.setPixelRatio(maxDpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = level === 'high' || !this.isMobile;
  }

  _setupResize() {
    this._onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', this._onResize);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
  }
}
