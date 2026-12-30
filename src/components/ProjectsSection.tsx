import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { FLAGSHIP_PROJECTS, isAiTag, OTHER_WORK, type ProjectItem } from '../data/projects';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="no-print scroll-mt-20 border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-secondary">
              02 // Flagship Engineering
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              Case Studies &amp; Production Systems
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-secondary sm:text-right">
            Select a card to inspect architecture, endpoints, and implementation notes.
          </p>
        </div>

        {/* Flagship 3-column grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {FLAGSHIP_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent-primary/70"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-accent-primary">
                    {project.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-warm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
                    {project.statusLabel}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                <p className="mt-1 text-xs font-medium text-secondary">{project.subtitle}</p>

                <p className="mt-3.5 text-sm leading-relaxed text-secondary">{project.summary}</p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-secondary">
                  {project.highlights.slice(0, 2).map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-primary" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className={`rounded border bg-tag px-2 py-0.5 font-mono text-[11px] ${
                        isAiTag(tech)
                          ? 'border-accent-ai/40 text-accent-ai'
                          : 'border-border text-primary/90'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="rounded border border-border bg-tag px-2 py-0.5 font-mono text-[11px] text-secondary">
                      +{project.techStack.length - 6}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-accent-primary hover:decoration-accent-primary"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Inspect Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-accent-warm hover:decoration-accent-warm"
                >
                  <Github className="h-3 w-3" />
                  {project.githubLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Other Work: Cloud-Chat & MoodTune */}
        <div className="mt-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-secondary">
            Other Work
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {OTHER_WORK.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-primary">{item.title}</h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-warm">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-secondary">{item.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded border bg-tag px-2 py-0.5 font-mono text-[11px] ${
                          isAiTag(tech)
                            ? 'border-accent-ai/40 text-accent-ai'
                            : 'border-border text-primary/90'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={item.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-accent-primary bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent-primary transition-colors hover:bg-accent-primary hover:text-accent-primary-text"
                  >
                    {item.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 font-mono text-xs text-secondary">
          Note: Flagship GitHub links currently point to{' '}
          <span className="text-primary">github.com/Adithya-76</span>; individual repository URLs can be swapped anytime in{' '}
          <code className="text-accent-primary">src/data/projects.ts</code>.
        </p>
      </div>
    </section>
  );
}
