import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Home, ListOrdered, Phone, Wrench } from 'lucide-react';
import { HEADER_NAV_ITEMS, type NavSectionId } from './Header';

interface MobileBottomBarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const SECTION_ICONS: Record<NavSectionId, React.ComponentType<{ className?: string }>> = {
  inicio: Home,
  servicios: Wrench,
  'como-funciona': ListOrdered,
  tarifas: Calculator,
  contacto: Phone,
};

/**
 * Native App-Grade Curved-Notch Mobile Bottom Navigation Bar:
 * - Royal Navy wave with thin luminous gold/cyan accent border
 * - Spring-animated floating gold orb with active section micro-label beneath
 * - Tactile tap feedback & full iOS/Android safe-area support
 */
export function MobileBottomBar({ activeSection, onNavigate }: MobileBottomBarProps) {
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const [mobileNavWidth, setMobileNavWidth] = useState(
    typeof window === 'undefined' ? 390 : window.innerWidth
  );

  const activeIndex = Math.max(
    0,
    HEADER_NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );
  const itemWidth = mobileNavWidth / HEADER_NAV_ITEMS.length;
  const activeCenter = (activeIndex + 0.5) * itemWidth;

  const generateWavePath = (center: number, width: number, fill: boolean) => {
    const top = 16;
    const halfNotch = 40;
    const left = Math.max(0, center - halfNotch);
    const right = Math.min(width, center + halfNotch);
    const curve = `M 0,${top} L ${left},${top} C ${left + 15},${top} ${center - 18},48 ${center},48 C ${center + 18},48 ${right - 15},${top} ${right},${top} L ${width},${top}`;
    return fill ? `${curve} L ${width},80 L 0,80 Z` : curve;
  };

  useEffect(() => {
    const container = mobileNavRef.current;
    if (!container) return;

    const measure = () => {
      const width = Math.round(container.getBoundingClientRect().width);
      if (width > 0) setMobileNavWidth((prev) => (prev === width ? prev : width));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const activeShortLabel = HEADER_NAV_ITEMS[activeIndex].shortLabel;

  return (
    <nav aria-label="Navegación móvil SERVIGRUAS" className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div
        ref={mobileNavRef}
        className="relative w-full select-none"
        style={{ height: 'calc(80px + env(safe-area-inset-bottom, 0px))' }}
      >
        {/* Solid safe-area extension fill */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-1 h-12 bg-[#06183A]" />

        {/* Animated wave background + razor gold rim highlight */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[80px] w-full drop-shadow-[0_-6px_16px_rgba(4,14,34,0.42)]"
          viewBox={`0 0 ${mobileNavWidth} 80`}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mobileBarRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.35)" />
              <stop offset="50%" stopColor="rgba(255,224,125,0.85)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.35)" />
            </linearGradient>
          </defs>
          <motion.path
            d={generateWavePath(activeCenter, mobileNavWidth, true)}
            fill="#06183A"
            animate={{ d: generateWavePath(activeCenter, mobileNavWidth, true) }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
          />
          <motion.path
            d={generateWavePath(activeCenter, mobileNavWidth, false)}
            fill="none"
            stroke="url(#mobileBarRim)"
            strokeWidth="1.5"
            animate={{ d: generateWavePath(activeCenter, mobileNavWidth, false) }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
          />
        </svg>

        {/* Spring-animated floating brand gold orb */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[2px] z-20 flex flex-col items-center"
          initial={false}
          animate={{ left: activeCenter - 26 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.78 }}
        >
          <motion.div
            key={activeSection}
            initial={{ scale: 0.82, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="grid h-[52px] w-[52px] place-items-center rounded-full ring-2 ring-[#FFE07D]/90"
            style={{
              background: 'linear-gradient(135deg, #FFE88A 0%, #F5B82E 58%, #D8940D 100%)',
              boxShadow: '0 8px 20px rgba(245, 184, 46, 0.42)',
            }}
          >
            {React.createElement(SECTION_ICONS[HEADER_NAV_ITEMS[activeIndex].id], {
              className: 'h-6 w-6 text-[#06183A] stroke-[2.3]',
            })}
          </motion.div>
          <span className="mt-1 whitespace-nowrap font-display text-[9.5px] font-extrabold leading-none tracking-tight text-[#FFE07D]">
            {activeShortLabel}
          </span>
        </motion.div>

        {/* Touch targets (48px+ ergonomic thumb zone) */}
        <div className="relative z-10 flex h-full w-full items-center pt-4 pb-[env(safe-area-inset-bottom,0px)]">
          {HEADER_NAV_ITEMS.map((item) => {
            const Icon = SECTION_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => onNavigate(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFE07D]"
              >
                <span
                  className={`flex flex-col items-center justify-center transition-[opacity,transform] duration-200 ${
                    isActive
                      ? 'pointer-events-none translate-y-2 scale-75 opacity-0'
                      : 'opacity-85 group-hover:opacity-100'
                  }`}
                >
                  <Icon className="h-5 w-5 text-blue-100/90" aria-hidden="true" />
                  <span className="mt-1 max-w-full truncate whitespace-nowrap text-[10px] font-bold leading-none tracking-tight text-blue-100/90">
                    {item.shortLabel}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
