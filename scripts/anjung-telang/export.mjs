/**
 * Writes the finished house for the light baker: triangles to block the light,
 * then every spot whose light is stored.
 *
 *   node scripts/anjung-telang/export.mjs /tmp/anjung-telang
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';

// The page's own files leave out ".ts" in their imports, as Next.js expects.
registerHooks({ resolve: (name, context, next) => next(/^\.\/\w+$/.test(name) && context.parentURL?.endsWith('.ts') ? `${name}.ts` : name, context) });
const { buildHouse, lamps } = await import('../../src/templates/anjung-telang/components/house/house.ts');
const { sunAt } = await import('../../src/templates/anjung-telang/components/house/story.ts');

const out = process.argv[2] ?? '/tmp/anjung-telang';
mkdirSync(out, { recursive: true });
const { mesh, kit } = buildHouse(false);

const tris = [];
for (let i = 0; i < mesh.index.length; i += 3) {
  const ids = [mesh.index[i], mesh.index[i + 1], mesh.index[i + 2]];
  const m = mesh.facing[ids[0] * 4 + 3];
  const seed = mesh.colour[ids[0] * 4 + 3] / 255;
  if (m === 7) continue;
  const lin = (v) => (v / 255) ** 2.2;
  const [r, g, b] = [0, 1, 2].map((k) => lin(mesh.colour[ids[0] * 4 + k]));
  // How much light gets through: carved panels are half holes, lamp shades glow, tea is clear.
  const through = m === 9 || m === 15 ? 0.45 : m === 10 ? 0.4 : m === 11 && seed > 0.85 ? 0.45 : m === 12 ? 0.8 : 0;
  tris.push(...ids.flatMap((id) => [...mesh.place.slice(id * 3, id * 3 + 3)]), 0.3 * r + 0.55 * g + 0.15 * b, through);
}

const spots = [];
const rows = [];
for (const c of kit.charts.values()) {
  rows.push(`${c.x} ${c.y} ${c.w} ${c.h}`);
  for (let j = 0; j < c.h; j += 1)
    for (let i = 0; i < c.w; i += 1) {
      const [s, t] = [Math.min(0.998, Math.max(0.002, i / (c.w - 1))), Math.min(0.998, Math.max(0.002, j / (c.h - 1)))];
      spots.push(...[0, 1, 2].map((k) => c.origin[k] + c.u[k] * s + c.v[k] * t + c.normal[k] * 0.02), ...c.normal);
    }
}
const flat = spots.length / 6;
for (let id = 0; id < mesh.count; id += 1) {
  if (mesh.light[id * 4 + 2] !== 0) continue;
  const p = [0, 1, 2].map((k) => mesh.place[id * 3 + k]);
  const n = [0, 1, 2].map((k) => mesh.facing[id * 4 + k] / 127);
  const c = [0, 1, 2].map((k) => mesh.pivot[id * 4 + k] / 100);
  // Step off the surface, and a little in from the corner, so it isn't judged by the thing it touches.
  const d = [0, 1, 2].map((k) => c[k] - p[k]);
  const along = d[0] * n[0] + d[1] * n[1] + d[2] * n[2];
  const len = Math.hypot(...d) || 1;
  const step = Math.min(0.03, len * 0.25) / len;
  spots.push(...p.map((v, k) => v + n[k] * 0.012 + (d[k] - along * n[k]) * step), ...n);
}
const suns = [[540, 0.15], [780, 0.2], [990, 0.35], [1065, 0.3]].flatMap(([m, w]) => [...sunAt(m).way, w]);
writeFileSync(`${out}/tris.f32`, new Float32Array(tris));
writeFileSync(`${out}/spots.f32`, new Float32Array(spots));
writeFileSync(`${out}/patches.txt`, rows.join('\n'));
writeFileSync(`${out}/scene.txt`, `${tris.length / 11} ${spots.length / 6} ${flat}\n${lamps.length}\n${lamps.map((l) => `${l[0]} ${l[1] + 0.05} ${l[2]}`).join('\n')}\n${suns.length / 4}\n${suns.join(' ')}\n`);
console.log(`${tris.length / 11} triangles, ${flat} patch spots, ${spots.length / 6 - flat} corners`);
