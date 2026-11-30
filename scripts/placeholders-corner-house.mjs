/**
 * Generates the Corner House placeholder art in /public/images/corner-house.
 *
 * Modern, flat, geometric illustrations in the brand palette (terracotta,
 * slate blue and warm cream): overhead food-and-drink flat-lays on a lightly
 * textured tabletop (terrazzo, tile grid or linen), plus simple front-on cafe
 * interiors (counter, espresso machine, pendant lamps, shelves, windows).
 * They are deliberately clean and obviously placeholder, so the site is
 * complete before real photography exists.
 *
 * Output is deterministic (seeded RNG, fixed number formatting), so re-running
 * yields byte-identical files. Each SVG is self-contained: no fonts, images,
 * scripts or external references.
 *
 * Swap any file for a real .jpg/.webp of the same name+aspect and nothing else
 * has to change. Run with:  npm run placeholders (or node scripts/placeholders-corner-house.mjs)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'corner-house');
mkdirSync(OUT, { recursive: true });

const C = {
  canvas: '#F5F0E8', // page base
  canvasDeep: '#EAE2D5',
  paper: '#FFFCF7',
  primary: '#A3462A', // terracotta
  primaryBright: '#D16A43',
  primarySoft: '#F6DDD0',
  primaryDeep: '#8A3920',
  accent: '#8496A3', // slate blue
  accentSoft: '#DDE4E9',
  accentDeep: '#405566',
  ink: '#22262B',
  inkSoft: '#545B64',
};

/** Muted food tones, kept in the terracotta / slate / cream family. */
const F = {
  coffee: '#5E3D2B',
  crema: '#A8754C',
  cremaLight: '#C9935F',
  milk: '#F7EBDA',
  crust: '#B97A41',
  crustDeep: '#94592A',
  bread: '#E2BE84',
  crumb: '#F1DFBC',
  toast: '#D9A964',
  leaf: '#7C8C55',
  leafDeep: '#56653A',
  avo: '#C5CB86',
  tomato: '#C2523A',
  yolk: '#E3A23A',
  choc: '#5A3828',
  chocLight: '#7A503A',
  wood: '#CDA982',
  woodDeep: '#AD875F',
  steel: '#C5CDD3',
  steelDeep: '#97A3AC',
  berry: '#8E3F4C',
  citrus: '#E2BC56',
  amber: '#B0703C',
  matcha: '#99A766',
  kraft: '#C9A57A',
};

/** Small deterministic RNG (mulberry32) so re-running yields byte-identical art. */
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
const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
const between = (r, a, b) => a + r() * (b - a);
const f = (v) => Math.round(v * 10) / 10;
const T = (x, y, s = 1, rot = 0) =>
  `translate(${f(x)} ${f(y)})${rot ? ` rotate(${f(rot)})` : ''}${s !== 1 ? ` scale(${Math.round(s * 1000) / 1000})` : ''}`;
const grp = (x, y, s, rot, body) => `<g transform="${T(x, y, s, rot)}">${body}</g>`;

/** A smooth irregular closed shape (organic edges for eggs, cookies, dough). */
function blob(r, rx, n = 9, j = 0.12, ry = rx) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (r() * 2 - 1) * j;
    return [Math.cos(a) * rx * k, Math.sin(a) * ry * k];
  });
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${f(m0[0])} ${f(m0[1])}`;
  for (let i = 0; i < n; i += 1) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % n]);
    d += `Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return `${d}Z`;
}

/**
 * Place an item {b: body, sh: shadow} with a soft drop shadow that always falls
 * down-right regardless of the item's rotation.
 */
function put(x, y, s, rot, it) {
  if (typeof it === 'string') it = { b: it };
  let shadow = '';
  if (it.sh) {
    const shape =
      typeof it.sh === 'number'
        ? `<circle r="${it.sh}"/>`
        : `<rect x="${f(-it.sh[0] / 2)}" y="${f(-it.sh[1] / 2)}" width="${it.sh[0]}" height="${it.sh[1]}" rx="${it.sh[2] ?? 10}"/>`;
    shadow = `<g transform="${T(x + 8 * s, y + 13 * s, s, rot)}" fill="${C.ink}" opacity=".17" filter="url(#bl)">${shape}</g>`;
  }
  return shadow + grp(x, y, s, rot, it.b);
}

const doc = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">${inner}</svg>`;

const blurDef = (sd = 9) =>
  `<filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;

/* ------------------------------------------------------------------ */
/* Tabletop                                                            */
/* ------------------------------------------------------------------ */

function tabletop(r, w, h, kind, base) {
  let pat;
  if (kind === 'terrazzo') {
    const tones = [C.primarySoft, C.accentSoft, C.canvasDeep, C.accent, C.primaryBright, C.paper, C.inkSoft];
    const chips = Array.from({ length: 34 }, () => {
      const cx = between(r, 10, 250);
      const cy = between(r, 10, 250);
      const rad = between(r, 2, 6.5);
      const n = 4 + Math.floor(r() * 3);
      const pts = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + r();
        const k = rad * between(r, 0.6, 1.2);
        return `${f(cx + Math.cos(a) * k)},${f(cy + Math.sin(a) * k)}`;
      }).join(' ');
      const tone = pick(r, tones);
      const op = tone === C.accent || tone === C.primaryBright || tone === C.inkSoft ? 0.35 : 0.9;
      return `<polygon points="${pts}" fill="${tone}" opacity="${op}"/>`;
    }).join('');
    pat = `<pattern id="tx" width="260" height="260" patternUnits="userSpaceOnUse">${chips}</pattern>`;
  } else if (kind === 'grid') {
    pat = `<pattern id="tx" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="${C.ink}" stroke-opacity=".07" stroke-width="2"/></pattern>`;
  } else {
    pat = `<pattern id="tx" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5H6M4.5 0V6" stroke="${C.ink}" stroke-opacity=".05" stroke-width="1.2"/></pattern>`;
  }
  const defs = `<defs>${blurDef()}${pat}
    <radialGradient id="vg" cx="40%" cy="35%" r="80%"><stop offset="55%" stop-color="${C.ink}" stop-opacity="0"/><stop offset="100%" stop-color="${C.ink}" stop-opacity=".09"/></radialGradient>
  </defs>`;
  return `${defs}<rect width="${w}" height="${h}" fill="${base}"/><rect width="${w}" height="${h}" fill="url(#tx)"/>`;
}
const vignette = (w, h) => `<rect width="${w}" height="${h}" fill="url(#vg)"/>`;

/* ------------------------------------------------------------------ */
/* Overhead props (local units, ~900px frame)                          */
/* ------------------------------------------------------------------ */

const plateSvg = (R, rim = C.paper, well = rim) =>
  `<circle r="${R}" fill="${rim}" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/><circle r="${f(R * 0.76)}" fill="${well}" stroke="${C.ink}" stroke-opacity=".06" stroke-width="2"/>`;

const heart = () =>
  `<path d="M0 22C-34 2-26-30 0-13C26-30 34 2 0 22Z" fill="${F.milk}"/><path d="M0-24V22" stroke="${F.crema}" stroke-width="2.5"/>`;
const rosetta = () => {
  let s = '';
  for (let k = 0; k < 6; k += 1) {
    const y = -22 + k * 8.4;
    const w = 8 + k * 3.8;
    s += `<path d="M${f(-w)} ${f(y)}Q0 ${f(y + 12)} ${f(w)} ${f(y)}" fill="none" stroke="${F.milk}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return `${s}<circle cy="-29" r="6" fill="${F.milk}"/><path d="M0-30V30" stroke="${F.milk}" stroke-width="2.5"/>`;
};
const tulip = () =>
  `<g fill="${F.milk}" stroke="${F.crema}" stroke-width="2"><ellipse cy="14" rx="24" ry="13"/><ellipse cy="-3" rx="18" ry="10"/><path d="M0 -6C-16-14-12-30 0-22C12-30 16-14 0-6Z"/></g>`;

const cupRim = `stroke="${C.ink}" stroke-opacity=".1" stroke-width="2"`;

function latte(o = {}) {
  const cup = o.cup || C.paper;
  const art = o.art === 'rosetta' ? rosetta() : o.art === 'tulip' ? tulip() : heart();
  const R = o.small ? 40 : 47;
  return {
    sh: 68,
    b: `${plateSvg(68, o.saucer || C.paper)}
    <rect x="${R - 8}" y="-10" width="30" height="20" rx="10" fill="${cup}" ${cupRim}/>
    <circle r="${R}" fill="${cup}" ${cupRim}/>
    <circle r="${R - 7}" fill="${F.crema}"/>
    <circle r="${R - 7}" fill="none" stroke="${F.coffee}" stroke-width="4" opacity=".5"/>
    ${o.small ? `<g transform="scale(.85)">${art}</g>` : art}
    <g transform="translate(-4 54) rotate(-8)"><ellipse cx="-26" rx="9" ry="6" fill="${F.steel}"/><rect x="-18" y="-2.5" width="44" height="5" rx="2.5" fill="${F.steel}"/></g>`,
  };
}

function espresso(o = {}) {
  const cup = o.cup || C.paper;
  return {
    sh: 52,
    b: `${plateSvg(52, o.saucer || C.paper)}
    <rect x="24" y="-7" width="22" height="14" rx="7" fill="${cup}" ${cupRim}/>
    <circle r="31" fill="${cup}" ${cupRim}/>
    <circle r="25" fill="${F.coffee}"/>
    <circle r="22" fill="${F.crema}"/>
    <path d="M-13-5C-4-15 11-12 13-1C6-8-4-6-13-5Z" fill="${F.cremaLight}"/>
    <circle cx="-7" cy="8" r="4" fill="${F.cremaLight}" opacity=".7"/>
    <g transform="translate(-4 41) rotate(-10)"><ellipse cx="-18" rx="7" ry="5" fill="${F.steel}"/><rect x="-12" y="-2" width="32" height="4" rx="2" fill="${F.steel}"/></g>`,
  };
}

function mug(kind, color) {
  const inner = { amber: F.amber, choc: F.choc, matcha: F.matcha }[kind];
  let top = '';
  if (kind === 'amber') {
    top = `<ellipse cx="-12" cy="-14" rx="16" ry="9" fill="#C98A55" opacity=".7"/>
      <path d="M10-20Q40-44 70-60" fill="none" stroke="${C.paper}" stroke-width="1.6"/>
      <g transform="translate(76 -64) rotate(28)"><rect x="-11" y="-14" width="22" height="28" rx="2" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="1.5"/><rect x="-6" y="-5" width="12" height="10" rx="1" fill="${C.primary}" opacity=".8"/></g>`;
  } else if (kind === 'choc') {
    const ms = [
      [-14, -12, 15],
      [12, -18, 40],
      [16, 8, 70],
      [-8, 14, 20],
      [-24, 6, 55],
      [2, -2, 5],
    ];
    top = `<circle r="40" fill="${F.chocLight}" opacity=".5"/>${ms
      .map(
        ([x, y, a], i) =>
          `<rect x="-7" y="-7" width="14" height="14" rx="3.5" transform="${T(x, y, 1, a)}" fill="${i % 3 === 1 ? C.primarySoft : C.paper}" stroke="${C.canvasDeep}" stroke-width="1"/>`,
      )
      .join('')}`;
  } else {
    top = `<path d="M0 20C-30 2-24-26 0-11C24-26 30 2 0 20Z" fill="#EEF0DA"/><path d="M0-22V20" stroke="${F.matcha}" stroke-width="2"/>`;
  }
  return {
    sh: 58,
    b: `<rect x="40" y="-15" width="30" height="30" rx="13" fill="none" stroke="${color}" stroke-width="10"/>
    <circle r="52" fill="${color}"/>
    <circle r="44" fill="${inner}"/>
    <circle r="48" fill="none" stroke="${C.paper}" stroke-opacity=".25" stroke-width="3"/>
    ${top}`,
  };
}

function citrusSlice(col = F.citrus) {
  const seg = [0, 1, 2, 3, 4, 5, 6, 7]
    .map((i) => {
      const a = (i / 8) * Math.PI * 2;
      return `M0 0L${f(Math.cos(a) * 14)} ${f(Math.sin(a) * 14)}`;
    })
    .join('');
  return `<circle r="17" fill="${C.paper}"/><circle r="15" fill="${col}"/><path d="${seg}" stroke="${C.paper}" stroke-width="1.5" opacity=".8"/>`;
}

function iced(kind, r) {
  const drink = { coffee: '#9B6A47', soda: '#CF7A6B', lemon: '#E3C66A', matcha: '#A9B577' }[kind];
  const straw = { coffee: C.accentDeep, soda: C.paper, lemon: C.primary, matcha: C.paper }[kind];
  const cubes = [
    [-14, -10],
    [13, -15],
    [6, 14],
    [-16, 16],
  ]
    .map(
      ([x, y]) =>
        `<rect x="-11" y="-11" width="22" height="22" rx="5" transform="${T(x, y, 1, between(r, -30, 30))}" fill="${C.paper}" fill-opacity=".45" stroke="${C.paper}" stroke-opacity=".8" stroke-width="1.5"/>`,
    )
    .join('');
  let extra = '';
  if (kind === 'coffee') extra = `<path d="M-30 4C-20-18 4-6 10-22C20 0 -2 14 24 24C4 34-24 26-30 4Z" fill="#E9D3B8" opacity=".75"/>`;
  if (kind === 'matcha') extra = `<path d="M-28 10C-18-12 6 2 12-16C22 6 0 18 22 26C2 34-22 30-28 10Z" fill="#F1EEDC" opacity=".7"/>`;
  if (kind === 'soda')
    extra = [
      [-24, -2],
      [20, 4],
      [-4, -26],
      [26, -14],
      [-10, 28],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${C.paper}" opacity=".7"/>`)
      .join('');
  const garnish =
    kind === 'soda' || kind === 'lemon'
      ? grp(30, -30, 1, 20, citrusSlice(kind === 'soda' ? '#E0965A' : F.citrus))
      : kind === 'matcha'
        ? ''
        : '';
  return {
    sh: 56,
    b: `<circle r="58" fill="${kind === 'coffee' ? F.wood : C.accentSoft}" opacity=".9"/>
    <circle r="45" fill="${C.paper}" fill-opacity=".45" stroke="${C.paper}" stroke-width="4"/>
    <circle r="39" fill="${drink}"/>
    ${extra}${cubes}
    <path d="M-30-22A38 38 0 0 1 4-38" fill="none" stroke="${C.paper}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M4 2L66-58" stroke="${straw}" stroke-width="9" stroke-linecap="round"/>
    <path d="M4 2L66-58" stroke="${C.ink}" stroke-opacity=".12" stroke-width="2" stroke-dasharray="6 8"/>
    ${garnish}`,
  };
}

