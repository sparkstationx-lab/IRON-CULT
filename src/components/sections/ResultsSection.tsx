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
  // Interactive wipe percent (0 = all before, 100 = all after)
  const [wipePct, setWipePct] = useState(100);
  const [manualOverride, setManualOverride] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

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
    <article className="result-card flex flex-col border border-white/[0.09] bg-[#101012]">
      {/* Dual-Layer Wipe Comparison Frame */}
      <div
        ref={(el) => {
          frameRef.current = el;
          scrollWipeRef(el);
        }}
        data-cursor="WIPE"
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#0c0c0e]"
      >
        {/* Base Layer: Baseline (Before) */}
        <SafeImage
          src={story.image}
          alt={`${story.name} baseline`}
          className={`h-full w-full object-cover ${story.beforeImageClass}`}
        />

        {/* Top Layer: After Result clipped horizontally */}
        <div
          className="after-wipe-layer absolute inset-0 overflow-hidden will-change-[clip-path]"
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

        {/* Crisp Divider Line */}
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

        {/* Interactive Baseline / After Buttons */}
        <div
          className="absolute left-4 top-4 z-20 inline-flex items-center border border-white/15 bg-[#080808]/85 p-0.5 backdrop-blur-sm"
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
            className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors ${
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
            className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              showAfterStats
                ? 'bg-[#C8FF00] text-[#080808]'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            {story.duration}
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-5 right-5 z-10 flex items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display-cond text-3xl uppercase text-[#F4F4F0]">
              {story.name}, {story.age}
            </h3>
            <p className="text-xs text-white/65">
              {story.city} · {story.program}
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C8FF00]">
            Drag wipe
          </span>
        </div>
      </div>

      {/* Metrics & Quote Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono text-xs tabular-nums text-[#C8FF00]">{story.deltaHeadline}</p>

          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-white/[0.08] py-4">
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

          <blockquote className="mt-5 text-sm leading-relaxed text-[#B4B4BE]">
            &ldquo;{story.quote}&rdquo;
          </blockquote>
        </div>

        <p className="mt-5 text-xs text-white/45">{story.summary}</p>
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
      // Staggered card elevation entrance
      gsap.from('.result-card', {
        y: 52,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.results-grid',
          start: 'top 80%',
          once: true,
        },
      });

      // Scroll-scrubbed Before → After curtain wipe on each card
      frameRefs.current.forEach((frame, idx) => {
        if (!frame) return;
        const afterLayer = frame.querySelector('.after-wipe-layer');
        const divider = frame.querySelector('.wipe-divider');
        if (!afterLayer || !divider) return;

        const wipeTl = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: 'top 82%',
            end: 'center 42%',
            scrub: 0.6,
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

      // Animated aggregate stats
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
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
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
      className="relative bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Documented Transformations
            </p>
            <h2 className="font-display-cond mt-3 text-[clamp(2.8rem,5.2vw,4.8rem)] uppercase text-[#F4F4F0] [text-wrap:balance]">
              Proof Is In The Progress.
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0">
            <div>
              <p
                data-res-stat
                data-res-target="11.4"
                data-res-prefix="−"
                data-res-suffix=" kg"
                data-res-decimals="1"
                className="font-display-cond text-3xl tabular-nums text-[#F4F4F0] sm:text-4xl"
              >
                −11.4 kg
              </p>
              <p className="mt-1 text-[11px] text-[#9A9AA2]">Avg. 16-wk fat loss</p>
            </div>
            <div>
              <p
                data-res-stat
                data-res-target="38"
                data-res-prefix="+"
                data-res-suffix="%"
                className="font-display-cond text-3xl tabular-nums text-[#C8FF00] sm:text-4xl"
              >
                +38%
              </p>
              <p className="mt-1 text-[11px] text-[#9A9AA2]">Strength index gain</p>
            </div>
            <div>
              <p
                data-res-stat
                data-res-target="420"
                data-res-suffix="+"
                className="font-display-cond text-3xl tabular-nums text-[#F4F4F0] sm:text-4xl"
              >
                420+
              </p>
              <p className="mt-1 text-[11px] text-[#9A9AA2]">Tracked cohorts</p>
            </div>
          </div>
        </div>

        <div className="results-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
