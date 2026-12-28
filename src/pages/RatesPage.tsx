import { ArrowUpRight, Banknote, FileText, ShieldCheck } from 'lucide-react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { QuickDispatchWidget } from '../components/QuickDispatchWidget';
import { ScrollReveal } from '../components/MotionPrimitives';
import type { ServiceId, VehicleId, ZoneId } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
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

const REFERENCE_TABLE = [
  { vehicle: 'Motocicleta', urbano: '$25', nocturno: '$35', provincia: 'Desde $55' },
  { vehicle: 'Auto / Sedán', urbano: '$35', nocturno: '$45', provincia: 'Desde $75' },
  { vehicle: 'SUV / 4×4', urbano: '$40', nocturno: '$50', provincia: 'Desde $85' },
  { vehicle: 'Camioneta / Van', urbano: '$45', nocturno: '$55', provincia: 'Desde $95' },
  { vehicle: 'Deportivo / Bajo', urbano: '$50', nocturno: '$60', provincia: 'Cotizar' },
  { vehicle: 'Maquinaria Liviana', urbano: 'Cotizar', nocturno: 'Cotizar', provincia: 'Cotizar' },
] as const;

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

      {/* Dedicated Clean Reference Pricing Matrix (unique to RatesPage, zero box-in-box) */}
      <section className="bg-white py-16 text-[#07193B] sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
                Guía Rápida
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#06183A] sm:text-3xl">
                Tarifario referencial por tipo de vehículo
              </h2>
            </div>
            <p className="font-mono text-[11px] text-slate-500">
              *Incluye primeros 5 km base en área urbana.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#06183A] font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  <th className="py-3 pr-4">Vehículo</th>
                  <th className="py-3 px-4">Urbano Diurno</th>
                  <th className="py-3 px-4">Nocturno</th>
                  <th className="py-3 px-4">Interprovincial</th>
                  <th className="py-3 pl-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-[14.5px]">
                {REFERENCE_TABLE.map((row) => (
                  <tr
                    key={row.vehicle}
                    className="transition-colors hover:bg-[#F4F7FC]"
                  >
                    <td className="py-4 pr-4 font-display font-bold text-[#06183A]">
                      {row.vehicle}
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold tabular-nums text-[#0D4EDB]">
                      {row.urbano}
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold tabular-nums text-slate-700">
                      {row.nocturno}
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold tabular-nums text-slate-700">
                      {row.provincia}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <a
                        href={buildWhatsAppUrl(
                          `Hola SERVIGRUAS, quiero cotizar traslado para: ${row.vehicle}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#0D4EDB] hover:text-[#06183A]"
                      >
                        Cotizar
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 grid gap-10 border-t border-slate-200 pt-12 md:grid-cols-3 md:gap-12">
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
    </>
  );
}
