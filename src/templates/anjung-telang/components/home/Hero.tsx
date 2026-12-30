'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { Scene } from '@/templates/anjung-telang/components/home/Scene';
import { common, home } from '@/templates/anjung-telang/data/copy';
import type { PictureName } from '@/templates/anjung-telang/data/gallery';
import { week } from '@/templates/anjung-telang/data/hours';
import { dishes, sessionAt, type Dish, type SessionId } from '@/templates/anjung-telang/data/menu';
import { bookLink, route } from '@/templates/anjung-telang/data/site';
import { price } from '@/templates/anjung-telang/lib/format';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { DAY_END, DAY_START, skyVars } from '@/templates/anjung-telang/lib/sky';
import { cafeNow, clock, describeStatus, range, statusAt, type CafeNow } from '@/templates/anjung-telang/lib/time';

/** Three things worth coming for in each part of the day. */
const picks: Record<SessionId, readonly string[]> = {
  pagi: ['nasi-lemak', 'lempeng', 'kopi-tumbuk'],
  tengah: ['nasi-kerabu', 'laksam', 'teh-telang'],
  petang: ['ondeh-ondeh', 'seri-muka', 'kopi-gula-melaka'],
  malam: ['roti-jala', 'kuih-lapis', 'teh-tarik'],
};

/** Where the slider rests for a real time: the small hours show night, not morning. */
const restingAt = (minutes: number) => (minutes < 6 * 60 ? DAY_END : Math.min(Math.max(minutes, DAY_START), DAY_END));

export function Hero({ lang }: { lang: Lang }) {
  const [minutes, setMinutes] = useState(DAY_START);
  const [now, setNow] = useState<CafeNow | null>(null);
  const touched = useRef(false);

  // On arrival the sun travels from opening time to the time it is now in Kuala Lumpur.
  useEffect(() => {
    const current = cafeNow();
    setNow(current);
    const target = restingAt(current.minutes);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMinutes(target);
      return;
    }
    let frame = 0;
    const began = performance.now() + 350;
    const length = 700 + ((target - DAY_START) / (DAY_END - DAY_START)) * 1500;
    const step = (at: number) => {
      if (touched.current) return;
      const t = Math.min(Math.max((at - began) / length, 0), 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
      setMinutes(Math.round(DAY_START + (target - DAY_START) * eased));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (value: number) => {
    touched.current = true;
    setMinutes(value);
  };

  const session = sessionAt(minutes);
  const status = now ? statusAt(now, week) : null;
  const isOn = Boolean(status?.open && now && now.minutes >= session.from && now.minutes < session.to);
  const away = now !== null && Math.abs(restingAt(now.minutes) - minutes) > 9;
  const served = picks[session.id].map((id) => dishes.find((dish) => dish.id === id)).filter((dish): dish is Dish => Boolean(dish));

  return (
    <>
      <section className="at-hero" style={skyVars(minutes) as React.CSSProperties}>
        <Scene />
        <div className="at-shell at-hero-copy">
          <h1 className="at-h1">{home.title[lang]}</h1>
          <p className="at-lead mt-5 max-w-[30rem] font-medium">{home.intro[lang]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={route(bookLink.path, lang)} className="at-btn at-btn-hero">
              {bookLink.label[lang]}
            </Link>
            <Link href={route('/menu', lang)} className="at-link !decoration-current hover:!text-inherit">
              {home.seeMenu[lang]}
            </Link>
          </div>
        </div>
      </section>

      <section aria-label={home.served[lang]} className="bg-paper">
        <div className="at-shell grid gap-x-14 gap-y-8 py-7 lg:grid-cols-[5fr_7fr] lg:py-8">
          <div>
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-[0.98rem] text-ink-soft">
              <span>{now && status ? describeStatus(status, lang, week) : '\u00A0'}</span>
              {away ? (
                <button type="button" onClick={() => now && move(restingAt(now.minutes))} className="at-link text-primary">
                  {home.backToNow[lang]}
                </button>
              ) : null}
            </p>
            <p className="mt-1 font-serif text-[2.1rem] font-bold leading-tight tracking-tight tabular-nums text-primary">
              {clock(minutes, lang)}
              <span className="ml-3 text-[1.25rem] text-secondary">{session.name[lang]}</span>
            </p>
            <input
              type="range"
              className="at-day mt-2"
              min={DAY_START}
              max={DAY_END}
              step={10}
              value={minutes}
              onChange={(event) => move(Number(event.target.value))}
              aria-label={home.slider[lang]}
              aria-valuetext={`${clock(minutes, lang)}, ${session.name[lang]}`}
            />
            <div className="mt-1 flex justify-between text-[0.9rem] text-ink-soft" aria-hidden>
              <span>{clock(DAY_START, lang)}</span>
              <span>{home.sliderHelp[lang]}</span>
              <span>{clock(DAY_END, lang)}</span>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="at-h3" aria-live="polite">
                {session.line[lang]}
              </h2>
              <p className="text-[0.98rem] text-ink-soft">
                {isOn ? <strong className="mr-2 bg-secondary px-2 py-0.5 text-white">{common.onNow[lang]}</strong> : null}
                {range(session.from, session.to, lang)}
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-5">
              {served.map((dish) => (
                <li key={dish.id} className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:items-center sm:gap-4">
                  <Pic name={dish.image as PictureName} lang={lang} alt="" priority className="aspect-square w-full object-cover" />
                  <p className="text-[0.98rem] font-semibold leading-snug">
                    {dish.name}
                    <span className="mt-0.5 block font-normal tabular-nums text-ink-soft">{price(dish.price)}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
