import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { art } from '@/templates/sunny-side/data/art';
import { featuredSpecial, menuItems } from '@/templates/sunny-side/data/menu';
import { bases, sauces, toppings } from '@/templates/sunny-side/data/builder';
import { fullAddress, mapsUrl, route, site } from '@/templates/sunny-side/data/site';
import { formatMenuPrice } from '@/templates/sunny-side/lib/format';
import { startingPrice } from '@/templates/sunny-side/lib/builder';
import { OpenStatus } from '@/templates/sunny-side/components/OpenStatus';
import { ReviewsTile } from '@/templates/sunny-side/components/home/ReviewsTile';
import { BuildTeaser } from '@/templates/sunny-side/components/home/BuildTeaser';
import { MenuCard } from '@/templates/sunny-side/components/menu/MenuCard';
import { Marquee, Sticker, Wave } from '@/templates/sunny-side/components/ui/bits';
import { Pop } from '@/templates/sunny-side/components/ui/motion';
import { Check, MapPin, MoonStar, Palette, Star } from 'lucide-react';
import { HighChair } from '@/templates/sunny-side/components/ui/high-chair-icon';
import { Icon, Pancakes } from '@/templates/sunny-side/components/ui/icon';

export const metadata: Metadata = {
  title: { absolute: `${site.name} · ${site.tagline}` },
  description: site.description,
  alternates: { canonical: route() },
};

const favourites = ['sunny-stack', 'strawberry-matcha', 'funfetti-cake']
  .map((id) => menuItems.find((item) => item.id === id))
  .filter((item): item is (typeof menuItems)[number] => Boolean(item));

const grams = [art.gram1, art.gram2, art.gram3, art.gram4];

const familyPerks = [
  { icon: HighChair, text: 'High chairs and booster seats, just tick the box when you book' },
  { icon: Pancakes, text: 'Mini stacks and babyccinos on the kids menu' },
  { icon: Palette, text: 'Room for strollers, plus crayons at the counter' },
  { icon: MoonStar, text: 'Muslim-friendly: no pork, no alcohol, and a surau a short walk away' },
];

