/**
 * Generates the Ember placeholder art in /public/images/ember.
 *
 * Moody, high-contrast flat illustrations on near-black, lit in ember orange
 * and brass: coffee bags with labels (one per bean in the shop), an espresso
 * machine, a roaster drum, a neon-lit counter at night, latte art from above,
 * menu-category still lifes and the three brew devices. Every image carries a
 * fine film grain and a warm glow, so the set reads as one series.
 *
 * The template is for a halal, Muslim-friendly cafe: keep alcohol imagery out
 * (no bottles on a back bar, stemware, beer taps or cocktail garnishes).
 *
 * Output is deterministic (seeded RNG, fixed number formatting): re-running
 * yields byte-identical files. Each SVG is self-contained: no fonts, images,
 * scripts or external references. The few words on the bag labels use the
 * generic sans-serif family, so nothing is fetched.
 *
 * Swap any file for a real .jpg/.webp (update the path in src/templates/ember/data)
 * and nothing else has to change. Run with:  node scripts/placeholders-ember.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'ember');
mkdirSync(OUT, { recursive: true });

const C = {
  night: '#14110F',
  deep: '#0C0A09',
  char: '#1E1916',
  char2: '#2A231F',
  char3: '#3A312B',
  bone: '#F3EDE4',
  boneDim: '#CFC6BA',
  ember: '#FF6A2B',
  emberBright: '#FF8A57',
  emberDeep: '#B73D0B',
  brass: '#B8A07A',
  brassDeep: '#7D6A4B',
  coffee: '#3B2418',
  coffeeDeep: '#24150E',
  crema: '#B86A33',
  cremaLight: '#D99357',
  glass: '#F3EDE4',
};

/** Small deterministic RNG (mulberry32). */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const between = (r, a, b) => a + r() * (b - a);
const f = (v) => Math.round(v * 10) / 10;
const g = (x, y, body, rot = 0, s = 1) =>
  `<g transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${f(rot)})` : ''}${s !== 1 ? ` scale(${Math.round(s * 1000) / 1000})` : ''}">${body}</g>`;

/**
 * The shared frame: night background, a warm radial glow, a vignette and a
 * film-grain overlay. `glow` is [cx, cy, r] as fractions of the frame.
 */
function frame(w, h, seed, inner, { glow = [0.5, 0.45, 0.6], glowColor = C.ember, glowOpacity = 0.42, bg = C.night } = {}) {
  const [gx, gy, gr] = glow;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  <defs>
    <radialGradient id="glow" cx="${gx}" cy="${gy}" r="${gr}"><stop offset="0" stop-color="${glowColor}" stop-opacity="${glowOpacity}"/><stop offset=".55" stop-color="${glowColor}" stop-opacity="${f(glowOpacity * 0.25 * 100) / 100}"/><stop offset="1" stop-color="${glowColor}" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <linearGradient id="rimR" x1="0" x2="1"><stop offset=".7" stop-color="${C.ember}" stop-opacity="0"/><stop offset="1" stop-color="${C.ember}" stop-opacity=".55"/></linearGradient>
    <linearGradient id="rimL" x1="1" x2="0"><stop offset=".75" stop-color="${C.brass}" stop-opacity="0"/><stop offset="1" stop-color="${C.brass}" stop-opacity=".35"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.emberBright}" stop-opacity=".38"/><stop offset="1" stop-color="${C.emberBright}" stop-opacity="0"/></linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="neon" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed % 97}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .93 0 0 0 0 .86 0 0 0 .09 0"/></filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  ${inner}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)"/>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* Small props                                                         */
/* ------------------------------------------------------------------ */

/** A roasted coffee bean, centred on 0,0, about 34×24. */
const bean = (fill = C.coffee) =>
  `<ellipse rx="17" ry="12" fill="${fill}"/><path d="M-13 -2Q-4 5 2 -2T14 1" fill="none" stroke="${C.deep}" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-5" cy="-6" rx="6" ry="2.2" fill="${C.bone}" opacity=".12"/>`;

function scatterBeans(r, cx, cy, spreadX, spreadY, n, scale = 1) {
  let s = '';
  for (let i = 0; i < n; i += 1) {
    const x = cx + between(r, -spreadX, spreadX);
    const y = cy + between(r, -spreadY, spreadY);
    const tone = r() > 0.5 ? C.coffee : '#4A2E1F';
    s += g(x, y, bean(tone), between(r, 0, 180), scale * between(r, 0.85, 1.15));
  }
  return s;
}

/** The Ember mark: a single flame stroke. */
const flame = (color = C.ember, sw = 6) =>
  `<path d="M0 34C-18 34-26 20-24 8C-22-6-10-12-8-26C2-18 4-10 2-2C8-6 12-12 12-18C22-8 24 6 20 16C16 28 10 34 0 34Z" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"/>`;

