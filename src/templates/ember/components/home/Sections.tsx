import Image from 'next/image';
import Link from 'next/link';
import { guides } from '@/templates/ember/data/guides';
import { hours } from '@/templates/ember/data/hours';
import { route, site } from '@/templates/ember/data/site';
import { formatRange } from '@/templates/ember/lib/hours';
import { formatDuration } from '@/templates/ember/lib/format';
import { totalSeconds } from '@/templates/ember/data/guides';
import { Reveal } from '@/templates/ember/components/Reveal';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';
import { ArrowIcon } from '@/templates/ember/components/icons';

/** 01 — the roastery: a big image, offset copy and mono stats. */
export function RoasterySplit() {
  const stats = [
    { value: '12kg', label: 'Drum roaster, in the window' },
    { value: 'Tue + Fri', label: 'Roast days, from 6am' },
    { value: '1am', label: 'Last pour, Fri & Sat' },
  ];
  return (
    <section aria-labelledby="em-roastery-title" className="relative py-20 sm:py-28">
      <div className="em-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-ink/15">
            <Image
              src="/images/ember/roastery.svg"
              alt="Illustration: a drum coffee roaster with its glowing window full of beans, and a cooling tray heaped with fresh roast."
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <p aria-hidden className="em-outline pointer-events-none absolute -bottom-8 right-2 font-serif text-[18vw] uppercase leading-none opacity-60 lg:-right-10 lg:text-[9vw]">
            Roast
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:pl-4">
          <p className="em-label">01 — The roastery</p>
          <h2 id="em-roastery-title" className="mt-3 text-6xl sm:text-7xl">
            Twelve kilos at a time
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Every bean we pour is roasted a few metres from the bar. Light enough to taste where it
            came from, never so light it tastes like tea. Come by on a roast morning and you’ll smell
            it from the corner.
          </p>
          <dl className="mt-10 grid grid-cols-3 border-y border-ink/15">
            {stats.map((stat, i) => (
              <div key={stat.label} className={i > 0 ? 'border-l border-ink/15 py-5 pl-4' : 'py-5 pr-4'}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl uppercase text-primary sm:text-4xl">{stat.value}</span>
                  <span aria-hidden className="em-mono mt-2 block text-[0.7rem] uppercase leading-snug tracking-[0.08em] text-ink-soft">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/** 03 — order ahead in three steps. */
export function OrderSteps() {
  const steps = [
    { n: '01', title: 'Build it', body: 'Size, milk, an extra shot. The price updates as you go.' },
    { n: '02', title: 'Pick a time', body: 'Choose a pickup slot from ten minutes out, right up to last orders.' },
    { n: '03', title: 'Pay & collect', body: 'Give your name at the pickup shelf. Pay at the counter by card, DuitNow QR or cash.' },
  ];
  return (
    <section aria-labelledby="em-order-title" className="border-y border-ink/10 bg-canvas-deep py-20 sm:py-28">
      <div className="em-shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="em-label">03 — Order ahead</p>
          <h2 id="em-order-title" className="mt-3 text-6xl sm:text-7xl lg:text-8xl">
            Skip <span className="text-primary">the queue</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
            Build your drink, add a bag of beans, and it’ll be waiting on the shelf with your name on it.
          </p>
          <Link href={route('/menu')} className="em-btn em-btn-primary mt-8">
            Start an order <ArrowIcon className="h-4 w-4" />
          </Link>
        </Reveal>
        <ol className="grid gap-px self-end overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:col-span-7">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.08} className="flex flex-col bg-canvas-deep p-6">
              <span className="em-mono text-sm text-primary">{step.n}</span>
              <h3 className="mt-10 text-4xl">{step.title}</h3>
              <p className="mt-3 text-ink-soft">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 04 — brew guide teaser, linking to the full guides with timers. */
export function BrewTeaser() {
  return (
    <section aria-labelledby="em-brew-title" className="py-20 sm:py-28">
      <div className="em-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="em-label">04 — At home</p>
            <h2 id="em-brew-title" className="mt-3 text-6xl sm:text-7xl lg:text-8xl">
              Brew it like we do
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            Recipes from the bar, with a step-by-step timer that tells you when to pour.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {guides.map((guide, i) => (
            <Reveal as="li" key={guide.id} delay={i * 0.08}>
              <Link href={`${route('/beans')}?guide=${guide.id}#brew`} className="group block border border-ink/15 bg-paper transition-colors hover:border-primary">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={guide.image} alt={guide.imageAlt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-4xl group-hover:text-primary">{guide.name}</h3>
                    <p className="em-mono mt-2 text-[0.75rem] uppercase tracking-[0.1em] text-ink-soft">
                      {guide.ratio} · {formatDuration(totalSeconds(guide))} min
                    </p>
                  </div>
                  <ArrowIcon dir="up-right" className="h-6 w-6 text-primary" />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 05 — late nights: big type, the week's hours and a way to find us. */
export function LateNight() {
  return (
    <section aria-labelledby="em-late-title" className="relative overflow-hidden border-t border-ink/10 py-20 sm:py-28">
      <div aria-hidden className="em-glow -left-[15vw] bottom-[-20vh] h-[70vh] w-[70vh] opacity-60" />
      <div className="em-shell relative grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="em-label">05 — After dark</p>
          <h2 id="em-late-title" className="mt-3 text-[clamp(4rem,15vw,6rem)] leading-[0.86] lg:text-[clamp(6rem,8.4vw,8.5rem)]">
            Open till <span className="text-primary">1am</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Friday and Saturday the lights stay low and the machine stays on. Iced lattes, affogato,
            decaf that tastes like coffee, and a quiet corner for a late catch-up or the last chapter.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href={route('/visit')} className="em-btn em-btn-ghost">
              Find us in {site.address.area}
            </Link>
            <OpenStatus />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative aspect-[16/10] overflow-hidden border border-ink/15">
            <Image
              src="/images/ember/counter.svg"
              alt="Illustration: the espresso bar at night, an orange neon sign reading “Open late” above shelves of coffee bags, with three high stools at the counter."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <table className="em-mono mt-6 w-full text-[0.85rem]">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {hours.map((h) => (
                <tr key={h.day} className="border-b border-ink/10">
                  <th scope="row" className="py-2 text-left font-normal text-ink-soft">
                    {h.day}
                  </th>
                  <td className="py-2 text-right text-ink">{formatRange(h)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
