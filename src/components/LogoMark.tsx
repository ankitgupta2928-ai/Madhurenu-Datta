import {useState} from 'react';
import {siteContent} from '../content';

interface LogoMarkProps {
  /** Height in pixels when docked or scaled */
  height?: number;
  /** Enables horizontal motion-streak animation on mount (used by intro sequence) */
  animateStreaks?: boolean;
  className?: string;
}

/**
 * Personal mark for Madhurenu Datta.
 * If `siteContent.director.logoImageSrc` is populated (e.g. "/Logo.JPG"),
 * renders the image cleanly with an automatic fallback to the geometric
 * horizontal-stripe MD monogram if the file is missing or fails to load.
 */
export function LogoMark({height = 32, animateStreaks = false, className = ''}: LogoMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const customSrc = siteContent.director.logoImageSrc.trim();

  if (customSrc && !imgFailed) {
    return (
      <span
        className={`relative inline-flex items-center justify-center select-none ${className}`}
        style={{height: `${height}px`}}
      >
        {animateStreaks && (
          <img
            src={customSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            style={{height: `${height}px`, width: 'auto'}}
            className="absolute inset-0 block object-contain mix-blend-lighten opacity-60 animate-stripe-right pointer-events-none"
          />
        )}
        <img
          src={customSrc}
          alt={siteContent.director.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{height: `${height}px`, width: 'auto'}}
          className={`relative block object-contain mix-blend-lighten ${
            animateStreaks ? 'animate-stripe-left' : ''
          }`}
        />
      </span>
    );
  }

  // Bespoke horizontal-stripe geometric mark (scales crisply at 28px–120px)
  const width = Math.round(height * 2.25);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={siteContent.director.logoAlt}
      className={`block select-none ${className}`}
    >
      {/* Left "M" kinetic horizontal bars */}
      <g className={animateStreaks ? 'animate-stripe-left' : ''}>
        <rect x="4" y="10" width="76" height="8" rx="1" fill="#F4F3EF" />
        <rect x="4" y="24" width="60" height="8" rx="1" fill="#F4F3EF" />
        <rect x="4" y="38" width="44" height="8" rx="1" fill="#E10600" />
        <rect x="4" y="52" width="60" height="8" rx="1" fill="#F4F3EF" />
        <rect x="4" y="66" width="76" height="8" rx="1" fill="#F4F3EF" />
      </g>

      {/* Right "D" counter-balanced horizontal bars */}
      <g className={animateStreaks ? 'animate-stripe-right' : ''}>
        <rect x="98" y="10" width="66" height="8" rx="1" fill="#F4F3EF" />
        <rect x="114" y="24" width="60" height="8" rx="1" fill="#F4F3EF" />
        <rect x="122" y="38" width="54" height="8" rx="1" fill="#E10600" />
        <rect x="114" y="52" width="60" height="8" rx="1" fill="#F4F3EF" />
        <rect x="98" y="66" width="66" height="8" rx="1" fill="#F4F3EF" />
      </g>
    </svg>
  );
}
