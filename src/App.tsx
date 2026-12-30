import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Home,
  ListOrdered,
  LocateFixed,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Route,
  ShieldAlert,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import imgHeroHome from './assets/images/fullbleed/hero_home_fullbleed.webp';
import imgHeroServices from './assets/images/fullbleed/hero_services_fullbleed.webp';
import imgHeroProcess from './assets/images/fullbleed/hero_process_fullbleed.webp';
import imgHeroQuote from './assets/images/fullbleed/hero_quote_fullbleed.webp';
import imgHeroContact from './assets/images/fullbleed/hero_contact_fullbleed.webp';
import imgPlataforma from './assets/images/inicio/home_pillar_plataforma.webp';
import imgAuxilio from './assets/images/inicio/home_pillar_auxilio.webp';
import imgRescate from './assets/images/inicio/home_pillar_rescate.webp';
import imgRutas from './assets/images/inicio/home_pillar_rutas.webp';
import imgRapido from './assets/images/inicio/home_pillar_247.webp';
import imgHomeCobertura from './assets/images/inicio/home_cobertura_ecuador.webp';
import imgCovUrbano from './assets/images/cobertura/cov_guayaquil_urbano.webp';
import imgCovMetro from './assets/images/cobertura/cov_metropolitano_puente.webp';
import imgCovRutas from './assets/images/cobertura/cov_rutas_ecuador.webp';
import imgCovGps from './assets/images/cobertura/cov_gps_despacho.webp';
import imgQuoteBentoPlataforma from './assets/images/cotizar/quote_bento_plataforma.webp';
import imgQuoteBentoAuxilio from './assets/images/cotizar/quote_bento_auxilio.webp';
import imgQuoteBentoRescate from './assets/images/cotizar/quote_bento_rescate.webp';
import imgQuoteBentoRutas from './assets/images/cotizar/quote_bento_rutas.webp';
import imgQuotePatines from './assets/images/cotizar/quote_patines_maniobra.webp';
import imgQuoteFactura from './assets/images/cotizar/quote_respaldo_factura.webp';
import imgQuoteEspera from './assets/images/cotizar/quote_seguridad_espera.webp';
import imgContactDespacho from './assets/images/contacto/contact_despacho_247.webp';
import imgContactFlota from './assets/images/contacto/contact_flota_3_gruas.webp';
import imgContactRedes from './assets/images/contacto/contact_redes_accion.webp';
import {
  ACCEPTED_CARGO_LIST,
  BUSINESS,
  COVERAGE_ZONES,
  FAQ_ITEMS,
  FLEET_SPECS,
  SAFETY_STANDARDS,
  SERVICE_FILTERS,
  SERVICES,
  VEHICLE_TYPES,
  WAIT_SAFETY_TIPS,
  type ServiceCategory,
  type ServiceId,
  type VehicleId,
  type ZoneId,
} from './config/business';
import {
  buildEmergencyWhatsAppMessage,
  buildWhatsAppUrl,
  filterServices,
  formatGpsMapsUrl,
  type GpsCoords,
} from './utils/dispatch';
import { PAGE_ROUTES, parsePageFromHash, type PageId } from './utils/router';
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './components/SocialIcons';

