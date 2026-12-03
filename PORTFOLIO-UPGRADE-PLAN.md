# Portfolio Upgrade — Five-Stage Execution Plan

Complete stages in order. Do not start a later stage until the current stage is implemented, checked, and recorded.

## Stage 1 — Main anime character
- [ ] Replace sailor-style girl artwork with one original male anime guide.
- [ ] Establish consistent face, dark violet hair, headphones, black/purple hoodie, trousers, and footwear.
- [ ] Preserve pose API, six Ritu colour variations, hero stage, roaming guide, magic effects, and reduced-motion support.
- [x] Add/adjust character regression tests and pass CI (GitHub Actions CI run #120: success).
- [ ] Review preview before merge.

## Stage 2 — Website visual system
- [x] Refine hero hierarchy, typography, responsive spacing, character stage framing, and glass borders.
- [x] Preserve season + Ritu behaviour and existing content order in the implementation.
- [ ] Check desktop and mobile screenshots and confirm visual polish.

## Stage 3 — Profile and resume accuracy
- [ ] Complete the audit of education, qualifications, RAC skills, certificates, experience, and contact links.
- [x] Correct the B.A. year to 2nd year and remove the unsupported institute placeholder from ITI.
- [x] Remove unverified employment duration and keep the role/company wording consistent.
- [x] Add the verified GitHub profile link and remove the placeholder LinkedIn entry.
- [ ] Verify remaining public links and project destinations.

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
- 2026-12-03: Stage 1 regression test added for the male guide; GitHub Actions CI run #120 completed successfully. Final realistic 3D character asset and visual preview review remain pending.

- 2026-12-03: Stage 2 visual-system changes committed on `stage-2-visual-system`; Vercel preview reached READY. CI and desktop/mobile visual review remain pending. PR #4 is stacked on PR #3.

- 2026-12-03: Added the user's confirmed interests (AI, website building, AI tools, BGMI, and chess) to the Person section data on `stage-3-interests-hobbies`. This is a content update only; the full Stage 3 profile/resume audit remains pending.

- 2026-12-03: Stage 3 accuracy pass removed the unsupported employment duration. Follow-up review also fixed stale duration references in the hero and experience cards, which otherwise displayed undefined values. Added the known GitHub profile link and removed the unverified LinkedIn placeholder. Full Stage 3 audit and link verification remain pending.

- 2026-12-03: Additional Stage 3 pass corrected B.A. year to 2nd year, removed an unverified generic ITI institute label, corrected the live project title to ExamPrep, updated stale resume regression assertions, and changed the four skill groups to a balanced 2x2 / 4-column responsive layout. Latest branch commits are saved; CI is not configured to run for PRs targeting stacked feature branches (workflow only targets `main`).
