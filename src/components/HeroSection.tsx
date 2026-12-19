import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from './MotionPrimitives';

const QUICK_SCENARIOS = [
  { label: 'Auto varado', msg: 'Hola SERVIGRUAS, mi vehículo se quedó varado y necesito grúa de plataforma.' },
  { label: 'Sin batería', msg: 'Hola SERVIGRUAS, necesito paso de corriente / auxilio de batería en Guayaquil.' },
  { label: 'Accidente / rescate', msg: 'Hola SERVIGRUAS, necesito unidad de rescate urgente en vía.' },
  { label: 'Ruta provincial', msg: 'Hola SERVIGRUAS, deseo cotizar un traslado provincial desde Guayaquil.' },
] as const;

const TRUST_ITEMS = [
  { icon: Clock, text: 'Atención 24/7 incl. feriados' },
  { icon: MapPin, text: 'Guayaquil & todo Ecuador' },
  { icon: ShieldCheck, text: 'Anclaje seguro sin arrastre' },
] as const;

interface HeroSectionProps {
  onNavigateTarifas: () => void;
}

/**
 * Full-bleed cinematic Hero — Baruc Car Center × Kindev Luxury Standard.
 * Zero flat cartoon vertical stripes: edge-to-edge photography blended with
 * directional Royal Navy scrims, GPU parallax, and thin razor gold bottom curve.
 */
export function HeroSection({ onNavigateTarifas }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -26]);

  const emergencyWhatsAppUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito auxilio vial urgente en Guayaquil. ¿Me confirman disponibilidad inmediata?'
  );

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#041029] text-white lg:min-h-[780px] xl:min-h-[840px]"
    >
      {/* Full-bleed edge-to-edge background photography (from y=0 behind header!) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.img
          style={{ y: bgY, scale: bgScale, willChange: 'transform' }}
          src={BUSINESS.heroImage}
          alt="Grúa de plataforma hidráulica SERVIGRUAS en puente costero de Guayaquil"
          width={1600}
          height={1000}
          fetchPriority="high"
          className="h-full w-full object-cover object-[68%_center] sm:object-[64%_center] lg:object-[72%_46%]"
        />
        {/* Luxury directional Royal Navy cinema scrim (zero harsh cut line!) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(95deg,rgba(4,16,41,0.96)_0%,rgba(6,22,54,0.88)_36%,rgba(8,30,72,0.52)_62%,rgba(4,16,41,0.18)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041029] via-transparent to-[#041029]/65"
        />
        {/* Mobile readability reinforcement */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#041029]/38 lg:hidden"
        />
        {/* Animated warm gold ambient horizon glow + diagonal light sweep */}
        <div
          aria-hidden="true"
          className="animate-aurora-a absolute -left-24 top-1/4 h-[440px] w-[440px] rounded-full bg-[#F5B82E]/[0.13] blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="animate-aurora-b absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-[#1D68FF]/22 blur-[125px]"
        />
        <div
          aria-hidden="true"
          className="animate-beam-sweep absolute inset-y-0 left-0 w-80 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y: copyY, willChange: 'transform' }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-28 sm:px-8 sm:pb-32 sm:pt-32 lg:px-10 lg:pb-36 lg:pt-36"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE_LUXURY }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F5B82E]/35 bg-[#06183A]/70 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-85" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
              En ruta ahora · Guayaquil 24/7
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.06, ease: EASE_LUXURY }}
            className="mt-6 font-display text-[clamp(2.55rem,5.8vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white [text-shadow:_0_4px_24px_rgba(4,12,32,0.55)]"
          >
            Auxilio vial de{' '}
            <span className="gold-gradient-text block sm:inline">respuesta inmediata.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_LUXURY }}
            className="mt-6 max-w-xl text-[16px] leading-[1.68] text-[#D7E3F8] sm:text-[18px]"
          >
            Grúas de plataforma hidráulica sin arrastre, rescate en carretera y asistencia
            ligera en Guayaquil, Samborondón, Daule, Durán y todo el Ecuador.
          </motion.p>

          {/* Primary Luxury CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.22, ease: EASE_LUXURY }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href={emergencyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signal-gold group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[14.5px] font-extrabold whitespace-nowrap"
            >
              <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
              <span>Solicitar Grúa por WhatsApp</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onNavigateTarifas}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#06183A]/55 px-7 py-4 text-[14.5px] font-semibold text-white whitespace-nowrap backdrop-blur-md transition-all duration-300 hover:border-[#F5B82E]/70 hover:bg-[#0B2559]/75"
            >
              <Phone className="h-4 w-4 text-[#FFD966]" aria-hidden="true" />
              <span>Cotizar traslado</span>
            </button>
          </motion.div>

          {/* Interactive 1-tap scenario pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.3, ease: EASE_LUXURY }}
            className="mt-8"
          >
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8BFE5]">
              ¿Qué necesitas ahora? Respuesta directa:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_SCENARIOS.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(item.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-[#E6EEFC] backdrop-blur-md transition-all duration-200 hover:border-[#F5B82E]/70 hover:bg-[#F5B82E]/20 hover:text-[#FFE99E]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Subtle trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/14 pt-5 text-[12.5px] font-medium text-[#D7E3F8]"
          >
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <span key={text} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-[#FFD966]" aria-hidden="true" />
                <span>{text}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Razor-refined subtle bottom transition curve (Baruc Car Center standard!) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-20 h-9 w-full sm:h-12 lg:h-14"
      >
        <path
          d="M0,44 C360,78 1080,4 1440,40 L1440,72 L0,72 Z"
          fill="#F5B82E"
        />
        <path
          d="M0,52 C380,82 1060,16 1440,50 L1440,72 L0,72 Z"
          fill="#06183A"
        />
      </svg>
    </section>
  );
}
