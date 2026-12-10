'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { DINING_HIGHLIGHTS } from '@/data/hotelData';
import { useSite } from './SiteShell';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  VIEWPORT_ONCE,
  staggerItemVariants,
} from './MotionPrimitives';

export function DiningSection() {
  const { openModal } = useSite();
  const onReserveTable = () => openModal('contact');
  return (
    <section id="dining" className="section dining-section">
      <div className="container dining-grid">
        <div className="dining-media">
          <motion.div
            className="dining-image-frame"
            initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)', scale: 1.04 }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1, ease: LUXURY_EASE }}
          >
            <Image
              src="/photos/img_1752.jpg"
              alt="Dining at Villa Rio Boutique Hotel"
              width={800}
              height={1000}
              sizes="(max-width: 1040px) 100vw, 45vw"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="dining-content">
          <FadeUp>
            <span className="pill-badge">02 / DINING</span>
            <h2 className="section-title">Gastronomic Meals, Your Way</h2>
            <p className="section-desc">
              Enjoy gastronomic meals for a memorable experience, served privately in your
              room or shared with friends and family. Our dining is open to external guests
              as well.
            </p>
          </FadeUp>

          <StaggerGroup stagger={0.12}>
            <ul className="dining-highlights">
              {DINING_HIGHLIGHTS.map((highlight) => (
                <motion.li key={highlight.title} variants={staggerItemVariants}>
                  <span className="highlight-title">{highlight.title}</span>
                  <span className="highlight-detail">{highlight.detail}</span>
                </motion.li>
              ))}
            </ul>
          </StaggerGroup>

          <FadeUp delay={0.2}>
            <motion.button
              type="button"
              className="btn-dark"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onReserveTable}
            >
              Enquire About Dining
            </motion.button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
