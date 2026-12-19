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
  Phone,
  Star,
} from 'lucide-react';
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
    zone: 'Guayaquil Norte · Demo referencial',
  },
  {
    quote:
      'Excelente atención en ruta a Samborondón. Me mandaron ubicación y foto al cargar la camioneta hasta el taller. Muy recomendados.',
    author: 'Andrea V.',
    zone: 'Samborondón · Demo referencial',
  },
  {
    quote:
      'Necesitaba batería descargada en parqueadero subterráneo y resolvieron en minutos con total profesionalismo y factura electrónica.',
    author: 'Roberto S.',
    zone: 'Centro de Guayaquil · Demo referencial',
  },
] as const;

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('plataforma');
  const [reviewIndex, setReviewIndex] = useState(0);

  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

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

      {/* 3. Interactive "Elige tu Emergencia" Editorial Split Showcase (Zero Generic Card Grids!) */}
      <section className="relative overflow-hidden bg-[#F4F7FC] py-20 text-[#07193B] sm:py-28">
        <DynamicBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
                Especialidades · Flota 24/7
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#06183A]">
                La solución exacta para tu emergencia.
              </h2>
            </ScrollReveal>

            <button
              type="button"
              onClick={() => onNavigate('servicios')}
              className="group inline-flex w-fit items-center gap-2 font-display text-[14px] font-bold text-[#0D4EDB] transition-colors hover:text-[#07193B]"
            >
              Ver catálogo completo
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Interactive sliding pill selector */}
          <div
            role="tablist"
            aria-label="Seleccionar especialidad"
            className="no-scrollbar mt-10 flex gap-2.5 overflow-x-auto pb-2"
          >
            {SERVICES.map((svc) => {
              const isActive = svc.id === activeServiceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-[13.5px] font-bold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#07193B] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0D4EDB]/45 hover:text-[#07193B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-showcase-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#07193B] to-[#0D4EDB] shadow-md"
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'text-slate-700'}`}>
                    {svc.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Asymmetric Editorial Showcase with smooth crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_LUXURY }}
              className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-slate-200 shadow-[0_30px_70px_-28px_rgba(4,14,34,0.38)] lg:col-span-7">
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  width={1200}
                  height={750}
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#040E22]/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFE07D] backdrop-blur-md">
                    {activeService.shortTitle} · 24/7
                  </span>
                  <span className="rounded-full bg-gradient-to-r from-[#FFE07D] to-[#F5B82E] px-4 py-1.5 font-mono text-[11.5px] font-bold text-[#06132B] shadow-md">
                    {activeService.referenceLabel}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#06183A] sm:text-4xl">
                  {activeService.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.68] text-slate-600">
                  {activeService.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                  {activeService.includes.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[14.5px] font-medium text-slate-800"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D4EDB]/12 text-[#0D4EDB]">
                        <Check className="h-3.5 w-3.5 stroke-[2.6]" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola SERVIGRUAS, necesito el servicio de: ${activeService.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-luxury inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold whitespace-nowrap"
                  >
                    <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
                    Solicitar ahora
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.id)}
                    className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-[14px] font-bold text-[#07193B] transition-colors hover:border-[#0D4EDB] hover:text-[#0D4EDB]"
                  >
                    Calcular tarifa
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Compact 4-card overview strip (scannable visual jump) */}
          <div className="mt-16 grid gap-4 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc, idx) => {
              const selected = svc.id === activeServiceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`flex items-center gap-3.5 rounded-2xl p-3 text-left transition-all duration-200 ${
                    selected
                      ? 'bg-white shadow-[0_14px_34px_-18px_rgba(7,25,59,0.28)] ring-2 ring-[#0D4EDB]/70'
                      : 'hover:bg-white/80'
                  }`}
                >
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    width={120}
                    height={80}
                    loading="lazy"
                    className="h-14 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-bold text-[#0D4EDB]">
                      0{idx + 1}
                    </span>
                    <p className="truncate font-display text-[14px] font-bold text-[#06183A]">
                      {svc.shortTitle}
                    </p>
                    <p className="font-mono text-[10.5px] text-slate-500">
                      {svc.referenceLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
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
      <section className="relative overflow-hidden bg-[#F4F7FC] py-20 text-[#07193B] sm:py-28">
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

                <div className="relative z-20 mt-auto pt-16">
                  <h3 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                    Cobertura inmediata desde Guayaquil a todo el país.
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {COVERAGE_ZONES.slice(0, 6).map((z) => (
                      <span
                        key={z.id}
                        className="rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm"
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
                        <div className="mt-4">
                          <p className="font-display text-[14.5px] font-bold text-[#06183A]">
                            {activeReview.author}
                          </p>
                          <p className="font-mono text-[10.5px] text-slate-400">
                            {activeReview.zone}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Monumental Closing Emergency Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#0B2F75] py-16 text-white sm:py-20">
        <DynamicBackdrop variant="royal" showBeam />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <ScrollReveal direction="right">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]">
              Despacho Inmediato · 24/7
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-tight tracking-[-0.025em]">
              ¿Varado ahora mismo?{' '}
              <span className="gold-gradient-text">Vamos en camino.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="left" className="flex flex-wrap gap-3.5">
            <a
              href={emergencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-luxury inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-extrabold whitespace-nowrap"
            >
              <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
              WhatsApp 24/7
            </a>
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-signal-gold inline-flex items-center gap-2 rounded-full px-7 py-4 text-[14.5px] font-extrabold whitespace-nowrap tabular-nums"
            >
              <Phone className="h-4.5 w-4.5 stroke-[2.4]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
