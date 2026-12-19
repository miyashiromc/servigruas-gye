import { WhatsAppIcon } from '../components/SocialIcons';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ScrollReveal } from '../components/MotionPrimitives';
import { SERVICES, type ServiceId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import type { PageId } from '../utils/router';

interface ServicesPageProps {
  onNavigate: (pageId: PageId) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

const FLEET_THUMBS = [
  { label: 'Motocicletas', detail: 'Anclaje vertical blando', img: '/categories/thumb-motos.webp' },
  { label: 'Autos y Sedanes', detail: 'Plataforma ángulo bajo', img: '/categories/thumb-autos.webp' },
  { label: 'SUV y 4×4', detail: 'Tracción integral segura', img: '/categories/thumb-suv.webp' },
  { label: 'Camionetas', detail: 'Doble cabina y vans', img: '/categories/thumb-camionetas.webp' },
] as const;

export function ServicesPage({ onNavigate, onSelectService }: ServicesPageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Catálogo Especializado · Flota 24/7"
        title="Servicios de Grúa y"
        accentWord="Auxilio Vial"
        description="Soluciones diseñadas para cada emergencia vehicular en Guayaquil y carreteras del Ecuador, operadas con plataformas hidráulicas y anclaje certificado."
        breadcrumb="Servicios"
        onNavigate={onNavigate}
        bottomFill="#FFFFFF"
      />

      {/* Unique Alternating Editorial Photo-Split Catalog (zero Home duplicates, zero box-in-box) */}
      <section className="bg-white py-14 text-[#07193B] sm:py-20">
        <div className="mx-auto max-w-7xl divide-y divide-slate-200/80 px-5 sm:px-8 lg:px-10">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            const waUrl = buildWhatsAppUrl(
              `Hola SERVIGRUAS, quiero solicitar: ${service.title}.`
            );
            return (
              <div
                key={service.id}
                className="grid items-center gap-10 py-14 first:pt-4 last:pb-4 lg:grid-cols-12 lg:gap-16"
              >
                <ScrollReveal
                  direction={reversed ? 'left' : 'right'}
                  className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#06183A] shadow-[0_24px_56px_-22px_rgba(4,14,34,0.45)]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/50 via-transparent to-transparent"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#FFE07D] px-3.5 py-1 font-mono text-[11px] font-extrabold text-[#06132B] shadow-md">
                      {service.referenceLabel}
                    </span>
                  </div>
                </ScrollReveal>

                <ScrollReveal
                  direction={reversed ? 'right' : 'left'}
                  delay={0.08}
                  className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                    Servicio 0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#06183A]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5">
                    {service.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14.5px] font-medium text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4EDB]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-luxury inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-extrabold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Solicitar ahora
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-6 py-3 text-[13.5px] font-bold text-[#07193B] transition-colors hover:border-[#0D4EDB] hover:text-[#0D4EDB]"
                    >
                      Calcular tarifa
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dark Fleet Compatibility Strip with Transparent Cutouts */}
      <section className="bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#040E22] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFE07D]">
                Compatibilidad de Flota
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
                Vehículos que aseguramos a diario
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tarifas')}
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#FFE07D] hover:underline"
            >
              Ver tarifas por vehículo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {FLEET_THUMBS.map((item, idx) => (
              <ScrollReveal
                key={item.label}
                delay={idx * 0.06}
                className="group border-t border-white/15 pt-5"
              >
                <div className="flex h-28 items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.label}
                    width={240}
                    height={140}
                    loading="lazy"
                    className="max-h-24 w-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{item.label}</h3>
                <p className="mt-1 text-xs text-blue-200/80">{item.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
