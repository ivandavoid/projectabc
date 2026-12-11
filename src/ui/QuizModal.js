import {
  QUIZ_QUESTIONS,
  QUIZ_TOPICS,
  QUIZ_DIFFICULTIES,
  QUIZ_ZONES,
} from '../data/quizQuestions.js';
import { EXHIBIT_MAP } from '../data/exhibits.js';

const STORAGE_KEY = 'vn_museum_quiz_stats_v1';
const LETTERS = ['A', 'B', 'C', 'D'];

const TOPIC_MAP = Object.fromEntries(QUIZ_TOPICS.map((t) => [t.id, t.label]));
const DIFF_MAP = Object.fromEntries(QUIZ_DIFFICULTIES.map((d) => [d.id, d.label]));
const ZONE_INFO_MAP = Object.fromEntries(QUIZ_ZONES.map((z) => [z.id, z]));

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Interactive Historical Learning & Quiz Portal:
 * - Covers all 5 museum historical periods (1945 – Present)
 * - Supports 4-option single-choice and multi-select questions
 * - Categorized by era, topic, and difficulty
 * - Modes: Topic/Era practice mode & Balanced Comprehensive Exam mode
 * - Instant feedback with correct answer, historical explanation, source citation,
 *   and direct jump to the related museum exhibit
 * - Detailed end-of-quiz score breakdown and mistake review
 */
export class QuizModal {
  constructor(callbacks = {}) {
    this.callbacks = callbacks; // { onClose, onInspectExhibit }
    this.modal = document.getElementById('quiz-modal');
    this.bodyEl = document.getElementById('quiz-body');
    this.closeBtn = document.getElementById('quiz-close-btn');

    this.isOpen = false;
    this.view = 'lobby'; // 'lobby' | 'active' | 'result'

    // Lobby filter state
    this.lockedKiosk = null; // Physical kiosk context { id, quizZoneId, badge, title }
    this.selectedMode = 'topic'; // 'topic' | 'comprehensive'
    this.selectedZone = 'zone1';
    this.selectedTopic = 'all';
    this.selectedDifficulty = 'all';
    this.comprehensiveCount = 15;

    // Active session state
    this.sessionTitle = '';
    this.sessionQuestions = [];
    this.currentIndex = 0;
    this.selectedOptions = new Set();
    this.hasAnsweredCurrent = false;
    this.answersHistory = []; // [{ question, chosen: number[], isCorrect: boolean }]
    this.reviewFilter = 'all'; // 'all' | 'wrong'

    this.stats = this._loadStats();
    this._bindEvents();
  }

