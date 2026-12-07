// Paper Crane for the Moon — scene painter.
// Every scene is one painted SVG (1280x720), drawn by the game's own code:
// layered gradients, glowing lanterns, robed figures that read by silhouette.
// Hotspot buttons sit over the same coordinates the painter uses.

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function starField(rand, n, w, h, top) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = Math.floor(rand() * w);
    const y = Math.floor(rand() * top);
    const r = (rand() * 1.6 + 0.6).toFixed(1);
    const o = (rand() * 0.5 + 0.4).toFixed(2);
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8dc" opacity="${o}"/>`;
  }
  return s;
}

// A robed figure: robe trapezoid, head, arms, and a hat or hair that makes
// the silhouette readable at a glance. x,y is the ground point.
function figure(x, y, scale, robe, skin, hat) {
  const s = scale;
  const robePath = `M ${x - 26 * s} ${y} L ${x - 16 * s} ${y - 78 * s} Q ${x} ${y - 88 * s} ${x + 16 * s} ${y - 78 * s} L ${x + 26 * s} ${y} Z`;
  const head = `<circle cx="${x}" cy="${y - 96 * s}" r="${14 * s}" fill="${skin}"/>`;
  const arms = `<path d="M ${x - 15 * s} ${y - 62 * s} Q ${x - 26 * s} ${y - 40 * s} ${x - 20 * s} ${y - 28 * s}" stroke="${robe}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"/>
    <path d="M ${x + 15 * s} ${y - 62 * s} Q ${x + 26 * s} ${y - 40 * s} ${x + 20 * s} ${y - 28 * s}" stroke="${robe}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"/>`;
  let top = "";
  if (hat === "round") top = `<ellipse cx="${x}" cy="${y - 106 * s}" rx="${22 * s}" ry="${7 * s}" fill="#8a6b3f"/><rect x="${x - 12 * s}" y="${y - 122 * s}" width="${24 * s}" height="${16 * s}" rx="${6 * s}" fill="#8a6b3f"/>`;
  else if (hat === "bun") top = `<circle cx="${x}" cy="${y - 110 * s}" r="${6 * s}" fill="#2b2b2b"/><path d="M ${x - 14 * s} ${y - 100 * s} Q ${x} ${y - 112 * s} ${x + 14 * s} ${y - 100 * s}" stroke="#2b2b2b" stroke-width="${4 * s}" fill="none"/>`;
  else if (hat === "band") top = `<rect x="${x - 14 * s}" y="${y - 110 * s}" width="${28 * s}" height="${7 * s}" rx="${3 * s}" fill="#c0392b"/><path d="M ${x + 14 * s} ${y - 108 * s} L ${x + 26 * s} ${y - 96 * s}" stroke="#c0392b" stroke-width="${4 * s}"/>`;
  else if (hat === "apron") top = `<circle cx="${x}" cy="${y - 108 * s}" r="${5 * s}" fill="#3a3a3a"/><path d="M ${x - 13 * s} ${y - 98 * s} Q ${x} ${y - 110 * s} ${x + 13 * s} ${y - 98 * s}" stroke="#3a3a3a" stroke-width="${4 * s}" fill="none"/>`;
  else if (hat === "pigtails") top = `<circle cx="${x - 16 * s}" cy="${y - 104 * s}" r="${7 * s}" fill="#2b2b2b"/><circle cx="${x + 16 * s}" cy="${y - 104 * s}" r="${7 * s}" fill="#2b2b2b"/><circle cx="${x}" cy="${y - 109 * s}" r="${5 * s}" fill="#e2543e"/>`;
  else if (hat === "wide") top = `<ellipse cx="${x}" cy="${y - 104 * s}" rx="${30 * s}" ry="${8 * s}" fill="#5d6d7e"/><rect x="${x - 10 * s}" y="${y - 118 * s}" width="${20 * s}" height="${14 * s}" rx="${5 * s}" fill="#5d6d7e"/>`;
  else if (hat === "crescent") top = `<path d="M ${x - 12 * s} ${y - 112 * s} Q ${x} ${y - 124 * s} ${x + 12 * s} ${y - 112 * s}" stroke="#e8e4c9" stroke-width="${4 * s}" fill="none"/><circle cx="${x}" cy="${y - 104 * s}" r="${5 * s}" fill="#e8e4c9"/>`;
  else if (hat === "drum") top = `<rect x="${x - 13 * s}" y="${y - 110 * s}" width="${26 * s}" height="${7 * s}" rx="${3 * s}" fill="#7a4a21"/>`;
  return `<g>${arms}<path d="${robePath}" fill="${robe}"/>${head}${top}</g>`;
}

