/**
 * Procedural museum soundscape (Web Audio API) + Vietnamese text-to-speech narration
 * (Web Speech API) with independent mute/volume controls and zero external audio dependencies.
 */
export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientRunning = false;

    this.muted = false;
    this.ambientVolume = 0.38;
    this.narrationEnabled = true;
    this.isSpeaking = false;
    this.onSpeechStateChange = null;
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

  startAmbient() {
    if (this.ambientRunning || !this._ensureContext()) return;
    this.ambientRunning = true;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.001;
    this.ambientGain.connect(this.masterGain);

    // Warm solemn museum ambient chord (D2 + A2 + F#3 filtered softly)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.connect(this.ambientGain);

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
      Math.max(0.01, this.ambientVolume * 0.45),
      this.ctx.currentTime + 2.2
    );
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.08);
    }
    if (muted) this.stopNarration();
  }

  setAmbientVolume(v) {
    this.ambientVolume = Math.max(0, Math.min(1, v));
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(
        Math.max(0.0001, this.ambientVolume * 0.45),
        this.ctx.currentTime,
        0.12
      );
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

  speakNarration(text) {
    if (!text) return false;
    if (!('speechSynthesis' in window)) return false;

    this.stopNarration();
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = 0.96;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('vi'));
      if (viVoice) utter.voice = viVoice;

      utter.onstart = () => {
        this.isSpeaking = true;
        if (this.onSpeechStateChange) this.onSpeechStateChange(true);
      };
      utter.onend = () => {
        this.isSpeaking = false;
        if (this.onSpeechStateChange) this.onSpeechStateChange(false);
      };
      utter.onerror = () => {
        this.isSpeaking = false;
        if (this.onSpeechStateChange) this.onSpeechStateChange(false);
      };

      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  stopNarration() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    this.isSpeaking = false;
    if (this.onSpeechStateChange) this.onSpeechStateChange(false);
  }
}
