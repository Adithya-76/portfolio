import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { PipelineDiagram } from './PipelineDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-4">
              <span className="font-mono text-xs font-medium text-fjord">
                {project.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-driftwood">
                <span className="h-1.5 w-1.5 rounded-full bg-driftwood" />
                {project.statusLabel}
              </span>
            </div>
            <h3 id="modal-project-title" className="text-2xl font-bold text-ink">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-muted transition-colors hover:border-fjord hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <p className="text-sm leading-relaxed text-ink/90 sm:text-base">{project.summary}</p>

          {project.hasPipelineDiagram && <PipelineDiagram />}

          <div>
            <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Engineering Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-driftwood" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-canvas p-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Architecture Decisions
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed text-muted">
                {project.architectureNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-line bg-canvas p-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Key Endpoints &amp; Modules
              </h4>
              <ul className="space-y-1.5 font-mono text-xs text-fjord">
                {project.endpointsOrModules.map((ep) => (
                  <li key={ep}>{ep}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-line bg-tag px-2.5 py-1 font-mono text-xs text-ink/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-mono text-[11px] text-muted">
              Config: individual repo URLs can be swapped in{' '}
              <code className="text-fjord">src/data/projects.ts</code>
            </p>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-fjord bg-surface px-4 py-2 text-xs font-semibold text-fjord transition-colors hover:bg-fjord hover:text-canvas"
            >
              <Github className="h-3.5 w-3.5" />
              {project.githubLabel}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
