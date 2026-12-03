'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.85,
  y = 28,
  className,
}: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (stagger: number = 0.12) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: LUXURY_EASE,
    },
  },
};

interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  className?: string;
}

export function StaggerGroup({
  children,
  stagger = 0.12,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {children}
    </motion.div>
  );
}
