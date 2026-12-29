import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { FacilitiesSection } from './components/sections/FacilitiesSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { HeroSection } from './components/sections/HeroSection';
import { MembershipSection } from './components/sections/MembershipSection';
import { PhilosophySection } from './components/sections/PhilosophySection';
import { ProgramsSection } from './components/sections/ProgramsSection';
import { ResultsSection } from './components/sections/ResultsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { TrainersSection } from './components/sections/TrainersSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { JoinModal } from './components/ui/JoinModal';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_SECTIONS = ['hero', 'philosophy', 'programs', 'facilities', 'results', 'membership'];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('PRO');
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  // Sync Lenis smooth scroll seamlessly with GSAP ScrollTrigger without hijacking native touch
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false, // Preserves native iOS & Android momentum scrolling
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    let lastWidth = window.innerWidth;
    const refreshAll = () => ScrollTrigger.refresh();
    const handleWidthResize = () => {
      // Ignore vertical URL-bar height changes on mobile to prevent scroll jumps
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener('load', refreshAll);
    window.addEventListener('orientationchange', refreshAll);
    window.addEventListener('resize', handleWidthResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAll);
    }
    const timer = window.setTimeout(refreshAll, 500);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refreshAll);
      window.removeEventListener('orientationchange', refreshAll);
      window.removeEventListener('resize', handleWidthResize);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling when modal is open
  useEffect(() => {
    if (modalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [modalOpen]);

  // Active section spy for sticky nav underline indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: sectionId === 'hero' ? 0 : -40 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openJoinModal = useCallback((plan = 'PRO', context?: string) => {
    setSelectedPlan(plan);
    setModalContext(context);
    setModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-[#F4F4F0]">
        <CustomCursor />

        <Navbar
          activeSection={activeSection}
          onNavigate={navigateTo}
          onJoinClick={() => openJoinModal('PRO', 'Membership & Private Tour')}
        />

        <main>
          <HeroSection
            onStartJourney={() => navigateTo('membership')}
            onExploreGym={() => navigateTo('facilities')}
          />

          <PhilosophySection />

          <ProgramsSection
            onBookProgram={(title) =>
              openJoinModal('PRO', `Trial Session · ${title}`)
            }
          />

          <FacilitiesSection />

          <ResultsSection />

          <TrainersSection
            onBookCoach={(coachName) =>
              openJoinModal('ELITE', `1-on-1 Consultation · ${coachName}`)
            }
          />

          <MembershipSection
            onSelectPlan={(plan) =>
              openJoinModal(plan, `${plan} Membership Enquiry`)
            }
          />

          <TestimonialsSection />

          <FinalCtaSection
            onJoinMovement={() =>
              openJoinModal('PRO', 'Start Your Movement')
            }
          />
        </main>

        <Footer
          onNavigate={navigateTo}
          onJoinClick={() => openJoinModal('PRO', 'Private Floor Tour')}
        />

        <JoinModal
          open={modalOpen}
          initialPlan={selectedPlan}
          contextLabel={modalContext}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
