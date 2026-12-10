'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { SUITES } from '@/data/hotelData';
import { useSite } from './SiteShell';
import {
  FadeUp,
  StaggerGroup,
  staggerItemVariants,
} from './MotionPrimitives';

export function SuitesSection() {
  const { openModal } = useSite();
  const onReserveSuite = (suiteName: string) => openModal('booking', suiteName);
  return (
    <section id="rooms" className="section suites-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">01 / ROOMS &amp; SUITES</span>
          <h2 className="section-title">Private Rooms &amp; Suites</h2>
          <p className="section-desc">
            All rooms at Villa Rio Boutique Hotel are ensuite with modern amenities, garden
            views, hot and cold showers, and a serene, private atmosphere. Rates include
            taxes and continental breakfast.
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
                <Image
                  src={suite.image}
                  alt={suite.imageAlt}
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, (max-width: 1040px) 50vw, 33vw"
                  loading="lazy"
                />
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
                  Book This Room
                </motion.button>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
