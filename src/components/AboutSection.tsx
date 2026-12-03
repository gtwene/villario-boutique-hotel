'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FadeUp, LUXURY_EASE, VIEWPORT_ONCE } from './MotionPrimitives';

interface AboutSectionProps {
  onContactClick: () => void;
  onOpenLightbox: (src: string) => void;
}

export function AboutSection({
  onContactClick,
  onOpenLightbox,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const centerY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const sideY = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  return (
    <section ref={sectionRef} id="about" className="about-section">
      <div className="container">
        <div className="about-header">
          <FadeUp delay={0.05}>
            <span className="pill-badge">ABOUT US</span>
          </FadeUp>

          <motion.h2
            className="about-statement"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
          >
            Where Every{' '}
            <motion.span
              className="inline-photo"
              initial={{ scale: 0.7, opacity: 0, rotate: -4 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.75, delay: 0.28, ease: LUXURY_EASE }}
              whileHover={{ scale: 1.08, rotate: -2 }}
            >
              <img src="/assets/thumb-1.jpg" alt="Courtyard pool reflection" />
            </motion.span>{' '}
            Moment
            <br />
            <motion.span
              className="inline-photo"
              initial={{ scale: 0.7, opacity: 0, rotate: 4 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.75, delay: 0.38, ease: LUXURY_EASE }}
              whileHover={{ scale: 1.08, rotate: 2 }}
            >
              <img src="/assets/thumb-3.jpg" alt="Arched poolside sanctuary" />
            </motion.span>{' '}
            Embodies Elegance
          </motion.h2>

          <FadeUp delay={0.22}>
            <motion.button
              type="button"
              className="btn-dark"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onContactClick}
            >
              Contact Us
            </motion.button>
          </FadeUp>
        </div>

        <div className="about-triptych">
          <motion.figure
            className="triptych-card triptych-side"
            style={{ y: sideY }}
            initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            onClick={() => onOpenLightbox('/assets/luxury-suite.jpg')}
          >
            <img
              src="/assets/luxury-suite.jpg"
              alt="Hand-crafted suite interior"
              loading="lazy"
            />
          </motion.figure>

          <motion.figure
            className="triptych-card triptych-center"
            style={{ y: centerY }}
            initial={{ opacity: 0, clipPath: 'inset(14% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
            onClick={() => onOpenLightbox('/assets/about-showcase.mp4')}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/assets/hero-courtyard.jpg"
            >
              <source src="/assets/about-showcase.mp4" type="video/mp4" />
            </video>
          </motion.figure>

          <motion.figure
            className="triptych-card triptych-side"
            style={{ y: sideY }}
            initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
            onClick={() => onOpenLightbox('/assets/dining-terrace.jpg')}
          >
            <img
              src="/assets/dining-terrace.jpg"
              alt="Evening rooftop dining terrace"
              loading="lazy"
            />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
