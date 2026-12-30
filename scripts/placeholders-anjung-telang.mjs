/**
 * Draws every placeholder picture for the Anjung Telang template.
 *
 *   node scripts/placeholders-anjung-telang.mjs
 *
 * House rule for this template's art: objects, food, buildings and plants only.
 * No people, no animals, no faces, not even on a tin or a sign.
 *
 * The output is deterministic, so re-running gives identical files. Each
 * picture is a stand-in for one real photo: same name, same shape.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public/images/anjung-telang');
mkdirSync(outDir, { recursive: true });

const C = {
  malam: '#10153A',
  telang: '#232A6B',
  telangMid: '#3A45A8',
  telangSoft: '#7E8ADB',
  telangPale: '#C9D0F2',
  ungu: '#7B2D7E',
  unguSoft: '#C79BD0',
  santan: '#F3F5F1',
  cream: '#FBF7EA',
  pandan: '#2F6B4A',
  pandanMid: '#5B9A5C',
  pandanSoft: '#A9CF9A',
  gula: '#6E3714',
  gulaMid: '#A65F27',
  gulaSoft: '#D79A57',
  timber: '#7A4A2B',
  timberDark: '#4C2C1B',
  timberPale: '#B58457',
  kunyit: '#E6B23C',
  sambal: '#A62B1F',
  limau: '#B9CF4B',
};

/* ---------------------------------------------------------------- helpers */

let seed = 1;
const reseed = (n) => {
  seed = n;
};
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + ((seed - 1) / 2147483646) * (b - a);
};
const n = (v) => Math.round(v * 10) / 10;
const pt = (x, y) => `${n(x)} ${n(y)}`;
const times = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const g = (inner, attrs = '') => `<g ${attrs}>${inner}</g>`;
const rect = (x, y, w, h, fill, more = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${more}/>`;
const circle = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${more}/>`;
const ellipse = (x, y, rx, ry, fill, more = '') =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${more}/>`;
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, stroke, w, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

let ids = 0;
const uid = (name) => `${name}${(ids += 1)}`;

/** A soft closed blob around a centre. */
function blob(cx, cy, rx, ry, wobble = 0.08, points = 12, turn = 0) {
  const p = Array.from({ length: points }, (_, i) => {
    const a = (i / points) * Math.PI * 2 + turn;
    const k = 1 + rnd(-wobble, wobble);
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  let d = '';
  for (let i = 0; i < points; i += 1) {
    const [p0, p1, p2, p3] = [p[(i + points - 1) % points], p[i], p[(i + 1) % points], p[(i + 2) % points]];
    if (i === 0) d += `M${pt(...p1)}`;
    d += `C${pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)} ${pt(
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
    )} ${pt(...p2)}`;
  }
  return `${d}Z`;
}

/** A pointed leaf or petal from (cx, cy), pushed through an affine `m`. */
function petal(cx, cy, len, wid, deg, m = (x, y) => [x, y]) {
  const a = (deg * Math.PI) / 180;
  const at = (x, y) => pt(...m(cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)));
  return `M${at(0, 0)}C${at(len * 0.25, -wid)} ${at(len * 0.7, -wid * 0.8)} ${at(len, 0)}C${at(len * 0.7, wid * 0.8)} ${at(
    len * 0.25,
    wid,
  )} ${at(0, 0)}Z`;
}

/** One kerawang cell: a carved flower with leaves in the corners. */
function carving(cx, cy, s, m) {
  let d = '';
  for (let i = 0; i < 4; i += 1) d += petal(cx + Math.cos((i * Math.PI) / 2) * s * 0.07, cy + Math.sin((i * Math.PI) / 2) * s * 0.07, s * 0.33, s * 0.12, i * 90, m);
  for (let i = 0; i < 4; i += 1) d += petal(cx + Math.cos(((i + 0.5) * Math.PI) / 2) * s * 0.13, cy + Math.sin(((i + 0.5) * Math.PI) / 2) * s * 0.13, s * 0.46, s * 0.075, i * 90 + 45, m);
  return d;
}

/** Shade over the whole picture, with light falling through a carved panel. */
function light(w, h, { x = 0.1, y = 0.05, cells = [3, 3], size = 230, skew = 0.35, squash = 0.9, shade = 0.3, colour = C.malam } = {}) {
  const m = (px, py) => [px + (py - y * h) * skew, y * h + (py - y * h) * squash];
  let d = `M0 0H${w}V${h}H0Z`;
  for (let i = 0; i < cells[0]; i += 1)
    for (let j = 0; j < cells[1]; j += 1) d += carving(x * w + (i + 0.5) * size, y * h + (j + 0.5) * size, size, m);
  return path(d, colour, `fill-rule="evenodd" opacity="${shade}"`);
}

/* ---------------------------------------------------------------- grounds */

function timber(w, h, base, dark, { boards = 6, vertical = false, grain = 5 } = {}) {
  const size = (vertical ? w : h) / boards;
  const len = vertical ? h : w;
  let s = rect(0, 0, w, h, base);
  for (let i = 0; i < boards; i += 1) {
    const at = i * size;
    const tone = rnd(0, 0.16);
    s += vertical ? rect(at, 0, size, h, dark, `opacity="${n(tone * 10) / 10}"`) : rect(0, at, w, size, dark, `opacity="${n(tone * 10) / 10}"`);
    for (let k = 0; k < grain; k += 1) {
      const y = at + size * rnd(0.12, 0.9);
      const a = rnd(0, len * 0.6);
      const b = a + rnd(len * 0.2, len * 0.6);
      const bend = rnd(-7, 7);
      s += line(
        vertical ? `M${pt(y, a)}Q${pt(y + bend, (a + b) / 2)} ${pt(y, b)}` : `M${pt(a, y)}Q${pt((a + b) / 2, y + bend)} ${pt(b, y)}`,
        dark,
        2,
        'opacity="0.35"',
      );
    }
    s += vertical ? rect(at, 0, 4, h, dark, 'opacity="0.75"') : rect(0, at, w, 4, dark, 'opacity="0.75"');
  }
  return s;
}

/** Printed batik: rows of flowers and leaves on a plain ground. */
function batik(w, h, ground, a, b, size = 170) {
  let one = '';
  let two = '';
  for (let j = -1; j * size * 0.86 < h + size; j += 1)
    for (let i = -1; i * size < w + size; i += 1) {
      const x = i * size + (j % 2 ? size / 2 : 0);
      const y = j * size * 0.86;
      for (let k = 0; k < 5; k += 1) one += petal(x, y, size * 0.2, size * 0.08, k * 72 - 90);
      two += petal(x + size * 0.24, y + size * 0.1, size * 0.24, size * 0.055, 28) + petal(x - size * 0.24, y + size * 0.1, size * 0.24, size * 0.055, 152);
      two += petal(x, y + size * 0.26, size * 0.18, size * 0.045, 90);
    }
  return rect(0, 0, w, h, ground) + path(one, a) + path(two, b);
}

/** Old cement floor tiles. */
function tiles(w, h, a, b, c, size = 200) {
  let s = rect(0, 0, w, h, a);
  let quarter = '';
  let flower = '';
  let lines = '';
  for (let y = 0; y < h; y += size)
    for (let x = 0; x < w; x += size) {
      quarter += `M${x} ${y}h${size * 0.42}a${size * 0.42} ${size * 0.42} 0 0 1 ${-size * 0.42} ${size * 0.42}Z`;
      quarter += `M${x + size} ${y + size}h${-size * 0.42}a${size * 0.42} ${size * 0.42} 0 0 1 ${size * 0.42} ${-size * 0.42}Z`;
      quarter += `M${x + size} ${y}v${size * 0.42}a${size * 0.42} ${size * 0.42} 0 0 1 ${-size * 0.42} ${-size * 0.42}Z`;
      quarter += `M${x} ${y + size}v${-size * 0.42}a${size * 0.42} ${size * 0.42} 0 0 1 ${size * 0.42} ${size * 0.42}Z`;
      for (let k = 0; k < 4; k += 1) flower += petal(x + size / 2, y + size / 2, size * 0.32, size * 0.1, k * 90);
      lines += `M${x} ${y}h${size}M${x} ${y}v${size}`;
    }
  s += path(quarter, b) + path(flower, c) + line(lines, C.malam, 3, 'opacity="0.25"');
  return s;
}

/* ------------------------------------------------------------- tableware */

const shadowOf = (x, y, r, k = 0.3) => ellipse(x + r * 0.09, y + r * 0.12, r * 1.02, r * 1.02, C.malam, `opacity="${k}"`);

function enamelPlate(x, y, r, rim = C.telang, face = C.santan) {
  return (
    shadowOf(x, y, r) +
    circle(x, y, r, rim) +
    circle(x, y, r * 0.965, face) +
    circle(x, y, r * 0.76, C.malam, 'opacity="0.07"') +
    circle(x, y + r * 0.012, r * 0.745, face) +
    line(`M${pt(x - r * 0.78, y - r * 0.38)}A${n(r * 0.87)} ${n(r * 0.87)} 0 0 1 ${pt(x - r * 0.2, y - r * 0.85)}`, '#FFFFFF', r * 0.035, 'opacity="0.9"')
  );
}

function bowl(x, y, r, outside, filling, more = '') {
  return (
    shadowOf(x, y, r) +
    circle(x, y, r, outside) +
    circle(x, y, r * 0.9, C.malam, 'opacity="0.35"') +
    circle(x, y, r * 0.86, filling) +
    more +
    line(`M${pt(x - r * 0.72, y - r * 0.62)}A${n(r * 0.95)} ${n(r * 0.95)} 0 0 1 ${pt(x - r * 0.05, y - r * 0.95)}`, '#FFFFFF', r * 0.04, 'opacity="0.55"')
  );
}

function bananaLeaf(x, y, w, h, deg = 0, tone = C.pandan, vein = C.pandanMid) {
  const d = `M${pt(-w / 2, 0)}C${pt(-w * 0.42, -h * 0.55)} ${pt(w * 0.25, -h * 0.62)} ${pt(w / 2, 0)}C${pt(w * 0.25, h * 0.62)} ${pt(-w * 0.42, h * 0.55)} ${pt(-w / 2, 0)}Z`;
  const id = uid('leaf');
  let veins = '';
  for (let i = -14; i < 15; i += 1) {
    const px = (i / 15) * w * 0.5;
    veins += `M${pt(px, 0)}Q${pt(px + h * 0.14, -h * 0.28)} ${pt(px + h * 0.34, -h * 0.6)}M${pt(px, 0)}Q${pt(px + h * 0.14, h * 0.28)} ${pt(px + h * 0.34, h * 0.6)}`;
  }
  return g(
    path(d, C.malam, `opacity="0.28" transform="translate(${n(h * 0.04)} ${n(h * 0.07)})"`) +
      `<clipPath id="${id}"><path d="${d}"/></clipPath>` +
      g(rect(-w / 2, -h, w, h * 2, tone) + rect(-w / 2, 0, w, h, C.malam, 'opacity="0.12"') + line(veins, vein, 3, 'opacity="0.55"') + line(`M${pt(-w / 2, 0)}H${n(w / 2)}`, C.pandanSoft, 8), `clip-path="url(#${id})"`),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );
}

const spoon = (x, y, len, deg, metal = '#C9CFD8') =>
  g(
    ellipse(6, 10, len * 0.15, len * 0.1, C.malam, 'opacity="0.25"') +
      ellipse(0, 0, len * 0.15, len * 0.1, metal) +
      ellipse(-len * 0.01, -len * 0.01, len * 0.11, len * 0.065, '#FFFFFF', 'opacity="0.45"') +
      path(`M${pt(len * 0.13, -len * 0.018)}L${pt(len, -len * 0.03)}Q${pt(len * 1.05, 0)} ${pt(len, len * 0.03)}L${pt(len * 0.13, len * 0.018)}Z`, metal),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );

/* ------------------------------------------------------------------- food */

function rice(x, y, rx, ry, base, grains, count = 260) {
  let a = '';
  let b = '';
  for (let i = 0; i < count; i += 1) {
    const t = rnd(0, Math.PI * 2);
    const r = Math.sqrt(rnd()) * 0.96;
    const gx = x + Math.cos(t) * rx * r;
    const gy = y + Math.sin(t) * ry * r;
    const q = rnd(0, Math.PI);
    const seg = `M${pt(gx, gy)}l${pt(Math.cos(q) * 13, Math.sin(q) * 13)}`;
    if (i % 3) a += seg;
    else b += seg;
  }
  return (
    path(blob(x + 8, y + 14, rx * 1.03, ry * 1.03, 0.05), C.malam, 'opacity="0.22"') +
    path(blob(x, y, rx, ry, 0.05), base) +
    line(a, grains[0], 6) +
    line(b, grains[1], 6)
  );
}

const cucumber = (x, y, r) =>
  circle(x + 3, y + 5, r, C.malam, 'opacity="0.2"') +
  circle(x, y, r, C.pandan) +
  circle(x, y, r * 0.88, '#DDEBC6') +
  times(8, (i) => ellipse(x + Math.cos((i * Math.PI) / 4) * r * 0.45, y + Math.sin((i * Math.PI) / 4) * r * 0.45, r * 0.09, r * 0.09, '#B7D08E'));

const eggHalf = (x, y, r, deg = 0) =>
  g(
    ellipse(4, 7, r, r * 0.8, C.malam, 'opacity="0.2"') + ellipse(0, 0, r, r * 0.8, '#FFFFFF') + ellipse(0, 0, r * 0.93, r * 0.73, '#FBF6EA') + circle(-r * 0.05, 0, r * 0.45, '#EFA92F') + circle(-r * 0.16, -r * 0.12, r * 0.12, '#FAD377'),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );

const sauce = (x, y, rx, ry, colour, shine = '#FFFFFF') =>
  path(blob(x, y, rx, ry, 0.12, 11), colour) + path(blob(x - rx * 0.25, y - ry * 0.3, rx * 0.35, ry * 0.18, 0.2, 7), shine, 'opacity="0.22"');

const shreds = (x, y, rx, ry, colours, count = 60, len = 46, w = 6) =>
  times(count, (i) => {
    const t = rnd(0, Math.PI * 2);
    const r = Math.sqrt(rnd());
    const sx = x + Math.cos(t) * rx * r;
    const sy = y + Math.sin(t) * ry * r;
    const q = rnd(0, Math.PI);
    const l = rnd(len * 0.6, len);
    return line(`M${pt(sx - (Math.cos(q) * l) / 2, sy - (Math.sin(q) * l) / 2)}q${pt(rnd(-8, 8) + (Math.cos(q) * l) / 2, rnd(-8, 8) + (Math.sin(q) * l) / 2)} ${pt(Math.cos(q) * l, Math.sin(q) * l)}`, colours[i % colours.length], w);
  });

/** A cut slab of kuih, seen from the front corner. Layers run top to bottom. */
function slab(x, y, w, d, h, top, layers, { mark = '' } = {}) {
  const lean = d * 0.62;
  const up = d * 0.5;
  let s = path(`M${pt(x - 10, y + h + 6)}h${n(w + 14)}l${pt(lean + 26, -up)}v${n(-h * 0.4)}L${pt(x + w, y + h)}Z`, C.malam, 'opacity="0.25"');
  let at = 0;
  for (const [share, colour] of layers) {
    const y0 = y + at * h;
    const y1 = y + (at + share) * h;
    s += rect(x, y0, w, y1 - y0 + 0.6, colour);
    s += path(`M${pt(x + w, y0)}l${pt(lean, -up)}V${n(y1 - up)}L${pt(x + w, y1)}Z`, colour);
    s += path(`M${pt(x + w, y0)}l${pt(lean, -up)}V${n(y1 - up)}L${pt(x + w, y1)}Z`, C.malam, 'opacity="0.2"');
    at += share;
  }
  const topD = `M${pt(x, y)}h${n(w)}l${pt(lean, -up)}h${n(-w)}Z`;
  const clip = uid('slab');
  s += path(topD, top) + (mark ? `<clipPath id="${clip}"><path d="${topD}"/></clipPath>` + g(mark, `clip-path="url(#${clip})"`) : '') + path(`M${pt(x, y)}h${n(w)}l${pt(lean, -up)}h-8l${pt(-lean + 4, up - 7)}H${n(x + 10)}Z`, '#FFFFFF', 'opacity="0.35"');
  return s;
}

/* ----------------------------------------------------------------- drinks */

/** A straight glass, side on, filled to `level`. */
function glass(x, y, w, h, stops, { level = 0.86, ice = 0, foam = null, inside = '' } = {}) {
  const id = uid('drink');
  const clip = uid('glass');
  const taper = w * 0.09;
  const d = `M${pt(x - w / 2, y - h)}L${pt(x - w / 2 + taper, y - 12)}Q${pt(x - w / 2 + taper + 2, y)} ${pt(x - w / 2 + taper + 16, y)}H${n(x + w / 2 - taper - 16)}Q${pt(x + w / 2 - taper - 2, y)} ${pt(x + w / 2 - taper, y - 12)}L${pt(x + w / 2, y - h)}Z`;
  const top = y - h * level;
  let s = ellipse(x + w * 0.16, y + 2, w * 0.72, w * 0.12, C.malam, 'opacity="0.35"');
  s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  s += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  s += path(d, '#FFFFFF', 'opacity="0.35"');
  let fill = rect(x - w, top, w * 2, h, `url(#${id})`);
  fill += times(ice, (i) => {
    const size = w * 0.27;
    return g(rect(-size / 2, -size / 2, size, size, '#FFFFFF', 'rx="9" opacity="0.4"') + rect(-size / 2 + 6, -size / 2 + 6, size * 0.4, 7, '#FFFFFF', 'rx="3" opacity="0.7"'), `transform="translate(${n(x + (i % 2 ? 1 : -1) * w * rnd(0.12, 0.24))} ${n(top + size * 0.35 + i * size * 0.62)}) rotate(${n(rnd(-30, 30))})"`);
  });
  fill += inside;
  if (foam) fill += rect(x - w, top - h * 0.03, w * 2, h * 0.12, foam) + times(16, () => circle(x + rnd(-w / 2, w / 2), top + h * 0.09, rnd(5, 13), foam));
  s += g(fill, `clip-path="url(#${clip})"`);
  s += ellipse(x, y - h, w / 2, w * 0.07, '#FFFFFF', 'opacity="0.35"') + `<ellipse cx="${n(x)}" cy="${n(y - h)}" rx="${n(w / 2)}" ry="${n(w * 0.07)}" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.85"/>`;
  s += path(`M${pt(x - w * 0.36, y - h * 0.9)}l${pt(taper * 0.85, h * 0.78)}h${n(w * 0.07)}l${pt(-taper * 0.75, -h * 0.78)}Z`, '#FFFFFF', 'opacity="0.55"');
  return s;
}

