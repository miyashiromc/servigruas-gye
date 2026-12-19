import { Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ServicesSection } from '../components/ServicesSection';
import { SlantedPillarsShowcase } from '../components/SlantedPillarsShowcase';
import { VehicleCategoriesBand } from '../components/VehicleCategoriesBand';
import { BreakoutDispatchBand } from '../components/BreakoutDispatchBand';
import { ScrollReveal } from '../components/MotionPrimitives';
import { SERVICES, VEHICLE_TYPES, type ServiceId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import type { PageId } from '../utils/router';

interface ServicesPageProps {
  onNavigate: (pageId: PageId) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesPage({ onNavigate, onSelectService }: ServicesPageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Especialidades · Flota 24/7"
        title="Servicios de Grúa y"
        accentWord="Auxilio Vial"
        description="Soluciones diseñadas para cada emergencia vehicular en Guayaquil y carreteras del Ecuador, operadas con plataformas hidráulicas y anclaje certificado."
        breadcrumb="Servicios"
        onNavigate={onNavigate}
      />

      <ServicesSection onSelectService={onSelectService} />

      {/* 5-Blade 3D Interactive Pillars */}
      <SlantedPillarsShowcase onSelectService={onSelectService} />

      {/* Interactive Vehicle Categories Cutout Switcher */}
      <VehicleCategoriesBand />

      {/* Detailed Service Technical Breakdown (Zero thin "cascarón" pages!) */}
      <section className="bg-white py-20 text-[#07193B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
              Detalle Técnico por Especialidad
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-tight text-[#06183A]">
              ¿Qué incluye cada tipo de asistencia?
            </h2>
          </ScrollReveal>

          <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {SERVICES.map((service, idx) => {
              const waUrl = buildWhatsAppUrl(
                `Hola SERVIGRUAS, quiero más información sobre: ${service.title}.`
              );
              return (
                <ScrollReveal key={service.id} delay={idx * 0.05}>
                  <div className="grid gap-6 py-9 lg:grid-cols-12 lg:items-center lg:gap-10">
                    <div className="lg:col-span-4">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D4EDB]">
                        0{idx + 1} · {service.referenceLabel}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-extrabold text-[#06183A]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 lg:col-span-5">
                      {service.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] text-slate-700"
                        >
                          <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0D4EDB]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3 lg:col-span-3 lg:justify-end">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp-luxury inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-extrabold whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Solicitar
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="rounded-full border border-slate-300 px-5 py-2.5 text-[13px] font-bold text-[#07193B] transition-colors hover:border-[#0D4EDB] hover:text-[#0D4EDB]"
                      >
                        Cotizar
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vehicle Compatibility Band */}
      <section className="bg-[#06183A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]">
                Compatibilidad de Flota
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.7rem)] font-extrabold">
                Vehículos que trasladamos con seguridad
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[#C8D6F0]">
              <ShieldCheck className="h-5 w-5 text-[#FFD966]" aria-hidden="true" />
              Sujeción de 4 ruedas sin daño a chasis
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VEHICLE_TYPES.map((vehicle, idx) => (
              <ScrollReveal
                key={vehicle.id}
                delay={idx * 0.06}
                className="rounded-3xl border border-blue-200/15 bg-white/[0.04] p-6 backdrop-blur-sm"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FFE07D]">
                  Categoría 0{idx + 1}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {vehicle.label}
                </h3>
                <p className="mt-1.5 text-sm text-[#B2C5E6]">{vehicle.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-x-clip">
        <BreakoutDispatchBand />
      </div>
    </>
  );
}
