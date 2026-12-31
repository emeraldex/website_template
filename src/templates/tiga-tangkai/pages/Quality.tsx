import { TraceBox } from '@/templates/tiga-tangkai/components/forms/TraceLot';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { checks, common, home, measures, qualityPage as t, waste } from '@/templates/tiga-tangkai/data/copy';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { AskBand } from '@/templates/tiga-tangkai/pages/Home';

export function QualityPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="lada" />
      <section className="tt-shell py-16 lg:py-24">
        <h2 className="tt-h2">{t.checks[lang]}</h2>
        <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {checks.map((item, i) => (
            <li key={item.title.en} className="tt-rule border-t-2 !border-current pt-4">
              <h3 className="tt-h3">
                {i + 1}. {item.title[lang]}
              </h3>
              <p className="mt-2">{item.text[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="tt-seam">
        <div className="tt-shell grid gap-x-16 gap-y-8 pb-14 pt-16 lg:grid-cols-2 lg:items-center lg:pb-16 lg:pt-20">
          <div>
            <h2 className="tt-h2">{home.traceTitle[lang]}</h2>
            <p className="tt-lead mt-4">{home.traceText[lang]}</p>
          </div>
          <TraceBox lang={lang} />
        </div>
      </section>

      <section className="tt-shell grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[5fr_6fr] lg:items-center lg:py-24">
        <Pic name="estate-lada" alt="" sizes="(max-width: 1023px) 92vw, 560px" className="aspect-[4/3] rounded-md lg:aspect-[4/5]" />
        <div>
          <h2 className="tt-h2">{t.wasteTitle[lang]}</h2>
          <dl className="mt-8">
            {waste.map((item) => (
              <div key={item.title.en} className="tt-rule grid gap-x-8 border-t py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold">{item.title[lang]}</dt>
                <dd>{item.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-canvas-deep">
        <div className="tt-shell py-16 lg:py-24">
          <h2 className="tt-h2">{t.measureTitle[lang]}</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-3 pr-6 font-semibold">{t.measure[lang]}</th>
                  {measures.years.map((year) => (
                    <th key={year} scope="col" className="py-3 pl-6 text-right font-semibold">{year}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {measures.rows.map((row) => (
                  <tr key={row.label.en} className="tt-rule border-b">
                    <th scope="row" className="py-3.5 pr-6 font-normal">{row.label[lang]}</th>
                    {row.values.map((value, i) => (
                      <td key={measures.years[i]} className={i === row.values.length - 1 ? 'whitespace-nowrap py-3.5 pl-6 text-right font-bold' : 'whitespace-nowrap py-3.5 pl-6 text-right'}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-ink-soft">{common.sample[lang]}.</p>
          <h2 className="tt-h2 mt-16">{t.certTitle[lang]}</h2>
          <p className="tt-lead mt-4">{t.certText[lang]}</p>
        </div>
      </section>
      <AskBand lang={lang} />
    </>
  );
}