export default function HomePage() {
  const special = menuItems.find((item) => item.id === featuredSpecial.itemId);

  return (
    <>
      <div className="ss-shell pb-6 pt-24 sm:pt-28">
        <div className="ss-bento">
          {/* Hero */}
          <Pop className="ss-area-hero">
            <section className="ss-tile flex flex-col bg-secondary sm:min-h-[30rem] lg:min-h-[34rem]" aria-labelledby="ss-hero-title">
              <div className="relative z-10 max-w-[34rem] p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <Sticker tone="paper" rotate={-4}>
                    <Icon icon={MapPin} /> {site.contact.suburbShort}, {site.contact.city}
                  </Sticker>
                  {/* TEMPLATE: keep only if `site.halal` is true for your kitchen. */}
                  <Sticker tone="mint" rotate={3}>
                    <span title={site.halal}><Icon icon={Check} /> {site.halalBadge}</span>
                    <span className="sr-only">: {site.halal}</span>
                  </Sticker>
                </div>
                <h1 id="ss-hero-title" className="mt-5 text-[2.7rem] leading-[0.98] sm:text-6xl lg:text-[4.1rem]">
                  Brunch all day, <span className="ss-highlight">dessert</span> all the time.
                </h1>
                <p className="mt-4 max-w-md text-lg font-semibold leading-snug sm:max-w-[55%]">
                  Fluffy pancake stacks you build yourself, eggs every way, smoothie bowls and a cake counter that
                  never sleeps (well, it naps on Tuesdays).
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={route('/menu')} className="ss-btn ss-btn-ink">
                    See the menu
                  </Link>
                  <Link href={`${route('/visit')}#book`} className="ss-btn ss-btn-paper">
                    Book a table
                  </Link>
                </div>
              </div>
              <Image
                src={art.hero.src}
                alt={art.hero.alt}
                width={art.hero.width}
                height={art.hero.height}
                priority
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 70vw"
                className="ss-float pointer-events-none ml-auto mt-[-1rem] w-[70%] max-w-[22rem] sm:absolute sm:bottom-[-1.5rem] sm:right-[-1rem] sm:mt-0 sm:w-[42%] lg:w-[44%]"
              />
            </section>
          </Pop>

          {/* Open now */}
          <Pop className="ss-area-open" delay={0.05}>
            <section className="ss-tile ss-bg-mint flex flex-col justify-between gap-4 p-6" aria-labelledby="ss-open-title">
              <h2 id="ss-open-title" className="ss-eyebrow">
                Right now
              </h2>
              <OpenStatus />
              <Link href={route('/visit')} className="font-bold underline decoration-[3px] underline-offset-4">
                All hours &amp; how to find us →
              </Link>
            </section>
          </Pop>

          {/* Today's special */}
          {special ? (
            <Pop className="ss-area-special" delay={0.1}>
              <section className="ss-tile flex flex-col bg-primary" aria-labelledby="ss-special-title">
                <div className="relative border-b-[3px] border-ink">
                  <Image
                    src={art[special.art].src}
                    alt={art[special.art].alt}
                    width={art[special.art].width}
                    height={art[special.art].height}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <Sticker tone="yellow" rotate={-8} className="absolute left-3 top-3">
                    Today&rsquo;s special
                  </Sticker>
                  <Sticker tone="paper" rotate={6} className="absolute bottom-3 right-3">
                    NEW!
                  </Sticker>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 id="ss-special-title" className="text-3xl">
                    {featuredSpecial.headline}
                  </h2>
                  <p className="mt-2 flex-1 font-semibold">{featuredSpecial.note}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="-rotate-3 rounded-xl border-[3px] border-ink bg-paper px-3 py-1 font-serif text-2xl font-bold">
                      <span className="sr-only">Price: </span>
                      {formatMenuPrice(special.price)}
                    </span>
                    <Link href={route('/menu')} className="font-bold underline decoration-[3px] underline-offset-4">
                      Full menu →
                    </Link>
                  </div>
                </div>
              </section>
            </Pop>
          ) : null}

          {/* Reviews */}
          <Pop className="ss-area-reviews" delay={0.1}>
            <div className="ss-tile bg-paper">
              <ReviewsTile />
            </div>
          </Pop>

          {/* Build your own */}
          <Pop className="ss-area-build" delay={0.05}>
            <section className="ss-tile ss-bg-lilac grid items-center gap-2 sm:grid-cols-[1.1fr_1fr]" aria-labelledby="ss-build-title">
              <div className="p-6 pb-0 sm:p-8 sm:pr-0">
                <Sticker tone="mint" rotate={-3}>
                  Build your own
                </Sticker>
                <h2 id="ss-build-title" className="mt-4 text-4xl sm:text-5xl">
                  Stack it your way.
                </h2>
                <p className="mt-3 max-w-sm text-lg font-semibold">
                  {bases.length} batters, {toppings.length} toppings, {sauces.length} sauces. Watch it stack up live, price
                  and all.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <Link href={route('/build')} className="ss-btn ss-btn-ink">
                    Start building
                  </Link>
                  <span className="ss-burst w-20 -rotate-6 text-sm">
                    <span>
                      from
                      <br />
                      <span className="text-lg">{startingPrice().replace('.00', '')}</span>
                    </span>
                  </span>
                </div>
              </div>
              <BuildTeaser className="px-4 pb-4 sm:pb-2 sm:pr-4" />
            </section>
          </Pop>

          {/* Instagram */}
          <Pop className="ss-area-gram" delay={0.05}>
            <section className="ss-tile bg-primary-soft p-6" aria-labelledby="ss-gram-title">
              <div>
                <div>
                  <p className="ss-eyebrow text-primary-deep">Made for your feed</p>
                  <h2 id="ss-gram-title" className="mb-3 mt-1 text-2xl">
                    {site.social.instagramHandle} on Instagram
                  </h2>
                </div>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="ss-btn ss-btn-coral ss-btn-sm">
                  Follow along<span className="sr-only"> on Instagram (opens in a new tab)</span>
                </a>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {grams.map((g, i) => (
                  <li key={g.src} style={{ transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}>
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={g.width}
                      height={g.height}
                      sizes="(min-width: 1024px) 130px, (min-width: 640px) 22vw, 45vw"
                      className="aspect-square w-full rounded-2xl border-[3px] border-ink object-cover shadow-[3px_3px_0_rgb(var(--ink))]"
                    />
                  </li>
                ))}
              </ul>
            </section>
          </Pop>

          {/* Location */}
          <Pop className="ss-area-visit" delay={0.1}>
            <section className="ss-tile flex flex-col bg-paper" aria-labelledby="ss-visit-title">
              <Image
                src={art.shopfront.src}
                alt={art.shopfront.alt}
                width={art.shopfront.width}
                height={art.shopfront.height}
                sizes="(min-width: 1024px) 280px, 92vw"
                className="aspect-[3/2] w-full border-b-[3px] border-ink object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <h2 id="ss-visit-title" className="text-3xl">
                  Come say hi
                </h2>
                <address className="mt-2 flex-1 not-italic font-semibold">{fullAddress}</address>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="ss-btn ss-btn-mint ss-btn-sm">
                    Directions<span className="sr-only"> in Google Maps (opens in a new tab)</span>
                  </a>
                  <Link href={`${route('/visit')}#book`} className="ss-btn ss-btn-sm">
                    Book
                  </Link>
                </div>
              </div>
            </section>
          </Pop>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative my-10 -rotate-2 border-y-[3px] border-ink bg-ink text-secondary sm:my-14">
        <Marquee />
      </div>

      {/* Fan favourites */}
      <section className="ss-shell py-8" aria-labelledby="ss-faves-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Sticker tone="coral" rotate={-3}>
              <Icon icon={Star} className="fill-current" /> Chef&rsquo;s faves
            </Sticker>
            <h2 id="ss-faves-title" className="mt-4 text-4xl sm:text-5xl">
              The ones everyone photographs
            </h2>
          </div>
          <Link href={route('/menu')} className="ss-btn ss-btn-paper">
            Browse the whole menu
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favourites.map((item, i) => (
            <li key={item.id}>
              <Pop delay={i * 0.08} rotate={[-1, 1, -0.5][i]}>
                <MenuCard item={item} index={i} />
              </Pop>
            </li>
          ))}
        </ul>
      </section>

      {/* Families */}
      <section className="mt-16" aria-labelledby="ss-family-title">
        <Wave fill="rgb(var(--canvas-deep))" />
        <div className="-mt-px bg-canvas-deep py-12 sm:py-16">
          <div className="ss-shell grid items-center gap-10 md:grid-cols-2">
            <Pop rotate={-1.5}>
              <Image
                src={art.familyTable.src}
                alt={art.familyTable.alt}
                width={art.familyTable.width}
                height={art.familyTable.height}
                sizes="(min-width: 768px) 45vw, 92vw"
                className="w-full rounded-[2rem] border-[3px] border-ink shadow-[6px_6px_0_rgb(var(--ink))]"
              />
            </Pop>
            <div>
              <Sticker tone="mint" rotate={2}>
                Little people, big appetites
              </Sticker>
              <h2 id="ss-family-title" className="mt-4 text-4xl sm:text-5xl">
                Bring the whole crew.
              </h2>
              <p className="mt-3 text-lg">
                Sunny Side is loud in the best way. Spill the syrup, we have napkins.
              </p>
              <ul className="mt-6 space-y-3">
                {familyPerks.map((perk) => (
                  <li key={perk.text} className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-paper px-4 py-3 font-semibold">
                    <span className="text-2xl">
                      <Icon icon={perk.icon} />
                    </span>
                    {perk.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Wave fill="rgb(var(--canvas-deep))" flip className="-mt-px" />
      </section>

      {/* CTA */}
      <section className="ss-shell mt-16" aria-labelledby="ss-cta-title">
        <Pop>
          <div className="ss-tile relative flex flex-col items-start gap-5 bg-primary p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 id="ss-cta-title" className="text-4xl sm:text-5xl">
                Beat the weekend queue.
              </h2>
              <p className="mt-2 text-lg font-semibold">Grab a table in under a minute. High chairs on request.</p>
            </div>
            <Link href={`${route('/visit')}#book`} className="ss-btn ss-btn-ink shrink-0 text-lg">
              Book a table
            </Link>
          </div>
        </Pop>
      </section>
    </>
  );
}
