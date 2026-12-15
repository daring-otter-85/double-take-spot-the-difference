// paint.js — small flat-illustration primitives shared by every scene.
// All scenes are drawn with code: no image assets anywhere in the game.

export function sky(ctx, top, bottom, w = 640, h = 480) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width = 4) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

// Deterministic pseudo-random from a seed, so both panels share texture.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function speckle(ctx, seed, x, y, w, h, n, color, rMax = 2.2) {
  const rand = rng(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    const r = 0.7 + rand() * rMax;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function cloud(ctx, x, y, s, color = '#ffffff') {
  ellipse(ctx, x, y, 34 * s, 16 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, color);
  ellipse(ctx, x + 2 * s, y - 10 * s, 24 * s, 15 * s, color);
}

export function bird(ctx, x, y, s, color = '#33415c') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function star(ctx, x, y, r, color = '#ffe9a3') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sun(ctx, x, y, r, core = '#ffd93d', rays = 8) {
  ctx.strokeStyle = core;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7));
    ctx.lineTo(x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20));
    ctx.stroke();
  }
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,0.35)');
}

export function tree(ctx, x, y, s, leaf = '#3d9970', trunk = '#7a4a21') {
  rrect(ctx, x - 6 * s, y - 52 * s, 12 * s, 56 * s, 5 * s, trunk);
  circle(ctx, x, y - 92 * s, 40 * s, leaf);
  circle(ctx, x - 32 * s, y - 66 * s, 28 * s, leaf);
  circle(ctx, x + 32 * s, y - 66 * s, 28 * s, leaf);
  circle(ctx, x - 14 * s, y - 104 * s, 22 * s, 'rgba(255,255,255,0.14)');
}

export function pine(ctx, x, y, s, color = '#2d6a4f', snow = false) {
  rrect(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, 3 * s, '#6b4226');
  for (let i = 0; i < 3; i++) {
    const wHalf = (34 - i * 8) * s;
    const baseY = y - 12 * s - i * 30 * s;
    poly(ctx, [[x - wHalf, baseY], [x + wHalf, baseY], [x, baseY - 42 * s]], color);
    if (snow) {
      poly(ctx, [[x - wHalf * 0.55, baseY - 16 * s], [x + wHalf * 0.55, baseY - 16 * s],
        [x, baseY - 42 * s]], 'rgba(255,255,255,0.85)');
    }
  }
}

export function flower(ctx, x, y, s, petal, center = '#ffd93d') {
  line(ctx, x, y, x, y - 16 * s, '#2d6a4f', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5.2 * s, petal);
  }
  circle(ctx, x, y - 20 * s, 4 * s, center);
}

export function house(ctx, x, y, w, h, wall, roof) {
  rrect(ctx, x, y - h, w, h, 4, wall);
  poly(ctx, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - h * 0.55]], roof);
  rrect(ctx, x + w / 2 - 9, y - 34, 18, 34, 7, '#6b4226');
  circle(ctx, x + w / 2 + 5, y - 17, 2.4, '#ffd93d');
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#5b3a1e') {
  rrect(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  rrect(ctx, x, y, w, h, 2, lit ? '#ffe29a' : '#9fc5e8');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.4);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.4);
  if (lit) circle(ctx, x + w / 2, y + h / 2, w * 0.75, 'rgba(255,214,120,0.20)');
}

