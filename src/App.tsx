import {useEffect, useRef, useState, type RefObject} from 'react';
import {Check, Copy} from './components/Icons';
import {siteContent, type FilmProject, type ImageProject} from './content';
import {LogoMark} from './components/LogoMark';
import {IntroSequence} from './components/IntroSequence';
import {ScrollLights} from './components/ScrollLights';
import {ChequeredDivider} from './components/ChequeredDivider';
import {ProjectCard} from './components/ProjectCard';
import {TvShowcase} from './components/TvShowcase';
import {PhoneShowcase} from './components/PhoneShowcase';
import {DigitalCarouselCard} from './components/DigitalCarouselCard';
import {CampaignCarousel} from './components/CampaignCarousel';
import {Lightbox} from './components/Lightbox';

type SectionId = 'films' | 'collaborative' | 'digital' | 'print' | 'proactive' | 'contact';

const SECTION_META: Array<{id: SectionId; title: string; navLabel: string}> = [
  {id: 'films', title: siteContent.sections.films.heading, navLabel: 'Films'},
  {id: 'collaborative', title: siteContent.sections.collaborative.heading, navLabel: 'Collaborative'},
  {id: 'digital', title: siteContent.sections.digital.heading, navLabel: 'Digital'},
  {id: 'print', title: siteContent.sections.print.heading, navLabel: 'Print'},
  {id: 'proactive', title: siteContent.sections.proactive.heading, navLabel: 'ProActive'},
  {id: 'contact', title: siteContent.sections.contact.heading, navLabel: 'Contact'},
];

/**
 * Tracks the active card index inside a mobile-only horizontal swipe carousel.
 */
