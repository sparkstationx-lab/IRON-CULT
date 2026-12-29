import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railOuterRef = useRef<HTMLDivElement>(null);
  const scrollDriftRef = useRef<HTMLDivElement>(null);
  const dragInnerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [dragLimit, setDragLimit] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const compute = () => {
      if (!railOuterRef.current || !dragInnerRef.current) return;
      const limit = Math.max(0, dragInnerRef.current.scrollWidth - railOuterRef.current.offsetWidth);
      setDragLimit(limit);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Horizontal scroll-linked storytelling drift
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        if (!scrollDriftRef.current) return;
        gsap.fromTo(
          scrollDriftRef.current,
          { xPercent: 4 },
          {
            xPercent: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.75,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${Math.max(0.1, self.progress)})`;
                }
              },
            },
          }
        );

        gsap.from('.testimonial-card-shell', {
          y: 42,
          opacity: 0.25,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: Lighter scroll-linked drift & live progress line without fighting touch swipe
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        if (!scrollDriftRef.current) return;
        gsap.fromTo(
          scrollDriftRef.current,
          { xPercent: 3 },
          {
            xPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 88%',
              end: 'bottom 20%',
              scrub: 0.5,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${Math.max(0.12, self.progress)})`;
                }
              },
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const step = (dir: -1 | 1) => {
    setIndex((prev) => Math.max(0, Math.min(TESTIMONIALS.length - 1, prev + dir)));
  };

  const targetOffset =
    dragLimit > 0 ? -(index / Math.max(1, TESTIMONIALS.length - 1)) * dragLimit : 0;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Member Voices
            </p>
            <h2 className="font-display-cond mt-3 text-[clamp(2.4rem,10vw,4.6rem)] uppercase text-[#F4F4F0] sm:text-[clamp(2.6rem,5vw,4.6rem)]">
              Earned On The Floor.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-2 hidden text-xs text-white/45 sm:inline">
              Scroll or drag
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#F4F4F0] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-[#F4F4F0]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={index === TESTIMONIALS.length - 1}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#F4F4F0] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-[#F4F4F0]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 h-[1.5px] w-full bg-white/[0.08]">
          <div
            ref={progressRef}
            className="gpu-layer h-full origin-left bg-[#C8FF00]"
            style={{ transform: 'scaleX(0.2)' }}
          />
        </div>
      </div>

      {/* Scroll-Linked Outer Glide + Direction-Locked Draggable Track */}
      <div
        ref={railOuterRef}
        className="mt-10 overflow-hidden px-5 sm:mt-12 sm:px-8 lg:px-12"
        data-cursor="DRAG"
      >
        <div ref={scrollDriftRef} className="gpu-layer">
          <motion.div
            ref={dragInnerRef}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: -dragLimit, right: 0 }}
            dragElastic={0.08}
            animate={{ x: targetOffset }}
            transition={{ type: 'spring', stiffness: 210, damping: 32, mass: 0.9 }}
            style={{ touchAction: 'pan-y' }}
            className="flex cursor-grab gap-4 active:cursor-grabbing sm:gap-6"
          >
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="testimonial-card-shell flex w-[82vw] max-w-[360px] shrink-0 flex-col justify-between border border-white/[0.1] bg-[#101012] p-6 sm:w-[440px] sm:max-w-none sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#C8FF00] text-[#C8FF00]"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-[#C8FF00]">
                      {item.metric}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-[#E4E4EA] sm:mt-6 sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-white/[0.08] pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden bg-[#18181B] sm:h-12 sm:w-12">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className={`h-full w-full object-cover ${item.imageClass}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#F4F4F0]">{item.name}</h3>
                    <p className="mt-0.5 truncate text-xs text-[#9A9AA2]">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
