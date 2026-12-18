import { Cpu, Lock, ShieldAlert } from 'lucide-react';
import { ARCHITECTURE_DEEP_DIVE } from '../data/projects';

const ICONS = [Cpu, Lock, ShieldAlert];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="no-print scroll-mt-20 border-b border-line bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-fjord">
            02 // Architecture &amp; Local AI Deep-Dive
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            System Design Patterns Across Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Contrasting air-gapped local RAG orchestration, enterprise Spring Boot RBAC security, and resilient tabular ML + LLM fallback pipelines.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ARCHITECTURE_DEEP_DIVE.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div key={item.id} className="rounded-xl border border-line bg-surface p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-tag text-fjord">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-driftwood">
                    <span className="h-1.5 w-1.5 rounded-full bg-driftwood" />
                    {item.statusBadge}
                  </span>
                </div>

                <p className="font-mono text-xs text-muted">{item.project}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{item.patternTitle}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-line bg-tag px-2 py-0.5 font-mono text-[11px] text-fjord"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                  {item.keyGuarantees.map((guarantee) => (
                    <li key={guarantee} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-driftwood" />
                      <span>{guarantee}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
