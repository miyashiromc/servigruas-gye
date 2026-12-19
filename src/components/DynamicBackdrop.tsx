interface DynamicBackdropProps {
  variant?: 'royal' | 'light';
  showBeam?: boolean;
}

/**
 * Pure GPU-accelerated ambient background layer (transform + opacity only).
 * Adds depth, gentle aurora drift, and subtle highway light-sweep sheen
 * without hurting text readability or mobile battery.
 */
export function DynamicBackdrop({ variant = 'royal', showBeam = false }: DynamicBackdropProps) {
  if (variant === 'light') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-alabaster-mesh absolute inset-0 opacity-95" />
        <div className="animate-aurora-a absolute -left-24 top-8 h-[420px] w-[420px] rounded-full bg-[#0D4EDB]/[0.08] blur-[110px]" />
        <div className="animate-aurora-b absolute -right-20 bottom-0 h-[440px] w-[440px] rounded-full bg-[#F5B82E]/[0.11] blur-[115px]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-royal-speedlines absolute inset-0 opacity-85" />
      <div className="animate-aurora-a absolute -left-28 -top-12 h-[460px] w-[460px] rounded-full bg-[#1D68FF]/24 blur-[130px]" />
      <div className="animate-aurora-b absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-[#F5B82E]/14 blur-[130px]" />
      {showBeam && (
        <div className="animate-beam-sweep absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-transparent via-[#FFE07D]/10 to-transparent" />
      )}
    </div>
  );
}
