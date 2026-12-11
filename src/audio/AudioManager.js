/**
 * Museum Audio Engine:
 * - Procedural solemn museum ambient soundscape & subtle UI/footstep sound effects (Web Audio API).
 * - High-clarity pre-recorded Vietnamese neural voice narration (MP3 via HTMLAudioElement) for all
 *   52 exhibits and 6 exhibition zones, with automatic ambient ducking and Web Speech API fallback.
 */
export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientRunning = false;

    this.muted = false;
    this.ambientVolume = 0.35;
    this.narrationVolume = 0.95;

    this.isSpeaking = false;
    this.currentNarrationId = null;
    this.speechStatus = 'idle'; // 'idle' | 'loading' | 'playing' | 'error'

    this._narrationToken = 0;
    this._narrationAudio = null;
    this._musicAudio = null;
    this.isPlayingMusic = false;
    this._musicListeners = new Set();
    this._speechFallbackTimer = null;
    this._speechListeners = new Set();
    this._muteListeners = new Set();

    // Warm up speechSynthesis voice list if available (used only as offline fallback)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
      } catch (_) {}
    }
  }

  addSpeechStateListener(fn) {
    if (typeof fn === 'function') this._speechListeners.add(fn);
  }

  addMusicStateListener(fn) {
    if (typeof fn === 'function') this._musicListeners.add(fn);
  }

  addMuteListener(fn) {
    if (typeof fn === 'function') this._muteListeners.add(fn);
  }

  _emitMusicState(playing) {
    this.isPlayingMusic = playing;
    this._updateAmbientGain();
    for (const fn of this._musicListeners) {
      try {
        fn(playing);
      } catch (_) {}
    }
  }

  _emitSpeechState(speaking, narrationId = this.currentNarrationId, status = speaking ? 'playing' : 'idle') {
    this.isSpeaking = speaking;
    this.currentNarrationId = speaking || status === 'loading' ? narrationId : null;
    this.speechStatus = status;
    this._updateAmbientGain();
    for (const fn of this._speechListeners) {
      try {
        fn(this.isSpeaking, this.currentNarrationId, this.speechStatus);
      } catch (_) {}
    }
  }

  _ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);
      return true;
    } catch (_) {
      return false;
    }
  }

  _updateAmbientGain() {
    if (!this.ambientGain || !this.ctx) return;
    // Duck ambient soundscape smoothly while voice narration or historical music is playing
    const duckFactor = this.isSpeaking || this.isPlayingMusic ? 0.12 : 1.0;
    const target = Math.max(0.0001, this.ambientVolume * 0.42 * duckFactor);
    this.ambientGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.18);
  }

  startAmbient() {
    if (this.ambientRunning || !this._ensureContext()) return;
    this.ambientRunning = true;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.001;
    this.ambientGain.connect(this.masterGain);

    // Warm solemn museum ambient chord (D2 + A2 + D3 + A3 filtered softly)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.connect(this.ambientGain);
    this._ambientFilter = filter;

    const freqs = [73.42, 110.0, 146.83, 220.0];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      const g = this.ctx.createGain();
      g.gain.value = idx < 2 ? 0.055 : 0.022;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    });

    this.ambientGain.gain.exponentialRampToValueAtTime(
      Math.max(0.01, this.ambientVolume * 0.42),
      this.ctx.currentTime + 2.0
    );
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.08);
    }
    if (this._narrationAudio) {
      this._narrationAudio.muted = this.muted;
    }
    if (this._musicAudio) {
      this._musicAudio.muted = this.muted;
    }
    if (this.muted) {
      this.stopNarration();
      this.stopMusic();
    }
    for (const fn of this._muteListeners) {
      try {
        fn(this.muted);
      } catch (_) {}
    }
  }

  setAmbientVolume(v) {
    this.ambientVolume = Math.max(0, Math.min(1, v));
    this._updateAmbientGain();
  }

  /**
   * Subtly adapt low-pass filter timbre when entering the 1944 forest clearing or 1946 Hanoi winter night.
   */
  setZoneAtmosphere(zoneId) {
    if (!this._ambientFilter || !this.ctx) return;
    const targetFreq =
      zoneId === 'diorama_1944'
        ? 410
        : zoneId === 'diorama_1946'
          ? 185
          : zoneId === 'zone4b'
            ? 230
            : 260;
    this._ambientFilter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.45);
  }

  setNarrationVolume(v) {
    this.narrationVolume = Math.max(0, Math.min(1, v));
    if (this._narrationAudio) {
      this._narrationAudio.volume = this.narrationVolume;
    }
  }

  playFootstep() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95 + Math.random() * 18, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.065);
    gain.gain.setValueAtTime(0.032 * this.ambientVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.075);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playChime(freq = 528) {
    if (this.muted || !this._ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.045 * Math.max(0.3, this.ambientVolume), now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.42);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  /**
   * Play pre-recorded Vietnamese neural narration MP3 for an exhibit or zone,
   * automatically falling back to Web Speech API if the audio asset cannot play.
   */
  async playNarration(audioId, fallbackText = '') {
    if (!audioId && !fallbackText) return false;

    // If visitor explicitly presses Listen while muted, unmute so narration is audible immediately
    if (this.muted) {
      this.setMuted(false);
    }
    this._ensureContext();

    this.stopMusic();
    this.stopNarration();
    const token = ++this._narrationToken;

    if (!audioId) {
      return this._speakWithWebSpeech(fallbackText, 'speech', token);
    }

    this._emitSpeechState(false, audioId, 'loading');

    try {
      const audio = new Audio(`./assets/audio/${encodeURIComponent(audioId)}.mp3`);
      audio.preload = 'auto';
      audio.volume = this.narrationVolume;
      audio.muted = this.muted;
      this._narrationAudio = audio;

      const played = await new Promise((resolve) => {
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          resolve(ok);
        };

        audio.addEventListener('playing', () => {
          if (token !== this._narrationToken) return;
          this._emitSpeechState(true, audioId, 'playing');
          finish(true);
        });

        audio.addEventListener('ended', () => {
          if (token !== this._narrationToken) return;
          this._narrationAudio = null;
          this._emitSpeechState(false, null, 'idle');
        });

        audio.addEventListener('error', () => {
          if (token !== this._narrationToken) return;
          finish(false);
        });

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (token !== this._narrationToken) return;
              this._emitSpeechState(true, audioId, 'playing');
              finish(true);
            })
            .catch(() => {
              finish(false);
            });
        }
      });

      if (token !== this._narrationToken) {
        audio.pause();
        return false;
      }

      if (played) return true;
    } catch (_) {
      // Fall through to Web Speech API fallback
    }

    if (token !== this._narrationToken) return false;
    this._narrationAudio = null;

    if (fallbackText) {
      return this._speakWithWebSpeech(fallbackText, audioId, token);
    }

    this._emitSpeechState(false, null, 'error');
    return false;
  }

  /** Backward-compatible alias */
  speakNarration(text, audioId = null) {
    return this.playNarration(audioId, text);
  }

  _speakWithWebSpeech(text, narrationId, token) {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this._emitSpeechState(false, null, 'error');
      return false;
    }

    try {
      window.speechSynthesis.cancel();
      // Small delay prevents Chrome/Chromium bug where speak() right after cancel() is dropped silently
      this._speechFallbackTimer = setTimeout(() => {
        if (token !== this._narrationToken) return;
        try {
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = 'vi-VN';
          utter.rate = 0.95;
          utter.pitch = 1.0;
          utter.volume = this.narrationVolume;

          const voices = window.speechSynthesis.getVoices() || [];
          const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('vi'));
          if (viVoice) utter.voice = viVoice;

          utter.onstart = () => {
            if (token !== this._narrationToken) return;
            this._emitSpeechState(true, narrationId, 'playing');
          };
          utter.onend = () => {
            if (token !== this._narrationToken) return;
            this._emitSpeechState(false, null, 'idle');
          };
          utter.onerror = () => {
            if (token !== this._narrationToken) return;
            this._emitSpeechState(false, null, 'error');
          };

          window.speechSynthesis.speak(utter);
        } catch (_) {
          this._emitSpeechState(false, null, 'error');
        }
      }, 65);
      return true;
    } catch (_) {
      this._emitSpeechState(false, null, 'error');
      return false;
    }
  }

  stopNarration() {
    this._narrationToken++;

    if (this._speechFallbackTimer) {
      clearTimeout(this._speechFallbackTimer);
      this._speechFallbackTimer = null;
    }

    if (this._narrationAudio) {
      try {
        this._narrationAudio.pause();
        this._narrationAudio.currentTime = 0;
        this._narrationAudio.removeAttribute('src');
        this._narrationAudio.load();
      } catch (_) {}
      this._narrationAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }

    this._emitSpeechState(false, null, 'idle');
  }

  /**
   * Play historical musical recording (e.g., PAVN band recording of "Tiến quân ca").
   */
  async playMusic(url) {
    if (!url) return false;
    if (this.muted) this.setMuted(false);
    this._ensureContext();
    this.stopNarration();
    this.stopMusic();

    try {
      const audio = new Audio(url);
      audio.volume = Math.min(1, this.narrationVolume * 0.85);
      audio.muted = this.muted;
      this._musicAudio = audio;

      audio.addEventListener('ended', () => {
        if (this._musicAudio === audio) {
          this._musicAudio = null;
          this._emitMusicState(false);
        }
      });
      audio.addEventListener('error', () => {
        if (this._musicAudio === audio) {
          this._musicAudio = null;
          this._emitMusicState(false);
        }
      });

      await audio.play();
      this._emitMusicState(true);
      return true;
    } catch (_) {
      this._musicAudio = null;
      this._emitMusicState(false);
      return false;
    }
  }

  stopMusic() {
    if (this._musicAudio) {
      try {
        this._musicAudio.pause();
        this._musicAudio.currentTime = 0;
        this._musicAudio.removeAttribute('src');
        this._musicAudio.load();
      } catch (_) {}
      this._musicAudio = null;
    }
    if (this.isPlayingMusic) {
      this._emitMusicState(false);
    }
  }
}
