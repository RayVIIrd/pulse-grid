// ============================================================
// Pulse Grid — Telegram Mini App (Pixel-Art + Supabase + AdsGram)
// ============================================================

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// ---------- Configuración Supabase y AdsGram ----------
const SUPABASE_URL = 'https://xvsoodhsqjmluixsnvep.supabase.co';
const SUPABASE_KEY = 'sb_publishable_aZWd4CD8e9ogrjIxI_j9jw_BwbxjA09';
const ADSGRAM_BLOCK_ID = '68532';

// ---------- Iconos SVG Pixel-Art ----------
const ICONS = {
  bolt: `<svg viewBox="0 0 12 14" width="26" height="26" shape-rendering="crispEdges">
    <path d="M7 0h3v1H9v2H8v2h3v2h-1v1H9v1H8v1H7v1H6v1H5v2H3v-2h1v-2h1V8H2V6h1V5h1V4h1V3h1V1h1V0z" fill="#ffd24d"/>
    <path d="M6 2h1v2H6V2zM5 4h1v2H5V4zM4 6h4v1H4V6z" fill="#fff3b0"/>
  </svg>`,
  trophy: `<svg viewBox="0 0 14 14" width="26" height="26" shape-rendering="crispEdges">
    <path d="M3 1h8v1h2v3h-1v1h-1v1h-1v2H8v2h2v1H4v-1h2V9H4V7H3V6H2V5H1V2h2V1z" fill="#ffd24d"/>
    <path d="M2 3v2h1V3H2zm9 0v2h1V3h-1z" fill="#c99214"/>
    <path d="M4 2h3v4H5V5H4V2z" fill="#fff2a6"/>
    <path d="M3 12h8v1H3v-1z" fill="#9c6c06"/>
  </svg>`,
  trophySm: `<svg viewBox="0 0 14 14" width="20" height="20" shape-rendering="crispEdges">
    <path d="M3 1h8v1h2v3h-1v1h-1v1h-1v2H8v2h2v1H4v-1h2V9H4V7H3V6H2V5H1V2h2V1z" fill="#ffd24d"/>
    <path d="M2 3v2h1V3H2zm9 0v2h1V3h-1z" fill="#c99214"/>
    <path d="M4 2h3v4H5V5H4V2z" fill="#fff2a6"/>
  </svg>`,
  heart: (size = 24) => `<svg viewBox="0 0 13 12" width="${size}" height="${size}" shape-rendering="crispEdges">
    <path d="M2 1h3v1h1v1h1V2h1V1h3v1h1v1h1v3h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V3h1V2h1V1z" fill="#ff476f"/>
    <path d="M2 2h2v1H2V2zM1 3h1v2H1V3z" fill="#ff9cb2"/>
    <path d="M10 3h1v2h-1V3zM6 9h1v1H6V9z" fill="#b31d41"/>
  </svg>`,
  crown: (fill, hi, shade) => `<svg viewBox="0 0 14 11" width="20" height="16" shape-rendering="crispEdges">
    <path d="M1 2h2v2h2V2h1V0h2v2h1v2h2V2h2v8H1V2z" fill="${fill}"/>
    <path d="M6 1h2v2H6V1zM2 3h1v2H2V3zm9 0h1v2h-1V3z" fill="${hi}"/>
    <path d="M1 9h12v1H1V9z" fill="${shade}"/>
  </svg>`,
  trapX: `<svg viewBox="0 0 12 12" width="32" height="32" shape-rendering="crispEdges">
    <path d="M2 1h2v2h1v1h2V3h1V1h2v2H9v1H8v1H7v2h1v1h1v1h1v2H8V9H7V8H5v1H4v2H2V9h1V8h1V7h1V5H4V4H3V3H2V1z" fill="#ffe0e7"/>
  </svg>`,
  goldStar: `<svg viewBox="0 0 13 13" width="30" height="30" shape-rendering="crispEdges">
    <path d="M6 0h1v3h2v1h4v2h-2v2h1v4h-2v-1H8v-1H5v1H3v1H1V8h1V6H0V4h4V3h2V0z" fill="#fff8d6"/>
  </svg>`,
  soundOn: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">
    <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/>
    <path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>
  </svg>`,
  soundOff: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">
    <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/>
    <path d="M16 9l5 6M21 9l-5 6"/>
  </svg>`
};

