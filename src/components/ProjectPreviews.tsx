import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  Cpu,
  FileCheck2,
  KeyRound,
  Leaf,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import type { Project } from '../data/cv';

/* -------------------------------------------------------------------------- */
/* MyoneZ: Interactive OTP -> Rotating JWT -> Celery/Redis -> Push walkthrough */
/* -------------------------------------------------------------------------- */
const MYONEZ_STEPS = [
  {
    id: 'otp',
    label: 'Email OTP',
    endpoint: 'POST /auth/otp/verify',
    status: '200 OK',
    title: 'One-time passcode verified',
    detail: 'Issues short-lived access JWT + refresh token family inside Neon Postgres.',
    badge: 'otp_verified: true',
  },
  {
    id: 'jwt',
    label: 'Rotate JWT',
    endpoint: 'POST /auth/token/refresh',
    status: '200 OK',
    title: 'Refresh token rotated (v1 → v2)',
    detail: 'Previous refresh token is invalidated immediately to prevent replay reuse.',
    badge: 'jti: rt_8f3a → rt_c41e',
  },
  {
    id: 'celery',
    label: 'Celery Job',
    endpoint: 'QUEUE redis://reminders',
    status: 'QUEUED',
    title: 'Follow-up reminder scheduled',
    detail: 'AI-drafted message + 5-channel handoff (WhatsApp, Telegram, Gmail, Messenger, SMS).',
    badge: 'worker: celery@default',
  },
  {
    id: 'push',
    label: 'Push Alert',
    endpoint: 'EXPO /notification-panel',
    status: 'DELIVERED',
    title: 'Device notification received',
    detail: 'React Native / Expo client surfaces the reminder right in the user panel.',
    badge: 'channel: expo_push',
  },
];

