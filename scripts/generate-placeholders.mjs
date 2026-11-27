/**
 * Generates the placeholder art in /public/images.
 *
 * These are deliberately abstract, hand-composed SVGs in the brand palette —
 * overhead tea-set flat-lays, pastry close-ups and interior vignettes — so the
 * site is complete and on-brand before real photography exists.
 *
 * Swap any file for a real .jpg/.webp of the same name+aspect and nothing else
 * has to change. Run with:  npm run placeholders
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
mkdirSync(OUT, { recursive: true });

const C = {
  cream: '#EAE3D3', // parchment — the menu paper
  creamDeep: '#DCD3BF',
  shell: '#FBF7EE',
  rose: '#2E9C7C', // jade — the logo badge green
  roseSoft: '#CFE8DE',
  sage: '#7D9A63',
  sageSoft: '#DCE5CD',
  espresso: '#232B21', // ink
  gold: '#7D9A63', // rules are sage now; kept as a key so the art code is unchanged
  goldSoft: '#E4E7D2',
};

/** Tiny deterministic RNG so re-running yields byte-identical art. */
function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
const between = (r, a, b) => a + r() * (b - a);

const defs = (id) => `
  <defs>
    <radialGradient id="light-${id}" cx="32%" cy="18%" r="86%">
      <stop offset="0%" stop-color="${C.shell}"/>
      <stop offset="55%" stop-color="${C.cream}"/>
      <stop offset="100%" stop-color="${C.creamDeep}"/>
    </radialGradient>
    <linearGradient id="wood-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8D6C0"/>
      <stop offset="100%" stop-color="#D8C0A4"/>
    </linearGradient>
    <filter id="soft-${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="9"/>
    </filter>
  </defs>`;

/** Warm window light spilling across the frame. */
const sunbeam = (w, h, id) => `
  <g opacity="0.5">
    <ellipse cx="${w * 0.24}" cy="${h * 0.12}" rx="${w * 0.34}" ry="${h * 0.3}"
      fill="${C.shell}" filter="url(#soft-${id})"/>
  </g>`;

/** Line-art botanical sprig — the recurring floral accent. */
function sprig(x, y, scale, rot, stroke = C.sage) {
  const leaves = [0, 1, 2, 3, 4]
    .map((i) => {
      const t = 12 + i * 15;
      const side = i % 2 === 0 ? 1 : -1;
      return `<path d="M0 -${t} q ${side * 13} -6 ${side * 17} -16 q -${side * 15} -1 -${side * 17} 16 z" fill="none" stroke="${stroke}" stroke-width="2"/>`;
    })
    .join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" opacity="0.55">
    <path d="M0 0 C 2 -30 -2 -58 0 -86" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
    ${leaves}
    <circle cx="0" cy="-90" r="5" fill="none" stroke="${stroke}" stroke-width="2"/>
  </g>`;
}

/** Teapot seen from above: body, spout, handle, lid knob. */
function teapotTop(x, y, s, body, trim) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="6" cy="8" rx="62" ry="58" fill="${C.espresso}" opacity="0.1"/>
    <path d="M-58 -6 q -26 -4 -34 8 q 14 12 34 12" fill="${body}" stroke="${trim}" stroke-width="2.5"/>
    <path d="M58 -18 q 40 -6 40 22 q 0 26 -34 24" fill="none" stroke="${trim}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="60" fill="${body}" stroke="${trim}" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="46" fill="none" stroke="${trim}" stroke-width="1.5" opacity="0.75"/>
    <circle cx="0" cy="0" r="20" fill="${C.shell}" stroke="${trim}" stroke-width="2"/>
    <circle cx="0" cy="0" r="7" fill="${trim}"/>
    <path d="M-34 -30 q 12 10 8 24" fill="none" stroke="${C.shell}" stroke-width="3" opacity="0.7" stroke-linecap="round"/>
  </g>`;
}

