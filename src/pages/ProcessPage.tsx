import { WhatsAppIcon } from '../components/SocialIcons';
import { MapPin, Phone, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { FaqSection } from '../components/FaqSection';
import { ScrollReveal } from '../components/MotionPrimitives';
import { BUSINESS, SAFETY_STANDARDS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import type { PageId } from '../utils/router';

interface ProcessPageProps {
  onNavigate: (pageId: PageId) => void;
}

const ROADMAP_STAGES = [
  {
    num: '01',
    icon: Phone,
    title: 'Contacto y diagnóstico rápido',
    description:
      'Llámanos o escríbenos por WhatsApp indicando el tipo de vehículo, falla aparente y si se encuentra en vía, parqueadero o carretera.',
    tip: 'Tip: avísanos si es caja automática o tiene llanta bloqueada.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Pin GPS y tarifa confirmada',
    description:
      'Con tu ubicación exacta asignamos la unidad más cercana y te confirmamos el valor total y el tiempo estimado antes de salir.',
    tip: 'Cero cobros sorpresa al llegar.',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Carga en plataforma y traslado',
    description:
      'Aseguramos tu vehículo con eslingas certificadas de 4 puntos sin arrastre y te enviamos seguimiento hasta el punto de entrega.',
    tip: 'Aceptamos efectivo, transferencia y factura electrónica.',
  },
] as const;

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Protocolo Operativo · 24/7"
        title="Cómo Funciona y"
        accentWord="Seguridad"
        description="Conoce nuestro proceso de despacho en 3 etapas, los estándares de anclaje seguro y las respuestas a las preguntas más frecuentes antes de solicitar una grúa."
        breadcrumb="Cómo Funciona"
        onNavigate={onNavigate}
        bottomFill="#FFFFFF"
      />

      {/* Dedicated Editorial 3-Stage Vertical Roadmap (unique to ProcessPage) */}
      <section data-no-reveal className="bg-white py-16 text-[#07193B] sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="divide-y divide-slate-200/80">
            {ROADMAP_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <ScrollReveal
                  key={stage.num}
                  delay={idx * 0.08}
                  className="py-10 first:pt-0 last:pb-0"
                >
                  <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-10">
                    <div className="flex items-center gap-4 md:col-span-3">
                      <span className="font-display text-5xl font-black leading-none tracking-tight text-[#0D4EDB]/20 sm:text-6xl">
                        {stage.num}
                      </span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#07193B] text-[#FFE07D] shadow-lg">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="md:col-span-9">
                      <h2 className="font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                        {stage.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
                        {stage.description}
                      </p>
                      <p className="mt-3 font-mono text-[11.5px] font-semibold text-[#D8940D]">
                        {stage.tip}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-10">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-signal-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar ahora · {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl('Hola SERVIGRUAS, necesito asistencia vial ahora.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-luxury inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enviar ubicación GPS
            </a>
          </div>
        </div>
      </section>

      {/* Open 2×2 Certified Safety Protocol Grid */}
      <section data-no-reveal className="bg-gradient-to-br from-[#040E22] via-[#071D49] to-[#040E22] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Respaldo Operativo
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
              Estándares en cada maniobra
            </h2>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {SAFETY_STANDARDS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                delay={idx * 0.06}
                className="border-t border-[#FFE07D]/35 pt-5"
              >
                <div className="flex items-center gap-2.5 text-[#FFE07D]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-blue-100/85">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
