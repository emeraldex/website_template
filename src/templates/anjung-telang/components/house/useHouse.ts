'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { lamps } from './house';
import type { Mesh } from './mesh';
import { moodAt } from './mood';
import { HouseStage } from './renderer';
import { chapterAt, clamp, ease, mix, stops, storyEnd, timeAt } from './story';

/** wait: a still drawing is showing. yes: the scene is playing. no: this visitor gets the still version. */
export type Live = 'wait' | 'yes' | 'no';

const folder = '/scenes/anjung-telang';

/** The stored light. It goes straight to the graphics card, so nothing has to read pixels back. */
async function picture(name: string) {
  const reply = await fetch(`${folder}/${name}.webp`);
  if (!reply.ok) throw new Error(`${name}: ${reply.status}`);
  return createImageBitmap(await reply.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
}

/** Runs once the browser has nothing more pressing to do. */
function whenFree(run: () => void) {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(run, 250);
  return () => clearTimeout(id);
}

/**
 * Plays the house behind the story and reports where the story is. `after` is
 * the time of day to show once the story has ended, from the slider below it.
 */
export function useHouse(section: RefObject<HTMLElement>, holder: RefObject<HTMLElement>, after: number) {
  const [live, setLive] = useState<Live>('wait');
  const [chapter, setChapter] = useState(0);
  const [minutes, setMinutes] = useState(timeAt(0));
  const wanted = useRef(after);
  wanted.current = after;
  const wake = useRef<() => void>(() => undefined);

  useEffect(() => wake.current(), [after]);

  useEffect(() => {
    const root = section.current;
    const box = holder.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!root || !box || calm.matches || saving || typeof createImageBitmap === 'undefined' || typeof Worker === 'undefined') {
      setLive('no');
      return;
    }

    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const light = small || (navigator.hardwareConcurrency ?? 8) <= 4;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const stop = new AbortController();
    let gone = false;
    let stage: HouseStage | null = null;
    let worker: Worker | null = null;
    let frame = 0;
    let seen = true;
    let ratio = Math.min(window.devicePixelRatio || 1, light ? 1.75 : 1.5);
    let shown = -1;
    let day = timeAt(0);
    let last = 0;
    let dirty = true;
    let slow = 0;
    let told = { chapter: 0, minutes: 480 };
    const aim = { x: 0, y: 0 };
    const glance = { x: 0, y: 0 };

    const giveUp = () => {
      if (gone) return;
      setLive('no');
      stage?.destroy();
      stage = null;
      canvas.remove();
    };
    const ask = () => {
      if (!frame && !gone && seen && !document.hidden) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      dirty = true;
      ask();
    };

    const where = () => {
      const pin = box.parentElement as HTMLElement;
      const room = root.offsetHeight - pin.offsetHeight;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      return room > 0 ? clamp((top - root.getBoundingClientRect().top) / room) : 0;
    };
    let goal = where();

    function tick(now: number) {
      frame = 0;
      if (gone || !seen || document.hidden) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(80, now - last) : 16;
      const late = last ? now - last : 16;
      last = now;
      if (shown < 0) shown = goal;
      const before = shown;
      shown = mix(goal, shown, Math.exp(-dt / 120));
      if (Math.abs(goal - shown) < 0.00006) shown = goal;

      // The story keeps its own clock; at the end the slider takes it over, and the light follows smoothly.
      const ending = ease(0.985, 1, shown);
      const due = mix(timeAt(shown), wanted.current, ending);
      day = ending > 0 || Math.abs(due - day) > 40 ? mix(due, day, Math.exp(-dt / 170)) : due;
      if (Math.abs(due - day) < 0.3) day = due;
      const turn = 1 - Math.exp(-dt / 260);
      glance.x += (aim.x - glance.x) * turn;
      glance.y += (aim.y - glance.y) * turn;
      const moving = shown !== before || day !== due || Math.abs(aim.x - glance.x) + Math.abs(aim.y - glance.y) > 0.0004;

      const next = { chapter: chapterAt(shown), minutes: Math.round(timeAt(shown) / 10) * 10 };
      if (next.chapter !== told.chapter) setChapter(next.chapter);
      if (next.minutes !== told.minutes) setMinutes(next.minutes);
      told = next;

      if (stage) {
        if (stage.fit(ratio)) dirty = true;
        // Leaves stir only on computers; phones rest as soon as the scroll does.
        const breeze = !light && shown > 0.3;
        if (dirty || moving || breeze) {
          stage.draw(moodAt(shown, canvas.width / canvas.height, { minutes: day, glance: [glance.x, glance.y], time: light ? 0 : now / 1000 }), ratio);
          dirty = false;
          // If frames keep arriving late, draw fewer pixels rather than stutter.
          slow = moving && late > 26 && late < 400 ? slow + 1 : Math.max(0, slow - 0.5);
          if (slow > 14 && ratio > 0.8) {
            ratio = Math.max(0.75, ratio * 0.82);
            slow = 0;
            dirty = true;
          }
        }
        if (moving || breeze || dirty) ask();
        else last = 0;
      } else if (moving) ask();
      else last = 0;
    }

    const onScroll = () => {
      goal = where();
      ask();
    };
    const onSize = () => {
      dirty = true;
      onScroll();
    };
    window.addEventListener('scroll', onScroll, { passive: true, signal: stop.signal });
    window.addEventListener('resize', onSize, { signal: stop.signal });
    document.addEventListener('visibilitychange', onSize, { signal: stop.signal });
    calm.addEventListener('change', () => calm.matches && giveUp(), { signal: stop.signal });
    if (window.matchMedia('(hover: hover)').matches)
      root.addEventListener(
        'pointermove',
        (event) => {
          aim.x = (event.clientX / window.innerWidth - 0.5) * 0.05;
          aim.y = -(event.clientY / window.innerHeight - 0.5) * 0.028;
          ask();
        },
        { passive: true, signal: stop.signal },
      );
    const watcher = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) onSize();
    });
    watcher.observe(root);
    onScroll();

    const begin = async () => {
      try {
        worker = new Worker(new URL('./house.worker.ts', import.meta.url));
        const built = new Promise<Mesh>((resolve, reject) => {
          if (!worker) return;
          worker.onmessage = (event: MessageEvent<Mesh>) => resolve(event.data);
          worker.onerror = reject;
          worker.postMessage(light);
        });
        const [mesh, patches, corners] = await Promise.all([built, picture('light'), picture('corners')]);
        worker?.terminate();
        if (gone) return;
        stage = new HouseStage(canvas, mesh, { patches, corners }, lamps, { fine: !light, shade: light ? 1024 : 2048 });
        patches.close();
        corners.close();
        canvas.addEventListener('webglcontextlost', giveUp, { signal: stop.signal });
        box.append(canvas);
        stage.fit(ratio);
        stage.draw(moodAt(Math.max(0, shown), canvas.width / canvas.height, { minutes: day }), ratio);
        requestAnimationFrame(() => !gone && setLive('yes'));
        wake.current();
      } catch {
        giveUp();
      }
    };
    const cancel = whenFree(() => void begin());

    return () => {
      gone = true;
      cancel();
      stop.abort();
      cancelAnimationFrame(frame);
      watcher.disconnect();
      worker?.terminate();
      stage?.destroy();
      canvas.remove();
      wake.current = () => undefined;
    };
  }, [section, holder]);

  /** Scrolls to where a chapter's words are showing. */
  const goTo = (at: number, behavior: ScrollBehavior = 'auto') => {
    const root = section.current;
    const pin = holder.current?.parentElement;
    if (!root || !pin) return;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - top + (root.offsetHeight - pin.offsetHeight) * stops[at], behavior });
  };

  return { live, chapter, minutes, goTo, storyEnd };
}
