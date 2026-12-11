import { ZONES, CORRIDORS } from '../config/layout.js';
import { EXHIBITS } from '../data/exhibits.js';
import { LEARNING_KIOSKS } from '../world/ExhibitBuilder.js';

/**
 * Architectural 2D Minimap (compact corner HUD + expandable interactive map modal).
 * Displays all 6 rooms, corridors, exhibit markers, visitor position & viewing cone,
 * and allows clicking any zone on the expanded map to navigate directly there.
 */
export class Minimap {
  constructor(onSelectZone) {
    this.onSelectZone = onSelectZone;
    this.miniCanvas = document.getElementById('minimap-canvas');
    this.miniCtx = this.miniCanvas ? this.miniCanvas.getContext('2d') : null;

    this.modal = document.getElementById('map-modal');
    this.fullCanvas = document.getElementById('full-map-canvas');
    this.fullCtx = this.fullCanvas ? this.fullCanvas.getContext('2d') : null;
    this.zoneButtonsWrap = document.getElementById('map-zone-buttons');

    this.isExpanded = false;
    this.locatedExhibit = null;
    this.locatedUntil = 0;
    this.worldMinX = -76;
    this.worldMaxX = 40;
    this.worldMinZ = -64;
    this.worldMaxZ = 42;

    this._buildQuickZoneButtons();
    this._bindEvents();
  }

  _buildQuickZoneButtons() {
    if (!this.zoneButtonsWrap) return;
    this.zoneButtonsWrap.innerHTML = '';
    for (const z of ZONES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-zone-btn';
      btn.dataset.zoneId = z.id;

      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = z.theme.mapColor;

      const labelWrap = document.createElement('span');
      labelWrap.className = 'label';
      const strong = document.createElement('strong');
      strong.textContent = z.roman;
      const small = document.createElement('small');
      small.textContent = z.period;

      labelWrap.appendChild(strong);
      labelWrap.appendChild(small);
      btn.appendChild(dot);
      btn.appendChild(labelWrap);

      btn.addEventListener('click', () => {
        this.close();
        if (this.onSelectZone) this.onSelectZone(z.id);
      });
      this.zoneButtonsWrap.appendChild(btn);
    }
  }

  _bindEvents() {
    if (this.miniCanvas) {
      this.miniCanvas.addEventListener('click', () => this.open());
    }
    const closeBtn = document.getElementById('map-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });
    }

    if (this.fullCanvas) {
      this.fullCanvas.addEventListener('click', (e) => {
        const rect = this.fullCanvas.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * this.fullCanvas.width;
        const py = ((e.clientY - rect.top) / rect.height) * this.fullCanvas.height;
        const { wx, wz } = this._canvasToWorld(px, py, this.fullCanvas.width, this.fullCanvas.height);

        for (const z of ZONES) {
          const b = z.bounds;
          if (wx >= b.minX && wx <= b.maxX && wz >= b.minZ && wz <= b.maxZ) {
            this.close();
            if (this.onSelectZone) this.onSelectZone(z.id);
            break;
          }
        }
      });
    }
  }

  open() {
    if (!this.modal) return;
    this.isExpanded = true;
    this.modal.classList.remove('hidden');
  }

  close() {
    if (!this.modal) return;
    this.isExpanded = false;
    this.modal.classList.add('hidden');
  }

  toggle() {
    if (this.isExpanded) this.close();
    else this.open();
  }

  _worldToCanvas(wx, wz, cw, ch) {
    const pad = 16;
    const u = (wx - this.worldMinX) / (this.worldMaxX - this.worldMinX);
    const v = (wz - this.worldMinZ) / (this.worldMaxZ - this.worldMinZ);
    return {
      x: pad + u * (cw - pad * 2),
      y: pad + v * (ch - pad * 2),
    };
  }

  _canvasToWorld(cx, cy, cw, ch) {
    const pad = 16;
    const u = (cx - pad) / (cw - pad * 2);
    const v = (cy - pad) / (ch - pad * 2);
    return {
      wx: this.worldMinX + u * (this.worldMaxX - this.worldMinX),
      wz: this.worldMinZ + v * (this.worldMaxZ - this.worldMinZ),
    };
  }

  setLocatedExhibit(exhibit, durationMs = 12000) {
    this.locatedExhibit = exhibit || null;
    this.locatedUntil = exhibit ? performance.now() + durationMs : 0;
  }

  render(playerX, playerZ, playerYaw, activeZoneId) {
    if (this.miniCtx) {
      this._drawMap(this.miniCtx, this.miniCanvas.width, this.miniCanvas.height, playerX, playerZ, playerYaw, activeZoneId, false);
    }
    if (this.isExpanded && this.fullCtx) {
      this._drawMap(this.fullCtx, this.fullCanvas.width, this.fullCanvas.height, playerX, playerZ, playerYaw, activeZoneId, true);
    }
  }

