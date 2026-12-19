import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { AtmosphereMode, Project } from './types/portfolio';
import { PROFILE } from './data/portfolioData';
import { RoseWebGLScene } from './components/RoseWebGLScene';
import { CursorAura } from './components/CursorAura';
import { OpeningBloom } from './components/OpeningBloom';
import { Navbar } from './components/Navbar';
import { PortraitStage } from './components/PortraitStage';
import { InteractiveAtelier } from './components/InteractiveAtelier';
import { ProjectGallery } from './components/ProjectGallery';
import { FieldNotes } from './components/FieldNotes';
import { ToolkitAndChronology } from './components/ToolkitAndChronology';
import { ContactFooter } from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

const INTRO_STORAGE_KEY = 'vikash-rose-atelier-intro-v2';

export function App() {
  const [atmosphere, setAtmosphere] = useState<AtmosphereMode>('auto');
  const [effectiveAtmosphere, setEffectiveAtmosphere] =
    useState<Exclude<AtmosphereMode, 'auto'>>('petals');
  const [cascadeVersion, setCascadeVersion] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);
  const [introOpen, setIntroOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.location.hash || window.scrollY > 4) return false;
    try {
      const seen = sessionStorage.getItem(INTRO_STORAGE_KEY);
      if (!seen) {
        sessionStorage.setItem(INTRO_STORAGE_KEY, 'seen');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  });

  const mainRef = useRef<HTMLElement>(null);

  const handleCloseIntro = useCallback(() => {
    setIntroOpen(false);
    setCascadeVersion((v) => v + 1);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroOpen(true);
  }, []);

  const handleAtmosphereChange = useCallback((mode: AtmosphereMode) => {
    setAtmosphere(mode);
    if (mode === 'petals') {
      setCascadeVersion((v) => v + 1);
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleSelectSkillFilter = (skill: string) => {
    setActiveSkillFilter((prev) => (prev === skill ? null : skill));
  };

  return (
    <div className="app-shell">
      <RoseWebGLScene
        atmosphere={atmosphere}
        cascadeVersion={cascadeVersion}
        onEffectiveModeChange={setEffectiveAtmosphere}
      />
      <CursorAura />
      <OpeningBloom open={introOpen} onComplete={handleCloseIntro} />

      <div className="grain-veil" aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar
        onReplayIntro={handleReplayIntro}
      />

      <main id="main" ref={mainRef} tabIndex={-1}>
        <section className="hero-section wrap" aria-labelledby="hero-title">
          <div className="hero-copy-col">
            <div className="hero-status-pill hero-stagger">
              <Sparkles size={13} />
              <span>{PROFILE.role.toUpperCase()}</span>
            </div>

            <h1 id="hero-title" className="hero-stagger">
              <span className="hero-first">{PROFILE.firstName}</span>
              <span className="hero-last">
                {PROFILE.lastName}
                <span className="hero-period">.</span>
              </span>
            </h1>

            <p className="hero-lede hero-stagger">{PROFILE.lede}</p>

            <div className="hero-actions hero-stagger">
              <a className="btn-rose-primary" href="#atelier">
                <span>Launch interactive lab</span>
                <ArrowDownRight size={16} />
              </a>
              <a className="btn-rose-ghost" href="#work">
                <span>Explore 3D gallery</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="hero-metrics hero-stagger" aria-label="Engineering highlights">
              {PROFILE.metrics.map((m) => (
                <div key={m.label} className="metric-item">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-portrait-col hero-stagger">
            <PortraitStage
              atmosphere={atmosphere}
              effectiveAtmosphere={effectiveAtmosphere}
              cascadeVersion={cascadeVersion}
              onAtmosphereChange={handleAtmosphereChange}
            />
          </div>
        </section>

        <InteractiveAtelier onOpenProject={setSelectedProject} />

        <ProjectGallery
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
        />

        <FieldNotes />

        <ToolkitAndChronology
          activeSkillFilter={activeSkillFilter}
          onSelectSkillFilter={handleSelectSkillFilter}
        />

        <ContactFooter
          onReplayIntro={handleReplayIntro}
        />
      </main>
    </div>
  );
}

export default App;
