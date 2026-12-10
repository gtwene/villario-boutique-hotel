import type { Metadata } from 'next';
import { GuestInfoSection } from '@/components/GuestInfoSection';

export const metadata: Metadata = {
  title: 'Guest Information — Villa Rio Boutique Hotel',
};

export default function GuestInfoPage() {
  return (
    <div className="subpage-wrap">
      <GuestInfoSection />
    </div>
  );
}
