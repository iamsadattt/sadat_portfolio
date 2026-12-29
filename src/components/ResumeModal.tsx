import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Download, ExternalLink, FileText, X } from 'lucide-react';
import { PLAIN_TEXT_CV } from '../data/cv';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

const CV_URL = './Md_Sadat_Samin_CV.pdf?v=2';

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
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:px-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-secondary)]">
                <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                Md_Sadat_Samin_CV.pdf
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onCopy(PLAIN_TEXT_CV, 'Plain-text CV copied')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy Text</span>
                </button>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>
                <a
                  href={CV_URL}
                  download="Md_Sadat_Samin_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-strong)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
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

            {/* Embedded PDF preview */}
            <div className="flex-1 bg-neutral-200/80 dark:bg-neutral-950/90">
              <iframe
                src={`${CV_URL}#view=FitH`}
                title="Md. Sadat Samin — CV PDF Preview"
                className="h-full w-full border-0"
              />
            </div>

            {/* Mobile-friendly hint footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[11px] text-[var(--text-muted)] sm:hidden">
              <span>If inline preview is blank on mobile:</span>
              <a
                href={CV_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[var(--accent)] underline"
              >
                Open PDF
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
