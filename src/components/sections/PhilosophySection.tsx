import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { CLUB_STATS, IMAGES } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    index: '01',
    title: 'Zero Crowds, Zero Distractions',
    copy: 'Capped membership density guarantees calibrated racks, competition bars, and quiet focus even at 7:00 PM peak hours.',
  },
  {
    index: '02',
    title: 'Coaching Over Choreography',
    copy: 'Every session follows tracked progression, bar-speed feedback, and joint-friendly mechanics — never random exhaustion circuits.',
  },
  {
    index: '03',
    title: 'Built Around Recovery',
    copy: 'Training only breaks muscle down. Dedicated basalt cold plunges and 88 °C cedar saunas turn effort into lasting adaptation.',
  },
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const imageClipRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned storytelling with expanding image & sequential principle spotlight
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: 'top top',
            end: '+=190%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              const p = self.progress;
              const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setActiveChapter(next);
            },
          },
        });

        // Expanding framed image -> full crisp architectural reveal
        pinTl.fromTo(
          imageClipRef.current,
          { clipPath: 'inset(14% 12% 14% 12%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'none' },
          0
        );

        pinTl.fromTo(
          imageInnerRef.current,
          { scale: 1.32, yPercent: 6 },
          { scale: 1.02, yPercent: -4, duration: 1, ease: 'none' },
          0
        );

        // Headline micro-parallax lift
        pinTl.fromTo(
          headlineRef.current,
          { y: 24, letterSpacing: '0.015em' },
          { y: -8, letterSpacing: '-0.02em', duration: 1, ease: 'none' },
          0
        );

        // Vertical timeline progress bar
        pinTl.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 1, ease: 'none' },
          0
        );

        // Sequential staggered focus across principles
        const chapters = gsap.utils.toArray<HTMLElement>('.phil-chapter');
        chapters.forEach((chapter, idx) => {
          const startAt = idx * 0.28;
          pinTl.fromTo(
            chapter,
            { opacity: idx === 0 ? 1 : 0.26, x: idx === 0 ? 0 : 28 },
            { opacity: 1, x: 0, duration: 0.24, ease: 'power2.out' },
            startAt
          );
          if (idx < chapters.length - 1) {
            pinTl.to(
              chapter,
              { opacity: 0.3, x: -10, duration: 0.18, ease: 'none' },
              startAt + 0.32
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile & tablet: clean non-pinned scroll-linked image expansion + text reveals
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          imageClipRef.current,
          { clipPath: 'inset(10% 4% 10% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: imageClipRef.current,
              start: 'top 85%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          imageInnerRef.current,
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imageClipRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.from('.phil-chapter', {
          y: 28,
          opacity: 0,
          stagger: 0.12,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.phil-chapters-wrap',
            start: 'top 82%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Animated counters for both desktop and mobile
    const counterCtx = gsap.context(() => {
      const counters = statsRef.current?.querySelectorAll('[data-count-target]');
      counters?.forEach((node) => {
        const el = node as HTMLElement;
        const target = Number(el.dataset.countTarget || 0);
        const suffix = el.dataset.countSuffix || '';
        const format = el.dataset.countFormat || 'plain';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 1.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const current = Math.round(state.val);
            el.textContent =
              format === 'comma'
                ? `${current.toLocaleString('en-IN')}${suffix}`
                : `${current}${suffix}`;
          },
        });
      });

      gsap.from('.phil-stat-item', {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      mm.revert();
      counterCtx.revert();
    };
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="relative bg-[#080808]">
      {/* Pinned Desktop Storytelling Frame */}
      <div
        ref={pinWrapRef}
        className="flex items-center py-20 lg:min-h-[100svh] lg:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Expanding Portrait */}
            <div className="lg:col-span-5">
              <div
                ref={imageClipRef}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#111113] lg:h-[76vh] lg:aspect-auto will-change-transform"
              >
                <div ref={imageInnerRef} className="h-full w-full will-change-transform">
                  <SafeImage
                    src={IMAGES.philosophyAthlete}
                    alt="Focused female athlete holding heavy dumbbells inside IRON CULT concrete studio"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/72 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/85">
                  <span>Chapter 0{activeChapter + 1} · Discipline in quiet light</span>
                  <span className="font-mono text-[11px] tabular-nums text-[#C8FF00]">EST. 2021</span>
                </div>
              </div>
            </div>

            {/* Right: Headline & Scroll-Driven Chapter Principles */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
                The Philosophy
              </p>
              <h2
                ref={headlineRef}
                className="font-display-cond mt-4 max-w-2xl text-[clamp(2.8rem,5.4vw,5.1rem)] uppercase text-[#F4F4F0] [text-wrap:balance] will-change-transform"
              >
                More Than A Gym. It&apos;s A Mindset.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#A8A8B2] sm:text-lg">
                We stripped away fluorescent glare, loud novelty machines, and overcrowded cardio
                lines. What remains is raw concrete, calibrated steel, and an environment that
                demands your full attention the second the door closes behind you.
              </p>

              {/* Progress Rail + Sequential Chapters */}
              <div className="phil-chapters-wrap relative mt-10 flex gap-6 sm:mt-12">
                <div
                  aria-hidden="true"
                  className="relative hidden w-[2px] shrink-0 overflow-hidden bg-white/10 lg:block"
                >
                  <div
                    ref={progressLineRef}
                    className="h-full w-full origin-top bg-[#C8FF00] will-change-transform"
                    style={{ transform: 'scaleY(0.15)' }}
                  />
                </div>

                <div className="flex-1 divide-y divide-white/10 border-t border-b border-white/10">
                  {PRINCIPLES.map((item, idx) => (
                    <div
                      key={item.index}
                      className="phil-chapter grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 will-change-transform"
                    >
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors sm:col-span-2 ${
                          activeChapter === idx ? 'text-[#C8FF00]' : 'text-white/40 lg:text-[#C8FF00]'
                        }`}
                      >
                        {item.index}.
                      </span>
                      <h3 className="text-base font-semibold text-[#F4F4F0] sm:col-span-4 sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9A9AA2] sm:col-span-6">
                        {item.copy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Animated Metrics Anchor Row */}
      <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <div
          ref={statsRef}
          className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 pt-14 lg:grid-cols-4"
        >
          {CLUB_STATS.map((stat) => (
            <div key={stat.label} className="phil-stat-item">
              <div
                data-count-target={stat.value}
                data-count-suffix={stat.suffix}
                data-count-format={stat.format}
                className="font-display-cond text-[clamp(2.9rem,4.8vw,4.6rem)] tabular-nums text-[#F4F4F0]"
              >
                {stat.format === 'comma'
                  ? `${stat.value.toLocaleString('en-IN')}${stat.suffix}`
                  : `${stat.value}${stat.suffix}`}
              </div>
              <p className="mt-2 text-xs leading-snug text-[#9A9AA2] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
