import { ArrowRight, Calculator, MapPin, MessageCircle } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import {
  KineticCounter,
  MaskReveal,
  ScrollReveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import { BUSINESS, type ServiceId } from '../config/business';
import type { PageId } from '../utils/router';
import { buildWhatsAppUrl } from '../utils/dispatch';

interface HomePageProps {
  onNavigate: (pageId: PageId) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

const AUTHORITY_METRICS = [
  { value: 24, suffix: '/7', label: 'Despacho continuo en vía' },
  { value: 365, suffix: '', label: 'Días al año incl. feriados' },
  { value: 4, suffix: ' pts', label: 'Anclaje certificado' },
  { value: 100, suffix: '%', label: 'Plataforma sin arrastre' },
] as const;

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const emergencyUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil. ¿Me confirman disponibilidad?'
  );

  return (
    <>
      <HeroSection onNavigateTarifas={() => onNavigate('tarifas')} />

      <ServicesSection onSelectService={onSelectService} />

      <HowItWorksSection />

      {/* Animated Authority Metrics Ribbon (pure hairline open layout) */}
      <section
        aria-label="Indicadores operativos"
        className="relative overflow-hidden border-y border-blue-200/15 bg-gradient-to-r from-[#040E22] via-[#092356] to-[#040E22] py-14 text-white sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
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

      {/* Luxury Mouse-Tracking Spotlight Portal Cards with Masked Photography */}
      <section className="relative overflow-hidden bg-[#F6F8FC] py-20 text-[#07193B] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <MaskReveal from="bottom" className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
              Acceso Rápido · Planifica o Resuelve Ahora
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#06183A]">
              Todo lo que necesitas a un toque.
            </h2>
          </MaskReveal>

          <div className="grid gap-7 md:grid-cols-2">
            <ScrollReveal direction="right">
              <SpotlightCard
                glowColor="rgba(13, 78, 219, 0.12)"
                className="h-full rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_22px_55px_-28px_rgba(7,25,59,0.24)] transition-all duration-300 hover:-translate-y-2 hover:border-[#0D4EDB]/35 hover:shadow-[0_32px_70px_-24px_rgba(7,25,59,0.32)]"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('tarifas')}
                  className="group relative z-20 flex h-full w-full flex-col justify-between p-8 text-left sm:p-10"
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#07193B] to-[#0D4EDB] text-[#FFE07D] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Calculator className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                      Tarifas y Cotizador Express
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                      Calcula el valor referencial de tu traslado según vehículo, sector y distancia,
                      con envío directo de ubicación GPS por WhatsApp.
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 font-display text-[14.5px] font-bold text-[#0D4EDB]">
                    Ir al cotizador
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </button>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.1}>
              <SpotlightCard
                glowColor="rgba(245, 184, 46, 0.22)"
                className="h-full rounded-[2rem] bg-[#06183A] text-white shadow-[0_28px_68px_-24px_rgba(4,14,34,0.58)] transition-all duration-300 hover:-translate-y-2"
              >
                {/* Softly masked atmospheric golden-hour flatbed background */}
                <img
                  src={BUSINESS.fleetPhoto}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#06183A]/92 via-[#071F4F]/82 to-[#0D4EDB]/55"
                />

                <button
                  type="button"
                  onClick={() => onNavigate('cobertura')}
                  className="group relative z-20 flex h-full w-full flex-col justify-between p-8 text-left sm:p-10"
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5B82E]/22 text-[#FFE07D] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-extrabold sm:text-3xl">
                      Zonas de Cobertura y Rutas
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#DBE6FA]">
                      Consulta nuestros sectores activos en Guayaquil, Samborondón, Daule, Durán,
                      Vía a la Costa y traslados provinciales a todo el país.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-display text-[14.5px] font-bold text-[#FFE07D]">
                      Explorar cobertura
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                    <a
                      href={emergencyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-whatsapp-luxury inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Emergencia 24/7
                    </a>
                  </div>
                </button>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