export function cat(ctx, x, y, s, body = '#f4a259', patch = '#bc4b26') {
  // tail
  ctx.strokeStyle = body;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 20 * s, y - 6 * s);
  ctx.quadraticCurveTo(x + 40 * s, y - 14 * s, x + 38 * s, y - 38 * s);
  ctx.stroke();
  ellipse(ctx, x, y - 12 * s, 24 * s, 15 * s, body);
  circle(ctx, x - 22 * s, y - 26 * s, 14 * s, body);
  poly(ctx, [[x - 34 * s, y - 34 * s], [x - 30 * s, y - 48 * s], [x - 22 * s, y - 38 * s]], body);
  poly(ctx, [[x - 18 * s, y - 38 * s], [x - 12 * s, y - 50 * s], [x - 8 * s, y - 36 * s]], body);
  if (patch) ellipse(ctx, x + 6 * s, y - 18 * s, 11 * s, 8 * s, patch);
  circle(ctx, x - 27 * s, y - 27 * s, 2 * s, '#22223b');
  circle(ctx, x - 17 * s, y - 27 * s, 2 * s, '#22223b');
  ellipse(ctx, x - 22 * s, y - 21 * s, 2.6 * s, 1.8 * s, '#e56b6f');
  line(ctx, x - 36 * s, y - 20 * s, x - 28 * s, y - 20 * s, 'rgba(34,34,59,0.5)', 1.2 * s);
  line(ctx, x - 16 * s, y - 20 * s, x - 8 * s, y - 20 * s, 'rgba(34,34,59,0.5)', 1.2 * s);
}

export function lantern(ctx, x, y, s, color, glow = true) {
  if (glow) circle(ctx, x, y, 30 * s, 'rgba(255,190,90,0.20)');
  line(ctx, x, y - 26 * s, x, y - 16 * s, '#3a2e39', 2 * s);
  ellipse(ctx, x, y, 15 * s, 17 * s, color);
  ellipse(ctx, x, y, 8 * s, 17 * s, 'rgba(255,255,255,0.18)');
  rrect(ctx, x - 7 * s, y - 20 * s, 14 * s, 5 * s, 2 * s, '#8c5a2b');
  rrect(ctx, x - 7 * s, y + 15 * s, 14 * s, 5 * s, 2 * s, '#8c5a2b');
  line(ctx, x, y + 20 * s, x, y + 30 * s, '#e63946', 2.4 * s);
  circle(ctx, x, y + 33 * s, 3 * s, '#ffd93d');
}

export function fish(ctx, x, y, s, color, flip = 1) {
  ellipse(ctx, x, y, 20 * s, 11 * s, color);
  poly(ctx, [[x - flip * 18 * s, y], [x - flip * 32 * s, y - 11 * s],
    [x - flip * 32 * s, y + 11 * s]], color);
  poly(ctx, [[x - flip * 2 * s, y - 9 * s], [x + flip * 8 * s, y - 17 * s],
    [x + flip * 10 * s, y - 7 * s]], 'rgba(255,255,255,0.35)');
  circle(ctx, x + flip * 12 * s, y - 2 * s, 2.6 * s, '#14213d');
  ctx.strokeStyle = 'rgba(20,33,61,0.35)';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.arc(x + flip * 4 * s, y, 8 * s, -1.1, 1.1, flip < 0);
  ctx.stroke();
}

export function bubble(ctx, x, y, r) {
  circle(ctx, x, y, r, 'rgba(200,240,255,0.28)');
  ring(ctx, x, y, r, 'rgba(230,250,255,0.75)', 1.6);
  circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.8)');
}

export function waveRow(ctx, y, color, amp = 5, step = 46, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  for (let x = 8; x < 640; x += step) {
    ctx.beginPath();
    ctx.arc(x + step / 2, y, step / 2 - 4, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  void amp;
}

export function flag(ctx, x, y, s, color) {
  line(ctx, x, y, x, y - 34 * s, '#5b3a1e', 3 * s);
  poly(ctx, [[x, y - 34 * s], [x + 26 * s, y - 27 * s], [x, y - 19 * s]], color);
}

export function gear(ctx, x, y, r, color, teeth = 8, rot = 0) {
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = rot + (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.rotate(a);
    ctx.fillRect(-r * 0.16, -r * 0.22, r * 0.42, r * 0.44);
    ctx.restore();
  }
  circle(ctx, x, y, r, color);
  circle(ctx, x, y, r * 0.42, 'rgba(20,20,40,0.55)');
  circle(ctx, x, y, r * 0.2, color);
}
