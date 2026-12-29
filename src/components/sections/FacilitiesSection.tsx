import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FACILITIES } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function FacilitiesSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop-only pinned horizontal scroll with inner image parallax & clip-path reveals
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const scrollTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.45}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
            const nextIdx = Math.min(
              FACILITIES.length - 1,
              Math.floor(self.progress * FACILITIES.length)
            );
            setActiveIndex(nextIdx);
          },
        },
      });

      // Cinematic counter-parallax & aperture reveal inside each slide using containerAnimation
      const panels = gsap.utils.toArray<HTMLElement>('.facility-panel');
      panels.forEach((panel, idx) => {
        const img = panel.querySelector('.facility-parallax-img');
        const clipFrame = panel.querySelector('.facility-clip-frame');
        const copy = panel.querySelector('.facility-copy');

        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -8, scale: 1.16 },
            {
              xPercent: 8,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        }

        if (clipFrame && idx > 0) {
          gsap.fromTo(
            clipFrame,
            { clipPath: 'inset(8% 0% 8% 12%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: 'left 98%',
                end: 'left 35%',
                scrub: true,
              },
            }
          );
        }

        if (copy && idx > 0) {
          gsap.fromTo(
            copy,
            { y: 28, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: 'left 85%',
                end: 'left 45%',
                scrub: true,
              },
            }
          );
        }
      });

      return () => {
        scrollTween.scrollTrigger?.kill();
        scrollTween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const scrollMobile = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const handleMobileScroll = () => {
    const el = trackRef.current;
    if (!el || window.innerWidth >= 1024) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, ratio)})`;
    }
    setActiveIndex(Math.min(FACILITIES.length - 1, Math.round(ratio * (FACILITIES.length - 1))));
  };

  return (
    <section
      id="facilities"
      ref={wrapperRef}
      className="relative overflow-hidden bg-[#080808] py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Header Row */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Facilities Showcase
            </p>
            <h2 className="font-display-cond mt-2.5 text-[clamp(2.6rem,4.8vw,4.6rem)] uppercase text-[#F4F4F0]">
              18,400 Sq Ft Of Quiet Precision.
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="font-mono text-sm tabular-nums text-[#F4F4F0]">
              <span className="text-[#C8FF00]">0{activeIndex + 1}</span>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white/50">0{FACILITIES.length}</span>
            </div>
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => scrollMobile(-1)}
                aria-label="Previous facility"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobile(1)}
                aria-label="Next facility"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Hairline Scroll Progress Track */}
        <div className="mt-6 h-[1.5px] w-full bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-[#C8FF00] will-change-transform"
            style={{ transform: 'scaleX(0.2)' }}
          />
        </div>
      </div>

      {/* Horizontal Gallery Track */}
      <div
        ref={trackRef}
        onScroll={handleMobileScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:mt-10 lg:snap-none lg:gap-10 lg:overflow-visible lg:px-12 lg:pb-0 will-change-transform"
      >
        {FACILITIES.map((facility) => (
          <article
            key={facility.id}
            data-cursor="SCROLL"
            className="facility-panel group relative w-[86vw] shrink-0 snap-center sm:w-[72vw] lg:w-[72vw] xl:w-[66vw]"
          >
            <div className="facility-clip-frame relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#101012] lg:aspect-[16/9] will-change-transform">
              <SafeImage
                src={facility.image}
                alt={facility.name}
                className={`facility-parallax-img h-full w-full object-cover will-change-transform ${facility.imageClass}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/32 to-transparent"
              />

              <div className="facility-copy absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-11 will-change-transform">
                <p className="font-mono text-xs tabular-nums text-[#C8FF00]">
                  Zone {facility.index} · {facility.area}
                </p>
                <h3 className="font-display-cond mt-1.5 text-3xl uppercase text-[#F4F4F0] sm:text-4xl lg:text-6xl">
                  {facility.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C8C8CF] sm:text-base">
                  {facility.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/12 pt-4 text-xs text-white/75">
                  {facility.specs.map((spec, idx) => (
                    <span key={spec} className="inline-flex items-center gap-4">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                      )}
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
