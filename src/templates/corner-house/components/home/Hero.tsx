import Image from 'next/image';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SparkIcon, MugIcon } from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      {/* soft washes of colour behind the fold */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary-soft/50 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-64 h-80 w-80 rounded-full bg-secondary-soft/50 blur-3xl" />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <p className="label flex items-center gap-3 text-secondary-deep">
            <SparkIcon className="h-4 w-4" />
            {site.brand.heroKicker} in {site.contact.city}
          </p>

          <h1 className="mt-6 text-[2.7rem] leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
            Good coffee,
            <span className="block italic text-primary-deep">good food,</span>
            good company.
          </h1>

          <p className="mt-7 max-w-lg text-[1.05rem] leading-[1.8] text-ink-soft">
            Fresh pastries out of the oven every morning, coffee made with care, and plates
            worth sitting down for. Pull up a chair — we have been keeping one for you since{' '}
            {site.established}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={route('/reservations')} size="lg">
              Book an Event
            </ButtonLink>
            <ButtonLink href={route('/menu')} size="lg" variant="outline">
              See the Menu
            </ButtonLink>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-secondary/25 pt-7">
            {[
              { value: '8am', label: 'Doors open' },
              { value: 'Daily', label: 'Baked fresh' },
              { value: 'All day', label: 'Breakfast served' },
            ].map((stat) => (
              // column-reverse keeps the value visually on top while the
              // markup stays dt-then-dd
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[0.72rem] uppercase tracking-wide text-ink-soft">
                  {stat.label}
                </dt>
                <dd className="font-serif text-2xl text-primary-deep">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="order-1 lg:order-2">
          <div className="relative">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-[2.5rem] border border-secondary/30 shadow-lift">
              <Image
                src="/images/corner-house/hero.svg"
                alt={`Inside ${site.name}: the counter, coffee machine and pastry display`}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 52vw"
                className="object-cover"
              />
            </div>

            {/* a little floating note, like a card left on the table */}
            <div className="absolute -bottom-7 -left-4 hidden w-56 rotate-[-4deg] rounded-tile border border-secondary/30 bg-paper p-5 shadow-soft sm:block">
              <MugIcon className="h-7 w-7 text-secondary-deep" />
              <p className="mt-3 font-serif text-[1.05rem] leading-snug text-ink">
                All-day breakfast
              </p>
              <p className="mt-1 text-[0.8rem] text-ink-soft">Served from opening until close.</p>
            </div>

            <div className="absolute -right-3 -top-5 hidden rotate-[6deg] rounded-full border border-secondary/40 bg-canvas px-5 py-3 shadow-soft md:block">
              <span className="label text-primary-deep">Walk-ins welcome</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
