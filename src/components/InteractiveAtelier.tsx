import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  FlaskConical,
  CheckCircle2,
  Cpu,
  ExternalLink,
  HelpCircle,
  Languages,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';

interface InteractiveAtelierProps {
  onOpenProject: (project: Project) => void;
}

type LabTab = 'testforge' | 'lingua' | 'grounded' | 'codebench';

const LINGUA_SAMPLES = [
  {
    id: 'demo',
    label: 'Live Session',
    en: 'Can we start the live demo now?',
    hi: 'क्या हम अभी लाइव डेमो शुरू कर सकते हैं?',
    latency: '142 ms · Whisper ONNX',
    confidence: '98.4%',
  },
  {
    id: 'eval',
    label: 'AI Eval',
    en: 'Check every edge case before merging.',
    hi: 'मर्ज करने से पहले हर एज केस की जाँच करें।',
    latency: '118 ms · WebAssembly',
    confidence: '97.9%',
  },
  {
    id: 'sql',
    label: 'Data Engine',
    en: 'Query latency improved by thirty percent.',
    hi: 'क्वेरी लेटेंसी में तीस प्रतिशत सुधार हुआ।',
    latency: '156 ms · On-Device',
    confidence: '96.8%',
  },
];

const GROUNDING_PRESETS = [
  {
    id: 'thinkoras',
    name: 'Internship Impact Check',
    reference:
      'At The Thinkoras, Vikash built Python and SQL modules and CRUD APIs for a healthcare system handling over 1,000 records. Query optimization and validation improved SQL performance by 30 percent.',
    candidate:
      'Vikash built Python and SQL modules with CRUD APIs handling 1,000 healthcare records. SQL query optimization improved performance by 30 percent. He also deployed Kubernetes clusters across five regions.',
  },
  {
    id: 'soulchat',
    name: 'Latency Benchmark Check',
    reference:
      'SoulChat uses sentiment and conversation history to guide replies across a Python backend, TensorFlow, Hugging Face, and React. Inference latency fell from 1.8 to 0.9 seconds after asynchronous API handling.',
    candidate:
      'SoulChat combines sentiment and conversation history with Hugging Face and React. Asynchronous API handling reduced inference latency from 1.8 to 0.9 seconds.',
  },
];

