import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StoryChrome } from './components/StoryChrome';
import {
  SlideCommunity,
  SlideIntro,
  SlideScans,
  SlideStadium,
  SlideUserAverage,
} from './components/slides/InitialSlides';
import {
  SlideCategories,
  SlideLoyalty,
  SlideSpeedStreaks,
} from './components/slides/MidDeckSlides';
import {
  SlideChannelDigital,
  SlideChannelMachines,
  SlideChannelStores,
  SlideOutro,
  SlideSurveys,
} from './components/slides/FinalSlides';
import { SLIDES } from './data/wrappedData';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = SLIDES[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === SLIDES.length - 1;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < SLIDES.length - 1 ? prev + 1 : prev));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setIsPaused(false);
    setIsIndexOpen(false);
  }, []);

  // Auto-advance timer (pauses on user pause, index drawer open, or final slide)
  useEffect(() => {
    if (isPaused || isIndexOpen || isLast) {
      return;
    }

    const timer = window.setTimeout(() => {
      goNext();
    }, currentSlide.durationMs);

    return () => window.clearTimeout(timer);
  }, [currentIndex, currentSlide.durationMs, isPaused, isIndexOpen, isLast, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isIndexOpen) {
        setIsIndexOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isIndexOpen]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isIndexOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.28) {
      goPrev();
    } else {
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const renderSlide = () => {
    switch (currentSlide.slug) {
      case 'intro':
        return <SlideIntro onNext={goNext} />;
      case 'comunidad':
        return <SlideCommunity />;
      case 'estadio':
        return <SlideStadium />;
      case 'escaneos':
        return <SlideScans />;
      case 'media-usuario':
        return <SlideUserAverage />;
      case 'velocidad-rachas':
        return <SlideSpeedStreaks />;
      case 'fidelidad':
        return <SlideLoyalty />;
      case 'categorias':
        return <SlideCategories />;
      case 'canal-digital':
        return <SlideChannelDigital />;
      case 'canal-maquinas':
        return <SlideChannelMachines />;
      case 'canal-tiendas':
        return <SlideChannelStores />;
      case 'encuestas':
        return <SlideSurveys />;
      case 'outro':
        return <SlideOutro onRestart={handleRestart} />;
      default:
        return <SlideIntro onNext={goNext} />;
    }
  };

  return (
    <main className="relative min-h-[100dvh] w-full bg-[#0a0a0a] flex flex-col items-center justify-center md:p-6 overflow-hidden">
      {/* Ambient desktop backdrop + subtle lava lamp glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 transition-opacity duration-500 ${currentSlide.ambientClass}`}
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none fixed -top-24 left-1/4 w-96 h-96 bg-[#c73346]/25 blur-3xl animate-lava-1"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none fixed -bottom-24 right-1/4 w-[28rem] h-[28rem] bg-[#cb4a5f]/20 blur-3xl animate-lava-2"
      />

      {/* Centered Story Deck + Desktop Side Navigation */}
      <div className="relative z-10 flex items-center justify-center gap-5 w-full md:w-auto">
        {/* Desktop Prev Button */}
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Diapositiva anterior"
          className="hidden md:flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white border border-white/20 hover:bg-[#c73346] hover:text-white hover:border-[#c73346] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Responsive Story Frame */}
        <section
          aria-label={`Diapositiva ${currentIndex + 1} de ${SLIDES.length}: ${currentSlide.title}`}
          onClick={handleStageClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[100dvh] md:w-[min(430px,92vw)] md:h-[min(810px,88dvh)] md:rounded-[28px] md:border md:border-white/15 md:shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col cursor-pointer select-none"
        >
          {/* Persistent Story Chrome */}
          <StoryChrome
            currentIndex={currentIndex}
            isPaused={isPaused || isLast}
            isIndexOpen={isIndexOpen}
            slideMeta={currentSlide}
            onSelectSlide={(idx) => {
              setCurrentIndex(idx);
            }}
            onTogglePause={() => setIsPaused((prev) => !prev)}
            onToggleIndex={() => setIsIndexOpen((prev) => !prev)}
          />

          {/* Slide Canvas */}
          <div key={currentSlide.id} className="relative h-full w-full">
            {renderSlide()}
          </div>
        </section>

        {/* Desktop Next Button */}
        <button
          type="button"
          onClick={goNext}
          disabled={isLast}
          aria-label="Siguiente diapositiva"
          className="hidden md:flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white border border-white/20 hover:bg-[#c73346] hover:text-white hover:border-[#c73346] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Subtle Desktop Keyboard Hint */}
      <footer className="hidden md:flex items-center gap-4 mt-4 text-[11px] font-ui text-white/55 relative z-10">
        <span>← Anterior</span>
        <span aria-hidden="true">·</span>
        <span>Espacio Pausar</span>
        <span aria-hidden="true">·</span>
        <span>Siguiente →</span>
      </footer>
    </main>
  );
}
