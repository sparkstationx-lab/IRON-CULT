import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'programs', label: 'Programs' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'results', label: 'Results' },
  { id: 'membership', label: 'Membership' },
] as const;

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onJoinClick: () => void;
}

export function Navbar({ activeSection, onNavigate, onJoinClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 48);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#080808]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav('hero');
            }}
            className="font-display-cond shrink-0 whitespace-nowrap text-2xl tracking-[0.06em] uppercase text-[#F4F4F0] transition-colors hover:text-[#C8FF00]"
          >
            IRON CULT
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                    isActive ? 'text-[#C8FF00]' : 'text-white/75 hover:text-[#F4F4F0]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C8FF00]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onJoinClick}
              data-cursor="JOIN"
              className="hidden min-h-[40px] shrink-0 whitespace-nowrap bg-[#C8FF00] px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40] sm:inline-flex sm:items-center"
            >
              Join Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center text-[#F4F4F0] transition-colors hover:text-[#C8FF00] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress indicator */}
        <div className="pointer-events-none h-[2px] w-full bg-white/[0.04]" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#C8FF00] will-change-transform"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Mobile full-width navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/10 bg-[#0A0A0C]/98 px-5 py-6 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  className={`flex min-h-[48px] items-center justify-between text-base font-medium ${
                    activeSection === link.id ? 'text-[#C8FF00]' : 'text-[#F4F4F0]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-white/35">0{NAV_LINKS.indexOf(link) + 1}</span>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center bg-[#C8FF00] text-xs font-semibold uppercase tracking-[0.08em] text-[#080808]"
            >
              Join Now
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
