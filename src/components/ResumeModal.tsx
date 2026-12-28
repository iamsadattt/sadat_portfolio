import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PLAIN_TEXT_CV,
  PROFILE,
  PROJECTS,
  REFERENCE,
  SKILL_GROUPS,
} from '../data/cv';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

export function ResumeModal({ open, onClose, onCopy }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="CV preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            {/* Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-3">
              <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                Md_Sadat_Samin_CV.pdf — Print Preview
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onCopy(PLAIN_TEXT_CV, 'Plain-text CV copied')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Text
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-strong)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* A4 document sheet */}
            <div className="overflow-y-auto bg-neutral-200/70 p-4 dark:bg-neutral-950/70 sm:p-6">
              <article
                id="printable-resume"
                className="mx-auto max-w-[740px] rounded-md bg-white p-6 text-[11px] leading-[1.45] text-slate-900 shadow-lg sm:p-9 print:max-w-none print:rounded-none print:p-0 print:text-[10px] print:leading-[1.35] print:shadow-none"
              >
                <header className="text-center">
                  <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-950">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800">{PROFILE.roleLine}</p>
                  <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[10.5px] text-slate-600">
                    <span>{PROFILE.phone}</span>
                    <span>·</span>
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>
                    <span>·</span>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline">
                      GitHub
                    </a>
                    <span>·</span>
                    <a
                      href={PROFILE.legacyPortfolio}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      Portfolio
                    </a>
                    <span>·</span>
                    <span>{PROFILE.location}</span>
                  </p>
                </header>

                <section className="mt-4">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Summary
                  </h2>
                  <p className="mt-1.5 text-slate-700">
                    {PROFILE.summary} {PROFILE.motivation}
                  </p>
                </section>

                <section className="mt-3.5">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Technical Skills
                  </h2>
                  <div className="mt-1.5 space-y-0.5">
                    {SKILL_GROUPS.map((g) => (
                      <div key={g.id} className="grid grid-cols-[155px_1fr] gap-2">
                        <span className="font-semibold text-slate-900">{g.label}</span>
                        <span className="text-slate-700">
                          {g.skills.map((s) => s.name).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-3.5">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Experience
                  </h2>
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id} className="mt-1.5">
                      <div className="flex justify-between font-semibold text-slate-950">
                        <span>{exp.role}</span>
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex justify-between italic text-slate-600">
                        <span>{exp.company}</span>
                        <span>{exp.location}</span>
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="mt-3.5">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Projects
                  </h2>
                  <div className="mt-1.5 space-y-2">
                    {PROJECTS.map((p) => (
                      <div key={p.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-slate-950">
                            {p.title} – {p.subtitle}{' '}
                            <span className="font-normal text-slate-600">({p.context})</span>
                          </span>
                          <span className="space-x-2 text-[10px] font-semibold text-teal-700">
                            {p.links.map((l) => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noreferrer"
                                className="underline"
                              >
                                {l.label} →
                              </a>
                            ))}
                          </span>
                        </div>
                        <p className="italic text-slate-600">{p.stack.join(' · ')}</p>
                        <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-slate-700">
                          {p.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-3.5">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Education
                  </h2>
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="mt-1.5">
                      <div className="flex justify-between font-semibold text-slate-950">
                        <span>{edu.degree}</span>
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex justify-between italic text-slate-600">
                        <span>{edu.institution}</span>
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  ))}
                </section>

                <section className="mt-3.5">
                  <h2 className="border-b border-slate-800 pb-0.5 text-xs font-bold uppercase tracking-wide text-slate-950">
                    Reference
                  </h2>
                  <p className="mt-1 text-slate-700">
                    <strong className="text-slate-950">{REFERENCE.name}</strong>, {REFERENCE.role},{' '}
                    {REFERENCE.institution} ({REFERENCE.relation}) · {REFERENCE.phone}
                  </p>
                </section>
              </article>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
