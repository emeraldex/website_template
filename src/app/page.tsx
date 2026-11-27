import { Hero } from '@/components/home/Hero';
import { StoryTeaser } from '@/components/home/StoryTeaser';
import { FeaturedMenu } from '@/components/home/FeaturedMenu';
import { GramGrid } from '@/components/home/GramGrid';
import { EventsPreview } from '@/components/home/EventsPreview';
import { LoyaltyTeaser } from '@/components/home/LoyaltyTeaser';
import { VisitStrip } from '@/components/home/VisitStrip';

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
