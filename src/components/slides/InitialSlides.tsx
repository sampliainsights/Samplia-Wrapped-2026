import { ArrowRight, Clock, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { WEEKLY_FREQUENCY } from '../../data/wrappedData';
import { formatEsNumber, useCountUp } from '../../hooks/useCountUp';
import { LavaLampBackground } from '../LavaLampBackground';

interface SlideProps {
  onNext: () => void;
}

export function SlideIntro({ onNext }: SlideProps) {
  return (
    <div className="relative h-full w-full bg-[#c73346] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="red" showTrama />

      {/* Spacer to preserve vertical balance without Edición Anual eyebrow */}
      <div className="relative z-10 h-4" aria-hidden="true" />

      {/* Center hero typography */}
      <div className="relative z-10 my-auto space-y-5">
        <p className="font-display font-light italic text-lg text-[#f1d8de] tracking-[-0.01em] animate-kinetic-1">
          Turning <span className="font-bold not-italic text-white">tryers</span> into buyers.
        </p>

        <h1 className="font-display text-[clamp(2.8rem,11vw,3.9rem)] font-extrabold leading-[0.94] tracking-[-0.03em] animate-kinetic-2">
          Samplia
          <span className="block font-light italic text-[#f1d8de]">Wrapped</span>
          <span className="block">2026</span>
        </h1>

        <p className="text-sm sm:text-base text-white/88 max-w-[30ch] leading-relaxed font-normal animate-kinetic-3">
          Todo lo que descubriste, escaneaste y valoraste en un año histórico de experiencias phygital.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 animate-kinetic-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="w-full min-h-[52px] bg-white text-[#0a0a0a] rounded-full shadow-corporate px-6 py-3.5 font-display font-bold text-sm flex items-center justify-between hover:bg-[#f1d8de] transition-colors cursor-pointer"
        >
          <span>Empezar el recorrido</span>
          <ArrowRight className="w-5 h-5 text-[#c73346]" />
        </button>
      </div>
    </div>
  );
}

export function SlideCommunity() {
  const count = useCountUp(1428500, true, 1200);
  const monthlyActive = useCountUp(383125, true, 1200);

  return (
    <div className="relative h-full w-full bg-white text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="white" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          01 · Comunidad Samplia
        </p>
        <h2 className="font-display text-[clamp(1.9rem,6.8vw,2.5rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Una comunidad que <em className="font-light italic text-[#c73346]">no deja de crecer</em>.
        </h2>
      </div>

      {/* Hero counter cards */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div className="bg-[#c73346] text-white rounded-[24px] p-5 shadow-brand">
          <p className="font-display text-[11px] font-bold uppercase text-[#f1d8de] tracking-[0.18em]">
            Total tryers registrados
          </p>
          <p className="font-display text-[clamp(2.45rem,10vw,3.3rem)] font-black tabular-nums leading-[0.9] tracking-[-0.04em] mt-2">
            {formatEsNumber(count)}
          </p>
        </div>

        <div className="bg-[#f1d8de]/90 backdrop-blur-md text-[#0a0a0a] border border-[#dc97ad]/45 rounded-[22px] p-4 shadow-corporate">
          <p className="font-display text-[11px] font-bold uppercase text-[#7a1f2a] tracking-[0.16em]">
            Usuarios activos cada mes
          </p>
          <p className="font-display text-[clamp(1.95rem,8vw,2.6rem)] font-black tabular-nums leading-[0.95] tracking-[-0.03em] text-[#c73346] mt-1.5">
            {formatEsNumber(monthlyActive)}
          </p>
        </div>
      </div>

      {/* Bottom split cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3 animate-kinetic-3">
        <div className="bg-white/85 backdrop-blur-md text-[#0a0a0a] border border-[#e6e6e6] rounded-[20px] p-4 shadow-corporate">
          <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#c73346] font-bold">
            Altas 2026
          </span>
          <p className="font-display text-2xl font-black tabular-nums tracking-tight mt-1">
            +157.754
          </p>
          <p className="text-[11px] text-[#5a5a5a] mt-0.5">Nuevos tryers</p>
        </div>

        <div className="bg-white/85 backdrop-blur-md text-[#0a0a0a] border border-[#e6e6e6] rounded-[20px] p-4 shadow-corporate">
          <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#c73346] font-bold">
            Presencia
          </span>
          <p className="font-display text-2xl font-black tabular-nums tracking-tight mt-1">
            50
          </p>
          <p className="text-[11px] text-[#5a5a5a] mt-0.5">Capitales de provincia</p>
        </div>
      </div>
    </div>
  );
}

export function SlideStadium() {
  const stadiums = useCountUp(17, true, 1000);

  return (
    <div className="relative h-full w-full bg-[#0a0a0a] text-white flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      {/* Fallback crimson atmospheric gradient + Duotone Stadium Photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(145deg,#c73346_0%,#7a1f2a_48%,#0a0a0a_100%)]"
      />
      <img
        src={`${import.meta.env.BASE_URL}src/assets/images/stadium_crowd_aerial_1796993362560.jpg`}
        alt="Gradas llenas en estadio de fútbol iluminado"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 opacity-55"
      />
      {/* Corporate Rojo Intenso duotone tint + organic lava lamp overlay + dark readability scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#c73346]/60 mix-blend-multiply" />
      <LavaLampBackground surface="dark" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/75 via-[#0a0a0a]/45 to-[#0a0a0a]/92"
      />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#f1d8de]">
          02 · En perspectiva
        </p>
        <h2 className="font-display text-[clamp(1.9rem,6.8vw,2.5rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Hazte la idea de <em className="font-light italic text-[#f1d8de]">cuántos somos</em>
        </h2>
      </div>

      {/* Central stadium highlight */}
      <div className="relative z-10 my-auto animate-kinetic-2">
        <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#f1d8de] mb-2">
          Llenaríamos 17 veces el Santiago Bernabéu
        </p>
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[clamp(4.4rem,18vw,5.8rem)] font-black leading-[0.85] tracking-[-0.05em] text-[#f1d8de] tabular-nums">
            {stadiums}×
          </span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            estadios llenos <em className="font-light italic">hasta la bandera</em>
          </span>
        </div>
      </div>

      {/* Tabular comparison card */}
      <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] p-4 animate-kinetic-3">
        <div className="flex items-center justify-between text-xs border-b border-white/15 pb-2.5 mb-2.5">
          <span className="text-white/80">Comunidad Samplia</span>
          <span className="font-ui font-bold tabular-nums text-[#f1d8de]">1.428.500</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/80">Aforo Estadio Bernabéu</span>
          <span className="font-ui font-bold tabular-nums text-white">81.044</span>
        </div>
      </div>
    </div>
  );
}

export function SlideActivePulse() {
  const peak = useCountUp(412000, true, 1000);
  const dip = useCountUp(198400, true, 1000);

  return (
    <div className="relative h-full w-full bg-[#f7f4ef] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="cream" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          03 · Pulso estacional
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Picos de euforia y <em className="font-light italic text-[#c73346]">respiro</em> estival
        </h2>
      </div>

      {/* Corporate split comparison cards */}
      <div className="relative z-10 my-auto flex flex-col gap-3 animate-kinetic-2">
        <div className="bg-[#c73346] text-white rounded-[24px] p-5 shadow-brand">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#f1d8de]">
              Pico máximo · Noviembre
            </span>
            <span className="inline-flex items-center gap-1 font-ui text-xs font-semibold text-[#f1d8de] tabular-nums">
              <TrendingUp className="w-3.5 h-3.5" />
              +28,4%
            </span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-black tabular-nums tracking-[-0.03em] mt-1.5">
            {formatEsNumber(peak)}
          </p>
          <p className="text-xs text-white/85 mt-1">
            Usuarios activos mensuales durante Black Sampling.
          </p>
        </div>

        <div className="bg-white/88 backdrop-blur-md text-[#0a0a0a] border border-[#e6e6e6] rounded-[24px] p-5 shadow-corporate">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#5a5a5a]">
              Valle de actividad · Agosto
            </span>
            <span className="inline-flex items-center gap-1 font-ui text-xs font-semibold text-[#c73346] tabular-nums">
              <TrendingDown className="w-3.5 h-3.5" />
              -18,5%
            </span>
          </div>
          <p className="font-display text-3xl sm:text-4xl font-black tabular-nums tracking-[-0.03em] mt-1.5">
            {formatEsNumber(dip)}
          </p>
          <p className="text-xs text-[#5a5a5a] mt-1">
            Descenso estival en ciudad antes del rebote de septiembre (+34%).
          </p>
        </div>
      </div>

      {/* Clean trend line footer */}
      <div className="relative z-10 bg-white/88 backdrop-blur-md border border-[#e6e6e6] rounded-[20px] px-4 py-3 flex items-center justify-between gap-3 shadow-corporate animate-kinetic-3">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.16em] text-[#5a5a5a] font-bold">
            Media mensual 2026
          </p>
          <p className="font-display text-lg font-extrabold tabular-nums">318.900 activos/mes</p>
        </div>
        <svg viewBox="0 0 110 38" className="w-24 h-9 shrink-0" aria-hidden="true">
          <polyline
            fill="none"
            stroke="#c73346"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="4,26 22,20 40,22 58,14 72,32 90,10 106,6"
          />
          <circle cx="72" cy="32" r="4" fill="#f1d8de" stroke="#c73346" strokeWidth="2" />
          <circle cx="106" cy="6" r="4.5" fill="#c73346" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

export function SlideScans() {
  const scans = useCountUp(2416369, true, 1250);

  return (
    <div className="relative h-full w-full bg-[#f1d8de] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="pink" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          03 · Escaneos e interacciones
        </p>
        <h2 className="font-display text-[clamp(1.85rem,6.5vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] mt-2">
          Cada código nos <em className="font-light italic text-[#7a1f2a]">acercó</em> más
        </h2>
      </div>

      {/* Giant scan count + peak pill + weekly distribution chart */}
      <div className="relative z-10 my-auto space-y-3 animate-kinetic-2">
        <div>
          <p className="font-display text-[clamp(2.35rem,9.5vw,3.2rem)] font-black tabular-nums leading-[0.9] tracking-[-0.04em] text-[#0a0a0a]">
            {formatEsNumber(scans)}
          </p>
          <p className="font-medium text-xs sm:text-sm text-[#0a0a0a]/80 mt-1">
            escaneos QR en 2026
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#c73346] text-white px-4 py-1.5 rounded-full shadow-brand">
          <Clock className="w-4 h-4 text-[#f1d8de] shrink-0" />
          <span className="font-ui text-xs font-semibold tabular-nums">
            Hora punta · Viernes 18:30 h
          </span>
        </div>

        {/* Vertical frequency bar chart styled after corporate dashboard */}
        <div className="bg-white/90 backdrop-blur-md border border-white rounded-[24px] p-3.5 shadow-corporate">
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a5a5a]">
              Distribución L–D
            </span>
            <span className="font-ui text-xs font-bold text-[#c73346] tabular-nums">
              Vie + Sáb = 63%
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
            {WEEKLY_FREQUENCY.map((item, idx) => (
              <div key={item.day} className="flex flex-col items-center justify-end h-full gap-1">
                <span
                  className={`font-ui text-[10px] font-semibold tabular-nums ${
                    item.peak ? 'text-[#c73346]' : 'text-[#5a5a5a]'
                  }`}
                >
                  {item.pct}%
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    style={{ height: `${item.heightPct}%` }}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      item.peak
                        ? 'bg-[#c73346]'
                        : idx % 2 === 0
                        ? 'bg-[#cb4a5f]'
                        : 'bg-[#dc97ad]'
                    }`}
                  />
                </div>
                <span
                  className={`font-ui text-[11px] font-semibold ${
                    item.peak ? 'text-[#c73346]' : 'text-[#0a0a0a]'
                  }`}
                >
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom daily average */}
      <div className="relative z-10 flex items-center justify-between bg-[#0a0a0a] text-white rounded-[20px] px-4 py-3 shadow-corporate animate-kinetic-3">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.16em] font-bold text-[#f1d8de]">
            Ritmo diario medio
          </p>
          <p className="font-display text-lg font-extrabold tabular-nums">6.620 escaneos/día</p>
        </div>
        <Sparkles className="w-5 h-5 text-[#f1d8de]" />
      </div>
    </div>
  );
}

const TOP_SUCCESSES = [
  {
    rank: '01',
    brand: 'Fairy',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Gif_b9y7ykb9y7ykb9y7_11ff4e3d.gif`,
    alt: 'Fairy Poder 3 en 1',
    frameBg: 'bg-[#f4f4f4]',
  },
  {
    rank: '02',
    brand: 'Navidul',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Gif_yioop2yioop2yioo_7657d6f8.gif`,
    alt: 'Navidul Nuestros Ibéricos',
    frameBg: 'bg-[#f4f4f4]',
  },
  {
    rank: '03',
    brand: 'Ziaja',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Gif_jrrwtnjrrwtnjrrw_65f69b2f.gif`,
    alt: 'Ziaja cuidado facial',
    frameBg: 'bg-[#17364d]',
  },
  {
    rank: '04',
    brand: 'Mr Brownie',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Gif_rr24ncrr24ncrr24_926c6082.gif`,
    alt: 'Mr Brownie Chocolate Brownies',
    frameBg: 'bg-black',
  },
];

export function SlideUserAverage() {
  const avg = useCountUp(4, true, 900);

  return (
    <div className="relative h-full w-full bg-[#f7f4ef] text-[#0a0a0a] flex flex-col justify-between p-5 pt-20 pb-6 overflow-hidden">
      <LavaLampBackground surface="cream" showTrama />

      <div className="relative z-10 animate-kinetic-1">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#c73346]">
          06 · Tu año en muestras
        </p>
        <h2 className="font-display text-[clamp(1.75rem,6vw,2.25rem)] font-extrabold leading-[1.06] tracking-[-0.02em] mt-1.5">
          Este año, cada usuario recibió de media{' '}
          <em className="font-light italic text-[#c73346] tabular-nums">{avg} samplings</em>
        </h2>
      </div>

      {/* Visual Leaderboard with animated GIFs */}
      <div className="relative z-10 my-auto space-y-2.5 animate-kinetic-2">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#5a5a5a]">
          Los grandes éxitos fueron
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          {TOP_SUCCESSES.map((item, idx) => (
            <div
              key={item.rank}
              className="bg-white/95 backdrop-blur-md border border-[#e6e6e6] rounded-[18px] p-2 shadow-corporate flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-1.5 px-1 pt-0.5">
                <span
                  className={`font-ui text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums shrink-0 ${
                    idx === 0
                      ? 'bg-[#c73346] text-white'
                      : 'bg-[#f1d8de] text-[#c73346]'
                  }`}
                >
                  {item.rank}
                </span>
                <p className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-[#0a0a0a] truncate">
                  {item.brand}
                </p>
              </div>

              <div
                className={`relative w-full h-[126px] sm:h-[154px] rounded-[12px] overflow-hidden ${item.frameBg}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 h-1" aria-hidden="true" />
    </div>
  );
}
