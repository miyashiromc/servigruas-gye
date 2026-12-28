import {
  BUSINESS,
  COVERAGE_ZONES,
  SERVICES,
  VEHICLE_TYPES,
  type ServiceCategory,
  type ServiceDefinition,
  type ServiceId,
  type VehicleId,
  type ZoneId,
} from '../config/business';

export interface GpsCoords {
  latitude: number;
  longitude: number;
}

export interface EmergencyDispatchInput {
  serviceId: ServiceId;
  vehicleId: VehicleId;
  zoneId: ZoneId;
  coords?: GpsCoords | null;
  note?: string;
}

export interface ReferenceQuote {
  serviceTitle: string;
  vehicleLabel: string;
  zoneName: string;
  etaEstimate: string;
  referenceUsd: number;
  label: string;
}

export interface QuickContactValues {
  name: string;
  phone: string;
  location: string;
  note: string;
  gotcha: string;
}

export interface QuickContactValidation {
  valid: boolean;
  isBot: boolean;
  errors: Partial<Record<'name' | 'phone' | 'location', string>>;
}

export function filterServices(
  services: readonly ServiceDefinition[],
  category: ServiceCategory
): ServiceDefinition[] {
  if (category === 'todos') {
    return [...services];
  }
  return services.filter((item) => item.category === category);
}

export function formatGpsMapsUrl(coords: GpsCoords): string {
  const lat = Number(coords.latitude.toFixed(6));
  const lng = Number(coords.longitude.toFixed(6));
  return `https://maps.google.com/?q=${lat},${lng}`;
}

export function getReferenceQuote(
  serviceId: ServiceId,
  vehicleId: VehicleId,
  zoneId: ZoneId
): ReferenceQuote {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const vehicle = VEHICLE_TYPES.find((v) => v.id === vehicleId) ?? VEHICLE_TYPES[1];
  const zone = COVERAGE_ZONES.find((z) => z.id === zoneId) ?? COVERAGE_ZONES[0];

  const vehicleAdj =
    service.id === 'auxilio'
      ? Math.max(0, Math.round(vehicle.refAdjustmentUsd * 0.5))
      : vehicle.refAdjustmentUsd;

  const referenceUsd = Math.max(15, service.baseRefPriceUsd + vehicleAdj + zone.refAdjustmentUsd);

  return {
    serviceTitle: service.title,
    vehicleLabel: vehicle.label,
    zoneName: zone.name,
    etaEstimate: zone.etaEstimate,
    referenceUsd,
    label: `Ref. ~$${referenceUsd} USD*`,
  };
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = BUSINESS.whatsapp): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildEmergencyWhatsAppMessage(input: EmergencyDispatchInput): string {
  const quote = getReferenceQuote(input.serviceId, input.vehicleId, input.zoneId);
  const lines = [
    'Hola SERVIGRUAS, necesito asistencia vial:',
    `• Servicio: ${quote.serviceTitle}`,
    `• Vehículo / carga: ${quote.vehicleLabel}`,
    `• Sector / ruta: ${quote.zoneName}`,
  ];

  if (BUSINESS.showPrices) {
    lines.push(`• Valor referencial web: ~$${quote.referenceUsd} USD (por confirmar)`);
  }

  if (input.coords) {
    lines.push(`• Ubicación GPS: ${formatGpsMapsUrl(input.coords)}`);
  }

  const trimmedNote = input.note?.trim();
  if (trimmedNote) {
    lines.push(`• Referencia / detalle: ${trimmedNote}`);
  }

  lines.push('¿Me confirman disponibilidad, tiempo estimado de llegada y cotización?');
  return lines.join('\n');
}

export function buildQuickDispatchUrl(input: EmergencyDispatchInput): string {
  return buildWhatsAppUrl(buildEmergencyWhatsAppMessage(input));
}

export function validateQuickContact(values: QuickContactValues): QuickContactValidation {
  if (values.gotcha.trim().length > 0) {
    return { valid: false, isBot: true, errors: {} };
  }

  const errors: Partial<Record<'name' | 'phone' | 'location', string>> = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Ingresa tu nombre.';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 13) {
    errors.phone = 'Ingresa un teléfono o WhatsApp válido.';
  }

  if (values.location.trim().length < 5) {
    errors.location = 'Indica una calle, sector o referencia.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isBot: false,
    errors,
  };
}
