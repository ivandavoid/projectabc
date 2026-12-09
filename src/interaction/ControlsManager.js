import * as THREE from 'three';
import { PLAYER_EYE_HEIGHT } from '../config/layout.js';

/**
 * Unified Desktop + Mobile first-person museum navigation controller.
 * - Desktop: WASD / Arrow keys movement, Pointer Lock mouse look (+ click-drag fallback),
 *   E to interact, ESC to pause/close modal, T for timeline, M for map.
 * - Mobile: Virtual analog joystick (left), touch-drag camera look (right), dedicated Interact button.
 * - Integrates CollisionSystem for smooth wall & pedestal sliding.
 */
export class ControlsManager {
  constructor(camera, domElement, collisionSystem, callbacks = {}) {
    this.camera = camera;
    this.domElement = domElement;
    this.collisionSystem = collisionSystem;
    this.callbacks = callbacks;

    this.enabled = false;
    this.isPointerLocked = false;
    this.isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth <= 768;

    this.yaw = 0;
    this.pitch = 0;
    this.moveSpeed = 4.6; // Comfortable museum walking speed (m/s)
    this.keys = new Set();

    // Drag-look fallback state for non-pointer-lock desktop sessions
    this.isDragging = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.dragMoved = false;

    // Mobile virtual joystick & touch-look state
    this.joyVector = { x: 0, y: 0 };
    this.joyTouchId = null;
    this.lookTouchId = null;
    this.lastLookX = 0;
    this.lastLookY = 0;

    // Subtle walking bob & footstep tracker
    this.walkDistance = 0;
    this.bobPhase = 0;
    this.velocity = new THREE.Vector3();

    this._bindDesktopEvents();
    this._bindMobileControls();
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!flag) {
      this.keys.clear();
      this.joyVector.x = 0;
      this.joyVector.y = 0;
      this.isDragging = false;
      if (document.pointerLockElement === this.domElement) {
        try {
          document.exitPointerLock();
        } catch (_) {
          // Ignore exit errors
        }
      }
    }
  }

  requestPointerLock() {
    if (this.isTouchDevice || !this.enabled) return;
    if (this.domElement.requestPointerLock) {
      try {
        const res = this.domElement.requestPointerLock();
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      } catch (_) {
        // Fallback drag-look stays available automatically
      }
    }
  }

  setPose(x, z, yaw = 0, pitch = 0) {
    this.camera.position.set(x, PLAYER_EYE_HEIGHT, z);
    this.yaw = yaw;
    this.pitch = pitch;
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }

  _bindDesktopEvents() {
    this._onKeyDown = (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.code === 'Escape') {
        if (isTyping && document.activeElement.id === 'hud-search-input') {
          document.activeElement.blur();
          return;
        }
        if (this.callbacks.onEscape) this.callbacks.onEscape();
        return;
      }

      if (isTyping) return;
      if (!this.enabled) return;

      if (e.code === 'KeyE') {
        if (this.callbacks.onInteract) this.callbacks.onInteract();
        return;
      }
      if (e.code === 'KeyT') {
        if (this.callbacks.onToggleTimeline) this.callbacks.onToggleTimeline();
        return;
      }
      if (e.code === 'KeyM') {
        if (this.callbacks.onToggleMinimap) this.callbacks.onToggleMinimap();
        return;
      }
      if (e.code === 'KeyQ') {
        if (this.callbacks.onToggleQuiz) this.callbacks.onToggleQuiz();
        return;
      }
      if (e.code === 'KeyF' || e.code === 'Slash') {
        e.preventDefault();
        if (this.callbacks.onToggleSearch) this.callbacks.onToggleSearch();
        return;
      }

      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        this.keys.add(e.code);
      }
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    this._onPointerLockChange = () => {
      const locked = document.pointerLockElement === this.domElement;
      const wasLocked = this.isPointerLocked;
      this.isPointerLocked = locked;
      if (this.callbacks.onPointerLockChange) {
        this.callbacks.onPointerLockChange(locked);
      }
      // If user exited pointer lock via ESC while actively exploring, open pause menu cleanly
      if (wasLocked && !locked && this.enabled && this.callbacks.onPointerUnlockPause) {
        this.callbacks.onPointerUnlockPause();
      }
    };

    this._onMouseMove = (e) => {
      if (!this.enabled) return;
      if (this.isPointerLocked) {
        const sensitivity = 0.0021;
        this.yaw -= e.movementX * sensitivity;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * sensitivity, -1.15, 1.15);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        if (Math.hypot(dx, dy) > 2) this.dragMoved = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        const sensitivity = 0.0038;
        this.yaw -= dx * sensitivity;
        this.pitch = THREE.MathUtils.clamp(this.pitch - dy * sensitivity, -1.15, 1.15);
      }
    };

    this._onMouseDown = (e) => {
      if (!this.enabled || this.isTouchDevice) return;
      if (e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    };

    this._onMouseUp = (e) => {
      if (!this.enabled || this.isTouchDevice) return;
      if (!this.isPointerLocked && !this.dragMoved && e.target === this.domElement) {
        // Click on an exhibit directly or engage pointer lock
        if (this.callbacks.onCanvasClick) {
          const interacted = this.callbacks.onCanvasClick(e.clientX, e.clientY);
          if (!interacted) {
            this.requestPointerLock();
          }
        } else {
          this.requestPointerLock();
        }
      }
      this.isDragging = false;
    };

    this._onBlur = () => {
      this.keys.clear();
      this.isDragging = false;
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('pointerlockchange', this._onPointerLockChange);
    window.addEventListener('mousemove', this._onMouseMove);
    this.domElement.addEventListener('mousedown', this._onMouseDown);
    window.addEventListener('mouseup', this._onMouseUp);
  }

  _bindMobileControls() {
    const mobileLayer = document.getElementById('mobile-controls');
    const joyBase = document.getElementById('joystick-base');
    const joyKnob = document.getElementById('joystick-knob');
    const lookZone = document.getElementById('touch-look-zone');
    const interactBtn = document.getElementById('mobile-interact-btn');

    if (!mobileLayer || !joyBase || !joyKnob || !lookZone) return;

    const maxDist = 42;

    joyBase.addEventListener(
      'touchstart',
      (e) => {
        if (!this.enabled) return;
        e.preventDefault();
        const t = e.changedTouches[0];
        this.joyTouchId = t.identifier;
        this._updateJoystick(t, joyBase, joyKnob, maxDist);
      },
      { passive: false }
    );

    joyBase.addEventListener(
      'touchmove',
      (e) => {
        if (!this.enabled || this.joyTouchId === null) return;
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === this.joyTouchId) {
            this._updateJoystick(t, joyBase, joyKnob, maxDist);
          }
        }
      },
      { passive: false }
    );

    const endJoy = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.joyTouchId) {
          this.joyTouchId = null;
          this.joyVector.x = 0;
          this.joyVector.y = 0;
          joyKnob.style.transform = 'translate(-50%, -50%)';
        }
      }
    };
    joyBase.addEventListener('touchend', endJoy);
    joyBase.addEventListener('touchcancel', endJoy);

    // Touch look zone on right side of screen
    lookZone.addEventListener(
      'touchstart',
      (e) => {
        if (!this.enabled) return;
        e.preventDefault();
        const t = e.changedTouches[0];
        if (this.lookTouchId === null) {
          this.lookTouchId = t.identifier;
          this.lastLookX = t.clientX;
          this.lastLookY = t.clientY;
        }
      },
      { passive: false }
    );

    lookZone.addEventListener(
      'touchmove',
      (e) => {
        if (!this.enabled || this.lookTouchId === null) return;
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === this.lookTouchId) {
            const dx = t.clientX - this.lastLookX;
            const dy = t.clientY - this.lastLookY;
            this.lastLookX = t.clientX;
            this.lastLookY = t.clientY;
            this.yaw -= dx * 0.0052;
            this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0046, -1.05, 1.05);
          }
        }
      },
      { passive: false }
    );

    const endLook = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.lookTouchId) {
          this.lookTouchId = null;
        }
      }
    };
    lookZone.addEventListener('touchend', endLook);
    lookZone.addEventListener('touchcancel', endLook);

    if (interactBtn) {
      interactBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.enabled && this.callbacks.onInteract) {
          this.callbacks.onInteract();
        }
      });
    }
  }

  _updateJoystick(touch, base, knob, maxDist) {
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = touch.clientX - cx;
    let dy = touch.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxDist) {
      dx = (dx / dist) * maxDist;
      dy = (dy / dist) * maxDist;
    }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    this.joyVector.x = dx / maxDist; // strafe right (+) / left (-)
    this.joyVector.y = -dy / maxDist; // forward (+) / backward (-)
  }

  update(dt) {
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    if (!this.enabled) return;

    let forward = 0;
    let strafe = 0;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafe += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafe -= 1;

    // Combine with mobile joystick
    forward += this.joyVector.y;
    strafe += this.joyVector.x;

    const len = Math.hypot(forward, strafe);
    if (len > 1) {
      forward /= len;
      strafe /= len;
    }

    if (len > 0.04) {
      const sinY = Math.sin(this.yaw);
      const cosY = Math.cos(this.yaw);

      // Camera looks along (-sinY, 0, -cosY); right vector is (cosY, 0, -sinY)
      const moveX = (-sinY * forward + cosY * strafe) * this.moveSpeed * dt;
      const moveZ = (-cosY * forward - sinY * strafe) * this.moveSpeed * dt;

      const curX = this.camera.position.x;
      const curZ = this.camera.position.z;
      const resolved = this.collisionSystem.resolveMovement(curX, curZ, curX + moveX, curZ + moveZ);

      const stepped = Math.hypot(resolved.x - curX, resolved.z - curZ);
      this.camera.position.x = resolved.x;
      this.camera.position.z = resolved.z;

      if (stepped > 0.002) {
        this.bobPhase += stepped * 3.1;
        this.camera.position.y = PLAYER_EYE_HEIGHT + Math.sin(this.bobPhase) * 0.022;
        this.walkDistance += stepped;
        if (this.walkDistance >= 1.65) {
          this.walkDistance = 0;
          if (this.callbacks.onFootstep) this.callbacks.onFootstep();
        }
      }
    } else {
      // Gently return camera eye height to neutral level
      this.camera.position.y += (PLAYER_EYE_HEIGHT - this.camera.position.y) * Math.min(1, dt * 8);
    }
  }
}