function egg(r) {
  return `<path d="${blob(r, 40, 9, 0.16)}" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="2"/>
    <circle cx="${f(between(r, -5, 5))}" cy="${f(between(r, -5, 5))}" r="15" fill="${F.yolk}"/>
    <ellipse cx="-4" cy="-5" rx="5" ry="3" fill="${C.paper}" opacity=".55"/>`;
}

function poachedEgg(r) {
  return `<path d="${blob(r, 38, 8, 0.14, 32)}" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="2"/>
    <path d="${blob(r, 26, 7, 0.1, 22)}" fill="#FBF3E6"/>
    <path d="M-12 4C-2 0 6 6 14 2C10 16-6 18-12 4Z" fill="${F.yolk}"/>
    <ellipse cx="-6" cy="-10" rx="10" ry="5" fill="${C.paper}"/>`;
}

const TOAST_D = 'M-38 44L-38-14C-50-40-26-50 0-46C26-50 50-40 38-14L38 44Z';
const toast = (fill = F.toast) =>
  `<path d="${TOAST_D}" fill="${F.crust}"/><path d="${TOAST_D}" transform="scale(.84) translate(0 2)" fill="${fill}"/>`;

const avocadoHalf = `<path d="M0-48C22-48 34-10 34 14C34 38 18 50 0 50C-18 50-34 38-34 14C-34-10-22-48 0-48Z" fill="${F.leafDeep}"/>
  <path d="M0-48C22-48 34-10 34 14C34 38 18 50 0 50C-18 50-34 38-34 14C-34-10-22-48 0-48Z" transform="scale(.86)" fill="${F.avo}" stroke="#A9B35E" stroke-width="4"/>
  <circle cy="14" r="14" fill="#8A5A3C"/><ellipse cx="-4" cy="9" rx="4" ry="3" fill="#B07A55"/>`;

const avoSlice = `<path d="M-32 0C-20-17 20-17 32 0C20-9-20-9-32 0Z" fill="${F.leafDeep}"/><path d="M-30 1C-18-12 18-12 30 1C18-4-18-4-30 1Z" fill="${F.avo}"/>`;

const tomatoCherry = `<circle r="11" fill="${F.tomato}"/><ellipse cx="-4" cy="-4" rx="3.5" ry="2.4" fill="${C.paper}" opacity=".45"/><path d="M0-3L2.5-8M0-3L-3-7M0-3L4-3" stroke="${F.leafDeep}" stroke-width="1.8" stroke-linecap="round"/>`;
const tomatoHalf = `<circle r="15" fill="${F.tomato}"/><circle r="11" fill="#D9735A"/><path d="M0-11V11M-10-5L10 5M-10 5L10-5" stroke="${F.tomato}" stroke-width="1.6"/><circle cx="-5" cy="-1" r="1.6" fill="${F.citrus}"/><circle cx="5" cy="2" r="1.6" fill="${F.citrus}"/><circle cx="1" cy="-6" r="1.6" fill="${F.citrus}"/>`;

const leafD = 'M0-14C8-8 8 8 0 14C-8 8-8-8 0-14Z';
const leaf = (x, y, rot, s = 1, col = F.leaf) =>
  `<g transform="${T(x, y, s, rot)}"><path d="${leafD}" fill="${col}"/><path d="M0-12V12" stroke="${C.paper}" stroke-opacity=".35" stroke-width="1.2"/></g>`;

function greens(r, n, spread, s = 1) {
  return Array.from({ length: n }, () =>
    leaf(between(r, -spread, spread), between(r, -spread, spread), between(r, 0, 360), s * between(r, 0.9, 1.4), pick(r, [F.leaf, F.leafDeep, '#93A26A'])),
  ).join('');
}

function breakfastPlate(r, rim = C.paper) {
  return {
    sh: 172,
    b: `${plateSvg(170, rim, C.paper)}
    ${grp(-70, 40, 1, -16, toast())}${grp(-22, 66, 1, 10, toast())}
    ${grp(-40, -62, 1, 0, egg(r))}${grp(40, -76, 0.92, 0, egg(r))}
    ${grp(78, 42, 0.95, 28, avocadoHalf)}
    ${grp(98, -14, 1, 0, tomatoHalf)}${grp(76, -30, 0.9, 40, tomatoHalf)}
    ${grp(30, 116, 1, 0, tomatoCherry)}${grp(52, 108, 1, 60, tomatoCherry)}
    <g>${greens(r, 7, 20, 1)}</g>`,
  };
}

/** Avocado toast topped with a poached egg. */
function avoToast(r) {
  const flakes = Array.from({ length: 10 }, () => `<circle cx="${f(between(r, -26, 26))}" cy="${f(between(r, -30, 30))}" r="1.8" fill="${F.tomato}"/>`).join('');
  const mash = `<path d="${blob(r, 34, 10, 0.18, 38)}" fill="${F.avo}"/><path d="${blob(r, 22, 8, 0.25, 26)}" fill="#ADB872" opacity=".7"/>`;
  return `${toast()}<g transform="translate(0 2)">${mash}</g>${grp(0, -2, 0.82, 0, poachedEgg(r))}${flakes}`;
}

function avoToastPlate(r, rim = C.accentSoft) {
  return {
    sh: 152,
    b: `${plateSvg(150, rim, C.paper)}
    ${grp(-38, 4, 1.25, -12, avoToast(r))}
    ${grp(68, -40, 1, 0, tomatoHalf)}${grp(80, 2, 1, 50, tomatoHalf)}
    ${grp(56, 60, 1, 0, '')}<g transform="translate(70 62)">${greens(r, 6, 18, 1)}</g>
    ${grp(30, 108, 0.8, 30, avoSlice)}`,
  };
}

function sandwichHalf(r) {
  // right triangle; the cut runs from (60,60) to (-60,-60), fillings peek out of it
  const wave = [];
  for (let i = 0; i <= 14; i += 1) {
    const t = i / 14;
    const px = 64 - t * 128;
    const py = 64 - t * 128;
    const off = 12 + (i % 2 ? 6 : 0);
    wave.push(`${f(px + off * 0.707)},${f(py - off * 0.707)}`);
  }
  return `<polygon points="-60,60 60,60 ${wave.join(' ')} -60,-60" fill="${F.leaf}"/>
    <polygon points="-64,64 64,64 72,52 -52,-72 -64,-64" fill="#EBC562"/>
    <circle cx="-14" cy="-26" r="20" fill="${F.tomato}"/><circle cx="26" cy="14" r="18" fill="${F.tomato}"/>
    <polygon points="-60,60 60,60 -60,-60" fill="${F.crumb}" stroke="${F.crust}" stroke-width="12" stroke-linejoin="round"/>
    <path d="M-40 40L-10 30M-30 10L-44 -10" stroke="${F.bread}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
}

function crisp(r) {
  return `<path d="${blob(r, 15, 7, 0.2, 11)}" fill="#E6BF6C" stroke="#C99A48" stroke-width="1.5"/><path d="M-8-2Q0 2 8-3" fill="none" stroke="#C99A48" stroke-width="1.2"/>`;
}

function board(w, h, o = {}) {
  const grain = [0.22, 0.4, 0.58, 0.76]
    .map((k) => `<path d="M${f(-w / 2 + 12)} ${f(-h / 2 + h * k)}C${f(-w / 6)} ${f(-h / 2 + h * k - 6)} ${f(w / 6)} ${f(-h / 2 + h * k + 6)} ${f(w / 2 - 12)} ${f(-h / 2 + h * k)}" fill="none" stroke="${F.woodDeep}" stroke-opacity=".35" stroke-width="2"/>`)
    .join('');
  const handle = o.handle === false ? '' : `<rect x="${f(w / 2 - 10)}" y="-22" width="70" height="44" rx="22" fill="${o.color || F.wood}"/><circle cx="${f(w / 2 + 38)}" r="8" fill="${C.ink}" opacity=".25"/>`;
  return `${handle}<rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${w}" height="${h}" rx="18" fill="${o.color || F.wood}"/>${grain}`;
}

function sandwichBoard(r) {
  const crisps = Array.from({ length: 8 }, () => grp(between(r, 110, 150), between(r, -70, 70), 1, between(r, 0, 360), crisp(r))).join('');
  return {
    sh: [400, 260, 18],
    b: `${board(400, 260, { handle: false })}
    ${grp(-62, 12, 1, 0, sandwichHalf(r))}${grp(-20, -26, 1, 180, sandwichHalf(r))}
    ${crisps}
    <ellipse cx="128" cy="-96" rx="22" ry="11" fill="${F.leaf}" transform="rotate(-20 128 -96)"/>
    <path d="M-38 -6L-60 -110" stroke="${F.wood}" stroke-width="3"/><circle cx="-60" cy="-110" r="6" fill="${C.primary}"/>`,
  };
}

function grainBowl(r, bowl = C.paper) {
  const dots = Array.from({ length: 34 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 120;
    return `<circle cx="${f(Math.cos(a) * d)}" cy="${f(Math.sin(a) * d)}" r="2.2" fill="#C2A672"/>`;
  }).join('');
  const at = (ang, rad) => [Math.cos((ang * Math.PI) / 180) * rad, Math.sin((ang * Math.PI) / 180) * rad];
  const [gx, gy] = at(-90, 72);
  const [cx, cy] = at(-18, 74);
  const [ax, ay] = at(54, 72);
  const [rx, ry] = at(126, 72);
  const [ex, ey] = at(198, 70);
  const chick = Array.from({ length: 9 }, () => `<circle cx="${f(cx + between(r, -24, 24))}" cy="${f(cy + between(r, -24, 24))}" r="9" fill="#D9B272" stroke="#BC9555" stroke-width="1.5"/>`).join('');
  const cabbage = Array.from({ length: 9 }, () => {
    const x = rx + between(r, -24, 18);
    const y = ry + between(r, -22, 22);
    return `<path d="M${f(x)} ${f(y)}q12 -10 26 -2" fill="none" stroke="${F.berry}" stroke-width="5" stroke-linecap="round"/>`;
  }).join('');
  const avo = [0, 1, 2, 3, 4].map((i) => grp(ax - 18 + i * 9, ay - 10 + i * 6, 1, 30 + i * 8, avoSlice)).join('');
  return {
    sh: 152,
    b: `<circle r="152" fill="${bowl}" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/>
    <circle r="134" fill="#E6D3A8"/>${dots}
    <g transform="translate(${f(gx)} ${f(gy)})">${greens(r, 9, 26, 1.1)}</g>
    ${chick}${cabbage}${avo}
    <g transform="translate(${f(ex)} ${f(ey)})"><ellipse rx="34" ry="27" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="2"/><circle cx="3" r="15" fill="${F.yolk}"/></g>
    ${grp(-8, 6, 1, 0, tomatoHalf)}${grp(20, 18, 0.9, 40, tomatoHalf)}
    ${Array.from({ length: 12 }, () => `<ellipse cx="${f(between(r, -40, 40))}" cy="${f(between(r, -30, 40))}" rx="2.2" ry="1.3" fill="${C.paper}"/>`).join('')}`,
  };
}

function spoon(len = 170) {
  return `<ellipse cx="0" cy="${f(-len / 2 + 22)}" rx="20" ry="27" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="1.5"/><rect x="-6" y="${f(-len / 2 + 44)}" width="12" height="${f(len - 44)}" rx="6" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="1.5"/>`;
}
function fork(len = 200) {
  const top = -len / 2;
  return `<path d="M-18 ${top}H-12V${top + 40}H-6V${top}H0V${top + 40}H6V${top}H12V${top + 40}H18V${top}H18V${top + 44}Q18 ${top + 64} 6 ${top + 70}V${len / 2 - 6}Q0 ${len / 2} -6 ${len / 2 - 6}V${top + 70}Q-18 ${top + 64} -18 ${top + 44}Z" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="1.5" stroke-linejoin="round"/>`;
}
function knife(len = 210) {
  const top = -len / 2;
  return `<path d="M-6 ${len / 2 - 6}V${top + 20}Q-6 ${top} 4 ${top}Q12 ${top + 30} 10 ${top + 100}L6 ${top + 104}V${len / 2 - 6}Q0 ${len / 2} -6 ${len / 2 - 6}Z" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="1.5"/>`;
}

