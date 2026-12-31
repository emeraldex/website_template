'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { drawLabel, labelSize } from './label';
import { GrainStage, type Frame, type Ground } from './renderer';
import type { CropId, Grade, Shape } from './shapes';
import type { Made, Order } from './shapes.worker';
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

/** Each plant has its own shape, so each stands a little differently beside the headline. */
const stand: Record<CropId, { zoom: number; x: number; y: number }> = {
  padi: { zoom: 1, x: 0, y: 0 },
  jagung: { zoom: 0.86, x: 0.07, y: -0.02 },
  lada: { zoom: 0.98, x: 0, y: -0.02 },
};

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
    { zoom: mix(0.62, 1.0, wide), x: mix(0.12, 0.29, wide), y: mix(-0.3, -0.17, wide), look: 1.25 },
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
    const count = small ? 60000 : 130000;
    let stage: GrainStage;
    let maker: Worker;
    try {
      stage = new GrainStage(canvas, count);
      maker = new Worker(new URL('./shapes.worker.ts', import.meta.url));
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
    let fontsReady = false;

    /* Shapes arrive from the worker. `need` hands one over, or asks for it and returns null. */
    const cache = new Map<string, Shape>();
    const asked = new Set<string>();
    const keyOf = (at: number) => {
      const { crop: c, grade: g } = want.current;
      return at === 0 ? `stalk-${c}` : `${at === 1 ? 'pile' : 'sack'}-${c}-${g}`;
    };
    const need = (at: number): Shape | null => {
      const key = keyOf(at);
      const ready = cache.get(key);
      if (ready) return ready;
      if (asked.has(key) || (at === 2 && !fontsReady)) return null;
      asked.add(key);
      const order: Order = { key, at, crop: want.current.crop, grade: want.current.grade, count };
      if (at === 2) {
        const pad = document.createElement('canvas');
        pad.width = labelSize.w;
        pad.height = labelSize.h;
        const ctx = pad.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          drawLabel(ctx, order.crop, want.current.words, families);
          order.label = ctx.getImageData(0, 0, labelSize.w, labelSize.h).data;
        }
      }
      maker.postMessage(order);
      return null;
    };

    let story = 0;
    let shown = 0;
    /** What the renderer holds: two stops of one crop, or the old and new shape during a change. */
    let held: { kind: 'pair'; at: number; look: string } | { kind: 'swap'; at: number; look: string; start: number } | null = null;
    let onScreen: Shape | null = null;
    let ground: Ground = grounds[want.current.crop];
    let groundFrom = ground;
    let groundStart = 0;
    const stance = { ...stand[want.current.crop] };
    let dirty = true;
    let slow = 0;
    let last = 0;

    const lookNow = () => `${want.current.crop}-${want.current.grade}`;
    const readScroll = () => {
      const r = root.getBoundingClientRect();
      const room = r.height - window.innerHeight;
      story = storyAt(room > 0 ? clamp(-r.top / room) : 0);
    };
    const holdPair = (at: number) => {
      const from = need(at);
      const to = need(at + 1);
      if (!from || !to) return false;
      stage.setPair(from, to);
      held = { kind: 'pair', at, look: lookNow() };
      dirty = true;
      return true;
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

      const a = Math.min(1, Math.floor(shown));
      const f = clamp(shown - a);
      const nearest = Math.round(shown);

      // Bring the renderer up to date with the choice and the scroll, once the shapes are here.
      if (held && held.look !== lookNow()) {
        const next = need(nearest);
        if (next && onScreen) {
          if (next === onScreen) held = { ...held, look: lookNow() };
          else {
            if (nearest === 1) stage.smoothPile();
            stage.setPair(onScreen, next);
            held = { kind: 'swap', at: nearest, look: lookNow(), start: now };
            onScreen = next;
          }
          dirty = true;
        }
      } else if (!held || (held.kind === 'pair' ? held.at !== a : now - held.start > 1150)) holdPair(a);

      const cams = cameras(canvas.width / canvas.height);
      const ease = f * f * (3 - 2 * f);
      const cam = { zoom: mix(cams[a].zoom, cams[a + 1].zoom, ease), x: mix(cams[a].x, cams[a + 1].x, ease), y: mix(cams[a].y, cams[a + 1].y, ease), look: mix(cams[a].look, cams[a + 1].look, ease) };

      // The plant's own stance, eased in as it takes over and out as it is milled.
      const mine = stand[want.current.crop];
      const speed = 1 - Math.exp(-dt / 260);
      stance.zoom += (mine.zoom - stance.zoom) * speed;
      stance.x += (mine.x - stance.x) * speed;
      stance.y += (mine.y - stance.y) * speed;
      const plant = a === 0 ? 1 - ease : 0;
      cam.zoom *= mix(1, stance.zoom, plant);
      if (canvas.width > canvas.height) cam.x += stance.x * plant;
      cam.y += stance.y * plant;

      const sway = 0.05 * Math.sin(now / 1150) + 0.018 * Math.sin(now / 470);
      const swayOf = (at: number) => (at === 0 ? sway : 0);
      const turnOf = (at: number) => (at === 2 ? -0.2 + 0.07 * Math.sin(now / 1900) : at === 0 ? 0.03 * Math.sin(now / 1700) : 0);
      const pileOf = (at: number) => (at === 1 ? 1 : 0);

      const tint = clamp((now - groundStart) / 900);
      const goal = grounds[want.current.crop];
      const blend = (x: Ground['top'], y: Ground['top']) => x.map((v, i) => mix(v, y[i], tint)) as unknown as Ground['top'];
      ground = { top: blend(groundFrom.top, goal.top), foot: blend(groundFrom.foot, goal.foot) };

      let moving = tint < 1;
      if (held) {
        const { at } = held;
        const [one, two] = held.kind === 'swap' ? [at, at] : [at, at + 1];
        const t = held.kind === 'swap' ? clamp((now - held.start) / 1150) : at === a ? f : at < a ? 1 : 0;
        if (held.kind === 'swap' && t < 1) moving = true;
        if (held.kind === 'pair') onScreen = cache.get(keyOf(Math.round(at + t))) ?? onScreen;
        const frame: Frame = { mix: t, swayA: swayOf(one), swayB: swayOf(two), turnA: turnOf(one), turnB: turnOf(two), pileA: pileOf(one), pileB: pileOf(two), zoom: cam.zoom, shift: [cam.x, cam.y], look: cam.look, ground };

        // A heap at rest has nothing to redraw.
        if (dirty || moving || shown !== before || shown !== 1) {
          stage.draw(frame);
          dirty = false;
          slow = slow * 0.94 + (dt > 40 ? 0.06 : 0);
          if (slow > 0.6 && ratio > 1) {
            ratio = 1;
            slow = 0;
          }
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
      if (!held) return;
      groundFrom = ground;
      groundStart = performance.now();
      need(Math.round(shown));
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

    let started = false;
    maker.onmessage = ({ data }: MessageEvent<Made>) => {
      if (gone) return;
      cache.set(data.key, data.shape);
      asked.delete(data.key);
      if (cache.size > 14) cache.delete(cache.keys().next().value as string);
      if (started || !need(0) || !need(1)) return;
      started = true;
      setLive(true);
      watcher.observe(root);
      root.addEventListener('pointermove', point);
      document.addEventListener('visibilitychange', onVisible);
      canvas.addEventListener('webglcontextlost', onLost);
      wake();
    };
    need(0);
    need(1);
    // The sack is printed with the site's own letters, so it waits for them.
    Promise.race([document.fonts.ready, new Promise((done) => window.setTimeout(done, 2500))]).then(() => {
      fontsReady = true;
      if (!gone) need(2);
    });

    return () => {
      gone = true;
      window.cancelAnimationFrame(raf);
      maker.terminate();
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
