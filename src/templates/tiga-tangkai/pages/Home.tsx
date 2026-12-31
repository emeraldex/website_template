import Link from 'next/link';
import { TraceBox } from '@/templates/tiga-tangkai/components/forms/TraceLot';
import { Calendar } from '@/templates/tiga-tangkai/components/home/Calendar';
import { MillStory } from '@/templates/tiga-tangkai/components/home/MillStory';
import { PostCard } from '@/templates/tiga-tangkai/components/ui/PostCard';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { home } from '@/templates/tiga-tangkai/data/copy';
import { estates } from '@/templates/tiga-tangkai/data/estates';
import { posts } from '@/templates/tiga-tangkai/data/news';
import { askLink, route } from '@/templates/tiga-tangkai/data/site';
import { cx } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <MillStory lang={lang} />

      <section className="tt-shell py-20 lg:py-28">
        <h2 className="tt-h2">{home.calendarTitle[lang]}</h2>
        <p className="tt-lead mb-10 mt-4">{home.calendarText[lang]}</p>
        <Calendar lang={lang} />
      </section>

      <section className="bg-canvas-deep py-20 lg:py-28">
        <div className="tt-shell">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2 lg:items-end">
            <h2 className="tt-h2">{home.estatesTitle[lang]}</h2>
            <p className="tt-lead">{home.estatesText[lang]}</p>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:grid-rows-2">
            {estates.map((estate, i) => (
              <li key={estate.id} data-crop={estate.crop} className={cx('flex flex-col', i === 0 && 'md:col-span-2 lg:col-span-1 lg:row-span-2')}>
                <Link href={`${route('/estates', lang)}#${estate.id}`} className="group flex grow flex-col">
                  <Pic name={`estate-${estate.crop}`} alt={estate.picture[lang]} sizes={i === 0 ? '(max-width: 1023px) 92vw, 780px' : '(max-width: 767px) 92vw, 560px'} className={cx('rounded-md', i === 0 ? 'aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:grow' : 'aspect-[16/9]')} />
                  <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6">
                    <span className="font-serif text-[1.35rem] font-bold decoration-2 underline-offset-4 group-hover:underline">{estate.name}</span>
                    <span>
                      {estate.state[lang]}, {estate.size}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tt-seam">
        <div className="tt-shell grid gap-x-16 gap-y-8 pb-16 pt-20 lg:grid-cols-2 lg:items-center lg:pb-20 lg:pt-24">
          <div>
            <h2 className="tt-h2">{home.traceTitle[lang]}</h2>
            <p className="tt-lead mt-4">{home.traceText[lang]}</p>
          </div>
          <TraceBox lang={lang} />
        </div>
      </section>

      <section className="tt-shell py-20 lg:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 className="tt-h2">{home.newsTitle[lang]}</h2>
          <Link href={route('/news', lang)} className="tt-link py-2">
            {home.newsAll[lang]}
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} lang={lang} />
            </li>
          ))}
        </ul>
      </section>

      <AskBand lang={lang} />
    </>
  );
}

/** The last thing on most pages: a way to ask for a price. */
export function AskBand({ lang }: { lang: Lang }) {
  return (
    <section data-crop="padi" className="tt-ground overflow-hidden">
      <div className="tt-shell grid items-end gap-x-10 pt-16 lg:grid-cols-[6fr_5fr] lg:pt-24">
        <div className="pb-6 lg:pb-24">
          <h2 className="tt-h2 max-w-[14em]">{home.askTitle[lang]}</h2>
          <p className="tt-lead mt-4">{home.askText[lang]}</p>
          <Link href={route(askLink.path, lang)} className="tt-btn mt-8">
            {askLink.label[lang]}
          </Link>
        </div>
        <Pic name="pile-padi-1" alt="" sizes="(max-width: 1023px) 92vw, 560px" fit="contain" className="aspect-[15/8] w-full" />
      </div>
    </section>
  );
}
