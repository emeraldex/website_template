import Link from 'next/link';
import { weekHours } from '@/templates/sunny-side/data/hours';
import { fullAddress, mapsUrl, navLinks, site } from '@/templates/sunny-side/data/site';
import { summariseWeek } from '@/templates/sunny-side/lib/time';
import { EggMark, Wave } from '@/templates/sunny-side/components/ui/bits';
import { Check } from 'lucide-react';
import { PackageNote } from '@/templates/gallery/PackageNote';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

export function Footer() {
  const rows = summariseWeek(weekHours);
  return (
    <footer className="mt-20 text-canvas">
      <Wave fill="rgb(var(--ink))" />
      <div className="-mt-px bg-ink pb-28 pt-10 sm:pb-24">
        <div className="ss-shell grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-canvas bg-secondary">
                <EggMark className="h-10 w-10" />
              </span>
              <span className="font-serif text-3xl font-semibold text-secondary">{site.name}</span>
            </p>
            <p className="mt-4 max-w-xs text-lg">{site.tagline}</p>
            {/* TEMPLATE: keep only if `site.halal` is true for your kitchen. */}
            <p
              className="mt-4 inline-flex max-w-xs items-start gap-2 rounded-2xl border-2 px-3 py-2 text-sm font-semibold"
              style={{ borderColor: 'rgb(var(--mint))' }}
            >
              <span style={{ color: 'rgb(var(--mint))' }}>
                <Icon icon={Check} />
              </span>
              <span>
                <span className="font-bold" style={{ color: 'rgb(var(--mint))' }}>
                  {site.halalBadge}.
                </span>{' '}
                {site.halal}
              </span>
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-secondary">Hours</h2>
            <dl className="mt-3 space-y-1">
              {rows.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt className="font-bold">{row.days}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="font-serif text-xl text-secondary">Find us</h2>
            <address className="mt-3 not-italic leading-relaxed">
              {fullAddress}
              <br />
              <a className="underline decoration-2 underline-offset-4 hover:text-secondary" href={site.contact.phone.href}>
                {site.contact.phone.display}
              </a>
              <br />
              <a className="underline decoration-2 underline-offset-4 hover:text-secondary" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </address>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-bold text-secondary underline decoration-2 underline-offset-4"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div>
            <h2 className="font-serif text-xl text-secondary">Explore</h2>
            <ul className="mt-3 space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link className="font-bold hover:text-secondary hover:underline" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a className="font-bold hover:text-secondary hover:underline" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram {site.social.instagramHandle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ss-shell mt-12 text-sm text-[#B9BBCC]">
          © {site.established}–present {site.name}. A demo template: the cafe, address, menu, prices, halal statement and reviews are
          made up.
        </p>
        <div className="ss-shell mt-5">
          <PackageNote
            slug="sunny-side"
            className="text-[0.95rem] leading-relaxed"
            labelClassName="mr-1.5 inline-block rounded-full bg-secondary px-3 py-0.5 font-bold text-ink"
            linkClassName="whitespace-nowrap font-bold text-secondary underline decoration-2 underline-offset-4"
          />
        </div>
      </div>
    </footer>
  );
}
