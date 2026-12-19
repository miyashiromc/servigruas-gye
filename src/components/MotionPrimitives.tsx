import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

const OFFSETS: Record<RevealDirection, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  down: { y: -24 },
  left: { x: 32 },
  right: { x: -32 },
  scale: { scale: 0.94, y: 16 },
  none: {},
};

/**
 * Reusable 60fps GPU-only scroll reveal (transform + opacity only).
 * Uses low viewport threshold so nothing ever stalls at opacity: 0.
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.55,
  className = '',
}: ScrollRevealProps) {
  const offset = OFFSETS[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ultra-slim metallic gold scroll progress rail pinned to the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-gradient-to-r from-[#0D4EDB] via-[#F5B82E] to-[#FFE07D]"
    />
  );
}
