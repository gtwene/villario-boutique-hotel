'use client';

import { motion } from 'framer-motion';
import { REVIEWS } from '@/data/hotelData';
import {
  FadeUp,
  LUXURY_EASE,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

export function ReviewsSection() {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">04 / GUEST REFLECTIONS</span>
          <h2 className="section-title">Words from Our Guests</h2>
        </FadeUp>

        <StaggerGroup className="reviews-grid" stagger={0.14}>
          {REVIEWS.map((review) => (
            <motion.blockquote
              key={review.author}
              className="review-card"
              variants={staggerItemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
            >
              <div className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review-quote">{review.quote}</p>
              <footer className="review-author">
                <strong>{review.author}</strong>
                <span>{review.stayInfo}</span>
              </footer>
            </motion.blockquote>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
