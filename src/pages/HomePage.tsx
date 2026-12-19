import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
} from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';
import { BreakoutDispatchBand } from '../components/BreakoutDispatchBand';
import { WhatsAppIcon } from '../components/SocialIcons';
import { DynamicBackdrop } from '../components/DynamicBackdrop';
import { HeroSection } from '../components/HeroSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { SlantedPillarsShowcase } from '../components/SlantedPillarsShowcase';
import { VehicleCategoriesBand } from '../components/VehicleCategoriesBand';
import {
  EASE_LUXURY,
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

  // 3D tilt for main showcase frame (mouse-only, zero pixel-scroll drift)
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

      {/* 2B. Diagonal 5-Blade 3D Masked Pillars Showcase (right after first section!) */}
      <SlantedPillarsShowcase onSelectService={onSelectService} />

      {/* 3. Editorial Showcase with 3D Tilt, Auto-Advance, Ripple & Position-Triggered SVG */}
      <section
        data-no-reveal
        className="relative overflow-hidden bg-[#F4F7FC] pb-12 pt-8 text-[#07193B] sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-10"
      >
        <DynamicBackdrop variant="light" />

        {/* Position-triggered animated accent curve */}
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
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 1.1, ease: EASE_LUXURY }}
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

              {/* Clean top-left index removed — photo stays 100% unobstructed */}

              {/* Slim frosted bottom bar: short title + price + CTAs (zero giant text covering truck!) */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#030B1D]/88 via-[#030B1D]/55 to-transparent px-5 pb-4 pt-10 sm:px-7 sm:pb-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.26, ease: EASE_LUXURY }}
                    className="flex items-baseline gap-3"
                  >
                    <h3 className="font-display text-xl font-extrabold leading-none tracking-[-0.02em] text-white drop-shadow sm:text-2xl">
                      {activeService.shortTitle}
                    </h3>
                    <span className="font-mono text-[11px] font-bold text-[#FFE07D]">
                      {activeService.referenceLabel}
                    </span>
                  </motion.div>
                </AnimatePresence>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola SERVIGRUAS, necesito el servicio de: ${activeService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-luxury inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-extrabold whitespace-nowrap shadow-md"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    Solicitar
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.id)}
                    className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[12.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-[#07193B]"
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

      {/* 6. Half-Viewport Diagonal Editorial Proof & Coverage Split (Info Left · Photo Right) */}
      <section
        data-no-reveal
        className="relative w-full overflow-hidden bg-[#F8FAFC] text-[#07193B]"
      >
        <div className="grid w-full items-stretch lg:h-[calc((100svh-74px)/2)] lg:min-h-[410px] lg:max-h-[500px] lg:grid-cols-12">
          {/* LEFT (5 cols): Flush Pillars (Rápido / Seguro / Eficaz) + Editorial Testimonials */}
          <div className="relative z-0 order-2 flex flex-col lg:order-1 lg:col-span-5">
            {/* Top: 3 Compact Full-Width Brand Pillar Bands */}
            <div className="relative grid grid-cols-3">
              {/* Seamless extension behind the right photo's diagonal top-left cut (zero white gap) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-full hidden w-56 bg-gradient-to-r from-[#B47000] to-[#965B00] lg:block"
              />
              {[
                { label: 'Rápido', sub: 'Respuesta ágil', icon: Clock, color: 'from-[#0D4EDB] to-[#07266E]' },
                { label: 'Seguro', sub: 'Anclaje certificado', icon: ShieldCheck, color: 'from-[#071B42] to-[#040E22]' },
                { label: 'Eficaz', sub: 'Factura electrónica', icon: Zap, color: 'from-[#E59E0D] to-[#B47000]' },
              ].map(({ label, sub, icon: Icon, color }, idx) => (
                <ScrollReveal key={label} delay={idx * 0.05} className="h-full">
                  <div
                    className={`group flex h-full flex-col items-center justify-center bg-gradient-to-br ${color} px-2 py-5 text-center text-white transition-colors lg:py-6`}
                  >
                    <Icon
                      className="h-6 w-6 text-[#FFE07D] transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span className="mt-2 font-display text-base font-extrabold tracking-tight sm:text-[17px]">
                      {label}
                    </span>
                    <span className="mt-0.5 hidden text-[10.5px] font-medium text-white/75 sm:block">
                      {sub}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Bottom: Compact Edge-to-Edge Testimonials Panel */}
            <ScrollReveal direction="right" delay={0.08} className="flex flex-1 flex-col">
              <div className="flex flex-1 flex-col justify-between bg-[#F8FAFC] px-6 py-6 sm:px-8 lg:px-10 lg:py-6 xl:pl-[max(3rem,calc((100vw-1380px)/2))]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex gap-0.5 text-[#F5B82E]" aria-label="Calificación 5 de 5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <motion.span
                            key={`${reviewIndex}-star-${i}`}
                            initial={{ scale: 0.4, opacity: 0, rotate: -18 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 460,
                              damping: 18,
                              delay: i * 0.04,
                            }}
                          >
                            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          </motion.span>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Clientes reales
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => cycleReview(-1)}
                        aria-label="Testimonio anterior"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white text-slate-700 transition-colors hover:border-[#0D4EDB] hover:bg-[#0D4EDB] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleReview(1)}
                        aria-label="Siguiente testimonio"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white text-slate-700 transition-colors hover:border-[#0D4EDB] hover:bg-[#0D4EDB] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EASE_LUXURY }}
                      className="mt-4"
                    >
                      <p className="font-display text-[clamp(1rem,1.35vw,1.2rem)] font-medium leading-[1.48] tracking-[-0.015em] text-[#06183A]">
                        “{activeReview.quote}”
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-slate-200 pt-3.5">
                  <div>
                    <p className="font-display text-[14.5px] font-bold text-[#06183A]">
                      {activeReview.author}
                    </p>
                    <p className="font-mono text-[10.5px] font-medium text-slate-500">
                      {activeReview.zone}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {SAMPLE_REVIEWS.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          idx === reviewIndex ? 'w-6 bg-[#0D4EDB]' : 'w-1.5 bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT (7 cols): Edge-to-Edge Coverage Photo with Opposing Diagonal Left Slice */}
          <ScrollReveal
            direction="left"
            className="relative z-10 order-1 lg:order-2 lg:col-span-7 lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]"
          >
            <SpotlightCard
              glowColor="rgba(245, 184, 46, 0.22)"
              className="group relative flex h-full min-h-[280px] flex-col justify-between rounded-none bg-[#06183A] p-7 text-white sm:min-h-[340px] sm:p-9 lg:min-h-full lg:py-8 lg:pl-20 lg:pr-12 xl:pr-[max(3.5rem,calc((100vw-1380px)/2))]"
            >
              <img
                src={BUSINESS.fleetPhoto}
                alt="Unidad de rescate al atardecer con baliza ámbar activa"
                width={1000}
                height={1000}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/92 via-[#040E22]/28 to-[#040E22]/20"
              />

              <div className="relative z-20 flex justify-start lg:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#040E22]/65 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D] backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Guayaquil & Ecuador
                </span>
              </div>

              <div className="relative z-20 mt-auto flex flex-wrap items-end justify-between gap-4 pt-12">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]/90">
                    Despacho continuo · 24/7
                  </p>
                  <h3 className="mt-1.5 max-w-md font-display text-[clamp(1.75rem,2.8vw,2.6rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                    Cobertura en todo el país.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="btn-signal-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-extrabold whitespace-nowrap shadow-[0_14px_30px_-10px_rgba(245,184,46,0.65)]"
                >
                  Ver cobertura
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Signature Pop-Out / Breakout Tow Truck Dispatch Band */}
      <div className="overflow-x-clip">
        <BreakoutDispatchBand />
      </div>
    </>
  );
}
