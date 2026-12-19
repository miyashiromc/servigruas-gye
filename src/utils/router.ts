export type PageId = 'inicio' | 'servicios' | 'como-funciona' | 'tarifas' | 'contacto';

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
    href: '#/inicio',
    title: 'Servicio de Grúas en Guayaquil 24/7 | SERVIGRUAS',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    shortLabel: 'Servicios',
    href: '#/servicios',
    title: 'Servicios de Grúa y Auxilio Vial | SERVIGRUAS',
  },
  {
    id: 'como-funciona',
    label: 'Cómo Funciona',
    shortLabel: '3 Pasos',
    href: '#/como-funciona',
    title: 'Cómo Funciona y Seguridad | SERVIGRUAS',
  },
  {
    id: 'tarifas',
    label: 'Tarifas',
    shortLabel: 'Tarifas',
    href: '#/tarifas',
    title: 'Tarifas y Cotizador Express | SERVIGRUAS',
  },
  {
    id: 'contacto',
    label: 'Contacto',
    shortLabel: 'Contacto',
    href: '#/contacto',
    title: 'Contacto y Cobertura 24/7 | SERVIGRUAS',
  },
] as const;

const VALID_IDS = new Set<PageId>(PAGE_ROUTES.map((r) => r.id));

export function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (VALID_IDS.has(cleaned as PageId)) {
    return cleaned as PageId;
  }
  // Legacy alias mapping
  if (cleaned === 'cotizador') return 'tarifas';
  if (cleaned === 'faq' || cleaned === 'protocolo') return 'como-funciona';
  if (cleaned === 'cobertura' || cleaned === 'zonas') return 'contacto';
  return 'inicio';
}

export function buildPageHash(pageId: PageId): string {
  return `#/${pageId}`;
}

export function getPageTitle(pageId: PageId): string {
  return PAGE_ROUTES.find((r) => r.id === pageId)?.title ?? PAGE_ROUTES[0].title;
}
