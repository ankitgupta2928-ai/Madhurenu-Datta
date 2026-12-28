import {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2} from './Icons';
import type {CampaignGroup, ImageProject} from '../content';

interface CampaignCarouselProps {
  campaign: CampaignGroup;
  reducedMotion: boolean;
  onInspect: (project: ImageProject) => void;
}

const AUTO_ADVANCE_MS = 2000;

/**
 * Single focused 16:9 carousel per ProActive campaign.
 * Auto-advances every 2 seconds (paused on hover/focus or reduced motion)
 * and supports manual Previous / Next controls plus touch swipe.
 */
export function CampaignCarousel({
  campaign,
  reducedMotion,
  onInspect,
}: CampaignCarouselProps) {
  const count = campaign.projects.length;
  const isMultiple = count > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      if (!isMultiple) return;
      setActiveIndex(((next % count) + count) % count);
    },
    [count, isMultiple],
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Reset the 2s timer whenever activeIndex changes so manual clicks get a full interval.
  useEffect(() => {
    if (!isMultiple || isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, count, isMultiple, isPaused, reducedMotion]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (startX !== null && startY !== null) {
      const endX = e.changedTouches[0]?.clientX ?? startX;
      const endY = e.changedTouches[0]?.clientY ?? startY;
      const dx = endX - startX;
      const dy = endY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) handleNext();
        else handlePrev();
      }
    }
    setIsPaused(false);
  };

  const activeSlide = campaign.projects[activeIndex];

  return (
    <article
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-base sm:text-lg font-medium tracking-tight text-[#F4F3EF] truncate">
          {campaign.title}
        </h3>

        {isMultiple && (
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-[#9B9A96] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous ${campaign.title} slide`}
                className="inline-flex items-center justify-center w-9 h-9 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next ${campaign.title} slide`}
                className="inline-flex items-center justify-center w-9 h-9 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Carousel viewport */}
      <div
        className="group relative w-full aspect-video overflow-hidden bg-[#111114] border border-white/8"
        onTouchStart={isMultiple ? handleTouchStart : undefined}
        onTouchEnd={isMultiple ? handleTouchEnd : undefined}
      >
        <div
          className={`flex w-full h-full ${
            reducedMotion ? '' : 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
          style={{transform: `translateX(-${activeIndex * 100}%)`}}
        >
          {campaign.projects.map((slide) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onInspect(slide)}
              aria-label={`Inspect ${campaign.title} — ${slide.title} full screen`}
              className="relative w-full h-full shrink-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E10600]"
            >
              {slide.image ? (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#0D0D10]"
                />
              ) : (
                <span className="flex items-center justify-center w-full h-full text-sm text-[#9B9A96]">
                  {slide.title}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Fullscreen inspect affordance */}
        {activeSlide && (
          <button
            type="button"
            onClick={() => onInspect(activeSlide)}
            aria-label={`Open ${campaign.title} fullscreen`}
            className="absolute bottom-3 right-3 z-10 inline-flex items-center justify-center w-8 h-8 bg-[#08080A]/80 border border-white/15 text-[#F4F3EF] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Subtle hairline progress bar indicators */}
      {isMultiple && (
        <div className="flex items-center gap-1.5" aria-label={`${campaign.title} slide selector`}>
          {campaign.projects.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to ${slide.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              onClick={() => goTo(idx)}
              className="flex-1 py-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <span
                className={`block h-[2px] w-full transition-colors duration-200 ${
                  idx === activeIndex ? 'bg-[#E10600]' : 'bg-white/15 hover:bg-white/35'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
