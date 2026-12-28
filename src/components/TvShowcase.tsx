import {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, Play} from './Icons';
import type {FilmProject} from '../content';

interface TvShowcaseProps {
  films: FilmProject[];
  reducedMotion: boolean;
  onInspect: (film: FilmProject) => void;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Slim matte-black TV showcase displaying one active film at a time.
 * Supports touch swipe, Prev/Next buttons, keyboard arrows, inline playback,
 * fullscreen lightbox expansion, and a quiet jump index beneath the stand.
 */
export function TvShowcase({films, reducedMotion, onInspect}: TvShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [durationLabel, setDurationLabel] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedRef = useRef(false);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const count = films.length;
  const activeFilm = films[activeIndex];

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (count <= 1) return;
      const wrapped = ((nextIndex % count) + count) % count;
      if (wrapped === activeIndex) return;

      const video = videoRef.current;
      if (video && !video.paused) {
        video.pause();
      }
      hasStartedRef.current = false;
      setIsPlaying(false);
      setDurationLabel('');
      setActiveIndex(wrapped);
    },
    [activeIndex, count],
  );

  const handlePrev = useCallback(() => goToIndex(activeIndex - 1), [activeIndex, goToIndex]);
  const handleNext = useCallback(() => goToIndex(activeIndex + 1), [activeIndex, goToIndex]);

  // Keep active title scrolled into view within the quiet jump rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if (!activeBtn) return;

    const btnLeft = activeBtn.offsetLeft;
    const btnRight = btnLeft + activeBtn.offsetWidth;
    const viewLeft = rail.scrollLeft;
    const viewRight = viewLeft + rail.clientWidth;

    if (btnLeft < viewLeft || btnRight > viewRight) {
      rail.scrollTo({
        left: Math.max(0, btnLeft - rail.clientWidth / 2 + activeBtn.offsetWidth / 2),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [activeIndex, reducedMotion]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!activeFilm.duration && Number.isFinite(video.duration) && video.duration > 0) {
      setDurationLabel(formatDuration(video.duration));
    } else if (activeFilm.duration) {
      setDurationLabel(activeFilm.duration);
    }

    if (!hasStartedRef.current && video.readyState >= 1) {
      const previewTime = Math.min(2.5, Math.max(0.2, video.duration * 0.08));
      try {
        video.currentTime = previewTime;
      } catch {
        // Ignore browsers blocking pre-play seeks.
      }
    }
  };

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    document.querySelectorAll('video').forEach((other) => {
      if (other !== video && !other.paused) {
        other.pause();
      }
    });

    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      if (video.readyState >= 2) {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek failure.
        }
      }
    }

    if (video.error) {
      video.load();
    }

    video.muted = false;
    setIsPlaying(true);

    try {
      await video.play();
    } catch {
      try {
        video.muted = true;
        await video.play();
      } catch {
        // Leave native controls visible so user can start manually.
      }
    }
  };

  const handleExpand = () => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    onInspect(activeFilm);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isPlaying) return;
    pointerStartXRef.current = e.touches[0]?.clientX ?? null;
    pointerStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isPlaying) return;
    const startX = pointerStartXRef.current;
    const startY = pointerStartYRef.current;
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;

    if (startX === null || startY === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    const dx = endX - startX;
    const dy = endY - startY;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  if (!activeFilm) return null;

  return (
    <div
      className="mx-auto w-full max-w-[960px] focus:outline-none"
      onKeyDown={handleKeyDown}
    >
      {/* Slim matte-black TV enclosure */}
      <div
        className="relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Minimal bezel */}
        <div className="rounded-[10px] sm:rounded-[12px] bg-[#0B0B0D] p-[5px] sm:p-[7px] border border-[#232329] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          {/* Recessed 16:9 screen */}
          <div className="relative w-full aspect-video overflow-hidden rounded-[5px] sm:rounded-[6px] bg-black">
            <video
              key={activeFilm.id}
              ref={videoRef}
              src={activeFilm.videoSrc}
              poster={activeFilm.posterImage || undefined}
              preload="metadata"
              playsInline
              controls={isPlaying}
              aria-label={activeFilm.alt}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover bg-black"
            />

            {!isPlaying && (
              <>
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={`Play ${activeFilm.title}`}
                  className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E10600]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 transition-opacity duration-200 group-hover:opacity-80"
                  />

                  {durationLabel && (
                    <span className="absolute top-3 left-3.5 sm:top-4 sm:left-4 text-xs font-medium tracking-wide text-[#E6E4DF] tabular-nums">
                      {durationLabel}
                    </span>
                  )}

                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#08080A]/85 border border-white/25 text-[#F4F3EF] transition-all duration-200 group-hover:bg-[#E10600] group-hover:border-[#E10600] group-hover:scale-105">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleExpand}
                  aria-label={`Watch ${activeFilm.title} fullscreen`}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#08080A]/80 text-[#E6E4DF] opacity-85 hover:opacity-100 hover:border-white/40 hover:text-[#F4F3EF] transition-all cursor-pointer focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Minimalist low-profile OLED TV stand */}
        <div aria-hidden="true" className="flex flex-col items-center pointer-events-none select-none">
          <div className="w-[10%] min-w-[54px] max-w-[96px] h-[10px] sm:h-[12px] bg-[#141418] border-x border-[#222228]" />
          <div className="w-[34%] min-w-[160px] max-w-[300px] h-[3px] sm:h-[4px] rounded-full bg-gradient-to-r from-[#0F0F13] via-[#26262E] to-[#0F0F13]" />
        </div>
      </div>

      {/* Title, counter, and Prev/Next controls beneath the stand */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-base sm:text-xl font-medium tracking-tight text-[#F4F3EF] text-balance">
            {activeFilm.title}
          </h3>
          <p className="mt-1 text-xs text-[#9B9A96] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            {count > 1 && <span className="hidden sm:inline"> · Swipe or use arrows to switch</span>}
          </p>
        </div>

        {count > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous film"
              className="inline-flex items-center justify-center w-10 h-10 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next film"
              className="inline-flex items-center justify-center w-10 h-10 border border-white/12 bg-[#111114] text-[#F4F3EF] transition-colors cursor-pointer hover:border-white/35 hover:text-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Subtle unboxed horizontal jump rail */}
      {count > 1 && (
        <div
          ref={railRef}
          className="mt-5 pt-3 border-t border-white/8 flex items-center gap-6 overflow-x-auto no-scrollbar"
          aria-label="Select film"
        >
          {films.map((film, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={film.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => goToIndex(idx)}
                className={`pb-2 text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] ${
                  isActive
                    ? 'border-[#E10600] text-[#F4F3EF] font-medium'
                    : 'border-transparent text-[#9B9A96] hover:text-[#E6E4DF]'
                }`}
              >
                {film.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
