import {useEffect, useRef} from 'react';
import {X} from './Icons';
import type {FilmProject, ImageProject} from '../content';

interface LightboxProps {
  project?: ImageProject | null;
  film?: FilmProject | null;
  onClose: () => void;
}

export function Lightbox({project, film, onClose}: LightboxProps) {
  const isOpen = Boolean((project && project.image) || (film && film.videoSrc));
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (film) {
      const currentVideo = videoRef.current;
      document.querySelectorAll('video').forEach((vid) => {
        if (vid !== currentVideo && !vid.paused) vid.pause();
      });
      if (currentVideo) {
        currentVideo.play().catch(() => {
          currentVideo.muted = true;
          currentVideo.play().catch(() => {
            // Native controls remain active for manual playback.
          });
        });
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [film, isOpen, onClose]);

  if (!isOpen) return null;

  const title = film ? film.title : project?.title ?? '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08080A]/95 backdrop-blur-sm p-4 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-sm sm:text-base font-medium text-[#F4F3EF] truncate">
          {title}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen view"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-white/15 bg-[#111114] text-[#F4F3EF] hover:border-white/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto flex items-center justify-center max-h-[82vh] w-full"
      >
        {film ? (
          <video
            ref={videoRef}
            src={film.videoSrc}
            poster={film.posterImage || undefined}
            controls
            autoPlay
            playsInline
            aria-label={film.alt}
            className="max-h-[82vh] max-w-full w-auto h-auto bg-black border border-white/10"
          />
        ) : (
          project?.image && (
            <img
              src={project.image}
              alt={project.alt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] max-w-full w-auto object-contain border border-white/10"
            />
          )
        )}
      </div>

      <div aria-hidden="true" className="h-2" />
    </div>
  );
}
