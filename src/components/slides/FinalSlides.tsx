import { useState } from 'react';
import { Check, Copy, Cpu, MessageSquareHeart, RotateCcw, ShoppingBag, Smartphone } from 'lucide-react';
import {
  DIGITAL_CAMPAIGNS,
  MACHINE_CAMPAIGNS,
  SHARE_SUMMARY_TEXT,
  STORE_CAMPAIGNS,
} from '../../data/wrappedData';
import { formatEsNumber, useCountUp } from '../../hooks/useCountUp';

interface OutroProps {
  onRestart: () => void;
}

const WAVEFORM_BARS = [38, 62, 48, 84, 96, 65, 52, 88, 100, 74, 58, 92, 68, 44, 78, 86];

export function SlideChannelDigital() {
  const total = useCountUp(1290400, true, 1100);

  return (
    <div className="relative h-full w-full bg-[#0A0B14] cyber-grid text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#38BDF8] font-mono text-[11px] uppercase tracking-widest">
          <Smartphone className="w-3.5 h-3.5" />
          <span>09 · Canal Digital</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Directo a tu móvil y buzón
        </h2>
      </div>

      {/* Cyber metric box */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="bg-[#121524] border-2 border-[#CCFF00] rounded-xl p-4 brutal-shadow-lime">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
            <span className="font-mono text-[10px] text-[#CCFF00] uppercase">
              Muestras digitales · 2026
            </span>
            <span className="font-mono text-[10px] text-[#38BDF8]">33,6% DEL TOTAL</span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-white">
            {formatEsNumber(total)}
          </p>
        </div>

        {/* Top 3 Digital campaigns */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/65">
            Top campañas Digital
          </p>
          {DIGITAL_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="bg-[#121524] border border-white/20 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold text-[#CCFF00] tabular-nums shrink-0">
                  {camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-white/65 truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-[#38BDF8] shrink-0">
                {camp.units}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="relative z-10 font-mono text-[11px] text-white/65 text-center animate-kinetic-3">
        Envíos personalizados + códigos canjeables online
      </p>
    </div>
  );
}

export function SlideChannelMachines() {
  const total = useCountUp(1742310, true, 1100);

  return (
    <div className="relative h-full w-full bg-[#E61C3D] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      {/* Machine grid outline background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -right-14 top-12 w-56 h-56 text-[#0D0D11]/12"
      >
        <rect x="20" y="10" width="200" height="220" rx="16" fill="none" stroke="currentColor" strokeWidth="14" />
        <rect x="44" y="38" width="66" height="44" rx="6" fill="currentColor" />
        <rect x="130" y="38" width="66" height="44" rx="6" fill="currentColor" />
        <rect x="44" y="98" width="66" height="44" rx="6" fill="currentColor" />
        <rect x="130" y="98" width="66" height="44" rx="6" fill="currentColor" />
      </svg>

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#CCFF00] font-mono text-[11px] uppercase tracking-widest">
          <Cpu className="w-3.5 h-3.5" />
          <span>10 · Canal Máquinas</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Nuestras máquinas a todo ritmo
        </h2>
      </div>

      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="bg-[#0D0D11] text-white border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow-lime">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#CCFF00] uppercase mb-1">
            <span>Dispensadas en Metro y C.C.</span>
            <span>45,3% DEL TOTAL</span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
            {formatEsNumber(total)}
          </p>
        </div>

        {/* Smart vending slot cards */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#FFF6EC]">
            Top campañas Máquinas
          </p>
          {MACHINE_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 brutal-shadow"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold bg-[#0D0D11] text-[#CCFF00] px-1.5 py-0.5 rounded tabular-nums shrink-0">
                  {camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-[#0D0D11]/70 truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-[#E61C3D] shrink-0">
                {camp.units}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="relative z-10 font-mono text-[11px] text-[#FFF6EC]/90 text-center animate-kinetic-3">
        El canal rey en recogida instantánea con app
      </p>
    </div>
  );
}

export function SlideChannelStores() {
  const total = useCountUp(810200, true, 1100);

  return (
    <div className="relative h-full w-full bg-[#CCFF00] retail-dots text-[#0D0D11] flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest font-bold text-[#0D0D11]/80">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>11 · Canal Tiendas</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          Del lineal directo a tu cesta
        </h2>
      </div>

      {/* Retail perforated receipt ticket */}
      <div className="relative z-10 my-auto bg-[#FFF6EC] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow space-y-3 animate-kinetic-2">
        <div className="flex items-end justify-between border-b-2 border-dashed border-[#0D0D11]/30 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase font-bold text-[#E61C3D]">
              Canjes en supermercados
            </p>
            <p className="font-display text-3xl font-extrabold tabular-nums mt-0.5">
              {formatEsNumber(total)}
            </p>
          </div>
          <span className="font-mono text-xs font-bold bg-[#0D0D11] text-[#CCFF00] px-2 py-1 rounded tabular-nums">
            21,1%
          </span>
        </div>

        <div className="space-y-2">
          {STORE_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[#0D0D11]/10 last:border-b-0"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono font-bold text-[#E61C3D] tabular-nums">
                  #{camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="font-bold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-[#0D0D11]/70 truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-mono font-bold tabular-nums shrink-0">{camp.units}</span>
            </div>
          ))}
        </div>

        {/* Crisp SVG retail barcode */}
        <div className="pt-2 border-t-2 border-dashed border-[#0D0D11]/30 flex items-center justify-between">
          <svg viewBox="0 0 180 28" className="h-6 w-36 text-[#0D0D11]" aria-hidden="true">
            {[
              0, 6, 10, 18, 22, 30, 36, 40, 48, 52, 60, 66, 72, 78, 86, 92, 98, 106, 112, 118,
              126, 134, 140, 148, 154, 162, 168, 174,
            ].map((x, i) => (
              <rect key={x} x={x} y="0" width={i % 3 === 0 ? 4 : 2} height="28" fill="currentColor" />
            ))}
          </svg>
          <span className="font-mono text-[10px] font-bold tabular-nums">RETAIL-2026</span>
        </div>
      </div>

      <p className="relative z-10 font-mono text-[11px] font-bold text-center text-[#0D0D11]/80 animate-kinetic-3">
        +1.200 puntos de venta asociados en toda España
      </p>
    </div>
  );
}

export function SlideSurveys() {
  const surveys = useCountUp(1920450, true, 1200);

  return (
    <div className="relative h-full w-full bg-[#1E3AFF] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#CCFF00] font-mono text-[11px] uppercase tracking-widest">
          <MessageSquareHeart className="w-3.5 h-3.5" />
          <span>12 · Tu opinión cuenta</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] mt-2">
          La voz que guía a las marcas
        </h2>
      </div>

      {/* Survey counter + audio waveform */}
      <div className="relative z-10 my-auto space-y-4 animate-kinetic-2">
        <div>
          <p className="font-display text-[clamp(2.5rem,10vw,3.4rem)] font-extrabold tabular-nums leading-none text-[#CCFF00]">
            {formatEsNumber(surveys)}
          </p>
          <p className="text-sm text-white/90 font-medium mt-1.5">
            encuestas y valoraciones reales completadas
          </p>
        </div>

        {/* Waveform visualizer */}
        <div
          className="bg-[#0D0D11] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow-pink"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-white/70 mb-3">
            <span>PULSO DE OPINIONES</span>
            <span className="text-[#FF2E7E]">RESPUESTA ACTIVA</span>
          </div>
          <div className="flex items-end justify-between gap-1.5 h-20">
            {WAVEFORM_BARS.map((height, idx) => (
              <div
                key={idx}
                style={{
                  height: `${height}%`,
                  animationDelay: `${idx * 90}ms`,
                }}
                className={`flex-1 rounded-full animate-wave ${
                  idx % 3 === 0
                    ? 'bg-[#CCFF00]'
                    : idx % 2 === 0
                    ? 'bg-[#FF2E7E]'
                    : 'bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Insight cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 animate-kinetic-3">
        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl p-3.5 brutal-shadow">
          <span className="font-mono text-[10px] uppercase font-bold text-[#1E3AFF]">
            Nota media
          </span>
          <p className="font-display text-2xl font-extrabold tabular-nums mt-1">4,7 / 5</p>
        </div>

        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-xl p-3.5 brutal-shadow">
          <span className="font-mono text-[10px] uppercase font-bold text-[#1E3AFF]">
            Recompra
          </span>
          <p className="font-display text-2xl font-extrabold tabular-nums mt-1">68%</p>
        </div>
      </div>
    </div>
  );
}

export function SlideOutro({ onRestart }: OutroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(SHARE_SUMMARY_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative h-full w-full bg-[#0D0D11] text-white flex flex-col justify-between p-5 pt-20 pb-5 overflow-hidden">
      {/* Celebratory geometric cutouts & blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#E61C3D]/60 blur-2xl animate-lava-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-16 w-72 h-72 rounded-full bg-[#FF2E7E]/50 blur-2xl animate-lava-b"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="pointer-events-none absolute top-14 right-4 w-24 h-24 text-[#CCFF00] animate-spin-slow"
      >
        <polygon
          fill="currentColor"
          points="70,0 84,46 130,30 100,66 140,94 92,98 102,140 70,106 38,140 48,98 0,94 40,66 10,30 56,46"
        />
      </svg>

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#CCFF00]">
          13 · Cierre 2026
        </p>
      </div>

      <div className="relative z-10 my-auto space-y-4">
        <h2 className="font-display text-[clamp(2.2rem,8.5vw,3.1rem)] font-extrabold leading-[0.98] animate-kinetic-1">
          ¡Gracias por probar un{' '}
          <span className="text-[#FF2E7E]">2026</span>{' '}
          <span className="text-[#CCFF00]">inolvidable!</span>
        </h2>

        <div className="inline-block -rotate-1 bg-[#FF2E7E] text-white border-2 border-[#0D0D11] px-3 py-1.5 brutal-shadow-lime animate-kinetic-2">
          <span className="font-mono text-xs font-bold tracking-wide">
            #SampliaWrapped2026
          </span>
        </div>

        {/* Summary strip */}
        <div className="bg-[#FFF6EC] text-[#0D0D11] border-2 border-[#0D0D11] rounded-2xl p-4 brutal-shadow-lime grid grid-cols-3 gap-2 text-center animate-kinetic-3">
          <div>
            <p className="font-display text-lg font-extrabold tabular-nums">3,84M</p>
            <p className="font-mono text-[10px] uppercase text-[#0D0D11]/70">Muestras</p>
          </div>
          <div className="border-x border-[#0D0D11]/15">
            <p className="font-display text-lg font-extrabold tabular-nums">1,42M</p>
            <p className="font-mono text-[10px] uppercase text-[#0D0D11]/70">Samplers</p>
          </div>
          <div>
            <p className="font-display text-lg font-extrabold tabular-nums">1,92M</p>
            <p className="font-mono text-[10px] uppercase text-[#0D0D11]/70">Opiniones</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="relative z-10 flex flex-col gap-2.5 animate-kinetic-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRestart();
          }}
          className="w-full min-h-[48px] bg-[#CCFF00] text-[#0D0D11] border-2 border-[#0D0D11] brutal-shadow-pink px-4 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Volver a empezar</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="w-full min-h-[44px] bg-white/10 hover:bg-white/20 text-white border border-white/25 px-4 py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-[#CCFF00] font-semibold">Resumen copiado al portapapeles</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copiar resumen 2026</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
