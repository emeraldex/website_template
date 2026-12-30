'use client';

import Link from 'next/link';
import { useState } from 'react';
import { home } from '@/templates/anjung-telang/data/copy';
import { route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

const glass = 'M92 128L122 508Q124 524 140 524H260Q276 524 278 508L308 128Z';

/** The house drink: press the button and the tea changes colour, as it does at the table. */
export function Lime({ lang }: { lang: Lang }) {
  const [squeezed, setSqueezed] = useState(false);
  return (
    <section className="at-shell grid items-center gap-x-20 gap-y-8 py-20 md:grid-cols-[5fr_6fr] lg:py-28">
      <svg viewBox="0 0 420 560" className="at-glass mx-auto w-full max-w-[19rem] md:max-w-[25rem]" data-lime={squeezed ? 'yes' : 'no'} role="img" aria-label={squeezed ? home.limePurple[lang] : home.limeBlue[lang]}>
        <defs>
          <linearGradient id="at-tea" x1="0" y1="0" x2="0" y2="1">
            <stop className="at-top" offset="0" />
            <stop className="at-mid" offset="0.5" />
            <stop className="at-base" offset="1" />
          </linearGradient>
          <clipPath id="at-tea-clip">
            <path d={glass} />
          </clipPath>
        </defs>
        <ellipse cx="214" cy="526" rx="150" ry="16" fill="#10153A" opacity="0.16" />
        <path d={glass} fill="#C9D0F2" opacity="0.45" />
        <g clipPath="url(#at-tea-clip)">
          <rect x="80" y="196" width="240" height="340" fill="url(#at-tea)" />
          <g fill="#fff">
            <rect x="128" y="206" width="66" height="66" rx="7" opacity="0.32" transform="rotate(-14 160 240)" />
            <rect x="204" y="222" width="66" height="66" rx="7" opacity="0.26" transform="rotate(18 236 255)" />
            <rect x="146" y="290" width="62" height="62" rx="7" opacity="0.22" transform="rotate(9 176 320)" />
            <rect x="110" y="140" width="14" height="350" opacity="0.4" transform="rotate(-4.5 116 320)" />
          </g>
        </g>
        <ellipse cx="200" cy="128" rx="108" ry="15" fill="none" stroke="#232A6B" strokeWidth="4" opacity="0.55" />
        <path d={glass} fill="none" stroke="#232A6B" strokeWidth="4" opacity="0.4" />
        <path className="at-drop" d="M262 150q-12 20 0 28q12 -8 0 -28z" fill="#B9CF4B" />
        <g className="at-wedge">
          <path d="M268 62A78 78 0 0 1 398 148Z" fill="#5B9A5C" />
          <path d="M276 72A66 66 0 0 1 388 145Z" fill="#F2F6D8" />
          <path d="M334 108L290 80Q306 62 324 60ZM334 108L334 60Q358 62 370 78ZM336 109L377 88Q388 108 384 134Z" fill="#B9CF4B" />
        </g>
      </svg>
      <div>
        <h2 className="at-h2">{home.limeTitle[lang]}</h2>
        <p className="at-lead mt-5 max-w-[31rem]">{home.limeText[lang]}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button type="button" onClick={() => setSqueezed((v) => !v)} className="at-btn">
            {squeezed ? home.limeAgain[lang] : home.limeDo[lang]}
          </button>
          <Link href={route('/journal/why-the-rice-is-blue', lang)} className="at-link">
            {home.limeMore[lang]}
          </Link>
        </div>
      </div>
    </section>
  );
}
