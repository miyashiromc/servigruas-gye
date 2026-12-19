import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from './MotionPrimitives';

interface VehicleCategory {
  id: string;
  label: string;
  spec: string;
  priceRef: string;
  thumb: string;
  image: string;
  width: number;
  height: number;
  slashGradient: string;
  whatsappMsg: string;
}

const CATEGORIES: VehicleCategory[] = [
  {
    id: 'autos',
    label: 'Autos y Sedanes',
    spec: 'Plataforma hidráulica de ángulo bajo sin arrastre.',
    priceRef: 'Desde $35*',
    thumb: '/categories/thumb-autos.webp',
    image: '/grua-breakout.webp?v=3',
    width: 1133,
    height: 514,
    slashGradient: 'from-[#0D4EDB] via-[#0B3AA8] to-[#061C54]',
    whatsappMsg: 'Hola SERVIGRUAS, necesito traslado en grúa para un auto / sedán.',
  },
  {
    id: 'motos',
    label: 'Motos',
    spec: 'Fijación vertical con correas blandas y soporte frontal.',
    priceRef: 'Desde $25*',
    thumb: '/categories/thumb-motos.webp',
    image: '/categories/motos.webp',
    width: 1178,
    height: 556,
    slashGradient: 'from-[#E59E0D] via-[#D8940D] to-[#9E6100]',
    whatsappMsg: 'Hola SERVIGRUAS, necesito trasladar una motocicleta.',
  },
  {
    id: 'suv',
    label: 'SUV y 4×4',
    spec: 'Anclaje certificado de 4 puntos ideal para tracción integral.',
    priceRef: 'Desde $40*',
    thumb: '/categories/thumb-suv.webp',
    image: '/categories/suv.webp',
    width: 1138,
    height: 501,
    slashGradient: 'from-[#0A3A9E] via-[#07266E] to-[#041338]',
    whatsappMsg: 'Hola SERVIGRUAS, necesito traslado en plataforma para una SUV / 4x4.',
  },
  {
    id: 'camionetas',
    label: 'Camionetas y Vans',
    spec: 'Capacidad extendida para pick-ups, doble cabina y utilitarios.',
    priceRef: 'Desde $45*',
    thumb: '/categories/thumb-camionetas.webp',
    image: '/categories/camionetas.webp',
    width: 1145,
    height: 518,
    slashGradient: 'from-[#0D4EDB] via-[#09328E] to-[#041744]',
    whatsappMsg: 'Hola SERVIGRUAS, necesito una grúa para camioneta o van.',
  },
  {
    id: 'bajos',
    label: 'Deportivos y Clásicos',
    spec: 'Carga cuidada con rampas suaves para chasis bajos.',
    priceRef: 'Desde $50*',
    thumb: '/categories/thumb-bajos.webp',
    image: '/categories/bajos.webp',
    width: 1182,
    height: 549,
    slashGradient: 'from-[#D8940D] via-[#B47000] to-[#784800]',
    whatsappMsg: 'Hola SERVIGRUAS, necesito traslado especial para vehículo bajo o clásico.',
  },
  {
    id: 'maquinaria',
    label: 'Maquinaria Liviana',
    spec: 'Montacargas, equipos compactos y carga comercial ligera.',
    priceRef: 'Cotizar',
    thumb: '/categories/thumb-maquinaria.webp',
    image: '/categories/maquinaria.webp',
    width: 1126,
    height: 606,
    slashGradient: 'from-[#072466] via-[#051844] to-[#020A1E]',
    whatsappMsg: 'Hola SERVIGRUAS, deseo cotizar traslado de maquinaria liviana.',
  },
];

