import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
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

const OFFSETS: Record<RevealDirection, { x?: number; y?: number; scale?: number; rotate?: number }> = {
  up: { y: -36, scale: 0.95 },
  down: { y: -42, scale: 0.94 },
  left: { x: 34, scale: 0.96 },
  right: { x: -34, scale: 0.96 },
  scale: { scale: 0.91, y: -28 },
  none: {},
};

/**
 * Hysteresis-protected IntersectionObserver hook (140px dead-zone).
 * Prevents any infinite flicker/titileo loop when animated elements translate in/out
 * of the viewport edge, while still cleanly replaying when scrolling away and back.
 */
export function useStableInView<T extends HTMLElement>(
  ref: React.RefObject<T | null>
): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const enterObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' }
    );

    const exitObs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setVisible(false);
      },
      { threshold: 0, rootMargin: '140px 0px 140px 0px' }
    );

    enterObs.observe(el);
    exitObs.observe(el);

    return () => {
      enterObs.disconnect();
      exitObs.disconnect();
    };
  }, [ref]);

  return visible;
}

/**
 * Reusable 60fps GPU-only scroll reveal with zero-flicker static outer anchor.
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const offset = OFFSETS[direction];
  const anchorRef = useRef<HTMLDivElement>(null);
  const visible = useStableInView(anchorRef);

  return (
    <div ref={anchorRef} className={className}>
      <motion.div
        initial={{ opacity: 0, ...offset }}
        animate={
          visible
            ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }
            : { opacity: 0, ...offset }
        }
        transition={{
          type: 'spring',
          stiffness: 165,
          damping: 17,
          mass: 0.95,
          delay: visible ? delay : 0,
          opacity: { duration: visible ? 0.35 : 0.15, delay: visible ? delay : 0, ease: 'easeOut' },
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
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

const MASK_INITIAL: Record<NonNullable<MaskRevealProps['from']>, { y?: number; x?: number }> = {
  bottom: { y: 24 },
  top: { y: -24 },
  left: { x: -24 },
  right: { x: 24 },
};

export function MaskReveal({
  children,
  from = 'bottom',
  delay = 0,
  duration = 0.58,
  className = '',
  immediate = false,
}: MaskRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: false, amount: 'some' });
  const start = MASK_INITIAL[from];
  const target = { x: 0, y: 0, opacity: 1 };

  if (immediate) {
    return (
      <div ref={wrapperRef} className={className}>
        <motion.div
          initial={{ y: start.y ?? 0, x: start.x ?? 0, opacity: 0 }}
          animate={target}
          transition={{ duration: Math.min(duration, 0.5), delay: Math.min(delay, 0.16), ease: EASE_LUXURY }}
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
        initial={{ ...start, opacity: 0 }}
        animate={inView ? target : { ...start, opacity: 0 }}
        transition={{ duration, delay, ease: EASE_LUXURY }}
        className="h-full w-full"
        style={{ willChange: 'transform, opacity' }}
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
  const inView = useInView(ref, { once: false, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const startTime = performance.now();
    const totalMs = Math.max(300, duration * 1000);

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / totalMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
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
