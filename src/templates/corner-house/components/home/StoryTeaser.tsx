import Image from 'next/image';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { site, route } from '@/templates/corner-house/data/site';

export function StoryTeaser() {
  return (
    <section className="section relative overflow-hidden border-y border-secondary/20 bg-canvas-deep/50">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-card border border-secondary/30 shadow-soft">
              <Image
                src="/images/corner-house/about-shelves.svg"
                alt="Wall shelves stocked with coffee bags, jars, cups and a plant"
                fill
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-6 hidden w-40 rotate-3 rounded-tile border border-secondary/30 bg-paper px-5 py-4 text-center shadow-soft sm:block">
              <span className="label text-secondary-deep">Since</span>
              <span className="mt-1 block font-serif text-3xl text-ink">{site.established}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label text-secondary-deep">Our story</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-[2.7rem]">
            It started with a simple idea.
          </h2>
          <div className="prose-story mt-6">
            <p>
              A neighbourhood needs somewhere to start the day, meet a friend or sit with a
              laptop for an hour. We wanted to make that place: good coffee, food made from
              scratch, and a room where everyone feels welcome.
            </p>
            <p>
              We still bake every morning and cook everything in our own kitchen. Some of our
              first customers still come in most days, and we hope you will become one of
              them.
            </p>
          </div>
          <SectionDivider motif="cup" className="mt-8 max-w-sm" />
          <ButtonLink href={route('/about')} variant="outline" className="mt-8">
            Read the whole story
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
