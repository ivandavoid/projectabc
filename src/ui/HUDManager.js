/**
 * Manages lightweight HUD overlays: loading screen, intro screen, zone indicator,
 * directional guidance, center reticle, interaction prompt, zone transition banner, and notifications.
 */
export class HUDManager {
  constructor() {
    this.loadingScreen = document.getElementById('loading-screen');
    this.loadingBar = document.getElementById('loading-bar-fill');
    this.loadingText = document.getElementById('loading-status');
    this.introScreen = document.getElementById('intro-screen');
    this.hudRoot = document.getElementById('hud-root');

    this.zoneBadge = document.getElementById('hud-zone-badge');
    this.zoneTitle = document.getElementById('hud-zone-title');
    this.zoneGuide = document.getElementById('hud-zone-guide');

    this.reticle = document.getElementById('reticle');
    this.promptBox = document.getElementById('interact-prompt');
    this.promptTitle = document.getElementById('interact-prompt-title');
    this.promptSub = document.getElementById('interact-prompt-sub');

    this.mobileControls = document.getElementById('mobile-controls');
    this.mobileInteractBtn = document.getElementById('mobile-interact-btn');

    this.zoneBanner = document.getElementById('zone-banner');
    this.zoneBannerEra = document.getElementById('zone-banner-era');
    this.zoneBannerTitle = document.getElementById('zone-banner-title');
    this.zoneBannerSub = document.getElementById('zone-banner-sub');

    this.fadeOverlay = document.getElementById('transition-fade');
    this.toastEl = document.getElementById('hud-toast');
    this.pointerHint = document.getElementById('pointer-hint');

    this._bannerTimer = null;
    this._toastTimer = null;
  }

  setLoadingProgress(ratio, label) {
    if (this.loadingBar) {
      this.loadingBar.style.width = `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%`;
    }
    if (this.loadingText && label) {
      this.loadingText.textContent = label;
    }
  }

  hideLoadingShowIntro() {
    if (this.loadingScreen) this.loadingScreen.classList.add('hidden');
    if (this.introScreen) this.introScreen.classList.remove('hidden');
  }

  hideIntroShowHUD(isTouch) {
    if (this.introScreen) this.introScreen.classList.add('hidden');
    if (this.hudRoot) this.hudRoot.classList.remove('hidden');
    if (this.mobileControls) {
      if (isTouch) this.mobileControls.classList.remove('hidden');
      else this.mobileControls.classList.add('hidden');
    }
  }

  updateZone(zone, announce = true) {
    if (!zone) return;
    if (this.zoneBadge) this.zoneBadge.textContent = `${zone.roman} · ${zone.period}`;
    if (this.zoneTitle) this.zoneTitle.textContent = zone.title;

    const guides = {
      hall: 'Chỉ dẫn: Rẽ trái (hướng Tây) vào Khu I · Đến Kiosk Ôn tập nhấn [E] để làm bài tổng hợp',
      zone1: 'Chỉ dẫn: Hướng Nam vào Rừng Trần Hưng Đạo (1944) · Hướng Bắc sang Khu II (1945–1954)',
      diorama_1944: 'Không gian tái hiện 1:1 (22/12/1944) · Đi bộ vòng quanh quan sát · Hướng Bắc trở về Khu I',
      zone2: 'Chỉ dẫn: Hướng Tây vào Hoạt cảnh 60 Ngày Đêm Hà Nội (1946) · Hướng Đông sang Khu III',
      diorama_1946: 'Không gian phố cổ Hà Nội 1:1 (12/1946) · Đi bộ dọc chiến lũy · Hướng Đông trở về Khu II',
      zone3: 'Chỉ dẫn: Khám phá Renault Juvaquatre, Xe tăng 843, MiG-21 · Hướng Đông sang Khu IV',
      zone4: 'Chỉ dẫn: Hướng Bắc vào Phòng Nghĩa vụ Quốc tế Campuchia · Hướng Nam sang Khu V',
      zone4b: 'Phòng Nghĩa vụ Quốc tế Campuchia (1978–1989) · Hướng Nam trở về Khu IV',
      zone5: 'Chỉ dẫn: Đi hướng Tây qua hành lang để trở về Sảnh chính',
    };
    if (this.zoneGuide) this.zoneGuide.textContent = guides[zone.id] || '';

    if (announce && this.zoneBanner) {
      this.zoneBannerEra.textContent = `${zone.roman} · ${zone.period}`;
      this.zoneBannerTitle.textContent = zone.title;
      this.zoneBannerSub.textContent = zone.subtitle;
      this.zoneBanner.classList.add('visible');
      clearTimeout(this._bannerTimer);
      this._bannerTimer = setTimeout(() => {
        this.zoneBanner.classList.remove('visible');
      }, 3600);
    }
  }

  updateInteractionTarget(target) {
    if (target) {
      if (this.reticle) this.reticle.classList.add('active');
      if (this.promptBox) {
        this.promptBox.classList.remove('hidden');
        if (target.kind === 'kiosk') {
          this.promptTitle.textContent = target.title;
          this.promptSub.textContent = `Trạm ôn tập kiến thức (${target.badge}) · Nhấn E để làm bài trắc nghiệm`;
        } else {
          this.promptTitle.textContent = target.title;
          this.promptSub.textContent = `${target.authenticity} · ${target.date}`;
        }
      }
      if (this.mobileInteractBtn) {
        this.mobileInteractBtn.classList.add('ready');
        this.mobileInteractBtn.textContent = target.kind === 'kiosk' ? 'Mở Trạm ôn tập' : 'Xem hiện vật';
      }
    } else {
      if (this.reticle) this.reticle.classList.remove('active');
      if (this.promptBox) this.promptBox.classList.add('hidden');
      if (this.mobileInteractBtn) {
        this.mobileInteractBtn.classList.remove('ready');
        this.mobileInteractBtn.textContent = 'Xem hiện vật';
      }
    }
  }

  setPointerLockHint(locked, isTouch) {
    if (!this.pointerHint) return;
    if (isTouch || locked) {
      this.pointerHint.classList.add('hidden');
    } else {
      this.pointerHint.classList.remove('hidden');
    }
  }

  showToast(message, duration = 3200) {
    if (!this.toastEl) return;
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, duration);
  }

  async runFadeTransition(midAction) {
    if (!this.fadeOverlay) {
      if (midAction) await midAction();
      return;
    }
    this.fadeOverlay.classList.add('active');
    await new Promise((r) => setTimeout(r, 200));
    if (midAction) await midAction();
    await new Promise((r) => setTimeout(r, 120));
    this.fadeOverlay.classList.remove('active');
  }
}