const BASE = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE}${p.replace(/^\//, '')}`;

const NAV_ICONS: Record<PageId, typeof Home> = {
  inicio: Home,
  servicios: Wrench,
  cobertura: MapPin,
  cotizar: Calculator,
  contacto: Phone,
};

const MACRO_ZONES = [
  {
    id: 'urbano',
    title: 'Guayaquil Urbano',
    eta: '20–30 min aprox.',
    badge: 'Prioridad Local · 24/7',
    description:
      'Salida directa desde Alborada 3ra Etapa hacia Norte, Centro, Sur y Vía a la Costa con seguimiento GPS en vivo.',
    areas: 'Alborada, Sauces, Urdesa, Kennedy, Vía a Daule, Pascuales, Malecón, 9 de Octubre, Centenario y Guasmo.',
    image: imgCovUrbano,
    imageAlt: 'Grúa de plataforma amarilla atendiendo sector urbano de Guayaquil',
    msg: 'Hola SERVIGRUAS, necesito una grúa en Guayaquil urbano.',
  },
  {
    id: 'metro',
    title: 'Gran Guayaquil y Cantones',
    eta: 'Coordinación inmediata',
    badge: 'Cobertura Metropolitana',
    description:
      'Atención continua en zonas residenciales, parques industriales y vías de acceso intercantonales.',
    areas: 'Samborondón, Daule (La Aurora, Villa Club, La Joya), Durán, Balzar, Yaguachi, Nobol, Playas, Milagro y Ventanas.',
    image: imgCovMetro,
    imageAlt: 'Grúa de plataforma cruzando puente entre Guayaquil, Samborondón y Durán',
    msg: 'Hola SERVIGRUAS, necesito grúa en Gran Guayaquil / cantones cercanos.',
  },
  {
    id: 'nacional',
    title: 'Rutas Provinciales',
    eta: 'Salida programada',
    badge: 'Todo Ecuador · Con Anticipo',
    description:
      'Traslados puerta a puerta para vehículos, camionetas, maquinaria y cargas industriales con respaldo fotográfico.',
    areas: 'Salinas, Santa Elena, Machala, Manta, Cuenca, Portoviejo y rutas interprovinciales.',
    image: imgCovRutas,
    imageAlt: 'Grúa de plataforma trasladando camioneta por carretera ecuatoriana',
    msg: 'Hola SERVIGRUAS, deseo cotizar un traslado provincial fuera de Guayaquil.',
  },
] as const;

const QUOTE_SERVICE_IMAGES: Record<ServiceId, string> = {
  plataforma: imgQuoteBentoPlataforma,
  auxilio: imgQuoteBentoAuxilio,
  rescate: imgQuoteBentoRescate,
  provincial: imgQuoteBentoRutas,
};

const QUOTE_SERVICE_SPECS: Record<ServiceId, string> = {
  plataforma: 'Hasta 8 ton · 6 m',
  auxilio: '12V / 24V y llanta',
  rescate: 'Winche y subsuelo',
  provincial: 'Ecuador y cantones',
};

const VEHICLE_PREVIEWS: Record<VehicleId, { thumb: string; hero: string; label: string }> = {
  moto: {
    thumb: 'categories/thumb-motos.webp',
    hero: 'categories/motos.webp',
    label: 'Motocicleta',
  },
  auto: {
    thumb: 'categories/thumb-autos.webp',
    hero: 'grua-breakout.webp',
    label: 'Auto / Sedán',
  },
  suv: {
    thumb: 'categories/thumb-suv.webp',
    hero: 'categories/suv.webp',
    label: 'SUV / Camioneta',
  },
  pesado: {
    thumb: 'categories/thumb-camionetas.webp',
    hero: 'categories/camionetas.webp',
    label: 'Van / Pesado',
  },
  maquinaria: {
    thumb: 'categories/thumb-maquinaria.webp',
    hero: 'categories/maquinaria.webp',
    label: 'Maquinaria liviana',
  },
  carga: {
    thumb: 'categories/thumb-bajos.webp',
    hero: 'categories/bajos.webp',
    label: 'Otras cargas',
  },
};

const PILLARS = [
  {
    id: 'plataforma' as ServiceId,
    title: 'Plataforma',
    sub: 'Hasta 8 ton · 6 m',
    icon: Truck,
    image: imgPlataforma,
    gradient: 'from-[#0D4EDB] to-[#061C54]',
    msg: 'Hola SERVIGRUAS, necesito una grúa de plataforma.',
  },
  {
    id: 'auxilio' as ServiceId,
    title: 'Auxilio Vial',
    sub: '12V/24V y llanta',
    icon: Wrench,
    image: imgAuxilio,
    gradient: 'from-[#071B42] to-[#040E22]',
    msg: 'Hola SERVIGRUAS, necesito auxilio vial inmediato.',
  },
  {
    id: 'rescate' as ServiceId,
    title: 'Rescate',
    sub: 'Winche y subsuelo',
    icon: ShieldCheck,
    image: imgRescate,
    gradient: 'from-[#E59E0D] to-[#9E6100]',
    msg: 'Hola SERVIGRUAS, necesito servicio de rescate vehicular.',
  },
  {
    id: 'provincial' as ServiceId,
    title: 'Rutas',
    sub: 'Ecuador y cantones',
    icon: Route,
    image: imgRutas,
    gradient: 'from-[#0A3A9E] to-[#041338]',
    msg: 'Hola SERVIGRUAS, deseo cotizar un traslado provincial.',
  },
  {
    id: 'plataforma' as ServiceId,
    title: '24/7',
    sub: 'Incluye feriados',
    icon: Clock,
    image: imgRapido,
    gradient: 'from-[#06183A] to-[#020A1E]',
    msg: 'Hola SERVIGRUAS, necesito asistencia vial 24/7.',
  },
] as const;

const CATEGORIES = [
  {
    id: 'autos',
    label: 'Autos y Sedanes',
    specLabel: 'Plataforma 6 m',
    thumb: 'categories/thumb-autos.webp',
    image: 'grua-breakout.webp',
    slash: 'from-[#0D4EDB] to-[#061C54]',
    msg: 'Hola SERVIGRUAS, necesito traslado en grúa para un auto / sedán.',
  },
  {
    id: 'motos',
    label: 'Motos',
    specLabel: 'Alto cilindraje',
    thumb: 'categories/thumb-motos.webp',
    image: 'categories/motos.webp',
    slash: 'from-[#E59E0D] to-[#9E6100]',
    msg: 'Hola SERVIGRUAS, necesito trasladar una motocicleta.',
  },
  {
    id: 'suv',
    label: 'SUV y 4×4',
    specLabel: 'Anclaje 4 puntos',
    thumb: 'categories/thumb-suv.webp',
    image: 'categories/suv.webp',
    slash: 'from-[#0A3A9E] to-[#041338]',
    msg: 'Hola SERVIGRUAS, necesito traslado en plataforma para una SUV / 4x4.',
  },
  {
    id: 'camionetas',
    label: 'Camionetas y Vans',
    specLabel: 'Hasta 8 toneladas',
    thumb: 'categories/thumb-camionetas.webp',
    image: 'categories/camionetas.webp',
    slash: 'from-[#0D4EDB] to-[#041744]',
    msg: 'Hola SERVIGRUAS, necesito una grúa para camioneta, van o pesado.',
  },
  {
    id: 'bajos',
    label: 'Deportivos y Clásicos',
    specLabel: 'Patines incluidos',
    thumb: 'categories/thumb-bajos.webp',
    image: 'categories/bajos.webp',
    slash: 'from-[#D8940D] to-[#784800]',
    msg: 'Hola SERVIGRUAS, necesito traslado especial para vehículo bajo, automático o sin dirección.',
  },
  {
    id: 'maquinaria',
    label: 'Maquinaria y Carga',
    specLabel: 'Industrial y pesca',
    thumb: 'categories/thumb-maquinaria.webp',
    image: 'categories/maquinaria.webp',
    slash: 'from-[#072466] to-[#020A1E]',
    msg: 'Hola SERVIGRUAS, deseo cotizar traslado de maquinaria, estructuras o carga industrial.',
  },
] as const;

const COMPACT_STEPS = [
  { title: 'Contacto inmediato', desc: 'Llámanos o escríbenos por WhatsApp.' },
  { title: 'Ubicación por GPS', desc: 'Envía tu pin y asignamos la unidad cercana.' },
  { title: 'Despacho y resguardo', desc: 'GPS en vivo y foto al cargar y entregar.' },
] as const;

const ROADMAP_STAGES = [
  {
    num: '01',
    icon: Phone,
    title: 'Contacto y diagnóstico rápido',
    description:
      'Llámanos o escríbenos por WhatsApp indicando el tipo de vehículo o carga, qué sucedió y si se encuentra en vía, parqueadero subterráneo o carretera.',
    tip: 'Tip: avísanos si tiene caja electrónica, sin dirección o llantas frenadas.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Pin GPS y cotización directa',
    description:
      'Con tu ubicación exacta asignamos una de nuestras unidades y te confirmamos el valor total y tiempo estimado (20–30 min en Guayaquil urbano, sujeto a tráfico) antes de salir.',
    tip: 'Cero cobros sorpresa al llegar.',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Carga segura y seguimiento en vivo',
    description:
      'Aseguramos tu unidad con eslingas certificadas de 4 puntos o patines especializados. Compartimos ubicación GPS en vivo y foto al cargar y al entregar.',
    tip: 'Efectivo, transferencia bancaria y factura electrónica.',
  },
] as const;

const CORPORATE_PILLARS = [
  {
    tag: 'Misión',
    body: BUSINESS.mission,
    meta: '5 años de experiencia · Respaldo real en cada traslado',
  },
  {
    tag: 'Visión',
    body: BUSINESS.vision,
    meta: 'Excelencia, seguridad y eficiencia operativa',
  },
  {
    tag: 'Valores',
    body: 'Operamos bajo tres pilares claros en cada rescate y traslado: Seguridad en la maniobra, Puntualidad en la atención y Compromiso total con tu vehículo o carga.',
    meta: BUSINESS.values.join(' · '),
  },
] as const;

function SplitHeroBanner({
  title,
  accent,
  description,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  textSide = 'left',
  desktopPos = 'lg:object-center',
  mobilePos = 'object-center',
  scrimOpacity = 0.56,
  isHome = false,
  actions,
  footerStrip,
  waveFill = '#F4F7FC',
}: {
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  textSide?: 'left' | 'right';
  desktopPos?: string;
  mobilePos?: string;
  scrimOpacity?: number;
  isHome?: boolean;
  actions?: ReactNode;
  footerStrip?: ReactNode;
  waveFill?: string;
}) {
  const isTextRight = textSide === 'right';
  const scrimMid = Number((scrimOpacity * 0.45).toFixed(2));

  return (
    <section
      className={`relative flex items-center overflow-hidden bg-[#041029] text-white ${
        isHome
          ? 'min-h-[560px] pb-16 pt-28 sm:min-h-[640px] lg:min-h-[700px] lg:pb-20'
          : 'min-h-[500px] pb-16 pt-28 sm:min-h-[560px] lg:min-h-[620px] lg:pb-20'
      }`}
    >
      {/* SINGLE CONTINUOUS FULL-BLEED PHOTOGRAPH (100% edge-to-edge, ZERO splits, ZERO seams) */}
      <img
        src={image}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover ${mobilePos} ${desktopPos}`}
      />

      {/* Ultra-subtle top tint ONLY for mimetized transparent header legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#040E22]/50 via-[#040E22]/18 to-transparent"
      />

      {/* Whisper-soft directional atmospheric scrim strictly on the TEXT side (0% dark filter over truck) */}
      <div
        aria-hidden="true"
        style={{
          background: isTextRight
            ? `linear-gradient(270deg, rgba(4,14,34,${scrimOpacity}) 0%, rgba(4,14,34,${scrimMid}) 30%, rgba(4,14,34,0) 50%)`
            : `linear-gradient(90deg, rgba(4,14,34,${scrimOpacity}) 0%, rgba(4,14,34,${scrimMid}) 30%, rgba(4,14,34,0) 50%)`,
        }}
        className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
      />

      {/* Mobile-only gentle readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(4,14,34,0.58)_0%,rgba(4,14,34,0.42)_48%,rgba(4,14,34,0.68)_100%)] lg:hidden"
      />

      {/* Clean floating typography sitting naturally over the open landscape half */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`max-w-lg ${
            isTextRight ? 'lg:ml-auto lg:text-right' : 'lg:mr-auto lg:text-left'
          }`}
        >
          <h1
            className={`hero-reveal font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-white [text-shadow:0_3px_22px_rgba(4,14,34,0.62)] ${
              isHome
                ? 'text-[clamp(2.35rem,4.7vw,4.15rem)]'
                : 'text-[clamp(2.15rem,4.2vw,3.65rem)]'
            }`}
          >
            {title}{' '}
            <span className="font-condensed block text-[1.12em] font-black italic uppercase tracking-[0.01em] text-[#FFD966]">
              {accent}
            </span>
          </h1>

          <p className="hero-reveal-delay-1 mt-4 max-w-md text-[15.5px] leading-relaxed text-white/95 [text-shadow:0_2px_14px_rgba(4,14,34,0.65)] sm:text-[17px] lg:inline-block">
            {description}
          </p>

          {actions && (
            <div
              className={`hero-reveal-delay-2 mt-7 flex flex-wrap items-center gap-3 ${
                isTextRight ? 'lg:justify-end' : 'lg:justify-start'
              }`}
            >
              {actions}
            </div>
          )}

          {footerStrip && (
            <div className="hero-reveal-delay-2 mt-9 [text-shadow:0_2px_12px_rgba(4,14,34,0.65)]">
              {footerStrip}
            </div>
          )}
        </div>
      </div>

      {/* Subtle sweeping amber accent wave connecting seamlessly to next section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 z-20 h-7 w-full sm:h-10"
      >
        <path d="M0,44 C360,76 1080,6 1440,42 L1440,72 L0,72 Z" fill="#F5B82E" />
        <path d="M0,52 C380,82 1060,18 1440,50 L1440,72 L0,72 Z" fill={waveFill} />
      </svg>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window === 'undefined'
      ? 'inicio'
      : parsePageFromHash(window.location.hash, window.location.pathname)
  );
  const [scrolled, setScrolled] = useState(false);

  // Local UI states
  const [activeCatId, setActiveCatId] = useState<string>(CATEGORIES[0].id);
  const [activeSpecIdx, setActiveSpecIdx] = useState<number>(0);
  const [activeMacroId, setActiveMacroId] = useState<string>(MACRO_ZONES[0].id);
  const [corpIdx, setCorpIdx] = useState<number>(0);
  const [serviceFilter, setServiceFilter] = useState<ServiceCategory>('todos');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  // Cotizar page state (Configurador interactivo — cero precios públicos)
  const [calcService, setCalcService] = useState<ServiceId>('plataforma');
  const [calcVehicle, setCalcVehicle] = useState<VehicleId>('auto');
  const [calcZone, setCalcZone] = useState<ZoneId>('gye-norte');
  const [calcOriginRef, setCalcOriginRef] = useState('');
  const [calcDestination, setCalcDestination] = useState('');
  const [calcPriority, setCalcPriority] = useState<'emergencia' | 'programado'>('emergencia');
  const [calcNeedsSkates, setCalcNeedsSkates] = useState(false);
  const [calcUnderground, setCalcUnderground] = useState(false);
  const [calcNeedsInvoice, setCalcNeedsInvoice] = useState(false);
  const [calcCoords, setCalcCoords] = useState<GpsCoords | null>(null);
  const [calcGpsStatus, setCalcGpsStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');

  // Direct contact form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [detail, setDetail] = useState('');

  const activeCat = CATEGORIES.find((c) => c.id === activeCatId) ?? CATEGORIES[0];
  const activeSpec = PILLARS[activeSpecIdx] ?? PILLARS[0];
  const activeMacro = MACRO_ZONES.find((m) => m.id === activeMacroId) ?? MACRO_ZONES[0];
  const activeCorp = CORPORATE_PILLARS[corpIdx] ?? CORPORATE_PILLARS[0];

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === calcService) ?? SERVICES[0],
    [calcService]
  );
  const selectedVehicle = useMemo(
    () => VEHICLE_TYPES.find((v) => v.id === calcVehicle) ?? VEHICLE_TYPES[1],
    [calcVehicle]
  );
  const selectedZone = useMemo(
    () => COVERAGE_ZONES.find((z) => z.id === calcZone) ?? COVERAGE_ZONES[0],
    [calcZone]
  );
  const selectedConditions = useMemo(() => {
    const items: string[] = [];
    if (calcNeedsSkates) items.push('Ruedas bloqueadas / caja electrónica (requiere patines)');
    if (calcUnderground) items.push('Parqueadero subterráneo');
    if (calcNeedsInvoice) items.push('Requiere factura electrónica');
    return items;
  }, [calcNeedsSkates, calcUnderground, calcNeedsInvoice]);

  const cotizarWaMessage = useMemo(() => {
    const parts: string[] = [
      `Prioridad: ${calcPriority === 'emergencia' ? 'Emergencia ahora' : 'Traslado programado'}`,
    ];
    if (calcOriginRef.trim()) parts.push(`Referencia recogida: ${calcOriginRef.trim()}`);
    if (calcDestination.trim()) parts.push(`Destino: ${calcDestination.trim()}`);
    if (selectedConditions.length > 0) parts.push(`Condiciones: ${selectedConditions.join(', ')}`);

    return buildEmergencyWhatsAppMessage({
      serviceId: calcService,
      vehicleId: calcVehicle,
      zoneId: calcZone,
      coords: calcCoords,
      note: parts.join(' | '),
    });
  }, [
    calcService,
    calcVehicle,
    calcZone,
    calcCoords,
    calcPriority,
    calcOriginRef,
    calcDestination,
    selectedConditions,
  ]);

  const cotizarWaUrl = useMemo(
    () => buildWhatsAppUrl(cotizarWaMessage),
    [cotizarWaMessage]
  );

  const handleCaptureGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setCalcGpsStatus('error');
      return;
    }
    setCalcGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCalcCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setCalcGpsStatus('ready');
      },
      () => {
        setCalcGpsStatus('error');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const legacyPage = parsePageFromHash(window.location.hash, window.location.pathname);
      const target = legacyPage === 'inicio' ? '/' : `/${legacyPage}`;
      window.history.replaceState(null, '', target + window.location.search);
    }
    const sync = () => setActivePage(parsePageFromHash(window.location.hash, window.location.pathname));
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  useEffect(() => {
    const route = PAGE_ROUTES.find((r) => r.id === activePage) ?? PAGE_ROUTES[0];
    document.title = route.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', route.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        `https://servigruasec.com${route.href === '/' ? '/' : route.href}`
      );
    }
  }, [activePage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (pageId: PageId) => {
    const route = PAGE_ROUTES.find((r) => r.id === pageId) ?? PAGE_ROUTES[0];
    if (window.location.pathname !== route.href || window.location.hash) {
      window.history.pushState(null, '', route.href);
    }
    setActivePage(pageId);
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hola SERVIGRUAS, solicito una grúa ahora:',
      name.trim() ? `• Nombre: ${name.trim()}` : '',
      phone.trim() ? `• Teléfono: ${phone.trim()}` : '',
      detail.trim() ? `• Detalle: ${detail.trim()}` : '',
    ].filter(Boolean);
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const waUrgent = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil.'
  );

  const renderPage = () => {
    const visibleServices = filterServices(SERVICES, serviceFilter);

    switch (activePage) {
      case 'servicios':
        return (
          <>
            <SplitHeroBanner
              title="Servicios de"
              accent="Grúa y Auxilio Vial"
              description="Plataforma hidráulica de 6 m, rescate con winche, patines para cajas electrónicas y traslados provinciales desde Guayaquil hacia todo el Ecuador."
              image={imgHeroServices}
              imageAlt="Grúa de plataforma amarilla SERVIGRUAS con operador asegurando una SUV"
              imageWidth={1344}
              imageHeight={756}
              textSide="right"
              desktopPos="lg:object-[25%_55%]"
              mobilePos="object-[32%_55%]"
              scrimOpacity={0.48}
              waveFill="#F4F7FC"
              actions={
                <>
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#042411] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Cotizar por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('cotizar')}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    Armar solicitud
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              }
            />

            <section className="bg-[#F4F7FC] py-9">
              <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 sm:px-8 md:grid-cols-4 lg:px-10">
                {FLEET_SPECS.map((spec) => (
                  <div key={spec.label} className="border-l-2 border-[#F5B82E] pl-4">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0D4EDB]">
                      {spec.label}
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-extrabold text-[#06183A]">
                      {spec.value}
                    </p>
                    <p className="text-xs text-slate-600">{spec.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white py-14 sm:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                      Especialidades 24/7
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                      Soluciones adaptadas a tu vehículo
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar servicios">
                    {SERVICE_FILTERS.map((f) => {
                      const active = serviceFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setServiceFilter(f.id)}
                          className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                            active
                              ? 'bg-[#06183A] text-[#FFE07D] shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-12 space-y-16">
                  {visibleServices.map((service, idx) => {
                    const reversed = idx % 2 === 1;
                    return (
                      <article
                        key={service.id}
                        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                      >
                        <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            width={720}
                            height={450}
                            loading="lazy"
                            className="aspect-[16/10] w-full rounded-3xl object-cover shadow-lg transition-transform duration-300 hover:scale-[1.01]"
                          />
                        </div>
                        <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                            {service.referenceLabel}
                          </span>
                          <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                            {service.summary}
                          </p>
                          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                            {service.includes.map((inc) => (
                              <li key={inc} className="flex items-start gap-2.5">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-7 flex flex-wrap gap-3">
                            <a
                              href={buildWhatsAppUrl(`Hola SERVIGRUAS, deseo cotizar: ${service.title}.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#042411] transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                            >
                              <WhatsAppIcon className="h-4 w-4" />
                              Cotizar por WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                setCalcService(service.id);
                                navigate('cotizar');
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-5 py-3 text-sm font-bold text-[#06183A] transition-colors hover:bg-slate-200"
                            >
                              Armar solicitud
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="bg-[#06183A] py-14 text-white sm:py-16">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                  Patines para cajas electrónicas y llantas frenadas
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                  Vehículos y cargas que trasladamos
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-blue-100/85">
                  Atendemos desde motocicletas de alto cilindraje hasta vehículos pesados, maquinaria liviana, estructuras e insumos industriales.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {CATEGORIES.map((c) => (
                    <div
                      key={c.id}
                      className="flex flex-col items-center rounded-2xl bg-white/[0.06] p-4 text-center transition-all hover:-translate-y-1 hover:bg-white/[0.11]"
                    >
                      <img
                        src={asset(c.thumb)}
                        alt={c.label}
                        width={160}
                        height={110}
                        loading="lazy"
                        className="h-16 w-auto object-contain"
                      />
                      <p className="mt-2.5 font-display text-xs font-bold">{c.label}</p>
                      <p className="text-[11px] text-[#FFE07D]">{c.specLabel}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-8 grid gap-x-8 gap-y-2.5 border-t border-white/10 pt-7 text-sm text-blue-100 sm:grid-cols-2 lg:grid-cols-3">
                  {ACCEPTED_CARGO_LIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="bg-white py-14 sm:py-16">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                  Respaldo Operativo
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                  Estándares en cada maniobra
                </h2>
                <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
                  {SAFETY_STANDARDS.map((item) => (
                    <div key={item.title} className="border-t-2 border-[#F5B82E] pt-4">
                      <div className="flex items-center gap-2 text-[#0D4EDB]">
                        <Wrench className="h-4 w-4" aria-hidden="true" />
                        <h3 className="font-display text-lg font-bold text-[#06183A]">{item.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-[#F4F7FC] py-14 sm:py-16">
              <div className="mx-auto max-w-4xl px-5 sm:px-8">
                <h2 className="font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                  Preguntas frecuentes
                </h2>
                <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaq === item.id;
                    return (
                      <div key={item.id} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : item.id)}
                          className="flex w-full items-center justify-between gap-4 text-left font-display text-[15px] font-bold text-[#06183A]"
                        >
                          <span>{item.question}</span>
                          <span className="text-xl text-[#0D4EDB]">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        );

      case 'cobertura':
        return (
          <>
            <SplitHeroBanner
              title="Cobertura en"
              accent="Guayas y Ecuador"
              description="Salida inmediata desde Alborada 3ra Etapa hacia todo Guayaquil, Samborondón, Daule, Durán, Vía a la Costa, cantones cercanos y rutas interprovinciales."
              image={imgHeroProcess}
              imageAlt="Grúa de plataforma amarilla con sedán blanco avanzando por carretera costera al atardecer"
              imageWidth={1344}
              imageHeight={756}
              textSide="left"
              desktopPos="lg:object-[70%_62%]"
              mobilePos="object-[68%_60%]"
              scrimOpacity={0.44}
              waveFill="#F4F7FC"
              actions={
                <>
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#042411] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Consultar mi sector
                  </a>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    Ver base en Maps
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </>
              }
            />

            {/* BLOQUE 1 — Showcase interactivo de Macro-Rutas con máscara diagonal */}
            <section className="overflow-hidden bg-[#F4F7FC] py-14 lg:py-0">
              <div className="mx-auto grid w-full max-w-[1440px] items-stretch lg:min-h-[490px] lg:grid-cols-12">
                <div className="flex flex-col justify-center px-5 pb-10 sm:px-8 lg:col-span-5 lg:py-14 lg:pl-12 lg:pr-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                    Macro-rutas operativas
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                    Selecciona tu zona
                  </h2>
                  <div className="mt-6 space-y-2.5">
                    {MACRO_ZONES.map((macro) => {
                      const active = macro.id === activeMacroId;
                      return (
                        <button
                          key={macro.id}
                          type="button"
                          onClick={() => setActiveMacroId(macro.id)}
                          className={`flex w-full items-start justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-all ${
                            active
                              ? 'bg-[#06183A] text-white shadow-md ring-2 ring-[#F5B82E]'
                              : 'bg-white text-[#06183A] hover:bg-white/80'
                          }`}
                        >
                          <div>
                            <p className="font-display text-base font-extrabold">{macro.title}</p>
                            <p
                              className={`mt-0.5 text-xs ${
                                active ? 'text-blue-100/90' : 'text-slate-600'
                              }`}
                            >
                              {macro.badge}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold ${
                              active ? 'bg-[#F5B82E] text-[#06183A]' : 'bg-slate-100 text-[#0D4EDB]'
                            }`}
                          >
                            {macro.eta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    {activeMacro.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-500">
                    {activeMacro.areas}
                  </p>
                  <a
                    href={buildWhatsAppUrl(activeMacro.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#042411] transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Consultar {activeMacro.title}
                  </a>
                </div>

                <div className="relative min-h-[300px] lg:col-span-7 lg:min-h-[490px]">
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(6.2% 0%, 7.4% 0%, 0.4% 100%, 0% 100%)' }}
                    className="absolute inset-0 z-10 hidden bg-[#F5B82E] lg:block"
                  />
                  <div className="relative h-full w-full lg:[clip-path:polygon(7%_0%,100%_0%,100%_100%,0%_100%)]">
                    <img
                      src={activeMacro.image}
                      alt={activeMacro.imageAlt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-all duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040E22]/75 to-transparent"
                    />
                    <div className="absolute bottom-5 left-6 right-6 z-20 flex flex-wrap items-center justify-between gap-3 text-white lg:left-14">
                      <div>
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#FFE07D]">
                          {activeMacro.badge}
                        </p>
                        <p className="font-display text-xl font-extrabold">{activeMacro.title}</p>
                      </div>
                      <span className="rounded-full bg-[#F5B82E] px-4 py-1.5 font-mono text-xs font-extrabold text-[#06183A]">
                        {activeMacro.eta}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 2 — Directorio editorial de las 8 zonas reales (Cero Box-in-Box, superficie abierta) */}
            <section className="bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                      Sectores y rutas activas
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-4xl">
                      ¿A dónde llegamos?
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm text-slate-600">
                    Toca cualquier sector para confirmar disponibilidad exacta por WhatsApp en segundos.
                  </p>
                </div>

                <div className="grid gap-x-12 md:grid-cols-2">
                  {COVERAGE_ZONES.map((z, idx) => (
                    <a
                      key={z.id}
                      href={buildWhatsAppUrl(
                        `Hola SERVIGRUAS, necesito confirmar disponibilidad de grúa en el sector: ${z.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-5 border-b border-slate-200 py-6 transition-colors hover:border-[#F5B82E]"
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <span className="font-condensed pt-0.5 text-3xl font-black italic leading-none text-[#0D4EDB]/25 transition-colors group-hover:text-[#D8940D] sm:text-4xl">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-extrabold text-[#06183A] transition-colors group-hover:text-[#0D4EDB] sm:text-xl">
                            {z.name}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {z.areaHint}
                          </p>
                          <p className="mt-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-[#0D4EDB]">
                            {z.etaEstimate}
                          </p>
                        </div>
                      </div>
                      <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#06183A] px-4 py-2 text-xs font-extrabold text-[#FFE07D] transition-all group-hover:translate-x-0.5 group-hover:bg-[#25D366] group-hover:text-[#042411]">
                        <span className="hidden sm:inline">Pedir</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* BLOQUE 3 — Despacho en 3 etapas con fotografía en máscara orgánica */}
            <section className="overflow-hidden bg-[#06183A] py-16 text-white sm:py-20">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
                <div className="relative lg:col-span-5">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] bg-[#F5B82E]/90"
                  />
                  <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                    <img
                      src={imgCovGps}
                      alt="Despacho en vivo con ubicación GPS de SERVIGRUAS"
                      width={1049}
                      height={714}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-center lg:aspect-[5/5]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040E22]/85 to-transparent"
                    />
                    <p className="absolute bottom-5 left-5 right-5 font-display text-sm font-bold text-white">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFE07D]">
                        Seguimiento real
                      </span>
                      GPS en vivo por WhatsApp + Foto al cargar y entregar
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                    Despacho en 3 etapas
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-4xl">
                    Cómo despachamos tu grúa
                  </h2>
                  <div className="relative mt-8 space-y-7">
                    <div
                      aria-hidden="true"
                      className="absolute bottom-5 left-[23px] top-5 w-[2px] bg-[#F5B82E]/50"
                    />
                    {ROADMAP_STAGES.map((stage) => {
                      const Icon = stage.icon;
                      return (
                        <div key={stage.num} className="relative flex items-start gap-5">
                          <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5B82E] text-[#06183A] shadow-lg">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                              Etapa {stage.num}
                            </p>
                            <h3 className="mt-0.5 font-display text-xl font-extrabold text-white">
                              {stage.title}
                            </h3>
                            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-blue-100/85">
                              {stage.description}
                            </p>
                            <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#FFE07D]">
                              {stage.tip}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 4 — Banda Base Operativa + Mapa Google Maps */}
            <section className="bg-[#F4F7FC] py-8">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#06183A] text-[#FFE07D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                      Punto base de salida
                    </p>
                    <p className="font-display text-lg font-extrabold text-[#06183A]">
                      {BUSINESS.baseAddress}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-5 py-2.5 text-xs font-extrabold text-[#06183A] hover:bg-[#FFE07D]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    24h · {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${BUSINESS.secondaryPhoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#06183A] shadow-sm hover:bg-slate-100"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0D4EDB]" aria-hidden="true" />
                    Respaldo · {BUSINESS.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </section>

            <section className="relative h-[360px] w-full overflow-hidden bg-[#EEF3FA] sm:h-[420px]">
              <iframe
                title="Mapa de base SERVIGRUAS — Alborada 3ra Etapa, Guayaquil"
                src="https://maps.google.com/maps?q=Alborada%203ra%20Etapa%20Guayaquil%20Ecuador&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                className="absolute inset-0 block h-full w-full border-0"
              />
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#06183A] px-5 py-2.5 text-xs font-extrabold text-[#FFE07D] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#0D4EDB] hover:text-white"
              >
                Abrir ubicación exacta en Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </section>
          </>
        );

      case 'cotizar':
        return (
          <>
            <SplitHeroBanner
              title="Cotiza tu Grúa por"
              accent="WhatsApp"
              description="Selecciona el servicio, vehículo o carga y tu sector para enviarnos tu solicitud completa al instante y recibir confirmación exacta."
              image={imgHeroQuote}
              imageAlt="Grúa de plataforma amarilla de SERVIGRUAS trasladando una camioneta por carretera ecuatoriana"
              imageWidth={1344}
              imageHeight={756}
              textSide="right"
              desktopPos="lg:object-[32%_62%]"
              mobilePos="object-[36%_62%]"
              scrimOpacity={0.44}
              waveFill="#F8FAFC"
              actions={
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-6 py-3 text-sm font-extrabold text-[#06183A] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#FFE07D]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Línea directa · {BUSINESS.phoneDisplay}
                </a>
              }
            />

            {/* BLOQUE 1 — CONFIGURADOR DE DESPACHO FLAGSHIP FULL-WIDTH */}
            <section className="w-full bg-[#F8FAFC] py-12 lg:py-16">
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
                      Configurador de despacho · 24/7
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#06183A] sm:text-4xl">
                      Arma tu solicitud en 30 segundos
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                      GPS opcional
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-sm">
                      Confirmación directa · Sin compromiso
                    </span>
                  </div>
                </div>

                <div className="mt-9 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* COLUMNA IZQUIERDA — Flujo abierto sin caja envolvente */}
                  <div className="space-y-9 lg:col-span-7">
                    {/* 01 · Servicio */}
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                          01 · Elige tu servicio
                        </p>
                        <span className="text-xs font-semibold text-slate-500">
                          {selectedService.title}
                        </span>
                      </div>
                      <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {SERVICES.map((s) => {
                          const active = calcService === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setCalcService(s.id)}
                              className={`group flex min-h-[116px] items-center gap-3.5 rounded-2xl p-2.5 text-left transition-all duration-200 ${
                                active
                                  ? 'bg-[#06183A] text-white shadow-xl ring-2 ring-[#F5B82E]'
                                  : 'bg-white text-[#06183A] shadow-sm hover:-translate-y-0.5 hover:shadow-md'
                              }`}
                            >
                              <div className="h-[96px] w-32 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-36">
                                <img
                                  src={QUOTE_SERVICE_IMAGES[s.id]}
                                  alt={s.shortTitle}
                                  width={288}
                                  height={192}
                                  loading="lazy"
                                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                    s.id === 'auxilio' ? 'object-top' : 'object-center'
                                  }`}
                                />
                              </div>
                              <div className="flex flex-1 flex-col justify-center pr-2">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-display text-base font-extrabold leading-tight">
                                    {s.shortTitle}
                                  </p>
                                  <span
                                    aria-hidden="true"
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                                      active
                                        ? 'bg-[#F5B82E] text-[#06183A]'
                                        : 'bg-slate-200 text-transparent'
                                    }`}
                                  >
                                    <Check className="h-3 w-3 stroke-[3]" />
                                  </span>
                                </div>
                                <p
                                  className={`mt-1 font-mono text-[11px] font-semibold ${
                                    active ? 'text-[#FFE07D]' : 'text-[#0D4EDB]'
                                  }`}
                                >
                                  {QUOTE_SERVICE_SPECS[s.id]}
                                </p>
                                <p
                                  className={`mt-0.5 text-[11px] ${
                                    active ? 'text-blue-100/80' : 'text-slate-500'
                                  }`}
                                >
                                  {s.referenceLabel}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 02 · Tipo de vehículo o carga */}
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                          02 · Tipo de vehículo o carga
                        </p>
                        <span className="text-xs font-semibold text-slate-500">
                          {selectedVehicle.label}
                        </span>
                      </div>
                      <div className="mt-3.5 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                        {VEHICLE_TYPES.map((v) => {
                          const prev = VEHICLE_PREVIEWS[v.id];
                          const active = calcVehicle === v.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => setCalcVehicle(v.id)}
                              className={`group flex flex-col items-center rounded-2xl p-4 text-center transition-all duration-200 ${
                                active
                                  ? 'bg-[#06183A] text-white shadow-xl ring-2 ring-[#F5B82E]'
                                  : 'bg-white text-[#06183A] shadow-sm hover:-translate-y-0.5 hover:shadow-md'
                              }`}
                            >
                              <img
                                src={asset(prev.thumb)}
                                alt={v.label}
                                width={180}
                                height={110}
                                loading="lazy"
                                className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[72px]"
                              />
                              <span className="mt-2 font-display text-sm font-extrabold">
                                {v.label}
                              </span>
                              <span
                                className={`mt-0.5 text-[11px] leading-snug ${
                                  active ? 'text-[#FFE07D]' : 'text-slate-500'
                                }`}
                              >
                                {v.detail}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 03 · Ruta: Origen por chips, Destino y GPS en vivo */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                          03 · Ruta, destino y ubicación GPS
                        </p>
                        <button
                          type="button"
                          onClick={handleCaptureGps}
                          disabled={calcGpsStatus === 'loading'}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                            calcGpsStatus === 'ready'
                              ? 'bg-[#25D366] text-[#042411]'
                              : 'bg-[#06183A] text-[#FFE07D] hover:bg-[#0D4EDB] hover:text-white'
                          }`}
                        >
                          <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
                          {calcGpsStatus === 'loading'
                            ? 'Obteniendo GPS…'
                            : calcGpsStatus === 'ready'
                              ? 'GPS capturado ✓'
                              : 'Usar mi ubicación GPS actual'}
                        </button>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {COVERAGE_ZONES.map((z) => {
                          const active = calcZone === z.id;
                          return (
                            <button
                              key={z.id}
                              type="button"
                              onClick={() => setCalcZone(z.id)}
                              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                                active
                                  ? 'bg-[#0D4EDB] text-white shadow-md ring-2 ring-[#F5B82E]/80'
                                  : 'bg-white text-[#06183A] shadow-sm hover:bg-slate-100'
                              }`}
                            >
                              {z.name}
                            </button>
                          );
                        })}
                      </div>

                      <p className="mt-2.5 flex items-start gap-1.5 text-xs text-slate-600">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D4EDB]" aria-hidden="true" />
                        <span>
                          <strong className="text-[#06183A]">{selectedZone.name}:</strong>{' '}
                          {selectedZone.areaHint}
                        </span>
                      </p>

                      {calcGpsStatus === 'error' && (
                        <p className="mt-2 text-xs font-semibold text-amber-700">
                          No pudimos obtener el GPS automáticamente; puedes indicar tu calle o referencia abajo.
                        </p>
                      )}

                      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="est-origin-ref"
                            className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500"
                          >
                            Referencia exacta / calle (opcional)
                          </label>
                          <input
                            id="est-origin-ref"
                            type="text"
                            value={calcOriginRef}
                            onChange={(e) => setCalcOriginRef(e.target.value)}
                            placeholder="Ej. Av. Juan Tanca Marengo, frente a..."
                            className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#06183A] shadow-sm outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0D4EDB]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="est-destination"
                            className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500"
                          >
                            ¿Hacia dónde trasladamos? (destino)
                          </label>
                          <input
                            id="est-destination"
                            type="text"
                            value={calcDestination}
                            onChange={(e) => setCalcDestination(e.target.value)}
                            placeholder="Ej. Urdesa, taller autorizado, Salinas"
                            className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#06183A] shadow-sm outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0D4EDB]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 04 · Condiciones especiales, factura y prioridad */}
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                        04 · Condiciones especiales y prioridad
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setCalcNeedsSkates((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                            calcNeedsSkates
                              ? 'bg-[#F5B82E] text-[#06183A] shadow-md'
                              : 'bg-white text-[#06183A] shadow-sm hover:bg-slate-100'
                          }`}
                        >
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          Ruedas bloqueadas / caja electrónica
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcUnderground((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                            calcUnderground
                              ? 'bg-[#06183A] text-[#FFE07D] shadow-md'
                              : 'bg-white text-[#06183A] shadow-sm hover:bg-slate-100'
                          }`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Parqueadero subterráneo
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcNeedsInvoice((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                            calcNeedsInvoice
                              ? 'bg-[#06183A] text-[#FFE07D] shadow-md'
                              : 'bg-white text-[#06183A] shadow-sm hover:bg-slate-100'
                          }`}
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          Necesito factura electrónica
                        </button>
                      </div>

                      <div className="mt-4 inline-flex rounded-full bg-slate-200/80 p-1">
                        <button
                          type="button"
                          onClick={() => setCalcPriority('emergencia')}
                          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold transition-all ${
                            calcPriority === 'emergencia'
                              ? 'bg-[#06183A] text-[#FFE07D] shadow-sm'
                              : 'text-slate-600 hover:text-[#06183A]'
                          }`}
                        >
                          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                          Emergencia ahora
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcPriority('programado')}
                          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold transition-all ${
                            calcPriority === 'programado'
                              ? 'bg-[#06183A] text-[#FFE07D] shadow-sm'
                              : 'text-slate-600 hover:text-[#06183A]'
                          }`}
                        >
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Traslado programado
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* COLUMNA DERECHA — Escenario Flagship Sticky #06183A */}
                  <div className="overflow-hidden rounded-[2rem] bg-[#06183A] text-white shadow-2xl lg:sticky lg:top-24 lg:col-span-5">
                    <div className="relative flex min-h-[260px] flex-col justify-between bg-[radial-gradient(circle_at_60%_30%,#145DF5_0%,#092B75_52%,#06183A_100%)] px-6 pb-10 pt-6 lg:min-h-[300px]">
                      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#040E22]/60 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE07D] backdrop-blur-sm">
                          Hasta 8 ton · Plataforma 6 m
                        </span>
                        {calcNeedsSkates && (
                          <span className="rounded-full bg-[#F5B82E] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#06183A] shadow-md">
                            Patines incluidos
                          </span>
                        )}
                      </div>

                      <img
                        src={asset(VEHICLE_PREVIEWS[calcVehicle].hero)}
                        alt={`Grúa lista para ${selectedVehicle.label}`}
                        width={960}
                        height={460}
                        loading="lazy"
                        className="relative z-10 mx-auto my-3 max-h-[235px] w-auto object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)] transition-all duration-300 lg:max-h-[255px]"
                      />

                      <div
                        aria-hidden="true"
                        style={{ clipPath: 'polygon(0 84%, 100% 60%, 100% 100%, 0% 100%)' }}
                        className="absolute inset-x-0 bottom-0 h-16 bg-[#06183A]"
                      />
                      <div
                        aria-hidden="true"
                        style={{ clipPath: 'polygon(0 79%, 100% 55%, 100% 63%, 0% 87%)' }}
                        className="absolute inset-x-0 bottom-0 h-16 bg-[#F5B82E]"
                      />
                    </div>

                    <div className="p-7 pt-2 sm:p-8 sm:pt-3">
                      <p className="font-display text-2xl font-extrabold leading-tight text-white">
                        Resumen listo para despacho
                      </p>

                      <dl className="mt-5 divide-y divide-white/10 text-sm">
                        <div className="flex items-start justify-between gap-4 py-2.5">
                          <dt className="text-blue-200/80">Servicio</dt>
                          <dd className="text-right font-bold text-white">{selectedService.title}</dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-2.5">
                          <dt className="text-blue-200/80">Vehículo / carga</dt>
                          <dd className="text-right font-bold text-white">{selectedVehicle.label}</dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-2.5">
                          <dt className="text-blue-200/80">Ruta</dt>
                          <dd className="text-right font-bold text-white">
                            {selectedZone.name}
                            {calcDestination.trim() ? ` → ${calcDestination.trim()}` : ''}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-2.5">
                          <dt className="text-blue-200/80">Prioridad</dt>
                          <dd className="text-right font-bold text-[#FFE07D]">
                            {calcPriority === 'emergencia' ? 'Emergencia ahora' : 'Programado'}
                          </dd>
                        </div>
                        {selectedConditions.length > 0 && (
                          <div className="flex items-start justify-between gap-4 py-2.5">
                            <dt className="text-blue-200/80">Extras</dt>
                            <dd className="max-w-[60%] text-right text-xs font-semibold text-white">
                              {selectedConditions.join(' · ')}
                            </dd>
                          </div>
                        )}
                        {calcCoords && (
                          <div className="flex items-start justify-between gap-4 py-2.5">
                            <dt className="text-blue-200/80">GPS</dt>
                            <dd className="text-right">
                              <a
                                href={formatGpsMapsUrl(calcCoords)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-300 hover:underline"
                              >
                                Pin adjunto
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            </dd>
                          </div>
                        )}
                        <div className="flex items-start justify-between gap-4 py-2.5">
                          <dt className="text-blue-200/80">Llegada est.</dt>
                          <dd className="text-right text-xs font-semibold text-blue-100">
                            {selectedZone.etaEstimate}
                          </dd>
                        </div>
                      </dl>

                      <details className="mt-4 rounded-2xl bg-white/[0.06] px-4 py-3 text-xs text-blue-100">
                        <summary className="flex cursor-pointer items-center gap-2 font-bold text-[#FFE07D]">
                          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                          Ver mensaje exacto para WhatsApp
                        </summary>
                        <pre className="mt-2.5 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-blue-100/90">
                          {cotizarWaMessage}
                        </pre>
                      </details>

                      <div className="mt-6 space-y-2.5">
                        <a
                          href={cotizarWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-extrabold text-[#042411] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                        >
                          <WhatsAppIcon className="h-5 w-5" />
                          Enviar solicitud por WhatsApp
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href={`tel:${BUSINESS.phoneRaw}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
                        >
                          <Phone className="h-4 w-4 text-[#FFE07D]" aria-hidden="true" />
                          Llamar ahora 24h · {BUSINESS.phoneDisplay}
                        </a>
                        <p className="pt-1 text-center text-[11px] text-blue-200/80">
                          Respaldo:{' '}
                          <a href={`tel:${BUSINESS.secondaryPhoneRaw}`} className="font-bold text-white hover:text-[#FFE07D]">
                            {BUSINESS.secondaryPhoneDisplay}
                          </a>
                          {' · '}Efectivo · Transferencia · Factura electrónica
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 2 — Galería Bento de Modalidades + Especialidad en Patines */}
            <section className="bg-white py-14 sm:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                  Modalidades de servicio
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                  Elige qué incluye tu solicitud
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {SERVICES.map((s) => (
                    <article
                      key={s.id}
                      className="flex flex-col overflow-hidden rounded-3xl bg-[#F4F7FC] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={QUOTE_SERVICE_IMAGES[s.id]}
                          alt={s.imageAlt}
                          width={560}
                          height={360}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          style={{ clipPath: 'polygon(0 82%, 100% 62%, 100% 100%, 0% 100%)' }}
                          className="absolute inset-x-0 bottom-0 h-10 bg-[#F4F7FC]"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#06183A]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFE07D]">
                          {s.referenceLabel}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5 pt-2">
                        <div>
                          <h3 className="font-display text-lg font-extrabold text-[#06183A]">
                            {s.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {s.includes[0]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCalcService(s.id);
                            window.scrollTo({ top: 460, behavior: 'smooth' });
                          }}
                          className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-extrabold text-[#0D4EDB] hover:underline"
                        >
                          Cargar en cotizador
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Banner destacado: Patines para cajas electrónicas y llantas frenadas */}
                <div className="mt-12 overflow-hidden rounded-3xl bg-[#06183A] text-white">
                  <div className="grid items-center lg:grid-cols-12">
                    <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[340px]">
                      <img
                        src={imgQuotePatines}
                        alt="Operador posicionando anclaje y patines en plataforma hidráulica"
                        width={847}
                        height={613}
                        loading="lazy"
                        className="h-full w-full object-cover object-center lg:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]"
                      />
                    </div>
                    <div className="p-7 sm:p-10 lg:col-span-6">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                        Diferencial técnico
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
                        Servicio Especial con Patines
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
                        Ideal para <strong className="text-white">cajas electrónicas bloqueadas</strong>, vehículos <strong className="text-white">sin dirección</strong> y <strong className="text-white">llantas frenadas</strong>. Subimos tu unidad sin arrastre ni daños en transmisión o carrocería.
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          'Hola SERVIGRUAS, necesito servicio de grúa con patines (caja electrónica / llanta frenada).'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-6 py-3 text-sm font-extrabold text-[#06183A] hover:bg-[#FFE07D]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Cotizar maniobra con patines
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 3 — Facilidades de Pago y Facturación Electrónica */}
            <section className="bg-[#F4F7FC] py-14 sm:py-20">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                    Transparencia comercial
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                    Pagos claros y factura electrónica
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Confirmamos el valor exacto por WhatsApp o llamada antes de despachar la unidad. Sin recargos ocultos al llegar.
                  </p>
                  <ul className="mt-6 space-y-4">
                    {[
                      {
                        title: 'Efectivo y transferencia bancaria',
                        desc: 'Pago rápido al momento del servicio en el sitio de carga o entrega.',
                      },
                      {
                        title: 'Facturación electrónica',
                        desc: 'Respaldo válido para empresas, flotas y reembolsos ante aseguradoras.',
                      },
                      {
                        title: 'Anticipo en rutas interprovinciales',
                        desc: 'Para traslados largos fuera de Guayaquil se coordina anticipo previo con GPS en vivo.',
                      },
                    ].map((item) => (
                      <li key={item.title} className="flex items-start gap-3 border-l-2 border-[#F5B82E] pl-4">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#0D4EDB]" aria-hidden="true" />
                        <div>
                          <p className="font-display text-base font-extrabold text-[#06183A]">
                            {item.title}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-600">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative lg:col-span-6">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -left-3 h-full w-full rounded-[2rem] bg-[#0D4EDB]/20"
                  />
                  <img
                    src={imgQuoteFactura}
                    alt="Atención profesional de auxilio vial SERVIGRUAS con entrega confiable"
                    width={1200}
                    height={669}
                    loading="lazy"
                    className="relative aspect-[16/10] w-full rounded-[2rem] object-cover shadow-xl"
                  />
                </div>
              </div>
            </section>

            {/* BLOQUE 4 — Guía visual «Mientras llega tu grúa» (fondo claro contrastado vs footer oscuro) */}
            <section className="relative overflow-hidden bg-white pb-20 pt-16 text-[#06183A] sm:pb-24 sm:pt-20">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
                <div className="relative lg:col-span-6">
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(0 0, 96% 0, 100% 100%, 4% 100%)' }}
                    className="absolute -bottom-2.5 -right-2.5 h-full w-full bg-[#F5B82E]"
                  />
                  <img
                    src={imgQuoteEspera}
                    alt="Señalización vial con conos de seguridad junto a la grúa SERVIGRUAS"
                    width={1200}
                    height={669}
                    loading="lazy"
                    className="relative aspect-[16/10] w-full object-cover shadow-xl [clip-path:polygon(0_0,96%_0,100%_100%,4%_100%)]"
                  />
                </div>
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2 text-[#0D4EDB]">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
                      Seguridad vial
                    </p>
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                    Mientras llega tu grúa
                  </h2>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {WAIT_SAFETY_TIPS.map((tip, idx) => (
                      <div key={tip} className="border-t-2 border-[#F5B82E] pt-3.5">
                        <p className="font-display text-2xl font-black text-[#D8940D]">
                          0{idx + 1}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 1440 72"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-px left-0 h-8 w-full sm:h-11"
              >
                <path d="M0,44 C360,76 1080,6 1440,42 L1440,72 L0,72 Z" fill="#F5B82E" />
                <path d="M0,52 C380,82 1060,18 1440,50 L1440,72 L0,72 Z" fill="#06183A" />
              </svg>
            </section>
          </>
        );

      case 'contacto':
        return (
          <>
            <SplitHeroBanner
              title="Contacto y"
              accent="Ubicación"
              description="Escríbenos o llámanos para despacho inmediato en Guayaquil, Samborondón, Daule, Durán, Vía a la Costa, cantones cercanos y rutas provinciales."
              image={imgHeroContact}
              imageAlt="Grúa de plataforma amarilla al anochecer frente a la bahía iluminada de Guayaquil"
              imageWidth={1344}
              imageHeight={756}
              textSide="left"
              desktopPos="lg:object-[72%_56%]"
              mobilePos="object-[74%_56%]"
              scrimOpacity={0.42}
              waveFill="#FFFFFF"
              actions={
                <>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-6 py-3 text-sm font-extrabold text-[#06183A] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#FFE07D]"
                  >
                    Cómo llegar en Maps
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp 24h
                  </a>
                </>
              }
            />

            {/* BLOQUE 1 — Hub de Atención 24/7 + Formulario con fotografía en máscara */}
            <section className="bg-[#F4F7FC] py-10">
              <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
                <a
                  href={waUrgent}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#042411]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp / GPS
                    </p>
                    <p className="font-display text-base font-extrabold text-[#06183A] group-hover:text-[#16A34A]">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS.secondaryPhoneRaw.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#042411]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Línea de respaldo
                    </p>
                    <p className="font-display text-base font-extrabold text-[#06183A] group-hover:text-[#16A34A]">
                      {BUSINESS.secondaryPhoneDisplay}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="group flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D4EDB] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Correo comercial
                    </p>
                    <p className="truncate font-display text-xs font-extrabold text-[#06183A] group-hover:text-[#0D4EDB]">
                      {BUSINESS.email}
                    </p>
                  </div>
                </a>
              </div>
            </section>

            <section className="bg-white py-14 sm:py-20">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                    Atención directa
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                    Envíanos tu solicitud
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Te respondemos en minutos vía WhatsApp con disponibilidad y cotización exacta.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                      <label className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className="mt-1.5 w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-[#06183A] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#0D4EDB]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="099 748 5625"
                        className="mt-1.5 w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-[#06183A] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#0D4EDB]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Vehículo y sector exacto
                      </label>
                      <input
                        type="text"
                        required
                        value={detail}
                        onChange={(e) => setDetail(e.target.value)}
                        placeholder="Ej. Sedán automático en Alborada 3ra Etapa"
                        className="mt-1.5 w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-[#06183A] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#0D4EDB]"
                      />
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-extrabold text-[#042411] transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Enviar por WhatsApp
                      </button>
                      <a
                        href={`tel:${BUSINESS.phoneRaw}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#06183A] px-6 py-3.5 text-sm font-bold text-[#FFE07D] hover:bg-[#0D4EDB] hover:text-white"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Llamar ahora
                      </a>
                    </div>
                  </form>
                </div>

                <div className="relative lg:col-span-6">
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)' }}
                    className="absolute -bottom-2.5 -right-2.5 h-full w-full bg-[#F5B82E]"
                  />
                  <div className="relative overflow-hidden shadow-2xl [clip-path:polygon(6%_0%,100%_0%,94%_100%,0%_100%)]">
                    <img
                      src={imgContactDespacho}
                      alt="Operador y grúa de plataforma SERVIGRUAS listos para despacho 24/7"
                      width={807}
                      height={574}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040E22]/90 to-transparent"
                    />
                    <div className="absolute bottom-5 left-8 right-8 text-white">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                        Base Operativa · Feriados 24/7
                      </p>
                      <p className="font-display text-base font-extrabold">
                        {BUSINESS.baseAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 2 — Nosotros & Flota Propia (Misión, Visión y Valores) */}
            <section className="bg-[#F4F7FC] py-16 sm:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="relative lg:col-span-7">
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 -left-3 h-full w-full rounded-[2rem] bg-[#06183A]/15"
                    />
                    <img
                      src={imgContactFlota}
                      alt="Unidad de la flota SERVIGRUAS en traslado seguro"
                      width={723}
                      height={900}
                      loading="lazy"
                      className="relative aspect-[16/10] w-full rounded-[2rem] object-cover object-center shadow-xl"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                      Nosotros · Respaldo Real
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                      {BUSINESS.slogan}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Con <strong className="text-[#06183A]">{BUSINESS.experienceYears} años de experiencia</strong> en Guayaquil y Ecuador, operamos con <strong className="text-[#06183A]">{BUSINESS.fleetTotal} grúas activas</strong> ({BUSINESS.fleetSimultaneous} en turno simultáneo), capacidad de hasta <strong className="text-[#06183A]">{BUSINESS.maxCapacityTons} toneladas</strong> y facturación electrónica para empresas y aseguradoras.
                    </p>
                    <div className="mt-6 grid grid-cols-2 gap-4">
                      {FLEET_SPECS.map((spec) => (
                        <div key={spec.label} className="border-l-2 border-[#F5B82E] pl-3">
                          <p className="font-display text-xl font-extrabold text-[#06183A]">
                            {spec.value}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            {spec.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
                  <div className="border-t-2 border-[#0D4EDB] pt-4">
                    <h3 className="font-display text-lg font-extrabold text-[#06183A]">Misión</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {BUSINESS.mission}
                    </p>
                  </div>
                  <div className="border-t-2 border-[#F5B82E] pt-4">
                    <h3 className="font-display text-lg font-extrabold text-[#06183A]">Visión</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {BUSINESS.vision}
                    </p>
                  </div>
                  <div className="border-t-2 border-[#06183A] pt-4">
                    <h3 className="font-display text-lg font-extrabold text-[#06183A]">Valores</h3>
                    <ul className="mt-2 space-y-2 text-sm text-slate-700">
                      {BUSINESS.values.map((val) => (
                        <li key={val} className="flex items-center gap-2 font-semibold">
                          <Check className="h-4 w-4 text-[#0D4EDB]" aria-hidden="true" />
                          {val}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* BLOQUE 3 — Comunidad y Maniobras en Vivo (TikTok @servigruas76 & Instagram @servigruas2026) */}
            <section className="overflow-hidden bg-[#06183A] py-16 text-white sm:py-20">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
                <div className="lg:col-span-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                    Redes oficiales · @servigruas76 · @servigruas2026
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-4xl">
                    Mira nuestras maniobras reales
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-100/85">
                    Síguenos en nuestras únicas cuentas oficiales para ver rescates, cargas especiales con patines y traslados diarios en Guayaquil y Ecuador.
                  </p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <a
                      href={BUSINESS.socials.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl bg-white/10 p-5 transition-all hover:-translate-y-1 hover:bg-black"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
                          <TikTokIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-display text-base font-extrabold text-white">TikTok</p>
                          <p className="font-mono text-xs text-[#FFE07D]">
                            {BUSINESS.socials.tiktokHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:text-[#FFE07D]" aria-hidden="true" />
                    </a>
                    <a
                      href={BUSINESS.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl bg-white/10 p-5 transition-all hover:-translate-y-1 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
                          <InstagramIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-display text-base font-extrabold text-white">Instagram</p>
                          <p className="font-mono text-xs text-[#FFE07D]">
                            {BUSINESS.socials.instagramHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:text-white" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="relative lg:col-span-6">
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)' }}
                    className="absolute -bottom-2.5 -left-2.5 h-full w-full bg-[#F5B82E]"
                  />
                  <img
                    src={imgContactRedes}
                    alt="Maniobra de carga segura de vehículo en plataforma SERVIGRUAS"
                    width={1024}
                    height={571}
                    loading="lazy"
                    className="relative aspect-[16/10] w-full object-cover shadow-2xl [clip-path:polygon(6%_0%,100%_0%,94%_100%,0%_100%)]"
                  />
                </div>
              </div>
            </section>

            {/* BLOQUE 4 — Encabezado Base + Google Maps */}
            <section className="bg-[#F4F7FC] py-7">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#06183A] text-[#FFE07D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                      Ubicación de salida
                    </p>
                    <p className="font-display text-base font-extrabold text-[#06183A]">
                      {BUSINESS.baseAddress}
                    </p>
                  </div>
                </div>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-5 py-2.5 text-xs font-extrabold text-[#06183A] hover:bg-[#FFE07D]"
                >
                  Cómo llegar en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            <section className="relative h-[360px] w-full overflow-hidden bg-[#EEF3FA] sm:h-[420px]">
              <iframe
                title="Mapa de base SERVIGRUAS — Alborada 3ra Etapa, Guayaquil"
                src="https://maps.google.com/maps?q=Alborada%203ra%20Etapa%20Guayaquil%20Ecuador&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                className="absolute inset-0 block h-full w-full border-0"
              />
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#06183A] px-5 py-2.5 text-xs font-extrabold text-[#FFE07D] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#0D4EDB] hover:text-white"
              >
                Abrir ubicación exacta en Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </section>
          </>
        );

      case 'inicio':
      default:
        return (
          <>
            {/* 1. HERO PRINCIPAL SPLIT 50/50 PURO (Texto IZQ | Grúa completa DER, cero velo opaco) */}
            <SplitHeroBanner
              title="Auxilio vial de"
              accent="respuesta inmediata."
              description={`${BUSINESS.slogan} Plataforma hidráulica de hasta ${BUSINESS.maxCapacityTons} ton, rescate y traslados provinciales.`}
              image={imgHeroHome}
              imageAlt="Grúa de plataforma hidráulica SERVIGRUAS completa trasladando un sedán en puente costero de Guayaquil"
              imageWidth={1344}
              imageHeight={756}
              textSide="left"
              desktopPos="lg:object-[72%_60%]"
              mobilePos="object-[76%_62%]"
              scrimOpacity={0.40}
              isHome
              waveFill="#06183A"
              actions={
                <>
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F5B82E] px-7 py-3.5 text-[14.5px] font-extrabold text-[#06183A] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#FFE07D]"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    <span>Solicitar Grúa</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('cotizar')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-[#FFD966]" aria-hidden="true" />
                    <span>Cotizar traslado</span>
                  </button>
                </>
              }
              footerStrip={
                <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-5">
                  {FLEET_SPECS.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-display text-lg font-extrabold text-[#FFE07D] sm:text-xl">
                        {spec.value}
                      </p>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-blue-100/80">
                        {spec.label}
                      </p>
                    </div>
                  ))}
                </div>
              }
            />

            {/* Static Trust Strip */}
            <section className="bg-[#06183A] py-3.5 text-center text-white">
              <p className="px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFE07D] sm:text-xs">
                5 Años de Experiencia · 3 Grúas hasta 8 Ton · Patines p/ Cajas Electrónicas · GPS en Vivo · Factura Electrónica
              </p>
            </section>

            {/* 2. 5 Slanted Static Blades */}
            <section className="bg-[#F4F7FC] py-12 sm:py-14">
              <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
                <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-[#06183A]">
                  Maneja con confianza,
                  <span className="mt-1 block italic text-[#0D4EDB]">nosotros nos encargamos.</span>
                </h2>
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
                  {PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <button
                        key={pillar.title}
                        type="button"
                        onClick={() => navigate('servicios')}
                        className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm lg:-skew-x-[4deg]"
                      >
                        <div
                          className={`flex items-center gap-2.5 bg-gradient-to-br ${pillar.gradient} px-4 py-3 text-white lg:skew-x-[4deg] lg:-mx-2 lg:px-6`}
                        >
                          <Icon className="h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                          <div>
                            <p className="font-display text-base font-extrabold leading-tight">
                              {pillar.title}
                            </p>
                            <p className="text-[11px] text-blue-100/85">{pillar.sub}</p>
                          </div>
                        </div>
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          width={520}
                          height={360}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 3. Especialidades Showcase */}
            <section className="bg-white py-12 sm:py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                      Flota 24/7
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold text-[#06183A] sm:text-4xl">
                      Nuestras <span className="text-[#0D4EDB]">especialidades.</span>
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('servicios')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#06183A]/5 px-4 py-2 text-sm font-bold text-[#0D4EDB] transition-colors hover:bg-[#06183A]/10"
                  >
                    Ver todo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-7 grid gap-5 lg:grid-cols-12">
                  <div className="relative h-[300px] overflow-hidden rounded-3xl bg-[#06183A] sm:h-[400px] lg:col-span-8 lg:h-[460px]">
                    <img
                      src={activeSpec.image}
                      alt={activeSpec.title}
                      width={900}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040E22]/85 via-[#040E22]/20 to-transparent"
                    />
                    <button
                      type="button"
                      aria-label="Especialidad anterior"
                      onClick={() => setActiveSpecIdx((i) => (i - 1 + PILLARS.length) % PILLARS.length)}
                      className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#06183A]/75 text-white shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#F5B82E] hover:text-[#06183A] active:scale-95"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Siguiente especialidad"
                      onClick={() => setActiveSpecIdx((i) => (i + 1) % PILLARS.length)}
                      className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#06183A]/75 text-white shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#F5B82E] hover:text-[#06183A] active:scale-95"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                      <div>
                        <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                          {activeSpec.title}
                        </h3>
                        <p className="text-sm text-blue-100">{activeSpec.sub}</p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(activeSpec.msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-[#042411]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Solicitar
                      </a>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
                    {PILLARS.slice(0, 4).map((p, idx) => (
                      <button
                        key={p.title}
                        type="button"
                        onClick={() => setActiveSpecIdx(idx)}
                        className={`flex h-24 items-center gap-3 overflow-hidden rounded-2xl border text-left sm:h-[104px] ${
                          activeSpecIdx === idx
                            ? 'border-[#0D4EDB] bg-[#06183A] text-white'
                            : 'border-slate-200 bg-[#F4F7FC] text-[#06183A]'
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          width={140}
                          height={100}
                          loading="lazy"
                          className="h-full w-28 shrink-0 object-cover sm:w-32"
                        />
                        <div className="min-w-0 pr-3">
                          <p className="font-display text-sm font-extrabold sm:text-base">{p.title}</p>
                          <p
                            className={`text-xs ${
                              activeSpecIdx === idx ? 'text-[#FFE07D]' : 'text-slate-600'
                            }`}
                          >
                            {p.sub}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Categorías Split + Diagonal Cutout Switcher (static instant swap) */}
            <section className="overflow-hidden bg-[#F4F7FC] py-12 lg:py-0">
              <div className="grid w-full items-center lg:min-h-[520px] lg:grid-cols-12">
                <div className="px-4 sm:px-8 lg:col-span-5 lg:py-14 lg:pl-12 lg:pr-6 xl:pl-[max(3rem,calc((100vw-1380px)/2))]">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                    Atendemos todo tipo
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#06183A] sm:text-4xl">
                    Categorías
                  </h2>
                  <p className="mt-2 max-w-sm text-sm text-slate-600">
                    Selecciona tu vehículo para ver cómo lo aseguramos y pedir tu unidad al instante.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {CATEGORIES.map((cat) => {
                      const isActive = cat.id === activeCatId;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setActiveCatId(cat.id)}
                          className={`flex aspect-square flex-col items-center justify-between rounded-2xl px-2 pb-3 pt-2 text-center ${
                            isActive
                              ? 'bg-[#061C54] text-white ring-2 ring-[#F5B82E]'
                              : 'border border-slate-200 bg-white text-[#06183A]'
                          }`}
                        >
                          <div className="flex min-h-0 w-full flex-1 items-center justify-center px-1 pt-1">
                            <img
                              src={asset(cat.thumb)}
                              alt={cat.label}
                              width={210}
                              height={140}
                              loading="lazy"
                              className="max-h-[56px] w-auto object-contain sm:max-h-[66px]"
                            />
                          </div>
                          <span
                            className={`shrink-0 font-display text-[10px] font-extrabold leading-tight sm:text-[11px] ${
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

                <div className="relative mt-8 flex min-h-[280px] items-center justify-center lg:col-span-7 lg:mt-0 lg:min-h-[520px] lg:justify-end">
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(16% 0%, 100% 0%, 100% 100%, 4% 100%)' }}
                    className={`absolute inset-0 hidden bg-gradient-to-br ${activeCat.slash} lg:block`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-br ${activeCat.slash} lg:hidden`}
                  />
                  <div
                    aria-hidden="true"
                    style={{ clipPath: 'polygon(15.2% 0%, 16.5% 0%, 4.5% 100%, 3.2% 100%)' }}
                    className="absolute inset-0 hidden bg-[#F5B82E] lg:block"
                  />
                  <img
                    src={asset(activeCat.image)}
                    alt={`Grúa lista para ${activeCat.label}`}
                    width={1133}
                    height={514}
                    loading="lazy"
                    className="relative z-10 max-h-[300px] w-auto max-w-[92%] object-contain px-4 py-8 lg:max-h-[440px] lg:pr-10"
                  />
                  <div className="absolute bottom-4 right-5 z-20 flex items-center gap-4 rounded-full bg-[#040E22]/90 py-2 pl-4 pr-2 text-white">
                    <div className="hidden leading-tight sm:block">
                      <p className="font-display text-xs font-bold">{activeCat.label}</p>
                      <p className="text-[11px] text-[#FFE07D]">{activeCat.specLabel}</p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(activeCat.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#FFE07D] px-4 py-1.5 text-xs font-extrabold text-[#06132B]"
                    >
                      Cotizar
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Diagonal 3 Pasos */}
            <section className="overflow-hidden bg-[#06183A] text-white">
              <div className="h-1 w-full bg-[#F5B82E]" />
              <div className="grid items-stretch lg:min-h-[440px] lg:grid-cols-12">
                <div className="relative min-h-[260px] lg:col-span-7 lg:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
                  <img
                    src={BUSINESS.stepsImage}
                    alt="Grúa amarilla en carretera"
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-5 lg:py-8 lg:pl-4 lg:pr-12">
                  <div className="flex items-baseline gap-3">
                    <h2 className="font-display text-3xl font-extrabold sm:text-4xl">3 PASOS</h2>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
                      Cómo Funciona
                    </span>
                  </div>
                  <div className="relative mt-5 space-y-4">
                    <div
                      aria-hidden="true"
                      className="absolute bottom-4 left-[17px] top-4 w-[2px] bg-[#F5B82E]/60"
                    />
                    {COMPACT_STEPS.map((step, i) => (
                      <div key={step.title} className="relative flex items-center gap-3.5">
                        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5B82E] font-display text-sm font-extrabold text-[#06132B]">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold">{step.title}</h3>
                          <p className="text-xs text-blue-100/85">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('cobertura')}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#F5B82E] px-5 py-2.5 text-sm font-extrabold text-[#06183A]"
                  >
                    Ver cobertura y rutas
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-4">
                    <div>
                      <p className="font-display text-2xl font-extrabold text-[#FFE07D]">5+</p>
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-blue-100/80">
                        Años exp.
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-extrabold text-[#FFE07D]">3</p>
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-blue-100/80">
                        Grúas (8 ton)
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-extrabold text-[#FFE07D]">24/7</p>
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-blue-100/80">
                        Feriados
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Diagonal Proof & Coverage */}
            <section className="overflow-hidden bg-[#F8FAFC] text-[#06183A]">
              <div className="grid items-stretch lg:min-h-[440px] lg:grid-cols-12">
                <div className="relative z-0 order-2 flex flex-col lg:order-1 lg:col-span-5">
                  <div className="relative grid grid-cols-3">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-full hidden w-56 bg-[#B47000] lg:block"
                    />
                    {[
                      { label: 'Rápido', sub: 'Respuesta ágil', icon: Clock, bg: 'bg-[#0D4EDB]' },
                      { label: 'Seguro', sub: 'Anclaje certificado', icon: ShieldCheck, bg: 'bg-[#06183A]' },
                      { label: 'Eficaz', sub: 'Factura electrónica', icon: Zap, bg: 'bg-[#B47000]' },
                    ].map(({ label, sub, icon: Icon, bg }) => (
                      <div
                        key={label}
                        className={`flex flex-col items-center justify-center ${bg} px-2 py-6 text-center text-white`}
                      >
                        <Icon className="h-6 w-6 text-[#FFE07D]" aria-hidden="true" />
                        <span className="mt-2 font-display text-base font-extrabold">{label}</span>
                        <span className="mt-0.5 hidden text-[10.5px] text-white/80 sm:block">{sub}</span>
                      </div>
                    ))}
                  </div>
                  <div className="relative flex flex-1 flex-col justify-between px-12 py-9 sm:px-14">
                    <button
                      type="button"
                      aria-label="Anterior"
                      onClick={() => setCorpIdx((i) => (i - 1 + CORPORATE_PILLARS.length) % CORPORATE_PILLARS.length)}
                      className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#06183A] shadow-md transition-all hover:scale-105 hover:bg-[#F5B82E] active:scale-95"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Siguiente"
                      onClick={() => setCorpIdx((i) => (i + 1) % CORPORATE_PILLARS.length)}
                      className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#06183A] shadow-md transition-all hover:scale-105 hover:bg-[#F5B82E] active:scale-95"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
                          {activeCorp.tag}
                        </span>
                        <div className="flex gap-1.5" aria-hidden="true">
                          {CORPORATE_PILLARS.map((p, idx) => (
                            <span
                              key={p.tag}
                              className={`h-1.5 rounded-full transition-all ${
                                idx === corpIdx ? 'w-6 bg-[#0D4EDB]' : 'w-1.5 bg-slate-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-4 font-display text-lg font-medium leading-relaxed text-[#06183A]">
                        {activeCorp.body}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-slate-200 pt-3.5">
                      <p className="font-display text-sm font-bold">{BUSINESS.fullName}</p>
                      <p className="font-mono text-[11px] text-slate-500">{activeCorp.meta}</p>
                    </div>
                  </div>
                </div>
                <div className="relative z-10 order-1 min-h-[280px] bg-[#06183A] text-white lg:order-2 lg:col-span-7 lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
                  <img
                    src={imgHomeCobertura}
                    alt="Unidad de rescate SERVIGRUAS"
                    width={1000}
                    height={1000}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040E22]/90 via-[#040E22]/30 to-transparent"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-10 lg:pl-20">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#040E22]/75 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FFE07D] lg:ml-auto">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Guayaquil & Ecuador
                    </span>
                    <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#FFE07D]">
                          {COVERAGE_ZONES.slice(0, 4).map((z) => z.name).join(' · ')}
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">
                          Cobertura en todo el país.
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('contacto')}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F5B82E] px-6 py-3 text-sm font-extrabold text-[#06183A]"
                      >
                        Ver cobertura
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Solicita tu grúa (Giant static cutout yellow tow truck) */}
            <section className="border-t border-slate-200 bg-[#EEF3FA] text-[#06183A]">
              <div className="grid w-full items-center lg:min-h-[440px] lg:grid-cols-12">
                <div className="px-5 py-10 sm:px-8 lg:col-span-5 lg:py-12 lg:pl-12 lg:pr-4 xl:pl-[max(3.5rem,calc((100vw-1380px)/2))]">
                  <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Solicita tu grúa</h2>
                  <p className="mt-2 text-sm text-slate-600">Pide auxilio vial inmediato llamando ahora:</p>
                  <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-extrabold text-[#0D4EDB] sm:text-3xl"
                  >
                    <Phone className="h-5 w-5 text-[#D8940D]" aria-hidden="true" />
                    {BUSINESS.phoneDisplay}
                  </a>
                  <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D4EDB]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Teléfono / WhatsApp"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D4EDB]"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      placeholder="Vehículo y sector"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D4EDB]"
                    />
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#06183A] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#FFE07D] hover:bg-[#0D4EDB] hover:text-white"
                      >
                        Solicitar grúa
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={waUrgent}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 text-xs font-bold text-white hover:bg-[#15803D]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        WhatsApp directo
                      </a>
                    </div>
                  </form>
                </div>
                <div className="flex items-end justify-center overflow-hidden px-4 pb-4 lg:col-span-7 lg:justify-end lg:px-4 lg:py-4">
                  <img
                    src={asset('grua-breakout.webp')}
                    alt="Grúa de plataforma amarilla SERVIGRUAS con sedán"
                    width={1133}
                    height={514}
                    loading="lazy"
                    className="h-auto w-full max-w-full object-contain lg:max-h-[440px]"
                  />
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#07193B]">
      {/* Blended Transparent Header (100% mimetizado arriba en TODAS las 5 páginas, sólido al scrollear) */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-blue-200/15 bg-[#06183A]/95 shadow-md backdrop-blur-md'
            : 'border-0 bg-transparent shadow-none'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('inicio');
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <img
              src={asset('logo-servigruas.webp')}
              alt={`Logo ${BUSINESS.brandName}`}
              width={140}
              height={80}
              className="h-10 w-auto object-contain sm:h-12"
            />
            <div className="flex flex-col leading-none max-[359px]:hidden">
              <span className="font-display text-sm font-black tracking-tight text-white sm:text-[17px]">
                SERVI<span className="text-[#FFD966]">GRUAS</span>
              </span>
              <span className="mt-0.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.16em] text-blue-200/85">
                Rescate Vial · 24/7
              </span>
            </div>
          </a>

          <nav aria-label="Menú principal" className="hidden items-center gap-1.5 md:flex">
            {PAGE_ROUTES.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap ${
                  activePage === item.id
                    ? 'bg-[#F5B82E] font-bold text-[#06183A]'
                    : 'font-semibold text-blue-100 hover:text-[#FFE07D]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={waUrgent}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#042411] hover:bg-[#1ebe5a] sm:min-h-[42px] sm:px-5 sm:text-[13px]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="flex-1">{renderPage()}</main>

      {/* Footer inspirado en estándar móvil MH Contabilidad / Megaceros */}
      <footer className="relative border-t-2 border-[#F5B82E] bg-gradient-to-b from-[#081F4D] via-[#06183A] to-[#040E22] pb-24 text-white md:pb-8">
        <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 md:pt-12 lg:px-8">
          <div className="grid grid-cols-1 gap-6 border-b border-white/15 pb-6 md:grid-cols-12 md:gap-8 md:pb-8">
            {/* Col 1: Marca, Slogan y Redes (en móvil redes en la misma fila del logo) */}
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={asset('logo-servigruas.webp')}
                    alt={`Logo ${BUSINESS.brandName}`}
                    width={120}
                    height={68}
                    loading="lazy"
                    className="h-10 w-auto shrink-0 object-contain sm:h-12"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-base font-extrabold leading-tight sm:text-lg">
                      {BUSINESS.brandName}
                    </p>
                    <p className="truncate text-[11px] text-blue-200 sm:text-xs">
                      {BUSINESS.tagline} · 24/7
                    </p>
                  </div>
                </div>

                {/* Redes compactas en móvil (fila superior) */}
                <div className="flex shrink-0 items-center gap-1.5 md:hidden">
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366] text-[#042411] shadow-sm transition-transform active:scale-95"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BUSINESS.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${BUSINESS.socials.instagramHandle}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm transition-transform active:scale-95"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BUSINESS.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TikTok ${BUSINESS.socials.tiktokHandle}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black text-white shadow-sm transition-transform active:scale-95"
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <p className="max-w-sm text-xs leading-relaxed text-blue-100/85">
                {BUSINESS.slogan} Rescate inmediato, plataforma hidráulica hasta{' '}
                {BUSINESS.maxCapacityTons} ton y traslados provinciales desde Guayaquil.
              </p>

              {/* Redes en escritorio / tablet */}
              <div className="hidden pt-1 md:block">
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#F5B82E]">
                  Síguenos en Redes
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-[#042411] shadow-sm transition-transform hover:scale-105"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BUSINESS.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${BUSINESS.socials.instagramHandle}`}
                    title={BUSINESS.socials.instagramHandle}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm transition-transform hover:scale-105"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BUSINESS.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TikTok ${BUSINESS.socials.tiktokHandle}`}
                    title={BUSINESS.socials.tiktokHandle}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black text-white shadow-sm transition-transform hover:scale-105"
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                  <span className="ml-1 font-mono text-[11px] text-blue-200/80">
                    {BUSINESS.socials.tiktokHandle}
                  </span>
                </div>
              </div>
            </div>

            {/* Col 2: Navegación (solo tablet/PC; móvil ya tiene barra inferior) */}
            <div className="hidden space-y-2.5 md:col-span-3 md:block">
              <h3 className="border-b border-white/15 pb-1.5 font-display text-sm font-bold uppercase tracking-wider text-white">
                Navegación
              </h3>
              <ul className="space-y-2 text-sm text-blue-100">
                {PAGE_ROUTES.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.id);
                      }}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFE07D]"
                    >
                      <span className="text-[10px] text-[#F5B82E]">✦</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Atención 24/7 (compacta con iconos en badge en móvil y PC) */}
            <div className="space-y-2.5 text-xs text-blue-100 sm:text-sm md:col-span-4">
              <h3 className="border-b border-white/15 pb-1.5 font-display text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                Atención 24/7
              </h3>

              <div className="space-y-2.5">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E] text-[#06183A]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{BUSINESS.city}</span>
                </a>

                <div className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-2.5">
                  <a
                    href={waUrgent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#042411]">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold tabular-nums">{BUSINESS.phoneDisplay}</span>
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS.secondaryPhoneRaw.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#042411]">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold tabular-nums">
                      {BUSINESS.secondaryPhoneDisplay}
                    </span>
                  </a>
                </div>

                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0D4EDB] text-white">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate">{BUSINESS.email}</span>
                </a>

                <p className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-medium text-emerald-300 sm:text-xs">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Factura electrónica · {BUSINESS.experienceYears} años de experiencia
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2.5 pt-4 text-center text-[11px] text-blue-200/90 sm:flex-row sm:pt-5 sm:text-left">
            <p>© {new Date().getFullYear()} {BUSINESS.brandName}. Todos los derechos reservados.</p>
            <a
              href={BUSINESS.developerCreditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <img
                src={asset('kindev_icon.webp')}
                alt="Kindev S.A.S."
                width={20}
                height={20}
                className="h-5 w-5 object-contain transition-transform group-hover:scale-110"
              />
              <span className="font-semibold">
                Desarrollado por <span className="font-bold text-white">Kindev S.A.S.</span>
              </span>
            </a>
          </div>
        </div>
      </footer>

      {/* Static Clean Mobile Bottom Bar (5 independent tabs) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#06183A] pb-[env(safe-area-inset-bottom,0px)] md:hidden"
      >
        <div className="grid grid-cols-5">
          {PAGE_ROUTES.map((item) => {
            const Icon = NAV_ICONS[item.id];
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center py-2.5 text-[10px] font-bold ${
                  active ? 'text-[#FFE07D]' : 'text-blue-100/75'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="mt-1 leading-none">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
