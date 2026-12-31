import Link from 'next/link';
import { hours } from '@/templates/ember/data/hours';
import { addressLocality, fullAddress, halalLabel, mapUrl, navLinks, route, site } from '@/templates/ember/data/site';
import { formatRange } from '@/templates/ember/lib/hours';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';
import { PackageNote } from '@/templates/gallery/PackageNote';
import { FlameIcon } from '@/templates/ember/components/icons';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/10 bg-canvas-deep pb-28 pt-16 sm:pb-24">
      <div className="em-shell">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="em-label">Late-night espresso bar &amp; roastery</p>
            <p className="mt-4 max-w-sm text-lg leading-snug text-ink">
              {site.tagline} Beans roasted on site every Tuesday and Friday.
            </p>
            <p className="mt-5 max-w-sm border-l-2 border-primary pl-3 text-[0.92rem] leading-snug text-ink-soft">
              <span className="em-label mr-2 text-primary">{halalLabel()}</span>
              {site.halal}
              {site.halalCertificate ? ` ${site.halalCertificate}.` : null}
            </p>
            <OpenStatus className="mt-6" />
          </div>
          <div className="md:col-span-3">
            <h2 className="em-label text-ink">Find us</h2>
            <address className="mt-4 not-italic leading-relaxed text-ink-soft">
              {site.address.street}
              <br />
              {addressLocality}
            </address>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-4 text-ink-soft">
              <a className="hover:text-primary" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>
                {site.contact.phoneDisplay}
              </a>
              <br />
              <a className="hover:text-primary" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </p>
          </div>
          <div className="md:col-span-4">
            <h2 className="em-label text-ink">Hours</h2>
            <dl className="em-mono mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.82rem]">
              {hours.map((h) => (
                <div key={h.day} className="contents">
                  <dt className="text-ink-soft">{h.day.slice(0, 3)}</dt>
                  <dd className="text-ink">{formatRange(h)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-6">
          {[{ href: route('/'), label: 'Home' }, ...navLinks].map((link) => (
            <Link key={link.href} href={link.href} className="em-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink hover:text-primary">
              {link.label}
            </Link>
          ))}
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="em-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink hover:text-primary">
            Instagram {site.social.instagramHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <p aria-hidden className="mt-10 flex items-end gap-3 font-serif text-[22vw] uppercase leading-[0.78] text-ink/[0.06] md:text-[17vw]">
          Ember
          <FlameIcon className="mb-[2vw] h-[12vw] w-[12vw] text-primary/20" />
        </p>
        <p className="mt-6 text-[0.8rem] text-ink-soft">
          © {site.name}, est. {site.established} · {fullAddress}. A demo template: the business, address and
          products are fictional.
        </p>
        <PackageNote
          slug="ember"
          className="mt-6 border-t border-ink/10 pt-6 text-[0.92rem] leading-relaxed text-ink-soft"
          labelClassName="em-mono mr-2 inline-block rounded-full border border-primary px-3 py-1 text-[0.72rem] uppercase tracking-[0.12em] text-primary"
          linkClassName="whitespace-nowrap text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        />
      </div>
    </footer>
  );
}
