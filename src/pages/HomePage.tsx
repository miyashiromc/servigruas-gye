import { ArrowRight, Calculator, MapPin, MessageCircle } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ScrollReveal } from '../components/MotionPrimitives';
import type { ServiceId } from '../config/business';
import type { PageId } from '../utils/router';
import { buildWhatsAppUrl } from '../utils/dispatch';

interface HomePageProps {
  onNavigate: (pageId: PageId) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const emergencyUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil. ¿Me confirman disponibilidad?'
  );

  return (
    <>
      <HeroSection onNavigateTarifas={() => onNavigate('tarifas')} />

      <ServicesSection onSelectService={onSelectService} />

      <HowItWorksSection />

      {/* Crisp Executive Portal Navigation Band to inner PRO pages */}
      <section className="bg-[#F6F8FC] py-20 text-[#07193B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            <ScrollReveal direction="right">
              <button
                type="button"
                onClick={() => onNavigate('tarifas')}
                className="group flex h-full w-full flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-8 text-left shadow-[0_18px_45px_-28px_rgba(7,25,59,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0D4EDB]/35 hover:shadow-[0_28px_60px_-24px_rgba(7,25,59,0.3)] sm:p-10"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D4EDB]/10 text-[#0D4EDB]">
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
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('cobertura')}
                className="group flex h-full w-full flex-col justify-between rounded-[2rem] bg-gradient-to-br from-[#071B42] via-[#082257] to-[#0D4EDB] p-8 text-left text-white shadow-[0_24px_60px_-24px_rgba(7,25,59,0.45)] transition-all duration-300 hover:-translate-y-1.5 sm:p-10"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5B82E]/20 text-[#FFE07D]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold sm:text-3xl">
                    Zonas de Cobertura y Rutas
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#C8D6F0]">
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#041A0C] transition-transform hover:scale-105"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Emergencia 24/7
                  </a>
                </div>
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