const limeSlice = (x, y, r, deg = 0) =>
  g(
    circle(0, 0, r, C.pandanMid) + circle(0, 0, r * 0.88, '#F2F6D8') + times(8, (i) => path(petal(0, 0, r * 0.8, r * 0.27, i * 45), C.limau)) + circle(0, 0, r * 0.07, '#F2F6D8'),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );

/** A butterfly pea flower: a deep blue shield with a pale throat. */
const telangFlower = (x, y, s, deg = 0) =>
  g(
    path(`M0 ${n(s * 0.5)}C${pt(-s * 0.75, s * 0.4)} ${pt(-s * 0.72, -s * 0.55)} ${pt(0, -s * 0.5)}C${pt(s * 0.72, -s * 0.55)} ${pt(s * 0.75, s * 0.4)} ${pt(0, s * 0.5)}Z`, C.telangMid) +
      path(`M0 ${n(s * 0.5)}C${pt(-s * 0.42, s * 0.3)} ${pt(-s * 0.4, -s * 0.24)} ${pt(0, -s * 0.24)}C${pt(s * 0.4, -s * 0.24)} ${pt(s * 0.42, s * 0.3)} ${pt(0, s * 0.5)}Z`, C.telang) +
      path(`M0 ${n(s * 0.48)}C${pt(-s * 0.18, s * 0.2)} ${pt(-s * 0.13, 0)} ${pt(0, 0)}C${pt(s * 0.13, 0)} ${pt(s * 0.18, s * 0.2)} ${pt(0, s * 0.48)}Z`, '#F7F1C6') +
      line(`M${pt(-s * 0.4, -s * 0.2)}Q${pt(-s * 0.1, -s * 0.1)} ${pt(0, s * 0.3)}M${pt(s * 0.4, -s * 0.2)}Q${pt(s * 0.1, -s * 0.1)} ${pt(0, s * 0.3)}M0 ${n(-s * 0.42)}V0`, C.telangSoft, s * 0.018, 'opacity="0.7"'),
    `transform="translate(${n(x)} ${n(y)}) rotate(${deg})"`,
  );

const enamelCup = (x, y, w, colour, drink, rim = C.telang) => {
  const h = w * 0.78;
  return (
    ellipse(x + w * 0.1, y + 3, w * 0.75, w * 0.12, C.malam, 'opacity="0.35"') +
    ellipse(x, y, w * 0.78, w * 0.13, rim) +
    ellipse(x, y - 5, w * 0.74, w * 0.11, colour) +
    line(`M${pt(x + w * 0.46, y - h * 0.8)}c${pt(w * 0.4, -w * 0.06)} ${pt(w * 0.36, w * 0.5)} ${pt(-w * 0.04, w * 0.46)}`, rim, w * 0.075) +
    path(`M${pt(x - w / 2, y - h)}C${pt(x - w * 0.48, y - h * 0.3)} ${pt(x - w * 0.34, y - 10)} ${pt(x - w * 0.24, y - 8)}H${n(x + w * 0.24)}C${pt(x + w * 0.34, y - 10)} ${pt(x + w * 0.48, y - h * 0.3)} ${pt(x + w / 2, y - h)}Z`, colour) +
    path(`M${pt(x + w * 0.12, y - 8)}H${n(x + w * 0.24)}C${pt(x + w * 0.34, y - 10)} ${pt(x + w * 0.48, y - h * 0.3)} ${pt(x + w / 2, y - h)}H${n(x + w * 0.3)}C${pt(x + w * 0.3, y - h * 0.4)} ${pt(x + w * 0.22, y - 12)} ${pt(x + w * 0.12, y - 8)}Z`, C.malam, 'opacity="0.12"') +
    ellipse(x, y - h, w / 2, w * 0.11, rim) +
    ellipse(x, y - h, w * 0.46, w * 0.09, drink)
  );
};

