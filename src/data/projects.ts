export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  badge: string;
  highlights: {
    title: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  statusLabel: string;
  summary: string;
  techStack: string[];
  highlights: string[];
  architectureNotes: string[];
  endpointsOrModules: string[];
  githubUrl: string;
  githubLabel: string;
  liveDemoUrl?: string;
  hasPipelineDiagram?: boolean;
}

export interface OtherWorkItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  techStack: string[];
  liveDemoUrl: string;
  linkLabel: string;
}

export interface ArchitectureComparison {
  id: string;
  project: string;
  patternTitle: string;
  statusBadge: string;
  stackTags: string[];
  summary: string;
  keyGuarantees: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  location: string;
  current?: boolean;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  period?: string;
  tag: string;
}

export function isAiTag(tag: string): boolean {
  const lower = tag.toLowerCase();
  return (
    lower.includes('ollama') ||
    lower.includes('rag') ||
    lower.includes('retrieval-augmented') ||
    lower.includes('xgboost') ||
    lower.includes('scikit') ||
    lower.includes('numpy') ||
    lower.includes('pandas') ||
    lower.includes('tf-idf') ||
    lower.includes('nltk') ||
    lower.includes('spacy') ||
    lower.includes('qwen') ||
    lower.includes('deepseek') ||
    lower.includes('llm') ||
    lower.includes('face-api') ||
    lower.includes('nlp') ||
    lower === 'ai' ||
    lower === 'ml'
  );
}