function napkin(col = C.accentSoft, stripe = C.accentDeep) {
  return {
    sh: 0,
    b: `<rect x="-110" y="-80" width="220" height="160" rx="6" fill="${col}"/>
    <rect x="-110" y="-80" width="220" height="160" rx="6" fill="url(#tx)" opacity=".6"/>
    <path d="M-110 50H110M-110 60H110" stroke="${stripe}" stroke-width="3" opacity=".7"/>
    <path d="M-110-80L110 80" stroke="${C.ink}" stroke-opacity=".06" stroke-width="2"/>`,
  };
}

function soupBowl(r, bowl = C.accentDeep, soup = '#C9683F') {
  const herbs = Array.from({ length: 10 }, () => `<circle cx="${f(between(r, -55, 55))}" cy="${f(between(r, -55, 55))}" r="${f(between(r, 2, 3.5))}" fill="${F.leafDeep}"/>`).join('');
  const crout = Array.from({ length: 4 }, () => `<rect x="-8" y="-8" width="16" height="16" rx="3" transform="${T(between(r, -45, 45), between(r, 15, 50), 1, between(r, 0, 90))}" fill="${F.bread}" stroke="${F.crust}" stroke-width="2"/>`).join('');
  return {
    sh: 122,
    b: `<circle r="122" fill="${bowl}"/><circle r="122" fill="none" stroke="${C.paper}" stroke-opacity=".2" stroke-width="3"/>
    <circle r="102" fill="${soup}"/><circle r="102" fill="none" stroke="${C.ink}" stroke-opacity=".12" stroke-width="5"/>
    <path d="M0 0C10-10 25 0 20 16C14 34-18 34-28 14C-40-12-16-42 16-42C40-42 56-20 54 4" fill="none" stroke="${F.milk}" stroke-width="6" stroke-linecap="round"/>
    ${herbs}${crout}`,
  };
}

function noodles(r, R, n) {
  let s = '';
  for (let i = 0; i < n; i += 1) {
    const cx = (r() * 2 - 1) * R * 0.38;
    const cy = (r() * 2 - 1) * R * 0.38;
    const rad = Math.max(14, Math.min(R * (0.3 + r() * 0.5), R * 0.97 - Math.hypot(cx, cy)));
    const a0 = r() * Math.PI * 2;
    const sw = (0.6 + r() * 0.9) * Math.PI;
    const d = `M${f(cx + Math.cos(a0) * rad)} ${f(cy + Math.sin(a0) * rad)}A${f(rad)} ${f(rad)} 0 ${sw > Math.PI ? 1 : 0} 1 ${f(cx + Math.cos(a0 + sw) * rad)} ${f(cy + Math.sin(a0 + sw) * rad)}`;
    s += `<path d="${d}" stroke="#B98A45" stroke-width="7"/><path d="${d}" stroke="#EDCD88" stroke-width="4.2"/>`;
  }
  return `<g fill="none" stroke-linecap="round">${s}</g>`;
}

function pastaPlate(r, o = {}) {
  const R = o.bowl ? 150 : 170;
  const sauce = Array.from({ length: 5 }, () => `<path d="${blob(r, between(r, 12, 22), 7, 0.25)}" transform="${T(between(r, -40, 40), between(r, -40, 40))}" fill="${F.tomato}" opacity=".9"/>`).join('');
  const basil = [
    [-10, -20, 30],
    [18, 8, -40],
    [-24, 22, 100],
  ]
    .map(([x, y, a]) => leaf(x, y, a, 1.3, F.leafDeep))
    .join('');
  const parm = Array.from({ length: 10 }, () => `<rect x="-5" y="-2" width="10" height="4" rx="1.5" transform="${T(between(r, -60, 60), between(r, -60, 60), 1, between(r, 0, 180))}" fill="#F7EED2"/>`).join('');
  const rim = o.rim || C.paper;
  const base = o.bowl
    ? `<circle r="${R}" fill="${rim}" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/><circle r="${R - 16}" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".1" stroke-width="3"/>`
    : plateSvg(R, rim, C.paper);
  return {
    sh: R + 2,
    b: `${base}<circle r="${o.bowl ? 112 : 104}" fill="#D9B06A" opacity=".5"/>${noodles(r, o.bowl ? 112 : 106, o.n || 34)}${sauce}${basil}${parm}`,
  };
}

function friesBasket(r) {
  const fries = Array.from({ length: 24 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 52;
    return `<rect x="-7" y="-36" width="14" height="${f(between(r, 56, 76))}" rx="5" transform="${T(Math.cos(a) * d, Math.sin(a) * d, 1, between(r, 0, 180))}"/>`;
  }).join('');
  return {
    sh: 116,
    b: `<circle r="116" fill="${C.ink}"/><circle r="104" fill="none" stroke="${C.inkSoft}" stroke-width="3"/>
    <rect x="-88" y="-88" width="176" height="176" rx="6" transform="rotate(14)" fill="${C.paper}"/>
    <path d="M-88-30H88M-88 30H88M-30-88V88M30-88V88" transform="rotate(14)" stroke="${C.primary}" stroke-opacity=".25" stroke-width="3"/>
    <g fill="#E5B45C" stroke="#BF8A3B" stroke-width="2">${fries}</g>`,
  };
}

function ramekin(fill = F.tomato) {
  return { sh: 36, b: `<circle r="36" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".1" stroke-width="2"/><circle r="27" fill="${fill}"/><ellipse cx="-8" cy="-9" rx="8" ry="4" fill="${C.paper}" opacity=".35"/>` };
}

function sideSalad(r, bowl = C.primarySoft) {
  const cucumber = Array.from({ length: 4 }, () => `<g transform="${T(between(r, -45, 45), between(r, -45, 45))}"><circle r="13" fill="#9FB07A"/><circle r="10" fill="#E3E8C4"/><circle r="2" cx="-3" fill="#C6CF98"/><circle r="2" cx="3" cy="2" fill="#C6CF98"/></g>`).join('');
  return {
    sh: 98,
    b: `<circle r="98" fill="${bowl}" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/><circle r="82" fill="${C.paper}"/>
    <g>${greens(r, 16, 50, 1.4)}</g>${cucumber}
    ${grp(-20, 30, 1, 0, tomatoCherry)}${grp(34, -18, 1, 50, tomatoCherry)}${grp(-36, -30, 1, 20, tomatoCherry)}`,
  };
}

function garlicBread(r) {
  const slice = (x, y, a) =>
    `<g transform="${T(x, y, 1, a)}"><ellipse rx="54" ry="34" fill="${F.crust}"/><ellipse rx="46" ry="27" fill="#E8C26C"/>${Array.from({ length: 9 }, () => `<circle cx="${f(between(r, -34, 34))}" cy="${f(between(r, -18, 18))}" r="2.4" fill="${F.leafDeep}"/>`).join('')}</g>`;
  return {
    sh: [270, 120, 50],
    b: `${slice(-80, 0, -20)}${slice(-25, 4, -10)}${slice(30, 0, 5)}${slice(85, 2, 15)}`,
  };
}

