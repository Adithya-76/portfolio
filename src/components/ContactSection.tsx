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
          <p className="font-mono text-xs uppercase tracking-widest text-secondary">
            07 // Connect
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
            Open to Machine Learning, AI Engineering, Data Science, and Python Developer internships and early-career opportunities. Reach out directly or send a message below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email with One-Click Copy */}
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-tag text-accent-primary">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-secondary">Email</p>
                    <p className="text-sm font-semibold text-primary">{PROFILE.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-tag px-3 py-1.5 font-mono text-xs font-medium text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent-warm" />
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
                <p role="status" className="mt-2 font-mono text-xs text-accent-warm">
                  Copied {PROFILE.email} to clipboard.
                </p>
              )}
            </div>

            {/* Phone behind Reveal Phone button */}
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-tag text-accent-primary">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-secondary">Phone</p>
                    <p className="font-mono text-sm font-semibold text-primary">
                      {phoneRevealed ? PROFILE.phone : '+91 ••••••••••'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneRevealed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-tag px-3 py-1.5 font-mono text-xs font-medium text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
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
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent-primary"
              >
                <Github className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-primary">GitHub</p>
                  <p className="font-mono text-[11px] text-secondary">@Adithya-76</p>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent-primary"
              >
                <Linkedin className="h-5 w-5 text-accent-primary" />
                <div>
                  <p className="text-sm font-semibold text-primary">LinkedIn</p>
                  <p className="font-mono text-[11px] text-secondary">adithya-tanam</p>
                </div>
              </a>
            </div>
          </div>

          {/* Client-side Inquiry Form with mailto fallback */}
          <div className="rounded-xl border border-border bg-surface p-6 lg:col-span-7">
            <h3 className="text-lg font-bold text-primary">Send a Direct Inquiry</h3>
            <p className="mt-1 text-xs text-secondary">
              Prepares your message locally with an instant email client fallback.
            </p>

            {submitted ? (
              <div className="mt-5 rounded-lg border border-border bg-tag p-5">
                <p className="text-sm font-semibold text-accent-warm">
                  Inquiry prepared for {PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-secondary">
                  Click below to send via your default email client, or copy{' '}
                  <span className="font-mono text-primary">{PROFILE.email}</span> directly.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-accent-primary-text transition-opacity hover:opacity-90"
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
                    className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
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
                      className="mb-1.5 block font-mono text-xs font-medium text-secondary"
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
                      className="w-full rounded-lg border border-border bg-base px-3.5 py-2 text-sm text-primary placeholder:text-secondary focus:border-accent-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-medium text-secondary"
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
                      className="w-full rounded-lg border border-border bg-base px-3.5 py-2 text-sm text-primary placeholder:text-secondary focus:border-accent-primary"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-medium text-secondary"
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
                    className="w-full rounded-lg border border-border bg-base px-3.5 py-2 text-sm text-primary placeholder:text-secondary focus:border-accent-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-2.5 text-xs font-semibold text-accent-primary-text transition-opacity hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Prepare Message
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-xs text-secondary underline decoration-border underline-offset-4 transition-colors hover:text-accent-primary hover:decoration-accent-primary"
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
