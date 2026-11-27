import Image from 'next/image';
import { site } from '@/data/site';
import { InstagramIcon } from '@/components/icons';
import { Reveal } from '@/components/ui/Reveal';

const shots = [
  { src: '/images/gram-1.svg', alt: 'Mini pavlovas with cream and berries' },
  { src: '/images/gram-2.svg', alt: 'Cream tea: scones, clotted cream and jam beside a teapot' },
  { src: '/images/gram-3.svg', alt: 'A slice of cake beside a teapot' },
  { src: '/images/gram-4.svg', alt: 'Lunch served at the table with a pot of tea' },
  { src: '/images/gram-5.svg', alt: 'A bowl of pasta on a floral table setting' },
  { src: '/images/gram-6.svg', alt: 'A hot chocolate topped with marshmallows' },
  { src: '/images/gram-7.svg', alt: 'Fish and chips with a striped teapot' },
  { src: '/images/gram-8.svg', alt: 'The cake counter' },
];

export function GramGrid() {
  return (
    <section className="section border-y border-sage/20 bg-parchment-deep/50">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-sage-deep">The pretty corners</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">
              Tagged from our tables
            </h2>
          </div>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 border-b border-sage/50 pb-1 text-[0.92rem] text-ink transition-colors hover:text-jade-deep"
          >
            <InstagramIcon className="h-5 w-5 text-sage-deep" />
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
                className="group relative block aspect-square overflow-hidden rounded-saucer border border-sage/25 bg-paper"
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
