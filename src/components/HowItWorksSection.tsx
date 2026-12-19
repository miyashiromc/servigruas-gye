import { motion } from 'motion/react';
import { Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS, SAFETY_STANDARDS } from '../config/business';
import { DynamicBackdrop } from './DynamicBackdrop';
import { ScrollReveal } from './MotionPrimitives';

const COMPACT_STEPS = [
  { title: 'Contacto inmediato', desc: 'Llámanos o escríbenos por WhatsApp.' },
  { title: 'Ubicación por GPS', desc: 'Envía tu pin y ubicamos la unidad cercana.' },
  { title: 'Despacho y resguardo', desc: 'Tarifa confirmada y seguimiento en vivo.' },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="relative scroll-mt-[74px] overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071B42] to-[#0A2660] pb-10 pt-16 text-white sm:pb-12 sm:pt-20"
    >
      {/* Top swept gold + cobalt wave from Alabaster Services section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-px left-0 z-10 h-12 w-full sm:h-16 lg:h-20"
      >
        <path
          d="M0,0 L1440,0 L1440,34 C1020,108 420,-18 0,56 Z"
          fill="#F6F8FC"
        />
        <path
          d="M0,56 C420,-18 1020,108 1440,34 L1440,48 C1020,122 420,-4 0,70 Z"
          fill="url(#stepsGoldWave)"
        />
        <defs>
          <linearGradient id="stepsGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8940D" />
            <stop offset="50%" stopColor="#FFE07D" />
            <stop offset="100%" stopColor="#F5B82E" />
          </linearGradient>
        </defs>
      </svg>

      {/* Dynamic Royal Navy aurora + speed-lines backdrop */}
      <DynamicBackdrop variant="royal" showBeam />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Commanding larger tow truck visual */}
          <ScrollReveal direction="right" className="lg:col-span-7">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-[#0D4EDB]/25 via-transparent to-[#F5B82E]/15 blur-2xl" />
              <motion.img
                initial={{ opacity: 0, scale: 0.96, x: -24 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                src={BUSINESS.stepsImage}
                alt="Grúa de plataforma amarilla con estelas de luz azul y ámbar"
                width={1200}
                height={700}
                loading="lazy"
                className="relative aspect-[16/10] w-full rounded-[1.75rem] border border-blue-200/15 object-cover shadow-[0_32px_80px_-24px_rgba(2,8,23,0.95)]"
              />
            </div>
          </ScrollReveal>

          {/* Right: Compact 3 PASOS */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]">
                Cómo Funciona
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-none tracking-[-0.025em]">
                3 PASOS
              </h2>
            </ScrollReveal>

            <div className="relative mt-6 space-y-5 pl-1">
              <div
                aria-hidden="true"
                className="absolute bottom-5 left-[21px] top-5 w-[2px] bg-white/10"
              />
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="absolute bottom-5 left-[21px] top-5 w-[2px] bg-gradient-to-b from-[#FFE07D] via-[#F5B82E] to-[#0D4EDB]"
              />

              {COMPACT_STEPS.map((step, index) => (
                <ScrollReveal key={step.title} direction="left" delay={index * 0.08}>
                  <div className="relative flex items-center gap-4">
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE07D] via-[#F5B82E] to-[#D8940D] font-display text-base font-extrabold text-[#06132B] shadow-[0_8px_24px_-4px_rgba(245,184,46,0.55)]">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-[19px]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#C2D2EE]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.22} className="mt-7">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-signal-gold inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[14px] font-extrabold whitespace-nowrap"
              >
                <Phone className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
                <span className="tabular-nums">
                  Solicitar Grúa: {BUSINESS.phoneDisplay}
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>

        {/* Sleek single-line trust strip (no paragraph walls) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-blue-200/15 pt-5 text-[13px] font-medium text-[#DBE6FA]">
          {SAFETY_STANDARDS.map((item) => (
            <span key={item.title} className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFD966]" aria-hidden="true" />
              {item.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
