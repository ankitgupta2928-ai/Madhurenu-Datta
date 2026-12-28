import {useCallback, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2} from './Icons';
import type {CampaignGroup, ImageProject} from '../content';

interface DigitalCarouselCardProps {
  carousel: CampaignGroup;
  reducedMotion: boolean;
  onInspect: (project: ImageProject) => void;
}

/**
 * Interactive 4:5 portrait carousel card for multi-slide Digital social campaigns.
 * Supports touch swipe, Prev/Next buttons, slide index bars, and lightbox zoom.
 */
export function DigitalCarouselCard({
  carousel,
  reducedMotion,
  onInspect,
}: DigitalCarouselCardProps) {
  const count = carousel.projects.length;
  const isMultiple = count > 1;
  const [activeIndex, setActiveIndex] = useState(0);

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

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (startX === null || startY === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    const dx = endX - startX;
    const dy = endY - startY;

    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const activeSlide = carousel.projects[activeIndex];

  return (
    <article className="group flex flex-col">
      <div
        className="relative w-full aspect-[4/5] overflow-hidden bg-[#111114] border border-white/8"
        onTouchStart={isMultiple ? handleTouchStart : undefined}
        onTouchEnd={isMultiple ? handleTouchEnd : undefined}
      >
        <div
          className={`flex w-full h-full ${
            reducedMotion ? '' : 'transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
          style={{transform: `translateX(-${activeIndex * 100}%)`}}
        >
          {carousel.projects.map((slide) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onInspect(slide)}
              aria-label={`Inspect ${carousel.title} — ${slide.title} full screen`}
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
            aria-label={`Open ${carousel.title} fullscreen`}
            className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center justify-center w-8 h-8 bg-[#08080A]/80 border border-white/15 text-[#F4F3EF] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Subtle slide bar indicators */}
      {isMultiple && (
        <div className="mt-2.5 flex items-center gap-1.5" aria-label={`${carousel.title} slides`}>
          {carousel.projects.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              onClick={() => goTo(idx)}
              className="flex-1 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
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

      {/* Title & manual slide controls */}
      <div className="mt-2 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-sm sm:text-[15px] font-medium tracking-tight text-[#F4F3EF] text-balance">
            {carousel.title}
          </h3>
          {isMultiple && (
            <p className="mt-0.5 text-xs text-[#9B9A96] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </p>
          )}
        </div>

        {isMultiple && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous slide in ${carousel.title}`}
              className="inline-flex items-center justify-center w-8 h-8 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next slide in ${carousel.title}`}
              className="inline-flex items-center justify-center w-8 h-8 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
