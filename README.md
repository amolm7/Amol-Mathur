# Amol Mathur — Portfolio

Personal portfolio site. Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All copy lives in `src/data/` — you shouldn't need to touch any component to update text:

- `src/data/profile.ts` — name, tagline, socials, resume link, headshot
- `src/data/projects.ts` — project cards
- `src/data/experience.ts` — experience timeline
- `src/data/skills.ts` — skills by category

## Before you deploy

- [x] Resume PDF at `public/resume/resume.pdf`
- [x] Headshot at `public/headshot/headshot.png`
- [ ] Replace the `"#"` placeholder `githubUrl`/`demoUrl` values in `src/data/projects.ts` with real repo/demo links
- [ ] Drop project screenshots/GIFs in `public/projects/` and set `imageSrc: "/projects/<file>"` on the matching entry in `src/data/projects.ts` — replaces the emoji/gradient placeholder automatically
- [ ] Double check `src/data/experience.ts` ordering if you add more roles — entries display in array order, not auto-sorted by date

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com/new) (zero-config, auto-detected as Next.js), or deploy directly with `npx vercel`. No environment variables required.
