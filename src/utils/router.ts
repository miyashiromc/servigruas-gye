export type PageId = 'inicio' | 'servicios' | 'cobertura' | 'cotizar' | 'contacto';

export interface RouteDefinition {
  id: PageId;
  label: string;
  shortLabel: string;
  href: string;
  title: string;
}

export const PAGE_ROUTES: readonly RouteDefinition[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    shortLabel: 'Inicio',
    href: '/',
    title: 'SERVIGRUAS — Grúas y Auxilio Vial 24/7 en Guayaquil',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    shortLabel: 'Servicios',
    href: '/servicios',
    title: 'Servicios y Flota | SERVIGRUAS Guayaquil',
  },
  {
    id: 'cobertura',
    label: 'Cobertura',
    shortLabel: 'Cobertura',
    href: '/cobertura',
    title: 'Zonas de Cobertura y Rutas | SERVIGRUAS Guayaquil',
  },
  {
    id: 'cotizar',
    label: 'Cotizar',
    shortLabel: 'Cotizar',
    href: '/cotizar',
    title: 'Cotizar Grúa por WhatsApp | SERVIGRUAS',
  },
  {
    id: 'contacto',
    label: 'Contacto',
    shortLabel: 'Contacto',
    href: '/contacto',
    title: 'Contacto y Ubicación 24/7 | SERVIGRUAS',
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
