'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import Link from 'next/link';
import { LUXURY_EASE } from './MotionPrimitives';
import { useSite } from './SiteShell';

export function HeroSection() {
  const { openModal: onOpenModal } = useSite();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <header ref={heroRef} id="home" className="editorial-hero">
      <motion.video
        className="editorial-hero-bg"
        style={{ scale: videoScale, y: videoY }}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/photos/img_1760.jpg"
        aria-hidden="true"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
      </motion.video>
      <div className="editorial-hero-overlay" aria-hidden="true" />

      <motion.div
        className="editorial-hero-content"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="hero-bottom-left">
          <motion.div
            className="hero-location"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Senchi, Akosombo • Eastern Region, Ghana</span>
          </motion.div>

          <div className="hero-headline-row">
            <h1 className="editorial-hero-title">
              <span className="hero-line-mask">
                <motion.span
                  className="hero-line-inner"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
                >
                  Modern Comfort,
                </motion.span>
              </span>
              <span className="hero-line-mask">
                <motion.span
                  className="hero-line-inner"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.38, ease: LUXURY_EASE }}
                >
                  Timeless Style
                </motion.span>
              </span>
            </h1>

            <motion.a
              href="#about"
              className="hero-scroll-circle"
              aria-label="Scroll to About section"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: LUXURY_EASE }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </motion.svg>
            </motion.a>
          </div>
        </div>

        <motion.button
          type="button"
          className="hero-floating-card"
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.48, ease: LUXURY_EASE }}
          whileHover={{ y: -6, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenModal('booking', 'Executive Suite')}
          aria-label="Explore the Executive Suite"
        >
          <div className="hero-floating-img-wrap">
            <Image
              src="/photos/img_1760.jpg"
              alt="Villa Rio Boutique Hotel exterior"
              width={480}
              height={408}
              sizes="240px"
              priority
            />
          </div>
          <span className="hero-floating-caption">
            &ldquo;Privacy. Comfort. Security.&rdquo;
          </span>
        </motion.button>
      </motion.div>
    </header>
  );
}
