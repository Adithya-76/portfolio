# Adithya Tanam — Developer Portfolio

Production-grade, responsive developer portfolio for **Adithya Tanam** (3rd-year B.Tech CSE AI & ML student at IARE, Hyderabad; seeking Software Engineering internships and Java Full-Stack Developer roles).

## Tech Stack
- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (Dark-first engineering theme with Light-mode toggle)
- **Icons:** Lucide React
- **Visuals:** Custom theme-aware SVG architectural pipeline diagram

## Centralized Configuration
All profile links, project case studies, skills, education, and certifications are centralized in:
- `src/data/projects.ts`

You can swap individual GitHub repository URLs for **Sovereign Workbench**, **LexiScan**, and **DelivAI** anytime by updating `githubUrl` in `FLAGSHIP_PROJECTS`.

## Local Development
```bash
npm install
npm run dev
```

## Type-Check & Production Build
```bash
npm run build
```

## Deployment

### Vercel
1. Push this repository to GitHub (`Adithya-76`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
4. Click **Deploy**.

### GitHub Pages
1. In `vite.config.ts`, set `base: '/<repo-name>/'` (omit or keep `'/'` if deploying to `<username>.github.io`).
2. Run `npm run build` and publish the `dist/` directory via `gh-pages` or GitHub Actions (`actions/deploy-pages`).
