import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import type { PageId } from '../utils/router';
import { DynamicBackdrop } from './DynamicBackdrop';
import { EASE_LUXURY } from './MotionPrimitives';

import imgFlatbed from '../assets/images/service_flatbed_1797657809132.webp';
import imgSteps from '../assets/images/steps_tow_truck_1797657810914.webp';
import imgRescue from '../assets/images/service_rescue_1797657809264.webp';
import imgProvincial from '../assets/images/service_provincial_1797657810994.webp';

const BANNER_IMAGES: Record<string, string> = {
  Servicios: imgFlatbed,
  'Cómo Funciona': imgSteps,
  Tarifas: imgRescue,
  Cobertura: imgProvincial,
};

interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumb: string;
  onNavigate: (pageId: PageId) => void;
  bottomFill?: string;
  bgImage?: string;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumb,
  onNavigate,
  bottomFill = '#F6F8FC',
  bgImage,
}: PageHeaderBannerProps) {
  const resolvedImage = bgImage ?? BANNER_IMAGES[breadcrumb] ?? imgFlatbed;

  return (
    <section className="relative isolate overflow-hidden bg-[#040E22] pb-24 pt-28 text-white sm:pb-28 sm:pt-36">
      {/* Full-bleed background photograph seamlessly behind transparent header */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          src={resolvedImage}
          alt={`SERVIGRUAS ${breadcrumb}`}
          width={1600}
          height={900}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(95deg,rgba(4,14,34,0.92)_0%,rgba(6,22,54,0.74)_46%,rgba(8,30,72,0.34)_78%,rgba(4,14,34,0.22)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#040E22]/85 via-transparent to-[#040E22]/30"
        />
      </div>

      {/* Subtle Royal Navy aurora & light sweep */}
      <DynamicBackdrop variant="royal" showBeam />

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
