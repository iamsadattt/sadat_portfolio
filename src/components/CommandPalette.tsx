import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  FileText,
  Github,
  Layers,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/cv';
import type { Theme } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  theme: Theme;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenProject: (id: Project['id']) => void;
  onCopy: (text: string, label: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  action: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
  onOpenResume,
  onOpenProject,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const items: CommandItem[] = useMemo(
    () => [
      ...[
        { id: 'top', label: 'Home' },
        { id: 'projects', label: 'Projects' },
        { id: 'experience', label: 'Experience' },
        { id: 'skills', label: 'Skills' },
        { id: 'education', label: 'Education' },
        { id: 'contact', label: 'Contact' },
      ].map((sec) => ({
        id: `nav-${sec.id}`,
        group: 'Jump to section',
        label: sec.label,
        hint: `#${sec.id}`,
        icon: ArrowRight,
        action: () => {
          document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      })),
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.context,
        icon: Layers,
        action: () => {
          onClose();
          onOpenProject(p.id);
        },
      })),
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'View / Download CV',
        hint: 'PDF',
        icon: FileText,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: 'Copy email address',
        hint: PROFILE.email,
        icon: Copy,
        action: () => {
          onCopy(PROFILE.email, 'Email copied to clipboard');
          onClose();
        },
      },
      {
        id: 'act-phone',
        group: 'Quick Actions',
        label: 'Copy phone number',
        hint: PROFILE.phone,
        icon: Copy,
        action: () => {
          onCopy(PROFILE.phone, 'Phone number copied');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: `github.com/${PROFILE.githubHandle}`,
        icon: Github,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noreferrer');
          onClose();
        },
      },
    ],
    [theme, onClose, onOpenProject, onOpenResume, onToggleTheme, onCopy]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                Esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-[var(--text-muted)]">
                  No matches for &quot;{query}&quot;
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-strong)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate text-sm font-medium">{item.label}</span>
                      </span>
                      {item.hint && (
                        <span className="shrink-0 font-mono text-[10.5px] opacity-70">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
