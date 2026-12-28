import { motion } from 'framer-motion';
import {
  Copy,
  GraduationCap,
  MapPin,
  Phone,
  UserCheck,
} from 'lucide-react';
import { EDUCATION, REFERENCE } from '../data/cv';
import { SpotlightCard } from './SpotlightCard';

interface EducationProps {
  onCopy: (text: string, label: string) => void;
}

export function Education({ onCopy }: EducationProps) {
  const edu = EDUCATION[0];

  return (
    <section id="education" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            04 / Education &amp; Reference
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Academic background
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <SpotlightCard className="p-6 sm:p-8">
            {/* Undergraduate Degree */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-strong)]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Undergraduate Degree
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-[var(--text-secondary)]">
                  <span className="font-medium text-[var(--text)]">{edu.institution}</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {edu.location}
                  </span>
                </p>
              </div>

              <span className="font-mono text-xs text-[var(--text-muted)] sm:pt-1">
                {edu.period}
              </span>
            </div>

            {/* Academic Reference inside the same tile */}
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]/55 p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
                      <UserCheck className="h-3.5 w-3.5" />
                      Academic Reference
                    </span>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]">
                      {REFERENCE.relation}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-[var(--text)]">
                    {REFERENCE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-[13px]">
                    {REFERENCE.role}, {REFERENCE.institution}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <a
                    href={`tel:${REFERENCE.phoneHref}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-strong)]"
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
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
