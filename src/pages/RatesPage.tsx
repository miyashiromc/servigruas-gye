import { Banknote, FileText, ShieldCheck } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { QuickDispatchWidget } from '../components/QuickDispatchWidget';
import { ScrollReveal } from '../components/MotionPrimitives';
import type { ServiceId, VehicleId, ZoneId } from '../config/business';
import type { PageId } from '../utils/router';

interface RatesPageProps {
  selectedServiceId: ServiceId;
  selectedVehicleId: VehicleId;
  selectedZoneId: ZoneId;
  onChangeService: (id: ServiceId) => void;
  onChangeVehicle: (id: VehicleId) => void;
  onChangeZone: (id: ZoneId) => void;
  onNavigate: (pageId: PageId) => void;
}

const TRANSPARENCY_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Precio confirmado antes de salir',
    description:
      'Nunca enviamos una unidad sin confirmar contigo el valor exacto por llamada o WhatsApp. Cero sorpresas al llegar.',
  },
  {
    icon: Banknote,
    title: 'Efectivo y transferencia inmediata',
    description:
      'Aceptamos pagos en efectivo y transferencias bancarias directas al finalizar el traslado o asistencia en vía.',
  },
  {
    icon: FileText,
    title: 'Facturación electrónica',
    description:
      'Emitimos factura para empresas, flotas comerciales y trámites de reembolso ante tu compañía aseguradora.',
  },
] as const;

export function RatesPage({
  selectedServiceId,
  selectedVehicleId,
  selectedZoneId,
  onChangeService,
  onChangeVehicle,
  onChangeZone,
  onNavigate,
}: RatesPageProps) {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Tarifas Claras · Sin Letras Pequeñas"
        title="Tarifas y"
        accentWord="Cotizador Express"
        description="Obtén un valor referencial al instante según tipo de vehículo, servicio, sector de recogida y distancia aproximada en kilómetros."
        breadcrumb="Tarifas"
        onNavigate={onNavigate}
      />

      <QuickDispatchWidget
        selectedServiceId={selectedServiceId}
        selectedVehicleId={selectedVehicleId}
        selectedZoneId={selectedZoneId}
        onChangeService={onChangeService}
        onChangeVehicle={onChangeVehicle}
        onChangeZone={onChangeZone}
      />

      <section className="border-t border-slate-200 bg-white py-20 text-[#07193B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {TRANSPARENCY_ITEMS.map(({ icon: Icon, title, description }, idx) => (
              <ScrollReveal
                key={title}
                delay={idx * 0.08}
                className="rounded-3xl border border-slate-200/80 bg-[#F6F8FC] p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07193B] text-[#FFD966]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#06183A]">{title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
