import { useState } from 'react';
import { Check, Copy, MessageSquareHeart, Receipt, RotateCcw } from 'lucide-react';
import {
  DIGITAL_CAMPAIGNS,
  SHARE_SUMMARY_TEXT,
} from '../../data/wrappedData';
import { formatEsNumber, useCountUp } from '../../hooks/useCountUp';
import { LavaLampBackground } from '../LavaLampBackground';

interface OutroProps {
  onRestart: () => void;
}

const WAVEFORM_BARS = [38, 62, 48, 84, 96, 65, 52, 88, 100, 74, 58, 92, 68, 44, 78, 86];

const BARCODE_BARS = [
  { x: 0, w: 4 }, { x: 7, w: 2 }, { x: 12, w: 5 }, { x: 20, w: 2 }, { x: 25, w: 3 },
  { x: 31, w: 2 }, { x: 36, w: 6 }, { x: 45, w: 2 }, { x: 50, w: 4 }, { x: 57, w: 2 },
  { x: 63, w: 3 }, { x: 69, w: 5 }, { x: 77, w: 2 }, { x: 82, w: 2 }, { x: 87, w: 4 },
  { x: 94, w: 3 }, { x: 100, w: 6 }, { x: 109, w: 2 }, { x: 114, w: 3 }, { x: 120, w: 2 },
  { x: 125, w: 5 }, { x: 133, w: 2 }, { x: 138, w: 4 }, { x: 145, w: 2 }, { x: 150, w: 3 },
  { x: 156, w: 5 }, { x: 164, w: 2 }, { x: 169, w: 4 }, { x: 176, w: 2 }, { x: 181, w: 5 },
  { x: 189, w: 2 }, { x: 194, w: 3 }, { x: 200, w: 4 },
];

