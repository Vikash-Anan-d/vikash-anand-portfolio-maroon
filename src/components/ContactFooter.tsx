import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onReplayIntro: () => void;
}

export function ContactFooter({
  onReplayIntro,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="contact-section wrap reveal-section" aria-labelledby="contact-title">
        <div className="contact-card glass-card">
          <div className="contact-rose-orb" aria-hidden="true" />
          <div className="contact-copy">
            <p className="eyebrow">CONTACT · OPEN FOR ROLES &amp; COLLABORATION</p>
            <h2 id="contact-title">
              Let’s talk<span className="rose-dot">.</span>
            </h2>
            <p>
              Reach out directly by email or explore my engineering work across
              GitHub and LinkedIn.
            </p>
          </div>

          <div className="contact-actions">
            <a
              className="btn-rose-primary"
              href={`mailto:${PROFILE.email}`}
            >
              <Mail size={16} />
              <span>Email me</span>
            </a>
            <button
              type="button"
              className="btn-rose-ghost"
              onClick={copyEmail}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Email copied!' : PROFILE.email}</span>
            </button>
            <a
              className="btn-rose-ghost"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              className="btn-rose-ghost"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer wrap">
        <a className="brand-crest" href="#top">
          <span className="crest-emblem" aria-hidden="true">
            <span className="crest-letters">{PROFILE.initials}</span>
          </span>
          <span className="brand-title">{PROFILE.name}</span>
        </a>

        <div className="footer-right">
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <button
            type="button"
            className="footer-replay-btn"
            onClick={onReplayIntro}
          >
            <Sparkles size={13} />
            <span>Replay intro</span>
          </button>
        </div>
      </footer>
    </>
  );
}
