import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Clock, Route, ShieldCheck, Truck, Wrench, type LucideIcon } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from './MotionPrimitives';
import type { ServiceId } from '../config/business';

import imgPlataforma from '../assets/images/hero_tow_truck_1797657808264.webp';
import imgAuxilio from '../assets/images/service_roadside_1797657808891.webp';
import imgRescate from '../assets/images/service_rescue_1797657809264.webp';
import imgRutas from '../assets/images/service_provincial_1797657810994.webp';
import imgRapido from '../assets/images/service_flatbed_1797657809132.webp';

interface PillarItem {
  id: string;
  label: string;
  caption: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  headerGradient: string;
  accentColor: string;
  serviceId?: ServiceId;
  whatsappMsg: string;
}

const PILLARS: PillarItem[] = [
  {
    id: 'remolque',
    label: 'Grúa Plataforma',
    caption: 'Sin arrastre',
    icon: Truck,
    image: imgPlataforma,
    alt: 'Grúa de plataforma hidráulica SERVIGRUAS trasladando un vehículo',
    headerGradient: 'from-[#0D4EDB] to-[#07266E]',
    accentColor: '#FFE07D',
    serviceId: 'plataforma',
    whatsappMsg: 'Hola SERVIGRUAS, necesito servicio de grúa de plataforma.',
  },
  {
    id: 'auxilio',
    label: 'Auxilio Vial',
    caption: 'En el sitio',
    icon: Wrench,
    image: imgAuxilio,
    alt: 'Asistencia mecánica y paso de corriente en carretera',
    headerGradient: 'from-[#092C7A] to-[#051538]',
    accentColor: '#F5B82E',
    serviceId: 'auxilio',
    whatsappMsg: 'Hola SERVIGRUAS, necesito auxilio vial rápido en sitio.',
  },
  {
    id: 'rescate',
    label: 'Rescate Seguro',
    caption: '4 puntos',
    icon: ShieldCheck,
    image: imgRescate,
    alt: 'Operación de rescate vehicular con anclaje certificado',
    headerGradient: 'from-[#E59E0D] to-[#B46E00]',
    accentColor: '#FFFFFF',
    serviceId: 'rescate',
    whatsappMsg: 'Hola SERVIGRUAS, requiero rescate por siniestro o atascamiento.',
  },
  {
    id: 'rutas',
    label: 'Rutas Nacionales',
    caption: 'Todo el país',
    icon: Route,
    image: imgRutas,
    alt: 'Traslado vehicular interprovincial desde Guayaquil',
    headerGradient: 'from-[#0D4EDB] to-[#082B80]',
    accentColor: '#FFE07D',
    serviceId: 'provincial',
    whatsappMsg: 'Hola SERVIGRUAS, deseo cotizar un traslado interprovincial.',
  },
  {
    id: 'rapido',
    label: 'Llegada Rápida',
    caption: '24/7 activo',
    icon: Clock,
    image: imgRapido,
    alt: 'Unidad de plataforma lista para despacho inmediato',
    headerGradient: 'from-[#071F56] to-[#030D24]',
    accentColor: '#F5B82E',
    whatsappMsg: 'Hola SERVIGRUAS, necesito una grúa de emergencia lo antes posible.',
  },
];

interface BladeCardProps {
  pillar: PillarItem;
  index: number;
  hoveredIndex: number | null;
  onHover: (idx: number | null) => void;
  onAction: (pillar: PillarItem) => void;
}