/** A cup and saucer from above, for the overhead scenes. */
const cupAbove = (x, y, r, drink) =>
  shadowOf(x, y, r * 1.5) + circle(x, y, r * 1.5, C.telang) + circle(x, y, r * 1.42, C.santan) + rect(x + r * 0.8, y - r * 0.14, r * 0.62, r * 0.28, C.telang, 'rx="12"') + circle(x, y, r, C.telang) + circle(x, y, r * 0.92, C.santan) + circle(x, y, r * 0.8, drink) + ellipse(x - r * 0.25, y - r * 0.32, r * 0.3, r * 0.12, '#FFFFFF', 'opacity="0.2"');

const steam = (x, y, h) =>
  line(`M${pt(x, y)}c${pt(-34, -h * 0.25)} ${pt(34, -h * 0.4)} 0 ${n(-h * 0.7)}M${pt(x + 46, y - 14)}c${pt(-28, -h * 0.2)} ${pt(28, -h * 0.35)} 0 ${n(-h * 0.55)}`, '#FFFFFF', 9, 'opacity="0.4"');

/** Weatherboard wall above a table edge: the setting for every drink. */
function counter(wall, wallDark, table = C.timber, tableDark = C.timberDark, w = 1000, h = 1000, edge = 700) {
  let s = rect(0, 0, w, h, wall);
  for (let y = 0; y < edge; y += 92) s += rect(0, y, w, 5, wallDark, 'opacity="0.55"') + rect(0, y + 5, w, 12, wallDark, 'opacity="0.16"');
  s += g(timber(w, h - edge, table, tableDark, { boards: 3 }), `transform="translate(0 ${edge})"`);
  s += rect(0, edge, w, 10, C.malam, 'opacity="0.25"');
  return s;
}

/* ------------------------------------------------------------- buildings */

/** A louvred shutter leaf. */
function shutter(x, y, w, h, colour, dark, slats = 11) {
  const frame = w * 0.1;
  let s = rect(x, y, w, h, colour) + rect(x + frame, y + frame, w - frame * 2, h - frame * 2, dark);
  const step = (h - frame * 2) / slats;
  for (let i = 0; i < slats; i += 1) s += rect(x + frame, y + frame + i * step, w - frame * 2, step * 0.62, colour) + rect(x + frame, y + frame + i * step, w - frame * 2, step * 0.12, '#FFFFFF', 'opacity="0.18"');
  return s + rect(x, y, w, h, 'none', `stroke="${C.malam}" stroke-opacity="0.35" stroke-width="3"`);
}

