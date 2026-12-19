import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { DynamicBackdrop } from './DynamicBackdrop';
import { ScrollReveal, useStableInView } from './MotionPrimitives';

const PARTICLES = [
  { left: '8%', top: '76%', size: 4, opacity: 0.45 },
  { left: '16%', top: '86%', size: 3, opacity: 0.35 },
  { left: '34%', top: '82%', size: 5, opacity: 0.4 },
  { left: '44%', top: '72%', size: 3, opacity: 0.5 },
  { left: '51%', top: '88%', size: 6, opacity: 0.38 },
  { left: '58%', top: '78%', size: 4, opacity: 0.55 },
  { left: '66%', top: '90%', size: 3, opacity: 0.4 },
  { left: '78%', top: '84%', size: 4, opacity: 0.45 },
  { left: '88%', top: '74%', size: 3, opacity: 0.3 },
  { left: '94%', top: '86%', size: 5, opacity: 0.42 },
  { left: '48%', top: '64%', size: 3, opacity: 0.35 },
  { left: '55%', top: '69%', size: 4, opacity: 0.42 },
] as const;

/**
 * Signature Pop-Out / Breakout Tow Truck Dispatch Band.
 * Desktop: the gleaming yellow flatbed literally breaks out ABOVE the top edge
 * of the steel-navy band into the clean white section above.
 * Mobile: cleanly stacked below the form with zero overlap.
 */
export function BreakoutDispatchBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useStableInView(sectionRef);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [detail, setDetail] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [sent, setSent] = useState(false);

  // Smooth 3D mouse tracking for the transparent cutout tow truck (zero re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const springCfg = { stiffness: 170, damping: 18, mass: 0.6 };
  const truckX = useSpring(rawX, springCfg);
  const truckY = useSpring(rawY, springCfg);
  const truckRotateY = useSpring(rawRotateY, springCfg);
  const truckRotateX = useSpring(rawRotateX, springCfg);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 36);
    rawY.set(ny * 18);
    rawRotateY.set(nx * 10);
    rawRotateX.set(-ny * 6);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotateY.set(0);
    rawRotateX.set(0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (gotcha.trim().length > 0) return;

    const lines = [
      'Hola SERVIGRUAS, solicito una grúa ahora:',
      name.trim() ? `• Nombre: ${name.trim()}` : null,
      phone.trim() ? `• Teléfono: ${phone.trim()}` : null,
      detail.trim() ? `• Vehículo / Sector: ${detail.trim()}` : null,
      '¿Me confirman disponibilidad inmediata y valor?',
    ].filter(Boolean);

    setSent(true);
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={sectionRef}
      data-no-reveal
      aria-label="Solicitar grúa inmediata"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#F4F7FC] pb-0 pt-0"
    >
      {/* Light Crisp Studio Band — high contrast against the dark navy footer & makes yellow truck POP */}
      <div className="relative border-t border-slate-200/80 bg-gradient-to-br from-[#FFFFFF] via-[#F1F6FD] to-[#E2ECF9] text-[#06183A]">
        <DynamicBackdrop variant="light" />

        {/* Full-Width Split Grid: Form Left · Giant Edge-to-Edge Cutout Truck Right */}
        <div className="relative z-10 grid w-full items-center lg:min-h-[460px] lg:grid-cols-12">
          {/* LEFT: Bold Heading + Phone + Crisp Light Request Form */}
          <ScrollReveal
            direction="right"
            className="relative z-20 px-5 py-10 sm:px-8 sm:py-12 lg:col-span-5 lg:py-12 lg:pl-12 lg:pr-4 xl:pl-[max(3.5rem,calc((100vw-1380px)/2))]"
          >
            <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#06183A]">
              Solicita tu grúa
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
              Pide auxilio vial inmediato llamando ahora:
            </p>

            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="mt-2 inline-flex items-center gap-2.5 font-display text-[26px] font-extrabold tracking-tight text-[#0D4EDB] tabular-nums transition-colors hover:text-[#06183A] sm:text-[30px]"
            >
              <Phone className="h-5 w-5 text-[#D8940D]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>

            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
              o deja tu solicitud y coordinamos la unidad más cercana por WhatsApp en minutos:
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={gotcha}
                onChange={(e) => setGotcha(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Tu nombre
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full rounded-lg border border-slate-300/90 bg-white px-3.5 py-2.5 text-[13.5px] text-[#06183A] placeholder:text-slate-400 shadow-sm transition-colors focus:border-[#0D4EDB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Teléfono / WhatsApp
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="099 123 4567"
                    className="w-full rounded-lg border border-slate-300/90 bg-white px-3.5 py-2.5 text-[13.5px] text-[#06183A] placeholder:text-slate-400 shadow-sm transition-colors focus:border-[#0D4EDB] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Vehículo y sector
                </span>
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="Ej. Sedán automático varado en Av. Juan Tanca Marengo"
                  className="w-full rounded-lg border border-slate-300/90 bg-white px-3.5 py-2.5 text-[13.5px] text-[#06183A] placeholder:text-slate-400 shadow-sm transition-colors focus:border-[#0D4EDB] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1.5">
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#06183A] px-6 py-3 text-[13.5px] font-extrabold uppercase tracking-[0.06em] text-[#FFE07D] shadow-lg transition-colors hover:bg-[#0D4EDB] hover:text-white sm:w-auto"
                >
                  <span>Solicitar Grúa</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={buildWhatsAppUrl('Hola SERVIGRUAS, necesito asistencia vial inmediata.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 text-[13px] font-bold text-white shadow-md transition-colors hover:bg-[#15803D] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp directo
                </a>

                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Abriendo WhatsApp...
                  </span>
                )}
              </div>

              <p className="inline-flex items-center gap-1.5 pt-1 text-[11px] text-slate-600">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0D4EDB]" aria-hidden="true" />
                Atención 24/7 en Guayaquil · Tarifa confirmada antes de salir.
              </p>
            </form>
          </ScrollReveal>

          {/* RIGHT: Giant Yellow Flatbed Cutout — zero-flicker static parent trigger */}
          <motion.div
            initial={{ opacity: 0, y: -110, scale: 0.92, rotate: 2 }}
            animate={
              inView
                ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
                : { opacity: 0, y: -110, scale: 0.92, rotate: 2 }
            }
            transition={{
              type: 'spring',
              stiffness: 150,
              damping: 16,
              mass: 1,
              opacity: { duration: 0.32, ease: 'easeOut' },
            }}
            className="relative z-10 flex w-full items-end justify-end px-3 pb-4 pt-2 sm:px-6 lg:col-span-7 lg:h-full lg:items-center lg:px-0 lg:py-4 lg:pr-2"
          >
            {/* Soft elliptical ground contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-[8%] right-[4%] h-12 rounded-[100%] bg-[#06183A]/28 blur-xl lg:bottom-8"
            />
            <motion.img
              src="/grua-breakout.webp?v=3"
              alt="Grúa de plataforma amarilla SERVIGRUAS con vehículo sedán asegurado"
              width={1133}
              height={514}
              loading="lazy"
              style={{
                x: truckX,
                y: truckY,
                rotateY: truckRotateY,
                rotateX: truckRotateX,
                transformPerspective: 1000,
              }}
              className="relative z-10 h-auto w-full max-w-none select-none object-contain drop-shadow-[0_28px_36px_rgba(6,24,58,0.3)] will-change-transform lg:max-h-[470px] lg:w-[106%] xl:max-h-[520px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
