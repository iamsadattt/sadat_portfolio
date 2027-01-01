export type ProjectCategory = 'all' | 'backend' | 'fullstack' | 'ai';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'github' | 'apk';
}

export interface ArchitectureStep {
  title: string;
  detail: string;
  tag: string;
}

export interface Project {
  id: 'myonez' | 'alvix' | 'voluntree' | 'capsileaf';
  title: string;
  subtitle: string;
  context: string;
  year: string;
  role: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  metrics: { label: string; value: string }[];
  architecture: ArchitectureStep[];
  keyTakeaway: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  skills: {
    name: string;
    projects?: Project['id'][];
  }[];
}

export const PROFILE = {
  name: 'Md. Sadat Samin',
  initials: 'MSS',
  role: 'Software Engineer',
  roleLine: 'Software Engineer | Software Developer',
  headline: 'Engineering reliable APIs & full-stack systems.',
  location: 'Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  email: 'md.sadatsamin@gmail.com',
  phone: '+880-1627-325277',
  phoneHref: '+8801627325277',
  github: 'https://github.com/iamsadattt',
  githubHandle: 'iamsadattt',
  portfolio: 'https://sadatsamin.vercel.app',
  summary:
    'Computer Science and Engineering undergraduate with 4 months of backend internship experience building scalable RESTful APIs, relational database schemas and secure authentication workflows. Proficient in Python, Django, Redis, Celery, PostgreSQL, React, React Native/Expo and PyTorch, with hands-on experience in API-first full-stack systems, CI/CD with GitHub Actions and applied computer vision.',
  motivation:
    'Motivated by solving real-world problems through clean, maintainable software, and eager to learn from experienced engineers and take ownership of meaningful features.',
};

