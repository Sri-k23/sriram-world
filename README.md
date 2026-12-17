# Sriram's World

A playable design portfolio: walk an isometric island and open each place to see part of the portfolio. Recruiters can skip straight to a plain page with the same content.

Built with React, TypeScript, Vite, React Three Fiber and Zustand.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/
```
No environment variables are needed.

## Edit content
All copy lives in **`src/content.ts`** (profile, projects, experience, testimonials, contact). Edit text there, not in components.
- A line that starts with `TODO:` shows on the site as a yellow placeholder until you replace it.
- `featured: true` plus a `caseStudy` gives a project a full case-study page. `comingSoon: true` shows a locked card.
- Places (names, colours, map positions) live in `src/places.ts`.

## Add files
- Resume: `public/resume.pdf`. Until it exists, the button reads "Resume coming soon".
- Case-study images: the paths in `content.ts`, e.g. `public/projects/freemium-portal/cover.png`. Missing images show a striped placeholder.
- The site checks which of these files exist at build time, so restart `npm run dev` after adding one.

## Links
- `/` opens the game world.
- `/#projects`, `/#about`, `/#experience`, `/#testimonials`, `/#contact` open the portfolio page at that section.
- `/#projects/freemium-portal` and `/#projects/detour` open a case study directly.

## Deploy (Vercel CLI)
```bash
npx vercel login
npx vercel --prod
```
