/**
 * Configuración centralizada oficial de SERVIGRUAS — Rescate y Asistencia Vial.
 * Datos completados a partir de REQ_Web_Estandar_Gaston_Salazar_SERVIGRUAS_RESPONDIDO.docx.
 */
import heroImg from '../assets/images/fullbleed/hero_home_fullbleed.webp';
import stepsImg from '../assets/images/inicio/home_tres_pasos.webp';
import srvPlataformaImg from '../assets/images/servicios/srv_plataforma_hidraulica.webp';
import srvAuxilioImg from '../assets/images/servicios/srv_auxilio_llanta.webp';
import srvRescateImg from '../assets/images/servicios/srv_rescate_subterraneo.webp';
import srvProvincialImg from '../assets/images/servicios/srv_traslado_provincial.webp';

export type ServiceCategory = 'todos' | 'remolque' | 'auxilio' | 'rescate';
export type ServiceId = 'plataforma' | 'auxilio' | 'rescate' | 'provincial';
export type VehicleId = 'moto' | 'auto' | 'suv' | 'pesado' | 'maquinaria' | 'carga';
export type ZoneId =
  | 'gye-norte'
  | 'gye-centro-sur'
  | 'samborondon'
  | 'salitre'
  | 'daule'
  | 'duran'
  | 'via-costa'
  | 'cantones'
  | 'provincial';

export interface ServiceDefinition {
  id: ServiceId;
  category: Exclude<ServiceCategory, 'todos'>;
  title: string;
  shortTitle: string;
  referenceLabel: string;
  baseRefPriceUsd: number;
  summary: string;
  includes: string[];
  image: string;
  imageAlt: string;
}

export interface VehicleDefinition {
  id: VehicleId;
  label: string;
  detail: string;
  refAdjustmentUsd: number;
}

export interface ZoneDefinition {
  id: ZoneId;
  name: string;
  areaHint: string;
  etaEstimate: string;
  refAdjustmentUsd: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  isDemoData: false,
  showPrices: false, // Cliente indicó: NO mostrar precios en la web (solo cotizar por WhatsApp)
  brandName: 'SERVIGRUAS',
  fullName: 'SERVIGRUAS — Rescate y Asistencia Vial',
  tagline: 'Rescate y Asistencia Vial',
  slogan: 'Conectamos destinos, movemos soluciones.',
  experienceYears: 5,
  fleetTotal: 3,
  fleetSimultaneous: 2,
  maxCapacityTons: 8,
  platformLengthMeters: 6,
  city: 'Alborada 3ra Etapa, Guayaquil',
  baseAddress: 'Alborada 3ra Etapa, Guayaquil, Ecuador',
  mapsUrl: 'https://maps.app.goo.gl/wEq5fzYxmhqm5DXg7',
  phoneDisplay: '099 748 5625',
  phoneRaw: '+593997485625',
  secondaryPhoneDisplay: '099 213 8340',
  secondaryPhoneRaw: '+593992138340',
  whatsapp: '593997485625',
  email: 'salazarfreire15@gmail.com',
  socials: {
    instagram: 'https://www.instagram.com/servigruas2026',
    instagramHandle: '@servigruas2026',
    tiktok: 'https://www.tiktok.com/@servigruas76',
    tiktokHandle: '@servigruas76',
  },
  hoursLabel: 'Emergencias 24/7 (incluye fines de semana y feriados)',
  etaDisclaimer:
    'Tiempo estimado en Guayaquil urbano: 20 a 30 min (sujeto a tráfico). Confirmación exacta y tarifa directa por WhatsApp.',
  paymentMethods: ['Efectivo', 'Transferencia bancaria'],
  longRouteDepositNote: 'Traslados interprovinciales requieren anticipo coordinado por WhatsApp.',
  mission:
    'Trabajamos para satisfacer las necesidades de nuestros clientes, construyendo relaciones basadas en la confianza y el compromiso en cada servicio.',
  vision:
    'Ser una empresa líder y referente en servicios de transporte, traslados de vehículos y maquinaria, reconocida por su excelencia, seguridad y eficiencia, fortaleciendo continuamente nuestra capacidad operativa y construyendo relaciones comerciales duraderas con nuestros clientes.',
  values: ['Seguridad', 'Puntualidad', 'Compromiso'],
  logoUrl: '/logo-servigruas.webp',
  heroImage: heroImg,
  stepsImage: stepsImg,
  fleetPhoto: '/fleet-photo.webp',
  developerCreditUrl: 'https://www.kindevsas.com/',
} as const;

