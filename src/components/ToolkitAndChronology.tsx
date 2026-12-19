import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

interface ToolkitAndChronologyProps {
  activeSkillFilter: string | null;
  onSelectSkillFilter: (skill: string) => void;
}

function countProjectsForSkill(skill: string): number {
  return PROJECTS.filter((p) =>
    p.tech.some(
      (t) =>
        t.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(t.toLowerCase())
    )
  ).length;
}

export function ToolkitAndChronology({
  activeSkillFilter,
  onSelectSkillFilter,
}: ToolkitAndChronologyProps) {
  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <section id="skills" className="skills-section wrap reveal-section" aria-labelledby="skills-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TECHNICAL CONSTELLATION</p>
            <h2 id="skills-title">
              My toolkit<span className="rose-dot">.</span>
            </h2>
          </div>
          <p className="section-sub-hint">
            Select any technology to filter matching projects in the gallery above.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((cat) => (
            <article
              key={cat.index}
              className="skill-card glass-card spotlight-card"
              onPointerMove={handleCardPointerMove}
            >
              <div className="skill-index">{cat.index}</div>
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>
              <div className="skill-pill-matrix">
                {cat.items.map((item) => {
                  const matchCount = countProjectsForSkill(item);
                  const active = activeSkillFilter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`skill-chip${active ? ' is-active' : ''}${
                        matchCount > 0 ? ' is-interactive' : ''
                      }`}
                      onClick={() => {
                        if (matchCount > 0) {
                          onSelectSkillFilter(item);
                          document
                            .getElementById('work')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      title={
                        matchCount > 0
                          ? `Show ${matchCount} project(s) built with ${item}`
                          : item
                      }
                    >
                      <span>{item}</span>
                      {matchCount > 0 && (
                        <span className="skill-count">{matchCount}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section wrap reveal-section" aria-labelledby="about-title">
        <div className="about-layout">
          <div className="about-sticky-intro">
            <p className="eyebrow">EXPERIENCE &amp; EDUCATION</p>
            <h2 id="about-title">
              About me<span className="rose-dot">.</span>
            </h2>
            <p className="about-lede">
              I studied Computer Science Engineering with a specialization in
              Artificial Intelligence and Machine Learning at PSIT Kanpur. My
              work bridges full-stack product craft with systematic evaluation of
              how AI models perform on real coding tasks.
            </p>
            <div className="about-seal glass-card">
              <Sparkles size={16} />
              <div>
                <strong>{PROFILE.location}</strong>
                <span>PSIT Kanpur · B.Tech CSE (AI &amp; ML)</span>
              </div>
            </div>
          </div>

          <div className="chronology-timeline">
            {EXPERIENCE.map((item) => (
              <article
                key={item.title}
                className="chronology-card glass-card spotlight-card"
                onPointerMove={handleCardPointerMove}
              >
                <span className="timeline-node" aria-hidden="true" />
                {item.eyebrow && <p className="eyebrow">{item.eyebrow}</p>}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.highlight && (
                  <div className="exp-highlight">
                    <CheckCircle2 size={14} />
                    <span>{item.highlight}</span>
                  </div>
                )}
                {item.tags && (
                  <ul className="rose-tag-list">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="credentials" className="credentials-section wrap reveal-section" aria-labelledby="credentials-title">
        <div className="credentials-layout glass-card">
          <div>
            <p className="eyebrow">CONTINUING LEARNING</p>
            <h2 id="credentials-title">
              Credentials<span className="rose-dot">.</span>
            </h2>
          </div>

          <ul className="credential-rows">
            {CREDENTIALS.map((cred) => (
              <li key={cred.title}>
                <div className="cred-left">
                  <Award size={17} className="cred-icon" />
                  <div>
                    <strong>{cred.title}</strong>
                    <span className="cred-cat">{cred.category}</span>
                  </div>
                </div>
                <span className="cred-issuer">{cred.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