function lantern(x, y, r, color, glow) {
  return `<g>
    <circle cx="${x}" cy="${y}" r="${r * 2.1}" fill="${glow}" opacity="0.25"/>
    <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${color}"/>
    <ellipse cx="${x}" cy="${y}" rx="${r * 0.45}" ry="${r * 1.15}" fill="${color}" opacity="0.55"/>
    <line x1="${x}" y1="${y - r * 1.15}" x2="${x}" y2="${y - r * 1.5}" stroke="#7a4a21" stroke-width="3"/>
    <line x1="${x}" y1="${y + r * 1.15}" x2="${x}" y2="${y + r * 1.45}" stroke="#7a4a21" stroke-width="3"/>
    <circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="#fff3c4"/>
  </g>`;
}

function stall(x, y, w, awningA, awningB, counter) {
  const stripes = [];
  const n = 6;
  for (let i = 0; i < n; i++) {
    stripes.push(`<rect x="${x - w / 2 + (i * w) / n}" y="${y - 150}" width="${w / n}" height="42" fill="${i % 2 ? awningB : awningA}"/>`);
  }
  return `<g>
    ${stripes.join("")}
    <rect x="${x - w / 2}" y="${y - 108}" width="${w}" height="10" fill="#5d4037"/>
    <line x1="${x - w / 2 + 8}" y1="${y - 108}" x2="${x - w / 2 + 8}" y2="${y + 40}" stroke="#6d4c41" stroke-width="8"/>
    <line x1="${x + w / 2 - 8}" y1="${y - 108}" x2="${x + w / 2 - 8}" y2="${y + 40}" stroke="#6d4c41" stroke-width="8"/>
    <rect x="${x - w / 2 - 6}" y="${y - 20}" width="${w + 12}" height="60" rx="6" fill="${counter}"/>
    <rect x="${x - w / 2 - 6}" y="${y - 20}" width="${w + 12}" height="10" rx="5" fill="#ffffff" opacity="0.12"/>
  </g>`;
}

function ground(y, color) {
  return `<rect x="0" y="${y}" width="1280" height="${720 - y}" fill="${color}"/>`;
}

