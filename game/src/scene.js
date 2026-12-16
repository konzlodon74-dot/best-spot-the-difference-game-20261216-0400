// Scene renderer: draws the conservatory as inline SVG from level data.
// The twin panel flips the nine difference slots, everything else is identical.
const P = (pts, fill, extra = '') => `<polygon points="${pts}" fill="${fill}" ${extra}/>`;
const C = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const E = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const R = (x, y, w, h, fill, rx = 4, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;

function leaves(x, y, s, c1, c2, n = 7) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = -160 + i * (140 / Math.max(1, n - 1));
    const rad = (a * Math.PI) / 180;
    const tx = x + Math.cos(rad) * 52 * s, ty = y + Math.sin(rad) * 52 * s;
    out += `<path d="M${x} ${y} Q${(x + tx) / 2 + 12 * s} ${(y + ty) / 2 - 14 * s} ${tx} ${ty} Q${(x + tx) / 2 - 6 * s} ${(y + ty) / 2 + 8 * s} ${x} ${y}" fill="${i % 2 ? c1 : c2}"/>`;
  }
  return out;
}
function flower(x, y, r, petal, core = '#ffe14d') {
  let out = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    out += C(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.85, petal);
  }
  return out + C(x, y, r * 0.7, core);
}
function potted(x, y, s, lv, bloom) {
  return leaves(x, y - 18 * s, s, lv.leaf, lv.leaf2, 6)
    + flower(x - 24 * s, y - 52 * s, 9 * s, bloom) + flower(x + 20 * s, y - 66 * s, 10 * s, bloom)
    + flower(x, y - 38 * s, 8 * s, bloom)
    + P(`${x - 26 * s},${y} ${x + 26 * s},${y} ${x + 19 * s},${y + 38 * s} ${x - 19 * s},${y + 38 * s}`, '#b5651d')
    + R(x - 29 * s, y - 8 * s, 58 * s, 12 * s, '#8d4e12', 4);
}
function lamp(x, y, color) {
  return `<line x1="${x}" y1="0" x2="${x}" y2="${y - 26}" stroke="#2b2b2b" stroke-width="4"/>`
    + C(x, y, 42, color, 'opacity="0.28"') + C(x, y, 26, color, 'opacity="0.45"')
    + P(`${x - 30},${y - 8} ${x + 30},${y - 8} ${x + 16},${y - 34} ${x - 16},${y - 34}`, '#37474f')
    + C(x, y + 8, 15, color) + R(x - 4, y + 20, 8, 12, '#37474f', 3);
}
function butterfly(x, y, wing) {
  return E(x - 17, y - 8, 19, 12, wing, 'transform="rotate(-28 ' + (x - 17) + ' ' + (y - 8) + ')"')
    + E(x + 17, y - 8, 19, 12, wing, 'transform="rotate(28 ' + (x + 17) + ' ' + (y - 8) + ')"')
    + E(x - 13, y + 12, 14, 9, wing, 'opacity="0.75"') + E(x + 13, y + 12, 14, 9, wing, 'opacity="0.75"')
    + E(x, y, 5, 17, '#263238') + C(x, y - 19, 6, '#263238')
    + `<path d="M${x} ${y - 22} q-14 -16 -22 -14 M${x} ${y - 22} q14 -16 22 -14" stroke="#263238" stroke-width="3" fill="none"/>`
    + C(x - 18, y - 9, 5, '#fff', 'opacity="0.8"') + C(x + 18, y - 9, 5, '#fff', 'opacity="0.8"');
}
function clockFace(x, y, twin, level) {
  const hour = twin ? (level === 3 ? 0 : 9) : 6;
  const ha = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const ma = twin ? -Math.PI / 2 : Math.PI / 3;
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ticks += C(x + Math.cos(a) * 33, y + Math.sin(a) * 33, i % 3 ? 2.5 : 4, '#5d4037');
  }
  return C(x, y, 46, '#8d6e00') + C(x, y, 40, '#fff8e1') + ticks
    + `<line x1="${x}" y1="${y}" x2="${x + Math.cos(ha) * 22}" y2="${y + Math.sin(ha) * 22}" stroke="#263238" stroke-width="6" stroke-linecap="round"/>`
    + `<line x1="${x}" y1="${y}" x2="${x + Math.cos(ma) * 31}" y2="${y + Math.sin(ma) * 31}" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>`
    + C(x, y, 5, '#263238');
}
function cat(x, y, body, bow) {
  return `<path d="M${x + 34} ${y + 22} q44 -6 38 -42" stroke="${body}" stroke-width="13" fill="none" stroke-linecap="round"/>`
    + E(x, y + 16, 40, 27, body) + C(x - 34, y - 12, 24, body)
    + P(`${x - 52},${y - 26} ${x - 44},${y - 48} ${x - 32},${y - 30}`, body)
    + P(`${x - 24},${y - 32} ${x - 12},${y - 50} ${x - 8},${y - 26}`, body)
    + C(x - 42, y - 14, 4, '#1b1b1b') + C(x - 26, y - 14, 4, '#1b1b1b')
    + P(`${x - 37},${y - 5} ${x - 31},${y - 5} ${x - 34},${y - 1}`, '#ff8fab')
    + `<path d="M${x - 56} ${y - 4} h-16 M${x - 12} ${y - 4} h16" stroke="#eee" stroke-width="2.5"/>`
    + E(x - 22, y + 40, 15, 7, body) + E(x + 20, y + 40, 15, 7, body)
    + (bow ? P(`${x - 14},${y + 8} ${x - 34},${y - 2} ${x - 32},${y + 18}`, '#4361ee') + P(`${x - 14},${y + 8} ${x + 4},${y - 2} ${x + 2},${y + 18}`, '#4361ee') + C(x - 14, y + 8, 6, '#3a0ca3') : '');
}
function shelf(lv, twin) {
  let out = R(468, 300, 112, 10, '#5d4037', 3) + R(468, 386, 112, 10, '#5d4037', 3);
  const spines = ['#c62828', '#1565c0', '#2e7d32', '#ef6c00', '#6a1b9a', '#00838f'];
  spines.forEach((c, i) => {
    const col = twin && i === 3 ? (lv.n === 3 ? '#cfd8dc' : '#ffd60a') : c;
    out += R(476 + i * 16, 336, 13, 50, col, 2) + R(476 + i * 16, 346, 13, 6, '#fff8e1', 1);
  });
  // jars on the upper shelf, one is the level 2 difference
  const jars = [[486, '#a8dadc'], [516, '#ffd6a5'], [546, '#caffbf']];
  jars.forEach(([x, c], i) => {
    if (twin && lv.n === 2 && i === 1) return;
    out += R(x - 11, 262, 22, 38, c, 7) + R(x - 8, 254, 16, 9, '#8d6e00', 3) + C(x, 282, 6, '#ffffff', 'opacity="0.65"');
  });
  return out;
}
function fountain(lv, twin) {
  const jet = twin ? 34 : 74;
  let drops = '';
  if (!twin || lv.n === 1) {
    [[-46, -58], [-24, -84], [24, -84], [46, -58], [0, -96]].forEach(([dx, dy]) => {
      drops += C(300 + dx, 352 + dy + (twin ? 26 : 0), 5, '#b3e5fc');
    });
  }
  return `<path d="M300 ${352 - jet} q-58 30 -72 74 M300 ${352 - jet} q58 30 72 74 M300 ${352 - jet} v66" stroke="#81d4fa" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9"/>`
    + drops
    + E(300, 430, 104, 24, '#78909c') + E(300, 422, 96, 20, '#4fc3f7')
    + E(300, 420, 70, 13, '#81d4fa')
    + R(288, 356, 24, 62, '#90a4ae', 6) + E(300, 358, 46, 13, '#b0bec5') + E(300, 354, 38, 10, '#4fc3f7')
    + C(300, 352 - jet, 8, '#e1f5fe')
    + flower(238, 424, 7, '#ff8fab') + flower(362, 426, 7, '#ff8fab');
}

