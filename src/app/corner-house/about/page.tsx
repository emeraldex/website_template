import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SparkIcon, MugIcon, CupIcon } from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';

/** TEMPLATE: the story, timeline and values below are demo copy — replace with the owner's own. */
export const metadata: Metadata = {
  title: 'Our Story',
  description:
    `How ${site.name} grew from a small coffee counter into two neighbourhood cafes in ${site.contact.city}.`,
  alternates: { canonical: route('/about') },
  openGraph: {
    title: `Our story · ${site.name}`,
    description: 'A small coffee counter, a lot of early mornings, and a neighbourhood that kept coming back.',
    url: `${site.url}${route('/about')}`,
  },
};

const milestones = [
  {
    year: '2014',
    title: 'Opening day',
    body: 'A coffee machine, a small counter, twelve seats and a handful of pastries baked in a borrowed oven.',
  },
  {
    year: '2016',
    title: 'Our own oven',
    body: 'We started baking everything ourselves, every morning. The croissants have been on the menu ever since.',
  },
  {
    year: '2019',
    title: 'A second home',
    body: 'Our kitchen opened a few doors down, with room for proper lunches and bigger tables.',
  },
  {
    year: '2021',
    title: 'Staying open',
    body: 'A hard year. Our regulars kept coming in for takeaway coffee and lunch, and we will not forget it.',
  },
  {
    year: '2026',
    title: 'Still here',
    body: 'Two cafes, one team, and a lot of familiar faces at the counter every morning.',
  },
];

const values = [
  {
    Icon: CupIcon,
    title: 'Made with care',
    body: 'We source good ingredients and good coffee, and we take the time to make things properly.',
  },
  {
    Icon: SparkIcon,
    title: 'Fresh every day',
    body: 'Pastries in the morning, cakes by mid-morning. When something sells out, it sells out — we would rather that than serve yesterday’s.',
  },
  {
    Icon: MugIcon,
    title: 'Everyone is welcome',
    body: 'Stay for five minutes or three hours. Bring friends, bring the kids, bring your laptop.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Our story"
        title="From a small counter to a neighbourhood favourite"
        intro="We are an independent cafe and bakery that believes good coffee, fresh food and a warm welcome make a neighbourhood better."
        motif="cup"
      />

      {/* ------------------------------------------------ opening story */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="prose-story dropcap">
              <p>
                We started with a simple idea: a neighbourhood deserves a place where the coffee
                is good, the food is made from scratch and nobody minds if you stay a while.
              </p>
              <p>
                A small space came up in {site.contact.city} — a dozen seats, a counter and a
                window onto the street — and we opened the doors with a coffee machine and a
                tray of pastries.
              </p>
              <p>
                That was {site.established}. The menu has grown, the team has grown and there is
                a second cafe now, but the idea is the same.
              </p>
            </div>

            <SectionDivider motif="spark" className="mt-10 max-w-sm" />

            <p className="mt-8 font-serif text-[1.3rem] italic leading-relaxed text-primary-deep">
              “We just wanted to make the kind of place we would want to go to every day.”
            </p>
            <p className="mt-3 text-[0.82rem] uppercase tracking-wide text-ink-soft">
              The founders
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-secondary/30 shadow-soft">
                <Image
                  src="/images/corner-house/about-shelves.svg"
                  alt="Wall shelves stocked with coffee bags, jars, cups and a plant"
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-secondary/30 shadow-soft">
                <Image
                  src="/images/corner-house/about-corner.svg"
                  alt="A window seat corner with a small table, two chairs and a plant"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ timeline */}
      <section className="section border-y border-secondary/20 bg-canvas-deep/50">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-secondary-deep">Our journey</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">How we got here</h2>
          </Reveal>

          <ol className="relative mx-auto mt-14 max-w-3xl">
            <span
              className="absolute left-[1.35rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-secondary/30 sm:block"
              aria-hidden
            />
            {milestones.map((milestone, index) => (
              <Reveal key={milestone.year} delay={index * 0.06} as="li">
                <div className="relative flex gap-6 pb-10 sm:gap-8">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-secondary/40 bg-paper font-serif text-[0.78rem] text-secondary-deep">
                    {milestone.year.slice(2)}
                  </span>
                  <div className="pt-1.5">
                    <p className="label text-secondary-deep">{milestone.year}</p>
                    <h3 className="mt-2 font-serif text-[1.4rem] leading-snug">{milestone.title}</h3>
                    <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
                      {milestone.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ values */}
      <section className="section">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-secondary-deep">What we believe</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">Three things we care about</h2>
            <SectionDivider motif="mug" className="mx-auto mt-8 max-w-[14rem]" />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {values.map(({ Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.08} as="div">
                <div className="plate h-full p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-secondary/35 bg-canvas-deep/70 text-secondary-deep">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl leading-snug">{title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ closing CTA */}
      <section className="section pt-0">
        <div className="shell">
          <Reveal className="plate p-10 text-center sm:p-14">
            <CupIcon className="mx-auto h-12 w-12 text-secondary-deep" />
            <h2 className="mt-6 text-3xl leading-tight sm:text-[2.4rem]">
              Come and say hello.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-ink-soft">
              The best way to get to know us is over a coffee. We would love to see you at
              either of our cafes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={route('/cafes')} size="lg">
                Visit our cafes
              </ButtonLink>
              <ButtonLink href={route('/reservations')} size="lg" variant="outline">
                Book an Event
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
