// scenes.js — six hand-coded illustrated scenes. Each scene draws itself
// twice: once plain (left panel) and once with its differences applied
// (right panel). A difference is {id, x, y, r, label}; the draw function
// checks `changed.has(id)` at the exact spot where the picture alters.

import {
  sky, circle, ellipse, rrect, poly, line, ring, speckle, cloud, bird,
  star, sun, tree, pine, flower, house, windowPane, cat, lantern, fish,
  bubble, waveRow, flag, gear,
} from './paint.js';

// ---------------------------------------------------------------- harbor
function drawHarbor(ctx, changed) {
  sky(ctx, '#8ecae6', '#fdf0d5');
  sun(ctx, 96, 84, changed.has('sun') ? 26 : 34, changed.has('sun') ? '#fb8500' : '#ffd93d',
    changed.has('sun') ? 6 : 9);
  cloud(ctx, 250, 64, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, 470, 48, 0.8, 'rgba(255,255,255,0.85)');
  cloud(ctx, 560, 110, 0.62, 'rgba(255,255,255,0.8)');
  bird(ctx, 330, 96, 1);
  bird(ctx, 386, 74, 0.8);
  if (!changed.has('bird')) bird(ctx, 292, 128, 0.9);
  bird(ctx, 440, 120, 0.7);

  // distant headland + shore houses
  poly(ctx, [[0, 300], [0, 238], [120, 208], [250, 244], [300, 300]], '#7fb069');
  house(ctx, 34, 268, 62, 52, '#fff3e2', '#c75146');
  windowPane(ctx, 52, 232, 16, 18, changed.has('window'));
  house(ctx, 118, 282, 54, 44, '#e8f4f8', '#457b9d');
  windowPane(ctx, 134, 250, 14, 16, true);
  tree(ctx, 214, 292, 0.72, '#588157');
  tree(ctx, 262, 300, 0.55, '#3d9970');

  // lighthouse on rocks
  poly(ctx, [[478, 322], [520, 272], [588, 272], [632, 322]], '#6c757d');
  poly(ctx, [[500, 322], [540, 288], [596, 322]], '#868e96');
  const band = changed.has('lighthouse') ? '#2a9d8f' : '#e63946';
  poly(ctx, [[528, 276], [572, 276], [566, 196], [534, 196]], '#f8f9fa');
  poly(ctx, [[530, 252], [570, 252], [568, 226], [532, 226]], band);
  poly(ctx, [[533, 206], [567, 206], [566, 196], [534, 196]], band);
  rrect(ctx, 532, 168, 36, 28, 3, '#343a40');
  circle(ctx, 550, 182, 10, '#ffe29a');
  circle(ctx, 550, 182, 22, 'rgba(255,226,154,0.25)');
  poly(ctx, [[526, 168], [574, 168], [550, 140]], '#343a40');
  windowPane(ctx, 542, 258, 14, 16, false);

  // sea
  const sea = ctx.createLinearGradient(0, 300, 0, 480);
  sea.addColorStop(0, '#219ebc');
  sea.addColorStop(1, '#126782');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, 640, 180);
  ellipse(ctx, 96, 330, 60, 7, 'rgba(255,217,61,0.35)');
  ellipse(ctx, 96, 356, 44, 6, 'rgba(255,217,61,0.28)');
  ellipse(ctx, 96, 384, 30, 5, 'rgba(255,217,61,0.22)');
  waveRow(ctx, 338, 'rgba(255,255,255,0.5)');
  waveRow(ctx, 392, 'rgba(255,255,255,0.35)', 5, 58);
  waveRow(ctx, 442, 'rgba(255,255,255,0.28)', 5, 70);

  // big sailboat
  const sail = changed.has('sail') ? '#e63946' : '#ffffff';
  poly(ctx, [[238, 352], [238, 262], [292, 352]], sail);
  poly(ctx, [[230, 352], [230, 282], [192, 352]], '#f1fa8c');
  line(ctx, 234, 258, 234, 360, '#5b3a1e', 5);
  if (!changed.has('flag')) flag(ctx, 234, 292, 0.8, '#e63946');
  poly(ctx, [[176, 360], [306, 360], [282, 388], [200, 388]], '#9d4edd');
  rrect(ctx, 176, 354, 130, 10, 4, '#7b2cbf');
  circle(ctx, 216, 374, 6, '#ffe29a');
  circle(ctx, 242, 374, 6, '#ffe29a');
  circle(ctx, 268, 374, 6, '#ffe29a');
  ellipse(ctx, 241, 396, 74, 7, 'rgba(255,255,255,0.35)');

  // little fishing boat
  poly(ctx, [[392, 404], [392, 348], [428, 404]], '#ffffff');
  line(ctx, 388, 344, 388, 408, '#5b3a1e', 4);
  poly(ctx, [[352, 410], [446, 410], [428, 432], [368, 432]], '#e76f51');
  circle(ctx, 399, 421, 5, '#fff3e2');
  ellipse(ctx, 399, 440, 54, 6, 'rgba(255,255,255,0.3)');

  // buoy + dock crates
  if (!changed.has('buoy')) {
    poly(ctx, [[96, 428], [118, 428], [112, 402], [102, 402]], '#e63946');
    rrect(ctx, 100, 412, 14, 7, 2, '#ffffff');
    circle(ctx, 107, 398, 5, '#ffd93d');
    ellipse(ctx, 107, 434, 24, 5, 'rgba(255,255,255,0.4)');
  }
  rrect(ctx, 0, 448, 640, 32, 0, '#8a5a33');
  for (let x = 0; x < 640; x += 64) line(ctx, x, 448, x, 480, 'rgba(0,0,0,0.18)', 3);
  rrect(ctx, 500, 414, 44, 36, 3, '#bc8a5f');
  line(ctx, 500, 414, 544, 450, 'rgba(91,58,30,0.6)', 3);
  line(ctx, 544, 414, 500, 450, 'rgba(91,58,30,0.6)', 3);
  rrect(ctx, 552, 424, 34, 28, 3, '#a47148');
  ellipse(ctx, 470, 432, 16, 20, '#457b9d');
  rrect(ctx, 454, 420, 32, 6, 3, '#2f5d7c');
  cat(ctx, 596, 448, 0.62, '#495057', null);
}

