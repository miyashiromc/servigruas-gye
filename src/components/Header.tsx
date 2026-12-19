import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { PAGE_ROUTES, type PageId } from '../utils/router';

export type NavSectionId = PageId;
export const HEADER_NAV_ITEMS = PAGE_ROUTES;

interface HeaderProps {
  activeSection: PageId;
  onNavigate: (id: PageId) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil. ¿Me confirman disponibilidad?'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-300 ease-out ${
        scrolled
          ? 'border-b border-blue-200/22 bg-[#06183A]/95 shadow-[0_14px_38px_-16px_rgba(2,8,23,0.95)] backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-[#040E22]/75 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        {/* Official transparent logo + brand wordmark */}
        <a
          href="#/inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('inicio');
          }}
          className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B82E] sm:gap-3"
          aria-label={`Ir al inicio de ${BUSINESS.brandName}`}
        >
          <img
            src={BUSINESS.logoUrl}
            alt={`Logo oficial ${BUSINESS.brandName}`}
            width={140}
            height={80}
            className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-105 sm:h-12 md:h-14"
          />
          <div className="flex flex-col leading-none max-[359px]:hidden">
            <span className="font-display text-[13px] font-black tracking-tight text-white whitespace-nowrap sm:text-[17px]">
              SERVI<span className="text-[#FFD966]">GRUAS</span>
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.16em] text-blue-200/85 sm:text-[9.5px]">
              Rescate Vial · 24/7
            </span>
          </div>
        </a>

        {/* Desktop Nav: exactly 5 clean items with spring layoutId gold pill (Kindev Standard) */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1.5 md:flex lg:gap-2.5">
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-[13.5px] whitespace-nowrap transition-colors duration-200 lg:px-4 ${
                  isActive
                    ? 'font-bold text-[#06132B]'
                    : 'font-semibold text-blue-100/90 hover:text-[#FFD966]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="servigruas-header-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFE07D] to-[#F5B82E] shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Clean WhatsApp CTA (Kindev Standard) */}
        <motion.a
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp 24/7"
          className="btn-whatsapp-luxury inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-extrabold whitespace-nowrap sm:min-h-[44px] sm:gap-2 sm:px-5 sm:text-[13.5px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0 stroke-[2.3]" aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>
      </div>
    </header>
  );
}
