// main.js — game flow for Double Take!: levels, timer, scoring, hints,
// markers, particles and saved progress. Scenes live in scenes.js.

import { LEVELS } from './scenes.js';
import {
  playFind, playWrong, playHint, playTick, playWin, playLose, playClick,
  setMuted, isMuted,
} from './audio.js';

const W = 640;
const H = 480;
const SAVE_KEY = 'double-take-progress-v1';

const $ = (id) => document.getElementById(id);
const canvasLeft = $('canvas-left');
const canvasRight = $('canvas-right');
const ctxLeft = canvasLeft.getContext('2d');
const ctxRight = canvasRight.getContext('2d');

const state = {
  levelIndex: 0,
  phase: 'menu', // menu | playing | paused | won | lost
  found: new Set(),
  score: 0,
  combo: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  lastTickSecond: -1,
  hintTarget: null, // {diff, until}
  wrongMarks: [], // {x, y, panel, until}
  particles: [],
  floaters: [], // {x, y, panel, text, until, color}
  startedAt: 0,
};

let progress = loadProgress();
let panelCache = [null, null]; // offscreen renders of the two pictures

function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.stars)) return parsed;
    }
  } catch { /* storage unavailable: play without saving */ }
  return { unlocked: 1, stars: LEVELS.map(() => 0), best: LEVELS.map(() => 0) };
}

function saveProgress() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch { /* ignore */ }
}

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().diffs.length - state.found.size; }

function renderPanels() {
  panelCache = [0, 1].map((side) => {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const ctx = off.getContext('2d');
    const changed = side === 1 ? new Set(level().diffs.map((d) => d.id)) : new Set();
    level().draw(ctx, changed);
    return off;
  });
}

function buildLevelBar() {
  const bar = $('level-bar');
  bar.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-chip' + (i === state.levelIndex ? ' active' : '');
    const locked = i >= progress.unlocked && i !== state.levelIndex;
    btn.disabled = locked;
    const stars = progress.stars[i] ? '★'.repeat(progress.stars[i]) : '';
    btn.innerHTML = `${i + 1}. ${lv.name}` +
      (locked ? ' 🔒' : stars ? `<span class="chip-stars">${stars}</span>` : '');
    btn.title = locked ? 'Finish the previous level to unlock' : lv.blurb;
    btn.addEventListener('click', () => { playClick(); startLevel(i); });
    bar.appendChild(btn);
  });
}

function buildChecklist() {
  const list = $('checklist');
  list.innerHTML = '';
  level().diffs.forEach((diff) => {
    const li = document.createElement('li');
    li.id = `check-${diff.id}`;
    li.textContent = '? ? ?';
    list.appendChild(li);
  });
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function updateHud() {
  $('hud-level').textContent = `${state.levelIndex + 1} · ${level().name}`;
  $('hud-found').textContent = `${state.found.size} / ${level().diffs.length}`;
  $('hud-left').textContent = remaining() === 1 ? '1 left!' : `${remaining()} left`;
  $('hud-score').textContent = String(state.score);
  $('hud-time').textContent = formatTime(state.timeLeft);
  const frac = Math.max(0, Math.min(1, state.timeLeft / level().seconds));
  const fill = $('time-fill');
  fill.style.width = `${frac * 100}%`;
  fill.className = state.timeLeft <= 20 ? 'low' : '';
  $('pill-time').className = 'pill' + (state.timeLeft <= 10 && state.phase === 'playing' ? ' urgent' : '');
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.phase !== 'playing' || state.hintsLeft <= 0;
  $('btn-pause').textContent = state.phase === 'paused' ? 'Resume' : 'Pause';
}

function showOverlay(title, text, buttons, stars = 0) {
  $('overlay-title').textContent = title;
  $('overlay-text').innerHTML = text;
  $('overlay-stars').textContent = stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  const wrap = $('overlay-buttons');
  wrap.innerHTML = '';
  buttons.forEach(({ label, primary, action }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    if (primary) btn.className = 'primary';
    btn.addEventListener('click', () => { playClick(); action(); });
    wrap.appendChild(btn);
  });
  $('overlay').hidden = false;
}

function hideOverlay() { $('overlay').hidden = true; }

function startLevel(index) {
  state.levelIndex = index;
  state.phase = 'playing';
  state.found = new Set();
  state.score = 0;
  state.combo = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.timeLeft = level().seconds;
  state.lastTickSecond = -1;
  state.hintTarget = null;
  state.wrongMarks = [];
  state.particles = [];
  state.floaters = [];
  state.startedAt = performance.now();
  renderPanels();
  buildLevelBar();
  buildChecklist();
  hideOverlay();
  setMessage(`${level().blurb} Find ${level().diffs.length} differences!`);
  updateHud();
}

function showMenu() {
  state.phase = 'menu';
  renderPanels();
  buildLevelBar();
  buildChecklist();
  state.timeLeft = level().seconds;
  updateHud();
  const totalStars = progress.stars.reduce((a, b) => a + b, 0);
  showOverlay(
    'Double Take!',
    `Two near-identical pictures hide <strong>${level().diffs.length} differences</strong> in ` +
    `<strong>${level().name}</strong>. Click each one before the clock runs out — ` +
    `wrong clicks cost 5 seconds, quick finds build combos.` +
    (totalStars ? `<br>You have earned ${totalStars} star${totalStars === 1 ? '' : 's'} so far.` : ''),
    [{ label: `▶ Start level ${state.levelIndex + 1}`, primary: true, action: () => startLevel(state.levelIndex) }],
  );
}

function burst(x, y, panel, colors) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 130;
    state.particles.push({
      x, y, panel,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 40,
      life: 0.7 + Math.random() * 0.5,
      born: performance.now(),
      color: colors[i % colors.length],
      size: 2.5 + Math.random() * 3.5,
    });
  }
}

