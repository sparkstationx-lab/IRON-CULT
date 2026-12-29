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

    const mm = gsap.matchMedia();

    // Shared entrance text masking & image settle zoom-out
    const enterCtx = gsap.context(() => {
      gsap.fromTo(
        bgLayerRef.current,
        { scale: 1.2, filter: 'brightness(0.5)' },
        {
          scale: 1.06,
          filter: 'brightness(0.82)',
          duration: 1.25,
          ease: 'power3.out',
        }
      );

      gsap.from('.hero-char', {
        yPercent: 118,
        opacity: 0,
        duration: 0.9,
        stagger: 0.025,
        ease: 'power4.out',
        delay: 0.1,
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.45,
      });
    }, sectionRef);

    // Desktop full shutter exit + wide opposing shear
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        exitTl.fromTo(
          bgLayerRef.current,
          { scale: 1.06, yPercent: 0 },
          { scale: 0.96, yPercent: 18, ease: 'none', immediateRender: false },
          0
        );
        exitTl.fromTo(
          frameRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: 'inset(4% 3% 8% 3%)', opacity: 0.42, ease: 'none' },
          0
        );
        exitTl.to(line0Ref.current, { xPercent: -10, ease: 'none' }, 0);
        exitTl.to(line1Ref.current, { xPercent: 12, ease: 'none' }, 0);
        exitTl.to(contentRef.current, { yPercent: -22, opacity: 0, ease: 'none' }, 0);
      }, sectionRef);
      return () => ctx.revert();
    });

    // Mobile lightweight GPU-safe exit parallax, gentle shutter, tight shear (no 360px overflow)
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        });

        exitTl.fromTo(
          bgLayerRef.current,
          { scale: 1.06, yPercent: 0 },
          { scale: 0.98, yPercent: 12, ease: 'none', immediateRender: false },
          0
        );
        exitTl.fromTo(
          frameRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: 'inset(2% 2% 5% 2%)', opacity: 0.55, ease: 'none' },
          0
        );
        exitTl.to(line0Ref.current, { xPercent: -4, ease: 'none' }, 0);
        exitTl.to(line1Ref.current, { xPercent: 4, ease: 'none' }, 0);
        exitTl.to(contentRef.current, { yPercent: -14, opacity: 0.08, ease: 'none' }, 0);
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => {
      enterCtx.revert();
      mm.revert();
    };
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
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-x-clip overflow-y-hidden bg-[#080808] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Clipped shutter frame */}
      <div
        ref={frameRef}
        className="gpu-layer pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div ref={bgLayerRef} className="gpu-layer h-full w-full">
          <SafeImage
            src={IMAGES.strengthFloor}
            alt="IRON CULT architectural dark luxury strength training floor"
            priority
            className="h-full w-full object-cover object-center contrast-[1.12]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,8,0.52)_0%,rgba(8,8,8,0.78)_68%,#080808_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55"
        />
      </div>

      {/* Desktop spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] hidden transition-[background] duration-150 lg:block"
      />

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="cinema-grain pointer-events-none absolute inset-0 z-[3] opacity-55"
      />

      {/* Main Content Foreground */}
      <div
        ref={contentRef}
        className="gpu-layer relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <p className="hero-fade mb-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#C8FF00] sm:mb-4 sm:text-xs sm:tracking-[0.14em]">
            <span>Private Strength Sanctuary</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-white/75">Bengaluru & Mumbai</span>
          </p>

          <h1 className="font-display-cond overflow-hidden text-center text-[clamp(3.6rem,16vw,11rem)] uppercase leading-[0.85] tracking-[-0.02em] text-[#F4F4F0] sm:text-[clamp(4.4rem,12.2vw,11rem)]">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span
                key={line}
                ref={lineIdx === 0 ? line0Ref : line1Ref}
                className="gpu-layer block overflow-hidden pb-1 text-center"
              >
                {line.split('').map((char, charIdx) => (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className={`hero-char inline-block ${
                      line === 'BORN.' && char === '.' ? 'text-[#C8FF00]' : ''
                    }`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-fade mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#C8C8CF] sm:mt-7 sm:text-xl">
            Your limits are just the beginning. Precision barbell coaching, architectural
            iron floors, and contrast recovery built for relentless progress.
          </p>

          <div className="hero-fade mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <MagneticButton
              variant="primary"
              size="lg"
              cursorLabel="START"
              onClick={onStartJourney}
              className="w-full sm:w-auto"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              cursorLabel="TOUR"
              onClick={onExploreGym}
              className="w-full sm:w-auto"
            >
              <span>Explore The Gym</span>
            </MagneticButton>
          </div>
        </div>

        {/* Quiet Editorial Bottom Anchor Strip */}
        <div className="hero-fade mt-12 flex w-full flex-col justify-between gap-3 border-t border-white/12 pt-4 text-[11px] text-white/60 sm:absolute sm:inset-x-0 sm:bottom-6 sm:mx-auto sm:mt-0 sm:max-w-[1440px] sm:flex-row sm:items-center sm:px-8 sm:pt-5 sm:text-xs lg:px-12">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-3">
            <span className="text-[#F4F4F0]">Calibrated Steel</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>8 °C Cold Plunge & Sauna</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>From ₹999/mo</span>
          </div>
          <a
            href="#philosophy"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.08em] text-white/75 transition-colors hover:text-[#C8FF00] sm:text-xs"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
