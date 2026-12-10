import type { Metadata } from 'next';
import { GallerySection } from '@/components/GallerySection';

export const metadata: Metadata = {
  title: 'Events & Occasions — Villa Rio Boutique Hotel',
};

export default function EventsPage() {
  return (
    <div className="subpage-wrap">
      <GallerySection />
    </div>
  );
}
