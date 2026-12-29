import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TRANSFORMATIONS, type TransformationStory } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

function TransformationWipeCard({
  story,
  scrollWipeRef,
}: {
  story: TransformationStory;
  scrollWipeRef: (el: HTMLDivElement | null) => void;
}) {
  const [wipePct, setWipePct] = useState(100);
  const [manualOverride, setManualOverride] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const draggingHorizontalRef = useRef(false);

  const showAfterStats = wipePct >= 50;
  const activeStats = showAfterStats ? story.afterStats : story.beforeStats;

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setManualOverride(true);
    setWipePct(pct);
  };

  return (
    <article className="result-card gpu-layer flex flex-col border border-white/[0.09] bg-[#101012]">
      {/* touch-pan-y prevents vertical scroll locking on iOS & Android while allowing horizontal wipe */}
      <div
        ref={(el) => {
          frameRef.current = el;
          scrollWipeRef(el);
        }}
        data-cursor="WIPE"
        onPointerDown={(e) => {
          startPointRef.current = { x: e.clientX, y: e.clientY };
          draggingHorizontalRef.current = e.pointerType === 'mouse';
          if (e.pointerType === 'mouse') {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerMove={(e) => {
          if (!startPointRef.current) return;
          const dx = Math.abs(e.clientX - startPointRef.current.x);
          const dy = Math.abs(e.clientY - startPointRef.current.y);
          // Lock horizontal wipe only when gesture is unmistakably horizontal
          if (!draggingHorizontalRef.current && dx > 8 && dx > dy * 1.25) {
            draggingHorizontalRef.current = true;
          }
          if (draggingHorizontalRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          startPointRef.current = null;
          draggingHorizontalRef.current = false;
        }}
        onPointerCancel={() => {
          startPointRef.current = null;
          draggingHorizontalRef.current = false;
        }}
        onPointerLeave={() => {
          startPointRef.current = null;
          draggingHorizontalRef.current = false;
        }}
        className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-[#0c0c0e]"
      >
        <SafeImage
          src={story.image}
          alt={`${story.name} baseline`}
          className={`h-full w-full object-cover ${story.beforeImageClass}`}
        />

        <div
          className="after-wipe-layer gpu-layer absolute inset-0 overflow-hidden"
          style={
            manualOverride
              ? { clipPath: `inset(0% ${100 - wipePct}% 0% 0%)` }
              : undefined
          }
        >
          <SafeImage
            src={story.image}
            alt={`${story.name} after ${story.duration}`}
            className={`h-full w-full object-cover ${story.afterImageClass}`}
          />
        </div>

        <div
          aria-hidden="true"
          className="wipe-divider pointer-events-none absolute inset-y-0 z-10 w-[1.5px] bg-[#C8FF00]"
          style={manualOverride ? { left: `${wipePct}%` } : { left: '100%' }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8FF00] bg-[#080808]/90 text-[#C8FF00]">
            <MoveHorizontal className="h-4 w-4" />
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101012] via-[#101012]/18 to-transparent"
        />

        <div
          className="absolute left-3.5 top-3.5 z-20 inline-flex items-center border border-white/15 bg-[#080808]/85 p-0.5 backdrop-blur-sm sm:left-4 sm:top-4"
          role="group"
          aria-label={`View ${story.name} baseline or result`}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              setManualOverride(true);
              setWipePct(0);
            }}
            className={`min-h-[34px] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors ${
              !showAfterStats
                ? 'bg-white/20 text-[#F4F4F0]'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            Baseline
          </button>
          <button
            type="button"
            onClick={() => {
              setManualOverride(true);
              setWipePct(100);
            }}
            className={`min-h-[34px] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              showAfterStats
                ? 'bg-[#C8FF00] text-[#080808]'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            {story.duration}
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-10 flex items-baseline justify-between gap-2 sm:bottom-4 sm:left-5 sm:right-5">
          <div>
            <h3 className="font-display-cond text-2xl uppercase text-[#F4F4F0] sm:text-3xl">
              {story.name}, {story.age}
            </h3>
            <p className="text-[11px] text-white/65 sm:text-xs">
              {story.city} · {story.program}
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C8FF00]">
            Wipe
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-xs tabular-nums text-[#C8FF00]">{story.deltaHeadline}</p>

          <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-y border-white/[0.08] py-4 sm:gap-x-6">
            {[
              ['Weight', activeStats.weight],
              ['Body Fat', activeStats.bodyFat],
              ['Deadlift', activeStats.deadlift],
              ['Resting HR', activeStats.restingHr],
            ].map(([label, val]) => (
              <div key={label}>
                <dt className="text-[11px] text-white/45">{label}</dt>
                <motion.dd
                  key={`${story.id}-${label}-${showAfterStats ? 'after' : 'before'}`}
                  initial={{ opacity: 0.35, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#F4F4F0]"
                >
                  {val}
                </motion.dd>
              </div>
            ))}
          </dl>

          <blockquote className="mt-4 text-sm leading-relaxed text-[#B4B4BE] sm:mt-5">
            &ldquo;{story.quote}&rdquo;
          </blockquote>
        </div>

        <p className="mt-4 text-xs text-white/45 sm:mt-5">{story.summary}</p>
      </div>
    </article>
  );
}

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.result-card', {
        y: 44,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.results-grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Scroll-scrubbed Before -> After curtain wipe on both desktop & mobile
      frameRefs.current.forEach((frame, idx) => {
        if (!frame) return;
        const afterLayer = frame.querySelector('.after-wipe-layer');
        const divider = frame.querySelector('.wipe-divider');
        if (!afterLayer || !divider) return;

        const wipeTl = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            end: 'center 46%',
            scrub: 0.5,
          },
        });

        wipeTl.fromTo(
          afterLayer,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: `inset(0% ${idx === 1 ? '18%' : '0%'} 0% 0%)`, ease: 'none' },
          0
        );
        wipeTl.fromTo(
          divider,
          { left: '0%' },
          { left: idx === 1 ? '82%' : '100%', ease: 'none' },
          0
        );
      });

      const statEls = sectionRef.current?.querySelectorAll('[data-res-stat]');
      statEls?.forEach((node) => {
        const el = node as HTMLElement;
        const target = Number(el.dataset.resTarget || 0);
        const prefix = el.dataset.resPrefix || '';
        const suffix = el.dataset.resSuffix || '';
        const decimals = Number(el.dataset.resDecimals || 0);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0B0B0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Documented Transformations
            </p>
            <h2 className="font-display-cond mt-3 text-[clamp(2.5rem,10vw,4.8rem)] uppercase text-[#F4F4F0] [text-wrap:balance] sm:text-[clamp(2.8rem,5.2vw,4.8rem)]">
              Proof Is In The Progress.
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5 sm:gap-8 lg:border-t-0 lg:pt-0">
            <div>
              <p
                data-res-stat
                data-res-target="11.4"
                data-res-prefix="−"
                data-res-suffix=" kg"
                data-res-decimals="1"
                className="font-display-cond text-2xl tabular-nums text-[#F4F4F0] sm:text-4xl"
              >
                −11.4 kg
              </p>
              <p className="mt-1 text-[10px] text-[#9A9AA2] sm:text-[11px]">Avg. 16-wk loss</p>
            </div>
            <div>
              <p
                data-res-stat
                data-res-target="38"
                data-res-prefix="+"
                data-res-suffix="%"
                className="font-display-cond text-2xl tabular-nums text-[#C8FF00] sm:text-4xl"
              >
                +38%
              </p>
              <p className="mt-1 text-[10px] text-[#9A9AA2] sm:text-[11px]">Strength gain</p>
            </div>
            <div>
              <p
                data-res-stat
                data-res-target="420"
                data-res-suffix="+"
                className="font-display-cond text-2xl tabular-nums text-[#F4F4F0] sm:text-4xl"
              >
                420+
              </p>
              <p className="mt-1 text-[10px] text-[#9A9AA2] sm:text-[11px]">Tracked cohorts</p>
            </div>
          </div>
        </div>

        <div className="results-grid mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {TRANSFORMATIONS.map((story, idx) => (
            <TransformationWipeCard
              key={story.id}
              story={story}
              scrollWipeRef={(el) => {
                frameRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
