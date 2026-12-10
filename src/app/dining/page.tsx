import type { Metadata } from 'next';
import { DiningSection } from '@/components/DiningSection';

export const metadata: Metadata = {
  title: 'Dining — Villa Rio Boutique Hotel',
};

export default function DiningPage() {
  return (
    <div className="subpage-wrap">
      <DiningSection />
    </div>
  );
}
