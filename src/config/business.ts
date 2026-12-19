/**
 * Configuración centralizada editable de SERVIGRUAS.
 * Reemplaza los valores marcados con DEMO_PLACEHOLDER por los datos reales del cliente.
 */
import heroImg from '../assets/images/hero_tow_truck_1797657808264.webp';
import stepsImg from '../assets/images/steps_tow_truck_1797657810914.webp';
import roadsideImg from '../assets/images/service_roadside_1797657808891.webp';
import rescueImg from '../assets/images/service_rescue_1797657809264.webp';
import provincialImg from '../assets/images/service_provincial_1797657810994.webp';

export type ServiceCategory = 'todos' | 'remolque' | 'auxilio' | 'rescate';
export type ServiceId = 'plataforma' | 'auxilio' | 'rescate' | 'provincial';
export type VehicleId = 'moto' | 'auto' | 'suv' | 'pesado';
export type ZoneId =
  | 'gye-norte'
  | 'gye-centro-sur'
  | 'samborondon'
  | 'daule'
  | 'duran'
  | 'via-costa'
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
  isDemoData: true,
  brandName: 'SERVIGRUAS',
  tagline: 'Rescate y Asistencia Vial',
  city: 'Guayaquil, Ecuador',
  logoUrl: '/logo-servigruas.webp',
  // DEMO_PLACEHOLDER: confirmar teléfono real de atención 24/7
  phoneDisplay: '099 123 4567',
  phoneRaw: '+593991234567',
  // DEMO_PLACEHOLDER: confirmar número real de WhatsApp (formato internacional sin +)
  whatsapp: '593991234567',
  // DEMO_PLACEHOLDER: confirmar correo comercial del cliente
  email: 'contacto@servigruas.com.ec',
  // DEMO_PLACEHOLDER: confirmar enlaces reales de redes sociales del cliente
  socials: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    tiktok: 'https://www.tiktok.com/',
  },
  // DEMO_PLACEHOLDER: confirmar rango real promedio de llegada con operaciones
  etaDisclaimer: 'Tiempo estimado sujeto a tráfico y ubicación exacta (confirmación inmediata por WhatsApp).',
  heroImage: heroImg,
  stepsImage: stepsImg,
  fleetPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_12.12.51_AM_2508182f.jpeg',
  developerCreditUrl: 'https://www.kindevsas.com/',
} as const;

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
    referenceLabel: 'Ref. desde $35*',
    baseRefPriceUsd: 35,
    summary:
      'Traslado en plataforma hidráulica sin arrastre para autos, SUVs, camionetas y vehículos bajos.',
    includes: [
      'Carga de ángulo bajo para sedanes y deportivos',
      'Anclaje con eslingas certificadas en 4 ruedas',
      'Apto para cajas automáticas, 4x4 y eléctricos',
    ],
    image: heroImg,
    imageAlt: 'Grúa de plataforma hidráulica trasladando un sedán por puente costero de Guayaquil',
  },
  {
    id: 'auxilio',
    category: 'auxilio',
    title: 'Auxilio Vial Rápido',
    shortTitle: 'Auxilio Vial',
    referenceLabel: 'Ref. desde $20*',
    baseRefPriceUsd: 20,
    summary:
      'Asistencia en sitio para batería descargada, cambio de llanta, falta de combustible o apertura.',
    includes: [
      'Paso de corriente seguro 12V / 24V',
      'Cambio de neumático con herramienta hidráulica',
      'Abastecimiento de combustible y cerrajería básica',
    ],
    image: roadsideImg,
    imageAlt: 'Técnico brindando asistencia de batería en vía urbana',
  },
  {
    id: 'rescate',
    category: 'rescate',
    title: 'Rescate y Siniestros',
    shortTitle: 'Rescate',
    referenceLabel: 'Cotización directa*',
    baseRefPriceUsd: 60,
    summary:
      'Extracción controlada en accidentes, cunetas, parqueaderos subterráneos y vías intercantonales.',
    includes: [
      'Winche de arrastre controlado para terrenos complejos',
      'Señalización perimetral con conos y balizas ámbar',
      'Coordinación de entrega con taller o aseguradora',
    ],
    image: rescueImg,
    imageAlt: 'Unidad de rescate asistiendo un vehículo en autopista con conos de seguridad',
  },
  {
    id: 'provincial',
    category: 'rescate',
    title: 'Traslados Provinciales',
    shortTitle: 'Rutas Nacionales',
    referenceLabel: 'Tarifa acordada*',
    baseRefPriceUsd: 75,
    summary:
      'Envío programado o de emergencia desde Guayaquil hacia Santa Elena, Manabí, Azuay, El Oro y Sierra.',
    includes: [
      'Valor confirmado antes de iniciar el trayecto',
      'Seguimiento de ruta vía WhatsApp en tiempo real',
      'Custodia de unidad de puerta a puerta',
    ],
    image: provincialImg,
    imageAlt: 'Grúa de plataforma trasladando una SUV por carretera ecuatoriana',
  },
];

