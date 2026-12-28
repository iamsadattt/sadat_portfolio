import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Copy,
  GraduationCap,
  MapPin,
  Phone,
  UserCheck,
} from 'lucide-react';
import { EDUCATION, REFERENCE, type Project } from '../data/cv';
import { SpotlightCard } from './SpotlightCard';

interface EducationProps {
  onCopy: (text: string, label: string) => void;
  onOpenProject: (id: Project['id']) => void;
}

export function Education({ onCopy, onOpenProject }: EducationProps) {
  const edu = EDUCATION[0];

  return (
    <section id="education" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            04 / Education & Reference
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Academic background
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-strong)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Undergraduate Degree
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{edu.period}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-[var(--text-secondary)]">
                  <span className="font-medium text-[var(--text)]">{edu.institution}</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </span>
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]/55 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Undergraduate Thesis
                </div>
                <p className="mt-1.5 font-display text-sm font-bold text-[var(--text)]">
                  {edu.thesis.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {edu.thesis.detail}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenProject('capsileaf')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:opacity-80 cursor-pointer"
                  >
                    Read thesis case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={edu.thesis.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    Open Streamlit app
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                  <UserCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Academic Reference
                </span>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)]">
                  {REFERENCE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {REFERENCE.role}
                </p>
                <p className="mt-0.5 text-sm text-[var(--text-muted)]">{REFERENCE.institution}</p>

                <div className="mt-4 inline-flex rounded-md border border-[var(--border)] bg-[var(--bg)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {REFERENCE.relation}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                <a
                  href={`tel:${REFERENCE.phoneHref}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-strong)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {REFERENCE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(REFERENCE.phone, 'Reference phone copied')}
                  aria-label="Copy reference phone number"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
