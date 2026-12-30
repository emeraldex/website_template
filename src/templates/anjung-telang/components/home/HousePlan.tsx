'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FloorPlan } from '@/templates/anjung-telang/components/plan/FloorPlan';
import { home } from '@/templates/anjung-telang/data/copy';
import { roomById, rooms, type RoomId } from '@/templates/anjung-telang/data/rooms';
import { route } from '@/templates/anjung-telang/data/site';
import { cx } from '@/templates/anjung-telang/lib/format';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function HousePlan({ lang }: { lang: Lang }) {
  const [id, setId] = useState<RoomId>('selasar');
  const room = roomById(id);
  return (
    <section className="at-boards">
      <div className="at-shell grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-[7fr_5fr] lg:py-28">
        <div className="lg:order-2">
          <h2 className="at-h2">{home.planTitle[lang]}</h2>
          <p className="at-lead mt-5 text-primary-soft">{home.planIntro[lang]}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {rooms.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  aria-pressed={r.id === id}
                  onClick={() => setId(r.id)}
                  className={cx(
                    'min-h-[2.75rem] border-2 px-3.5 py-1.5 font-semibold transition-colors',
                    r.id === id ? 'border-secondary-soft bg-secondary text-white' : 'border-primary-soft/40 bg-primary hover:border-white',
                  )}
                >
                  {r.name}
                </button>
              </li>
            ))}
          </ul>
          <div aria-live="polite" className="mt-7 min-h-[11rem]">
            <h3 className="at-h3">
              {room.name}, <span className="font-medium text-primary-soft">{room.gloss[lang]}</span>
            </h3>
            <p className="mt-3 max-w-md">{room.about[lang]}</p>
            {room.link ? (
              <Link href={route(room.link.path, lang)} className="at-link mt-4 inline-block">
                {room.link.label[lang]}
              </Link>
            ) : null}
          </div>
        </div>
        <FloorPlan room={id} onRoom={setId} />
      </div>
    </section>
  );
}