// ---------------------------------------------------------------- garden
function drawGarden(ctx, changed) {
  sky(ctx, '#a8dadc', '#fef9e7');
  sun(ctx, 566, 72, 30);
  cloud(ctx, 130, 58, 0.95, 'rgba(255,255,255,0.95)');
  cloud(ctx, 350, 44, 0.7, 'rgba(255,255,255,0.85)');
  bird(ctx, 240, 92, 0.8, '#457b9d');
  bird(ctx, 286, 76, 0.65, '#457b9d');

  // rolling hills
  ellipse(ctx, 90, 470, 320, 190, '#95d5b2');
  ellipse(ctx, 580, 490, 340, 210, '#74c69d');
  rrect(ctx, 0, 392, 640, 88, 0, '#52b788');
  speckle(ctx, 41, 0, 398, 640, 76, 130, 'rgba(255,255,255,0.20)');

  // cottage
  rrect(ctx, 196, 196, 210, 150, 6, '#fff8ec');
  poly(ctx, [[178, 202], [424, 202], [301, 108]], '#c75146');
  poly(ctx, [[196, 196], [406, 196], [301, 122]], 'rgba(255,255,255,0.14)');
  rrect(ctx, 356, 116, 30, 58, 3, '#9c6644');
  if (!changed.has('smoke')) {
    circle(ctx, 376, 96, 13, 'rgba(255,255,255,0.9)');
    circle(ctx, 390, 74, 17, 'rgba(255,255,255,0.8)');
    circle(ctx, 410, 48, 21, 'rgba(255,255,255,0.65)');
  } else {
    circle(ctx, 376, 96, 13, 'rgba(255,255,255,0.9)');
  }
  rrect(ctx, 278, 272, 46, 74, 18, '#7f5539');
  circle(ctx, 314, 310, 4, '#ffd93d');
  windowPane(ctx, 222, 238, 38, 42, true);
  windowPane(ctx, 344, 238, 38, 42, !changed.has('curtain'));
  if (changed.has('curtain')) {
    poly(ctx, [[344, 238], [363, 238], [344, 280]], '#ef476f');
    poly(ctx, [[382, 238], [363, 238], [382, 280]], '#ef476f');
  }
  // flower boxes
  rrect(ctx, 218, 284, 46, 12, 3, '#9c6644');
  rrect(ctx, 340, 284, 46, 12, 3, '#9c6644');
  flower(ctx, 230, 290, 0.7, '#ef476f');
  flower(ctx, 244, 290, 0.7, '#ffd166');
  flower(ctx, 352, 290, 0.7, '#8338ec');
  flower(ctx, 368, 290, 0.7, '#ef476f');

  // apple tree
  tree(ctx, 96, 372, 1.25, '#40916c');
  const apples = [[62, 252], [96, 228], [132, 256], [78, 288], [118, 292], [98, 262]];
  apples.forEach(([ax, ay], i) => {
    if (changed.has('apple') && i === 1) return;
    circle(ctx, ax, ay, 8, '#e63946');
    circle(ctx, ax - 2.5, ay - 2.5, 2.6, 'rgba(255,255,255,0.6)');
    ellipse(ctx, ax + 6, ay - 8, 6, 3.4, '#2d6a4f', -0.6);
  });

  // fence
  for (let x = 430; x < 632; x += 34) {
    if (changed.has('fence') && x === 532) continue;
    rrect(ctx, x, 318, 12, 62, 4, '#e9dcc9');
    poly(ctx, [[x, 320], [x + 12, 320], [x + 6, 306]], '#e9dcc9');
  }
  rrect(ctx, 424, 334, 214, 9, 4, '#d9c7a7');
  rrect(ctx, 424, 360, 214, 9, 4, '#d9c7a7');

  // path + flower beds
  poly(ctx, [[282, 480], [320, 480], [310, 348], [292, 348]], '#e9dcc9');
  ellipse(ctx, 300, 392, 17, 8, '#d9c7a7');
  ellipse(ctx, 301, 428, 20, 9, '#d9c7a7');
  ellipse(ctx, 300, 462, 24, 10, '#d9c7a7');
  const bed = ['#ef476f', '#ffd166', '#8338ec', '#ff8fa3', '#4cc9f0'];
  for (let i = 0; i < 9; i++) {
    const fx = 36 + i * 26;
    flower(ctx, fx, 452 - (i % 3) * 8, 1, bed[i % bed.length]);
  }
  for (let i = 0; i < 7; i++) {
    const fx = 420 + i * 30;
    const petal = changed.has('flower') && i === 3 ? '#4361ee' : bed[(i + 2) % bed.length];
    flower(ctx, fx, 446 - (i % 2) * 10, 1, petal);
  }

  // cat, watering can, butterfly, beehive
  cat(ctx, 470, 404, 1, '#f4a259', changed.has('catpatch') ? null : '#bc4b26');
  const can = changed.has('can') ? '#e63946' : '#2a9d8f';
  rrect(ctx, 150, 404, 40, 30, 6, can);
  poly(ctx, [[150, 412], [124, 396], [128, 388], [152, 402]], can);
  circle(ctx, 126, 392, 6, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(170, 402, 15, Math.PI, 0);
  ctx.stroke();
  const wing = changed.has('butterfly') ? '#ffd166' : '#8338ec';
  ellipse(ctx, 512, 196, 13, 8, wing, -0.6);
  ellipse(ctx, 538, 196, 13, 8, wing, 0.6);
  ellipse(ctx, 516, 212, 10, 7, wing, 0.5);
  ellipse(ctx, 534, 212, 10, 7, wing, -0.5);
  ellipse(ctx, 525, 204, 3.4, 12, '#22223b');
  circle(ctx, 525, 190, 4.5, '#22223b');
  rrect(ctx, 52, 356, 40, 12, 5, '#e9c46a');
  rrect(ctx, 56, 368, 32, 12, 5, '#f4a261');
  rrect(ctx, 60, 380, 24, 12, 5, '#e9c46a');
  circle(ctx, 72, 374, 4.5, '#6b4226');
}

// ---------------------------------------------------------------- market
function drawMarket(ctx, changed) {
  sky(ctx, '#1d3557', '#3a506b');
  // moon + stars
  circle(ctx, 566, 66, 30, '#f1fa8c');
  circle(ctx, 554, 58, 7, 'rgba(190,180,90,0.5)');
  if (!changed.has('moonspot')) circle(ctx, 578, 78, 5, 'rgba(190,180,90,0.5)');
  const stars = [[40, 40], [110, 78], [180, 34], [250, 66], [330, 30], [410, 58], [470, 30], [70, 130], [300, 104]];
  stars.forEach(([sx, sy], i) => {
    if (changed.has('star') && i === 4) return;
    star(ctx, sx, sy, 6 + (i % 3) * 2);
  });

  // rooftops silhouette
  poly(ctx, [[0, 190], [0, 120], [90, 84], [180, 120], [180, 190]], '#24344e');
  poly(ctx, [[440, 190], [440, 108], [540, 70], [640, 108], [640, 190]], '#24344e');
  windowPane(ctx, 56, 128, 22, 26, true, '#16233a');
  windowPane(ctx, 512, 118, 22, 26, !changed.has('window'), '#16233a');
  if (!changed.has('roofcat')) cat(ctx, 118, 96, 0.66, '#0f1c2e', null);

  // lantern strings
  const stringCols = ['#e63946', '#ffd166', '#06d6a0', '#ef476f', '#4cc9f0'];
  for (let row = 0; row < 2; row++) {
    const y0 = 128 + row * 62;
    ctx.strokeStyle = 'rgba(10,16,30,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(320, y0 + 52, 646, y0 - 8);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const lx = -6 + t * 652;
      const ly = y0 + Math.sin(t * Math.PI) * 40 - t * 8 + 16;
      let col = stringCols[(i + row * 2) % stringCols.length];
      if (changed.has('lantern') && row === 0 && i === 3) col = '#8338ec';
      lantern(ctx, lx, ly, 0.78, col);
    }
  }

  // ground
  rrect(ctx, 0, 404, 640, 76, 0, '#2b2d42');
  speckle(ctx, 7, 0, 410, 640, 64, 90, 'rgba(255,255,255,0.10)');
  ellipse(ctx, 320, 446, 210, 20, 'rgba(255,190,90,0.13)');

  // three stalls
  const stalls = [
    { x: 26, awn: '#e63946', sign: '★' },
    { x: 232, awn: '#2a9d8f', sign: '♥' },
    { x: 438, awn: '#f4a261', sign: '☀' },
  ];
  stalls.forEach((stall, si) => {
    const { x } = stall;
    rrect(ctx, x + 8, 300, 12, 112, 4, '#6b4226');
    rrect(ctx, x + 156, 300, 12, 112, 4, '#6b4226');
    // awning with stripes
    for (let i = 0; i < 6; i++) {
      const stripe = i % 2 === 0 ? stall.awn : '#fff8ec';
      const alt = changed.has('awning') && si === 1 && i === 2 ? '#ffd166' : stripe;
      poly(ctx, [[x + i * 30, 262], [x + i * 30 + 30, 262],
        [x + i * 30 + 38, 306], [x + i * 30 - 8, 306]], alt);
    }
    for (let i = 0; i < 6; i++) {
      circle(ctx, x + i * 30 + 15, 306, 15, i % 2 === 0 ? stall.awn : '#fff8ec');
    }
    // counter + sign
    rrect(ctx, x + 4, 368, 168, 44, 5, '#8a5a33');
    rrect(ctx, x + 4, 362, 168, 12, 5, '#a47148');
    rrect(ctx, x + 58, 314, 60, 34, 6, '#fff3e2');
    ctx.fillStyle = '#c75146';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    const glyph = changed.has('sign') && si === 2 ? '☾' : stall.sign;
    ctx.fillText(glyph, x + 88, 340);
    // goods
    if (si === 0) {
      for (let i = 0; i < 5; i++) circle(ctx, x + 30 + i * 24, 356, 11, '#e63946');
      for (let i = 0; i < 4; i++) circle(ctx, x + 42 + i * 24, 340, 11, '#f4845f');
      if (!changed.has('apples')) circle(ctx, x + 66, 324, 11, '#e63946');
    } else if (si === 1) {
      for (let i = 0; i < 4; i++) {
        ellipse(ctx, x + 34 + i * 36, 350, 15, 12, '#ffd166');
        line(ctx, x + 34 + i * 36, 338, x + 38 + i * 36, 330, '#2d6a4f', 3);
      }
      rrect(ctx, x + 20, 358, 136, 10, 4, '#6b4226');
    } else {
      const jarCols = ['#8338ec', '#06d6a0', '#ef476f', '#4cc9f0'];
      jarCols.forEach((jc, i) => {
        rrect(ctx, x + 22 + i * 38, 326, 26, 36, 7, jc);
        rrect(ctx, x + 27 + i * 38, 318, 16, 10, 3, '#e9c46a');
      });
    }
  });

  // crates + a cat in front
  rrect(ctx, 196, 420, 40, 32, 3, '#bc8a5f');
  rrect(ctx, 404, 426, 34, 28, 3, '#a47148');
  cat(ctx, 330, 452, 0.8, '#e9dcc9', '#8d6e63');
}

