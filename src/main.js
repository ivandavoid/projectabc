import { ZONE_MAP, getZoneAtPosition } from './config/layout.js';
import { EXHIBIT_MAP } from './data/exhibits.js';
import { SceneManager } from './engine/SceneManager.js';
import { TextureFactory } from './engine/TextureFactory.js';
import { CollisionSystem } from './engine/CollisionSystem.js';
import { ZoneLoader } from './engine/ZoneLoader.js';
import { ArchitectureBuilder } from './world/ArchitectureBuilder.js';
import { ExhibitBuilder } from './world/ExhibitBuilder.js';
import { ControlsManager } from './interaction/ControlsManager.js';
import { InteractionSystem } from './interaction/InteractionSystem.js';
import { AudioManager } from './audio/AudioManager.js';
import { HUDManager } from './ui/HUDManager.js';
import { Minimap } from './ui/Minimap.js';
import { ExhibitModal } from './ui/ExhibitModal.js';
import { TimelineModal } from './ui/TimelineModal.js';
import { PauseMenu } from './ui/PauseMenu.js';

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

      this.hud.setLoadingProgress(0.38, 'Xây dựng kiến trúc Sảnh chính & 5 Khu triển lãm...');
      const archBuilder = new ArchitectureBuilder(
        this.sceneManager.scene,
        this.textureFactory,
        this.collision,
        this.zoneLoader
      );
      const zoneLightsMap = archBuilder.build();

      this.hud.setLoadingProgress(0.62, 'Bố trí hiện vật, tranh tư liệu & mô hình 3D tái dựng...');
      const exhibitBuilder = new ExhibitBuilder(
        this.sceneManager.scene,
        this.textureFactory,
        this.collision,
        this.zoneLoader,
        zoneLightsMap
      );
      const { interactables, animatedModels } = exhibitBuilder.build();
      this.animatedModels = animatedModels;

      this.interaction = new InteractionSystem(this.sceneManager.camera, interactables);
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
            this._openExhibit(picked);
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

    // Top HUD buttons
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
      onInspectExhibit: (exhibitId) => {
        const ex = EXHIBIT_MAP[exhibitId];
        if (ex) {
          this.teleportToZone(ex.zoneId, false).then(() => {
            this._openExhibit(ex);
          });
        }
      },
    });

    this.pauseMenu = new PauseMenu(this.audio, {
      onResume: () => this._resumeExploration(),
      onJumpToZone: (zoneId) => this.teleportToZone(zoneId),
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
      this.pauseMenu.isOpen
    );
  }

  _closeAllModals() {
    if (this.exhibitModal.isOpen) this.exhibitModal.close();
    if (this.timelineModal.isOpen) this.timelineModal.close();
    if (this.minimap.isExpanded) this.minimap.close();
    if (this.pauseMenu.isOpen) this.pauseMenu.close(false);
  }

  _resumeExploration() {
    if (!this.hasStarted) return;
    this.controls.setEnabled(true);
  }

  _handleInteract() {
    if (!this.hasStarted || this._isAnyModalOpen()) return;
    const target = this.interaction.currentExhibit;
    if (target) {
      this._openExhibit(target);
    }
  }

  _openExhibit(exhibit) {
    this.controls.setEnabled(false);
    this.exhibitModal.open(exhibit);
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

      if (this.hasStarted) {
        this.controls.update(dt);

        // Detect zone transitions as visitor walks through corridors
        const pos = this.sceneManager.camera.position;
        const zone = getZoneAtPosition(pos.x, pos.z);
        if (zone && zone.id !== this.currentZoneId) {
          this.currentZoneId = zone.id;
          this.zoneLoader.activateZone(zone.id);
          this.hud.updateZone(zone, true);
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