function useSwipeIndex(trackRef: RefObject<HTMLDivElement | null>, total: number): number {
  const [index, setIndex] = useState(1);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || total <= 1) return;

    const update = () => {
      const firstCard = el.firstElementChild as HTMLElement | null;
      if (!firstCard) return;
      const gap = parseFloat(window.getComputedStyle(el).columnGap || '0') || 0;
      const step = firstCard.offsetWidth + gap;
      if (step <= 0) return;
      const next = Math.min(total, Math.max(1, Math.round(el.scrollLeft / step) + 1));
      setIndex(next);
    };

    update();
    el.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update, {passive: true});
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [trackRef, total]);

  return index;
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [introActive, setIntroActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return sessionStorage.getItem('md_intro_seen') !== '1';
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('films');
  const [sectionProgress, setSectionProgress] = useState<number>(0);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isFlashingGreen, setIsFlashingGreen] = useState<boolean>(false);
  const [inspectedProject, setInspectedProject] = useState<ImageProject | null>(null);
  const [inspectedFilm, setInspectedFilm] = useState<FilmProject | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({
    films: null,
    collaborative: null,
    digital: null,
    print: null,
    proactive: null,
    contact: null,
  });

  const printTrackRef = useRef<HTMLDivElement>(null);
  const printSwipeIndex = useSwipeIndex(printTrackRef, siteContent.sections.print.projects.length);

  const reelsTrackRef = useRef<HTMLDivElement>(null);
  const reelsSwipeIndex = useSwipeIndex(
    reelsTrackRef,
    siteContent.sections.digital.reels.length,
  );

  const prevSectionRef = useRef<SectionId>('films');
  const flashTimerRef = useRef<number | null>(null);
  const scrollIdleTimerRef = useRef<number | null>(null);

  // Sync prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIntroActive(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Native passive scroll tracking for the top-right Scroll Lights
  useEffect(() => {
    let rafId = 0;

    const measureScroll = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight;
      const scrollY = window.scrollY;

      const probeY = scrollY + vh * 0.32;

      let currentId: SectionId = 'films';
      let currentProgress = 0;

      for (const meta of SECTION_META) {
        const el = sectionRefs.current[meta.id];
        if (!el) continue;
        const top = el.offsetTop;
        const height = Math.max(el.offsetHeight, 1);

        if (probeY >= top) {
          currentId = meta.id;
          const raw = (probeY - top) / Math.max(height - vh * 0.18, 1);
          currentProgress = Math.max(0, Math.min(1, raw));
        }
      }

      if (scrollY + vh >= docHeight - 12) {
        currentId = 'contact';
        currentProgress = 1;
      }

      if (currentId !== prevSectionRef.current) {
        prevSectionRef.current = currentId;
        setActiveSection(currentId);

        if (!reducedMotion) {
          if (flashTimerRef.current) {
            window.clearTimeout(flashTimerRef.current);
          }
          setIsFlashingGreen(true);
          flashTimerRef.current = window.setTimeout(() => {
            setIsFlashingGreen(false);
            flashTimerRef.current = null;
          }, 600);
        }
      }

      setSectionProgress(currentProgress);
    };

    const onScroll = () => {
      setIsScrolling(true);
      if (scrollIdleTimerRef.current) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollIdleTimerRef.current = null;
      }, 750);

      if (!rafId) {
        rafId = window.requestAnimationFrame(measureScroll);
      }
    };

    const onResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measureScroll);
      }
    };

    measureScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      if (scrollIdleTimerRef.current) window.clearTimeout(scrollIdleTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.sections.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback handled by direct Gmail compose link
    }
  };

  const activeTitle =
    SECTION_META.find((s) => s.id === activeSection)?.title ??
    siteContent.sections.films.heading;

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F3EF]">
      {/* Intro sequence (< 2s, plays once per session, skipped if reduced motion) */}
      {introActive && <IntroSequence onComplete={() => setIntroActive(false)} />}

      {/* Fixed minimal header: small top-left mark + desktop nav + top-right Scroll Lights */}
      <header className="fixed top-0 inset-x-0 z-40 h-14 px-4 sm:px-8 flex items-center justify-between gap-6 bg-gradient-to-b from-[#08080A]/92 via-[#08080A]/70 to-transparent pointer-events-none">
        <a
          href="#films"
          aria-label={`${siteContent.director.name} — Back to top`}
          className={`pointer-events-auto inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] transition-opacity duration-200 ${
            introActive ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <LogoMark height={36} className="sm:scale-110 origin-left" />
        </a>

        <nav
          aria-label="Portfolio sections"
          className="hidden md:flex items-center gap-7 pointer-events-auto"
        >
          {SECTION_META.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] ${
                  isActive ? 'text-[#F4F3EF]' : 'text-[#9B9A96] hover:text-[#F4F3EF]'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
        </nav>

        <div className="pointer-events-auto shrink-0">
          <ScrollLights
            progress={sectionProgress}
            isScrolling={isScrolling}
            isFlashingGreen={isFlashingGreen}
            activeSectionTitle={activeTitle}
            reducedMotion={reducedMotion}
          />
        </div>
      </header>

      {/* Main Work-First Single Page */}
      <main className="pt-16 sm:pt-20">
        {/* SECTION 1: Lap 1 · Films */}
        <section
          id="films"
          ref={(el) => {
            sectionRefs.current.films = el;
          }}
          aria-labelledby="heading-films"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 pt-4 sm:pt-6 pb-16 sm:pb-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 sm:pb-8 border-b border-white/10">
            <h1
              id="heading-films"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF] text-balance"
            >
              {siteContent.sections.films.heading}
            </h1>
            <p className="text-xs sm:text-sm text-[#9B9A96]">
              {siteContent.director.name} · {siteContent.director.title}
            </p>
          </div>

          <div className="mt-8 sm:mt-12">
            <TvShowcase
              films={siteContent.sections.films.projects}
              reducedMotion={reducedMotion}
              onInspect={(selected) => {
                setInspectedProject(null);
                setInspectedFilm(selected);
              }}
            />
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <ChequeredDivider variant="compact" reducedMotion={reducedMotion} />
        </div>

        {/* SECTION 2: Lap 2 · Collaborative */}
        <section
          id="collaborative"
          ref={(el) => {
            sectionRefs.current.collaborative = el;
          }}
          aria-labelledby="heading-collaborative"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 py-16 sm:py-24"
        >
          <div className="pb-6 sm:pb-8 border-b border-white/10">
            <h2
              id="heading-collaborative"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF] text-balance"
            >
              {siteContent.sections.collaborative.heading}
            </h2>
          </div>

          <div className="mt-8 sm:mt-12">
            <TvShowcase
              films={siteContent.sections.collaborative.projects}
              reducedMotion={reducedMotion}
              onInspect={(selected) => {
                setInspectedProject(null);
                setInspectedFilm(selected);
              }}
            />
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <ChequeredDivider variant="compact" reducedMotion={reducedMotion} />
        </div>

        {/* SECTION 3: Lap 3 · Digital */}
        <section
          id="digital"
          ref={(el) => {
            sectionRefs.current.digital = el;
          }}
          aria-labelledby="heading-digital"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 py-16 sm:py-24"
        >
          <div className="pb-6 sm:pb-8 border-b border-white/10">
            <h2
              id="heading-digital"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF] text-balance"
            >
              {siteContent.sections.digital.heading}
            </h2>
          </div>

          {(() => {
            const digitalCarousels = siteContent.sections.digital.carousels;
            const digitalReels = siteContent.sections.digital.reels;
            const digitalItems = siteContent.sections.digital.projects;

            const portraitPosts = digitalItems.filter(
              (item) => item.device !== 'banner',
            );
            const bannerFiveTwo = digitalItems.filter(
              (item) => item.device === 'banner' && item.aspectRatio === '5/2',
            );
            const bannerThreeOne = digitalItems.filter(
              (item) => item.device === 'banner' && item.aspectRatio === '3/1',
            );

            return (
              <div className="mt-10 sm:mt-14 space-y-16 sm:space-y-20">
                {/* Carousels (1, 2, 3, 5, 6) */}
                {digitalCarousels.length > 0 && (
                  <div className="space-y-6 sm:space-y-8">
                    <div className="flex items-baseline justify-between border-b border-white/8 pb-3">
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#E6E4DF]">
                        Carousels
                      </h3>
                      <span className="text-xs text-[#9B9A96] tabular-nums">
                        {String(digitalCarousels.length).padStart(2, '0')} sets
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                      {digitalCarousels.map((carousel) => (
                        <DigitalCarouselCard
                          key={carousel.id}
                          carousel={carousel}
                          reducedMotion={reducedMotion}
                          onInspect={setInspectedProject}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Posts & Banners */}
                {(portraitPosts.length > 0 ||
                  bannerFiveTwo.length > 0 ||
                  bannerThreeOne.length > 0) && (
                  <div className="space-y-10 sm:space-y-12">
                    <div className="flex items-baseline justify-between border-b border-white/8 pb-3">
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#E6E4DF]">
                        Posts &amp; Banners
                      </h3>
                      <span className="text-xs text-[#9B9A96] tabular-nums">
                        {String(digitalItems.length).padStart(2, '0')} works
                      </span>
                    </div>

                    {portraitPosts.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
                        {portraitPosts.map((project) => (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            enableReveal={true}
                            reducedMotion={reducedMotion}
                            onInspect={setInspectedProject}
                          />
                        ))}
                      </div>
                    )}

                    {bannerFiveTwo.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {bannerFiveTwo.map((project) => (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            enableReveal={true}
                            reducedMotion={reducedMotion}
                            onInspect={setInspectedProject}
                          />
                        ))}
                      </div>
                    )}

                    {bannerThreeOne.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {bannerThreeOne.map((project) => (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            enableReveal={true}
                            reducedMotion={reducedMotion}
                            onInspect={setInspectedProject}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Reels (all 9:16 vertical videos together in slim matte-black phone frames) */}
                {digitalReels.length > 0 && (
                  <div className="space-y-6 sm:space-y-8">
                    <div className="flex items-baseline justify-between border-b border-white/8 pb-3">
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#E6E4DF]">
                        Reels
                      </h3>
                      <div className="flex items-center gap-3">
                        {digitalReels.length > 1 && (
                          <span className="sm:hidden text-xs font-medium text-[#9B9A96] tabular-nums">
                            {String(reelsSwipeIndex).padStart(2, '0')} /{' '}
                            {String(digitalReels.length).padStart(2, '0')}
                          </span>
                        )}
                        <span className="hidden sm:inline text-xs text-[#9B9A96] tabular-nums">
                          {String(digitalReels.length).padStart(2, '0')}{' '}
                          {digitalReels.length === 1 ? 'reel' : 'reels'}
                        </span>
                      </div>
                    </div>

                    <div
                      ref={reelsTrackRef}
                      className={
                        digitalReels.length === 1
                          ? 'flex justify-center'
                          : 'mobile-swipe-track flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 scroll-px-4 pb-2 gap-6 sm:mx-0 sm:px-0 sm:scroll-px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-7 xl:gap-8 sm:justify-items-center'
                      }
                    >
                      {digitalReels.map((reel) => (
                        <div
                          key={reel.id}
                          className={
                            digitalReels.length === 1
                              ? 'flex justify-center'
                              : 'w-[74vw] max-w-[270px] shrink-0 snap-center sm:w-full sm:max-w-none sm:shrink flex justify-center'
                          }
                        >
                          <PhoneShowcase
                            reel={reel}
                            onInspectReel={(selected) => {
                              setInspectedProject(null);
                              setInspectedFilm(selected);
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </section>

        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <ChequeredDivider variant="compact" reducedMotion={reducedMotion} />
        </div>

        {/* SECTION 4: Lap 4 · Print */}
        <section
          id="print"
          ref={(el) => {
            sectionRefs.current.print = el;
          }}
          aria-labelledby="heading-print"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 py-16 sm:py-24"
        >
          <div className="flex items-baseline justify-between gap-4 pb-6 sm:pb-8 border-b border-white/10">
            <h2
              id="heading-print"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF] text-balance"
            >
              {siteContent.sections.print.heading}
            </h2>
            {siteContent.sections.print.projects.length > 1 && (
              <span className="sm:hidden text-xs font-medium text-[#9B9A96] tabular-nums shrink-0">
                {String(printSwipeIndex).padStart(2, '0')} /{' '}
                {String(siteContent.sections.print.projects.length).padStart(2, '0')}
              </span>
            )}
          </div>

          <div
            ref={printTrackRef}
            className={`mt-8 sm:mt-12 gap-4 sm:gap-5 lg:gap-6 ${
              siteContent.sections.print.projects.length === 1
                ? 'grid grid-cols-1'
                : 'mobile-swipe-track flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 scroll-px-4 pb-2 sm:mx-0 sm:px-0 sm:scroll-px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {siteContent.sections.print.projects.map((project) => (
              <div
                key={project.id}
                className={
                  siteContent.sections.print.projects.length === 1
                    ? ''
                    : 'w-[82vw] shrink-0 snap-start sm:w-auto sm:shrink'
                }
              >
                <ProjectCard
                  project={project}
                  enableReveal={true}
                  reducedMotion={reducedMotion}
                  onInspect={setInspectedProject}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <ChequeredDivider variant="compact" reducedMotion={reducedMotion} />
        </div>

        {/* SECTION 5: Lap 5 · ProActive */}
        <section
          id="proactive"
          ref={(el) => {
            sectionRefs.current.proactive = el;
          }}
          aria-labelledby="heading-proactive"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 py-16 sm:py-24 overflow-x-clip"
        >
          <div className="pb-6 sm:pb-8 border-b border-white/10">
            <h2
              id="heading-proactive"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF] text-balance"
            >
              {siteContent.sections.proactive.heading}
            </h2>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {siteContent.sections.proactive.campaigns.map((campaign) => (
              <CampaignCarousel
                key={campaign.id}
                campaign={campaign}
                reducedMotion={reducedMotion}
                onInspect={setInspectedProject}
              />
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <ChequeredDivider variant="compact" reducedMotion={reducedMotion} />
        </div>

        {/* SECTION 6: Contact */}
        <section
          id="contact"
          ref={(el) => {
            sectionRefs.current.contact = el;
          }}
          aria-labelledby="heading-contact"
          className="mx-auto max-w-[1360px] px-4 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16"
        >
          <div className="pb-6 sm:pb-8 border-b border-white/10">
            <h2
              id="heading-contact"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EF]"
            >
              {siteContent.sections.contact.heading}
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider uppercase text-[#9B9A96]">
                Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteContent.sections.contact.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-lg sm:text-2xl font-medium text-[#F4F3EF] hover:text-[#E10600] transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
                >
                  {siteContent.sections.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#9B9A96] hover:text-[#F4F3EF] border border-white/12 hover:border-white/30 bg-[#111114] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E10600]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F4F3EF]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider uppercase text-[#9B9A96]">
                Phone
              </p>
              <a
                href={`tel:${siteContent.sections.contact.phone.replace(/\s+/g, '')}`}
                className="inline-block font-display text-lg sm:text-2xl font-medium text-[#F4F3EF] hover:text-[#E10600] transition-colors tabular-nums underline underline-offset-4 decoration-white/20 hover:decoration-[#E10600] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600]"
              >
                {siteContent.sections.contact.phone}
              </a>
            </div>
          </div>

          <footer className="mt-16 sm:mt-24 pt-6 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9B9A96]">
            <span>{siteContent.director.name}</span>
            <span>All rights reserved</span>
          </footer>
        </section>
      </main>

      <Lightbox
        project={inspectedProject}
        film={inspectedFilm}
        onClose={() => {
          setInspectedProject(null);
          setInspectedFilm(null);
        }}
      />
    </div>
  );
}