/** A carved timber panel; the holes show whatever is behind. */
function kerawang(x, y, w, h, colour, size) {
  const cols = Math.max(1, Math.round(w / size));
  const rows = Math.max(1, Math.round(h / size));
  let d = `M${pt(x, y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
  for (let i = 0; i < cols; i += 1) for (let j = 0; j < rows; j += 1) d += carving(x + ((i + 0.5) * w) / cols, y + ((j + 0.5) * h) / rows, Math.min(w / cols, h / rows) * 0.98);
  return path(d, colour, 'fill-rule="evenodd"');
}

function palm(x, y, h, colour, trunk, sway = 0) {
  let fronds = '';
  for (let i = 0; i < 9; i += 1) {
    const a = -190 + i * 25 + sway;
    const r = (a * Math.PI) / 180;
    const len = h * rnd(0.36, 0.46);
    const ex = x + Math.cos(r) * len;
    const ey = y - h + Math.sin(r) * len * 0.62 + Math.abs(Math.cos(r)) * len * 0.42;
    const mx = x + Math.cos(r) * len * 0.52;
    const my = y - h + Math.sin(r) * len * 0.78;
    fronds += `M${pt(x, y - h)}Q${pt(mx, my - h * 0.04)} ${pt(ex, ey)}Q${pt(mx, my + h * 0.085)} ${pt(x, y - h)}Z`;
  }
  return path(`M${pt(x - h * 0.022, y)}Q${pt(x + h * 0.03, y - h * 0.5)} ${pt(x - h * 0.01, y - h)}h${n(h * 0.024)}Q${pt(x + h * 0.06, y - h * 0.5)} ${pt(x + h * 0.026, y)}Z`, trunk) + path(fronds, colour);
}

/**
 * A banana plant: a thick stem and broad, arching paddles with a pale midrib.
 * Keep the leaves wide, smooth-edged and drooping, so it can't be mistaken for
 * any other kind of leaf.
 */
function bananaPlant(x, y, h, colour, vein) {
  const crown = [x, y - h * 0.34];
  const leaf = ([dx, dy, lift, wide]) => {
    const tip = [crown[0] + dx * h, crown[1] + dy * h];
    const bend = [crown[0] + dx * h * 0.42, crown[1] + Math.min(dy, 0) * h - lift * h];
    const at = (t) => [0, 1].map((k) => (1 - t) ** 2 * crown[k] + 2 * t * (1 - t) * bend[k] + t * t * tip[k]);
    const normal = (t) => {
      const d = [0, 1].map((k) => 2 * (1 - t) * (bend[k] - crown[k]) + 2 * t * (tip[k] - bend[k]));
      const l = Math.hypot(...d) || 1;
      return [-d[1] / l, d[0] / l, d[0] / l, d[1] / l];
    };
    const width = (t) => h * wide * Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.92)) ** 0.62;
    const side = (sign) => Array.from({ length: 13 }, (_, k) => {
      const t = k / 12;
      const [px, py] = at(t);
      const [nx, ny] = normal(t);
      const q = t === 1 ? 0 : width(t) * sign;
      return pt(px + nx * q, py + ny * q);
    });
    let ribs = '';
    for (let k = 2; k < 11; k += 1) {
      const t = k / 12;
      const [px, py] = at(t);
      const [nx, ny, tx, ty] = normal(t);
      for (const sign of [1, -1]) ribs += `M${pt(px, py)}L${pt(px + (nx * sign * 0.74 + tx * 0.4) * width(t), py + (ny * sign * 0.74 + ty * 0.4) * width(t))}`;
    }
    return (
      path(`M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`, colour, `stroke="${colour}" stroke-width="${n(h * 0.02)}" stroke-linejoin="round"`) +
      line(ribs, vein, n(h * 0.006), 'opacity="0.4"') +
      line(`M${pt(...crown)}Q${pt(...bend)} ${pt(...tip)}`, vein, n(h * 0.016))
    );
  };
  return (
    path(`M${pt(x - h * 0.055, y)}Q${pt(x - h * 0.03, y - h * 0.2)} ${pt(x - h * 0.03, y - h * 0.4)}h${n(h * 0.06)}Q${pt(x + h * 0.03, y - h * 0.2)} ${pt(x + h * 0.055, y)}Z`, vein) +
    [[-0.5, 0.06, 0.34, 0.075], [0.52, 0.02, 0.36, 0.075], [-0.36, -0.42, 0.16, 0.085], [0.32, -0.5, 0.14, 0.085], [-0.03, -0.66, 0.02, 0.085]].map(leaf).join('')
  );
}

const jar = (x, y, w, h, body, content, label) =>
  ellipse(x + 8, y, w * 0.58, 9, C.malam, 'opacity="0.35"') +
  rect(x - w / 2, y - h, w, h, body, 'rx="14"') +
  rect(x - w / 2 + 8, y - h * 0.72, w - 16, h * 0.72 - 8, content, 'rx="8"') +
  rect(x - w * 0.42, y - h - h * 0.14, w * 0.84, h * 0.17, C.timberPale, 'rx="6"') +
  (label ? rect(x - w * 0.3, y - h * 0.5, w * 0.6, h * 0.24, C.cream) + rect(x - w * 0.2, y - h * 0.4, w * 0.4, 5, C.telang) : '') +
  rect(x - w * 0.38, y - h * 0.9, w * 0.08, h * 0.7, '#FFFFFF', 'rx="4" opacity="0.35"');

const tiffin = (x, y, w, colour, rim) =>
  ellipse(x + 10, y, w * 0.62, 11, C.malam, 'opacity="0.35"') +
  times(3, (i) => rect(x - w / 2, y - (i + 1) * w * 0.42, w, w * 0.4, colour, 'rx="9"') + rect(x - w / 2, y - (i + 1) * w * 0.42, w, w * 0.06, rim, 'rx="4"')) +
  path(`M${pt(x - w * 0.5, y - w * 1.26)}Q${pt(x, y - w * 1.56)} ${pt(x + w * 0.5, y - w * 1.26)}Z`, colour) +
  line(`M${pt(x - w * 0.56, y - w * 0.1)}V${n(y - w * 1.5)}Q${pt(x, y - w * 1.86)} ${pt(x + w * 0.56, y - w * 1.5)}V${n(y - w * 0.1)}`, rim, w * 0.05);

const lamp = (x, y, s, glow = 0) =>
  (glow ? circle(x, y + s * 0.6, s * 2.6, '#F6C667', `opacity="${glow * 0.16}"`) + circle(x, y + s * 0.6, s * 1.6, '#F6C667', `opacity="${glow * 0.22}"`) : '') +
  line(`M${pt(x, y - s * 1.6)}V${n(y)}`, C.malam, 4) +
  path(`M${pt(x - s * 0.2, y)}h${n(s * 0.4)}L${pt(x + s * 0.62, y + s * 0.5)}h${n(-s * 1.24)}Z`, C.telang) +
  ellipse(x, y + s * 0.52, s * 0.5, s * 0.13, glow ? '#FBE3A8' : C.telangPale);

/* ---------------------------------------------------------------- output */

const manifest = [];
function save(name, w, h, body) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
  writeFileSync(join(outDir, `${name}.svg`), svg);
  manifest.push([name, Math.round(svg.length / 1024)]);
}

function draw(name, s, w, h, fn) {
  reseed(s);
  ids = 0;
  save(name, w, h, fn(w, h));
}

/* =============================================================== the food */

draw('nasi-kerabu', 11, 1000, 1000, (w, h) =>
  batik(w, h, C.telangPale, C.telangSoft, '#AEB8EA', 180) +
  bananaLeaf(500, 520, 1010, 620, -14) + light(w, h, { x: 0.02, y: 0.02, cells: [3, 3], size: 250, shade: 0.22 }) +
  rice(500, 500, 215, 190, C.telangMid, [C.telangSoft, C.telangMid], 330) +
  shreds(275, 410, 78, 62, [C.pandanMid, C.pandan, C.pandanSoft], 46) +
  shreds(735, 370, 76, 58, [C.unguSoft, C.ungu, '#E3C3E4'], 44) +
  shreds(320, 645, 74, 56, ['#F1ECD8', '#D9D4BA', '#FFFFFF'], 46) +
  shreds(700, 640, 72, 54, ['#E48A3C', '#C9661F'], 40) +
  sauce(505, 716, 86, 48, C.sambal) +
  eggHalf(585, 345, 62, 24) +
  cucumber(400, 315, 42) + cucumber(462, 292, 42) +
  telangFlower(500, 470, 92, 12) +
  spoon(905, 790, 330, 200),
);

draw('nasi-lemak', 12, 1000, 1000, (w, h) => {
  let nuts = '';
  for (let i = 0; i < 30; i += 1) nuts += g(ellipse(0, 0, 17, 11, C.gulaMid) + ellipse(-4, -3, 8, 4, C.gulaSoft), `transform="translate(${n(300 + rnd(-62, 62))} ${n(630 + rnd(-48, 48))}) rotate(${n(rnd(0, 180))})"`);
  return (
    timber(w, h, C.timberPale, C.timber, { boards: 5 }) +
    enamelPlate(500, 510, 415) + light(w, h, { x: 0.3, y: 0, cells: [3, 4], size: 240, skew: -0.4, shade: 0.2 }) +
    bananaLeaf(500, 510, 690, 460, 8) +
    rice(520, 455, 185, 160, '#FFFFFF', ['#EDEBDD', '#DAD6C2'], 270) +
    sauce(605, 655, 118, 74, C.sambal) + sauce(640, 632, 44, 24, '#C74A33') +
    nuts +
    eggHalf(345, 455, 70, -20) +
    cucumber(700, 420, 45) + cucumber(738, 478, 45) + cucumber(720, 545, 45) +
    path(petal(505, 420, 128, 26, 18) + petal(505, 420, 118, 24, 48), C.pandan)
  );
});

draw('roti-jala', 13, 1000, 1000, (w, h) => {
  const roll = (x, y, deg) => {
    const id = uid('roll');
    let net = '';
    for (let i = 0; i < 17; i += 1) net += `M${pt(-170 + i * 22, -60)}q${pt(rnd(-22, 22), 30)} ${pt(rnd(-10, 26), 60)}t${pt(rnd(-20, 20), 60)}`;
    for (let i = 0; i < 7; i += 1) net += `M-170 ${n(-48 + i * 16)}q80 ${n(rnd(-22, 22))} 170 0t170 0`;
    return g(
      rect(-160, -44, 326, 104, C.malam, 'rx="50" opacity="0.25"') + rect(-165, -52, 330, 104, '#D99A25', 'rx="50"') + `<clipPath id="${id}"><rect x="-165" y="-52" width="330" height="104" rx="50"/></clipPath>` + g(line(net, '#F8D877', 8), `clip-path="url(#${id})"`) + ellipse(150, 0, 14, 40, '#B97913'),
      `transform="translate(${x} ${y}) rotate(${deg})"`,
    );
  };
  return (
    tiles(w, h, '#E6EBE4', C.telangSoft, C.pandanSoft, 200) +
    enamelPlate(455, 550, 385, C.pandan) + light(w, h, { x: 0, y: 0.1, cells: [3, 3], size: 260, shade: 0.2 }) +
    roll(430, 420, -8) + roll(420, 540, -8) + roll(440, 660, -8) +
    bowl(765, 270, 175, C.telang, '#C9802A', sauce(765, 275, 112, 92, '#B4651B') + times(9, () => circle(765 + rnd(-90, 90), 270 + rnd(-80, 80), rnd(8, 20), '#E7A94C', 'opacity="0.8"')) + path(petal(745, 250, 82, 17, 30), C.pandan))
  );
});

draw('lempeng', 14, 1000, 1000, (w, h) => {
  const cake = (x, y, r) =>
    path(blob(x + 8, y + 16, r, r * 0.96, 0.03, 14), C.malam, 'opacity="0.25"') +
    path(blob(x, y, r, r * 0.96, 0.03, 14), '#E9CF9B') +
    path(blob(x, y, r * 0.86, r * 0.82, 0.05, 14), '#C98A43') +
    times(26, () => path(blob(x + rnd(-r, r) * 0.6, y + rnd(-r, r) * 0.6, rnd(8, 30), rnd(6, 20), 0.2, 7), '#8F5420', 'opacity="0.5"'));
  return (
    timber(w, h, C.telangSoft, C.telang, { boards: 5 }) +
    bananaLeaf(470, 560, 940, 640, 22) + light(w, h, { x: 0.05, y: 0, cells: [4, 4], size: 215, skew: 0.5, shade: 0.24 }) +
    cake(500, 600, 205) + cake(400, 470, 205) +
    shreds(400, 455, 80, 56, ['#FFFFFF', '#F2EEDC'], 60, 30, 6) +
    bowl(775, 285, 165, C.santan, '#B24A24', sauce(775, 290, 108, 90, '#9A3517') + times(8, () => circle(775 + rnd(-84, 84), 285 + rnd(-74, 74), rnd(7, 17), '#E0843F', 'opacity="0.75"')))
  );
});

draw('laksam', 15, 1000, 1000, (w, h) => {
  const rolls = [[-120, -90], [0, -110], [118, -78], [-150, 24], [-34, 10], [88, 30], [-92, 128], [34, 126], [146, 122]];
  return (
    batik(w, h, C.pandan, '#3E7F59', '#275C3F', 170) +
    bowl(500, 510, 385, C.telang, '#F4EBD3',
      rolls.map(([x, y]) => ellipse(505 + x * 1.35, 520 + y * 1.35, 80, 52, C.malam, 'opacity="0.12"') + ellipse(500 + x * 1.35, 508 + y * 1.35, 80, 52, '#FFFFFF') + `<path d="M${pt(460 + x * 1.35, 508 + y * 1.35)}a40 24 0 1 1 40 24a22 14 0 1 1 14 -26" fill="none" stroke="#DCD6C2" stroke-width="7" stroke-linecap="round"/>`).join('') +
        shreds(500, 480, 120, 82, [C.pandanMid, C.pandan, C.unguSoft, '#F1ECD8'], 70, 50, 6) +
        sauce(610, 590, 62, 42, C.sambal)) +
    limeSlice(860, 200, 66, 20) +
    spoon(180, 860, 330, -38) +
    light(w, h, { x: 0.25, y: 0.03, cells: [3, 3], size: 250, skew: -0.3, shade: 0.24 })
  );
});

draw('pulut-tai-tai', 16, 1000, 1000, (w, h) => {
  const cut = (x, y) => {
    const marbling = times(5, () => path(blob(x + rnd(40, 210), y - rnd(12, 62), rnd(20, 46), rnd(8, 15), 0.25, 8), rnd() > 0.5 ? C.telangMid : C.telang, 'opacity="0.8"'));
    return slab(x, y, 205, 150, 88, '#EEF0F8', [[1, '#DDE2F4']], { mark: marbling }) + times(4, () => path(blob(x + rnd(24, 180), y + rnd(20, 68), rnd(14, 34), rnd(8, 14), 0.25, 8), C.telangMid, 'opacity="0.75"'));
  };
  return (
    timber(w, h, C.timber, C.timberDark, { boards: 6 }) +
    enamelPlate(480, 545, 400, C.telang) + light(w, h, { x: 0, y: 0.05, cells: [3, 3], size: 260, shade: 0.2 }) +
    bananaLeaf(480, 560, 700, 430, -6) +
    cut(400, 420) + cut(210, 520) + cut(480, 560) + cut(290, 665) +
    bowl(795, 235, 145, C.santan, '#C58A2B', sauce(795, 235, 92, 80, '#DDA741')) +
    telangFlower(180, 250, 120, -22) + telangFlower(285, 185, 88, 30)
  );
});

draw('seri-muka', 17, 1000, 1000, (w, h) => {
  const cut = (x, y) => slab(x, y, 195, 150, 130, '#7DB565', [[0.42, '#6BA557'], [0.58, '#F4F1E4']]) + times(16, () => line(`M${pt(x + rnd(8, 178), y + rnd(66, 120))}l${pt(rnd(-9, 9), rnd(-4, 4))}`, '#D8D3BE', 6));
  return (
    tiles(w, h, '#D7DCF3', C.telangMid, C.santan, 250) +
    enamelPlate(500, 555, 410, C.pandan) + light(w, h, { x: 0.3, y: 0, cells: [3, 3], size: 260, skew: -0.35, shade: 0.2 }) +
    cut(395, 370) + cut(205, 480) + cut(480, 530) + cut(285, 645) +
    path(petal(120, 250, 420, 30, -14) + petal(130, 262, 380, 26, 3), C.pandan) + path(petal(120, 250, 420, 7, -14), C.pandanMid)
  );
});

draw('ondeh-ondeh', 18, 1000, 1000, (w, h) => {
  const ball = (x, y, r) =>
    circle(x + 8, y + 13, r, C.malam, 'opacity="0.28"') + circle(x, y, r, '#4E8F4B') + circle(x - r * 0.18, y - r * 0.2, r * 0.68, '#6FB063') + shreds(x, y, r * 0.86, r * 0.86, ['#FFFFFF', '#F3EFDF'], 34, 24, 5);
  const spots = [[380, 390], [525, 350], [655, 420], [315, 530], [460, 505], [600, 555], [385, 665], [725, 565]];
  return (
    batik(w, h, C.gulaSoft, '#C58244', '#E5B27B', 165) +
    enamelPlate(505, 520, 410, C.ungu, '#F7F2F8') + light(w, h, { x: 0.05, y: 0.05, cells: [3, 3], size: 250, shade: 0.2 }) +
    spots.map(([x, y]) => ball(x, y, 74)).join('') +
    circle(553, 700, 78, C.malam, 'opacity="0.25"') + circle(545, 688, 78, '#4E8F4B') + circle(545, 688, 62, '#8CC47C') + path(blob(548, 692, 40, 36, 0.12, 9), C.gula) + path(`M540 712q-6 60 30 84q34 16 22 -20q-20 -30 -14 -70Z`, C.gulaMid)
  );
});

draw('keria', 19, 1000, 1000, (w, h) => {
  const ring = (x, y, r) =>
    circle(x + 9, y + 15, r, C.malam, 'opacity="0.3"') +
    `<circle cx="${x}" cy="${y}" r="${n(r * 0.68)}" fill="none" stroke="#9A5523" stroke-width="${n(r * 0.64)}"/>` +
    `<circle cx="${n(x - 3)}" cy="${n(y - 5)}" r="${n(r * 0.7)}" fill="none" stroke="#C77F3C" stroke-width="${n(r * 0.42)}"/>` +
    line(times(9, () => {
      const a = rnd(0, Math.PI * 2);
      const a2 = a + rnd(0.3, 0.8);
      const q = r * rnd(0.52, 0.88);
      return `M${pt(x + Math.cos(a) * q, y + Math.sin(a) * q)}A${n(q)} ${n(q)} 0 0 1 ${pt(x + Math.cos(a2) * q, y + Math.sin(a2) * q)}`;
    }), '#FBF1DE', 9, 'opacity="0.85"');
  return (
    timber(w, h, C.pandan, '#1E4A33', { boards: 6 }) +
    path('M130 250L820 150L900 800L200 880Z', C.malam, 'opacity="0.25"') + path('M110 230L800 130L880 780L180 860Z', '#EFE6D2') + path('M110 230L800 130L808 196L118 296Z', '#E2D6BC') +
    ring(330, 400, 120) + ring(600, 330, 120) + ring(470, 560, 120) + ring(715, 560, 120) + ring(330, 735, 112) + ring(610, 760, 112) +
    light(w, h, { x: 0.2, y: 0, cells: [3, 4], size: 235, skew: -0.35, shade: 0.27 })
  );
});

draw('bingka-ubi', 20, 1000, 1000, (w, h) => {
  const cut = (x, y) => {
    const mark = times(9, () => path(blob(x + rnd(30, 240), y - rnd(8, 66), rnd(14, 40), rnd(6, 12), 0.25, 8), '#6B3511', 'opacity="0.55"'));
    return slab(x, y, 215, 150, 110, '#A65B1F', [[0.14, '#8B4715'], [0.76, '#E8BB4E'], [0.1, '#A8671F']], { mark });
  };
  return (
    tiles(w, h, '#EDE8DA', C.pandan, C.kunyit, 200) +
    enamelPlate(490, 555, 405, C.gulaMid) + light(w, h, { x: 0, y: 0, cells: [4, 3], size: 240, shade: 0.2 }) +
    cut(385, 400) + cut(195, 510) + cut(465, 555) + cut(275, 670) +
    cupAbove(850, 175, 84, '#3A1D10')
  );
});

draw('kuih-lapis', 21, 1000, 1000, (w, h) => {
  const layers = [[0.12, C.telangMid], [0.11, '#F2F1F7'], [0.11, C.unguSoft], [0.11, '#F2F1F7'], [0.11, C.telangSoft], [0.11, '#F2F1F7'], [0.11, C.unguSoft], [0.11, '#F2F1F7'], [0.11, C.telangMid]];
  const cut = (x, y) => slab(x, y, 180, 140, 165, C.telangMid, layers);
  return (
    batik(w, h, '#F1D9C4', '#E7BE9C', '#F8EADC', 175) +
    enamelPlate(500, 560, 405, C.telang) + light(w, h, { x: 0.25, y: 0.02, cells: [3, 3], size: 255, skew: -0.35, shade: 0.2 }) +
    bananaLeaf(500, 580, 660, 400, 10) +
    cut(420, 340) + cut(230, 450) + cut(500, 500) + cut(315, 620)
  );
});

draw('cekodok', 22, 1000, 1000, (w, h) => {
  const fritter = (x, y, r) =>
    path(blob(x + 6, y + 12, r, r * 0.9, 0.1, 10), C.malam, 'opacity="0.3"') + path(blob(x, y, r, r * 0.9, 0.1, 10), '#8A4A1C') + path(blob(x - r * 0.12, y - r * 0.16, r * 0.72, r * 0.6, 0.12, 9), '#B26B2C') + times(5, () => circle(x + rnd(-r, r) * 0.5, y + rnd(-r, r) * 0.5, rnd(4, 9), '#E0A558', 'opacity="0.8"'));
  return (
    timber(w, h, C.timberPale, C.timber, { boards: 6, vertical: true }) +
    bowl(490, 530, 370, C.telangMid, '#F0E8D6', [[370, 420], [510, 380], [635, 450], [320, 560], [460, 530], [600, 590], [400, 690], [540, 700], [690, 570]].map(([x, y]) => fritter(x, y, 82)).join('')) +
    path(`M720 180Q870 120 930 250Q880 215 790 250Q730 260 720 180Z`, C.kunyit) + path(`M720 180Q860 170 930 250Q880 215 790 250Q730 260 720 180Z`, '#C98F1E', 'opacity="0.5"') + rect(710, 165, 26, 26, C.gula, 'rx="6"') +
    light(w, h, { x: 0.02, y: 0.05, cells: [3, 3], size: 250, shade: 0.27 })
  );
});

/* ============================================================ the drinks */

draw('teh-telang', 31, 1000, 1000, (w, h) =>
  counter('#E7ECE4', '#A9B8AA') + light(w, h, { x: 0.05, y: 0, cells: [3, 3], size: 250, skew: 0.3, shade: 0.2 }) +
  glass(400, 850, 250, 520, [[0, C.telangMid], [1, C.telang]], { ice: 4 }) +
  glass(680, 880, 250, 520, [[0, C.ungu], [0.55, '#8F4DA0'], [1, C.telangMid]], { ice: 4 }) +
  limeSlice(792, 352, 74, 14) +
  telangFlower(170, 850, 120, -30) + telangFlower(258, 910, 92, 26),
);

draw('kopi-tumbuk', 32, 1000, 1000, (w, h) => {
  let beans = '';
  for (let i = 0; i < 46; i += 1) {
    const x = 640 + rnd(-10, 290);
    const y = 800 + rnd(0, 130);
    beans += g(ellipse(0, 0, 21, 14, '#3A1D10') + line('M-15 0q8 -7 15 0t15 0', '#7A4A2B', 3), `transform="translate(${n(x)} ${n(y)}) rotate(${n(rnd(0, 180))})"`);
  }
  return counter(C.telang, C.malam, C.timberPale, C.timber) + light(w, h, { x: 0.3, y: 0.02, cells: [3, 3], size: 240, skew: -0.3, shade: 0.24 }) + steam(390, 470, 260) + enamelCup(410, 850, 350, C.santan, '#2A130A') + beans;
});

draw('teh-tarik', 33, 1000, 1000, (w, h) =>
  counter(C.pandan, '#1E4A33', C.timber, C.timberDark) + light(w, h, { x: 0, y: 0.03, cells: [3, 3], size: 250, skew: 0.35, shade: 0.25 }) +
  glass(500, 870, 300, 520, [[0, '#D99A5B'], [1, '#B9733A']], { foam: '#F6E3C6', level: 0.82 }) +
  tiffin(815, 830, 150, C.telangSoft, C.telang),
);

draw('sirap-selasih', 34, 1000, 1000, (w, h) => {
  let seeds = '';
  for (let i = 0; i < 90; i += 1) seeds += circle(500 + rnd(-115, 115), rnd(500, 850), 6.5, '#2A1530') + '';
  return counter('#F1D9C4', '#D3A98A', C.telangSoft, C.telang) + light(w, h, { x: 0.28, y: 0, cells: [3, 3], size: 245, skew: -0.32, shade: 0.22 }) + glass(500, 870, 290, 540, [[0, '#E58AA0'], [1, '#B72D55']], { ice: 3, inside: seeds }) + path(petal(560, 395, 150, 34, -62) + petal(560, 395, 125, 30, -20), C.pandanMid);
});

draw('kelapa-muda', 35, 1000, 1000, (w, h) =>
  counter(C.telangPale, C.telangSoft, C.timber, C.timberDark) + light(w, h, { x: 0.02, y: 0.02, cells: [3, 3], size: 250, skew: 0.35, shade: 0.22 }) +
  ellipse(520, 872, 260, 40, C.malam, 'opacity="0.35"') +
  path('M255 640C240 470 380 400 500 400C640 400 760 480 748 645C738 790 640 872 500 872C365 872 268 780 255 640Z', C.pandanMid) +
  path('M560 402C680 420 758 500 748 645C738 790 640 872 500 872C640 800 690 560 560 402Z', C.pandan) +
  line('M330 500C300 620 320 740 400 830M430 440C390 600 410 760 480 860', C.pandanSoft, 8, 'opacity="0.6"') +
  ellipse(495, 425, 165, 52, '#EFE9D2') + ellipse(495, 428, 118, 34, '#FFFFFF') + ellipse(495, 434, 96, 24, '#DDE8E6') +
  line('M520 432L640 180', C.ungu, 20) + line('M526 432L646 180', '#FFFFFF', 4, 'opacity="0.5"'),
);

draw('kopi-gula-melaka', 36, 1000, 1000, (w, h) =>
  counter(C.gulaSoft, C.gulaMid, C.telang, C.malam) + light(w, h, { x: 0.25, y: 0, cells: [3, 3], size: 250, skew: -0.32, shade: 0.22 }) +
  glass(430, 870, 290, 540, [[0, '#3A1D10'], [0.35, '#7A4A2B'], [0.7, '#E9D6B8'], [0.82, '#E9D6B8'], [0.9, C.gula], [1, C.gula]], { ice: 4 }) +
  times(4, (i) => ellipse(770, 858 - i * 44, 88, 24, C.gula) + rect(682, 830 - i * 44, 176, 28, C.gulaMid) + ellipse(770, 830 - i * 44, 88, 24, '#C47A38')),
);

/* ============================================================= the house */

/** The house from the front: stilts, stair, veranda, shutters, tall roof. */
function house(w, h, { sky, sky2, far, near, ground, wall, wallDark, roof, roofDark, glow = 0, trim = C.santan }) {
  const id = uid('sky');
  let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="${sky2}"/></linearGradient>` + rect(0, 0, w, h, `url(#${id})`);
  s += times(11, (i) => rect(i * 150 - 30 + rnd(-20, 20), h * rnd(0.3, 0.46), rnd(60, 110), h, far, 'opacity="0.35"'));
  s += palm(190, h * 0.84, h * 0.62, near, C.timberDark, 6) + palm(1430, h * 0.84, h * 0.7, near, C.timberDark, -8);
  s += rect(0, h * 0.82, w, h * 0.18, ground);
  const base = h * 0.7;
  const top = h * 0.42;
  s += rect(330, base, 940, h * 0.13, C.malam, 'opacity="0.55"');
  s += times(8, (i) => rect(345 + i * 128, base, 26, h * 0.13, C.timberDark) + rect(337 + i * 128, h * 0.82, 42, 14, '#C9C6BC'));
  s += rect(330, top, 940, base - top, wall) + times(9, (i) => rect(330, top + i * 31, 940, 3, wallDark, 'opacity="0.6"'));
  s += rect(310, base - 10, 980, 24, C.timberDark);
  const win = (x) => {
    const inner = glow ? '#F6C667' : wallDark;
    return rect(x, top + 72, 170, 158, inner) + kerawang(x, top + 28, 170, 42, trim, 42) + shutter(x - 46, top + 72, 44, 158, trim, wallDark, 9) + shutter(x + 172, top + 72, 44, 158, trim, wallDark, 9);
  };
  s += win(400) + win(1030);
  s += rect(715, top + 52, 170, base - top - 60, glow ? '#F6C667' : wallDark) + kerawang(715, top + 8, 170, 44, trim, 44) + shutter(668, top + 52, 46, base - top - 62, trim, wallDark, 12) + shutter(886, top + 52, 46, base - top - 62, trim, wallDark, 12);
  // Roof: a tall main gable with a lower veranda skirt.
  s += path(`M260 ${n(top + 10)}L420 ${n(h * 0.17)}H1180L1340 ${n(top + 10)}Z`, roof) + times(9, (i) => line(`M${n(268 + i * 18)} ${n(top - i * 27)}H${n(1332 - i * 18)}`, roofDark, 4, 'opacity="0.5"'));
  s += path(`M400 ${n(h * 0.17)}h800l-18 -20H418Z`, roofDark) + path(`M600 ${n(top + 8)}L800 ${n(h * 0.2)}L1000 ${n(top + 8)}Z`, roofDark) + path(`M650 ${n(top - 14)}L800 ${n(h * 0.245)}L950 ${n(top - 14)}Z`, wall);
  s += path(carving(800, top - 58, 118), trim) + line(`M600 ${n(top + 8)}L800 ${n(h * 0.2)}L1000 ${n(top + 8)}`, trim, 9);
  s += rect(256, top + 6, 1088, 16, trim) + path(times(34, (i) => `M${256 + i * 32} ${n(top + 22)}h32l-16 20Z`), trim);
  // The stair.
  s += times(6, (i) => rect(716 - i * 9, base + 12 + i * 21, 168 + i * 18, 22, i % 2 ? C.telangPale : '#E9E6DC') + path(petal(800 - 44, base + 23 + i * 21, 40, 8, 0) + petal(800 + 4, base + 23 + i * 21, 40, 8, 0), C.telangMid));
  s += bananaPlant(300, h * 0.86, h * 0.27, near, C.pandanSoft) + bananaPlant(1320, h * 0.87, h * 0.3, near, C.pandanSoft);
  if (glow) s += lamp(560, top + 70, 42, 1) + lamp(980, top + 70, 42, 1) + rect(0, 0, w, h, C.malam, 'opacity="0.12"');
  return s;
}

