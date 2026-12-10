'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  PHOTOS,
  type GalleryCategory,
} from '@/data/photoGallery';
import { FadeUp, LUXURY_EASE } from './MotionPrimitives';

type Filter = 'All' | GalleryCategory;

const FILTERS: Filter[] = ['All', ...GALLERY_CATEGORIES];

const PREVIEW_IDS = [1760, 1763, 1777, 1842, 1694, 1857, 1799, 1749];

interface PhotoGalleryProps {
  preview?: boolean;
}

export function PhotoGallery({ preview = false }: PhotoGalleryProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const visible = useMemo(() => {
    if (preview) {
      return PREVIEW_IDS.map((id) =>
        PHOTOS.find((ph) => ph.src === `/photos/img_${id}.jpg`)
      ).filter((ph): ph is (typeof PHOTOS)[number] => Boolean(ph));
    }
    return filter === 'All'
      ? PHOTOS
      : PHOTOS.filter((ph) => ph.category === filter);
  }, [filter, preview]);

  const close = useCallback(() => setOpenIndex(null), []);

  const step = useCallback(
    (dir: number) => {
      setDirection(dir);
      setOpenIndex((i) =>
        i === null ? i : (i + dir + visible.length) % visible.length
      );
    },
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, step, close]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <section id="gallery" className="section photo-gallery-section">
      <div className="container">
        <FadeUp className="section-header">
          <span className="pill-badge">04 / GALLERY</span>
          <h2 className="section-title">A Look Inside Villa Rio</h2>
          <p className="section-desc">
            {preview
              ? 'A curated preview of our rooms, lounges, dining areas and grounds.'
              : `Browse ${PHOTOS.length} photos of our rooms, lounges, dining areas and grounds.`}
          </p>
        </FadeUp>

        {!preview && (
          <FadeUp delay={0.1}>
            <div className="gallery-filters" role="tablist">
              {FILTERS.map((f) => {
                const count =
                  f === 'All'
                    ? PHOTOS.length
                    : PHOTOS.filter((ph) => ph.category === f).length;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    className={`filter-chip${filter === f ? ' active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {filter === f && (
                      <motion.span
                        layoutId="filter-chip-bg"
                        className="filter-chip-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="filter-chip-label">
                      {f} <em>{count}</em>
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeUp>
        )}

        <motion.div key={preview ? 'preview' : filter} className="masonry" layout>
          {visible.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              className="masonry-item"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: Math.min(i * 0.04, 0.8),
                ease: LUXURY_EASE,
              }}
              whileHover={{ y: -5 }}
              onClick={() => {
                setDirection(1);
                setOpenIndex(i);
              }}
              aria-label={`Open photo: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={450}
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ width: '100%', height: 'auto' }}
                loading="lazy"
              />
              <span className="masonry-caption">
                <span>{photo.category}</span>
                {photo.alt}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {preview && (
          <FadeUp delay={0.12} className="gallery-view-more">
            <Link href="/gallery" className="btn-dark">
              View More
            </Link>
          </FadeUp>
        )}
      </div>

      <AnimatePresence>
        {current && openIndex !== null && (
          <motion.div
            className="gallery-viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button
              type="button"
              className="viewer-btn viewer-close"
              aria-label="Close"
              onClick={close}
            >
              &times;
            </button>
            <button
              type="button"
              className="viewer-btn viewer-prev"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="viewer-btn viewer-next"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              ›
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={current.src}
                className="viewer-figure"
                custom={direction}
                initial={{ opacity: 0, x: direction * 80, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -80, scale: 0.97 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) step(1);
                  else if (info.offset.x > 80) step(-1);
                }}
              >
                <img src={current.src} alt={current.alt} draggable={false} />
                <figcaption>
                  <span>{current.category}</span> {current.alt}
                  <em>
                    {openIndex + 1} / {visible.length}
                  </em>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
