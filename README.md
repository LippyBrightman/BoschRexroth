# Zach Slater — personal portfolio site

Personal site for Zach Slater (zs828@bath.ac.uk). Built with Next.js 16 (App Router) and Tailwind CSS 4. Deployed on Vercel.

## What's here

- `app/` — Next.js routes
  - `/` — home (CV-driven hero, featured project, education, experience, skills)
  - `/portfolio` — project index
  - `/portfolio/bosch-rexroth` — case study, with the full interview deck embedded
- `public/decks/bosch-rexroth.html` — the original 1920×1080 React slide deck (11 slides), served as a static asset and embedded via iframe in the case study

## Local development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Deployment

Auto-deploys to Vercel on push to `main`.
