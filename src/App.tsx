import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PROFILE, type Project } from './data/cv';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';

const SECTION_IDS = ['top', 'projects', 'experience', 'skills', 'education', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [drawerProjectId, setDrawerProjectId] = useState<Project['id'] | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        showToast(label);
      }
    },
    [showToast]
  );

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero onCopy={handleCopy} onOpenResume={() => setResumeOpen(true)} />

          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
          </div>

          <Projects onOpenProject={(id) => setDrawerProjectId(id)} />

          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
          </div>

          <Experience onOpenProject={(id) => setDrawerProjectId(id)} />

          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
          </div>

          <Skills onOpenProject={(id) => setDrawerProjectId(id)} />

          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
          </div>

          <Education onCopy={handleCopy} onOpenProject={(id) => setDrawerProjectId(id)} />

          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
          </div>

          <Contact onCopy={handleCopy} />
        </main>

        <footer className="no-print border-t border-[var(--border)] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:px-8">
            <p>
              © {new Date().getFullYear()} <span className="font-medium text-[var(--text)]">{PROFILE.name}</span> · Built with React, TypeScript &amp; Tailwind CSS.
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="font-mono text-[11px] transition-colors hover:text-[var(--accent)] cursor-pointer"
              >
                Ctrl+K Palette
              </button>
              <a
                href="#top"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </footer>

        <ProjectDrawer
          projectId={drawerProjectId}
          onClose={() => setDrawerProjectId(null)}
          onSelectProject={(id) => setDrawerProjectId(id)}
        />

        <CommandPalette
          open={commandOpen}
          theme={theme}
          onClose={() => setCommandOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onOpenProject={(id) => setDrawerProjectId(id)}
          onCopy={handleCopy}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onCopy={handleCopy}
        />

        <Toast message={toast} />
      </div>
    </MotionConfig>
  );
}