function floater(x, y, panel, text, color) {
  state.floaters.push({ x, y, panel, text, color, born: performance.now() });
}

function onFind(diff, panel, x, y) {
  state.found.add(diff.id);
  state.combo += 1;
  const gained = 100 + (state.combo - 1) * 25;
  state.score += gained;
  playFind(state.combo);
  burst(diff.x, diff.y, 0, ['#ffd166', '#57cc99', '#ef476f', '#4cc9f0']);
  burst(diff.x, diff.y, 1, ['#ffd166', '#57cc99', '#ef476f', '#4cc9f0']);
  floater(x, y - 14, panel, `+${gained}`, '#1e7a4f');
  const li = $(`check-${diff.id}`);
  if (li) { li.textContent = `✓ ${diff.label}`; li.className = 'found'; }
  if (state.hintTarget && state.hintTarget.diff.id === diff.id) state.hintTarget = null;
  setMessage(
    state.combo >= 3
      ? `Combo ×${state.combo}! ${diff.label}.`
      : `Found it — ${diff.label.toLowerCase()}.`,
    'good',
  );
  updateHud();
  if (remaining() === 0) winLevel();
}

function onWrong(panel, x, y) {
  state.combo = 0;
  state.mistakes += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 30);
  playWrong();
  state.wrongMarks.push({ x, y, panel, until: performance.now() + 650 });
  floater(x, y - 14, panel, '−5s', '#c1121f');
  const figure = panel === 0 ? $('panel-left') : $('panel-right');
  figure.classList.remove('shake');
  void figure.offsetWidth;
  figure.classList.add('shake');
  setMessage('Not a difference — 5 seconds gone!', 'bad');
  updateHud();
  if (state.timeLeft <= 0) loseLevel();
}

function handleClick(panel, x, y) {
  if (state.phase !== 'playing') return;
  const diff = level().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (diff) onFind(diff, panel, x, y);
  else onWrong(panel, x, y);
}

function useHint() {
  if (state.phase !== 'playing' || state.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  state.combo = 0;
  state.hintTarget = { diff, until: performance.now() + 2400 };
  playHint();
  setMessage('Hint: watch the pulsing ring… (−150 points)');
  updateHud();
}

function starsForWin() {
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0 && state.timeLeft > level().seconds * 0.25) stars = 3;
  return stars;
}

function winLevel() {
  state.phase = 'won';
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  const stars = starsForWin();
  const i = state.levelIndex;
  progress.stars[i] = Math.max(progress.stars[i], stars);
  progress.best[i] = Math.max(progress.best[i], state.score);
  progress.unlocked = Math.min(LEVELS.length, Math.max(progress.unlocked, i + 2));
  saveProgress();
  playWin();
  buildLevelBar();
  updateHud();
  const isLast = i === LEVELS.length - 1;
  const buttons = [];
  if (!isLast) {
    buttons.push({ label: `▶ Next: ${LEVELS[i + 1].name}`, primary: true, action: () => startLevel(i + 1) });
  }
  buttons.push({ label: '↻ Replay level', primary: isLast, action: () => startLevel(i) });
  if (isLast) buttons.push({ label: 'Back to level 1', action: () => startLevel(0) });
  showOverlay(
    isLast ? '🏆 Grand Champion!' : '🎉 Level complete!',
    `Every difference found in <strong>${level().name}</strong>.<br>` +
    `Score <strong>${state.score}</strong> (including a ${timeBonus}-point time bonus) · ` +
    `${state.mistakes} wrong click${state.mistakes === 1 ? '' : 's'} · ${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'} used.` +
    (isLast ? '<br>You have beaten all six scenes. Replay any level to chase three stars!' : ''),
    buttons,
    stars,
  );
  setMessage('Level complete!', 'good');
}