export const PROFILE = {
  brandMark: 'AT.',
  name: 'Adithya Tanam',
  headlineRole: 'Computer Science Student | AI & ML',
  subheadline:
    '3rd-year B.Tech Computer Science (AI & ML) student building ML, RAG, and full-stack applications with Python, FastAPI, Spring Boot, and React.',
  intro:
    'Built an XGBoost risk model served via FastAPI and a fully local RAG platform with zero external API calls. Seeking ML, AI, and Python developer roles.',
  email: 'adithyatanam76@gmail.com',
  phone: '+91 8328553520',
  githubUrl: 'https://github.com/Adithya-76',
  linkedinUrl: 'https://www.linkedin.com/in/adithya-tanam-al76',
  resumePath: '/resume.pdf',
  statusBadges: [
    'Seeking ML, AI & Python Developer Roles',
    'Local-First / Air-Gapped AI',
  ],
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Machine Learning Intern',
    company: 'Future Interns',
    period: 'Mar 2026',
    badge: 'ML & NLP',
    highlights: [
      {
        title: 'Sales & Demand Forecasting',
        detail:
          'Prepared 500K+ UCI Online Retail transactions and built a scikit-learn Linear Regression model with time and seasonality features to forecast monthly revenue (RMSE: £307,857) and project six months ahead.',
      },
      {
        title: 'Resume Screening System',
        detail:
          'Built an NLP pipeline (NLTK, spaCy) using TF-IDF and cosine similarity to score and rank resumes against job roles (60% similarity, 40% skill match) and flag skill gaps.',
      },
    ],
  },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'sovereign-workbench',
    title: 'Sovereign Workbench',
    subtitle: 'Privacy-Preserving Agentic AI Platform',
    badge: 'Local AI & RAG',
    statusLabel: 'Zero External API Calls',
    summary:
      'Air-gapped local AI and offline RAG workbench routing vision to qwen3.5:4b and reasoning to deepseek-r1 via Ollama, verified by a socket-level sovereignty monitor.',
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Ollama',
      'SQLite',
      'RAG',
      'TF-IDF',
      'python-docx',
    ],
    highlights: [
      'Air-Gapped Local AI: Zero external API calls; routes vision to qwen3.5:4b and reasoning to deepseek-r1 via Ollama, verified by a socket-level sovereignty monitor.',
      'Offline RAG & Agentic Loop: TF-IDF chunking and retrieval with SQLite persistence driving a PLAN → ACT → VERIFY loop.',
      'Full-Stack & Approval Notes: FastAPI and React/TypeScript app with evidence views, execution tracing, and python-docx approval notes with human sign-off.',
    ],
    architectureNotes: [
      'Routes multimodal vision tasks to qwen3.5:4b and reasoning to deepseek-r1 locally via Ollama with socket-level sovereignty checks.',
      'TF-IDF chunking and SQLite persistence drive a traceable PLAN → ACT → VERIFY loop with human-signed .docx exports.',
    ],
    endpointsOrModules: [
      'POST /ingest/document',
      'POST /rag/query',
      'GET /sovereignty/sockets',
      'POST /export/approval-docx',
    ],
    githubUrl: PROFILE.githubUrl,
    githubLabel: 'GitHub',
    hasPipelineDiagram: true,
  },
  {
    id: 'delivai',
    title: 'DelivAI',
    subtitle: 'AI-Powered Last-Mile Delivery Failure Predictor',
    badge: 'Predictive ML & Local LLM',
    statusLabel: '4-Tier XGBoost + Fallback',
    summary:
      'ML pipeline trained on a 20,000-record synthetic dataset with a 4-tier XGBoost classifier served via FastAPI, paired with Ollama (qwen3:8b) explanations and rule-based fallback.',
    techStack: [
      'FastAPI',
      'XGBoost',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Ollama',
    ],
    highlights: [
      'ML Pipeline: Generated a 20,000-record synthetic dataset and trained an XGBoost classifier across 4 risk tiers, served via FastAPI.',
      'Local LLM Workflow: Ollama (qwen3:8b) with rule-based fallback to explain high-risk predictions and suggest 3 actions; REST endpoints to log outcomes and recalculate risk.',
      'Analytics Dashboard: React and TypeScript dashboard with KPI cards, animated risk gauge, searchable history, and CSV export.',
    ],
    architectureNotes: [
      'Decouples fast deterministic XGBoost scoring across 4 risk tiers from local qwen3:8b explanation generation.',
      'Rule-based fallback ensures high-risk predictions always receive 3 suggested actions even when Ollama is offline.',
    ],
    endpointsOrModules: [
      'POST /predict/risk',
      'POST /triage/confirm',
      'GET /history/search',
      'GET /history/export.csv',
    ],
    githubUrl: 'https://github.com/Adithya-76/last-mile-delivery-predictor',
    githubLabel: 'GitHub',
  },
  {
    id: 'lexiscan',
    title: 'LexiScan',
    subtitle: 'AI-Powered Legal Document Analyzer',
    badge: 'Backend & NLP',
    statusLabel: '0–100 Clause Risk Tiering',
    summary:
      'Contract parsing and NLP platform that extracts dates, amounts, and parties from PDF/DOCX agreements, scores clauses 0–100 (LOW, MEDIUM, HIGH), and exports OpenPDF reports.',
    techStack: [
      'Java 17',
      'Spring Boot',
      'React',
      'PostgreSQL',
      'OpenPDF',
      'JWT',
      'Docker Compose',
    ],
    highlights: [
      'Contract Parsing & NLP: Parses PDF/DOCX contracts into summaries, classifies clauses by weighted keywords, and extracts dates, amounts, and parties.',
      'Risk Scoring & Reports: 0–100 clause risk tiering (LOW, MEDIUM, HIGH) with capped document scores and downloadable OpenPDF reports.',
      'Security & Deployment: JWT auth, file validation, admin API for risk rules, Docker Compose and Render deployment.',
    ],
    architectureNotes: [
      'Weighted-keyword NLP classification computes bounded 0–100 clause risk tiers with configurable admin risk rules.',
      'Stateless JWT authentication, file validation, PostgreSQL persistence, and Docker Compose + Render deployment.',
    ],
    endpointsOrModules: [
      'POST /api/auth/login',
      'POST /api/contracts/analyze',
      'GET /api/contracts/{id}/report.pdf',
      'GET /api/admin/risk-rules',
    ],
    githubUrl: PROFILE.githubUrl,
    githubLabel: 'GitHub',
  },
];

export const OTHER_WORK: OtherWorkItem[] = [
  {
    id: 'cloud-chat',
    title: 'Cloud-Chat',
    badge: 'Real-Time Messaging',
    summary:
      'Multi-user cloud chat application deployed on Render for real-time messaging across connected clients.',
    techStack: ['Java', 'WebSockets', 'Render'],
    liveDemoUrl: 'https://java-chat-kube.onrender.com',
    linkLabel: 'Open Live App',
  },
  {
    id: 'moodtune',
    title: 'MoodTune',
    badge: 'Client-Side CV',
    summary:
      'Client-side emotion-aware music discovery web app using real-time facial expression inference via face-api.js to map detected moods to curated listening recommendations.',
    techStack: ['React', 'Vite', 'face-api.js'],
    liveDemoUrl: 'https://moodtune-app-self.vercel.app/',
    linkLabel: 'Open Live Demo',
  },
];

