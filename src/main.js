import * as THREE from 'three';
import { ZONE_MAP, PLAYER_EYE_HEIGHT, getZoneAtPosition } from './config/layout.js';
import { EXHIBIT_MAP } from './data/exhibits.js';
import { SceneManager } from './engine/SceneManager.js';
import { TextureFactory } from './engine/TextureFactory.js';
import { CollisionSystem } from './engine/CollisionSystem.js';
import { ZoneLoader } from './engine/ZoneLoader.js';
import { ArchitectureBuilder } from './world/ArchitectureBuilder.js';
import { ExhibitBuilder } from './world/ExhibitBuilder.js';
import { DioramaBuilder } from './world/DioramaBuilder.js';
import { ControlsManager } from './interaction/ControlsManager.js';
import { InteractionSystem } from './interaction/InteractionSystem.js';
import { AudioManager } from './audio/AudioManager.js';
import { HUDManager } from './ui/HUDManager.js';
import { Minimap } from './ui/Minimap.js';
import { ExhibitModal } from './ui/ExhibitModal.js';
import { TimelineModal } from './ui/TimelineModal.js';
import { PauseMenu } from './ui/PauseMenu.js';
import { QuizModal } from './ui/QuizModal.js';
import { SearchModal } from './ui/SearchModal.js';

/**
 * Main application coordinator for the 3D Virtual Museum of Modern Vietnamese History (1945 – Present).
 */
class MuseumApp {
  constructor() {
    this.canvas = document.getElementById('museum-canvas');
    this.hud = new HUDManager();
    this.audio = new AudioManager();

    this.hasStarted = false;
    this.currentZoneId = 'hall';
    this.lastTimestamp = performance.now();
    this.animatedModels = [];
    this.flickerLights = [];
    this.locateBeacon = null;
    this.locateBeaconUntil = 0;

    this._init();
  }

  async _init() {
    try {
      this.hud.setLoadingProgress(0.12, 'Khởi tạo không gian WebGL 3D...');
      this.sceneManager = new SceneManager(this.canvas);

      this.textureFactory = new TextureFactory();
      this.textureFactory.setAnisotropy(this.sceneManager.renderer.capabilities.getMaxAnisotropy());
      this.collision = new CollisionSystem();
      this.zoneLoader = new ZoneLoader(this.textureFactory, (failedExhibit) => {
        this.hud.showToast(`Một tư liệu ảnh đang dùng bản dự phòng: ${failedExhibit.title}`);
      });

      this.hud.setLoadingProgress(0.38, 'Xây dựng kiến trúc Sảnh chính, 5 Khu triển lãm & Không gian tái hiện...');
      const archBuilder = new ArchitectureBuilder(
        this.sceneManager.scene,
        this.textureFactory,
        this.collision,
        this.zoneLoader
      );
      const { zoneLightsMap, wallOccluders } = archBuilder.build();

      this.hud.setLoadingProgress(0.62, 'Bố trí hiện vật, tranh tư liệu, mô hình 3D & Kiosk ôn tập...');
      const exhibitBuilder = new ExhibitBuilder(
        this.sceneManager.scene,
        this.textureFactory,
        this.collision,
        this.zoneLoader,
        zoneLightsMap
      );
      const { interactables, animatedModels } = exhibitBuilder.build();
      this.animatedModels = animatedModels;

      this.hud.setLoadingProgress(0.72, 'Dựng hai không gian tái hiện lịch sử 1:1 (1944 & 1946)...');
      const dioramaBuilder = new DioramaBuilder(
        this.sceneManager.scene,
        this.textureFactory,
        this.collision,
        zoneLightsMap
      );
      const dioramaRes = dioramaBuilder.build([
        EXHIBIT_MAP.diorama_1944_scene,
        EXHIBIT_MAP.diorama_1946_scene,
      ]);
      this.flickerLights = dioramaRes.flickerLights;
      const allInteractables = [...interactables, ...dioramaRes.interactables];

      this.interaction = new InteractionSystem(
        this.sceneManager.camera,
        allInteractables,
        wallOccluders
      );
      this._createLocateBeacon();
      this._initUI();
      this._initControls();

      // Position visitor in Sảnh chính facing the North monumental banner
      const hallSpawn = ZONE_MAP.hall.spawn;
      this.controls.setPose(hallSpawn.x, hallSpawn.z, hallSpawn.yaw, 0);

      // Load initial Sảnh chính & immediate neighboring zone textures on demand
      this.hud.setLoadingProgress(0.8, 'Đang tải tư liệu lịch sử Sảnh chính...');
      await this.zoneLoader.activateZone('hall', (p) => {
        this.hud.setLoadingProgress(0.8 + p * 0.2, 'Hoàn tất chuẩn bị không gian triển lãm...');
      });

      this.hud.updateZone(ZONE_MAP.hall, false);
      this.hud.setLoadingProgress(1, 'Sẵn sàng tham quan');

      // Render one crisp initial frame behind the Intro Screen
      this.sceneManager.render();
      this._startLoop();

      setTimeout(() => {
        this.hud.hideLoadingShowIntro();
      }, 260);
    } catch (err) {
      console.error('Lỗi khởi tạo bảo tàng 3D:', err);
      this.hud.setLoadingProgress(1, 'Không thể khởi tạo WebGL trên trình duyệt này. Vui lòng bật tăng tốc phần cứng và tải lại trang.');
    }
  }

