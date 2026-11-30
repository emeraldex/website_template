import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/templates/corner-house/data/site';
import { MemberDashboard } from '@/templates/corner-house/components/loyalty/MemberDashboard';

export const metadata: Metadata = {
  title: `My ${site.brand.loyaltyName}`,
  description: `Your points, tier and rewards at ${site.name}.`,
  robots: { index: false, follow: false },
};

export default function LoyaltyDashboardPage() {
  if (!site.features.loyalty) notFound();
  return (
    <div className="shell pb-8 pt-36">
      <MemberDashboard />
    </div>
  );
}
