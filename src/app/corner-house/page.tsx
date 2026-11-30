import { Hero } from '@/templates/corner-house/components/home/Hero';
import { StoryTeaser } from '@/templates/corner-house/components/home/StoryTeaser';
import { FeaturedMenu } from '@/templates/corner-house/components/home/FeaturedMenu';
import { GramGrid } from '@/templates/corner-house/components/home/GramGrid';
import { EventsPreview } from '@/templates/corner-house/components/home/EventsPreview';
import { LoyaltyTeaser } from '@/templates/corner-house/components/home/LoyaltyTeaser';
import { VisitStrip } from '@/templates/corner-house/components/home/VisitStrip';

/** The "Coming up" section depends on today's date — regenerate hourly. */
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryTeaser />
      <FeaturedMenu />
      <GramGrid />
      <EventsPreview />
      <LoyaltyTeaser />
      <VisitStrip />
    </>
  );
}