  _initControls() {
    this.controls = new ControlsManager(
      this.sceneManager.camera,
      this.canvas,
      this.collision,
      {
        onInteract: () => this._handleInteract(),
        onEscape: () => this._handleEscape(),
        onToggleTimeline: () => this._toggleTimeline(),
        onToggleMinimap: () => this._toggleMinimap(),
        onToggleSearch: () => this._toggleSearch(),
        onPointerLockChange: (locked) => {
          this.hud.setPointerLockHint(locked, this.controls.isTouchDevice);
        },
        onPointerUnlockPause: () => {
          if (this.hasStarted && !this._isAnyModalOpen()) {
            this._openPauseMenu();
          }
        },
        onCanvasClick: (x, y) => {
          const picked = this.interaction.pickAtScreenPoint(x, y, this.canvas);
          if (picked) {
            this._activateTarget(picked);
            return true;
          }
          return false;
        },
        onFootstep: () => this.audio.playFootstep(),
      }
    );
  }

  _initUI() {
    // Intro screen start button
    const startBtn = document.getElementById('intro-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => this._startTour());
    }

    // Intro quick-zone preview buttons
    document.querySelectorAll('[data-start-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const zid = btn.getAttribute('data-start-zone');
        this._startTour(zid);
      });
    });

    // Top HUD buttons (Learning Center is accessible strictly via physical 3D kiosks + [E])
    const hudNarrateBtn = document.getElementById('hud-narrate-btn');
    if (hudNarrateBtn) {
      hudNarrateBtn.addEventListener('click', () => this._toggleZoneNarration());
    }

    const hudMapBtn = document.getElementById('hud-map-btn');
    if (hudMapBtn) hudMapBtn.addEventListener('click', () => this._toggleMinimap());

    const hudTimelineBtn = document.getElementById('hud-timeline-btn');
    if (hudTimelineBtn) hudTimelineBtn.addEventListener('click', () => this._toggleTimeline());

    const hudAudioBtn = document.getElementById('hud-audio-btn');
    if (hudAudioBtn) {
      hudAudioBtn.addEventListener('click', () => {
        this.audio.setMuted(!this.audio.muted);
        this._syncHudAudioBtn();
      });
    }

    const hudPauseBtn = document.getElementById('hud-pause-btn');
    if (hudPauseBtn) hudPauseBtn.addEventListener('click', () => this._openPauseMenu());

    // Keep HUD audio & narration buttons synchronized with AudioManager state
    this.audio.addMuteListener(() => this._syncHudAudioBtn());
    this.audio.addSpeechStateListener((speaking, narrationId, status) => {
      this._syncHudNarrateBtn(speaking, narrationId, status);
    });

    // Modals
    this.minimap = new Minimap((zoneId) => this.teleportToZone(zoneId));

    this.exhibitModal = new ExhibitModal(this.audio, () => {
      this._resumeExploration();
    });

    this.timelineModal = new TimelineModal({
      onJumpToZone: (zoneId) => this.teleportToZone(zoneId),
      onInspectExhibit: (exhibitId) => this._inspectExhibitById(exhibitId),
    });

    this.quizModal = new QuizModal({
      onClose: () => this._resumeExploration(),
      onInspectExhibit: (exhibitId) => this._inspectExhibitById(exhibitId),
    });

    this.searchModal = new SearchModal({
      onRequestOpen: (query) => this._openSearch(query),
      onHudInputFocus: () => {
        if (document.pointerLockElement) {
          try { document.exitPointerLock(); } catch (_) {}
        }
      },
      onClose: () => this._resumeExploration(),
      onInspectExhibit: (exhibitId) => this._inspectExhibitById(exhibitId),
      onLocateExhibit: (exhibitId) => this.locateExhibitIn3D(exhibitId),
    });

    this.pauseMenu = new PauseMenu(this.audio, {
      onResume: () => this._resumeExploration(),
      onJumpToZone: (zoneId) => this.teleportToZone(zoneId),
      onOpenSearch: () => this._openSearch(''),
      onAudioChanged: () => this._syncHudAudioBtn(),
      onQualityChange: (level) => {
        this.sceneManager.applyQuality(level);
        this.hud.showToast(`Đã chuyển chất lượng đồ họa: ${level === 'high' ? 'Cao' : 'Trung bình'}`);
      },
    });
  }

  _syncHudAudioBtn() {
    const btn = document.getElementById('hud-audio-btn');
    if (!btn) return;
    btn.textContent = this.audio.muted ? '🔇 Tắt tiếng' : '🔊 Âm thanh';
    btn.classList.toggle('muted', this.audio.muted);
  }

  _syncHudNarrateBtn(speaking, narrationId, status) {
    const btn = document.getElementById('hud-narrate-btn');
    if (!btn) return;
    const isZoneNarration = typeof narrationId === 'string' && narrationId.startsWith('zone_');
    if (isZoneNarration && status === 'loading') {
      btn.textContent = '⏳ Đang tải...';
      btn.classList.remove('speaking');
    } else if (isZoneNarration && speaking) {
      btn.textContent = '■ Dừng thuyết minh';
      btn.classList.add('speaking');
    } else {
      btn.textContent = '🎙 Thuyết minh';
      btn.classList.remove('speaking');
    }
  }

  async _toggleZoneNarration() {
    const zone = ZONE_MAP[this.currentZoneId];
    if (!zone) return;
    const audioId = `zone_${zone.id}`;
    if (this.audio.isSpeaking && this.audio.currentNarrationId === audioId) {
      this.audio.stopNarration();
      return;
    }
    const fallbackText = `${zone.title}. ${(zone.introBody || []).join(' ')}`;
    const ok = await this.audio.playNarration(audioId, fallbackText);
    if (!ok) {
      this.hud.showToast('Không thể phát âm thanh thuyết minh khu vực lúc này.');
    }
  }

  async _startTour(targetZoneId = 'hall') {
    this.hasStarted = true;
    this.audio.startAmbient();
    this.hud.hideIntroShowHUD(this.controls.isTouchDevice);
    this.hud.setPointerLockHint(false, this.controls.isTouchDevice);

    if (targetZoneId && targetZoneId !== 'hall') {
      await this.teleportToZone(targetZoneId);
    } else {
      this.controls.setEnabled(true);
      this.hud.updateZone(ZONE_MAP.hall, true);
    }
  }

  _isAnyModalOpen() {
    return (
      this.exhibitModal.isOpen ||
      this.timelineModal.isOpen ||
      this.minimap.isExpanded ||
      this.pauseMenu.isOpen ||
      this.quizModal.isOpen ||
      this.searchModal.isOpen
    );
  }

  _closeAllModals() {
    if (this.exhibitModal.isOpen) this.exhibitModal.close();
    if (this.timelineModal.isOpen) this.timelineModal.close();
    if (this.minimap.isExpanded) this.minimap.close();
    if (this.pauseMenu.isOpen) this.pauseMenu.close(false);
    if (this.quizModal.isOpen) this.quizModal.close();
    if (this.searchModal.isOpen) this.searchModal.close();
  }

  _resumeExploration() {
    if (!this.hasStarted || this._isAnyModalOpen()) return;
    this.controls.setEnabled(true);
  }

  _inspectExhibitById(exhibitId) {
    const ex = EXHIBIT_MAP[exhibitId];
    if (!ex) return;
    this.locateExhibitIn3D(exhibitId, false).then(() => {
      this._openExhibit(ex);
    });
  }

  _handleInteract() {
    if (!this.hasStarted || this._isAnyModalOpen()) return;
    const target = this.interaction.currentTarget;
    if (target) {
      this._activateTarget(target);
    }
  }

  _activateTarget(target) {
    if (!target) return;
    if (target.kind === 'kiosk') {
      this._openKioskQuiz(target);
    } else {
      this._openExhibit(target);
    }
  }

  _openKioskQuiz(kiosk) {
    this._closeAllModals();
    this.controls.setEnabled(false);
    this.audio.playChime(660);
    this.quizModal.openFromKiosk(kiosk);
  }

  _openExhibit(exhibit) {
    this.controls.setEnabled(false);
    this.exhibitModal.open(exhibit);
  }

  _openSearch(initialQuery = '') {
    if (!this.hasStarted) return;
    this._closeAllModals();
    this.controls.setEnabled(false);
    this.searchModal.open(initialQuery);
  }

  _toggleSearch() {
    if (!this.hasStarted) return;
    if (this.searchModal.isOpen) {
      this.searchModal.close();
    } else {
      this._openSearch('');
    }
  }

  _toggleTimeline() {
    if (!this.hasStarted) return;
    if (this.timelineModal.isOpen) {
      this.timelineModal.close();
      this._resumeExploration();
    } else {
      this._closeAllModals();
      this.controls.setEnabled(false);
      this.timelineModal.open();
    }
  }

  _toggleMinimap() {
    if (!this.hasStarted) return;
    if (this.minimap.isExpanded) {
      this.minimap.close();
      this._resumeExploration();
    } else {
      this._closeAllModals();
      this.controls.setEnabled(false);
      this.minimap.open();
    }
  }

  _openPauseMenu() {
    if (!this.hasStarted) return;
    this._closeAllModals();
    this.controls.setEnabled(false);
    this.pauseMenu.open();
  }

  _handleEscape() {
    if (!this.hasStarted) return;
    if (this.exhibitModal.isOpen) {
      this.exhibitModal.close();
      return;
    }
    if (this.searchModal.isOpen) {
      this.searchModal.close();
      return;
    }
    if (this.quizModal.isOpen) {
      this.quizModal.close();
      return;
    }
    if (this.timelineModal.isOpen) {
      this.timelineModal.close();
      this._resumeExploration();
      return;
    }
    if (this.minimap.isExpanded) {
      this.minimap.close();
      this._resumeExploration();
      return;
    }
    if (this.pauseMenu.isOpen) {
      this.pauseMenu.close(true);
      return;
    }
    this._openPauseMenu();
  }

  _createLocateBeacon() {
    const group = new THREE.Group();
    const outerGeo = new THREE.RingGeometry(0.95, 1.18, 40);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xf2c94c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.04;
    group.add(outerRing);

    const innerGeo = new THREE.RingGeometry(0.55, 0.7, 36);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xe3b859,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const innerRing = new THREE.Mesh(innerGeo, innerMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.045;
    group.add(innerRing);

    group.visible = false;
    group.userData = { outerRing, innerRing, outerMat, innerMat };
    this.sceneManager.scene.add(group);
    this.locateBeacon = group;
  }

  /**
   * Teleport the visitor directly in front of any exhibit in 3D space,
   * aim the camera straight at the exhibit, and illuminate a pulsing golden beacon + minimap pin.
   */
  async locateExhibitIn3D(exhibitId, resumeAfter = true) {
    const exhibit = EXHIBIT_MAP[exhibitId];
    if (!exhibit) return;
    const zone = ZONE_MAP[exhibit.zoneId];
    if (!zone) return;

    this.controls.setEnabled(false);
    this.audio.stopNarration();

    const p = exhibit.placement;
    const b = zone.bounds;
    const margin = 1.1;

    // Candidate standing offsets facing the exhibit cleanly without colliding with walls or pedestals
    const candidates = [];
    if (exhibit.kind === 'frame') {
      const rot = p.rotY || 0;
      const nx = Math.sin(rot);
      const nz = Math.cos(rot);
      candidates.push({ x: p.x + nx * 2.85, z: p.z + nz * 2.85 });
      candidates.push({ x: p.x + nx * 2.25, z: p.z + nz * 2.25 });
    } else {
      const rad = Math.max(p.pedestalW || 1.8, p.pedestalD || 1.6) * 0.5 + 2.05;
      const roomCx = (b.minX + b.maxX) / 2;
      const roomCz = (b.minZ + b.maxZ) / 2;
      const baseAngle = Math.atan2(roomCz - p.z, roomCx - p.x);
      const rot = p.rotY || 0;
      // Prefer front face of pedestal or angle toward room center
      candidates.push({ x: p.x + Math.sin(rot) * rad, z: p.z + Math.cos(rot) * rad });
      candidates.push({ x: p.x + Math.cos(baseAngle) * rad, z: p.z + Math.sin(baseAngle) * rad });
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4;
        candidates.push({ x: p.x + Math.cos(ang) * rad, z: p.z + Math.sin(ang) * rad });
      }
    }

    let standX = zone.spawn.x;
    let standZ = zone.spawn.z;
    for (const c of candidates) {
      if (
        c.x < b.minX + margin ||
        c.x > b.maxX - margin ||
        c.z < b.minZ + margin ||
        c.z > b.maxZ - margin
      ) {
        continue;
      }
      const res = this.collision.resolveMovement(c.x, c.z, c.x, c.z);
      if (Math.hypot(res.x - c.x, res.z - c.z) < 0.08) {
        standX = c.x;
        standZ = c.z;
        break;
      }
    }

    const dx = p.x - standX;
    const dz = p.z - standZ;
    const horizDist = Math.max(0.5, Math.hypot(dx, dz));
    const yaw = Math.atan2(-dx, -dz);
    const targetY = exhibit.kind === 'frame' ? (p.y || 2.4) : ((p.pedestalH || 0.8) + 0.65);
    const pitch = THREE.MathUtils.clamp(
      Math.atan2(targetY - PLAYER_EYE_HEIGHT, horizDist),
      -0.42,
      0.38
    );

    await this.hud.runFadeTransition(async () => {
      this.controls.setPose(standX, standZ, yaw, pitch);
      this.currentZoneId = zone.id;
      await this.zoneLoader.activateZone(zone.id);
      this.hud.updateZone(zone, false);
      this.audio.playChime(587);

      // Show pulsing 3D beacon & minimap marker
      if (this.locateBeacon) {
        const bx = exhibit.kind === 'frame' ? p.x + Math.sin(p.rotY || 0) * 0.45 : p.x;
        const bz = exhibit.kind === 'frame' ? p.z + Math.cos(p.rotY || 0) * 0.45 : p.z;
        this.locateBeacon.position.set(bx, 0, bz);
        this.locateBeacon.visible = true;
        this.locateBeaconUntil = performance.now() + 10000;
      }
      this.minimap.setLocatedExhibit(exhibit, 12000);
    });

    if (resumeAfter && this.hasStarted && !this._isAnyModalOpen()) {
      this.controls.setEnabled(true);
      this.hud.showToast(`Đã định vị: ${exhibit.title} (${zone.roman}) — Nhấn E để xem chi tiết`, 4600);
    }
  }

  async teleportToZone(zoneId, resumeAfter = true) {
    const zone = ZONE_MAP[zoneId];
    if (!zone) return;
    this.controls.setEnabled(false);
    this.audio.stopNarration();

    await this.hud.runFadeTransition(async () => {
      this.controls.setPose(zone.spawn.x, zone.spawn.z, zone.spawn.yaw, 0);
      this.currentZoneId = zone.id;
      await this.zoneLoader.activateZone(zone.id);
      this.hud.updateZone(zone, true);
      // Update ambient mood slightly when entering 1:1 historical spaces
      this.audio.setZoneAtmosphere(zone.id);
      this.audio.playChime(440);
    });

    if (resumeAfter && this.hasStarted && !this._isAnyModalOpen()) {
      this.controls.setEnabled(true);
    }
  }

  _startLoop() {
    const frame = (now) => {
      requestAnimationFrame(frame);
      const dt = Math.min((now - this.lastTimestamp) / 1000, 0.05);
      this.lastTimestamp = now;

      // Gently animate centerpiece sculptural emblem
      for (const m of this.animatedModels) {
        m.rotation.y += dt * 0.25;
      }

      // Subtle atmospheric firelight / twilight streetlamp flicker inside 1944 & 1946 dioramas
      for (let i = 0; i < this.flickerLights.length; i++) {
        const fl = this.flickerLights[i];
        if (fl.light.visible) {
          fl.light.intensity = fl.base + Math.sin(now * 0.001 * fl.speed + i * 2.1) * 1.1;
        }
      }

      // Animate 3D exhibit locate beacon when active
      if (this.locateBeacon && this.locateBeacon.visible) {
        if (now > this.locateBeaconUntil) {
          this.locateBeacon.visible = false;
        } else {
          const pulse = 0.5 + 0.5 * Math.sin(now * 0.007);
          const { outerRing, innerRing, outerMat, innerMat } = this.locateBeacon.userData;
          outerRing.scale.setScalar(0.95 + pulse * 0.3);
          outerMat.opacity = 0.9 - pulse * 0.4;
          innerRing.scale.setScalar(1.0 + (1 - pulse) * 0.16);
          innerMat.opacity = 0.5 + pulse * 0.35;
        }
      }

      if (this.hasStarted) {
        this.controls.update(dt);

        // Detect zone transitions as visitor walks through corridors
        const pos = this.sceneManager.camera.position;
        const zone = getZoneAtPosition(pos.x, pos.z);
        if (zone && zone.id !== this.currentZoneId) {
          this.currentZoneId = zone.id;
          this.zoneLoader.activateZone(zone.id);
          this.hud.updateZone(zone, true);
          this.audio.setZoneAtmosphere(zone.id);
          this.audio.playChime(494);
        }

        // Raycast exhibits only when actively exploring
        if (this.controls.enabled && !this._isAnyModalOpen()) {
          const hit = this.interaction.update();
          this.hud.updateInteractionTarget(hit);
        } else {
          this.hud.updateInteractionTarget(null);
        }

        // Update minimap
        this.minimap.render(pos.x, pos.z, this.controls.yaw, this.currentZoneId);
      }

      this.sceneManager.render();
    };
    requestAnimationFrame(frame);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MuseumApp();
});
