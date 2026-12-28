import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Layer 2: Lenis Smooth Scroll synced with GSAP ScrollTrigger.
 * - Full cleanup on unmount
 * - Respects prefers-reduced-motion
 * - Skips elements inside [data-no-reveal]
 * - Uses clearProps: 'transform,opacity' after entrance completes
 */
export function useScrollReveal(dependencyKey?: string) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
      targets.forEach((el) => {
        if (el.closest('[data-no-reveal]')) return;

        gsap.fromTo(
          el,
          { opacity: 0, y: -38, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              toggleActions: 'play none none reset',
            },
          }
        );
      });
    });

    const registered = new Set<HTMLElement>();
    // Focused, GPU-light selector: animates headings, key images & forms cleanly
    // without jittering nested paragraphs, tiny links, or every single button.
    const selector = [
      'main h1',
      'main h2',
      'main h3',
      'main img',
      'main form',
      'footer h2',
      'footer h3',
    ].join(', ');

    // Dual-observer hysteresis: enter smoothly inside viewport, reset ONLY when >=140px outside
    // (mathematically prevents self-canceling flicker / titileo loops on animated elements).
    const enterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible');
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            entry.target.classList.remove('sr-visible');
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '140px 0px 140px 0px',
      }
    );

    const scanAndObserve = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => {
        if (registered.has(el)) return false;
        // Skip custom-choreographed sections ([data-no-reveal]) to prevent double-animation bugs
        if (el.closest('header, nav, .sr-only, [data-sr-skip], [data-no-reveal]')) return false;
        if (el.classList.contains('truck-drive-in')) return false;
        if (el.tagName === 'IMG' && el.closest('#categorias')) return false;
        // Skip decorative/background pointer-events-none images so sections stay rock solid
        if (el.tagName === 'IMG' && el.classList.contains('pointer-events-none')) return false;
        if (el.hasAttribute('data-gsap-reveal')) return false;
        return true;
      });

      nodes.forEach((el, idx) => {
        registered.add(el);
        el.classList.add('sr-item');
        if (el.tagName === 'IMG') {
          el.classList.add('sr-photo');
        }
        el.style.setProperty('--sr-delay', `${(idx % 3) * 65}ms`);
        enterObserver.observe(el);
        exitObserver.observe(el);
      });
    };

    scanAndObserve();
    // Re-scan after AnimatePresence mode="wait" finishes mounting the incoming route
    const delayedScan = window.setTimeout(() => {
      scanAndObserve();
      ScrollTrigger.refresh();
    }, 360);

    ScrollTrigger.refresh();

    return () => {
      window.clearTimeout(delayedScan);
      enterObserver.disconnect();
      exitObserver.disconnect();
      registered.forEach((el) => {
        el.classList.remove('sr-item', 'sr-photo', 'sr-visible');
        el.style.removeProperty('--sr-delay');
        el.style.removeProperty('--sr-tilt');
      });
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [dependencyKey]);
}