export function renderScene(lv, twin) {
  const uid = `g${lv.n}${twin ? 't' : 'o'}`;
  const night = lv.n === 3;
  let s = `<svg viewBox="0 0 600 520" role="img" aria-label="${lv.name} ${twin ? 'twin' : 'original'} panel">`;
  s += `<defs><linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="${lv.sky[0]}"/><stop offset="0.55" stop-color="${lv.sky[1]}"/><stop offset="1" stop-color="${lv.sky[2]}"/></linearGradient>`
    + `<linearGradient id="${uid}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lv.floor}"/><stop offset="1" stop-color="#2e1f14"/></linearGradient></defs>`;
  s += R(0, 0, 600, 520, `url(#${uid}sky)`, 0);
  // sun or moon and stars
  if (night) {
    s += C(96, 74, 30, '#f4f1de') + C(110, 64, 26, lv.sky[0]);
    [[180, 50], [420, 42], [520, 90], [250, 84], [40, 150], [560, 170]].forEach(([x, y]) => { s += C(x, y, 3, '#fff'); });
  } else {
    s += C(96, 78, 34, '#fff3b0') + C(96, 78, 48, '#ffe14d', 'opacity="0.35"');
  }
  // glasshouse arches
  for (let i = 0; i < 4; i++) {
    const x = 28 + i * 148;
    s += `<path d="M${x} 430 V150 Q${x + 66} 40 ${x + 132} 150 V430" fill="#ffffff" opacity="0.13" stroke="#e8f5e9" stroke-width="5"/>`
      + `<line x1="${x + 66}" y1="86" x2="${x + 66}" y2="430" stroke="#e8f5e9" stroke-width="3" opacity="0.7"/>`
      + `<line x1="${x}" y1="260" x2="${x + 132}" y2="260" stroke="#e8f5e9" stroke-width="3" opacity="0.7"/>`;
  }
  // distant palms
  s += leaves(70, 300, 1.5, lv.leaf, lv.leaf2, 8) + leaves(545, 285, 1.4, lv.leaf2, lv.leaf, 8);
  s += R(0, 428, 600, 92, `url(#${uid}floor)`, 0);
  for (let i = 0; i < 8; i++) s += `<line x1="${i * 86 - 40}" y1="520" x2="${i * 70 + 60}" y2="428" stroke="#00000033" stroke-width="4"/>`;
  s += E(300, 486, 210, 26, '#7f1d3a') + E(300, 486, 178, 19, '#9d2c4a') + E(300, 486, 120, 12, '#c94f6d');
  // bunting
  s += `<path d="M0 26 Q300 92 600 26" stroke="#5d4037" stroke-width="3" fill="none"/>`;
  const flagCols = ['#e63946', '#f7c948', '#2ec4b6', '#ff8fab', '#4361ee'];
  for (let i = 0; i < 11; i++) {
    const x = 34 + i * 54, y = 34 + Math.sin((i / 10) * Math.PI) * 30;
    s += P(`${x},${y} ${x + 26},${y + 3} ${x + 13},${y + 28}`, flagCols[i % 5]);
  }
  // difference slot: lamp (left) plus a matching right lamp
  s += lamp(118, 118, twin ? lv.lampTwin : lv.lamp) + lamp(482, 96, lv.lamp);
  // difference slot: clock
  s += clockFace(300, 104, twin, lv.n);
  // difference slot: butterfly (gone, recolored, or a dark firefly jar at night)
  if (night) {
    s += R(382, 136, 44, 52, '#b3e5fc', 10, 'opacity="0.5"') + R(388, 126, 32, 12, '#8d6e00', 4);
    if (!twin) s += C(394, 158, 6, '#ffe14d') + C(414, 172, 5, '#ffe14d') + C(402, 178, 4, '#fff59d');
  } else if (!twin || lv.n === 2) {
    s += butterfly(404, 162, twin ? '#90caf9' : '#f4845f');
  }
  // trailing garlands on the glass, same in both panels
  [[170, 210], [300, 196], [430, 252]].forEach(([x, y]) => {
    s += `<path d="M${x - 44} ${y - 40} q44 34 88 0" stroke="${lv.leaf}" stroke-width="5" fill="none"/>`
      + flower(x - 30, y - 22, 7, lv.accent) + flower(x, y - 12, 8, lv.bloom) + flower(x + 30, y - 22, 7, lv.accent)
      + C(x - 15, y - 16, 7, lv.leaf2) + C(x + 15, y - 16, 7, lv.leaf);
  });
  // difference slot: hanging plant
  s += `<line x1="492" y1="150" x2="492" y2="206" stroke="#2b2b2b" stroke-width="3"/>`
    + leaves(492, 224, 0.8, lv.leaf2, lv.leaf, 7)
    + P('466,224 518,224 506,258 478,258', '#6a1b9a') + R(462, 216, 60, 12, '#4a148c', 4);
  if (!twin || lv.n === 3) {
    s += `<path d="M478 252 q-16 34 2 58 M506 252 q18 30 4 54" stroke="${lv.leaf2}" stroke-width="5" fill="none"/>`
      + C(480, 310, 8, lv.leaf2) + C(510, 306, 8, lv.leaf);
  }
  if (lv.n === 2 && !twin) s += P('492,196 498,210 512,210 501,219 505,233 492,225 479,233 483,219 472,210 486,210', '#ffe14d');
  if (night && twin) s += flower(492, 196, 10, '#ffffff', '#ffe14d');
  // left bench with tools and jars
  s += R(18, 330, 132, 10, '#5d4037', 3) + R(28, 340, 10, 62, '#4e342e', 3) + R(130, 340, 10, 62, '#4e342e', 3);
  s += potted(56, 292, 0.62, lv, lv.bloom) + potted(116, 296, 0.55, lv, lv.accent);
  s += R(84, 306, 20, 24, '#a8dadc', 6) + R(88, 298, 12, 9, '#8d6e00', 3);
  // difference slot: books and jars shelf
  s += shelf(lv, twin);
  // big side plants
  s += leaves(38, 430, 1.25, lv.leaf, lv.leaf2, 8) + leaves(566, 438, 1.15, lv.leaf2, lv.leaf, 8);
  // difference slot: fountain
  s += fountain(lv, twin);
  // difference slot: flowering pot
  s += potted(92, 438, 1.05, lv, twin ? lv.bloomTwin : lv.bloom);
  s += potted(522, 452, 0.8, lv, lv.bloom);
  // difference slot: watering can
  const canCol = twin ? lv.canTwin : lv.can;
  s += `<path d="M214 452 q34 -26 44 4" stroke="${canCol}" stroke-width="9" fill="none"/>`
    + P('158,448 222,448 212,494 168,494', canCol) + R(154, 440, 72, 14, canCol, 6)
    + `<path d="M162 462 L118 436" stroke="${canCol}" stroke-width="11" stroke-linecap="round"/>`
    + E(112, 432, 13, 8, canCol) + C(190, 470, 10, '#ffffff', 'opacity="0.35"');
  // difference slot: cat
  s += cat(428, 452, twin ? lv.catTwin : lv.cat, twin && lv.n === 2);
  // small extras: mushrooms, snail, gears
  s += P('250,500 262,478 274,500', '#e63946') + R(257, 498, 10, 14, '#fff3e0', 3) + C(262, 490, 3.5, '#fff');
  s += C(338, 500, 12, '#f4a261') + `<path d="M338 500 m-7 0 a7 7 0 1 1 7 7 a4 4 0 1 0 -4 -4" stroke="#9c6644" stroke-width="3" fill="none"/>`
    + E(356, 506, 14, 7, '#a7c957') + C(368, 498, 5, '#a7c957');
  s += `<text x="300" y="512" text-anchor="middle" font-family="Georgia" font-size="15" fill="#ffe9b0" opacity="0.85">${lv.name}</text>`;
  s += '<g class="markers"></g></svg>';
  return s;
}
