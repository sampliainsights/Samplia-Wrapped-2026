import { useState } from 'react';
import { Check, Copy, Cpu, MessageSquareHeart, RotateCcw, ShoppingBag, Smartphone } from 'lucide-react';
import {
  DIGITAL_CAMPAIGNS,
  MACHINE_CAMPAIGNS,
  SHARE_SUMMARY_TEXT,
  STORE_CAMPAIGNS,
} from '../../data/wrappedData';
import { formatEsNumber, useCountUp } from '../../hooks/useCountUp';
import { LavaLampBackground } from '../LavaLampBackground';

interface OutroProps {
  onRestart: () => void;
}

const WAVEFORM_BARS = [38, 62, 48, 84, 96, 65, 52, 88, 100, 74, 58, 92, 68, 44, 78, 86];

export function SlideChannelDigital() {
  const total = useCountUp(1290400, true, 1100);

  return (
    <div className="relative h-full w-full bg-[#0a0a0a] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="dark" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#f1d8de] font-display text-[11px] font-bold uppercase tracking-[0.22em]">
          <Smartphone className="w-3.5 h-3.5" />
          <span>08 · Canal Digital</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Directo a tu móvil y <em className="font-light italic text-[#f1d8de]">buzón</em>
        </h2>
      </div>

      {/* Digital channel metric box */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="bg-white/10 backdrop-blur-md border border-white/18 rounded-[22px] p-4 shadow-corporate">
          <div className="flex items-center justify-between border-b border-white/12 pb-2 mb-2">
            <span className="font-display text-[10px] font-bold tracking-[0.16em] text-[#f1d8de] uppercase">
              Muestras digitales · 2026
            </span>
            <span className="font-ui text-[10px] font-semibold text-[#dc97ad]">33,6% DEL TOTAL</span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-black tabular-nums tracking-[-0.03em] text-white">
            {formatEsNumber(total)}
          </p>
        </div>

        {/* Top 3 Digital campaigns */}
        <div className="space-y-2">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc97ad]">
            Top campañas Digital
          </p>
          {DIGITAL_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="bg-white/8 backdrop-blur-md border border-white/14 rounded-[18px] px-4 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-display text-xs font-extrabold text-[#c73346] bg-[#f1d8de] px-2 py-0.5 rounded-full tabular-nums shrink-0">
                  {camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-white/70 truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-ui text-xs font-bold tabular-nums text-[#f1d8de] shrink-0">
                {camp.units}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="relative z-10 font-ui text-[11px] text-white/65 text-center animate-kinetic-3">
        Envíos personalizados + códigos canjeables online
      </p>
    </div>
  );
}

export function SlideChannelMachines() {
  const total = useCountUp(1742310, true, 1100);

  return (
    <div className="relative h-full w-full bg-[#c73346] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="red" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#f1d8de] font-display text-[11px] font-bold uppercase tracking-[0.22em]">
          <Cpu className="w-3.5 h-3.5" />
          <span>09 · Canal Máquinas</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Nuestras máquinas <em className="font-light italic text-[#f1d8de]">24/7</em>
        </h2>
      </div>

      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="bg-[#0a0a0a]/85 backdrop-blur-md text-white rounded-[22px] p-4 shadow-corporate">
          <div className="flex items-center justify-between text-[10px] font-display font-bold tracking-[0.16em] text-[#f1d8de] uppercase mb-1">
            <span>Dispensadas en Metro y C.C.</span>
            <span>45,3% DEL TOTAL</span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-black tabular-nums tracking-[-0.03em]">
            {formatEsNumber(total)}
          </p>
        </div>

        {/* Smart vending slot cards */}
        <div className="space-y-2">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1d8de]">
            Top campañas Máquinas
          </p>
          {MACHINE_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="bg-white/94 backdrop-blur-md text-[#0a0a0a] rounded-[18px] px-4 py-2.5 flex items-center justify-between gap-2 shadow-corporate"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-display text-xs font-extrabold bg-[#f1d8de] text-[#c73346] px-2 py-0.5 rounded-full tabular-nums shrink-0">
                  {camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-[#5a5a5a] truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-ui text-xs font-bold tabular-nums text-[#c73346] shrink-0">
                {camp.units}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="relative z-10 font-ui text-[11px] text-white/85 text-center animate-kinetic-3">
        El canal rey en recogida instantánea con QR
      </p>
    </div>
  );
}

export function SlideChannelStores() {
  const total = useCountUp(810200, true, 1100);

  return (
    <div className="relative h-full w-full bg-white text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="white" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>10 · Canal Tiendas</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Del lineal directo a tu <em className="font-light italic text-[#c73346]">cesta</em>
        </h2>
      </div>

      {/* Retail perforated receipt ticket */}
      <div className="relative z-10 my-auto bg-[#f7f4ef]/95 backdrop-blur-md border border-[#e6e6e6] rounded-[24px] p-4 shadow-corporate space-y-3 animate-kinetic-2">
        <div className="flex items-end justify-between border-b border-dashed border-[#cccccc] pb-3">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.16em] font-bold text-[#c73346]">
              Canjes en supermercados
            </p>
            <p className="font-display text-3xl font-black tabular-nums tracking-tight mt-0.5">
              {formatEsNumber(total)}
            </p>
          </div>
          <span className="font-ui text-xs font-bold bg-[#c73346] text-white px-2.5 py-1 rounded-full tabular-nums">
            21,1%
          </span>
        </div>

        <div className="space-y-2">
          {STORE_CAMPAIGNS.map((camp) => (
            <div
              key={camp.rank}
              className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[#e6e6e6] last:border-b-0"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-ui font-bold text-[#c73346] tabular-nums">
                  #{camp.rank}
                </span>
                <div className="min-w-0">
                  <p className="font-bold truncate">{camp.brand}</p>
                  <p className="text-[11px] text-[#5a5a5a] truncate">{camp.product}</p>
                </div>
              </div>
              <span className="font-ui font-bold tabular-nums shrink-0">{camp.units}</span>
            </div>
          ))}
        </div>

        {/* Crisp SVG retail barcode */}
        <div className="pt-2 border-t border-dashed border-[#cccccc] flex items-center justify-between">
          <svg viewBox="0 0 180 28" className="h-6 w-36 text-[#0a0a0a]" aria-hidden="true">
            {[
              0, 6, 10, 18, 22, 30, 36, 40, 48, 52, 60, 66, 72, 78, 86, 92, 98, 106, 112, 118,
              126, 134, 140, 148, 154, 162, 168, 174,
            ].map((x, i) => (
              <rect key={x} x={x} y="0" width={i % 3 === 0 ? 4 : 2} height="28" fill="currentColor" />
            ))}
          </svg>
          <span className="font-ui text-[10px] font-semibold text-[#5a5a5a] tabular-nums">
            RETAIL · 2026
          </span>
        </div>
      </div>

      <p className="relative z-10 font-ui text-[11px] font-medium text-center text-[#5a5a5a] animate-kinetic-3">
        +1.200 puntos de venta asociados en toda España
      </p>
    </div>
  );
}

export function SlideSurveys() {
  const surveys = useCountUp(1920450, true, 1200);

  return (
    <div className="relative h-full w-full bg-[#f1d8de] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="pink" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#c73346] font-display text-[11px] font-bold uppercase tracking-[0.22em]">
          <MessageSquareHeart className="w-3.5 h-3.5" />
          <span>11 · Tu opinión cuenta</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          La voz que guía a las <em className="font-light italic text-[#7a1f2a]">marcas</em>
        </h2>
      </div>

      {/* Survey counter + audio waveform */}
      <div className="relative z-10 my-auto space-y-4 animate-kinetic-2">
        <div>
          <p className="font-display text-[clamp(2.5rem,10vw,3.4rem)] font-black tabular-nums leading-[0.9] tracking-[-0.04em] text-[#c73346]">
            {formatEsNumber(surveys)}
          </p>
          <p className="text-sm text-[#0a0a0a]/80 font-medium mt-1.5">
            encuestas y valoraciones reales completadas
          </p>
        </div>

        {/* Waveform visualizer */}
        <div
          className="bg-[#0a0a0a] text-white rounded-[24px] p-4 shadow-corporate"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[10px] font-display font-bold tracking-[0.16em] text-[#dc97ad] mb-3">
            <span>PULSO DE OPINIONES</span>
            <span className="text-[#f1d8de]">FEEDBACK REAL</span>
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
                    ? 'bg-[#c73346]'
                    : idx % 2 === 0
                    ? 'bg-[#dc97ad]'
                    : 'bg-[#f1d8de]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Insight cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 animate-kinetic-3">
        <div className="bg-white/92 backdrop-blur-md text-[#0a0a0a] border border-white rounded-[20px] p-4 shadow-corporate">
          <span className="font-display text-[10px] uppercase tracking-[0.16em] font-bold text-[#c73346]">
            Nota media
          </span>
          <p className="font-display text-2xl font-black tabular-nums mt-1">4,7 / 5</p>
        </div>

        <div className="bg-white/92 backdrop-blur-md text-[#0a0a0a] border border-white rounded-[20px] p-4 shadow-corporate">
          <span className="font-display text-[10px] uppercase tracking-[0.16em] font-bold text-[#c73346]">
            Recompra
          </span>
          <p className="font-display text-2xl font-black tabular-nums mt-1">68%</p>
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
    <div className="relative h-full w-full bg-[#c73346] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="red" showTrama />

      {/* Corporate corner brackets (esquineros) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-4 w-8 h-8 border-t-2 border-l-2 border-white/40 z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 right-4 w-8 h-8 border-b-2 border-r-2 border-white/40 z-10"
      />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#f1d8de]">
          12 · Cierre 2026
        </p>
      </div>

      <div className="relative z-10 my-auto space-y-4">
        <h2 className="font-display text-[clamp(2.2rem,8.5vw,3.1rem)] font-extrabold leading-[0.98] tracking-[-0.03em] animate-kinetic-1">
          <em className="font-light italic text-[#f1d8de]">Gracias</em> por probar un 2026 inolvidable.
        </h2>

        <p className="font-display text-sm font-semibold tracking-[0.06em] text-[#f1d8de] animate-kinetic-2">
          Turning tryers into buyers · #SampliaWrapped2026
        </p>

        {/* Summary strip */}
        <div className="bg-white/95 backdrop-blur-md text-[#0a0a0a] rounded-[24px] p-4 shadow-corporate grid grid-cols-3 gap-2 text-center animate-kinetic-3">
          <div>
            <p className="font-display text-xl font-black tabular-nums text-[#c73346]">2,42M</p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a]">Muestras</p>
          </div>
          <div className="border-x border-[#e6e6e6]">
            <p className="font-display text-xl font-black tabular-nums text-[#0a0a0a]">1,42M</p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a]">Tryers</p>
          </div>
          <div>
            <p className="font-display text-xl font-black tabular-nums text-[#c73346]">1,92M</p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a]">Opiniones</p>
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
          className="w-full min-h-[50px] bg-white text-[#0a0a0a] rounded-full shadow-corporate px-5 py-3 font-display font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#f1d8de] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#c73346]" />
          <span>Volver a empezar</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="w-full min-h-[44px] bg-white/12 hover:bg-white/22 text-white border border-white/25 px-4 py-2.5 rounded-full font-ui font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#f1d8de]" />
              <span className="text-[#f1d8de] font-semibold">Resumen copiado al portapapeles</span>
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
