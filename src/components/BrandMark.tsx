import { BUSINESS } from '../config/business';

interface BrandMarkProps {
  compact?: boolean;
  tone?: 'dark' | 'light';
}

export function BrandMark({ compact = false, tone = 'dark' }: BrandMarkProps) {
  const isFooterLarge = !compact;
  const subColor = tone === 'light' ? 'text-slate-500' : 'text-[#9AA3B2]';

  return (
    <a
      href="#inicio"
      className="group inline-flex shrink-0 items-center gap-3 focus-visible:outline-none"
      aria-label={`${BUSINESS.brandName} — Inicio`}
    >
      <img
        src={BUSINESS.logoUrl}
        alt={`Logo oficial ${BUSINESS.brandName} — ${BUSINESS.tagline}`}
        width={isFooterLarge ? 190 : 120}
        height={isFooterLarge ? 126 : 80}
        className={`w-auto shrink-0 object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-[1.03] ${
          isFooterLarge ? 'h-16 sm:h-20' : 'h-11 sm:h-12'
        }`}
      />
      {!isFooterLarge && (
        <span
          className={`hidden font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] sm:inline-block ${subColor}`}
        >
          <span className="sr-only">{BUSINESS.brandName} · </span>
          GYE · 24/7
        </span>
      )}
    </a>
  );
}
