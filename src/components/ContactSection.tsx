import { useState, type FormEvent } from 'react';
import { Check, Copy, Eye, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/projects';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Recruiter / Engineer'}`
  )}&body=${encodeURIComponent(
    `${message}\n\n---\nFrom: ${name}\nReply-To: ${email}`
  )}`;

  return (
    <section id="contact" className="no-print scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-fjord">
            06 // Connect
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Available for Software Engineering internships and Java Full-Stack Developer roles. Reach out directly or send a message below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email with One-Click Copy */}
            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-tag text-fjord">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-muted">Email</p>
                    <p className="text-sm font-semibold text-ink">{PROFILE.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-tag px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-fjord hover:text-fjord"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-driftwood" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              {copied && (
                <p role="status" className="mt-2 font-mono text-xs text-driftwood">
                  Copied {PROFILE.email} to clipboard.
                </p>
              )}
            </div>

            {/* Phone behind Reveal Phone button */}
            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-tag text-fjord">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-muted">Phone</p>
                    <p className="font-mono text-sm font-semibold text-ink">
                      {phoneRevealed ? PROFILE.phone : '+91 ••••••••••'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneRevealed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-tag px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-fjord hover:text-fjord"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {phoneRevealed ? 'Hide' : 'Reveal Phone'}
                </button>
              </div>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-fjord"
              >
                <Github className="h-5 w-5 text-ink" />
                <div>
                  <p className="text-sm font-semibold text-ink">GitHub</p>
                  <p className="font-mono text-[11px] text-muted">@Adithya-76</p>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-fjord"
              >
                <Linkedin className="h-5 w-5 text-fjord" />
                <div>
                  <p className="text-sm font-semibold text-ink">LinkedIn</p>
                  <p className="font-mono text-[11px] text-muted">adithya-tanam</p>
                </div>
              </a>
            </div>
          </div>

          {/* Client-side Inquiry Form with mailto fallback */}
          <div className="rounded-xl border border-line bg-surface p-6 lg:col-span-7">
            <h3 className="text-lg font-bold text-ink">Send a Direct Inquiry</h3>
            <p className="mt-1 text-xs text-muted">
              Prepares your message locally with an instant email client fallback.
            </p>

            {submitted ? (
              <div className="mt-5 rounded-lg border border-line bg-tag p-5">
                <p className="text-sm font-semibold text-driftwood">
                  Inquiry prepared for {PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Click below to send via your default email client, or copy{' '}
                  <span className="font-mono text-ink">{PROFILE.email}</span> directly.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-fjord px-4 py-2 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-lg border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-fjord hover:text-fjord"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs font-medium text-muted"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-fjord focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-medium text-muted"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-fjord focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-medium text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, internship details, or project inquiry..."
                    className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-fjord focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-fjord px-5 py-2.5 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Prepare Message
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fjord hover:decoration-fjord"
                  >
                    Or use direct mailto:
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
