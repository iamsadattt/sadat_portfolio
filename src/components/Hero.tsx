import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Copy,
  FileText,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/cv';
import { PortraitFrame } from './PortraitFrame';

interface HeroProps {
  onCopy: (text: string, label: string) => void;
  onOpenResume: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero({ onCopy, onOpenResume }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle architectural background grid & soft top spotlight */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_58%_at_50%_18%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--accent-soft)_0%,transparent_68%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-xs shadow-sm backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-medium text-[var(--text)]">Open to Software Engineer roles</span>
              <span className="hidden text-[var(--text-muted)] sm:inline">·</span>
              <span className="hidden items-center gap-1 text-[var(--text-secondary)] sm:inline-flex">
                <MapPin className="h-3 w-3 text-[var(--accent)]" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.07}
              className="font-display text-4xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="mt-3 font-display text-xl font-semibold tracking-tight text-[var(--accent)] sm:text-2xl"
            >
              {PROFILE.headline}
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.21}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15.5px]"
            >
              CSE undergraduate at the University of Asia Pacific with{' '}
              <span className="font-medium text-[var(--text)]">
                4 months of backend internship experience
              </span>{' '}
              at Eutropia IT. Building across{' '}
              <span className="font-medium text-[var(--text)]">
                Python, Django, PostgreSQL, Redis, Celery, React Native
              </span>{' '}
              and <span className="font-medium text-[var(--text)]">PyTorch</span> with a focus on
              clean, maintainable software.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-92"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)] cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                View / Download CV
              </button>
            </motion.div>

            {/* Quick contact bar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.35}
              className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/{PROFILE.githubHandle}
              </a>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
                <Copy className="h-3 w-3 opacity-60" />
              </button>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'Phone number copied')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
                <Copy className="h-3 w-3 opacity-60" />
              </button>
            </motion.div>
          </div>

          {/* Right column: Portrait Photo Frame */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="lg:col-span-5"
          >
            <PortraitFrame />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