draw('house-morning', 41, 1600, 1000, (w, h) => house(w, h, { sky: '#CFE3EE', sky2: '#F6EFD9', far: '#9FB7C6', near: C.pandan, ground: '#8DB27A', wall: C.telangMid, wallDark: C.telang, roof: '#8E5A3B', roofDark: '#6B3F27' }));
draw('house-dusk', 42, 1600, 1000, (w, h) => house(w, h, { sky: '#2B2F78', sky2: '#D98B6A', far: '#2A2A5E', near: '#17402F', ground: '#1F3B33', wall: '#2B3383', wallDark: C.malam, roof: '#472A26', roofDark: '#2D1A1C', glow: 1, trim: '#E8E1D2' }));

draw('selasar', 43, 1600, 1000, (w, h) => {
  // Looking down the long veranda.
  let s = rect(0, 0, w, h, '#BFD9E2') + palm(330, 800, 560, C.pandanMid, C.timber, 4) + bananaPlant(150, 830, 330, C.pandan, C.pandanSoft) + bananaPlant(520, 800, 230, C.pandanMid, C.pandanSoft);
  s += rect(0, 700, 800, 100, '#93B880');
  s += path('M1600 0H980L860 380V640L1600 1000Z', C.telangMid) + times(9, (i) => line(`M${n(980 - i * 13)} ${n(i * 42)}L1600 ${n(i * 112)}`, C.telang, 4, 'opacity="0.55"'));
  s += path('M0 1000L560 640H862L1600 1000Z', C.timberPale) + times(11, (i) => line(`M${n(i * 160)} 1000L${n(562 + i * 30)} 640`, C.timberDark, 4, 'opacity="0.55"'));
  s += path('M0 0H980L860 380H560L0 90Z', C.timberDark) + times(6, (i) => line(`M${n(i * 180)} 0L${n(565 + i * 55)} 380`, C.timber, 7));
  // Shutters down the wall.
  s += [[1010, 1.0], [1200, 1.32], [1420, 1.72]].map(([x, k]) => shutter(x, 500 - 190 * k, 92 * k, 330 * k, C.santan, C.telang, 12)).join('');
  // Posts and rail.
  s += [[40, 1.7], [330, 1.12], [520, 0.8]].map(([x, k]) => rect(x, 0, 42 * k, 640 + 180 * (k - 0.75) * 1.3, C.telang) + rect(x, 0, 10 * k, 640 + 180 * (k - 0.75) * 1.3, C.telangSoft, 'opacity="0.5"')).join('');
  s += line('M0 690L562 540', C.telang, 20) + line('M0 860L562 628', C.telang, 14) + times(15, (i) => line(`M${n(20 + i * 37)} ${n(684 - i * 9.9)}V${n(852 - i * 15.3)}`, C.telang, 9));
  // Low tables with cushions.
  const table = (x, y, k) => ellipse(x + 14 * k, y + 92 * k, 180 * k, 34 * k, C.malam, 'opacity="0.3"') + rect(x - 120 * k, y + 14 * k, 18 * k, 76 * k, C.timberDark) + rect(x + 102 * k, y + 14 * k, 18 * k, 76 * k, C.timberDark) + ellipse(x, y, 160 * k, 40 * k, C.timberDark) + ellipse(x, y - 9 * k, 160 * k, 40 * k, C.gulaMid) + g(glass(0, 0, 70, 120, [[0, C.telangMid], [1, C.ungu]], { ice: 1 }), `transform="translate(${n(x - 40 * k)} ${n(y - 6 * k)}) scale(${n(k * 10) / 10})"`) + ellipse(x + 60 * k, y - 10 * k, 52 * k, 14 * k, C.santan) + rect(x + 34 * k, y - 32 * k, 50 * k, 20 * k, C.pandanMid);
  s += table(760, 700, 0.6) + ellipse(980, 905, 150, 40, C.ungu) + ellipse(980, 893, 150, 40, '#94489A') + table(720, 850, 1.05) + ellipse(470, 930, 150, 40, C.telang) + ellipse(470, 918, 150, 40, C.telangSoft);
  return s + lamp(712, 330, 40) + light(w, h, { x: 0.3, y: 0.62, cells: [5, 2], size: 190, skew: -0.9, squash: 0.8, shade: 0.2 });
});