export const ARCHITECTURE_DEEP_DIVE: ArchitectureComparison[] = [
  {
    id: 'arch-sovereign',
    project: 'Sovereign Workbench',
    patternTitle: 'Air-Gapped Ollama & RAG Orchestration',
    statusBadge: '100% Local / Offline',
    stackTags: ['qwen3.5:4b', 'deepseek-r1', 'TF-IDF + SQLite'],
    summary:
      'Separates multimodal vision (qwen3.5:4b) from deep reasoning (deepseek-r1) locally via Ollama while a socket monitor audits network isolation.',
    keyGuarantees: [
      'Zero external API calls verified at socket level',
      'Offline TF-IDF chunking + SQLite PLAN → ACT → VERIFY loop',
      'Evidence views, execution tracing & .docx approval notes',
    ],
  },
  {
    id: 'arch-delivai',
    project: 'DelivAI',
    patternTitle: 'Tabular ML + LLM Fallback Pipeline',
    statusBadge: 'Resilient Inference',
    stackTags: ['XGBoost', 'qwen3:8b', 'Rule-Based Fallback'],
    summary:
      'Pairs a 4-tier XGBoost classifier trained on 20,000 records with local qwen3:8b explanations and deterministic rule-based fallback.',
    keyGuarantees: [
      '20,000-record 4-tier XGBoost classifier via FastAPI',
      '3 suggested actions + REST outcome logging',
      'KPI cards, animated risk gauge & CSV export',
    ],
  },
  {
    id: 'arch-lexiscan',
    project: 'LexiScan',
    patternTitle: 'Contract NLP & Risk Scoring Engine',
    statusBadge: 'Backend & NLP',
    stackTags: ['Weighted NLP', 'OpenPDF', 'PostgreSQL + JWT'],
    summary:
      'Parses PDF/DOCX contracts into summaries, extracts dates, amounts, and parties, and scores clauses into LOW, MEDIUM, and HIGH tiers.',
    keyGuarantees: [
      '0–100 clause risk tiering with capped document scores',
      'JWT auth, file validation & admin risk rules API',
      'Docker Compose & Render production deployment',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI & Data',
    items: [
      'scikit-learn',
      'NumPy',
      'Pandas',
      'XGBoost',
      'Retrieval-Augmented Generation (RAG)',
      'Ollama',
      'Local LLM Orchestration',
      'TF-IDF',
      'NLTK',
      'spaCy',
    ],
  },
  {
    category: 'Backend & Frontend',
    items: [
      'FastAPI',
      'REST APIs',
      'React.js',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'Spring Boot',
    ],
  },
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java (17)'],
  },
  {
    category: 'Databases & Tools',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Docker',
      'Git',
      'GitHub',
      'Maven',
      'VS Code',
    ],
  },
  {
    category: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'DBMS',
      'Operating Systems',
    ],
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    institution: 'Institute of Aeronautical Engineering',
    degree: 'Bachelor of Technology, Computer Science and Engineering (AI & ML)',
    period: 'Aug 2025 – May 2028',
    scoreLabel: 'CGPA: 8.3',
    location: 'Hyderabad, Telangana',
    current: true,
  },
  {
    institution: 'Ellenki College of Engineering and Technology',
    degree: 'Diploma, Computer Science and Engineering',
    period: 'Aug 2022 – May 2025',
    scoreLabel: 'CGPA: 9.31',
    location: 'Patancheruvu, Telangana',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    name: 'Artificial Intelligence',
    issuer: 'Samsung Innovation Campus',
    period: 'Dec 2025 – Jan 2026',
    tag: 'AI',
  },
  {
    name: 'SQL Basic',
    issuer: 'HackerRank',
    tag: 'SQL',
  },
  {
    name: 'Python Skillup',
    issuer: 'GeeksForGeeks',
    tag: 'Python',
  },
];
