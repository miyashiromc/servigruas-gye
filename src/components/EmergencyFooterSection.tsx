import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/dispatch';
import { HEADER_NAV_ITEMS, type NavSectionId } from './Header';

interface EmergencyFooterSectionProps {
  onNavigate: (id: NavSectionId) => void;
}

export function EmergencyFooterSection({ onNavigate }: EmergencyFooterSectionProps) {
  const emergencyUrl = buildWhatsAppUrl(
    'Hola SERVIGRUAS, necesito asistencia vial urgente en Guayaquil.'
  );

  return (
    <footer
      id="contacto"
      className="relative scroll-mt-[74px] bg-[#06183A] pb-28 text-white md:pb-10"
    >
      {/* Signature Electric Cobalt Coverage Ribbon */}
      <div className="bg-gradient-to-r from-[#0B3AA6] via-[#0D4EDB] to-[#0B3AA6] px-4 py-3.5 text-center shadow-[0_8px_28px_-12px_rgba(13,78,219,0.55)]">
        <p className="inline-flex flex-wrap items-center justify-center gap-2 text-[12px] font-semibold text-white sm:text-[13.5px]">
          <MapPin className="h-4 w-4 text-[#FFE07D]" aria-hidden="true" />
          <span className="text-[#FFE07D]">Cobertura Inmediata:</span>
          <span>Guayaquil · Samborondón · Daule · Durán · Vía a la Costa · Vías Provinciales</span>
        </p>
      </div>

      {/* Kindev Standard 3-Column Footer */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 md:grid-cols-12 md:gap-10 md:pb-10">
          {/* Col 1: Brand + Motto + Direct WhatsApp / Call circles */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={BUSINESS.logoUrl}
                alt={`Logo oficial ${BUSINESS.brandName} — ${BUSINESS.tagline}`}
                width={150}
                height={85}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)] sm:h-16"
              />
              <div>
                <h2 className="font-display text-xl font-extrabold tracking-tight text-white">
                  SERVI<span className="text-[#FFD966]">GRUAS</span>
                </h2>
                <p className="mt-0.5 text-xs text-blue-200">{BUSINESS.tagline} · 24/7</p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-blue-100">
              Rescate inmediato, plataforma hidráulica sin arrastre y traslados provinciales desde
              Guayaquil hacia todo el Ecuador.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={emergencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp oficial SERVIGRUAS"
                title="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#25D366]"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                aria-label="Llamar a emergencias 24/7"
                title="Llamar"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#F5B82E] hover:text-[#06183A]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                aria-label="Correo de contacto SERVIGRUAS"
                title="Correo"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#0D4EDB]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2: Navegación */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Navegación</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-blue-100 sm:text-sm md:grid-cols-1">
              {HEADER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="transition-colors hover:text-[#FFD966]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Atención 24/7 + Sello Servicio Asegurado */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Atención en Guayaquil · Auxilio 24/7
            </h3>
            <div className="space-y-2.5 text-sm text-blue-100">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD966]" aria-hidden="true" />
                <span>{BUSINESS.city} · Despacho urbano y rutas provinciales</span>
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD966]" aria-hidden="true" />
                <div className="flex flex-col leading-snug">
                  <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="font-semibold tabular-nums transition-colors hover:text-white"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <span className="text-[11.5px] text-blue-200/80">Línea de emergencias 24/7</span>
                </div>
              </div>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <a href={`mailto:${BUSINESS.email}`} className="transition-colors hover:text-white">
                  {BUSINESS.email}
                </a>
              </p>
            </div>

            <div className="mt-4 flex items-center border-t border-white/15 pt-4 md:justify-end">
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 backdrop-blur-md">
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-xs font-bold text-white">Servicio Asegurado</p>
                  <p className="font-mono text-[10px] text-emerald-300">
                    Garantía de Atención 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer & Firma Oficial Kindev (Estándar Oficial Kindev) */}
        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center text-[11px] text-blue-200 sm:flex-row sm:pt-6 sm:text-left">
          <p className="leading-relaxed">
            © 2026 {BUSINESS.brandName} · {BUSINESS.tagline}. Todos los derechos reservados.
          </p>

          <div className="flex w-full justify-center sm:w-auto sm:justify-end">
            <a
              href={BUSINESS.developerCreditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex cursor-pointer select-none items-center justify-center gap-2 text-xs transition-all hover:opacity-95"
              title="Desarrollado por Kindev"
              aria-label="Desarrollado por Kindev"
            >
              <div className="relative inline-flex shrink-0 items-center justify-center">
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[#F5B82E]/30 opacity-70 blur-md transition-all duration-500 group-hover:scale-125 group-hover:opacity-100" />
                <img
                  src="/kindev_icon.webp"
                  alt="Kindev Logo"
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 inline-block h-5 w-5 object-contain drop-shadow-[0_2px_8px_rgba(245,184,46,0.45)] transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 sm:h-6 sm:w-6"
                />
              </div>
              <span className="text-[11px] font-semibold tracking-wide text-white/80 transition-colors group-hover:text-[#FFD966] sm:text-xs">
                Desarrollado por{' '}
                <span className="inline-block font-bold text-white transition-colors group-hover:text-[#FFD966]">
                  Kindev
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
