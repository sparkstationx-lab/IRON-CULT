import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TRAINERS, type TrainerItem } from '../../data/gymData';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface TrainersSectionProps {
  onBookCoach: (coachName: string) => void;
}

export function TrainersSection({ onBookCoach }: TrainersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalCoach, setModalCoach] = useState<TrainerItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned curtain-wipe portrait showcase
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const layers = gsap.utils.toArray<HTMLElement>('.trainer-wipe-layer');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: `+=${TRAINERS.length * 68}%`,
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              setActiveIdx(
                Math.min(TRAINERS.length - 1, Math.floor(self.progress * TRAINERS.length))
              );
            },
          },
        });

        layers.forEach((layer, idx) => {
          const img = layer.querySelector('img');
          if (idx === 0) {
            if (img) {
              tl.fromTo(img, { scale: 1.1 }, { scale: 1.0, duration: 0.3, ease: 'none' }, 0);
            }
            return;
          }

          const stepStart = (idx - 0.1) / TRAINERS.length;
          tl.fromTo(
            layer,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.24, ease: 'none' },
            stepStart
          );
          if (img) {
            tl.fromTo(
              img,
              { scale: 1.16 },
              { scale: 1.02, duration: 0.28, ease: 'none' },
              stepStart
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: Smooth scroll-scrubbed vertical curtain wipe, image settle & copy reveal
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.trainer-mobile-card').forEach((card) => {
          const media = card.querySelector('.trainer-mobile-media');
          const img = card.querySelector('.trainer-mobile-img');
          const meta = card.querySelector('.trainer-mobile-meta');

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0.45 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 90%',
                  end: 'center 55%',
                  scrub: 0.45,
                },
              }
            );
          }

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.16 },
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

          if (meta) {
            gsap.fromTo(
              meta,
              { y: 18, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 80%',
                  end: 'center 55%',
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

  const current = TRAINERS[activeIdx] ?? TRAINERS[0];

  return (
    <section id="trainers" ref={sectionRef} className="relative overflow-x-clip bg-[#080808]">
      {/* Desktop Full-Screen Pinned Portrait Showcase */}
      <div
        ref={pinRef}
        className="hidden min-h-[100svh] items-center bg-[#080808] py-14 lg:flex"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-stretch gap-12 px-12">
          <div className="relative col-span-6 h-[78svh] overflow-hidden border border-white/10 bg-[#101012]">
            {TRAINERS.map((coach, idx) => (
              <div
                key={coach.id}
                className="trainer-wipe-layer gpu-layer absolute inset-0 overflow-hidden"
                style={{
                  zIndex: idx + 1,
                  clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                }}
              >
                <SafeImage
                  src={coach.image}
                  alt={`${coach.name}, ${coach.role}`}
                  className={`h-full w-full object-cover ${coach.imageClass.replace('grayscale group-hover:grayscale-0', '').replace('grayscale ', '')}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#080808]/20"
                />
              </div>
            ))}

            <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between">
              <span className="font-mono text-xs tabular-nums text-[#C8FF00]">
                0{activeIdx + 1} / 0{TRAINERS.length}
              </span>
              <span className="text-xs text-white/75">{current.credentials}</span>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-between py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
                Coaching Roster
              </p>
              <h2 className="font-display-cond mt-3 text-[clamp(2.8rem,4.6vw,4.6rem)] uppercase text-[#F4F4F0]">
                Led By Proven Specialists.
              </h2>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-10 border-t border-white/10 pt-8"
                >
                  <p className="font-mono text-xs tabular-nums text-[#C8FF00]">
                    {current.role} · {current.experience}
                  </p>
                  <h3 className="font-display-cond mt-2 text-5xl uppercase text-[#F4F4F0] xl:text-6xl">
                    {current.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-white/80">
                    {current.specialization}
                  </p>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A8A8B2]">
                    {current.bio}
                  </p>
                  <blockquote className="mt-6 max-w-lg border-t border-white/10 pt-5 text-sm italic text-white/75">
                    &ldquo;{current.philosophy}&rdquo;
                  </blockquote>

                  <div className="mt-8 flex items-center gap-4">
                    <button
                      type="button"
                      data-cursor="BOOK"
                      onClick={() => onBookCoach(current.name)}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#C8FF00] px-7 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalCoach(current)}
                      className="inline-flex min-h-[48px] items-center border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#F4F4F0] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                    >
                      Full Profile
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-4 gap-3 border-t border-white/10 pt-6">
              {TRAINERS.map((coach, idx) => (
                <button
                  key={coach.id}
                  type="button"
                  onClick={() => setModalCoach(coach)}
                  className={`text-left transition-colors ${
                    idx === activeIdx ? 'text-[#C8FF00]' : 'text-white/45 hover:text-white/80'
                  }`}
                >
                  <span className="font-mono text-[11px] tabular-nums">0{idx + 1}</span>
                  <span className="mt-1 block truncate text-xs font-medium">{coach.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Curtain-Wipe Cards */}
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:hidden">
        <div className="border-b border-white/10 pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
            Coaching Roster
          </p>
          <h2 className="font-display-cond mt-3 text-[clamp(2.5rem,10vw,3.8rem)] uppercase text-[#F4F4F0]">
            Led By Proven Specialists.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-2">
          {TRAINERS.map((coach) => (
            <button
              key={coach.id}
              type="button"
              onClick={() => setModalCoach(coach)}
              className="trainer-mobile-card group flex flex-col text-left"
            >
              <div className="trainer-mobile-media gpu-layer relative aspect-[3/4] w-full overflow-hidden border border-white/[0.08] bg-[#111113]">
                <SafeImage
                  src={coach.image}
                  alt={`${coach.name}, ${coach.role}`}
                  className={`trainer-mobile-img gpu-layer h-full w-full object-cover ${coach.imageClass.replace('grayscale group-hover:grayscale-0', '')}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[11px] tabular-nums text-[#C8FF00]">
                    {coach.experience}
                  </p>
                  <h3 className="font-display-cond mt-1 text-3xl uppercase text-[#F4F4F0]">
                    {coach.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/75">{coach.role}</p>
                </div>
              </div>
              <div className="trainer-mobile-meta gpu-layer mt-3 border-b border-white/[0.08] pb-3">
                <p className="text-sm font-medium text-[#E4E4E8]">{coach.specialization}</p>
                <p className="mt-0.5 text-xs text-[#9A9AA2]">{coach.credentials}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Coach Profile Modal */}
      <AnimatePresence>
        {modalCoach && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coach-modal-title"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalCoach(null)}
              className="absolute inset-0 bg-black/82 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid max-h-[92svh] w-full max-w-2xl grid-cols-1 overflow-y-auto border border-white/12 bg-[#0F0F12] sm:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setModalCoach(null)}
                aria-label="Close coach profile"
                className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center bg-[#080808]/75 text-white/75 hover:text-[#C8FF00]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[4/3] sm:col-span-5 sm:aspect-auto">
                <SafeImage
                  src={modalCoach.image}
                  alt={modalCoach.name}
                  className={`h-full w-full object-cover ${modalCoach.imageClass.replace('grayscale ', '')}`}
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-8">
                <div>
                  <p className="font-mono text-xs text-[#C8FF00]">{modalCoach.role}</p>
                  <h3
                    id="coach-modal-title"
                    className="font-display-cond mt-1.5 text-4xl uppercase text-[#F4F4F0]"
                  >
                    {modalCoach.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">
                    {modalCoach.specialization} · {modalCoach.experience}
                  </p>
                  <p className="mt-2 text-xs text-[#9A9AA2]">{modalCoach.credentials}</p>

                  <p className="mt-5 text-sm leading-relaxed text-[#C4C4CC]">{modalCoach.bio}</p>

                  <blockquote className="mt-5 border-t border-white/10 pt-4 text-sm italic text-white/75">
                    &ldquo;{modalCoach.philosophy}&rdquo;
                  </blockquote>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const name = modalCoach.name;
                    setModalCoach(null);
                    onBookCoach(name);
                  }}
                  className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C8FF00] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
                >
                  <span>Book Consultation With {modalCoach.name.split(' ')[0]}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
