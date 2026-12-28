import {useEffect, useRef, useState} from 'react';
import {LogoMark} from './LogoMark';

interface IntroSequenceProps {
  onComplete: () => void;
}

type IntroPhase = 'lights' | 'out' | 'logo' | 'dock' | 'done';

/**
 * Plays once per session (< 2 seconds total):
 * 1. Five round red start lights illuminate 1-by-1, then all go out together.
 * 2. Logo stripes streak in horizontally and lock at center.
 * 3. Logo shrinks & moves to top-left corner; overlay clears immediately.
 */
export function IntroSequence({onComplete}: IntroSequenceProps) {
  const [phase, setPhase] = useState<IntroPhase>('lights');
  const [litCount, setLitCount] = useState(0);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('md_intro_seen', '1');
    } catch {
      // Ignore storage restrictions
    }
    setPhase('done');
    onComplete();
  };

  useEffect(() => {
    const timers: number[] = [];

    // 5 lights illuminate at 90ms, 200ms, 310ms, 420ms, 530ms
    [90, 200, 310, 420, 530].forEach((delay, idx) => {
      timers.push(
        window.setTimeout(() => {
          setLitCount(idx + 1);
        }, delay),
      );
    });

    // Lights all go out together at 700ms
    timers.push(
      window.setTimeout(() => {
        setLitCount(0);
        setPhase('out');
      }, 700),
    );

    // Logo stripes streak in at 800ms
    timers.push(
      window.setTimeout(() => {
        setPhase('logo');
      }, 800),
    );

    // Logo shrinks & translates to top-left at 1300ms
    timers.push(
      window.setTimeout(() => {
        setPhase('dock');
      }, 1300),
    );

    // Overlay finishes cleanly at 1780ms (< 2s)
    timers.push(
      window.setTimeout(() => {
        finishIntro();
      }, 1780),
    );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  const isDocking = phase === 'dock';
  const showLights = phase === 'lights' || phase === 'out';
  const showLogo = phase === 'logo' || phase === 'dock';

  return (
    <div
      role="dialog"
      aria-label="Portfolio intro sequence"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#08080A] transition-opacity duration-450 ease-out ${
        isDocking ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Skip control: visible, accessible >= 44px hit target */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed bottom-6 right-6 sm:top-6 sm:bottom-auto z-10 inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#9B9A96] hover:text-[#F4F3EF] border border-white/15 hover:border-white/35 bg-[#111114]/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600] cursor-pointer whitespace-nowrap"
      >
        Skip
      </button>

      {/* Five round red start lights */}
      <div
        aria-hidden="true"
        className={`absolute flex items-center gap-3 sm:gap-4 px-5 py-3 bg-[#111114] border border-white/10 transition-opacity duration-150 ${
          showLights ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {[0, 1, 2, 3, 4].map((index) => {
          const isLit = phase === 'lights' && index < litCount;
          return (
            <span
              key={index}
              className={`block w-4 h-4 sm:w-5 sm:h-5 rounded-full border transition-all duration-75 ${
                isLit
                  ? 'bg-[#E10600] border-[#FF4D47] shadow-[0_0_18px_rgba(225,6,0,0.85)]'
                  : 'bg-[#1B1B20] border-white/10 shadow-none'
              }`}
            />
          );
        })}
      </div>

      {/* Centered logo stripes that streak in and dock to top-left */}
      {showLogo && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            transform: isDocking
              ? 'translate3d(calc(-50vw + 36px), calc(-50vh + 28px), 0) scale(0.41)'
              : 'translate3d(0, 0, 0) scale(1)',
            transition: 'transform 440ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <LogoMark height={88} animateStreaks={phase === 'logo'} />
          </div>
        </div>
      )}
    </div>
  );
}
