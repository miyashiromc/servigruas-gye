import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from 'motion/react';
import {
  ArrowRight,
  Calculator,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { BreakoutDispatchBand } from '../components/BreakoutDispatchBand';
import { DynamicBackdrop } from '../components/DynamicBackdrop';
import { HeroSection } from '../components/HeroSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { SlantedPillarsShowcase } from '../components/SlantedPillarsShowcase';
import { VehicleCategoriesBand } from '../components/VehicleCategoriesBand';
import {
  EASE_LUXURY,
  KineticCounter,
  MaskReveal,
  ScrollReveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import {
  BUSINESS,
  COVERAGE_ZONES,
  SERVICES,
  type ServiceId,
} from '../config/business';
import type { PageId } from '../utils/router';
import { buildWhatsAppUrl } from '../utils/dispatch';

interface HomePageProps {
  onNavigate: (pageId: PageId) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

const MARQUEE_ITEMS = [
  'Plataforma Hidráulica Sin Arrastre',
  'Auxilio Vial 24/7',
  'Anclaje Certificado de 4 Puntos',
  'Guayaquil · Samborondón · Daule · Durán',
  'Rutas Provinciales y Nacionales',
  'Factura Electrónica para Empresas y Seguros',
  'Atención en Feriados',
] as const;

const AUTHORITY_METRICS = [
  { value: 24, suffix: '/7', label: 'Despacho continuo en vía' },
  { value: 365, suffix: '', label: 'Días al año incl. feriados' },
  { value: 4, suffix: ' pts', label: 'Anclaje certificado' },
  { value: 100, suffix: '%', label: 'Plataforma sin arrastre' },
] as const;

const SAMPLE_REVIEWS = [
  {
    quote:
      'Se me quedó el carro automático en la Av. Juan Tanca Marengo a las 11 pm. Llegaron rápido, lo subieron en plataforma sin raspar nada y me confirmaron el valor antes de salir.',
    author: 'Carlos M.',
    zone: 'Guayaquil Norte',
  },
  {
    quote:
      'Excelente atención en ruta a Samborondón. Me mandaron ubicación y foto al cargar la camioneta hasta el taller. Muy recomendados.',
    author: 'Andrea V.',
    zone: 'Samborondón',
  },
  {
    quote:
      'Necesitaba batería descargada en parqueadero subterráneo y resolvieron en minutos con total profesionalismo y factura electrónica.',
    author: 'Roberto S.',
    zone: 'Centro de Guayaquil',
  },
] as const;

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('plataforma');
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);

  const showcaseRef = useRef<HTMLElement>(null);
  const bentoRef = useRef<HTMLElement>(null);

  // Scroll-linked SVG stroke & counter-parallax for showcase
  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const cardEvenY = useTransform(showcaseProgress, [0, 1], [16, -16]);
  const cardOddY = useTransform(showcaseProgress, [0, 1], [-14, 14]);
  const svgPathLength = useTransform(showcaseProgress, [0.1, 0.7], [0, 1]);

  // Counter-parallax for editorial coverage bento photo
  const { scrollYProgress: bentoProgress } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  });
  const bentoImgY = useTransform(bentoProgress, [0, 1], [-22, 22]);

  // 3D tilt for main showcase frame
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(useTransform(tiltY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 26,
  });
  const smoothTiltY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 26,
  });
  const showcaseTiltStyle: MotionStyle = {
    rotateX: smoothTiltX,
    rotateY: smoothTiltY,
    transformPerspective: 1200,
    willChange: 'transform',
  };

  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === activeServiceId)
  );
  const activeService = SERVICES[activeIndex];

  // Auto-advance interactive showcase every 5.2s (pauses on hover!)
  useEffect(() => {
    if (isShowcasePaused) return;
    const id = window.setInterval(() => {
      setActiveServiceId((prev) => {
        const idx = SERVICES.findIndex((s) => s.id === prev);
        return SERVICES[(idx + 1) % SERVICES.length].id;
      });
    }, 5200);
    return () => window.clearInterval(id);
  }, [isShowcasePaused]);

  const cycleService = (delta: number) => {
    const nextIdx = (activeIndex + delta + SERVICES.length) % SERVICES.length;
    setActiveServiceId(SERVICES[nextIdx].id);
  };

  const activeReview = SAMPLE_REVIEWS[reviewIndex];

  const emergencyUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil. ¿Me confirman disponibilidad?'
  );

  const cycleReview = (delta: number) => {
    setReviewIndex((prev) => (prev + delta + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length);
  };

  return (
    <>
      {/* 1. Full-Bleed Cinematic Hero */}
      <HeroSection onNavigateTarifas={() => onNavigate('tarifas')} />

      {/* 2. Infinite Luxury Marquee Strip */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-blue-200/15 bg-[#06183A] py-4 text-white"
      >
        <div className="animate-kindev-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-10 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DBE6FA]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F5B82E]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Editorial Showcase with 3D Tilt, Auto-Advance, Ripple & Scroll-Linked SVG */}
      <section
        ref={showcaseRef}
        data-no-reveal
        className="relative overflow-hidden bg-[#F4F7FC] py-16 text-[#07193B] sm:py-20 lg:py-24"
      >
        <DynamicBackdrop variant="light" />

        {/* Scroll-linked animated accent curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 120"
          fill="none"
          className="pointer-events-none absolute inset-x-0 top-6 z-0 h-20 w-full opacity-35"
        >
          <motion.path
            d="M0 95 C 300 15, 650 115, 1200 28"
            stroke="url(#showcaseScrollStroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: svgPathLength }}
          />
          <defs>
            <linearGradient id="showcaseScrollStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D4EDB" stopOpacity="0" />
              <stop offset="50%" stopColor="#F5B82E" stopOpacity="1" />
              <stop offset="100%" stopColor="#0D4EDB" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Hidden SVG clip-path definitions for sculpted chassis-inspired organic masks */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <defs>
            <clipPath id="showcaseMainMask" clipPathUnits="objectBoundingBox">
              <path d="M0.06,0 L0.93,0 C0.975,0 1,0.032 1,0.088 L1,0.78 C1,0.835 0.972,0.875 0.922,0.905 L0.74,0.992 C0.71,1 0.68,1 0.64,1 L0.06,1 C0.02,1 0,0.965 0,0.91 L0,0.2 C0,0.135 0.025,0.095 0.06,0 Z" />
            </clipPath>
            <clipPath id="showcaseBackplateMask" clipPathUnits="objectBoundingBox">
              <path d="M0.07,0 L0.94,0 C0.985,0 1,0.04 1,0.1 L1,0.8 C1,0.86 0.968,0.9 0.915,0.925 L0.73,0.998 L0.05,1 C0.015,1 0,0.96 0,0.9 L0,0.19 C0,0.12 0.03,0.075 0.07,0 Z" />
            </clipPath>
            <clipPath id="showcaseInsetMask" clipPathUnits="objectBoundingBox">
              <path d="M0.14,0 L0.92,0 C0.975,0 1,0.04 1,0.11 L1,0.86 C1,0.94 0.955,1 0.875,1 L0.08,1 C0.025,1 0,0.96 0,0.89 L0,0.16 C0,0.07 0.055,0 0.14,0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Faint radial-masked editorial watermark typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-0 hidden select-none font-display text-[clamp(8rem,18vw,17rem)] font-black leading-none tracking-[-0.05em] text-[#07193B]/[0.045] lg:block"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.25) 68%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.25) 68%, transparent 100%)',
          }}
        >
          0{activeIndex + 1}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header Row — compact */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <ScrollReveal className="max-w-xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0D4EDB] to-[#F5B82E]" />
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
                  Flota 24/7
                </p>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#06183A]">
                Nuestras{' '}
                <span className="bg-gradient-to-r from-[#0D4EDB] to-[#07193B] bg-clip-text text-transparent">
                  especialidades.
                </span>
              </h2>
            </ScrollReveal>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => cycleService(-1)}
                aria-label="Especialidad anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#07193B]/6 text-[#07193B] transition-all hover:bg-[#07193B] hover:text-white active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => cycleService(1)}
                aria-label="Siguiente especialidad"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#07193B]/6 text-[#07193B] transition-all hover:bg-[#07193B] hover:text-white active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('servicios')}
                className="group ml-1 inline-flex items-center gap-1.5 font-display text-[13.5px] font-bold text-[#0D4EDB] transition-colors hover:text-[#07193B]"
              >
                Ver todo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Luxury Fixed-Height Editorial Photo Showcase (zero clipping, pixel-aligned) */}
          <div className="mt-7 grid gap-4 lg:grid-cols-12 lg:gap-5">
            {/* LEFT (8 cols): Interactive 3D Tilt Hero Photograph + Ripple + Auto-Advance Bar */}
            <motion.div
              style={showcaseTiltStyle}
              onMouseEnter={() => setIsShowcasePaused(true)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
                tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
              }}
              onMouseLeave={() => {
                setIsShowcasePaused(false);
                tiltX.set(0);
                tiltY.set(0);
              }}
              className="group relative h-[360px] overflow-hidden rounded-[2rem] bg-[#06183A] shadow-[0_30px_70px_-24px_rgba(4,14,34,0.52)] ring-1 ring-[#0D4EDB]/15 sm:h-[440px] lg:col-span-8 lg:h-[500px]"
            >
              {/* Expanding ripple ring on service change */}
              <motion.span
                key={`ripple-${activeService.id}`}
                aria-hidden="true"
                initial={{ scale: 0.25, opacity: 0.65 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFE07D]/60"
              />

              {/* Subtle orbital ring accent */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute right-5 top-5 z-20 hidden h-11 w-11 rounded-full border border-dashed border-[#FFE07D]/45 sm:block"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFE07D] shadow-[0_0_8px_#FFE07D]" />
              </motion.div>

              {/* Animated Auto-Advance Progress Bar (pauses smoothly on hover) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[3px] bg-white/15"
              >
                {!isShowcasePaused && (
                  <motion.div
                    key={`bar-${activeService.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.2, ease: 'linear' }}
                    style={{ transformOrigin: '0% 50%' }}
                    className="h-full w-full bg-gradient-to-r from-[#0D4EDB] via-[#FFE07D] to-[#F5B82E]"
                  />
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.42, ease: EASE_LUXURY }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    width={1200}
                    height={750}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />

                  {/* Deep luxury dual gradient so bottom copy is always razor crisp */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,14,34,0.22)_0%,rgba(4,14,34,0.04)_42%,rgba(3,11,29,0.92)_100%)]"
                  />

                  {/* Specular light sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-10 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/18 to-transparent transition-all duration-[900ms] ease-out group-hover:left-[145%]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top-left clean minimal index */}
              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white/95 drop-shadow sm:left-7 sm:top-6">
                <span className="text-[#FFE07D]">0{activeIndex + 1}</span>
                <span className="h-[1px] w-5 bg-white/50" />
                <span>0{SERVICES.length}</span>
              </div>

              {/* Bottom editorial overlay — zero clipping, crisp glass CTAs */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7 lg:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_LUXURY }}
                    className="max-w-md"
                  >
                    <span className="inline-block rounded-full border border-[#FFE07D]/45 bg-[#06183A]/60 px-3 py-1 font-mono text-[11px] font-bold text-[#FFE07D] backdrop-blur-md">
                      {activeService.referenceLabel}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white drop-shadow sm:text-3xl lg:text-[34px]">
                      {activeService.title}
                    </h3>
                  </motion.div>
                </AnimatePresence>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola SERVIGRUAS, necesito el servicio de: ${activeService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-luxury inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-extrabold whitespace-nowrap shadow-lg"
                  >
                    <MessageCircle className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
                    Solicitar
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.id)}
                    className="rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-[13.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-[#07193B]"
                  >
                    Tarifa
                  </button>
                </div>
              </div>
            </motion.div>

            {/* RIGHT (4 cols): 3 Pixel-Aligned Switcher Cards with Scroll Counter-Parallax */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-4 lg:h-[500px] lg:grid-cols-1 lg:grid-rows-3 lg:gap-3.5">
              {SERVICES.filter((svc) => svc.id !== activeServiceId).map((svc, listIdx) => {
                const idx = SERVICES.findIndex((item) => item.id === svc.id);
                return (
                  <motion.button
                    key={svc.id}
                    type="button"
                    style={{ y: listIdx % 2 === 0 ? cardEvenY : cardOddY }}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: listIdx * 0.06, ease: EASE_LUXURY }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setActiveServiceId(svc.id)}
                    className="group relative aspect-[4/3] min-h-0 w-full overflow-hidden rounded-[1.35rem] bg-[#06183A] text-left shadow-[0_16px_36px_-18px_rgba(4,14,34,0.48)] ring-1 ring-slate-900/10 outline-none transition-shadow duration-300 hover:shadow-[0_24px_48px_-16px_rgba(13,78,219,0.42)] hover:ring-[#F5B82E]/70 focus-visible:ring-2 focus-visible:ring-[#0D4EDB] lg:aspect-auto lg:h-full"
                  >
                    <img
                      src={svc.image}
                      alt={svc.imageAlt}
                      width={600}
                      height={360}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030B1D]/90 via-[#041029]/22 to-transparent transition-opacity duration-300 group-hover:via-[#041029]/10"
                    />
                    {/* Gold sheen line sweeping bottom edge on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#FFE07D] via-[#F5B82E] to-[#0D4EDB] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 sm:p-4">
                      <div>
                        <span className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFE07D]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-[13px] font-extrabold leading-tight text-white drop-shadow sm:text-[16px]">
                          {svc.shortTitle}
                        </span>
                      </div>
                      <span className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#FFE07D] group-hover:text-[#06132B] sm:flex">
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Diagonal Slash Vehicle Categories Showcase */}
      <VehicleCategoriesBand />

      {/* 5. Signature Night Flatbed 3-Step Protocol */}
      <HowItWorksSection />

      {/* 5. Animated Authority Metrics Ribbon */}
      <section
        aria-label="Indicadores operativos"
        className="relative overflow-hidden border-y border-blue-200/15 bg-gradient-to-r from-[#040E22] via-[#092356] to-[#040E22] py-14 text-white sm:py-16"
      >
        <DynamicBackdrop variant="royal" showBeam />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:divide-x md:divide-blue-200/15">
            {AUTHORITY_METRICS.map((metric, idx) => (
              <ScrollReveal
                key={metric.label}
                delay={idx * 0.08}
                className="text-center md:px-6"
              >
                <p className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#FFE07D] sm:text-5xl">
                  <KineticCounter value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C8D6F0]">
                  {metric.label}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Editorial Bento Showcase (Coverage Photo Panel + Rate Console + Testimonials) */}
      <section
        ref={bentoRef}
        data-no-reveal
        className="relative overflow-hidden bg-[#F4F7FC] pb-10 pt-20 text-[#07193B] sm:pb-12 sm:pt-24"
      >
        <DynamicBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MaskReveal from="bottom" className="mb-12 max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
              Cobertura, Tarifas y Confianza
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#06183A]">
              Respaldo total en cada kilómetro.
            </h2>
          </MaskReveal>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Large Left Photographic Coverage Card */}
            <ScrollReveal direction="right" className="lg:col-span-7">
              <SpotlightCard
                glowColor="rgba(245, 184, 46, 0.2)"
                className="group relative flex min-h-[420px] h-full flex-col justify-between rounded-[2rem] bg-[#06183A] p-8 text-white shadow-[0_28px_70px_-28px_rgba(4,14,34,0.55)] sm:p-10"
              >
                <motion.img
                  style={{ y: bentoImgY, willChange: 'transform' }}
                  src={BUSINESS.fleetPhoto}
                  alt="Unidad de rescate al atardecer con baliza ámbar activa"
                  width={1000}
                  height={1000}
                  loading="lazy"
                  className="pointer-events-none absolute -inset-y-8 inset-x-0 h-[calc(100%+4rem)] w-full object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22] via-[#06183A]/72 to-[#06183A]/45"
                />

                <div className="relative z-20 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/40 bg-[#040E22]/70 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FFE07D] backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Guayas & Ecuador
                  </span>
                </div>

                <div className="relative z-20 mt-auto pt-14">
                  <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                    Cobertura inmediata desde Guayaquil a todo el país.
                  </h3>
                  <div className="mt-5 grid max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-3">
                    {COVERAGE_ZONES.slice(0, 6).map((z) => (
                      <span
                        key={z.id}
                        className="truncate rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-center text-[11.5px] font-medium text-white backdrop-blur-sm"
                      >
                        {z.name}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="btn-signal-gold mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-extrabold"
                  >
                    Ver todas las zonas y rutas
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            {/* Right Stacked Panels */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Top: Cotizador Express Luxury Card */}
              <ScrollReveal direction="left" delay={0.06}>
                <SpotlightCard
                  glowColor="rgba(13, 78, 219, 0.25)"
                  className="rounded-[2rem] bg-gradient-to-br from-[#071D49] to-[#0D4EDB] p-8 text-white shadow-[0_24px_55px_-24px_rgba(13,78,219,0.5)]"
                >
                  <div className="relative z-20">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5B82E] text-[#06132B]">
                        <Calculator className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFE07D]">
                        Ref. desde $35*
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-extrabold">
                      Tarifas claras antes de despachar
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-blue-100">
                      Estima tu traslado por vehículo, sector y kilómetros en segundos.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('tarifas')}
                      className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-[#FFE07D] transition-all hover:gap-3"
                    >
                      Abrir Cotizador Express
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              {/* Bottom: Interactive Testimonials Carousel (honestly labeled demo data) */}
              <ScrollReveal direction="left" delay={0.12} className="flex-1">
                <div className="flex h-full flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_-28px_rgba(7,25,59,0.22)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-[#F5B82E]" aria-label="Calificación 5 de 5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <motion.span
                            key={`${reviewIndex}-star-${i}`}
                            initial={{ scale: 0.4, opacity: 0, rotate: -18 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 460,
                              damping: 18,
                              delay: i * 0.055,
                            }}
                          >
                            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                          </motion.span>
                        ))}
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => cycleReview(-1)}
                          aria-label="Testimonio anterior"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-[#0D4EDB] hover:text-[#0D4EDB]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => cycleReview(1)}
                          aria-label="Siguiente testimonio"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-[#0D4EDB] hover:text-[#0D4EDB]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={reviewIndex}
                        initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                        transition={{ duration: 0.34, ease: EASE_LUXURY }}
                        className="mt-5"
                      >
                        <p className="text-[14.5px] leading-[1.68] text-slate-700">
                          “{activeReview.quote}”
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex items-end justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="font-display text-[14.5px] font-bold text-[#06183A]">
                        {activeReview.author}
                      </p>
                      <p className="font-mono text-[11px] font-medium text-slate-500">
                        {activeReview.zone}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {SAMPLE_REVIEWS.map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === reviewIndex ? 'w-5 bg-[#0D4EDB]' : 'w-1.5 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Diagonal 5-Blade 3D Masked Pillars Showcase */}
      <SlantedPillarsShowcase onSelectService={onSelectService} />

      {/* 8. Signature Pop-Out / Breakout Tow Truck Dispatch Band */}
      <div className="overflow-x-clip">
        <BreakoutDispatchBand />
      </div>
    </>
  );
}
