import { useRef, useState, type FormEvent } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from './MotionPrimitives';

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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  // Counter-parallax on the breakout flatbed truck tied to scroll
  const truckY = useTransform(scrollYProgress, [0, 1], [26, -24]);
  const truckX = useTransform(scrollYProgress, [0, 1], [22, -10]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [detail, setDetail] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [sent, setSent] = useState(false);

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
      className="relative bg-[#F4F7FC] pb-0 pt-10 sm:pt-14 lg:pt-20 xl:pt-24"
    >
      {/* Horizontal Steel-Royal Navy Band — sits flush onto footer cobalt ribbon */}
      <div className="relative bg-gradient-to-r from-[#0A2042] via-[#13325C] to-[#0D274C] text-white">
        {/* Background texture & subtle diagonal light confined to inner layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="bg-royal-speedlines absolute inset-0 opacity-75" />
          <div className="animate-aurora-a absolute -left-16 top-0 h-72 w-72 rounded-full bg-[#1D68FF]/22 blur-[100px]" />
          <div className="animate-aurora-b absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-[#F5B82E]/14 blur-[110px]" />
          <div className="animate-beam-sweep absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />

          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#FFE9A6]"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                boxShadow: '0 0 8px rgba(245, 184, 46, 0.5)',
              }}
            />
          ))}
        </div>

        {/* Content Grid — relative so desktop truck can absolutely break out TOP edge! */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:flex lg:min-h-[430px] lg:items-center lg:px-10 lg:py-14">
          {/* LEFT: Bold Heading + Phone + Dark Inline Request Form */}
          <div className="relative z-20 max-w-md lg:w-[44%] lg:max-w-[440px]">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Solicita tu grúa
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#CBD8EE]">
              Pide auxilio vial inmediato llamando ahora:
            </p>

            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="mt-2 inline-flex items-center gap-2.5 font-display text-[26px] font-extrabold tracking-tight text-white tabular-nums transition-colors hover:text-[#FFE07D] sm:text-[30px]"
            >
              <Phone className="h-5 w-5 text-[#F5B82E]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>

            <p className="mt-1.5 text-[13px] leading-relaxed text-[#B2C5E6]">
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
                  <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Tu nombre
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full rounded-lg border border-white/10 bg-[#061224]/90 px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-slate-400/80 transition-colors focus:border-[#F5B82E] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Teléfono / WhatsApp
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="099 123 4567"
                    className="w-full rounded-lg border border-white/10 bg-[#061224]/90 px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-slate-400/80 transition-colors focus:border-[#F5B82E] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                  Vehículo y sector
                </span>
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="Ej. Sedán automático varado en Av. Juan Tanca Marengo"
                  className="w-full rounded-lg border border-white/10 bg-[#061224]/90 px-3.5 py-2.5 text-[13.5px] text-white placeholder:text-slate-400/80 transition-colors focus:border-[#F5B82E] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1.5">
                <button
                  type="submit"
                  className="btn-signal-gold group inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-[13.5px] font-extrabold uppercase tracking-[0.06em] sm:w-auto"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-[13px] font-bold text-emerald-200 transition-colors hover:bg-emerald-500 hover:text-white sm:w-auto"
                >
                  WhatsApp directo
                </a>

                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Abriendo WhatsApp...
                  </span>
                )}
              </div>

              <p className="inline-flex items-center gap-1.5 pt-1 text-[11px] text-[#9AB2DA]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#FFD966]" aria-hidden="true" />
                Atención 24/7 en Guayaquil · Tarifa confirmada antes de salir.
              </p>
            </form>
          </div>

          {/* RIGHT: TRUE BREAKOUT Yellow Flatbed Cutout (grounded near bottom, lightbar & cab break ~80px above band!) */}
          <motion.div
            style={{ y: truckY, x: truckX, willChange: 'transform' }}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            className="relative z-10 mt-8 w-full lg:pointer-events-none lg:absolute lg:bottom-2 lg:right-0 lg:mt-0 lg:w-[56%] lg:max-w-[760px] xl:bottom-1 xl:-right-2 xl:w-[59%] xl:max-w-[860px]"
          >
            {/* Soft elliptical ground contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-[10%] right-[8%] h-10 rounded-[100%] bg-[#020713]/72 blur-xl"
            />
            <img
              src="/grua-breakout.webp?v=3"
              alt="Grúa de plataforma amarilla SERVIGRUAS con vehículo sedán asegurado"
              width={1133}
              height={514}
              loading="lazy"
              className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_26px_38px_rgba(2,8,23,0.68)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
