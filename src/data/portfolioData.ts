import type {
  CredentialItem,
  ExperienceItem,
  FieldNote,
  Project,
  SkillCategory,
} from '../types/portfolio';

export const GITHUB_BASE = 'https://github.com/Vikash-Anan-d/';

export const PROFILE = {
  initials: 'VA',
  name: 'Vikash Anand',
  firstName: 'Vikash',
  lastName: 'Anand',
  role: 'Software Development & AI Evaluation',
  location: 'Kanpur, India',
  coordinates: '26.4499° N · 80.3319° E',
  lede: 'I craft full-stack applications and evaluate AI systems with deterministic reference solutions, edge-case suites, and rigorous testing.',
  email: 'vikashanandmail@gmail.com',
  github: 'https://github.com/Vikash-Anan-d',
  linkedin: 'https://www.linkedin.com/in/vikash-anan-d/',
  metrics: [
    { value: '9+', label: 'Shipped Projects' },
    { value: '30%', label: 'SQL Query Speedup' },
    { value: '2×', label: 'Inference Latency Cut' },
    { value: '8.12', label: 'B.Tech AI/ML CGPA' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'testforge-ai',
    title: 'TestForge AI',
    group: 'ai',
    category: 'Software Testing & ML',
    motif: 'testforge',
    accent: '#874250',
    secondaryAccent: '#e3b78d',
    summary: 'Find HTML issues, fix the markup and compare test runs.',
    purpose:
      'I built TestForge AI to show exactly why a check failed. The public lab inspects HTML in your browser. The Windows app runs Playwright tests and can use a local Qwen model to draft test steps.',
    tech: ['Python', 'TypeScript', 'FastAPI', 'Playwright', 'XGBoost', 'SQLite'],
    features: [
      'Check your own HTML for missing labels, duplicate IDs and broken page anchors',
      'Jump to a failing element, edit the source and compare pass rates',
      'Record browser actions and compare screenshots across test runs on Windows',
    ],
    observation:
      'Try the login example. Five of eight checks pass initially. Load the fixed sample to see all eight pass.',
    demo: 'https://vikash-anan-d.github.io/TestForge-AI/',
    repo: GITHUB_BASE + 'TestForge-AI',
  },
  {
    id: 'lingua',
    title: 'Lingua',
    group: 'ai',
    category: 'Speech & Translation',
    motif: 'lingua',
    accent: '#874a55',
    secondaryAccent: '#b18a68',
    summary: 'Live captions and translation for English and Hindi.',
    purpose:
      'Lingua turns speech into captions and translations in the browser. It supports live interpreting, typed text, individual turns, and continuous audio.',
    tech: ['JavaScript', 'Web Speech API', 'Whisper ONNX', 'WebAssembly', 'Node.js'],
    features: [
      'Streaming drafts and editable captions for English and Hindi',
      'Manual or continuous listening, with a built-in audio sample',
      'Optional browser speech recognition and on-device speech model options',
    ],
    observation:
      'An early v6 test on two recordings found that turn boundaries, dates, and prices were sometimes wrong. The test documents that version only.',
    repo: GITHUB_BASE + 'lingua',
    demo: 'https://vikash-anan-d.github.io/lingua/',
  },
  {
    id: 'grounded-or-not',
    title: 'Grounded or not?',
    group: 'ai',
    category: 'AI Evaluation Tooling',
    motif: 'grounded',
    accent: '#7a4850',
    secondaryAccent: '#ad8d65',
    summary: 'Compare an answer with a reference, sentence by sentence.',
    purpose:
      'A focused evaluation tool for checking which sentences in a generated answer have vocabulary overlap with a supplied reference.',
    tech: ['Python', 'JavaScript', 'unittest'],
    features: [
      'Classifies claims as supported, uncertain, or unsupported',
      'Shows the nearest supporting candidate from the reference',
      'Provides JSON output from the CLI and an interactive browser interface',
    ],
    observation:
      'The word-overlap heuristic can miss paraphrases and misread negations.',
    repo: GITHUB_BASE + 'grounded-or-not',
    demo: 'https://vikash-anan-d.github.io/grounded-or-not/',
  },
  {
    id: 'visual-product-matcher',
    title: 'Visual Product Matcher',
    group: 'ai',
    category: 'Computer Vision',
    motif: 'vision',
    accent: '#855569',
    secondaryAccent: '#b48770',
    summary: 'Find visually similar products from an uploaded image.',
    purpose:
      'A full-stack technical assessment project that searches a precomputed product database for visually similar items using feature embeddings.',
    tech: ['Python', 'Flask', 'PyTorch', 'scikit-learn'],
    features: [
      'Accepts an uploaded image or an image URL',
      'Looks up similar products using precomputed feature vectors',
      'Displays ranked matches in a responsive web interface',
    ],
    repo: GITHUB_BASE + 'Visual-Product-Matcher',
  },
  {
    id: 'soulchat',
    title: 'SoulChat',
    group: 'ai',
    category: 'Conversational AI',
    motif: 'soulchat',
    accent: '#83505b',
    secondaryAccent: '#b38a6e',
    summary: 'A chatbot guided by sentiment and conversation context.',
    purpose:
      'A multi-service chatbot prototype that uses sentiment analysis and conversation history to guide empathetic replies.',
    tech: ['Python', 'TensorFlow', 'Hugging Face', 'React', 'Docker Compose'],
    features: [
      'Sentiment and conversation context inform responses',
      'Clean separation across the AI service, backend API, and React frontend',
      'Docker Compose orchestration for running services together',
    ],
    observation:
      'In project testing, inference latency fell from 1.8 to 0.9 seconds after optimization and asynchronous API handling.',
    repo: GITHUB_BASE + 'soulchat_ai',
  },
  {
    id: 'codebench-ai',
    title: 'CodeBench AI',
    group: 'ai',
    category: 'Backend & Evaluation',
    motif: 'codebench',
    accent: '#794750',
    secondaryAccent: '#b68b68',
    summary: 'A scoring backend for comparing coding answers.',
    purpose:
      'A FastAPI evaluation engine that validates submissions and scores two proposed coding answers across a deterministic set of test cases.',
    tech: ['Python', 'FastAPI', 'unittest'],
    features: [
      'Checks candidate answers against 12 structured test cases',
      'Validates input payloads and task identifiers strictly',
      'Includes automated unit checks for scoring and malformed inputs',
    ],
    review: 'A source archive is available in project history. Confirm the repository URL.',
  },
  {
    id: 'soulchat-next',
    title: 'SoulChat Next',
    group: 'web',
    category: 'Full-Stack MVP',
    motif: 'journal',
    accent: '#925965',
    secondaryAccent: '#a98562',
    summary: 'A consent-first mood journal and community discovery MVP.',
    purpose:
      'A privacy-conscious SoulChat prototype built around daily emotional check-ins and interest-based community discovery.',
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'JavaScript'],
    features: [
      'Daily mood and energy check-ins with private encrypted-ready notes',
      'Rule-based reflection unlocked after five distinct daily check-ins',
      'Opt-in community suggestions with user controls for data export and deletion',
    ],
    observation:
      'The project documentation outlines an MVP with deterministic reflections and a production deployment scaffold.',
    review: 'Confirm the repository URL for the Next version.',
  },
  {
    id: 'prompthub',
    title: 'PromptHub',
    group: 'web',
    category: 'Web Application',
    motif: 'prompthub',
    accent: '#825161',
    secondaryAccent: '#b88d68',
    summary: 'A searchable library for organizing AI prompts.',
    purpose:
      'A fast browser interface for authoring, tagging, and discovering reusable AI prompts across workflows.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    features: [
      'Create and refine structured prompts from a dedicated editor',
      'Instant search across titles, tags, and prompt bodies',
      'Browse curated categories and bookmark favorite prompts',
    ],
    repo: GITHUB_BASE + 'PromptHub-AI-Prompt-Management',
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    group: 'web',
    category: 'Frontend Scaffold',
    motif: 'shortener',
    accent: '#795052',
    secondaryAccent: '#b18971',
    summary: 'A TypeScript React interface for short links and redirects.',
    purpose:
      'A strongly typed frontend scaffold for shortening URLs and resolving short codes through a documented backend API contract.',
    tech: ['React', 'TypeScript', 'Vite', 'Zod'],
    features: [
      'Strict URL schema and input validation powered by Zod',
      'Typed API contract for link generation and redirect resolution',
      'Dedicated short-code resolver route and graceful 404 view',
    ],
    repo: GITHUB_BASE + 'Url-Shortener-Service',
  },
  {
    id: 'skillswap',
    title: 'SkillSwap',
    group: 'web',
    category: 'Peer Learning',
    motif: 'skillswap',
    accent: '#905865',
    secondaryAccent: '#b18a64',
    summary: 'A web platform for exchanging skills and learning with peers.',
    purpose:
      'SkillSwap connects learners who want to teach what they know while picking up complementary skills in return.',
    tech: ['React', 'Node.js', 'SQL', 'Tailwind CSS'],
    features: [
      'Responsive interface tailored for peer-to-peer discovery',
      'Authentication and REST APIs for user profiles and learning sessions',
      'Relational SQL data model engineered for 100+ user records',
    ],
    repo: GITHUB_BASE + 'Coder-sphere-link',
    review: 'Confirm which demo features and backend services belong to the final version.',
  },
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'nursync',
    eyebrow: 'TECH EXPO 2025 · HEALTHCARE',
    title: 'Nursync at the TechExpo finale',
    summary:
      'Shaped the home-healthcare concept, customized the web experience, and presented at PSIT Kanpur.',
    detail:
      'The team’s concept covered coordinated home visits and care scheduling for both people and pets. Reaching the finale followed two competitive screening rounds, with my contribution spanning the product concept and full web interface.',
    tag: 'Finalist Showcase',
    motif: 'nursync',
  },
  {
    id: 'cread-easy',
    eyebrow: 'TEAM PROTOTYPE · FINTECH',
    title: 'Prototyping Cread Easy',
    summary:
      'Led technical prototyping for a team concept aimed at making credit more accessible.',
    detail:
      'We engineered a competition prototype centered on instant-loan eligibility and supply-chain financing flows. Rapid iteration turned an ambitious fintech concept into a live clickable demonstration.',
    tag: 'Rapid Prototyping',
    motif: 'fintech',
  },
  {
    id: 'elevate-26',
    eyebrow: 'ELEVATE ’26 · STARTUP PITCH',
    title: 'Taking an idea into the room',
    summary:
      'Collaborated with Tanishka Gupta to present and pitch an early-stage idea alongside startup teams.',
    detail:
      'Pitching in front of founders and evaluators offered direct insight into how teams articulate value propositions, validate core assumptions, and respond under live Q&A scrutiny.',
    tag: 'Startup Pitch',
    motif: 'elevate',
  },
  {
    id: 'ignitia-2025',
    eyebrow: 'IGNITIA 2025 · LEADERSHIP',
    title: 'Coordinating the AIML team',
    summary:
      'As department head for the CS AIML branch, led a 15-member team running events for 500+ participants.',
    detail:
      'The role demanded tight cross-team coordination, stage scheduling, and real-time operational problem solving under intense festival time pressure across 500+ attendees.',
    tag: '500+ Participants',
    motif: 'ignitia',
  },
  {
    id: 'thinkoras-note',
    eyebrow: 'THE THINKORAS · INTERNSHIP',
    title: 'Full-stack work in practice',
    summary:
      'Completed an AI/ML and full-stack development internship and earned a letter of recommendation.',
    detail:
      'Contributed directly across frontend and backend features, REST API integration, relational database optimization, automated testing, debugging, and engineering documentation.',
    tag: 'Letter of Recommendation',
    motif: 'internship',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    index: '01',
    title: 'AI & Evaluation',
    description:
      'Compare model outputs systematically, craft deterministic reference suites, and stress-test systems on subtle edge cases.',
    items: ['Hugging Face', 'PyTorch', 'scikit-learn', 'ONNX', 'unittest'],
  },
  {
    index: '02',
    title: 'Backend & Data',
    description:
      'Architect clean REST APIs, model relational schemas, and optimize query latency and scoring pipelines.',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'SQL'],
  },
  {
    index: '03',
    title: 'Frontend & Tooling',
    description:
      'Build tactile, responsive web interfaces, harness browser WebAssembly/Speech APIs, and ship cleanly on Linux & Git.',
    items: ['JavaScript', 'TypeScript', 'React', 'Vite', 'Git', 'Ubuntu'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    eyebrow: 'MODEL BENCHMARKING',
    title: 'AI Code Evaluation',
    description:
      'Evaluated ChatGPT and Gemini on structured coding tasks, authored gold-standard reference solutions and edge-case test harnesses, and documented regression behavior against specifications.',
    tags: ['Code review', 'Regression testing', 'Ubuntu'],
  },
  {
    eyebrow: 'THE THINKORAS · SEP–NOV 2025',
    title: 'AI/ML & Full Stack Developer Intern',
    description:
      'Built Python and SQL modules plus CRUD APIs for a healthcare platform managing 1,000+ records inside a four-person engineering team.',
    highlight: '30% faster SQL query performance via indexing, query tuning & validation',
    tags: ['Python', 'SQL', 'REST APIs', 'Git'],
  },
  {
    eyebrow: 'ENEGO · 2026',
    title: 'Workflow Automation',
    description:
      'Streamlined recurring document synthesis, executive presentations, and administrative operations using ChatGPT and Canva workflows.',
    tags: ['Automation', 'ChatGPT', 'Canva'],
  },
  {
    eyebrow: 'PSIT KANPUR · 2022–2026',
    title: 'B.Tech in CSE (AI & Machine Learning)',
    description:
      'Bachelor of Technology in Computer Science Engineering specializing in Artificial Intelligence and Machine Learning at Pranveer Singh Institute of Technology, Kanpur.',
    highlight: 'CGPA 8.12 / 10',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Systems'],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  { title: 'SQL (Intermediate)', issuer: 'HackerRank', category: 'Databases' },
  {
    title: 'Programming Fundamentals Using Python',
    issuer: 'Infosys',
    category: 'Core CS',
  },
  {
    title: 'Python for Data Science',
    issuer: 'Udemy',
    category: 'Data & ML',
  },
];
