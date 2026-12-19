import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from 'motion/react';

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
 * Cinema-grade clip-path curtain mask reveal on scroll (for headlines, images & panels).
 */
interface MaskRevealProps {
  children: ReactNode;
  from?: 'bottom' | 'left' | 'right' | 'top';
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

const MASK_INITIAL: Record<NonNullable<MaskRevealProps['from']>, { clipPath: string; y?: number; x?: number }> = {
  bottom: { clipPath: 'inset(0% 0% 100% 0%)', y: 18 },
  top: { clipPath: 'inset(100% 0% 0% 0%)', y: -18 },
  left: { clipPath: 'inset(0% 100% 0% 0%)', x: -18 },
  right: { clipPath: 'inset(0% 0% 0% 100%)', x: 18 },
};

export function MaskReveal({
  children,
  from = 'bottom',
  delay = 0,
  duration = 0.62,
  className = '',
  immediate = false,
}: MaskRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  // Observe the UNCLIPPED outer box so IntersectionObserver always triggers reliably!
  const inView = useInView(wrapperRef, { once: true, amount: 0.08 });
  const start = MASK_INITIAL[from];
  const target = { clipPath: 'inset(0% 0% 0% 0%)', x: 0, y: 0 };

  if (immediate) {
    return (
      <div ref={wrapperRef} className={className}>
        <motion.div
          initial={{ y: start.y ?? 0, x: start.x ?? 0, opacity: 0.01 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: Math.min(duration, 0.52), delay: Math.min(delay, 0.16), ease: EASE_LUXURY }}
          className="h-full w-full"
          style={{ willChange: 'transform, opacity' }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={{ ...start, opacity: 0.9 }}
        animate={inView ? { ...target, opacity: 1 } : { ...start, opacity: 0.9 }}
        transition={{ duration, delay, ease: EASE_LUXURY }}
        className="h-full w-full"
        style={{ willChange: 'clip-path, transform' }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth scroll-triggered numeric counter (tabular-nums, zero layout jump).
 */
interface KineticCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function KineticCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.25,
  className = '',
}: KineticCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE_LUXURY,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Luxury mouse-tracking radial spotlight card (zero heavy JS loops).
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(245, 184, 46, 0.16)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </div>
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
