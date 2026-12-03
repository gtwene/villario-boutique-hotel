'use client';

import { motion } from 'framer-motion';
import { GALLERY_ITEMS } from '@/data/hotelData';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

interface GallerySectionProps {
  onOpenLightbox: (src: string) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section id="events" className="section gallery-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">03 / EVENTS &amp; MOMENTS</span>
          <h2 className="section-title">Moments at Villa Rio</h2>
        </FadeUp>

        <StaggerGroup className="gallery-grid" stagger={0.1}>
          {GALLERY_ITEMS.map((item) => {
            const variantClass =
              item.variant === 'tall'
                ? ' gallery-tall'
                : item.variant === 'wide'
                  ? ' gallery-wide'
                  : '';

            return (
              <motion.figure
                key={item.caption}
                className={`gallery-item${variantClass}`}
                variants={staggerItemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                onClick={() => onOpenLightbox(item.src)}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </motion.figure>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
