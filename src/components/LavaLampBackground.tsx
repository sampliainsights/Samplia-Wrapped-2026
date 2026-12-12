export type CorporateSurface = 'red' | 'pink' | 'cream' | 'white' | 'dark';

interface LavaLampBackgroundProps {
  surface: CorporateSurface;
  showTrama?: boolean;
}

const BLOB_PALETTES: Record<
  CorporateSurface,
  {
    blob1: string;
    blob2: string;
    blob3: string;
    blob4: string;
    tramaClass: string;
  }
> = {
  red: {
    blob1: 'bg-[#7a1f2a]/80',
    blob2: 'bg-[#cb4a5f]/75',
    blob3: 'bg-[#f1d8de]/28',
    blob4: 'bg-[#7a1f2a]/65',
    tramaClass: 'trama-light opacity-35',
  },
  pink: {
    blob1: 'bg-[#dc97ad]/70',
    blob2: 'bg-[#cb4a5f]/35',
    blob3: 'bg-white/75',
    blob4: 'bg-[#c73346]/22',
    tramaClass: 'trama-dark opacity-45',
  },
  cream: {
    blob1: 'bg-[#f1d8de]/90',
    blob2: 'bg-[#dc97ad]/55',
    blob3: 'bg-[#cb4a5f]/22',
    blob4: 'bg-[#f1d8de]/80',
    tramaClass: 'trama-dark opacity-40',
  },
  white: {
    blob1: 'bg-[#f1d8de]/85',
    blob2: 'bg-[#faecef]/95',
    blob3: 'bg-[#dc97ad]/45',
    blob4: 'bg-[#c73346]/16',
    tramaClass: 'trama-dark opacity-35',
  },
  dark: {
    blob1: 'bg-[#c73346]/60',
    blob2: 'bg-[#7a1f2a]/85',
    blob3: 'bg-[#cb4a5f]/45',
    blob4: 'bg-[#dc97ad]/22',
    tramaClass: 'trama-light opacity-25',
  },
};

export function LavaLampBackground({ surface, showTrama = false }: LavaLampBackgroundProps) {
  const palette = BLOB_PALETTES[surface];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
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

      {showTrama && (
        <div
          className={`absolute inset-0 ${palette.tramaClass} [mask-image:radial-gradient(ellipse_at_88%_92%,black_0%,black_30%,transparent_72%)]`}
        />
      )}
    </div>
  );
}
