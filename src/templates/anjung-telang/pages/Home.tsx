import Link from 'next/link';
import { Hero } from '@/templates/anjung-telang/components/home/Hero';
import { HousePlan } from '@/templates/anjung-telang/components/home/HousePlan';
import { Lime } from '@/templates/anjung-telang/components/home/Lime';
import { GoalLink } from '@/templates/anjung-telang/components/ui/GoalLink';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { common, home } from '@/templates/anjung-telang/data/copy';
import { posts } from '@/templates/anjung-telang/data/journal';
import { directionsUrl, fullAddress, route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function Home({ lang }: { lang: Lang }) {
  const [lead, ...rest] = posts;
  return (
    <>
      <Hero lang={lang} />
      <HousePlan lang={lang} />
      <Lime lang={lang} />

      <section className="relative">
        <Pic name="long-table" lang={lang} className="at-open h-[62vw] max-h-[44rem] min-h-[22rem] w-full object-cover" />
        <div className="at-shell">
          <div className="relative -mt-20 max-w-2xl bg-canvas pb-4 pr-6 pt-9 sm:-mt-32 sm:pr-14 sm:pt-12">
            <h2 className="at-h2">{home.gatherTitle[lang]}</h2>
            <p className="at-lead mt-5">{home.gatherText[lang]}</p>
            <Link href={route('/gatherings', lang)} className="at-btn mt-8">
              {home.gatherLink[lang]}
            </Link>
          </div>
        </div>
      </section>

      <section className="at-shell py-20 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="at-h2">{home.journalTitle[lang]}</h2>
          <Link href={route('/journal', lang)} className="at-link">
            {home.journalAll[lang]}
          </Link>
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <Link href={route(`/journal/${lead.slug}`, lang)} className="group block">
            <Pic name={lead.image} lang={lang} alt="" className="aspect-[8/5] w-full object-cover" />
            <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.25rem)] group-hover:text-secondary">{lead.title[lang]}</h3>
            <p className="mt-3 max-w-xl">{lead.summary[lang]}</p>
          </Link>
          <ul className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((post) => (
              <li key={post.slug}>
                <Link href={route(`/journal/${post.slug}`, lang)} className="group grid gap-4 lg:grid-cols-[11rem_1fr] lg:gap-6">
                  <Pic name={post.image} lang={lang} alt="" className="aspect-[8/5] w-full object-cover lg:aspect-square" />
                  <div>
                    <h3 className="at-h3 group-hover:text-secondary">{post.title[lang]}</h3>
                    <p className="mt-2 text-[1rem]">{post.summary[lang]}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-canvas-deep">
        <div className="at-shell grid items-center gap-x-16 gap-y-8 py-14 md:grid-cols-[3fr_4fr]">
          <Pic name="stair" lang={lang} className="at-open aspect-[4/5] max-h-[34rem] w-full object-cover" />
          <div>
            <h2 className="at-h2">{home.visitTitle[lang]}</h2>
            <p className="at-lead mt-5">{fullAddress}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <GoalLink goal="directions" href={directionsUrl} target="_blank" rel="noopener noreferrer" className="at-btn">
                {common.directions[lang]}
              </GoalLink>
              <GoalLink goal="directions" href={directionsUrl} target="_blank" rel="noopener noreferrer" className="at-link">
                {common.reviews[lang]}
              </GoalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
