import Link from 'next/link';
import { halalLabel, navLinks, site } from '@/templates/corner-house/data/site';
import { addressLines, cafes, mapLink } from '@/templates/corner-house/data/cafes';
import { summariseHours } from '@/templates/corner-house/lib/hours';
import { PackageNote } from '@/templates/gallery/PackageNote';
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  SparkIcon,
  CupIcon,
  TiktokIcon,
} from '@/templates/corner-house/components/icons';

const socials = [
  { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.social.tiktok, label: 'TikTok', Icon: TiktokIcon },
  { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-ink text-paper/85">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-primary-bright/50 text-primary-bright">
                <CupIcon className="h-6 w-6" />
              </span>
              <span className="font-serif text-xl text-paper">{site.name}</span>
            </div>
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-paper/70">
              {site.tagline} Pull up a chair — the coffee is on.
            </p>
            <p className="mt-4 max-w-xs rounded-tile border border-paper/20 px-4 py-3 text-[0.85rem] leading-relaxed text-paper/80">
              <span className="font-bold text-paper">{halalLabel()}.</span> {site.halal}
              {site.halalCertificate ? ` ${site.halalCertificate}.` : null}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="grid h-11 w-11 place-items-center rounded-full border border-paper/25 text-paper/80 transition-colors hover:border-secondary hover:text-secondary"
                >
                  <Icon className="h-[1.15rem] w-[1.15rem]" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="label text-secondary">Opening hours</h2>
            <div className="mt-5 space-y-5 text-[0.9rem]">
              {cafes.map((cafe) => (
                <div key={cafe.id}>
                  <h3 className="text-paper">{cafe.name}</h3>
                  <dl className="mt-1.5 space-y-1">
                    {summariseHours(cafe.hours).map((group) => (
                      <div key={group.days} className="flex items-baseline justify-between gap-4">
                        <dt className="text-paper/70">{group.days}</dt>
                        <dd className={group.hours === 'Closed' ? 'italic text-paper/50' : 'tabular-nums text-paper/90'}>
                          {group.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="label text-secondary">Find us</h2>
            <ul className="mt-5 space-y-4 text-[0.9rem]">
              {cafes.map((cafe) => (
                <li key={cafe.id} className="flex gap-3">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <a
                    href={mapLink(cafe)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-paper/80 transition-colors hover:text-secondary"
                  >
                    <span className="block text-paper">{cafe.name}</span>
                    {addressLines(cafe).slice(0, -1).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </a>
                </li>
              ))}
              {cafes.map((cafe) => (
                <li key={`${cafe.id}-phone`} className="flex gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <a href={`tel:${cafe.phone.href}`} className="text-paper/80 transition-colors hover:text-secondary">
                    {cafe.phone.display}
                    <span className="block text-[0.8rem] text-paper/55">{cafe.shortName}</span>
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <a href={`mailto:${site.contact.email}`} className="text-paper/80 transition-colors hover:text-secondary">
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex items-center gap-4" aria-hidden>
          <span className="h-px flex-1 bg-paper/15" />
          <SparkIcon className="h-6 w-6 text-secondary/70" />
          <span className="h-px flex-1 bg-paper/15" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-6 text-[0.82rem] text-paper/55 md:flex-row md:justify-between">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            © {site.established}–{new Date().getFullYear()} {site.name}. Made fresh, every
            day.
          </p>
        </div>

        <PackageNote
          slug="corner-house"
          className="mt-8 border-t border-paper/15 pb-10 pt-6 text-center text-[0.9rem] leading-relaxed text-paper/80"
          labelClassName="mr-1.5 inline-block rounded-full border border-secondary px-3 py-0.5 text-paper"
          linkClassName="whitespace-nowrap text-paper underline decoration-secondary underline-offset-4 hover:text-secondary"
        />
      </div>
    </footer>
  );
}
