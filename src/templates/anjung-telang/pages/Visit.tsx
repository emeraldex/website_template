import Link from 'next/link';
import { GoalLink } from '@/templates/anjung-telang/components/ui/GoalLink';
import { HoursTable } from '@/templates/anjung-telang/components/ui/HoursTable';
import { OpenStatus } from '@/templates/anjung-telang/components/ui/OpenStatus';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { common, visit } from '@/templates/anjung-telang/data/copy';
import { bookLink, directionsUrl, fullAddress, route, site } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function VisitPage({ lang }: { lang: Lang }) {
  return (
    <>
      <div className="grid lg:min-h-[38rem] lg:grid-cols-2">
        <Pic name="louvres" lang={lang} priority className="h-[70vw] w-full object-cover lg:absolute lg:h-[38rem] lg:w-1/2" />
        <div className="flex flex-col justify-center px-5 pb-6 pt-12 sm:px-10 lg:col-start-2 lg:py-16 lg:pl-16 lg:pr-[max(3.5rem,calc((100vw-84rem)/2+3.5rem))]">
          <h1 className="at-h1">{visit.title[lang]}</h1>
          <p className="at-lead mt-5">{visit.intro[lang]}</p>
          <p className="mt-6 font-semibold">{fullAddress}</p>
          <OpenStatus lang={lang} className="mt-1 font-semibold text-secondary" />
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <GoalLink goal="directions" href={directionsUrl} target="_blank" rel="noopener noreferrer" className="at-btn">
              {common.directions[lang]}
            </GoalLink>
            <Link href={route(bookLink.path, lang)} className="at-link">
              {bookLink.label[lang]}
            </Link>
          </div>
        </div>
      </div>

      <div className="at-shell grid gap-x-20 gap-y-12 py-16 md:grid-cols-2 lg:py-24">
        <section>
          <h2 className="at-h2">{common.hours[lang]}</h2>
          <div className="mt-6">
            <HoursTable lang={lang} />
          </div>
        </section>
        <section>
          <h2 className="at-h2">{visit.contact[lang]}</h2>
          <ul className="mt-6 space-y-4 text-[1.1rem]">
            <li>
              <GoalLink goal="call" href={site.contact.phone.href} className="at-link">
                {common.call[lang]}, {site.contact.phone.display}
              </GoalLink>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="at-link">
                {site.contact.email}
              </a>
            </li>
            <li>
              <GoalLink goal="directions" href={directionsUrl} target="_blank" rel="noopener noreferrer" className="at-link">
                {common.reviews[lang]}
              </GoalLink>
            </li>
            {site.social.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="at-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-canvas-deep">
        <div className="at-shell grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[4fr_7fr] lg:py-24">
          <h2 className="at-h2">{visit.facilitiesTitle[lang]}</h2>
          <dl>
            {visit.facilities.map((item) => (
              <div key={item.q.en} className="at-rule border-b py-5 first:pt-0 last:border-b-0">
                <dt className="font-serif text-[1.25rem] font-semibold tracking-tight">{item.q[lang]}</dt>
                <dd className="mt-1.5 max-w-2xl">{item.a[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
