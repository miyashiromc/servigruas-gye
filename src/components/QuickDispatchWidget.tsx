import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Crosshair,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Sun,
} from 'lucide-react';
import {
  BUSINESS,
  COVERAGE_ZONES,
  SERVICES,
  VEHICLE_TYPES,
  type ServiceId,
  type VehicleId,
  type ZoneId,
} from '../config/business';
import {
  buildQuickDispatchUrl,
  buildWhatsAppUrl,
  getReferenceQuote,
  validateQuickContact,
  type GpsCoords,
} from '../utils/dispatch';
import { ScrollReveal } from './MotionPrimitives';

interface QuickDispatchWidgetProps {
  selectedServiceId: ServiceId;
  selectedVehicleId: VehicleId;
  selectedZoneId: ZoneId;
  onChangeService: (id: ServiceId) => void;
  onChangeVehicle: (id: VehicleId) => void;
  onChangeZone: (id: ZoneId) => void;
}

export function QuickDispatchWidget({
  selectedServiceId,
  selectedVehicleId,
  selectedZoneId,
  onChangeService,
  onChangeVehicle,
  onChangeZone,
}: QuickDispatchWidgetProps) {
  const [distanceKm, setDistanceKm] = useState(8);
  const [isNight, setIsNight] = useState(false);
  const [coords, setCoords] = useState<GpsCoords | null>(null);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [showOrderForm, setShowOrderForm] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'name' | 'phone' | 'location', string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const baseQuote = useMemo(
    () => getReferenceQuote(selectedServiceId, selectedVehicleId, selectedZoneId),
    [selectedServiceId, selectedVehicleId, selectedZoneId]
  );

  const extraKmCost = Math.max(0, distanceKm - 5) * 2;
  const nightSurcharge = isNight ? 10 : 0;
  const totalEstimatedUsd = baseQuote.referenceUsd + extraKmCost + nightSurcharge;
  const sliderPct = Math.round(((distanceKm - 1) / 59) * 100);

  const dispatchNote = `${distanceKm} km aprox. · Horario ${isNight ? 'nocturno' : 'diurno'}${
    note.trim() ? ` · ${note.trim()}` : ''
  }`;

  const whatsappUrl = buildQuickDispatchUrl({
    serviceId: selectedServiceId,
    vehicleId: selectedVehicleId,
    zoneId: selectedZoneId,
    coords,
    note: dispatchNote,
  });

  const handleCaptureGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('error');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setGpsStatus('ready');
      },
      () => setGpsStatus('error'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleOrderSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateQuickContact({ name, phone, location, note, gotcha });
    if (validation.isBot) return;
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    const message = [
      'Hola SERVIGRUAS, envío solicitud de despacho:',
      `• Cliente: ${name.trim()}`,
      `• Teléfono: ${phone.trim()}`,
      `• Servicio: ${baseQuote.serviceTitle}`,
      `• Vehículo: ${baseQuote.vehicleLabel}`,
      `• Sector: ${baseQuote.zoneName}`,
      `• Ubicación: ${location.trim()}`,
      `• Distancia / Horario: ${distanceKm} km · ${isNight ? 'Nocturno' : 'Diurno'}`,
      `• Referencia estimada: ~$${totalEstimatedUsd} USD (por confirmar)`,
      coords ? `• GPS: https://maps.google.com/?q=${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}` : null,
      note.trim() ? `• Nota: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="cotizador"
      className="bg-alabaster-mesh relative scroll-mt-[74px] overflow-hidden py-20 text-[#07193B] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D4EDB]">
            Tarifas Transparentes · Cotizador Express
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#06183A]">
            Calcula tu estimado en segundos.
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
            Elige servicio, vehículo y distancia aproximada para abrir WhatsApp con tu orden lista
            al instante.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Crisp controls on light alabaster */}
          <ScrollReveal direction="right" className="space-y-9 lg:col-span-7">
            <div>
              <span className="mb-3.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                01 · Tipo de servicio
              </span>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SERVICES.map((service) => {
                  const active = service.id === selectedServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onChangeService(service.id)}
                      className={`flex flex-col items-start rounded-2xl border px-4 py-4 text-left transition-all duration-200 ${
                        active
                          ? 'border-[#07193B] bg-gradient-to-br from-[#07193B] to-[#0D4EDB] text-white shadow-[0_14px_30px_-14px_rgba(13,78,219,0.65)]'
                          : 'border-slate-200 bg-white text-[#07193B] hover:border-[#0D4EDB]/40 hover:shadow-md'
                      }`}
                    >
                      <span className="font-display text-[14px] font-bold leading-tight">
                        {service.shortTitle}
                      </span>
                      <span
                        className={`mt-1.5 font-mono text-[10.5px] ${
                          active ? 'text-[#FFE07D]' : 'text-slate-500'
                        }`}
                      >
                        Ref. ${service.baseRefPriceUsd}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-3.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                02 · Tipo de vehículo
              </span>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {VEHICLE_TYPES.map((vehicle) => {
                  const active = vehicle.id === selectedVehicleId;
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() => onChangeVehicle(vehicle.id)}
                      className={`flex flex-col items-start rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                        active
                          ? 'border-[#F5B82E] bg-gradient-to-br from-[#FFE07D] to-[#F5B82E] text-[#06132B] shadow-[0_12px_26px_-12px_rgba(245,184,46,0.65)]'
                          : 'border-slate-200 bg-white text-[#07193B] hover:border-[#F5B82E]'
                      }`}
                    >
                      <span className="font-display text-[13.5px] font-bold leading-tight">
                        {vehicle.label}
                      </span>
                      <span
                        className={`mt-1 text-[11.5px] ${
                          active ? 'text-[#06132B]/75' : 'text-slate-500'
                        }`}
                      >
                        {vehicle.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-3.5 block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                03 · Sector o ruta de recogida
              </span>
              <div className="flex flex-wrap gap-2">
                {COVERAGE_ZONES.map((zone) => {
                  const active = zone.id === selectedZoneId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => onChangeZone(zone.id)}
                      className={`rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-all duration-200 ${
                        active
                          ? 'border-[#07193B] bg-[#07193B] text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#0D4EDB]/50 hover:text-[#0D4EDB]'
                      }`}
                    >
                      {zone.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-8 border-t border-slate-200 pt-7 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-7">
                <div className="mb-3 flex items-baseline justify-between">
                  <label
                    htmlFor="distance-range"
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]"
                  >
                    04 · Distancia estimada
                  </label>
                  <span className="font-mono text-[17px] font-bold text-[#07193B] tabular-nums">
                    {distanceKm} km
                  </span>
                </div>
                <input
                  id="distance-range"
                  type="range"
                  min={1}
                  max={60}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0D4EDB 0%, #F5B82E ${sliderPct}%, #CBD5E1 ${sliderPct}%, #CBD5E1 100%)`,
                  }}
                  className="gauge-slider h-1 w-full rounded-full accent-[#F5B82E]"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>1 km</span>
                  <span>Incluye 5 km base</span>
                  <span>60 km</span>
                </div>
              </div>

              <div className="sm:col-span-5">
                <span className="mb-3 block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D4EDB]">
                  Horario
                </span>
                <div className="inline-flex w-full rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setIsNight(false)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-semibold transition-all ${
                      !isNight
                        ? 'bg-[#07193B] text-white'
                        : 'text-slate-600 hover:text-[#07193B]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Diurno
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNight(true)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-semibold transition-all ${
                      isNight
                        ? 'bg-gradient-to-r from-[#07193B] to-[#0D4EDB] text-[#FFE07D]'
                        : 'text-slate-600 hover:text-[#07193B]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Nocturno
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCaptureGps}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D4EDB] underline decoration-[#0D4EDB]/35 underline-offset-4 transition-colors hover:text-[#07193B]"
              >
                <Crosshair className="h-4 w-4 text-[#D49310]" aria-hidden="true" />
                {gpsStatus === 'loading' && 'Obteniendo coordenadas...'}
                {gpsStatus === 'ready' && 'Ubicación GPS adjuntada al mensaje'}
                {gpsStatus === 'error' && 'No se pudo obtener GPS (escribe tu referencia)'}
                {gpsStatus === 'idle' && 'Adjuntar mi ubicación GPS actual (opcional)'}
              </button>
              {coords && (
                <span className="font-mono text-[11px] font-semibold text-emerald-700">
                  {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
                </span>
              )}
            </div>
          </ScrollReveal>

          {/* RIGHT: Signature Royal Navy Luxury Summary Ticket */}
          <aside className="rounded-[2rem] bg-gradient-to-br from-[#071B42] via-[#061533] to-[#040E22] p-7 text-white shadow-[0_32px_70px_-24px_rgba(4,14,34,0.65)] sm:p-9 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-blue-200/15 pb-5">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FFE07D]">
                Resumen de Despacho
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Disponible
              </span>
            </div>

            <dl className="mt-6 space-y-3.5 text-[14px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#9AB2DA]">Servicio</dt>
                <dd className="font-semibold text-white">{baseQuote.serviceTitle}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9AB2DA]">Vehículo</dt>
                <dd className="font-semibold text-white">{baseQuote.vehicleLabel}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9AB2DA]">Sector</dt>
                <dd className="font-semibold text-white">{baseQuote.zoneName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9AB2DA]">Recorrido / Turno</dt>
                <dd className="font-mono text-[13px] text-[#DBE6FA] tabular-nums">
                  {distanceKm} km · {isNight ? 'Nocturno' : 'Diurno'}
                </dd>
              </div>
            </dl>

            <div className="mt-7 border-t border-blue-200/15 pt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#9AB2DA]">
                Valor referencial estimado
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white tabular-nums sm:text-[56px]">
                  ${totalEstimatedUsd}
                </span>
                <span className="font-mono text-[12px] font-semibold text-[#FFE07D]">
                  USD aprox.*
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-[#9AB2DA]">
                {BUSINESS.etaDisclaimer}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-luxury flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[14px] font-extrabold"
              >
                <MessageCircle className="h-4.5 w-4.5 stroke-[2.3]" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-signal-gold flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold"
              >
                <Phone className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
                <span className="tabular-nums">Llamar · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setShowOrderForm((prev) => !prev)}
              className="mt-5 w-full text-center text-[12.5px] font-medium text-[#B2C5E6] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FFE07D]"
            >
              {showOrderForm ? 'Ocultar formulario detallado' : '¿Prefieres generar una orden rápida?'}
            </button>

            {showOrderForm && (
              <form
                onSubmit={handleOrderSubmit}
                noValidate
                className="mt-6 space-y-4 border-t border-blue-200/15 pt-6"
              >
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="order-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Nombre
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="mt-1.5 w-full border-b border-blue-200/25 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#F5B82E] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-[11.5px] text-amber-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="order-phone" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 099 123 4567"
                    className="mt-1.5 w-full border-b border-blue-200/25 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#F5B82E] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-[11.5px] text-amber-300">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="order-location" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Ubicación o referencia
                  </label>
                  <input
                    id="order-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Av. principal, edificio o km"
                    className="mt-1.5 w-full border-b border-blue-200/25 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#F5B82E] focus:outline-none"
                  />
                  {errors.location && <p className="mt-1 text-[11.5px] text-amber-300">{errors.location}</p>}
                </div>

                <div>
                  <label htmlFor="order-note" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AB2DA]">
                    Detalle opcional
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ej. Caja automática, llanta bloqueada"
                    className="mt-1.5 w-full border-b border-blue-200/25 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/35 focus:border-[#F5B82E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-[13.5px] font-bold text-[#06132B] transition-colors hover:bg-[#FFE07D]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Generar Orden de Despacho</span>
                </button>

                {submitted && (
                  <p className="inline-flex items-center gap-1.5 text-[12px] text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Orden lista y enviada a WhatsApp.
                  </p>
                )}
              </form>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
