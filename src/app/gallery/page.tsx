import type { Metadata } from 'next';
import { PhotoGallery } from '@/components/PhotoGallery';

export const metadata: Metadata = {
  title: 'Gallery — Villa Rio Boutique Hotel',
};

export default function GalleryPage() {
  return (
    <div className="subpage-wrap">
      <PhotoGallery />
    </div>
  );
}
