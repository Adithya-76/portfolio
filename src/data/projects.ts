/**
 * Centralized Portfolio & Project Configuration
 * -------------------------------------------
 * All profile links, project metadata, architectural deep-dives, skills,
 * education, and certifications live here.
 *
 * NOTE: Individual project GitHub repository URLs can be swapped in anytime
 * by updating the `githubUrl` field on any entry in `FLAGSHIP_PROJECTS`.
 */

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

export interface BonusProject {
  id: string;
  title: string;
  badge: string;
  summary: string;
  techStack: string[];
  liveDemoUrl: string;
  githubUrl: string;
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
  tag: string;
}

export function isAiTag(tag: string): boolean {
  const lower = tag.toLowerCase();
  return (
    lower.includes('ollama') ||
    lower.includes('rag') ||
    lower.includes('xgboost') ||
    lower.includes('tf-idf') ||
    lower.includes('qwen') ||
    lower.includes('deepseek') ||
    lower.includes('llm') ||
    lower.includes('face-api') ||
    lower === 'ml'
  );
}

export const PROFILE = {
  brandMark: 'AT.',
  name: 'Adithya Tanam',
  headlineRole: 'CSE (AI & ML) & Java Full-Stack Engineer',
  subheadline:
    '3rd-year B.Tech CSE (AI & ML) student at IARE, Hyderabad building local-first RAG systems, Spring Boot APIs, and ML pipelines.',
  location: 'Hyderabad, India',
  email: 'adithyatanam76@gmail.com',
  phone: '+91 8328553520',
  githubUrl: 'https://github.com/Adithya-76',
  linkedinUrl: 'https://www.linkedin.com/in/adithya-tanam-al76/',
  statusBadges: [
    'Open to SWE & Java Full-Stack Internships',
    'Local-First / Air-Gapped AI',
  ],
} as const;

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'sovereign-workbench',
    title: 'Sovereign Workbench',
    subtitle: 'Air-Gapped Local AI & RAG Document Workbench',
    badge: 'Air-Gapped AI',
    statusLabel: 'Zero External API Calls',
    summary:
      'Local-first document intelligence workbench running multi-model Ollama orchestration with socket-level network sovereignty verification, heading-aware RAG retrieval, and structured .docx approval note generation.',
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
      'Air-gapped local AI with zero external API calls: routes vision tasks to qwen3.5:4b and deep reasoning to deepseek-r1 via local Ollama.',
      'Socket-level sovereignty monitor verifies zero outbound connections during inference and retrieval.',
      'Heading-aware chunking paired with TF-IDF vectorization, cosine similarity ranking, and persistent SQLite storage.',
      'Interactive live evidence views, step-by-step execution trace logs, and automated .docx approval note export via python-docx.',
    ],
    architectureNotes: [
      'Deterministic retrieval pipeline avoids external embedding APIs by combining structural heading boundaries with TF-IDF + cosine similarity.',
      'Traceable citations map every generated claim back to exact document chunks and line spans.',
    ],
    endpointsOrModules: [
      'POST /ingest/document',
      'POST /rag/query',
      'GET /sovereignty/sockets',
      'POST /export/approval-docx',
    ],
    // Swap with individual repo URL anytime
    githubUrl: PROFILE.githubUrl,
    githubLabel: 'GitHub Profile',
    hasPipelineDiagram: true,
  },
  {
    id: 'lexiscan',
    title: 'LexiScan',
    subtitle: 'Enterprise Contract Risk & Clause Analysis Platform',
    badge: 'Java Full-Stack',
    statusLabel: 'RBAC & JWT Secured',
    summary:
      'Spring Boot and React contract intelligence platform that parses PDF/DOCX agreements, classifies weighted risk clauses, enforces strict tenant ownership, and generates downloadable OpenPDF audit reports.',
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
      'PDF and DOCX contract ingestion with weighted-keyword clause classification and key entity extraction.',
      'Deterministic 0–100 risk scoring engine (LOW / MEDIUM / HIGH tiers) with capped score bounds and OpenPDF report generation.',
      'Stateless JWT authentication, strict 404 ownership checks to prevent IDOR enumeration, and role-gated Admin API.',
      'Containerized multi-service setup with Docker Compose and production deployment configuration for Render.',
    ],
    architectureNotes: [
      'Returns 404 Not Found rather than 403 Forbidden on unauthorized resource IDs to prevent cross-tenant resource enumeration.',
      'PostgreSQL relational schema separates parsed clauses, risk weights, and audit metadata for fast queryable history.',
    ],
    endpointsOrModules: [
      'POST /api/auth/login',
      'POST /api/contracts/analyze',
      'GET /api/contracts/{id}/report.pdf',
      'GET /api/admin/audit-logs',
    ],
    // Swap with individual repo URL anytime
    githubUrl: PROFILE.githubUrl,
    githubLabel: 'GitHub Profile',
  },
  {
    id: 'delivai',
    title: 'DelivAI',
    subtitle: 'Delivery Risk Classification & Pre-Call Triage Engine',
    badge: 'ML + Local LLM',
    statusLabel: '4-Tier XGBoost + Fallback',
    summary:
      'Hybrid tabular ML and local LLM decision-support system trained on a 20,000-record synthetic logistics dataset to classify delivery failure risk and guide operators through a 3-action pre-call confirmation workflow.',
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
      'Trained a 4-tier XGBoost risk classifier on a 20,000-record synthetic delivery dataset.',
      'Integrates Ollama (qwen3:8b) for natural-language risk explanations with an automatic rule-based fallback for guaranteed uptime.',
      'Structured 3-action pre-call operator workflow backed by confirmation logging endpoints.',
      'Interactive analytics dashboard featuring risk tier breakdowns, searchable prediction history, and one-click CSV export.',
    ],
    architectureNotes: [
      'Decouples fast deterministic XGBoost scoring (<50ms) from asynchronous or fallback-protected LLM explanation generation.',
      'Graceful degradation guarantees operators still receive actionable risk reasons even if the local Ollama daemon is offline.',
    ],
    endpointsOrModules: [
      'POST /predict/risk',
      'POST /triage/confirm',
      'GET /history/search',
      'GET /history/export.csv',
    ],
    // Swap with individual repo URL anytime
    githubUrl: PROFILE.githubUrl,
    githubLabel: 'GitHub Profile',
  },
];

