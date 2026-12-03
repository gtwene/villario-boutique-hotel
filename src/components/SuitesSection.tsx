'use client';

import { motion } from 'framer-motion';
import { SUITES } from '@/data/hotelData';
import {
  FadeUp,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

interface SuitesSectionProps {
  onReserveSuite: (suiteName: string) => void;
}

export function SuitesSection({ onReserveSuite }: SuitesSectionProps) {
  return (
    <section id="rooms" className="section suites-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">01 / ROOMS &amp; SUITES</span>
          <h2 className="section-title">Curated Suites &amp; Sanctuaries</h2>
          <p className="section-desc">
            Designed with hand-troweled lime plaster, travertine stone, and private arched
            loggias, each suite at Villa Rio Boutique Hotel is a quiet retreat bathed in
            natural light.
          </p>
        </FadeUp>

        <StaggerGroup className="suites-grid" stagger={0.14}>
          {SUITES.map((suite) => (
            <motion.article
              key={suite.name}
              className="suite-card"
              variants={staggerItemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="suite-image-wrap">
                <img src={suite.image} alt={suite.imageAlt} loading="lazy" />
                <span className="suite-rate">{suite.rate}</span>
              </div>
              <div className="suite-body">
                <div className="suite-meta">{suite.meta}</div>
                <h3 className="suite-name">{suite.name}</h3>
                <p className="suite-text">{suite.description}</p>
                <motion.button
                  type="button"
                  className="btn-dark btn-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onReserveSuite(suite.name)}
                >
                  Reserve Suite
                </motion.button>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
