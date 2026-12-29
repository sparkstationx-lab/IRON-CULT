import { ArrowUpRight, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onJoinClick: () => void;
}

export function Footer({ onNavigate, onJoinClick }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="font-display-cond inline-block text-4xl tracking-[0.05em] uppercase text-[#F4F4F0]"
            >
              IRON CULT
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9A9AA2]">
              An architectural strength training sanctuary engineered for disciplined athletes,
              serious coaching, and measurable long-term progress.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IRON CULT on Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/70 transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IRON CULT on YouTube"
                className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/70 transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="mailto:concierge@ironcult.in"
                aria-label="Email IRON CULT"
                className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/70 transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#C4C4CC]">
              {[
                ['philosophy', 'Philosophy'],
                ['programs', 'Programs'],
                ['facilities', 'Facilities'],
                ['results', 'Results'],
                ['trainers', 'Coaches'],
                ['membership', 'Membership'],
              ].map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className="transition-colors hover:text-[#C8FF00]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Club Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              Flagship Club
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#C4C4CC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                <span>42, 100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                <a href="tel:+918041209800" className="tabular-nums hover:text-[#C8FF00]">
                  +91 80 4120 9800
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8FF00]" />
                <a href="mailto:concierge@ironcult.in" className="hover:text-[#C8FF00]">
                  concierge@ironcult.in
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Quick Action */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              Opening Hours
            </h3>
            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="text-[#9A9AA2]">Monday – Saturday</dt>
                <dd className="font-mono text-xs tabular-nums text-[#F4F4F0]">05:00 – 23:00</dd>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="text-[#9A9AA2]">Sunday</dt>
                <dd className="font-mono text-xs tabular-nums text-[#F4F4F0]">06:00 – 21:00</dd>
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <dt className="text-[#9A9AA2]">Pro & Elite Keycard</dt>
                <dd className="font-mono text-xs tabular-nums text-[#C8FF00]">24 / 7 Access</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onJoinClick}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#C8FF00] transition-colors hover:text-[#F4F4F0]"
            >
              <span>Book a private tour</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} IRON CULT Athletic Clubs Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Indiranagar · Bandra West</span>
            <span aria-hidden="true">·</span>
            <span>Privacy & Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
