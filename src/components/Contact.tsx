import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Copy,
  Github,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/cv';
import { SpotlightCard } from './SpotlightCard';

interface ContactProps {
  onCopy: (text: string, label: string) => void;
}

function getDhakaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Contact({ onCopy }: ContactProps) {
  const [dhakaTime, setDhakaTime] = useState(getDhakaTime);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setDhakaTime(getDhakaTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const buildMessageText = () =>
    `Hi Sadat,\n\n${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`;

  const handleOpenMail = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please add your name and a short message first.');
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(buildMessageText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onCopy(buildMessageText(), 'Draft opened in email client');
  };

  const handleCopyDraft = () => {
    if (!name.trim() || !message.trim()) {
      setError('Please add your name and a short message first.');
      return;
    }
    setError(null);
    onCopy(buildMessageText(), 'Message draft copied to clipboard');
  };

  return (
    <section id="contact" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              05 / Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Let&apos;s build something useful
            </h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Dhaka (GMT+6):</span>
            <span className="font-medium text-[var(--text)] tabular-nums">{dhakaTime}</span>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Direct contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            <SpotlightCard className="p-4">
              <div className="flex items-center justify-between gap-3">
                <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--text)]">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                  aria-label="Copy email address"
                  className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-center justify-between gap-3">
                <a href={`tel:${PROFILE.phoneHref}`} className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--text)]">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.phone, 'Phone number copied')}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                  <Github className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </div>
                  <div className="truncate text-sm font-medium text-[var(--text)]">
                    github.com/{PROFILE.githubHandle}
                  </div>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[var(--text)]">{PROFILE.location}</div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Honest client-side message composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[var(--text)]">
                Quick message draft
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                This static site has no backend mail server—compose here to launch your email client pre-filled or copy the formatted message.
              </p>

              <form onSubmit={handleOpenMail} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Engineer"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      Your email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a bit about the role, team, or project..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[var(--rose)]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-xs font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5 hover:opacity-92 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open in Email Client
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-strong)] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Message
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
