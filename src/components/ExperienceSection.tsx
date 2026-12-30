import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/projects';

export function ExperienceSection() {
  return (
    <section id="experience" className="no-print scroll-mt-20 border-b border-border bg-base py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary">
            01 // Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Applied Machine Learning &amp; NLP
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-tag text-accent-primary">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{item.role}</h3>
                    <p className="text-sm font-medium text-secondary">{item.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="rounded border border-accent-ai/40 bg-tag px-2.5 py-1 font-mono text-xs font-medium text-accent-ai">
                    {item.badge}
                  </span>
                  <span className="rounded border border-border bg-tag px-2.5 py-1 font-mono text-xs font-semibold text-secondary">
                    {item.period}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {item.highlights.map((hl) => (
                  <div key={hl.title} className="rounded-lg border border-border/80 bg-base/60 p-4">
                    <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
                      {hl.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">{hl.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
