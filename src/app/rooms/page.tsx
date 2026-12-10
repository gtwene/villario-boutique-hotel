import type { Metadata } from 'next';
import { SuitesSection } from '@/components/SuitesSection';

export const metadata: Metadata = {
  title: 'Rooms & Suites — Villa Rio Boutique Hotel',
};

export default function RoomsPage() {
  return (
    <div className="subpage-wrap">
      <SuitesSection />
    </div>
  );
}