export const FLEET_SPECS = [
  { label: 'Experiencia', value: '5 años', detail: 'Respaldo comprobado' },
  { label: 'Flota activa', value: '3 grúas', detail: '2 en turno simultáneo' },
  { label: 'Capacidad máx.', value: '8 toneladas', detail: 'Plataforma de 6 metros' },
  { label: 'Seguimiento', value: 'GPS en vivo', detail: 'Foto al cargar y entregar' },
] as const;

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'remolque', label: 'Remolque' },
  { id: 'auxilio', label: 'Auxilio Vial' },
  { id: 'rescate', label: 'Rescate / Rutas' },
];

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'plataforma',
    category: 'remolque',
    title: 'Grúas de Plataforma',
    shortTitle: 'Plataforma',
    referenceLabel: 'Cotización por WhatsApp',
    baseRefPriceUsd: 35,
    summary:
      'Traslado seguro en plataforma hidráulica (plancha) de 6 metros y hasta 8 toneladas, con patines para cajas electrónicas, autos sin dirección o llantas frenadas.',
    includes: [
      'Apto para autos automáticos, híbridos, eléctricos y deportivos bajos',
      'Anclaje con eslingas certificadas en 4 puntos',
      'Servicio con patines para cajas electrónicas y llantas frenadas',
      'Ubicación GPS en vivo y foto al cargar y entregar',
    ],
    image: srvPlataformaImg,
    imageAlt: 'Grúa de plataforma hidráulica SERVIGRUAS trasladando un vehículo en Guayaquil',
  },
  {
    id: 'auxilio',
    category: 'auxilio',
    title: 'Auxilio Vial Rápido',
    shortTitle: 'Auxilio Vial',
    referenceLabel: 'Asistencia 24/7',
    baseRefPriceUsd: 25,
    summary:
      'Atención en el sitio sin necesidad de remolque para resolver emergencias ligeras en Guayaquil y alrededores.',
    includes: [
      'Paso de corriente seguro 12V / 24V',
      'Cambio de llanta en vía o parqueadero',
      'Abastecimiento de combustible',
      'Cerrajería y apertura básica vehicular',
    ],
    image: srvAuxilioImg,
    imageAlt: 'Técnico de SERVIGRUAS brindando asistencia vial en vía urbana',
  },
  {
    id: 'rescate',
    category: 'rescate',
    title: 'Rescate y Siniestros',
    shortTitle: 'Rescate',
    referenceLabel: 'Atención especializada',
    baseRefPriceUsd: 60,
    summary:
      'Extracción controlada con winche para accidentes, volcamientos, cunetas, parqueaderos subterráneos y vehículos bloqueados.',
    includes: [
      'Extracción en accidentes, volcamientos, cunetas, lodo y atascamientos',
      'Acceso a parqueaderos subterráneos y maniobras con patines',
      'Señalización perimetral con conos y balizas ámbar',
      'Coordinación directa con aseguradoras y talleres',
    ],
    image: srvRescateImg,
    imageAlt: 'Unidad de rescate asistiendo un vehículo en parqueadero subterráneo con conos',
  },
  {
    id: 'provincial',
    category: 'rescate',
    title: 'Traslados Provinciales',
    shortTitle: 'Rutas Nacionales',
    referenceLabel: 'Cotizar según destino',
    baseRefPriceUsd: 75,
    summary:
      'Traslados programados o de emergencia desde Guayaquil hacia Santa Elena, Manabí, El Oro, Azuay, Los Ríos y otros cantones.',
    includes: [
      'Rutas hacia Salinas, Santa Elena, Machala, Manta, Cuenca y Portoviejo',
      'Cobertura en Balzar, Yaguachi, Nobol, Playas, Milagro y Ventanas',
      'Seguimiento GPS en tiempo real vía WhatsApp durante todo el trayecto',
      'Anticipo coordinado y factura electrónica disponible',
    ],
    image: srvProvincialImg,
    imageAlt: 'Grúa de plataforma trasladando una camioneta por carretera ecuatoriana',
  },
];

