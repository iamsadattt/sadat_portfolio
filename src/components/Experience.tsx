import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE, type Project } from '../data/cv';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceProps {
  onOpenProject: (id: Project['id']) => void;
}

export function Experience({ onOpenProject }: ExperienceProps) {
  return (
    <section id="experience" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              02 / Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Production engineering
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Hands-on backend ownership delivering APIs, relational data models, and secure auth flows.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-9">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-3 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent sm:left-3"
          />

          {EXPERIENCE.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[31px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-strong)]">
                        <Briefcase className="h-3 w-3" />
                        {item.type} · {item.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/45 p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(item.relatedProjectId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 cursor-pointer"
                  >
                    Inspect MyoneZ case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
