/**
 * Generates the Sunny Side placeholder art in /public/images/sunny-side.
 *
 * Cheerful, sticker-style flat illustrations: thick navy outlines, bright
 * fills from the Sunny Side palette (sunny yellow, coral, mint, lilac on
 * cream) and a hard offset "sticker" shadow under every subject, on a bright
 * background sprinkled with confetti. Pancake stacks, a sunny-side-up egg,
 * waffles, smoothie bowls, iced drinks, cakes and donuts, a shopfront with an
 * awning and a family table laid for brunch.
 *
 * House rule: objects only. No people, animals or faces, and that includes
 * smiley faces on food.
 *
 * Output is deterministic (seeded RNG, fixed number formatting), so re-running
 * yields byte-identical files. Each SVG is self-contained: no fonts, text,
 * images, scripts, styles or external references, so it renders the same
 * under the `script-src 'none'; sandbox` CSP that next/image serves SVG with.
 *
 * Alt text for every file lives in src/templates/sunny-side/data/art.ts; keep
 * it in step if you change what a picture shows.
 *
 * Run with:  node scripts/placeholders-sunny-side.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'sunny-side');
mkdirSync(OUT, { recursive: true });

/* Palette ------------------------------------------------------------- */

const INK = '#2B2D42';
const P = {
  cream: '#FFF8EC',
  white: '#FFFFFF',
  yellow: '#FFD23F',
  coral: '#FF6B57',
  coralSoft: '#FFD9D2',
  mint: '#7FDDB8',
  lilac: '#C7B5FF',
  pink: '#FF9EC4',
  sky: '#8FD3FF',
  peach: '#FFB48A',
};
/** Food tones: saturated and friendly, never muddy. */
const F = {
  pancake: '#F6C26B',
  pancakeEdge: '#C98A2E',
  syrup: '#C7772A',
  butter: '#FFE58A',
  blueberry: '#5B6CFF',
  berry: '#FF4F64',
  leaf: '#55B85A',
  avo: '#A6D96A',
  avoDeep: '#5E9E3C',
  bread: '#E9B872',
  crumb: '#F8DDA6',
  sausage: '#D9824A',
  sausageShine: '#F6C08E',
  grill: '#8E4A24',
  yolk: '#FFB627',
  choc: '#6B3F2A',
  chocTop: '#86553A',
  tomato: '#E8453C',
  pan: '#3C3F58',
  waffle: '#F2B544',
  wafflePit: '#D48E22',
  orange: '#FFA62B',
  matcha: '#A8C66C',
  coffee: '#B9774A',
  foil: '#DCE1EC',
  tortilla: '#F3D9A4',
  bean: '#5A3A2E',
  biscuit: '#D99A4E',
  wood: '#D99A5B',
};
const SPRINKLES = [P.coral, P.yellow, P.mint, P.lilac, P.sky, P.white];

/* Helpers ------------------------------------------------------------- */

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
const f = (v) => Math.round(v * 10) / 10;
const between = (r, a, b) => a + r() * (b - a);
const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
const T = (x, y, s = 1, rot = 0) =>
  `translate(${f(x)} ${f(y)})${rot ? ` rotate(${f(rot)})` : ''}${s !== 1 ? ` scale(${Math.round(s * 1000) / 1000})` : ''}`;
const g = (x, y, s, rot, body) => `<g transform="${T(x, y, s, rot)}">${body}</g>`;

const SW = 7; // outline weight
const line = `stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

/**
 * Colour mapper: draws normally, or in shadow mode turns every fill to ink and
 * skips details, so the same drawing doubles as its own sticker shadow.
 */
const normal = Object.assign((c) => c, { sh: false });
const shadow = Object.assign(() => INK, { sh: true });
const detail = (c, svg) => (c.sh ? '' : svg);

/** A subject with a hard offset sticker shadow, down and to the right. */
function sticker(draw, x, y, s = 1, rot = 0, off = 12) {
  return g(x + off, y + off, s, rot, draw(shadow)) + g(x, y, s, rot, draw(normal));
}

/** A smooth irregular closed blob (egg whites, icing, clouds). */
function blob(r, rx, n = 9, j = 0.14, ry = rx) {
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

function star(rOut, rIn, points = 5) {
  let d = '';
  for (let i = 0; i < points * 2; i += 1) {
    const rad = i % 2 === 0 ? rOut : rIn;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${f(Math.cos(a) * rad)} ${f(Math.sin(a) * rad)}`;
  }
  return `${d}Z`;
}

