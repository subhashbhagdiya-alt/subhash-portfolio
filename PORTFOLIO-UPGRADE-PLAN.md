# Portfolio Upgrade — Five-Stage Execution Plan

Complete stages in order. Do not start a later stage until the current stage is implemented, checked, and recorded.

## Stage 1 — Main anime character
- [ ] Replace sailor-style girl artwork with one original male anime guide.
- [ ] Establish consistent face, dark violet hair, headphones, black/purple hoodie, trousers, and footwear.
- [ ] Preserve pose API, six Ritu colour variations, hero stage, roaming guide, magic effects, and reduced-motion support.
- [ ] Add/adjust character regression tests and pass CI.
- [ ] Review preview before merge.

## Stage 2 — Website visual system
- [x] Refine hero hierarchy, typography, responsive spacing, character stage framing, and glass borders.
- [x] Preserve season + Ritu behaviour and existing content order in the implementation.
- [ ] Check desktop and mobile screenshots and confirm visual polish.

## Stage 3 — Profile and resume accuracy
- [ ] Complete the audit of education, qualifications, RAC skills, certificates, experience, and contact links.
- [x] Remove unverified employment duration and keep the role/company wording consistent.
- [ ] Verify public links and project destinations.

## Stage 4 — Mobile and performance
- [ ] Profile animation, scrolling, touch interactions, and rendering on mobile.
- [ ] Respect prefers-reduced-motion and low-power devices.
- [ ] Optimize only where measurements justify changes.

## Stage 5 — Quality, security, and release
- [ ] Review contact form, Supabase policies, spam protection, SEO, and accessibility.
- [ ] Run ESLint, Vitest, and Vite production build.
- [ ] Verify Vercel preview and production deployment.
- [ ] Record evidence and completion status.

## Execution log
- 2026-12-03: Approved plan recorded on branch `stage-1-male-anime-character`. Stage 1 implementation started.

- 2026-12-03: Stage 2 visual-system changes committed on `stage-2-visual-system`; Vercel preview reached READY. CI and desktop/mobile visual review remain pending. PR #4 is stacked on PR #3.

- 2026-12-03: Added the user's confirmed interests (AI, website building, AI tools, BGMI, and chess) to the Person section data on `stage-3-interests-hobbies`. This is a content update only; the full Stage 3 profile/resume audit remains pending.

- 2026-12-03: Stage 3 accuracy pass removed the unsupported '1 year' employment-duration claim from the resume summary, About intro, Experience entry, and journey timeline. B.A. remains listed as 3rd year; full Stage 3 audit and link verification are still pending.