// ---------- Diccionario ES / EN ----------
const I18N = {
  es: {
    dailyChallenge: 'DESAFÍO DIARIO',
    heroTitle: 'Reacciona rápido y sube en el ranking',
    heroDesc: 'Toca los cuadros iluminados antes de que se acabe el tiempo.',
    bestLabel: 'MEJOR',
    livesLabel: 'VIDAS',
    playBtn: 'JUGAR AHORA!',
    adBtn: '+1 Vida (Anuncio)',
    rankingTitle: 'Top Ranking',
    rankingPeriod: 'Semanal',
    scoreLabel: 'PUNTOS',
    comboLabel: 'COMBO',
    timeLabel: 'TIEMPO',
    legNormal: '+1 Pulso',
    legGold: '+3 / +1.5s',
    legTrap: 'Evitar',
    exitBtn: 'Salir',
    maxComboLabel: 'RACHA MÁX',
    retryBtn: 'JUGAR OTRA VEZ',
    homeBtn: 'Volver al menú',
    phase1: 'FASE 1 · CALENTAMIENTO',
    phase2: 'FASE 2 · RITMO RÁPIDO',
    phase3: 'FASE 3 · TRAMPAS ACTIVAS',
    phase4: 'OVERDRIVE · ¡MÁXIMA VELOCIDAD!',
    noLives: 'Sin vidas. Mira un anuncio para +1 vida.',
    adGranted: '+1 vida añadida',
    adLoading: 'Cargando anuncio...',
    adFailed: 'Anuncio cancelado o no disponible.',
    sdkMissing: 'SDK de anuncios no cargó. Recarga la app.',
    scoreSaved: '¡Puntuación guardada en el ranking!',
    gameOverBadge: 'FIN DE PARTIDA',
    newRecordBadge: '¡NUEVO RÉCORD!',
    nearMiss: (diff) => `¡Estuviste a solo ${diff} pts de tu récord!`,
    beatRecord: 'Superaste tu mejor marca personal.',
    keepGoing: 'Mantén la racha para activar x2, x3 y x4.'
  },
  en: {
    dailyChallenge: 'DAILY CHALLENGE',
    heroTitle: 'React fast and climb the leaderboard',
    heroDesc: 'Tap the glowing tiles before time runs out.',
    bestLabel: 'BEST',
    livesLabel: 'LIVES',
    playBtn: 'PLAY NOW!',
    adBtn: '+1 Life (Ad)',
    rankingTitle: 'Top Ranking',
    rankingPeriod: 'Weekly',
    scoreLabel: 'SCORE',
    comboLabel: 'COMBO',
    timeLabel: 'TIME',
    legNormal: '+1 Pulse',
    legGold: '+3 / +1.5s',
    legTrap: 'Avoid',
    exitBtn: 'Exit',
    maxComboLabel: 'MAX STREAK',
    retryBtn: 'PLAY AGAIN',
    homeBtn: 'Back to menu',
    phase1: 'PHASE 1 · WARM UP',
    phase2: 'PHASE 2 · FAST PACE',
    phase3: 'PHASE 3 · TRAPS LIVE',
    phase4: 'OVERDRIVE · MAX SPEED!',
    noLives: 'No lives left. Watch an ad for +1 life.',
    adGranted: '+1 life added',
    adLoading: 'Loading ad...',
    adFailed: 'Ad cancelled or unavailable.',
    sdkMissing: 'Ad SDK failed to load. Please reload.',
    scoreSaved: 'Score saved to leaderboard!',
    gameOverBadge: 'GAME OVER',
    newRecordBadge: 'NEW RECORD!',
    nearMiss: (diff) => `You were only ${diff} pts from your record!`,
    beatRecord: 'You beat your personal best!',
    keepGoing: 'Keep your streak going for x2, x3 and x4.'
  }
};

// ---------- Estado y Persistencia ----------
const STORAGE = {
  best: 'pulse_grid_best_v2',
  lives: 'pulse_grid_lives_v2',
  lang: 'pulse_grid_lang_v2',
  sound: 'pulse_grid_sound_v2',
  uid: 'pulse_grid_uid_v2'
};

const playerName = tg?.initDataUnsafe?.user?.first_name || 'Ray';
const playerId = String(
  tg?.initDataUnsafe?.user?.id ||
  localStorage.getItem(STORAGE.uid) ||
  (() => {
    const id = 'guest_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(STORAGE.uid, id);
    return id;
  })()
);

