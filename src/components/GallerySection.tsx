'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { EVENT_TYPES, GALLERY_ITEMS } from '@/data/hotelData';
import { useSite } from './SiteShell';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

export function GallerySection() {
  const { openModal, openLightbox } = useSite();
  const onOpenLightbox = openLightbox;
  const onEnquire = () => openModal('contact');
  return (
    <section id="events" className="section gallery-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">03 / EVENTS &amp; OCCASIONS</span>
          <h2 className="section-title">Events &amp; Special Occasions</h2>
          <p className="section-desc">
            Host {EVENT_TYPES.join(', ').toLowerCase()} at Villa Rio. We offer a 500-seater
            outdoor event space and a 60-seater indoor conference facility. Decor, AV
            equipment, coordination and catering are available on request.
          </p>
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
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={650}
                  sizes="(max-width: 768px) 100vw, (max-width: 1040px) 50vw, 33vw"
                  loading="lazy"
                />
                <figcaption>{item.caption}</figcaption>
              </motion.figure>
            );
          })}
        </StaggerGroup>

        <FadeUp delay={0.1}>
          <button
            type="button"
            className="btn-dark"
            style={{ marginTop: 36 }}
            onClick={onEnquire}
          >
            Enquire About Events
          </button>
        </FadeUp>
      </div>
    </section>
  );
}
