import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/cv';
import { ProjectPreview } from './ProjectPreviews';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsProps {
  onOpenProject: (id: Project['id']) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'backend', label: 'Backend & API' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ai', label: 'AI / Computer Vision' },
];

export function Projects({ onOpenProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              01 / Selected Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Systems I&apos;ve built
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              API-first backends, multi-role web platforms, and applied computer vision — each paired with an interactive walkthrough of its architecture.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 w-fit">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--surface-muted)] ring-1 ring-[var(--border-strong)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const reverse = index % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                >
                  <SpotlightCard className="p-5 sm:p-7">
                    <div className="grid gap-7 lg:grid-cols-12 lg:items-stretch">
                      {/* Details side */}
                      <div
                        className={`flex flex-col justify-between lg:col-span-6 ${
                          reverse ? 'lg:order-2' : ''
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-strong)]">
                              <Layers className="h-3 w-3" />
                              {project.context}
                            </span>
                            <span className="font-mono text-xs text-[var(--text-muted)]">
                              {project.year}
                            </span>
                          </div>

                          <h3 className="mt-4 flex flex-wrap items-baseline gap-x-2 font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-[1.7rem]">
                            <span>{project.title}</span>
                            <span className="text-base font-medium text-[var(--text-muted)]">
                              — {project.subtitle}
                            </span>
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {project.summary}
                          </p>

                          {/* Metric trio */}
                          <div className="mt-5 grid grid-cols-3 gap-2.5">
                            {project.metrics.map((m) => (
                              <div
                                key={m.label}
                                className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/55 px-3 py-2.5"
                              >
                                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                                  {m.label}
                                </div>
                                <div className="mt-0.5 text-xs font-semibold text-[var(--text)]">
                                  {m.value}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Tech stack tags */}
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 7).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.stack.length > 7 && (
                              <span className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                                +{project.stack.length - 7}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5 hover:opacity-92 cursor-pointer"
                          >
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>

                          {project.links.map((link) => {
                            const Icon =
                              link.kind === 'github'
                                ? Github
                                : link.kind === 'apk'
                                  ? Download
                                  : ExternalLink;
                            return (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)]"
                              >
                                <Icon className="h-3.5 w-3.5" />
                                {link.label}
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Interactive preview side */}
                      <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                        <ProjectPreview projectId={project.id} />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
