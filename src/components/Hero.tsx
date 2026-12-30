import { ArrowRight, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/projects';

export function Hero() {
  return (
    <section id="top" className="no-print relative overflow-hidden border-b border-border">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-24 sm:pb-20 md:pt-28">
        {/* Quiet monospace status strip */}
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-warm/40 bg-surface px-3 py-1 font-mono text-xs text-accent-warm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
            {PROFILE.statusBadges[0]}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-warm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
            {PROFILE.statusBadges[1]}
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-secondary">
              IARE B.Tech CSE (AI &amp; ML)
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {PROFILE.name}
            </h1>
            <h2 className="mt-3 text-xl font-semibold text-primary/90 sm:text-2xl">
              {PROFILE.headlineRole}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary/90 sm:text-lg">
              {PROFILE.subheadline}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">
              {PROFILE.intro}
            </p>

            {/* CTAs & Social Icon Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-2.5 text-sm font-semibold text-accent-primary-text transition-opacity hover:opacity-90"
              >
                View Flagship Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumePath}
                download="Adithya_Tanam_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-accent-primary"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>

              <span
                className="mx-1 hidden h-6 w-px bg-border sm:inline-block"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adithya Tanam on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adithya Tanam on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Adithya Tanam"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Minimal Architectural Spec Sheet */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-primary">
                  <Terminal className="h-3.5 w-3.5 text-accent-primary" />
                  <span>engineering_profile.json</span>
                </div>
                <span className="font-mono text-[11px] text-secondary">
                  local-first • ready
                </span>
              </div>

              <dl className="font-mono text-xs">
                <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3">
                  <dt className="text-secondary">primary_tracks</dt>
                  <dd className="text-right text-primary">ML, RAG &amp; Python Systems</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3">
                  <dt className="text-secondary">ml_nlp_stack</dt>
                  <dd className="text-right text-primary">scikit-learn / XGBoost / NLTK</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3">
                  <dt className="text-secondary">ai_orchestration</dt>
                  <dd className="text-right text-primary">Ollama / RAG / FastAPI</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3">
                  <dt className="text-secondary">databases</dt>
                  <dd className="text-right text-primary">SQLite / PostgreSQL / MySQL</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-secondary">current_degree</dt>
                  <dd className="text-right text-secondary">B.Tech CSE (AI &amp; ML) • CGPA 8.3</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
