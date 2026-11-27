import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { Reveal } from '@/components/ui/Reveal';

export function StoryTeaser() {
  return (
    <section className="section relative overflow-hidden border-y border-sage/20 bg-parchment-deep/50">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-plate border border-sage/30 shadow-china">
              <Image
                src="/images/about-shelves.svg"
                alt="A wall of vintage teapots in pastel china, arranged on warm wooden shelves"
                fill
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-6 hidden w-40 rotate-3 rounded-saucer border border-sage/30 bg-paper px-5 py-4 text-center shadow-china sm:block">
              <span className="label text-sage-deep">Since</span>
              <span className="mt-1 block font-serif text-3xl text-ink">2014</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label text-sage-deep">Our story</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-[2.7rem]">
            It started with one chipped teapot.
          </h2>
          <div className="prose-story mt-6">
            <p>
              Our founder found it at a Sunday flea market — rose-patterned, missing its lid, entirely
              impractical. It sat on a kitchen shelf for a year before it had company, and then
              a hundred and forty-seven more.
            </p>
            <p>
              These days they line the walls, and every one of them still pours. Ask us about
              any pot on the shelf and someone will happily tell you where it came from, usually
              at length, usually while your tea steeps.
            </p>
          </div>
          <SectionDivider motif="teapot" className="mt-8 max-w-sm" />
          <ButtonLink href="/about" variant="outline" className="mt-8">
            Read the whole story
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
