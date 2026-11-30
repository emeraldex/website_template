import { featuredItems } from '@/templates/corner-house/data/menu';
import { MenuCard } from '@/templates/corner-house/components/menu/MenuCard';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { route } from '@/templates/corner-house/data/site';

export function FeaturedMenu() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="label text-secondary-deep">What we are known for</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-[2.7rem]">
            The ones people come back for
          </h2>
          <p className="mt-5 text-ink-soft">
            A short list from a long menu. Everything is made in-house, most of it before
            the doors open.
          </p>
          <SectionDivider motif="croissant" className="mx-auto mt-8 max-w-[16rem]" />
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.slice(0, 6).map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} as="div">
              <MenuCard item={item} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <ButtonLink href={route('/menu')} variant="dark" size="lg">
            See the full menu
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
