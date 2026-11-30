import { tiers } from '@/templates/corner-house/data/loyalty';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SparkIcon } from '@/templates/corner-house/components/icons';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { cx } from '@/templates/corner-house/lib/format';
import { site, route } from '@/templates/corner-house/data/site';

// Solid pastels, not translucent: over the ink band a half-opaque wash
// muddies to mid-tone and the deep icon colours stop reading against it.
const accentRing: Record<string, string> = {
  secondary: 'border-secondary/50 bg-secondary-soft text-secondary-deep',
  primary: 'border-primary/50 bg-primary-soft text-primary-deep',
  // Top tier wears the bright brand colour itself; the icon clears the 3:1 graphical bar.
  ink: 'border-primary-bright/70 bg-primary-bright text-paper',
};

export function LoyaltyTeaser() {
  if (!site.features.loyalty) return null;

  return (
    <section className="section relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

      <div className="shell relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="label text-secondary">The {site.brand.loyaltyName}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-paper sm:text-[2.7rem]">
            Every visit counts.
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-[1.8] text-paper/75">
            Earn a point for every ringgit and twenty more each time you come in. Move up from{' '}
            {tiers[0].name} to {tiers[tiers.length - 1].name} and unlock free drinks, birthday
            treats and early access to events.
          </p>
          <ButtonLink href={route('/loyalty')} size="lg" className="mt-9">
            Join the {site.brand.loyaltyName}
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.12}>
          <ol className="grid gap-4 sm:grid-cols-3">
            {tiers.map((tier, index) => (
              <li
                key={tier.id}
                className="rounded-card border border-paper/15 bg-paper/[0.06] p-6 backdrop-blur-sm"
              >
                <span
                  className={cx(
                    'grid h-11 w-11 place-items-center rounded-full border',
                    accentRing[tier.accent],
                  )}
                >
                  <SparkIcon className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[0.62rem] uppercase tracking-label text-secondary">
                  Tier {index + 1}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-paper">{tier.name}</h3>
                <p className="mt-1 text-[0.78rem] text-paper/60">
                  {tier.threshold === 0 ? 'From your first visit' : `${tier.threshold.toLocaleString()} points`}
                </p>
                <p className="mt-4 text-[0.88rem] leading-relaxed text-paper/75">{tier.tagline}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
