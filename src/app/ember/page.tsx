import type { Metadata } from 'next';
import { route, site } from '@/templates/ember/data/site';
import { Hero } from '@/templates/ember/components/home/Hero';
import { BeanCarousel } from '@/templates/ember/components/home/BeanCarousel';
import { BrewTeaser, LateNight, OrderSteps, RoasterySplit } from '@/templates/ember/components/home/Sections';

export const metadata: Metadata = {
  // Absolute, so the gallery's root title template isn't appended to the home page.
  title: { absolute: `${site.name}: ${site.tagline}` },
  description: site.description,
  alternates: { canonical: route() },
};

export default function EmberHome() {
  return (
    <>
      <Hero />
      <RoasterySplit />
      <BeanCarousel />
      <OrderSteps />
      <BrewTeaser />
      <LateNight />
    </>
  );
}
