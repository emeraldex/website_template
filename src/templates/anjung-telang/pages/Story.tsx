import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { story } from '@/templates/anjung-telang/data/copy';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function StoryPage({ lang }: { lang: Lang }) {
  const [first, ...others] = story.parts;
  return (
    <>
      <div className="relative">
        <Pic name="house-morning" lang={lang} priority className="h-[56vw] max-h-[40rem] min-h-[19rem] w-full object-cover object-[50%_70%]" />
        <div className="at-shell">
          <div className="relative -mt-14 max-w-4xl bg-canvas pr-4 pt-9 sm:-mt-28 sm:pr-14 sm:pt-12">
            <h1 className="at-h1">{story.title[lang]}</h1>
            <p className="at-lead mt-6">{story.lead[lang]}</p>
          </div>
        </div>
      </div>

      <section className="at-shell grid items-center gap-x-20 gap-y-8 pt-20 md:grid-cols-[4fr_6fr] lg:pt-28">
        <Pic name={first.image} lang={lang} className="at-open aspect-[4/5] w-full object-cover" />
        <div>
          <h2 className="at-h2">{first.title[lang]}</h2>
          <p className="at-lead mt-5">{first.text[lang]}</p>
        </div>
      </section>

      <div className="at-shell grid gap-x-12 gap-y-14 py-20 md:grid-cols-2 lg:py-28">
        {others.map((part, i) => (
          <section key={part.image} className={i === 1 ? 'md:mt-28' : undefined}>
            <Pic name={part.image} lang={lang} className="at-open aspect-[8/5] w-full object-cover" />
            <h2 className="mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)]">{part.title[lang]}</h2>
            <p className="mt-3 max-w-xl">{part.text[lang]}</p>
          </section>
        ))}
      </div>

      <section className="at-boards">
        <div className="at-shell grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[4fr_7fr] lg:py-24">
          <h2 className="at-h2">{story.promiseTitle[lang]}</h2>
          <ul>
            {story.promises.map((line) => (
              <li key={line.en} className="at-rule border-b py-5 font-serif text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-snug first:pt-0 last:border-b-0">
                {line[lang]}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
