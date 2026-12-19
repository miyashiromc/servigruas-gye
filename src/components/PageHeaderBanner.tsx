import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import type { PageId } from '../utils/router';
import { EASE_LUXURY } from './MotionPrimitives';

interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumb: string;
  onNavigate: (pageId: PageId) => void;
  bottomFill?: string;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumb,
  onNavigate,
  bottomFill = '#F6F8FC',
}: PageHeaderBannerProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#0B2F75] pb-20 pt-28 text-white sm:pb-24 sm:pt-32">
      {/* Subtle cobalt & gold ambient glows */}
      <div className="bg-royal-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-20 top-12 h-72 w-72 rounded-full bg-[#1D68FF]/22 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-64 w-64 rounded-full bg-[#F5B82E]/12 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Ruta de navegación" className="mb-5 flex items-center gap-1.5 text-xs text-blue-200/85">
          <a
            href="#/inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('inicio');
            }}
            className="transition-colors hover:text-[#FFD966]"
          >
            Inicio
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" aria-hidden="true" />
          <span className="font-semibold text-[#FFE07D]">{breadcrumb}</span>
        </nav>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_LUXURY }}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE_LUXURY }}
          className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.025em]"
        >
          {title}{' '}
          {accentWord && <span className="gold-gradient-text">{accentWord}</span>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.12, ease: EASE_LUXURY }}
          className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#C8D6F0] sm:text-[17px]"
        >
          {description}
        </motion.p>
      </div>

      {/* Swept gold transition wave into page body */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-10 h-10 w-full sm:h-14"
      >
        <path
          d="M0,26 C380,76 1040,-4 1440,38 L1440,72 L0,72 Z"
          fill="#F5B82E"
        />
        <path
          d="M0,38 C400,82 1060,12 1440,48 L1440,72 L0,72 Z"
          fill={bottomFill}
        />
      </svg>
    </section>
  );
}
