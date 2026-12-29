import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { IMAGES } from '../../data/gymData';
import { MagneticButton } from '../ui/MagneticButton';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onStartJourney: () => void;
  onExploreGym: () => void;
}

const HEADLINE_LINES = ['BUILT NOT', 'BORN.'];

export function HeroSection({ onStartJourney, onExploreGym }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const line0Ref = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Dramatic entrance text mask + subtle image settle zoom-out
      gsap.fromTo(
        bgLayerRef.current,
        { scale: 1.24, filter: 'brightness(0.45)' },
        {
          scale: 1.08,
          filter: 'brightness(0.82)',
          duration: 1.45,
          ease: 'power3.out',
        }
      );

      gsap.from('.hero-char', {
        yPercent: 118,
        opacity: 0,
        duration: 1.0,
        stagger: 0.028,
        ease: 'power4.out',
        delay: 0.14,
      });

      gsap.from('.hero-fade', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.55,
      });

      // Scroll-controlled hero exit choreography
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Image zoom-out + downward parallax drift
      exitTl.fromTo(
        bgLayerRef.current,
        { scale: 1.08, yPercent: 0 },
        { scale: 0.96, yPercent: 18, ease: 'none', immediateRender: false },
        0
      );

      // Shutter frame recession on exit
      exitTl.fromTo(
        frameRef.current,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        { clipPath: 'inset(4% 3% 8% 3%)', opacity: 0.42, ease: 'none' },
        0
      );

      // Kinetic opposing split typography on scroll
      exitTl.to(line0Ref.current, { xPercent: -10, ease: 'none' }, 0);
      exitTl.to(line1Ref.current, { xPercent: 12, ease: 'none' }, 0);

      // Foreground lift & fade out
      exitTl.to(
        contentRef.current,
        { yPercent: -22, opacity: 0, ease: 'none' },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!spotlightRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(640px circle at ${x}px ${y}px, rgba(200,255,0,0.11), rgba(255,255,255,0.03) 35%, transparent 65%)`;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080808] pt-24 pb-10 sm:pb-14"
    >
      {/* Clipped shutter frame that recedes smoothly as user scrolls */}
      <div
        ref={frameRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        {/* Background photo with cinematic zoom-out & parallax */}
        <div ref={bgLayerRef} className="h-full w-full will-change-transform">
          <SafeImage
            src={IMAGES.heroLift}
            alt="Athlete lifting a heavy chalked Olympic barbell inside IRON CULT"
            loading="eager"
            className="h-full w-full object-cover object-[52%_30%] contrast-[1.1]"
          />
        </div>

        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/42 to-[#080808]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/30 to-transparent"
        />
      </div>

      {/* Desktop Mouse-Following Interactive Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] hidden transition-[background] duration-150 lg:block"
      />

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="cinema-grain pointer-events-none absolute inset-0 z-[3] opacity-60"
      />

      {/* Foreground Copy & Kinetic Split Headline */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        <div className="max-w-5xl">
          <p className="hero-fade mb-4 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
            <span>Private Strength Sanctuary</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-white/75">Bengaluru & Mumbai</span>
          </p>

          <h1 className="font-display-cond text-[clamp(4.4rem,12.2vw,11rem)] uppercase leading-[0.85] tracking-[-0.02em] text-[#F4F4F0]">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span
                key={line}
                ref={lineIdx === 0 ? line0Ref : line1Ref}
                className="block overflow-hidden pb-1 will-change-transform"
              >
                {line.split('').map((char, charIdx) => (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className={`hero-char inline-block will-change-transform ${
                      line === 'BORN.' && char === '.' ? 'text-[#C8FF00]' : ''
                    }`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-[#C8C8CF] sm:mt-7 sm:text-xl">
            Your limits are just the beginning. Precision barbell coaching, architectural
            iron floors, and contrast recovery built for relentless progress.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
            <MagneticButton
              variant="primary"
              size="lg"
              cursorLabel="START"
              onClick={onStartJourney}
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              cursorLabel="TOUR"
              onClick={onExploreGym}
            >
              <span>Explore The Gym</span>
            </MagneticButton>
          </div>
        </div>

        {/* Quiet Editorial Bottom Anchor Strip */}
        <div className="hero-fade mt-14 flex flex-col justify-between gap-4 border-t border-white/12 pt-5 text-xs text-white/60 sm:mt-20 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#F4F4F0]">Calibrated Eleiko & Custom Steel</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>8 °C Cold Plunge & Cedar Sauna</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>Memberships from ₹999/month</span>
          </div>
          <a
            href="#philosophy"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium uppercase tracking-[0.08em] text-white/75 transition-colors hover:text-[#C8FF00]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
