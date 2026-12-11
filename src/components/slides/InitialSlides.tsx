import { ArrowRight, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { formatEsNumber, useCountUp } from '../../hooks/useCountUp';

interface SlideProps {
  onNext: () => void;
}

const DOT_MATRIX_PATTERN = [
  1, 1, 2, 1, 1, 2, 1, 2, 2, 1, 2, 2,
  1, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2,
  2, 1, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2,
  1, 2, 1, 2, 2, 1, 2, 1, 1, 2, 2, 2,
  1, 1, 2, 1, 1, 2, 1, 1, 0, 1, 2, 2,
];

export function SlideIntro({ onNext }: SlideProps) {
  return (
    <div className="relative h-full w-full bg-[#0D0D11] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      {/* Fluid lava blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#E61C3D]/70 blur-2xl animate-lava-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#FF2E7E]/55 blur-2xl animate-lava-b"
      />

      {/* Geometric SVG cutout starburst */}
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute top-14 right-4 w-28 h-28 text-[#CCFF00] opacity-90 animate-spin-slow"
      >
        <polygon
          fill="currentColor"
          points="80,0 96,52 148,32 114,74 160,104 105,108 118,160 80,120 42,160 55,108 0,104 46,74 12,32 64,52"
        />
      </svg>

      {/* Top editorial kicker */}
      <div className="relative z-10 mt-2 animate-kinetic-1">
        <p className="font-mono text-[11px] tracking-widest uppercase text-[#CCFF00]">
          Edición Anual · Resumen 2026
        </p>
      </div>

      {/* Center hero typography */}
      <div className="relative z-10 my-auto space-y-4">
        <div className="inline-block -rotate-2 bg-[#CCFF00] text-[#0D0D11] border-2 border-[#0D0D11] px-3 py-1 brutal-shadow-pink animate-kinetic-1">
          <span className="font-mono text-xs font-bold tracking-wider uppercase">
            12 meses probando contigo
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.65rem,10vw,3.75rem)] font-extrabold leading-[0.94] tracking-tight animate-kinetic-2">
          Samplia
          <span className="block text-[#FF2E7E]">Wrapped</span>
          <span className="block text-[#CCFF00]">2026</span>
        </h1>

        <p className="text-sm sm:text-base text-white/85 max-w-[30ch] leading-relaxed animate-kinetic-3">
          Todo lo que descubriste, escaneaste y valoraste en un año histórico de muestras gratis.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 flex items-center justify-between gap-3 animate-kinetic-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="w-full min-h-[50px] bg-white text-[#0D0D11] border-2 border-[#0D0D11] brutal-shadow-lime px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-between hover:bg-[#CCFF00] transition-colors cursor-pointer"
        >
          <span>Empezar el recorrido</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export function SlideCommunity() {
  const count = useCountUp(1428500, true, 1200);

  return (
    <div className="relative h-full w-full bg-[#E61C3D] text-[#FFF6EC] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      {/* Concentric geometric poster arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-24 -top-12 w-80 h-80 text-[#0D0D11]/15"
      >
        <circle cx="200" cy="200" r="185" fill="none" stroke="currentColor" strokeWidth="22" />
        <circle cx="200" cy="200" r="130" fill="none" stroke="currentColor" strokeWidth="16" />
        <circle cx="200" cy="200" r="75" fill="none" stroke="currentColor" strokeWidth="12" />
      </svg>

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFF6EC]/85">
          01 · Comunidad Samplia
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.5rem)] font-extrabold leading-[1.02] mt-2">
          Una comunidad que no deja de crecer
        </h2>
      </div>

      {/* Hero counter + brutalist YoY sticker */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="inline-flex items-center gap-2 bg-[#CCFF00] text-[#0D0D11] border-2 border-[#0D0D11] px-3 py-1.5 brutal-shadow rotate-1">
          <TrendingUp className="w-4 h-4" />
          <span className="font-mono text-xs font-bold tabular-nums">+22,4% YoY vs 2025</span>
        </div>

        <div className="bg-[#0D0D11] text-white border-2 border-[#0D0D11] rounded-2xl p-5 brutal-shadow-lime">
          <p className="font-mono text-[11px] uppercase text-[#CCFF00] tracking-wider">
            Total samplers registrados
          </p>
          <p className="font-display text-[clamp(2.4rem,9.5vw,3.35rem)] font-extrabold tabular-nums leading-none mt-2">
            {formatEsNumber(count)}
          </p>
          <p className="text-xs text-white/75 mt-2">
            Personas reales probando novedades cada semana.
          </p>
        </div>
      </div>

      {/* Bottom split cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 animate-kinetic-3">
        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl p-3.5 brutal-shadow">
          <span className="font-mono text-[10px] uppercase text-[#E61C3D] font-bold">
            Altas 2026
          </span>
          <p className="font-display text-xl font-extrabold tabular-nums mt-1">+184.500</p>
          <p className="text-[11px] text-[#0D0D11]/75 mt-0.5">Nuevos samplers</p>
        </div>

        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl p-3.5 brutal-shadow">
          <span className="font-mono text-[10px] uppercase text-[#E61C3D] font-bold">
            Presencia
          </span>
          <p className="font-display text-xl font-extrabold tabular-nums mt-1">42</p>
          <p className="text-[11px] text-[#0D0D11]/75 mt-0.5">Ciudades activas</p>
        </div>
      </div>
    </div>
  );
}

export function SlideStadium() {
  const stadiums = useCountUp(17, true, 1000);

  return (
    <div className="relative h-full w-full bg-[#0D0D11] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      {/* Fallback atmospheric gradient + Duotone Stadium Photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(135deg,#FF2E7E_0%,#E61C3D_45%,#0D0D11_100%)]"
      />
      <img
        src="/src/assets/images/stadium_crowd_aerial_1796993362560.jpg"
        alt="Gradas llenas en estadio de fútbol iluminado"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 opacity-60"
      />
      {/* Duotone Hot Pink & Crimson multiply tint + measured scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#FF2E7E]/55 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0D0D11]/75 via-[#0D0D11]/45 to-[#0D0D11]/95"
      />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CCFF00]">
          02 · En perspectiva
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.5rem)] font-extrabold leading-[1.02] mt-2">
          ¿Cuántos somos exactamente?
        </h2>
      </div>

      {/* Central stadium highlight */}
      <div className="relative z-10 my-auto animate-kinetic-2">
        <div className="inline-block bg-[#CCFF00] text-[#0D0D11] border-2 border-[#0D0D11] px-3 py-1 font-mono text-xs font-bold uppercase brutal-shadow mb-3">
          Comparativa Santiago Bernabéu
        </div>
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[clamp(4.2rem,17vw,5.6rem)] font-extrabold leading-none text-[#CCFF00] tabular-nums drop-shadow-[4px_4px_0_#0D0D11]">
            {stadiums}×
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            estadios llenos hasta la bandera
          </span>
        </div>
      </div>

      {/* Tabular comparison card */}
      <div className="relative z-10 bg-[#0D0D11]/90 border-2 border-white/80 rounded-2xl p-4 brutal-shadow-pink animate-kinetic-3">
        <div className="flex items-center justify-between text-xs border-b border-white/15 pb-2.5 mb-2.5">
          <span className="text-white/75">Comunidad Samplia</span>
          <span className="font-mono font-bold tabular-nums text-[#CCFF00]">1.428.500</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/75">Aforo Estadio Bernabéu</span>
          <span className="font-mono font-bold tabular-nums text-white">81.044</span>
        </div>
      </div>
    </div>
  );
}

export function SlideActivePulse() {
  const peak = useCountUp(412000, true, 1000);
  const dip = useCountUp(198400, true, 1000);

  return (
    <div className="relative h-full w-full bg-[#F7F3EB] text-[#0D0D11] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#E61C3D] font-bold">
          03 · Pulso estacional
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Picos de euforia y respiro de verano
        </h2>
      </div>

      {/* High-contrast split comparison cards */}
      <div className="relative z-10 my-auto flex flex-col gap-3 animate-kinetic-2">
        <div className="bg-[#0D0D11] text-white border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow-lime">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase text-[#CCFF00]">
              Pico máximo · Noviembre
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#CCFF00] tabular-nums">
              <TrendingUp className="w-3.5 h-3.5" />
              +28,4%
            </span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums mt-1.5">
            {formatEsNumber(peak)}
          </p>
          <p className="text-xs text-white/75 mt-1">
            Usuarios activos mensuales durante Black Sampling.
          </p>
        </div>

        <div className="bg-[#FF5A1F] text-[#0D0D11] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase font-bold">
              Valle de actividad · Agosto
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums">
              <TrendingDown className="w-3.5 h-3.5" />
              -18,5%
            </span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums mt-1.5">
            {formatEsNumber(dip)}
          </p>
          <p className="text-xs text-[#0D0D11]/85 mt-1">
            Descenso estival en ciudad antes del rebote de septiembre (+34%).
          </p>
        </div>
      </div>

      {/* Clean trend line footer */}
      <div className="relative z-10 bg-white border-2 border-[#0D0D11] rounded-xl px-4 py-3 flex items-center justify-between gap-3 animate-kinetic-3">
        <div>
          <p className="font-mono text-[10px] uppercase text-[#0D0D11]/65 font-bold">
            Media mensual 2026
          </p>
          <p className="font-display text-lg font-extrabold tabular-nums">318.900 activos/mes</p>
        </div>
        <svg viewBox="0 0 110 38" className="w-24 h-9 shrink-0" aria-hidden="true">
          <polyline
            fill="none"
            stroke="#0D0D11"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="4,26 22,20 40,22 58,14 72,32 90,10 106,6"
          />
          <circle cx="72" cy="32" r="4" fill="#FF5A1F" stroke="#0D0D11" strokeWidth="2" />
          <circle cx="106" cy="6" r="4.5" fill="#CCFF00" stroke="#0D0D11" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

export function SlideScans() {
  const scans = useCountUp(3842910, true, 1250);

  return (
    <div className="relative h-full w-full bg-[#CCFF00] text-[#0D0D11] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest font-bold text-[#0D0D11]/80">
          04 · Escaneos e interacciones
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Cada código nos acercó más
        </h2>
      </div>

      {/* Giant scan count */}
      <div className="relative z-10 my-auto space-y-4 animate-kinetic-2">
        <div>
          <p className="font-display text-[clamp(2.55rem,10vw,3.5rem)] font-extrabold tabular-nums leading-none tracking-tight">
            {formatEsNumber(scans)}
          </p>
          <p className="font-semibold text-sm mt-1.5">
            escaneos QR y entregas verificadas en 2026
          </p>
        </div>

        {/* Dot matrix visualization */}
        <div className="bg-[#0D0D11] rounded-2xl p-4 border-2 border-[#0D0D11] brutal-shadow-pink">
          <div className="flex items-center justify-between text-[10px] font-mono text-white/75 mb-3">
            <span>DENSIDAD ANUAL · ENE → DIC</span>
            <span className="text-[#CCFF00]">60 BLOQUES</span>
          </div>
          <div className="grid grid-cols-12 gap-1.5" aria-hidden="true">
            {DOT_MATRIX_PATTERN.map((level, idx) => (
              <span
                key={idx}
                className={`aspect-square rounded-full ${
                  level === 2
                    ? 'bg-[#CCFF00]'
                    : level === 1
                    ? 'bg-[#FF2E7E]'
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom daily average */}
      <div className="relative z-10 flex items-center justify-between bg-[#FFF6EC] border-2 border-[#0D0D11] rounded-xl px-4 py-3 brutal-shadow animate-kinetic-3">
        <div>
          <p className="font-mono text-[10px] uppercase font-bold text-[#E61C3D]">
            Ritmo diario medio
          </p>
          <p className="font-display text-lg font-extrabold tabular-nums">10.528 escaneos/día</p>
        </div>
        <Sparkles className="w-6 h-6 text-[#0D0D11]" />
      </div>
    </div>
  );
}
