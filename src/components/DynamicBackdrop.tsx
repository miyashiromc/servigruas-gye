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
        {/* Layered architectural alabaster mesh */}
        <div className="bg-alabaster-mesh absolute inset-0 opacity-100" />
        {/* Crisp subtle engineering grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(13,78,219,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,78,219,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_88%)]" />
        {/* Diagonal cobalt light ribbon */}
        <div className="absolute inset-0 bg-[linear-gradient(122deg,transparent_0%,transparent_38%,rgba(13,78,219,0.055)_38%,rgba(13,78,219,0.055)_52%,transparent_52%,transparent_100%)]" />
        {/* Rich ambient drifting auroras */}
        <div className="animate-aurora-a absolute -left-24 top-4 h-[480px] w-[480px] rounded-full bg-[#0D4EDB]/[0.14] blur-[110px]" />
        <div className="animate-aurora-b absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-[#F5B82E]/[0.18] blur-[115px]" />
        <div className="animate-aurora-a absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/[0.09] blur-[100px]" />
        {/* Gentle traveling light sheen */}
        <div className="animate-beam-sweep absolute inset-y-0 left-0 w-80 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-royal-speedlines absolute inset-0 opacity-95" />
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(147,197,253,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(147,197,253,0.055)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]" />
      {/* Deep glowing cobalt & amber atmospheric orbs */}
      <div className="animate-aurora-a absolute -left-28 -top-12 h-[540px] w-[540px] rounded-full bg-[#1D68FF]/32 blur-[125px]" />
      <div className="animate-aurora-b absolute -right-24 bottom-0 h-[520px] w-[520px] rounded-full bg-[#F5B82E]/22 blur-[125px]" />
      <div className="animate-aurora-a absolute left-[38%] top-[20%] h-[320px] w-[320px] rounded-full bg-[#0EA5E9]/14 blur-[110px]" />
      {showBeam && (
        <div className="animate-beam-sweep absolute inset-y-0 left-0 w-96 bg-gradient-to-r from-transparent via-[#FFE07D]/14 to-transparent" />
      )}
    </div>
  );
}