/** Teacup on a saucer, from above, with tea inside. */
function cupTop(x, y, s, body, tea) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="4" cy="6" rx="52" ry="50" fill="${C.espresso}" opacity="0.09"/>
    <circle cx="0" cy="0" r="50" fill="${C.shell}" stroke="${C.gold}" stroke-width="1.6"/>
    <circle cx="0" cy="0" r="43" fill="none" stroke="${C.gold}" stroke-width="0.9" opacity="0.7"/>
    <path d="M34 0 q 22 0 22 16 q 0 14 -20 12" fill="none" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="33" fill="${body}" stroke="${C.gold}" stroke-width="1.6"/>
    <circle cx="0" cy="0" r="25" fill="${tea}"/>
    <ellipse cx="-9" cy="-9" rx="8" ry="5" fill="${C.shell}" opacity="0.35"/>
  </g>`;
}

/** A round plate carrying scones / cake / whatever the treat function draws. */
function plate(x, y, s, contents) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="5" cy="7" rx="72" ry="68" fill="${C.espresso}" opacity="0.09"/>
    <circle cx="0" cy="0" r="70" fill="${C.shell}" stroke="${C.gold}" stroke-width="1.6"/>
    <circle cx="0" cy="0" r="58" fill="none" stroke="${C.roseSoft}" stroke-width="3"/>
    ${contents}
  </g>`;
}

const scones = `
  <g>
    <circle cx="-20" cy="-12" r="24" fill="${C.goldSoft}" stroke="#C9A87C" stroke-width="2"/>
    <circle cx="22" cy="-4" r="24" fill="${C.goldSoft}" stroke="#C9A87C" stroke-width="2"/>
    <circle cx="0" cy="28" r="24" fill="${C.goldSoft}" stroke="#C9A87C" stroke-width="2"/>
    <path d="M-40 -14 q 20 8 40 0" fill="none" stroke="#C9A87C" stroke-width="1.6"/>
    <path d="M2 -6 q 20 8 40 0" fill="none" stroke="#C9A87C" stroke-width="1.6"/>
  </g>`;

const cakeSlice = `
  <g transform="rotate(-12)">
    <path d="M-42 26 L 0 -34 L 42 26 Z" fill="${C.roseSoft}" stroke="${C.rose}" stroke-width="2"/>
    <path d="M-28 8 L 0 -34 L 28 8 Z" fill="${C.shell}" opacity="0.8"/>
    <path d="M-42 26 q 42 14 84 0" fill="${C.rose}" opacity="0.35"/>
    <circle cx="0" cy="-40" r="7" fill="${C.rose}"/>
  </g>`;

const macarons = `
  <g>
    <circle cx="-26" cy="0" r="18" fill="${C.roseSoft}" stroke="${C.rose}" stroke-width="2"/>
    <circle cx="12" cy="-20" r="18" fill="${C.sageSoft}" stroke="${C.sage}" stroke-width="2"/>
    <circle cx="18" cy="20" r="18" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2"/>
  </g>`;

const pasta = `
  <g>
    <circle cx="0" cy="0" r="40" fill="${C.goldSoft}" opacity="0.85"/>
    ${[0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          `<path d="M${-34 + i * 13} -26 q 10 26 -2 52" fill="none" stroke="#D9B87E" stroke-width="3" stroke-linecap="round"/>`,
      )
      .join('')}
    <circle cx="-10" cy="6" r="8" fill="${C.rose}" opacity="0.8"/>
    <circle cx="16" cy="-8" r="6" fill="${C.sage}" opacity="0.75"/>
  </g>`;

const brunch = `
  <g>
    <circle cx="-18" cy="-6" r="22" fill="${C.shell}" stroke="${C.goldSoft}" stroke-width="2"/>
    <circle cx="-18" cy="-6" r="10" fill="${C.gold}" opacity="0.85"/>
    <rect x="6" y="-30" width="46" height="34" rx="6" fill="${C.goldSoft}" stroke="#C9A87C" stroke-width="2"/>
    <path d="M-40 26 q 40 16 80 0" fill="none" stroke="${C.sage}" stroke-width="3"/>
  </g>`;