let state = {
  lang: localStorage.getItem(STORAGE.lang) || 'es',
  sound: localStorage.getItem(STORAGE.sound) !== 'off',
  bestScore: parseInt(localStorage.getItem(STORAGE.best), 10) || 0,
  lives: (() => {
    const saved = localStorage.getItem(STORAGE.lives);
    return saved === null ? 2 : parseInt(saved, 10);
  })(),
  running: false,
  score: 0,
  streak: 0,
  maxStreak: 0,
  multiplier: 1,
  timeLeft: 20,
  maxTime: 20,
  tiles: Array(9).fill(null),
  timerInterval: null,
  spawnTimeout: null,
  lastTickAt: 0,
  lastOverdriveBeep: 0
};

let leaderboard = [
  { name: playerName, score: state.bestScore, isMe: true }
];

// ---------- Funciones de Supabase (Ranking Global) ----------
async function fetchLeaderboard() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/scores?select=user_id,name,score&order=score.desc&limit=10`,
      {
        headers: {
          apikey: SUPABASE_KEY
        }
      }
    );
    if (!res.ok) {
      const errText = await res.text();
      console.warn('Error Supabase (GET):', res.status, errText);
      return;
    }
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      leaderboard = data.map((row) => ({
        name: row.name,
        score: row.score,
        isMe: row.user_id === playerId
      }));
      renderRanking();
    }
  } catch (err) {
    console.warn('Error cargando ranking:', err);
  }
}

async function submitScore(newScore) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/scores?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        user_id: playerId,
        name: playerName,
        score: newScore,
        updated_at: new Date().toISOString()
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      console.warn('Error Supabase (POST):', res.status, errText);
      showToast(`Error al guardar: ${res.status}`);
      return;
    }
    showToast(I18N[state.lang].scoreSaved);
    await fetchLeaderboard();
  } catch (err) {
    console.warn('Error guardando score:', err);
    showToast('Error de conexión con el ranking');
  }
}

// ---------- Referencias DOM ----------
const $ = (id) => document.getElementById(id);
const screenLobby = $('screen-lobby');
const screenGame = $('screen-game');
const gameGrid = $('game-grid');
const gridWrap = $('grid-wrap');
const floatingLayer = $('floating-layer');
const bestScoreEl = $('best-score');
const livesCountEl = $('lives-count');
const rankingList = $('ranking-list');
const soundToggleBtn = $('sound-toggle');
const hudScore = $('hud-score');
const hudCombo = $('hud-combo');
const comboBox = $('combo-box');
const hudTime = $('hud-time');
const hudLives = $('hud-lives');
const timerFill = $('timer-fill');
const phasePill = $('phase-pill');
const modal = $('gameover-modal');
const toastEl = $('toast');

// ---------- Audio Dopamínico (Web Audio API) ----------
let audioCtx = null;

function ensureAudio() {
  if (!state.sound) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, endFreq, duration, type = 'triangle', volume = 0.14, delay = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq && endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const COMBO_NOTES = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73];

function sfxHit(streak) {
  const idx = Math.min(streak, COMBO_NOTES.length - 1);
  const base = COMBO_NOTES[idx];
  playTone(base, base * 1.18, 0.09, 'triangle', 0.16);
  playTone(base * 2, base * 2.1, 0.06, 'sine', 0.05);
}

function sfxGold() {
  playTone(784, 784, 0.1, 'square', 0.08, 0);
  playTone(1046.5, 1046.5, 0.1, 'square', 0.08, 0.055);
  playTone(1318.5, 1568, 0.22, 'triangle', 0.13, 0.11);
}

function sfxTrap() {
  playTone(190, 75, 0.2, 'sawtooth', 0.14);
  playTone(140, 60, 0.18, 'square', 0.07, 0.02);
}

function sfxMiss() {
  playTone(260, 180, 0.08, 'triangle', 0.09);
}

function sfxClick() {
  playTone(620, 920, 0.055, 'square', 0.07);
}

function sfxLevelUp() {
  playTone(587.33, 587.33, 0.08, 'triangle', 0.12, 0);
  playTone(880, 1174.66, 0.18, 'triangle', 0.13, 0.07);
}

function sfxRecord() {
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
    playTone(n, n, 0.14, 'square', 0.08, i * 0.07);
  });
}

function sfxTick() {
  playTone(980, 720, 0.04, 'sine', 0.05);
}

function haptic(kind = 'light') {
  try {
    const h = tg?.HapticFeedback;
    if (!h) return;
    if (kind === 'success' || kind === 'error' || kind === 'warning') {
      h.notificationOccurred(kind);
    } else {
      h.impactOccurred(kind);
    }
  } catch {}
}

// ---------- Toast ----------
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
}

// ---------- Render de UI ----------
function injectStaticIcons() {
  $('icon-bolt').innerHTML = ICONS.bolt;
  $('icon-trophy-stat').innerHTML = ICONS.trophy;
  $('icon-heart-stat').innerHTML = ICONS.heart(26);
  $('icon-heart-ad').innerHTML = ICONS.heart(15);
  $('icon-heart-go').innerHTML = ICONS.heart(15);
  $('icon-trophy-rank').innerHTML = ICONS.trophySm;
  updateSoundButton();
}

function updateSoundButton() {
  soundToggleBtn.innerHTML = state.sound ? ICONS.soundOn : ICONS.soundOff;
  soundToggleBtn.classList.toggle('muted', !state.sound);
}

function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE.lang, lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === 'string') {
      el.textContent = dict[key];
    }
  });
  updatePhasePill();
}

function renderRanking() {
  const rows = [...leaderboard]
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const crowns = [
    ICONS.crown('#ffd24d', '#fff2a6', '#c99214'),
    ICONS.crown('#a7c7e7', '#e8f4ff', '#5f82a6'),
    ICONS.crown('#e09155', '#ffd0a8', '#995324')
  ];

  rankingList.innerHTML = rows
    .map((r, i) => {
      const cls = i < 3 ? `top-${i + 1}` : '';
      const meCls = r.isMe ? 'is-me' : '';
      const pos = i < 3 ? crowns[i] : `#${i + 1}`;
      return `
        <div class="rank-row ${cls} ${meCls}">
          <span class="rank-pos">${pos}</span>
          <span class="rank-name">${r.name}</span>
          <span class="rank-pts">${r.score} pts</span>
        </div>
      `;
    })
    .join('');
}