/** Croissant from above: overlapping bands along an arc, plump in the middle. */
function croissant(o = {}) {
  const col = o.col || '#C98B4B';
  const ts = [-1, -0.66, -0.33, 0, 0.33, 0.66, 1];
  const geo = (t) => {
    const th = t * 1.1;
    return { th, x: Math.sin(th) * 92, y: 70 - Math.cos(th) * 92, len: 66 * (1 - 0.55 * t * t), wid: 46 * (1 - 0.45 * t * t) };
  };
  const ell = (t, extra) => {
    const g = geo(t);
    return `<ellipse transform="${T(g.x, g.y, 1, (g.th * 180) / Math.PI)}" rx="${f(g.wid / 2)}" ry="${f(g.len / 2)}" ${extra}/>`;
  };
  const outline = ts.map((t) => ell(t, `fill="${F.crustDeep}" stroke="${F.crustDeep}" stroke-width="6"`)).join('');
  const body = ts.map((t) => ell(t, `fill="${col}"`)).join('');
  const seps = [-0.83, -0.5, -0.17, 0.17, 0.5, 0.83]
    .map((t) => {
      const g = geo(t);
      const half = g.len * 0.33;
      const dx = -Math.sin(g.th) * half;
      const dy = Math.cos(g.th) * half;
      const bend = t < 0 ? 6 : -6;
      return `<path d="M${f(g.x - dx)} ${f(g.y - dy)}Q${f(g.x + Math.cos(g.th) * bend)} ${f(g.y + Math.sin(g.th) * bend)} ${f(g.x + dx)} ${f(g.y + dy)}" fill="none" stroke="${F.crustDeep}" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
    })
    .join('');
  const shine = [0].map((t) => {
    const g = geo(t);
    return `<ellipse transform="${T(g.x, g.y - 4, 1, (g.th * 180) / Math.PI)}" rx="${f(g.wid / 5)}" ry="${f(g.len / 3.6)}" fill="#E0AA68" opacity=".6"/>`;
  }).join('');
  const bands = outline + body + shine + seps;
  return { sh: [170, 80, 40], b: `<g transform="translate(0 6)">${bands}</g>` };
}

function loaf(r, kind = 'batard') {
  if (kind === 'boule') {
    return {
      sh: 104,
      b: `<circle r="104" fill="${F.crust}"/><circle r="92" fill="#C78C50"/><circle r="70" fill="${C.paper}" opacity=".18"/>
      <path d="M-60-60L60 60M60-60L-60 60" stroke="#EBC88C" stroke-width="14" stroke-linecap="round"/>
      <path d="M-60-60L60 60M60-60L-60 60" stroke="${F.crustDeep}" stroke-width="3" stroke-linecap="round"/>`,
    };
  }
  return {
    sh: [270, 150, 75],
    b: `<ellipse rx="135" ry="76" fill="${F.crust}"/><ellipse rx="122" ry="64" fill="#C68B4F"/>
    <ellipse cx="-10" cy="-10" rx="90" ry="40" fill="${C.paper}" opacity=".16"/>
    <path d="M-100 18C-40-24 40-30 104-8" fill="none" stroke="#EBC88C" stroke-width="16" stroke-linecap="round"/>
    <path d="M-100 22C-40-18 40-24 104-4" fill="none" stroke="${F.crustDeep}" stroke-width="3" stroke-linecap="round"/>`,
  };
}

function breadSlice(r) {
  const holes = Array.from({ length: 9 }, () => `<ellipse cx="${f(between(r, -42, 42))}" cy="${f(between(r, -28, 28))}" rx="${f(between(r, 3, 7))}" ry="${f(between(r, 2, 4.5))}" fill="#D9BD88"/>`).join('');
  return `<path d="M-68 10C-72-30-40-50 0-50C40-50 72-30 68 10C64 40 40 48 0 48C-40 48-64 40-68 10Z" fill="${F.crust}"/>
    <path d="M-60 9C-63-24-36-41 0-41C36-41 63-24 60 9C56 33 36 40 0 40C-36 40-56 33-60 9Z" fill="${F.crumb}"/>${holes}`;
}

/** A wedge of layer cake in a simple three-quarter view so the layers read. */
function cakeSlice(o = {}) {
  const sponge = o.sponge || '#E9C48A';
  const cream = o.cream || '#F7EFE0';
  const frost = o.frost || C.primarySoft;
  const H = 70;
  const Tp = [-80, 6];
  const A = [70, -42];
  const B = [70, 26];
  const n = 5;
  let layers = '';
  for (let k = 0; k < n; k += 1) {
    const y0 = (k * H) / n;
    const y1 = ((k + 1) * H) / n;
    const fill = k === 0 ? frost : k % 2 ? cream : sponge;
    layers += `<polygon points="${Tp[0]},${f(Tp[1] + y0)} ${B[0]},${f(B[1] + y0)} ${B[0]},${f(B[1] + y1)} ${Tp[0]},${f(Tp[1] + y1)}" fill="${fill}"/>`;
  }
  return {
    sh: [190, 120, 50],
    b: `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${B[0]},${B[1] + H} ${A[0]},${A[1] + H}" fill="${frost}" stroke="${C.ink}" stroke-opacity=".12" stroke-width="2"/>
    <rect x="62" y="${A[1]}" width="8" height="${H + 68}" fill="${C.ink}" opacity=".06"/>
    ${layers}
    <polygon points="${Tp[0]},${Tp[1]} ${B[0]},${B[1]} ${B[0]},${B[1] + H} ${Tp[0]},${Tp[1] + H}" fill="none" stroke="${C.ink}" stroke-opacity=".12" stroke-width="2"/>
    <polygon points="${Tp[0]},${Tp[1]} ${A[0]},${A[1]} ${B[0]},${B[1]}" fill="${frost}" stroke="${C.ink}" stroke-opacity=".12" stroke-width="2"/>
    ${o.berry === false ? '' : `<circle cx="42" cy="-6" r="11" fill="${o.topping || F.berry}"/><ellipse cx="38" cy="-10" rx="3.5" ry="2.4" fill="${C.paper}" opacity=".5"/>`}
    ${o.drizzle ? `<path d="M-40 4L60-24M-10 12L66 -6" stroke="${o.drizzle}" stroke-width="4" stroke-linecap="round"/>` : ''}`,
  };
}

function cakeSlicePlate(o = {}) {
  const sl = cakeSlice(o);
  return {
    sh: 132,
    b: `${plateSvg(130, o.rim || C.paper, C.paper)}${grp(0, -24, 1, 0, sl.b)}${grp(-8, 96, 0.55, 80, fork())}`,
  };
}

function cookie(r, kind = 'choc') {
  const chunks = Array.from({ length: kind === 'choc' ? 7 : 0 }, () => `<path d="${blob(r, between(r, 4, 7), 6, 0.3)}" transform="${T(between(r, -24, 24), between(r, -24, 24))}" fill="${F.choc}"/>`).join('');
  const base = kind === 'double' ? F.chocLight : '#CB955A';
  const top = kind === 'double' ? '#8C5E44' : '#DBAA6E';
  const extra = kind === 'double' ? Array.from({ length: 6 }, () => `<circle cx="${f(between(r, -24, 24))}" cy="${f(between(r, -24, 24))}" r="4" fill="${C.paper}" opacity=".85"/>`).join('') : kind === 'sugar' ? Array.from({ length: 14 }, () => `<circle cx="${f(between(r, -28, 28))}" cy="${f(between(r, -28, 28))}" r="1.6" fill="${C.paper}"/>`).join('') : '';
  return { sh: 42, b: `<path d="${blob(r, 42, 10, 0.08)}" fill="${base}"/><path d="${blob(r, 34, 9, 0.12)}" fill="${top}"/>${chunks}${extra}` };
}

function muffin(r, top = '#B9783F', berries = true) {
  const n = 28;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rad = i % 2 ? 50 : 55;
    return `${f(Math.cos(a) * rad)},${f(Math.sin(a) * rad)}`;
  }).join(' ');
  const b = berries ? Array.from({ length: 6 }, () => `<circle cx="${f(between(r, -26, 26))}" cy="${f(between(r, -26, 26))}" r="6" fill="#4E5A78"/>`).join('') : Array.from({ length: 12 }, () => `<circle cx="${f(between(r, -28, 28))}" cy="${f(between(r, -28, 28))}" r="3" fill="#E6C48E"/>`).join('');
  return { sh: 55, b: `<polygon points="${pts}" fill="${C.primarySoft}" stroke="${C.primary}" stroke-opacity=".4" stroke-width="1.5"/><path d="${blob(r, 47, 9, 0.08)}" fill="${top}"/><path d="${blob(r, 36, 8, 0.12)}" transform="translate(-4 -4)" fill="#CD9257" opacity=".6"/>${b}` };
}

function cinnamonBun(r) {
  let d = '';
  for (let i = 0; i <= 60; i += 1) {
    const th = (i / 60) * Math.PI * 5.2;
    const rad = 3 + th * 2.85;
    d += `${i ? 'L' : 'M'}${f(Math.cos(th) * rad)} ${f(Math.sin(th) * rad)}`;
  }
  return {
    sh: 58,
    b: `<path d="${blob(r, 56, 9, 0.06)}" fill="#C88A4E"/><path d="${d}" fill="none" stroke="#8E5A2E" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-36-24L-20-36L-6-16L10-34L24-14L36-28M-38 8L-22-6L-6 16L10-2L26 18L38 4" fill="none" stroke="${C.paper}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>`,
  };
}

function wholeCake(r, candles = 6) {
  const piping = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return `<circle cx="${f(Math.cos(a) * 116)}" cy="${f(Math.sin(a) * 116)}" r="10" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="1.5"/>`;
  }).join('');
  const berries = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    return `<circle cx="${f(Math.cos(a) * 88)}" cy="${f(Math.sin(a) * 88)}" r="9" fill="${i % 2 ? F.berry : F.tomato}"/>`;
  }).join('');
  const cs = Array.from({ length: candles }, (_, i) => {
    const a = (i / candles) * Math.PI * 2;
    const x = Math.cos(a) * 46;
    const y = Math.sin(a) * 46;
    return `<g transform="${T(x, y)}"><circle r="30" fill="#F4C15A" opacity=".55" filter="url(#bl)"/><circle r="11" fill="${i % 2 ? C.accent : C.primaryBright}"/><circle r="11" fill="none" stroke="${C.paper}" stroke-width="3" stroke-dasharray="5 4"/><path d="M0-8C8 2 7 14 0 16C-7 14-8 2 0-8Z" transform="translate(0 -20)" fill="${F.yolk}" stroke="${C.primaryBright}" stroke-width="1.5"/><circle r="2" fill="${C.ink}"/></g>`;
  }).join('');
  return {
    sh: 150,
    b: `<circle r="150" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/>
    <circle r="128" fill="${C.primarySoft}"/>${piping}${berries}${cs}`,
  };
}

/** A milk jug pouring into a latte (event: latte art). */
function pouring() {
  const cup = latte({ art: 'rosetta', cup: C.primary });
  return {
    sh: 70,
    b: `${cup.b}
    <path d="M-62-52L-8-6" stroke="${F.milk}" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(-112 -96) rotate(42)">
      <ellipse cx="10" cy="14" rx="52" ry="50" fill="${C.ink}" opacity=".12"/>
      <rect x="-82" y="-14" width="36" height="28" rx="12" fill="none" stroke="${F.steelDeep}" stroke-width="10"/>
      <path d="M44-14L78 0L44 14Z" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="2" stroke-linejoin="round"/>
      <circle r="50" fill="${F.steel}" stroke="${F.steelDeep}" stroke-width="2"/>
      <circle r="41" fill="${F.milk}"/>
      <path d="M-30-28A42 42 0 0 1 10-40" fill="none" stroke="${C.paper}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    </g>`,
  };
}

function rollingPin() {
  return {
    sh: [380, 40, 20],
    b: `<rect x="-200" y="-9" width="400" height="18" rx="9" fill="${F.woodDeep}"/><rect x="-140" y="-22" width="280" height="44" rx="14" fill="${F.wood}"/><path d="M-130-10H130" stroke="${C.paper}" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>`,
  };
}

function flour(r, n, sx, sy) {
  return `<g fill="${C.paper}">${Array.from({ length: n }, () => `<circle cx="${f(between(r, -sx, sx))}" cy="${f(between(r, -sy, sy))}" r="${f(between(r, 1.5, 4))}" opacity="${f(between(r, 0.4, 0.9))}"/>`).join('')}</g>`;
}

function doughBoard(r) {
  return {
    sh: [560, 380, 22],
    b: `${board(560, 380, { handle: false })}
    <ellipse cx="-20" cy="10" rx="230" ry="150" fill="${C.paper}" opacity=".45" filter="url(#bl)"/>
    ${flour(r, 60, 240, 160)}
    <path d="${blob(r, 110, 10, 0.1, 82)}" transform="translate(-60 20)" fill="#F0DDB6" stroke="#D9C094" stroke-width="3"/>
    <path d="M-110 0C-80-20-40-24-10-6" fill="none" stroke="${C.paper}" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(150 -100)"><circle r="34" fill="none" stroke="${F.steelDeep}" stroke-width="6"/><circle r="34" fill="none" stroke="${F.steel}" stroke-width="3"/></g>
    <g transform="translate(150 70)"><circle r="40" fill="${C.paper}" opacity=".7"/><circle r="30" fill="#F0DDB6"/><circle r="30" fill="none" stroke="#D9C094" stroke-width="2"/></g>`,
  };
}

function tray(w, h, items, col = C.accentDeep) {
  return {
    sh: [w, h, 16],
    b: `<rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${w}" height="${h}" rx="16" fill="${col}"/>
    <rect x="${f(-w / 2 + 16)}" y="${f(-h / 2 + 16)}" width="${w - 32}" height="${h - 32}" rx="6" fill="${C.paper}" opacity=".92"/>${items}`,
  };
}

/** Open pastry box seen from above, with the lid folded back. */
function pastryBox(r) {
  const cells = [
    [-105, -55, () => croissant({}).b, 0.72, -20],
    [0, -55, () => cinnamonBun(r).b, 0.95, 0],
    [105, -55, () => muffin(r).b, 0.95, 0],
    [-105, 55, () => muffin(r, '#8C5E44', false).b, 0.95, 0],
    [0, 55, () => cookie(r, 'choc').b + grp(10, 12, 0.9, 0, cookie(r, 'double').b), 1, 0],
    [105, 55, () => croissant({ col: '#B77B3F' }).b, 0.72, 30],
  ]
    .map(([x, y, fn, s, a]) => `<rect x="${x - 48}" y="${y - 48}" width="96" height="96" rx="6" fill="${C.paper}" opacity=".9"/>${grp(x, y, s, a, fn())}`)
    .join('');
  return {
    sh: [380, 270, 8],
    b: `<rect x="-190" y="-275" width="380" height="140" rx="4" fill="${F.kraft}" opacity=".8"/>
    <rect x="-190" y="-275" width="380" height="140" rx="4" fill="none" stroke="#A9865E" stroke-width="2"/>
    <circle cx="0" cy="-205" r="34" fill="none" stroke="${C.primary}" stroke-width="4" opacity=".7"/>
    <rect x="-190" y="-135" width="380" height="270" rx="8" fill="${F.kraft}"/>
    <rect x="-176" y="-121" width="352" height="242" rx="4" fill="#E9D7BC"/>${cells}`,
  };
}

function plant(r, pot = C.primary) {
  const leaves = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * 360 + between(r, -12, 12);
    return `<g transform="rotate(${f(a)})"><path d="M0-6C16-20 14-58 0-72C-14-58-16-20 0-6Z" fill="${i % 2 ? F.leaf : F.leafDeep}"/><path d="M0-10V-66" stroke="${C.paper}" stroke-opacity=".3" stroke-width="1.5"/></g>`;
  }).join('');
  return { sh: 46, b: `<circle r="46" fill="${pot}"/><circle r="38" fill="#5B463A"/>${leaves}` };
}

function beans(r, n, spread) {
  return Array.from({ length: n }, () => `<g transform="${T(between(r, -spread, spread), between(r, -spread * 0.6, spread * 0.6), 1, between(r, 0, 180))}"><ellipse rx="8" ry="5.5" fill="${F.coffee}"/><path d="M-6 0Q0-2 6 1" fill="none" stroke="#3E2A1E" stroke-width="1.4"/></g>`).join('');
}

function sugarCubes() {
  return [
    [0, 0, 10],
    [22, 6, -12],
    [10, 24, 30],
  ]
    .map(([x, y, a]) => `<rect x="-10" y="-10" width="20" height="20" rx="3" transform="${T(x, y, 1, a)}" fill="${C.paper}" stroke="${C.canvasDeep}" stroke-width="1.5"/>`)
    .join('');
}

/** An overhead glass: orange juice (with a straw), lemonade or water. Soft drinks only. */
function glass(kind = 'water') {
  const straw = `<path d="M6-6 30-40" stroke="${C.primaryBright}" stroke-width="5" stroke-linecap="round"/>`;
  const inner =
    kind === 'juice'
      ? `<circle r="25" fill="${F.citrus}" opacity=".9"/><ellipse cx="-8" cy="-8" rx="7" ry="4" fill="${C.paper}" opacity=".35"/>${straw}`
      : kind === 'lemonade'
        ? `<circle r="25" fill="${F.citrus}" opacity=".45"/><circle cx="8" cy="-6" r="8" fill="none" stroke="${F.citrus}" stroke-width="3"/>`
        : `<circle r="28" fill="${C.accentSoft}" opacity=".7"/>`;
  return { sh: 34, b: `<circle r="38" fill="${C.paper}" fill-opacity=".4" stroke="${C.paper}" stroke-width="3"/>${inner}<path d="M-24-22A32 32 0 0 1 6-32" fill="none" stroke="${C.paper}" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>` };
}

function sidePlate(r, R = 72, rim = C.paper, contents = '') {
  return { sh: R, b: `${plateSvg(R, rim, C.paper)}${contents}` };
}

const crumbs = (r, n, s) =>
  Array.from({ length: n }, () => `<circle cx="${f(between(r, -s, s))}" cy="${f(between(r, -s, s))}" r="${f(between(r, 1.2, 3))}" fill="${F.crust}" opacity=".7"/>`).join('');

/* ------------------------------------------------------------------ */
/* Overhead scene wrapper                                              */
/* ------------------------------------------------------------------ */

const TABLES = [
  ['terrazzo', C.canvas],
  ['terrazzo', C.paper],
  ['grid', C.paper],
  ['grid', C.canvas],
  ['linen', C.accentSoft],
  ['linen', C.canvas],
  ['linen', C.primarySoft],
  ['terrazzo', C.canvasDeep],
];

function overhead(seed, w, h, compose, table) {
  const r = rng(seed);
  const [kind, base] = table ? TABLES[table % TABLES.length] : pick(r, TABLES);
  const u = Math.min(w, h) / 900;
  const P = (fx, fy, s, rot, it) => put(fx * w, fy * h, s * u, rot, it);
  const bg = tabletop(r, w, h, kind, base);
  return doc(w, h, `${bg}${compose({ r, w, h, u, P })}${vignette(w, h)}`);
}

/* ------------------------------------------------------------------ */
/* Interiors (front view)                                              */
/* ------------------------------------------------------------------ */

function interiorDefs() {
  return `<defs>${blurDef(14)}
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${C.accentSoft}"/><stop offset="100%" stop-color="${C.paper}"/></linearGradient>
    <pattern id="tile" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="${C.ink}" stroke-opacity=".08" stroke-width="2"/></pattern>
    <radialGradient id="glow"><stop offset="0%" stop-color="${C.primaryBright}" stop-opacity=".35"/><stop offset="100%" stop-color="${C.primaryBright}" stop-opacity="0"/></radialGradient>
  </defs>`;
}

function pendant(x, len, s, col, w, h) {
  return `<line x1="${f(x)}" y1="0" x2="${f(x)}" y2="${f(len)}" stroke="${C.ink}" stroke-width="2.5"/>
  <ellipse cx="${f(x)}" cy="${f(len + 70 * s)}" rx="${f(150 * s)}" ry="${f(110 * s)}" fill="url(#glow)"/>
  <g transform="${T(x, len, s)}"><path d="M-46 44C-46 6-26-4 0-4C26-4 46 6 46 44Z" fill="${col}"/><rect x="-6" y="-12" width="12" height="10" rx="2" fill="${C.ink}"/><ellipse cy="44" rx="46" ry="6" fill="${C.ink}" opacity=".25"/><circle cy="48" r="9" fill="#F7D79A"/></g>`;
}

