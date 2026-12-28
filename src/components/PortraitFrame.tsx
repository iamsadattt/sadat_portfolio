import { MapPin, User } from 'lucide-react';
import { PROFILE } from '../data/cv';

// Automatically picks up src/assets/profile.(jpg|jpeg|png|webp) when added,
// with zero 404 console errors while no photo file is present.
const photoModules = import.meta.glob<string>(
  '../assets/profile.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);
const PHOTO_SRC = Object.values(photoModules)[0] ?? null;

export function PortraitFrame() {
  return (
    <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[350px] lg:ml-auto lg:mr-0 lg:max-w-[370px]">
      {/* Subtle ambient glow behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,var(--accent-soft)_0%,transparent_70%)] blur-xl"
      />

      {/* Offset decorative border plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-[1.75rem] border border-[var(--accent-border)] opacity-60"
      />

      {/* Main 4:5 portrait frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-[var(--border-strong)] bg-white shadow-xl ring-1 ring-inset ring-black/5">
        {PHOTO_SRC ? (
          <>
            <img
              src={PHOTO_SRC}
              alt={`${PROFILE.name} — ${PROFILE.role}`}
              className="h-full w-full object-cover object-top brightness-[0.98] contrast-[1.02] dark:brightness-[0.93]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
            />
            <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-slate-950/65 px-3.5 py-2.5 text-white backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold leading-tight">
                  {PROFILE.name}
                </p>
                <p className="truncate font-mono text-[10.5px] text-white/80">
                  {PROFILE.role}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/90">
                <MapPin className="h-2.5 w-2.5 text-teal-300" />
                Dhaka
              </span>
            </div>
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            {/* Soft background texture */}
            <div
              aria-hidden="true"
              className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(circle_at_50%_45%,#000_25%,transparent_82%)]"
            />

            {/* Minimal portrait placeholder silhouette */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] shadow-inner">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-dashed border-[var(--border-strong)]"
              />
              <User className="h-12 w-12 stroke-[1.5] text-[var(--accent)]" />
            </div>

            <div className="relative mt-7">
              <p className="font-display text-lg font-bold tracking-tight text-[var(--text)]">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                {PROFILE.roleLine}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1 font-mono text-[10.5px] text-[var(--text-muted)]">
                <MapPin className="h-3 w-3 text-[var(--accent)]" />
                {PROFILE.location}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
