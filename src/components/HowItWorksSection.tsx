import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS, PROCESS_STEPS, SAFETY_STANDARDS } from '../config/business';
import { DynamicBackdrop } from './DynamicBackdrop';
import { EASE_LUXURY, ScrollReveal } from './MotionPrimitives';

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Silky GPU parallax glide for the night tow truck
  const truckY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const lineScale = useTransform(scrollYProgress, [0.15, 0.65], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="relative scroll-mt-[74px] overflow-hidden bg-gradient-to-br from-[#040E22] via-[#071B42] to-[#0A2660] pb-16 pt-20 text-white sm:pb-20 sm:pt-24"
    >
      {/* Top swept gold + cobalt wave from Alabaster Services section (matches reference!) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-px left-0 z-10 h-14 w-full sm:h-20 lg:h-24"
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
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Signature dark night studio flatbed with parallax + balanced spec pill */}
          <ScrollReveal direction="right" className="lg:col-span-6">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#0D4EDB]/25 via-transparent to-[#F5B82E]/15 blur-2xl" />
              <motion.img
                style={{ y: truckY, willChange: 'transform' }}
                src={BUSINESS.stepsImage}
                alt="Grúa de plataforma amarilla con estelas de luz azul y ámbar"
                width={1200}
                height={700}
                loading="lazy"
                className="relative w-full rounded-[2rem] border border-blue-200/15 shadow-[0_32px_80px_-24px_rgba(2,8,23,0.95)]"
              />
              <div className="relative mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-blue-200/15 bg-[#041029]/65 px-5 py-3 text-[12px] font-medium text-[#DBE6FA] backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5B82E]" />
                  Baliza ámbar y señalización
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  Winche controlado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Seguimiento WhatsApp
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: 3 PASOS matching reference with glowing gold orbs + animated line */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE07D]">
                Cómo Funciona
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.025em]">
                3 PASOS
              </h2>
            </ScrollReveal>

            <div className="relative mt-10 space-y-8 pl-1">
              {/* Vertical animated gold timeline beam */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[23px] top-6 w-[2px] bg-white/10"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScale, transformOrigin: 'top center' }}
                className="absolute bottom-6 left-[23px] top-6 w-[2px] bg-gradient-to-b from-[#FFE07D] via-[#F5B82E] to-[#0D4EDB]"
              />

              {PROCESS_STEPS.map((step, index) => (
                <ScrollReveal key={step.label} direction="left" delay={index * 0.1}>
                  <div className="relative flex items-start gap-5">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE07D] via-[#F5B82E] to-[#D8940D] font-display text-lg font-extrabold text-[#06132B] shadow-[0_8px_24px_-4px_rgba(245,184,46,0.55)]">
                      {index + 1}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display text-xl font-bold text-white sm:text-[22px]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#C2D2EE]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3} className="mt-10">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-signal-gold inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[14.5px] font-extrabold whitespace-nowrap"
              >
                <Phone className="h-4.5 w-4.5 stroke-[2.4]" aria-hidden="true" />
                <span className="tabular-nums">
                  Solicitar Grúa Ahora: {BUSINESS.phoneDisplay}
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>

        {/* Hairline 4-column Safety Standards row */}
        <div className="mt-14 border-t border-blue-200/15 pt-10">
          <ScrollReveal className="mb-8 flex items-center justify-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#FFD966]" aria-hidden="true" />
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DBE6FA]">
              Estándares de Seguridad y Respaldo
            </h3>
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_STANDARDS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                delay={idx * 0.07}
                className="border-t border-[#F5B82E]/35 pt-4"
              >
                <h4 className="font-display text-[16.5px] font-bold text-white">{item.title}</h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#B2C5E6]">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
