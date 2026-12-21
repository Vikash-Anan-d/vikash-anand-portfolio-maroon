import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Columns3,
  ExternalLink,
  Filter,
  LayoutGrid,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectGroup, ProjectMotif } from '../types/portfolio';

interface ProjectGalleryProps {
  selectedProject: Project | null;
  onSelectProject: (project: Project | null) => void;
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
}

function GenerativeRoseCover({
  motif,
  accent,
  secondary,
}: {
  motif: ProjectMotif;
  accent: string;
  secondary: string;
}) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="project-cover-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${motif}`} cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
          <stop offset="55%" stopColor={secondary} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#120409" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`stroke-${motif}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#glow-${motif})`} />

      {/* Botanical filigree grid */}
      <circle
        cx="160"
        cy="90"
        r="68"
        fill="none"
        stroke={accent}
        strokeOpacity="0.22"
        strokeWidth="0.8"
        strokeDasharray="3 5"
      />
      <circle
        cx="160"
        cy="90"
        r="46"
        fill="none"
        stroke={secondary}
        strokeOpacity="0.32"
        strokeWidth="0.9"
      />

      {motif === 'testforge' && (
        <g stroke={`url(#stroke-${motif})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M58 90h40m124 0h40M85 62h22m106 56h22" strokeDasharray="3 5" />
          <path d="m100 100 60 32 60-32v14l-60 32-60-32z" strokeWidth="1.6" />
          <path d="m100 78 60 32 60-32v14l-60 32-60-32z" strokeWidth="1.6" />
          <path d="m100 69 60-33 60 33-60 32z" fill={accent} fillOpacity=".28" strokeWidth="2" />
          <path d="m140 68 14 9 27-18" stroke={secondary} strokeWidth="5" />
          <circle cx="54" cy="90" r="4" />
          <circle cx="266" cy="90" r="4" />
        </g>
      )}

      {motif === 'lingua' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          {Array.from({ length: 17 }).map((_, i) => {
            const x = 68 + i * 11.5;
            const h = 16 + Math.sin(i * 0.65) * 32 + (i % 3) * 8;
            return (
              <line
                key={i}
                x1={x}
                y1={90 - h / 2}
                x2={x}
                y2={90 + h / 2}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity={0.35 + (i % 4) * 0.16}
              />
            );
          })}
          <text
            x="160"
            y="99"
            textAnchor="middle"
            fill={accent}
            fontSize="28"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontStyle="italic"
            stroke="none"
          >
            अ ↔ A
          </text>
        </g>
      )}

      {motif === 'grounded' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          {[0, 1, 2].map((r) => (
            <rect
              key={r}
              x={84 + r * 14}
              y={46 + r * 10}
              width={152 - r * 28}
              height={88 - r * 20}
              rx="10"
              strokeWidth="1.1"
              strokeOpacity={0.35 + r * 0.25}
            />
          ))}
          <path
            d="M142 90 L155 103 L180 76"
            stroke={accent}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {motif === 'vision' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          <path d="M98 64 L98 48 L114 48 M206 48 L222 48 L222 64 M98 116 L98 132 L114 132 M206 132 L222 132 L222 116" strokeWidth="1.6" />
          <ellipse cx="160" cy="90" rx="46" ry="26" strokeWidth="1.3" />
          <circle cx="160" cy="90" r="14" stroke={accent} strokeWidth="1.6" />
          <circle cx="160" cy="90" r="4" fill={accent} stroke="none" />
        </g>
      )}

      {motif === 'soulchat' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d="M160,36 C182,66 182,94 160,90 C138,94 138,66 160,36 Z"
              fill={accent}
              fillOpacity="0.12"
              strokeWidth="0.9"
              transform={`rotate(${i * 45} 160 90)`}
            />
          ))}
          <circle cx="160" cy="90" r="16" fill="#14040a" stroke={accent} strokeWidth="1.4" />
          <circle cx="152" cy="90" r="2.1" fill={accent} stroke="none" />
          <circle cx="160" cy="90" r="2.1" fill={secondary} stroke="none" />
          <circle cx="168" cy="90" r="2.1" fill={accent} stroke="none" />
        </g>
      )}

      {motif === 'codebench' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          <path d="M126 68 L102 90 L126 112" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M194 68 L218 90 L194 112" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="170" y1="60" x2="150" y2="120" strokeWidth="1.8" strokeLinecap="round" />
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx={116 + i * 17.5} cy={140} r="2.4" fill={i < 5 ? accent : secondary} stroke="none" />
          ))}
        </g>
      )}

      {motif === 'journal' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          <path d="M160 56 C174 36, 206 46, 200 76 C195 102, 160 124, 160 124 C160 124, 125 102, 120 76 C114 46, 146 36, 160 56 Z" strokeWidth="1.5" fill={accent} fillOpacity="0.14" />
          <circle cx="160" cy="84" r="10" stroke={secondary} strokeWidth="1.2" />
        </g>
      )}

      {motif === 'prompthub' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3;
            const x = 160 + Math.cos(a) * 44;
            const y = 90 + Math.sin(a) * 44;
            return (
              <g key={i}>
                <line x1="160" y1="90" x2={x} y2={y} strokeWidth="1" strokeOpacity="0.55" />
                <circle cx={x} cy={y} r="6.5" fill="#18050d" stroke={accent} strokeWidth="1.3" />
              </g>
            );
          })}
          <circle cx="160" cy="90" r="11" fill={accent} fillOpacity="0.25" stroke={secondary} strokeWidth="1.5" />
        </g>
      )}

      {motif === 'shortener' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          <rect x="86" y="72" width="64" height="36" rx="18" strokeWidth="1.6" />
          <rect x="170" y="72" width="64" height="36" rx="18" strokeWidth="1.6" />
          <line x1="132" y1="90" x2="188" y2="90" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {motif === 'skillswap' && (
        <g stroke={`url(#stroke-${motif})`} fill="none">
          <circle cx="136" cy="90" r="32" strokeWidth="1.4" />
          <circle cx="184" cy="90" r="32" strokeWidth="1.4" />
          <path d="M150 76 L170 76 M165 71 L170 76 L165 81" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M170 104 L150 104 M155 99 L150 104 L155 109" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function ProjectGallery({
  selectedProject,
  onSelectProject,
  activeSkillFilter,
  onClearSkillFilter,
}: ProjectGalleryProps) {
  const [viewMode, setViewMode] = useState<'spatial' | 'grid'>(() =>
    typeof window !== 'undefined' &&
    window.innerWidth >= 760 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'spatial'
      : 'grid'
  );
  const [group, setGroup] = useState<'all' | ProjectGroup>('all');
  const [centerIndex, setCenterIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const groupOk = group === 'all' || p.group === group;
      const skillOk =
        !activeSkillFilter ||
        p.tech.some(
          (t) =>
            t.toLowerCase().includes(activeSkillFilter.toLowerCase()) ||
            activeSkillFilter.toLowerCase().includes(t.toLowerCase())
        );
      return groupOk && skillOk;
    });
  }, [group, activeSkillFilter]);

  useEffect(() => {
    setCenterIndex(0);
  }, [group, activeSkillFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  const stepCarousel = (delta: number) => {
    if (!filteredProjects.length) return;
    setCenterIndex(
      (prev) => (prev + delta + filteredProjects.length) % filteredProjects.length
    );
  };

  const countAll = PROJECTS.length;
  const countAi = PROJECTS.filter((p) => p.group === 'ai').length;
  const countWeb = PROJECTS.filter((p) => p.group === 'web').length;

  return (
    <section id="work" className="gallery-section wrap reveal-section" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CURATED ARCHIVE · 01 — {String(countAll).padStart(2, '0')}</p>
          <h2 id="work-title">
            Project gallery<span className="rose-dot">.</span>
          </h2>
        </div>

        <div className="view-toggle" role="group" aria-label="Gallery view mode">
          <button
            type="button"
            className={viewMode === 'spatial' ? 'is-active' : undefined}
            aria-pressed={viewMode === 'spatial'}
            onClick={() => setViewMode('spatial')}
          >
            <Columns3 size={15} />
            <span>3D Carousel</span>
          </button>
          <button
            type="button"
            className={viewMode === 'grid' ? 'is-active' : undefined}
            aria-pressed={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={15} />
            <span>Matrix Grid</span>
          </button>
        </div>
      </div>

      <div className="gallery-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter projects">
          <button
            type="button"
            className={`filter-pill${group === 'all' ? ' is-active' : ''}`}
            onClick={() => setGroup('all')}
          >
            All works <span>{countAll}</span>
          </button>
          <button
            type="button"
            className={`filter-pill${group === 'ai' ? ' is-active' : ''}`}
            onClick={() => setGroup('ai')}
          >
            AI &amp; Evaluation <span>{countAi}</span>
          </button>
          <button
            type="button"
            className={`filter-pill${group === 'web' ? ' is-active' : ''}`}
            onClick={() => setGroup('web')}
          >
            Full-Stack &amp; Web <span>{countWeb}</span>
          </button>
        </div>

        {activeSkillFilter && (
          <button
            type="button"
            className="active-skill-chip"
            onClick={onClearSkillFilter}
          >
            <Filter size={13} />
            <span>Filtered by: {activeSkillFilter}</span>
            <X size={13} />
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-gallery glass-card">
          <p>No projects match the combined filter ({activeSkillFilter}).</p>
          <button
            type="button"
            className="btn-rose-ghost"
            onClick={() => {
              setGroup('all');
              onClearSkillFilter();
            }}
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === 'spatial' ? (
        <div className="spatial-gallery-wrapper">
          <div
            className="spatial-stage"
            role="region"
            aria-label="3D interactive project carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stepCarousel(-1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stepCarousel(1);
              }
            }}
            onTouchStart={(e) => {
              if (e.touches.length === 1) {
                touchStartRef.current = {
                  x: e.touches[0].clientX,
                  y: e.touches[0].clientY,
                };
              }
            }}
            onTouchEnd={(e) => {
              if (!touchStartRef.current) return;
              const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
              const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
              touchStartRef.current = null;
              if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                stepCarousel(dx < 0 ? 1 : -1);
              }
            }}
          >
            <div className="spatial-pedestal-glow" aria-hidden="true" />
            {filteredProjects.map((project, idx) => {
              const total = filteredProjects.length;
              let offset = (idx - centerIndex + total) % total;
              if (offset > total / 2) offset -= total;
              const clampedSlot = Math.max(-2, Math.min(2, offset));
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              return (
                <button
                  key={project.id}
                  type="button"
                  className={`spatial-card${isCenter ? ' is-center' : ''}`}
                  style={
                    {
                      '--slot': clampedSlot,
                      opacity: isVisible
                        ? Math.abs(offset) === 2
                          ? 0.25
                          : 1
                        : 0,
                      pointerEvents: Math.abs(offset) <= 1 ? 'auto' : 'none',
                      zIndex: isCenter ? 5 : 4 - Math.abs(offset),
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    if (isCenter) onSelectProject(project);
                    else setCenterIndex(idx);
                  }}
                  aria-current={isCenter ? 'true' : undefined}
                >
                  <div className="project-cover">
                    <GenerativeRoseCover
                      motif={project.motif}
                      accent={project.accent}
                      secondary={project.secondaryAccent}
                    />
                    <span className="cover-tech-pill">{project.tech[0]}</span>
                  </div>
                  <div className="project-card-body">
                    <span className="card-eyebrow">{project.category}</span>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-summary">{project.summary}</p>
                    <span className="card-cta">
                      {isCenter ? 'Inspect case study' : 'Bring to focus'}
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="spatial-controls">
            <button
              type="button"
              className="circle-nav-btn"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="spatial-counter" role="status" aria-live="polite">
              {String(centerIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="circle-nav-btn"
              onClick={() => stepCarousel(1)}
              aria-label="Next project"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="bento-project-grid">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="bento-card glass-card"
              onClick={() => onSelectProject(project)}
            >
              <div className="project-cover">
                <GenerativeRoseCover
                  motif={project.motif}
                  accent={project.accent}
                  secondary={project.secondaryAccent}
                />
                <span className="cover-tech-pill">{project.tech[0]}</span>
              </div>
              <div className="project-card-body">
                <span className="card-eyebrow">{project.category}</span>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-summary">{project.summary}</p>
                <div className="mini-tech-row">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <span className="card-cta">
                  Inspect case study <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="rose-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="rose-modal-panel">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => onSelectProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="modal-cover-banner">
              <GenerativeRoseCover
                motif={selectedProject.motif}
                accent={selectedProject.accent}
                secondary={selectedProject.secondaryAccent}
              />
            </div>

            <div className="modal-content">
              <p className="eyebrow">{selectedProject.category}</p>
              <h2 id="modal-project-title">{selectedProject.title}</h2>
              <p className="modal-purpose">{selectedProject.purpose}</p>

              <h3>Stack &amp; Architecture</h3>
              <ul className="rose-tag-list">
                {selectedProject.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <h3>Key Capabilities</h3>
              <ul className="modal-feature-list">
                {selectedProject.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {selectedProject.observation && (
                <div className="modal-callout">
                  <strong>Evaluation Notes</strong>
                  <p>{selectedProject.observation}</p>
                </div>
              )}

              {selectedProject.review && (
                <div className="modal-callout is-review">
                  <strong>For Review</strong>
                  <p>{selectedProject.review}</p>
                </div>
              )}

              {selectedProject.repo && (
                <div className="modal-footer-actions">
                  {selectedProject.demo && (
                    <a
                      className="btn-rose-primary"
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Try the live lab</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    className={selectedProject.demo ? 'btn-rose-ghost' : 'btn-rose-primary'}
                    href={selectedProject.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>View GitHub Repository</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
