import Image from 'next/image';
import { site } from '@/templates/corner-house/data/site';
import { InstagramIcon } from '@/templates/corner-house/components/icons';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';

const shots = [
  { src: '/images/corner-house/gram-1.svg', alt: 'A latte and a croissant' },
  { src: '/images/corner-house/gram-2.svg', alt: 'Avocado toast with a poached egg' },
  { src: '/images/corner-house/gram-3.svg', alt: 'A slice of chocolate layer cake' },
  { src: '/images/corner-house/gram-4.svg', alt: 'Two iced drinks with straws' },
  { src: '/images/corner-house/gram-5.svg', alt: 'A bowl of pasta' },
  { src: '/images/corner-house/gram-6.svg', alt: 'A tray of cinnamon buns' },
  { src: '/images/corner-house/gram-7.svg', alt: 'A grain bowl' },
  { src: '/images/corner-house/gram-8.svg', alt: 'A box of assorted pastries' },
];

export function GramGrid() {
  return (
    <section className="section border-y border-secondary/20 bg-canvas-deep/50">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-secondary-deep">On our feed</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">
              Tagged from our tables
            </h2>
          </div>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 border-b border-secondary/50 pb-1 text-[0.92rem] text-ink transition-colors hover:text-primary-deep"
          >
            <InstagramIcon className="h-5 w-5 text-secondary-deep" />
            {site.social.instagramHandle}
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {shots.map((shot, index) => (
            <Reveal key={shot.src} delay={index * 0.04} as="div">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative block aspect-square overflow-hidden rounded-tile border border-secondary/25 bg-paper"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 46vw, 23vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-paper opacity-0 transition-all duration-300 group-hover:bg-ink/35 group-hover:opacity-100">
                  <InstagramIcon className="h-7 w-7" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