draw('louvres', 44, 800, 1000, (w, h) => {
  let s = rect(0, 0, w, h, C.telangMid) + times(12, (i) => rect(0, i * 88, w, 5, C.telang, 'opacity="0.7"') + rect(0, i * 88 + 5, w, 14, C.telang, 'opacity="0.2"'));
  s += rect(170, 120, 460, 740, C.santan) + rect(195, 285, 410, 550, '#A9CBB0') + palm(420, 840, 420, C.pandan, C.timber) + kerawang(195, 145, 410, 125, C.telang, 103) + rect(195, 270, 410, 15, C.santan);
  s += shutter(195, 285, 130, 550, C.santan, '#9DA7C9', 15) + shutter(475, 285, 130, 550, C.santan, '#9DA7C9', 15);
  s += rect(140, 860, 520, 30, C.timberDark) + jar(400, 860, 74, 108, '#DCE6E4', C.telangSoft, false) + line('M400 770C404 720 380 690 392 640M400 760C420 730 432 720 440 690', C.pandan, 6) + path(petal(394, 700, 44, 12, 200) + petal(396, 672, 40, 11, -20) + petal(438, 694, 36, 11, -60), C.pandan) + telangFlower(392, 624, 66, -12);
  return s + light(w, h, { x: 0.02, y: 0.1, cells: [3, 4], size: 230, skew: 0.35, shade: 0.24 });
});

draw('stair', 45, 800, 1000, (w, h) => {
  let s = rect(0, 0, w, h, '#A7C69A') + bananaPlant(90, 660, 460, C.pandan, C.pandanSoft) + bananaPlant(730, 640, 430, C.pandanMid, C.pandanSoft);
  const colours = [C.telangPale, '#F1E3C6', C.unguSoft, C.pandanSoft, '#F4F1E8', C.telangSoft, C.kunyit];
  s += times(7, (i) => {
    const y = 210 + i * 112;
    const x = 210 - i * 26;
    const ww = w - x * 2;
    const count = 6 + Math.round(i * 0.6);
    const tw = ww / count;
    return rect(x - 14, y - 22, ww + 28, 26, '#D8CDBB') + rect(x, y, ww, 92, '#C9BFAE') + times(count, (k) => rect(x + k * tw + 3, y + 5, tw - 6, 80, colours[(i * 2 + k) % colours.length]) + path([0, 1, 2, 3].map((q) => petal(x + (k + 0.5) * tw, y + 45, 32, 10, q * 90 + 45)).join(''), k % 2 ? C.telang : C.pandan));
  });
  return s + rect(224, 0, 352, 190, C.telang) + kerawang(224, 0, 352, 190, C.telangSoft, 118) + light(w, h, { x: 0.1, y: 0.15, cells: [3, 4], size: 230, skew: 0.3, shade: 0.24 });
});

draw('kitchen-shelf', 46, 1600, 1000, (w, h) => {
  let s = rect(0, 0, w, h, '#E9EDE6') + times(11, (i) => rect(0, i * 92, w, 4, '#A9B8AA', 'opacity="0.7"'));
  const shelf = (y) => rect(90, y, 1420, 26, C.timber) + rect(90, y + 26, 1420, 12, C.malam, 'opacity="0.2"');
  s += shelf(360) + shelf(660);
  s += jar(190, 360, 120, 170, '#D7E2E0', C.telangMid, true) + jar(335, 360, 104, 142, '#D7E2E0', C.gula, true) + tiffin(500, 360, 128, C.pandanSoft, C.pandan) + jar(660, 360, 120, 180, '#D7E2E0', C.kunyit, true) + enamelCup(830, 358, 130, C.santan, C.santan) + enamelCup(1010, 358, 130, C.telangPale, C.telangPale) + tiffin(1200, 360, 140, C.telangSoft, C.telang) + jar(1390, 360, 124, 160, '#D7E2E0', C.pandanMid, true);
  s += times(5, (i) => ellipse(250, 655 - i * 17, 118, 19, i % 2 ? C.santan : '#FFFFFF', `stroke="${C.telang}" stroke-width="5"`));
  s += jar(470, 660, 130, 200, '#D7E2E0', '#3A1D10', true) + jar(630, 660, 110, 150, '#D7E2E0', C.sambal, true) + times(3, (i) => ellipse(830, 648 - i * 46, 84, 22, C.gula) + rect(746, 620 - i * 46, 168, 28, C.gulaMid) + ellipse(830, 620 - i * 46, 84, 22, '#C47A38')) + jar(1010, 660, 120, 184, '#D7E2E0', '#F4F1E4', true) + tiffin(1200, 660, 132, C.unguSoft, C.ungu) + jar(1390, 660, 130, 190, '#D7E2E0', C.telang, true);
  s += rect(0, 850, w, 150, C.telang) + rect(0, 850, w, 16, C.telangSoft) + enamelPlate(360, 1010, 170, C.pandan) + bowl(1180, 1010, 160, C.gulaMid, C.cream) + times(6, (i) => line(`M${700 + i * 46} 840V${700 + (i % 3) * 26}`, i % 2 ? C.timberPale : '#C9CFD8', 13)) + rect(676, 780, 280, 84, C.gulaSoft, 'rx="10"');
  return s + light(w, h, { x: 0.05, y: 0, cells: [5, 4], size: 260, skew: 0.32, shade: 0.24 });
});

