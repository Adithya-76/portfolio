import { Download, FileJson, Printer } from 'lucide-react';
import {
  BONUS_PROJECT,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  FLAGSHIP_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/projects';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ResumeSection() {
  const handleDownloadJson = () => {
    const payload = {
      name: PROFILE.name,
      role: PROFILE.headlineRole,
      location: PROFILE.location,
      email: PROFILE.email,
      phone: PROFILE.phone,
      github: PROFILE.githubUrl,
      linkedin: PROFILE.linkedinUrl,
      education: EDUCATION_TIMELINE,
      skills: SKILL_GROUPS,
      projects: FLAGSHIP_PROJECTS.map((p) => ({
        title: p.title,
        subtitle: p.subtitle,
        techStack: p.techStack,
        highlights: p.highlights,
      })),
      bonusProject: {
        title: BONUS_PROJECT.title,
        techStack: BONUS_PROJECT.techStack,
        liveDemoUrl: BONUS_PROJECT.liveDemoUrl,
      },
      certifications: CERTIFICATIONS,
    };
    triggerDownload(
      'Adithya_Tanam_Resume.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
  };

  const handleDownloadText = () => {
    const lines = [
      `${PROFILE.name} — ${PROFILE.headlineRole}`,
      `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone}`,
      `GitHub: ${PROFILE.githubUrl}`,
      `LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      'SUMMARY',
      PROFILE.subheadline,
      '',
      'EDUCATION',
      ...EDUCATION_TIMELINE.map(
        (e) => `- ${e.institution} | ${e.degree} (${e.period}) | ${e.scoreLabel}`
      ),
      '',
      'FLAGSHIP PROJECTS',
      ...FLAGSHIP_PROJECTS.flatMap((p) => [
        `* ${p.title} (${p.techStack.join(', ')})`,
        ...p.highlights.map((h) => `  - ${h}`),
      ]),
      `* ${BONUS_PROJECT.title} (${BONUS_PROJECT.techStack.join(', ')}) — Live: ${BONUS_PROJECT.liveDemoUrl}`,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_GROUPS.map((g) => `- ${g.category}: ${g.items.join(', ')}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.name} (${c.issuer})`),
    ];
    triggerDownload('Adithya_Tanam_Resume.txt', lines.join('\n'), 'text/plain;charset=utf-8');
  };

  return (
    <section id="resume" className="scroll-mt-20 border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="no-print mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-secondary">
              05 // Digital Resume
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              Print-Ready Curriculum Vitae
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-accent-primary-text transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              <Download className="h-3.5 w-3.5" />
              TXT Summary
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              <FileJson className="h-3.5 w-3.5" />
              JSON
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <article className="print-only-resume rounded-2xl border border-border bg-surface p-6 sm:p-10">
          {/* Resume Header */}
          <header className="border-b border-border pb-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-primary">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-accent-primary">{PROFILE.headlineRole}</p>
              </div>
              <div className="space-y-0.5 font-mono text-xs text-secondary sm:text-right">
                <p>
                  {PROFILE.email} • {PROFILE.phone}
                </p>
                <p>{PROFILE.location}</p>
                <p>github.com/Adithya-76 • linkedin.com/in/adithya-tanam-al76</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {PROFILE.subheadline} Seeking Software Engineering Internships and Java Full-Stack Developer roles.
            </p>
          </header>

          {/* Education */}
          <div className="mt-6">
            <h4 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
              Education
            </h4>
            <div className="space-y-2.5">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-baseline"
                >
                  <div>
                    <span className="font-semibold text-primary">{edu.institution}</span>{' '}
                    <span className="text-secondary">— {edu.degree}</span>
                  </div>
                  <div className="shrink-0 font-mono text-xs text-secondary">
                    {edu.period} • <strong className="text-primary">{edu.scoreLabel}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mt-6 border-t border-border pt-5">
            <h4 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
              Technical Projects
            </h4>
            <div className="space-y-4">
              {FLAGSHIP_PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="text-sm font-bold text-primary">
                      {project.title}{' '}
                      <span className="font-normal text-secondary">— {project.subtitle}</span>
                    </h5>
                    <span className="font-mono text-[11px] text-accent-primary">
                      {project.techStack.join(' • ')}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-secondary">
                    {project.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h5 className="text-sm font-bold text-primary">
                    {BONUS_PROJECT.title}{' '}
                    <span className="font-normal text-secondary">
                      — Emotion-Aware Music Discovery
                    </span>
                  </h5>
                  <span className="font-mono text-[11px] text-accent-primary">
                    {BONUS_PROJECT.techStack.join(' • ')}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-secondary">
                  {BONUS_PROJECT.summary} Live demo: {BONUS_PROJECT.liveDemoUrl}
                </p>
              </div>
            </div>
          </div>

          {/* Skills & Certifications */}
          <div className="mt-6 grid gap-6 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
                Technical Skills
              </h4>
              <div className="space-y-1.5 text-xs text-secondary">
                {SKILL_GROUPS.map((group) => (
                  <p key={group.category}>
                    <strong className="text-primary">{group.category}:</strong>{' '}
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
                Certifications
              </h4>
              <ul className="space-y-1.5 text-xs text-secondary">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name}>
                    <strong className="text-primary">{cert.name}</strong> — {cert.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
