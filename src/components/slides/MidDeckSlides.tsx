import { Clock, Flame, Zap } from 'lucide-react';
import {
  CATEGORY_BENTO,
  LOYALTY_TIERS,
  WEEKLY_FREQUENCY,
} from '../../data/wrappedData';
import { useCountUp } from '../../hooks/useCountUp';

export function SlideWeeklyFrequency() {
  return (
    <div className="relative h-full w-full bg-[#FF5A1F] text-[#0D0D11] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest font-bold text-[#0D0D11]/85">
          05 · Tu ritmo semanal
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          El momento favorito de la semana
        </h2>
      </div>

      {/* Peak callout */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="inline-flex items-center gap-2 bg-[#0D0D11] text-[#CCFF00] px-3.5 py-2 rounded-xl border-2 border-[#0D0D11] brutal-shadow-lime">
          <Clock className="w-4 h-4 shrink-0" />
          <span className="font-mono text-xs font-bold tabular-nums">
            HORA PUNTA · VIERNES 18:30 H
          </span>
        </div>

        {/* Vertical frequency bar chart */}
        <div className="bg-[#FFF6EC] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0D0D11]/70">
              Distribución L–D
            </span>
            <span className="font-mono text-xs font-bold text-[#E61C3D] tabular-nums">
              Vie + Sáb = 43%
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4">
            {WEEKLY_FREQUENCY.map((item) => (
              <div key={item.day} className="flex flex-col items-center justify-end h-full gap-1.5">
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums ${
                    item.peak ? 'text-[#E61C3D]' : 'text-[#0D0D11]/70'
                  }`}
                >
                  {item.pct}%
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    style={{ height: `${item.heightPct}%` }}
                    className={`w-full rounded-t-md border-2 border-[#0D0D11] transition-all duration-500 ${
                      item.peak ? 'bg-[#E61C3D]' : 'bg-[#0D0D11]'
                    }`}
                  />
                </div>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    item.peak ? 'text-[#E61C3D]' : 'text-[#0D0D11]'
                  }`}
                >
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="relative z-10 text-xs font-medium bg-white/85 border-2 border-[#0D0D11] rounded-xl px-4 py-2.5 animate-kinetic-3">
        El 24% de las muestras se recogen al salir de clase o del trabajo los viernes.
      </p>
    </div>
  );
}

export function SlideSpeedStreaks() {
  const avgSec = useCountUp(42, true, 900);

  return (
    <div className="relative h-full w-full bg-[#0D0D11] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CCFF00]">
          06 · Reflejos y rachas
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Más rápidos que un parpadeo
        </h2>
      </div>

      {/* Neon viewfinder corner brackets framing hero stat */}
      <div className="relative z-10 my-auto animate-kinetic-2">
        <div className="relative p-5 bg-[#151722] rounded-2xl border border-white/15">
          {/* 4 corner viewfinder brackets */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-2.5 w-4 h-4 border-t-[3px] border-l-[3px] border-[#CCFF00]"
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 w-4 h-4 border-t-[3px] border-r-[3px] border-[#CCFF00]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-[3px] border-l-[3px] border-[#CCFF00]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-[3px] border-r-[3px] border-[#CCFF00]"
          />

          <p className="font-mono text-[10px] uppercase tracking-widest text-[#CCFF00] text-center">
            Tiempo medio desde alerta push
          </p>
          <p className="font-display text-[clamp(3.2rem,13vw,4.5rem)] font-extrabold tabular-nums text-center leading-none mt-2">
            {avgSec} <span className="text-[#CCFF00] text-2xl sm:text-3xl">seg</span>
          </p>
        </div>
      </div>

      {/* Cascading card deck */}
      <div className="relative z-10 space-y-2 animate-kinetic-3">
        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl px-4 py-2.5 flex items-center justify-between -rotate-1 brutal-shadow-lime">
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-[#E61C3D] shrink-0" />
            <span className="text-xs font-semibold">Récord absoluto de recogida</span>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-[#E61C3D]">7 seg</span>
        </div>

        <div className="bg-[#2D4BFF] text-white border-2 border-[#0D0D11] rounded-xl px-4 py-2.5 flex items-center justify-between rotate-1 brutal-shadow">
          <div className="flex items-center gap-2.5">
            <Flame className="w-4 h-4 text-[#CCFF00] shrink-0" />
            <span className="text-xs font-semibold">Racha más larga activa</span>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-[#CCFF00]">
            19 semanas
          </span>
        </div>

        <div className="bg-[#FF2E7E] text-white border-2 border-[#0D0D11] rounded-xl px-4 py-2.5 flex items-center justify-between brutal-shadow">
          <span className="text-xs font-semibold">Pico histórico de dispensación</span>
          <span className="font-mono text-xs font-bold tabular-nums">1.840 / min</span>
        </div>
      </div>
    </div>
  );
}

export function SlideLoyalty() {
  return (
    <div className="relative h-full w-full bg-[#FF2E7E] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CCFF00]">
          07 · Fidelidad
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Quien prueba una vez, repite
        </h2>
      </div>

      {/* Loyalty breakdown card */}
      <div className="relative z-10 my-auto bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow space-y-3.5 animate-kinetic-2">
        <div className="flex items-center justify-between border-b border-[#0D0D11]/15 pb-2">
          <span className="font-mono text-[11px] font-bold uppercase text-[#0D0D11]/70">
            Frecuencia anual
          </span>
          <span className="font-mono text-[11px] font-bold text-[#E61C3D] tabular-nums">
            1.428.500 samplers
          </span>
        </div>

        {LOYALTY_TIERS.map((row) => (
          <div key={row.tier} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <div>
                <span className="font-bold">{row.tier}</span>
                <span className="text-[#0D0D11]/65 ml-1.5">· {row.label}</span>
              </div>
              <span className="font-mono font-bold tabular-nums shrink-0">{row.pct}%</span>
            </div>
            <div className="h-3.5 w-full bg-[#0D0D11]/10 rounded-md overflow-hidden border border-[#0D0D11]/20">
              <div
                style={{ width: `${row.pct * 2.4}%` }}
                className={`h-full ${row.barColor}`}
              />
            </div>
            <p className="font-mono text-[10px] text-[#0D0D11]/65 tabular-nums text-right">
              {row.users} usuarios
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-[#0D0D11] text-[#CCFF00] border-2 border-[#0D0D11] rounded-xl px-4 py-3 flex items-center justify-between animate-kinetic-3">
        <span className="text-xs font-semibold text-white">Repiten 2 o más veces al año</span>
        <span className="font-display text-xl font-extrabold tabular-nums">82%</span>
      </div>
    </div>
  );
}

export function SlideCategories() {
  return (
    <div className="relative h-full w-full bg-[#F7F3EB] text-[#0D0D11] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#E61C3D] font-bold">
          08 · Categorías favoritas
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Lo que más elegiste probar
        </h2>
      </div>

      {/* Category Bento Grid */}
      <div className="relative z-10 my-auto grid grid-cols-2 gap-2.5 animate-kinetic-2">
        {CATEGORY_BENTO.map((cat) => (
          <div
            key={cat.name}
            className={`${cat.span} ${cat.bg} border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow flex flex-col justify-between min-h-[106px]`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-semibold text-xs sm:text-sm leading-snug">{cat.name}</span>
              <span className={`font-mono text-sm font-bold tabular-nums ${cat.accent}`}>
                {cat.pct}
              </span>
            </div>
            <p className="font-display text-2xl font-extrabold tabular-nums mt-3 leading-none">
              {cat.total}
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#0D0D11]/15 pt-3 text-xs animate-kinetic-3">
        <span className="font-medium text-[#0D0D11]/75">Total muestras por categoría</span>
        <span className="font-mono font-bold tabular-nums">3.842.910 uds.</span>
      </div>
    </div>
  );
}
