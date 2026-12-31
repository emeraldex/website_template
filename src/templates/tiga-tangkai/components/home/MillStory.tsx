'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { CropId, Grade } from '@/templates/tiga-tangkai/components/grain/shapes';
import { restAt } from '@/templates/tiga-tangkai/components/grain/story';
import { useGrain } from '@/templates/tiga-tangkai/components/grain/useGrain';
import { story } from '@/templates/tiga-tangkai/data/copy';
import { cropById, crops } from '@/templates/tiga-tangkai/data/crops';
import { sampleLot } from '@/templates/tiga-tangkai/data/lots';
import { askLink, route, site, traceLink } from '@/templates/tiga-tangkai/data/site';
import { picture } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * The top of the home page. Pick a crop, scroll, and its stalk is milled into
 * a heap, then packed. The same three panels stand one above the other, with
 * still pictures, for anyone who has asked for less motion.
 */
export function MillStory({ lang }: { lang: Lang }) {
  const [cropId, setCrop] = useState<CropId>('padi');
  const [grade, setGrade] = useState<Grade>(1);
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const crop = cropById(cropId) ?? crops[0];
  const chosen = crop.grades[grade];
  const lot = sampleLot(cropId, grade);
  const { live, stop } = useGrain(section, holder, cropId, grade, {
    name: site.name.toUpperCase(),
    product: crop.sack,
    grade: chosen.name.ms,
    weight: '25 KG',
    lot: `LOT ${lot}`,
  });

  /** Tabbing into a panel that has scrolled away brings it back. */
  const bring = (at: 0 | 1 | 2) => () => {
    const root = section.current;
    if (!live || !root || stop === at) return;
    const room = root.offsetHeight - window.innerHeight;
    window.scrollTo({ top: root.offsetTop + room * restAt[at], behavior: 'auto' });
  };
  const on = (at: number) => (stop === at ? 'yes' : undefined);

  return (
    <section ref={section} data-tt-ground data-crop={cropId} data-live={live ? 'yes' : undefined} className="tt-story tt-ground" aria-label={story.introStill[lang]}>
      <div className="tt-stage">
        <div ref={holder} className="tt-canvas" />

        <div className="tt-panel tt-ground" data-on={on(0)} onFocus={bring(0)}>
          <Image src={picture(`stalk-${cropId}`)} alt={crop.picture[lang]} width={1400} height={1000} priority sizes="(max-width: 767px) 128vw, 74vw" className="tt-still" data-stage="0" />
          <div className="tt-shell flex flex-col justify-between gap-8 md:justify-start md:gap-9">
            <div className="tt-words">
              <h1 className="tt-h1">{story.title[lang]}</h1>
              <p className="tt-lead mt-5 !max-w-[22em]">{live ? story.intro[lang] : story.introStill[lang]}</p>
            </div>
            <fieldset className="self-center md:self-start">
              <legend className="sr-only">{story.crop[lang]}</legend>
              <div className="flex gap-4 sm:gap-6">
                {crops.map((item) => (
                  <label key={item.id} className="tt-pick">
                    <input type="radio" name="tt-crop" checked={cropId === item.id} onChange={() => setCrop(item.id)} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={picture(`grain-${item.id}-0`)} alt="" width={62} height={62} />
                    <span>{item.name[lang]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="tt-panel tt-ground" data-on={on(1)} onFocus={bring(1)}>
          <Image src={picture(`pile-${cropId}-${grade}`)} alt="" width={1200} height={640} sizes="(max-width: 767px) 150vw, 100vw" className="tt-still" data-stage="1" />
          <div className="tt-shell flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
            <div className="tt-words">
              <h2 className="tt-h1">{story.millTitle[lang]}</h2>
              <p className="tt-lead mt-5 !max-w-[25em] md:min-h-[4.5em]" aria-live="polite">
                {chosen.use[lang]}
              </p>
              <p className="tt-touch mt-2 text-[0.98rem] font-semibold opacity-90">{story.touch[lang]}</p>
            </div>
            <fieldset className="shrink-0 md:pt-2">
              <legend className="sr-only">{story.grade[lang]}</legend>
              <div className="flex gap-4 sm:gap-6">
                {crop.grades.map((item, i) => (
                  <label key={item.name.en} className="tt-pick">
                    <input type="radio" name="tt-grade" checked={grade === i} onChange={() => setGrade(i as Grade)} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={picture(`grain-${cropId}-${i}`)} alt="" width={62} height={62} />
                    <span>{item.name[lang]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="tt-panel tt-ground" data-on={on(2)} onFocus={bring(2)}>
          <Image src={picture(`sack-${cropId}`)} alt="" width={900} height={1000} sizes="60vw" className="tt-still" data-stage="2" />
          <div className="tt-shell grid grid-rows-[1fr_auto] gap-8 md:grid-cols-[1fr_auto] md:grid-rows-1">
            <div className="tt-words">
              <h2 className="tt-h1 md:!max-w-[5.2em]">{story.sackTitle[lang]}</h2>
              <p className="tt-lead mt-5 hidden !max-w-[19em] md:block">{story.sackText[lang]}</p>
            </div>
            <div className="tt-card tt-seam">
              <p className="tt-h3 font-serif font-bold">
                {crop.product[lang]}, {lower(chosen.name[lang])}
              </p>
              <dl className="mt-3 text-[1rem]">
                {chosen.spec.map((row) => (
                  <div key={row.label.en} className="tt-rule flex justify-between gap-5 border-t py-1.5">
                    <dt>{row.label[lang]}</dt>
                    <dd className="text-right font-semibold tabular-nums">{row.value[lang]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={`${route(askLink.path, lang)}?crop=${cropId}&grade=${grade}`} className="tt-btn grow">
                  {story.ask[lang]}
                </Link>
                <Link href={`${route(traceLink.path, lang)}?lot=${lot}`} className="tt-link inline-flex min-h-[2.75rem] items-center">
                  {story.trace[lang]}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