export const BONUS_PROJECT: BonusProject = {
  id: 'moodtune',
  title: 'MoodTune',
  badge: 'Bonus / Live Demo',
  summary:
    'Client-side emotion-aware music discovery web app using real-time facial expression inference via face-api.js to map detected moods directly to curated listening recommendations.',
  techStack: ['React', 'Vite', 'face-api.js'],
  liveDemoUrl: 'https://moodtune-app-self.vercel.app/',
  githubUrl: PROFILE.githubUrl,
};

export const ARCHITECTURE_DEEP_DIVE: ArchitectureComparison[] = [
  {
    id: 'arch-sovereign',
    project: 'Sovereign Workbench',
    patternTitle: 'Air-Gapped Ollama & RAG Orchestration',
    statusBadge: '100% Local / Offline',
    stackTags: ['qwen3.5:4b', 'deepseek-r1', 'TF-IDF + SQLite'],
    summary:
      'Separates multimodal ingestion (vision) from multi-step reasoning across local Ollama models while a socket monitor audits network isolation.',
    keyGuarantees: [
      'Zero external API calls or cloud telemetry',
      'Heading-aware chunking + cosine similarity retrieval',
      'Verifiable evidence spans & .docx audit artifacts',
    ],
  },
  {
    id: 'arch-lexiscan',
    project: 'LexiScan',
    patternTitle: 'Enterprise RBAC & Document Security',
    statusBadge: 'Zero-Trust Ownership',
    stackTags: ['Java 17', 'Spring Boot', 'JWT + PostgreSQL'],
    summary:
      'Enforces stateless JWT security and strict per-user ownership boundaries across contract uploads, risk scoring, and PDF report downloads.',
    keyGuarantees: [
      '404-on-mismatch ownership checks (anti-IDOR)',
      'Capped 0–100 deterministic risk tiering',
      'Docker Compose multi-container isolation',
    ],
  },
  {
    id: 'arch-delivai',
    project: 'DelivAI',
    patternTitle: 'Tabular ML + LLM Fallback Pipeline',
    statusBadge: 'Resilient Inference',
    stackTags: ['XGBoost', 'qwen3:8b', 'Rule-Based Fallback'],
    summary:
      'Pairs a 4-tier XGBoost classifier with local LLM explanation synthesis, falling back seamlessly to deterministic rules when LLM latency spikes.',
    keyGuarantees: [
      '20k-record trained 4-tier risk classification',
      'Zero-downtime rule-based explanation fallback',
      'Audit-logged 3-action pre-call triage & CSV export',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java 17', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Backend & Frontend',
    items: [
      'Spring Boot',
      'FastAPI',
      'REST APIs',
      'React.js',
      'Tailwind CSS',
      'HTML',
      'CSS',
    ],
  },
  {
    category: 'AI & Data',
    items: [
      'XGBoost',
      'RAG',
      'Ollama',
      'Local LLM Orchestration',
      'TF-IDF',
    ],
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
    items: ['DSA', 'OOP', 'DBMS', 'OS'],
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    institution: 'Institute of Aeronautical Engineering (IARE)',
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    period: 'Aug 2025 – May 2028',
    scoreLabel: 'CGPA: 8.3',
    location: 'Hyderabad',
    current: true,
  },
  {
    institution: 'Ellenki College of Engineering and Technology',
    degree: 'Diploma in Computer Science & Engineering',
    period: 'Aug 2022 – May 2025',
    scoreLabel: 'CGPA: 9.31',
    location: 'Patancheruvu',
  },
  {
    institution: 'Sunshine School',
    degree: 'Secondary School Certificate (SSC)',
    period: 'May 2022',
    scoreLabel: 'GPA: 9.7',
    location: 'Utnoor',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    name: 'Machine Learning',
    issuer: 'Future Interns',
    tag: 'ML',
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