/** A folded linen napkin under the china. */
function napkin(x, y, s, rot, tone) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-105" y="-70" width="210" height="140" rx="10" fill="${tone}" opacity="0.75"/>
    <rect x="-105" y="-70" width="210" height="140" rx="10" fill="none" stroke="${C.gold}" stroke-width="2" opacity="0.5"/>
    <line x1="-105" y1="-24" x2="105" y2="-24" stroke="${C.gold}" stroke-width="1.5" opacity="0.35"/>
    <line x1="-105" y1="22" x2="105" y2="22" stroke="${C.gold}" stroke-width="1.5" opacity="0.35"/>
  </g>`;
}

/** Loose petals scattered across the cloth. */
function petals(r, w, h, count, tone) {
  return Array.from({ length: count }, () => {
    const x = between(r, w * 0.05, w * 0.95).toFixed(0);
    const y = between(r, h * 0.05, h * 0.95).toFixed(0);
    const rot = between(r, 0, 360).toFixed(0);
    const s = between(r, 0.7, 1.3).toFixed(2);
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="0.5">
      <path d="M0 0 q 11 -8 16 -18 q -14 -2 -16 18 z" fill="${tone}"/>
    </g>`;
  }).join('');
}

/**
 * Overhead flat-lay: the signature "aesthetic cafe" shot — a full table of
 * china, generously scaled and always carrying some rose and some sage.
 */