// ---------------------------------------------------------------- alpine
function drawAlpine(ctx, changed) {
  sky(ctx, '#bde0fe', '#f8f9fa');
  sun(ctx, 82, 76, 30, '#ffd93d', 9);
  if (!changed.has('cloud')) cloud(ctx, 300, 62, 0.9, 'rgba(255,255,255,0.95)');
  cloud(ctx, 520, 92, 0.72, 'rgba(255,255,255,0.9)');
  bird(ctx, 420, 70, 0.75, '#4361ee');

  // mountains
  poly(ctx, [[-20, 320], [150, 110], [320, 320]], '#8d99ae');
  poly(ctx, [[104, 168], [150, 110], [196, 168], [168, 150], [150, 172], [130, 150]], '#ffffff');
  poly(ctx, [[230, 320], [430, 84], [640, 320]], '#6c7a96');
  poly(ctx, [[372, 152], [430, 84], [488, 152], [456, 132], [430, 160], [402, 132]], '#ffffff');
  if (!changed.has('peakflag')) flag(ctx, 430, 118, 0.9, '#e63946');
  poly(ctx, [[470, 320], [580, 180], [680, 320]], '#8d99ae');
  poly(ctx, [[548, 220], [580, 180], [612, 220], [592, 206], [580, 226], [566, 206]], '#ffffff');

  // snow field + frozen pond
  rrect(ctx, 0, 318, 640, 162, 0, '#eef6fb');
  ellipse(ctx, 150, 356, 230, 44, '#ffffff');
  ellipse(ctx, 520, 380, 240, 54, '#ffffff');
  ellipse(ctx, 470, 438, 128, 30, '#a9d6e5');
  ellipse(ctx, 470, 434, 104, 22, '#cdeef7');
  line(ctx, 404, 438, 470, 430, 'rgba(255,255,255,0.8)', 3);
  line(ctx, 470, 430, 536, 442, 'rgba(255,255,255,0.8)', 3);
  speckle(ctx, 99, 0, 330, 640, 140, 120, 'rgba(140,180,220,0.35)');

  // pines
  pine(ctx, 52, 356, 1.05, '#2d6a4f', true);
  pine(ctx, 104, 372, 0.8, '#40916c', true);
  pine(ctx, 596, 360, 1.1, '#2d6a4f', !changed.has('pinesnow'));
  pine(ctx, 548, 378, 0.78, '#40916c', true);

  // cabin
  rrect(ctx, 218, 292, 180, 104, 6, '#9c6644');
  for (let y = 308; y < 396; y += 18) line(ctx, 218, y, 398, y, 'rgba(80,45,20,0.45)', 3);
  poly(ctx, [[196, 300], [420, 300], [308, 216]], '#7f5539');
  poly(ctx, [[196, 300], [420, 300], [308, 216], [308, 238], [392, 300]], 'rgba(255,255,255,0.0)');
  poly(ctx, [[252, 258], [364, 258], [308, 216]], '#ffffff');
  rrect(ctx, 352, 222, 26, 52, 3, '#6b4226');
  if (!changed.has('smoke')) {
    circle(ctx, 368, 202, 12, 'rgba(255,255,255,0.92)');
    circle(ctx, 384, 180, 16, 'rgba(255,255,255,0.8)');
    circle(ctx, 404, 154, 20, 'rgba(255,255,255,0.62)');
  }
  // icicles
  for (let i = 0; i < 7; i++) {
    if (changed.has('icicle') && i === 3) continue;
    const ix = 224 + i * 28;
    poly(ctx, [[ix, 300], [ix + 10, 300], [ix + 5, 322 + (i % 3) * 6]], '#cdeef7');
  }
  rrect(ctx, 288, 330, 42, 66, 16, '#5b3a1e');
  circle(ctx, 320, 364, 3.6, '#ffd93d');
  ring(ctx, 309, 344, 11, '#2d6a4f', 5);
  circle(ctx, 309, 333, 3.4, '#e63946');
  windowPane(ctx, 238, 326, 32, 36, true);
  windowPane(ctx, 348, 326, 32, 36, !changed.has('window'));

  // snowman
  circle(ctx, 140, 420, 34, '#ffffff');
  circle(ctx, 140, 368, 24, '#ffffff');
  circle(ctx, 140, 332, 17, '#ffffff');
  ring(ctx, 140, 420, 34, 'rgba(140,180,220,0.4)', 2);
  const scarf = changed.has('scarf') ? '#2a9d8f' : '#e63946';
  rrect(ctx, 120, 344, 40, 11, 5, scarf);
  rrect(ctx, 150, 352, 11, 30, 5, scarf);
  rrect(ctx, 124, 306, 32, 9, 4, '#22223b');
  rrect(ctx, 130, 282, 20, 26, 3, '#22223b');
  circle(ctx, 134, 330, 2.6, '#22223b');
  circle(ctx, 147, 330, 2.6, '#22223b');
  poly(ctx, [[140, 334], [162, 338], [140, 341]], '#f4845f');
  circle(ctx, 140, 366, 3.4, '#22223b');
  circle(ctx, 140, 382, 3.4, '#22223b');
  line(ctx, 118, 366, 88, 344, '#7a4a21', 4);
  line(ctx, 162, 366, 192, 348, '#7a4a21', 4);

  // sled + deer silhouette
  const sled = changed.has('sled') ? '#4361ee' : '#e63946';
  rrect(ctx, 232, 434, 76, 10, 5, sled);
  rrect(ctx, 244, 420, 10, 16, 3, '#8a5a33');
  rrect(ctx, 288, 420, 10, 16, 3, '#8a5a33');
  ctx.strokeStyle = '#6c757d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(224, 456);
  ctx.lineTo(316, 456);
  ctx.quadraticCurveTo(330, 456, 328, 444);
  ctx.stroke();
  const deer = '#8a5a33';
  ellipse(ctx, 560, 322, 26, 15, deer);
  line(ctx, 580, 312, 592, 292, deer, 9);
  ellipse(ctx, 596, 288, 12, 8, deer, -0.4);
  line(ctx, 592, 282, 584, 262, deer, 3.4);
  line(ctx, 584, 262, 574, 256, deer, 3);
  if (!changed.has('antler')) {
    line(ctx, 600, 282, 606, 260, deer, 3.4);
    line(ctx, 606, 260, 616, 254, deer, 3);
  }
  line(ctx, 544, 334, 540, 358, deer, 5);
  line(ctx, 574, 334, 578, 358, deer, 5);
  circle(ctx, 600, 286, 2.2, '#22223b');
}

