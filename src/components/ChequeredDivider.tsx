import {useEffect, useRef, useState} from 'react';

interface ChequeredDividerProps {
  /** "compact" = two rows tall between sections; "finale" = larger flag at end of Contact */
  variant?: 'compact' | 'finale';
  reducedMotion?: boolean;
}

/**
 * Off-white & charcoal chequered flag divider.
 * Slides in once as it enters the viewport, then stays still.
 */
export function ChequeredDivider({
  variant = 'compact',
  reducedMotion = false,
}: ChequeredDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.25},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, visible]);

  const cellSize = variant === 'finale' ? 22 : 10;
  const rows = variant === 'finale' ? 5 : 2;
  const heightPx = cellSize * rows;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`w-full overflow-hidden chequered-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div
        className="w-full"
        style={{
          height: `${heightPx}px`,
          backgroundImage: `
            linear-gradient(45deg, #EAE8E3 25%, transparent 25%),
            linear-gradient(-45deg, #EAE8E3 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #EAE8E3 75%),
            linear-gradient(-45deg, transparent 75%, #EAE8E3 75%)
          `,
          backgroundColor: '#19191D',
          backgroundSize: `${cellSize * 2}px ${cellSize * 2}px`,
          backgroundPosition: `0 0, 0 ${cellSize}px, ${cellSize}px -${cellSize}px, -${cellSize}px 0`,
        }}
      />
    </div>
  );
}
