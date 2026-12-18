import { ArrowRight, FileText, Github, Linkedin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/projects';

export function Hero() {
  return (
    <section id="top" className="no-print relative overflow-hidden border-b border-line">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-24 sm:pb-20 md:pt-28">
        {/* Quiet monospace status strip */}
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-driftwood">
            <span className="h-1.5 w-1.5 rounded-full bg-driftwood" />
            {PROFILE.statusBadges[0]}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-fjord">
            <span className="h-1.5 w-1.5 rounded-full bg-fjord" />
            {PROFILE.statusBadges[1]}
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-fjord">
              {PROFILE.location} • IARE B.Tech CSE (AI &amp; ML)
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {PROFILE.name}
            </h1>
            <h2 className="mt-3 text-xl font-semibold text-ink/90 sm:text-2xl">
              {PROFILE.headlineRole}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* CTAs & Social Icon Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-fjord px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                View Flagship Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-fjord hover:text-fjord"
              >
                <FileText className="h-4 w-4" />
                Jump to Resume
              </a>

              <span
                className="mx-1 hidden h-6 w-px bg-line sm:inline-block"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adithya Tanam on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-fjord hover:text-fjord"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adithya Tanam on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-fjord hover:text-fjord"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Minimal Architectural Spec Sheet */}
          <div className="lg:col-span-5">
            <div className="border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink">
                  <Terminal className="h-3.5 w-3.5 text-fjord" />
                  <span>engineering_profile.json</span>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  local-first • ready
                </span>
              </div>

              <dl className="font-mono text-xs">
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3">
                  <dt className="text-muted">primary_tracks</dt>
                  <dd className="text-right text-ink">Java Full-Stack &amp; Local AI</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3">
                  <dt className="text-muted">backend_core</dt>
                  <dd className="text-right text-ink">Java 17 / Spring Boot / FastAPI</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3">
                  <dt className="text-muted">ai_orchestration</dt>
                  <dd className="text-right text-ink">Ollama / RAG / XGBoost</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3">
                  <dt className="text-muted">databases</dt>
                  <dd className="text-right text-ink">PostgreSQL / SQLite / MySQL</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">current_degree</dt>
                  <dd className="text-right text-fjord">B.Tech CSE (AI &amp; ML) • CGPA 8.3</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
