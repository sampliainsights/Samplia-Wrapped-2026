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
  const isRed = slideMeta.surface === 'red';

  const trackBg = isLight ? 'bg-[#0a0a0a]/15' : 'bg-white/25';
  const trackDone = isLight ? 'bg-[#c73346]' : 'bg-white';
  const trackActive = isLight ? 'bg-[#c73346]' : 'bg-white';
  const subTone = isLight ? 'text-[#5a5a5a]' : 'text-white/75';
  const buttonSurface = isLight
    ? 'bg-white/75 hover:bg-white text-[#0a0a0a] border-[#e6e6e6] shadow-sm'
    : 'bg-white/12 hover:bg-white/22 text-white border-white/25';

  return (
    <>
      <header
        className="absolute top-0 inset-x-0 z-30 flex flex-col gap-2.5 px-4 pt-3.5 pb-2 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Segmented story progress bar */}
        <div
          className="grid grid-cols-10 gap-1"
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
                  className={`block h-[3px] w-full overflow-hidden rounded-full transition-transform duration-150 group-hover:scale-y-150 ${trackBg}`}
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

        {/* Corporate Logo HUD Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center min-w-0">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/samplia_redondo_3b4927bb.png`}
              alt="Samplia"
              className={`w-8 h-8 rounded-full object-contain shrink-0 ${
                isRed ? 'bg-white p-[1.5px] shadow-sm' : ''
              }`}
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`font-ui text-xs font-semibold tabular-nums px-2 ${subTone}`}
              aria-live="polite"
            >
              {String(currentIndex + 1).padStart(2, '0')} / {SLIDES.length}
            </span>

            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Reanudar reproducción' : 'Pausar reproducción'}
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border transition-colors cursor-pointer ${buttonSurface}`}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onToggleIndex}
              aria-label={isIndexOpen ? 'Cerrar índice' : 'Abrir índice de diapositivas'}
              aria-expanded={isIndexOpen}
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border transition-colors cursor-pointer ${buttonSurface}`}
            >
              {isIndexOpen ? <X className="w-4 h-4" /> : <Grid2X2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide quick-jump overlay */}
      {isIndexOpen && (
        <div
          className="absolute inset-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md text-white p-5 flex flex-col justify-between overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
              <div>
                <p className="font-display text-[11px] font-bold tracking-[0.2em] uppercase text-[#f1d8de]">
                  Capítulos 2026
                </p>
                <h2 className="font-display text-xl font-extrabold mt-0.5">
                  Índice <em className="font-light italic">Wrapped</em>
                </h2>
              </div>
              <button
                type="button"
                onClick={onToggleIndex}
                aria-label="Cerrar índice"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-white/25 hover:bg-white/15 cursor-pointer"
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
                    className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer min-h-[60px] ${
                      active
                        ? 'bg-[#c73346] text-white border-[#c73346] shadow-brand'
                        : 'bg-white/6 text-white border-white/12 hover:bg-white/12'
                    }`}
                  >
                    <span
                      className={`block font-ui text-[10px] font-semibold uppercase tracking-wider tabular-nums ${
                        active ? 'text-[#f1d8de]' : 'text-[#dc97ad]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {slide.slug}
                    </span>
                    <span className="block font-display font-bold text-xs leading-snug mt-0.5 line-clamp-1">
                      {slide.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-ui text-[11px] text-white/60 text-center pt-4">
            Usa las flechas ← → o pulsa los laterales para navegar
          </p>
        </div>
      )}
    </>
  );
}
