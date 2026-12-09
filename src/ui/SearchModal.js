import {
  SEARCH_TYPES,
  SEARCH_ZONES,
  SEARCH_SUGGESTIONS,
  searchMuseumContent,
} from '../data/searchIndex.js';

/**
 * Comprehensive Real-Data Content Search Modal + HUD Quick Search integration:
 * - Searches exhibits, 3D models, historical figures, events, landmarks, documents & dates
 * - Diacritic-insensitive Vietnamese matching + 5-era filter + content type filter
 * - Keyword suggestion chips & clear empty-state guidance
 * - Direct actions per result: Open Exhibit Detail OR Locate & Navigate directly in 3D Museum
 */
export class SearchModal {
  constructor(callbacks = {}) {
    this.callbacks = callbacks; // { onClose, onInspectExhibit, onLocateExhibit }

    this.modal = document.getElementById('search-modal');
    this.closeBtn = document.getElementById('search-close-btn');
    this.inputEl = document.getElementById('search-modal-input');
    this.clearBtn = document.getElementById('search-clear-btn');
    this.suggestionsWrap = document.getElementById('search-suggestions');
    this.zoneFiltersWrap = document.getElementById('search-zone-filters');
    this.typeFiltersWrap = document.getElementById('search-type-filters');
    this.metaEl = document.getElementById('search-results-meta');
    this.resultsWrap = document.getElementById('search-results-list');

    // Quick search input embedded in the top HUD bar
    this.hudInput = document.getElementById('hud-search-input');
    this.hudSearchBtn = document.getElementById('hud-search-btn');

    this.isOpen = false;
    this.query = '';
    this.activeZone = 'all';
    this.activeType = 'all';

    this._renderStaticChips();
    this._bindEvents();
  }

