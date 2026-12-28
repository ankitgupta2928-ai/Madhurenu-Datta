interface ScrollLightsProps {
  /** Progress through the currently active section (0 to 1) */
  progress: number;
  /** True while the user is actively scrolling */
  isScrolling: boolean;
  /** True for ~600ms when transitioning between sections */
  isFlashingGreen: boolean;
  /** Active section name for accessible screen-reader context */
  activeSectionTitle: string;
  /** Static rendering when prefers-reduced-motion is enabled */
  reducedMotion: boolean;
}

/**
 * Fixed top-right strip of five indicator lights:
 * - Completely transparent when not scrolling.
 * - Illuminates one red light for each 20% of the active section scrolled (5 = 100%).
 * - Flashes green for ~0.6s when moving into a new section, then fades to transparent and resets.
 * - Reverses smoothly when scrolling back up.
 */
export function ScrollLights({
  progress,
  isScrolling,
  isFlashingGreen,
  activeSectionTitle,
  reducedMotion,
}: ScrollLightsProps) {
  // 1 light per 20% scrolled: 20%, 40%, 60%, 80%, 98% (reaches 5 reliably at section bottom)
  const thresholds = [0.2, 0.4, 0.6, 0.8, 0.98];
  const litLights = reducedMotion
    ? 5
    : thresholds.filter((threshold) => progress >= threshold).length;

  const isVisible = isScrolling || isFlashingGreen;

  return (
    <div
      className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 bg-[#111114]/90 border border-white/10 backdrop-blur-sm transition-opacity ${
        isVisible
          ? 'opacity-100 duration-150'
          : 'opacity-0 duration-300 pointer-events-none'
      }`}
      role="status"
      aria-hidden={!isVisible}
      aria-label={`${activeSectionTitle} scroll progress: ${Math.round(progress * 100)}%`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const isRedLit = !isFlashingGreen && index < litLights;
        const isGreen = !reducedMotion && isFlashingGreen;

        return (
          <span
            key={index}
            aria-hidden="true"
            className={`block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border transition-all duration-200 ${
              isGreen
                ? 'bg-[#16C653] border-[#4ADE80] shadow-[0_0_10px_rgba(22,198,83,0.75)]'
                : isRedLit
                  ? 'bg-[#E10600] border-[#FF4A43] shadow-[0_0_8px_rgba(225,6,0,0.6)]'
                  : 'bg-transparent border-white/20 shadow-none'
            }`}
          />
        );
      })}
    </div>
  );
}
