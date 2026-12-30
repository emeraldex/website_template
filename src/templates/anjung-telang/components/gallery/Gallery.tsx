'use client';

import { useEffect, useRef, useState } from 'react';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { galleryCopy } from '@/templates/anjung-telang/data/copy';
import { galleryOrder, groups, pictures, type GalleryGroup } from '@/templates/anjung-telang/data/gallery';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function Gallery({ lang }: { lang: Lang }) {
  const [group, setGroup] = useState<GalleryGroup | 'all'>('all');
  const [index, setIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const shown = galleryOrder.filter((name) => group === 'all' || pictures[name].group === group);
  const current = index === null ? null : shown[index];

  useEffect(() => {
    const dialog = viewer.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const step = (by: number) => setIndex((i) => (i === null ? null : (i + by + shown.length) % shown.length));

  return (
    <div className="at-shell pb-24">
      <div className="mb-6 flex flex-wrap gap-2.5" role="group" aria-label={lang === 'ms' ? 'Tapis gambar' : 'Filter pictures'}>
        {groups.map((g) => (
          <button key={g.id} type="button" className="at-chip" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
            {g.label[lang]}
          </button>
        ))}
      </div>
      <ul className="at-wall">
        {shown.map((name, i) => (
          <li key={name} data-shape={pictures[name].shape} className="min-h-0">
            <button type="button" onClick={() => setIndex(i)} className="group block h-full w-full overflow-hidden" aria-label={`${galleryCopy.open[lang]}: ${pictures[name].alt[lang]}`}>
              <Pic name={name} lang={lang} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={viewer}
        className="at-viewer"
        aria-label={galleryCopy.title[lang]}
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1);
          if (event.key === 'ArrowLeft') step(-1);
        }}
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8">
              <Pic name={current} lang={lang} className="max-h-full w-auto max-w-full object-contain" />
            </div>
            <div className="flex flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <p aria-live="polite" className="max-w-xl">
                {pictures[current].alt[lang]}
              </p>
              <div className="flex gap-2">
                <button type="button" className="at-btn" data-tone="line" onClick={() => step(-1)}>
                  {galleryCopy.previous[lang]}
                </button>
                <button type="button" className="at-btn" data-tone="line" onClick={() => step(1)}>
                  {galleryCopy.next[lang]}
                </button>
                <button type="button" className="at-btn" data-tone="light" onClick={() => setIndex(null)}>
                  {galleryCopy.close[lang]}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
