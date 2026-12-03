'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

interface LightboxProps {
  src: string | null;
  onClose: () => void;
}

export function Lightbox({ src, onClose }: LightboxProps) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="lightbox open"
          aria-hidden={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <button
            type="button"
            className="modal-close lightbox-close"
            aria-label="Close image preview"
            onClick={onClose}
          >
            &times;
          </button>
          {src.endsWith('.mp4') ? (
            <motion.video
              src={src}
              controls
              autoPlay
              loop
              playsInline
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
            />
          ) : (
            <motion.img
              src={src}
              alt="Expanded gallery view"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