draw('long-table', 47, 1600, 1000, (w, h) => {
  let s = rect(0, 0, w, h, C.telang) + times(8, (i) => rect(0, i * 74, w, 4, C.malam, 'opacity="0.5"'));
  s += times(4, (i) => rect(130 + i * 370, 90, 230, 330, '#A9CBB0') + bananaPlant(245 + i * 370, 430, 210, C.pandanMid, C.pandan) + kerawang(130 + i * 370, 60, 230, 76, C.santan, 76) + shutter(76 + i * 370, 136, 54, 284, C.santan, C.telangSoft, 11) + shutter(360 + i * 370, 136, 54, 284, C.santan, C.telangSoft, 11));
  s += rect(0, 560, w, 440, C.timber) + times(6, (i) => rect(0, 560 + i * 74, w, 4, C.timberDark, 'opacity="0.6"'));
  s += times(6, (i) => rect(150 + i * 230, 470, 130, 20, C.gulaMid, 'rx="6"') + rect(160 + i * 230, 350, 14, 130, C.gula) + rect(256 + i * 230, 350, 14, 130, C.gula) + rect(160 + i * 230, 350, 110, 18, C.gulaMid, 'rx="5"') + rect(160 + i * 230, 400, 110, 12, C.gulaMid));
  s += path('M60 620H1540L1600 900H0Z', C.malam, 'opacity="0.3"') + path('M70 580H1530L1580 830H20Z', C.santan) + path('M20 830H1580V862H20Z', '#CFD6CC') + path('M640 580H960L1000 830H600Z', C.telangPale) + line('M800 584V826', C.telangMid, 4) + path(times(6, (i) => petal(800, 622 + i * 38, 58 + i * 3, 11, -38) + petal(800, 622 + i * 38, 58 + i * 3, 11, 218)), C.telangMid);
  s += times(6, (i) => {
    const x = 170 + i * 250 + (i > 2 ? 10 : 0);
    if (i === 2 || i === 3) return '';
    return ellipse(x, 640, 82, 24, C.telang) + ellipse(x, 636, 74, 19, C.santan) + ellipse(x - 14, 760, 100, 30, C.telang) + ellipse(x - 14, 755, 90, 24, C.santan) + g(glass(0, 0, 58, 100, [[0, C.telangMid], [1, C.ungu]], { ice: 1 }), `transform="translate(${x + 104} 730)"`);
  });
  s += ellipse(800, 716, 170, 48, C.malam, 'opacity="0.25"') + ellipse(800, 704, 170, 48, C.pandan) + rice(800, 678, 120, 50, C.telangMid, [C.telangSoft, C.telangMid], 90) + bowl(565, 700, 62, C.gulaMid, C.sambal) + bowl(1035, 700, 62, C.gulaMid, C.kunyit);
  return s + lamp(420, 20, 46, 0.7) + lamp(1180, 20, 46, 0.7) + light(w, h, { x: 0.05, y: 0.45, cells: [6, 3], size: 220, skew: 0.5, shade: 0.2 });
});

draw('garden', 48, 1600, 1000, (w, h) => {
  let s = rect(0, 0, w, h, '#D6E6DF') + rect(0, 0, w, 420, '#C6DDE6') + palm(260, 760, 640, C.pandanMid, C.timber, 8) + palm(1380, 740, 580, C.pandanMid, C.timber, -8);
  s += rect(0, 660, w, 340, '#7FAA6E') + path(blob(800, 860, 640, 130, 0.05, 14), '#D9CDB2');
  // Trellis of butterfly pea.
  s += times(6, (i) => rect(420 + i * 150, 190, 16, 500, C.timberDark)) + times(4, (i) => rect(400, 230 + i * 110, 800, 12, C.timberDark));
  let leaves = '';
  let soft = '';
  for (let i = 0; i < 230; i += 1) {
    const d = petal(410 + rnd(0, 790), 170 + rnd(0, 430) * rnd(0.3, 1), rnd(34, 58), rnd(11, 17), rnd(0, 360));
    if (i % 2) leaves += d;
    else soft += d;
  }
  s += path(leaves, C.pandan) + path(soft, C.pandanMid) + times(34, () => telangFlower(430 + rnd(0, 750), 190 + rnd(0, 380), rnd(34, 54), rnd(-60, 60)));
  s += ellipse(800, 900, 230, 40, C.malam, 'opacity="0.25"') + rect(660, 760, 16, 130, C.telang) + rect(924, 760, 16, 130, C.telang) + ellipse(800, 760, 210, 48, C.telang) + ellipse(800, 748, 210, 48, C.telangSoft) + g(glass(0, 0, 70, 130, [[0, C.ungu], [1, C.telangMid]], { ice: 1 }), 'transform="translate(740 748)"') + ellipse(880, 742, 70, 18, C.santan) + rect(846, 712, 62, 26, C.pandanMid) + rect(846, 726, 62, 14, C.cream);
  const stool = (x) => ellipse(x + 6, 925, 78, 18, C.malam, 'opacity="0.25"') + rect(x - 52, 850, 12, 72, C.timberDark) + rect(x + 40, 850, 12, 72, C.timberDark) + ellipse(x, 848, 72, 20, C.gulaMid);
  s += stool(500) + stool(1100) + bananaPlant(120, 960, 330, C.pandan, C.pandanSoft) + bananaPlant(1500, 970, 350, C.pandan, C.pandanSoft);
  return s;
});

draw('prayer-room', 49, 800, 1000, (w, h) => {
  let s = rect(0, 0, w, h, '#EEF1EA') + times(8, (i) => rect(0, i * 86, w, 4, '#B9C6B8', 'opacity="0.7"'));
  s += rect(250, 90, 300, 400, '#CFE3EE') + kerawang(250, 90, 300, 400, C.telang, 100) + rect(238, 78, 324, 14, C.timber) + rect(238, 488, 324, 20, C.timber);
  s += g(timber(w, 340, C.timberPale, C.timber, { boards: 5 }), 'transform="translate(0 660)"');
  s += path('M235 700H565L640 980H160Z', C.malam, 'opacity="0.2"') + path('M240 690H560L630 968H170Z', C.pandan) + path('M268 708H532L586 948H214Z', '#3E7F59') + path('M300 940V800Q300 735 400 720Q500 735 500 800V940Z', C.pandanSoft) + line('M205 962v16M255 962v16M305 962v16M355 962v16M405 962v16M455 962v16M505 962v16M555 962v16M600 962v16', C.pandanSoft, 6);
  s += rect(620, 420, 120, 240, C.timber) + rect(632, 434, 96, 66, C.timberDark) + rect(632, 510, 96, 66, C.timberDark) + rect(632, 586, 96, 62, C.timberDark) + times(3, (i) => rect(640, 470 + i * 76 - (i === 2 ? 4 : 0), 80, 11, [C.telangSoft, C.ungu, C.pandanMid][i]) + rect(640, 484 + i * 76 - (i === 2 ? 4 : 0), 80, 11, [C.santan, C.telangPale, C.kunyit][i]));
  return s + light(w, h, { x: 0.02, y: 0.3, cells: [3, 3], size: 210, skew: 0.45, shade: 0.18 });
});

draw('rain', 50, 800, 1000, (w, h) => {
  let s = rect(0, 0, w, h, '#8FA6B4') + palm(560, 820, 560, '#4F7F69', '#5A4638', 10) + bananaPlant(170, 850, 380, '#3F7359', '#7FAF8E');
  s += rect(0, 760, w, 240, '#5F8A72');
  let drops = '';
  for (let i = 0; i < 120; i += 1) {
    const x = rnd(0, 860);
    const y = rnd(150, 900);
    drops += `M${pt(x, y)}l${pt(-9, rnd(34, 74))}`;
  }
  s += line(drops, '#E6EEF2', 4, 'opacity="0.55"');
  s += path('M0 0H800V120L0 190Z', '#5B3A2A') + path(times(16, (i) => `M${i * 50} ${n(190 - i * 4.4)}h50l-25 32Z`), C.telang);
  s += rect(60, 170, 44, 830, C.telang) + rect(700, 120, 44, 880, C.telang) + rect(0, 740, w, 24, C.telang) + rect(0, 940, w, 18, C.telang) + times(12, (i) => rect(20 + i * 68, 760, 16, 184, C.telang));
  s += rect(330, 712, 260, 28, C.timber) + enamelCup(450, 714, 130, C.santan, '#2A130A') + steam(440, 590, 150);
  return s;
});