function MyonezPreview() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = MYONEZ_STEPS[stepIdx];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0b0e13] p-4 text-slate-100">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <KeyRound className="h-3.5 w-3.5 text-teal-400" />
            <span>auth &amp; reminder flow</span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">interactive walkthrough</span>
        </div>

        {/* Step selector pills */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {MYONEZ_STEPS.map((step, idx) => {
            const active = idx === stepIdx;
            const passed = idx < stepIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`rounded-lg border px-2 py-1.5 text-left font-mono text-[10px] sm:text-[10.5px] transition-all cursor-pointer ${
                  active
                    ? 'border-teal-400/50 bg-teal-400/12 text-teal-200'
                    : passed
                      ? 'border-emerald-400/25 bg-emerald-400/5 text-emerald-300/90'
                      : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/[0.15] hover:text-slate-200'
                }`}
              >
                <span className="block text-[9.5px] opacity-70">0{idx + 1}</span>
                <span className="font-medium">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active stage card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
              <span className="text-sky-300">{current.endpoint}</span>
              <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[10px] font-semibold text-teal-300">
                {current.status}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-slate-100">{current.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{current.detail}</p>

            <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/35 px-2.5 py-1.5 font-mono text-[10.5px] text-emerald-300">
              {current.id === 'push' ? (
                <Bell className="h-3 w-3 shrink-0 text-teal-400" />
              ) : (
                <CheckCircle2 className="h-3 w-3 shrink-0 text-teal-400" />
              )}
              <span className="truncate">{current.badge}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Advance button */}
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
        <div className="flex gap-1">
          {MYONEZ_STEPS.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full transition-all ${
                i === stepIdx ? 'w-5 bg-teal-400' : 'w-1.5 bg-white/15'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setStepIdx((prev) => (prev + 1) % MYONEZ_STEPS.length)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-400/35 bg-teal-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-200 transition-colors hover:bg-teal-400/20 cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          {stepIdx === MYONEZ_STEPS.length - 1 ? 'Restart flow' : 'Next step'}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* VolunTree: Interactive Multi-Role RBAC & Certificate Queue preview          */
/* -------------------------------------------------------------------------- */
type VtRole = 'volunteer' | 'ngo' | 'admin';

const VT_ROLES: {
  id: VtRole;
  label: string;
  badge: string;
  permissions: string[];
  statusLabel: string;
  statusValue: string;
}[] = [
  {
    id: 'volunteer',
    label: 'Volunteer',
    badge: 'role: VOLUNTEER',
    permissions: [
      'Search events & filter by status',
      'Register within capacity limit',
      'Withdraw pending applications',
      'Preview & download issued PDF',
    ],
    statusLabel: 'Capacity Guard',
    statusValue: 'Enforced server-side',
  },
  {
    id: 'ngo',
    label: 'NGO',
    badge: 'role: NGO_VERIFIED',
    permissions: [
      'Submit verification / re-verification',
      'Publish capacity-capped events',
      'Approve or reject volunteer entries',
      'Upload validated cert template',
    ],
    statusLabel: 'Verification Gate',
    statusValue: 'Required before posting',
  },
  {
    id: 'admin',
    label: 'Admin',
    badge: 'role: ADMIN',
    permissions: [
      'Review NGO verification queue',
      'Approve templates & bulk assign PDFs',
      'View custom analytics dashboard',
      'Manage singleton platform settings',
    ],
    statusLabel: 'QA Coverage',
    statusValue: 'Unit + Selenium E2E',
  },
];

function VoluntreePreview({ scope }: { scope: string }) {
  const [role, setRole] = useState<VtRole>('admin');
  const [approvedCerts, setApprovedCerts] = useState(false);

  const current = VT_ROLES.find((r) => r.id === role) ?? VT_ROLES[2];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0b0e13] p-4 text-slate-100">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <Users className="h-3.5 w-3.5 text-teal-400" />
            <span>multi-role rbac matrix</span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">workflow preview</span>
        </div>

        {/* Role switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-white/[0.04] p-1">
          {VT_ROLES.map((item) => {
            const active = item.id === role;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={`relative rounded-md py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  active ? 'text-teal-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`vt-role-pill-${scope}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-teal-400/15 ring-1 ring-teal-400/35"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mt-3.5 space-y-2.5"
          >
            <div className="flex items-center justify-between font-mono text-[10.5px]">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <Lock className="h-3 w-3" />
                {current.badge}
              </span>
              <span className="text-slate-400">
                {current.statusLabel}: <span className="text-teal-300">{current.statusValue}</span>
              </span>
            </div>

            <div className="space-y-1.5">
              {current.permissions.map((perm) => (
                <div
                  key={perm}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-1.5 text-xs text-slate-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                  <span>{perm}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive approval gate simulation */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <FileCheck2
            className={`h-3.5 w-3.5 shrink-0 ${
              approvedCerts ? 'text-emerald-400' : 'text-amber-400'
            }`}
          />
          <span>
            Cert queue:{' '}
            <strong className={approvedCerts ? 'text-emerald-300' : 'text-amber-300'}>
              {approvedCerts ? 'Approved & ready for PDF' : 'Awaiting admin gate'}
            </strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setApprovedCerts((prev) => !prev)}
          className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
            approvedCerts
              ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/15'
              : 'border-amber-400/35 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20'
          }`}
        >
          {approvedCerts ? 'Reset' : 'Simulate Approve'}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CapsiLeaf: Interactive OpenCV -> ResNet50 -> Top-3 pipeline preview         */
/* -------------------------------------------------------------------------- */
const CAPSI_STAGES = [
  {
    id: 'data',
    label: 'OpenCV',
    metric: '18 cultivars',
    caption: 'Leakage-free train/val/test split performed prior to automated image augmentation.',
    items: [
      { key: 'Split policy', val: 'Leakage-free before aug' },
      { key: 'Augmentation', val: 'Automated OpenCV pipeline' },
      { key: 'Input type', val: 'Single chili leaf photo' },
    ],
  },
  {
    id: 'model',
    label: 'ResNet50',
    metric: '91.98% acc',
    caption: 'Fine-tuned PyTorch ResNet50 backbone trained for multi-class cultivar recognition.',
    items: [
      { key: 'Framework', val: 'PyTorch' },
      { key: 'Backbone', val: 'Fine-tuned ResNet50' },
      { key: 'Reported test acc', val: '91.98%' },
    ],
  },
  {
    id: 'output',
    label: 'Top-3 Output',
    metric: 'Streamlit UI',
    caption: 'Example output format returned by the app (live inference runs at capsileaf.streamlit.app).',
    items: [],
  },
];

const EXAMPLE_BARS = [
  { rank: '1st match', label: 'Cultivar Candidate A', pct: '92%' },
  { rank: '2nd match', label: 'Cultivar Candidate B', pct: '5%' },
  { rank: '3rd match', label: 'Cultivar Candidate C', pct: '2%' },
];

function CapsileafPreview() {
  const [stageIdx, setStageIdx] = useState(1);
  const current = CAPSI_STAGES[stageIdx];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0b0e13] p-4 text-slate-100">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <Leaf className="h-3.5 w-3.5 text-teal-400" />
            <span>vision inference pipeline</span>
          </div>
          <span className="rounded bg-teal-400/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
            91.98% test
          </span>
        </div>

        {/* Pipeline stage selector */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {CAPSI_STAGES.map((stage, idx) => {
            const active = idx === stageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`rounded-lg border px-2 py-1.5 text-left font-mono text-[10px] sm:text-[10.5px] transition-all cursor-pointer ${
                  active
                    ? 'border-teal-400/50 bg-teal-400/12 text-teal-200'
                    : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/[0.15] hover:text-slate-200'
                }`}
              >
                <span className="block font-medium">{stage.label}</span>
                <span className="block text-[9.5px] opacity-70">{stage.metric}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mt-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5"
          >
            <p className="text-xs leading-relaxed text-slate-300">{current.caption}</p>

            {current.id !== 'output' ? (
              <div className="mt-3 space-y-2">
                {current.items.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-black/30 px-2.5 py-1.5 font-mono text-[11px]"
                  >
                    <span className="text-slate-400">{row.key}</span>
                    <span className="text-teal-300">{row.val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {EXAMPLE_BARS.map((bar, i) => (
                  <div key={bar.rank} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10.5px]">
                      <span className="text-slate-300">
                        <span className="text-slate-400">{bar.rank} · </span>
                        {bar.label}
                      </span>
                      <span className="text-teal-300">{bar.pct}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: bar.pct }}
                        transition={{ duration: 0.45, delay: i * 0.08 }}
                        className={`h-full rounded-full ${
                          i === 0 ? 'bg-teal-400' : i === 1 ? 'bg-sky-400/75' : 'bg-slate-400/60'
                        }`}
                      />
                    </div>
                  </div>
                ))}
                <p className="pt-0.5 font-mono text-[9.5px] text-slate-400">
                  Illustrative top-3 format — upload a real photo in the live app.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10.5px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-teal-400" />
          18 classes · PyTorch · OpenCV
        </span>
        <span className="text-slate-400">Thesis</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Alvix Portal: Interactive Role Switcher & Token Rotation walkthrough        */
/* -------------------------------------------------------------------------- */
type AlvixRole = 'super_admin' | 'admin' | 'applicant';

const ALVIX_ROLES: {
  id: AlvixRole;
  label: string;
  badge: string;
  tabs: string[];
  access: string;
  capabilities: string[];
}[] = [
  {
    id: 'super_admin',
    label: 'Super Admin',
    badge: 'role: SUPER_ADMIN',
    tabs: ['Dashboard', 'Applicants', 'Applications', 'Manage', 'Account'],
    access: 'Full + Deletions & Staff',
    capabilities: [
      'Create/manage Admin staff & reset passwords',
      'Delete applicants, docs, apps & master data',
      'Full KPI dashboard, watchlists & PDF/Excel exports',
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    badge: 'role: ADMIN',
    tabs: ['Dashboard', 'Applicants', 'Applications', 'Manage', 'Account'],
    access: 'Operations & Master Data',
    capabilities: [
      'Onboard applicants & assign 11-item checklists',
      'Track applications with multi-field filters',
      'Manage universities, programs, majors & intakes',
    ],
  },
  {
    id: 'applicant',
    label: 'Applicant',
    badge: 'role: APPLICANT',
    tabs: ['Home', 'Applications', 'Documents', 'Profile'],
    access: 'Self-Service Dossier',
    capabilities: [
      'View passport expiry & bank maturity reminders',
      'Track live application stages & counselor notes',
      'Check document progress & download dossier PDF',
    ],
  },
];

function AlvixPreview({ scope }: { scope: string }) {
  const [role, setRole] = useState<AlvixRole>('super_admin');
  const [rotated, setRotated] = useState(false);

  const current = ALVIX_ROLES.find((r) => r.id === role) ?? ALVIX_ROLES[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0b0e13] p-4 text-slate-100">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <Smartphone className="h-3.5 w-3.5 text-teal-400" />
            <span>expo mobile portal</span>
          </div>
          <span className="rounded bg-teal-400/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
            SDK 58 · APK
          </span>
        </div>

        {/* Role switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-white/[0.04] p-1">
          {ALVIX_ROLES.map((item) => {
            const active = item.id === role;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={`relative rounded-md py-1.5 font-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
                  active ? 'text-teal-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`alvix-role-pill-${scope}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-teal-400/15 ring-1 ring-teal-400/35"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mt-3.5 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <Lock className="h-3 w-3" />
                {current.badge}
              </span>
              <span className="text-teal-300">{current.access}</span>
            </div>

            <div className="flex flex-wrap gap-1">
              {current.tabs.map((tab) => (
                <span
                  key={tab}
                  className="rounded border border-white/[0.08] bg-black/35 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {tab}
                </span>
              ))}
            </div>

            <div className="space-y-1.5">
              {current.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-1.5 text-xs text-slate-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Silent token refresh simulator */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[10.5px]">
          <RefreshCw
            className={`h-3.5 w-3.5 shrink-0 ${
              rotated ? 'text-emerald-400' : 'text-sky-400'
            }`}
          />
          <span className="truncate text-slate-300">
            {rotated ? '401 → rt_v1→v2 · 200 OK' : 'POST /auth/mobile/refresh'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRotated((prev) => !prev)}
          className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
            rotated
              ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/15'
              : 'border-teal-400/35 bg-teal-400/10 text-teal-200 hover:bg-teal-400/20'
          }`}
        >
          {rotated ? 'Reset' : 'Rotate Token'}
        </button>
      </div>
    </div>
  );
}

export function ProjectPreview({
  projectId,
  scope = 'card',
}: {
  projectId: Project['id'];
  scope?: string;
}) {
  if (projectId === 'myonez') return <MyonezPreview />;
  if (projectId === 'alvix') return <AlvixPreview scope={scope} />;
  if (projectId === 'voluntree') return <VoluntreePreview scope={scope} />;
  return <CapsileafPreview />;
}