/** Background colour plus confetti that keeps clear of the subject's ellipse. */
function backdrop(r, w, h, colour, clear, count = 26) {
  let out = `<rect width="${w}" height="${h}" fill="${colour}"/>`;
  const palette = SPRINKLES.filter((c) => c !== colour);
  let placed = 0;
  let tries = 0;
  while (placed < count && tries < 600) {
    tries += 1;
    const x = between(r, 20, w - 20);
    const y = between(r, 20, h - 20);
    const dx = (x - clear.x) / clear.rx;
    const dy = (y - clear.y) / clear.ry;
    if (dx * dx + dy * dy < 1) continue;
    placed += 1;
    const c = pick(r, palette);
    const kind = Math.floor(r() * 4);
    const rot = between(r, 0, 180);
    if (kind === 0) out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(between(r, 6, 11))}" fill="${c}" ${thin}/>`;
    else if (kind === 1) out += g(x, y, 1, rot, `<path d="${star(16, 7)}" fill="${c}" ${thin}/>`);
    else if (kind === 2)
      out += g(x, y, 1, rot, `<path d="M-16 0q8-12 16 0t16 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
    else out += g(x, y, 1, rot, `<path d="M-9 0h18M0-9v18" stroke="${c === P.white ? INK : c}" stroke-width="6" stroke-linecap="round"/>`);
  }
  return out;
}

const doc = (w, h, inner) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>\n`;

const plate = (c, rx = 200, ry = 40, fill = P.white) =>
  `<ellipse rx="${rx}" ry="${ry}" fill="${c(fill)}" ${line}/>` +
  detail(c, `<ellipse rx="${rx * 0.72}" ry="${ry * 0.6}" fill="none" stroke="${P.sky}" stroke-width="5"/>`);

const berryDot = (c, x, y, rad = 13, colour = F.blueberry) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="${c(colour)}" ${thin}/>` +
  detail(c, `<circle cx="${f(x - rad * 0.35)}" cy="${f(y - rad * 0.35)}" r="${f(rad * 0.28)}" fill="${P.white}"/>`);

/* Food ---------------------------------------------------------------- */

function pancakeStack(n = 4, colour = F.pancake, edge = F.pancakeEdge) {
  return (c) => {
    let out = g(0, 40, 1, 0, plate(c, 210, 42));
    for (let i = 0; i < n; i += 1) {
      const y = -i * 36;
      const wob = i % 2 === 0 ? -4 : 5;
      out += `<rect x="${-150 + wob}" y="${y - 24}" width="300" height="48" rx="24" fill="${c(colour)}" ${line}/>`;
      out += detail(c, `<path d="M${-128 + wob} ${y + 10}h256" stroke="${edge}" stroke-width="6" stroke-linecap="round"/>`);
    }
    const top = -(n - 1) * 36 - 24;
    // Syrup pooling on top with drips down the side.
    out += `<path d="M-132 ${top + 14}q-6-22 30-22h204q34 0 30 22q-2 14-14 12v34q0 12-10 12t-10-12v-30h-40v54q0 13-11 13t-11-13v-54h-90v26q0 11-10 11t-10-11v-26h-38q-12 0-20-14Z" fill="${c(F.syrup)}" ${line}/>`;
    out += detail(c, `<path d="M-80 ${top + 2}h50" stroke="${P.white}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`);
    // Butter pat.
    out += `<rect x="-34" y="${top - 30}" width="68" height="40" rx="9" fill="${c(F.butter)}" ${line} transform="rotate(-6 0 ${top - 10})"/>`;
    // Berries.
    out += berryDot(c, 66, top - 6) + berryDot(c, 92, top + 2, 12) + berryDot(c, -78, top - 2) + berryDot(c, -56, top - 14, 11, F.berry);
    return out;
  };
}