// ------------------------------------------------------------------ reef
function drawReef(ctx, changed) {
  const water = ctx.createLinearGradient(0, 0, 0, 480);
  water.addColorStop(0, '#48cae4');
  water.addColorStop(0.6, '#0096c7');
  water.addColorStop(1, '#023e8a');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, 640, 480);
  // light rays
  ctx.fillStyle = 'rgba(255,255,220,0.13)';
  [[60, 150], [210, 320], [400, 500]].forEach(([a, b]) => {
    poly(ctx, [[a, 0], [a + 56, 0], [b, 480], [b - 90, 480]], 'rgba(255,255,220,0.10)');
  });
  waveRow(ctx, 26, 'rgba(255,255,255,0.55)', 5, 52, 4);
  speckle(ctx, 55, 0, 40, 640, 380, 90, 'rgba(255,255,255,0.25)');

  // sand
  ellipse(ctx, 320, 540, 430, 120, '#f4e3b2');
  speckle(ctx, 21, 0, 430, 640, 46, 80, 'rgba(190,150,80,0.5)');

  // seaweed
  const weed = (x, h, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 462);
    ctx.quadraticCurveTo(x - 16, 462 - h * 0.55, x + 6, 462 - h);
    ctx.stroke();
  };
  weed(48, 130, '#2d6a4f');
  weed(76, changed.has('seaweed') ? 74 : 164, '#40916c');
  weed(586, 148, '#2d6a4f');
  weed(612, 108, '#52b788');

  // corals
  const coral = (x, y, s, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 10 * s;
    ctx.lineCap = 'round';
    const branch = (bx, by, len, ang, depth) => {
      if (depth === 0) { circle(ctx, bx, by, 5 * s, col); return; }
      const nx = bx + Math.cos(ang) * len;
      const ny = by + Math.sin(ang) * len;
      line(ctx, bx, by, nx, ny, col, 8 * s * (depth / 3));
      branch(nx, ny, len * 0.72, ang - 0.5, depth - 1);
      branch(nx, ny, len * 0.72, ang + 0.45, depth - 1);
    };
    branch(x, y, 34 * s, -Math.PI / 2, 3);
  };
  coral(140, 462, 1, '#ff7b9c');
  coral(508, 464, 0.85, changed.has('coral') ? '#8338ec' : '#ff9e6d');
  ellipse(ctx, 210, 452, 34, 20, '#c77dff');
  ellipse(ctx, 438, 456, 28, 16, '#ffafcc');
  for (let i = 0; i < 6; i++) circle(ctx, 192 + i * 8, 444 - (i % 2) * 6, 4, 'rgba(255,255,255,0.5)');

  // treasure chest + clam
  rrect(ctx, 282, 420, 84, 44, 6, '#7f5539');
  if (changed.has('chest')) {
    poly(ctx, [[282, 422], [366, 422], [352, 392], [296, 392]], '#9c6644');
    circle(ctx, 306, 414, 9, '#ffd93d');
    circle(ctx, 326, 408, 10, '#ffe29a');
    circle(ctx, 346, 414, 9, '#ffd93d');
    star(ctx, 326, 396, 8, '#fff3b0');
  } else {
    ctx.fillStyle = '#9c6644';
    ctx.beginPath();
    ctx.arc(324, 422, 42, Math.PI, 0);
    ctx.fill();
  }
  rrect(ctx, 316, 416, 16, 22, 4, '#e9c46a');
  circle(ctx, 324, 427, 4, '#7f5539');
  ellipse(ctx, 128, 444, 30, 15, '#f2cc8f');
  if (!changed.has('clam')) {
    ellipse(ctx, 128, 428, 30, 14, '#e07a5f', -0.35);
    circle(ctx, 128, 438, 9, '#ffffff');
    circle(ctx, 125, 435, 3, 'rgba(180,220,255,0.9)');
  } else {
    ellipse(ctx, 128, 438, 30, 14, '#e07a5f');
  }

  // starfish
  const starfish = (x, y, col) => {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      ellipse(ctx, x + Math.cos(a) * 14, y + Math.sin(a) * 14, 13, 7, col, a);
    }
    circle(ctx, x, y, 9, col);
    circle(ctx, x, y, 3, 'rgba(255,255,255,0.6)');
  };
  starfish(226, 448, changed.has('starfish') ? '#4361ee' : '#ff9e6d');
  starfish(560, 452, '#ef476f');

  // turtle
  ellipse(ctx, 452, 150, 52, 34, '#40916c');
  ellipse(ctx, 452, 146, 42, 27, '#74c69d');
  circle(ctx, 438, 138, 10, '#40916c');
  circle(ctx, 464, 152, 9, changed.has('turtlespot') ? '#ffd166' : '#40916c');
  circle(ctx, 452, 162, 8, '#40916c');
  circle(ctx, 512, 138, 15, '#95d5b2');
  circle(ctx, 517, 134, 2.6, '#14213d');
  ellipse(ctx, 418, 182, 18, 9, '#95d5b2', 0.7);
  ellipse(ctx, 488, 184, 18, 9, '#95d5b2', -0.7);
  ellipse(ctx, 404, 132, 15, 8, '#95d5b2', -0.6);

  // fish school + hero fish
  fish(ctx, 150, 128, 1.15, changed.has('fishcolor') ? '#8338ec' : '#ffd166');
  fish(ctx, 238, 96, 0.8, '#ef476f');
  fish(ctx, 300, 150, 0.7, '#4cc9f0');
  if (!changed.has('smallfish')) fish(ctx, 96, 196, 0.62, '#06d6a0');
  fish(ctx, 540, 252, 0.95, '#f4845f', -1);
  fish(ctx, 452, 300, 0.66, '#ffd166', -1);
  fish(ctx, 170, 300, 0.78, '#c77dff');

  // jellyfish
  const jelly = (x, y, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, 24, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 10, y + 2);
      ctx.quadraticCurveTo(x + i * 10 - 7, y + 24, x + i * 10 + 4, y + 46);
      ctx.stroke();
    }
    circle(ctx, x - 8, y - 12, 4, 'rgba(255,255,255,0.55)');
  };
  jelly(330, 232, changed.has('jelly') ? '#4cc9f0' : '#ffafcc');
  jelly(76, 300, '#cdb4db');

  // bubbles
  bubble(ctx, 196, 210, 9);
  bubble(ctx, 214, 176, 6);
  if (!changed.has('bubble')) bubble(ctx, 232, 140, 12);
  bubble(ctx, 520, 330, 8);
  bubble(ctx, 540, 296, 5.5);
}