export const VEHICLE_TYPES: VehicleDefinition[] = [
  { id: 'moto', label: 'Motocicleta', detail: 'Estándar y alto cilindraje', refAdjustmentUsd: 0 },
  { id: 'auto', label: 'Auto / Sedán', detail: 'Automáticos, híbridos y eléctricos', refAdjustmentUsd: 0 },
  { id: 'suv', label: 'SUV / Camioneta', detail: '4x4, pick-up y doble cabina', refAdjustmentUsd: 0 },
  { id: 'pesado', label: 'Van / Pesado', detail: 'Furgones, camiones y buses', refAdjustmentUsd: 0 },
  { id: 'maquinaria', label: 'Maquinaria liviana', detail: 'Montacargas y minicargador', refAdjustmentUsd: 0 },
  { id: 'carga', label: 'Otras cargas', detail: 'Estructuras, pesca e industrial', refAdjustmentUsd: 0 },
];

export const ACCEPTED_CARGO_LIST = [
  'Motocicletas estándar y de alto cilindraje',
  'Autos, sedanes y hatchbacks',
  'Autos automáticos, híbridos y eléctricos',
  'SUVs y vehículos 4×4',
  'Camionetas doble cabina y pick-ups',
  'Vans, furgones y utilitarios livianos',
  'Deportivos, clásicos y autos muy bajos',
  'Vehículos pesados (camiones, buses, cabezales)',
  'Maquinaria liviana (montacargas, minicargador)',
  'Vehículos siniestrados, sin dirección o llantas frenadas',
  'Estructuras, equipos de pesca y productos industriales',
] as const;

export const COVERAGE_ZONES: ZoneDefinition[] = [
  {
    id: 'gye-norte',
    name: 'Guayaquil Norte',
    areaHint: 'Alborada, Sauces, Urdesa, Kennedy, Vía a Daule, Pascuales',
    etaEstimate: '20 a 30 min aprox. (confirmar por WhatsApp)',
    refAdjustmentUsd: 0,
  },
  {
    id: 'gye-centro-sur',
    name: 'Guayaquil Centro / Sur',
    areaHint: 'Malecón, 9 de Octubre, Centenario, Guasmo',
    etaEstimate: '20 a 30 min aprox. (confirmar por WhatsApp)',
    refAdjustmentUsd: 0,
  },
  {
    id: 'samborondon',
    name: 'Samborondón',
    areaHint: 'La Puntilla, Entre Ríos, Ciudad Celeste',
    etaEstimate: 'Confirmación por WhatsApp según tráfico',
    refAdjustmentUsd: 0,
  },
  {
    id: 'salitre',
    name: 'Salitre',
    areaHint: 'Cabecera cantonal, vías rurales y sectores cercanos',
    etaEstimate: 'Confirmación por WhatsApp según tráfico',
    refAdjustmentUsd: 0,
  },
  {
    id: 'daule',
    name: 'Daule',
    areaHint: 'La Aurora, Villa Club, El Dorado, La Joya, Casa Laguna',
    etaEstimate: 'Confirmación por WhatsApp según tráfico',
    refAdjustmentUsd: 0,
  },
  {
    id: 'duran',
    name: 'Durán',
    areaHint: 'El Recreo, Primavera, sector industrial',
    etaEstimate: 'Confirmación por WhatsApp según tráfico',
    refAdjustmentUsd: 0,
  },
  {
    id: 'via-costa',
    name: 'Vía a la Costa',
    areaHint: 'Ceibos, Puerto Azul, Chongón, Progreso',
    etaEstimate: 'Confirmación por WhatsApp según tráfico',
    refAdjustmentUsd: 0,
  },
  {
    id: 'cantones',
    name: 'Otros Cantones',
    areaHint: 'Balzar, Yaguachi, Nobol, Playas, Milagro, Ventanas',
    etaEstimate: 'Salida coordinada por WhatsApp',
    refAdjustmentUsd: 0,
  },
  {
    id: 'provincial',
    name: 'Rutas Provinciales',
    areaHint: 'Salinas, Santa Elena, Machala, Manta, Cuenca, Portoviejo',
    etaEstimate: 'Salida coordinada con anticipo',
    refAdjustmentUsd: 0,
  },
];

