import { GatheringForm } from '@/templates/anjung-telang/components/forms/GatheringForm';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { gather } from '@/templates/anjung-telang/data/copy';
import { gatherings } from '@/templates/anjung-telang/data/gatherings';
import { cx } from '@/templates/anjung-telang/lib/format';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function GatheringsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={gather.title} intro={gather.intro} lang={lang} />
      <div className="space-y-16 pb-20 lg:space-y-24 lg:pb-28">
        {gatherings.map((g, i) => (
          <section key={g.id} id={g.id} className="relative">
            <Pic name={g.image} lang={lang} className={cx('at-open aspect-[8/5] w-full object-cover lg:aspect-[2/1] lg:w-[74%]', i % 2 === 1 && 'lg:ml-auto')} />
            <div className={cx('relative bg-canvas px-5 pt-7 sm:px-8 lg:absolute lg:-bottom-px lg:w-[42%] lg:p-10 lg:pb-2', i % 2 ? 'lg:left-0 lg:pl-[max(3.5rem,calc((100vw-84rem)/2+3.5rem))]' : 'lg:right-0 lg:pr-[max(3.5rem,calc((100vw-84rem)/2+3.5rem))]')}>
              <h2 className="at-h2">{g.name[lang]}</h2>
              <p className="mt-3 text-[1.15rem] font-semibold text-secondary">
                {g.guests[lang]}, {g.price[lang]}
              </p>
              <p className="mt-3">{g.about[lang]}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-secondary">
                {[...g.includes, g.where].map((line) => (
                  <li key={line.en}>{line[lang]}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <section className="bg-canvas-deep">
        <div className="at-shell grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[5fr_7fr] lg:py-24">
          <div>
            <h2 className="at-h2">{gather.formTitle[lang]}</h2>
            <p className="mt-5 max-w-md">{gather.terms[lang]}</p>
          </div>
          <GatheringForm lang={lang} />
        </div>
      </section>
    </>
  );
}
