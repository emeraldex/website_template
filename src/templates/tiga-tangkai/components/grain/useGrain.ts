'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { drawLabel, labelSize } from './label';
import { GrainStage, type Frame, type Ground } from './renderer';
import { makePile, makeSack, makeStalk, type CropId, type Grade, type Shape } from './shapes';
import { storyAt } from './story';

export type SackWords = { name: string; product: string; grade: string; weight: string; lot: string };

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as unknown as Ground['top'];
const grounds: Record<CropId, Ground> = {
  padi: { top: rgb('#0A523C'), foot: rgb('#187A56') },
  jagung: { top: rgb('#2442AA'), foot: rgb('#3A64E2') },
  lada: { top: rgb('#96301E'), foot: rgb('#C04A2C') },
};

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Camera = { zoom: number; x: number; y: number; look: number };

/** Where the camera stands at each stop, so the words and the grain never share a spot. */
function cameras(aspect: number): [Camera, Camera, Camera] {
  if (aspect < 0.85) {
    const wide = clamp(aspect, 0.42, 0.85);
    return [
      { zoom: 0.86 * wide + 0.03, x: 0.02, y: -0.16, look: 1.25 },
      { zoom: 0.8 * wide + 0.06, x: 0, y: -0.2, look: 0.45 },
      { zoom: 0.66 + 0.2 * (wide - 0.42), x: 0, y: 0.13, look: 1.1 },
    ];
  }
  const wide = clamp((aspect - 0.85) / 1.1);
  return [
    { zoom: mix(0.62, 1.02, wide), x: mix(0.12, 0.27, wide), y: mix(-0.24, -0.16, wide), look: 1.25 },
    { zoom: mix(0.72, 1.26, wide), x: 0, y: -0.36, look: 0.45 },
    { zoom: mix(0.78, 1.0, wide), x: mix(-0.1, 0, wide), y: -0.1, look: 1.1 },
  ];
}

/**
 * Runs the moving grain behind the story. Until it is ready, or when the
 * visitor's device can't or shouldn't play it, `live` stays false and the page
 * shows still pictures instead.
 */