export function VehicleCategoriesBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0].id);
  const active = CATEGORIES.find((item) => item.id === activeId) ?? CATEGORIES[0];

  // Continuous scroll-linked drive-in parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const truckGlideX = useTransform(scrollYProgress, [0, 0.5, 1], [65, 0, -24]);
  const truckGlideY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const slashSlideX = useTransform(scrollYProgress, [0, 0.6], [42, 0]);
  const wedgeSlideX = useTransform(scrollYProgress, [0, 0.65], [-36, 0]);

  return (
    <section
      ref={sectionRef}
      data-no-reveal
      aria-label="Tipos de vehículos que trasladamos"
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-0"
    >
      <div className="mx-auto grid max-w-[1440px] items-center lg:min-h-[500px] lg:grid-cols-12">
        {/* LEFT (5 cols): Clean White Editorial Title + 2×3 Cutout Photo Selector Grid */}
        <div className="relative z-20 px-5 sm:px-8 lg:col-span-5 lg:py-16 lg:pl-12 lg:pr-6 xl:pl-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: EASE_LUXURY }}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
              Atendemos todo tipo
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#06183A]">
              Categorías
            </h2>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-slate-600">
              Selecciona tu vehículo para ver cómo lo aseguramos y pedir tu unidad al instante.
            </p>
          </motion.div>

          {/* 2×3 Cutout Vehicle Photo Selector Grid — Static Containers, Independent Falling/Landing Vehicles */}
          <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
            {CATEGORIES.map((cat, idx) => {
              const isActive = cat.id === activeId;
              // Unique playful drop/tilt physics per vehicle cutout while the tile itself stays rock-steady!
              const initialTilt = idx % 2 === 0 ? -12 : 12;
              const initialX = idx % 3 === 0 ? -18 : idx % 3 === 2 ? 18 : 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`group relative flex aspect-square flex-col items-center justify-between overflow-hidden rounded-2xl px-2 pb-3 pt-2 text-center transition-colors duration-250 outline-none focus-visible:ring-2 focus-visible:ring-[#0D4EDB] ${
                    isActive
                      ? 'bg-gradient-to-br from-[#0D4EDB] to-[#061C54] text-white shadow-[0_18px_32px_-12px_rgba(13,78,219,0.7)] ring-2 ring-[#FFE07D]/80'
                      : 'border border-slate-200/80 bg-[#F4F7FC] text-[#06183A] hover:border-[#0D4EDB]/40 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className="flex w-full min-h-0 flex-1 items-center justify-center px-1 pt-1">
                    <motion.img
                      src={cat.thumb}
                      alt={cat.label}
                      width={210}
                      height={140}
                      loading="lazy"
                      initial={{ opacity: 0, y: -56, x: initialX, rotate: initialTilt, scale: 0.72 }}
                      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 16,
                        mass: 0.9,
                        delay: idx * 0.085,
                      }}
                      whileHover={{ y: -4, rotate: idx % 2 === 0 ? -4 : 4, scale: 1.12 }}
                      whileTap={{ y: 2, scale: 0.94 }}
                      className={`max-h-[58px] w-auto select-none object-contain sm:max-h-[68px] ${
                        isActive
                          ? 'drop-shadow-[0_10px_14px_rgba(2,8,23,0.65)]'
                          : 'drop-shadow-[0_6px_10px_rgba(6,24,58,0.22)]'
                      }`}
                    />
                  </div>
                  <span
                    className={`relative z-10 shrink-0 font-display text-[10px] font-extrabold leading-tight sm:text-[11px] ${
                      isActive ? 'text-[#FFE07D]' : 'text-[#06183A]'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT (7 cols): Dramatic Diagonal Color Slash + Dark Floor Wedge + Breakout Cutout Truck */}
        <div className="relative mt-10 flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:col-span-7 lg:mt-0 lg:min-h-[500px]">
          {/* Diagonal Brand Color Slash (slides in with scroll + shifts per category) */}
          <motion.div
            key={active.id}
            style={{
              clipPath: 'polygon(18% 0%, 100% 0%, 100% 100%, 4% 100%)',
              x: slashSlideX,
            }}
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${active.slashGradient}`}
          />

          {/* Subtle Diagonal Gold Highlight Stripe */}
          <motion.div
            aria-hidden="true"
            style={{
              clipPath: 'polygon(17.2% 0%, 18.6% 0%, 4.6% 100%, 3.2% 100%)',
              x: slashSlideX,
            }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFE07D] via-[#F5B82E] to-transparent opacity-85"
          />

          {/* Dark Navy Angled Floor Wedge (counter-parallax on scroll) */}
          <motion.div
            aria-hidden="true"
            style={{
              clipPath: 'polygon(0% 72%, 100% 80%, 100% 100%, 12% 100%)',
              x: wedgeSlideX,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[#040E22]"
          />

          {/* Cutout Tow Truck driving in smoothly on scroll across the white/color seam */}
          <motion.div
            style={{ x: truckGlideX, y: truckGlideY, willChange: 'transform' }}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, ease: EASE_LUXURY }}
            className="relative z-10 flex min-h-[270px] w-full items-center justify-center px-4 py-8 sm:min-h-[340px] lg:-ml-16 lg:min-h-[420px] lg:w-[106%] lg:max-w-[820px] lg:px-0 lg:py-0"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`truck-${active.id}`}
                initial={{ opacity: 0, x: 32, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -24, scale: 0.97 }}
                transition={{ duration: 0.34, ease: EASE_LUXURY }}
                src={active.image}
                alt={`Grúa SERVIGRUAS lista para ${active.label}`}
                width={active.width}
                height={active.height}
                loading="eager"
                className="max-h-[360px] w-auto max-w-full select-none object-contain drop-shadow-[0_28px_36px_rgba(2,8,23,0.68)] lg:max-h-[410px]"
              />
            </AnimatePresence>
          </motion.div>

          {/* Sleek floating bottom info bar tucked on the dark wedge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bar-${active.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              className="absolute bottom-4 right-5 z-20 flex items-center gap-4 rounded-full border border-white/15 bg-[#040E22]/85 py-2 pl-4 pr-2 text-white shadow-xl backdrop-blur-md sm:bottom-6 sm:right-8"
            >
              <div className="hidden leading-tight sm:block">
                <p className="font-display text-[13px] font-bold text-white">{active.label}</p>
                <p className="text-[11px] text-[#FFE07D]">{active.priceRef}</p>
              </div>
              <a
                href={buildWhatsAppUrl(active.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE07D] px-4 py-1.5 text-[12px] font-extrabold text-[#06132B] transition-transform hover:scale-105"
              >
                Cotizar
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
