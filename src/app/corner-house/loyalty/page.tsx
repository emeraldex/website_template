import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { JoinForm } from '@/templates/corner-house/components/loyalty/JoinForm';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { CheckIcon, SparkIcon, MugIcon, CupIcon } from '@/templates/corner-house/components/icons';
import { POINTS_PER_RINGGIT, POINTS_PER_VISIT_BONUS, rewards, tiers } from '@/templates/corner-house/data/loyalty';
import { site, route } from '@/templates/corner-house/data/site';
import { cx } from '@/templates/corner-house/lib/format';

export const metadata: Metadata = {
  title: `The ${site.brand.loyaltyName}`,
  description:
    `The ${site.name} loyalty programme — earn points on every visit, move up from ${tiers[0].name} to ${tiers[tiers.length - 1].name}, and swap points for free drinks and treats.`,
  alternates: { canonical: route('/loyalty') },
  openGraph: {
    title: `The ${site.brand.loyaltyName} · ${site.name}`,
    description: `Every visit counts. ${tiers.map((tier) => tier.name).join(', ')}.`,
    url: `${site.url}${route('/loyalty')}`,
  },
};

const tierStyles: Record<string, { ring: string; badge: string }> = {
  secondary: { ring: 'border-secondary/45', badge: 'bg-secondary-soft text-secondary-deep border-secondary/40' },
  primary: { ring: 'border-primary/45', badge: 'bg-primary-soft text-primary-deep border-primary/40' },
  ink: { ring: 'border-ink/45', badge: 'bg-ink text-paper border-ink' },
};

const steps = [
  {
    Icon: MugIcon,
    title: 'Visit',
    body: `Earn ${POINTS_PER_RINGGIT} point for every RM1 you spend, plus ${POINTS_PER_VISIT_BONUS} points just for coming in.`,
  },
  {
    Icon: SparkIcon,
    title: 'Earn',
    body: 'Points add up quietly in the background. Cross a threshold and you move up a tier — nothing to claim.',
  },
  {
    Icon: CupIcon,
    title: 'Enjoy',
    body: 'Swap points for coffee, cake or a whole meal. Rewards never expire while you keep visiting.',
  },
];

export default function LoyaltyPage() {
  if (!site.features.loyalty) notFound();
  return (
    <>
      <PageHeader
        label={`The ${site.brand.loyaltyName}`}
        title="Every visit counts"
        intro="Our loyalty programme is deliberately simple: come in, collect points, enjoy the rewards. No app, no plastic card — just your name at the counter."
        motif="spark"
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="#join">Join the {site.brand.loyaltyName}</ButtonLink>
          <ButtonLink href={route('/loyalty/dashboard')} variant="outline">
            I&apos;m already a member
          </ButtonLink>
        </div>
      </PageHeader>

      {/* --------------------------------------------------- how it works */}
      <section className="section">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-secondary-deep">How it works</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">Three steps, no small print</h2>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {steps.map(({ Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.08} as="div">
                <div className="plate h-full p-8 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-secondary/35 bg-canvas-deep/70 text-secondary-deep">
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="label mt-6 text-secondary-deep">Step {index + 1}</p>
                  <h3 className="mt-2 font-serif text-2xl">{title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- tiers */}
      <section className="section border-y border-secondary/20 bg-canvas-deep/50">
        <div className="shell">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="label text-secondary-deep">The tiers</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">
              {tiers.map((tier) => tier.name).join(', ')}
            </h2>
            <SectionDivider motif="spark" className="mx-auto mt-8 max-w-[14rem]" />
          </Reveal>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {tiers.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.08} as="div">
                <div
                  className={cx(
                    'plate flex h-full flex-col border-2 p-8',
                    tierStyles[tier.accent].ring,
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-3xl">{tier.name}</h3>
                    <span
                      className={cx(
                        'rounded-full border px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em]',
                        tierStyles[tier.accent].badge,
                      )}
                    >
                      {tier.threshold === 0 ? 'Day one' : `${tier.threshold.toLocaleString()} pts`}
                    </span>
                  </div>

                  <p className="mt-3 text-[0.92rem] italic text-ink-soft">{tier.tagline}</p>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-secondary-deep" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- rewards + join */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="label text-secondary-deep">What points get you</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.5rem]">The rewards ladder</h2>
            <p className="mt-5 text-ink-soft">
              Redeem at the counter — just give your name. Points come off the moment you say yes.
            </p>

            <ol className="mt-9 space-y-4">
              {rewards.map((reward) => (
                <li
                  key={reward.points}
                  className="flex items-center gap-5 rounded-tile border border-secondary/25 bg-paper px-6 py-5"
                >
                  <span className="font-serif text-2xl text-primary-deep">
                    {reward.points.toLocaleString()}
                  </span>
                  <span className="h-px flex-1 border-b border-dotted border-secondary/50" aria-hidden />
                  <span className="text-right text-[0.95rem] text-ink">{reward.label}</span>
                </li>
              ))}
            </ol>

            {site.features.events ? (
              <p className="mt-7 text-[0.85rem] text-ink-soft">
                Points on{' '}
                <Link href={route('/events')} className="underline decoration-secondary underline-offset-4">
                  event tickets
                </Link>{' '}
                too — workshops earn double.
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <JoinForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
