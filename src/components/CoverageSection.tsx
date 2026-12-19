import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { COVERAGE_ZONES, type ZoneId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { ScrollReveal } from './MotionPrimitives';

interface CoverageSectionProps {
  selectedZoneId: ZoneId;
  onSelectZone: (zoneId: ZoneId) => void;
}

export function CoverageSection({ selectedZoneId, onSelectZone }: CoverageSectionProps) {
  const activeZone =
    COVERAGE_ZONES.find((zone) => zone.id === selectedZoneId) ?? COVERAGE_ZONES[0];

  const zoneWhatsAppUrl = buildWhatsAppUrl(
    `Hola SERVIGRUAS, necesito confirmar disponibilidad y tarifa de grúa en el sector: ${activeZone.name}.`
  );

  return (
    <section
      id="cobertura"
      className="relative scroll-mt-[74px] overflow-hidden bg-[#06183A] py-20 text-white sm:py-28"
    >
      <div className="bg-royal-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#0D4EDB]/25 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]">
              Cobertura Inmediata · Guayas y Rutas Nacionales
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
              Despacho cercano en todo el gran Guayaquil.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block max-w-md text-[15px] leading-relaxed text-[#B9CCEA]">
              Selecciona tu sector para confirmar áreas cubiertas y coordinar la unidad más
              cercana.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-10 flex flex-wrap gap-2.5 border-b border-blue-200/15 pb-9">
          {COVERAGE_ZONES.map((zone) => {
            const active = zone.id === selectedZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone.id)}
                className={`relative rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#F5B82E] text-[#06132B]'
                    : 'border border-blue-200/20 bg-white/[0.04] text-[#DBE6FA] hover:border-[#F5B82E]/50 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="servigruas-royal-zone"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFE07D] to-[#F5B82E]"
                  />
                )}
                <span className={`relative z-10 ${active ? 'text-[#06132B]' : 'text-[#DBE6FA]'}`}>
                  {zone.name}
                </span>
              </button>
            );
          })}
        </ScrollReveal>

        <motion.div
          key={activeZone.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-[#FFE07D]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                {activeZone.etaEstimate}
              </span>
            </div>
            <h3 className="mt-2.5 font-display text-3xl font-extrabold sm:text-4xl">
              {activeZone.name}
            </h3>
            <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-[#C8D6F0]">
              {activeZone.areaHint}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <a
              href={zoneWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signal-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
              <span>Consultar en este sector</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
