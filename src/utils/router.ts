export type PageId = 'inicio' | 'servicios' | 'cobertura' | 'cotizar' | 'contacto';

export interface RouteDefinition {
  id: PageId;
  label: string;
  shortLabel: string;
  href: string;
  title: string;
  description: string;
}

export const PAGE_ROUTES: readonly RouteDefinition[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    shortLabel: 'Inicio',
    href: '/',
    title: 'Grúas en Guayaquil 24/7 | SERVIGRUAS — Plataforma y Auxilio Vial',
    description:
      'SERVIGRUAS — Grúas en Guayaquil 24/7. Plataforma hidráulica hasta 8 ton, rescate subterráneo con patines y auxilio vial inmediato desde Alborada hacia todo Ecuador.',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    shortLabel: 'Servicios',
    href: '/servicios',
    title: 'Servicios de Grúas y Flota en Guayaquil | SERVIGRUAS 24/7',
    description:
      '3 grúas de plataforma hidráulica hasta 8 toneladas en Guayaquil: remolque sin arrastre, auxilio vial, rescate con patines y traslados interprovinciales.',
  },
  {
    id: 'cobertura',
    label: 'Cobertura',
    shortLabel: 'Cobertura',
    href: '/cobertura',
    title: 'Cobertura de Grúas en Guayaquil, Samborondón y Ecuador | SERVIGRUAS',
    description:
      'Despacho inmediato 24/7 en Guayaquil (Norte, Centro, Sur, Alborada, Vía a la Costa), Samborondón, Durán, Daule y rutas a todo el Ecuador.',
  },
  {
    id: 'cotizar',
    label: 'Cotizar',
    shortLabel: 'Cotizar',
    href: '/cotizar',
    title: 'Cotizar Grúa en Guayaquil por WhatsApp 24/7 | SERVIGRUAS',
    description:
      'Cotiza tu grúa de plataforma o auxilio vial en Guayaquil en segundos por WhatsApp. Confirmación exacta de tarifa y tiempo de llegada antes de despachar.',
  },
  {
    id: 'contacto',
    label: 'Contacto',
    shortLabel: 'Contacto',
    href: '/contacto',
    title: 'Contacto y Despacho de Grúas 24/7 en Guayaquil | SERVIGRUAS',
    description:
      'Contáctanos 24/7 al +593 99 748 5625 o WhatsApp desde Alborada 3ra Etapa, Guayaquil. Síguenos en Instagram @servigruas2026 y TikTok @servigruas76.',
  },
] as const;

const VALID_IDS = new Set<PageId>(PAGE_ROUTES.map((r) => r.id));

export function parsePageFromHash(hash: string, pathname = ''): PageId {
  const fromHash = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').split('/')[0].trim().toLowerCase();
  const cleaned = fromHash || fromPath;
  if (VALID_IDS.has(cleaned as PageId)) {
    return cleaned as PageId;
  }
  // Legacy alias mapping
  if (cleaned === 'tarifas' || cleaned === 'cotizador') return 'cotizar';
  if (
    cleaned === 'como-funciona' ||
    cleaned === 'proceso' ||
    cleaned === 'zonas' ||
    cleaned === 'protocolo'
  ) {
    return 'cobertura';
  }
  if (cleaned === 'nosotros' || cleaned === 'faq') return 'servicios';
  return 'inicio';
}

export function buildPageHash(pageId: PageId): string {
  return pageId === 'inicio' ? '/' : `/${pageId}`;
}

export function getPageTitle(pageId: PageId): string {
  return PAGE_ROUTES.find((r) => r.id === pageId)?.title ?? PAGE_ROUTES[0].title;
}