draw('drying-telang', 51, 1600, 1000, (w, h) => {
  let s = timber(w, h, C.timberPale, C.timber, { boards: 6 });
  const tray = (x, y, r) => {
    let weave = '';
    for (let i = -9; i < 10; i += 1) weave += `M${pt(x + i * r * 0.1, y - r)}V${n(y + r)}M${pt(x - r, y + i * r * 0.1)}H${n(x + r)}`;
    const id = uid('tray');
    return shadowOf(x, y, r) + circle(x, y, r, C.gulaMid) + circle(x, y, r * 0.93, '#E6CB97') + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${n(r * 0.93)}"/></clipPath>` + g(line(weave, '#C9A263', 6), `clip-path="url(#${id})"`);
  };
  s += tray(560, 520, 430) + times(46, () => {
    const a = rnd(0, Math.PI * 2);
    const q = Math.sqrt(rnd()) * 340;
    return telangFlower(560 + Math.cos(a) * q, 520 + Math.sin(a) * q, rnd(58, 92), rnd(0, 360));
  });
  s += bowl(1240, 360, 210, C.telang, C.telangSoft, path(blob(1240, 360, 120, 96, 0.1), C.telangMid, 'opacity="0.7"') + telangFlower(1190, 330, 84, 40) + telangFlower(1300, 420, 74, 200) + telangFlower(1290, 280, 66, 110)) + limeSlice(1180, 750, 84, 10) + limeSlice(1340, 800, 84, 40);
  return s + light(w, h, { x: 0.02, y: 0, cells: [5, 4], size: 260, skew: 0.32, shade: 0.25 });
});

draw('coffee-pan', 52, 1600, 1000, (w, h) => {
  let s = tiles(w, h, '#DADFEF', C.telangSoft, C.santan, 200);
  s += shadowOf(800, 520, 420, 0.35) + rect(1190, 480, 400, 74, C.timberDark, 'rx="30"') + circle(800, 520, 420, '#26262E') + circle(800, 520, 385, '#3B3B46');
  const tones = ['#5A2F16', '#6E3714', '#3A1D10', '#8A4A1C'];
  s += times(190, (i) => {
    const a = rnd(0, Math.PI * 2);
    const q = Math.sqrt(rnd()) * 330;
    return g(ellipse(0, 0, 30, 20, tones[i % 4]) + line('M-20 0q10 -9 20 0t20 0', '#1E0E07', 4), `transform="translate(${n(800 + Math.cos(a) * q)} ${n(520 + Math.sin(a) * q)}) rotate(${n(rnd(0, 180))})"`);
  });
  s += g(rect(-250, -16, 420, 32, C.timberPale, 'rx="14"') + path('M160 -52Q290 -60 300 0Q290 60 160 52Z', C.timberPale) + path('M160 -52Q290 -60 300 0H160Z', '#FFFFFF', 'opacity="0.2"'), 'transform="translate(520 330) rotate(38)"');
  s += cupAbove(210, 800, 92, '#2A130A');
  return s + light(w, h, { x: 0.15, y: 0, cells: [5, 4], size: 260, skew: -0.3, shade: 0.25 });
});

draw('timber-joint', 53, 1600, 1000, (w, h) => {
  let s = rect(0, 0, w, h, C.telang) + times(11, (i) => rect(0, i * 92, w, 5, C.malam, 'opacity="0.6"') + rect(0, i * 92 + 5, w, 14, C.malam, 'opacity="0.2"'));
  s += g(timber(300, 1000, C.gulaMid, C.gula, { boards: 1, vertical: true, grain: 26 }), 'transform="translate(650 0)"') + rect(930, 0, 20, h, C.malam, 'opacity="0.25"');
  s += rect(0, 404, w, 210, C.malam, 'opacity="0.3"') + g(timber(w, 190, C.timberPale, C.timber, { boards: 1, grain: 22 }), 'transform="translate(0 390)"') + rect(0, 562, w, 18, C.malam, 'opacity="0.2"');
  s += path('M690 330H910V390H690ZM690 580H910V650H690Z', C.gula) + path('M724 356L876 344V390H724ZM724 580H876V622L724 634Z', C.gulaSoft) + circle(800, 485, 40, C.gula) + circle(794, 478, 31, C.gulaSoft) + circle(794, 478, 31, 'none', `stroke="${C.gula}" stroke-width="3" stroke-dasharray="3 8"`);
  s += g(rect(-14, -230, 28, 330, C.timberDark, 'rx="10"') + rect(-92, -300, 184, 86, '#C9CFD8', 'rx="8"') + rect(-92, -300, 184, 22, '#FFFFFF', 'rx="8" opacity="0.35"'), 'transform="translate(1290 800) rotate(68)"');
  return s + light(w, h, { x: 0.02, y: 0.02, cells: [5, 4], size: 250, skew: 0.35, shade: 0.26 });
});

draw('kerawang', 54, 800, 1000, (w, h) => {
  const id = uid('glow');
  return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE3A8"/><stop offset="0.6" stop-color="#E59A6A"/><stop offset="1" stop-color="${C.ungu}"/></linearGradient>` + rect(0, 0, w, h, `url(#${id})`) + kerawang(60, 60, 680, 880, C.telang, 170) + path(`M0 0H${w}V${h}H0ZM60 60V940H740V60Z`, C.malam, 'fill-rule="evenodd"') + rect(60, 60, 680, 880, 'none', `stroke="${C.telangSoft}" stroke-width="6" opacity="0.6"`);
});

draw('kuih-tray', 55, 1600, 1000, (w, h) => {
  let s = batik(w, h, C.telang, C.telangMid, '#2C3480', 200);
  s += path('M250 170H1350V860H250Z', C.malam, 'opacity="0.4" transform="translate(16 22)"') + rect(250, 170, 1100, 690, C.timber, 'rx="26"') + rect(282, 202, 1036, 626, C.timberDark, 'rx="14"');
  s += g(bananaLeaf(530, 370, 520, 330, 4) + bananaLeaf(1060, 370, 520, 330, -4) + bananaLeaf(530, 680, 520, 290, -3) + bananaLeaf(1060, 680, 520, 290, 3));
  s += times(3, (i) => slab(345 + i * 130, 330 + i * 26, 100, 78, 74, '#7DB565', [[0.42, '#6BA557'], [0.58, '#F4F1E4']]));
  const lapis = [[0.2, C.telangMid], [0.2, '#F2F1F7'], [0.2, C.unguSoft], [0.2, '#F2F1F7'], [0.2, C.telangSoft]];
  s += times(3, (i) => slab(890 + i * 130, 330 + i * 26, 96, 78, 80, C.telangMid, lapis));
  s += [[400, 660], [490, 700], [580, 650], [660, 710], [470, 620]].map(([x, y]) => circle(x + 5, y + 9, 46, C.malam, 'opacity="0.3"') + circle(x, y, 46, '#4E8F4B') + shreds(x, y, 38, 38, ['#FFFFFF', '#F3EFDF'], 20, 18, 4)).join('');
  s += [[930, 680], [1050, 650], [1170, 700]].map(([x, y]) => circle(x + 6, y + 10, 60, C.malam, 'opacity="0.3"') + `<circle cx="${x}" cy="${y}" r="40" fill="none" stroke="#9A5523" stroke-width="40"/><circle cx="${x - 2}" cy="${y - 3}" r="42" fill="none" stroke="#C77F3C" stroke-width="24"/><circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#FBF1DE" stroke-width="7" stroke-dasharray="34 22" opacity="0.8"/>`).join('');
  return s + light(w, h, { x: 0.1, y: 0, cells: [5, 4], size: 260, skew: -0.3, shade: 0.24 });
});

/* ======================================================= the hero scene */

/**
 * The house on the home page. It is inlined, not an <img>, because its colours
 * are CSS variables: src/templates/anjung-telang/lib/sky.ts sets them for the
 * time on the slider, so one drawing covers dawn to night.
 */
function heroScene() {
  reseed(77);
  ids = 0;
  const v = (name) => `var(--s-${name})`;
  const top = 420;
  const base = 700;
  // Drawn wider than the 1600 × 1000 frame, so narrow screens can centre the house.
  let s = `<g opacity="0.45">${times(41, (i) => rect(i * 130 - 2920 + rnd(-24, 24), rnd(360, 540), rnd(54, 100), 480, v('far')))}</g>`;
  s += rect(-5000, 800, 8000, 400, v('ground'));
  s += `<g class="at-palms">${palm(1572, 835, 700, v('near'), v('post'), -10)}${palm(1490, 815, 470, v('near'), v('post'), 14)}</g>`;
  let h = rect(330, base, 940, 128, v('under'));
  h += times(8, (i) => rect(345 + i * 128, base, 26, 128, v('post')) + rect(337 + i * 128, 820, 42, 14, v('stone')));
  h += rect(330, top, 940, base - top, v('wall')) + times(9, (i) => rect(330, top + i * 31, 940, 3, v('shade'), 'opacity="0.6"')) + rect(310, base - 10, 980, 24, v('post'));
  const win = (x) => rect(x, top + 72, 170, 158, v('shade')) + rect(x, top + 72, 170, 158, '#F6C667', 'class="at-glow"') + kerawang(x, top + 28, 170, 42, v('trim'), 42) + shutter(x - 46, top + 72, 44, 158, v('trim'), v('shade'), 9) + shutter(x + 172, top + 72, 44, 158, v('trim'), v('shade'), 9);
  h += win(400) + win(1030);
  h += rect(715, top + 52, 170, base - top - 60, v('shade')) + rect(715, top + 52, 170, base - top - 60, '#F6C667', 'class="at-glow"') + kerawang(715, top + 8, 170, 44, v('trim'), 44) + shutter(668, top + 52, 46, base - top - 62, v('trim'), v('shade'), 12) + shutter(886, top + 52, 46, base - top - 62, v('trim'), v('shade'), 12);
  h += path(`M260 430L420 170H1180L1340 430Z`, v('roof')) + times(9, (i) => line(`M${268 + i * 18} ${n(top - i * 27)}H${1332 - i * 18}`, v('ridge'), 4, 'opacity="0.5"')) + path('M400 170h800l-18 -20H418Z', v('ridge'));
  h += path('M600 428L800 200L1000 428Z', v('ridge')) + path('M650 406L800 245L950 406Z', v('wall')) + path(carving(800, 362, 118), v('trim')) + line('M600 428L800 200L1000 428', v('trim'), 9);
  h += rect(256, 426, 1088, 16, v('trim')) + path(times(34, (i) => `M${256 + i * 32} 442h32l-16 20Z`), v('trim'));
  h += times(6, (i) => rect(716 - i * 9, base + 12 + i * 21, 168 + i * 18, 22, i % 2 ? v('stairb') : v('stair')) + path(petal(756, base + 23 + i * 21, 40, 8, 0) + petal(804, base + 23 + i * 21, 40, 8, 0), v('wall')));
  const hang = (x) => circle(x, 512, 120, '#F6C667', 'class="at-glow" opacity="0.2"') + circle(x, 512, 64, '#F6C667', 'class="at-glow" opacity="0.3"') + line(`M${x} 440V486`, v('post'), 4) + path(`M${x - 9} 486h18L${x + 26} 508h-52Z`, v('post')) + ellipse(x, 509, 21, 6, '#FBE3A8', 'class="at-glow"');
  h += hang(622) + hang(978);
  s += g(h, 'transform="translate(590 230) scale(0.72)"');
  // The path of light from the open door.
  s += path('M1104 830H1228L1370 1000H990Z', '#F6C667', 'class="at-glow" opacity="0.28"');
  s += bananaPlant(815, 885, 200, v('near'), v('vein')) + bananaPlant(1510, 905, 240, v('near'), v('vein')) + bananaPlant(470, 985, 210, v('near'), v('vein')) + bananaPlant(690, 955, 150, v('near'), v('vein'));
  return s.replace(/(fill|stroke)="(var\([^"]+\))"/g, 'style="$1:$2"').replace(/style="([^"]+)" style="([^"]+)"/g, 'style="$1;$2"');
}

const heroFile = join(root, 'src/templates/anjung-telang/components/home/scene-art.ts');
mkdirSync(dirname(heroFile), { recursive: true });
writeFileSync(
  heroFile,
  `/* Generated by scripts/placeholders-anjung-telang.mjs. Edit the script, not this file. */\n/* eslint-disable */\nexport const sceneArt =\n  ${JSON.stringify(heroScene()).replace(/'/g, "\\'").replace(/^"|"$/g, "'").replace(/\\"/g, '"')};\n`,
);

console.log(`${manifest.length} pictures, ${manifest.reduce((sum, [, kb]) => sum + kb, 0)} KB in total`);
console.log(manifest.filter(([, kb]) => kb > 60).map(([name, kb]) => `${name}: ${kb} KB`).join('\n'));
