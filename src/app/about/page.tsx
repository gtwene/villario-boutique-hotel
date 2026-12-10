import type { Metadata } from 'next';
import { AboutSection } from '@/components/AboutSection';
import { StatsStrip } from '@/components/StatsStrip';

export const metadata: Metadata = {
  title: 'About Us — Villa Rio Boutique Hotel',
};

export default function AboutPage() {
  return (
    <div className="subpage-wrap">
      <AboutSection />
      <StatsStrip />
    </div>
  );
}
