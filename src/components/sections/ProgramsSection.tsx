import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROGRAMS, type ProgramItem } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface ProgramsSectionProps {
  onBookProgram: (programTitle: string) => void;
}

export function ProgramsSection({ onBookProgram }: ProgramsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ProgramItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Full-screen sticky card stack with scaling, 3D tilt, rotation, and depth dimming
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.stack-card-inner');
        const wrappers = gsap.utils.toArray<HTMLElement>('.stack-card-slot');

        cards.forEach((card, idx) => {
          const img = card.querySelector('.stack-card-img');

          // Inner photo subtle scroll zoom
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.18 },
              {
                scale: 1.0,
                ease: 'none',
                scrollTrigger: {
                  trigger: wrappers[idx],
                  start: 'top bottom',
                  end: 'center center',
                  scrub: true,
                },
              }
            );
          }

          // As next card rises over current card, scale/rotate/dim into depth
          if (idx < cards.length - 1) {
            const direction = idx % 2 === 0 ? -1 : 1;
            gsap.to(card, {
              scale: 0.9,
              yPercent: -4,
              rotateX: 4,
              rotateZ: direction * 0.85,
              filter: 'brightness(0.45)',
              ease: 'none',
              scrollTrigger: {
                trigger: wrappers[idx + 1],
                start: 'top 92%',
                end: 'top 12%',
                scrub: 0.55,
              },
            });
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: smooth lighter stacked depth scaling
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.stack-card-inner');
        const wrappers = gsap.utils.toArray<HTMLElement>('.stack-card-slot');
        cards.forEach((card, idx) => {
          if (idx < cards.length - 1) {
            gsap.to(card, {
              scale: 0.94,
              filter: 'brightness(0.62)',
              ease: 'none',
              scrollTrigger: {
                trigger: wrappers[idx + 1],
                start: 'top 85%',
                end: 'top 18%',
                scrub: true,
              },
            });
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative bg-[#0B0B0D] pt-24 pb-20 sm:pt-32 sm:pb-28"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Training Programs
            </p>
            <h2 className="font-display-cond mt-3 text-[clamp(2.8rem,5.4vw,5rem)] uppercase text-[#F4F4F0] [text-wrap:balance]">
              Built For Specific Outcomes.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9A9AA2] sm:text-base">
            Scroll through all six disciplines stacked in full scale. Select any card to open the
            weekly training split and trial booking sheet.
          </p>
        </div>
      </div>

      {/* Stacked Depth Card Deck */}
      <div className="mx-auto mt-10 max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {PROGRAMS.map((program, idx) => (
          <div
            key={program.id}
            className="stack-card-slot sticky top-[76px] mb-10 sm:top-[84px] lg:top-[88px] lg:mb-16 last:mb-0"
            style={{
              zIndex: idx + 1,
              perspective: '1200px',
            }}
          >
            <article
              data-cursor="VIEW"
              onClick={() => setSelected(program)}
              className="stack-card-inner group relative h-[70svh] min-h-[420px] max-h-[680px] w-full origin-top cursor-pointer overflow-hidden border border-white/12 bg-[#111113] shadow-[0_-24px_60px_rgba(0,0,0,0.65)] will-change-transform lg:h-[78svh] lg:max-h-[760px]"
            >
              <button
                type="button"
                onClick={() => setSelected(program)}
                className="relative block h-full w-full text-left focus-visible:outline-none"
                aria-label={`Inspect ${program.title} program`}
              >
                {/* Full-bleed Photo with inner scroll scale */}
                <div className="absolute inset-0 overflow-hidden">
                  <SafeImage
                    src={program.image}
                    alt={program.title}
                    className={`stack-card-img h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 will-change-transform ${program.imageClass}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/45 to-[#080808]/25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#080808]/75 via-transparent to-transparent"
                  />
                </div>

                {/* Card Copy Layer */}
                <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums text-[#C8FF00]">
                      <span>{program.index} / 0{PROGRAMS.length}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span className="text-white/80">{program.duration}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span className="text-white/80">{program.intensity} Intensity</span>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/25 text-[#F4F4F0] transition-[background-color,color,border-color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#C8FF00] group-hover:bg-[#C8FF00] group-hover:text-[#080808]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/70 sm:text-sm">
                        {program.subtitle}
                      </p>
                      <h3 className="font-display-cond mt-2 text-[clamp(2.8rem,6.4vw,6.2rem)] uppercase leading-[0.88] text-[#F4F4F0]">
                        {program.title}
                      </h3>
                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D0D0D8] sm:text-base lg:text-lg">
                        {program.description}
                      </p>
                    </div>

                    <div className="hidden border-t border-white/15 pt-4 text-right lg:col-span-4 lg:block">
                      <p className="text-xs text-white/50">Weekly Cadence</p>
                      <p className="mt-1 font-mono text-sm tabular-nums text-[#F4F4F0]">
                        {program.frequency}
                      </p>
                      <p className="mt-3 text-xs text-[#C8FF00]">Click to inspect details →</p>
                    </div>
                  </div>
                </div>
              </button>
            </article>
          </div>
        ))}
      </div>

      {/* Program Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[85] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-drawer-title"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/82 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0E0E11] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-mono text-xs tabular-nums text-[#C8FF00]">
                    Program {selected.index} · {selected.intensity} Intensity
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close program details"
                    className="flex h-10 w-10 items-center justify-center text-white/60 transition-colors hover:text-[#C8FF00]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 aspect-[16/9] w-full overflow-hidden bg-[#161619]">
                  <SafeImage
                    src={selected.image}
                    alt={selected.title}
                    className={`h-full w-full object-cover ${selected.imageClass}`}
                  />
                </div>

                <h3
                  id="program-drawer-title"
                  className="font-display-cond mt-6 text-4xl uppercase text-[#F4F4F0] sm:text-5xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  {selected.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm">
                  <div>
                    <dt className="text-xs text-white/50">Session Duration</dt>
                    <dd className="mt-1 font-mono tabular-nums text-[#F4F4F0]">
                      {selected.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/50">Recommended Cadence</dt>
                    <dd className="mt-1 font-mono tabular-nums text-[#F4F4F0]">
                      {selected.frequency}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                    What Is Included
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-[#D4D4DC]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-white/50">Weekly Split Focus</p>
                  <p className="mt-1.5 text-sm text-[#F4F4F0]">{selected.weeklyFocus}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selected.title;
                  setSelected(null);
                  onBookProgram(title);
                }}
                className="mt-8 flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#C8FF00] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
              >
                <span>Try {selected.title}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
