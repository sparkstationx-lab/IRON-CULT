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

    // Desktop: Pinned vertical-scroll horizontal gallery with counter-parallax & clip-path reveals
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
            setActiveIndex(
              Math.min(FACILITIES.length - 1, Math.floor(self.progress * FACILITIES.length))
            );
          },
        },
      });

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

    // Mobile/tablet: Smooth scroll-linked aperture reveal entering the touch gallery
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          trackRef.current,
          { y: 30, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: 'top 86%',
              end: 'top 46%',
              scrub: 0.45,
            },
          }
        );
      }, wrapperRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollMobile = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: 'smooth' });
  };

  // Native touch-friendly horizontal scroll parallax & progress tracking
  const handleMobileScroll = () => {
    const el = trackRef.current;
    if (!el || window.innerWidth >= 1024) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.12, ratio)})`;
    }
    setActiveIndex(Math.min(FACILITIES.length - 1, Math.round(ratio * (FACILITIES.length - 1))));

    // Lightweight GPU parallax per visible panel during swipe
    const viewportMid = el.scrollLeft + el.clientWidth / 2;
    const imgs = el.querySelectorAll<HTMLElement>('.facility-parallax-img');
    imgs.forEach((img) => {
      const card = img.closest('.facility-panel') as HTMLElement | null;
      if (!card) return;
      const cardMid = card.offsetLeft + card.offsetWidth / 2;
      const offset = Math.max(-1, Math.min(1, (cardMid - viewportMid) / el.clientWidth));
      img.style.transform = `translate3d(${offset * -5}%, 0, 0) scale(1.08)`;
    });
  };

  return (
    <section
      id="facilities"
      ref={wrapperRef}
      className="relative overflow-x-clip bg-[#080808] py-16 sm:py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Facilities Showcase
            </p>
            <h2 className="font-display-cond mt-2.5 text-[clamp(2.3rem,9vw,4.6rem)] uppercase text-[#F4F4F0] sm:text-[clamp(2.6rem,4.8vw,4.6rem)]">
              18,400 Sq Ft Of Quiet Precision.
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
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
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/80 hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobile(1)}
                aria-label="Next facility"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/80 hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 h-[1.5px] w-full bg-white/10 sm:mt-6">
          <div
            ref={progressBarRef}
            className="gpu-layer h-full origin-left bg-[#C8FF00]"
            style={{ transform: 'scaleX(0.2)' }}
          />
        </div>
      </div>

      {/* Horizontal Gallery Track: touch-pan-x snap on mobile, pinned scroll scrub on desktop */}
      <div
        ref={trackRef}
        onScroll={handleMobileScroll}
        className="no-scrollbar gpu-layer mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 touch-pan-x sm:mt-8 sm:gap-6 sm:px-8 lg:mt-10 lg:snap-none lg:gap-10 lg:overflow-visible lg:px-12 lg:pb-0"
      >
        {FACILITIES.map((facility) => (
          <article
            key={facility.id}
            data-cursor="SCROLL"
            className="facility-panel group relative w-[86vw] shrink-0 snap-center sm:w-[72vw] lg:w-[72vw] xl:w-[66vw]"
          >
            <div className="facility-clip-frame gpu-layer relative aspect-[4/3] w-full overflow-hidden border border-white/[0.1] bg-[#101012] sm:aspect-[16/10] lg:aspect-[16/9]">
              <SafeImage
                src={facility.image}
                alt={facility.name}
                className={`facility-parallax-img gpu-layer h-full w-full object-cover ${facility.imageClass}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/36 to-transparent"
              />

              <div className="facility-copy gpu-layer absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-11">
                <p className="font-mono text-[11px] tabular-nums text-[#C8FF00] sm:text-xs">
                  Zone {facility.index} · {facility.area}
                </p>
                <h3 className="font-display-cond mt-1 text-[1.9rem] uppercase text-[#F4F4F0] sm:mt-1.5 sm:text-4xl lg:text-6xl">
                  {facility.name}
                </h3>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#C8C8CF] sm:mt-3 sm:text-base">
                  {facility.summary}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/12 pt-3 text-[11px] text-white/75 sm:mt-5 sm:gap-x-4 sm:pt-4 sm:text-xs">
                  {facility.specs.map((spec, idx) => (
                    <span key={spec} className="inline-flex items-center gap-3 sm:gap-4">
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
      <p className="mt-2 px-5 text-[11px] text-white/40 sm:px-8 lg:hidden">
        Swipe horizontally to inspect all five zones.
      </p>
    </section>
  );
}