// ------------------------------------------------------------ observatory
function drawObservatory(ctx, changed) {
  sky(ctx, '#2b2d5c', '#7b5ea7');
  ellipse(ctx, 320, 500, 460, 150, '#3d348b');
  const stars = [[36, 44], [104, 96], [168, 36], [238, 78], [318, 30], [398, 66], [472, 34], [548, 88], [606, 40], [70, 168], [580, 168]];
  stars.forEach(([sx, sy], i) => {
    if (changed.has('star') && i === 5) return;
    star(ctx, sx, sy, 5 + (i % 3) * 2.2);
  });
  // moon (phase changes)
  circle(ctx, 96, 92, 32, '#f6f0d8');
  circle(ctx, 84, 82, 6, 'rgba(180,170,130,0.55)');
  circle(ctx, 108, 104, 5, 'rgba(180,170,130,0.55)');
  if (changed.has('moon')) circle(ctx, 116, 80, 27, '#4a3f7d');
  // ringed planet
  circle(ctx, 540, 120, 22, '#f4a261');
  ellipse(ctx, 540, 112, 22, 8, '#e76f51');
  ctx.strokeStyle = changed.has('ring') ? '#4cc9f0' : '#ffe29a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(540, 124, 42, 12, -0.28, 0, Math.PI * 2);
  ctx.stroke();
  // small planet + balloon
  circle(ctx, 440, 168, 13, '#90e0ef');
  ellipse(ctx, 436, 163, 13, 5, '#48cae4');
  const balloon = changed.has('balloon') ? '#06d6a0' : '#ef476f';
  ellipse(ctx, 168, 150, 24, 29, balloon);
  poly(ctx, [[162, 178], [174, 178], [168, 188]], balloon);
  rrect(ctx, 158, 196, 20, 15, 3, '#9c6644');
  line(ctx, 160, 186, 160, 196, '#e9dcc9', 2);
  line(ctx, 176, 186, 176, 196, '#e9dcc9', 2);
  ellipse(ctx, 159, 138, 7, 12, 'rgba(255,255,255,0.35)', -0.4);

  // ground + fence + pines
  rrect(ctx, 0, 404, 640, 76, 0, '#2f2763');
  speckle(ctx, 31, 0, 412, 640, 60, 70, 'rgba(255,255,255,0.16)');
  pine(ctx, 56, 420, 1.15, '#1b4332');
  pine(ctx, 600, 424, 1.25, '#1b4332');
  pine(ctx, 548, 432, 0.85, '#245c44');
  for (let x = 96; x < 220; x += 26) rrect(ctx, x, 396, 9, 40, 4, '#574b90');
  rrect(ctx, 92, 406, 136, 7, 3, '#574b90');
  for (let x = 430; x < 540; x += 26) rrect(ctx, x, 396, 9, 40, 4, '#574b90');
  rrect(ctx, 426, 406, 120, 7, 3, '#574b90');

  // tower
  rrect(ctx, 252, 238, 140, 196, 8, '#e8dff5');
  rrect(ctx, 252, 238, 140, 196, 8, 'rgba(90,70,160,0.10)');
  for (let y = 268; y < 430; y += 34) line(ctx, 252, y, 392, y, 'rgba(90,70,160,0.22)', 3);
  rrect(ctx, 300, 362, 44, 72, 18, '#5a3d99');
  circle(ctx, 334, 400, 3.6, '#ffd93d');
  windowPane(ctx, 272, 292, 30, 38, true, '#4a3f7d');
  windowPane(ctx, 344, 292, 30, 38, !changed.has('window'), '#4a3f7d');

  // clock
  circle(ctx, 322, 262, 27, '#fff8ec');
  ring(ctx, 322, 262, 27, '#5a3d99', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 322 + Math.cos(a) * 20, 262 + Math.sin(a) * 20, 2, '#5a3d99');
  }
  const hourA = changed.has('clock') ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.9;
  const minA = changed.has('clock') ? -Math.PI / 2 + 5.4 : -Math.PI / 2 + 3.6;
  line(ctx, 322, 262, 322 + Math.cos(hourA) * 13, 262 + Math.sin(hourA) * 13, '#22223b', 4.4);
  line(ctx, 322, 262, 322 + Math.cos(minA) * 19, 262 + Math.sin(minA) * 19, '#e63946', 3.2);
  circle(ctx, 322, 262, 3.4, '#22223b');

  // dome + telescope
  ctx.fillStyle = '#8e7cc3';
  ctx.beginPath();
  ctx.arc(322, 240, 86, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(322, 240, 86 - Math.abs(i) * 4, Math.PI * (0.5 + i * 0.16), Math.PI * (0.5 + i * 0.16) + 0.001);
    ctx.stroke();
  }
  rrect(ctx, 232, 232, 180, 14, 6, '#5a3d99');
  const tilt = changed.has('telescope') ? -0.18 : -0.62;
  ctx.save();
  ctx.translate(322, 196);
  ctx.rotate(tilt);
  rrect(ctx, -14, -13, 128, 26, 12, '#e9c46a');
  rrect(ctx, 96, -17, 22, 34, 8, '#c75146');
  rrect(ctx, -34, -8, 22, 16, 7, '#457b9d');
  circle(ctx, 114, 0, 9, '#bde0fe');
  ctx.restore();
  poly(ctx, [[322, 206], [296, 240], [348, 240]], '#4a3f7d');

  // gears on the wall + flag + owl
  gear(ctx, 232, 330, 26, changed.has('gear') ? '#06d6a0' : '#e9c46a', 8, 0.3);
  gear(ctx, 412, 356, 20, '#f4a261', 8, 0.9);
  gear(ctx, 404, 300, 14, '#90e0ef', 7, 0.1);
  if (!changed.has('flag')) flag(ctx, 322, 176, 0.85, '#ef476f');
  // owl on fence post
  ellipse(ctx, 206, 372, 17, 21, '#9c6644');
  ellipse(ctx, 206, 378, 11, 14, '#e9dcc9');
  circle(ctx, 199, 360, 7.5, '#fff8ec');
  circle(ctx, 213, 360, 7.5, '#fff8ec');
  if (changed.has('owl')) {
    line(ctx, 194, 360, 204, 360, '#22223b', 2.6);
    line(ctx, 208, 360, 218, 360, '#22223b', 2.6);
  } else {
    circle(ctx, 199, 360, 3.2, '#22223b');
    circle(ctx, 213, 360, 3.2, '#22223b');
  }
  poly(ctx, [[202, 366], [210, 366], [206, 372]], '#f4845f');
  poly(ctx, [[192, 348], [196, 336], [202, 348]], '#9c6644');
  poly(ctx, [[210, 348], [216, 336], [220, 348]], '#9c6644');
  lantern(ctx, 452, 372, 0.8, '#ffd166');
  lantern(ctx, 120, 372, 0.8, '#ef476f');
}