export const EXPERIENCE = [
  {
    id: 'eutropia',
    role: 'Backend Developer Intern',
    company: 'Eutropia IT',
    location: 'Dhaka, Bangladesh',
    period: 'Aug 2026 – Dec 2026',
    duration: '4 months',
    type: 'Internship',
    focus: ['RESTful APIs', 'Database Modeling', 'RBAC & Middleware', 'Git Releases'],
    highlights: [
      'Designed, built and maintained RESTful APIs and server-side business logic for core web application features.',
      'Structured and optimized relational database models, queries and data validation to improve reliability and response times.',
      'Implemented role-based authentication, authorization middleware and third-party service integrations.',
      'Collaborated with frontend developers on API contracts, debugging and version-controlled releases using Git.',
    ],
    relatedProjectId: 'myonez' as const,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'myonez',
    title: 'MyoneZ',
    subtitle: 'Personal Relationship Manager',
    context: 'Internship · Eutropia IT',
    year: '2026',
    role: 'Backend Co-Developer & Mobile Integration',
    categories: ['backend', 'fullstack'],
    summary:
      'API-first personal relationship manager serving web and mobile clients with AI-drafted outreach messages, 5-channel handoffs (WhatsApp, Telegram, Gmail, Messenger, SMS), rotating JWT security, and scheduled push reminders.',
    highlights: [
      'Co-developed the API-first backend serving web and mobile clients, with AI-drafted messages, WhatsApp handoff and CI/CD via GitHub Actions.',
      'Built email OTP sign-in, password reset and JWT authentication with rotating refresh tokens.',
      'Added Docker Compose setup, OpenAPI/Swagger docs, and pytest and Ruff checks.',
      'Implemented push notifications in the React Native/Expo app, delivering reminders to the user’s notification panel.',
    ],
    stack: [
      'Django',
      'Redis',
      'Celery',
      'Neon Postgres',
      'React Native',
      'Expo',
      'TypeScript',
      'Docker',
      'GitHub Actions',
      'Swagger/OpenAPI',
      'pytest',
      'Vercel',
    ],
    links: [
      {
        label: 'Live Demo',
        href: 'https://myonez.vercel.app/',
        kind: 'live',
      },
      {
        label: 'Download APK',
        href: 'https://github.com/iamsadattt/My0neZ/releases/download/v1.0.0/MyoneZ.apk',
        kind: 'apk',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/iamsadattt/My0neZ',
        kind: 'github',
      },
    ],
    metrics: [
      { label: 'Auth Model', value: 'OTP + Rotating JWT' },
      { label: 'Clients', value: 'Web & Mobile' },
      { label: 'Quality Gate', value: 'pytest · Ruff · CI' },
    ],
    architecture: [
      {
        title: 'Web & Mobile Clients',
        detail: 'React Native/Expo mobile app with notification panel integration and web frontend consuming shared API contracts.',
        tag: 'CLIENT',
      },
      {
        title: 'Django REST API Layer',
        detail: 'Email OTP sign-in, password reset, rotating refresh JWTs, AI-drafted message endpoints, and Swagger/OpenAPI spec.',
        tag: 'API',
      },
      {
        title: 'Celery Workers + Redis',
        detail: 'Asynchronous job scheduling and broker backing reminder delivery and background notification dispatch.',
        tag: 'ASYNC',
      },
      {
        title: 'Neon Postgres + CI/CD',
        detail: 'Relational persistence with Docker Compose local parity and automated GitHub Actions running pytest and Ruff.',
        tag: 'DATA / CI',
      },
    ],
    keyTakeaway:
      'Designed around clean API contracts so web and mobile clients stay decoupled while Celery/Redis handles timed reminders reliably.',
  },
  {
    id: 'alvix',
    title: 'Alvix Portal',
    subtitle: 'Education Consultancy Mobile App & Deployment',
    context: 'Full-Stack · Mobile App & Cloud Deploy',
    year: '2026–2027',
    role: 'Mobile App Developer, Auth Integration & DevOps',
    categories: ['fullstack', 'backend'],
    summary:
      'Full-parity React Native/Expo Android companion app and production Vercel + Neon deployment for an education consultancy portal managing applicants, document checklists, applications, and PDF/Excel dossiers across three roles.',
    highlights: [
      'Built the full-parity React Native/Expo Android app (Super Admin, Admin, Applicant) with dashboards, applicant dossiers, document checklists, application tracking, master data CRUD, and native PDF/Excel share exports.',
      'Added JWT + atomic rotating refresh token authentication (NestJS, PostgreSQL) with single-flight silent refresh and encrypted expo-secure-store persistence while keeping existing web HttpOnly cookie auth intact.',
      'Engineered flash-free directional horizontal tab slides and unified 240ms JSStack sub-page transitions with Material 3 active tab pills and custom launcher icons.',
      'Deployed web and API together on Vercel Services with Neon Postgres (automated idempotent migrations and seeding) and shipped a signed APK release via Expo EAS.',
    ],
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'NestJS',
      'Neon Postgres',
      'PostgreSQL',
      'Vercel Services',
      'Expo EAS',
      'JWT',
    ],
    links: [
      {
        label: 'Live Portal',
        href: 'https://alvix-portal-eta.vercel.app',
        kind: 'live',
      },
      {
        label: 'Download APK',
        href: 'https://github.com/iamsadattt/alvix-p0rtal/releases/download/v1.0.0/application-d90b4cb9-16ea-4f74-8090-e36919a062d6.apk',
        kind: 'apk',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/iamsadattt/alvix-p0rtal#mobile-setup',
        kind: 'github',
      },
    ],
    metrics: [
      { label: 'Roles', value: '3 (Full Parity)' },
      { label: 'Mobile Auth', value: 'Bearer + Refresh' },
      { label: 'Hosting', value: 'Vercel + Neon' },
    ],
    architecture: [
      {
        title: 'Expo SDK 58 Android Client',
        detail: 'Role-scoped tab bars with flash-free 240ms directional slides, JSStack sub-pages, and native PDF/Excel sharing.',
        tag: 'MOBILE',
      },
      {
        title: 'Dual Auth Layer (NestJS)',
        detail: 'Accepts Bearer JWTs for mobile alongside HttpOnly cookies for web, backed by atomic UPDATE ... RETURNING refresh rotation.',
        tag: 'AUTH',
      },
      {
        title: 'Vercel Services Routing',
        detail: 'Single project routes /api/* to NestJS (stripping the prefix) and /* to Next.js with Node layout cookie guards.',
        tag: 'CLOUD',
      },
      {
        title: 'Neon Postgres + Expo EAS',
        detail: 'SSL pooled connections, automated idempotent migration/seed on build, and signed APK distribution via GitHub Releases.',
        tag: 'DATA / RELEASE',
      },
    ],
    keyTakeaway:
      'Pairing single-flight token refresh on the client with atomic refresh-token rotation on the API keeps mobile sessions seamless and replay-resistant without disrupting web cookie auth.',
  },
  {
    id: 'voluntree',
    title: 'VolunTree',
    subtitle: 'Volunteer & NGO Management System',
    context: 'University Project · Team of 3',
    year: '2025–2026',
    role: 'Full-Stack Developer',
    categories: ['fullstack', 'backend'],
    summary:
      'Multi-role platform connecting volunteers, NGOs, and administrators with strict verification gates, capacity-enforced event registrations, PDF certificate workflows, and automated E2E tests.',
    highlights: [
      'Built, in a team of three, a full-stack multi-role platform (Volunteer, NGO, Admin) with a custom Django user model, NGO verification and re-verification workflows, and capacity-enforced event registration (search, status filtering, approve/reject/withdraw).',
      'Implemented an admin-gated certificate workflow (validated template upload, approval queue, bulk assignment, PDF preview/download), a custom analytics admin panel with singleton platform settings, and automated unit and Selenium E2E tests.',
    ],
    stack: [
      'Python',
      'Django',
      'JavaScript',
      'PostgreSQL',
      'Neon Postgres',
      'Selenium',
      'RBAC',
      'Vercel',
    ],
    links: [
      {
        label: 'Live Demo',
        href: 'https://voluntree2.vercel.app/',
        kind: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/iamsadattt/voluntree2.0',
        kind: 'github',
      },
    ],
    metrics: [
      { label: 'Roles', value: '3 (RBAC)' },
      { label: 'Certificates', value: 'Bulk PDF Queue' },
      { label: 'Testing', value: 'Unit + Selenium E2E' },
    ],
    architecture: [
      {
        title: 'Custom Django User & RBAC',
        detail: 'Single custom user model partitioning permissions cleanly across Volunteer, NGO, and Admin portals.',
        tag: 'AUTH',
      },
      {
        title: 'NGO Verification Lifecycle',
        detail: 'Structured approval and re-verification state machine gating which organizations can publish live events.',
        tag: 'WORKFLOW',
      },
      {
        title: 'Capacity-Enforced Events',
        detail: 'Search, status filtering, and approve/reject/withdraw flows ensuring registrations never exceed event slots.',
        tag: 'CORE',
      },
      {
        title: 'Certificate & Analytics Admin',
        detail: 'Validated template uploads, admin approval queue, bulk assignment, PDF preview/download, singleton settings, and Selenium E2E tests.',
        tag: 'ADMIN / QA',
      },
    ],
    keyTakeaway:
      'State-driven access controls and automated Selenium E2E tests keep multi-role approval flows predictable across all three user portals.',
  },
  {
    id: 'capsileaf',
    title: 'CapsiLeaf',
    subtitle: 'Chili Cultivar Classifier',
    context: 'Undergraduate Thesis · Team of 3',
    year: '2026',
    role: 'ML Pipeline & App Co-Developer',
    categories: ['ai', 'fullstack'],
    summary:
      'Applied computer vision web app identifying chili cultivars from leaf photographs, returning top-3 ranked predictions across 18 cultivars with confidence scores.',
    highlights: [
      'Co-developed a Streamlit web app that takes a leaf photo and returns the top-3 matches from 18 chili cultivars with confidence scores, powered by a fine-tuned ResNet50 (91.98% test accuracy).',
      'Built the Python/OpenCV data pipeline, with leakage-free splitting and automated augmentation.',
    ],
    stack: [
      'PyTorch',
      'ResNet50',
      'OpenCV',
      'Streamlit',
      'Python',
    ],
    links: [
      {
        label: 'Live App',
        href: 'https://capsileaf.streamlit.app',
        kind: 'live',
      },
    ],
    metrics: [
      { label: 'Test Accuracy', value: '91.98%' },
      { label: 'Cultivars', value: '18 Classes' },
      { label: 'Output', value: 'Top-3 Confidence' },
    ],
    architecture: [
      {
        title: 'Leaf Photo Capture / Upload',
        detail: 'Streamlit interface accepting field or gallery images of chili leaves with lightweight client validation.',
        tag: 'INPUT',
      },
      {
        title: 'Python / OpenCV Pipeline',
        detail: 'Leakage-free dataset splitting prior to augmentation, consistent resizing, and automated image preprocessing.',
        tag: 'DATA',
      },
      {
        title: 'Fine-Tuned ResNet50',
        detail: 'Transfer-learned PyTorch convolutional backbone trained across 18 chili cultivars achieving 91.98% test accuracy.',
        tag: 'MODEL',
      },
      {
        title: 'Top-3 Ranked Inference',
        detail: 'Returns top-3 matching cultivars with calibrated softmax confidence bars directly in the web interface.',
        tag: 'UI',
      },
    ],
    keyTakeaway:
      'Preventing data leakage before augmentation was crucial to making the 91.98% test accuracy trustworthy beyond training samples.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages & Frameworks',
    shortLabel: 'Backend & Lang',
    description: 'Core server-side languages, API frameworks, async queues, and systems foundations.',
    skills: [
      { name: 'Python', projects: ['myonez', 'voluntree', 'capsileaf'] },
      { name: 'Django', projects: ['myonez', 'voluntree'] },
      { name: 'Django REST Framework', projects: ['myonez'] },
      { name: 'NestJS', projects: ['alvix'] },
      { name: 'TypeORM', projects: ['alvix'] },
      { name: 'REST API Design', projects: ['myonez', 'alvix', 'voluntree'] },
      { name: 'API-First Architecture', projects: ['myonez', 'alvix'] },
      { name: 'Celery', projects: ['myonez'] },
      { name: 'Redis', projects: ['myonez'] },
      { name: 'JavaScript', projects: ['voluntree'] },
      { name: 'Java' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'Socket Programming' },
      { name: 'Multithreading' },
    ],
  },
  {
    id: 'security',
    label: 'Security & Integration',
    shortLabel: 'Security',
    description: 'Authentication lifecycles, permission boundaries, and external service wiring.',
    skills: [
      { name: 'JWT Authentication', projects: ['myonez', 'alvix'] },
      { name: 'Role-Based Access Control', projects: ['voluntree', 'alvix', 'myonez'] },
      { name: 'Authorization Middleware', projects: ['myonez', 'alvix', 'voluntree'] },
      { name: 'Third-Party Integrations', projects: ['myonez'] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    shortLabel: 'Web & Mobile',
    description: 'Responsive web interfaces and cross-platform mobile apps with notification delivery.',
    skills: [
      { name: 'React' },
      { name: 'React Native', projects: ['myonez', 'alvix'] },
      { name: 'Expo', projects: ['myonez', 'alvix'] },
      { name: 'Expo Router', projects: ['alvix'] },
      { name: 'Expo EAS', projects: ['alvix'] },
      { name: 'Push Notifications', projects: ['myonez'] },
      { name: 'TypeScript', projects: ['myonez', 'alvix'] },
      { name: 'Flutter' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    description: 'Relational schema modeling, integrity constraints, and query optimization.',
    skills: [
      { name: 'PostgreSQL', projects: ['myonez', 'alvix', 'voluntree'] },
      { name: 'Neon Postgres', projects: ['myonez', 'alvix', 'voluntree'] },
      { name: 'MySQL' },
      { name: 'Oracle' },
      { name: 'SQLite' },
      { name: 'Schema Design', projects: ['myonez', 'voluntree'] },
      { name: 'Query Optimization', projects: ['myonez', 'voluntree'] },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Tools',
    shortLabel: 'DevOps',
    description: 'Containerized workflows, automated checks, documentation, and cloud deployment.',
    skills: [
      { name: 'Git', projects: ['myonez', 'alvix', 'voluntree', 'capsileaf'] },
      { name: 'GitHub', projects: ['myonez', 'alvix', 'voluntree', 'capsileaf'] },
      { name: 'GitHub Actions (CI/CD)', projects: ['myonez'] },
      { name: 'Docker', projects: ['myonez'] },
      { name: 'Swagger/OpenAPI', projects: ['myonez'] },
      { name: 'pytest', projects: ['myonez'] },
      { name: 'Selenium', projects: ['voluntree'] },
      { name: 'Linux' },
      { name: 'Render' },
      { name: 'Vercel', projects: ['myonez', 'alvix', 'voluntree'] },
      { name: 'Hugging Face' },
      { name: 'GitHub Codespaces' },
    ],
  },
  {
    id: 'core',
    label: 'Core Computer Science',
    shortLabel: 'Core CS',
    description: 'Academic CS foundations underpinning system design and applied ML.',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'OOP', projects: ['myonez', 'voluntree'] },
      { name: 'DBMS', projects: ['myonez', 'voluntree'] },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'Machine & Deep Learning', projects: ['capsileaf'] },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'University of Asia Pacific',
    location: 'Dhaka, Bangladesh',
    period: 'Jan 2023 – Dec 2026',
  },
];

export const REFERENCE = {
  name: 'Sadia Jahangir Safa',
  role: 'Assistant Professor, Dept. of CSE',
  institution: 'University of Asia Pacific (UAP)',
  relation: 'Thesis Supervisor',
  phone: '+880-1533-302053',
  phoneHref: '+8801533302053',
};

export const PLAIN_TEXT_CV = `MD. SADAT SAMIN
Software Engineer | Software Developer
+880-1627-325277 | md.sadatsamin@gmail.com | Dhaka, Bangladesh
GitHub: https://github.com/iamsadattt
Portfolio: ${PROFILE.portfolio}

SUMMARY
${PROFILE.summary} ${PROFILE.motivation}

TECHNICAL SKILLS
${SKILL_GROUPS.map((g) => `${g.label}: ${g.skills.map((s) => s.name).join(', ')}`).join('\n')}

EXPERIENCE
Backend Developer Intern — Eutropia IT (Dhaka, Bangladesh) | Aug 2026 – Dec 2026
${EXPERIENCE[0].highlights.map((h) => `- ${h}`).join('\n')}

PROJECTS
${PROJECTS.filter((p) => p.id !== 'capsileaf')
  .map(
    (p) =>
      `${p.title} – ${p.subtitle} (${p.context})\nStack: ${p.stack.join(', ')}\n${p.highlights
        .map((h) => `- ${h}`)
        .join('\n')}\nLinks: ${p.links.map((l) => `${l.label}: ${l.href}`).join(' | ')}`
  )
  .join('\n\n')}

EDUCATION
B.Sc. in CSE — University of Asia Pacific, Dhaka (2023 – 2026) | CGPA: 3.10/4.00
HSC (Science) — President Professor Dr. Iajuddin Ahmed Residential Model School and College, Dhaka (2021) | GPA: 4.67/5.00
SSC (Science) — Ichhapura Government Model High School, Dhaka (2019) | GPA: 4.61/5.00

REFERENCE
${REFERENCE.name}, ${REFERENCE.role}, ${REFERENCE.institution} (${REFERENCE.relation}) · ${REFERENCE.phone}
`;
