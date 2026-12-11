import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StoryChrome } from './components/StoryChrome';
import {
  SlideActivePulse,
  SlideCommunity,
  SlideIntro,
  SlideScans,
  SlideStadium,
} from './components/slides/InitialSlides';
import {
  SlideCategories,
  SlideLoyalty,
  SlideSpeedStreaks,
  SlideWeeklyFrequency,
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
    switch (currentIndex) {
      case 0:
        return <SlideIntro onNext={goNext} />;
      case 1:
        return <SlideCommunity />;
      case 2:
        return <SlideStadium />;
      case 3:
        return <SlideActivePulse />;
      case 4:
        return <SlideScans />;
      case 5:
        return <SlideWeeklyFrequency />;
      case 6:
        return <SlideSpeedStreaks />;
      case 7:
        return <SlideLoyalty />;
      case 8:
        return <SlideCategories />;
      case 9:
        return <SlideChannelDigital />;
      case 10:
        return <SlideChannelMachines />;
      case 11:
        return <SlideChannelStores />;
      case 12:
        return <SlideSurveys />;
      case 13:
        return <SlideOutro onRestart={handleRestart} />;
      default:
        return <SlideIntro onNext={goNext} />;
    }
  };

  return (
    <main className="relative min-h-[100dvh] w-full bg-[#0B0B0F] flex flex-col items-center justify-center md:p-6 overflow-hidden">
      {/* Ambient desktop backdrop matched to current slide */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 transition-opacity duration-500 ${currentSlide.ambientClass}`}
      />

      {/* Centered Story Deck + Desktop Side Navigation */}
      <div className="relative z-10 flex items-center justify-center gap-5 w-full md:w-auto">
        {/* Desktop Prev Button */}
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Diapositiva anterior"
          className="hidden md:flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white border border-white/20 hover:bg-[#CCFF00] hover:text-[#0D0D11] hover:border-[#0D0D11] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Responsive Story Frame */}
        <section
          aria-label={`Diapositiva ${currentIndex + 1} de ${SLIDES.length}: ${currentSlide.title}`}
          onClick={handleStageClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[100dvh] md:w-[min(430px,92vw)] md:h-[min(810px,88dvh)] md:rounded-[28px] md:border-2 md:border-[#0D0D11] md:shadow-[12px_12px_0px_#000000] overflow-hidden flex flex-col cursor-pointer select-none"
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

          {/* Tactile Film Grain Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 poster-grain opacity-[0.14] mix-blend-overlay"
          />
        </section>

        {/* Desktop Next Button */}
        <button
          type="button"
          onClick={goNext}
          disabled={isLast}
          aria-label="Siguiente diapositiva"
          className="hidden md:flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white/10 text-white border border-white/20 hover:bg-[#CCFF00] hover:text-[#0D0D11] hover:border-[#0D0D11] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Subtle Desktop Keyboard Hint */}
      <footer className="hidden md:flex items-center gap-4 mt-4 text-[11px] font-mono text-white/55 relative z-10">
        <span>← Anterior</span>
        <span aria-hidden="true">·</span>
        <span>Espacio Pausar</span>
        <span aria-hidden="true">·</span>
        <span>Siguiente →</span>
      </footer>
    </main>
  );
}