export const PROCESS_STEPS = [
  {
    label: 'Paso 1',
    title: 'Contacto inmediato',
    description: 'Llámanos o escríbenos por WhatsApp indicando el tipo de vehículo y qué sucedió.',
  },
  {
    label: 'Paso 2',
    title: 'Ubicación por GPS',
    description: 'Comparte tu pin o referencia exacta para ubicar la unidad disponible más cercana.',
  },
  {
    label: 'Paso 3',
    title: 'Despacho y resguardo',
    description: 'Confirmamos valor y tiempo estimado antes de salir, con GPS en vivo y foto al cargar y entregar.',
  },
] as const;

export const SAFETY_STANDARDS = [
  {
    title: 'Eslingas certificadas de 4 puntos',
    description: 'Anclaje firme sobre los neumáticos para proteger chasis, carrocería y suspensión.',
  },
  {
    title: 'Patines para ruedas bloqueadas',
    description:
      'Maniobra segura para cajas electrónicas, vehículos sin dirección o con llantas frenadas sin arrastre.',
  },
  {
    title: 'GPS en vivo y respaldo fotográfico',
    description: 'Compartimos ubicación GPS en vivo por WhatsApp junto con foto al cargar y al entregar.',
  },
  {
    title: 'Conos, balizas ámbar y facturación',
    description:
      'Señalización perimetral en vía y emisión de factura electrónica para empresas y aseguradoras.',
  },
] as const;

export const WAIT_SAFETY_TIPS = [
  'Enciende las luces de parqueo inmediatamente y mantén tu vehículo visible.',
  'Si estás en vía rápida, coloca el triángulo reflectivo a distancia segura.',
  'Permanece fuera de la calzada, detrás de la barrera o en un lugar iluminado.',
  'Ten a mano la dirección aproximada o punto de referencia para el operador.',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'feriados',
    question: '¿Atienden de madrugada, fines de semana y feriados?',
    answer:
      'Sí. Atendemos emergencias las 24 horas, los 7 días de la semana, incluyendo fines de semana y feriados en Guayaquil y alrededores.',
  },
  {
    id: 'requisitos',
    question: '¿Qué necesito tener listo al pedir una grúa?',
    answer:
      'Solo el modelo o tipo de vehículo (o carga), si las ruedas giran o están frenadas, tu ubicación (GPS o referencia) y el destino donde deseas trasladarlo.',
  },
  {
    id: 'automaticos',
    question: '¿Pueden trasladar autos automáticos, eléctricos o muy bajos?',
    answer:
      'Sí. Operamos plataformas hidráulicas (plancha) de 6 metros y hasta 8 toneladas con patines especiales para cajas electrónicas, autos sin dirección o con llantas frenadas, evitando todo arrastre.',
  },
  {
    id: 'calculo-valor',
    question: '¿Cómo se calcula el valor del servicio?',
    answer:
      'Cada servicio se cotiza directamente por WhatsApp o llamada según el tipo de vehículo o carga, maniobra requerida (por ejemplo uso de patines o winche), sector de recogida y distancia al destino. Siempre confirmamos el valor antes de despachar.',
  },
  {
    id: 'factura',
    question: '¿Emiten factura para empresas o reembolso de seguro?',
    answer:
      'Sí, emitimos facturación electrónica para empresas, particulares y trámites con aseguradoras.',
  },
  {
    id: 'pagos',
    question: '¿Qué medios de pago aceptan?',
    answer:
      'Aceptamos efectivo y transferencia bancaria inmediata. Para traslados interprovinciales (rutas largas) se solicita un anticipo previo coordinado por WhatsApp.',
  },
];
