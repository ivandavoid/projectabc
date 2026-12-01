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
      hall: 'Chỉ dẫn: Rẽ trái (hướng Tây) vào Khu I để bắt đầu hành trình 1945–Nay',
      zone1: 'Chỉ dẫn: Khám phá hiện vật rồi đi hướng Bắc qua hành lang sang Khu II (1945–1954)',
      zone2: 'Chỉ dẫn: Đi hướng Đông qua hành lang sang Khu III (1954–1975)',
      zone3: 'Chỉ dẫn: Đi hướng Đông qua hành lang sang Khu IV (Sau năm 1975)',
      zone4: 'Chỉ dẫn: Đi hướng Nam qua hành lang sang Khu V (1986–Nay)',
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

  updateInteractionTarget(exhibit) {
    if (exhibit) {
      if (this.reticle) this.reticle.classList.add('active');
      if (this.promptBox) {
        this.promptBox.classList.remove('hidden');
        this.promptTitle.textContent = exhibit.title;
        this.promptSub.textContent = `${exhibit.authenticity} · ${exhibit.date}`;
      }
      if (this.mobileInteractBtn) {
        this.mobileInteractBtn.classList.add('ready');
      }
    } else {
      if (this.reticle) this.reticle.classList.remove('active');
      if (this.promptBox) this.promptBox.classList.add('hidden');
      if (this.mobileInteractBtn) {
        this.mobileInteractBtn.classList.remove('ready');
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
