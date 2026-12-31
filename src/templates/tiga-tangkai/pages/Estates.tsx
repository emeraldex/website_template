import Link from 'next/link';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { estatesPage as t } from '@/templates/tiga-tangkai/data/copy';
import { cropById } from '@/templates/tiga-tangkai/data/crops';
import { estates } from '@/templates/tiga-tangkai/data/estates';
import { malaysia, mapSize } from '@/templates/tiga-tangkai/data/map';
import { askLink, route } from '@/templates/tiga-tangkai/data/site';
import { cx } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

const pins = { padi: '#187A56', jagung: '#3A64E2', lada: '#C04A2C' } as const;

export function EstatesPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="jagung" className="!pb-0 lg:!pb-0">
        <svg viewBox={`-6 4 ${mapSize.w + 12} ${mapSize.h + 26}`} className="mt-8 block w-full" role="img" aria-label={t.map[lang]}>
          <path d={malaysia} fill="#FFF7E3" />
          {estates.map((estate) => (
            <g key={estate.id} transform={`translate(${estate.pin[0]} ${estate.pin[1]})`}>
              <circle r="9.5" fill={pins[estate.crop]} stroke="#FFF7E3" strokeWidth="3" />
              <circle r="11.8" fill="none" stroke="#14211B" strokeWidth="1.4" />
            </g>
          ))}
        </svg>
      </PageTop>
      <div className="tt-shell">
        <ul className="grid gap-x-8 gap-y-2 border-b py-6 sm:grid-cols-3 tt-rule">
          {estates.map((estate) => (
            <li key={estate.id} data-crop={estate.crop}>
              <a href={`#${estate.id}`} className="flex items-baseline gap-2.5 py-1.5 font-bold decoration-2 underline-offset-4 hover:underline">
                <span className="tt-dot" aria-hidden />
                <span>
                  {estate.name}, {estate.state[lang]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {estates.map((estate, i) => (
        <section key={estate.id} id={estate.id} data-crop={estate.crop} className="tt-shell scroll-mt-20 py-12 lg:py-16">
          <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr]">
            <Pic name={`estate-${estate.crop}`} alt={estate.picture[lang]} sizes="(max-width: 1023px) 92vw, 780px" className={cx('aspect-[16/10] rounded-md', i % 2 === 1 && 'lg:order-2')} />
            <div>
              <h2 className="tt-h2">{estate.name}</h2>
              <p className="tt-lead mt-1">
                {estate.state[lang]}, {cropById(estate.crop)?.name[lang].toLowerCase()}
              </p>
              <p className="mt-5">{estate.text[lang]}</p>
              <dl className="mt-6">
                {(
                  [
                    [t.size, estate.size],
                    [t.output, estate.output[lang]],
                    [t.mill, estate.mill[lang]],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label.en} className="tt-rule grid gap-x-6 border-t py-2.5 sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">{label[lang]}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={route(`/crops/${estate.crop}`, lang)} className="tt-link mt-4 inline-block py-2">
                {cropById(estate.crop)?.product[lang]}
              </Link>
            </div>
          </div>
        </section>
      ))}
      <section className="tt-seam mt-8">
        <div className="tt-shell flex flex-wrap items-center justify-between gap-x-12 gap-y-6 pb-14 pt-20">
          <div>
            <h2 className="tt-h2">{t.visitTitle[lang]}</h2>
            <p className="tt-lead mt-3">{t.visitText[lang]}</p>
          </div>
          <Link href={route(askLink.path, lang)} className="tt-btn">
            {t.visitLink[lang]}
          </Link>
        </div>
      </section>
    </>
  );
}
