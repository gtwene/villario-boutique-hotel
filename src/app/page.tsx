import { AboutSection } from '@/components/AboutSection';
import { DiningSection } from '@/components/DiningSection';
import { GallerySection } from '@/components/GallerySection';
import { GuestInfoSection } from '@/components/GuestInfoSection';
import { HeroSection } from '@/components/HeroSection';
import { PhotoGallery } from '@/components/PhotoGallery';
import { PhotoMarquee } from '@/components/PhotoMarquee';
import { StatsStrip } from '@/components/StatsStrip';
import { SuitesSection } from '@/components/SuitesSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PhotoMarquee />
      <StatsStrip />
      <AboutSection />
      <SuitesSection />
      <DiningSection />
      <GallerySection />
      <PhotoGallery preview />
      <GuestInfoSection />
    </>
  );
}
