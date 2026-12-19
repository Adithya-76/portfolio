import { isAiTag, SKILL_GROUPS } from '../data/projects';

export function SkillsSection() {
  return (
    <section id="skills" className="no-print scroll-mt-20 border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-secondary">
            03 // Technical Skills Matrix
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Core Stack &amp; Engineering Foundations
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-primary">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded border bg-tag px-2.5 py-1 font-mono text-xs font-medium ${
                      isAiTag(skill)
                        ? 'border-accent-ai/40 text-accent-ai'
                        : 'border-border text-primary/90'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
