import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_TIMELINE } from '../data/projects';

export function EducationSection() {
  return (
    <section id="education" className="no-print scroll-mt-20 border-b border-line bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-fjord">
            04 // Academic Background
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              <GraduationCap className="h-4 w-4 text-fjord" />
              Education Timeline
            </h3>

            <div className="space-y-4">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.institution} className="rounded-xl border border-line bg-surface p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-ink">{edu.institution}</h4>
                      <p className="mt-0.5 text-sm font-medium text-muted">{edu.degree}</p>
                    </div>
                    <span className="rounded border border-line bg-tag px-2.5 py-1 font-mono text-xs font-semibold text-fjord">
                      {edu.scoreLabel}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                    <span>{edu.period}</span>
                    <span>•</span>
                    <span>{edu.location}</span>
                    {edu.current && (
                      <span className="inline-flex items-center gap-1.5 text-driftwood">
                        <span className="h-1.5 w-1.5 rounded-full bg-driftwood" />
                        Current
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              <Award className="h-4 w-4 text-fjord" />
              Verified Certifications
            </h3>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center justify-between rounded-xl border border-line bg-surface p-4"
                >
                  <div>
                    <h4 className="text-sm font-bold text-ink">{cert.name}</h4>
                    <p className="mt-0.5 text-xs text-muted">Issued by {cert.issuer}</p>
                  </div>
                  <span className="rounded border border-line bg-tag px-2.5 py-1 font-mono text-xs font-medium text-fjord">
                    {cert.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