function SlantedBladeCard({ pillar, index, hoveredIndex, onHover, onAction }: BladeCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const Icon = pillar.icon;

  // Real-time GPU 3D tilt + radial spotlight following cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const radialSpot = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, rgba(255,224,125,0.28), transparent 68%)`;
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 260,
    damping: 22,
  });

  const isHovered = hoveredIndex === index;
  const isDimmed = hoveredIndex !== null && hoveredIndex !== index;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    onHover(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -14 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay: index * 0.08, ease: EASE_LUXURY }}
      style={{ perspective: 1100 }}
      className={`relative transition-[z-index] duration-200 ${isHovered ? 'z-30' : 'z-10'}`}
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onAction(pillar)}
        onMouseEnter={() => onHover(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isHovered ? 1.055 : isDimmed ? 0.965 : 1,
          y: isHovered ? -10 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="group relative flex w-full cursor-pointer flex-col items-center pt-9 text-center outline-none focus-visible:ring-2 focus-visible:ring-[#0D4EDB]"
      >
        {/* Floating 3D Circular Icon Medallion (breaks above the slanted blade!) */}
        <div
          style={{ transform: 'translateZ(42px)' }}
          className="absolute left-1/2 top-0 z-30 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-[0_14px_30px_-8px_rgba(6,24,58,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-[70px] sm:w-[70px]"
        >
          <span
            className={`absolute inset-1 rounded-full bg-gradient-to-br ${pillar.headerGradient} opacity-10 transition-opacity duration-300 group-hover:opacity-100`}
          />
          <Icon
            className="relative z-10 h-7 w-7 text-[#0D4EDB] transition-colors duration-300 group-hover:text-white"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </div>

        {/* Slanted Parallelogram Masked Blade */}
        <div
          style={{
            clipPath: 'polygon(11% 0%, 100% 0%, 89% 100%, 0% 100%)',
          }}
          className="relative w-full overflow-hidden bg-[#06183A] shadow-[0_28px_55px_-20px_rgba(4,14,34,0.62)] transition-shadow duration-300 group-hover:shadow-[0_38px_75px_-18px_rgba(13,78,219,0.52)]"
        >
          {/* Slanted Colored Header Band */}
          <div
            className={`relative z-20 flex min-h-[112px] flex-col items-center justify-end bg-gradient-to-br ${pillar.headerGradient} px-6 pb-4 pt-10`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#FFE07D] to-transparent opacity-80" />
            <span className="font-display text-[17px] font-extrabold uppercase leading-tight tracking-[0.02em] text-white sm:text-[18.5px]">
              {pillar.label}
            </span>
            <span
              style={{ color: pillar.accentColor }}
              className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              {pillar.caption}
            </span>
          </div>

          {/* Crisp Tall Action Photo Inside the Same Diagonal Mask */}
          <div className="relative h-[240px] w-full overflow-hidden sm:h-[265px] lg:h-[290px]">
            <img
              src={pillar.image}
              alt={pillar.alt}
              width={480}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.13]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030B1D]/70 via-transparent to-[#041029]/25 transition-opacity duration-300 group-hover:opacity-60"
            />
            {/* Dynamic cursor-tracking radial spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: radialSpot }}
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {/* Dynamic specular light sheen sweeping across the blade on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-6 -left-full w-2/3 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[145%] group-hover:opacity-100"
            />
          </div>

          {/* Gold edge glow when dimmed state toggles off */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#F5B82E] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>

        {/* Soft ambient shadow under the tilted blade */}
        <div
          aria-hidden="true"
          className={`mt-3 h-2.5 w-[72%] rounded-[100%] bg-[#06183A]/20 blur-md transition-all duration-300 ${
            isHovered ? 'scale-x-110 bg-[#0D4EDB]/35' : ''
          }`}
        />
      </motion.button>
    </motion.div>
  );
}

interface SlantedPillarsShowcaseProps {
  onSelectService?: (serviceId: ServiceId) => void;
}

export function SlantedPillarsShowcase({ onSelectService }: SlantedPillarsShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleAction = (pillar: PillarItem) => {
    if (pillar.serviceId && onSelectService) {
      onSelectService(pillar.serviceId);
      return;
    }
    window.open(buildWhatsAppUrl(pillar.whatsappMsg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      aria-label="Por qué elegir SERVIGRUAS"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F7FC] to-[#EAF0FA] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural diagonal accent lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,transparent_0%,transparent_44%,rgba(13,78,219,0.035)_44%,rgba(13,78,219,0.035)_56%,transparent_56%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0D4EDB]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[#F5B82E]/14 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Bold centered headline matching reference rhythm */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: EASE_LUXURY }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#06183A]">
            Maneja con confianza,
            <span className="mt-1 block bg-gradient-to-r from-[#0D4EDB] via-[#0B3AA8] to-[#D8940D] bg-clip-text italic text-transparent">
              nosotros nos encargamos.
            </span>
          </h2>
        </motion.div>

        {/* 5 Slanted 3D Blades overlapping slightly on desktop for razor-sharp diagonal rhythm */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-0 lg:[&>*:not(:first-child)]:-ml-4">
          {PILLARS.map((pillar, index) => (
            <SlantedBladeCard
              key={pillar.id}
              pillar={pillar}
              index={index}
              hoveredIndex={hoveredIndex}
              onHover={setHoveredIndex}
              onAction={handleAction}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
