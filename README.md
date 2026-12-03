# Subhash — Digital Portfolio

A cinematic, responsive portfolio with animated backgrounds for the six ritus, project cards, skills, training, and contact information.

## Features

- Colour theme, background, cards and character outfit follow the ritu (Vasant, Grishma, Varsha, Sharad, Hemant, Shishir), with manual override
- Live India date and time, the four seasons, today’s festival and upcoming days
- Every ritu has its own card design (blossom, sunshine, rain, autumn leaves, frost, snow); cards tilt, bloom and burst on touch
- Original anime-style SVG character that roams the screen: it runs, jumps, flies, dances, naps, casts magic on cards and “repairs” them
- The roaming pauses for reduced motion, sits aside while someone types, and can be hidden
- Guide mode: the character explains each section and leads a step-by-step tour
- Animated scenes with their own scenery, and a light or colour burst on festival days
- Expandable About, Qualification and Certificate cards
- Project filters and detail dialogs
- Responsive navigation, keyboard support and reduced-motion support

## Editing content

Character art is in `src/components/portfolio/character/` (`poses.ts` for poses, `acts.ts` for what it does, `engine.ts` for movement). Card artwork is in `public/cards/`, styled by `src/cards.css`.

All content is in `src/components/portfolio/data.ts`; the guide’s lines are in `src/components/portfolio/guide/script.ts`. Add a project, qualification or certificate by adding an object to its list. Optional fields (`year`, `completedOn`, `certificateId`, `verifyUrl`, `links`) appear on the site only when filled in.

Festival dates live in `src/components/portfolio/calendar/festivals.ts`. Fixed days repeat every year; moving festivals are listed up to the end of 2027, so add each new year from an official holiday list or panchang.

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
