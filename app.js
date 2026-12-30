/**
 * 放課後スクール脱出大作戦！〜3つの鍵とチャレンジテスト〜
 * メインゲームロジック・入力判定・コンボ・復習モード・演出・localStorage保存
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'after_school_escape_v3';
  const BASE_POINTS = 100;
  const COMBO_STEP_BONUS = 20;

  const STAGES = window.GAME_DATA.stages;
  const STAGE_MAP = {};
  const QUESTION_MAP = {};

  STAGES.forEach((stage) => {
    STAGE_MAP[stage.id] = stage;
    stage.questions.forEach((q) => {
      QUESTION_MAP[q.id] = q;
    });
  });

  /* ==================== 入力正規化＆正誤判定ロジック ==================== */
  /**
   * 表記ゆれを吸収する正規化関数
   * - 前後の空白（半角・全角）を削除
   * - 全角英数字・全角記号を半角に変換
   * - 全角マイナス・ダッシュ類（ー、－、−、‐、―、–、—）を半角ハイフン(-)に変換
   * - 数式(expr)や数値(number)は内部スペース除去・全角かっこ対応
   * - 英文(english_sentence)は連続スペース・カンマ/ピリオド整形
   * - 英字を小文字に統一
   */
  function normalizeAnswer(raw, inputKind) {
    if (raw === null || raw === undefined) return '';
    let str = String(raw);
    // 前後の空白（全角スペース含む）を削除
    str = str.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '');
    // 全角英数字（Ａ-Ｚ, ａ-ｚ, ０-９）を半角に変換
    str = str.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    );
    // 全角記号を半角に変換
    str = str
      .replace(/＋/g, '+')
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/，/g, ',')
      .replace(/．/g, '.')
      .replace(/[’‘]/g, "'")
      .replace(/[＊×・]/g, '*')
      .replace(/／/g, '/')
      .replace(/＾/g, '^')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/[≦≤]/g, '<=')
      .replace(/[≧≥]/g, '>=')
      .replace(/＜/g, '<')
      .replace(/＞/g, '>')
      .replace(/＝/g, '=');
    // 全角マイナス・長音・ダッシュ類を半角マイナスに統一
    str = str.replace(/[ー－−―‐–—]/g, '-');
    // 数値・数式問題なら内部スペース除去＆先頭+除去（例: "- 4" -> "-4", "x + 2" -> "x+2"）
    if (inputKind === 'number' || inputKind === 'expr') {
      str = str.replace(/[\s\u3000]+/g, '');
      if (str.startsWith('+')) {
        str = str.slice(1);
      }
    } else if (inputKind === 'english_sentence') {
      // 全角スペースや連続スペースを単一半角スペースにし、カンマ周りの空白を統一
      str = str.replace(/[\s\u3000]+/g, ' ');
      str = str.replace(/\s*,\s*/g, ', ');
      str = str.replace(/\s+\./g, '.');
    }
    // 英字の大文字・小文字を区別しない
    str = str.toLowerCase();
    return str;
  }

  function checkInputAnswer(userInput, question) {
    const normalizedUser = normalizeAnswer(userInput, question.inputKind);
    if (!normalizedUser) return false;
    const candidates = Array.isArray(question.acceptableAnswers) && question.acceptableAnswers.length > 0
      ? question.acceptableAnswers
      : [question.answer];
    return candidates.some((ans) => normalizedUser === normalizeAnswer(ans, question.inputKind));
  }

  function checkDescriptiveAnswer(userText, selectedChoiceIdx, question) {
    const trimmed = String(userText || '').replace(/^[\s\u3000]+|[\s\u3000]+$/g, '');
    if (Array.isArray(question.choices) && question.choices.length > 0) {
      if (selectedChoiceIdx !== question.correctIndex) {
        return { ok: false, reason: '選択した答えがちがうよ！解説を確認しよう。' };
      }
    }
    if (question.charLimit && trimmed.replace(/[\r\n]/g, '').length > question.charLimit) {
      return {
        ok: false,
        reason: `文字数オーバー（${trimmed.replace(/[\r\n]/g, '').length}字 / ${question.charLimit}字以内）！短くまとめてみよう。`
      };
    }
    const normalizedText = normalizeAnswer(trimmed, 'expr');
    const groups = question.keywordGroups || [];
    if (groups.length === 0) {
      return { ok: trimmed.length > 0, reason: '' };
    }
    const checkGroup = (group) =>
      group.some((kw) => normalizedText.includes(normalizeAnswer(kw, 'expr')));
    const matched =
      question.keywordMode === 'any'
        ? groups.some(checkGroup)
        : groups.every(checkGroup);
    return {
      ok: matched,
      reason: matched ? '' : '大切なキーワード（式や数値など）が不足しているよ！模範解答を参考にしよう。'
    };
  }

  // テスト検証用に公開
  window.normalizeAnswer = normalizeAnswer;
  window.checkInputAnswer = checkInputAnswer;
  window.checkDescriptiveAnswer = checkDescriptiveAnswer;

  /* ==================== 効果音エンジン (Web Audio API) ==================== */
  const SoundFX = {
    ctx: null,
    enabled: true,

    ensureContext() {
      if (!this.enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    tone(freq, startOffset, duration, type = 'triangle', volume = 0.14) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },

    click() {
      this.tone(540, 0, 0.07, 'sine', 0.08);
    },

    correct(combo = 1) {
      const boost = Math.min(combo - 1, 6) * 35;
      this.tone(660 + boost, 0, 0.11, 'triangle', 0.15);
      this.tone(880 + boost, 0.09, 0.22, 'triangle', 0.16);
    },

    wrong() {
      this.tone(240, 0, 0.14, 'sawtooth', 0.08);
      this.tone(190, 0.12, 0.22, 'sawtooth', 0.08);
    },

    keyGet() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, i * 0.09, 0.26, 'triangle', 0.15);
      });
    },

    fanfare() {
      const seq = [
        [523.25, 0, 0.14],
        [659.25, 0.12, 0.14],
        [783.99, 0.24, 0.14],
        [1046.5, 0.38, 0.42],
        [783.99, 0.52, 0.16],
        [1046.5, 0.66, 0.5]
      ];
      seq.forEach(([f, t, d]) => this.tone(f, t, d, 'triangle', 0.16));
    }
  };

  /* ==================== 紙吹雪パーティクル演出 ==================== */
  const Confetti = {
    canvas: document.getElementById('confetti-canvas'),
    ctx: null,
    particles: [],
    rafId: null,
    colors: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#ff7b1c', '#ff5d8f', '#20c997'],

    init() {
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    burst(count = 90) {
      if (!this.ctx) this.init();
      if (!this.ctx) return;
      this.resize();
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: -20 - Math.random() * 140,
          w: 7 + Math.random() * 7,
          h: 10 + Math.random() * 8,
          vx: (Math.random() - 0.5) * 4.5,
          vy: 2.5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          life: 160 + Math.random() * 80
        });
      }
      if (!this.rafId) {
        this.animate();
      }
    },

    animate() {
      if (!this.ctx) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.particles = this.particles.filter((p) => p.life > 0 && p.y < this.canvas.height + 40);
      this.particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.055;
        p.rot += p.vRot;
        p.life -= 1;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rot);
        this.ctx.globalAlpha = Math.min(1, p.life / 45);
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        this.ctx.restore();
      });

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(() => this.animate());
      } else {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.rafId = null;
      }
    }
  };

  /* ==================== 永続データ＆プレイ状態 ==================== */
  function createDefaultSave() {
    return {
      highScore: 0,
      currentScore: 0,
      combo: 0,
      maxCombo: 0,
      questionMode: 'all', // '5' | '10' | 'all'
      stageResults: {
        math: { cleared: false, score: 0, correctCount: 0, totalCount: STAGE_MAP.math.questions.length, wrongIds: [] },
        english: { cleared: false, score: 0, correctCount: 0, totalCount: STAGE_MAP.english.questions.length, wrongIds: [] },
        japanese: { cleared: false, score: 0, correctCount: 0, totalCount: STAGE_MAP.japanese.questions.length, wrongIds: [] }
      },
      allWrongIds: [],
      revengeCleared: false,
      soundEnabled: true
    };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultSave();
      const parsed = JSON.parse(raw);
      const base = createDefaultSave();
      const merged = {
        ...base,
        ...parsed,
        stageResults: {
          math: { ...base.stageResults.math, ...(parsed.stageResults && parsed.stageResults.math) },
          english: { ...base.stageResults.english, ...(parsed.stageResults && parsed.stageResults.english) },
          japanese: { ...base.stageResults.japanese, ...(parsed.stageResults && parsed.stageResults.japanese) }
        },
        allWrongIds: Array.isArray(parsed.allWrongIds)
          ? parsed.allWrongIds.filter((id) => Boolean(QUESTION_MAP[id]))
          : []
      };
      return merged;
    } catch (e) {
      return createDefaultSave();
    }
  }

  let saveData = loadSave();

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch (e) {
      // localStorageが使えない環境でもゲーム自体は続行可能
    }
  }

  // アクティブなセッション状態（通常ステージまたはリベンジ復習）
  let session = {
    mode: 'stage', // 'stage' | 'review'
    stageId: null,
    reviewScope: 'all', // 'all' | 'stage'
    queue: [], // 出題する問題オブジェクト配列
    index: 0,
    totalInitial: 0,
    clearedInReview: 0,
    reviewAttempts: 0,
    stageScore: 0,
    stageCorrect: 0,
    stageWrongIds: [],
    comboAtStart: 0,
    answered: false,
    lastResultStageId: null,
    isNewRecord: false
  };

  /* ==================== DOM参照 ==================== */
  const screens = {
    map: document.getElementById('screen-map'),
    play: document.getElementById('screen-play'),
    stageClear: document.getElementById('screen-stage-clear'),
    result: document.getElementById('screen-result'),
    reviewComplete: document.getElementById('screen-review-complete')
  };

  const els = {
    // マップ画面
    soundToggle: document.getElementById('btn-sound-toggle'),
    soundIcon: document.getElementById('sound-icon'),
    soundLabel: document.getElementById('sound-label'),
    btnResetOpen: document.getElementById('btn-reset-open'),
    mapKeySlots: document.getElementById('map-key-slots'),
    mapKeyCount: document.getElementById('map-key-count'),
    mapCurrentScore: document.getElementById('map-current-score'),
    mapHighScore: document.getElementById('map-high-score'),
    mapVolumeSubtitle: document.getElementById('map-volume-subtitle'),
    modeButtons: document.getElementById('mode-buttons'),
    stageCardsContainer: document.getElementById('stage-cards-container'),
    mapReviewBanner: document.getElementById('map-review-banner'),
    mapWrongCount: document.getElementById('map-wrong-count'),
    btnMapReview: document.getElementById('btn-map-review'),
    gateCard: document.getElementById('school-gate-card'),
    gateLockBadge: document.getElementById('gate-lock-badge'),
    gateTitle: document.getElementById('gate-title'),
    gateDesc: document.getElementById('gate-desc'),
    btnOpenGate: document.getElementById('btn-open-gate'),

    // プレイ画面
    btnBackToMap: document.getElementById('btn-back-to-map'),
    playRoomIcon: document.getElementById('play-room-icon'),
    playRoomName: document.getElementById('play-room-name'),
    playScore: document.getElementById('play-score'),
    playProgressBar: document.getElementById('play-progress-bar'),
    playProgressFill: document.getElementById('play-progress-fill'),
    playProgressText: document.getElementById('play-progress-text'),
    comboBadge: document.getElementById('combo-badge'),
    comboCount: document.getElementById('combo-count'),
    questionCard: document.getElementById('question-card'),
    qNumberBadge: document.getElementById('q-number-badge'),
    qPredBadge: document.getElementById('q-pred-badge'),
    qCategoryBadge: document.getElementById('q-category-badge'),
    qTypeBadge: document.getElementById('q-type-badge'),
    questionBody: document.getElementById('question-body'),
    choiceArea: document.getElementById('choice-area'),
    inputArea: document.getElementById('input-area'),
    inputHint: document.getElementById('input-hint'),
    inputPrefix: document.getElementById('input-prefix'),
    answerInput: document.getElementById('answer-input'),
    btnSubmitAnswer: document.getElementById('btn-submit-answer'),
    descriptiveArea: document.getElementById('descriptive-area'),
    descChoiceArea: document.getElementById('desc-choice-area'),
    descHint: document.getElementById('desc-hint'),
    descInput: document.getElementById('desc-input'),
    descCharCounter: document.getElementById('desc-char-counter'),
    btnSubmitDesc: document.getElementById('btn-submit-desc'),
    feedbackCard: document.getElementById('feedback-card'),
    feedbackMark: document.getElementById('feedback-mark'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackPoints: document.getElementById('feedback-points'),
    correctAnswerRow: document.getElementById('correct-answer-row'),
    correctAnswerText: document.getElementById('correct-answer-text'),
    sampleAnswerBox: document.getElementById('sample-answer-box'),
    sampleAnswerText: document.getElementById('sample-answer-text'),
    explanationText: document.getElementById('explanation-text'),
    btnNextQuestion: document.getElementById('btn-next-question'),

    // ステージクリア画面
    stageClearTitle: document.getElementById('stage-clear-title'),
    stageClearKeyEmblem: document.getElementById('stage-clear-key-emblem'),
    stageClearKeyCaption: document.getElementById('stage-clear-key-caption'),
    scAccuracy: document.getElementById('sc-accuracy'),
    scCorrectCount: document.getElementById('sc-correct-count'),
    scScore: document.getElementById('sc-score'),
    scKeysTotal: document.getElementById('sc-keys-total'),
    scKeysSub: document.getElementById('sc-keys-sub'),
    btnStageReview: document.getElementById('btn-stage-review'),
    scWrongNum: document.getElementById('sc-wrong-num'),
    btnGoFinalResult: document.getElementById('btn-go-final-result'),
    btnScNextStage: document.getElementById('btn-sc-next-stage'),
    btnScToMap: document.getElementById('btn-sc-to-map'),

    // 総合リザルト画面
    resultRankCircle: document.getElementById('result-rank-circle'),
    resultRankLetter: document.getElementById('result-rank-letter'),
    resultNewRecord: document.getElementById('result-new-record'),
    resultRankTitle: document.getElementById('result-rank-title'),
    resultRankComment: document.getElementById('result-rank-comment'),
    resTotalScore: document.getElementById('res-total-score'),
    resHighScore: document.getElementById('res-high-score'),
    resAccuracy: document.getElementById('res-accuracy'),
    resCorrectCount: document.getElementById('res-correct-count'),
    resMaxCombo: document.getElementById('res-max-combo'),
    resStageBreakdown: document.getElementById('res-stage-breakdown'),
    resultPerfectBox: document.getElementById('result-perfect-box'),
    resultRevengeBox: document.getElementById('result-revenge-box'),
    resWrongCount: document.getElementById('res-wrong-count'),
    resWrongBtnNum: document.getElementById('res-wrong-btn-num'),
    resRevengeClearedBadge: document.getElementById('res-revenge-cleared-badge'),
    btnStartRevenge: document.getElementById('btn-start-revenge'),
    btnResToMap: document.getElementById('btn-res-to-map'),
    btnResReplay: document.getElementById('btn-res-replay'),

    // 復習完了画面
    reviewCompleteDesc: document.getElementById('review-complete-desc'),
    revClearedCount: document.getElementById('rev-cleared-count'),
    revAttemptsCount: document.getElementById('rev-attempts-count'),
    btnRevToResult: document.getElementById('btn-rev-to-result'),
    btnRevToMap: document.getElementById('btn-rev-to-map'),

    // モーダル・トースト
    resetModal: document.getElementById('reset-modal'),
    btnResetCancel: document.getElementById('btn-reset-cancel'),
    btnResetConfirm: document.getElementById('btn-reset-confirm'),
    toast: document.getElementById('toast')
  };

  /* ==================== ヘルパー関数 ==================== */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2400);
  }

  function showScreen(screenKey, theme = 'math') {
    Object.values(screens).forEach((s) => s.classList.remove('active'));
    screens[screenKey].classList.add('active');
    document.body.setAttribute('data-theme', theme);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getClearedKeyCount() {
    return STAGES.filter((st) => saveData.stageResults[st.id].cleared).length;
  }

  function recalcCurrentTotalScore() {
    return STAGES.reduce((sum, st) => sum + (saveData.stageResults[st.id].score || 0), 0);
  }

  function updateSoundUI() {
    SoundFX.enabled = saveData.soundEnabled;
    els.soundIcon.textContent = saveData.soundEnabled ? '🔊' : '🔇';
    els.soundLabel.textContent = saveData.soundEnabled ? '音ON' : '音OFF';
  }

  function getPoolForStage(stage) {
    if (saveData.questionMode === 'predicted') {
      return stage.questions.filter((q) => Boolean(q.isPredicted));
    }
    return stage.questions;
  }

  function getPlannedCountForStage(stage) {
    const pool = getPoolForStage(stage);
    if (saveData.questionMode === '5') return Math.min(5, pool.length);
    if (saveData.questionMode === '10') return Math.min(10, pool.length);
    return pool.length;
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ==================== 1. タイトル＆ステージマップ描画 ==================== */
  function renderMapScreen() {
    updateSoundUI();
    const keyCount = getClearedKeyCount();
    saveData.currentScore = recalcCurrentTotalScore();

    els.mapKeyCount.textContent = String(keyCount);
    els.mapCurrentScore.textContent = saveData.currentScore.toLocaleString();
    els.mapHighScore.textContent = saveData.highScore.toLocaleString();

    // 出題モードボタンの状態＆サブタイトル更新
    if (els.modeButtons) {
      els.modeButtons.querySelectorAll('.mode-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-question-mode') === saveData.questionMode);
      });
    }
    if (els.mapVolumeSubtitle) {
      const totalBank = STAGES.reduce((sum, st) => sum + st.questions.length, 0);
      const predCount = STAGES.reduce(
        (sum, st) => sum + st.questions.filter((q) => q.isPredicted).length,
        0
      );
      if (saveData.questionMode === '5') {
        els.mapVolumeSubtitle.textContent = `サクッと各5問ランダム出題（計15問 ／ 収録全${totalBank}問）`;
      } else if (saveData.questionMode === '10') {
        els.mapVolumeSubtitle.textContent = `しっかり各10問ランダム出題（計30問 ／ 収録全${totalBank}問）`;
      } else if (saveData.questionMode === 'predicted') {
        els.mapVolumeSubtitle.textContent = `✨ 次回予想問題のみに挑戦！（全${predCount}問：数${STAGE_MAP.math.questions.filter((q) => q.isPredicted).length}・英${STAGE_MAP.english.questions.filter((q) => q.isPredicted).length}・国${STAGE_MAP.japanese.questions.filter((q) => q.isPredicted).length}）`;
      } else {
        els.mapVolumeSubtitle.textContent = `収録全${totalBank}問に挑戦！（数学${STAGE_MAP.math.questions.length}・英語${STAGE_MAP.english.questions.length}・国語${STAGE_MAP.japanese.questions.length}）`;
      }
    }

    // 鍵スロットの更新
    els.mapKeySlots.querySelectorAll('.key-slot').forEach((slot) => {
      const stageId = slot.getAttribute('data-stage');
      const cleared = saveData.stageResults[stageId].cleared;
      slot.textContent = cleared ? '🔑' : '🔒';
      slot.classList.toggle('unlocked', cleared);
    });

    // 3つの教室カードを生成
    els.stageCardsContainer.innerHTML = '';
    STAGES.forEach((stage) => {
      const res = saveData.stageResults[stage.id];
      const cleared = res.cleared;
      const plannedCount = getPlannedCountForStage(stage);
      const shownTotal = res.totalCount || plannedCount;
      const pct = shownTotal > 0 ? Math.round((res.correctCount / shownTotal) * 100) : 0;

      const card = document.createElement('article');
      card.className = `stage-card theme-${stage.theme}`;
      card.innerHTML = `
        <div class="stage-card-banner">
          <div class="stage-card-top">
            <span class="stage-num-tag">STAGE ${stage.order}</span>
            <span class="stage-key-pill ${cleared ? 'got' : ''}">
              ${cleared ? '🔑 鍵ゲット済' : '🔒 未獲得'}
            </span>
          </div>
          <div class="stage-title-row">
            <div class="stage-icon-bubble">${stage.icon}</div>
            <div>
              <h3>${stage.name}</h3>
              <p class="stage-room-plate">${stage.roomLabel} ・ ${plannedCount}問出題（全${stage.questions.length}問収録）</p>
            </div>
          </div>
        </div>
        <div class="stage-card-body">
          <p class="stage-desc">${stage.description}</p>
          <div class="stage-meta-row">
            <span>${cleared ? `正答率 ${pct}% (${res.correctCount}/${shownTotal}問)` : stage.subtitle}</span>
            <span>${cleared ? `${res.score} pt` : '未挑戦'}</span>
          </div>
          <button class="btn-3d stage-play-btn" type="button" data-start-stage="${stage.id}">
            ${cleared ? '🔁 もう一度挑戦する' : '🚪 この部屋に入る！'}
          </button>
        </div>
      `;
      els.stageCardsContainer.appendChild(card);
    });

    // 復習ショートカット表示制御
    if (saveData.allWrongIds.length > 0) {
      els.mapReviewBanner.classList.remove('hidden');
      els.mapWrongCount.textContent = String(saveData.allWrongIds.length);
    } else {
      els.mapReviewBanner.classList.add('hidden');
    }

    // 校門エリアの更新
    const allCleared = keyCount === STAGES.length;
    els.gateCard.classList.toggle('unlocked', allCleared);
    if (allCleared) {
      els.gateLockBadge.textContent = '🔓 開門OK！';
      els.gateTitle.textContent = '正門（脱出準備完了！）';
      els.gateDesc.textContent = '3つの鍵がすべてそろったよ！ボタンを押して脱出リザルトを見よう！';
      els.btnOpenGate.disabled = false;
      els.btnOpenGate.textContent = '🎉 校門を開けて脱出する！';
    } else {
      els.gateLockBadge.textContent = `あと ${STAGES.length - keyCount} 個の鍵`;
      els.gateTitle.textContent = '正門（脱出ゲート）';
      els.gateDesc.textContent = '3つの教室すべてで鍵を手に入れると、校門が開いて脱出できるぞ！';
      els.btnOpenGate.disabled = true;
      els.btnOpenGate.textContent = `🔒 鍵が ${keyCount} / 3 個…`;
    }

    showScreen('map', 'math');
  }

  /* ==================== 2. ステージ開始 / 復習開始 ==================== */
  function startStage(stageId) {
    const stage = STAGE_MAP[stageId];
    if (!stage) return;
    SoundFX.click();

    // クリア済みステージを再挑戦する場合はコンボの無限加算を防ぐためリセット
    if (saveData.stageResults[stageId].cleared) {
      saveData.combo = 0;
      persistSave();
    }

    // 既存ステージの再挑戦時は、今回のプレイ開始前のベーススコア（他ステージの合計）を元に表示
    const baseScoreOtherStages = STAGES.reduce((sum, st) => {
      if (st.id === stageId) return sum;
      return sum + (saveData.stageResults[st.id].score || 0);
    }, 0);

    const pool = getPoolForStage(stage);
    const plannedCount = getPlannedCountForStage(stage);
    const selectedQuestions =
      saveData.questionMode === 'all' || saveData.questionMode === 'predicted'
        ? pool.slice()
        : shuffleArray(pool).slice(0, plannedCount);

    session = {
      mode: 'stage',
      stageId: stage.id,
      reviewScope: null,
      queue: selectedQuestions,
      index: 0,
      totalInitial: selectedQuestions.length,
      clearedInReview: 0,
      reviewAttempts: 0,
      baseScoreOtherStages,
      stageScore: 0,
      stageCorrect: 0,
      stageWrongIds: [],
      answered: false,
      lastResultStageId: stage.id,
      isNewRecord: false
    };

    els.playRoomIcon.textContent = stage.icon;
    els.playRoomName.textContent = stage.name;
    showScreen('play', stage.theme);
    renderCurrentQuestion();
  }

  function startReviewMode(questionIds, scope = 'all') {
    const uniqueIds = Array.from(new Set(questionIds)).filter((id) => Boolean(QUESTION_MAP[id]));
    if (uniqueIds.length === 0) {
      showToast('復習する問題がありません！');
      return;
    }
    SoundFX.click();

    session = {
      mode: 'review',
      stageId: null,
      reviewScope: scope,
      queue: uniqueIds.map((id) => QUESTION_MAP[id]),
      index: 0,
      totalInitial: uniqueIds.length,
      clearedInReview: 0,
      reviewAttempts: 0,
      baseScoreOtherStages: saveData.currentScore,
      stageScore: 0,
      stageCorrect: 0,
      stageWrongIds: [],
      answered: false,
      lastResultStageId: session.lastResultStageId,
      isNewRecord: false
    };

    els.playRoomIcon.textContent = '🔥';
    els.playRoomName.textContent = scope === 'stage' ? 'リベンジ復習（この部屋）' : 'リベンジ復習モード';
    showScreen('play', 'revenge');
    renderCurrentQuestion();
  }

  /* ==================== プレイ画面の描画 ==================== */
  function updatePlayHeaderUI(animateCombo = false) {
    const displayScore =
      session.mode === 'stage'
        ? session.baseScoreOtherStages + session.stageScore
        : saveData.currentScore;
    els.playScore.textContent = displayScore.toLocaleString();

    if (session.mode === 'stage') {
      const currentNum = Math.min(session.index + 1, session.totalInitial);
      const pct = Math.round((currentNum / session.totalInitial) * 100);
      els.playProgressFill.style.width = `${pct}%`;
      els.playProgressBar.setAttribute('aria-valuemax', String(session.totalInitial));
      els.playProgressBar.setAttribute('aria-valuenow', String(currentNum));
      els.playProgressText.textContent = `${currentNum} / ${session.totalInitial} 問`;
    } else {
      const remaining = session.queue.length;
      const done = session.clearedInReview;
      const pct = Math.round((done / session.totalInitial) * 100);
      els.playProgressFill.style.width = `${Math.max(8, pct)}%`;
      els.playProgressBar.setAttribute('aria-valuemax', String(session.totalInitial));
      els.playProgressBar.setAttribute('aria-valuenow', String(done));
      els.playProgressText.textContent = `残り ${remaining} 問（${done}/${session.totalInitial}突破）`;
    }

    // 2コンボ以上で炎アニメーション付きバッジを表示
    if (session.mode === 'stage' && saveData.combo >= 2) {
      els.comboCount.textContent = String(saveData.combo);
      els.comboBadge.classList.remove('hidden');
      if (animateCombo) {
        els.comboBadge.classList.remove('pop');
        void els.comboBadge.offsetWidth;
        els.comboBadge.classList.add('pop');
      }
    } else {
      els.comboBadge.classList.add('hidden');
    }
  }

  function renderCurrentQuestion() {
    const q = session.mode === 'stage' ? session.queue[session.index] : session.queue[0];
    if (!q) return;

    session.answered = false;
    updatePlayHeaderUI(false);

    // カードの演出クラスをリセット
    els.questionCard.classList.remove('shake', 'correct-pulse');
    els.feedbackCard.classList.add('hidden');
    els.feedbackCard.classList.remove('wrong');

    // メタバッジ
    if (session.mode === 'stage') {
      els.qNumberBadge.textContent = `Q${session.index + 1}`;
    } else {
      els.qNumberBadge.textContent = `復習（${q.stageName}）`;
    }
    if (els.qPredBadge) {
      els.qPredBadge.classList.toggle('hidden', !q.isPredicted);
    }
    els.qCategoryBadge.textContent = q.category;
    if (q.type === 'choice') {
      els.qTypeBadge.textContent = `${q.choices.length}択問題`;
    } else if (q.type === 'descriptive') {
      els.qTypeBadge.textContent = q.charLimit ? `記述(${q.charLimit}字以内)` : '記述問題';
    } else {
      els.qTypeBadge.textContent = '入力問題';
    }

    // 問題文
    els.questionBody.innerHTML = q.promptHtml;
    session.selectedDescChoice = null;

    if (q.type === 'choice') {
      els.inputArea.classList.add('hidden');
      els.descriptiveArea.classList.add('hidden');
      els.choiceArea.classList.remove('hidden');

      // 長い選択肢は1列、短い選択肢は2列に自動調整
      const hasLongChoice = q.choices.some((c) => c.html.replace(/<[^>]+>/g, '').length > 16);
      els.choiceArea.classList.toggle('single-col', hasLongChoice);

      els.choiceArea.innerHTML = '';
      q.choices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.setAttribute('data-choice-idx', String(idx));
        btn.innerHTML = `
          <span class="choice-badge">${choice.label}</span>
          <span class="choice-text">${choice.html}</span>
        `;
        btn.addEventListener('click', () => handleChoiceAnswer(idx));
        els.choiceArea.appendChild(btn);
      });
    } else if (q.type === 'descriptive') {
      els.choiceArea.classList.add('hidden');
      els.inputArea.classList.add('hidden');
      els.descriptiveArea.classList.remove('hidden');

      // 選択＋記述の複合問題（ア・イ等）
      if (Array.isArray(q.choices) && q.choices.length > 0) {
        els.descChoiceArea.classList.remove('hidden');
        els.descChoiceArea.innerHTML = '';
        q.choices.forEach((choice, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-btn';
          btn.setAttribute('data-desc-choice-idx', String(idx));
          btn.innerHTML = `
            <span class="choice-badge">${choice.label}</span>
            <span class="choice-text">${choice.html}</span>
          `;
          btn.addEventListener('click', () => {
            if (session.answered) return;
            SoundFX.click();
            session.selectedDescChoice = idx;
            els.descChoiceArea.querySelectorAll('.choice-btn').forEach((b, i) => {
              b.classList.toggle('is-selected', i === idx);
            });
          });
          els.descChoiceArea.appendChild(btn);
        });
      } else {
        els.descChoiceArea.classList.add('hidden');
        els.descChoiceArea.innerHTML = '';
      }

      els.descHint.textContent = q.hint || '説明を入力して「決定！」を押そう';
      els.descInput.value = '';
      els.descInput.disabled = false;
      els.descInput.classList.remove('is-correct', 'is-wrong');
      els.descInput.placeholder = q.placeholder || 'ここに記述しよう...';
      els.btnSubmitDesc.disabled = false;

      if (q.charLimit) {
        els.descCharCounter.classList.remove('hidden', 'over');
        els.descCharCounter.textContent = `0 / ${q.charLimit} 文字`;
      } else {
        els.descCharCounter.classList.add('hidden');
      }
    } else {
      els.choiceArea.classList.add('hidden');
      els.descriptiveArea.classList.add('hidden');
      els.inputArea.classList.remove('hidden');

      els.inputHint.textContent = q.hint || '答えを入力して「決定！」を押そう';
      if (q.inputPrefix) {
        els.inputPrefix.textContent = q.inputPrefix;
        els.inputPrefix.classList.remove('hidden');
      } else {
        els.inputPrefix.classList.add('hidden');
      }

      els.answerInput.value = '';
      els.answerInput.disabled = false;
      els.answerInput.classList.remove('is-correct', 'is-wrong');
      els.answerInput.placeholder = q.placeholder || 'ここに入力...';
      // 数値・英語のスマホキーボード補助
      if (q.inputKind === 'english' || q.inputKind === 'english_sentence') {
        els.answerInput.setAttribute('inputmode', 'latin');
      } else {
        els.answerInput.setAttribute('inputmode', 'text');
      }
      els.btnSubmitAnswer.disabled = false;

      // 入力欄にフォーカス（モバイルで急なスクロール暴れを防ぐため preventScroll）
      setTimeout(() => {
        try {
          els.answerInput.focus({ preventScroll: true });
        } catch (e) {
          els.answerInput.focus();
        }
      }, 60);
    }
  }

  /* ==================== 解答処理（4択・入力） ==================== */
  function handleChoiceAnswer(selectedIdx) {
    if (session.answered) return;
    const q = session.mode === 'stage' ? session.queue[session.index] : session.queue[0];
    const isCorrect = selectedIdx === q.correctIndex;

    // ボタンの見た目を更新
    const buttons = els.choiceArea.querySelectorAll('.choice-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    finalizeAnswer(q, isCorrect);
  }

  function handleInputSubmit() {
    if (session.answered) return;
    const rawVal = els.answerInput.value;
    if (rawVal.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '') === '') {
      showToast('答えを入力してから「決定！」を押してね');
      els.answerInput.focus();
      return;
    }

    const q = session.mode === 'stage' ? session.queue[session.index] : session.queue[0];
    const isCorrect = checkInputAnswer(rawVal, q);

    els.answerInput.disabled = true;
    els.btnSubmitAnswer.disabled = true;
    els.answerInput.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    finalizeAnswer(q, isCorrect);
  }

  function handleDescriptiveSubmit() {
    if (session.answered) return;
    const q = session.mode === 'stage' ? session.queue[session.index] : session.queue[0];

    if (Array.isArray(q.choices) && q.choices.length > 0 && session.selectedDescChoice === null) {
      showToast('先に選択肢（ア・イ）から1つ選んでね');
      return;
    }

    const rawVal = els.descInput.value;
    if (rawVal.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '') === '') {
      showToast('記述欄に理由や答えを入力してから「決定！」を押してね');
      els.descInput.focus();
      return;
    }

    const result = checkDescriptiveAnswer(rawVal, session.selectedDescChoice, q);
    els.descInput.disabled = true;
    els.btnSubmitDesc.disabled = true;
    els.descInput.classList.add(result.ok ? 'is-correct' : 'is-wrong');

    if (Array.isArray(q.choices) && q.choices.length > 0) {
      els.descChoiceArea.querySelectorAll('.choice-btn').forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('is-selected');
        if (idx === q.correctIndex) {
          btn.classList.add('is-correct');
        } else if (idx === session.selectedDescChoice && idx !== q.correctIndex) {
          btn.classList.add('is-wrong');
        } else {
          btn.classList.add('is-dimmed');
        }
      });
    }

    finalizeAnswer(q, result.ok, result.reason);
  }

  function finalizeAnswer(question, isCorrect, customWrongNote = '') {
    session.answered = true;
    let gainedText = '';

    if (session.mode === 'stage') {
      if (isCorrect) {
        saveData.combo += 1;
        if (saveData.combo > saveData.maxCombo) {
          saveData.maxCombo = saveData.combo;
        }
        const comboBonus = saveData.combo >= 2 ? COMBO_STEP_BONUS * saveData.combo : 0;
        const gained = BASE_POINTS + comboBonus;
        session.stageScore += gained;
        session.stageCorrect += 1;

        gainedText =
          comboBonus > 0
            ? `+${gained} pt（基本 +${BASE_POINTS} ／ 🔥${saveData.combo}コンボ +${comboBonus}）`
            : `+${gained} pt`;

        SoundFX.correct(saveData.combo);
        els.questionCard.classList.add('correct-pulse');
      } else {
        saveData.combo = 0;
        session.stageWrongIds.push(question.id);
        if (!saveData.allWrongIds.includes(question.id)) {
          saveData.allWrongIds.push(question.id);
          saveData.revengeCleared = false;
        }
        gainedText = 'コンボリセット… 解説をチェックしよう！';
        SoundFX.wrong();
        els.questionCard.classList.add('shake');
      }
      persistSave();
      updatePlayHeaderUI(isCorrect && saveData.combo >= 2);
    } else {
      // リベンジ復習モード
      session.reviewAttempts += 1;
      const currentQ = session.queue.shift();
      if (isCorrect) {
        session.clearedInReview += 1;
        gainedText =
          session.queue.length === 0
            ? 'リベンジ成功！全問クリア目前！'
            : `リベンジ成功！（残り ${session.queue.length} 問）`;
        SoundFX.correct(2);
        els.questionCard.classList.add('correct-pulse');
      } else {
        // 間違えた問題はキューの最後に再追加して全問正解するまで出題
        session.queue.push(currentQ);
        gainedText = 'もう一度あとで出題するよ！解説を読んでリベンジしよう！';
        SoundFX.wrong();
        els.questionCard.classList.add('shake');
      }
      updatePlayHeaderUI(false);
    }

    // フィードバック＆解説カードを表示
    els.feedbackCard.classList.toggle('wrong', !isCorrect);
    els.feedbackMark.textContent = isCorrect ? '⭕' : '❌';
    els.feedbackTitle.textContent = isCorrect ? '正解！やったね！' : 'ざんねん…';
    els.feedbackPoints.textContent = !isCorrect && customWrongNote ? customWrongNote : gainedText;
    els.correctAnswerText.textContent = question.correctDisplay;
    if (question.sampleAnswer) {
      els.sampleAnswerBox.classList.remove('hidden');
      els.sampleAnswerText.textContent = question.sampleAnswer;
    } else {
      els.sampleAnswerBox.classList.add('hidden');
    }
    els.explanationText.innerHTML = question.explanationHtml;

    // 次へボタンのラベル
    const isLast =
      session.mode === 'stage'
        ? session.index >= session.queue.length - 1
        : session.queue.length === 0;
    els.btnNextQuestion.textContent = isLast
      ? session.mode === 'stage'
        ? 'ステージ結果を見る 🔑'
        : 'リベンジ結果を見る 🏅'
      : '次へ進む ▶';

    els.feedbackCard.classList.remove('hidden');

    // 解説カードが画面内に見えるように穏やかにスクロール
    setTimeout(() => {
      els.feedbackCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      els.btnNextQuestion.focus({ preventScroll: true });
    }, 80);
  }

  /* ==================== 次の問題へ / ステージ終了処理 ==================== */
  function goToNextStep() {
    if (!session.answered) return;
    SoundFX.click();

    if (session.mode === 'stage') {
      if (session.index < session.queue.length - 1) {
        session.index += 1;
        renderCurrentQuestion();
      } else {
        finishStage();
      }
    } else {
      if (session.queue.length > 0) {
        renderCurrentQuestion();
      } else {
        finishReviewMode();
      }
    }
  }

  function finishStage() {
    const stage = STAGE_MAP[session.stageId];
    const total = session.totalInitial;

    // ステージ成績を保存
    saveData.stageResults[stage.id] = {
      cleared: true,
      score: session.stageScore,
      correctCount: session.stageCorrect,
      totalCount: total,
      wrongIds: session.stageWrongIds.slice()
    };

    saveData.currentScore = recalcCurrentTotalScore();
    session.isNewRecord = false;
    if (saveData.currentScore > saveData.highScore) {
      saveData.highScore = saveData.currentScore;
      session.isNewRecord = true;
    }
    persistSave();

    // ステージクリア画面の描画
    const accuracy = Math.round((session.stageCorrect / total) * 100);
    const keyCount = getClearedKeyCount();
    const allCleared = keyCount === STAGES.length;

    els.stageClearTitle.textContent = `${stage.name} 突破！`;
    els.stageClearKeyCaption.textContent = `🔑「${stage.keyName}」を手に入れた！`;
    els.scAccuracy.textContent = `${accuracy}%`;
    els.scCorrectCount.textContent = `${session.stageCorrect} / ${total} 問正解`;
    els.scScore.textContent = `+${session.stageScore.toLocaleString()} pt`;
    els.scKeysTotal.textContent = `${keyCount} / ${STAGES.length}`;
    els.scKeysSub.textContent = allCleared
      ? 'すべての鍵がそろったぞ！'
      : `あと ${STAGES.length - keyCount} つで脱出！`;

    // 鍵アイコンアニメーション再発火
    els.stageClearKeyEmblem.style.animation = 'none';
    void els.stageClearKeyEmblem.offsetWidth;
    els.stageClearKeyEmblem.style.animation = '';

    // この部屋で間違えた問題がある場合のみ復習ボタンを表示
    if (session.stageWrongIds.length > 0) {
      els.scWrongNum.textContent = String(session.stageWrongIds.length);
      els.btnStageReview.classList.remove('hidden');
    } else {
      els.btnStageReview.classList.add('hidden');
    }

    // 全ステージクリアか、未クリアの部屋が残っているかでボタン切替
    if (allCleared) {
      els.btnGoFinalResult.classList.remove('hidden');
      els.btnScNextStage.classList.add('hidden');
    } else {
      els.btnGoFinalResult.classList.add('hidden');
      const nextStage = STAGES.find((st) => !saveData.stageResults[st.id].cleared);
      if (nextStage) {
        els.btnScNextStage.classList.remove('hidden');
        els.btnScNextStage.textContent = `次は「${nextStage.name}」へ ▶`;
        els.btnScNextStage.setAttribute('data-next-stage', nextStage.id);
      } else {
        els.btnScNextStage.classList.add('hidden');
      }
    }

    showScreen('stageClear', stage.theme);
    SoundFX.keyGet();
    Confetti.burst(55);
  }

  /* ==================== 4. 総合リザルト画面 ==================== */
  function calculateRank(totalCorrect, totalQuestions) {
    const rate = totalQuestions > 0 ? totalCorrect / totalQuestions : 0;
    if (rate >= 0.9) {
      return {
        letter: 'S',
        title: totalCorrect === totalQuestions ? 'パーフェクト脱出マスター！' : '伝説の脱出マスター！',
        comment: '数学・英語・国語の3教科ともハイレベル！放課後の謎を華麗に解き明かしたぞ！'
      };
    }
    if (rate >= 0.73) {
      return {
        letter: 'A',
        title: 'ひらめき優等生！',
        comment: 'とてもよくできたね！間違えた問題を復習すれば、次はSランク間違いなし！'
      };
    }
    if (rate >= 0.53) {
      return {
        letter: 'B',
        title: 'チャレンジ突破チャレンジャー！',
        comment: '無事に学校から脱出成功！リベンジ復習モードで苦手な問題を克服しよう！'
      };
    }
    return {
      letter: 'C',
      title: 'ギリギリ脱出ルーキー！',
      comment: 'あきらめずに3つの鍵を集めきったね！復習モードで解き直せばぐんと伸びるよ！'
    };
  }

  function renderFinalResultScreen() {
    saveData.currentScore = recalcCurrentTotalScore();
    if (saveData.currentScore > saveData.highScore) {
      saveData.highScore = saveData.currentScore;
      session.isNewRecord = true;
      persistSave();
    }

    const totalQuestions = STAGES.reduce(
      (sum, st) => sum + (saveData.stageResults[st.id].totalCount || st.questions.length),
      0
    );
    const totalCorrect = STAGES.reduce(
      (sum, st) => sum + (saveData.stageResults[st.id].correctCount || 0),
      0
    );
    const accuracy = Math.round((totalCorrect / totalQuestions) * 100);
    const rank = calculateRank(totalCorrect, totalQuestions);

    els.resultRankCircle.className = `rank-circle rank-${rank.letter}`;
    els.resultRankLetter.textContent = rank.letter;
    els.resultRankTitle.textContent = rank.title;
    els.resultRankComment.textContent = rank.comment;
    els.resultNewRecord.classList.toggle('hidden', !session.isNewRecord);

    els.resTotalScore.textContent = `${saveData.currentScore.toLocaleString()} pt`;
    els.resHighScore.textContent = `ハイスコア: ${saveData.highScore.toLocaleString()} pt`;
    els.resAccuracy.textContent = `${accuracy}%`;
    els.resCorrectCount.textContent = `${totalCorrect} / ${totalQuestions} 問正解`;
    els.resMaxCombo.textContent = `${saveData.maxCombo}`;

    // 各部屋の内訳
    els.resStageBreakdown.innerHTML = '';
    STAGES.forEach((st) => {
      const r = saveData.stageResults[st.id];
      const pct = Math.round((r.correctCount / r.totalCount) * 100);
      const item = document.createElement('div');
      item.className = `breakdown-item ${st.theme}`;
      item.innerHTML = `
        <div class="breakdown-name">${st.icon} ${st.name}</div>
        <div class="breakdown-score">${r.correctCount} / ${r.totalCount} 問</div>
        <div class="breakdown-sub">正答率 ${pct}% ・ ${r.score.toLocaleString()} pt</div>
      `;
      els.resStageBreakdown.appendChild(item);
    });

    // 間違い問題が0問なら「パーフェクト達成！」、1問以上なら「リベンジ復習モード」
    const wrongCount = saveData.allWrongIds.length;
    if (wrongCount === 0) {
      els.resultPerfectBox.classList.remove('hidden');
      els.resultRevengeBox.classList.add('hidden');
    } else {
      els.resultPerfectBox.classList.add('hidden');
      els.resultRevengeBox.classList.remove('hidden');
      els.resWrongCount.textContent = String(wrongCount);
      els.resWrongBtnNum.textContent = String(wrongCount);
      els.resRevengeClearedBadge.classList.toggle('hidden', !saveData.revengeCleared);
    }

    showScreen('result', 'math');
    SoundFX.fanfare();
    Confetti.burst(130);
    setTimeout(() => Confetti.burst(70), 420);
  }

  /* ==================== 5. リベンジ復習完了画面 ==================== */
  function finishReviewMode() {
    if (session.reviewScope === 'all') {
      saveData.revengeCleared = true;
      persistSave();
    }

    els.revClearedCount.textContent = `${session.totalInitial} 問`;
    els.revAttemptsCount.textContent = `${session.reviewAttempts} 回`;
    els.reviewCompleteDesc.innerHTML =
      session.reviewScope === 'stage'
        ? 'この部屋で間違えた問題をすべて正解できたよ！<br>苦手なポイントをしっかり克服できたね！'
        : 'プレイ中に間違えた問題をすべて正解できたよ！<br>しっかり復習できたから、本番のテストも自信をもって挑めるね！';

    const allCleared = getClearedKeyCount() === STAGES.length;
    els.btnRevToResult.classList.toggle('hidden', !allCleared);

    showScreen('reviewComplete', 'revenge');
    SoundFX.fanfare();
    Confetti.burst(100);
  }

  /* ==================== 周回リプレイ＆完全リセット ==================== */
  function startNewRunKeepHighScore() {
    const keepHigh = saveData.highScore;
    const keepSound = saveData.soundEnabled;
    const keepMode = saveData.questionMode;
    saveData = createDefaultSave();
    saveData.highScore = keepHigh;
    saveData.soundEnabled = keepSound;
    saveData.questionMode = keepMode;
    persistSave();
    showToast('新しいチャレンジをスタート！（ハイスコアは保持）');
    renderMapScreen();
  }

  function fullResetSave() {
    const keepSound = saveData.soundEnabled;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    saveData = createDefaultSave();
    saveData.soundEnabled = keepSound;
    persistSave();
    els.resetModal.classList.add('hidden');
    showToast('進行データをリセットしました');
    renderMapScreen();
  }

  /* ==================== イベント登録 ==================== */
  // 効果音ON/OFF
  els.soundToggle.addEventListener('click', () => {
    saveData.soundEnabled = !saveData.soundEnabled;
    persistSave();
    updateSoundUI();
    if (saveData.soundEnabled) SoundFX.click();
    showToast(saveData.soundEnabled ? '効果音をONにしました' : '効果音をOFFにしました');
  });

  // 出題数モード切替
  if (els.modeButtons) {
    els.modeButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-question-mode]');
      if (!btn) return;
      const mode = btn.getAttribute('data-question-mode');
      if (mode === saveData.questionMode) return;
      SoundFX.click();
      saveData.questionMode = mode;
      persistSave();
      renderMapScreen();
      const labelMap = {
        '5': 'サクッと各5問（ランダム計15問）に変更しました',
        '10': 'しっかり各10問（ランダム計30問）に変更しました',
        predicted: '✨ 次回予想問題（新追加 計53問）に変更しました',
        all: '全問チャレンジ（収録すべて計114問）に変更しました'
      };
      showToast(labelMap[mode] || '出題数を変更しました');
    });
  }

  // ステージカードクリック（イベント委譲）
  els.stageCardsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start-stage]');
    if (!btn) return;
    startStage(btn.getAttribute('data-start-stage'));
  });

  // マップの復習ショートカット
  els.btnMapReview.addEventListener('click', () => {
    startReviewMode(saveData.allWrongIds, 'all');
  });

  // 校門を開けてリザルトへ
  els.btnOpenGate.addEventListener('click', () => {
    if (getClearedKeyCount() < STAGES.length) return;
    SoundFX.click();
    renderFinalResultScreen();
  });

  // プレイ画面：マップへ戻る
  els.btnBackToMap.addEventListener('click', () => {
    SoundFX.click();
    renderMapScreen();
  });

  // プレイ画面：入力解答送信（ボタン＆Enterキー、IME変換中ガード付き）
  els.btnSubmitAnswer.addEventListener('click', handleInputSubmit);
  els.answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      handleInputSubmit();
    }
  });

  // プレイ画面：記述問題送信＆リアルタイム文字数カウント
  els.btnSubmitDesc.addEventListener('click', handleDescriptiveSubmit);
  els.descInput.addEventListener('input', () => {
    const q = session.mode === 'stage' ? session.queue[session.index] : session.queue[0];
    if (!q || !q.charLimit) return;
    const len = els.descInput.value.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '').replace(/[\r\n]/g, '').length;
    els.descCharCounter.textContent = `${len} / ${q.charLimit} 文字`;
    els.descCharCounter.classList.toggle('over', len > q.charLimit);
  });

  // プレイ画面：次へ進む
  els.btnNextQuestion.addEventListener('click', goToNextStep);

  // フィードバック表示中にEnterキーで次へ進む（ボタン自身のデフォルトEnterと二重発火しないよう制御）
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return;
    if (!screens.play.classList.contains('active')) return;
    if (!session.answered) return;
    if (document.activeElement === els.btnNextQuestion) return;
    e.preventDefault();
    goToNextStep();
  });

  // ステージクリア画面ボタン
  els.btnStageReview.addEventListener('click', () => {
    startReviewMode(session.stageWrongIds, 'stage');
  });

  els.btnGoFinalResult.addEventListener('click', () => {
    SoundFX.click();
    renderFinalResultScreen();
  });

  els.btnScNextStage.addEventListener('click', () => {
    const nextId = els.btnScNextStage.getAttribute('data-next-stage');
    if (nextId) startStage(nextId);
  });

  els.btnScToMap.addEventListener('click', () => {
    SoundFX.click();
    renderMapScreen();
  });

  // 総合リザルト画面ボタン
  els.btnStartRevenge.addEventListener('click', () => {
    startReviewMode(saveData.allWrongIds, 'all');
  });

  els.btnResToMap.addEventListener('click', () => {
    SoundFX.click();
    renderMapScreen();
  });

  els.btnResReplay.addEventListener('click', () => {
    SoundFX.click();
    startNewRunKeepHighScore();
  });

  // 復習完了画面ボタン
  els.btnRevToResult.addEventListener('click', () => {
    SoundFX.click();
    renderFinalResultScreen();
  });

  els.btnRevToMap.addEventListener('click', () => {
    SoundFX.click();
    renderMapScreen();
  });

  // リセット確認モーダル
  els.btnResetOpen.addEventListener('click', () => {
    SoundFX.click();
    els.resetModal.classList.remove('hidden');
  });

  els.btnResetCancel.addEventListener('click', () => {
    SoundFX.click();
    els.resetModal.classList.add('hidden');
  });

  els.resetModal.addEventListener('click', (e) => {
    if (e.target === els.resetModal) {
      els.resetModal.classList.add('hidden');
    }
  });

  els.btnResetConfirm.addEventListener('click', () => {
    SoundFX.click();
    fullResetSave();
  });

  /* ==================== 初期化 ==================== */
  Confetti.init();
  renderMapScreen();
})();