/** Steam: three soft wavy strokes. */
const steam = (r, x, y, h = 120, op = 0.22) =>
  [0, 1, 2]
    .map((i) => {
      const dx = x + (i - 1) * 26 + between(r, -5, 5);
      return `<path d="M${f(dx)} ${f(y)}c-16 ${f(-h * 0.2)} 16 ${f(-h * 0.4)} 0 ${f(-h * 0.6)}s14 ${f(-h * 0.25)} 2 ${f(-h * 0.4)}" fill="none" stroke="${C.bone}" stroke-opacity="${op}" stroke-width="6" stroke-linecap="round"/>`;
    })
    .join('');

/** A ceramic cup seen from the side; origin at the base centre. */
function sideCup(w, h, { body = C.bone, crema = C.crema, handle = 'right' } = {}) {
  const hx = handle === 'right' ? w / 2 - 4 : -w / 2 - 34;
  return `<ellipse cy="6" rx="${f(w * 0.85)}" ry="${f(w * 0.16)}" fill="${C.char3}"/><ellipse cy="2" rx="${f(w * 0.8)}" ry="${f(w * 0.13)}" fill="${C.char2}"/>
    <path d="M${f(hx + (handle === 'right' ? 0 : 34))} ${f(-h * 0.75)}c${handle === 'right' ? '34 0 40 46 0 52' : '-34 0 -40 46 0 52'}" fill="none" stroke="${body}" stroke-width="10"/>
    <path d="M${f(-w / 2)} ${f(-h)}H${f(w / 2)}L${f(w * 0.42)} -12Q${f(w * 0.4)} 0 ${f(w * 0.3)} 0H${f(-w * 0.3)}Q${f(-w * 0.4)} 0 ${f(-w * 0.42)} -12Z" fill="${body}"/>
    <path d="M${f(w * 0.3)} ${f(-h)}H${f(w / 2)}L${f(w * 0.42)} -12Q${f(w * 0.4)} 0 ${f(w * 0.3)} 0Z" fill="${C.ember}" opacity=".28"/>
    <ellipse cy="${f(-h)}" rx="${f(w / 2)}" ry="${f(w * 0.1)}" fill="${crema}"/><ellipse cy="${f(-h)}" rx="${f(w / 2)}" ry="${f(w * 0.1)}" fill="none" stroke="${body}" stroke-width="5"/>`;
}

/* ------------------------------------------------------------------ */
/* Coffee bags                                                         */
/* ------------------------------------------------------------------ */