export function SlideChannelDigital() {
  return (
    <div className="relative h-full w-full bg-[#0a0a0a] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="dark" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#f1d8de] font-display text-[11px] font-bold uppercase tracking-[0.22em]">
          <Receipt className="w-3.5 h-3.5" />
          <span>07 · Campañas Digitales</span>
        </div>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Del ticket al <em className="font-light italic text-[#f1d8de]">premio</em>
        </h2>
      </div>

      {/* Purchase Ticket / Receipt Card with Barcode */}
      <div className="relative z-10 my-auto animate-kinetic-2">
        <div className="bg-[#faf8f5] text-[#0a0a0a] rounded-t-[20px] shadow-corporate overflow-hidden border-x border-t border-white">
          {/* Top receipt meta header */}
          <div className="bg-[#f1d8de]/55 px-4 py-2.5 border-b border-dashed border-[#c73346]/35 flex items-center justify-between">
            <span className="font-ui text-[10px] font-bold tracking-[0.18em] text-[#7a1f2a] uppercase">
              TICKET DIGITAL · SAMPLIA
            </span>
            <span className="font-ui text-[10px] font-semibold tracking-wider text-[#c73346] tabular-nums">
              TOP 03 · 2026
            </span>
          </div>

          {/* Receipt items */}
          <div className="px-4 py-3.5 space-y-2.5">
            <div className="flex items-center justify-between font-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666666] pb-1.5 border-b border-dashed border-[#cccccc]">
              <span>Campaña</span>
              <span>Promoción</span>
            </div>

            {DIGITAL_CAMPAIGNS.map((camp) => (
              <div
                key={camp.rank}
                className="flex items-center justify-between gap-3 py-1.5 border-b border-dashed border-[#e2ded8] last:border-b-0"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-ui text-[11px] font-bold bg-[#c73346] text-white px-2 py-0.5 rounded-full tabular-nums shrink-0">
                    {camp.rank}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-[#0a0a0a] leading-tight">
                      {camp.brand}
                    </p>
                    {camp.detail && (
                      <p className="font-ui text-[11px] font-medium text-[#5a5a5a] mt-0.5 truncate">
                        {camp.detail}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#c73346] shrink-0">
                  #TOP{Number(camp.rank)}
                </span>
              </div>
            ))}
          </div>

          {/* Perforated receipt divider & crisp SVG barcode */}
          <div className="px-4 pt-3 pb-3.5 border-t border-dashed border-[#bfbfbf] bg-white/75 flex flex-col items-center gap-1.5">
            <svg
              viewBox="0 0 204 38"
              className="w-full max-w-[230px] h-9 text-[#0a0a0a]"
              aria-hidden="true"
            >
              {BARCODE_BARS.map((bar) => (
                <rect
                  key={bar.x}
                  x={bar.x}
                  y="0"
                  width={bar.w}
                  height="38"
                  fill="currentColor"
                />
              ))}
            </svg>
            <div className="w-full max-w-[230px] flex items-center justify-between font-ui text-[10px] font-semibold tracking-[0.22em] text-[#5a5a5a] tabular-nums">
              <span>8 412026</span>
              <span>070326</span>
            </div>
          </div>
        </div>

        {/* Serrated thermal receipt bottom edge */}
        <svg
          viewBox="0 0 360 12"
          preserveAspectRatio="none"
          className="w-full h-3 text-[#faf8f5] block"
          aria-hidden="true"
        >
          <polygon
            fill="currentColor"
            points="0,0 10,12 20,0 30,12 40,0 50,12 60,0 70,12 80,0 90,12 100,0 110,12 120,0 130,12 140,0 150,12 160,0 170,12 180,0 190,12 200,0 210,12 220,0 230,12 240,0 250,12 260,0 270,12 280,0 290,12 300,0 310,12 320,0 330,12 340,0 350,12 360,0"
          />
        </svg>
      </div>

      <div className="relative z-10 h-2" aria-hidden="true" />
    </div>
  );
}

export function SlideSurveys() {
  const surveys = useCountUp(814899, true, 1200);

  return (
    <div className="relative h-full w-full bg-[#f1d8de] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="pink" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <div className="inline-flex items-center gap-2 text-[#c73346] font-display text-[11px] font-bold uppercase tracking-[0.22em]">
          <MessageSquareHeart className="w-3.5 h-3.5" />
          <span>08 · Tu opinión cuenta</span>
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
            Encuestas completadas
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
        <div className="bg-white/92 backdrop-blur-md text-[#0a0a0a] border border-white rounded-[20px] p-4 shadow-corporate flex flex-col justify-between">
          <span className="font-display text-[10px] uppercase tracking-[0.14em] font-bold text-[#c73346]">
            Encuestas diarias
          </span>
          <p className="font-display text-2xl font-black tabular-nums mt-1.5">2.233</p>
        </div>

        <div className="bg-white/92 backdrop-blur-md text-[#0a0a0a] border border-white rounded-[20px] p-4 shadow-corporate flex flex-col justify-between">
          <span className="font-display text-[10px] uppercase tracking-[0.14em] font-bold text-[#c73346]">
            Categorías de productos
          </span>
          <p className="font-display text-2xl font-black tabular-nums mt-1.5">30</p>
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

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#f1d8de]">
          09 · Cierre 2026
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
        <div className="bg-white/95 backdrop-blur-md text-[#0a0a0a] rounded-[24px] px-2.5 py-4 shadow-corporate grid grid-cols-3 text-center animate-kinetic-3">
          <div className="px-1">
            <p className="font-display text-[clamp(0.95rem,4.3vw,1.15rem)] font-black tabular-nums whitespace-nowrap text-[#c73346]">
              2.416.369
            </p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a] mt-0.5">
              Escaneos QR
            </p>
          </div>
          <div className="px-1 border-x border-[#e6e6e6]">
            <p className="font-display text-[clamp(0.95rem,4.3vw,1.15rem)] font-black tabular-nums whitespace-nowrap text-[#0a0a0a]">
              1.428.500
            </p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a] mt-0.5">
              Tryers
            </p>
          </div>
          <div className="px-1">
            <p className="font-display text-[clamp(0.95rem,4.3vw,1.15rem)] font-black tabular-nums whitespace-nowrap text-[#c73346]">
              814.899
            </p>
            <p className="font-ui text-[10px] uppercase tracking-wider text-[#5a5a5a] mt-0.5">
              Encuestas
            </p>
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
