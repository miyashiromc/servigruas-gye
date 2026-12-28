import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SERVICES,
  SERVICE_FILTERS,
  type ServiceCategory,
  type ServiceId,
} from '../config/business';
import { buildQuickDispatchUrl, filterServices } from '../utils/dispatch';
import { EASE_LUXURY, MaskReveal, ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');
  const carouselRef = useRef<HTMLDivElement>(null);

  const visibleServices = useMemo(
    () => filterServices(SERVICES, activeCategory),
    [activeCategory]
  );

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.round(el.clientWidth * 0.84);
    el.scrollBy({ left: direction === 'next' ? distance : -distance, behavior: 'smooth' });
  };

  return (
    <section
      id="servicios"
      className="bg-alabaster-mesh relative scroll-mt-[74px] pb-24 pt-14 text-[#07193B] sm:pb-32 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered flagship heading matching original reference */}
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
            Nuestros Servicios 24/7
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#06183A]">
            Nuestros Servicios de Grúa
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600 sm:text-[16.5px]">
            Asistencia rápida, segura y profesional para todo tipo de vehículos en Guayaquil y
            carreteras del Ecuador.
          </p>
        </ScrollReveal>

        {/* Clean sliding underline filter tabs */}
        <ScrollReveal delay={0.08} className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Filtrar servicios"
            className="no-scrollbar inline-flex max-w-full items-center gap-2 overflow-x-auto rounded-full border border-slate-200/80 bg-white p-1.5 shadow-[0_8px_24px_-14px_rgba(7,25,59,0.2)]"
          >
            {SERVICE_FILTERS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#07193B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="servigruas-royal-filter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#07193B] to-[#0D4EDB] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mobile carousel with flanked circular arrows */}
        <div className="relative mt-10 md:hidden">
          {visibleServices.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Servicio anterior"
                className="absolute left-1 top-28 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#07193B] shadow-xl backdrop-blur-md active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Siguiente servicio"
                className="absolute right-1 top-28 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#07193B] shadow-xl backdrop-blur-md active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            ref={carouselRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {visibleServices.map((service) => {
              const waUrl = buildQuickDispatchUrl({
                serviceId: service.id,
                vehicleId: 'auto',
                zoneId: 'gye-norte',
              });
              return (
                <article
                  key={service.id}
                  className="flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/75 bg-white shadow-[0_18px_45px_-24px_rgba(7,25,59,0.28)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={800}
                      height={500}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-gradient-to-r from-[#FFE07D] to-[#F5B82E] px-3 py-1 font-mono text-[10.5px] font-bold text-[#06132B] shadow-md">
                      {service.referenceLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-[#06183A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0D4EDB]"
                      >
                        Solicitar <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="text-[12.5px] font-semibold text-slate-500 underline underline-offset-4"
                      >
                        Cotizar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Desktop 4-Column Flagship Card Grid (matches reference 1:1, elevated to luxury) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_LUXURY }}
            className={`mt-12 hidden gap-6 md:grid ${
              visibleServices.length === 4
                ? 'md:grid-cols-2 lg:grid-cols-4'
                : visibleServices.length === 2
                  ? 'md:grid-cols-2 max-w-4xl mx-auto'
                  : 'md:grid-cols-1 max-w-md mx-auto'
            }`}
          >
            {visibleServices.map((service, index) => {
              const waUrl = buildQuickDispatchUrl({
                serviceId: service.id,
                vehicleId: 'auto',
                zoneId: 'gye-norte',
              });

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 'some' }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_LUXURY }}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white shadow-[0_18px_48px_-28px_rgba(7,25,59,0.28)] transition-all duration-300 hover:-translate-y-2 hover:border-[#0D4EDB]/25 hover:shadow-[0_30px_64px_-24px_rgba(7,25,59,0.34)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <MaskReveal
                      from="bottom"
                      delay={index * 0.07}
                      duration={0.62}
                      className="h-full w-full"
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={800}
                        height={500}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                      />
                    </MaskReveal>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/40 via-transparent to-transparent" />
                    <span className="absolute bottom-3 right-3 z-10 rounded-full bg-gradient-to-r from-[#FFE07D] to-[#F5B82E] px-3 py-1 font-mono text-[10.5px] font-bold text-[#06132B] shadow-md transition-transform duration-300 group-hover:scale-105">
                      {service.referenceLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[19px] font-extrabold leading-snug text-[#06183A] transition-colors group-hover:text-[#0D4EDB]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.65] text-slate-600">
                      {service.summary}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#07193B] transition-colors hover:text-[#0D4EDB]"
                      >
                        <span>Solicitar</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#D49310] transition-transform duration-300 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400 transition-colors hover:text-[#0D4EDB]"
                      >
                        Cotizar
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <p className="mt-10 text-center font-mono text-[11px] text-slate-500">
          * Valores mostrados como referencia inicial de demostración; la tarifa exacta se confirma
          antes de despachar.
        </p>
      </div>
    </section>
  );
}
