import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import heroHighwayBg from '../assets/images/hero_highway_bg.webp';
import { EASE_LUXURY } from './MotionPrimitives';

interface HeroSectionProps {
  onNavigateTarifas?: () => void;
}

// Static module-level parallax strips (zero allocation on re-renders)
const GUARDRAIL_POSTS = Array.from({ length: 12 }, (_, i) => i);
const LANE_DASHES = Array.from({ length: 6 }, (_, i) => i);

const MOUNTAIN_TILE = (
  <svg
    viewBox="0 0 1200 180"
    preserveAspectRatio="none"
    className="h-full w-1/2 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M0,180 L0,118 C85,78 165,62 245,92 C335,126 420,44 530,52 C630,60 700,112 795,88 C885,66 965,30 1060,64 C1120,84 1165,102 1200,118 L1200,180 Z"
      fill="#1E3548"
      fillOpacity="0.82"
    />
    <path
      d="M0,180 L0,136 C90,112 180,104 280,124 C385,146 475,86 585,96 C695,106 775,140 875,120 C975,100 1085,106 1200,136 L1200,180 Z"
      fill="#14293B"
    />
  </svg>
);

const MIDHILL_TILE = (
  <svg
    viewBox="0 0 1200 150"
    preserveAspectRatio="none"
    className="h-full w-1/2 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M0,150 L0,96 C110,64 210,110 340,78 C460,48 560,92 690,68 C820,44 930,96 1070,74 C1130,64 1170,80 1200,96 L1200,150 Z"
      fill="#102533"
      fillOpacity="0.9"
    />
  </svg>
);

const TREE_TILE = (
  <svg
    viewBox="0 0 1440 260"
    preserveAspectRatio="xMidYMax slice"
    className="h-full w-1/2 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M0,260 L0,214 Q90,192 180,212 T360,210 T540,214 T720,206 T900,214 T1080,208 T1260,214 T1440,214 L1440,260 Z"
      fill="#0D1F2D"
    />
    <g fill="#0A1724">
      <rect x="190" y="34" width="6" height="226" />
      <path d="M190,38 Q220,20 250,36 L246,44 Q220,30 194,46 Z" />
      <ellipse cx="248" cy="44" rx="14" ry="5" fill="#FFE07D" opacity="0.92" />
    </g>
    <ellipse cx="248" cy="48" rx="34" ry="18" fill="#FFE07D" opacity="0.16" />
    <g fill="#0A1B26">
      <path d="M405,260 Q416,175 434,112 L446,114 Q429,178 422,260 Z" />
      <path d="M440,114 Q405,82 365,98 Q402,96 438,120 Z" />
      <path d="M440,114 Q422,64 388,62 Q420,82 439,118 Z" />
      <path d="M440,114 Q478,72 522,86 Q482,92 444,120 Z" />
      <path d="M440,114 Q468,62 505,54 Q466,80 442,118 Z" />
      <path d="M440,114 Q482,102 520,130 Q478,118 442,122 Z" />
      <path d="M440,114 Q395,112 362,140 Q398,124 438,122 Z" />
    </g>
    <g fill="#0D232A">
      <rect x="646" y="168" width="14" height="92" />
      <circle cx="653" cy="144" r="46" />
      <circle cx="614" cy="166" r="34" />
      <circle cx="690" cy="164" r="36" />
      <circle cx="634" cy="120" r="30" />
      <circle cx="678" cy="124" r="32" />
    </g>
    <g fill="#0A1724">
      <rect x="910" y="34" width="6" height="226" />
      <path d="M910,38 Q940,20 970,36 L966,44 Q940,30 914,46 Z" />
      <ellipse cx="968" cy="44" rx="14" ry="5" fill="#FFE07D" opacity="0.92" />
    </g>
    <ellipse cx="968" cy="48" rx="34" ry="18" fill="#FFE07D" opacity="0.16" />
    <g fill="#0A1B26">
      <path d="M1115,260 Q1102,182 1086,120 L1098,118 Q1115,180 1130,260 Z" />
      <path d="M1092,118 Q1058,86 1018,104 Q1054,102 1090,124 Z" />
      <path d="M1092,118 Q1074,70 1040,68 Q1072,88 1091,122 Z" />
      <path d="M1092,118 Q1132,76 1174,90 Q1134,98 1096,124 Z" />
      <path d="M1092,118 Q1122,68 1158,60 Q1120,86 1094,122 Z" />
      <path d="M1092,118 Q1134,108 1170,136 Q1130,124 1094,126 Z" />
    </g>
    <g fill="#0F262C">
      <rect x="1312" y="176" width="12" height="84" />
      <circle cx="1318" cy="152" r="40" />
      <circle cx="1285" cy="172" r="30" />
      <circle cx="1352" cy="170" r="30" />
      <circle cx="1318" cy="120" r="28" />
    </g>
  </svg>
);

