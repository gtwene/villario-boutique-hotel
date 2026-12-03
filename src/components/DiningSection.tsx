'use client';

import { motion } from 'framer-motion';
import { DINING_HIGHLIGHTS } from '@/data/hotelData';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  VIEWPORT_ONCE,
  staggerItemVariants,
} from './MotionPrimitives';

interface DiningSectionProps {
  onReserveTable: () => void;
}

export function DiningSection({ onReserveTable }: DiningSectionProps) {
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
            <img
              src="/assets/dining-terrace.jpg"
              alt="Candlelit rooftop dining terrace at Villa Rio Boutique Hotel"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="dining-content">
          <FadeUp>
            <span className="pill-badge">02 / CULINARY EXPERIENCE</span>
            <h2 className="section-title">Candlelit Rooftop Dining</h2>
            <p className="section-desc">
              As dusk settles over the arches, our rooftop terrace comes alive with pierced
              brass lanterns and seasonal coastal-Mediterranean cuisine crafted from local
              organic harvests.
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
              Reserve a Table
            </motion.button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
