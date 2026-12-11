import { Grid2X2, Pause, Play, X } from 'lucide-react';
import { SLIDES, SlideMeta } from '../data/wrappedData';

interface StoryChromeProps {
  currentIndex: number;
  isPaused: boolean;
  isIndexOpen: boolean;
  slideMeta: SlideMeta;
  onSelectSlide: (index: number) => void;
  onTogglePause: () => void;
  onToggleIndex: () => void;
}

export function StoryChrome({
  currentIndex,
  isPaused,
  isIndexOpen,
  slideMeta,
  onSelectSlide,
  onTogglePause,
  onToggleIndex,
}: StoryChromeProps) {
  const isLight = slideMeta.isLightBg;

  const trackBg = isLight ? 'bg-[#0D0D11]/20' : 'bg-white/25';
  const trackDone = isLight ? 'bg-[#0D0D11]' : 'bg-[#CCFF00]';
  const trackActive = isLight ? 'bg-[#0D0D11]' : 'bg-[#CCFF00]';
  const textTone = isLight ? 'text-[#0D0D11]' : 'text-white';
  const buttonSurface = isLight
    ? 'bg-[#0D0D11]/10 hover:bg-[#0D0D11]/20 text-[#0D0D11] border-[#0D0D11]/25'
    : 'bg-white/12 hover:bg-white/22 text-white border-white/25';

  return (
    <>
      <header
        className="absolute top-0 inset-x-0 z-30 flex flex-col gap-2 px-4 pt-3.5 pb-2 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Segmented 14-slide story progress bar */}
        <div
          className="grid grid-cols-14 gap-1"
          role="tablist"
          aria-label="Progreso de Samplia Wrapped 2026"
        >
          {SLIDES.map((slide, idx) => {
            const isDone = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Ir a diapositiva ${idx + 1}: ${slide.title}`}
                onClick={() => onSelectSlide(idx)}
                className="group relative py-2 -my-2 flex items-center cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`block h-[3.5px] w-full overflow-hidden rounded-full transition-transform duration-150 group-hover:scale-y-150 ${trackBg}`}
                >
                  {isDone && <span className={`block h-full w-full ${trackDone}`} />}
                  {isCurrent && (
                    <span
                      key={`${currentIndex}-bar`}
                      style={
                        {
                          '--slide-duration': `${slide.durationMs}ms`,
                        } as React.CSSProperties
                      }
                      className={`block h-full w-full progress-fill-active ${
                        isPaused ? 'progress-fill-paused' : ''
                      } ${trackActive}`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* HUD Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className={`flex items-center gap-2 min-w-0 ${textTone}`}>
            <span className="font-display text-sm font-extrabold tracking-tight whitespace-nowrap">
              SAMPLIA
            </span>
            <span
              className={`font-mono text-[11px] font-bold px-1.5 py-0.5 border whitespace-nowrap ${
                isLight
                  ? 'border-[#0D0D11] bg-[#0D0D11] text-[#CCFF00]'
                  : 'border-[#CCFF00] bg-[#CCFF00] text-[#0D0D11]'
              }`}
            >
              2026
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`font-mono text-xs font-bold tabular-nums px-2 ${textTone}`}
              aria-live="polite"
            >
              {String(currentIndex + 1).padStart(2, '0')} / {SLIDES.length}
            </span>

            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Reanudar reproducción' : 'Pausar reproducción'}
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${buttonSurface}`}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onToggleIndex}
              aria-label={isIndexOpen ? 'Cerrar índice' : 'Abrir índice de diapositivas'}
              aria-expanded={isIndexOpen}
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${buttonSurface}`}
            >
              {isIndexOpen ? <X className="w-4 h-4" /> : <Grid2X2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide quick-jump overlay */}
      {isIndexOpen && (
        <div
          className="absolute inset-0 z-40 bg-[#0D0D11]/95 backdrop-blur-md text-white p-5 flex flex-col justify-between overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
              <div>
                <p className="font-mono text-[11px] text-[#CCFF00]">CAPÍTULOS 2026</p>
                <h2 className="font-display text-xl font-extrabold">Índice Wrapped</h2>
              </div>
              <button
                type="button"
                onClick={onToggleIndex}
                aria-label="Cerrar índice"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-white/25 hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SLIDES.map((slide, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onToggleIndex();
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer min-h-[58px] ${
                      active
                        ? 'bg-[#CCFF00] text-[#0D0D11] border-[#CCFF00] brutal-shadow-pink'
                        : 'bg-white/6 text-white border-white/15 hover:bg-white/12'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] font-bold tabular-nums ${
                        active ? 'text-[#0D0D11]/75' : 'text-[#CCFF00]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {slide.slug.toUpperCase()}
                    </span>
                    <span className="block font-semibold text-xs leading-snug mt-0.5 line-clamp-1">
                      {slide.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-[11px] text-white/60 text-center pt-4">
            Usa las flechas ← → o pulsa los laterales para navegar
          </p>
        </div>
      )}
    </>
  );
}
