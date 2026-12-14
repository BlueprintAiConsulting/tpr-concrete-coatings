import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, Pause, Play, ShieldCheck, Star, Timer } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath, resolveVideoPath } from '../lib/assets';

interface HeroSectionProps {
  onOpenQuote: (finishId?: string) => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps): React.JSX.Element {
  const { business } = TPR_CATALOG;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    section.style.setProperty('--hero-p', '0');

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      videoRef.current?.pause();
      return undefined;
    }

    let rafId = 0;

    const updateProgress = (): void => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const runway = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = runway > 20 ? -rect.top / runway : -rect.top / Math.max(1, window.innerHeight);
      const clamped = Math.min(1, Math.max(0, raw));
      section.style.setProperty('--hero-p', clamped.toFixed(4));
    };

    const scheduleUpdate = (): void => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handleTogglePlayback = (): void => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      const playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => {});
      }
      setIsPlaying(true);
    }
  };

  return (
    <section ref={sectionRef} id="top" className="hero-scroll-runway bg-canvas-dark">
      <div className="hero-sticky-stage flex min-h-[92vh] flex-col justify-between overflow-hidden bg-canvas-dark pt-20 pb-6 md:pt-32 md:pb-9">
        <video
          ref={videoRef}
          autoPlay={isPlaying}
          loop
          muted
          playsInline
          preload="metadata"
          poster={resolveImagePath('hero-garage.webp')}
          aria-hidden="true"
          className="hero-bg-dolly absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={resolveVideoPath('hero-showroom.mp4')} type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="hero-light-sweep pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas-dark/90 via-canvas-dark/50 to-canvas-dark/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas-dark/90 via-canvas-dark/50 to-transparent"
        />

        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-2 sm:px-6 md:py-6 lg:px-8">
          <div className="hero-copy-parallax max-w-5xl">
            <div className="animate-hero-rise mb-3 flex flex-wrap items-center gap-2.5 md:mb-5 md:gap-3">
              <a
                href="#reviews"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-border-light bg-surface-light px-3.5 py-2 text-xs font-bold tabular-nums text-ink-on-light transition-colors duration-200 hover:bg-canvas-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <span className="flex items-center gap-0.5 text-brand-ink-light" aria-hidden="true">
                  <Star className="h-3.5 w-3.5 fill-brand" />
                  <Star className="h-3.5 w-3.5 fill-brand" />
                  <Star className="h-3.5 w-3.5 fill-brand" />
                  <Star className="h-3.5 w-3.5 fill-brand" />
                  <Star className="h-3.5 w-3.5 fill-brand" />
                </span>
                <span>
                  {business.googleRating} ({business.googleReviewCount} Google Reviews)
                </span>
              </a>
              <span className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-royal px-3.5 py-2 text-xs font-bold tracking-wide text-white uppercase">
                <Award className="h-4 w-4 text-white" aria-hidden="true" />
                Veteran-Owned • Hershey &amp; Central PA
              </span>
            </div>

            <h1
              className="animate-hero-rise font-display text-hero-display font-extrabold tracking-tight text-ink-on-dark uppercase"
              style={{ animationDelay: '60ms' }}
            >
              Showroom Concrete Floors.
              <span className="block text-brand-ink-dark">Built for PA Winters.</span>
            </h1>

            <p
              className="animate-hero-rise mt-3 max-w-[54ch] text-base leading-[1.62] tracking-[0.01em] text-ink-on-dark/90 sm:text-lg md:mt-5"
              style={{ animationDelay: '120ms' }}
            >
              Industrial-grade epoxy and polyaspartic coatings for Hershey &amp; Central PA
              garages, patios, basements, and commercial spaces. Diamond-ground in 2 days and
              backed by our 15-year warranty.
            </p>

            <div
              className="animate-hero-rise mt-5 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-8"
              style={{ animationDelay: '180ms' }}
            >
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-7 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
              >
                <span>Request Free On-Site Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#finishes"
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-border-dark bg-canvas-dark/80 px-6 py-3.5 text-base font-semibold text-ink-on-dark transition-colors duration-200 hover:border-royal-ink-dark hover:bg-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                Explore Finish Studio
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 border-t border-border-dark/70 pt-3.5 md:pt-5">
            <button
              type="button"
              onClick={handleTogglePlayback}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-border-dark bg-canvas-dark/85 px-3.5 py-2 text-xs font-semibold tracking-wider text-ink-on-dark uppercase transition-colors duration-200 hover:border-royal-ink-dark hover:bg-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-brand-ink-dark" aria-hidden="true" />
                  <span>Pause Reel</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-royal-ink-dark" aria-hidden="true" />
                  <span>Play Reel</span>
                </>
              )}
            </button>

            <div className="hidden items-center gap-8 text-xs font-semibold tracking-wider text-ink-on-dark/90 uppercase lg:flex">
              <span className="inline-flex items-center gap-2">
                <Timer className="h-4 w-4 text-royal-ink-dark" aria-hidden="true" />
                <span>2-Day Deep-Bond Install</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-brand-ink-dark" aria-hidden="true" />
                <span>Road-Salt &amp; Hot-Tire Proof</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-royal-ink-dark" aria-hidden="true" />
                <span>15-Year Local Warranty</span>
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hero-scroll-cue hidden items-center gap-3 md:flex"
            >
              <span className="font-display text-xs font-bold tracking-widest text-ink-muted-dark uppercase">
                Scroll
              </span>
              <span className="relative h-8 w-px overflow-hidden bg-border-dark">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-brand-ink-dark" />
              </span>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 z-10 h-0.5 bg-border-dark"
        >
          <div className="hero-progress-fill h-full w-full bg-gradient-to-r from-royal via-ink-on-dark to-brand" />
        </div>
      </div>
    </section>
  );
}
