import * as THREE from 'three';
import { createArtifactModel } from '../world/ArtifactModels.js';

/**
 * Artifact Inspection Modal:
 * - High-resolution historical image viewer with smooth Zoom In / Zoom Out / Reset / Pan & fallback error handling.
 * - Interactive 360° Three.js 3D Model Viewer for reconstructed 3D artifacts (mouse & touch drag rotation + zoom + auto-spin).
 * - Full curatorial card: authenticity badge (original vs 3D reconstruction), date, archive source, verified license,
 *   historical description, significance, and Vietnamese voice narration control.
 */
export class ExhibitModal {
  constructor(audioManager, onClose) {
    this.audioManager = audioManager;
    this.onClose = onClose;

    this.modal = document.getElementById('exhibit-modal');
    this.infoCol = this.modal ? this.modal.querySelector('.exhibit-info-col') : null;
    this.closeBtn = document.getElementById('exhibit-close-btn');
    this.closeFooterBtn = document.getElementById('exhibit-continue-btn');

    this.badgeEl = document.getElementById('exhibit-authenticity');
    this.categoryEl = document.getElementById('exhibit-category');
    this.titleEl = document.getElementById('exhibit-title');
    this.dateEl = document.getElementById('exhibit-date');
    this.personRowEl = document.getElementById('exhibit-person-row');
    this.personLabelEl = document.getElementById('exhibit-person-label');
    this.personValEl = document.getElementById('exhibit-person-val');
    this.unitRowEl = document.getElementById('exhibit-unit-row');
    this.unitLabelEl = document.getElementById('exhibit-unit-label');
    this.unitValEl = document.getElementById('exhibit-unit-val');
    this.originEl = document.getElementById('exhibit-origin');
    this.licenseEl = document.getElementById('exhibit-license');
    this.sourceLinkEl = document.getElementById('exhibit-source-link');
    this.descEl = document.getElementById('exhibit-description');
    this.sigEl = document.getElementById('exhibit-significance');
    this.narrationEl = document.getElementById('exhibit-narration-text');
    this.speakBtn = document.getElementById('exhibit-speak-btn');
    this.musicBtn = document.getElementById('exhibit-music-btn');

    // Media stage elements
    this.imageStage = document.getElementById('exhibit-image-stage');
    this.imageEl = document.getElementById('exhibit-img');
    this.imageErrorEl = document.getElementById('exhibit-img-error');
    this.modelStage = document.getElementById('exhibit-model-stage');
    this.modelCanvas = document.getElementById('exhibit-model-canvas');
    this.toggleRefBtn = document.getElementById('stage-toggle-ref');
    this.zoomInBtn = document.getElementById('stage-zoom-in');
    this.zoomOutBtn = document.getElementById('stage-zoom-out');
    this.zoomResetBtn = document.getElementById('stage-reset');
    this.autoRotateBtn = document.getElementById('stage-autorotate');
    this.stageHint = document.getElementById('stage-hint');

    this.isOpen = false;
    this.currentExhibit = null;
    this.showingRefImage = false;

    // Image zoom/pan state
    this.imgScale = 1;
    this.imgOffsetX = 0;
    this.imgOffsetY = 0;
    this.imgDragging = false;
    this.imgDragStartX = 0;
    this.imgDragStartY = 0;

    // Mini 3D viewer state (initialized lazily on first 3D model open)
    this.viewerRenderer = null;
    this.viewerScene = null;
    this.viewerCamera = null;
    this.viewerPivot = null;
    this.viewerAutoRotate = true;
    this.viewerDistance = 3.2;
    this.viewerRotY = 0.5;
    this.viewerRotX = 0.25;
    this.viewerDragging = false;
    this.viewerLastX = 0;
    this.viewerLastY = 0;
    this.viewerRaf = null;

    this._bindEvents();
  }