const CODEBENCH_CASES = [
  { id: 1, label: 'Standard sorted array', a: true, b: true },
  { id: 2, label: 'Empty payload []', a: true, b: false },
  { id: 3, label: 'Single element [42]', a: true, b: true },
  { id: 4, label: 'Duplicate keys [3,3]', a: true, b: false },
  { id: 5, label: 'Negative integers', a: true, b: true },
  { id: 6, label: 'Boundary MAX_SAFE_INT', a: true, b: true },
  { id: 7, label: 'Zero target sum', a: true, b: true },
  { id: 8, label: 'Malformed task_id check', a: true, b: false },
  { id: 9, label: 'Unsorted reverse list', a: true, b: true },
  { id: 10, label: 'Large N=10,000 stress', a: true, b: false },
  { id: 11, label: 'No valid pair -> null', a: true, b: true },
  { id: 12, label: 'Type coercion guard', a: true, b: true },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function evaluateGrounding(reference: string, candidate: string) {
  const refSentences = reference
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const candSentences = candidate
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return candSentences.map((sentence) => {
    const words = tokenize(sentence);
    let bestScore = 0;
    let bestRef = refSentences[0] ?? '';

    for (const ref of refSentences) {
      const refSet = new Set(tokenize(ref));
      if (!words.length) continue;
      let matches = 0;
      for (const w of words) {
        if (refSet.has(w)) matches++;
      }
      const score = matches / words.length;
      if (score > bestScore) {
        bestScore = score;
        bestRef = ref;
      }
    }

    const status: 'supported' | 'uncertain' | 'unsupported' =
      bestScore >= 0.55 ? 'supported' : bestScore >= 0.28 ? 'uncertain' : 'unsupported';

    return {
      sentence,
      score: Math.round(bestScore * 100),
      status,
      nearestRef: bestRef,
    };
  });
}

const loginSample = `<form>
  <input type="email" name="email">
  <button></button>
  <a href="#help">Forgot password?</a>
</form>`;

const fixedLogin = `<form>
  <input type="email" aria-label="Email">
  <button>Sign in</button>
  <a href="#help">Forgot password?</a>
  <p id="help">Contact support</p>
</form>`;

function TestForgeLab() {
  const [source, setSource] = useState(loginSample);
  const checks = useMemo(() => {
    const template = document.createElement('template');
    template.innerHTML = source;
    const root = template.content;
    const email = root.querySelector<HTMLInputElement>('input[type="email"]');
    const button = root.querySelector('button');
    return [
      { label: 'Email has a label', ok: Boolean(email?.getAttribute('aria-label')?.trim() ||
        Array.from(email?.labels ?? []).some((label) => label.textContent?.trim())) },
      { label: 'Button has a name', ok: Boolean(button?.textContent?.trim() ||
        button?.getAttribute('aria-label')?.trim()) },
      { label: 'Help link has a target', ok: Boolean(root.querySelector('a[href="#help"]') &&
        root.getElementById('help')) },
    ];
  }, [source]);

  return (
    <div className="console-panel forge-panel">
      <div className="console-topbar">
        <label htmlFor="atelier-markup" className="console-status">LOGIN.HTML</label>
        <span className="console-metric" role="status">
          {checks.filter((check) => check.ok).length} / {checks.length} passed
        </span>
      </div>
      <textarea
        id="atelier-markup"
        value={source}
        onChange={(event) => setSource(event.target.value)}
        rows={7}
        spellCheck={false}
        maxLength={6000}
        aria-describedby="forge-hint"
      />
      <p id="forge-hint">Edit the form to test it instantly, or load the corrected example.</p>
      <ul>
        {checks.map(({ label, ok }) => (
          <li key={label}>
            {ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
            {label}
            <strong className={ok ? 'passed' : ''}>{ok ? 'Pass' : 'Fail'}</strong>
          </li>
        ))}
      </ul>
      <div className="sample-switcher">
        <button type="button" className="mini-chip is-action" onClick={() => setSource(fixedLogin)}>
          <CheckCircle2 size={14} /> Load fixed sample
        </button>
        <button type="button" className="mini-chip" onClick={() => setSource(loginSample)}>
          <RotateCcw size={13} /> Reset
        </button>
      </div>
    </div>
  );
}

export function InteractiveAtelier({ onOpenProject }: InteractiveAtelierProps) {
  const [tab, setTab] = useState<LabTab>(() =>
    new URLSearchParams(window.location.search).get('lab') === 'testforge' ? 'testforge' : 'lingua'
  );

  // Lingua State
  const [linguaIdx, setLinguaIdx] = useState(0);
  const [streaming, setStreaming] = useState(false);
  const [wordStep, setWordStep] = useState(99);

  // Grounded State
  const [groundPreset, setGroundPreset] = useState(0);
  const [refText, setRefText] = useState(GROUNDING_PRESETS[0].reference);
  const [candText, setCandText] = useState(GROUNDING_PRESETS[0].candidate);

  // CodeBench State
  const [benchStep, setBenchStep] = useState(12);
  const [benchRunning, setBenchRunning] = useState(false);

  const currentLingua = LINGUA_SAMPLES[linguaIdx];
  const enWords = currentLingua.en.split(' ');
  const hiWords = currentLingua.hi.split(' ');

  useEffect(() => {
    if (!streaming) return;
    if (wordStep >= Math.max(enWords.length, hiWords.length)) {
      const doneTimer = setTimeout(() => setStreaming(false), 600);
      return () => clearTimeout(doneTimer);
    }
    const timer = setTimeout(() => setWordStep((w) => w + 1), 170);
    return () => clearTimeout(timer);
  }, [streaming, wordStep, enWords.length, hiWords.length]);

  const startLinguaStream = (idx = linguaIdx) => {
    setLinguaIdx(idx);
    setWordStep(1);
    setStreaming(true);
  };

  useEffect(() => {
    if (!benchRunning) return;
    if (benchStep >= CODEBENCH_CASES.length) {
      setBenchRunning(false);
      return;
    }
    const timer = setTimeout(() => setBenchStep((s) => s + 1), 140);
    return () => clearTimeout(timer);
  }, [benchRunning, benchStep]);

  const runCodeBench = () => {
    setBenchStep(0);
    setBenchRunning(true);
  };

  const groundingResults = useMemo(
    () => evaluateGrounding(refText, candText),
    [refText, candText]
  );

  const activeProject = useMemo(() => {
    const idMap: Record<LabTab, string> = {
      testforge: 'testforge-ai',
      lingua: 'lingua',
      grounded: 'grounded-or-not',
      codebench: 'codebench-ai',
    };
    return PROJECTS.find((p) => p.id === idMap[tab]) ?? PROJECTS[0];
  }, [tab]);

  return (
    <section id="atelier" className="atelier-section wrap reveal-section" aria-labelledby="atelier-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">INTERACTIVE ATELIER · LIVE PLAYGROUNDS</p>
          <h2 id="atelier-title">
            Systems in motion<span className="rose-dot">.</span>
          </h2>
        </div>
        <div className="atelier-tabs" role="tablist" aria-label="Interactive project playgrounds">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'lingua'}
            className={`atelier-tab${tab === 'lingua' ? ' is-active' : ''}`}
            onClick={() => setTab('lingua')}
          >
            <Languages size={15} />
            <span>Lingua</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'grounded'}
            className={`atelier-tab${tab === 'grounded' ? ' is-active' : ''}`}
            onClick={() => setTab('grounded')}
          >
            <ShieldCheck size={15} />
            <span>Grounded or not?</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'codebench'}
            className={`atelier-tab${tab === 'codebench' ? ' is-active' : ''}`}
            onClick={() => setTab('codebench')}
          >
            <Terminal size={15} />
            <span>CodeBench AI</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'testforge'}
            className={`atelier-tab${tab === 'testforge' ? ' is-active' : ''}`}
            onClick={() => setTab('testforge')}
          >
            <FlaskConical size={15} />
            <span>TestForge AI</span>
          </button>
        </div>
      </div>

      <article className="atelier-stage glass-card">
        <div className="atelier-narrative">
          <p className="eyebrow">
            {activeProject.category.toUpperCase()}
          </p>
          <h3 className="atelier-project-title">{activeProject.title}</h3>
          <p className="atelier-purpose">{activeProject.purpose}</p>

          <ul className="rose-tag-list">
            {activeProject.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          {activeProject.observation && tab !== 'testforge' && (
            <p className="atelier-note">
              <strong>Eval note:</strong> {activeProject.observation}
            </p>
          )}
          {activeProject.review && (
            <p className="atelier-note">
              <strong>Archive note:</strong> {activeProject.review}
            </p>
          )}

          <div className="atelier-actions">
            {activeProject.demo && (
              <a className="btn-rose-primary" href={activeProject.demo} target="_blank" rel="noreferrer">
                <span>Open full lab</span>
                <ExternalLink size={15} />
              </a>
            )}
            <button
              type="button"
              className="btn-rose-primary"
              onClick={() => onOpenProject(activeProject)}
            >
              <span>Inspect case study</span>
              <ArrowUpRight size={16} />
            </button>
            {activeProject.repo && (
              <a
                className="btn-rose-ghost"
                href={activeProject.repo}
                target="_blank"
                rel="noreferrer"
              >
                <span>Source repository</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        <div className="atelier-console">
          {tab === 'testforge' && <TestForgeLab />}
          {tab === 'lingua' && (
            <div className="console-panel" aria-label="Lingua live caption simulator">
              <div className="console-topbar">
                <div className="console-status">
                  <span className={`pulse-dot${streaming ? ' is-live' : ''}`} />
                  <span>{currentLingua.latency}</span>
                </div>
                <span className="console-metric">CONF {currentLingua.confidence}</span>
              </div>

              <div className="sample-switcher">
                {LINGUA_SAMPLES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`mini-chip${linguaIdx === i ? ' is-active' : ''}`}
                    onClick={() => startLinguaStream(i)}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="mini-chip is-action"
                  onClick={() => startLinguaStream(linguaIdx)}
                >
                  <Play size={12} />
                  <span>Stream</span>
                </button>
              </div>

              <div className={`harmonic-wave${streaming ? ' is-streaming' : ''}`} aria-hidden="true">
                {Array.from({ length: 28 }).map((_, idx) => (
                  <i
                    key={idx}
                    style={{
                      animationDelay: `${(idx % 9) * 0.09}s`,
                      height: `${24 + ((idx * 37) % 68)}%`,
                    }}
                  />
                ))}
              </div>

              <div className="caption-card">
                <div className="caption-label">
                  <span>ENGLISH SOURCE</span>
                  <span>STREAMING DRAFT</span>
                </div>
                <p className="caption-text">
                  {enWords.slice(0, wordStep).join(' ')}
                  {streaming && wordStep < enWords.length && <span className="typing-caret" />}
                </p>
              </div>

              <div className="caption-card is-translated">
                <div className="caption-label">
                  <span>हिन्दी TRANSLATION</span>
                  <span>LIVE ALIGNED</span>
                </div>
                <p className="caption-text" lang="hi">
                  {hiWords.slice(0, Math.min(hiWords.length, wordStep + 1)).join(' ')}
                </p>
              </div>
            </div>
          )}

          {tab === 'grounded' && (
            <div className="console-panel" aria-label="Grounded or not interactive evaluator">
              <div className="console-topbar">
                <div className="console-status">
                  <Cpu size={13} />
                  <span>LIVE LEXICAL OVERLAP EVALUATOR</span>
                </div>
                <div className="sample-switcher compact">
                  {GROUNDING_PRESETS.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`mini-chip${groundPreset === i ? ' is-active' : ''}`}
                      onClick={() => {
                        setGroundPreset(i);
                        setRefText(p.reference);
                        setCandText(p.candidate);
                      }}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grounding-inputs">
                <label className="ground-field">
                  <span>Reference truth</span>
                  <textarea
                    rows={2}
                    value={refText}
                    onChange={(e) => setRefText(e.target.value)}
                  />
                </label>
                <label className="ground-field">
                  <span>Candidate answer (edit to test live)</span>
                  <textarea
                    rows={2}
                    value={candText}
                    onChange={(e) => setCandText(e.target.value)}
                  />
                </label>
              </div>

              <div className="grounding-results">
                {groundingResults.map((res, idx) => (
                  <div key={idx} className={`ground-claim status-${res.status}`}>
                    <div className="ground-claim-head">
                      <span className="ground-badge">
                        {res.status === 'supported' && <CheckCircle2 size={13} />}
                        {res.status === 'uncertain' && <HelpCircle size={13} />}
                        {res.status === 'unsupported' && <XCircle size={13} />}
                        <span>{res.status.toUpperCase()}</span>
                      </span>
                      <span className="ground-score">{res.score}% token match</span>
                    </div>
                    <p>{res.sentence}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'codebench' && (
            <div className="console-panel" aria-label="CodeBench AI dual-answer scorer">
              <div className="console-topbar">
                <div className="console-status">
                  <Terminal size={13} />
                  <span>FASTAPI SUITE · 12 EDGE CASES</span>
                </div>
                <button
                  type="button"
                  className="mini-chip is-action"
                  onClick={runCodeBench}
                >
                  <RotateCcw size={12} />
                  <span>{benchRunning ? 'Scoring...' : 'Re-run 12 tests'}</span>
                </button>
              </div>

              <div className="bench-summary-row">
                <div className="bench-candidate is-winner">
                  <span className="bench-label">Candidate A · Reference O(n)</span>
                  <strong>
                    {CODEBENCH_CASES.slice(0, benchStep).filter((c) => c.a).length} / 12
                    <span> PASS</span>
                  </strong>
                </div>
                <div className="bench-candidate">
                  <span className="bench-label">Candidate B · Naive draft</span>
                  <strong>
                    {CODEBENCH_CASES.slice(0, benchStep).filter((c) => c.b).length} / 12
                    <span> PASS</span>
                  </strong>
                </div>
              </div>

              <div className="bench-grid">
                {CODEBENCH_CASES.map((tc, i) => {
                  const evaluated = i < benchStep;
                  return (
                    <div
                      key={tc.id}
                      className={`bench-cell${evaluated ? ' is-done' : ''}`}
                    >
                      <span className="bench-case-name">
                        #{tc.id} {tc.label}
                      </span>
                      <span className="bench-dots">
                        <i className={evaluated ? (tc.a ? 'pass' : 'fail') : 'wait'} title="A" />
                        <i className={evaluated ? (tc.b ? 'pass' : 'fail') : 'wait'} title="B" />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