function loseLevel() {
  if (state.phase !== 'playing') return;
  state.phase = 'lost';
  playLose();
  updateHud();
  showOverlay(
    '⏰ Time up!',
    `The clock beat you in <strong>${level().name}</strong> — ` +
    `<strong>${remaining()} difference${remaining() === 1 ? '' : 's'}</strong> stayed hidden. ` +
    `You scored ${state.score}. Take another look!`,
    [
      { label: '↻ Try again', primary: true, action: () => startLevel(state.levelIndex) },
      { label: 'Level menu', action: showMenu },
    ],
  );
  setMessage('Time up!', 'bad');
}

function togglePause() {
  if (state.phase === 'playing') {
    state.phase = 'paused';
    showOverlay('Paused', 'The pictures are covered while you rest your eyes.', [
      { label: '▶ Resume', primary: true, action: togglePause },
      { label: '↻ Restart level', action: () => startLevel(state.levelIndex) },
    ]);
  } else if (state.phase === 'paused') {
    state.phase = 'playing';
    hideOverlay();
  }
  updateHud();
}

// ------------------------------------------------------------- rendering
function drawMarkers(ctx, panel, now) {
  level().diffs.forEach((diff, idx) => {
    if (!state.found.has(diff.id)) return;
    const pulse = 1 + Math.sin(now / 280 + idx) * 0.05;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.72 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.72 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    // number badge
    const bx = diff.x + diff.r * 0.52;
    const by = diff.y - diff.r * 0.52;
    ctx.fillStyle = '#e63946';
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), bx, by + 0.5);
  });

  if (state.hintTarget && now < state.hintTarget.until) {
    const { diff } = state.hintTarget;
    const t = (state.hintTarget.until - now) / 2400;
    const r = diff.r * (0.55 + (1 - t) * 0.75);
    ctx.strokeStyle = `rgba(255, 209, 102, ${0.35 + t * 0.6})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, now / 300, now / 300 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  state.wrongMarks.forEach((m) => {
    if (m.panel !== panel) return;
    const alpha = Math.max(0, (m.until - now) / 650);
    ctx.strokeStyle = `rgba(193, 18, 31, ${alpha})`;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 14, m.y - 14);
    ctx.lineTo(m.x + 14, m.y + 14);
    ctx.moveTo(m.x + 14, m.y - 14);
    ctx.lineTo(m.x - 14, m.y + 14);
    ctx.stroke();
  });

  state.particles = state.particles.filter((p) => now - p.born < p.life * 1000);
  state.particles.forEach((p) => {
    if (p.panel !== panel) return;
    const age = (now - p.born) / 1000;
    const px = p.x + p.vx * age;
    const py = p.y + p.vy * age + 150 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(px, py, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  state.floaters = state.floaters.filter((f) => now - f.born < 1100);
  state.floaters.forEach((f) => {
    if (f.panel !== panel) return;
    const age = (now - f.born) / 1000;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.1);
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255,253,247,0.9)';
    ctx.strokeText(f.text, f.x, f.y - age * 46);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y - age * 46);
    ctx.globalAlpha = 1;
  });
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.phase === 'playing') {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      loseLevel();
    }
    updateHud();
  }
  if (panelCache[0]) {
    ctxLeft.drawImage(panelCache[0], 0, 0);
    ctxRight.drawImage(panelCache[1], 0, 0);
    drawMarkers(ctxLeft, 0, now);
    drawMarkers(ctxRight, 1, now);
    if (state.phase === 'paused') {
      [ctxLeft, ctxRight].forEach((ctx) => {
        ctx.fillStyle = 'rgba(43, 45, 92, 0.55)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fff8ec';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Paused', W / 2, H / 2);
      });
    }
  }
  requestAnimationFrame(frame);
}

// ----------------------------------------------------------------- input
function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

[[canvasLeft, 0], [canvasRight, 1]].forEach(([canvas, panel]) => {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const { x, y } = canvasPoint(canvas, event);
    handleClick(panel, x, y);
  });
});

$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', () => { playClick(); togglePause(); });
$('btn-restart').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
$('btn-sound').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btn-sound').textContent = isMuted() ? 'Sound: off' : 'Sound: on';
  if (!isMuted()) playClick();
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'p' || key === ' ') { event.preventDefault(); togglePause(); }
  else if (key === 'r') startLevel(state.levelIndex);
  else if (/^[1-6]$/.test(key)) {
    const idx = Number(key) - 1;
    if (idx < progress.unlocked) startLevel(idx);
  }
});

// Handle for automated play-testing; harmless in normal play.
window.__doubleTake = {
  state,
  levels: LEVELS,
  startLevel,
  clickAt: handleClick,
  useHint,
  remaining,
};

showMenu();
requestAnimationFrame(frame);
