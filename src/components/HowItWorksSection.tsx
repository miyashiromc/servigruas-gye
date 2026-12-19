import { useRef } from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { DynamicBackdrop } from './DynamicBackdrop';
import { KineticCounter, ScrollReveal, useStableInView } from './MotionPrimitives';

const COMPACT_STEPS = [
  { title: 'Contacto inmediato', desc: 'Llámanos o escríbenos por WhatsApp.' },
  { title: 'Ubicación por GPS', desc: 'Envía tu pin y ubicamos la unidad cercana.' },
  { title: 'Despacho y resguardo', desc: 'Tarifa confirmada y seguimiento en vivo.' },
] as const;

const INLINE_METRICS = [
  { value: 24, suffix: '/7', label: 'Despacho continuo' },
  { value: 365, suffix: '', label: 'Días al año' },
  { value: 100, suffix: '%', label: 'Sin arrastre' },
] as const;

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useStableInView(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      data-no-reveal
      className="relative scroll-mt-[74px] overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071B42] to-[#0A2660] text-white"
    >
      {/* Slim top gold accent divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-[#D8940D] via-[#FFE07D] to-[#F5B82E]"
      />

      {/* Dynamic Royal Navy aurora backdrop */}
      <DynamicBackdrop variant="royal" showBeam />

      {/* Half-Viewport Diagonal Split Grid: Photo Left (angled edge) + 3 Pasos & Metrics Right */}
      <div className="relative z-10 grid items-stretch lg:h-[calc((100svh-74px)/2)] lg:min-h-[410px] lg:max-h-[500px] lg:grid-cols-12">
        {/* LEFT (7 cols): Edge-to-edge photo with crisp diagonal slice */}
        <motion.div
          initial={{ opacity: 0.7 }}
          animate={{ opacity: inView ? 1 : 0.7 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:col-span-7 lg:min-h-full lg:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]"
        >
          <img
            src={BUSINESS.stepsImage}
            alt="Grúa de plataforma amarilla con estelas de luz azul y ámbar"
            width={1600}
            height={1000}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040E22]/70 via-transparent to-transparent lg:bg-[linear-gradient(90deg,transparent_68%,#040E22_100%)]"
          />
        </motion.div>

        {/* RIGHT (5 cols): Compact 3 PASOS + CTA + Integrated Metrics fitting cleanly in half viewport */}
        <div
          data-sr-skip
          className="relative flex flex-col justify-center px-5 py-8 sm:px-8 lg:col-span-5 lg:py-7 lg:pl-4 lg:pr-10 xl:pr-[max(3rem,calc((100vw-1380px)/2))]"
        >
          <ScrollReveal direction="up">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-none tracking-[-0.025em]">
                3 PASOS
              </h2>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
                Cómo Funciona
              </p>
            </div>
          </ScrollReveal>

          <div className="relative mt-5 space-y-3.5 lg:mt-4 lg:space-y-3.5">
            {/* Static base rail dead-center under the 36px numbered circles (left 17px + 1px half width = 18px) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[20px] left-[17px] top-[20px] w-[2px] rounded-full bg-white/15"
            />
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: inView ? 1 : 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute bottom-[20px] left-[17px] top-[20px] w-[2px] rounded-full bg-gradient-to-b from-[#FFE07D] via-[#F5B82E] to-[#0D4EDB]"
            />

            {COMPACT_STEPS.map((step, index) => (
              <ScrollReveal key={step.title} direction="left" delay={index * 0.08}>
                <div className="relative flex items-center gap-3.5">
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE07D] via-[#F5B82E] to-[#D8940D] font-display text-sm font-extrabold leading-none text-[#06132B] tabular-nums shadow-[0_6px_18px_-4px_rgba(245,184,46,0.55)] ring-2 ring-[#071B42]">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15.5px] font-bold leading-snug text-white sm:text-[16.5px]">
                      {step.title}
                    </h3>
                    <p className="text-[12.5px] leading-snug text-[#C2D2EE]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.16} className="mt-5">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-signal-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-extrabold whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 stroke-[2.4]" aria-hidden="true" />
              <span className="tabular-nums">Solicitar Grúa: {BUSINESS.phoneDisplay}</span>
            </a>
          </ScrollReveal>

          {/* Integrated Metrics Row */}
          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-4">
            {INLINE_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-xl font-extrabold tracking-tight text-[#FFE07D] sm:text-2xl">
                  <KineticCounter value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#C8D6F0]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
