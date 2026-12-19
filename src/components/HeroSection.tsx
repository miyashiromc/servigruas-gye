import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY, MaskReveal } from './MotionPrimitives';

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

  // Multi-layer GPU parallax choreography
  const truckY = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const truckScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.13]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const emergencyWhatsAppUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito auxilio vial urgente en Guayaquil. ¿Me confirman disponibilidad inmediata?'
  );

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#0B2F75] pt-[74px]"
    >
      {/* Subtle architectural telemetry grid + drifting aurora glows */}
      <div className="bg-royal-grid pointer-events-none absolute inset-0 opacity-45" />
      <motion.div
        style={{ y: glowY, willChange: 'transform' }}
        className="pointer-events-none absolute -left-24 top-12 h-[480px] w-[480px] rounded-full bg-[#1D68FF]/24 blur-[135px]"
      />
      <motion.div
        style={{ y: glowY, willChange: 'transform' }}
        className="pointer-events-none absolute left-1/3 bottom-10 h-80 w-80 rounded-full bg-[#F5B82E]/12 blur-[125px]"
      />

      {/* Hidden SVG clip-path definition for TRUE organic S-curve image mask */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="heroOrganicMask" clipPathUnits="objectBoundingBox">
            <path d="M0.095,0 L1,0 L1,1 L0.115,1 C-0.015,0.62 0.215,0.28 0.095,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Desktop Right-Side Organic Masked Showcase */}
      <motion.div
        initial={{ opacity: 0, x: 42 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, ease: EASE_LUXURY }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden lg:block xl:w-[49%]"
      >
        {/* Sculpted cobalt + shimmering signal-gold twin ribbon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 900"
          preserveAspectRatio="none"
          className="absolute inset-y-0 left-0 z-20 h-full w-40 drop-shadow-[0_0_32px_rgba(245,184,46,0.3)]"
        >
          <defs>
            <linearGradient id="heroGoldArc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE99E" />
              <stop offset="48%" stopColor="#F5B82E" />
              <stop offset="100%" stopColor="#D8940D" />
            </linearGradient>
            <linearGradient id="heroCobaltArc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1D68FF" />
              <stop offset="55%" stopColor="#0D4EDB" />
              <stop offset="100%" stopColor="#062B80" />
            </linearGradient>
          </defs>
          {/* Outer royal cobalt curve matching objectBoundingBox S-curve */}
          <path
            d="M0,0 L76,0 C172,252 -12,558 92,900 L0,900 Z"
            fill="url(#heroCobaltArc)"
          />
          {/* Inner crisp gold luxury arc */}
          <path
            d="M66,0 L86,0 C182,252 -2,558 102,900 L82,900 C-18,558 164,252 66,0 Z"
            fill="url(#heroGoldArc)"
          />
        </svg>

        {/* Smooth S-curve masked truck photo with GPU parallax */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{ clipPath: 'url(#heroOrganicMask)' }}
        >
          <motion.img
            style={{ y: truckY, scale: truckScale, willChange: 'transform' }}
            src={BUSINESS.heroImage}
            alt="Grúa de plataforma hidráulica SERVIGRUAS trasladando un sedán en Guayaquil"
            width={1400}
            height={1000}
            fetchPriority="high"
            className="h-full w-full object-cover object-[56%_center]"
          />
          {/* Cinematic vignette & golden horizon tint */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#040E22]/60 via-transparent to-[#040E22]/22" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040E22]/28 via-transparent to-transparent" />
        </div>

        {/* Floating luxury telemetry glass chip (single sleek accent) */}
        <motion.div
          style={{ y: badgeY, willChange: 'transform' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: EASE_LUXURY }}
          className="absolute bottom-28 right-8 z-30 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#040E22]/78 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <div className="leading-tight">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFE07D]">
              En Ruta · Guayaquil
            </p>
            <p className="text-[12.5px] font-bold text-white">
              Plataforma Hidráulica 24/7
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:flex lg:min-h-[680px] lg:items-center lg:px-10 lg:pb-32 lg:pt-12">
        <motion.div
          style={{ y: copyY, willChange: 'transform' }}
          className="max-w-[500px] lg:max-w-[475px] xl:max-w-[545px]"
        >
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F5B82E]/35 bg-[#0D4EDB]/28 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD966] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5B82E]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
              Grúas en Guayaquil · 24/7
            </span>
          </motion.div>

          {/* Curtain-masked kinetic headline */}
          <h1 className="mt-6 font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.025em] text-white">
            <MaskReveal from="bottom" delay={0.06} duration={0.68} immediate>
              <span className="block">¡Auxilio Vial</span>
            </MaskReveal>
            <MaskReveal from="bottom" delay={0.14} duration={0.68} immediate>
              <span className="block">al Instante,</span>
            </MaskReveal>
            <MaskReveal from="bottom" delay={0.22} duration={0.72} immediate>
              <span className="gold-gradient-text block">Llegamos Rápido!</span>
            </MaskReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.28, ease: EASE_LUXURY }}
            className="mt-4 font-display text-[17.5px] font-semibold leading-snug text-[#FFE07D] sm:text-[19px]"
          >
            Grúas y Rescate en Guayaquil 24/7 — Rápido, Seguro y Profesional
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.34, ease: EASE_LUXURY }}
            className="mt-4 max-w-lg text-[15px] leading-[1.68] text-[#C8D6F0] sm:text-[15.5px]"
          >
            Servicio inmediato de plataforma hidráulica sin arrastre para autos, camionetas, SUVs
            y vehículos bajos. Cobertura total en Guayaquil, Samborondón, Daule, Durán, Vía a la
            Costa y rutas nacionales.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: EASE_LUXURY }}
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

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.5, ease: EASE_LUXURY }}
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

        {/* Mobile/Tablet sculpted truck visual with mask reveal */}
        <MaskReveal
          from="bottom"
          delay={0.22}
          duration={0.78}
          immediate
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/70 via-transparent to-transparent" />
          <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#040E22]/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFE07D]">
              En Ruta · Guayaquil 24/7
            </span>
          </div>
        </MaskReveal>
      </div>

      {/* Swept luxury multi-layer curve transition */}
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
