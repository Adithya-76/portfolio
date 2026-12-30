import { CERTIFICATIONS } from '../data/projects';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-10 sm:py-12">
      <div className="mx-auto max-w-[780px] px-6">
        <div className="border-b border-border pb-2.5">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-primary">
            Certifications
          </h2>
        </div>

        <ul className="mt-6 divide-y divide-border">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={`${cert.issuer}-${cert.name}`}
              className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
            >
              <span className="text-base text-primary">
                <strong className="font-semibold">{cert.issuer}</strong>, {cert.name}
              </span>
              {cert.period && <span className="text-sm text-secondary">{cert.period}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