function flatlay(seed, w, h, treat) {
  const r = rng(seed);
  const id = `f${seed}`;
  const u = Math.min(w, h) / 900; // keeps props the same size in any frame

  // Always mix a warm and a cool piece so nothing comes out all-beige.
  const potBody = pick(r, [C.roseSoft, C.sageSoft]);
  const potTrim = potBody === C.roseSoft ? C.rose : C.sage;
  const cupTrim = potBody === C.roseSoft ? C.sage : C.rose;
  const tea = pick(r, ['#C98A5B', '#B87333', '#D9B87E']);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  ${defs(id)}
  <rect width="${w}" height="${h}" fill="url(#light-${id})"/>
  <ellipse cx="${w * 0.46}" cy="${h * 0.52}" rx="${w * 0.62}" ry="${h * 0.6}" fill="url(#wood-${id})" opacity="0.45"/>
  ${sunbeam(w, h, id)}
  ${napkin(w * 0.2, h * 0.76, 1.15 * u, -13, C.cream)}
  ${plate(w * 0.66, h * 0.62, 1.55 * u, treat)}
  ${teapotTop(w * 0.29, h * 0.33, 1.5 * u, potBody, potTrim)}
  ${cupTop(w * 0.72, h * 0.24, 1.15 * u, C.shell, tea)}
  ${cupTop(w * 0.21, h * 0.75, 1.0 * u, C.shell, tea)}
  <g transform="translate(${w * 0.45} ${h * 0.88}) scale(${1.0 * u})">
    <ellipse cx="4" cy="6" rx="54" ry="50" fill="${C.espresso}" opacity="0.08"/>
    <circle cx="0" cy="0" r="52" fill="${C.shell}" stroke="${C.gold}" stroke-width="1.6"/>
    <g transform="scale(0.8)">${macarons}</g>
  </g>
  <g transform="translate(${w * 0.9} ${h * 0.62}) rotate(8)">
    <rect x="-7" y="-70" width="14" height="140" rx="7" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.5" opacity="0.8"/>
  </g>
  ${sprig(w * 0.08, h * 0.99, 1.5 * u, 12)}
  ${sprig(w * 0.95, h * 0.2, 1.2 * u, 168)}
  ${petals(r, w, h, 7, cupTrim === C.rose ? C.rose : C.sage)}
</svg>`;
}

/**
 * Interior vignette: shelves of mismatched teapots, warm window light.
 * Pots are sized to the shelf run and seated on the plank rather than floating.
 */
function interior(seed, w, h) {
  const r = rng(seed);
  const id = `i${seed}`;

  const shelfX = w * 0.05;
  const shelfW = w * 0.56;
  const shelfYs = [h * 0.34, h * 0.61, h * 0.88];
  const potNativeW = 190; // -95..95 including spout and handle
  const potBaseY = 66; // distance from origin down to where the pot sits

  const pots = shelfYs
    .map((y, row) => {
      const count = row === 1 ? 4 : 3;
      const cell = shelfW / count;
      // Fill ~86% of each cell so neighbours nearly touch, like a real shelf.
      const scale = (cell * 0.86) / potNativeW;
      return Array.from({ length: count }, (_, i) => {
        const s = scale * between(r, 0.88, 1.06);
        const x = shelfX + cell * (i + 0.5) + between(r, -cell * 0.04, cell * 0.04);
        const body = pick(r, [C.roseSoft, C.sageSoft, C.shell, C.goldSoft, C.cream]);
        const trim = pick(r, [C.rose, C.sage, C.gold, C.espresso]);
        return sidePot(x, y - potBaseY * s, s, body, trim);
      }).join('');
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  ${defs(id)}
  <defs>
    <linearGradient id="pane-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFDF9"/>
      <stop offset="70%" stop-color="#F7EEDF"/>
      <stop offset="100%" stop-color="#EFE3CF"/>
    </linearGradient>
    <clipPath id="panec-${id}">
      <rect x="${w * 0.68}" y="${h * 0.06}" width="${w * 0.27}" height="${h * 0.7}" rx="${w * 0.135}"/>
    </clipPath>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#light-${id})"/>
  <rect x="${w * 0.68}" y="${h * 0.06}" width="${w * 0.27}" height="${h * 0.7}" rx="${w * 0.135}"
    fill="url(#pane-${id})"/>
  <g clip-path="url(#panec-${id})">
    <circle cx="${w * 0.9}" cy="${h * 0.66}" r="${h * 0.13}" fill="${C.sageSoft}" opacity="0.75"/>
    <circle cx="${w * 0.74}" cy="${h * 0.71}" r="${h * 0.1}" fill="${C.sageSoft}" opacity="0.6"/>
    <circle cx="${w * 0.83}" cy="${h * 0.2}" r="${h * 0.07}" fill="${C.goldSoft}" opacity="0.5"/>
  </g>
  <rect x="${w * 0.68}" y="${h * 0.06}" width="${w * 0.27}" height="${h * 0.7}" rx="${w * 0.135}"
    fill="none" stroke="${C.gold}" stroke-width="4" opacity="0.55"/>
  <line x1="${w * 0.815}" y1="${h * 0.06}" x2="${w * 0.815}" y2="${h * 0.76}" stroke="${C.gold}" stroke-width="3" opacity="0.4"/>
  <line x1="${w * 0.68}" y1="${h * 0.41}" x2="${w * 0.95}" y2="${h * 0.41}" stroke="${C.gold}" stroke-width="3" opacity="0.3"/>
  ${sunbeam(w, h, id)}
  ${shelfYs
    .map(
      (y) =>
        `<g><rect x="${shelfX}" y="${y}" width="${shelfW}" height="${h * 0.016}" rx="4"
          fill="url(#wood-${id})" stroke="${C.gold}" stroke-width="1.5" opacity="0.95"/>
        <rect x="${shelfX}" y="${y + h * 0.016}" width="${shelfW}" height="${h * 0.008}" rx="3"
          fill="${C.espresso}" opacity="0.08"/></g>`,
    )
    .join('')}
  ${pots}
  <g transform="translate(${w * 0.83} ${h * 0.9})">
    ${cupTop(0, 0, 0.9, C.shell, '#C98A5B')}
  </g>
  ${sprig(w * 0.97, h * 0.72, 2.1, -14)}
  ${sprig(w * 0.655, h * 0.99, 1.7, 10)}
</svg>`;
}

