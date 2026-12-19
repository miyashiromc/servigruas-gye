import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from './MotionPrimitives';

const TRUST_ITEMS = [
  { icon: Clock, text: 'Atención prioritaria 24/7' },
  { icon: MapPin, text: 'Guayaquil y Nacional' },
  { icon: ShieldCheck, text: '100% Seguro y Garantizado' },
] as const;

interface HeroSectionProps {
  onNavigateTarifas: () => void;
}

export function HeroSection({ onNavigateTarifas }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Pure GPU parallax glide
  const truckY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const truckScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const emergencyWhatsAppUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito auxilio vial urgente en Guayaquil. ¿Me confirman disponibilidad inmediata?'
  );

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#0B2F75] pt-[74px]"
    >
      {/* Subtle luxury royal ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-16 h-[460px] w-[460px] rounded-full bg-[#1D68FF]/20 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/3 bottom-16 h-72 w-72 rounded-full bg-[#F5B82E]/10 blur-[120px]" />

      {/* Desktop Right-Side Curved Sculpted Showcase (exact DNA of reference, elevated to luxury) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block xl:w-[47%]">
        {/* Sculpted cobalt + signal gold curved border ribbons */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 900"
          preserveAspectRatio="none"
          className="absolute inset-y-0 left-0 z-20 h-full w-32 drop-shadow-[0_0_28px_rgba(245,184,46,0.28)]"
        >
          {/* Outer royal electric cobalt arc */}
          <path
            d="M0,0 L42,0 C118,220 -24,520 56,900 L0,900 Z"
            fill="#0D4EDB"
          />
          {/* Crisp luxury signal gold arc */}
          <path
            d="M28,0 L56,0 C128,225 -8,520 68,900 L42,900 C-26,520 110,220 28,0 Z"
            fill="url(#heroGoldArc)"
          />
          <defs>
            <linearGradient id="heroGoldArc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE07D" />
              <stop offset="50%" stopColor="#F5B82E" />
              <stop offset="100%" stopColor="#D8940D" />
            </linearGradient>
          </defs>
        </svg>

        {/* Smooth parallax clipped hero truck photo */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            clipPath: 'polygon(3% 0, 100% 0, 100% 100%, 4.5% 100%)',
          }}
        >
          <motion.img
            style={{ y: truckY, scale: truckScale, willChange: 'transform' }}
            src={BUSINESS.heroImage}
            alt="Grúa de plataforma hidráulica SERVIGRUAS trasladando un sedán en Guayaquil"
            width={1400}
            height={1000}
            fetchPriority="high"
            className="h-full w-full object-cover object-[58%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040E22]/55 via-transparent to-[#040E22]/25" />
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:flex lg:min-h-[670px] lg:items-center lg:px-10 lg:pb-32 lg:pt-12">
        <motion.div
          style={{ y: copyY, willChange: 'transform' }}
          className="max-w-[500px] lg:max-w-[490px] xl:max-w-[560px]"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F5B82E]/35 bg-[#0D4EDB]/25 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD966] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5B82E]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
              Grúas en Guayaquil · 24/7
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.06, ease: EASE_LUXURY }}
            className="mt-6 font-display text-[clamp(2.35rem,4.4vw,3.95rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-white"
          >
            ¡Auxilio Vial al Instante,{' '}
            <span className="gold-gradient-text block sm:inline">
              Llegamos Rápido!
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_LUXURY }}
            className="mt-4 font-display text-[17.5px] font-semibold leading-snug text-[#FFE07D] sm:text-[19.5px]"
          >
            Grúas y Rescate en Guayaquil 24/7 — Rápido, Seguro y Profesional
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_LUXURY }}
            className="mt-4 max-w-lg text-[15px] leading-[1.68] text-[#C8D6F0] sm:text-[16px]"
          >
            Servicio inmediato de plataforma hidráulica sin arrastre para autos, camionetas, SUVs
            y vehículos bajos. Cobertura total en Guayaquil, Samborondón, Daule, Durán, Vía a la
            Costa y rutas nacionales.
          </motion.p>

          {/* Dual signature CTAs (gold + emerald WhatsApp) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.28, ease: EASE_LUXURY }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#/tarifas"
              onClick={(e) => {
                e.preventDefault();
                onNavigateTarifas();
              }}
              className="btn-signal-gold group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-extrabold whitespace-nowrap"
            >
              <span>Solicitar Grúa Ahora</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={emergencyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-luxury inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-extrabold whitespace-nowrap"
            >
              <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
              <span>WhatsApp Emergencia 24/7</span>
            </a>
          </motion.div>

          {/* Trust bar matching original reference */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.36, ease: EASE_LUXURY }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/12 pt-5 text-[12.5px] font-medium text-[#DBE6FA]"
          >
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <span key={text} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-[#FFD966]" aria-hidden="true" />
                <span>{text}</span>
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Mobile/Tablet sculpted truck visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: EASE_LUXURY }}
          className="relative mt-10 overflow-hidden rounded-[2rem] border-2 border-[#F5B82E]/50 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] lg:hidden"
        >
          <img
            src={BUSINESS.heroImage}
            alt="Grúa de plataforma hidráulica SERVIGRUAS en Guayaquil"
            width={900}
            height={600}
            fetchPriority="high"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/50 via-transparent to-transparent" />
        </motion.div>
      </div>

      {/* Swept luxury multi-layer curve transition (Electric Cobalt → Signal Gold → Alabaster White) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-20 h-14 w-full sm:h-20 lg:h-24"
      >
        <path
          d="M0,48 C340,115 920,-12 1440,58 L1440,110 L0,110 Z"
          fill="#0D4EDB"
          opacity="0.85"
        />
        <path
          d="M0,62 C360,122 950,6 1440,70 L1440,110 L0,110 Z"
          fill="#F5B82E"
        />
        <path
          d="M0,74 C380,126 980,22 1440,82 L1440,110 L0,110 Z"
          fill="#F6F8FC"
        />
      </svg>
    </section>
  );
}
