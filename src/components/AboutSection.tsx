'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { useSite } from './SiteShell';
import { FadeUp, LUXURY_EASE, VIEWPORT_ONCE } from './MotionPrimitives';

export function AboutSection() {
  const { openModal, openLightbox } = useSite();
  const onContactClick = () => openModal('contact');
  const onOpenLightbox = openLightbox;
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
              <Image
                src="/photos/img_1761.jpg"
                alt="Villa Rio hotel exterior"
                width={192}
                height={120}
                sizes="96px"
              />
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
              <Image
                src="/photos/img_1766.jpg"
                alt="Arched terrace at Villa Rio"
                width={192}
                height={120}
                sizes="96px"
              />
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
            onClick={() => onOpenLightbox('/photos/img_1831.jpg')}
          >
            <Image
              src="/photos/img_1831.jpg"
              alt="Guest bedroom at Villa Rio"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 30vw"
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
              preload="none"
              poster="/photos/img_1760.jpg"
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
            onClick={() => onOpenLightbox('/photos/img_1764.jpg')}
          >
            <Image
              src="/photos/img_1764.jpg"
              alt="Shaded terrace at Villa Rio"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 30vw"
              loading="lazy"
            />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