  _bindEvents() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });
    }

    if (this.inputEl) {
      this.inputEl.addEventListener('input', (e) => {
        this.query = e.target.value;
        this._syncClearBtn();
        this._renderResults();
      });
      this.inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          this.close();
        }
      });
    }

    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => {
        this.query = '';
        if (this.inputEl) {
          this.inputEl.value = '';
          this.inputEl.focus();
        }
        this._syncClearBtn();
        this._renderResults();
      });
    }

    // HUD inline search bar: pressing Enter or clicking icon opens the full Search Modal
    if (this.hudInput) {
      this.hudInput.addEventListener('keydown', (e) => {
        e.stopPropagation(); // Never trigger WASD/E/M/T museum shortcuts while typing
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = this.hudInput.value.trim();
          this.hudInput.blur();
          if (this.callbacks.onRequestOpen) this.callbacks.onRequestOpen(val);
        } else if (e.key === 'Escape') {
          this.hudInput.blur();
        }
      });
      this.hudInput.addEventListener('focus', () => {
        if (this.callbacks.onHudInputFocus) this.callbacks.onHudInputFocus();
      });
    }

    if (this.hudSearchBtn) {
      this.hudSearchBtn.addEventListener('click', () => {
        const val = this.hudInput ? this.hudInput.value.trim() : '';
        if (this.callbacks.onRequestOpen) this.callbacks.onRequestOpen(val);
      });
    }
  }

  _syncClearBtn() {
    if (!this.clearBtn) return;
    this.clearBtn.classList.toggle('hidden', !this.query.trim());
  }

  _renderStaticChips() {
    // Keyword suggestion chips
    if (this.suggestionsWrap) {
      this.suggestionsWrap.innerHTML = '';
      for (const kw of SEARCH_SUGGESTIONS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-suggestion-chip';
        btn.textContent = kw;
        btn.addEventListener('click', () => {
          this.query = kw;
          if (this.inputEl) {
            this.inputEl.value = kw;
            this.inputEl.focus();
          }
          this._syncClearBtn();
          this._renderResults();
        });
        this.suggestionsWrap.appendChild(btn);
      }
    }

    // 5 historical eras + Hall filter pills
    this._renderZoneFilters();
    this._renderTypeFilters();
  }

  _renderZoneFilters() {
    if (!this.zoneFiltersWrap) return;
    this.zoneFiltersWrap.innerHTML = '';
    for (const z of SEARCH_ZONES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `timeline-filter-btn ${this.activeZone === z.id ? 'active' : ''}`;
      btn.textContent = z.label;
      btn.addEventListener('click', () => {
        this.activeZone = z.id;
        this._renderZoneFilters();
        this._renderResults();
      });
      this.zoneFiltersWrap.appendChild(btn);
    }
  }

  _renderTypeFilters() {
    if (!this.typeFiltersWrap) return;
    this.typeFiltersWrap.innerHTML = '';
    for (const t of SEARCH_TYPES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `search-type-pill ${this.activeType === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.activeType = t.id;
        this._renderTypeFilters();
        this._renderResults();
      });
      this.typeFiltersWrap.appendChild(btn);
    }
  }

  open(initialQuery = '') {
    if (!this.modal) return;
    if (typeof initialQuery === 'string') {
      this.query = initialQuery;
      if (this.inputEl) this.inputEl.value = initialQuery;
      if (this.hudInput) this.hudInput.value = initialQuery;
    }
    this.isOpen = true;
    this.modal.classList.remove('hidden');
    this._syncClearBtn();
    this._renderZoneFilters();
    this._renderTypeFilters();
    this._renderResults();

    if (this.inputEl) {
      setTimeout(() => {
        this.inputEl.focus();
        this.inputEl.setSelectionRange(this.inputEl.value.length, this.inputEl.value.length);
      }, 40);
    }
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    if (this.modal) this.modal.classList.add('hidden');
    if (this.hudInput) this.hudInput.value = this.query;
    if (this.callbacks.onClose) this.callbacks.onClose();
  }

  _renderResults() {
    if (!this.resultsWrap || !this.metaEl) return;

    const results = searchMuseumContent({
      query: this.query,
      zoneId: this.activeZone,
      type: this.activeType,
    });

    const trimmed = this.query.trim();
    if (trimmed) {
      this.metaEl.textContent = `Tìm thấy ${results.length} kết quả cho "${trimmed}"`;
    } else {
      this.metaEl.textContent = `Đang hiển thị ${results.length} nội dung trong bảo tàng — nhập từ khóa hoặc chọn gợi ý phía trên để tìm nhanh`;
    }

    this.resultsWrap.innerHTML = '';

    if (results.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'search-empty-state';

      const icon = document.createElement('div');
      icon.className = 'search-empty-icon';
      icon.textContent = '⌕';

      const h3 = document.createElement('h3');
      h3.textContent = trimmed
        ? `Không tìm thấy kết quả phù hợp với "${trimmed}"`
        : 'Không có nội dung phù hợp với bộ lọc hiện tại';

      const p = document.createElement('p');
      p.textContent =
        'Bạn có thể thử tìm bằng từ khóa ngắn hơn (hỗ trợ gõ không dấu tiếng Việt), chuyển bộ lọc giai đoạn về "Tất cả giai đoạn" hoặc chọn một gợi ý bên dưới.';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn-secondary btn-sm';
      resetBtn.textContent = 'Xóa từ khóa & Đặt lại bộ lọc';
      resetBtn.addEventListener('click', () => {
        this.query = '';
        this.activeZone = 'all';
        this.activeType = 'all';
        if (this.inputEl) this.inputEl.value = '';
        this._syncClearBtn();
        this._renderZoneFilters();
        this._renderTypeFilters();
        this._renderResults();
      });

      empty.appendChild(icon);
      empty.appendChild(h3);
      empty.appendChild(p);
      empty.appendChild(resetBtn);
      this.resultsWrap.appendChild(empty);
      return;
    }

    results.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'search-result-card';

      // Left Thumbnail
      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'sr-thumb';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      if (idx >= 8) img.loading = 'lazy';
      thumbWrap.appendChild(img);

      if (item.isModel3D) {
        const badge3d = document.createElement('span');
        badge3d.className = 'sr-3d-badge';
        badge3d.textContent = '3D';
        thumbWrap.appendChild(badge3d);
      }

      // Middle Content
      const info = document.createElement('div');
      info.className = 'sr-info';

      const tags = document.createElement('div');
      tags.className = 'sr-tags';

      const zoneTag = document.createElement('span');
      zoneTag.className = 'sr-zone-tag';
      zoneTag.textContent = item.zoneLabel;

      const typeTag = document.createElement('span');
      typeTag.className = `sr-type-tag sr-type-${item.type}`;
      typeTag.textContent = item.typeLabel;

      const dateTag = document.createElement('span');
      dateTag.className = 'sr-date-tag';
      dateTag.textContent = item.date;

      tags.appendChild(zoneTag);
      tags.appendChild(typeTag);
      tags.appendChild(dateTag);

      const titleEl = document.createElement('h3');
      titleEl.className = 'sr-title';
      titleEl.textContent = item.title;

      const descEl = document.createElement('p');
      descEl.className = 'sr-desc';
      descEl.textContent =
        item.description.length > 168
          ? `${item.description.slice(0, 165)}...`
          : item.description;

      const actions = document.createElement('div');
      actions.className = 'sr-actions';

      const detailBtn = document.createElement('button');
      detailBtn.type = 'button';
      detailBtn.className = 'btn-primary btn-sm';
      detailBtn.textContent = 'Xem thông tin chi tiết';
      detailBtn.addEventListener('click', () => {
        this.close();
        if (this.callbacks.onInspectExhibit) {
          this.callbacks.onInspectExhibit(item.exhibitId);
        }
      });

      const locateBtn = document.createElement('button');
      locateBtn.type = 'button';
      locateBtn.className = 'btn-secondary btn-sm';
      locateBtn.textContent = 'Định vị trong không gian 3D';
      locateBtn.addEventListener('click', () => {
        this.close();
        if (this.callbacks.onLocateExhibit) {
          this.callbacks.onLocateExhibit(item.exhibitId);
        }
      });

      actions.appendChild(detailBtn);
      actions.appendChild(locateBtn);

      info.appendChild(tags);
      info.appendChild(titleEl);
      info.appendChild(descEl);
      info.appendChild(actions);

      card.appendChild(thumbWrap);
      card.appendChild(info);
      this.resultsWrap.appendChild(card);
    });
  }
}
