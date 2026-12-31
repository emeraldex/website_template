import Link from 'next/link';
import { GoalLink } from '@/templates/tiga-tangkai/components/ui/GoalLink';
import { Mark } from '@/templates/tiga-tangkai/components/ui/Mark';
import { common } from '@/templates/tiga-tangkai/data/copy';
import { askLink, fullAddress, navLinks, route, site, traceLink } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { PackageNote } from '@/templates/gallery/PackageNote';

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="tt-dark">
      <div className="tt-shell grid gap-x-16 gap-y-12 pb-12 pt-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:pt-20">
        <div>
          <p className="flex items-center gap-3 font-serif text-2xl font-bold">
            <Mark className="h-10 w-10" />
            {site.name}
          </p>
          <p className="mt-4 max-w-[24rem]">{site.tagline[lang]}.</p>
        </div>
        <div>
          <h2 className="tt-h3">{common.office[lang]}</h2>
          <address className="mt-3 space-y-2 not-italic">
            <p className="max-w-[20rem]">{fullAddress}</p>
            <p className="max-w-[20rem]">{site.hours[lang]}</p>
            <p>
              <GoalLink goal="call" href={site.contact.phone.href} className="tt-link inline-block py-1">
                {site.contact.phone.display}
              </GoalLink>
              <br />
              <GoalLink goal="email" href={`mailto:${site.contact.email}`} className="tt-link inline-block py-1">
                {site.contact.email}
              </GoalLink>
            </p>
          </address>
        </div>
        <nav aria-label={lang === 'ms' ? 'Pautan bawah' : 'Footer'}>
          <ul className="columns-2 gap-8">
            {[...navLinks, traceLink, askLink].map((link) => (
              <li key={link.path}>
                <Link href={route(link.path, lang)} className="inline-block py-1.5 font-semibold underline-offset-4 hover:underline">
                  {link.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="tt-shell space-y-4 pb-24 text-[0.95rem] text-[#C9D3C8]">
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <span>{common.demo[lang]}</span>
          <Link href={route('/behind', lang)} className="tt-link">
            {common.behind[lang]}
          </Link>
          <Link href={route('/privacy', lang)} className="tt-link">
            {common.privacy[lang]}
          </Link>
        </p>
        <PackageNote slug="tiga-tangkai" lang={lang} labelClassName="mr-1.5 inline-block rounded bg-[#FFF7E3] px-2.5 py-0.5 font-bold text-[#14211B]" linkClassName="tt-link whitespace-nowrap" />
      </div>
    </footer>
  );
}
