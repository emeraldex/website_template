import type { CropId } from './shapes';

/**
 * What is printed on the front of the sack. Drawn once on a small canvas; the
 * sack then reads its colours from it, one thread at a time.
 */
export const labelSize = { w: 380, h: 520 };

export const inks: Record<CropId, string> = { padi: '#0B5A40', jagung: '#2443B4', lada: '#A3361F' };

/** The three stalks of the company mark, in a 48 by 48 box. */
export const markPaths = [
  'M24 46V20',
  'M24 46C24 36 18 32 11 28',
  'M24 46C24 36 30 32 37 28',
];
export const markGrains: readonly [number, number, number][] = [
  [24, 6, 0], [20, 12, -28], [28, 12, 28], [20, 19, -28], [28, 19, 28],
  [6, 20, -48], [5, 27, -76], [12, 21, -18],
  [42, 20, 48], [43, 27, 76], [36, 21, 18],
];

export function drawLabel(ctx: CanvasRenderingContext2D, crop: CropId, words: { name: string; product: string; grade: string; weight: string; lot: string }, fonts: { display: string; body: string }) {
  const { w, h } = labelSize;
  const ink = inks[crop];
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.save();
  ctx.translate(w / 2 - 41, 74);
  ctx.scale(1.7, 1.7);
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (const d of markPaths) ctx.stroke(new Path2D(d));
  for (const [x, y, turn] of markGrains) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((turn * Math.PI) / 180);
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.7, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  const fit = (text: string, weight: number, size: number, family: string, room: number) => {
    let s = size;
    do {
      ctx.font = `${weight} ${s}px ${family}`;
      s -= 2;
    } while (ctx.measureText(text).width > room && s > 14);
  };
  fit(words.name, 700, 34, fonts.display, w - 90);
  ctx.fillText(words.name, w / 2, 192);
  ctx.fillRect(34, 212, w - 68, 134);
  ctx.fillStyle = '#FFF7E3';
  fit(words.product, 800, 84, fonts.display, w - 104);
  ctx.fillText(words.product, w / 2, 288);
  fit(words.grade, 600, 29, fonts.body, w - 104);
  ctx.fillText(words.grade, w / 2, 328);
  ctx.fillStyle = ink;
  fit(words.weight, 800, 52, fonts.display, w - 120);
  ctx.fillText(words.weight, w / 2, 402);
  fit(words.lot, 700, 33, fonts.body, w - 80);
  ctx.fillText(words.lot, w / 2, 446);
}
