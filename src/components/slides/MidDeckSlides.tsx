import { Eye, Smartphone } from 'lucide-react';
import {
  LOYALTY_TIERS,
} from '../../data/wrappedData';
import { useCountUp } from '../../hooks/useCountUp';
import { LavaLampBackground } from '../LavaLampBackground';

export function SlideSpeedStreaks() {
  const opens = useCountUp(5, true, 850);
  const campaigns = useCountUp(7, true, 950);

  return (
    <div className="relative h-full w-full bg-[#0a0a0a] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="dark" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#f1d8de]">
          04 · Actividad en la app
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.04] tracking-[-0.02em] mt-2">
          La rutina dentro de la app de <em className="font-light italic text-[#f1d8de]">Samplia</em>
        </h2>
      </div>

      {/* Two main App KPI cards */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="relative p-5 bg-white/10 backdrop-blur-md rounded-[24px] border border-white/18 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1d8de]">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Aperturas semanales</span>
            </div>
            <p className="text-sm font-medium text-white/90 leading-snug max-w-[20ch]">
              Cada usuario abre la app hasta <strong className="text-white font-bold">5 veces</strong> a la semana
            </p>
          </div>
          <p className="font-display text-[clamp(3.1rem,12vw,4.1rem)] font-black tabular-nums leading-none text-[#f1d8de] shrink-0">
            {opens}×
          </p>
        </div>

        <div className="relative p-5 bg-[#c73346] text-white rounded-[24px] shadow-brand flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1d8de]">
              <Eye className="w-3.5 h-3.5" />
              <span>Campañas vistas</span>
            </div>
            <p className="text-sm font-medium text-white/95 leading-snug max-w-[20ch]">
              y en promedio ve <strong className="font-bold">7 campañas</strong>
            </p>
          </div>
          <p className="font-display text-[clamp(3.1rem,12vw,4.1rem)] font-black tabular-nums leading-none shrink-0">
            {campaigns}
          </p>
        </div>
      </div>

      <div className="relative z-10 h-2" aria-hidden="true" />
    </div>
  );
}

export function SlideLoyalty() {
  return (
    <div className="relative h-full w-full bg-[#f1d8de] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="pink" showTrama intensity="dynamic" />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          05 · Fidelidad
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Quien prueba una vez, <em className="font-light italic text-[#7a1f2a]">repite</em>
        </h2>
      </div>

      {/* Loyalty breakdown card */}
      <div className="relative z-10 my-auto bg-white/82 backdrop-blur-md text-[#0a0a0a] border border-white/85 rounded-[24px] p-4 shadow-corporate space-y-3.5 animate-kinetic-2">
        <div className="flex items-center justify-between border-b border-[#e6e6e6] pb-2.5">
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a5a5a]">
            Frecuencia anual
          </span>
          <span className="font-ui text-[11px] font-bold text-[#c73346] tabular-nums">
            1.428.500 tryers
          </span>
        </div>

        {LOYALTY_TIERS.map((row) => (
          <div key={row.tier} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <div>
                <span className="font-bold">{row.tier}</span>
                <span className="text-[#5a5a5a] ml-1.5">· {row.label}</span>
              </div>
              <span className="font-ui font-bold tabular-nums shrink-0">{row.pct}%</span>
            </div>
            <div className="h-3 w-full bg-[#f2f2f2] rounded-full overflow-hidden">
              <div
                style={{ width: `${row.pct * 2.4}%` }}
                className={`h-full rounded-full ${row.barColor}`}
              />
            </div>
            <p className="font-ui text-[10px] text-[#666666] tabular-nums text-right">
              {row.users} usuarios
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-[#c73346] text-white rounded-[20px] px-4 py-3.5 flex items-center justify-between shadow-brand animate-kinetic-3">
        <span className="text-xs font-semibold">Repiten 2 o más veces al año</span>
        <span className="font-display text-2xl font-black tabular-nums">82%</span>
      </div>
    </div>
  );
}