export function useGrain(section: RefObject<HTMLElement>, holder: RefObject<HTMLElement>, crop: CropId, grade: Grade, words: SackWords) {
  const [live, setLive] = useState(false);
  const [stop, setStop] = useState(0);
  const want = useRef({ crop, grade, words });
  want.current = { crop, grade, words };
  const changed = useRef<() => void>(() => undefined);

  useEffect(() => {
    const root = section.current;
    const box = holder.current;
    if (!root || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const count = small ? 38000 : 66000;
    let stage: GrainStage;
    try {
      stage = new GrainStage(canvas, count);
    } catch {
      return;
    }
    box.append(canvas);

    let gone = false;
    let raf = 0;
    let seen = true;
    let ratio = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5);
    const fonts = getComputedStyle(root);
    const families = { display: fonts.getPropertyValue('--font-display') || 'serif', body: fonts.getPropertyValue('--font-body') || 'sans-serif' };

    const cache = new Map<string, Shape>();
    const keep = (key: string, make: () => Shape) => {
      const old = cache.get(key);
      if (old) return old;
      const made = make();
      cache.set(key, made);
      if (cache.size > 12) cache.delete(cache.keys().next().value as string);
      return made;
    };
    const label = () => {
      const pad = document.createElement('canvas');
      pad.width = labelSize.w;
      pad.height = labelSize.h;
      const ctx = pad.getContext('2d', { willReadFrequently: true });
      if (!ctx) return () => null;
      drawLabel(ctx, want.current.crop, want.current.words, families);
      const { data } = ctx.getImageData(0, 0, labelSize.w, labelSize.h);
      return (u: number, v: number): [number, number, number] | null => {
        const i = (Math.min(labelSize.h - 1, Math.floor(v * labelSize.h)) * labelSize.w + Math.min(labelSize.w - 1, Math.floor(u * labelSize.w))) * 4;
        return data[i + 3] > 110 ? [data[i], data[i + 1], data[i + 2]] : null;
      };
    };
    const shapeFor = (at: number) => {
      const { crop: c, grade: g, words: w } = want.current;
      if (at === 0) return keep(`stalk-${c}`, () => makeStalk(c, count));
      if (at === 1) return keep(`pile-${c}-${g}`, () => makePile(c, g, count));
      return keep(`sack-${c}-${g}-${w.product}-${w.grade}`, () => makeSack(count, label()));
    };

    let story = 0;
    let shown = 0;
    let pair = -1;
    let swap: { at: number; from: Shape; to: Shape; start: number } | null = null;
    let ground: Ground = grounds[want.current.crop];
    let groundFrom = ground;
    let dirty = true;
    let slow = 0;
    let last = 0;
    let ground0 = 0;
    let onScreen: Shape | null = null;

    const readScroll = () => {
      const r = root.getBoundingClientRect();
      const room = r.height - window.innerHeight;
      story = storyAt(room > 0 ? clamp(-r.top / room) : 0);
    };
    const setPairFor = (at: number) => {
      if (pair === at) return;
      stage.setPair(shapeFor(at), shapeFor(at + 1));
      pair = at;
      dirty = true;
    };

    const tick = (now: number) => {
      raf = 0;
      if (gone || !seen || document.hidden) return;
      const dt = last ? Math.min(100, now - last) : 16;
      last = now;
      readScroll();
      const before = shown;
      shown += (story - shown) * (1 - Math.exp(-dt / 110));
      if (Math.abs(story - shown) < 0.0008) shown = story;
      setStop(shown < 0.24 ? 0 : shown > 0.7 && shown < 1.26 ? 1 : shown > 1.78 ? 2 : -1);
      if (stage.fit(ratio)) dirty = true;

      const cams = cameras(canvas.width / canvas.height);
      const a = Math.min(1, Math.floor(shown));
      const f = clamp(shown - a);
      const ease = f * f * (3 - 2 * f);
      const cam = { zoom: mix(cams[a].zoom, cams[a + 1].zoom, ease), x: mix(cams[a].x, cams[a + 1].x, ease), y: mix(cams[a].y, cams[a + 1].y, ease), look: mix(cams[a].look, cams[a + 1].look, ease) };

      const sway = 0.05 * Math.sin(now / 1150) + 0.018 * Math.sin(now / 470);
      const turn = -0.2 + 0.07 * Math.sin(now / 1900);
      const swayOf = (at: number) => (at === 0 ? sway : 0);
      const turnOf = (at: number) => (at === 2 ? turn : at === 0 ? 0.03 * Math.sin(now / 1700) : 0);
      const pileOf = (at: number) => (at === 1 ? 1 : 0);

      const tint = clamp((now - ground0) / 900);
      const goal = grounds[want.current.crop];
      const blend = (x: Ground['top'], y: Ground['top']) => x.map((v, i) => mix(v, y[i], tint)) as unknown as Ground['top'];
      ground = { top: blend(groundFrom.top, goal.top), foot: blend(groundFrom.foot, goal.foot) };

      let frame: Frame;
      if (swap) {
        const t = clamp((now - swap.start) / 1150);
        frame = { mix: t, swayA: swayOf(swap.at), swayB: swayOf(swap.at), turnA: turnOf(swap.at), turnB: turnOf(swap.at), pileA: pileOf(swap.at), pileB: pileOf(swap.at), zoom: cam.zoom, shift: [cam.x, cam.y], look: cam.look, ground };
        if (t >= 1) {
          onScreen = swap.to;
          swap = null;
          pair = -1;
        }
        dirty = true;
      } else {
        setPairFor(a);
        onScreen = shapeFor(Math.round(shown));
        frame = { mix: f, swayA: swayOf(a), swayB: swayOf(a + 1), turnA: turnOf(a), turnB: turnOf(a + 1), pileA: pileOf(a), pileB: pileOf(a + 1), zoom: cam.zoom, shift: [cam.x, cam.y], look: cam.look, ground };
      }

      // A heap at rest has nothing to redraw.
      if (dirty || shown !== before || shown !== 1 || tint < 1) {
        const started = performance.now();
        stage.draw(frame);
        dirty = false;
        slow = slow * 0.94 + (dt > 40 || performance.now() - started > 24 ? 0.06 : 0);
        if (slow > 0.6 && ratio > 1) {
          ratio = 1;
          slow = 0;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && !gone) {
        last = 0;
        raf = window.requestAnimationFrame(tick);
      }
    };

    changed.current = () => {
      if (!onScreen) return;
      const at = Math.round(shown);
      const next = shapeFor(at);
      if (next !== onScreen) {
        if (at === 1) stage.smoothPile();
        stage.setPair(onScreen, next);
        swap = { at, from: onScreen, to: next, start: performance.now() };
      }
      groundFrom = ground;
      ground0 = performance.now();
      pair = -1;
      wake();
    };

    const point = (event: PointerEvent) => {
      if (Math.abs(shown - 1) > 0.06) return;
      const r = canvas.getBoundingClientRect();
      if (stage.press(((event.clientX - r.left) / r.width) * 2 - 1, 1 - ((event.clientY - r.top) / r.height) * 2)) dirty = true;
    };
    const watcher = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) wake();
    });
    const onVisible = () => wake();
    const onLost = (event: Event) => {
      event.preventDefault();
      gone = true;
      setLive(false);
    };

    // Shapes are built one at a time between frames, so the page stays quick to respond.
    const rest = () => new Promise<void>((done) => window.setTimeout(done, 30));
    (async () => {
      await rest();
      shapeFor(0);
      await rest();
      shapeFor(1);
      if (gone) return;
      setLive(true);
      watcher.observe(root);
      root.addEventListener('pointermove', point);
      document.addEventListener('visibilitychange', onVisible);
      canvas.addEventListener('webglcontextlost', onLost);
      wake();
      await Promise.race([document.fonts.ready, new Promise((done) => window.setTimeout(done, 2500))]);
      await rest();
      if (!gone) shapeFor(2);
    })();

    return () => {
      gone = true;
      window.cancelAnimationFrame(raf);
      watcher.disconnect();
      root.removeEventListener('pointermove', point);
      document.removeEventListener('visibilitychange', onVisible);
      canvas.removeEventListener('webglcontextlost', onLost);
      stage.destroy();
      canvas.remove();
    };
  }, [section, holder]);

  useEffect(() => changed.current(), [crop, grade]);

  return { live, stop };
}
