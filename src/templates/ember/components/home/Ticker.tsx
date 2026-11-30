'use client';

import { useState } from 'react';
import { nowBrewing } from '@/templates/ember/data/menu';
import { FlameIcon, PauseIcon, PlayIcon } from '@/templates/ember/components/icons';

/**
 * The "now brewing" marquee. The scrolling copy is decorative (aria-hidden);
 * screen readers get the same items as a plain list. It pauses on hover, on
 * focus, with the pause button, and stays still for reduced motion.
 */
export function Ticker() {
  const [paused, setPaused] = useState(false);
  const run = [...nowBrewing, ...nowBrewing];

  return (
    <div className="em-marquee-wrap relative flex items-stretch border-y border-canvas bg-primary text-canvas" data-paused={paused}>
      <p className="em-mono z-[1] flex shrink-0 items-center gap-2 border-r border-canvas/30 bg-primary px-4 text-[0.72rem] font-bold uppercase tracking-[0.14em] sm:px-6">
        <span className="h-2 w-2 rounded-full bg-canvas" aria-hidden />
        Now brewing
      </p>
      <ul className="sr-only">
        {nowBrewing.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="relative min-w-0 flex-1 overflow-hidden py-3" aria-hidden>
        <div className="em-marquee">
          {run.map((item, i) => (
            <span key={i} className="flex shrink-0 items-center gap-6 pr-6 font-serif text-xl uppercase tracking-[0.02em] sm:text-2xl">
              {item}
              <FlameIcon className="h-5 w-5" />
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="z-[1] grid w-12 shrink-0 place-items-center border-l border-canvas/30 bg-primary hover:bg-primary-bright"
        aria-pressed={paused}
      >
        {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
        <span className="sr-only">{paused ? 'Play' : 'Pause'} the now-brewing ticker</span>
      </button>
    </div>
  );
}