function windowFrame(x, y, w, h, r, o = {}) {
  const trees = Array.from({ length: 5 }, (_, i) => `<circle cx="${f(x + w * (0.1 + i * 0.2) + between(r, -20, 20))}" cy="${f(y + h * between(r, 0.62, 0.78))}" r="${f(h * between(r, 0.16, 0.26))}" fill="${pick(r, ['#A7B38A', '#B9C29E', '#98A67A'])}" opacity=".7"/>`).join('');
  const bld = `<rect x="${f(x + w * 0.55)}" y="${f(y + h * 0.3)}" width="${f(w * 0.3)}" height="${f(h * 0.7)}" fill="${C.accent}" opacity=".35"/><rect x="${f(x + w * 0.1)}" y="${f(y + h * 0.45)}" width="${f(w * 0.28)}" height="${f(h * 0.55)}" fill="${C.primarySoft}" opacity=".7"/>`;
  const cols = o.cols || 2;
  const rows = o.rows || 2;
  let bars = '';
  for (let i = 1; i < cols; i += 1) bars += `<rect x="${f(x + (w * i) / cols - 5)}" y="${f(y)}" width="10" height="${f(h)}" fill="${o.frame || C.accentDeep}"/>`;
  for (let i = 1; i < rows; i += 1) bars += `<rect x="${f(x)}" y="${f(y + (h * i) / rows - 5)}" width="${f(w)}" height="10" fill="${o.frame || C.accentDeep}"/>`;
  return `<rect x="${f(x - 14)}" y="${f(y - 14)}" width="${f(w + 28)}" height="${f(h + 28)}" rx="6" fill="${o.frame || C.accentDeep}"/>
  <svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${f(x)} ${f(y)} ${f(w)} ${f(h)}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#sky)"/>${bld}${trees}
  <path d="M${f(x + w * 0.1)} ${f(y + h)}L${f(x + w * 0.5)} ${f(y)}H${f(x + w * 0.62)}L${f(x + w * 0.22)} ${f(y + h)}Z" fill="${C.paper}" opacity=".35"/></svg>${bars}
  <rect x="${f(x - 22)}" y="${f(y + h + 8)}" width="${f(w + 44)}" height="14" rx="3" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".1"/>`;
}

