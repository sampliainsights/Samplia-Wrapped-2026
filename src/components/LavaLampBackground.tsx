export type CorporateSurface = 'red' | 'pink' | 'cream' | 'white' | 'dark';

interface LavaLampBackgroundProps {
  surface: CorporateSurface;
  showTrama?: boolean;
  intensity?: 'normal' | 'dynamic';
}

const BLOB_PALETTES: Record<
  CorporateSurface,
  {
    blob1: string;
    blob2: string;
    blob3: string;
    blob4: string;
    dynamic1: string;
    dynamic2: string;
    dynamic3: string;
    dynamic4: string;
    dynamic5: string;
    tramaClass: string;
  }
> = {
  red: {
    blob1: 'bg-[#7a1f2a]/80',
    blob2: 'bg-[#cb4a5f]/75',
    blob3: 'bg-[#f1d8de]/28',
    blob4: 'bg-[#7a1f2a]/65',
    dynamic1: 'bg-[#7a1f2a]/85',
    dynamic2: 'bg-[#cb4a5f]/80',
    dynamic3: 'bg-[#f1d8de]/38',
    dynamic4: 'bg-[#7a1f2a]/75',
    dynamic5: 'bg-white/22',
    tramaClass: 'trama-light opacity-35',
  },
  pink: {
    blob1: 'bg-[#dc97ad]/70',
    blob2: 'bg-[#cb4a5f]/35',
    blob3: 'bg-white/75',
    blob4: 'bg-[#c73346]/22',
    dynamic1: 'bg-[#c73346]/34',
    dynamic2: 'bg-[#cb4a5f]/46',
    dynamic3: 'bg-white/85',
    dynamic4: 'bg-[#dc97ad]/80',
    dynamic5: 'bg-[#c73346]/28',
    tramaClass: 'trama-dark opacity-45',
  },
  cream: {
    blob1: 'bg-[#f1d8de]/90',
    blob2: 'bg-[#dc97ad]/55',
    blob3: 'bg-[#cb4a5f]/22',
    blob4: 'bg-[#f1d8de]/80',
    dynamic1: 'bg-[#dc97ad]/75',
    dynamic2: 'bg-[#cb4a5f]/38',
    dynamic3: 'bg-[#f1d8de]/90',
    dynamic4: 'bg-[#c73346]/25',
    dynamic5: 'bg-white/70',
    tramaClass: 'trama-dark opacity-40',
  },
  white: {
    blob1: 'bg-[#f1d8de]/85',
    blob2: 'bg-[#faecef]/95',
    blob3: 'bg-[#dc97ad]/45',
    blob4: 'bg-[#c73346]/16',
    dynamic1: 'bg-[#f1d8de]/90',
    dynamic2: 'bg-[#dc97ad]/60',
    dynamic3: 'bg-[#cb4a5f]/28',
    dynamic4: 'bg-[#c73346]/22',
    dynamic5: 'bg-[#f1d8de]/85',
    tramaClass: 'trama-dark opacity-35',
  },
  dark: {
    blob1: 'bg-[#c73346]/60',
    blob2: 'bg-[#7a1f2a]/85',
    blob3: 'bg-[#cb4a5f]/45',
    blob4: 'bg-[#dc97ad]/22',
    dynamic1: 'bg-[#c73346]/70',
    dynamic2: 'bg-[#7a1f2a]/90',
    dynamic3: 'bg-[#cb4a5f]/55',
    dynamic4: 'bg-[#dc97ad]/30',
    dynamic5: 'bg-[#c73346]/45',
    tramaClass: 'trama-light opacity-25',
  },
};

export function LavaLampBackground({
  surface,
  showTrama = false,
  intensity = 'normal',
}: LavaLampBackgroundProps) {
  const palette = BLOB_PALETTES[surface];
  const isDynamic = intensity === 'dynamic';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {isDynamic ? (
        <>
          <div
            className={`absolute -top-12 -right-12 w-60 h-68 blur-xl animate-lava-fast-1 ${palette.dynamic1}`}
          />
          <div
            className={`absolute -bottom-16 -left-12 w-68 h-72 blur-xl animate-lava-fast-2 ${palette.dynamic2}`}
          />
          <div
            className={`absolute top-1/4 left-6 w-48 h-52 blur-lg animate-lava-fast-3 ${palette.dynamic3}`}
          />
          <div
            className={`absolute bottom-16 -right-8 w-44 h-48 blur-lg animate-lava-fast-4 ${palette.dynamic4}`}
          />
          <div
            className={`absolute top-1/2 -left-10 w-40 h-44 blur-lg animate-lava-fast-5 ${palette.dynamic5}`}
          />
        </>
      ) : (
        <>
          {/* Top-right rising wax blob */}
          <div
            className={`absolute -top-20 -right-20 w-72 h-80 blur-2xl animate-lava-1 ${palette.blob1}`}
          />
          {/* Bottom-left molten wax blob */}
          <div
            className={`absolute -bottom-24 -left-16 w-80 h-80 blur-2xl animate-lava-2 ${palette.blob2}`}
          />
          {/* Mid-canvas drifting wax droplet */}
          <div
            className={`absolute top-1/3 left-1/4 w-56 h-64 blur-xl animate-lava-3 ${palette.blob3}`}
          />
          {/* Lower-right floating droplet */}
          <div
            className={`absolute bottom-12 -right-12 w-52 h-56 blur-xl animate-lava-4 ${palette.blob4}`}
          />
        </>
      )}

      {showTrama && (
        <div
          className={`absolute inset-0 ${palette.tramaClass} [mask-image:radial-gradient(ellipse_at_88%_92%,black_0%,black_30%,transparent_72%)]`}
        />
      )}
    </div>
  );
}
