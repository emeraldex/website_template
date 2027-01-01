/** Saves the scene's still pictures. See README.md in this folder. */
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { build } from 'esbuild';
import { chromium } from 'playwright-core';

const root = process.cwd();
const out = join(root, 'public/scenes/anjung-telang');
const only = process.argv.slice(2);
const shots = [
  // The drawing is shown centred; the page then slides it to where the scene has the house (see .at-drawing in theme.css).
  { name: 'drawing-wide', w: 2160, h: 900, p: 0, shape: 1.8, centre: true, q: 62 },
  { name: 'drawing-tall', w: 900, h: 1100, p: 0, shape: 0.6, centre: true, q: 62 },
  { name: 'built-wide', w: 1600, h: 900, p: 0.565, q: 76 },
  { name: 'built-tall', w: 900, h: 1200, p: 0.565, up: -0.04, q: 74 },
  { name: 'table-wide', w: 1600, h: 900, p: 0.945, q: 76 },
  { name: 'table-tall', w: 900, h: 1200, p: 0.945, up: -0.02, q: 74 },
].filter((s) => !only.length || only.some((o) => s.name.startsWith(o)));

const page = `
import { buildHouse, lamps } from '@/templates/anjung-telang/components/house/house';
import { HouseStage } from '@/templates/anjung-telang/components/house/renderer';
import { moodAt } from '@/templates/anjung-telang/components/house/mood';
const load = async (u) => createImageBitmap(await (await fetch(u)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
window.start = async () => {
  const canvas = document.querySelector('canvas');
  const stage = new HouseStage(canvas, buildHouse(false).mesh, { patches: await load('/light.webp'), corners: await load('/corners.webp') }, lamps, { fine: true, shade: 4096, software: true });
  window.shot = (p, shape, centre, up) => {
    stage.fit(1);
    const look = moodAt(p, shape || canvas.width / canvas.height);
    if (centre) look.shot = { ...look.shot, shift: [0, look.shot.shift[1]] };
    if (up !== null) look.shot = { ...look.shot, shift: [look.shot.shift[0], up] };
    stage.draw(look, centre ? 1.15 : 1);
    return canvas.toDataURL('image/png');
  };
};`;
const script = (await build({ stdin: { contents: page, resolveDir: root, loader: 'ts' }, bundle: true, write: false, format: 'iife', alias: { '@': join(root, 'src') } })).outputFiles[0].text;
const server = createServer((request, reply) => {
  const file = join(out, request.url ?? '');
  if (request.url === '/') reply.setHeader('content-type', 'text/html').end(`<!doctype html><style>body{margin:0}canvas{display:block;width:100vw;height:100vh}</style><canvas></canvas><script>${script.replaceAll('</script', '<\\/script')}</script>`);
  else if (existsSync(file)) reply.setHeader('content-type', 'image/webp').end(readFileSync(file));
  else reply.writeHead(404).end();
}).listen(0);
await new Promise((ready) => server.once('listening', ready));

const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--in-process-gpu'] });
const tab = await browser.newPage();
await tab.goto(`http://localhost:${server.address().port}/`);
await tab.evaluate(() => window.start());
for (const s of shots) {
  await tab.setViewportSize({ width: s.w, height: s.h });
  const data = await tab.evaluate(([p, shape, centre, up]) => window.shot(p, shape, centre, up), [s.p, s.shape ?? 0, s.centre ?? false, s.up ?? null]);
  const png = join(tmpdir(), `${s.name}.png`);
  writeFileSync(png, Buffer.from(data.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', `from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=int(sys.argv[3]), method=6)`, png, join(out, `${s.name}.webp`), String(s.q)]);
  console.log(s.name);
}
await browser.close();
server.close();