const GUARDRAIL_TILE = (
  <div className="flex h-full w-1/2 shrink-0 items-end justify-around">
    {GUARDRAIL_POSTS.map((i) => (
      <div key={i} className="relative h-full w-2.5 bg-[#1B2B3A]">
        <div className="absolute inset-x-0 top-1.5 h-2.5 bg-[#F5B82E]" />
      </div>
    ))}
  </div>
);

const LANE_TILE = (
  <div className="flex h-full w-1/2 shrink-0 items-center justify-around">
    {LANE_DASHES.map((i) => (
      <div key={i} className="h-2.5 w-24 rounded-full bg-[#FFD966] sm:w-32" />
    ))}
  </div>
);

const SPEED_STREAK_TILE = (
  <div className="flex h-full w-1/2 shrink-0 items-center justify-around">
    <span className="h-[2px] w-28 rounded-full bg-white/18" />
    <span className="mt-10 h-[1.5px] w-44 rounded-full bg-[#FFE07D]/18" />
    <span className="-mt-6 h-[2px] w-20 rounded-full bg-white/15" />
    <span className="mt-4 h-[1.5px] w-36 rounded-full bg-white/12" />
  </div>
);

const WHEEL_SPOKES_SVG = (
  <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
    <defs>
      <radialGradient id="rimGloss" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.65" />
        <stop offset="24%" stopColor="#475569" stopOpacity="0.7" />
        <stop offset="48%" stopColor="#0F172A" stopOpacity="0.45" />
        <stop offset="72%" stopColor="#CBD5E1" stopOpacity="0.4" />
        <stop offset="92%" stopColor="#020617" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#020617" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="47" fill="url(#rimGloss)" />
    <circle
      cx="50"
      cy="50"
      r="43"
      fill="none"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="3.5"
      strokeDasharray="16 14"
    />
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 45} 50 50)`}>
        <ellipse cx="50" cy="24" rx="4.5" ry="9" fill="rgba(241,245,249,0.5)" />
        <circle cx="50" cy="36" r="2.2" fill="rgba(255,255,255,0.8)" />
      </g>
    ))}
    <circle cx="50" cy="50" r="14" fill="rgba(226,232,240,0.45)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
    <path d="M50 38 L53 47 L62 50 L53 53 L50 62 L47 53 L38 50 L47 47 Z" fill="rgba(255,255,255,0.55)" />
  </svg>
);

/**
 * Cinema-Poster Driving Hero:
 * - Full-width gently arched SVG headline across the open golden sky (below header, above truck)
 * - Zero buttons / zero clutter — pure iconic brand statement
 * - Centered 3D-tracked tow truck with spinning perspective rims rolling on a multi-layer parallax highway
 * - Auto-paused offscreen via IntersectionObserver (0% idle GPU)
 */
export function HeroSection(_props: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const springCfg = { stiffness: 140, damping: 18, mass: 0.7 };
  const truckX = useSpring(rawX, springCfg);
  const truckY = useSpring(rawY, springCfg);
  const truckRotateY = useSpring(rawRotateY, springCfg);
  const truckRotateX = useSpring(rawRotateX, springCfg);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 24);
    rawY.set(ny * 10);
    rawRotateY.set(nx * 9);
    rawRotateX.set(-ny * 5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotateY.set(0);
    rawRotateX.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-no-reveal
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative isolate flex min-h-[500px] flex-col justify-end overflow-hidden bg-[#1D2D3E] text-white sm:min-h-[600px] lg:min-h-[700px] xl:min-h-[760px] ${
        inView ? '' : 'hero-paused'
      }`}
    >
      {/* 1. SHARP SCENIC LANDSCAPE SKY (146 KB WebP) */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden [contain:strict]">
        <img
          src={heroHighwayBg}
          alt="Paisaje costero al atardecer dorado"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[center_28%] contrast-[1.06] saturate-[1.12]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#041029]/72 via-[#041029]/28 to-transparent"
        />
      </div>

      {/* 2. DISTANT MOUNTAINS (20s seamless GPU loop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[132px] -z-10 h-28 overflow-hidden [contain:layout_paint_style] sm:bottom-[188px] sm:h-40 lg:bottom-[220px] lg:h-48"
      >
        <div className="hero-loop-mountains flex h-full w-[200%]">
          {MOUNTAIN_TILE}
          {MOUNTAIN_TILE}
        </div>
      </div>

      {/* 2B. MID-DISTANCE COASTAL HILLS (13.5s seamless GPU loop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[130px] -z-10 h-20 overflow-hidden [contain:layout_paint_style] sm:bottom-[186px] sm:h-30 lg:bottom-[218px] lg:h-36"
      >
        <div className="hero-loop-midhills flex h-full w-[200%]">
          {MIDHILL_TILE}
          {MIDHILL_TILE}
        </div>
      </div>

      {/* 3. PASSING TREES, PALMS & LAMPPOSTS (6.2s seamless GPU loop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[128px] -z-10 h-32 overflow-hidden [contain:layout_paint_style] sm:bottom-[184px] sm:h-48 lg:bottom-[216px] lg:h-60"
      >
        <div className="hero-loop-trees flex h-full w-[200%]">
          {TREE_TILE}
          {TREE_TILE}
        </div>
      </div>

      {/* 4. HORIZONTAL ASPHALT HIGHWAY */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[134px] [contain:layout_paint_style] sm:h-[192px] lg:h-[224px]"
      >
        <div className="relative h-7 w-full overflow-hidden border-b-2 border-[#0D1A26] bg-gradient-to-b from-[#3A4D5E] to-[#1E2E3D]">
          <div className="hero-loop-guardrail flex h-full w-[200%]">
            {GUARDRAIL_TILE}
            {GUARDRAIL_TILE}
          </div>
          <div className="absolute inset-x-0 top-1.5 h-2 bg-gradient-to-b from-[#CBD5E1]/75 via-[#94A3B8]/65 to-[#475569]/75" />
        </div>

        <div className="relative h-[calc(100%-28px)] w-full overflow-hidden bg-[linear-gradient(180deg,#2B333C_0%,#1F252C_42%,#151A20_100%)]">
          <div className="absolute inset-0 opacity-15 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_2px,transparent_2px,transparent_18px)]" />
          <div className="absolute inset-x-0 top-3 h-1 bg-white/65" />
          <div className="absolute inset-x-0 top-[44%] h-3 overflow-hidden">
            <div className="hero-loop-lanes flex h-full w-[200%]">
              {LANE_TILE}
              {LANE_TILE}
            </div>
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="hero-loop-speed flex h-full w-[200%]">
              {SPEED_STREAK_TILE}
              {SPEED_STREAK_TILE}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-12 h-1.5 bg-white/45 sm:bottom-14" />
        </div>
      </div>

      {/* 5. ARCHED FULL-WIDTH MOTORSPORT SKY HEADLINE (zero white outline, Barlow Condensed 900 Italic) */}
      <motion.div
        initial={{ opacity: 0, y: -22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: EASE_LUXURY }}
        className="relative z-10 mx-auto mt-auto w-full max-w-[1520px] px-1 pt-[74px] sm:px-4 sm:pt-[86px] lg:mt-0 lg:pt-[80px]"
      >
        <h1 className="sr-only">Auxilio vial de respuesta inmediata</h1>
        <svg
          viewBox="0 0 1440 212"
          className="h-auto w-full overflow-visible select-none"
          aria-hidden="true"
        >
          <defs>
            {/* Panoramic motorsport arch sweeping cleanly above the tow truck */}
            <path
              id="heroSkyArch"
              d="M 48,186 Q 720,26 1392,186"
              fill="none"
            />
            <path
              id="heroSkyArchAccent"
              d="M 190,192 Q 720,60 1250,192"
              fill="none"
            />
            {/* Vivid SERVIGRUAS official brand palette: Electric Blue · Crisp White · Bright Yellow-Gold */}
            <linearGradient id="heroWordBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#07329E" />
              <stop offset="50%" stopColor="#0D5BFF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="heroWordGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#FFE97A" />
              <stop offset="68%" stopColor="#FFC812" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="heroArchLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D5BFF" stopOpacity="0" />
              <stop offset="22%" stopColor="#0D5BFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="78%" stopColor="#FFC812" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Clean angled deep-navy poster extrusion shadow (makes white & yellow POP with zero ugly border!) */}
          <text
            textAnchor="middle"
            style={{
              fontFamily: "'Barlow Condensed', 'Outfit', sans-serif",
              fontStyle: 'italic',
              fontWeight: 900,
              fontSize: '78px',
              letterSpacing: '0.03em',
              fill: '#041230',
              opacity: 0.78,
              transform: 'translate(3px, 5px)',
            }}
          >
            <textPath href="#heroSkyArch" startOffset="50%">
              AUXILIO VIAL DE RESPUESTA INMEDIATA
            </textPath>
          </text>

          {/* Secondary tighter navy drop layer for crisp 3D depth on bright sky */}
          <text
            textAnchor="middle"
            style={{
              fontFamily: "'Barlow Condensed', 'Outfit', sans-serif",
              fontStyle: 'italic',
              fontWeight: 900,
              fontSize: '78px',
              letterSpacing: '0.03em',
              fill: '#061D4D',
              opacity: 0.9,
              transform: 'translate(1.5px, 2.5px)',
            }}
          >
            <textPath href="#heroSkyArch" startOffset="50%">
              AUXILIO VIAL DE RESPUESTA INMEDIATA
            </textPath>
          </text>

          {/* Vivid main SERVIGRUAS headline — Electric Blue + Pure White + Glowing Yellow-Gold */}
          <text
            textAnchor="middle"
            style={{
              fontFamily: "'Barlow Condensed', 'Outfit', sans-serif",
              fontStyle: 'italic',
              fontWeight: 900,
              fontSize: '78px',
              letterSpacing: '0.03em',
            }}
          >
            <textPath href="#heroSkyArch" startOffset="50%">
              <tspan fill="url(#heroWordBlue)">AUXILIO VIAL </tspan>
              <tspan fill="#FFFFFF">DE </tspan>
              <tspan fill="url(#heroWordGold)">RESPUESTA INMEDIATA</tspan>
            </textPath>
          </text>

          {/* Sleek tapered SERVIGRUAS racing pinstripe: Blue → White → Yellow */}
          <path
            d="M 190,192 Q 720,60 1250,192"
            fill="none"
            stroke="url(#heroArchLine)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* 6. CENTERED FOREGROUND 3D CUTOUT TOW TRUCK ROLLING ON HIGHWAY */}
      <div
        data-sr-skip
        className="relative z-10 mx-auto -mt-2 flex w-full max-w-[960px] items-end justify-center px-2 pb-[58px] sm:-mt-12 sm:px-4 sm:pb-[88px] lg:-mt-24 lg:pb-[82px]"
      >
        <motion.div
          style={{
            x: truckX,
            y: truckY,
            rotateY: truckRotateY,
            rotateX: truckRotateX,
            transformPerspective: 1100,
          }}
          className="relative w-full max-w-[660px] will-change-transform sm:max-w-[760px] lg:max-w-[880px] xl:max-w-[940px]"
        >
          {/* Zero-blur radial-gradient contact shadow grounded under tires */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-[4%] right-[3%] h-12 bg-[radial-gradient(ellipse_at_center,rgba(2,6,12,0.88)_0%,rgba(2,6,12,0.42)_48%,transparent_76%)] sm:h-14"
          />
          <div className="hero-truck-cruise relative">
            <div
              aria-hidden="true"
              className="hero-beacon-pulse pointer-events-none absolute left-[30%] top-[-8%] h-32 w-56 bg-[radial-gradient(ellipse_at_center,rgba(255,224,125,0.62)_0%,rgba(245,184,46,0.22)_42%,transparent_72%)]"
            />
            <img
              src="/categories/bajos.webp"
              alt="Grúa de plataforma amarilla SERVIGRUAS trasladando un auto deportivo rojo en carretera"
              width={1182}
              height={549}
              loading="eager"
              decoding="sync"
              className="relative z-10 h-auto w-full select-none object-contain"
            />
            {/* Front spinning wheel rim overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[36.5%] top-[81.2%] z-20 aspect-square h-[22.8%] overflow-hidden rounded-full [transform:translate(-50%,-50%)_scaleX(0.7)]"
            >
              <div className="hero-wheel-spin h-full w-full opacity-75">
                {WHEEL_SPOKES_SVG}
              </div>
            </div>
            {/* Rear outer spinning wheel rim overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[83.4%] top-[71.8%] z-20 aspect-square h-[16.6%] overflow-hidden rounded-full [transform:translate(-50%,-50%)_scaleX(0.7)]"
            >
              <div className="hero-wheel-spin h-full w-full opacity-75">
                {WHEEL_SPOKES_SVG}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom razor transition curve into Marquee */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-20 h-9 w-full sm:h-12 lg:h-14"
      >
        <path d="M0,44 C360,78 1080,4 1440,40 L1440,72 L0,72 Z" fill="#F5B82E" />
        <path d="M0,52 C380,82 1060,16 1440,50 L1440,72 L0,72 Z" fill="#06183A" />
      </svg>
    </section>
  );
}