function waffle() {
  return (c) => {
    let out = g(0, 140, 1, 0, plate(c, 230, 46));
    let pits = '';
    for (let i = 0; i < 4; i += 1)
      for (let j = 0; j < 4; j += 1)
        pits += `<rect x="${-118 + i * 62}" y="${-118 + j * 62}" width="46" height="46" rx="8" fill="${F.wafflePit}" ${thin}/>`;
    out += g(0, 20, 1, -8, `<rect x="-140" y="-140" width="280" height="280" rx="40" fill="${c(F.waffle)}" ${line}/>${detail(c, pits)}`);
    // Whipped cream cloud and a strawberry.
    out += `<path d="M-70 -40q-40 0-30-40q6-30 40-24q8-40 50-32q40 6 34 46q40 2 30 40q-8 22-34 18Z" fill="${c(P.white)}" ${line}/>`;
    out += `<path d="M20 -150q-40 0-38 40q4 40 46 66q40-30 40-68q0-38-48-38Z" fill="${c(F.berry)}" ${line}/>`;
    out += detail(c, `<path d="M0-160q12 6 24 0q-2 14 12 16q-14 8-36 0q-10-8 0-16Z" fill="${F.leaf}" ${thin}/>`);
    out += detail(c, [[-2, -110], [26, -100], [10, -80], [40, -120], [30, -70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${F.butter}"/>`).join(''));
    return out;
  };
}

function friedEgg(r, rad = 120) {
  const white = blob(r, rad, 9, 0.16);
  return (c) =>
    `<path d="${white}" fill="${c(P.white)}" ${line}/>` +
    `<circle cx="${f(rad * 0.08)}" cy="${f(-rad * 0.05)}" r="${f(rad * 0.42)}" fill="${c(F.yolk)}" ${line}/>` +
    detail(c, `<ellipse cx="${f(-rad * 0.08)}" cy="${f(-rad * 0.2)}" rx="${f(rad * 0.12)}" ry="${f(rad * 0.08)}" fill="${P.white}"/>`);
}

/** A grilled chicken sausage: a fat capsule with grill marks and a highlight. */
function sausage(len = 200) {
  const half = len / 2;
  return (c) =>
    `<rect x="${-half}" y="-22" width="${len}" height="44" rx="22" fill="${c(F.sausage)}" ${line}/>` +
    detail(
      c,
      `<path d="M${-half + 26} -9h${len - 70}" stroke="${F.sausageShine}" stroke-width="7" stroke-linecap="round"/>` +
        [-0.25, 0, 0.25].map((t) => `<path d="M${f(t * len - 8)} 14l16-26" stroke="${F.grill}" stroke-width="6" stroke-linecap="round"/>`).join(''),
    );
}

function eggPlate(seed) {
  const r = rng(seed);
  const egg = friedEgg(r, 112);
  return (c) =>
    `<circle r="235" fill="${c(P.white)}" ${line}/>` +
    detail(c, `<circle r="190" fill="none" stroke="${P.mint}" stroke-width="8"/>`) +
    g(-95, 40, 1, -18, toast()(c)) +
    g(70, -40, 1, 0, egg(c)) +
    g(60, 128, 0.8, 8, sausage()(c)) +
    g(70, 172, 0.8, 4, sausage()(c));
}

function toast() {
  return (c) =>
    `<path d="M-90 100v-140q-30-6-30-40q0-60 70-60h100q70 0 70 60q0 34-30 40v140q0 16-16 16h-148q-16 0-16-16Z" fill="${c(F.bread)}" ${line}/>` +
    detail(c, `<path d="M-70 92v-126q-24-6-24-30q0-44 52-44h84q52 0 52 44q0 24-24 30v126Z" fill="${F.crumb}"/>`);
}

function avoToast(seed) {
  const r = rng(seed);
  const avo = blob(r, 120, 10, 0.18, 96);
  return (c) => {
    let out = g(0, 150, 1, 0, plate(c, 240, 44));
    out += g(0, -10, 1.35, -6, toast()(c));
    out += g(0, -30, 1, -6, `<path d="${avo}" fill="${c(F.avo)}" ${line}/>`);
    if (!c.sh) {
      for (let i = 0; i < 14; i += 1) {
        const x = between(r, -90, 90);
        const y = between(r, -100, 50);
        out += g(x, y, 1, between(r, 0, 180), `<rect x="-6" y="-2.5" width="12" height="5" rx="2" fill="${i % 3 === 0 ? F.avoDeep : F.tomato}"/>`);
      }
      for (let i = 0; i < 9; i += 1) out += `<ellipse cx="${f(between(r, -80, 80))}" cy="${f(between(r, -90, 40))}" rx="5" ry="3" fill="${P.cream}" stroke="${INK}" stroke-width="2"/>`;
    }
    return out;
  };
}

function shakshuka(seed) {
  const r = rng(seed);
  const eggs = [friedEgg(r, 52), friedEgg(r, 48), friedEgg(r, 50)];
  return (c) => {
    let out = `<rect x="150" y="-26" width="200" height="52" rx="26" fill="${c(F.pan)}" ${line}/>`;
    out += `<circle r="215" fill="${c(F.pan)}" ${line}/>`;
    out += `<circle r="180" fill="${c(F.tomato)}" ${line}/>`;
    out += g(-70, -60, 1, 0, eggs[0](c)) + g(80, -30, 1, 0, eggs[1](c)) + g(-10, 90, 1, 0, eggs[2](c));
    if (!c.sh) {
      for (let i = 0; i < 12; i += 1) {
        const a = between(r, 0, Math.PI * 2);
        const d = between(r, 60, 160);
        out += g(Math.cos(a) * d, Math.sin(a) * d, 1, between(r, 0, 180), `<path d="M-10 0q10-12 20 0q-10 12-20 0Z" fill="${F.leaf}" ${thin}/>`);
      }
      for (let i = 0; i < 6; i += 1)
        out += g(between(r, -130, 130), between(r, -120, 130), 1, between(r, 0, 90), `<rect x="-10" y="-10" width="20" height="20" rx="4" fill="${P.white}" ${thin}/>`);
    }
    return out;
  };
}

function burrito() {
  return (c) => {
    let out = g(0, 130, 1, 0, plate(c, 260, 44, P.white));
    let body = `<path d="M-230 -70h360v140h-360q-40 0-40-70t40-70Z" fill="${c(F.tortilla)}" ${line}/>`;
    body += `<path d="M-230 -70h170v140h-170q-40 0-40-70t40-70Z" fill="${c(F.foil)}" ${line}/>`;
    body += detail(c, `<path d="M-200 -40l20 20l-14 18l22 24M-130 -50l12 30l-16 20l18 30" fill="none" stroke="${INK}" stroke-width="3" opacity=".5"/>`);
    body += `<ellipse cx="130" cy="0" rx="58" ry="70" fill="${c(F.tortilla)}" ${line}/>`;
    body += `<ellipse cx="130" cy="0" rx="42" ry="54" fill="${c(F.butter)}" ${thin}/>`;
    body += detail(
      c,
      [[118, -20, F.bean], [142, 10, F.bean], [126, 26, F.tomato], [146, -26, F.tomato], [112, 4, F.leaf], [136, -6, F.bean]]
        .map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="9" fill="${col}" stroke="${INK}" stroke-width="2.5"/>`)
        .join(''),
    );
    out += g(10, -10, 1, -12, body);
    return out;
  };
}

function smoothieBowl(seed) {
  const r = rng(seed);
  return (c) => {
    let out = `<path d="M-220 -20h440q-10 190-220 190t-220-190Z" fill="${c(P.lilac)}" ${line}/>`;
    out += detail(c, `<path d="M-150 60q150 60 300 0" fill="none" stroke="${P.white}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`);
    out += `<ellipse cy="-20" rx="220" ry="60" fill="${c(P.pink)}" ${line}/>`;
    if (!c.sh) {
      // Granola stripe.
      for (let i = 0; i < 16; i += 1) out += `<circle cx="${f(-150 + i * 12 + between(r, -3, 3))}" cy="${f(-6 + between(r, -10, 10))}" r="7" fill="${F.biscuit}" stroke="${INK}" stroke-width="2.5"/>`;
      // Banana coins.
      for (const [x, y] of [[40, -40], [80, -22], [120, -42]])
        out += `<ellipse cx="${x}" cy="${y}" rx="24" ry="13" fill="${F.butter}" ${thin}/><ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="none" stroke="${F.pancakeEdge}" stroke-width="3"/>`;
      // Kiwi.
      for (const [x, y] of [[-90, -46], [-40, -54]])
        out += `<ellipse cx="${x}" cy="${y}" rx="26" ry="14" fill="${F.leaf}" ${thin}/><ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${P.cream}"/>`;
      out += berryDot(c, 160, -14, 12) + berryDot(c, -170, -20, 12, F.berry) + berryDot(c, 10, -56, 11);
    }
    return out;
  };
}

function cakeSlice(seed) {
  const r = rng(seed);
  const xAt = (y) => (120 - y) / 0.55 - 200;
  const stripe = (y1, y2, col) =>
    `<path d="M${f(xAt(y1))} ${y1}L200 ${y1}L200 ${y2}L${f(xAt(y2))} ${y2}Z" fill="${col}"/>`;
  return (c) => {
    let out = g(0, 130, 1, 0, plate(c, 250, 40));
    const tri = 'M-200 120L200 120L200 -100Z';
    out += `<path d="${tri}" fill="${c(P.cream)}" ${line}/>`;
    if (!c.sh) {
      out += `<clipPath id="slice"><path d="${tri}"/></clipPath><g clip-path="url(#slice)">`;
      out += stripe(78, 96, P.pink) + stripe(24, 42, P.pink) + stripe(-30, -12, P.pink);
      out += `</g><path d="${tri}" fill="none" ${line}/>`;
    }
    // Frosting along the top edge and a cherry.
    out += `<path d="M-206 112L206 -112" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>`;
    out += `<path d="M-206 112L206 -112" stroke="${c(P.pink)}" stroke-width="27" stroke-linecap="round"/>`;
    if (!c.sh) {
      for (let i = 0; i < 18; i += 1) {
        const t = between(r, 0.05, 0.95);
        const x = -206 + 412 * t;
        const y = 112 - 224 * t + between(r, -6, 6);
        out += g(x, y, 1, between(r, 0, 180), `<rect x="-7" y="-2.5" width="14" height="5" rx="2.5" fill="${pick(r, [P.yellow, P.mint, P.sky, P.coral, P.white])}"/>`);
      }
    }
    out += `<path d="M190 -150q10-40 40-50" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    out += berryDot(c, 186, -130, 26, F.berry);
    return out;
  };
}

function donut(seed, icing) {
  const r = rng(seed);
  const shape = blob(r, 90, 11, 0.12);
  return (c) => {
    let out = `<circle r="108" fill="${c(F.bread)}" ${line}/>`;
    out += `<path d="${shape}" fill="${c(icing)}" ${line}/>`;
    out += `<circle r="30" fill="${c(F.bread)}" ${line}/>`;
    if (!c.sh) {
      for (let i = 0; i < 14; i += 1) {
        const a = between(r, 0, Math.PI * 2);
        const d = between(r, 44, 76);
        const col = pick(r, SPRINKLES.filter((x) => x !== icing));
        out += g(Math.cos(a) * d, Math.sin(a) * d, 1, between(r, 0, 180), `<rect x="-8" y="-3" width="16" height="6" rx="3" fill="${col}"/>`);
      }
    }
    return out;
  };
}

function brownie(seed) {
  const r = rng(seed);
  const block = (c) => {
    let out = `<path d="M-130 -20l40-40h220l-40 40Z" fill="${c(F.chocTop)}" ${line}/>`;
    out += `<path d="M-130 -20h220v90h-220Z" fill="${c(F.choc)}" ${line}/>`;
    out += `<path d="M90 -20l40-40v90l-40 40Z" fill="${c(F.choc)}" ${line}/>`;
    out += detail(c, `<path d="M-90 -36l30 6l20-10M10 -42l26 10l30-6" fill="none" stroke="${F.bread}" stroke-width="4" stroke-linecap="round"/>`);
    return out;
  };
  return (c) => {
    let out = g(0, 150, 1, 0, plate(c, 230, 40));
    out += g(-10, 80, 1, 0, block(c)) + g(14, -20, 1, -4, block(c));
    if (!c.sh) {
      for (let i = 0; i < 6; i += 1)
        out += g(between(r, -80, 90), between(r, -64, -48), 1, between(r, -40, 40), `<ellipse rx="13" ry="8" fill="${F.biscuit}" ${thin}/>`);
    }
    return out;
  };
}

function glass(bottom, top, seed, tilt = 0) {
  const r = rng(seed);
  return (c) => {
    const outline = 'M-95 -190h190l-18 360q-2 24-26 24h-102q-24 0-26-24Z';
    let out = `<rect x="18" y="-300" width="22" height="200" rx="8" fill="${c(P.white)}" ${line} transform="rotate(14 30 -200)"/>`;
    out += detail(c, `<path d="M8 -290l20 4M2 -260l20 4M-4 -230l20 4" stroke="${P.coral}" stroke-width="9" transform="rotate(14 30 -200)"/>`);
    out += `<path d="${outline}" fill="${c(P.white)}" ${line}/>`;
    if (!c.sh) {
      out += `<clipPath id="gl${seed}"><path d="${outline}"/></clipPath><g clip-path="url(#gl${seed})">`;
      out += `<rect x="-120" y="-150" width="240" height="360" fill="${top}"/>`;
      out += `<path d="M-120 40q30-24 60 0t60 0t60 0t60 0V220h-240Z" fill="${bottom}"/>`;
      for (let i = 0; i < 4; i += 1)
        out += g(between(r, -50, 50), -110 + i * 46, 1, between(r, -20, 20), `<rect x="-26" y="-22" width="52" height="44" rx="10" fill="${P.white}" fill-opacity=".75" stroke="${INK}" stroke-width="3.5"/>`);
      out += `</g><path d="${outline}" fill="none" ${line}/>`;
      out += `<path d="M-66 -150l-10 200" stroke="${P.white}" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
    }
    return g(0, 0, 1, tilt, out);
  };
}

function milkshake() {
  return (c) => {
    let out = `<rect x="20" y="-330" width="22" height="200" rx="8" fill="${c(P.white)}" ${line} transform="rotate(12 30 -230)"/>`;
    out += detail(c, `<path d="M10 -320l20 4M4 -290l20 4M-2 -260l20 4" stroke="${P.coral}" stroke-width="9" transform="rotate(12 30 -230)"/>`);
    out += `<path d="M-110 -150h220l-40 250q-4 24-28 24h-84q-24 0-28-24Z" fill="${c(F.tortilla)}" ${line}/>`;
    out += detail(c, `<path d="M-80 -110l24 160" stroke="${P.white}" stroke-width="9" stroke-linecap="round" opacity=".8"/>`);
    out += `<rect x="-60" y="124" width="120" height="30" rx="10" fill="${c(P.lilac)}" ${line}/>`;
    out += `<path d="M-120 -150q-20-40 20-56q0-46 50-44q20-40 70-20q44-6 46 40q44 14 30 60q0 20-26 20h-170q-20 0-20 0Z" fill="${c(P.white)}" ${line}/>`;
    out += `<circle cx="-50" cy="-210" r="40" fill="${c(F.biscuit)}" ${line}/>`;
    out += detail(c, `<circle cx="-62" cy="-220" r="5" fill="${F.choc}"/><circle cx="-38" cy="-200" r="5" fill="${F.choc}"/><circle cx="-56" cy="-194" r="4" fill="${F.choc}"/>`);
    out += `<path d="M30 -260q6-30 30-40" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    out += berryDot(c, 28, -240, 24, F.berry);
    return out;
  };
}

function latteSide() {
  return (c) => {
    let out = g(0, 120, 1, 0, plate(c, 240, 60));
    out += `<path d="M140 -10q70-10 70 40t-80 50" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>`;
    out += `<path d="M140 -10q70-10 70 40t-80 50" fill="none" stroke="${c(P.coral)}" stroke-width="26" stroke-linecap="round"/>`;
    out += `<path d="M-160 -40h320q0 170-160 170t-160-170Z" fill="${c(P.coral)}" ${line}/>`;
    out += `<ellipse cy="-40" rx="160" ry="44" fill="${c(F.coffee)}" ${line}/>`;
    out += detail(c, `<path d="M0 -20q-50-26-36-46q14-14 36 6q22-20 36-6q14 20-36 46Z" fill="${P.cream}"/>`);
    out += detail(c, `<path d="M-110 20q20 50 70 64" fill="none" stroke="${P.white}" stroke-width="9" stroke-linecap="round" opacity=".7"/>`);
    return out;
  };
}

function juice() {
  return (c) => {
    let out = `<path d="M70 -200l60-60" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    out += `<path d="M60 -300q80-30 140 40q-70-20-140-40Z" fill="${c(P.coral)}" ${line}/>`;
    out += detail(c, `<path d="M90 -296q20 10 40 34M130 -286q10 14 20 40" stroke="${P.yellow}" stroke-width="10" fill="none"/>`);
    const outline = 'M-110 -180h220v320q0 30-30 30h-160q-30 0-30-30Z';
    out += `<path d="${outline}" fill="${c(P.white)}" ${line}/>`;
    out += `<path d="M-110 -130h220v270q0 30-30 30h-160q-30 0-30-30Z" fill="${c(F.orange)}" ${line}/>`;
    out += detail(c, `<path d="M-74 -100v200" stroke="${P.white}" stroke-width="10" stroke-linecap="round" opacity=".7"/>`);
    // Orange slice on the rim.
    out += g(-100, -180, 1, -20, `<path d="M-70 0a70 70 0 0 1 140 0Z" fill="${c(F.orange)}" ${line}/>${detail(c, `<path d="M-52 -4a52 52 0 0 1 104 0Z" fill="${F.butter}"/><path d="M0 -4v-48M0 -4l-36-36M0 -4l36-36" stroke="${F.orange}" stroke-width="5"/>`)}`);
    return out;
  };
}

/* Bigger scenes ------------------------------------------------------- */

function eggSun(seed) {
  const r = rng(seed);
  const egg = friedEgg(r, 150);
  return (c) => {
    let out = '';
    if (!c.sh) {
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        out += `<path d="M${f(Math.cos(a) * 190)} ${f(Math.sin(a) * 190)}L${f(Math.cos(a) * 250)} ${f(Math.sin(a) * 250)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`;
        out += `<path d="M${f(Math.cos(a) * 190)} ${f(Math.sin(a) * 190)}L${f(Math.cos(a) * 250)} ${f(Math.sin(a) * 250)}" stroke="${P.coral}" stroke-width="10" stroke-linecap="round"/>`;
      }
    }
    return out + egg(c);
  };
}

function shopfront(r) {
  let out = backdrop(r, 1200, 800, P.mint, { x: 600, y: 440, rx: 470, ry: 380 }, 16);
  out += `<rect y="690" width="1200" height="110" fill="${P.cream}" ${line}/>`;
  out += `<path d="M0 730h1200" stroke="${INK}" stroke-width="4" stroke-dasharray="40 30"/>`;
  const building = (c) => {
    let b = `<rect x="-400" y="-280" width="800" height="560" rx="18" fill="${c(P.cream)}" ${line}/>`;
    // Sign with a sun logo and squiggle lettering.
    b += `<rect x="-200" y="-250" width="400" height="90" rx="45" fill="${c(P.yellow)}" ${line}/>`;
    b += detail(c, `<circle cx="-130" cy="-205" r="26" fill="${P.coral}" ${thin}/><path d="M-80 -205q20-20 40 0t40 0t40 0t40 0t40 0" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`);
    // Window with a cake stand inside.
    b += `<rect x="-360" y="-60" width="420" height="300" rx="14" fill="${c('#CFEFFF')}" ${line}/>`;
    b += detail(
      c,
      `<path d="M-340 -20l60 -30M-330 30l110 -60" stroke="${P.white}" stroke-width="10" stroke-linecap="round"/>` +
        `<path d="M-210 200h120M-150 200v-50" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
        `<path d="M-200 150h100v-50q0-40-50-40t-50 40Z" fill="${P.pink}" ${thin}/><circle cx="-150" cy="52" r="12" fill="${F.berry}" ${thin}/>` +
        `<path d="M-60 210h90v-60h-90Z" fill="${P.coralSoft}" ${thin}/><circle cx="-15" cy="140" r="16" fill="${F.yolk}" ${thin}/>`,
    );
    // Door.
    b += `<rect x="130" y="-20" width="190" height="300" rx="14" fill="${c(P.yellow)}" ${line}/>`;
    b += detail(c, `<circle cx="225" cy="70" r="46" fill="#CFEFFF" ${thin}/><circle cx="290" cy="150" r="10" fill="${INK}"/>`);
    // Striped scalloped awning.
    let stripes = '';
    for (let i = 0; i < 10; i += 1) {
      const x = -420 + i * 84;
      stripes += `<path d="M${x} -140h84v70q-42 30-84 0Z" fill="${c(i % 2 === 0 ? P.coral : P.white)}" ${line}/>`;
    }
    b += stripes;
    return b;
  };
  out += sticker(building, 600, 410, 1, 0, 16);
  const plant = (c) =>
    `<path d="M-70 0h140l-20 110h-100Z" fill="${c(P.coral)}" ${line}/>` +
    `<path d="M0 0q-90-20-70-110q50 10 70 70q10-90 70-110q30 80-70 150Z" fill="${c(F.leaf)}" ${line}/>`;
  out += sticker(plant, 140, 590, 1, 0, 10) + sticker(plant, 1080, 600, 0.85, 0, 10);
  const bench = (c) =>
    `<rect x="-120" y="-20" width="240" height="30" rx="10" fill="${c(F.wood)}" ${line}/>` +
    `<rect x="-120" y="-70" width="240" height="26" rx="10" fill="${c(F.wood)}" ${line}/>` +
    `<path d="M-90 10v50M90 10v50" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  out += sticker(bench, 330, 680, 0.8, 0, 8);
  return out;
}

/** A dining chair seen from the front; the table hides the seat. */
const chairBack = (colour) => (c) =>
  `<path d="M-84 160v-240M84 160v-240" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>` +
  `<path d="M-84 160v-240M84 160v-240" stroke="${c(F.wood)}" stroke-width="16" stroke-linecap="round"/>` +
  `<rect x="-104" y="-110" width="208" height="84" rx="34" fill="${c(colour)}" ${line}/>` +
  `<rect x="-84" y="16" width="168" height="38" rx="16" fill="${c(colour)}" ${line}/>` +
  detail(c, `<path d="M-68 -82h70" stroke="${P.white}" stroke-width="9" stroke-linecap="round" opacity=".7"/>`);

/** An empty high chair with a padded back and a tray. */
const highChair = (c) => {
  const legs = 'M-66 70L-104 340M66 70L104 340M-90 240h180';
  return (
    `<path d="${legs}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/>` +
    `<path d="${legs}" fill="none" stroke="${c(F.wood)}" stroke-width="14" stroke-linecap="round"/>` +
    `<rect x="-84" y="-150" width="168" height="230" rx="44" fill="${c(P.yellow)}" ${line}/>` +
    detail(c, `<rect x="-54" y="-120" width="108" height="130" rx="28" fill="${P.cream}" ${thin}/>`) +
    `<rect x="-128" y="30" width="256" height="44" rx="20" fill="${c(P.white)}" ${line}/>`
  );
};

/** A pendant lamp on a cord from the top edge. */
const lamp = (drop, colour) => (c) =>
  detail(c, `<path d="M0 ${-drop}V0" stroke="${INK}" stroke-width="8"/>`) +
  `<circle cy="62" r="20" fill="${c(F.butter)}" ${line}/>` +
  `<path d="M-78 60q0-70 78-70t78 70Z" fill="${c(colour)}" ${line}/>` +
  detail(c, `<path d="M-48 36q8-24 34-30" fill="none" stroke="${P.white}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`);

/** A tub of crayons for the kids. */
const crayons = (c) => {
  const stick = (x, rot, colour) =>
    g(x, 0, 1, rot, `<path d="M-11 0v-84l11-22l11 22V0Z" fill="${c(colour)}" ${thin}/>${detail(c, `<path d="M-11 -66h22" ${thin}/>`)}`);
  return (
    stick(-22, -14, P.coral) + stick(22, 14, P.sky) + stick(0, 0, F.leaf) +
    `<path d="M-46 -34h92l-8 84h-76Z" fill="${c(P.lilac)}" ${line}/>` +
    detail(c, `<path d="M-32 -4h64" stroke="${P.white}" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 15"/>`)
  );
};

function familyTable(r) {
  let out = backdrop(r, 1200, 800, P.lilac, { x: 600, y: 440, rx: 580, ry: 350 }, 18);
  out += sticker(lamp(140, P.coral), 235, 74, 0.9, 0, 9) + sticker(lamp(140, P.yellow), 430, 116, 0.9, 0, 9);
  out += sticker(lamp(140, P.mint), 625, 74, 0.9, 0, 9);
  out += sticker(chairBack(P.coral), 215, 410, 1, 0, 12) + sticker(chairBack(P.mint), 645, 410, 1, 0, 12);
  // Table: legs, then the cloth-covered top.
  const legs = 'M-300 30L-324 200M300 30L324 200';
  out += sticker(
    (c) =>
      `<path d="${legs}" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/>` +
      `<path d="${legs}" fill="none" stroke="${c(F.wood)}" stroke-width="20" stroke-linecap="round"/>` +
      `<rect x="-375" y="-46" width="750" height="92" rx="30" fill="${c(P.cream)}" ${line}/>` +
      detail(c, `<path d="M-336 14h672" stroke="${P.pink}" stroke-width="10" stroke-dasharray="30 24" stroke-linecap="round"/>`),
    430,
    566,
    1,
    0,
    12,
  );
  out += g(430, 494, 0.72, 0, pancakeStack(4)(normal));
  out += g(215, 454, 0.36, -5, glass(F.orange, P.yellow, 72)(normal));
  out += g(645, 454, 0.36, 5, glass(P.pink, '#A8C66C', 71)(normal));
  out += g(116, 482, 0.8, 0, crayons(normal));
  out += g(744, 494, 0.24, 0, latteSide()(normal));
  // High chair, pulled up to the end, with a bowl of berries on the tray.
  out += sticker(highChair, 990, 400, 1, 0, 12);
  out += g(
    990,
    420,
    1,
    0,
    berryDot(normal, -30, -34, 15, F.berry) + berryDot(normal, 0, -42, 15) + berryDot(normal, 30, -34, 15, F.berry) +
      `<path d="M-62 -30h124q-4 50-40 50h-44q-36 0-40-50Z" fill="${P.sky}" ${line}/>`,
  );
  return out;
}

/* Top-down bits for the Instagram squares ----------------------------- */

const latteTop = (c) =>
  `<circle r="160" fill="${c(P.white)}" ${line}/><path d="M150 -20h70q30 0 30 20t-30 20h-70Z" fill="${c(P.coral)}" ${line}/>` +
  `<circle r="120" fill="${c(P.coral)}" ${line}/><circle r="96" fill="${c(F.coffee)}" ${line}/>` +
  detail(c, `<path d="M0 46q-80-50-56-86q24-24 56 10q32-34 56-10q24 36-56 86Z" fill="${P.cream}"/>`);

function pancakeTop(seed) {
  const r = rng(seed);
  const syrup = blob(r, 110, 10, 0.25);
  return (c) => {
    let out = `<circle r="250" fill="${c(P.white)}" ${line}/>`;
    out += `<circle r="200" fill="${c(F.pancakeEdge)}" ${line}/><circle r="185" fill="${c(F.pancake)}" ${line}/>`;
    out += `<path d="${syrup}" fill="${c(F.syrup)}" ${line}/>`;
    out += `<rect x="-36" y="-36" width="72" height="72" rx="12" fill="${c(F.butter)}" ${line} transform="rotate(14)"/>`;
    if (!c.sh) {
      for (let i = 0; i < 9; i += 1) {
        const a = between(r, 0, Math.PI * 2);
        const d = between(r, 120, 165);
        out += berryDot(c, Math.cos(a) * d, Math.sin(a) * d, 15, i % 3 === 0 ? F.berry : F.blueberry);
      }
    }
    return out;
  };
}

function bowlTop(seed) {
  const r = rng(seed);
  return (c) => {
    let out = `<circle r="190" fill="${c(P.lilac)}" ${line}/><circle r="150" fill="${c(P.pink)}" ${line}/>`;
    if (!c.sh) {
      for (let i = 0; i < 5; i += 1)
        out += `<circle cx="${f(-60 + i * 30)}" cy="${f(-90 + i * 8)}" r="22" fill="${F.butter}" ${thin}/>`;
      out += `<circle cx="60" cy="40" r="34" fill="${F.leaf}" ${thin}/><circle cx="60" cy="40" r="14" fill="${P.cream}"/>`;
      for (let i = 0; i < 14; i += 1) out += `<circle cx="${f(between(r, -110, 0))}" cy="${f(between(r, 10, 100))}" r="8" fill="${F.biscuit}" stroke="${INK}" stroke-width="2.5"/>`;
      out += berryDot(c, 100, -40, 16) + berryDot(c, 20, 90, 16, F.berry);
    }
    return out;
  };
}

/* Files --------------------------------------------------------------- */

function foodCard(name, seed, colour, draw, s = 1, rot = 0, cy = 330) {
  const r = rng(seed);
  const inner = backdrop(r, 800, 600, colour, { x: 400, y: cy, rx: 330, ry: 270 }) + sticker(draw, 400, cy, s, rot);
  return [name, doc(800, 600, inner)];
}

function square(name, seed, colour, body) {
  const r = rng(seed);
  return [name, doc(800, 800, backdrop(r, 800, 800, colour, { x: 400, y: 400, rx: 330, ry: 330 }, 22) + body)];
}

const files = [
  (() => {
    const r = rng(1);
    let inner = backdrop(r, 1000, 1000, P.yellow, { x: 520, y: 560, rx: 460, ry: 440 }, 24);
    inner += sticker(eggSun(11), 730, 260, 0.9, 8, 14);
    inner += sticker(pancakeStack(5), 440, 660, 1.6, -3, 16);
    inner += sticker((c) => `<path d="${star(46, 20)}" fill="${c(P.coral)}" ${line}/>`, 140, 220, 1, 10, 8);
    inner += sticker((c) => `<path d="${star(34, 15)}" fill="${c(P.mint)}" ${line}/>`, 880, 640, 1, -14, 8);
    inner += sticker((c) => `<path d="${star(28, 12)}" fill="${c(P.lilac)}" ${line}/>`, 200, 470, 1, 0, 6);
    return ['hero', doc(1000, 1000, inner)];
  })(),
  ['shopfront', doc(1200, 800, shopfront(rng(2)))],
  ['family-table', doc(1200, 800, familyTable(rng(3)))],
  foodCard('pancakes', 10, P.sky, pancakeStack(4), 1.2, -3, 360),
  foodCard('waffles', 11, P.coralSoft, waffle(), 1, 0, 310),
  foodCard('egg-plate', 12, P.yellow, eggPlate(12), 1, 0, 300),
  foodCard('avo-toast', 13, P.lilac, avoToast(13), 1, 0, 300),
  foodCard('shakshuka', 14, P.mint, shakshuka(14), 1, -10, 300),
  foodCard('burrito', 15, P.yellow, burrito(), 1, 0, 300),
  foodCard('smoothie-bowl', 16, P.mint, smoothieBowl(16), 1, 0, 320),
  foodCard('cake-slice', 17, P.sky, cakeSlice(17), 1.15, 0, 330),
  (() => {
    const r = rng(18);
    let inner = backdrop(r, 800, 600, P.mint, { x: 400, y: 300, rx: 360, ry: 260 });
    inner += sticker(donut(181, P.pink), 230, 330, 1, 0, 10);
    inner += sticker(donut(182, P.yellow), 560, 360, 1, 0, 10);
    inner += sticker(donut(183, F.choc), 400, 200, 0.9, 0, 10);
    return ['donuts', doc(800, 600, inner)];
  })(),
  foodCard('brownie', 19, P.yellow, brownie(19), 1.2, 0, 300),
  foodCard('iced-matcha', 20, P.yellow, glass(P.pink, F.matcha, 20), 1, 0, 340),
  foodCard('milkshake', 21, P.coralSoft, milkshake(), 1, 0, 360),
  foodCard('latte', 22, P.mint, latteSide(), 1, 0, 330),
  foodCard('juice', 23, P.lilac, juice(), 1, 0, 340),
  square('gram-1', 30, P.yellow, sticker(latteTop, 300, 330, 1, 0, 12) + sticker(donut(301, P.pink), 560, 520, 1.1, 0, 12)),
  square(
    'gram-2',
    31,
    P.mint,
    sticker(glass(P.pink, P.white, 311), 300, 470, 0.95, -12, 12) +
      sticker(glass(F.matcha, P.white, 312), 500, 470, 0.95, 12, 12) +
      sticker((c) => `<path d="${star(30, 13)}" fill="${c(P.yellow)}" ${line}/>`, 400, 150, 1, 0, 6),
  ),
  square('gram-3', 32, P.sky, sticker(pancakeTop(32), 400, 400, 1.15, 0, 14)),
  square('gram-4', 33, P.lilac, sticker(bowlTop(33), 300, 340, 1, 0, 12) + sticker(friedEgg(rng(331), 110), 560, 560, 1, 0, 12)),
];

for (const [name, svg] of files) {
  writeFileSync(join(OUT, `${name}.svg`), svg);
  const kb = Buffer.byteLength(svg) / 1024;
  console.log(`${name}.svg  ${kb.toFixed(1)} KB${kb > 25 ? '  (over 25 KB!)' : ''}`);
}
