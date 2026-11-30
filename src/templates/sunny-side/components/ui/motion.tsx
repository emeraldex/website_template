'use client';

import { MotionConfig, motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Wraps the template so every Framer Motion animation respects the visitor's
 * prefers-reduced-motion setting (transforms are skipped, fades stay). Done
 * here rather than branching on useReducedMotion() in render, which would make
 * the server and client markup disagree.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * A springy "sticker slapped on" entrance the first time something scrolls
 * into view. Under prefers-reduced-motion (via MotionRoot) it only fades.
 */
export function Pop({
  children,
  delay = 0,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9, rotate: rotate - 3, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, rotate, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
    >
      {children}
    </motion.div>
  );
}
