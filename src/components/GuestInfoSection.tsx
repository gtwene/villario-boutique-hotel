'use client';

import { motion } from 'framer-motion';
import { GUEST_INFO } from '@/data/hotelData';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

export function GuestInfoSection() {
  return (
    <section id="info" className="section reviews-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">05 / GUEST INFORMATION</span>
          <h2 className="section-title">Good to Know Before You Stay</h2>
        </FadeUp>

        <StaggerGroup className="reviews-grid" stagger={0.1}>
          {GUEST_INFO.map((item) => (
            <motion.div
              key={item.title}
              className="review-card"
              variants={staggerItemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
            >
              <h3 className="suite-name">{item.title}</h3>
              <p className="suite-text">{item.detail}</p>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
