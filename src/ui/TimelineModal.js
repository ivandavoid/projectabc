import { TIMELINE_EVENTS } from '../data/timeline.js';
import { ZONES } from '../config/layout.js';

/**
 * Interactive Chronological Timeline Modal (1945 – Present).
 * Allows filtering by historical era, jumping straight to the corresponding 3D exhibition hall,
 * or inspecting the featured historical exhibit immediately.
 */
export class TimelineModal {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.modal = document.getElementById('timeline-modal');
    this.closeBtn = document.getElementById('timeline-close-btn');
    this.filterBar = document.getElementById('timeline-filters');
    this.listEl = document.getElementById('timeline-list');

    this.isOpen = false;
    this.activeFilter = 'all';

    this._renderFilters();
    this._renderEvents();
    this._bindEvents();
  }

  _bindEvents() {
    if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });
    }
  }

  _renderFilters() {
    if (!this.filterBar) return;
    this.filterBar.innerHTML = '';

    const items = [{ id: 'all', label: 'Toàn bộ (1945–Nay)' }].concat(
      ZONES.filter((z) => z.id !== 'hall').map((z) => ({ id: z.id, label: z.shortLabel }))
    );

    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `timeline-filter-btn ${item.id === this.activeFilter ? 'active' : ''}`;
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        this.activeFilter = item.id;
        this._renderFilters();
        this._renderEvents();
      });
      this.filterBar.appendChild(btn);
    }
  }

  _renderEvents() {
    if (!this.listEl) return;
    this.listEl.innerHTML = '';

    const filtered =
      this.activeFilter === 'all'
        ? TIMELINE_EVENTS
        : TIMELINE_EVENTS.filter((ev) => ev.zoneId === this.activeFilter);

    for (const ev of filtered) {
      const card = document.createElement('article');
      card.className = 'timeline-card';

      const yearDiv = document.createElement('div');
      yearDiv.className = 'timeline-year';
      yearDiv.textContent = ev.year;

      const bodyDiv = document.createElement('div');
      bodyDiv.className = 'timeline-body';

      const eraSpan = document.createElement('span');
      eraSpan.className = 'timeline-era';
      eraSpan.textContent = ev.era;

      const h4 = document.createElement('h4');
      h4.textContent = ev.title;

      const p = document.createElement('p');
      p.textContent = ev.summary;

      const actions = document.createElement('div');
      actions.className = 'timeline-actions';

      const goZoneBtn = document.createElement('button');
      goZoneBtn.type = 'button';
      goZoneBtn.className = 'btn-secondary btn-sm';
      goZoneBtn.textContent = 'Đến khu trưng bày';
      goZoneBtn.addEventListener('click', () => {
        this.close();
        if (this.callbacks.onJumpToZone) this.callbacks.onJumpToZone(ev.zoneId);
      });

      const viewExhibitBtn = document.createElement('button');
      viewExhibitBtn.type = 'button';
      viewExhibitBtn.className = 'btn-primary btn-sm';
      viewExhibitBtn.textContent = 'Xem tư liệu tiêu biểu';
      viewExhibitBtn.addEventListener('click', () => {
        this.close();
        if (this.callbacks.onInspectExhibit) this.callbacks.onInspectExhibit(ev.exhibitId);
      });

      actions.appendChild(goZoneBtn);
      actions.appendChild(viewExhibitBtn);

      bodyDiv.appendChild(eraSpan);
      bodyDiv.appendChild(h4);
      bodyDiv.appendChild(p);
      bodyDiv.appendChild(actions);

      card.appendChild(yearDiv);
      card.appendChild(bodyDiv);
      this.listEl.appendChild(card);
    }
  }

  open() {
    if (!this.modal) return;
    this.isOpen = true;
    this.modal.classList.remove('hidden');
  }

  close() {
    if (!this.modal) return;
    this.isOpen = false;
    this.modal.classList.add('hidden');
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }
}
