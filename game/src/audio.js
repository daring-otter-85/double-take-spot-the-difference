// audio.js — tiny WebAudio synth: no sound files, everything is oscillators.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(combo = 1) {
  const base = 660 + Math.min(combo, 8) * 45;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.10);
}

export function playWrong() {
  tone(196, 0, 0.18, 'square', 0.07);
  tone(147, 0.09, 0.24, 'square', 0.07);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.12);
  tone(1174, 0.1, 0.2, 'triangle', 0.12);
}

export function playTick() {
  tone(1046, 0, 0.06, 'sine', 0.06);
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.16));
}

export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.32, 'triangle', 0.14));
}

export function playClick() {
  tone(740, 0, 0.07, 'triangle', 0.08);
}