function updateStatsUI() {
  bestScoreEl.textContent = state.bestScore;
  livesCountEl.textContent = state.lives;
  hudLives.innerHTML = Array.from({ length: Math.min(state.lives, 5) })
    .map(() => ICONS.heart(14))
    .join('');
}

// ---------- Construcción de la cuadrícula 3x3 ----------
function buildGrid() {
  gameGrid.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'tile';
    btn.type = 'button';
    btn.dataset.index = String(i);
    btn.setAttribute('aria-label', `Tile ${i + 1}`);
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      handleTileTap(i, btn);
    });
    gameGrid.appendChild(btn);
  }
}

function clearTile(index) {
  const active = state.tiles[index];
  if (active && active.timeoutId) clearTimeout(active.timeoutId);
  state.tiles[index] = null;
  const el = gameGrid.children[index];
  if (el) {
    el.className = 'tile';
    el.innerHTML = '';
  }
}

function clearAllTiles() {
  for (let i = 0; i < 9; i++) clearTile(i);
}

// ---------- Curva de Dificultad ----------
function getDifficultyParams() {
  const overdrive = state.timeLeft <= 5;
  const s = state.score;

  if (overdrive) {
    return { phase: 4, lifetime: 520, spawnDelay: 210, trapChance: 0.24, goldChance: 0.14, doubleChance: 0.5 };
  }
  if (s >= 22) {
    return { phase: 3, lifetime: 620, spawnDelay: 270, trapChance: 0.22, goldChance: 0.12, doubleChance: 0.42 };
  }
  if (s >= 10) {
    return { phase: 2, lifetime: 800, spawnDelay: 350, trapChance: 0.16, goldChance: 0.12, doubleChance: 0.28 };
  }
  return { phase: 1, lifetime: 1050, spawnDelay: 460, trapChance: s >= 5 ? 0.1 : 0, goldChance: 0.1, doubleChance: 0 };
}

function updatePhasePill() {
  const dict = I18N[state.lang];
  const { phase } = getDifficultyParams();
  phasePill.classList.toggle('overdrive', phase === 4);
  if (phase === 4) phasePill.textContent = dict.phase4;
  else if (phase === 3) phasePill.textContent = dict.phase3;
  else if (phase === 2) phasePill.textContent = dict.phase2;
  else phasePill.textContent = dict.phase1;
}

function spawnFloatingText(tileEl, text, colorClass) {
  const wrapRect = gridWrap.getBoundingClientRect();
  const rect = tileEl.getBoundingClientRect();
  const span = document.createElement('span');
  span.className = `float-text ${colorClass}`;
  span.textContent = text;
  span.style.left = `${rect.left - wrapRect.left + rect.width / 2}px`;
  span.style.top = `${rect.top - wrapRect.top + rect.height / 2}px`;
  floatingLayer.appendChild(span);
  setTimeout(() => span.remove(), 660);
}

