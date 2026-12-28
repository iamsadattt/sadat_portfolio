import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Lightbulb,
  X,
} from 'lucide-react';
import { PROJECTS, type Project } from '../data/cv';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectDrawerProps {
  projectId: Project['id'] | null;
  onClose: () => void;
  onSelectProject: (id: Project['id']) => void;
}

export function ProjectDrawer({ projectId, onClose, onSelectProject }: ProjectDrawerProps) {
  const index = projectId ? PROJECTS.findIndex((p) => p.id === projectId) : -1;
  const project = index >= 0 ? PROJECTS[index] : null;
  const prevProject = index >= 0 ? PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = index >= 0 ? PROJECTS[(index + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            {/* Sticky header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-6 py-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--accent)]">
                  Case Study · {project.context}
                </p>
                <h2
                  id="drawer-project-title"
                  className="font-display text-lg font-bold text-[var(--text)]"
                >
                  {project.title} — {project.subtitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Role & Links */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-xs text-[var(--text-muted)]">
                  Role: <span className="text-[var(--text)]">{project.role}</span> · {project.year}
                </div>
                <div className="flex flex-wrap gap-2">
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
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-strong)] transition-opacity hover:opacity-85"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Interactive widget */}
              <ProjectPreview projectId={project.id} scope="drawer" />

              {/* Contributions */}
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text)]">
                  Key Engineering Contributions
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* System Architecture Flow */}
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text)]">
                  System Architecture
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.architecture.map((step, i) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[var(--text-muted)]">0{i + 1}</span>
                        <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-semibold text-[var(--accent-strong)]">
                          {step.tag}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-sm font-bold text-[var(--text)]">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key takeaway */}
              <div className="flex gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    Engineering Takeaway
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text)]">
                    {project.keyTakeaway}
                  </p>
                </div>
              </div>

              {/* Full Stack */}
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text)]">
                  Stack & Tooling
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Prev/Next */}
            {prevProject && nextProject && (
              <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-6 py-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {prevProject.title}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  {nextProject.title}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