function pond(cx, cy, rx, ry, moonGlow) {
  return `<g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#0e2a3a"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.86}" ry="${ry * 0.8}" fill="#14425c"/>
    ${moonGlow ? `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.3}" ry="${ry * 0.42}" fill="#f4f1de" opacity="0.85"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.16}" ry="${ry * 0.24}" fill="#fffbe8"/>` : ""}
    <ellipse cx="${cx - rx * 0.45}" cy="${cy - ry * 0.3}" rx="${rx * 0.2}" ry="${ry * 0.14}" fill="#ffffff" opacity="0.14"/>
    <ellipse cx="${cx + rx * 0.4}" cy="${cy + ry * 0.35}" rx="${rx * 0.24}" ry="${ry * 0.16}" fill="#ffffff" opacity="0.10"/>
  </g>`;
}

const SCENE_DEFS = {
  gate: (rand) => `
    <defs>
      <linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1a2340"/><stop offset="0.6" stop-color="#2c2a55"/><stop offset="1" stop-color="#4a2c4a"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#gate-sky)"/>
    ${starField(rand, 70, 1280, 720, 300)}
    <circle cx="1120" cy="90" r="34" fill="#f4f1de" opacity="0.9"/>
    <circle cx="1108" cy="80" r="30" fill="#fffbe8"/>
    ${ground(520, "#241d2e")}
    <rect x="0" y="520" width="1280" height="200" fill="#2e2438"/>
    <g>${[0, 1, 2, 3, 4, 5, 6].map((i) => lantern(140 + i * 170, 120 + (i % 2) * 26, 26, i % 2 ? "#e8543a" : "#f2a541", "#ffca7a")).join("")}</g>
    <path d="M 430 520 L 470 300 L 810 300 L 850 520 Z" fill="#3a2f45"/>
    <rect x="450" y="290" width="380" height="26" rx="8" fill="#8a3b2e"/>
    <rect x="470" y="316" width="340" height="180" fill="#241d2e"/>
    <rect x="500" y="340" width="280" height="120" fill="#f7ead0" opacity="0.92"/>
    <text x="640" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#5d4037">Night Market</text>
    <text x="640" y="436" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#8a6b3f">tea · kites · masks · music · moon</text>
    ${stall(1100, 500, 200, "#c0392b", "#f7ead0", "#7a4a21")}
    <circle cx="1060" cy="452" r="14" fill="#f5c86b"/><circle cx="1100" cy="446" r="14" fill="#e8543a"/><circle cx="1140" cy="452" r="14" fill="#f5c86b"/>
    ${pond(640, 620, 220, 42, false)}
    ${figure(256, 520, 1.05, "#3f5a7a", "#e8c39e", "round")}
    <line x1="282" y1="470" x2="282" y2="360" stroke="#6d4c41" stroke-width="5"/>
    <circle cx="282" cy="348" r="12" fill="#f2a541"/>
    <g><ellipse cx="410" cy="622" rx="26" ry="12" fill="#1c1c22"/><circle cx="428" cy="606" r="13" fill="#1c1c22"/><path d="M 416 600 L 410 586 L 422 596 Z" fill="#1c1c22"/><path d="M 438 600 L 444 586 L 434 596 Z" fill="#1c1c22"/><circle cx="432" cy="602" r="2" fill="#f5c86b"/></g>
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#c9b8a3" opacity="0.8">The gate. The pond. The cat. Somewhere ahead, the moon is waiting.</text>`,

  tea: (rand) => `
    <defs>
      <linearGradient id="tea-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#233d2e"/><stop offset="0.6" stop-color="#3d5a34"/><stop offset="1" stop-color="#6b5a2e"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#tea-sky)"/>
    ${starField(rand, 40, 1280, 720, 220)}
    ${ground(500, "#2c2418")}
    ${stall(640, 470, 560, "#2e7d32", "#f7ead0", "#8d6e63")}
    <g>${[0, 1, 2].map((i) => `<rect x="${880 + i * 46}" y="380" width="34" height="58" rx="8" fill="${["#7fb069", "#f2a541", "#5d8aa8"][i]}"/><ellipse cx="${897 + i * 46}" cy="380" rx="17" ry="7" fill="#3a2f25"/>`).join("")}</g>
    <g opacity="0.5"><path d="M 560 360 Q 540 300 570 250" stroke="#e8e4d8" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M 600 360 Q 620 300 590 255" stroke="#e8e4d8" stroke-width="8" fill="none" stroke-linecap="round"/></g>
    <path d="M 540 400 h 80 l -8 40 h -64 Z" fill="#37474f"/><ellipse cx="580" cy="400" rx="42" ry="10" fill="#263238"/>
    ${lantern(192, 180, 30, "#e8543a", "#ffca7a")}
    ${lantern(1088, 150, 24, "#f2a541", "#ffca7a")}
    <g>${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="rotate(${(rand() - 0.5) * 24} ${1020 + i * 14} ${210 + (i % 2) * 18})"><path d="M ${1020 + i * 14} ${210 + (i % 2) * 18} l 8 -12 l 8 12 l -8 12 Z" fill="#f7ead0" opacity="0.95"/></g>`).join("")}</g>
    ${figure(384, 520, 1.05, "#4a7c59", "#e8c39e", "bun")}
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#d8c9a8" opacity="0.8">Steam, osmanthus, and a hundred paper cranes turning slowly overhead.</text>`,

  kites: (rand) => `
    <defs>
      <linearGradient id="kite-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16283e"/><stop offset="0.55" stop-color="#274b63"/><stop offset="1" stop-color="#c97b4a"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#kite-sky)"/>
    ${starField(rand, 50, 1280, 720, 240)}
    <g transform="translate(700 150) rotate(18)"><path d="M 0 -70 L 46 0 L 0 70 L -46 0 Z" fill="#e8543a"/><path d="M 0 -70 L 0 70" stroke="#f5c86b" stroke-width="4"/><path d="M -46 0 L 46 0" stroke="#f5c86b" stroke-width="4"/><path d="M 0 70 q 12 30 -6 52 q 10 22 -4 44" stroke="#f5c86b" stroke-width="4" fill="none"/></g>
    <g transform="translate(880 220) rotate(-14)"><path d="M 0 -46 L 32 0 L 0 46 L -32 0 Z" fill="#f2a541"/><path d="M 0 -46 L 0 46" stroke="#fff3c4" stroke-width="3"/></g>
    <g transform="translate(560 110)"><path d="M 0 -34 L 24 0 L 0 34 L -24 0 Z" fill="#7fb069"/></g>
    ${ground(540, "#33261a")}
    ${stall(640, 520, 480, "#e8543a", "#f7ead0", "#8d6e63")}
    <rect x="600" y="480" width="90" height="10" fill="#6d4c41"/><rect x="620" y="490" width="50" height="26" fill="#a1887f"/>
    <g><line x1="1126" y1="144" x2="1126" y2="300" stroke="#5d4037" stroke-width="5"/><path d="M 1126 144 L 1178 168 L 1126 192 Z" fill="#e8543a"/><path d="M 1126 192 L 1178 216 L 1126 240 Z" fill="#f2a541"/></g>
    <circle cx="896" cy="470" r="16" fill="#8d6e63"/><circle cx="896" cy="470" r="6" fill="#f7ead0"/>
    <g><ellipse cx="512" cy="636" rx="34" ry="14" fill="#6d4c41"/><circle cx="540" cy="620" r="14" fill="#6d4c41"/><path d="M 528 612 L 522 596 L 536 606 Z" fill="#6d4c41"/><circle cx="544" cy="616" r="2" fill="#f5c86b"/></g>
    ${figure(320, 530, 1.05, "#2e7d6b", "#d9a066", "band")}
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#ecd9b0" opacity="0.85">The sky is full of paper wings. Somewhere in it, a phoenix is waiting to be traded.</text>`,

  masks: (rand) => `
    <defs>
      <linearGradient id="mask-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b1a3e"/><stop offset="0.6" stop-color="#5b2a52"/><stop offset="1" stop-color="#8a4a5a"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#mask-sky)"/>
    ${starField(rand, 45, 1280, 720, 220)}
    ${ground(500, "#2e1f2a")}
    <rect x="780" y="180" width="260" height="200" rx="10" fill="#4a2c4a"/>
    <rect x="780" y="180" width="260" height="200" rx="10" fill="none" stroke="#8a6b3f" stroke-width="4"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 806 + (i % 3) * 82; const y = 210 + Math.floor(i / 3) * 88;
      const c = ["#f7ead0", "#e8543a", "#f2a541", "#7fb069", "#5d8aa8", "#e8e4c9"][i];
      return `<ellipse cx="${x}" cy="${y}" rx="28" ry="34" fill="${c}"/><circle cx="${x - 10}" cy="${y - 6}" r="4" fill="#2b1a3e"/><circle cx="${x + 10}" cy="${y - 6}" r="4" fill="#2b1a3e"/><path d="M ${x - 10} ${y + 12} Q ${x} ${y + 20} ${x + 10} ${y + 12}" stroke="#2b1a3e" stroke-width="3" fill="none"/>`;
    }).join("")}
    ${stall(640, 520, 460, "#7b1fa2", "#f7ead0", "#6d4c41")}
    <g>${[0, 1, 2, 3].map((i) => `<circle cx="${1040 + i * 26}" cy="430" r="12" fill="${["#e8543a", "#f2a541", "#7fb069", "#5d8aa8"][i]}"/>`).join("")}</g>
    <ellipse cx="154" cy="324" rx="26" ry="44" fill="#c9d6df" opacity="0.85"/><rect x="128" y="276" width="52" height="96" rx="24" fill="none" stroke="#8a6b3f" stroke-width="4"/>
    <rect x="540" y="600" width="90" height="46" rx="6" fill="#8d6e63"/><path d="M 560 600 l 10 -14 l 10 14 Z" fill="#f7ead0"/><path d="M 590 600 l 10 -14 l 10 14 Z" fill="#f7ead0"/>
    ${figure(384, 520, 1.05, "#6a4a8a", "#e8c39e", "apron")}
    ${figure(704, 530, 0.72, "#c65b7c", "#f0c8a0", "pigtails")}
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#e8c9d0" opacity="0.85">A wall of painted faces. Every one of them is smiling — even the fox.</text>`,

  river: (rand) => `
    <defs>
      <linearGradient id="river-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0f2036"/><stop offset="0.55" stop-color="#1d3a5c"/><stop offset="1" stop-color="#2e5a6e"/>
      </linearGradient>
      <linearGradient id="river-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#14425c"/><stop offset="1" stop-color="#0a2233"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#river-sky)"/>
    ${starField(rand, 60, 1280, 720, 260)}
    <circle cx="1120" cy="90" r="28" fill="#f4f1de" opacity="0.85"/>
    ${ground(480, "#1e2b22")}
    <rect x="0" y="560" width="1280" height="160" fill="url(#river-water)"/>
    <ellipse cx="640" cy="640" rx="420" ry="16" fill="#f4f1de" opacity="0.16"/>
    <ellipse cx="640" cy="668" rx="300" ry="12" fill="#f4f1de" opacity="0.12"/>
    <g>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${1060 + rand() * 140}" cy="${280 + rand() * 90}" r="3" fill="#d8f79a" opacity="0.95"><animate attributeName="opacity" values="0.95;0.2;0.95" dur="${2 + rand() * 2}s" repeatCount="indefinite"/></circle>`).join("")}</g>
    <ellipse cx="640" cy="520" rx="52" ry="46" fill="#8a3b2e"/><ellipse cx="640" cy="520" rx="52" ry="46" fill="none" stroke="#f5c86b" stroke-width="4"/><circle cx="640" cy="520" r="18" fill="#f7ead0"/>
    <line x1="610" y1="486" x2="596" y2="452" stroke="#6d4c41" stroke-width="5"/><line x1="670" y1="486" x2="684" y2="452" stroke="#6d4c41" stroke-width="5"/>
    <g><path d="M 150 600 q 20 -14 42 0 q 20 12 42 -2 l -6 18 h -72 Z" fill="#8a3b2e"/>${lantern(192, 580, 16, "#f2a541", "#ffca7a")}</g>
    ${figure(358, 520, 1.05, "#b07a2e", "#d9a066", "drum")}
    ${figure(922, 520, 1.05, "#546e7a", "#e8c39e", "wide")}
    <line x1="946" y1="470" x2="946" y2="560" stroke="#6d4c41" stroke-width="5"/>
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#b8d4e0" opacity="0.85">The river carries the moon's reflection home. The fireflies keep time.</text>`,

  moon: (rand) => `
    <defs>
      <linearGradient id="moon-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0d1526"/><stop offset="0.55" stop-color="#1d2f52"/><stop offset="1" stop-color="#3d5a7a"/>
      </linearGradient>
      <radialGradient id="moon-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fffbe8" stop-opacity="0.9"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#moon-sky)"/>
    ${starField(rand, 80, 1280, 720, 300)}
    <circle cx="640" cy="110" r="120" fill="url(#moon-glow)"/>
    ${ground(500, "#1c2634")}
    <g><path d="M 1088 480 L 1088 240" stroke="#4a5568" stroke-width="10"/><path d="M 1088 300 Q 1020 340 1000 420" stroke="#5b7a6b" stroke-width="8" fill="none"/><path d="M 1088 280 Q 1150 330 1160 400" stroke="#5b7a6b" stroke-width="8" fill="none"/><circle cx="1000" cy="420" r="10" fill="#7fb069" opacity="0.8"/><circle cx="1160" cy="400" r="10" fill="#7fb069" opacity="0.8"/></g>
    ${pond(794, 585, 240, 55, true)}
    <g><rect x="130" y="470" width="48" height="70" rx="6" fill="#5d6d7e"/><rect x="122" y="452" width="64" height="20" rx="6" fill="#7a8a99"/><circle cx="154" cy="500" r="10" fill="#f5c86b" opacity="0.9"/></g>
    <rect x="540" y="570" width="72" height="34" rx="6" fill="#6d4c41"/><circle cx="558" cy="562" r="7" fill="#8d6e63"/><circle cx="576" cy="562" r="7" fill="#7fb069"/><circle cx="594" cy="562" r="7" fill="#f2a541"/>
    ${figure(384, 505, 1.15, "#dfe3ee", "#f0d0b0", "crescent")}
    <circle cx="384" cy="420" r="60" fill="#fffbe8" opacity="0.12"/>
    <text x="640" y="700" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#dfe8f2" opacity="0.85">The jade pond holds the moon like a secret. The keeper has waited a hundred years.</text>`,
};