// ----------------------------------------------------------------- levels
export const LEVELS = [
  {
    name: 'Harbor at Dawn', draw: drawHarbor, seconds: 120,
    blurb: 'Sails, gulls and one very proud lighthouse.',
    diffs: [
      { id: 'sun', x: 96, y: 84, r: 52, label: 'The sun shrank and turned orange' },
      { id: 'bird', x: 292, y: 128, r: 34, label: 'A gull flew away' },
      { id: 'window', x: 60, y: 241, r: 34, label: 'A cottage window lit up' },
      { id: 'lighthouse', x: 550, y: 239, r: 44, label: 'The lighthouse stripes changed colour' },
      { id: 'sail', x: 262, y: 308, r: 52, label: 'The big sail turned red' },
      { id: 'flag', x: 244, y: 278, r: 36, label: 'The boat flag vanished' },
      { id: 'buoy', x: 107, y: 414, r: 38, label: 'The buoy sank' },
    ],
  },
  {
    name: 'Cottage Garden', draw: drawGarden, seconds: 135,
    blurb: 'Apples, a cat with secrets, and chimney smoke.',
    diffs: [
      { id: 'smoke', x: 394, y: 70, r: 48, label: 'Two smoke puffs drifted off' },
      { id: 'apple', x: 96, y: 228, r: 34, label: 'An apple was picked' },
      { id: 'curtain', x: 363, y: 259, r: 40, label: 'Pink curtains appeared' },
      { id: 'fence', x: 538, y: 340, r: 38, label: 'A fence plank went missing' },
      { id: 'butterfly', x: 525, y: 204, r: 38, label: 'The butterfly changed its wings' },
      { id: 'catpatch', x: 476, y: 386, r: 40, label: "The cat lost its patch" },
      { id: 'can', x: 160, y: 410, r: 42, label: 'The watering can turned red' },
      { id: 'flower', x: 510, y: 424, r: 36, label: 'One flower bloomed blue' },
    ],
  },
  {
    name: 'Lantern Night Market', draw: drawMarket, seconds: 150,
    blurb: 'Eight secrets hiding between the stalls.',
    diffs: [
      { id: 'star', x: 330, y: 30, r: 32, label: 'A star went out' },
      { id: 'moonspot', x: 578, y: 78, r: 34, label: 'A moon spot faded' },
      { id: 'roofcat', x: 112, y: 84, r: 40, label: 'The roof cat slipped away' },
      { id: 'window', x: 523, y: 131, r: 36, label: 'A window went dark' },
      { id: 'lantern', x: 312, y: 196, r: 40, label: 'One lantern turned purple' },
      { id: 'awning', x: 307, y: 284, r: 42, label: 'An awning stripe changed' },
      { id: 'apples', x: 92, y: 324, r: 36, label: 'The top apple was sold' },
      { id: 'sign', x: 526, y: 331, r: 40, label: 'The stall sign changed its symbol' },
    ],
  },
  {
    name: 'Alpine Cabin', draw: drawAlpine, seconds: 160,
    blurb: 'Snow, smoke and a snowman with style.',
    diffs: [
      { id: 'cloud', x: 300, y: 62, r: 52, label: 'A cloud floated away' },
      { id: 'peakflag', x: 442, y: 100, r: 38, label: 'The summit flag is gone' },
      { id: 'smoke', x: 388, y: 178, r: 46, label: 'The chimney smoke stopped' },
      { id: 'icicle', x: 313, y: 312, r: 34, label: 'An icicle melted' },
      { id: 'window', x: 364, y: 344, r: 38, label: 'A cabin window went dark' },
      { id: 'scarf', x: 140, y: 358, r: 42, label: "The snowman's scarf changed colour" },
      { id: 'sled', x: 270, y: 438, r: 48, label: 'The sled turned blue' },
      { id: 'pinesnow', x: 596, y: 300, r: 52, label: 'Snow slid off the tall pine' },
      { id: 'antler', x: 606, y: 268, r: 38, label: 'The deer lost an antler' },
    ],
  },
  {
    name: 'Coral Reef', draw: drawReef, seconds: 175,
    blurb: 'Ten differences under the waves.',
    diffs: [
      { id: 'fishcolor', x: 150, y: 128, r: 44, label: 'The big fish turned purple' },
      { id: 'smallfish', x: 96, y: 196, r: 38, label: 'A little fish swam off' },
      { id: 'bubble', x: 232, y: 140, r: 36, label: 'A bubble popped' },
      { id: 'turtlespot', x: 464, y: 152, r: 40, label: 'A turtle spot turned gold' },
      { id: 'jelly', x: 330, y: 238, r: 46, label: 'The jellyfish turned blue' },
      { id: 'seaweed', x: 76, y: 330, r: 48, label: 'The seaweed got trimmed' },
      { id: 'clam', x: 128, y: 436, r: 42, label: 'The clam closed on its pearl' },
      { id: 'starfish', x: 226, y: 448, r: 40, label: 'A starfish turned blue' },
      { id: 'chest', x: 324, y: 406, r: 52, label: 'The treasure chest opened' },
      { id: 'coral', x: 508, y: 420, r: 50, label: 'The coral turned purple' },
    ],
  },
  {
    name: 'Clockwork Observatory', draw: drawObservatory, seconds: 190,
    blurb: 'The final hunt: gears, owls and a wandering clock.',
    diffs: [
      { id: 'moon', x: 96, y: 92, r: 50, label: 'The moon changed its phase' },
      { id: 'star', x: 398, y: 66, r: 34, label: 'A star blinked out' },
      { id: 'ring', x: 540, y: 124, r: 52, label: "The planet's ring turned blue" },
      { id: 'balloon', x: 168, y: 164, r: 46, label: 'The balloon turned green' },
      { id: 'flag', x: 332, y: 158, r: 38, label: 'The dome flag vanished' },
      { id: 'telescope', x: 380, y: 168, r: 58, label: 'The telescope swung round' },
      { id: 'clock', x: 322, y: 262, r: 42, label: 'The clock tells a different time' },
      { id: 'window', x: 359, y: 311, r: 38, label: 'A tower window went dark' },
      { id: 'gear', x: 232, y: 330, r: 42, label: 'A gear changed colour' },
      { id: 'owl', x: 206, y: 364, r: 40, label: 'The owl fell asleep' },
    ],
  },
];