/** Relative luminance, to pick dark or light label text. */
function luminance(hex) {
  const [r, gg, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * gg + 0.0722 * b;
}

function bag(seed, { name, origin, label, roast, accent = C.ember }) {
  const r = rng(seed);
  const W = 800;
  const H = 1000;
  const text = luminance(label) > 0.25 ? C.night : C.bone;
  const words = name.toUpperCase().split(' ');
  const lines = words.length > 1 && name.length > 10 ? words : [name.toUpperCase()];
  const nameSvg = lines
    .map((line, i) => {
      const size = Math.min(50, 236 / (line.length * 0.72));
      return `<text x="400" y="${f(520 + i * (size + 4))}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${f(size)}" letter-spacing="1" fill="${text}">${line}</text>`;
    })
    .join('');
  const meter = [1, 2, 3, 4, 5]
    .map((n) => `<rect x="${f(330 + (n - 1) * 30)}" y="660" width="22" height="10" rx="2" fill="${text}" opacity="${n <= roast ? 1 : 0.25}"/>`)
    .join('');
  const teeth = Array.from({ length: 19 }, (_, i) => `L${f(216 + i * 20 + 10)} 232L${f(216 + (i + 1) * 20)} 240`).join('');
  const inner = `
    <rect y="860" width="${W}" height="140" fill="${C.deep}"/>
    <path d="M0 860H${W}" stroke="${C.brass}" stroke-opacity=".35" stroke-width="2"/>
    <ellipse cx="400" cy="868" rx="250" ry="26" fill="#000" opacity=".55" filter="url(#soft)"/>
    <path d="M216 240${teeth}V292H216Z" fill="${C.char3}"/>
    <path d="M222 292H578L604 838Q604 856 586 856H214Q196 856 196 838Z" fill="${C.char}"/>
    <path d="M222 292H578L604 838Q604 856 586 856H214Q196 856 196 838Z" fill="url(#rimR)"/>
    <path d="M222 292H578L604 838Q604 856 586 856H214Q196 856 196 838Z" fill="url(#rimL)"/>
    <path d="M222 292H578" stroke="${C.bone}" stroke-opacity=".12" stroke-width="3"/>
    <path d="M300 300L292 850M508 300L516 850" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
    <circle cx="400" cy="350" r="15" fill="${C.char3}"/><circle cx="400" cy="350" r="7" fill="${C.deep}"/>
    <rect x="256" y="410" width="288" height="300" rx="6" fill="${label}"/>
    ${g(400, 448, flame(text, 4), 0, 0.7)}
    ${nameSvg}
    <text x="400" y="620" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="3" fill="${text}">${origin.toUpperCase()}</text>
    ${meter}
    <path d="M272 694H528" stroke="${text}" stroke-opacity=".35" stroke-width="2"/>
    <rect x="256" y="410" width="288" height="300" rx="6" fill="url(#rimR)" opacity=".6"/>
    <path d="M602 300L626 840" stroke="${accent}" stroke-width="3" opacity=".7"/>
    ${scatterBeans(r, 400, 900, 300, 50, 26)}
    ${scatterBeans(r, 650, 830, 60, 20, 5)}`;
  return frame(W, H, seed, inner, { glow: [0.52, 0.42, 0.55], glowColor: accent, glowOpacity: 0.38 });
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function espressoMachine() {
  const r = rng(11);
  const W = 1000;
  const H = 1250;
  const bokeh = Array.from({ length: 14 }, () => {
    const x = between(r, 40, 960);
    const y = between(r, 60, 360);
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(between(r, 6, 22))}" fill="${r() > 0.4 ? C.ember : C.brass}" opacity="${f(between(r, 0.12, 0.35) * 100) / 100}"/>`;
  }).join('');
  const group = (x, dir) => `
    <path d="M${x - 56} 570H${x + 56}L${x + 40} 630H${x - 40}Z" fill="${C.char3}"/>
    <rect x="${x - 50}" y="630" width="100" height="30" rx="8" fill="${C.brassDeep}"/>
    <path d="M${x + dir * 48} 640L${x + dir * 190} 668" stroke="${C.char3}" stroke-width="26" stroke-linecap="round"/>
    <path d="M${x + dir * 150} 662L${x + dir * 190} 668" stroke="${C.brass}" stroke-width="26" stroke-linecap="round"/>
    <path d="M${x - 14} 662V700M${x + 14} 662V700" stroke="${C.brass}" stroke-width="10" stroke-linecap="round"/>
    <path d="M${x - 14} 700Q${x - 12} 780 ${x - 6} 846M${x + 14} 700Q${x + 12} 780 ${x + 6} 846" stroke="${C.crema}" stroke-width="6" stroke-linecap="round"/>
    ${g(x, 900, sideCup(110, 80))}`;
  const inner = `
    ${bokeh}
    <rect y="980" width="${W}" height="270" fill="${C.deep}"/>
    <path d="M0 980H${W}" stroke="${C.brass}" stroke-opacity=".5" stroke-width="3"/>
    <ellipse cx="500" cy="990" rx="420" ry="30" fill="#000" opacity=".6" filter="url(#soft)"/>
    <rect x="150" y="340" width="700" height="56" rx="14" fill="${C.char3}"/>
    ${[260, 330, 400].map((x) => g(x, 340, sideCup(56, 40, { body: C.boneDim, crema: C.boneDim }))).join('')}
    <rect x="170" y="390" width="660" height="590" rx="26" fill="${C.char}"/>
    <rect x="170" y="390" width="660" height="590" rx="26" fill="url(#rimR)"/>
    <rect x="170" y="390" width="660" height="590" rx="26" fill="url(#rimL)"/>
    <rect x="205" y="425" width="590" height="120" rx="12" fill="${C.deep}"/>
    ${[330, 670].map((x) => `<circle cx="${x}" cy="485" r="42" fill="${C.night}" stroke="${C.brass}" stroke-width="6"/><path d="M${x} 485L${x + 24} 466" stroke="${C.ember}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="485" r="6" fill="${C.brass}"/>`).join('')}
    ${g(500, 482, flame(C.ember, 5), 0, 0.95)}
    ${group(330, -1)}
    ${group(670, 1)}
    <rect x="200" y="930" width="600" height="26" rx="6" fill="${C.brassDeep}"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${226 + i * 40} 935V951" stroke="${C.deep}" stroke-width="5"/>`).join('')}
    <path d="M820 560C870 600 880 700 860 830" fill="none" stroke="${C.brass}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="820" cy="560" r="14" fill="${C.char3}"/>
    ${steam(r, 330, 800, 110)}${steam(r, 670, 800, 110)}`;
  return frame(W, H, 11, inner, { glow: [0.5, 0.45, 0.62], glowOpacity: 0.5 });
}

function roaster() {
  const r = rng(23);
  const W = 1200;
  const H = 900;
  const windowBeans = Array.from({ length: 16 }, () => g(520 + between(r, -70, 70), 470 + between(r, -10, 70), bean(C.coffeeDeep), between(r, 0, 180), 0.9)).join('');
  const heap = scatterBeans(r, 930, 690, 170, 22, 46, 0.9);
  const inner = `
    <rect y="760" width="${W}" height="140" fill="${C.deep}"/>
    <path d="M0 760H${W}" stroke="${C.brass}" stroke-opacity=".4" stroke-width="2"/>
    <rect x="660" y="0" width="46" height="300" fill="${C.char2}"/>
    <rect x="652" y="120" width="62" height="16" fill="${C.char3}"/>
    <ellipse cx="520" cy="772" rx="330" ry="24" fill="#000" opacity=".6" filter="url(#soft)"/>
    <rect x="320" y="560" width="400" height="200" rx="12" fill="${C.char}"/>
    <rect x="360" y="700" width="320" height="30" rx="6" fill="${C.ember}" opacity=".85" filter="url(#neon)"/>
    <rect x="360" y="706" width="320" height="18" rx="6" fill="${C.emberBright}" opacity=".8"/>
    <path d="M430 160H610L560 250H480Z" fill="${C.brass}"/>
    <path d="M430 160H610" stroke="${C.bone}" stroke-opacity=".3" stroke-width="4"/>
    <rect x="490" y="250" width="60" height="30" fill="${C.brassDeep}"/>
    <circle cx="520" cy="470" r="214" fill="${C.char2}"/>
    <circle cx="520" cy="470" r="214" fill="url(#rimR)"/>
    <circle cx="520" cy="470" r="204" fill="none" stroke="${C.brass}" stroke-width="10"/>
    <circle cx="520" cy="470" r="132" fill="${C.deep}" stroke="${C.char3}" stroke-width="14"/>
    <circle cx="520" cy="470" r="100" fill="${C.ember}" opacity=".55"/>
    <circle cx="520" cy="490" r="70" fill="${C.emberBright}" opacity=".5" filter="url(#neon)"/>
    <clipPath id="win"><circle cx="520" cy="470" r="100"/></clipPath>
    <g clip-path="url(#win)">${windowBeans}</g>
    <path d="M652 470H700" stroke="${C.brass}" stroke-width="16" stroke-linecap="round"/>
    <rect x="190" y="400" width="96" height="190" rx="10" fill="${C.char2}"/>
    ${[440, 490, 540].map((y, i) => `<circle cx="238" cy="${y}" r="15" fill="${C.deep}" stroke="${i === 1 ? C.ember : C.brass}" stroke-width="4"/>`).join('')}
    <path d="M700 560Q760 600 790 650" fill="none" stroke="${C.brassDeep}" stroke-width="34" stroke-linecap="round"/>
    <ellipse cx="930" cy="700" rx="230" ry="52" fill="${C.char3}"/>
    <ellipse cx="930" cy="692" rx="214" ry="44" fill="${C.char2}"/>
    ${heap}
    <path d="M930 692L1080 676" stroke="${C.brass}" stroke-width="8" stroke-linecap="round"/>
    <rect x="890" y="730" width="80" height="40" fill="${C.char}"/>`;
  return frame(W, H, 23, inner, { glow: [0.44, 0.52, 0.55], glowOpacity: 0.45 });
}

function counter() {
  const r = rng(31);
  const W = 1600;
  const H = 1000;
  const shelfBags = (y) =>
    Array.from({ length: 9 }, (_, i) => {
      const x = 180 + i * 64;
      const col = [C.ember, C.brass, '#6E4A86', '#E9D49A', '#3E8C86', '#C8452F', '#E8A3A0', C.bone, C.ember][i];
      // A squat coffee bag with a crimped, folded top and a one-way valve, so
      // the shelves read as retail coffee, not a back bar of bottles.
      const crimp = Array.from({ length: 5 }, (_, k) => `L${x + 2 + k * 9 + 4.5} ${y - 74}L${x + 2 + (k + 1) * 9} ${y - 70}`).join('');
      return `<path d="M${x} ${y - 58}L${x + 2} ${y - 70}${crimp}L${x + 48} ${y - 58}V${y - 3}Q${x + 48} ${y} ${x + 45} ${y}H${x + 1}Q${x - 2} ${y} ${x - 2} ${y - 3}Z" fill="${C.char2}"/><path d="M${x} ${y - 58}H${x + 48}" stroke="${C.char3}" stroke-width="3"/><circle cx="${x + 23}" cy="${y - 50}" r="3" fill="${C.char3}"/><rect x="${x + 6}" y="${y - 40}" width="34" height="24" fill="${col}" opacity=".85"/>`;
    }).join('');
  const lamp = (x) => `
    <path d="M${x} 0V150" stroke="${C.char3}" stroke-width="3"/>
    <polygon points="${x - 260},700 ${x + 260},700 ${x + 40},190 ${x - 40},190" fill="url(#beam)" opacity=".5"/>
    <path d="M${x - 44} 190L${x - 24} 150H${x + 24}L${x + 44} 190Z" fill="${C.brass}"/>
    <ellipse cx="${x}" cy="192" rx="30" ry="8" fill="${C.emberBright}"/>`;
  const city = Array.from({ length: 70 }, () => `<rect x="${f(between(r, 1205, 1495))}" y="${f(between(r, 150, 560))}" width="${f(between(r, 4, 9))}" height="${f(between(r, 4, 9))}" fill="${r() > 0.5 ? C.ember : C.brass}" opacity="${f(between(r, 0.25, 0.8) * 100) / 100}"/>`).join('');
  const neon = `<g transform="translate(660 250)">
      <g filter="url(#neon)" opacity=".9">${g(0, 0, flame(C.ember, 12), 0, 1.6)}<text x="70" y="22" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="60" letter-spacing="6" fill="none" stroke="${C.ember}" stroke-width="10">OPEN LATE</text></g>
      ${g(0, 0, flame(C.emberBright, 5), 0, 1.6)}
      <text x="70" y="22" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="60" letter-spacing="6" fill="none" stroke="#FFD2B8" stroke-width="3">OPEN LATE</text>
    </g>`;
  const inner = `
    <rect x="1180" y="120" width="340" height="470" rx="6" fill="${C.deep}" stroke="${C.char3}" stroke-width="14"/>
    ${city}
    <path d="M1350 120V590M1180 360H1520" stroke="${C.char3}" stroke-width="10"/>
    <rect x="150" y="340" width="610" height="10" fill="${C.brassDeep}"/>${shelfBags(340)}
    <rect x="150" y="500" width="610" height="10" fill="${C.brassDeep}"/>${shelfBags(500)}
    ${neon}
    ${lamp(420)}${lamp(800)}${lamp(1180)}
    <rect x="260" y="560" width="300" height="100" rx="12" fill="${C.char2}"/>
    <rect x="290" y="580" width="240" height="30" rx="4" fill="${C.deep}"/>
    <path d="M330 660V690M490 660V690" stroke="${C.brass}" stroke-width="12"/>
    <rect y="690" width="${W}" height="30" fill="${C.brassDeep}"/>
    <rect y="720" width="${W}" height="280" fill="${C.char}"/>
    ${Array.from({ length: 20 }, (_, i) => `<path d="M${40 + i * 80} 740V980" stroke="#000" stroke-opacity=".35" stroke-width="6"/>`).join('')}
    ${[360, 760, 1160].map((x) => `<ellipse cx="${x}" cy="820" rx="80" ry="18" fill="${C.char3}"/><path d="M${x} 836V1000" stroke="${C.brass}" stroke-width="10"/><path d="M${x - 50} 940H${x + 50}" stroke="${C.brass}" stroke-width="6"/>`).join('')}
    ${g(980, 690, sideCup(70, 52))}${g(1080, 690, sideCup(70, 52, { handle: 'left' }))}
    ${steam(r, 980, 620, 80, 0.18)}`;
  return frame(W, H, 31, inner, { glow: [0.5, 0.3, 0.6], glowOpacity: 0.32 });
}

function latteTopDown() {
  const r = rng(41);
  const W = 900;
  const H = 900;
  let rosetta = '';
  for (let k = 0; k < 7; k += 1) {
    const y = -78 + k * 22;
    const w = 22 + k * 12;
    rosetta += `<path d="M${-w} ${y}Q0 ${y + 34} ${w} ${y}" fill="none" stroke="${C.bone}" stroke-width="13" stroke-linecap="round"/>`;
  }
  rosetta += `<ellipse cy="-98" rx="20" ry="16" fill="${C.bone}"/><path d="M0 -110V96" stroke="${C.bone}" stroke-width="6"/>`;
  const grainLines = Array.from({ length: 18 }, (_, i) => `<path d="M0 ${f(i * 52 + between(r, -8, 8))}C300 ${f(i * 52 + between(r, -30, 30))} 600 ${f(i * 52 + between(r, -30, 30))} 900 ${f(i * 52)}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3"/>`).join('');
  const inner = `
    ${grainLines}
    <circle cx="470" cy="470" r="300" fill="#000" opacity=".5" filter="url(#soft)"/>
    <circle cx="450" cy="450" r="290" fill="${C.char2}"/>
    <circle cx="450" cy="450" r="290" fill="url(#rimR)"/>
    <circle cx="450" cy="450" r="250" fill="none" stroke="${C.char3}" stroke-width="4"/>
    <rect x="610" y="420" width="120" height="60" rx="30" fill="${C.bone}"/>
    <circle cx="450" cy="450" r="210" fill="${C.bone}"/>
    <circle cx="450" cy="450" r="182" fill="${C.crema}"/>
    <circle cx="450" cy="450" r="182" fill="none" stroke="${C.coffee}" stroke-width="12" opacity=".6"/>
    ${g(450, 455, rosetta)}
    <circle cx="450" cy="450" r="210" fill="none" stroke="${C.ember}" stroke-width="6" stroke-dasharray="330 1000" transform="rotate(-40 450 450)" opacity=".8"/>
    ${g(180, 740, `<ellipse cx="-60" rx="26" ry="18" fill="${C.brass}"/><rect x="-36" y="-6" width="150" height="12" rx="6" fill="${C.brass}"/>`, -35)}
    ${scatterBeans(r, 760, 160, 80, 60, 9)}
    ${scatterBeans(r, 130, 220, 60, 50, 6)}`;
  return frame(W, H, 41, inner, { glow: [0.6, 0.4, 0.6], glowOpacity: 0.35, bg: '#1A1512' });
}

/* Menu category still lifes, 800×600 */

function menuEspresso() {
  const r = rng(51);
  const inner = `
    <rect y="430" width="800" height="170" fill="${C.deep}"/>
    <path d="M0 430H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="400" cy="440" rx="190" ry="18" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(400, 430, sideCup(190, 140), 0, 1)}
    ${steam(r, 400, 260, 150, 0.25)}
    ${scatterBeans(r, 650, 470, 60, 14, 6)}`;
  return frame(800, 600, 51, inner, { glow: [0.5, 0.55, 0.5], glowOpacity: 0.5 });
}

/** V60 dripper over a glass server; origin at the server's base centre. */
function v60Set(withStream = false) {
  return `
    <path d="M-110 0H110Q130 0 126 -20L108 -170Q104 -190 84 -190H-84Q-104 -190 -108 -170L-126 -20Q-130 0 -110 0Z" fill="${C.glass}" fill-opacity=".1" stroke="${C.glass}" stroke-opacity=".55" stroke-width="5"/>
    <path d="M-116 -20L-110 -70Q-60 -84 0 -74T112 -70L118 -20Q116 -4 100 -4H-100Q-114 -4 -116 -20Z" fill="${C.coffee}"/>
    <path d="M-116 -20L-110 -70Q-60 -84 0 -74T112 -70" fill="none" stroke="${C.crema}" stroke-width="4" opacity=".6"/>
    <rect x="-118" y="-206" width="236" height="18" rx="8" fill="${C.bone}"/>
    <path d="M-140 -330H140L36 -206H-36Z" fill="${C.bone}"/>
    <path d="M60 -330L20 -206" stroke="${C.ember}" stroke-width="40" opacity=".22"/>
    ${[-80, -40, 0, 40, 80].map((x) => `<path d="M${x} -322L${f(x * 0.26)} -214" stroke="${C.boneDim}" stroke-width="3"/>`).join('')}
    <path d="M-140 -330H140" stroke="${C.boneDim}" stroke-width="6"/>
    ${withStream ? `<path d="M-6 -210V-130" stroke="${C.crema}" stroke-width="5" stroke-linecap="round"/>` : ''}`;
}

/** Gooseneck kettle, spout to the left; origin at the base centre. */
function kettle(pouring = false) {
  return `
    <path d="M-110 0H110L96 -170Q90 -190 70 -190H-70Q-90 -190 -96 -170Z" fill="${C.char3}"/>
    <path d="M60 -190H70Q90 -190 96 -170L110 0H80Z" fill="url(#rimR)"/>
    <path d="M-120 -4H120" stroke="${C.brass}" stroke-width="10" stroke-linecap="round"/>
    <rect x="-60" y="-214" width="120" height="26" rx="10" fill="${C.char2}"/><circle cy="-226" r="14" fill="${C.brass}"/>
    <path d="M96 -160C170 -150 170 -40 104 -36" fill="none" stroke="${C.char2}" stroke-width="22" stroke-linecap="round"/>
    <path d="M-92 -40C-150 -60 -160 -150 ${pouring ? '-250 -250' : '-210 -210'}" fill="none" stroke="${C.char3}" stroke-width="14" stroke-linecap="round"/>`;
}

function menuSlow() {
  const inner = `
    <rect y="470" width="800" height="130" fill="${C.deep}"/>
    <path d="M0 470H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="400" cy="478" rx="320" ry="18" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(310, 470, v60Set(), 0, 0.95)}
    ${g(600, 470, kettle(), 0, 0.85)}`;
  return frame(800, 600, 53, inner, { glow: [0.42, 0.5, 0.5], glowOpacity: 0.42 });
}

/**
 * "After dark" category: a tall iced latte with a straw, coffee swirling down
 * into the milk. Kept clearly a coffee drink: no citrus garnish, stemware or
 * bottles, so nothing reads as a cocktail (the template is for a halal cafe).
 */
function menuAfterDark() {
  const r = rng(57);
  const cubes = [
    [-34, -250, 12],
    [26, -220, -18],
    [-20, -170, 30],
    [30, -290, 8],
  ].map(([x, y, rot]) => g(x, y, `<rect x="-26" y="-26" width="52" height="52" rx="10" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-opacity=".5" stroke-width="3"/>`, rot)).join('');
  const glass = `
    <path d="M-80 -330H80L68 -10Q66 0 56 0H-56Q-66 0 -68 -10Z" fill="${C.glass}" fill-opacity=".08"/>
    <path d="M-77 -250H77L68 -10Q66 0 56 0H-56Q-66 0 -68 -10Z" fill="${C.boneDim}" fill-opacity=".72"/>
    <path d="M-78 -300H78L77 -250Q40 -226 0 -244T-77 -232Z" fill="${C.coffee}"/>
    <path d="M-77 -238Q-40 -214 -10 -230T40 -196Q60 -180 70 -150L72 -120Q40 -150 10 -170T-60 -200Z" fill="${C.crema}" fill-opacity=".75"/>
    <path d="M-40 -180Q-20 -150 10 -140T60 -110" fill="none" stroke="${C.cremaLight}" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>
    <path d="M-78 -300H78" stroke="${C.bone}" stroke-opacity=".5" stroke-width="5"/>
    ${cubes}
    <path d="M-80 -330H80L68 -10Q66 0 56 0H-56Q-66 0 -68 -10Z" fill="none" stroke="${C.glass}" stroke-opacity=".6" stroke-width="5"/>
    <path d="M40 -330L60 -10" stroke="${C.ember}" stroke-width="10" opacity=".5"/>
    <path d="M12 -60L44 -440" stroke="${C.bone}" stroke-width="16" stroke-linecap="round"/>
    <path d="M14 -80L44 -440" stroke="${C.ember}" stroke-width="5" stroke-dasharray="18 18"/>`;
  const inner = `
    <rect y="500" width="800" height="100" fill="${C.deep}"/>
    <path d="M0 500H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="400" cy="506" rx="160" ry="14" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(400, 500, glass, 0, 1.05)}
    ${scatterBeans(r, 620, 530, 50, 12, 4)}
    ${scatterBeans(r, 190, 530, 40, 10, 3)}`;
  return frame(800, 600, 57, inner, { glow: [0.5, 0.42, 0.45], glowOpacity: 0.55 });
}

function menuCounter() {
  const r = rng(59);
  const canele = (x, y, s) =>
    g(x, y, `<path d="M-46 0H46L52 -86Q54 -100 40 -104H-40Q-54 -100 -52 -86Z" fill="#6B2F12"/>${[-30, -15, 0, 15, 30].map((dx) => `<path d="M${dx} -100V-4" stroke="#4A1F0B" stroke-width="5"/>`).join('')}<ellipse cy="-104" rx="40" ry="10" fill="#8A3F18"/><ellipse cy="-104" rx="22" ry="5" fill="#3A1707"/><path d="M30 -96L36 -6" stroke="${C.ember}" stroke-width="6" opacity=".5"/>`, 0, s);
  const chips = Array.from({ length: 9 }, () => `<circle cx="${f(between(r, -55, 55))}" cy="${f(between(r, -20, 20))}" r="${f(between(r, 5, 9))}" fill="${C.coffeeDeep}"/>`).join('');
  const inner = `
    <rect y="460" width="800" height="140" fill="${C.deep}"/>
    <path d="M0 460H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="400" cy="470" rx="300" ry="40" fill="#000" opacity=".6" filter="url(#soft)"/>
    <ellipse cx="400" cy="450" rx="290" ry="52" fill="${C.char3}"/>
    <ellipse cx="400" cy="444" rx="250" ry="40" fill="${C.char2}"/>
    ${canele(300, 450, 1.1)}${canele(420, 440, 1)}
    ${g(560, 448, `<ellipse rx="80" ry="26" fill="#A8692F"/><ellipse cy="-4" rx="74" ry="22" fill="#C08040"/>${chips}`)}`;
  return frame(800, 600, 59, inner, { glow: [0.5, 0.5, 0.5], glowOpacity: 0.45 });
}

/* Brew devices, 800×800 */

function brewV60() {
  const inner = `
    <rect y="640" width="800" height="160" fill="${C.deep}"/>
    <path d="M0 640H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="360" cy="648" rx="200" ry="18" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(340, 640, v60Set(true), 0, 1.15)}
    ${g(640, 330, kettle(true), -28, 0.9)}
    <path d="M495 238Q420 250 350 300" fill="none" stroke="${C.bone}" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`;
  return frame(800, 800, 61, inner, { glow: [0.45, 0.5, 0.5], glowOpacity: 0.45 });
}

function brewAeropress() {
  const r = rng(67);
  const press = `
    <path d="M-150 0H150L140 -150Q138 -170 118 -170H-118Q-138 -170 -140 -150Z" fill="${C.bone}"/>
    <path d="M150 -130C210 -130 210 -40 146 -40" fill="none" stroke="${C.bone}" stroke-width="16"/>
    <path d="M90 -170L130 0" stroke="${C.ember}" stroke-width="30" opacity=".2"/>
    <rect x="-110" y="-196" width="220" height="26" rx="6" fill="${C.char3}"/>
    <rect x="-90" y="-440" width="180" height="244" rx="10" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-opacity=".6" stroke-width="5"/>
    <rect x="-86" y="-330" width="172" height="130" fill="${C.coffee}"/>
    <path d="M-86 -330H86" stroke="${C.crema}" stroke-width="6"/>
    ${[-380, -330, -280].map((y) => `<path d="M60 ${y}H86" stroke="${C.bone}" stroke-opacity=".6" stroke-width="3"/>`).join('')}
    <rect x="-76" y="-560" width="152" height="140" rx="8" fill="${C.char3}"/>
    <rect x="-76" y="-560" width="152" height="140" rx="8" fill="url(#rimR)"/>
    <rect x="-100" y="-580" width="200" height="26" rx="8" fill="${C.char2}"/>
    <path d="M-100 -567H-140M100 -567H140" stroke="${C.char2}" stroke-width="18" stroke-linecap="round"/>`;
  const inner = `
    <rect y="680" width="800" height="120" fill="${C.deep}"/>
    <path d="M0 680H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="380" cy="688" rx="200" ry="18" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(370, 680, press, 0, 1)}
    ${g(650, 640, `<rect x="-14" y="-200" width="28" height="200" rx="6" fill="${C.char3}"/><rect x="-30" y="-230" width="60" height="50" rx="8" fill="${C.char3}"/>`, 18)}
    ${scatterBeans(r, 160, 700, 70, 14, 7)}`;
  return frame(800, 800, 67, inner, { glow: [0.46, 0.42, 0.5], glowOpacity: 0.45 });
}

function brewFrenchPress() {
  const r = rng(71);
  const press = `
    <rect x="-130" y="-420" width="260" height="410" rx="16" fill="${C.glass}" fill-opacity=".1"/>
    <rect x="-126" y="-330" width="252" height="316" rx="12" fill="${C.coffee}"/>
    <rect x="-126" y="-340" width="252" height="26" fill="${C.crema}" opacity=".8"/>
    <path d="M70 -420L80 -14" stroke="${C.ember}" stroke-width="34" opacity=".2"/>
    <rect x="-130" y="-420" width="260" height="410" rx="16" fill="none" stroke="${C.glass}" stroke-opacity=".55" stroke-width="5"/>
    <path d="M-150 -380V-20Q-150 0 -130 0H130Q150 0 150 -20V-380" fill="none" stroke="${C.brass}" stroke-width="12"/>
    <path d="M150 -360C240 -360 240 -80 150 -80" fill="none" stroke="${C.char3}" stroke-width="30" stroke-linecap="round"/>
    <path d="M-140 -436H140L120 -470H-120Z" fill="${C.brass}"/>
    <path d="M-150 -380L-190 -420" stroke="${C.brass}" stroke-width="12" stroke-linecap="round"/>
    <path d="M0 -470V-640" stroke="${C.boneDim}" stroke-width="10"/>
    <circle cy="-660" r="26" fill="${C.brass}"/>
    <path d="M-122 -404H122" stroke="${C.boneDim}" stroke-width="6"/>
    <path d="M-60 -10H-150V0H150V-10H60" stroke="${C.brassDeep}" stroke-width="8"/>`;
  const inner = `
    <rect y="720" width="800" height="80" fill="${C.deep}"/>
    <path d="M0 720H800" stroke="${C.brass}" stroke-opacity=".45" stroke-width="2"/>
    <ellipse cx="380" cy="728" rx="220" ry="18" fill="#000" opacity=".6" filter="url(#soft)"/>
    ${g(380, 720, press, 0, 0.98)}
    ${g(660, 720, sideCup(100, 74))}
    ${scatterBeans(r, 150, 740, 70, 10, 6)}`;
  return frame(800, 800, 71, inner, { glow: [0.46, 0.45, 0.5], glowOpacity: 0.45 });
}

/* ------------------------------------------------------------------ */
/* Jobs                                                                */
/* ------------------------------------------------------------------ */

// Keep these in step with src/templates/ember/data/beans.ts (name, origin, roast).
const bags = [
  ['guji', { name: 'Wildflower', origin: 'Ethiopia · Guji', label: '#E9D49A', roast: 1, accent: C.brass }],
  ['nyeri', { name: 'Blackcurrant Hill', origin: 'Kenya · Nyeri', label: '#6E4A86', roast: 2, accent: '#9A6FB8' }],
  ['huila', { name: 'El Mirador', origin: 'Colombia · Huila', label: '#C8452F', roast: 2 }],
  ['huehue', { name: 'Volcán', origin: 'Guatemala', label: '#3E8C86', roast: 3, accent: '#5FB3AC' }],
  ['cerrado', { name: 'Low Light', origin: 'Brazil · Cerrado', label: C.brass, roast: 4, accent: C.brass }],
  ['night-shift', { name: 'Night Shift', origin: 'House espresso', label: C.ember, roast: 4 }],
  ['furnace', { name: 'Furnace', origin: 'Dark roast blend', label: C.char3, roast: 5 }],
  ['afterglow', { name: 'Afterglow', origin: 'Decaf · Colombia', label: '#E8A3A0', roast: 3, accent: '#E8A3A0' }],
];

const jobs = [
  ['hero', espressoMachine],
  ['roastery', roaster],
  ['counter', counter],
  ['latte', latteTopDown],
  ['menu-espresso', menuEspresso],
  ['menu-slow', menuSlow],
  ['menu-after-dark', menuAfterDark],
  ['menu-counter', menuCounter],
  ['brew-v60', brewV60],
  ['brew-aeropress', brewAeropress],
  ['brew-french-press', brewFrenchPress],
  ...bags.map(([id, opts], i) => [`bean-${id}`, () => bag(100 + i * 7, opts)]),
];

let count = 0;
for (const [name, make] of jobs) {
  // next/image recognises an SVG by its leading `<?xml` declaration.
  const svg = make().replace(/>\s+</g, '><').replace(/\s*\n\s*/g, ' ');
  writeFileSync(join(OUT, `${name}.svg`), `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`, 'utf8');
  count += 1;
}
console.log(`Generated ${count} placeholder images in public/images/ember/`);
