import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { common, companyPage as t, deals, facts, governance, timeline } from '@/templates/tiga-tangkai/data/copy';
import { estates } from '@/templates/tiga-tangkai/data/estates';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { AskBand } from '@/templates/tiga-tangkai/pages/Home';

export function CompanyPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="padi" />
      <Pic name="estate-padi" alt={estates[0].picture[lang]} sizes="100vw" className="aspect-[4/3] sm:aspect-[21/8]" />
      <section className="tt-shell grid gap-x-16 gap-y-14 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
        <div>
          <h2 className="tt-h2">{t.timeline[lang]}</h2>
          <ol className="mt-8">
            {timeline.map((item) => (
              <li key={item.year} className="tt-rule grid grid-cols-[5rem_1fr] items-baseline border-t py-4 sm:grid-cols-[7rem_1fr]">
                <span className="font-serif text-[1.5rem] font-bold">{item.year}</span>
                <span>{item.text[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="tt-h2">{t.factsTitle[lang]}</h2>
          <dl className="mt-8">
            {facts.map((item) => (
              <div key={item.label.en} className="tt-rule flex items-baseline justify-between gap-6 border-t py-4">
                <dt>{item.label[lang]}</dt>
                <dd className="text-right font-serif text-[1.35rem] font-bold tabular-nums">{item.value[lang]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-ink-soft">{common.sample[lang]}.</p>
        </div>
      </section>
      <section data-crop="lada" className="tt-ground">
        <div className="tt-shell py-16 lg:py-24">
          <h2 className="tt-h2">{t.dealTitle[lang]}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {deals.map((item) => (
              <div key={item.title.en}>
                <dt className="tt-h3 font-serif font-bold">{item.title[lang]}</dt>
                <dd className="mt-3">{item.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="tt-shell py-16 lg:py-24">
        <h2 className="tt-h2">{t.runTitle[lang]}</h2>
        <dl className="mt-8 max-w-4xl">
          {governance.map((item) => (
            <div key={item.title.en} className="tt-rule grid gap-x-8 border-t py-5 sm:grid-cols-[14rem_1fr]">
              <dt className="tt-h3 font-serif font-bold">{item.title[lang]}</dt>
              <dd className="mt-1 sm:mt-0">{item.text[lang]}</dd>
            </div>
          ))}
        </dl>
      </section>
      <AskBand lang={lang} />
    </>
  );
}
