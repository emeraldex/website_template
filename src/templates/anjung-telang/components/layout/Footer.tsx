import Link from 'next/link';
import { common } from '@/templates/anjung-telang/data/copy';
import { bookLink, directionsUrl, fullAddress, halalLabel, navLinks, route, site } from '@/templates/anjung-telang/data/site';
import { PackageNote } from '@/templates/gallery/PackageNote';
import { GoalLink } from '@/templates/anjung-telang/components/ui/GoalLink';
import { HoursTable } from '@/templates/anjung-telang/components/ui/HoursTable';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="at-boards">
      <div className="at-shell grid gap-x-16 gap-y-12 pb-10 pt-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:pt-20">
        <div>
          <h2 className="at-h3">{common.hours[lang]}</h2>
          <div className="mt-4">
            <HoursTable lang={lang} />
          </div>
        </div>
        <div>
          <h2 className="at-h3">{common.find[lang]}</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="max-w-[20rem]">{fullAddress}</p>
            <p>
              <GoalLink goal="directions" href={directionsUrl} target="_blank" rel="noopener noreferrer" className="at-link">
                {common.directions[lang]}
              </GoalLink>
            </p>
            <p>
              <GoalLink goal="call" href={site.contact.phone.href} className="at-link">
                {site.contact.phone.display}
              </GoalLink>
            </p>
            <p>
              <a href={`mailto:${site.contact.email}`} className="at-link">
                {site.contact.email}
              </a>
            </p>
          </address>
        </div>
        <nav aria-label={lang === 'ms' ? 'Pautan bawah' : 'Footer'}>
          <ul className="columns-2 gap-8 leading-loose lg:columns-1">
            {[...navLinks, bookLink].map((link) => (
              <li key={link.path}>
                <Link href={route(link.path, lang)} className="font-semibold hover:text-primary-soft hover:underline">
                  {link.label[lang]}
                </Link>
              </li>
            ))}
            {site.social.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary-soft hover:underline">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="at-shell flex flex-col gap-4 pb-24 text-[0.95rem] text-primary-soft">
        <p>
          <strong className="text-white">{halalLabel(lang)}.</strong> {site.halal[lang]}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <span>{common.demo[lang]}</span>
          <Link href={route('/behind', lang)} className="at-link">
            {common.behind[lang]}
          </Link>
          <Link href={route('/privacy', lang)} className="at-link">
            {common.privacy[lang]}
          </Link>
        </p>
        <PackageNote
          slug="anjung-telang"
          lang={lang}
          labelClassName="mr-1.5 inline-block bg-white px-2.5 py-0.5 font-bold text-primary"
          linkClassName="at-link whitespace-nowrap"
        />
      </div>
    </footer>
  );
}