function triggerShake() {
  gridWrap.classList.remove('shake');
  void gridWrap.offsetWidth;
  gridWrap.classList.add('shake');
}

function activateRandomTile(forcedType = null) {
  if (!state.running) return;
  const free = [];
  for (let i = 0; i < 9; i++) {
    if (!state.tiles[i]) free.push(i);
  }
  if (!free.length) return;

  const idx = free[Math.floor(Math.random() * free.length)];
  const params = getDifficultyParams();

  let type = forcedType;
  if (!type) {
    const r = Math.random();
    if (r < params.trapChance) type = 'trap';
    else if (r < params.trapChance + params.goldChance) type = 'gold';
    else type = 'normal';
  }

  const el = gameGrid.children[idx];
  el.className = `tile active-${type}`;
  if (type === 'trap') el.innerHTML = ICONS.trapX;
  else if (type === 'gold') el.innerHTML = ICONS.goldStar;
  else el.innerHTML = '';

  const lifetime = type === 'gold' ? Math.max(480, params.lifetime - 120) : params.lifetime;

  const timeoutId = setTimeout(() => {
    const expired = state.tiles[idx];
    clearTile(idx);
    if (state.running && expired && expired.type === 'normal') {
      resetStreak();
    }
  }, lifetime);

  state.tiles[idx] = { type, timeoutId };
}

function scheduleNextSpawn() {
  if (!state.running) return;
  const params = getDifficultyParams();
  clearTimeout(state.spawnTimeout);
  state.spawnTimeout = setTimeout(() => {
    if (!state.running) return;
    activateRandomTile();
    if (Math.random() < params.doubleChance) {
      activateRandomTile('normal');
    }
    scheduleNextSpawn();
  }, params.spawnDelay);
}

function resetStreak() {
  state.streak = 0;
  state.multiplier = 1;
  hudCombo.textContent = 'x1';
  comboBox.classList.remove('hot');
}

function bumpStreak() {
  const prevMult = state.multiplier;
  state.streak += 1;
  if (state.streak > state.maxStreak) state.maxStreak = state.streak;

  if (state.streak >= 15) state.multiplier = 4;
  else if (state.streak >= 10) state.multiplier = 3;
  else if (state.streak >= 5) state.multiplier = 2;
  else state.multiplier = 1;

  hudCombo.textContent = `x${state.multiplier}`;
  comboBox.classList.toggle('hot', state.multiplier >= 2);

  if (state.multiplier > prevMult) {
    sfxLevelUp();
    haptic('success');
  }
}

function handleTileTap(index, el) {
  if (!state.running) return;
  const active = state.tiles[index];

  if (!active) {
    sfxMiss();
    haptic('light');
    resetStreak();
    state.timeLeft = Math.max(0, state.timeLeft - 0.6);
    spawnFloatingText(el, '-0.6s', 'red');
    return;
  }

  const type = active.type;
  clearTile(index);
  el.classList.add('hit-flash');
  setTimeout(() => el.classList.remove('hit-flash'), 220);

  if (type === 'trap') {
    sfxTrap();
    haptic('error');
    triggerShake();
    resetStreak();
    state.timeLeft = Math.max(0, state.timeLeft - 2.5);
    spawnFloatingText(el, '-2.5s', 'red');
    return;
  }

  bumpStreak();

  if (type === 'gold') {
    const gain = 3 * state.multiplier;
    state.score += gain;
    state.timeLeft = Math.min(state.maxTime + 4, state.timeLeft + 1.5);
    sfxGold();
    haptic('medium');
    spawnFloatingText(el, `+${gain} · +1.5s`, 'gold');
  } else {
    const gain = state.multiplier;
    state.score += gain;
    sfxHit(state.streak);
    haptic('light');
    spawnFloatingText(el, `+${gain}`, 'cyan');
  }

  hudScore.textContent = state.score;
  updatePhasePill();

  if (state.tiles.every((t) => t === null || t.type === 'trap')) {
    activateRandomTile('normal');
  }
}

