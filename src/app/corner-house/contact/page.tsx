import type { Metadata } from 'next';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TiktokIcon,
} from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';
import { addressLines, cafes, mapEmbed, mapLink } from '@/templates/corner-house/data/cafes';
import { summariseHours } from '@/templates/corner-house/lib/hours';

export const metadata: Metadata = {
  title: 'Visit Us',
  description: `Find ${cafes.map((cafe) => cafe.name).join(' and ')} in ${site.contact.area}, ${site.contact.city} — addresses, opening hours, phone and directions.`,
  alternates: { canonical: route('/contact') },
  openGraph: {
    title: `Visit us · ${site.name}`,
    description: `Two cafes in ${site.contact.area}, ${site.contact.city}.`,
    url: `${site.url}${route('/contact')}`,
  },
};

const channels = [
  {
    Icon: MailIcon,
    label: 'Write to us',
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    note: 'Private hire, press, lost cardigans.',
  },
  {
    Icon: InstagramIcon,
    label: 'Message us',
    value: site.social.instagramHandle,
    href: site.social.instagram,
    note: 'We answer DMs between sittings.',
  },
];

const socials = [
  { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.social.tiktok, label: 'TikTok', Icon: TiktokIcon },
  { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Visit us"
        title={`Two cafes in ${site.contact.area}`}
        intro="Two cafes, one warm welcome. Pick the one that suits your day."
        motif="mug"
      />

      {/* ------------------------------------------------ details + map */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight">Where and when</h2>
            <SectionDivider motif="spark" className="mt-5 max-w-xs" />

            <ul className="mt-8 space-y-8">
              {cafes.map((cafe) => (
                <li key={cafe.id} className="flex gap-4">
                  <PinIcon className="mt-1 h-5 w-5 shrink-0 text-secondary-deep" />
                  <div>
                    <h3 className="font-serif text-[1.35rem] leading-snug">{cafe.name}</h3>
                    <address className="mt-2 not-italic leading-relaxed text-ink-soft">
                      {addressLines(cafe).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={`tel:${cafe.phone.href}`}
                      className="mt-3 inline-flex items-center gap-2 text-ink underline decoration-secondary/60 underline-offset-4 hover:text-primary-deep"
                    >
                      <PhoneIcon className="h-4 w-4 text-secondary-deep" />
                      {cafe.phone.display}
                    </a>
                    <div className="mt-3 flex gap-2 text-[0.92rem]">
                      <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary-deep" />
                      <dl className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-0.5">
                        {summariseHours(cafe.hours).map((group) => (
                          <div key={group.days} className="contents">
                            <dt className="text-ink-soft">{group.days}</dt>
                            <dd className={group.hours === 'Closed' ? 'italic text-ink-soft' : 'tabular-nums'}>
                              {group.hours}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <ButtonLink
                      href={mapLink(cafe)}
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Get directions<span className="sr-only"> to {cafe.name}</span>
                    </ButtonLink>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            {cafes.map((cafe) => (
              <figure
                key={cafe.id}
                className="relative overflow-hidden rounded-card border border-secondary/30 shadow-soft"
              >
                <iframe
                  title={`Map showing ${cafe.name}`}
                  src={mapEmbed(cafe)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[18rem] w-full grayscale-[0.25] sepia-[0.15] lg:h-[20rem]"
                />
                <figcaption className="pointer-events-none absolute left-3 top-3 rounded-full border border-secondary/40 bg-paper/95 px-3 py-1 text-[0.75rem] text-ink shadow-soft">
                  {cafe.name}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ channels */}
      <section className="section border-t border-secondary/20 bg-canvas-deep/50">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-secondary-deep">Say hello</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.5rem]">
              However suits you best
            </h2>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
            {channels.map(({ Icon, label, value, href, note }, index) => (
              <Reveal key={label} delay={index * 0.08} as="div">
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="plate group flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-secondary/35 bg-canvas-deep/60 text-secondary-deep">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 label text-secondary-deep">{label}</h3>
                  <p className="mt-2 font-serif text-[1.25rem] transition-colors group-hover:text-primary-deep">
                    {value}
                  </p>
                  <p className="mt-2 text-[0.88rem] text-ink-soft">{note}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <p className="label text-secondary-deep">Follow along</p>
            <div className="mt-5 flex justify-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="grid h-12 w-12 place-items-center rounded-full border border-secondary/35 bg-paper text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:text-primary-deep"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ CTA */}
      <section className="section">
        <div className="shell">
          <Reveal className="plate p-10 text-center sm:p-14">
            <h2 className="text-3xl leading-tight sm:text-[2.3rem]">Planning a celebration?</h2>
            <p className="mx-auto mt-4 max-w-lg text-ink-soft">
              Book a private event at either cafe: birthdays, showers, team lunches and family
              gatherings. For everything else, just walk in.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={route('/reservations')} size="lg">
                Book an Event
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
