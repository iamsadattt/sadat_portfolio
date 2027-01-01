# Md. Sadat Samin — Portfolio

Personal software engineering portfolio built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Balanced Two-Column Hero** with portrait frame, quick copy contact actions, and printable CV access
- **Filterable Projects** with interactive architecture walkthroughs:
  - **MyoneZ** — Email OTP → Rotating JWT → Celery/Redis → Expo Push notification flow
  - **Alvix Portal** — 3-role Expo Android portal (`Super Admin`, `Admin`, `Applicant`) & rotating token refresh simulator
  - **VolunTree** — Multi-role RBAC switcher (`Volunteer`, `NGO`, `Admin`) and simulated certificate approval gate
  - **CapsiLeaf** — `OpenCV` → `ResNet50` → Top-3 output pipeline explorer (`91.98%` test accuracy across `18` cultivars)
- **Case Study Slide-Over Drawer** with system architecture breakdown and Prev/Next navigation
- **Cross-Linked Skills Matrix** highlighting which projects use each technology
- **Dark / Light Theme**, **`Ctrl+K` / `⌘K` Command Palette**, **Printable A4 CV Modal**, and honest `mailto:` / clipboard contact draft composer

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build dist/
npm run preview  # Preview the production build
```

*(On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.)*

## Deploying

`vite.config.ts` sets `base: './'`, so the built `dist/` folder deploys directly to **Vercel** or **GitHub Pages**.

To update your profile photo, replace `src/assets/profile.jpg` (also supports `.jpeg`, `.png`, `.webp`).
