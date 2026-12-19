import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Home, ListOrdered, MapPin, Wrench } from 'lucide-react';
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
  cobertura: MapPin,
};

/**
 * Signature Kindev Curved-Notch Mobile Bottom Navigation Bar.
 * Royal Navy wave with spring-animated floating gold orb tracking active section.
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

  const generatePath = (center: number, width: number) => {
    const top = 16;
    const halfNotch = 42;
    const left = Math.max(0, center - halfNotch);
    const right = Math.min(width, center + halfNotch);
    return `M 0,${top} L ${left},${top} C ${left + 16},${top} ${center - 18},48 ${center},48 C ${center + 18},48 ${right - 16},${top} ${right},${top} L ${width},${top} L ${width},76 L 0,76 Z`;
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

  return (
    <nav aria-label="Navegación móvil SERVIGRUAS" className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div
        ref={mobileNavRef}
        className="relative w-full select-none"
        style={{ height: 'calc(76px + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="pointer-events-none absolute inset-x-0 -bottom-1 h-10 bg-[#06183A]" />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[76px] w-full drop-shadow-[0_-6px_18px_rgba(4,14,34,0.45)]"
          viewBox={`0 0 ${mobileNavWidth} 76`}
          preserveAspectRatio="none"
        >
          <motion.path
            d={generatePath(activeCenter, mobileNavWidth)}
            fill="#06183A"
            animate={{ d: generatePath(activeCenter, mobileNavWidth) }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
          />
        </svg>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[2px] z-20 grid h-[52px] w-[52px] place-items-center rounded-full ring-2 ring-[#38BDF8]/80"
          style={{
            background: 'linear-gradient(135deg, #FFE07D 0%, #F5B82E 58%, #E09C0D 100%)',
            boxShadow: '0 8px 22px rgba(245, 184, 46, 0.35), 0 0 14px rgba(56, 189, 248, 0.25)',
          }}
          initial={false}
          animate={{ left: activeCenter - 26 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
        >
          {React.createElement(SECTION_ICONS[HEADER_NAV_ITEMS[activeIndex].id], {
            className: 'h-6 w-6 text-[#06183A]',
          })}
        </motion.div>

        <div className="relative z-10 flex h-full w-full items-center pt-3 pb-[env(safe-area-inset-bottom,0px)]">
          {HEADER_NAV_ITEMS.map((item) => {
            const Icon = SECTION_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
              >
                <span
                  className={`flex flex-col items-center justify-center transition-[opacity,transform] duration-200 ${
                    isActive
                      ? 'pointer-events-none translate-y-2 scale-75 opacity-0'
                      : 'opacity-85 group-hover:opacity-100 active:scale-95'
                  }`}
                >
                  <Icon className="h-5 w-5 text-blue-100/90" aria-hidden="true" />
                  <span className="mt-1 max-w-full truncate whitespace-nowrap text-[10px] font-bold leading-none tracking-tight text-blue-100/90">
                    {item.shortLabel}
                  </span>
                </span>
                {isActive && <span className="sr-only">Sección actual</span>}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
