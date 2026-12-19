import { Banknote, FileText, ShieldCheck } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { QuickDispatchWidget } from '../components/QuickDispatchWidget';
import { VehicleCategoriesBand } from '../components/VehicleCategoriesBand';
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

      <section className="border-t border-slate-200 bg-white py-16 text-[#07193B] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {TRANSPARENCY_ITEMS.map(({ icon: Icon, title, description }, idx) => (
              <ScrollReveal
                key={title}
                delay={idx * 0.08}
                className="group border-t-2 border-[#0D4EDB]/20 pt-6 transition-colors duration-300 hover:border-[#F5B82E]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07193B] text-[#FFD966] shadow-[0_12px_24px_-10px_rgba(7,25,59,0.5)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold text-[#06183A]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <VehicleCategoriesBand />
    </>
  );
}