  _bindEvents() {
    const handleClose = () => this.close();
    if (this.closeBtn) this.closeBtn.addEventListener('click', handleClose);
    if (this.closeFooterBtn) this.closeFooterBtn.addEventListener('click', handleClose);
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });
    }

    if (this.speakBtn) {
      this.speakBtn.addEventListener('click', async () => {
        if (!this.currentExhibit) return;
        const exhibitId = this.currentExhibit.id;
        if (this.audioManager.isSpeaking && this.audioManager.currentNarrationId === exhibitId) {
          this.audioManager.stopNarration();
        } else {
          const text = this.currentExhibit.narration || this.currentExhibit.description;
          const ok = await this.audioManager.playNarration(exhibitId, text);
          if (!ok && this.currentExhibit && this.currentExhibit.id === exhibitId) {
            this.speakBtn.textContent = 'Không thể phát âm thanh';
            this.speakBtn.classList.remove('speaking');
          }
        }
      });
    }

    this.audioManager.addSpeechStateListener((speaking, narrationId, status) => {
      if (!this.speakBtn || !this.currentExhibit) return;
      const isThisExhibit = narrationId === this.currentExhibit.id;
      if (isThisExhibit && status === 'loading') {
        this.speakBtn.textContent = '⏳ Đang tải thuyết minh...';
        this.speakBtn.classList.remove('speaking');
      } else if (isThisExhibit && speaking) {
        this.speakBtn.textContent = '■ Dừng thuyết minh';
        this.speakBtn.classList.add('speaking');
      } else {
        this.speakBtn.textContent = '▶ Nghe thuyết minh';
        this.speakBtn.classList.remove('speaking');
      }
    });

    if (this.musicBtn) {
      this.musicBtn.addEventListener('click', async () => {
        if (!this.currentExhibit || !this.currentExhibit.musicAudio) return;
        if (this.audioManager.isPlayingMusic) {
          this.audioManager.stopMusic();
        } else {
          await this.audioManager.playMusic(this.currentExhibit.musicAudio);
        }
      });
    }

    this.audioManager.addMusicStateListener((playing) => {
      if (!this.musicBtn || !this.currentExhibit?.musicAudio) return;
      const baseLabel = this.currentExhibit.musicLabel || 'Nghe bản nhạc';
      this.musicBtn.textContent = playing ? '■ Dừng bản nhạc' : `🎺 ${baseLabel}`;
      this.musicBtn.classList.toggle('speaking', playing);
    });

    if (this.toggleRefBtn) {
      this.toggleRefBtn.addEventListener('click', () => {
        if (!this.currentExhibit || this.currentExhibit.kind !== 'model3d' || !this.currentExhibit.referenceImage) return;
        this.showingRefImage = !this.showingRefImage;
        this._syncModelVsRefStage();
      });
    }

    // Zoom & Reset buttons (work for both Image and 3D Viewer)
    if (this.zoomInBtn) {
      this.zoomInBtn.addEventListener('click', () => {
        if (this.currentExhibit?.kind === 'model3d' && !this.showingRefImage) {
          this.viewerDistance = Math.max(1.5, this.viewerDistance - 0.45);
        } else {
          this._setImageZoom(this.imgScale + 0.35);
        }
      });
    }
    if (this.zoomOutBtn) {
      this.zoomOutBtn.addEventListener('click', () => {
        if (this.currentExhibit?.kind === 'model3d' && !this.showingRefImage) {
          this.viewerDistance = Math.min(6.5, this.viewerDistance + 0.45);
        } else {
          this._setImageZoom(this.imgScale - 0.35);
        }
      });
    }
    if (this.zoomResetBtn) {
      this.zoomResetBtn.addEventListener('click', () => {
        if (this.currentExhibit?.kind === 'model3d' && !this.showingRefImage) {
          this.viewerRotY = 0.5;
          this.viewerRotX = 0.24;
          this.viewerDistance = 3.2;
        } else {
          this.imgOffsetX = 0;
          this.imgOffsetY = 0;
          this._setImageZoom(1);
        }
      });
    }
    if (this.autoRotateBtn) {
      this.autoRotateBtn.addEventListener('click', () => {
        this.viewerAutoRotate = !this.viewerAutoRotate;
        this.autoRotateBtn.classList.toggle('active', this.viewerAutoRotate);
      });
    }

    // Image pan + wheel zoom
    if (this.imageStage) {
      this.imageStage.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          this._setImageZoom(this.imgScale + (e.deltaY < 0 ? 0.2 : -0.2));
        },
        { passive: false }
      );
      this.imageStage.addEventListener('pointerdown', (e) => {
        if (this.imgScale <= 1.02) return;
        this.imgDragging = true;
        this.imgDragStartX = e.clientX - this.imgOffsetX;
        this.imgDragStartY = e.clientY - this.imgOffsetY;
        this.imageStage.setPointerCapture(e.pointerId);
      });
      this.imageStage.addEventListener('pointermove', (e) => {
        if (!this.imgDragging) return;
        this.imgOffsetX = e.clientX - this.imgDragStartX;
        this.imgOffsetY = e.clientY - this.imgDragStartY;
        this._applyImageTransform();
      });
      const stopImgDrag = () => {
        this.imgDragging = false;
      };
      this.imageStage.addEventListener('pointerup', stopImgDrag);
      this.imageStage.addEventListener('pointercancel', stopImgDrag);
    }

    // Image error handling
    if (this.imageEl) {
      this.imageEl.addEventListener('error', () => {
        this.imageEl.classList.add('hidden');
        if (this.imageErrorEl) this.imageErrorEl.classList.remove('hidden');
      });
      this.imageEl.addEventListener('load', () => {
        this.imageEl.classList.remove('hidden');
        if (this.imageErrorEl) this.imageErrorEl.classList.add('hidden');
      });
    }

    // 3D Model Viewer pointer drag + wheel zoom
    if (this.modelCanvas) {
      this.modelCanvas.addEventListener('pointerdown', (e) => {
        this.viewerDragging = true;
        this.viewerAutoRotate = false;
        if (this.autoRotateBtn) this.autoRotateBtn.classList.remove('active');
        this.viewerLastX = e.clientX;
        this.viewerLastY = e.clientY;
        this.modelCanvas.setPointerCapture(e.pointerId);
      });
      this.modelCanvas.addEventListener('pointermove', (e) => {
        if (!this.viewerDragging) return;
        const dx = e.clientX - this.viewerLastX;
        const dy = e.clientY - this.viewerLastY;
        this.viewerLastX = e.clientX;
        this.viewerLastY = e.clientY;
        this.viewerRotY += dx * 0.011;
        this.viewerRotX = THREE.MathUtils.clamp(this.viewerRotX + dy * 0.008, -0.55, 1.05);
      });
      const stop3dDrag = () => {
        this.viewerDragging = false;
      };
      this.modelCanvas.addEventListener('pointerup', stop3dDrag);
      this.modelCanvas.addEventListener('pointercancel', stop3dDrag);
      this.modelCanvas.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          this.viewerDistance = THREE.MathUtils.clamp(this.viewerDistance + e.deltaY * 0.003, 1.5, 6.5);
        },
        { passive: false }
      );
    }
  }

  _setImageZoom(scale) {
    this.imgScale = Math.max(1, Math.min(3.5, scale));
    if (this.imgScale <= 1.01) {
      this.imgOffsetX = 0;
      this.imgOffsetY = 0;
    }
    this._applyImageTransform();
  }

  _applyImageTransform() {
    if (!this.imageEl) return;
    this.imageEl.style.transform = `translate(${this.imgOffsetX}px, ${this.imgOffsetY}px) scale(${this.imgScale})`;
    this.imageStage.style.cursor = this.imgScale > 1.02 ? 'grab' : 'zoom-in';
  }

  open(exhibit) {
    if (!exhibit || !this.modal) return;
    this.currentExhibit = exhibit;
    this.isOpen = true;
    this.showingRefImage = false;
    this.audioManager.stopNarration();
    this.audioManager.stopMusic();
    this.audioManager.playChime(587);

    // Populate metadata safely using textContent
    const isModel = exhibit.kind === 'model3d';
    this.badgeEl.textContent = exhibit.authenticity;
    this.badgeEl.className = `authenticity-badge ${isModel ? 'is-model' : 'is-original'}`;
    this.categoryEl.textContent = exhibit.category;
    this.titleEl.textContent = exhibit.title;
    this.dateEl.textContent = exhibit.date;

    if (this.personRowEl) {
      if (exhibit.personValue) {
        this.personRowEl.classList.remove('hidden');
        this.personLabelEl.textContent = exhibit.personLabel || 'Nhân vật liên quan';
        this.personValEl.textContent = exhibit.personValue;
      } else {
        this.personRowEl.classList.add('hidden');
      }
    }
    if (this.unitRowEl) {
      if (exhibit.unitValue) {
        this.unitRowEl.classList.remove('hidden');
        this.unitLabelEl.textContent = exhibit.unitLabel || 'Đơn vị / Nguồn gốc';
        this.unitValEl.textContent = exhibit.unitValue;
      } else {
        this.unitRowEl.classList.add('hidden');
      }
    }

    this.originEl.textContent = exhibit.origin;
    this.licenseEl.textContent = exhibit.license;
    this.descEl.textContent = exhibit.description;
    this.sigEl.textContent = exhibit.significance;
    this.narrationEl.textContent = exhibit.narration || exhibit.description;

    if (this.speakBtn) {
      this.speakBtn.textContent = '▶ Nghe thuyết minh';
      this.speakBtn.classList.remove('speaking');
    }

    if (this.musicBtn) {
      if (exhibit.musicAudio) {
        this.musicBtn.classList.remove('hidden');
        this.musicBtn.classList.remove('speaking');
        this.musicBtn.textContent = `🎺 ${exhibit.musicLabel || 'Nghe bản nhạc'}`;
      } else {
        this.musicBtn.classList.add('hidden');
      }
    }

    if (exhibit.sourceUrl && /^https:\/\//i.test(exhibit.sourceUrl)) {
      this.sourceLinkEl.href = exhibit.sourceUrl;
      this.sourceLinkEl.classList.remove('hidden');
    } else {
      this.sourceLinkEl.removeAttribute('href');
      this.sourceLinkEl.classList.add('hidden');
    }

    this.modal.classList.remove('hidden');
    if (this.infoCol) this.infoCol.scrollTop = 0;

    if (isModel) {
      if (this.toggleRefBtn) {
        this.toggleRefBtn.classList.toggle('hidden', !exhibit.referenceImage);
        this.toggleRefBtn.textContent = '🖼 Ảnh tư liệu';
      }
      this._syncModelVsRefStage();
    } else {
      this._stop3DViewer();
      if (this.toggleRefBtn) this.toggleRefBtn.classList.add('hidden');
      this.modelStage.classList.add('hidden');
      this.imageStage.classList.remove('hidden');
      if (this.autoRotateBtn) this.autoRotateBtn.classList.add('hidden');
      if (this.stageHint) this.stageHint.textContent = 'Cuộn chuột hoặc bấm +/- để phóng to · Kéo để xem chi tiết tư liệu';
      this.imgScale = 1;
      this.imgOffsetX = 0;
      this.imgOffsetY = 0;
      this._applyImageTransform();
      if (this.imageErrorEl) this.imageErrorEl.classList.add('hidden');
      this.imageEl.classList.remove('hidden');
      this.imageEl.alt = exhibit.title;
      this.imageEl.src = exhibit.image;
    }
  }

  _syncModelVsRefStage() {
    const exhibit = this.currentExhibit;
    if (!exhibit) return;
    if (this.showingRefImage && exhibit.referenceImage) {
      this._stop3DViewer();
      this.modelStage.classList.add('hidden');
      this.imageStage.classList.remove('hidden');
      if (this.autoRotateBtn) this.autoRotateBtn.classList.add('hidden');
      if (this.toggleRefBtn) this.toggleRefBtn.textContent = '🧊 Xem mô hình 3D';
      if (this.stageHint) {
        this.stageHint.textContent = exhibit.referenceCaption || 'Ảnh tư liệu tham khảo · Cuộn hoặc bấm +/- để phóng to';
      }
      this.imgScale = 1;
      this.imgOffsetX = 0;
      this.imgOffsetY = 0;
      this._applyImageTransform();
      if (this.imageErrorEl) this.imageErrorEl.classList.add('hidden');
      this.imageEl.classList.remove('hidden');
      this.imageEl.alt = exhibit.referenceCaption || exhibit.title;
      this.imageEl.src = exhibit.referenceImage;
    } else {
      this.imageStage.classList.add('hidden');
      this.modelStage.classList.remove('hidden');
      if (this.toggleRefBtn && exhibit.referenceImage) {
        this.toggleRefBtn.textContent = '🖼 Ảnh tư liệu';
      }
      if (this.autoRotateBtn) {
        this.autoRotateBtn.classList.remove('hidden');
        this.autoRotateBtn.classList.add('active');
      }
      if (this.stageHint) this.stageHint.textContent = 'Kéo để xoay mô hình 3D · Cuộn hoặc bấm +/- để thu phóng';
      this._open3DViewer(exhibit.modelType);
    }
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.currentExhibit = null;
    this.showingRefImage = false;
    this.audioManager.stopNarration();
    this.audioManager.stopMusic();
    this._stop3DViewer();
    if (this.modal) this.modal.classList.add('hidden');
    if (this.onClose) this.onClose();
  }

  _ensure3DViewer() {
    if (this.viewerRenderer) return;
    this.viewerRenderer = new THREE.WebGLRenderer({
      canvas: this.modelCanvas,
      antialias: true,
      alpha: true,
    });
    this.viewerRenderer.outputColorSpace = THREE.SRGBColorSpace;
    this.viewerRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.viewerRenderer.toneMappingExposure = 1.15;

    this.viewerScene = new THREE.Scene();
    this.viewerScene.background = new THREE.Color(0x13110f);

    this.viewerCamera = new THREE.PerspectiveCamera(42, 4 / 3, 0.1, 30);

    // Warm museum showcase studio lighting
    const hemi = new THREE.HemisphereLight(0xfff4de, 0x2c241d, 1.0);
    this.viewerScene.add(hemi);
    const key = new THREE.DirectionalLight(0xffe7c2, 1.85);
    key.position.set(3.5, 5.2, 4.0);
    this.viewerScene.add(key);
    const rim = new THREE.DirectionalLight(0xc2d8ff, 0.75);
    rim.position.set(-4.0, 2.5, -3.5);
    this.viewerScene.add(rim);

    // Sleek circular studio plinth
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.45, 0.1, 36),
      new THREE.MeshStandardMaterial({ color: 0x1e1a17, roughness: 0.4, metalness: 0.3 })
    );
    disc.position.y = -0.05;
    this.viewerScene.add(disc);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.018, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0xc69c47, roughness: 0.3, metalness: 0.85 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.0;
    this.viewerScene.add(ring);

    this.viewerPivot = new THREE.Group();
    this.viewerScene.add(this.viewerPivot);
  }

  _open3DViewer(modelType) {
    this._ensure3DViewer();

    // Clear previous model
    while (this.viewerPivot.children.length > 0) {
      this.viewerPivot.remove(this.viewerPivot.children[0]);
    }

    const model = createArtifactModel(modelType);
    // Normalize scale & center nicely on the studio turntable
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const scale = 1.85 / maxDim;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -box.min.y * scale + 0.02, -center.z * scale);
    this.viewerPivot.add(model);

    this.viewerRotY = 0.55;
    this.viewerRotX = 0.28;
    this.viewerDistance = 3.2;
    this.viewerAutoRotate = true;

    const resizeViewer = () => {
      const w = this.modelStage.clientWidth || 520;
      const h = this.modelStage.clientHeight || 400;
      this.viewerRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.viewerRenderer.setSize(w, h, false);
      this.viewerCamera.aspect = w / h;
      this.viewerCamera.updateProjectionMatrix();
    };
    resizeViewer();

    const tick = () => {
      if (!this.isOpen) return;
      this.viewerRaf = requestAnimationFrame(tick);
      if (this.viewerAutoRotate) this.viewerRotY += 0.008;

      const cx = Math.sin(this.viewerRotY) * Math.cos(this.viewerRotX) * this.viewerDistance;
      const cy = Math.sin(this.viewerRotX) * this.viewerDistance + 0.72;
      const cz = Math.cos(this.viewerRotY) * Math.cos(this.viewerRotX) * this.viewerDistance;
      this.viewerCamera.position.set(cx, Math.max(0.2, cy), cz);
      this.viewerCamera.lookAt(0, 0.55, 0);
      this.viewerRenderer.render(this.viewerScene, this.viewerCamera);
    };
    this._stop3DViewer();
    tick();
  }

  _stop3DViewer() {
    if (this.viewerRaf) {
      cancelAnimationFrame(this.viewerRaf);
      this.viewerRaf = null;
    }
  }
}