  _loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { bestComprehensive: null, completedSessions: 0, bestByZone: {} };
  }

  _saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.stats));
    } catch (_) {}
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
  }

  /**
   * Open the Learning Center strictly via interaction with a physical 3D Kiosk in the museum.
   * Scopes the quiz to the kiosk's exhibition zone (or comprehensive 5-era mode for Sảnh chính kiosk).
   */
  openFromKiosk(kioskCfg) {
    if (!this.modal || !kioskCfg) return;
    this.lockedKiosk = kioskCfg;
    this.selectedTopic = 'all';
    this.selectedDifficulty = 'all';

    if (kioskCfg.quizZoneId === 'comprehensive') {
      this.selectedMode = 'comprehensive';
      this.selectedZone = 'all';
    } else if (ZONE_INFO_MAP[kioskCfg.quizZoneId]) {
      this.selectedMode = 'topic';
      this.selectedZone = kioskCfg.quizZoneId;
    }

    this.isOpen = true;
    this.view = 'lobby';
    this.modal.classList.remove('hidden');
    this._render();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    if (this.modal) this.modal.classList.add('hidden');
    if (this.callbacks.onClose) this.callbacks.onClose();
  }

  _getFilteredQuestions() {
    return QUIZ_QUESTIONS.filter((q) => {
      if (this.selectedZone !== 'all' && q.zoneId !== this.selectedZone) return false;
      if (this.selectedTopic !== 'all' && q.topic !== this.selectedTopic) return false;
      if (this.selectedDifficulty !== 'all' && q.difficulty !== this.selectedDifficulty) return false;
      return true;
    });
  }

  _buildComprehensiveQuestions(count = 15, difficulty = 'all') {
    const perZone = Math.max(1, Math.floor(count / QUIZ_ZONES.length));
    const picked = [];
    const pickedIds = new Set();

    for (const z of QUIZ_ZONES) {
      const pool = shuffle(
        QUIZ_QUESTIONS.filter(
          (q) => q.zoneId === z.id && (difficulty === 'all' || q.difficulty === difficulty)
        )
      );
      for (const q of pool.slice(0, perZone)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }

    if (picked.length < count) {
      const remainder = shuffle(
        QUIZ_QUESTIONS.filter(
          (q) => !pickedIds.has(q.id) && (difficulty === 'all' || q.difficulty === difficulty)
        )
      );
      for (const q of remainder) {
        if (picked.length >= count) break;
        picked.push(q);
        pickedIds.add(q.id);
      }
    }

    return shuffle(picked);
  }

  _startSession(questions, title) {
    if (!questions.length) return;
    this.sessionQuestions = questions;
    this.sessionTitle = title;
    this.currentIndex = 0;
    this.selectedOptions = new Set();
    this.hasAnsweredCurrent = false;
    this.answersHistory = [];
    this.reviewFilter = 'all';
    this.view = 'active';
    this._render();
  }

  _render() {
    if (!this.bodyEl) return;
    this.bodyEl.innerHTML = '';
    if (this.view === 'lobby') {
      this._renderLobby();
    } else if (this.view === 'active') {
      this._renderActiveQuestion();
    } else {
      this._renderResult();
    }
    this.bodyEl.scrollTop = 0;
  }

  // =========================================================================
  // VIEW 1: LOBBY (Topic / Era Mode + Comprehensive Test Mode)
  // =========================================================================
  _renderLobby() {
    const wrap = document.createElement('div');
    wrap.className = 'quiz-lobby';

    const isZoneLocked =
      this.lockedKiosk &&
      this.lockedKiosk.quizZoneId &&
      this.lockedKiosk.quizZoneId !== 'comprehensive';

    // Physical Kiosk Context Banner
    if (this.lockedKiosk) {
      const banner = document.createElement('div');
      banner.className = 'quiz-kiosk-banner';
      const bStrong = document.createElement('strong');
      bStrong.textContent = `${this.lockedKiosk.badge} — ${this.lockedKiosk.title}`;
      const bSpan = document.createElement('span');
      bSpan.textContent = isZoneLocked
        ? 'Bạn đang sử dụng Trạm Ôn tập vật lý tại khu triển lãm này. Di chuyển tới các khu khác để mở bài trắc nghiệm của khu tương ứng, hoặc tới Trạm Sảnh chính cho Bài kiểm tra Tổng hợp.'
        : 'Bạn đang sử dụng Trạm Ôn tập Tổng hợp tại Sảnh chính — cho phép làm Bài kiểm tra Tổng hợp cả 5 giai đoạn hoặc chọn ôn tập chuyên sâu từng chủ đề.';
      banner.appendChild(bStrong);
      banner.appendChild(bSpan);
      wrap.appendChild(banner);
    }

    // Mode Tabs (Comprehensive kiosk at Sảnh chính offers both modes; Zone kiosks focus on that zone's quiz)
    if (!isZoneLocked) {
      const modeRow = document.createElement('div');
      modeRow.className = 'quiz-mode-tabs';

      const topicTab = document.createElement('button');
      topicTab.type = 'button';
      topicTab.className = `quiz-mode-tab ${this.selectedMode === 'topic' ? 'active' : ''}`;
      topicTab.innerHTML = '<strong>Ôn tập theo Giai đoạn & Chủ đề</strong><span>Chọn giai đoạn lịch sử, chủ đề và mức độ câu hỏi</span>';
      topicTab.addEventListener('click', () => {
        this.selectedMode = 'topic';
        this._render();
      });

      const compTab = document.createElement('button');
      compTab.type = 'button';
      compTab.className = `quiz-mode-tab ${this.selectedMode === 'comprehensive' ? 'active' : ''}`;
      compTab.innerHTML = '<strong>Bài kiểm tra Tổng hợp (5 Giai đoạn)</strong><span>Đánh giá toàn diện kiến thức lịch sử từ 1945 đến nay</span>';
      compTab.addEventListener('click', () => {
        this.selectedMode = 'comprehensive';
        this._render();
      });

      modeRow.appendChild(topicTab);
      modeRow.appendChild(compTab);
      wrap.appendChild(modeRow);
    }

    if (this.selectedMode === 'topic') {
      // Zone selector: locked to current kiosk zone when opened from a zone kiosk
      const zoneSection = document.createElement('div');
      zoneSection.className = 'quiz-config-section';
      const zHead = document.createElement('h3');
      zHead.textContent = isZoneLocked
        ? 'Giai đoạn lịch sử của Trạm Kiosk hiện tại'
        : '1. Chọn giai đoạn lịch sử';
      zoneSection.appendChild(zHead);

      const zoneGrid = document.createElement('div');
      zoneGrid.className = 'quiz-zone-grid';

      const displayedZones = isZoneLocked
        ? [ZONE_INFO_MAP[this.lockedKiosk.quizZoneId]]
        : [
            { id: 'all', roman: 'TẤT CẢ', period: '1945–Nay', title: 'Cả 5 giai đoạn lịch sử' },
            ...QUIZ_ZONES,
          ];

      for (const z of displayedZones) {
        const count = QUIZ_QUESTIONS.filter((q) => z.id === 'all' || q.zoneId === z.id).length;
        const best = z.id !== 'all' ? this.stats.bestByZone?.[z.id] : null;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `quiz-zone-card ${this.selectedZone === z.id ? 'active' : ''}`;

        const top = document.createElement('div');
        top.className = 'quiz-zone-card-top';
        const roman = document.createElement('span');
        roman.className = 'quiz-zone-roman';
        roman.textContent = `${z.roman} · ${z.period}`;
        const cnt = document.createElement('span');
        cnt.className = 'quiz-zone-count';
        cnt.textContent = `${count} câu`;
        top.appendChild(roman);
        top.appendChild(cnt);

        const title = document.createElement('strong');
        title.textContent = z.title;

        card.appendChild(top);
        card.appendChild(title);

        if (best !== null && best !== undefined) {
          const b = document.createElement('small');
          b.className = 'quiz-zone-best';
          b.textContent = `Cao nhất: ${best}%`;
          card.appendChild(b);
        }

        if (!isZoneLocked) {
          card.addEventListener('click', () => {
            this.selectedZone = z.id;
            this._render();
          });
        }
        zoneGrid.appendChild(card);
      }
      zoneSection.appendChild(zoneGrid);
      wrap.appendChild(zoneSection);

      // Topic & Difficulty Filters
      const filterRow = document.createElement('div');
      filterRow.className = 'quiz-filter-columns';

      // Topic filter
      const topicBox = document.createElement('div');
      topicBox.className = 'quiz-config-section';
      const tHead = document.createElement('h3');
      tHead.textContent = '2. Lọc theo chủ đề';
      topicBox.appendChild(tHead);

      const topicChips = document.createElement('div');
      topicChips.className = 'quiz-chip-group';
      for (const t of QUIZ_TOPICS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `quiz-chip ${this.selectedTopic === t.id ? 'active' : ''}`;
        btn.textContent = t.label;
        btn.addEventListener('click', () => {
          this.selectedTopic = t.id;
          this._render();
        });
        topicChips.appendChild(btn);
      }
      topicBox.appendChild(topicChips);
      filterRow.appendChild(topicBox);

      // Difficulty filter
      const diffBox = document.createElement('div');
      diffBox.className = 'quiz-config-section';
      const dHead = document.createElement('h3');
      dHead.textContent = '3. Chọn độ khó';
      diffBox.appendChild(dHead);

      const diffChips = document.createElement('div');
      diffChips.className = 'quiz-chip-group';
      for (const d of QUIZ_DIFFICULTIES) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `quiz-chip ${this.selectedDifficulty === d.id ? 'active' : ''}`;
        btn.textContent = d.label;
        btn.addEventListener('click', () => {
          this.selectedDifficulty = d.id;
          this._render();
        });
        diffChips.appendChild(btn);
      }
      diffBox.appendChild(diffChips);
      filterRow.appendChild(diffBox);

      wrap.appendChild(filterRow);

      // Start Bar
      const matched = this._getFilteredQuestions();
      const multiCount = matched.filter((q) => q.type === 'multiple').length;
      const startBar = document.createElement('div');
      startBar.className = 'quiz-start-bar';

      const summary = document.createElement('div');
      summary.className = 'quiz-start-summary';
      if (matched.length > 0) {
        summary.innerHTML = `<strong>${matched.length} câu hỏi phù hợp</strong><span>Bao gồm ${matched.length - multiCount} câu 1 đáp án và ${multiCount} câu chọn nhiều đáp án · Hiển thị giải thích & nguồn tư liệu ngay sau mỗi câu.</span>`;
      } else {
        summary.innerHTML = `<strong>Chưa có câu hỏi khớp bộ lọc này</strong><span>Hãy chọn "Tất cả chủ đề" hoặc "Mọi độ khó" để mở rộng ngân hàng câu hỏi.</span>`;
      }

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.id = 'quiz-start-btn';
      startBtn.className = 'btn-primary';
      startBtn.textContent = matched.length > 0 ? `Bắt đầu ôn tập (${matched.length} câu)` : 'Đặt lại bộ lọc';
      startBtn.addEventListener('click', () => {
        if (matched.length === 0) {
          this.selectedTopic = 'all';
          this.selectedDifficulty = 'all';
          this._render();
          return;
        }
        const zoneLabel =
          this.selectedZone === 'all'
            ? 'Cả 5 giai đoạn lịch sử'
            : `${ZONE_INFO_MAP[this.selectedZone].roman} · ${ZONE_INFO_MAP[this.selectedZone].title}`;
        this._startSession(shuffle(matched), `Ôn tập: ${zoneLabel}`);
      });

      startBar.appendChild(summary);
      startBar.appendChild(startBtn);
      wrap.appendChild(startBar);
    } else {
      // Comprehensive Mode
      const compCard = document.createElement('div');
      compCard.className = 'quiz-comp-card';

      const compHead = document.createElement('h3');
      compHead.textContent = 'Cấu trúc Bài kiểm tra Tổng hợp 5 Giai đoạn (1945 – Nay)';
      compCard.appendChild(compHead);

      const compDesc = document.createElement('p');
      compDesc.textContent =
        'Hệ thống tự động chọn cân đối câu hỏi từ cả 5 khu triển lãm (Cách mạng tháng Tám 1945, Kháng chiến chống Pháp, Kháng chiến chống Mỹ, Bảo vệ Tổ quốc sau 1975 và Việt Nam Đổi mới từ 1986 đến nay), kết hợp câu hỏi 1 lựa chọn và nhiều lựa chọn.';
      compCard.appendChild(compDesc);

      // Question count selector
      const countSec = document.createElement('div');
      countSec.className = 'quiz-config-section';
      const cLabel = document.createElement('h3');
      cLabel.textContent = 'Số lượng câu hỏi';
      countSec.appendChild(cLabel);

      const countChips = document.createElement('div');
      countChips.className = 'quiz-chip-group';
      const totalBank = QUIZ_QUESTIONS.length;
      for (const n of [10, 15, 20, totalBank]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `quiz-chip ${this.comprehensiveCount === n ? 'active' : ''}`;
        btn.textContent = n === totalBank ? `Toàn bộ ngân hàng (${totalBank} câu)` : `${n} câu (${n / 5} câu / giai đoạn)`;
        btn.addEventListener('click', () => {
          this.comprehensiveCount = n;
          this._render();
        });
        countChips.appendChild(btn);
      }
      countSec.appendChild(countChips);
      compCard.appendChild(countSec);

      // Difficulty selector for comprehensive mode
      const diffSec = document.createElement('div');
      diffSec.className = 'quiz-config-section';
      const dLabel = document.createElement('h3');
      dLabel.textContent = 'Mức độ câu hỏi';
      diffSec.appendChild(dLabel);

      const diffChips = document.createElement('div');
      diffChips.className = 'quiz-chip-group';
      for (const d of QUIZ_DIFFICULTIES) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `quiz-chip ${this.selectedDifficulty === d.id ? 'active' : ''}`;
        btn.textContent = d.label;
        btn.addEventListener('click', () => {
          this.selectedDifficulty = d.id;
          this._render();
        });
        diffChips.appendChild(btn);
      }
      diffSec.appendChild(diffChips);
      compCard.appendChild(diffSec);

      const previewQuestions = this._buildComprehensiveQuestions(
        this.comprehensiveCount,
        this.selectedDifficulty
      );

      const startBar = document.createElement('div');
      startBar.className = 'quiz-start-bar';
      const summary = document.createElement('div');
      summary.className = 'quiz-start-summary';
      const bestText =
        this.stats.bestComprehensive !== null
          ? ` · Điểm tổng hợp cao nhất của bạn: ${this.stats.bestComprehensive}/10`
          : '';
      summary.innerHTML = `<strong>Đề kiểm tra gồm ${previewQuestions.length} câu hỏi</strong><span>Phân bổ đều các giai đoạn lịch sử${bestText}</span>`;

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.id = 'quiz-start-comp-btn';
      startBtn.className = 'btn-primary';
      startBtn.textContent = `Bắt đầu Kiểm tra Tổng hợp (${previewQuestions.length} câu)`;
      startBtn.addEventListener('click', () => {
        const qs = this._buildComprehensiveQuestions(
          this.comprehensiveCount,
          this.selectedDifficulty
        );
        this._startSession(qs, `Kiểm tra Tổng hợp (${qs.length} câu · 5 Giai đoạn)`);
      });

      startBar.appendChild(summary);
      startBar.appendChild(startBtn);
      compCard.appendChild(startBar);
      wrap.appendChild(compCard);
    }

    this.bodyEl.appendChild(wrap);
  }

  // =========================================================================
  // VIEW 2: ACTIVE QUESTION + INSTANT FEEDBACK
  // =========================================================================
  _renderActiveQuestion() {
    const q = this.sessionQuestions[this.currentIndex];
    if (!q) {
      this.view = 'result';
      this._render();
      return;
    }

    const total = this.sessionQuestions.length;
    const correctSoFar = this.answersHistory.filter((a) => a.isCorrect).length;
    const wrongSoFar = this.answersHistory.length - correctSoFar;
    const zInfo = ZONE_INFO_MAP[q.zoneId];

    const wrap = document.createElement('div');
    wrap.className = 'quiz-active';

    // Top status bar
    const topBar = document.createElement('div');
    topBar.className = 'quiz-active-top';

    const leftMeta = document.createElement('div');
    leftMeta.className = 'quiz-progress-meta';
    const titleSpan = document.createElement('strong');
    titleSpan.textContent = this.sessionTitle;
    const stepSpan = document.createElement('span');
    stepSpan.textContent = `Câu ${this.currentIndex + 1} / ${total}`;
    leftMeta.appendChild(titleSpan);
    leftMeta.appendChild(stepSpan);

    const rightMeta = document.createElement('div');
    rightMeta.className = 'quiz-score-live';
    rightMeta.innerHTML = `<span class="stat-good">✓ Đúng: ${correctSoFar}</span><span class="stat-bad">✕ Sai: ${wrongSoFar}</span>`;

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn-secondary btn-sm';
    backBtn.textContent = '← Đổi chuyên đề';
    backBtn.addEventListener('click', () => {
      this.view = 'lobby';
      this._render();
    });
    rightMeta.appendChild(backBtn);

    topBar.appendChild(leftMeta);
    topBar.appendChild(rightMeta);
    wrap.appendChild(topBar);

    // Progress Bar
    const track = document.createElement('div');
    track.className = 'quiz-progress-track';
    const fill = document.createElement('div');
    fill.className = 'quiz-progress-fill';
    const pct = ((this.currentIndex + (this.hasAnsweredCurrent ? 1 : 0)) / total) * 100;
    fill.style.width = `${pct}%`;
    track.appendChild(fill);
    wrap.appendChild(track);

    // Question Tag Pills (Era, Topic, Difficulty, Type)
    const tags = document.createElement('div');
    tags.className = 'quiz-question-tags';

    const eraTag = document.createElement('span');
    eraTag.className = 'quiz-tag quiz-tag-era';
    eraTag.textContent = zInfo ? `${zInfo.roman} · ${zInfo.period}` : q.zoneId;

    const topicTag = document.createElement('span');
    topicTag.className = 'quiz-tag';
    topicTag.textContent = TOPIC_MAP[q.topic] || q.topic;

    const diffTag = document.createElement('span');
    diffTag.className = `quiz-tag quiz-tag-diff-${q.difficulty}`;
    diffTag.textContent = `Độ khó: ${DIFF_MAP[q.difficulty] || q.difficulty}`;

    const typeTag = document.createElement('span');
    typeTag.className = `quiz-tag ${q.type === 'multiple' ? 'quiz-tag-multi' : 'quiz-tag-single'}`;
    typeTag.textContent =
      q.type === 'multiple'
        ? 'Chọn nhiều đáp án đúng'
        : 'Chọn 1 đáp án đúng';

    tags.appendChild(eraTag);
    tags.appendChild(topicTag);
    tags.appendChild(diffTag);
    tags.appendChild(typeTag);
    wrap.appendChild(tags);

    // Question Prompt
    const qPrompt = document.createElement('h3');
    qPrompt.className = 'quiz-question-text';
    qPrompt.textContent = q.question;
    wrap.appendChild(qPrompt);

    // Options List (4 choices)
    const optionsWrap = document.createElement('div');
    optionsWrap.className = 'quiz-options';

    const correctSet = new Set(q.correctIndices);

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.dataset.optionIndex = String(idx);

      const isSelected = this.selectedOptions.has(idx);
      const isCorrect = correctSet.has(idx);

      if (this.hasAnsweredCurrent) {
        btn.disabled = true;
        if (isCorrect && isSelected) {
          btn.classList.add('is-correct', 'is-selected');
        } else if (isCorrect && !isSelected) {
          btn.classList.add('is-missed-correct');
        } else if (!isCorrect && isSelected) {
          btn.classList.add('is-wrong', 'is-selected');
        }
      } else if (isSelected) {
        btn.classList.add('is-selected');
      }

      const marker = document.createElement('span');
      marker.className = `quiz-option-letter ${q.type === 'multiple' ? 'is-checkbox' : ''}`;
      if (this.hasAnsweredCurrent) {
        if (isCorrect) marker.textContent = '✓';
        else if (isSelected) marker.textContent = '✕';
        else marker.textContent = LETTERS[idx];
      } else if (q.type === 'multiple') {
        marker.textContent = isSelected ? '✓' : LETTERS[idx];
      } else {
        marker.textContent = LETTERS[idx];
      }

      const label = document.createElement('span');
      label.className = 'quiz-option-label';
      label.textContent = optText;

      btn.appendChild(marker);
      btn.appendChild(label);

      if (!this.hasAnsweredCurrent) {
        btn.addEventListener('click', () => {
          if (q.type === 'single') {
            this.selectedOptions.clear();
            this.selectedOptions.add(idx);
          } else {
            if (this.selectedOptions.has(idx)) {
              this.selectedOptions.delete(idx);
            } else {
              this.selectedOptions.add(idx);
            }
          }
          this._render();
        });
      }

      optionsWrap.appendChild(btn);
    });

    wrap.appendChild(optionsWrap);

    // Action Bar OR Feedback Box
    if (!this.hasAnsweredCurrent) {
      const actionBar = document.createElement('div');
      actionBar.className = 'quiz-action-bar';

      const hint = document.createElement('span');
      hint.className = 'quiz-select-hint';
      hint.textContent =
        q.type === 'multiple'
          ? `Đã chọn ${this.selectedOptions.size} phương án (chọn tất cả phương án đúng rồi bấm Kiểm tra)`
          : this.selectedOptions.size > 0
            ? `Đã chọn phương án ${LETTERS[[...this.selectedOptions][0]]}`
            : 'Hãy chọn phương án trả lời trước khi kiểm tra';

      const submitBtn = document.createElement('button');
      submitBtn.type = 'button';
      submitBtn.id = 'quiz-submit-answer-btn';
      submitBtn.className = 'btn-primary';
      submitBtn.textContent = 'Kiểm tra đáp án';
      submitBtn.disabled = this.selectedOptions.size === 0;
      submitBtn.addEventListener('click', () => this._submitCurrentAnswer());

      actionBar.appendChild(hint);
      actionBar.appendChild(submitBtn);
      wrap.appendChild(actionBar);
    } else {
      const lastRecord = this.answersHistory[this.answersHistory.length - 1];
      const feedback = document.createElement('div');
      feedback.className = `quiz-feedback ${lastRecord.isCorrect ? 'is-correct' : 'is-wrong'}`;

      const fbHead = document.createElement('div');
      fbHead.className = 'quiz-feedback-head';
      const correctLetters = q.correctIndices.map((i) => LETTERS[i]).join(', ');
      fbHead.textContent = lastRecord.isCorrect
        ? `✓ Chính xác! Đáp án đúng: ${correctLetters}`
        : `✕ Chưa chính xác · Đáp án đúng là: ${correctLetters}`;
      feedback.appendChild(fbHead);

      const fbExp = document.createElement('p');
      fbExp.className = 'quiz-feedback-exp';
      fbExp.textContent = q.explanation;
      feedback.appendChild(fbExp);

      const fbSourceRow = document.createElement('div');
      fbSourceRow.className = 'quiz-feedback-source';

      const srcText = document.createElement('span');
      srcText.innerHTML = `<strong>Nguồn tư liệu:</strong> `;
      const srcVal = document.createTextNode(q.source);
      srcText.appendChild(srcVal);
      fbSourceRow.appendChild(srcText);

      const linkedExhibit = q.exhibitId ? EXHIBIT_MAP[q.exhibitId] : null;
      if (linkedExhibit && this.callbacks.onInspectExhibit) {
        const viewBtn = document.createElement('button');
        viewBtn.type = 'button';
        viewBtn.className = 'btn-secondary btn-sm';
        viewBtn.textContent = 'Xem tư liệu trong bảo tàng ↗';
        viewBtn.addEventListener('click', () => {
          this.close();
          this.callbacks.onInspectExhibit(linkedExhibit.id);
        });
        fbSourceRow.appendChild(viewBtn);
      }

      feedback.appendChild(fbSourceRow);
      wrap.appendChild(feedback);

      const nextBar = document.createElement('div');
      nextBar.className = 'quiz-action-bar';
      const spacer = document.createElement('span');
      spacer.className = 'quiz-select-hint';
      spacer.textContent =
        this.currentIndex + 1 < total
          ? `Còn ${total - this.currentIndex - 1} câu hỏi tiếp theo`
          : 'Bạn đã hoàn thành câu hỏi cuối cùng';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.id = 'quiz-next-btn';
      nextBtn.className = 'btn-primary';
      nextBtn.textContent =
        this.currentIndex + 1 < total ? 'Câu tiếp theo →' : 'Xem kết quả tổng kết →';
      nextBtn.addEventListener('click', () => {
        if (this.currentIndex + 1 < total) {
          this.currentIndex++;
          this.selectedOptions = new Set();
          this.hasAnsweredCurrent = false;
          this._render();
        } else {
          this._finalizeSession();
        }
      });

      nextBar.appendChild(spacer);
      nextBar.appendChild(nextBtn);
      wrap.appendChild(nextBar);
    }

    this.bodyEl.appendChild(wrap);
  }

  _submitCurrentAnswer() {
    if (this.hasAnsweredCurrent || this.selectedOptions.size === 0) return;
    const q = this.sessionQuestions[this.currentIndex];
    const chosen = [...this.selectedOptions].sort((a, b) => a - b);
    const expected = [...q.correctIndices].sort((a, b) => a - b);

    const isCorrect =
      chosen.length === expected.length &&
      chosen.every((val, idx) => val === expected[idx]);

    this.hasAnsweredCurrent = true;
    this.answersHistory.push({ question: q, chosen, isCorrect });
    this._render();
  }

  _finalizeSession() {
    const total = this.answersHistory.length;
    const correct = this.answersHistory.filter((a) => a.isCorrect).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const score10 = total > 0 ? Math.round((correct / total) * 100) / 10 : 0;

    this.stats.completedSessions = (this.stats.completedSessions || 0) + 1;
    if (this.selectedMode === 'comprehensive') {
      if (this.stats.bestComprehensive === null || score10 > this.stats.bestComprehensive) {
        this.stats.bestComprehensive = score10;
      }
    } else if (this.selectedZone !== 'all') {
      const prev = this.stats.bestByZone?.[this.selectedZone] ?? -1;
      if (pct > prev) {
        if (!this.stats.bestByZone) this.stats.bestByZone = {};
        this.stats.bestByZone[this.selectedZone] = pct;
      }
    }
    this._saveStats();

    this.view = 'result';
    this._render();
  }

  // =========================================================================
  // VIEW 3: RESULTS SUMMARY & MISTAKE REVIEW
  // =========================================================================
  _renderResult() {
    const total = this.answersHistory.length;
    const correct = this.answersHistory.filter((a) => a.isCorrect).length;
    const wrong = total - correct;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const score10 = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';

    let rank = 'Cần ôn tập thêm';
    let rankDesc = 'Hãy tham quan lại các khu trưng bày và xem phần giải thích bên dưới để củng cố kiến thức.';
    if (pct >= 90) {
      rank = 'Xuất sắc';
      rankDesc = 'Bạn nắm rất vững các mốc son, văn kiện và hiện vật lịch sử Việt Nam từ 1945 đến nay!';
    } else if (pct >= 75) {
      rank = 'Giỏi';
      rankDesc = 'Kiến thức lịch sử rất chắc chắn — hãy rà soát vài chi tiết nhỏ để đạt điểm tuyệt đối.';
    } else if (pct >= 50) {
      rank = 'Khá';
      rankDesc = 'Bạn đã nắm được các sự kiện cốt lõi, nên ôn kỹ thêm các câu chọn nhiều đáp án và mốc niên đại.';
    }

    const wrap = document.createElement('div');
    wrap.className = 'quiz-result';

    // Score Hero
    const hero = document.createElement('div');
    hero.className = 'quiz-result-hero';

    const scoreBadge = document.createElement('div');
    scoreBadge.className = 'quiz-score-circle';
    scoreBadge.innerHTML = `<strong>${score10}</strong><span>/ 10 điểm</span>`;

    const heroInfo = document.createElement('div');
    heroInfo.className = 'quiz-result-info';
    const sub = document.createElement('span');
    sub.className = 'eyebrow';
    sub.textContent = this.sessionTitle;
    const h3 = document.createElement('h3');
    h3.textContent = `Xếp loại: ${rank} (${pct}%)`;
    const p = document.createElement('p');
    p.textContent = rankDesc;

    const statsStrip = document.createElement('div');
    statsStrip.className = 'quiz-result-stats';
    statsStrip.innerHTML = `
      <div class="res-stat"><strong class="stat-good">${correct}</strong><span>Câu đúng</span></div>
      <div class="res-stat"><strong class="stat-bad">${wrong}</strong><span>Câu sai</span></div>
      <div class="res-stat"><strong>${total}</strong><span>Tổng số câu</span></div>
    `;

    heroInfo.appendChild(sub);
    heroInfo.appendChild(h3);
    heroInfo.appendChild(p);
    heroInfo.appendChild(statsStrip);

    hero.appendChild(scoreBadge);
    hero.appendChild(heroInfo);
    wrap.appendChild(hero);

    // Per-zone accuracy breakdown
    const zoneBuckets = {};
    for (const item of this.answersHistory) {
      const zid = item.question.zoneId;
      if (!zoneBuckets[zid]) zoneBuckets[zid] = { total: 0, correct: 0 };
      zoneBuckets[zid].total++;
      if (item.isCorrect) zoneBuckets[zid].correct++;
    }
    const zoneKeys = Object.keys(zoneBuckets);
    if (zoneKeys.length > 1) {
      const breakdown = document.createElement('div');
      breakdown.className = 'quiz-breakdown';
      const bTitle = document.createElement('h4');
      bTitle.textContent = 'Phân tích kết quả theo 5 giai đoạn lịch sử';
      breakdown.appendChild(bTitle);

      const bGrid = document.createElement('div');
      bGrid.className = 'quiz-breakdown-grid';
      for (const z of QUIZ_ZONES) {
        const b = zoneBuckets[z.id];
        if (!b) continue;
        const zPct = Math.round((b.correct / b.total) * 100);
        const row = document.createElement('div');
        row.className = 'quiz-breakdown-item';
        row.innerHTML = `
          <div class="qb-top"><strong>${z.roman} (${z.period})</strong><span>${b.correct}/${b.total} (${zPct}%)</span></div>
          <div class="qb-bar"><div class="qb-fill" style="width:${zPct}%"></div></div>
        `;
        bGrid.appendChild(row);
      }
      breakdown.appendChild(bGrid);
      wrap.appendChild(breakdown);
    }

    // Action Buttons
    const actions = document.createElement('div');
    actions.className = 'quiz-result-actions';

    if (wrong > 0) {
      const retryWrongBtn = document.createElement('button');
      retryWrongBtn.type = 'button';
      retryWrongBtn.className = 'btn-primary';
      retryWrongBtn.textContent = `Ôn lại ${wrong} câu làm sai`;
      retryWrongBtn.addEventListener('click', () => {
        const wrongQs = this.answersHistory.filter((a) => !a.isCorrect).map((a) => a.question);
        this._startSession(shuffle(wrongQs), `Ôn tập lại ${wrongQs.length} câu chưa đúng`);
      });
      actions.appendChild(retryWrongBtn);
    }

    const retryAllBtn = document.createElement('button');
    retryAllBtn.type = 'button';
    retryAllBtn.className = wrong > 0 ? 'btn-secondary' : 'btn-primary';
    retryAllBtn.textContent = 'Làm lại đề này';
    retryAllBtn.addEventListener('click', () => {
      this._startSession(shuffle(this.sessionQuestions), this.sessionTitle);
    });
    actions.appendChild(retryAllBtn);

    const lobbyBtn = document.createElement('button');
    lobbyBtn.type = 'button';
    lobbyBtn.className = 'btn-secondary';
    lobbyBtn.textContent = 'Chọn chuyên đề khác';
    lobbyBtn.addEventListener('click', () => {
      this.view = 'lobby';
      this._render();
    });
    actions.appendChild(lobbyBtn);

    wrap.appendChild(actions);

    // Review List
    const reviewHead = document.createElement('div');
    reviewHead.className = 'quiz-review-head';
    const rTitle = document.createElement('h4');
    rTitle.textContent = 'Chi tiết bài làm & Nguồn tư liệu';
    reviewHead.appendChild(rTitle);

    const rFilters = document.createElement('div');
    rFilters.className = 'quiz-review-filters';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `quiz-chip ${this.reviewFilter === 'all' ? 'active' : ''}`;
    allBtn.textContent = `Tất cả (${total})`;
    allBtn.addEventListener('click', () => {
      this.reviewFilter = 'all';
      this._render();
    });

    const wrongBtn = document.createElement('button');
    wrongBtn.type = 'button';
    wrongBtn.className = `quiz-chip ${this.reviewFilter === 'wrong' ? 'active' : ''}`;
    wrongBtn.textContent = `Câu sai (${wrong})`;
    wrongBtn.addEventListener('click', () => {
      this.reviewFilter = 'wrong';
      this._render();
    });

    rFilters.appendChild(allBtn);
    rFilters.appendChild(wrongBtn);
    reviewHead.appendChild(rFilters);
    wrap.appendChild(reviewHead);

    const list = document.createElement('div');
    list.className = 'quiz-review-list';

    const shown =
      this.reviewFilter === 'wrong'
        ? this.answersHistory.filter((a) => !a.isCorrect)
        : this.answersHistory;

    if (shown.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'quiz-review-empty';
      empty.textContent = 'Tuyệt vời! Bạn không có câu trả lời sai nào trong bài làm này.';
      list.appendChild(empty);
    } else {
      shown.forEach((rec, idx) => {
        const q = rec.question;
        const card = document.createElement('article');
        card.className = `quiz-review-card ${rec.isCorrect ? 'is-correct' : 'is-wrong'}`;

        const qh = document.createElement('div');
        qh.className = 'qr-head';
        const status = document.createElement('span');
        status.className = `qr-status ${rec.isCorrect ? 'stat-good' : 'stat-bad'}`;
        status.textContent = rec.isCorrect ? '✓ Đúng' : '✕ Sai';

        const qTitle = document.createElement('strong');
        qTitle.textContent = `Câu ${idx + 1}: ${q.question}`;

        qh.appendChild(status);
        qh.appendChild(qTitle);
        card.appendChild(qh);

        const chosenLabels = rec.chosen.map((i) => `${LETTERS[i]}. ${q.options[i]}`).join(' | ');
        const correctLabels = q.correctIndices.map((i) => `${LETTERS[i]}. ${q.options[i]}`).join(' | ');

        const ansDiv = document.createElement('div');
        ansDiv.className = 'qr-answers';
        const pYour = document.createElement('p');
        pYour.innerHTML = `<strong>Bạn chọn:</strong> `;
        pYour.appendChild(document.createTextNode(chosenLabels));
        ansDiv.appendChild(pYour);

        if (!rec.isCorrect) {
          const pRight = document.createElement('p');
          pRight.className = 'stat-good';
          pRight.innerHTML = `<strong>Đáp án đúng:</strong> `;
          pRight.appendChild(document.createTextNode(correctLabels));
          ansDiv.appendChild(pRight);
        }
        card.appendChild(ansDiv);

        const exp = document.createElement('p');
        exp.className = 'qr-exp';
        exp.textContent = q.explanation;
        card.appendChild(exp);

        const src = document.createElement('div');
        src.className = 'qr-source';
        const srcSpan = document.createElement('span');
        srcSpan.textContent = `Nguồn: ${q.source}`;
        src.appendChild(srcSpan);

        if (q.exhibitId && EXHIBIT_MAP[q.exhibitId] && this.callbacks.onInspectExhibit) {
          const linkBtn = document.createElement('button');
          linkBtn.type = 'button';
          linkBtn.className = 'btn-secondary btn-sm';
          linkBtn.textContent = 'Mở tư liệu ↗';
          linkBtn.addEventListener('click', () => {
            this.close();
            this.callbacks.onInspectExhibit(q.exhibitId);
          });
          src.appendChild(linkBtn);
        }
        card.appendChild(src);

        list.appendChild(card);
      });
    }

    wrap.appendChild(list);
    this.bodyEl.appendChild(wrap);
  }
}
