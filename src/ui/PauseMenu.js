import { ZONES } from '../config/layout.js';

/**
 * Pause Menu (ESC) with Resume, Return to Main Hall, Quick Teleport to all 5 Zones,
 * Audio Volume & Mute controls, Graphics Quality toggle, and Controls Reference.
 */
export class PauseMenu {
  constructor(audioManager, callbacks = {}) {
    this.audioManager = audioManager;
    this.callbacks = callbacks;

    this.overlay = document.getElementById('pause-menu');
    this.resumeBtn = document.getElementById('pause-resume-btn');
    this.homeBtn = document.getElementById('pause-home-btn');
    this.searchBtn = document.getElementById('pause-search-btn');
    this.quizBtn = document.getElementById('pause-quiz-btn');
    this.muteToggle = document.getElementById('pause-mute-toggle');
    this.volumeSlider = document.getElementById('pause-volume-slider');
    this.volumeVal = document.getElementById('pause-volume-val');
    this.narrationSlider = document.getElementById('pause-narration-slider');
    this.narrationVal = document.getElementById('pause-narration-val');
    this.qualitySelect = document.getElementById('pause-quality-select');
    this.zoneJumpWrap = document.getElementById('pause-zone-jumps');

    this.isOpen = false;
    this._buildZoneJumps();
    this._bindEvents();
  }

  _buildZoneJumps() {
    if (!this.zoneJumpWrap) return;
    this.zoneJumpWrap.innerHTML = '';
    for (const z of ZONES.filter((item) => item.id !== 'hall')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pause-zone-btn';

      const romanSpan = document.createElement('span');
      romanSpan.textContent = z.roman;
      const titleSmall = document.createElement('small');
      titleSmall.textContent = `${z.title} (${z.period})`;

      btn.appendChild(romanSpan);
      btn.appendChild(titleSmall);
      btn.addEventListener('click', () => {
        this.close(false);
        if (this.callbacks.onJumpToZone) this.callbacks.onJumpToZone(z.id);
      });
      this.zoneJumpWrap.appendChild(btn);
    }
  }

  _bindEvents() {
    if (this.resumeBtn) {
      this.resumeBtn.addEventListener('click', () => this.close(true));
    }
    if (this.homeBtn) {
      this.homeBtn.addEventListener('click', () => {
        this.close(false);
        if (this.callbacks.onJumpToZone) this.callbacks.onJumpToZone('hall');
      });
    }
    if (this.searchBtn) {
      this.searchBtn.addEventListener('click', () => {
        this.close(false);
        if (this.callbacks.onOpenSearch) this.callbacks.onOpenSearch();
      });
    }
    if (this.quizBtn) {
      this.quizBtn.addEventListener('click', () => {
        this.close(false);
        if (this.callbacks.onOpenQuiz) this.callbacks.onOpenQuiz();
      });
    }
    if (this.muteToggle) {
      this.muteToggle.addEventListener('click', () => {
        const nextMuted = !this.audioManager.muted;
        this.audioManager.setMuted(nextMuted);
        this.syncAudioUI();
        if (this.callbacks.onAudioChanged) this.callbacks.onAudioChanged();
      });
    }
    if (this.volumeSlider) {
      this.volumeSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        this.audioManager.setAmbientVolume(val);
        if (this.volumeVal) this.volumeVal.textContent = `${Math.round(val * 100)}%`;
      });
    }
    if (this.narrationSlider) {
      this.narrationSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        this.audioManager.setNarrationVolume(val);
        if (this.narrationVal) this.narrationVal.textContent = `${Math.round(val * 100)}%`;
      });
    }
    if (this.qualitySelect) {
      this.qualitySelect.addEventListener('change', (e) => {
        if (this.callbacks.onQualityChange) this.callbacks.onQualityChange(e.target.value);
      });
    }
  }

  syncAudioUI() {
    if (this.muteToggle) {
      this.muteToggle.textContent = this.audioManager.muted ? 'Đang tắt tiếng' : 'Đang bật âm thanh';
      this.muteToggle.classList.toggle('muted', this.audioManager.muted);
    }
    if (this.volumeSlider) {
      this.volumeSlider.value = String(Math.round(this.audioManager.ambientVolume * 100));
    }
    if (this.volumeVal) {
      this.volumeVal.textContent = `${Math.round(this.audioManager.ambientVolume * 100)}%`;
    }
    if (this.narrationSlider) {
      this.narrationSlider.value = String(Math.round(this.audioManager.narrationVolume * 100));
    }
    if (this.narrationVal) {
      this.narrationVal.textContent = `${Math.round(this.audioManager.narrationVolume * 100)}%`;
    }
  }

  open() {
    if (!this.overlay) return;
    this.isOpen = true;
    this.syncAudioUI();
    this.overlay.classList.remove('hidden');
  }

  close(shouldResume = true) {
    if (!this.overlay) return;
    this.isOpen = false;
    this.overlay.classList.add('hidden');
    if (shouldResume && this.callbacks.onResume) {
      this.callbacks.onResume();
    }
  }
}
