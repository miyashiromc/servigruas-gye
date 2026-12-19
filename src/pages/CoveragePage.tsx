import { ArrowUpRight, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { CoverageSection } from '../components/CoverageSection';
import { ScrollReveal } from '../components/MotionPrimitives';
import type { ZoneId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import type { PageId } from '../utils/router';

interface CoveragePageProps {
  selectedZoneId: ZoneId;
  onSelectZone: (zoneId: ZoneId) => void;
  onNavigate: (pageId: PageId) => void;
}

const PROVINCIAL_ROUTES = [
  {
    destination: 'Santa Elena · Salinas',
    corridor: 'Vía a la Costa · E40',
    note: 'Atención de playa, feriados y traslados programados desde Guayaquil.',
  },
  {
    destination: 'Manabí · Manta / Portoviejo',
    corridor: 'Ruta del Spondylus / Nobol',
    note: 'Traslado puerta a puerta con seguimiento de ubicación vía WhatsApp.',
  },
  {
    destination: 'Azuay · Cuenca',
    corridor: 'Vía Molleturo / El Cajas',
    note: 'Unidades preparadas para ruta de montaña y vehículos SUV/4x4.',
  },
  {
    destination: 'El Oro · Machala',
    corridor: 'Vía Naranjal · E25',
    note: 'Despacho directo urbano o comercial con facturación electrónica.',
  },
  {
    destination: 'Los Ríos · Quevedo / Babahoyo',
    corridor: 'Vía Daule / E25',
    note: 'Asistencia rápida en carretera e intercantonales de la cuenca del Guayas.',
  },
  {
    destination: 'Quito & Sierra Centro',
    corridor: 'Santo Domingo / Alóag',
    note: 'Cotización cerrada antes de partir para traslados de larga distancia.',
  },
] as const;

export function CoveragePage({
  selectedZoneId,
  onSelectZone,
  onNavigate,
}: CoveragePageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Presencia Estratégica · Guayas & Ecuador"
        title="Zonas de"
        accentWord="Cobertura"
        description="Unidades listas para despacho en todo Guayaquil, cantones vecinos y corredores interprovinciales hacia Costa y Sierra."
        breadcrumb="Cobertura"
        onNavigate={onNavigate}
        bottomFill="#06183A"
      />

      <CoverageSection selectedZoneId={selectedZoneId} onSelectZone={onSelectZone} />

      <section className="bg-[#F6F8FC] py-20 text-[#07193B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
              Corredores Nacionales
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-tight text-[#06183A]">
              Rutas provinciales frecuentes desde Guayaquil
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROVINCIAL_ROUTES.map((route, idx) => {
              const waUrl = buildWhatsAppUrl(
                `Hola SERVIGRUAS, deseo cotizar un traslado provincial hacia: ${route.destination} (${route.corridor}).`
              );
              return (
                <ScrollReveal
                  key={route.destination}
                  delay={idx * 0.05}
                  className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_14px_38px_-24px_rgba(7,25,59,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0D4EDB]/35"
                >
                  <div className="flex items-center gap-2 text-[#0D4EDB]">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                      {route.corridor}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-[#06183A]">
                    {route.destination}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">
                    {route.note}
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-between border-t border-slate-100 pt-4 text-[13.5px] font-bold text-[#07193B] transition-colors hover:text-[#0D4EDB]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-4 w-4 text-[#16AD50]" aria-hidden="true" />
                      Cotizar esta ruta
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#D49310]" aria-hidden="true" />
                  </a>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#07193B] p-7 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#FFD966]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold">¿Tu ruta no aparece en la lista?</h3>
                <p className="text-sm text-[#C8D6F0]">
                  Cubrimos cualquier provincia del Ecuador previa coordinación.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tarifas')}
              className="btn-signal-gold shrink-0 rounded-full px-6 py-3 text-[13.5px] font-extrabold whitespace-nowrap"
            >
              Calcular ruta en cotizador
            </button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