export function paintScene(sceneId) {
  const rand = mulberry(1234 + sceneId.length * 97);
  const body = SCENE_DEFS[sceneId](rand);
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Painted night market scene">${body}</svg>`;
}

export function paintEnding(endingId) {
  if (endingId === "moon") {
    return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="end-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1526"/><stop offset="1" stop-color="#2c4a6e"/></linearGradient></defs>
      <rect width="1280" height="720" fill="url(#end-sky)"/>
      <circle cx="640" cy="180" r="90" fill="#fffbe8"/><circle cx="640" cy="180" r="64" fill="#f4f1de"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 180 + i * 190; const y = 120 + (i % 2) * 90; const c = ["#e8543a", "#f2a541", "#7fb069", "#5d8aa8", "#f5c86b", "#c65b7c"][i];
        return `<g stroke="${c}" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135].map((a) => `<line x1="${x}" y1="${y}" x2="${x + 34 * Math.cos((a * Math.PI) / 180)}" y2="${y + 34 * Math.sin((a * Math.PI) / 180)}"/>`).join("")}<circle cx="${x}" cy="${y}" r="6" fill="${c}"/></g>`;
      }).join("")}
      <rect x="0" y="560" width="1280" height="160" fill="#1c2634"/>
      <text x="640" y="640" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#f4f1de">The moon is home. The market cheers your name.</text>
    </svg>`;
  }
  if (endingId === "lantern") {
    return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="end2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12241c"/><stop offset="1" stop-color="#2e5a44"/></linearGradient></defs>
      <rect width="1280" height="720" fill="url(#end2-sky)"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % 1280}" cy="${90 + ((i * 89) % 380)}" r="4" fill="#d8f79a" opacity="0.9"/>`).join("")}
      <circle cx="640" cy="330" r="46" fill="#f2a541" opacity="0.3"/><ellipse cx="640" cy="330" rx="34" ry="44" fill="#f2a541"/><circle cx="640" cy="330" r="14" fill="#fff3c4"/>
      <rect x="0" y="560" width="1280" height="160" fill="#16241c"/>
      <text x="640" y="640" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#e8f5d8">The fireflies rise. The market glows all night.</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="end3-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2036"/><stop offset="1" stop-color="#2e5a6e"/></linearGradient></defs>
    <rect width="1280" height="720" fill="url(#end3-sky)"/>
    <circle cx="1060" cy="100" r="30" fill="#f4f1de" opacity="0.9"/>
    <rect x="0" y="480" width="1280" height="240" fill="#0a2233"/>
    <ellipse cx="640" cy="560" rx="420" ry="14" fill="#f4f1de" opacity="0.16"/>
    <path d="M 480 560 L 800 560 L 760 610 L 520 610 Z" fill="#6d4c41"/>
    <path d="M 640 560 L 640 470 L 700 560 Z" fill="#f7ead0"/>
    <text x="640" y="680" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#dfe8f2">Home, under the moon's reflection, all the way.</text>
  </svg>`;
}