// ---------- Ciclo de Partida ----------
function startGame() {
  ensureAudio();
  if (state.lives <= 0) {
    sfxTrap();
    haptic('warning');
    showToast(I18N[state.lang].noLives);
    return;
  }

  sfxClick();
  haptic('medium');

  state.lives -= 1;
  localStorage.setItem(STORAGE.lives, state.lives);
  updateStatsUI();

  state.running = true;
  state.score = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.multiplier = 1;
  state.timeLeft = 20;
  state.maxTime = 20;
  state.lastTickAt = performance.now();
  state.lastOverdriveBeep = 0;

  hudScore.textContent = '0';
  hudCombo.textContent = 'x1';
  comboBox.classList.remove('hot');
  modal.classList.remove('active');
  screenLobby.classList.remove('active');
  screenGame.classList.add('active');
  clearAllTiles();
  updatePhasePill();

  activateRandomTile('normal');
  scheduleNextSpawn();

  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    const now = performance.now();
    const dt = (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;

    state.timeLeft = Math.max(0, state.timeLeft - dt);
    hudTime.textContent = `${state.timeLeft.toFixed(1)}s`;
    const pct = Math.min(100, (state.timeLeft / state.maxTime) * 100);
    timerFill.style.width = `${pct}%`;
    timerFill.classList.toggle('danger', state.timeLeft <= 5);
    updatePhasePill();

    if (state.timeLeft <= 5 && state.timeLeft > 0) {
      const sec = Math.ceil(state.timeLeft);
      if (sec !== state.lastOverdriveBeep) {
        state.lastOverdriveBeep = sec;
        sfxTick();
      }
    }

    if (state.timeLeft <= 0) {
      endGame();
    }
  }, 50);
}

function stopLoops() {
  state.running = false;
  clearInterval(state.timerInterval);
  clearTimeout(state.spawnTimeout);
  clearAllTiles();
}

function endGame() {
  stopLoops();
  const dict = I18N[state.lang];
  const prevBest = state.bestScore;
  const isRecord = state.score > prevBest;

  if (isRecord) {
    state.bestScore = state.score;
    localStorage.setItem(STORAGE.best, state.bestScore);
    sfxRecord();
    haptic('success');
    submitScore(state.score);
  } else {
    sfxMiss();
  }

  updateStatsUI();
  renderRanking();

  $('go-badge').textContent = isRecord ? dict.newRecordBadge : dict.gameOverBadge;
  $('go-badge').classList.toggle('record', isRecord);
  $('go-title').textContent = `${state.score} pts`;
  $('go-best').textContent = state.bestScore;
  $('go-streak').textContent = state.maxStreak;

  const diff = prevBest - state.score;
  if (isRecord) {
    $('go-sub').textContent = dict.beatRecord;
  } else if (diff > 0 && diff <= 5) {
    $('go-sub').textContent = dict.nearMiss(diff);
  } else {
    $('go-sub').textContent = dict.keepGoing;
  }

  modal.classList.add('active');
}

function goHome() {
  sfxClick();
  stopLoops();
  modal.classList.remove('active');
  screenGame.classList.remove('active');
  screenLobby.classList.add('active');
  updateStatsUI();
  fetchLeaderboard();
}

// ---------- Anuncio Recompensado AdsGram (+1 Vida) ----------
function grantExtraLife() {
  state.lives += 1;
  localStorage.setItem(STORAGE.lives, state.lives);
  updateStatsUI();
  sfxGold();
  haptic('success');
  showToast(I18N[state.lang].adGranted);
}

async function watchRewardedAd() {
  ensureAudio();
  const dict = I18N[state.lang];

  if (!window.Adsgram) {
    showToast(dict.sdkMissing);
    return;
  }

  try {
    const AdController = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
    showToast(dict.adLoading);
    await AdController.show();
    grantExtraLife();
  } catch (err) {
    console.warn('AdsGram error/cancel:', err);
    showToast(dict.adFailed);
  }
}

// ---------- Eventos ----------
$('play-btn').addEventListener('click', startGame);
$('retry-btn').addEventListener('click', startGame);
$('ad-btn').addEventListener('click', watchRewardedAd);
$('go-ad-btn').addEventListener('click', watchRewardedAd);
$('exit-btn').addEventListener('click', goHome);
$('go-home-btn').addEventListener('click', goHome);

soundToggleBtn.addEventListener('click', () => {
  state.sound = !state.sound;
  localStorage.setItem(STORAGE.sound, state.sound ? 'on' : 'off');
  updateSoundButton();
  if (state.sound) sfxClick();
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    sfxClick();
    haptic('light');
    applyLang(btn.dataset.lang);
  });
});

// ---------- Inicialización ----------
injectStaticIcons();
buildGrid();
applyLang(state.lang);
updateStatsUI();
renderRanking();
fetchLeaderboard();
