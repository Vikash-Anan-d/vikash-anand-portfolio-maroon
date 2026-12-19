import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FIELD_NOTES, PROFILE } from '../data/portfolioData';
import type { FieldNote } from '../types/portfolio';

function NoteMotifArt({ motif }: { motif: FieldNote['motif'] }) {
  return (
    <div className={`note-visual motif-${motif}`} aria-hidden="true">
      <div className="note-visual-glow" />
      {motif === 'nursync' && (
        <svg viewBox="0 0 220 90" className="note-svg">
          <path
            d="M12 45 L62 45 L75 24 L89 68 L104 34 L116 54 L128 45 L208 45"
            fill="none"
            stroke="#783d48"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="45" r="24" fill="none" stroke="rgba(120,61,72,0.46)" strokeWidth="1.2" strokeDasharray="3 4" />
        </svg>
      )}
      {motif === 'fintech' && (
        <svg viewBox="0 0 220 90" className="note-svg">
          {[22, 34, 48, 64].map((h, i) => (
            <rect
              key={i}
              x={64 + i * 24}
              y={76 - h}
              width="14"
              height={h}
              rx="4"
              fill={i === 3 ? '#9a7954' : 'rgba(120, 61, 72, 0.72)'}
            />
          ))}
        </svg>
      )}
      {motif === 'elevate' && (
        <svg viewBox="0 0 220 90" className="note-svg">
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={72 + i * 26}
              y={27}
              width="34"
              height="34"
              rx="4"
              fill="none"
              stroke={i === 1 ? '#9a7954' : 'rgba(120,61,72,0.72)'}
              strokeWidth="1.8"
              transform={`rotate(45 ${89 + i * 26} 44)`}
            />
          ))}
        </svg>
      )}
      {motif === 'ignitia' && (
        <svg viewBox="0 0 220 90" className="note-svg">
          <circle cx="88" cy="45" r="22" fill="none" stroke="rgba(120,61,72,0.68)" strokeWidth="1.8" />
          <circle cx="110" cy="45" r="22" fill="none" stroke="#9a7954" strokeWidth="1.8" />
          <circle cx="132" cy="45" r="22" fill="none" stroke="rgba(120,61,72,0.68)" strokeWidth="1.8" />
        </svg>
      )}
      {motif === 'internship' && (
        <svg viewBox="0 0 220 90" className="note-svg">
          <text
            x="110"
            y="56"
            textAnchor="middle"
            fill="#783d48"
            fontSize="38"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontStyle="italic"
          >
            {'{ API · SQL }'}
          </text>
        </svg>
      )}
    </div>
  );
}

export function FieldNotes() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="notes" className="notes-section wrap reveal-section" aria-labelledby="notes-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FROM LINKEDIN DISPATCHES</p>
          <h2 id="notes-title">
            Field notes<span className="rose-dot">.</span>
          </h2>
        </div>
        <a
          className="btn-rose-ghost"
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <span>LinkedIn Profile</span>
          <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="notes-grid">
        {FIELD_NOTES.map((note) => {
          const isOpen = !!expandedIds[note.id];
          return (
            <article key={note.id} className={`note-card glass-card${isOpen ? ' is-open' : ''}`}>
              <NoteMotifArt motif={note.motif} />
              <div className="note-body">
                <div className="note-meta-row">
                  <span className="eyebrow">{note.eyebrow}</span>
                  <span className="note-tag">{note.tag}</span>
                </div>
                <h3>{note.title}</h3>
                <p className="note-summary">{note.summary}</p>

                <button
                  type="button"
                  className="note-expand-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggle(note.id)}
                >
                  <span>{isOpen ? 'Close dossier' : 'Read full note'}</span>
                  <ChevronDown size={15} className={isOpen ? 'rotated' : undefined} />
                </button>

                <div className={`note-drawer${isOpen ? ' is-open' : ''}`}>
                  <div className="note-drawer-inner">
                    <p>{note.detail}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
