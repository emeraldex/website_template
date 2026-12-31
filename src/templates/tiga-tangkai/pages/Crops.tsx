import Link from 'next/link';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { SeasonNow } from '@/templates/tiga-tangkai/components/ui/SeasonNow';
import { common, cropsPage as t } from '@/templates/tiga-tangkai/data/copy';
import { cropById, crops } from '@/templates/tiga-tangkai/data/crops';
import { estateOf } from '@/templates/tiga-tangkai/data/estates';
import { askLink, route } from '@/templates/tiga-tangkai/data/site';
import { cx } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function CropsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="padi" />
      {crops.map((crop, i) => (
        <section key={crop.id} data-crop={crop.id} className={cx('tt-ground overflow-hidden', i === 0 && '!bg-none !bg-[#187A56]')}>
          <div className="tt-shell grid items-center gap-x-10 gap-y-2 py-12 md:grid-cols-2">
            <Pic name={`stalk-${crop.id}`} alt={crop.picture[lang]} sizes="(max-width: 767px) 92vw, 600px" fit="contain" className={cx('aspect-[7/5]', i % 2 === 1 && 'md:order-2')} />
            <div>
              <h2 className="tt-h1">{crop.name[lang]}</h2>
              <p className="tt-lead mt-3">{crop.line[lang]}</p>
              <p className="mt-6 font-semibold">{crop.grades.map((grade) => grade.name[lang]).join(', ')}</p>
              <Link href={route(`/crops/${crop.id}`, lang)} className="tt-btn mt-6">
                {t.open[lang]}
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export function CropPage({ id, lang }: { id: CropId; lang: Lang }) {
  const crop = cropById(id);
  const estate = estateOf(id);
  if (!crop || !estate) return null;
  return (
    <div data-crop={id}>
      <div data-tt-ground className="tt-ground overflow-hidden">
        <div className="tt-shell grid items-center gap-x-8 pb-10 pt-28 md:grid-cols-[5fr_6fr] lg:pt-32">
          <div>
            <h1 className="tt-h1">{crop.product[lang]}</h1>
            <p className="tt-lead mt-5 !max-w-[27em]">{crop.about[lang]}</p>
            <div className="mt-6 border-l-[3px] border-[#F7BE2E] pl-4">
              <p className="font-bold">{t.season[lang]}</p>
              <SeasonNow crop={id} lang={lang} />
            </div>
          </div>
          <Pic name={`stalk-${id}`} alt={crop.picture[lang]} sizes="(max-width: 767px) 92vw, 720px" fit="contain" priority className="aspect-[7/5]" />
        </div>
      </div>

      <section className="tt-shell py-16 lg:py-24">
        <h2 className="tt-h2">{common.grades[lang]}</h2>
        <ul className="mt-10 space-y-14 lg:space-y-20">
          {crop.grades.map((grade, i) => (
            <li key={grade.name.en} id={grade.name.en.toLowerCase().replace(/\W+/g, '-')} className="grid items-center gap-x-14 gap-y-6 lg:grid-cols-[5fr_6fr]">
              <div className="tt-ground overflow-hidden rounded-md">
                <Pic name={`pile-${id}-${i}`} alt="" sizes="(max-width: 1023px) 92vw, 560px" fit="contain" className="aspect-[15/8]" />
              </div>
              <div>
                <h3 className="font-serif text-[1.9rem] font-bold leading-tight">{grade.name[lang]}</h3>
                <p className="mt-2 max-w-[34em]">{grade.use[lang]}</p>
                <dl className="mt-5 max-w-xl">
                  {[...grade.spec, { label: common.packs, value: { en: grade.packs, ms: grade.packs } }].map((row) => (
                    <div key={row.label.en} className="tt-rule flex justify-between gap-6 border-t py-2.5">
                      <dt>{row.label[lang]}</dt>
                      <dd className="text-right font-semibold tabular-nums">{row.value[lang]}</dd>
                    </div>
                  ))}
                </dl>
                <Link href={`${route(askLink.path, lang)}?crop=${id}&grade=${i}`} className="tt-btn mt-5">
                  {t.askGrade[lang]}
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-ink-soft">{lang === 'ms' ? 'Spesifikasi ini ialah angka contoh.' : 'These specifications are sample figures.'}</p>
      </section>

      <section className="bg-canvas-deep">
        <div className="tt-shell grid gap-x-16 gap-y-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="tt-h2">{t.steps[lang]}</h2>
            <ol className="mt-8">
              {crop.steps.map((step, i) => (
                <li key={step.title.en} className="tt-rule grid grid-cols-[2.6rem_1fr] border-t py-4">
                  <span className="font-serif text-[1.5rem] font-bold leading-tight" style={{ color: 'var(--g)' }}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{step.title[lang]}</span>
                    {step.text[lang]}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="tt-h2">{t.grown[lang]}</h2>
            <Link href={`${route('/estates', lang)}#${estate.id}`} className="group mt-8 block">
              <Pic name={`estate-${id}`} alt={estate.picture[lang]} sizes="(max-width: 1023px) 92vw, 620px" className="aspect-[16/10] rounded-md" />
              <span className="mt-3 block font-serif text-[1.35rem] font-bold decoration-2 underline-offset-4 group-hover:underline">
                {estate.name}, {estate.state[lang]}
              </span>
              <span className="block">{estate.output[lang]}</span>
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label={t.others[lang]} className="grid md:grid-cols-2">
        {crops
          .filter((other) => other.id !== id)
          .map((other) => (
            <Link key={other.id} href={route(`/crops/${other.id}`, lang)} data-crop={other.id} className="tt-ground group block overflow-hidden">
              <span className="tt-shell flex items-center justify-between gap-4 !max-w-none py-6">
                <span className="tt-h2 font-serif font-bold decoration-[3px] underline-offset-[0.18em] group-hover:underline">{other.product[lang]}</span>
                <Pic name={`stalk-${other.id}`} alt="" sizes="320px" fit="contain" className="aspect-[7/5] w-1/2 max-w-[18rem] shrink-0" />
              </span>
            </Link>
          ))}
      </nav>
    </div>
  );
}
