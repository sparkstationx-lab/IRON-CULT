import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PRICING_TIERS } from '../../data/gymData';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Sequential 3D depth card entrances scrubbed cleanly by scroll
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.pricing-depth-card');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.pricing-track',
            start: 'top 76%',
            end: 'center 42%',
            scrub: 0.65,
          },
        });

        cards.forEach((card, idx) => {
          const isMiddle = idx === 1;
          tl.fromTo(
            card,
            {
              y: 110 + idx * 24,
              opacity: 0.15,
              rotateX: 16,
              rotateY: idx === 0 ? 8 : idx === 2 ? -8 : 0,
              scale: 0.88,
            },
            {
              y: isMiddle ? -14 : 8,
              opacity: 1,
              rotateX: 0,
              rotateY: 0,
              scale: isMiddle ? 1.03 : 0.98,
              duration: 0.55,
              ease: 'power2.out',
            },
            idx * 0.16
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/tablet: Scroll-linked sequential depth scale & lift per card
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.pricing-depth-card').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 42, scale: 0.93, opacity: 0.3 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 58%',
                scrub: 0.45,
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0B0B0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Header Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C8FF00]">
                Membership Plans
              </p>
              <h2 className="font-display-cond mt-3 text-[clamp(2.5rem,10vw,4.5rem)] uppercase text-[#F4F4F0] [text-wrap:balance] sm:text-[clamp(2.8rem,4.6vw,4.5rem)]">
                Transparent Rates. Zero Hidden Fees.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A9AA2] sm:text-base">
                Every membership includes a 45-minute movement screen, digital progress tracking,
                and full access to calibrated iron from day one.
              </p>

              <div
                className="mt-7 inline-flex max-w-full shrink-0 items-center border border-white/12 bg-[#111113] p-1 sm:mt-8"
                role="group"
                aria-label="Billing frequency"
              >
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`min-h-[40px] whitespace-nowrap px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                    billing === 'monthly'
                      ? 'bg-[#C8FF00] text-[#080808]'
                      : 'text-white/65 hover:text-[#F4F4F0]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  className={`min-h-[40px] whitespace-nowrap px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                    billing === 'annual'
                      ? 'bg-[#C8FF00] text-[#080808]'
                      : 'text-white/65 hover:text-[#F4F4F0]'
                  }`}
                >
                  Annual · Save 15%
                </button>
              </div>

              <p className="mt-5 text-xs text-white/45 sm:mt-6">
                Prices exclude 18% GST · Cancel monthly plans anytime with 14-day notice.
              </p>
            </div>
          </div>

          {/* 3D Depth Pricing Card Deck */}
          <div
            className="pricing-track grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:col-span-8 lg:grid-cols-3 lg:items-stretch"
            style={{ perspective: '1300px' }}
          >
            {PRICING_TIERS.map((tier) => {
              const displayPrice =
                billing === 'monthly' ? tier.monthlyPrice : tier.annualPricePerMonth;

              return (
                <div
                  key={tier.id}
                  className={`pricing-depth-card gpu-layer flex flex-col justify-between p-6 transition-colors sm:p-7 ${
                    tier.recommended
                      ? 'z-10 border border-[#C8FF00]/75 bg-[#141510] shadow-[0_24px_64px_rgba(200,255,0,0.08)]'
                      : 'border border-white/10 bg-[#101012]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display-cond text-4xl uppercase tracking-[0.04em] text-[#F4F4F0]">
                        {tier.name}
                      </h3>
                      {tier.recommended && (
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#C8FF00]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#9A9AA2]">{tier.tagline}</p>

                    <div className="mt-6 border-y border-white/10 py-5">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display-cond text-4xl tabular-nums text-[#F4F4F0] xl:text-5xl">
                          ₹{displayPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-white/55">/mo</span>
                      </div>
                      <p className="mt-1.5 text-[11px] text-white/45">
                        {billing === 'annual'
                          ? `Billed annually · Std. ₹${tier.monthlyPrice.toLocaleString('en-IN')}`
                          : 'Billed monthly'}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-[13px] text-[#D0D0D8]">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              tier.recommended ? 'text-[#C8FF00]' : 'text-white/55'
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <MagneticButton
                      variant={tier.recommended ? 'primary' : 'secondary'}
                      size="md"
                      cursorLabel="JOIN"
                      onClick={() => onSelectPlan(tier.name)}
                      className="w-full"
                    >
                      {tier.ctaLabel}
                    </MagneticButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
