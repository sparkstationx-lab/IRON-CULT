import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { IMAGES } from '../../data/gymData';
import { MagneticButton } from '../ui/MagneticButton';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface FinalCtaSectionProps {
  onJoinMovement: () => void;
}

export function FinalCtaSection({ onJoinMovement }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const apertureRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned aperture zoom-in ending with masked typography reveal
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=110%',
            pin: true,
            scrub: 0.7,
          },
        });

        tl.fromTo(
          apertureRef.current,
          { clipPath: 'inset(14% 16% 14% 16%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'none' },
          0
        );

        tl.fromTo(
          bgRef.current,
          { scale: 1.0, filter: 'brightness(0.32)' },
          { scale: 1.28, filter: 'brightness(0.58)', duration: 1, ease: 'none' },
          0
        );

        tl.fromTo(
          '.cta-line-inner',
          { yPercent: 110, opacity: 0.2 },
          { yPercent: 0, opacity: 1, stagger: 0.14, duration: 0.45, ease: 'power3.out' },
          0.12
        );

        tl.fromTo(
          '.cta-sub-reveal',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.35, ease: 'power2.out' },
          0.42
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: non-pinned zoom-in reveal
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.0 },
          {
            scale: 1.22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.from('.cta-line-inner, .cta-sub-reveal', {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#080808] py-28"
    >
      {/* Expanding Aperture Background */}
      <div
        ref={apertureRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]"
      >
        <div ref={bgRef} className="h-full w-full will-change-transform">
          <SafeImage
            src={IMAGES.strengthFloor}
            alt="IRON CULT empty strength floor illuminated at night"
            className="h-full w-full object-cover object-center contrast-[1.15]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/36 to-[#080808]/70"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="cta-sub-reveal text-xs font-medium uppercase tracking-[0.16em] text-[#C8FF00]">
          Indiranagar · Bandra West
        </p>

        <h2 className="font-display-cond mt-5 text-[clamp(3.2rem,8.8vw,8.2rem)] uppercase leading-[0.86] text-[#F4F4F0]">
          <span className="block overflow-hidden pb-1">
            <span className="cta-line-inner block will-change-transform">Your Excuses</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="cta-line-inner block will-change-transform">
              Don&apos;t Lift <span className="text-[#C8FF00]">Weights.</span>
            </span>
          </span>
        </h2>

        <p className="cta-sub-reveal mx-auto mt-6 max-w-lg text-base text-[#D0D0D8] sm:text-xl">
          Take the first step. We&apos;ll take it from here.
        </p>

        <div className="cta-sub-reveal mt-10 flex justify-center">
          <MagneticButton
            variant="primary"
            size="lg"
            cursorLabel="JOIN"
            onClick={onJoinMovement}
            className="px-10 py-4"
          >
            <span>Join The Movement</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
