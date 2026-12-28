import {useEffect, useRef, useState} from 'react';
import {Maximize2} from './Icons';
import type {ImageProject} from '../content';

interface ProjectCardProps {
  project: ImageProject;
  /** First hero row loads eagerly without reveal delay */
  isHero?: boolean;
  /** Subtle reveal-on-scroll for grid tiles (disabled when inside a sideways-sliding Outdoor row) */
  enableReveal?: boolean;
  reducedMotion: boolean;
  onInspect?: (project: ImageProject) => void;
}

export function ProjectCard({
  project,
  isHero = false,
  enableReveal = true,
  reducedMotion,
  onInspect,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(isHero || reducedMotion || !enableReveal);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!enableReveal || isHero || reducedMotion || revealed) return;
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      {threshold: 0.1, rootMargin: '0px 0px -24px 0px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enableReveal, isHero, reducedMotion, revealed]);

  const useContain =
    project.fit === 'contain' ||
    project.aspectRatio === '3/4' ||
    project.aspectRatio === '2/3';

  const aspectClass =
    project.aspectRatio === '16/9'
      ? 'aspect-video'
      : project.aspectRatio === '1/1'
        ? 'aspect-square'
        : project.aspectRatio === '4/5'
          ? 'aspect-[4/5]'
          : project.aspectRatio === '3/4'
            ? 'aspect-[3/4]'
            : project.aspectRatio === '2/3'
              ? 'aspect-[2/3]'
              : project.aspectRatio === '5/2'
                ? 'aspect-[5/2]'
                : project.aspectRatio === '3/1'
                  ? 'aspect-[3/1]'
                  : 'aspect-[4/3]';

  const hasImage = Boolean(project.image && project.image.trim() && !imgError);

  const revealClasses =
    enableReveal && !isHero
      ? `reveal-item ${revealed ? 'is-visible' : ''}`
      : '';

  return (
    <article ref={cardRef} className={`group ${revealClasses}`}>
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#111114] border border-white/8`}>
        {hasImage ? (
          <button
            type="button"
            onClick={() => onInspect?.(project)}
            aria-label={`Inspect ${project.title} full screen`}
            className="relative block w-full h-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
          >
            <img
              src={project.image}
              alt={project.alt}
              loading={isHero ? 'eager' : 'lazy'}
              fetchPriority={isHero ? 'high' : 'auto'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                useContain ? 'object-contain p-2 bg-[#0E0E11]' : 'object-cover'
              }`}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 bg-[#08080A]/75 border border-white/15 text-[#F4F3EF] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
        ) : (
          /* Styled architectural placeholder canvas when no image file is linked yet */
          <div
            role="img"
            aria-label={project.alt}
            className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#101014]"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="150" x2="400" y2="150" stroke="#2C2C32" strokeWidth="1" />
              <line x1="200" y1="0" x2="200" y2="300" stroke="#2C2C32" strokeWidth="1" />
              <rect x="28" y="28" width="344" height="244" fill="none" stroke="#24242A" strokeWidth="1" />
              <rect x="28" y="147" width="64" height="6" fill="#E10600" />
            </svg>

            <span className="relative z-10 text-[11px] text-[#9B9A96]">
              Placeholder
            </span>

            <p className="relative z-10 font-display text-sm sm:text-base font-medium tracking-tight text-[#F4F3EF] text-balance">
              {project.title}
            </p>
          </div>
        )}
      </div>

      <h3 className="mt-3 font-display text-sm sm:text-[15px] font-medium tracking-tight text-[#F4F3EF] text-balance">
        {project.title}
      </h3>
    </article>
  );
}