export const VEHICLE_TYPES: VehicleDefinition[] = [
  { id: 'moto', label: 'Motocicleta', detail: 'Anclaje vertical', refAdjustmentUsd: -5 },
  { id: 'auto', label: 'Auto / Sedán', detail: 'Hasta 1.6 ton', refAdjustmentUsd: 0 },
  { id: 'suv', label: 'SUV / Camioneta', detail: '4x4 o doble cabina', refAdjustmentUsd: 10 },
  { id: 'pesado', label: 'Furgón / Liviano', detail: 'Vans y carga menor', refAdjustmentUsd: 30 },
];

// DEMO_PLACEHOLDER: confirmar tiempos promedio y recargos referenciales por sector
export const COVERAGE_ZONES: ZoneDefinition[] = [
  {
    id: 'gye-norte',
    name: 'Guayaquil Norte',
    areaHint: 'Alborada, Sauces, Urdesa, Kennedy, Vía a Daule',
    etaEstimate: 'Según tráfico (prioridad local)',
    refAdjustmentUsd: 0,
  },
  {
    id: 'gye-centro-sur',
    name: 'Guayaquil Centro / Sur',
    areaHint: 'Malecón, 9 de Octubre, Centenario, Las Esclusas, Guasmo',
    etaEstimate: 'Según tráfico (prioridad local)',
    refAdjustmentUsd: 0,
  },
  {
    id: 'samborondon',
    name: 'Samborondón',
    areaHint: 'La Puntilla, Entre Ríos, Ciudad Celeste, Plaza Lagos',
    etaEstimate: 'Coordinación inmediata',
    refAdjustmentUsd: 8,
  },
  {
    id: 'daule',
    name: 'Daule',
    areaHint: 'La Aurora, Villa Club, El Dorado, La Joya',
    etaEstimate: 'Coordinación inmediata',
    refAdjustmentUsd: 10,
  },
  {
    id: 'duran',
    name: 'Durán',
    areaHint: 'Unidad Nacional, El Recreo, Primavera, sector industrial',
    etaEstimate: 'Coordinación inmediata',
    refAdjustmentUsd: 8,
  },
  {
    id: 'via-costa',
    name: 'Vía a la Costa',
    areaHint: 'Ceibos, Puerto Azul, Chongón, Progreso',
    etaEstimate: 'Despacho en ruta',
    refAdjustmentUsd: 12,
  },
  {
    id: 'provincial',
    name: 'Rutas Provinciales',
    areaHint: 'Salinas, Santa Elena, Machala, Manta, Cuenca, Quito',
    etaEstimate: 'Salida coordinada',
    refAdjustmentUsd: 20,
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
    description: 'Confirmamos valor y tiempo estimado antes de salir, con seguimiento hasta tu destino.',
  },
] as const;

export const SAFETY_STANDARDS = [
  {
    title: 'Anclaje seguro de 4 puntos',
    description: 'Eslingas certificadas sobre los neumáticos para evitar marcas en chasis o suspensión.',
  },
  {
    title: 'Plataforma hidráulica sin arrastre',
    description: 'Protegemos transmisiones automáticas, tracción integral y vehículos eléctricos.',
  },
  {
    title: 'Comunicación en tiempo real',
    description: 'Contacto directo con el operador asignado desde la salida hasta la entrega final.',
  },
  {
    title: 'Valor claro y factura',
    description: 'Acordamos la tarifa antes del despacho. Emisión de comprobante electrónico disponible.',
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
      'Sí. Nuestro despacho de emergencia opera las 24 horas, los 7 días de la semana, incluyendo feriados nacionales y locales en Guayaquil y alrededores.',
  },
  {
    id: 'requisitos',
    question: '¿Qué necesito tener listo al pedir una grúa?',
    answer:
      'Solo el modelo o tipo de vehículo, si las ruedas giran con normalidad o están bloqueadas, tu ubicación (GPS o referencia) y el destino donde deseas trasladarlo.',
  },
  {
    id: 'automaticos',
    question: '¿Pueden trasladar autos automáticos, eléctricos o muy bajos?',
    answer:
      'Sí. Utilizamos plataformas hidráulicas de ángulo bajo con patines de apoyo cuando es necesario, evitando cualquier arrastre que dañe la caja o la batería.',
  },
  {
    id: 'calculo-valor',
    question: '¿Cómo se calcula el valor del servicio?',
    answer:
      'Depende del tipo de vehículo, servicio requerido, sector de recogida y distancia al destino. Los montos mostrados en la web son referenciales; siempre confirmamos el valor exacto por WhatsApp o llamada antes de despachar.',
  },
  {
    id: 'factura',
    question: '¿Emiten factura para empresas o reembolso de seguro?',
    answer:
      'Sí, coordinamos facturación electrónica con tus datos o los de tu empresa para trámites contables o presentaciones ante tu aseguradora.',
  },
  {
    id: 'pagos',
    question: '¿Qué medios de pago aceptan?',
    answer:
      'Aceptamos efectivo y transferencia bancaria inmediata en el momento del servicio (consulta disponibilidad de otros medios al confirmar tu orden).',
  },
];