function shelf(x, y, w, col = F.wood) {
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="16" rx="3" fill="${col}"/><rect x="${f(x)}" y="${f(y + 16)}" width="${f(w)}" height="8" fill="${C.ink}" opacity=".08"/>
  <path d="M${f(x + 30)} ${f(y + 16)}v26h22M${f(x + w - 30)} ${f(y + 16)}v26h-22" fill="none" stroke="${C.ink}" stroke-width="5" opacity=".7"/>`;
}

const coffeeBag = (col, label = C.paper) =>
  `<path d="M-34 0V-96L-28-108H28L34-96V0Z" fill="${col}"/><rect x="-30" y="-122" width="60" height="16" rx="2" fill="${col}"/><path d="M-30-114H30" stroke="${C.ink}" stroke-opacity=".2" stroke-width="2"/><rect x="-20" y="-80" width="40" height="44" rx="4" fill="${label}"/><circle cy="-64" r="9" fill="${col}" opacity=".8"/><rect x="-12" y="-48" width="24" height="4" rx="2" fill="${col}" opacity=".6"/>`;

const jar = (fill, lid = C.ink) =>
  `<rect x="-30" y="-92" width="60" height="92" rx="12" fill="${C.paper}" fill-opacity=".55" stroke="${C.accent}" stroke-width="2.5"/><rect x="-24" y="-60" width="48" height="54" rx="8" fill="${fill}"/><rect x="-26" y="-108" width="52" height="18" rx="4" fill="${lid}"/><path d="M-18-84V-20" stroke="${C.paper}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;

const cupSide = (col) => `<path d="M-30-54H30L24-6Q22 0 14 0H-14Q-22 0-24-6Z" fill="${col}"/><path d="M28-44Q48-44 46-28Q44-14 24-16" fill="none" stroke="${col}" stroke-width="7"/><path d="M-30-54H30" stroke="${C.ink}" stroke-opacity=".15" stroke-width="3"/>`;
const cupDown = (col) => `<path d="M-26 0L-30-50Q-30-56-22-56H22Q30-56 30-50L26 0Z" fill="${col}"/><rect x="-32" y="-6" width="64" height="6" rx="3" fill="${C.ink}" opacity=".12"/>`;

function potPlant(r, kind, pot = C.primary, s = 1) {
  let leaves = '';
  if (kind === 'trailing') {
    leaves = Array.from({ length: 4 }, (_, i) => {
      const x = -30 + i * 20;
      const len = between(r, 60, 140);
      let l = `<path d="M${x} -50Q${x + 10} ${f(-50 + len / 2)} ${x - 4} ${f(-50 + len)}" fill="none" stroke="${F.leafDeep}" stroke-width="2"/>`;
      for (let k = 0; k < 5; k += 1) l += leaf(x + (k % 2 ? 8 : -6), -50 + (len * (k + 0.5)) / 5, k % 2 ? 40 : -40, 0.9, k % 2 ? F.leaf : F.leafDeep);
      return l;
    }).join('') + greens(r, 8, 30, 1.1).replace(/translate\(([-\d.]+) ([-\d.]+)\)/g, (m, a, b) => `translate(${a} ${f(+b - 64)})`);
  } else if (kind === 'snake') {
    leaves = Array.from({ length: 7 }, (_, i) => {
      const x = -36 + i * 12;
      const hgt = between(r, 110, 190);
      return `<path d="M${x - 7} -50Q${x - 9} ${f(-50 - hgt * 0.6)} ${x} ${f(-50 - hgt)}Q${x + 9} ${f(-50 - hgt * 0.6)} ${x + 7} -50Z" fill="${i % 2 ? F.leaf : F.leafDeep}" transform="rotate(${(i - 3) * 5} ${x} -50)"/>`;
    }).join('');
  } else {
    leaves = Array.from({ length: 9 }, (_, i) => {
      const a = -70 + i * 17.5;
      const len = between(r, 80, 140);
      return `<g transform="translate(0 -50) rotate(${f(a)})"><path d="M0 0V${f(-len)}" stroke="${F.leafDeep}" stroke-width="3"/><ellipse cy="${f(-len)}" rx="26" ry="20" fill="${i % 2 ? F.leaf : F.leafDeep}"/></g>`;
    }).join('');
  }
  return `<g transform="scale(${s})">${leaves}<path d="M-44-56H44L36 0H-36Z" fill="${pot}"/><rect x="-48" y="-62" width="96" height="12" rx="4" fill="${pot}"/><rect x="-48" y="-62" width="96" height="12" rx="4" fill="${C.ink}" opacity=".12"/></g>`;
}

function espressoMachine() {
  const group = (x) => `<rect x="${x - 24}" y="-96" width="48" height="22" rx="4" fill="${F.steelDeep}"/><rect x="${x - 16}" y="-76" width="32" height="12" rx="3" fill="${C.ink}"/><rect x="${x - 2}" y="-74" width="70" height="10" rx="5" fill="${C.ink}" transform="rotate(14 ${x} -70)"/><g transform="translate(${x} -26) scale(.62)">${cupSide(C.paper).replace(/<path d="M28.*?\/>/, '')}</g>`;
  return `<rect x="-150" y="-200" width="300" height="200" rx="14" fill="${F.steel}"/>
  <rect x="-150" y="-214" width="300" height="18" rx="6" fill="${F.steelDeep}"/>
  ${grp(-80, -214, 0.5, 0, cupDown(C.paper))}${grp(-46, -214, 0.5, 0, cupDown(C.primarySoft))}${grp(-12, -214, 0.5, 0, cupDown(C.paper))}
  <rect x="-132" y="-180" width="264" height="76" rx="8" fill="${C.accentDeep}"/>
  <circle cx="-40" cy="-142" r="20" fill="${C.paper}"/><path d="M-40-142L-30-154" stroke="${C.primary}" stroke-width="3"/>
  <circle cx="40" cy="-142" r="20" fill="${C.paper}"/><path d="M40-142L28-150" stroke="${C.primary}" stroke-width="3"/>
  <circle cx="-100" cy="-142" r="7" fill="${C.primaryBright}"/><circle cx="100" cy="-142" r="7" fill="${C.primaryBright}"/>
  ${group(-62)}${group(62)}
  <rect x="-140" y="-26" width="280" height="14" rx="4" fill="${C.inkSoft}"/>
  <path d="M138-110Q160-90 154-30" fill="none" stroke="${F.steelDeep}" stroke-width="7" stroke-linecap="round"/>
  <path d="M-138-110Q-160-90-154-30" fill="none" stroke="${F.steelDeep}" stroke-width="7" stroke-linecap="round"/>
  <rect x="-150" y="-6" width="300" height="6" fill="${C.ink}" opacity=".15"/>`;
}

function grinder() {
  return `<path d="M-30-170H30L18-120H-18Z" fill="${F.steel}" fill-opacity=".7" stroke="${F.steelDeep}" stroke-width="2"/><path d="M-26-154H26L18-124H-18Z" fill="${F.coffee}"/>
  <rect x="-34" y="-122" width="68" height="100" rx="10" fill="${C.ink}"/><circle cy="-96" r="10" fill="${C.primaryBright}"/><rect x="-40" y="-22" width="80" height="22" rx="6" fill="${C.inkSoft}"/>`;
}

/* side-view pastries, origin bottom-centre */
const croissantSide = (col = '#C98B4B') =>
  `<path d="M-46 0C-54-14-36-36 0-38C36-36 54-14 46 0Z" fill="${col}" stroke="${F.crustDeep}" stroke-width="2"/><path d="M-22-2C-26-16-20-30-8-36M6-36C18-30 24-16 20-2M-38-6C-40-16-32-24-22-30M36-6C40-16 32-24 22-30" fill="none" stroke="${F.crustDeep}" stroke-width="2" opacity=".7"/><path d="M-14-28C-4-32 8-32 14-28" stroke="#E6B677" stroke-width="4" stroke-linecap="round"/>`;
const bunSide = () => `<path d="M-34 0C-36-34 36-34 34 0Z" fill="#C88A4E"/><path d="M-28-16C-18-30 18-30 28-16C18-12 10-22 0-14C-10-22-18-12-28-16Z" fill="${C.paper}"/>`;
const muffinSide = (top = '#B9783F') => `<path d="M-26 0L-30-34H30L26 0Z" fill="${C.primarySoft}"/><path d="M-20 0L-22-34M-10 0L-11-34M0 0V-34M10 0L11-34M20 0L22-34" stroke="${C.primary}" stroke-opacity=".35" stroke-width="2"/><path d="M-36-30C-40-66 40-66 36-30Z" fill="${top}"/><circle cx="-10" cy="-48" r="4" fill="#4E5A78"/><circle cx="8" cy="-52" r="4" fill="#4E5A78"/>`;
const tartSide = () => `<path d="M-40 0L-44-20H44L40 0Z" fill="${F.bread}" stroke="${F.crust}" stroke-width="2"/><ellipse cy="-22" rx="40" ry="7" fill="${F.berry}"/><circle cx="-16" cy="-27" r="6" fill="${F.tomato}"/><circle cx="4" cy="-28" r="6" fill="${F.berry}"/><circle cx="22" cy="-26" r="6" fill="${F.tomato}"/>`;
const cookieStack = () => [0, 1, 2].map((i) => `<ellipse cy="${-8 - i * 12}" rx="34" ry="8" fill="${i % 2 ? '#DBAA6E' : '#CB955A'}" stroke="${F.crustDeep}" stroke-opacity=".4" stroke-width="1.5"/>`).join('');
function cakeSide(frost = C.primarySoft, cut = true) {
  let s = `<rect x="-70" y="-90" width="140" height="90" rx="6" fill="${frost}"/><path d="M-70-80Q-62-60-54-80Q-46-56-38-80Q-30-62-22-80Q-14-58-6-80Q2-62 10-80Q18-56 26-80Q34-64 42-80Q50-58 58-80Q64-66 70-80V-90H-70Z" fill="${C.paper}"/>`;
  if (cut) {
    const layers = ['#E9C48A', '#F7EFE0', '#E9C48A', '#F7EFE0', '#E9C48A'];
    s += layers.map((c, i) => `<rect x="20" y="${-84 + i * 16.8}" width="50" height="16.8" fill="${c}"/>`).join('') + `<rect x="20" y="-90" width="50" height="8" fill="${frost}"/>`;
  }
  s += `<circle cx="-40" cy="-96" r="8" fill="${F.berry}"/><circle cx="-14" cy="-98" r="8" fill="${F.tomato}"/><circle cx="8" cy="-96" r="8" fill="${F.berry}"/>`;
  return `<rect x="-90" y="-4" width="180" height="8" rx="4" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".15"/>${s}`;
}
function sliceSide(frost = C.primarySoft) {
  const layers = ['#E9C48A', '#F7EFE0', '#E9C48A', '#F7EFE0', '#E9C48A'];
  return `<rect x="-34" y="-74" width="68" height="74" rx="3" fill="${frost}"/>${layers.map((c, i) => `<rect x="-34" y="${-66 + i * 13.2}" width="68" height="13.2" fill="${c}"/>`).join('')}<circle cy="-80" r="8" fill="${F.berry}"/>`;
}
const loafSide = (col = F.crust) => `<path d="M-60 0C-64-44-30-58 0-58C30-58 64-44 60 0Z" fill="${col}"/><path d="M-36-34L-20-50M-10-38L6-54M16-38L32-52" stroke="#EBC88C" stroke-width="6" stroke-linecap="round"/>`;

function priceTag(x, y) {
  return `<rect x="${f(x - 18)}" y="${f(y)}" width="36" height="20" rx="3" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".2"/><rect x="${f(x - 10)}" y="${f(y + 8)}" width="20" height="4" rx="2" fill="${C.inkSoft}" opacity=".6"/>`;
}

/** Glass pastry case: rows of pastries on shelves. */
function displayCase(x, y, w, h, rows) {
  const n = rows.length;
  const rh = h / n;
  let shelves = '';
  rows.forEach((row, i) => {
    const sy = y + rh * (i + 1) - 10;
    shelves += `<rect x="${f(x + 8)}" y="${f(sy)}" width="${f(w - 16)}" height="8" fill="${C.paper}" opacity=".85"/>`;
    const k = row.items.length;
    row.items.forEach((it, j) => {
      const cx = x + (w * (j + 0.5)) / k;
      shelves += grp(cx, sy, row.s || 1, 0, it);
      if (row.tags !== false) shelves += priceTag(cx, sy + 10 - 2);
    });
  });
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="${C.accentSoft}" opacity=".5"/>
  ${shelves}
  <path d="M${f(x + w * 0.12)} ${f(y + h)}L${f(x + w * 0.32)} ${f(y)}H${f(x + w * 0.38)}L${f(x + w * 0.18)} ${f(y + h)}Z" fill="${C.paper}" opacity=".3"/>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="none" stroke="${C.paper}" stroke-width="6"/>
  <rect x="${f(x - 6)}" y="${f(y - 10)}" width="${f(w + 12)}" height="12" rx="4" fill="${C.ink}"/>`;
}

function stool(x, floor, seatY, s = 1, col = C.primary) {
  const hgt = floor - seatY;
  return `<g transform="${T(x, seatY)}">
    <path d="M${-28 * s} 10L${-46 * s} ${f(hgt)}M${28 * s} 10L${46 * s} ${f(hgt)}M${-10 * s} 10L${-14 * s} ${f(hgt - 4)}M${10 * s} 10L${14 * s} ${f(hgt - 4)}" stroke="${C.ink}" stroke-width="${f(6 * s)}" stroke-linecap="round"/>
    <path d="M${-40 * s} ${f(hgt * 0.62)}H${40 * s}" stroke="${C.ink}" stroke-width="${f(5 * s)}"/>
    <rect x="${-52 * s}" y="-8" width="${104 * s}" height="${f(20 * s)}" rx="${f(10 * s)}" fill="${col}"/>
    <ellipse cy="${f(hgt + 4)}" rx="${f(60 * s)}" ry="${f(6 * s)}" fill="${C.ink}" opacity=".12"/></g>`;
}

function chair(x, floor, s, flip, col = F.wood) {
  return `<g transform="${T(x, floor, s)} ${flip ? 'scale(-1 1)' : ''}">
    <ellipse cy="4" rx="70" ry="8" fill="${C.ink}" opacity=".12"/>
    <path d="M-44 0L-38-130M44 0L38-130M-40-60H40" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
    <rect x="-56" y="-142" width="112" height="18" rx="9" fill="${col}"/>
    <path d="M44-138L58-300M24-138L32-300" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
    <rect x="22" y="-300" width="46" height="70" rx="12" fill="${col}" transform="rotate(5 44 -260)"/>
    <rect x="-50" y="-150" width="100" height="14" rx="7" fill="${C.primarySoft}"/></g>`;
}

function roundTable(x, floor, s = 1) {
  return `<g transform="${T(x, floor, s)}"><ellipse cy="4" rx="90" ry="9" fill="${C.ink}" opacity=".12"/><path d="M-50 0H50" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><rect x="-6" y="-230" width="12" height="230" fill="${C.ink}"/><rect x="-110" y="-244" width="220" height="16" rx="8" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".2" stroke-width="2"/></g>`;
}

function interior(seed, w, h, compose) {
  const r = rng(seed);
  return doc(w, h, `${interiorDefs()}${compose({ r, w, h })}`);
}

function wallFloor(w, h, floorY, wall = C.canvas, floor = C.canvasDeep) {
  return `<rect width="${w}" height="${h}" fill="${wall}"/><rect y="${f(floorY)}" width="${w}" height="${f(h - floorY)}" fill="${floor}"/><rect y="${f(floorY)}" width="${w}" height="${f(h - floorY)}" fill="url(#tile)"/><rect y="${f(floorY - 6)}" width="${w}" height="10" fill="${C.ink}" opacity=".08"/>`;
}

/* ---- hero ---- */
function hero({ r, w, h }) {
  const floorY = h * 0.82;
  const ctrTop = h * 0.58;
  const ctrBot = h * 0.9;
  const shelfItems = (y, x0, x1) => {
    const kinds = [
      () => jar(F.coffee),
      () => jar(F.bread, F.woodDeep),
      () => cupDown(C.paper),
      () => coffeeBag(C.accentDeep),
      () => coffeeBag(C.primary),
      () => potPlant(r, 'snake', C.paper, 0.5),
    ];
    let s = '';
    const n = 6;
    for (let i = 0; i < n; i += 1) s += grp(x0 + ((x1 - x0) * (i + 0.5)) / n, y, 0.8, 0, kinds[(i + Math.floor(y)) % kinds.length]());
    return s;
  };
  const fluting = Array.from({ length: 30 }, (_, i) => `<rect x="${f(w * 0.06 + i * ((w * 0.9) / 30) + 14)}" y="${f(ctrTop + 30)}" width="10" height="${f(ctrBot - ctrTop - 40)}" rx="5" fill="${C.primaryDeep}" opacity=".35"/>`).join('');
  return `${wallFloor(w, h, floorY)}
  <rect x="${f(w * 0.0)}" y="${f(h * 0.0)}" width="${w}" height="${f(h * 0.05)}" fill="${C.canvasDeep}"/>
  ${windowFrame(w * 0.05, h * 0.13, w * 0.25, h * 0.38, r, { cols: 2, rows: 2 })}
  <rect x="${f(w * 0.37)}" y="${f(h * 0.12)}" width="${f(w * 0.2)}" height="${f(h * 0.3)}" rx="8" fill="${C.ink}"/>
  <rect x="${f(w * 0.39)}" y="${f(h * 0.15)}" width="${f(w * 0.16)}" height="18" rx="4" fill="${C.primaryBright}"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${f(w * 0.39)}" y="${f(h * 0.2 + i * 34)}" width="${f(w * (0.08 + (i % 3) * 0.02))}" height="8" rx="4" fill="${C.paper}" opacity=".7"/><rect x="${f(w * 0.52)}" y="${f(h * 0.2 + i * 34)}" width="${f(w * 0.03)}" height="8" rx="4" fill="${C.paper}" opacity=".5"/>`).join('')}
  ${shelf(w * 0.63, h * 0.17, w * 0.32)}${shelf(w * 0.63, h * 0.3, w * 0.32)}
  ${shelfItems(h * 0.17, w * 0.63, w * 0.95)}${shelfItems(h * 0.3, w * 0.63, w * 0.95)}
  ${pendant(w * 0.3, h * 0.12, 1.2, C.primary, w, h)}${pendant(w * 0.5, h * 0.2, 1.2, C.accentDeep, w, h)}${pendant(w * 0.7, h * 0.12, 1.2, C.primary, w, h)}
  ${grp(w * 0.05, floorY + 20, 1.5, 0, potPlant(r, 'snake', C.accentDeep))}
  <rect x="${f(w * 0.06)}" y="${f(ctrTop)}" width="${f(w * 0.9)}" height="${f(ctrBot - ctrTop)}" fill="${C.primary}"/>
  ${fluting}
  <rect x="${f(w * 0.04)}" y="${f(ctrTop - 4)}" width="${f(w * 0.94)}" height="28" rx="4" fill="${C.paper}"/>
  <rect x="${f(w * 0.04)}" y="${f(ctrTop + 24)}" width="${f(w * 0.94)}" height="6" fill="${C.ink}" opacity=".15"/>
  ${grp(w * 0.25, ctrTop - 4, 1.35, 0, espressoMachine())}
  ${grp(w * 0.41, ctrTop - 4, 1.2, 0, grinder())}
  ${grp(w * 0.48, ctrTop - 4, 0.9, 0, cupDown(C.paper) + grp(0, -56, 1, 0, cupDown(C.accentSoft)) + grp(0, -112, 1, 0, cupDown(C.paper)))}
  ${displayCase(w * 0.55, ctrTop - h * 0.24, w * 0.38, h * 0.24 - 4, [
    { items: [croissantSide(), croissantSide('#B77B3F'), bunSide(), bunSide(), croissantSide()], s: 1.1 },
    { items: [cakeSide(C.primarySoft), muffinSide(), muffinSide('#8C5E44'), tartSide()], s: 0.95 },
  ])}
  ${stool(w * 0.2, h * 0.98, h * 0.74, 1.25, C.accentDeep)}${stool(w * 0.4, h * 0.98, h * 0.74, 1.25, C.accentDeep)}${stool(w * 0.6, h * 0.98, h * 0.74, 1.25, C.accentDeep)}`;
}

function aboutShelves({ r, w, h }) {
  const ys = [h * 0.3, h * 0.56, h * 0.82];
  const x0 = w * 0.08;
  const x1 = w * 0.92;
  const rowsDef = [
    [() => coffeeBag(C.primary), () => coffeeBag(C.accentDeep), () => coffeeBag(C.ink, C.primarySoft), () => coffeeBag(C.paper, C.accentSoft), () => potPlant(r, 'trailing', C.accentDeep, 0.85), () => jar(F.coffee), () => jar(F.coffee, F.woodDeep), () => coffeeBag(C.primaryBright)],
    [() => cupDown(C.paper) + grp(0, -56, 1, 0, cupDown(C.paper)), () => cupDown(C.primary) + grp(0, -56, 1, 0, cupDown(C.primary)), () => cupSide(C.accentDeep), () => cupSide(C.paper), () => jar('#D9B272', C.ink), () => jar(F.bread, C.primary), () => cupDown(C.accentSoft) + grp(0, -56, 1, 0, cupDown(C.accentSoft)) + grp(0, -112, 1, 0, cupDown(C.accentSoft)), () => cupSide(C.primarySoft)],
    [() => jar(F.coffee, C.accentDeep), () => coffeeBag(C.accentDeep), () => coffeeBag(C.primary), () => potPlant(r, 'round', C.primary, 0.75), () => coffeeBag(C.paper, C.primarySoft), () => jar(F.choc), () => cupSide(C.ink), () => coffeeBag(C.ink, C.accentSoft)],
  ];
  let s = '';
  ys.forEach((y, i) => {
    s += shelf(x0, y, x1 - x0);
    const items = rowsDef[i];
    items.forEach((fn, j) => {
      s += grp(x0 + ((x1 - x0) * (j + 0.5)) / items.length, y, 0.95, 0, fn());
    });
  });
  return `<rect width="${w}" height="${h}" fill="${C.canvas}"/>
  <rect x="${f(w * 0.05)}" width="${f(w * 0.9)}" height="${h}" fill="${C.paper}" opacity=".55"/>
  ${pendant(w * 0.16, h * 0.02, 0.8, C.primary, w, h)}${pendant(w * 0.84, h * 0.02, 0.8, C.primary, w, h)}
  <rect x="${f(w * 0.38)}" y="${f(h * 0.06)}" width="${f(w * 0.24)}" height="${f(h * 0.12)}" rx="8" fill="${C.accentDeep}"/><circle cx="${f(w * 0.43)}" cy="${f(h * 0.12)}" r="18" fill="${C.primaryBright}"/><rect x="${f(w * 0.46)}" y="${f(h * 0.1)}" width="${f(w * 0.12)}" height="8" rx="4" fill="${C.paper}" opacity=".8"/><rect x="${f(w * 0.46)}" y="${f(h * 0.13)}" width="${f(w * 0.08)}" height="6" rx="3" fill="${C.paper}" opacity=".5"/>
  ${s}`;
}

function aboutCorner({ r, w, h }) {
  const floorY = h * 0.78;
  return `${wallFloor(w, h, floorY, C.canvas, C.canvasDeep)}
  <rect width="${w}" height="${f(h * 0.5)}" y="${f(h * 0.5)}" fill="${C.accentSoft}" opacity=".45"/>
  <rect y="${f(h * 0.5)}" width="${w}" height="6" fill="${C.accent}" opacity=".4"/>
  ${windowFrame(w * 0.12, h * 0.1, w * 0.5, h * 0.42, r, { cols: 3, rows: 1 })}
  <rect x="${f(w * 0.08)}" y="${f(h * 0.58)}" width="${f(w * 0.58)}" height="${f(h * 0.2)}" rx="8" fill="${C.accentDeep}"/>
  <rect x="${f(w * 0.08)}" y="${f(h * 0.55)}" width="${f(w * 0.58)}" height="${f(h * 0.06)}" rx="12" fill="${C.primarySoft}"/>
  <rect x="${f(w * 0.14)}" y="${f(h * 0.47)}" width="${f(w * 0.1)}" height="${f(h * 0.1)}" rx="14" fill="${C.primary}" transform="rotate(-8 ${f(w * 0.19)} ${f(h * 0.52)})"/>
  <rect x="${f(w * 0.5)}" y="${f(h * 0.47)}" width="${f(w * 0.09)}" height="${f(h * 0.1)}" rx="14" fill="${C.paper}" transform="rotate(6 ${f(w * 0.55)} ${f(h * 0.52)})"/>
  ${pendant(w * 0.56, h * 0.06, 0.9, C.primary, w, h)}
  <ellipse cx="${f(w * 0.52)}" cy="${f(h * 0.93)}" rx="${f(w * 0.36)}" ry="${f(h * 0.05)}" fill="${C.primary}" opacity=".25"/>
  ${chair(w * 0.33, h * 0.95, 0.95, true)}
  ${roundTable(w * 0.52, h * 0.95, 1.05)}
  ${grp(w * 0.48, h * 0.95 - 256, 0.7, 0, cupSide(C.paper))}${grp(w * 0.57, h * 0.95 - 256, 0.6, 0, `<ellipse cy="-2" rx="40" ry="6" fill="${C.paper}"/>` + croissantSide())}
  ${chair(w * 0.71, h * 0.95, 0.95, false)}
  ${grp(w * 0.88, h * 0.93, 1.25, 0, potPlant(r, 'round', C.paper))}
  <rect x="${f(w * 0.74)}" y="${f(h * 0.14)}" width="${f(w * 0.08)}" height="${f(h * 0.2)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><circle cx="${f(w * 0.78)}" cy="${f(h * 0.22)}" r="${f(h * 0.05)}" fill="${C.primaryBright}" opacity=".8"/>`;
}

function guitar() {
  return `<g>
    <rect x="-9" y="-300" width="18" height="190" fill="${F.woodDeep}"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="-9" y="${-290 + i * 22}" width="18" height="2" fill="${F.steel}"/>`).join('')}
    <path d="M-15-300L-13-344H13L15-300Z" fill="${C.ink}"/>
    ${[0, 1, 2].map((i) => `<circle cx="-18" cy="${-334 + i * 12}" r="4" fill="${F.steel}"/><circle cx="18" cy="${-334 + i * 12}" r="4" fill="${F.steel}"/>`).join('')}
    <circle cy="-70" r="50" fill="#D9A15E"/><circle cy="0" r="66" fill="#D9A15E"/><rect x="-46" y="-80" width="92" height="70" fill="#D9A15E"/>
    <path d="M-50-70C-50-120 50-120 50-70C50-50 40-44 46-30C66-10 66 70 0 66C-66 70-66-10-46-30C-40-44-50-50-50-70Z" fill="#D9A15E" stroke="${F.crustDeep}" stroke-width="4"/>
    <circle cy="-52" r="18" fill="${C.ink}"/><circle cy="-52" r="22" fill="none" stroke="${F.crustDeep}" stroke-width="2"/>
    <rect x="-22" y="14" width="44" height="10" rx="3" fill="${C.ink}"/>
    <path d="M-5 19V-344M-2 19V-344M1 19V-344M4 19V-344" stroke="${C.paper}" stroke-width=".8" opacity=".8"/>
  </g>`;
}

function micStand(hgt) {
  return `<path d="M0-40L-60 0M0-40L60 0M0-40L0 0" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <rect x="-4" y="${-hgt}" width="8" height="${hgt - 36}" fill="${C.ink}"/>
    <path d="M0 ${-hgt + 10}L70 ${-hgt - 40}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(78 ${-hgt - 46}) rotate(-35)"><rect x="-10" y="-8" width="40" height="16" rx="6" fill="${C.inkSoft}"/><rect x="26" y="-15" width="36" height="30" rx="15" fill="${F.steelDeep}"/><path d="M34-12V12M42-14V14M50-12V12" stroke="${C.ink}" stroke-opacity=".4" stroke-width="2"/></g>`;
}

function liveMusic({ r, w, h }) {
  const floorY = h * 0.74;
  const bulbs = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const x = w * 0.04 + t * w * 0.92;
    const y = h * 0.1 + Math.sin(t * Math.PI * 2) ** 2 * h * 0.06 + 10;
    return `<circle cx="${f(x)}" cy="${f(y + 10)}" r="18" fill="#F4C15A" opacity=".35" filter="url(#bl)"/><circle cx="${f(x)}" cy="${f(y + 10)}" r="7" fill="#F7D79A"/>`;
  }).join('');
  let wire = '';
  for (let i = 0; i <= 48; i += 1) {
    const t = i / 48;
    wire += `${i ? 'L' : 'M'}${f(w * 0.04 + t * w * 0.92)} ${f(h * 0.1 + Math.sin(t * Math.PI * 2) ** 2 * h * 0.06 + 10)}`;
  }
  return `${wallFloor(w, h, floorY, C.accentDeep, '#C9B79F')}
  <rect y="${f(h * 0.5)}" width="${w}" height="${f(floorY - h * 0.5)}" fill="${C.ink}" opacity=".15"/>
  <ellipse cx="${f(w * 0.48)}" cy="${f(h * 0.55)}" rx="${f(w * 0.3)}" ry="${f(h * 0.45)}" fill="#F7D79A" opacity=".18" filter="url(#bl)"/>
  <path d="${wire}" fill="none" stroke="${C.ink}" stroke-width="2"/>${bulbs}
  <rect x="${f(w * 0.08)}" y="${f(h * 0.24)}" width="${f(w * 0.14)}" height="${f(h * 0.28)}" fill="${C.primarySoft}" stroke="${C.paper}" stroke-width="8"/>
  <circle cx="${f(w * 0.15)}" cy="${f(h * 0.34)}" r="${f(h * 0.06)}" fill="${C.primary}"/><rect x="${f(w * 0.1)}" y="${f(h * 0.44)}" width="${f(w * 0.1)}" height="8" rx="4" fill="${C.accentDeep}"/>
  <ellipse cx="${f(w * 0.5)}" cy="${f(h * 0.88)}" rx="${f(w * 0.34)}" ry="${f(h * 0.08)}" fill="${C.primary}"/>
  <ellipse cx="${f(w * 0.5)}" cy="${f(h * 0.88)}" rx="${f(w * 0.28)}" ry="${f(h * 0.055)}" fill="none" stroke="${C.primarySoft}" stroke-width="4" stroke-dasharray="14 10"/>
  <g transform="${T(w * 0.75, h * 0.86)}"><rect x="-80" y="-120" width="160" height="120" rx="10" fill="${C.ink}"/><rect x="-66" y="-100" width="132" height="76" rx="6" fill="${C.inkSoft}"/><path d="M-60-90H60M-60-80H60M-60-70H60M-60-60H60M-60-50H60M-60-40H60" stroke="${C.ink}" stroke-width="2" opacity=".5"/><circle cx="-50" cy="-12" r="5" fill="${F.citrus}"/><circle cx="-30" cy="-12" r="5" fill="${F.steel}"/></g>
  ${stool(w * 0.44, h * 0.9, h * 0.5, 1.15, F.wood)}
  ${grp(w * 0.5, h * 0.84, 1.12, -14, guitar())}
  ${grp(w * 0.28, h * 0.9, 1, 0, micStand(h * 0.52))}
  ${grp(w * 0.92, h * 0.86, 1.3, 0, potPlant(r, 'snake', C.primary))}`;
}

function bakeryCounter({ r, w, h }) {
  const caseTop = h * 0.36;
  const caseBot = h * 0.8;
  const loaves = (y) => [0, 1, 2, 3, 4].map((i) => grp(w * 0.12 + i * w * 0.075, y, 0.75, 0, loafSide(i % 2 ? F.crust : '#C68B4F'))).join('');
  return `${wallFloor(w, h, h * 0.9)}
  ${shelf(w * 0.08, h * 0.2, w * 0.38)}${loaves(h * 0.2)}
  <rect x="${f(w * 0.56)}" y="${f(h * 0.06)}" width="${f(w * 0.34)}" height="${f(h * 0.2)}" rx="8" fill="${C.ink}"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="${f(w * 0.59)}" y="${f(h * 0.1 + i * 26)}" width="${f(w * (0.16 + (i % 2) * 0.04))}" height="8" rx="4" fill="${C.paper}" opacity=".7"/><rect x="${f(w * 0.83)}" y="${f(h * 0.1 + i * 26)}" width="${f(w * 0.04)}" height="8" rx="4" fill="${C.primaryBright}"/>`).join('')}
  ${pendant(w * 0.25, h * 0.0 + 1, 0.8, C.accentDeep, w, h)}${pendant(w * 0.5, h * 0.0 + 1, 0.8, C.primary, w, h)}${pendant(w * 0.75, h * 0.0 + 1, 0.8, C.accentDeep, w, h)}
  <rect x="${f(w * 0.03)}" y="${f(caseBot)}" width="${f(w * 0.94)}" height="${f(h - caseBot)}" fill="${C.primary}"/>
  ${Array.from({ length: 30 }, (_, i) => `<rect x="${f(w * 0.04 + i * w * 0.031)}" y="${f(caseBot + 24)}" width="10" height="${f(h - caseBot - 24)}" rx="5" fill="${C.primaryDeep}" opacity=".35"/>`).join('')}
  ${displayCase(w * 0.04, caseTop, w * 0.92, caseBot - caseTop, [
    { items: [cakeSide(C.primarySoft), cakeSide('#7A503A'), cakeSide(C.accentSoft, false), cakeSide(C.paper)], s: 0.9 },
    { items: [croissantSide(), croissantSide('#B77B3F'), croissantSide(), bunSide(), bunSide(), bunSide(), croissantSide('#B77B3F')], s: 1.05 },
    { items: [muffinSide(), muffinSide('#8C5E44'), sliceSide(), sliceSide('#7A503A'), tartSide(), tartSide(), cookieStack(), cookieStack()], s: 0.95 },
  ])}
  <rect x="${f(w * 0.03)}" y="${f(caseBot)}" width="${f(w * 0.94)}" height="14" fill="${C.paper}"/>`;
}

