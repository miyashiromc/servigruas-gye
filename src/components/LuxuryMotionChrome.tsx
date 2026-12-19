import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';
import { BUSINESS } from '../config/business';

interface LuxuryMotionChromeProps {
  routeKey: string;
}

/**
 * Layer 1: Global Luxury Motion Chrome
 * - Top razor scroll progress bar (useScroll + useSpring)
 * - Soft ambient cursor spotlight (pointer: fine only, pointer-events-none)
 * - Fast editorial route-change curtain with SERVIGRUAS emblem
 */
export function LuxuryMotionChrome({ routeKey }: LuxuryMotionChromeProps) {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Ambient spotlight following cursor only on fine-pointer devices
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const pointerX = useMotionValue(-320);
  const pointerY = useMotionValue(-320);
  const springX = useSpring(pointerX, { stiffness: 160, damping: 28, mass: 0.4 });
  const springY = useSpring(pointerY, { stiffness: 160, damping: 28, mass: 0.4 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(245, 184, 46, 0.075), rgba(13, 78, 219, 0.05) 36%, transparent 72%)`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches || reduced.matches) return;

    setHasFinePointer(true);
    const onMove = (e: PointerEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pointerX, pointerY]);

  // Brief editorial curtain on route switch (skip very first mount)
  const [curtainVisible, setCurtainVisible] = useState(false);
  const [lastKey, setLastKey] = useState(routeKey);

  useEffect(() => {
    if (routeKey === lastKey) return;
    setLastKey(routeKey);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    setCurtainVisible(true);
    const timer = window.setTimeout(() => setCurtainVisible(false), 380);
    return () => window.clearTimeout(timer);
  }, [routeKey, lastKey]);

  return (
    <>
      {/* 1. Razor Brand Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothScaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-gradient-to-r from-[#0D4EDB] via-[#FFE07D] to-[#F5B82E] shadow-[0_0_12px_rgba(245,184,46,0.75)]"
      />

      {/* 2. Ambient Cursor Spotlight (desktop fine pointer only) */}
      {hasFinePointer && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none fixed inset-0 z-[35]"
        />
      )}

      {/* 3. Fast Editorial Route Transition Curtain */}
      <AnimatePresence>
        {curtainVisible && (
          <motion.div
            key={`curtain-${routeKey}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center bg-gradient-to-br from-[#040E22]/96 via-[#071D49]/96 to-[#040E22]/96 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.06, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <img
                src={BUSINESS.logoUrl}
                alt=""
                width={120}
                height={70}
                className="h-14 w-auto object-contain drop-shadow-[0_0_24px_rgba(245,184,46,0.45)]"
              />
              <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent via-[#FFE07D] to-transparent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
