import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  Check,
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

  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === activeServiceId)
  );
  const activeService = SERVICES[activeIndex];
  const secondaryService = SERVICES[(activeIndex + 1) % SERVICES.length];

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

      {/* 3. Editorial Layered Organic-Mask Showcase ("La solución exacta para tu emergencia.") */}
      <section className="relative overflow-hidden bg-[#F4F7FC] py-16 text-[#07193B] sm:py-20 lg:py-24">
        <DynamicBackdrop variant="light" />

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
          {/* Header Row */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0D4EDB] to-[#F5B82E]" />
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
                  Especialidades · Flota 24/7
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#06183A]">
                La solución exacta para tu{' '}
                <span className="bg-gradient-to-r from-[#0D4EDB] to-[#07193B] bg-clip-text text-transparent">
                  emergencia.
                </span>
              </h2>
            </ScrollReveal>

            <div className="flex items-center gap-3">
              {/* Flanked carousel quick arrows */}
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => cycleService(-1)}
                  aria-label="Especialidad anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/90 bg-white text-[#07193B] shadow-sm transition-all hover:border-[#0D4EDB] hover:bg-[#07193B] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleService(1)}
                  aria-label="Siguiente especialidad"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/90 bg-white text-[#07193B] shadow-sm transition-all hover:border-[#0D4EDB] hover:bg-[#07193B] hover:text-white active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('servicios')}
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#0D4EDB]/25 bg-white px-5 py-2.5 font-display text-[13.5px] font-bold text-[#0D4EDB] shadow-sm transition-all hover:border-[#0D4EDB] hover:bg-[#0D4EDB] hover:text-white"
              >
                Ver catálogo completo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Architectural capsule tab rail */}
          <div className="relative mt-8">
            <div
              role="tablist"
              aria-label="Seleccionar especialidad"
              className="no-scrollbar inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-slate-200/90 bg-white/90 p-1.5 pr-8 shadow-[0_12px_32px_-18px_rgba(7,25,59,0.25)] backdrop-blur-md sm:pr-1.5"
            >
              {SERVICES.map((svc, idx) => {
                const isActive = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-bold whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0D4EDB] sm:px-5 sm:py-2.5 sm:text-[13.5px] ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-[#07193B]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-showcase-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#07193B] to-[#0D4EDB] shadow-[0_8px_20px_-6px_rgba(13,78,219,0.65)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-[#FFE07D]' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className={isActive ? 'text-white' : 'text-slate-700'}>
                        {svc.shortTitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F4F7FC] to-transparent sm:hidden"
            />
          </div>

          {/* Layered Sculpted-Mask Editorial Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_LUXURY }}
              className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-14"
            >
              {/* LEFT: Multi-Layer Organic Masked Visual Composition */}
              <div className="relative pb-6 lg:col-span-7 lg:pb-8 lg:pr-4">
                {/* Ambient glow behind mask */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#0D4EDB]/20 via-transparent to-[#F5B82E]/22 blur-3xl"
                />

                {/* Offset sculpted cobalt-to-gold backplate silhouette */}
                <div
                  aria-hidden="true"
                  style={{ clipPath: 'url(#showcaseBackplateMask)' }}
                  className="pointer-events-none absolute inset-x-3 bottom-2 top-3 translate-x-2 translate-y-2 bg-gradient-to-br from-[#0D4EDB] via-[#07193B] to-[#F5B82E] opacity-90 lg:inset-x-0 lg:right-0 lg:left-4 lg:bottom-3 lg:top-4"
                />

                {/* Decorative diagonal chamfer stroke */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 top-10 z-20 hidden h-20 w-1.5 rounded-full bg-gradient-to-b from-[#FFE07D] via-[#F5B82E] to-transparent shadow-[0_0_20px_rgba(245,184,46,0.7)] sm:block"
                />

                {/* PRIMARY Masked Photograph */}
                <div
                  style={{ clipPath: 'url(#showcaseMainMask)' }}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-[#06183A] shadow-[0_32px_70px_-24px_rgba(4,14,34,0.55)]"
                >
                  <motion.img
                    key={activeService.image}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.72, ease: EASE_LUXURY }}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    width={1200}
                    height={750}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  {/* Luxury dual-tone diagonal vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(4,16,41,0.36)_0%,transparent_38%,rgba(4,16,41,0.62)_100%)]"
                  />
                </div>

                {/* Floating top-left telemetry glass badge */}
                <div className="absolute left-3 top-3 z-30 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041029]/82 px-3.5 py-1.5 shadow-xl backdrop-blur-xl sm:left-5 sm:top-5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-85" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[10.5px]">
                    0{activeIndex + 1} · {activeService.shortTitle} · 24/7
                  </span>
                </div>

                {/* Overlapping secondary masked preview inset (next specialty!) */}
                <button
                  type="button"
                  onClick={() => setActiveServiceId(secondaryService.id)}
                  title={`Ver ${secondaryService.title}`}
                  className="group absolute -bottom-1 left-4 z-30 hidden items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 p-1.5 pr-4 shadow-[0_18px_40px_-14px_rgba(4,14,34,0.45)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:flex"
                >
                  <div
                    style={{ clipPath: 'url(#showcaseInsetMask)' }}
                    className="h-12 w-16 overflow-hidden bg-[#06183A]"
                  >
                    <img
                      src={secondaryService.image}
                      alt={secondaryService.imageAlt}
                      width={128}
                      height={96}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="text-left leading-tight">
                    <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#0D4EDB]">
                      Siguiente →
                    </span>
                    <span className="font-display text-[12.5px] font-extrabold text-[#06183A]">
                      {secondaryService.shortTitle}
                    </span>
                  </div>
                </button>

                {/* Sculpted gold price pill tucked cleanly at the diagonal bottom-right notch */}
                <div className="absolute bottom-2 right-2 z-30 rounded-full border-2 border-[#F4F7FC] bg-gradient-to-r from-[#FFE07D] via-[#F5B82E] to-[#E29B0D] px-4 py-2 font-mono text-[11px] font-extrabold text-[#06132B] shadow-[0_12px_28px_-8px_rgba(245,184,46,0.75)] sm:bottom-3 sm:right-3 sm:px-5 sm:py-2.5 sm:text-[12px]">
                  {activeService.referenceLabel}
                </div>
              </div>

              {/* RIGHT: Refined Editorial Spec Panel */}
              <div className="relative lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                  <span className="rounded-md bg-[#0D4EDB]/10 px-2 py-0.5">
                    0{activeIndex + 1} / 0{SERVICES.length}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600">Servicio Especializado</span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#06183A] sm:text-[38px] sm:leading-[1.05]">
                  {activeService.title}
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.68] text-slate-600">
                  {activeService.summary}
                </p>

                {/* Numbered hairline architectural rows (zero plain boring bullets!) */}
                <ol className="mt-6 divide-y divide-slate-200/90 border-y border-slate-200/90">
                  {activeService.includes.map((point, idx) => (
                    <li
                      key={point}
                      className="group/row flex items-start gap-3.5 py-3.5 transition-colors hover:bg-white/60"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-bold text-[#0D4EDB] transition-transform duration-200 group-hover/row:translate-x-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-[14px] font-semibold leading-snug text-slate-800">
                        {point}
                      </span>
                      <Check
                        className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-[#D49310]"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ol>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola SERVIGRUAS, necesito el servicio de: ${activeService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-luxury inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold whitespace-nowrap"
                  >
                    <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
                    Solicitar ahora
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.id)}
                    className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-[14px] font-bold text-[#07193B] shadow-sm transition-all hover:border-[#07193B] hover:bg-[#07193B] hover:text-white"
                  >
                    Calcular tarifa
                  </button>
                </div>

                <p className="mt-4 font-mono text-[10.5px] text-slate-500">
                  *Valor referencial inicial; confirmado antes de despachar la unidad.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Signature Night Flatbed 3-Step Protocol */}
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
      <section className="relative overflow-hidden bg-[#F4F7FC] pb-10 pt-20 text-[#07193B] sm:pb-12 sm:pt-24">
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
                <img
                  src={BUSINESS.fleetPhoto}
                  alt="Unidad de rescate al atardecer con baliza ámbar activa"
                  width={1000}
                  height={1000}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-105"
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
                    onClick={() => onNavigate('cobertura')}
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
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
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
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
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

      {/* 7. Signature Pop-Out / Breakout Tow Truck Dispatch Band */}
      <div className="overflow-x-clip">
        <BreakoutDispatchBand />
      </div>
    </>
  );
}