/* ------------------------------------------------------------------ */
/* Jobs                                                                */
/* ------------------------------------------------------------------ */

const jobs = [
  ['hero', () => interior(7, 1600, 1100, hero)],
  ['about-shelves', () => interior(11, 1200, 800, aboutShelves)],
  ['about-corner', () => interior(23, 1200, 800, aboutCorner)],

  // menu categories, 900x900
  [
    'menu-coffee',
    () =>
      overhead(41, 900, 900, ({ r, P }) =>
        [P(0.62, 0.7, 1, -6, napkin(C.accentSoft, C.accentDeep)), P(0.36, 0.38, 2.4, -20, latte({ art: 'heart' })), P(0.65, 0.7, 2.3, 10, espresso({ cup: C.primary })), P(0.2, 0.78, 1, 0, { b: beans(r, 9, 60) }), P(0.78, 0.22, 1.2, 0, { b: sugarCubes() })].join(''),
      1),
  ],
  [
    'menu-tea',
    () =>
      overhead(43, 900, 900, ({ P }) =>
        [P(0.35, 0.38, 2.2, -30, mug('amber', C.accentDeep)), P(0.65, 0.68, 2.1, 15, mug('choc', C.primary)), P(0.76, 0.24, 1.1, 0, mug('matcha', C.paper)), P(0.22, 0.78, 1.1, 0, sidePlate(rng(1), 72, C.primarySoft, cookie(rng(2), 'sugar').b))].join(''),
      5),
  ],
  [
    'menu-cold',
    () =>
      overhead(47, 900, 900, ({ r, P }) =>
        [P(0.34, 0.4, 2.6, 0, iced('coffee', r)), P(0.67, 0.64, 2.6, 30, iced('soda', r)), P(0.22, 0.8, 1, 30, { b: citrusSlice('#E0965A') }), P(0.84, 0.22, 1, 0, { b: citrusSlice() })].join(''),
      2),
  ],
  [
    'menu-breakfast',
    () =>
      overhead(53, 900, 900, ({ r, P }) =>
        [P(0.82, 0.55, 1, 90, napkin(C.primarySoft, C.primary)), P(0.45, 0.5, 2.2, 0, breakfastPlate(r)), P(0.83, 0.5, 1.2, 0, fork()), P(0.9, 0.5, 1.2, 0, knife())].join(''),
      0),
  ],
  [
    'menu-sandwiches',
    () => overhead(59, 900, 900, ({ r, P }) => [P(0.5, 0.52, 1.85, -8, sandwichBoard(r))].join(''), 4),
  ],
  [
    'menu-bowls',
    () =>
      overhead(61, 900, 900, ({ r, P }) =>
        [P(0.38, 0.38, 1.5, 0, grainBowl(r, C.paper)), P(0.69, 0.7, 1.35, 0, soupBowl(r)), P(0.92, 0.42, 1, 15, { sh: 0, b: spoon() })].join(''),
      3),
  ],
  [
    'menu-mains',
    () =>
      overhead(67, 900, 900, ({ r, P }) =>
        [P(0.13, 0.5, 1, 90, napkin()), P(0.56, 0.52, 1.9, 0, pastaPlate(r, { rim: C.accentDeep })), P(0.11, 0.5, 1.2, 0, fork()), P(0.84, 0.18, 1.3, 0, glass('juice'))].join(''),
      6),
  ],
  [
    'menu-sides',
    () =>
      overhead(71, 900, 900, ({ r, P }) =>
        [P(0.32, 0.34, 1.45, 0, friesBasket(r)), P(0.55, 0.16, 0.9, 0, ramekin()), P(0.72, 0.4, 1.3, 0, sideSalad(r)), P(0.5, 0.76, 1.3, -6, garlicBread(r))].join(''),
      1),
  ],
  [
    'menu-bakes',
    () =>
      overhead(73, 900, 900, ({ r, P }) =>
        [P(0.46, 0.52, 1.25, -8, { sh: [560, 400, 18], b: board(560, 400) }), P(0.42, 0.42, 1.3, -14, loaf(r)), P(0.3, 0.74, 1.5, 20, croissant()), P(0.63, 0.72, 1.5, -30, croissant({ col: '#B77B3F' })), P(0.82, 0.2, 1, 0, { b: flour(r, 30, 60, 40) })].join(''),
      2),
  ],
  [
    'menu-desserts',
    () =>
      overhead(79, 900, 900, ({ r, P }) =>
        [P(0.4, 0.42, 1.9, 0, cakeSlicePlate({})), P(0.74, 0.72, 1.6, 0, cookie(r, 'choc')), P(0.62, 0.84, 1.5, 0, cookie(r, 'double')), P(0.84, 0.86, 1.4, 0, cookie(r, 'choc'))].join(''),
      7),
  ],

  // events, 1200x800
  [
    'event-1',
    () =>
      overhead(101, 1200, 800, ({ r, P }) =>
        [P(0.48, 0.6, 2.4, 0, pouring()), P(0.8, 0.3, 1.5, 20, latte({ art: 'tulip', cup: C.accentDeep })), P(0.84, 0.76, 1.4, 0, latte({ art: 'heart' })), P(0.16, 0.3, 1.4, -10, latte({ art: 'rosetta', cup: C.paper })), P(0.16, 0.78, 1.3, 0, espresso({ cup: C.primarySoft })), P(0.6, 0.12, 1, 0, { b: beans(r, 8, 50) })].join(''),
      3),
  ],
  [
    'event-2',
    () =>
      overhead(103, 1200, 800, ({ r, P }) => {
        const items = [0, 1, 2]
          .map((i) => grp(-90 + i * 90, -48, 0.42, 0, croissant().b) + grp(-90 + i * 90, 55, 0.62, 0, cinnamonBun(r).b))
          .join('');
        return [P(0.36, 0.5, 1.3, -4, doughBoard(r)), P(0.38, 0.88, 1.15, -6, rollingPin()), P(0.8, 0.5, 1.45, 6, tray(300, 240, items)), P(0.86, 0.13, 1, 0, { b: flour(r, 20, 50, 30) })].join('');
      }, 0),
  ],
  [
    'event-3',
    () =>
      overhead(107, 1200, 800, ({ r, P }) => {
        const confetti = Array.from({ length: 22 }, () => `<rect x="-4" y="-8" width="8" height="16" rx="2" transform="${T(between(r, 0, 1200), between(r, 0, 800), 1, between(r, 0, 180))}" fill="${pick(r, [C.primaryBright, C.accent, F.citrus, C.primary])}" opacity=".7"/>`).join('');
        const plateWithFork = (rim) => ({ sh: 72, b: plateSvg(72, rim, C.paper) + grp(30, 0, 0.45, 20, fork()) });
        return [confetti, P(0.5, 0.5, 1.8, 0, wholeCake(r)), P(0.17, 0.27, 1.3, 0, plateWithFork(C.accentSoft)), P(0.83, 0.27, 1.3, 0, plateWithFork(C.primarySoft)), P(0.17, 0.76, 1.3, 0, plateWithFork(C.primarySoft)), P(0.83, 0.76, 1.3, 0, plateWithFork(C.accentSoft))].join('');
      }, 2),
  ],
  [
    'event-4',
    () =>
      overhead(109, 1200, 800, ({ r, P }) =>
        [P(0.22, 0.36, 1.3, 0, breakfastPlate(r, C.accentSoft)), P(0.52, 0.3, 1.15, 0, grainBowl(r, C.primarySoft)), P(0.5, 0.78, 1.2, 0, avoToastPlate(r, C.paper)), P(0.78, 0.66, 1.15, 0, latte({ art: 'tulip', cup: C.primary })), P(0.84, 0.24, 1.15, 0, iced('lemon', r)), P(0.18, 0.82, 1.1, 0, iced('coffee', r))].join(''),
      5),
  ],
  ['event-5', () => interior(111, 1200, 800, liveMusic)],
  [
    'event-6',
    () =>
      overhead(113, 1200, 800, ({ r, w, h, P }) => {
        const runner = `<rect x="0" y="${f(h * 0.3)}" width="${w}" height="${f(h * 0.4)}" fill="${C.accentDeep}" opacity=".9"/><rect x="0" y="${f(h * 0.3)}" width="${w}" height="${f(h * 0.4)}" fill="url(#tx)"/><path d="M0 ${f(h * 0.33)}H${w}M0 ${f(h * 0.67)}H${w}" stroke="${C.paper}" stroke-opacity=".35" stroke-width="3"/>`;
        const slices = [0, 1, 2].map((i) => grp(-40 + i * 50, 30, 0.6, 10, breadSlice(r))).join('');
        return [
          runner,
          P(0.5, 0.5, 1.45, 0, pastaPlate(r, { bowl: true, rim: C.paper, n: 26 })),
          P(0.19, 0.5, 1.35, 0, sideSalad(r, C.paper)),
          P(0.8, 0.5, 1.05, 0, { sh: [330, 240, 18], b: board(330, 240) + grp(-20, -40, 0.7, 0, loaf(r).b) + slices }),
          ...[0.12, 0.36, 0.64, 0.88].map((x, i) => P(x, 0.12, 0.9, 0, sidePlate(r, 72, C.paper, crumbs(r, 6, 30))) + P(x + 0.08, 0.14, 0.9, 0, glass(i % 2 ? 'juice' : 'lemonade'))),
          ...[0.24, 0.5, 0.76].map((x, i) => P(x, 0.88, 0.9, 0, sidePlate(r, 72, C.paper, '')) + P(x + 0.08, 0.86, 0.9, 0, glass(i % 2 ? 'water' : 'juice'))),
        ].join('');
      }, 3),
  ],

  // social grid, 800x800
  [
    'gram-1',
    () => overhead(201, 800, 800, ({ P }) => [P(0.34, 0.36, 2.4, -10, latte({ art: 'rosetta', cup: C.paper })), P(0.66, 0.7, 2.3, 30, croissant())].join(''), 4),
  ],
  [
    'gram-2',
    () => overhead(203, 800, 800, ({ r, P }) => [P(0.5, 0.5, 2.2, 10, avoToastPlate(r, C.accentSoft))].join(''), 0),
  ],
  [
    'gram-3',
    () => overhead(207, 800, 800, ({ P }) => [P(0.5, 0.5, 2.3, 0, cakeSlicePlate({ sponge: F.chocLight, cream: '#D8B49A', frost: F.choc, topping: F.citrus, rim: C.primarySoft }))].join(''), 3),
  ],
  [
    'gram-4',
    () => overhead(211, 800, 800, ({ r, P }) => [P(0.33, 0.39, 2.7, -20, iced('matcha', r)), P(0.67, 0.65, 2.7, 10, iced('soda', r))].join(''), 5),
  ],
  [
    'gram-5',
    () => overhead(213, 800, 800, ({ r, P }) => [P(0.48, 0.5, 2.25, 0, pastaPlate(r, { bowl: true, rim: C.primary })), P(0.88, 0.5, 1.1, 0, fork())].join(''), 2),
  ],
  [
    'gram-6',
    () =>
      overhead(217, 800, 800, ({ r, P }) => {
        const buns = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => grp(i * 118, j * 118, 0.98, i * 20 + j * 7, cinnamonBun(r).b))).join('');
        return [P(0.5, 0.5, 1.55, -4, tray(380, 380, buns, C.ink))].join('');
      }, 1),
  ],
  [
    'gram-7',
    () => overhead(219, 800, 800, ({ r, P }) => [P(0.5, 0.5, 2.4, 20, grainBowl(r, C.accentDeep))].join(''), 6),
  ],
  [
    'gram-8',
    () => overhead(223, 800, 800, ({ r, P }) => [P(0.5, 0.6, 1.8, -6, pastryBox(r))].join(''), 3),
  ],

  // Kitchen gallery, 1200x900
  [
    'kitchen-1',
    () =>
      overhead(301, 1200, 900, ({ r, P }) =>
        [P(0.4, 0.52, 2.1, 0, breakfastPlate(r, C.primarySoft)), P(0.78, 0.32, 1.6, 0, latte({ art: 'heart', cup: C.accentDeep })), P(0.82, 0.76, 1.05, 0, fork()), P(0.87, 0.76, 1.05, 0, knife())].join(''),
      2),
  ],
  [
    'kitchen-2',
    () => overhead(303, 1200, 900, ({ r, P }) => [P(0.24, 0.5, 1.1, 90, napkin(C.primarySoft, C.primary)), P(0.52, 0.5, 2.2, 0, pastaPlate(r, { bowl: true, rim: C.accentSoft })), P(0.24, 0.5, 1.2, 15, fork()), P(0.84, 0.3, 1.3, 0, glass('water'))].join(''), 0),
  ],
  [
    'kitchen-3',
    () => overhead(307, 1200, 900, ({ r, P }) => [P(0.46, 0.5, 2.15, 0, grainBowl(r, C.primary)), P(0.8, 0.6, 1.2, 25, { sh: 0, b: fork() }), P(0.84, 0.22, 1.1, 0, iced('lemon', r))].join(''), 5),
  ],
  [
    'kitchen-4',
    () => overhead(311, 1200, 900, ({ r, P }) => [P(0.36, 0.52, 1.6, -6, sandwichBoard(r)), P(0.78, 0.4, 1.5, 0, friesBasket(r)), P(0.8, 0.82, 1, 0, ramekin())].join(''), 3),
  ],
  [
    'kitchen-5',
    () =>
      overhead(313, 1200, 900, ({ r, P }) => {
        const slices = [0, 1, 2].map((i) => grp(-60 + i * 60, 0, 0.8, -20 + i * 15, breadSlice(r))).join('');
        return [P(0.4, 0.5, 2.0, 0, soupBowl(r, C.paper, '#D08A45')), P(0.62, 0.62, 1.2, 30, { sh: 0, b: spoon() }), P(0.78, 0.44, 1.5, 90, { sh: [300, 220, 18], b: board(300, 220, { handle: false }) + slices })].join('');
      }, 4),
  ],
  [
    'kitchen-6',
    () => overhead(317, 1200, 900, ({ r, P }) => [P(0.24, 0.4, 2.3, 0, iced('coffee', r)), P(0.5, 0.64, 2.3, 20, iced('soda', r)), P(0.77, 0.37, 2.3, -20, iced('lemon', r)), P(0.88, 0.82, 1, 0, { b: citrusSlice() })].join(''), 1),
  ],

  // Bakery gallery, 1200x900
  [
    'bakery-1',
    () => overhead(401, 1200, 900, ({ P }) => [P(0.7, 0.44, 2.3, 0, latte({ art: 'rosetta', cup: C.primary })), P(0.3, 0.34, 2.2, -10, croissant()), P(0.34, 0.74, 2.0, 25, croissant({ col: '#B77B3F' }))].join(''), 6),
  ],
  ['bakery-2', () => interior(403, 1200, 900, bakeryCounter)],
  [
    'bakery-3',
    () => overhead(407, 1200, 900, ({ P }) => [P(0.5, 0.5, 2.5, 0, cakeSlicePlate({ rim: C.accentSoft, drizzle: C.paper })), P(0.84, 0.3, 1.2, 0, espresso({ cup: C.accentDeep }))].join(''), 2),
  ],
  [
    'bakery-4',
    () =>
      overhead(409, 1200, 900, ({ r, P }) => {
        const slices = [0, 1, 2].map((i) => grp(150 + i * 46, 10 + i * 6, 1, -8 + i * 4, breadSlice(r))).join('');
        return [P(0.5, 0.52, 1.6, 0, { sh: [620, 400, 18], b: board(620, 400, { handle: false }) + grp(-80, 0, 1, 0, loaf(r).b) + slices + `<path d="M-60 150L140 110" stroke="${F.steelDeep}" stroke-width="10" stroke-linecap="round"/><path d="M-60 150L-150 168" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>` })].join('');
      }, 0),
  ],
  [
    'bakery-5',
    () => overhead(413, 1200, 900, ({ r, P }) => [P(0.32, 0.48, 2.5, 0, latte({ art: 'tulip', cup: C.paper, small: true })), P(0.68, 0.52, 1.9, 0, sidePlate(r, 90, C.primarySoft, cinnamonBun(r).b))].join(''), 5),
  ],
  [
    'bakery-6',
    () =>
      overhead(419, 1200, 900, ({ r, P }) => {
        const items = [
          grp(-150, -70, 1, 0, cookie(r, 'choc').b),
          grp(-50, -70, 1, 0, muffin(r).b),
          grp(50, -70, 1, 0, cookie(r, 'double').b),
          grp(150, -70, 1, 0, muffin(r, '#8C5E44', false).b),
          grp(-150, 60, 1, 0, muffin(r).b),
          grp(-50, 60, 1, 0, cookie(r, 'sugar').b),
          grp(50, 60, 1, 0, muffin(r, '#8C5E44', false).b),
          grp(150, 60, 1, 0, cookie(r, 'choc').b),
        ].join('');
        return [P(0.5, 0.5, 1.75, -3, tray(420, 280, items))].join('');
      }, 4),
  ],
];

let count = 0;
for (const [name, make] of jobs) {
  // The XML declaration matters: next/image recognises an SVG by a leading
  // `<?xml` (or via sharp, if installed) and rejects it as "not a valid image"
  // otherwise.
  writeFileSync(join(OUT, `${name}.svg`), `<?xml version="1.0" encoding="UTF-8"?>\n${make().replace(/>\s+</g, '><').replace(/\s*\n\s*/g, ' ')}\n`, 'utf8');
  count += 1;
}
console.log(`Generated ${count} placeholder images in public/images/corner-house/`);