  _drawMap(ctx, cw, ch, px, pz, yaw, activeZoneId, detailed) {
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = '#110f0d';
    ctx.fillRect(0, 0, cw, ch);

    // Subtle grid lines in detailed view
    if (detailed) {
      ctx.strokeStyle = 'rgba(198,156,71,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < cw; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
      }
      for (let y = 0; y < ch; y += 36) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }
    }

    // Draw corridors first
    for (const cor of CORRIDORS) {
      const p1 = this._worldToCanvas(cor.bounds.minX, cor.bounds.minZ, cw, ch);
      const p2 = this._worldToCanvas(cor.bounds.maxX, cor.bounds.maxZ, cw, ch);
      ctx.fillStyle = '#2d2621';
      ctx.fillRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
      ctx.strokeStyle = 'rgba(198,156,71,0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
    }

    // Draw rooms
    for (const z of ZONES) {
      const p1 = this._worldToCanvas(z.bounds.minX, z.bounds.minZ, cw, ch);
      const p2 = this._worldToCanvas(z.bounds.maxX, z.bounds.maxZ, cw, ch);
      const rw = p2.x - p1.x;
      const rh = p2.y - p1.y;
      const isActive = z.id === activeZoneId;

      ctx.fillStyle = isActive ? 'rgba(122, 20, 25, 0.58)' : 'rgba(34, 29, 26, 0.92)';
      ctx.fillRect(p1.x, p1.y, rw, rh);

      ctx.strokeStyle = isActive ? '#e3b859' : 'rgba(198,156,71,0.55)';
      ctx.lineWidth = isActive ? 2.4 : 1.2;
      ctx.strokeRect(p1.x, p1.y, rw, rh);

      // Room label
      ctx.fillStyle = isActive ? '#fff8ea' : '#d5c7ae';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = detailed ? '700 12px "Be Vietnam Pro", sans-serif' : '700 7.5px "Be Vietnam Pro", sans-serif';
      const miniLabel = detailed
        ? z.roman
        : z.id === 'diorama_1944'
          ? '1944'
          : z.id === 'diorama_1946'
            ? '1946'
            : z.id === 'zone4b'
              ? 'IV-B'
              : z.roman;
      ctx.fillText(miniLabel, p1.x + rw / 2, p1.y + rh / 2 - (detailed ? 7 : 0));

      if (detailed) {
        ctx.fillStyle = '#c9a455';
        ctx.font = '500 9.5px "Be Vietnam Pro", sans-serif';
        ctx.fillText(z.period, p1.x + rw / 2, p1.y + rh / 2 + 9);
      }
    }

    // Draw exhibit & physical learning kiosk markers in detailed map
    if (detailed) {
      for (const ex of EXHIBITS) {
        const ep = this._worldToCanvas(ex.placement.x, ex.placement.z, cw, ch);
        ctx.fillStyle = ex.kind === 'model3d' ? '#f2c94c' : 'rgba(244,239,230,0.65)';
        ctx.beginPath();
        ctx.arc(ep.x, ep.y, ex.kind === 'model3d' ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const k of LEARNING_KIOSKS) {
        const kp = this._worldToCanvas(k.placement.x, k.placement.z, cw, ch);
        ctx.fillStyle = '#56ccf2';
        ctx.fillRect(kp.x - 3.5, kp.y - 3.5, 7, 7);
      }
    }

    // Highlight located exhibit with pulsing beacon ring on both mini & detailed maps
    if (this.locatedExhibit && performance.now() < this.locatedUntil) {
      const lp = this._worldToCanvas(
        this.locatedExhibit.placement.x,
        this.locatedExhibit.placement.z,
        cw,
        ch
      );
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.008);
      const r = (detailed ? 9 : 6) + pulse * (detailed ? 6 : 4);
      ctx.strokeStyle = `rgba(242, 201, 76, ${0.95 - pulse * 0.45})`;
      ctx.lineWidth = detailed ? 2.4 : 1.8;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#e04f4f';
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, detailed ? 4.5 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw player viewing cone + position dot
    const pl = this._worldToCanvas(px, pz, cw, ch);
    // Forward direction in world space is (-sin(yaw), -cos(yaw))
    const dirX = -Math.sin(yaw);
    const dirZ = -Math.cos(yaw);
    const headingAngle = Math.atan2(dirZ, dirX);
    const coneLen = detailed ? 24 : 14;

    ctx.fillStyle = 'rgba(242, 201, 76, 0.28)';
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y);
    ctx.arc(pl.x, pl.y, coneLen, headingAngle - 0.45, headingAngle + 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f2c94c';
    ctx.beginPath();
    ctx.arc(pl.x, pl.y, detailed ? 5.5 : 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a1419';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}
