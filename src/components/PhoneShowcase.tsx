import {useRef, useState} from 'react';
import {Maximize2, Play} from './Icons';
import type {FilmProject, ImageProject} from '../content';

interface PhoneShowcaseProps {
  project?: ImageProject;
  reel?: FilmProject;
  onInspectImage?: (project: ImageProject) => void;
  onInspectReel?: (reel: FilmProject) => void;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Slim matte-black 9:16 smartphone frame for vertical digital creatives and reels.
 * Uses dedicated poster thumbnails + on-demand loading so multiple reels never
 * exhaust mobile browser media decoders, with muted fallback if unmuted play is blocked.
 */
export function PhoneShowcase({
  project,
  reel,
  onInspectImage,
  onInspectReel,
}: PhoneShowcaseProps) {
  const [imgError, setImgError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showPoster, setShowPoster] = useState(Boolean(reel?.posterImage));
  const [durationLabel, setDurationLabel] = useState(reel?.duration ?? '');

  const videoRef = useRef<HTMLVideoElement>(null);

  const title = reel ? reel.title : project?.title ?? '';
  const hasImage = Boolean(project?.image && project.image.trim() && !imgError);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !reel) return;

    if (!reel.duration && Number.isFinite(video.duration) && video.duration > 0) {
      setDurationLabel(formatDuration(video.duration));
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

    setHasStarted(true);
    setShowPoster(false);

    if (video.error) {
      video.load();
    }

    video.muted = false;

    try {
      await video.play();
    } catch {
      try {
        video.muted = true;
        await video.play();
      } catch {
        // Leave native controls visible so the user can tap play directly.
      }
    }
  };

  const handleExpandReel = () => {
    if (!reel) return;
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    onInspectReel?.(reel);
  };

  return (
    <article className="group flex flex-col items-center w-full max-w-[270px] sm:max-w-[250px] xl:max-w-[245px]">
      {/* Slim matte-black phone shell */}
      <div className="relative w-full rounded-[32px] bg-[#0B0B0D] p-[6px] border border-[#232329] shadow-[0_22px_50px_rgba(0,0,0,0.62)]">
        {/* Subtle side hardware ticks */}
        <span
          aria-hidden="true"
          className="absolute -left-[2px] top-24 w-[2px] h-8 rounded-l bg-[#232329]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2px] top-36 w-[2px] h-11 rounded-l bg-[#232329]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2px] top-28 w-[2px] h-12 rounded-r bg-[#232329]"
        />

        {/* 9:16 screen */}
        <div className="relative w-full aspect-[9/16] overflow-hidden rounded-[27px] bg-[#050507]">
          {/* Tiny camera / speaker pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-14 h-[10px] rounded-full bg-black/90 border border-white/5"
          />

          {reel ? (
            <>
              <video
                ref={videoRef}
                src={reel.videoSrc}
                poster={reel.posterImage || undefined}
                preload={reel.posterImage ? 'none' : 'metadata'}
                playsInline
                controls={hasStarted}
                aria-label={reel.alt}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => {
                  setHasStarted(true);
                  setShowPoster(false);
                }}
                onEnded={() => {
                  setHasStarted(false);
                  if (reel.posterImage) {
                    setShowPoster(true);
                  }
                }}
                className="w-full h-full object-cover bg-black"
              />

              {showPoster && reel.posterImage && !hasStarted && (
                <img
                  src={reel.posterImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover"
                />
              )}

              {!hasStarted && (
                <>
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label={`Play ${reel.title}`}
                    className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E10600]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25 transition-opacity duration-200 group-hover:opacity-80"
                    />

                    {durationLabel && (
                      <span className="absolute top-8 left-3.5 text-[11px] font-medium tracking-wide text-[#E6E4DF] tabular-nums">
                        {durationLabel}
                      </span>
                    )}

                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#08080A]/85 border border-white/25 text-[#F4F3EF] transition-all duration-200 group-hover:bg-[#E10600] group-hover:border-[#E10600] group-hover:scale-105">
                        <Play className="w-5 h-5 fill-current translate-x-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </button>

                  {onInspectReel && (
                    <button
                      type="button"
                      onClick={handleExpandReel}
                      aria-label={`Watch ${reel.title} fullscreen`}
                      className="absolute bottom-4 right-3 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#08080A]/80 border border-white/15 text-[#F4F3EF] opacity-85 hover:opacity-100 hover:border-white/40 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </>
              )}
            </>
          ) : hasImage && project ? (
            <button
              type="button"
              onClick={() => onInspectImage?.(project)}
              aria-label={`Inspect ${project.title} full screen`}
              className="relative block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E10600]"
            >
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain pt-5 pb-3 px-0.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-4 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#08080A]/80 border border-white/15 text-[#F4F3EF] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </button>
          ) : (
            <div
              role="img"
              aria-label={project?.alt ?? title}
              className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#9B9A96]"
            >
              {title}
            </div>
          )}

          {/* Subtle home indicator line */}
          {!hasStarted && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-20 h-[3px] rounded-full bg-white/25"
            />
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-sm sm:text-[15px] font-medium tracking-tight text-[#F4F3EF] text-center text-balance">
        {title}
      </h3>
    </article>
  );
}
