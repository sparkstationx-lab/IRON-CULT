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
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selected, setSelected] = useState<ProgramItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned full-viewport optical iris reveal transitioning across all 6 programs
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const layers = gsap.utils.toArray<HTMLElement>('.program-iris-layer');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: `+=${PROGRAMS.length * 72}%`,
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.max(0.05, self.progress)})`;
              }
              setActiveIdx(
                Math.min(PROGRAMS.length - 1, Math.floor(self.progress * PROGRAMS.length))
              );
            },
          },
        });

        layers.forEach((layer, idx) => {
          const img = layer.querySelector('img');
          if (idx === 0) {
            if (img) {
              tl.fromTo(img, { scale: 1.16 }, { scale: 1.0, duration: 0.25, ease: 'none' }, 0);
            }
            return;
          }

          const stepStart = (idx - 0.14) / PROGRAMS.length;
          const stepDur = 0.22;

          tl.fromTo(
            layer,
            { clipPath: 'circle(0% at 68% 50%)' },
            { clipPath: 'circle(125% at 68% 50%)', duration: stepDur, ease: 'none' },
            stepStart
          );
          if (img) {
            tl.fromTo(
              img,
              { scale: 1.24, filter: 'brightness(0.55)' },
              { scale: 1.02, filter: 'brightness(0.88)', duration: stepDur + 0.06, ease: 'none' },
              stepStart
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: Scroll-scrubbed circular iris + inner image zoom + text mask reveal
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.program-mobile-iris').forEach((card) => {
          const media = card.querySelector('.program-mobile-media');
          const img = card.querySelector('.program-mobile-img');
          const copy = card.querySelector('.program-mobile-copy');

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: 'circle(36% at 50% 50%)' },
              {
                clipPath: 'circle(100% at 50% 50%)',
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 90%',
                  end: 'center 52%',
                  scrub: 0.45,
                },
              }
            );
          }

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.18 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.45,
                },
              }
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { y: 18, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 84%',
                  end: 'top 56%',
                  scrub: 0.45,
                },
              }
            );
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

  const activeProgram = PROGRAMS[activeIdx] ?? PROGRAMS[0];

  return (
    <section id="programs" ref={sectionRef} className="relative overflow-x-clip bg-[#0B0B0D]">
      {/* Desktop: Pinned Full-Viewport Optical Iris Stage */}
      <div
        ref={pinRef}
        className="relative hidden min-h-[100svh] w-full flex-col justify-between overflow-hidden lg:flex"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          {PROGRAMS.map((program, idx) => (
            <div
              key={program.id}
              className="program-iris-layer gpu-layer absolute inset-0 overflow-hidden"
              style={{
                zIndex: idx + 1,
                clipPath:
                  idx === 0 ? 'circle(125% at 68% 50%)' : 'circle(0% at 68% 50%)',
              }}
            >
              <SafeImage
                src={program.image}
                alt={program.title}
                className={`h-full w-full object-cover ${program.imageClass}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/72 to-[#080808]/32"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-transparent to-[#080808]/68"
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-12 pt-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
              Training Programs
            </p>
            <h2 className="font-display-cond mt-2 text-5xl uppercase text-[#F4F4F0] xl:text-6xl">
              Built For Specific Outcomes.
            </h2>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className="font-mono text-sm tabular-nums text-[#F4F4F0]">
              <span className="text-[#C8FF00]">0{activeIdx + 1}</span>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white/50">0{PROGRAMS.length}</span>
            </span>
            <div className="h-[1.5px] w-40 bg-white/15">
              <div
                ref={progressRef}
                className="gpu-layer h-full origin-left bg-[#C8FF00]"
                style={{ transform: 'scaleX(0.16)' }}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-12 items-end gap-12 px-12 pb-16">
          <div className="col-span-6 divide-y divide-white/12 border-t border-b border-white/12">
            {PROGRAMS.map((program, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={program.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setSelected(program)}
                  className="group flex w-full items-center justify-between gap-6 py-4 text-left focus-visible:outline-none"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
                        isCurrent ? 'text-[#C8FF00]' : 'text-white/35 group-hover:text-white/70'
                      }`}
                    >
                      {program.index}
                    </span>
                    <span
                      className={`font-display-cond text-3xl uppercase transition-[color,transform] duration-300 xl:text-4xl ${
                        isCurrent
                          ? 'translate-x-2 text-[#F4F4F0]'
                          : 'text-white/38 group-hover:translate-x-1 group-hover:text-white/80'
                      }`}
                    >
                      {program.title}
                    </span>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-[background-color,color,border-color,opacity] duration-300 ${
                      isCurrent
                        ? 'border-[#C8FF00] bg-[#C8FF00] text-[#080808] opacity-100'
                        : 'border-white/15 text-white/60 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="col-span-6 flex justify-end">
            <div className="w-full max-w-md border border-white/14 bg-[#0B0B0D]/72 p-7 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProgram.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-xs tabular-nums text-[#C8FF00]">
                    {activeProgram.index} · {activeProgram.duration} · {activeProgram.intensity} Intensity
                  </p>
                  <h3 className="font-display-cond mt-2 text-4xl uppercase text-[#F4F4F0]">
                    {activeProgram.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8C8CF]">
                    {activeProgram.description}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/65">
                    Weekly Cadence: <span className="font-mono text-[#F4F4F0]">{activeProgram.frequency}</span>
                  </p>
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onClick={() => setSelected(activeProgram)}
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#C8FF00] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
                  >
                    <span>Inspect Program</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Scroll-Scrubbed Radial Iris + Zoom + Copy Reveal */}
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:hidden">
        <div className="border-b border-white/10 pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
            Training Programs
          </p>
          <h2 className="font-display-cond mt-3 text-[clamp(2.5rem,10vw,3.8rem)] uppercase text-[#F4F4F0]">
            Built For Specific Outcomes.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2">
          {PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => setSelected(program)}
              className="program-mobile-iris group flex flex-col overflow-hidden border border-white/10 bg-[#111113] text-left"
            >
              <div className="program-mobile-media gpu-layer relative aspect-[4/3] w-full overflow-hidden bg-[#0c0c0e]">
                <SafeImage
                  src={program.image}
                  alt={program.title}
                  className={`program-mobile-img gpu-layer h-full w-full object-cover ${program.imageClass}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/25 to-transparent"
                />
                <span className="absolute left-4 top-4 font-mono text-xs tabular-nums text-[#C8FF00]">
                  {program.index} · {program.duration}
                </span>
              </div>

              <div className="program-mobile-copy gpu-layer flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display-cond text-[2rem] uppercase text-[#F4F4F0] sm:text-3xl">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8A8B2]">
                    {program.description}
                  </p>
                </div>
                <div className="mt-4 flex min-h-[36px] items-center justify-between border-t border-white/[0.08] pt-3 text-xs text-[#C8FF00]">
                  <span>{program.frequency}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </button>
          ))}
        </div>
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
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0E0E11] p-5 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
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

                <div className="mt-5 aspect-[16/9] w-full overflow-hidden bg-[#161619]">
                  <SafeImage
                    src={selected.image}
                    alt={selected.title}
                    className={`h-full w-full object-cover ${selected.imageClass}`}
                  />
                </div>

                <h3
                  id="program-drawer-title"
                  className="font-display-cond mt-5 text-4xl uppercase text-[#F4F4F0] sm:text-5xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  {selected.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-sm">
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

                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                    What Is Included
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-[#D4D4DC]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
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
                className="mt-7 flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#C8FF00] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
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
