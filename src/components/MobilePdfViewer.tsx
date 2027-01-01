import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, ZoomIn, ZoomOut } from 'lucide-react';

interface MobilePdfViewerProps {
  url: string;
}

/**
 * Inline canvas PDF renderer for mobile browsers (especially Android Chrome),
 * which refuse to render PDFs inside iframes and show an "Open" placeholder instead.
 * Dynamically imports pdfjs-dist so initial page load stays lean.
 */
export function MobilePdfViewer({ url }: MobilePdfViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let destroyDoc: (() => Promise<void>) | undefined;

    async function renderPdf() {
      const container = containerRef.current;
      if (!container) return;

      setStatus('loading');
      setErrorMsg('');

      try {
        const [pdfjs, workerMod] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ]);

        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;
        const loadingTask = pdfjs.getDocument({ url });
        destroyDoc = () => loadingTask.destroy();
        const pdf = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setPageCount(pdf.numPages);
        const availableWidth = Math.max(container.clientWidth - 20, 260);
        const dpr = Math.min(window.devicePixelRatio || 2, 3);

        // Clear any previously rendered canvases before appending fresh ones.
        container.innerHTML = '';

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdf.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const cssScale = (availableWidth / unscaledViewport.width) * zoom;
          const displayViewport = page.getViewport({ scale: cssScale });
          const renderViewport = page.getViewport({ scale: cssScale * dpr });

          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(renderViewport.width);
          canvas.height = Math.ceil(renderViewport.height);
          canvas.style.width = `${Math.ceil(displayViewport.width)}px`;
          canvas.style.height = `${Math.ceil(displayViewport.height)}px`;
          canvas.className = 'mx-auto block shrink-0 rounded-md bg-white shadow-md';

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          // Fill solid white so transparent PDF backgrounds never look dark in dark mode.
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({
            canvas,
            canvasContext: ctx,
            viewport: renderViewport,
          }).promise;

          if (!cancelled) {
            container.appendChild(canvas);
          }
        }

        if (!cancelled) setStatus('ready');
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Unable to preview PDF inline.');
          setStatus('error');
        }
      }
    }

    void renderPdf();

    return () => {
      cancelled = true;
      if (destroyDoc) void destroyDoc();
    };
  }, [url, zoom]);

  return (
    <div className="flex h-full flex-col bg-neutral-200/80 dark:bg-neutral-950/90">
      <div className="relative flex-1 overflow-auto p-2.5">
        {status === 'loading' && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-xs text-[var(--text-secondary)]">
            <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" />
            <span>Rendering CV preview…</span>
          </div>
        )}

        {status === 'error' ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-xs text-[var(--text-secondary)]">{errorMsg}</p>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-strong)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF
            </a>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="flex min-h-full min-w-full flex-col gap-3"
          />
        )}
      </div>

      {status !== 'error' && (
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <span>{pageCount > 0 ? `${pageCount} page${pageCount > 1 ? 's' : ''}` : 'CV preview'}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="min-w-[3.25rem] rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono text-[10.5px] font-medium text-[var(--text)] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
              disabled={zoom >= 2.5}
              aria-label="Zoom in"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
