import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { EASE_LUXURY } from '../components/MotionPrimitives';
import heroBg from '../assets/images/service_provincial_1797657810994.webp';

interface DispatchHub {
  id: string;
  shortLabel: string;
  name: string;
  address: string;
  eta: string;
  phone: string;
  embedUrl: string;
  mapsUrl: string;
}

const DISPATCH_HUBS: DispatchHub[] = [
  {
    id: 'guayaquil-norte',
    shortLabel: 'Guayaquil',
    name: 'Base Central · Guayaquil Norte',
    address: 'Av. Juan Tanca Marengo y Av. Las Aguas, Guayaquil',
    eta: 'Llegada estimada: 15–25 min',
    phone: BUSINESS.phoneDisplay,
    embedUrl:
      'https://maps.google.com/maps?q=-2.1508,-79.9006&hl=es&z=13&output=embed',
    mapsUrl: 'https://maps.google.com/?q=Av.+Juan+Tanca+Marengo,+Guayaquil,+Ecuador',
  },
  {
    id: 'samborondon',
    shortLabel: 'Samborondón',
    name: 'Cobertura · Samborondón / La Puntilla',
    address: 'Av. Samborondón Km 1.5 – Km 10, Vía Puntilla',
    eta: 'Llegada estimada: 20–30 min',
    phone: BUSINESS.phoneDisplay,
    embedUrl:
      'https://maps.google.com/maps?q=-2.1325,-79.8655&hl=es&z=13&output=embed',
    mapsUrl: 'https://maps.google.com/?q=Samborondon,+Guayas,+Ecuador',
  },
  {
    id: 'via-costa',
    shortLabel: 'Vía a la Costa',
    name: 'Corredor · Vía a la Costa & Durán',
    address: 'Autopista Guayaquil–Salinas (E40) y accesos a Durán',
    eta: 'Llegada estimada: 25–35 min',
    phone: BUSINESS.phoneDisplay,
    embedUrl:
      'https://maps.google.com/maps?q=-2.1894,-79.9685&hl=es&z=12&output=embed',
    mapsUrl: 'https://maps.google.com/?q=Via+a+la+Costa,+Guayaquil,+Ecuador',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('Auto / Sedán');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [sent, setSent] = useState(false);

  const [activeHubId, setActiveHubId] = useState<string>(DISPATCH_HUBS[0].id);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const activeHub =
    DISPATCH_HUBS.find((hub) => hub.id === activeHubId) ?? DISPATCH_HUBS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (gotcha.trim().length > 0) return;

    const lines = [
      'Hola SERVIGRUAS, necesito asistencia / cotización:',
      name.trim() ? `• Nombre: ${name.trim()}` : null,
      phone.trim() ? `• Teléfono: ${phone.trim()}` : null,
      `• Vehículo: ${vehicle}`,
      location.trim() ? `• Ubicación: ${location.trim()}` : null,
      details.trim() ? `• Detalle: ${details.trim()}` : null,
    ].filter(Boolean);

    setSent(true);
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* 1. FULL-WIDTH CINEMATIC HERO (blends seamlessly behind transparent header) */}
      <section className="relative flex min-h-[500px] items-center overflow-hidden bg-[#040E22] pb-24 pt-28 text-white sm:min-h-[560px] sm:pb-28 sm:pt-36">
        <img
          src={heroBg}
          alt="Unidades SERVIGRUAS listas para despacho en Guayaquil"
          width={1600}
          height={900}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        />

        {/* Subtle directional scrim for crisp readability while keeping photo full-width */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040E22]/92 via-[#06183A]/62 to-[#040E22]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040E22]/35 via-transparent to-[#040E22]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="max-w-xl text-left"
          >
            <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-black uppercase leading-[1.04] tracking-tight text-white drop-shadow-2xl">
              Canales Oficiales &amp;{' '}
              <span className="block text-[#FFE07D] drop-shadow-[0_4px_22px_rgba(245,184,46,0.45)]">
                Atención 24/7
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-100 drop-shadow sm:text-base">
              Conéctate directo con nuestra central de despacho en Guayaquil para auxilio vial inmediato, grúa de plataforma o traslados interprovinciales.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('formulario-contacto')}
                className="btn-signal-gold inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-xs font-black uppercase tracking-wider shadow-xl transition-transform hover:-translate-y-0.5"
              >
                <span>Solicitar grúa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('mapa-cobertura')}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#06183A] shadow-xl transition-all hover:-translate-y-0.5 hover:bg-slate-100"
              >
                <span>Ver mapa y zonas</span>
                <MapPin className="h-4 w-4 text-[#0D4EDB]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom swept gold + white curved transition wave */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 leading-none">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-16 md:h-20"
          >
            <path d="M0,25 C360,95 960,95 1440,18 L1440,90 L0,90 Z" fill="#F5B82E" />
            <path d="M0,40 C380,100 980,98 1440,32 L1440,90 L0,90 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* 2. SPLIT CONTACT BLOCK (Mega Aceros inspired: Minimalist Underline Form + Royal Navy Panel, Zero Box-in-Box) */}
      <section
        id="formulario-contacto"
        className="mx-auto max-w-[1440px] px-0 pb-0 pt-6 sm:px-8 sm:pt-10 lg:px-10"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* LEFT: Clean White Minimalist Underline Form */}
          <div className="bg-white p-6 sm:p-10 lg:col-span-7 lg:py-12 lg:pl-4 lg:pr-14">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D4EDB]">
              Despacho Directo
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-black uppercase tracking-tight text-[#06183A] sm:text-4xl">
              Cotiza con <span className="text-[#0D4EDB]">nosotros</span>
            </h2>
            <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-slate-600">
              Envíanos tu ubicación y tipo de vehículo para confirmar tarifa exacta y tiempo de llegada por WhatsApp en minutos.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
              <input
                type="text"
                name="_gotcha"
                value={gotcha}
                onChange={(e) => setGotcha(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-700">
                    Nombre completo *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full rounded-none border-b-2 border-slate-300 bg-transparent py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D4EDB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-700">
                    WhatsApp / Teléfono *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="099 123 4567"
                    className="w-full rounded-none border-b-2 border-slate-300 bg-transparent py-2.5 font-mono text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D4EDB] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-700">
                    Tipo de vehículo
                  </span>
                  <select
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full rounded-none border-b-2 border-slate-300 bg-transparent py-2.5 text-sm text-slate-900 transition-colors focus:border-[#0D4EDB] focus:outline-none"
                  >
                    <option>Auto / Sedán</option>
                    <option>Moto</option>
                    <option>SUV / 4×4</option>
                    <option>Camioneta / Van</option>
                    <option>Deportivo / Clásico</option>
                    <option>Maquinaria liviana</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-700">
                    Sector / Ubicación *
                  </span>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ej. Av. Juan Tanca Marengo"
                    className="w-full rounded-none border-b-2 border-slate-300 bg-transparent py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D4EDB] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-700">
                  ¿Qué ocurrió? (opcional)
                </span>
                <textarea
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ej. No enciende, caja bloqueada, llanta rota o destino del traslado..."
                  className="w-full resize-none rounded-none border-b-2 border-slate-300 bg-transparent py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D4EDB] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-whatsapp-luxury inline-flex items-center gap-2.5 rounded-lg px-7 py-3.5 text-xs font-black uppercase tracking-wider shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enviar por WhatsApp
                </button>

                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Abriendo WhatsApp...
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* RIGHT: Corporate Royal Navy Direct Info Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#06183A] via-[#0B2A6B] to-[#041029] p-7 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#F5B82E]/15 blur-3xl"
            />

            <div className="relative z-10">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#FFE07D]">
                Contacto Inmediato
              </p>
              <h3 className="mt-2 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
                Central Operativa
              </h3>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                      Emergencias 24/7
                    </span>
                    <div className="mt-0.5 flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${BUSINESS.phoneRaw}`}
                        className="font-display text-xl font-black tabular-nums text-white hover:text-[#FFE07D]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2 py-0.5 text-[10.5px] font-bold text-blue-100 transition-colors hover:border-[#FFE07D] hover:text-[#FFE07D]"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" /> Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                      Correo electrónico
                    </span>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="mt-0.5 block text-sm font-medium text-white hover:text-[#FFE07D] sm:text-base"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                      Horario continuo
                    </span>
                    <p className="mt-0.5 text-sm font-medium text-blue-50">
                      Lunes a domingo · 24 horas (incl. feriados)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                      Garantía de servicio
                    </span>
                    <p className="mt-0.5 text-sm font-medium text-blue-50">
                      Tarifa confirmada antes de despachar y factura electrónica.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 border-t border-white/15 pt-5">
              <a
                href={buildWhatsAppUrl('Hola SERVIGRUAS, necesito asistencia inmediata en Guayaquil.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal-gold flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-xs font-black uppercase tracking-wider shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chatear por WhatsApp ahora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH INTERACTIVE MAP WITH FLOATING NAVY SELECTOR CARD */}
      <section
        id="mapa-cobertura"
        aria-label="Mapa de cobertura y bases SERVIGRUAS"
        className="relative mt-0 h-[480px] w-full overflow-hidden border-t border-slate-200 bg-slate-100 sm:h-[540px] lg:h-[600px]"
      >
        <iframe
          key={activeHub.id}
          title={activeHub.name}
          src={activeHub.embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full"
        />

        {/* Floating Royal Navy Glass Info Card with Hub Selector */}
        <div className="absolute left-3 right-3 top-3 z-10 rounded-2xl border border-white/20 bg-[#06183A]/94 p-4 text-white shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto sm:top-6 sm:w-[390px] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE07D]">
                Zonas de despacho
              </p>
              <h3 className="mt-0.5 font-display text-base font-black leading-tight text-white sm:text-lg">
                {activeHub.name}
              </h3>
            </div>
            <MapPin className="h-5 w-5 shrink-0 text-[#FFE07D]" aria-hidden="true" />
          </div>

          {/* Hub switcher pills */}
          <div
            role="tablist"
            aria-label="Seleccionar base de cobertura"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {DISPATCH_HUBS.map((hub) => {
              const isActive = hub.id === activeHubId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveHubId(hub.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                    isActive
                      ? 'bg-[#FFE07D] text-[#06132B]'
                      : 'bg-white/10 text-blue-100 hover:bg-white/20'
                  }`}
                >
                  {hub.shortLabel}
                </button>
              );
            })}
          </div>

          <p className="mt-3.5 text-[12.5px] leading-snug text-blue-100/90">
            {activeHub.address}
          </p>
          <p className="mt-1 font-mono text-[11px] font-semibold text-[#FFE07D]">
            {activeHub.eta}
          </p>

          <a
            href={activeHub.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D4EDB] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#1D68FF]"
          >
            Abrir en Google Maps
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
