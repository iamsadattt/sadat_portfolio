import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS, type Project } from '../data/cv';
import { SpotlightCard } from './SpotlightCard';

interface SkillsProps {
  onOpenProject: (id: Project['id']) => void;
}

export function Skills({ onOpenProject }: SkillsProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [hoveredProjects, setHoveredProjects] = useState<Project['id'][]>([]);

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="pt-24 pb-16 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              03 / Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Toolkit & foundations
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Hover any highlighted skill to see which project uses it, or click a linked project below to jump straight to its case study.
          </p>
        </div>

        {/* Category filter tabs + cross-linked project indicator */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Layers' },
              ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.shortLabel })),
            ].map((tab) => {
              const active = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--accent-strong)]'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10.5px] text-[var(--text-muted)]">Used in:</span>
            {PROJECTS.map((proj) => {
              const highlighted = hoveredProjects.includes(proj.id);
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onOpenProject(proj.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-all cursor-pointer ${
                    highlighted
                      ? 'scale-105 border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)] shadow-sm'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  {proj.title}
                  <ArrowUpRight className="h-2.5 w-2.5" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of skill groups */}
        <div
          className={`grid gap-4 ${
            selectedGroup === 'all' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-1'
          }`}
        >
          {visibleGroups.map((group) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
            >
              <SpotlightCard className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text)]">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {group.description}
                    </p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                    <Layers className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => {
                    const hasProject = Boolean(skill.projects && skill.projects.length > 0);
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setHoveredProjects(skill.projects ?? [])}
                        onMouseLeave={() => setHoveredProjects([])}
                        onFocus={() => setHoveredProjects(skill.projects ?? [])}
                        onBlur={() => setHoveredProjects([])}
                        onClick={() => {
                          if (skill.projects?.[0]) {
                            onOpenProject(skill.projects[0]);
                          }
                        }}
                        className={`group inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                          hasProject
                            ? 'cursor-pointer border-[var(--border)] bg-[var(--bg)]/60 text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)]'
                            : 'cursor-default border-[var(--border)] bg-[var(--surface-muted)]/60 text-[var(--text-secondary)]'
                        }`}
                      >
                        {hasProject && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-75 transition-opacity group-hover:opacity-100" />
                        )}
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
