'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useHouse } from '@/templates/anjung-telang/components/house/useHouse';
import { home } from '@/templates/anjung-telang/data/copy';
import { sessionAt } from '@/templates/anjung-telang/data/menu';
import { bookLink, route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { clock } from '@/templates/anjung-telang/lib/time';

const folder = '/scenes/anjung-telang';
const wide = '(min-aspect-ratio: 1/1)';

/** A still from the scene, in a wide and a tall cut. */
function Still({ name, alt, className }: { name: 'built' | 'table'; alt: string; className: string }) {
  return (
    <picture>
      <source media={wide} srcSet={`${folder}/${name}-wide.webp`} width={1600} height={900} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${folder}/${name}-tall.webp`} alt={alt} width={900} height={1200} loading="lazy" decoding="async" className={className} />
    </picture>
  );
}

/**
 * The top of the home page. An ink drawing of the house is built as the visitor
 * scrolls, the day passes outside, and the walk ends at a laid table. Visitors
 * who ask for less motion, or whose device can't play it, get the same words
 * with still pictures.
 */
export function HouseStory({ lang, after, next }: { lang: Lang; after: number; next: string }) {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const { live, chapter, minutes, goTo } = useHouse(section, holder, after);
  const session = sessionAt(minutes);

  /** Tabbing to a button that has scrolled out of the story brings its moment back. */
  const bring = (at: number) => () => {
    if (live !== 'no' && chapter !== at) goTo(at);
  };
  const on = (at: number) => (chapter === at ? 'yes' : undefined);

  return (
    <section ref={section} className="at-story" data-live={live} aria-label={home.storyLabel[lang]}>
      <div className="at-stage">
        {/* The drawing shows at once; the moving scene takes over from the same lines when it is ready. */}
        <picture>
          <source media={wide} srcSet={`${folder}/drawing-wide.webp`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${folder}/drawing-tall.webp`} alt="" fetchPriority="high" decoding="async" className="at-drawing" />
        </picture>
        <div ref={holder} className="at-house" />

        <div className="at-words at-words-first" data-on={on(0)} onFocus={bring(0)}>
          <div className="at-shell">
            <h1 className="at-h1">{home.title[lang]}</h1>
            <p className="at-lead mt-4 font-medium sm:mt-5">{home.intro[lang]}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
              <Link href={route(bookLink.path, lang)} className="at-btn">
                {bookLink.label[lang]}
              </Link>
              <Link href={route('/menu', lang)} className="at-link">
                {home.seeMenu[lang]}
              </Link>
            </div>
          </div>
        </div>
        <Still name="built" alt={home.stillBuilt[lang]} className="at-still" />

        <div className="at-words" data-on={on(1)}>
          <div className="at-note">
            <h2 className="at-h3">{home.buildTitle[lang]}</h2>
            <p className="mt-2">{home.buildText[lang]}</p>
          </div>
        </div>

        <div className="at-words at-words-hours" data-on={on(2)}>
          <div className="at-note">
            <p className="font-serif text-[clamp(2.1rem,3.4vw,2.9rem)] font-bold leading-none tracking-tight tabular-nums text-primary">{clock(minutes, lang)}</p>
            <p className="mt-2 font-serif text-[1.2rem] font-bold leading-tight text-secondary">{session.name[lang]}</p>
            <p className="mt-2 min-h-[3.2em]">{session.line[lang]}</p>
          </div>
        </div>

        <div className="at-words at-words-porch" data-on={on(3)}>
          <div className="at-note">
            <p className="at-h3">{home.porch[lang]}</p>
          </div>
        </div>

        <Still name="table" alt={home.stillTable[lang]} className="at-still" />
        <div className="at-words at-words-last" data-on={on(4)} onFocus={bring(4)}>
          <div className="at-note">
            <h2 className="at-h2">{home.tableTitle[lang]}</h2>
            <p className="mt-3">{home.tableText[lang]}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={route(bookLink.path, lang)} className="at-btn">
                {home.tableBook[lang]}
              </Link>
              <Link href={route('/menu', lang)} className="at-link">
                {home.seeMenu[lang]}
              </Link>
            </div>
          </div>
        </div>

        <div className="at-foot" data-at={chapter}>
          <p className="at-cue" aria-hidden>
            <span className="at-cue-long">{home.scrollCue[lang]}</span>
            <span className="at-cue-short">{home.scrollShort[lang]}</span>
            <svg viewBox="0 0 16 20" className="h-5 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M8 1v16M2 11l6 6 6-6" />
            </svg>
          </p>
          <a href={`#${next}`} className="at-skip">
            {home.skip[lang]} <span className="at-skip-rest">{home.skipRest[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
