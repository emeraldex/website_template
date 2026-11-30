import type { Metadata } from 'next';
import { ReservationConfirmation } from '@/templates/corner-house/components/reservations/ReservationConfirmation';

export const metadata: Metadata = {
  title: 'Your booking request',
  description: 'Your booking request.',
  robots: { index: false, follow: false },
};

export default function ReservationConfirmationPage() {
  return (
    <div className="shell pb-8 pt-36">
      <ReservationConfirmation />
    </div>
  );
}
