# Subhash — Digital Portfolio

A cinematic, responsive portfolio with seasonal animated backgrounds (Summer, Winter, Rain, and Auto), project cards, skills, training, and contact information.

## Features

- Colour theme, background and character outfit follow the season (India calendar), with manual override
- Original anime-style SVG character with pointer tracking, waving and scroll-driven walking
- Guide mode: the character explains each section and leads a step-by-step tour
- Animated snow, rain and summer scenes with their own scenery
- Expandable About, Qualification and Certificate cards
- Project filters and detail dialogs
- Responsive navigation, keyboard support and reduced-motion support

## Editing content

All content is in `src/components/portfolio/data.ts`; the guide’s lines are in `src/components/portfolio/guide/script.ts`. Add a project, qualification or certificate by adding an object to its list. Optional fields (`year`, `completedOn`, `certificateId`, `verifyUrl`, `links`) appear on the site only when filled in.

## Contact form
The form saves to Supabase. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the hosting environment and apply the migration in `supabase/migrations/`. Without them the form asks visitors to email directly.

## Tech Stack

React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS, shadcn/ui components, Vitest.

## Run locally

Requires Node.js 20+ (recommended current LTS).

```bash
git clone https://github.com/subhashbhagdiya-alt/subhash-portfolio.git
cd subhash-portfolio
npm install
npm run dev
```

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — lint
- `npm run test` — test suite

## License

MIT. See [LICENSE](./LICENSE).

Built by Subhash.
