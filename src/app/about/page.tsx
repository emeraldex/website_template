import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { SprigIcon, TeacupIcon, TeapotIcon } from '@/components/icons';
import { site } from '@/data/site';

/** TEMPLATE: the story, timeline and values below are demo copy — replace with the owner's own. */
export const metadata: Metadata = {
  title: 'Our Story',
  description:
    `How ${site.name} grew from one lidless flea-market teapot into a hundred and forty-eight of them, and a room in ${site.contact.city} that smells permanently of scones.`,
  alternates: { canonical: '/about' },
  openGraph: {
    title: `Our story · ${site.name}`,
    description: 'One chipped teapot, a decade of Sunday markets, and a very small kitchen.',
    url: `${site.url}/about`,
  },
};

const milestones = [
  {
    year: '2013',
    title: 'The lidless one',
    body: 'A rose-patterned teapot at a Sunday flea market, bought for eight ringgit and no good reason.',
  },
  {
    year: '2014',
    title: 'A room off the lane',
    body: 'Twenty-two seats, four shelves, a secondhand oven that only worked if you spoke kindly to it.',
  },
  {
    year: '2018',
    title: 'The trolley arrives',
    body: 'A neighbour was closing her bakery and offered us her cake trolley. It has squeaked ever since.',
  },
  {
    year: '2021',
    title: 'Notes by the till',
    body: 'A quiet, hard year. Regulars kept coming in for a scone and a pot to share, and left thank-you notes tucked under the till. We kept every one.',
  },
  {
    year: '2026',
    title: 'One hundred and forty-eight',
    body: 'Every pot on the shelf still pours. Most were gifts. A few came home in hand luggage.',
  },
];

const values = [
  {
    Icon: TeapotIcon,
    title: 'Everything pours',
    body: 'Ornaments gather dust. Our teapots are on the shelf because they still work — ask and we will brew in one.',
  },
  {
    Icon: SprigIcon,
    title: 'Baked here, that morning',
    body: 'Scones at eight, cakes by ten. When something runs out, it runs out. We would rather that than yesterday.',
  },
  {
    Icon: TeacupIcon,
    title: 'Nobody gets hurried',
    body: 'You can nurse one pot for two hours. That is not a loophole, it is the entire point of the place.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Our story"
        title="One chipped teapot, then a hundred and forty-seven more"
        intro="We are a small English-style tea room with a slightly unreasonable collection habit and strong opinions about clotted cream."
        motif="teapot"
      />

      {/* ------------------------------------------------ opening story */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="prose-story dropcap">
              <p>
                Our founder was not looking for a teapot. The plan was a bookcase from a flea
                market in the rain; what came home was a rose-patterned pot missing its lid. It
                sat on a kitchen shelf for a year, entirely useless and quietly insistent.
              </p>
              <p>
                By the time there were thirty of them, the kitchen had run out of shelves and the
                flat had run out of patience. A room came up off a lane in {site.contact.city} —
                twenty-two seats, a temperamental oven, good afternoon light — and the pots moved
                in first.
              </p>
              <p>
                We opened in {site.established} with four things on the menu and a hand-written
                sign. The menu has grown. The sign is still there, behind the till, a bit faded.
              </p>
            </div>

            <SectionDivider motif="sprig" className="mt-10 max-w-sm" />

            <p className="mt-8 font-serif text-[1.3rem] italic leading-relaxed text-jade-deep">
              “Everything on these shelves belonged to somebody else first. We just keep it warm.”
            </p>
            <p className="mt-3 text-[0.82rem] uppercase tracking-wide text-ink-soft">
              The founder — owner, dishwasher, teapot apologist
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-plate border border-sage/30 shadow-china">
                <Image
                  src="/images/about-shelves.svg"
                  alt="Rows of vintage teapots in mismatched pastel china on warm wooden shelves"
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-plate border border-sage/30 shadow-china">
                <Image
                  src="/images/about-corner.svg"
                  alt="A sunlit corner of the tea room with a window seat and floral styling"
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
      <section className="section border-y border-sage/20 bg-parchment-deep/50">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-sage-deep">A slow decade</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">How we got here</h2>
          </Reveal>

          <ol className="relative mx-auto mt-14 max-w-3xl">
            <span
              className="absolute left-[1.35rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-sage/30 sm:block"
              aria-hidden
            />
            {milestones.map((milestone, index) => (
              <Reveal key={milestone.year} delay={index * 0.06} as="li">
                <div className="relative flex gap-6 pb-10 sm:gap-8">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-sage/40 bg-paper font-serif text-[0.78rem] text-sage-deep">
                    {milestone.year.slice(2)}
                  </span>
                  <div className="pt-1.5">
                    <p className="label text-sage-deep">{milestone.year}</p>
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
            <p className="label text-sage-deep">House rules</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">Three things we mind about</h2>
            <SectionDivider motif="teacup" className="mx-auto mt-8 max-w-[14rem]" />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {values.map(({ Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.08} as="div">
                <div className="plate h-full p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-sage/35 bg-parchment-deep/70 text-sage-deep">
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
          <Reveal className="plate scallop-top p-10 text-center sm:p-14">
            <TeapotIcon className="mx-auto h-12 w-12 text-sage-deep" />
            <h2 className="mt-6 text-3xl leading-tight sm:text-[2.4rem]">
              Come and pick a pot.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-ink-soft">
              Tell us which one caught your eye and we will brew your tea in it. That is the whole
              trick, really.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/cafes" size="lg">
                Visit our cafes
              </ButtonLink>
              <ButtonLink href="/reservations" size="lg" variant="outline">
                Book an Event
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