/** Teapot in profile — used on the shelves. */
function sidePot(x, y, s, body, trim) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="66" rx="66" ry="9" fill="${C.espresso}" opacity="0.12"/>
    <path d="M-54 20 C -78 12 -93 -14 -97 -40 L -83 -47 C -77 -22 -66 -6 -50 -4 Z"
      fill="${body}" stroke="${trim}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M56 -14 q 34 6 30 34 q -4 22 -30 22" fill="none" stroke="${trim}" stroke-width="8" stroke-linecap="round"/>
    <path d="M-58 -6 q 0 -46 58 -46 q 58 0 58 46 q 0 56 -58 56 q -58 0 -58 -56 z" fill="${body}" stroke="${trim}" stroke-width="3"/>
    <path d="M-40 -46 q 40 -16 80 0" fill="${body}" stroke="${trim}" stroke-width="3"/>
    <circle cx="0" cy="-58" r="8" fill="${trim}"/>
    <path d="M-30 6 q 30 16 60 0" fill="none" stroke="${trim}" stroke-width="2" opacity="0.6"/>
  </g>`;
}

const jobs = [
  ['hero', () => interior(7, 1600, 1100)],
  ['about-shelves', () => interior(11, 1200, 800)],
  ['about-corner', () => interior(23, 1200, 800)],
  ['contact-front', () => interior(31, 1200, 800)],
  // one per menu category
  ['menu-tea', () => flatlay(3, 900, 900, macarons)],
  ['menu-coffee', () => flatlay(41, 900, 900, macarons)],
  ['menu-chocolate', () => flatlay(43, 900, 900, cakeSlice)],
  ['menu-matcha', () => flatlay(47, 900, 900, macarons)],
  ['menu-soda', () => flatlay(53, 900, 900, macarons)],
  ['menu-soup', () => flatlay(59, 900, 900, brunch)],
  ['menu-snacks', () => flatlay(13, 900, 900, scones)],
  ['menu-sandwiches', () => flatlay(61, 900, 900, brunch)],
  ['menu-mains', () => flatlay(9, 900, 900, pasta)],
  ['menu-sides', () => flatlay(67, 900, 900, brunch)],
  ['menu-sweets', () => flatlay(17, 900, 900, cakeSlice)],
  ['feature-afternoon-tea', () => flatlay(21, 1200, 900, scones)],
  ['feature-rose-latte', () => flatlay(27, 1200, 900, macarons)],
  ['feature-victoria', () => flatlay(29, 1200, 900, cakeSlice)],
];

for (let i = 1; i <= 6; i += 1) {
  const treat = [scones, cakeSlice, macarons, brunch, pasta, scones][i - 1];
  jobs.push([`event-${i}`, () => flatlay(40 + i * 6, 1200, 800, treat)]);
}
for (let i = 1; i <= 8; i += 1) {
  const treat = [macarons, scones, cakeSlice, brunch, pasta, macarons, scones, cakeSlice][i - 1];
  jobs.push([`gram-${i}`, () => flatlay(100 + i * 4, 800, 800, treat)]);
}

// cafe galleries — six per cafe, distinct so no photo appears at both
for (let i = 1; i <= 6; i += 1) {
  const treat = [scones, pasta, cakeSlice, macarons, brunch, scones][i - 1];
  jobs.push([`kitchen-${i}`, () => flatlay(200 + i * 7, 1200, 900, treat)]);
}
for (let i = 1; i <= 6; i += 1) {
  const treat = [scones, cakeSlice, cakeSlice, macarons, pasta, scones][i - 1];
  jobs.push([`tearoom-${i}`, () => flatlay(300 + i * 7, 1200, 900, treat)]);
}

let count = 0;
for (const [name, make] of jobs) {
  // The XML declaration matters: next/image recognises an SVG by a leading
  // `<?xml` (or via sharp, if installed) and rejects it as "not a valid image"
  // otherwise.
  writeFileSync(join(OUT, `${name}.svg`), `<?xml version="1.0" encoding="UTF-8"?>\n${make()}\n`, 'utf8');
  count += 1;
}
console.log(`Brewed ${count} placeholder images into public/images/`);
