import { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#atelier', label: 'Atelier' },
  { href: '#work', label: 'Gallery' },
  { href: '#notes', label: 'Field Notes' },
  { href: '#skills', label: 'Toolkit' },
  { href: '#about', label: 'Chronology' },
];

export function Navbar({ onReplayIntro }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('atelier');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(1, Math.max(0, top / max)));
      setScrolled(top > 28);

      const sections = ['atelier', 'work', 'notes', 'skills', 'about'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom > 120) {
          setActiveId(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav-shell${scrolled ? ' is-scrolled' : ''}`}>
      <div
        className="scroll-rose-spine"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand-crest" href="#top" aria-label={PROFILE.name}>
          <span className="crest-emblem" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="crest-rose-ring">
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="rgba(242, 207, 182, 0.55)"
                strokeWidth="0.9"
                strokeDasharray="2 3"
              />
              {Array.from({ length: 6 }).map((_, i) => (
                <path
                  key={i}
                  d="M18,5 C21,10 21,14 18,18 C15,14 15,10 18,5 Z"
                  fill="rgba(255, 175, 198, 0.22)"
                  transform={`rotate(${i * 60} 18 18)`}
                />
              ))}
            </svg>
            <span className="crest-letters">{PROFILE.initials}</span>
          </span>
          <span className="brand-title">{PROFILE.name}</span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeId === link.href.slice(1) ? 'is-active' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-bloom-btn"
            onClick={onReplayIntro}
            title="Replay Rose Opening Bloom"
          >
            <Sparkles size={13} />
            <span className="nav-atmo-tag">Intro</span>
          </button>
          <a
            className="nav-github-pill"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
    </header>
  );
}
