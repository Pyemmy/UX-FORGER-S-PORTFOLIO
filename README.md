# The UX Forger — portfolio of Owoade Opeyemi

Product Designer & Design Engineer. Live at **[uxforger.live](https://uxforger.live)**.

React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Motion. The page is pre-rendered to static HTML at build time
and hydrated in the browser, so content appears instantly and is readable by search engines and link previews.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + pre-render → dist/
npm run preview    # serve dist/ on http://localhost:4173
npm run lint       # type-check
```

## Deploy (Vercel or Netlify)

- Build command: `npm run build`
- Output directory: `dist`
- No environment variables are needed.

## Edit content

Almost everything you'd want to change is in **`src/data/portfolioData.ts`**:

| What | Constant |
|------|----------|
| Name, email, links, availability, CV path | `PERSONAL_INFO` |
| Projects and case studies | `PROJECTS` |
| "What I work on" | `CAPABILITIES` |
| Career bricks | `BRICK_COMPANIES` |
| Résumé experience / education / certificates / awards | `EXPERIENCES`, `EDUCATION_LIST`, `CERTIFICATES`, `AWARDS_LIST` |
| Testimonials | `TESTIMONIALS` (supports optional `photo` and `link`) |
| Photo book chapters | `BOOK_CHAPTERS` |
| Life off the keyboard | `BEYOND_WORK_ITEMS` |

`CONTENT_REVIEW.md` lists the numbers and claims still waiting for your confirmation.

### Add or replace a project screenshot

1. Export the image at about **1600 px wide** as **WebP** (Squoosh, Figma export, or `cwebp`).
2. Save it as `public/assets/projects/<slug>.webp` (e.g. `vale.webp`).
3. Set `mockupImage: '/assets/projects/<slug>.webp'` on that project. Optional extra screens go in `gallery`.
4. Run `python3 scripts/generate-image-sizes.py` (needs Pillow). It records the image size so the page
   doesn't jump while it loads.

If an image is missing, the card shows a designed placeholder poster instead of a broken image.

### Project videos (the playing prototypes)

Each project's `video` field (`clip('<name>', '<tint>')` in `portfolioData.ts`) points at
`public/assets/projects/videos/<name>.mp4` and `<name>-poster.webp`. The tile and the case-study hero play it
muted and looped, only while on screen; reduced-motion visitors see the poster.

The videos are rendered from the real screens, not screen-recorded:

1. Export the screens from Figma as PNG into a folder per project, e.g. `screens/habita/01-splash.png`
   (phones at 1x, desktop pages 1280 px wide; tall pages are fine, they scroll).
2. Add or edit that project's steps in `scripts/project-videos/drive.cjs`: the order of screens, where each tap
   lands and how far to scroll.
3. Run `node scripts/project-videos/drive.cjs screens public/assets/projects/videos habita`
   (needs Playwright and ffmpeg).

Live products (QualityHub, Vale, FORGE AI) are recorded from the real site instead, with a drawn cursor, and
placed in the same browser frame: edit the clicks in `scripts/project-videos/record-live.cjs`, then run
`node scripts/project-videos/record-live.cjs public/assets/projects/videos forge-ai`.

Keep the tint in `clip()` the same as the `bg` used to render that video, so the tile and video match.

### Which projects show where

- Home shows six projects: the slugs in `FEATURED_SLUGS` in `portfolioData.ts`. Change the list to swap them.
- **View all projects** opens the projects page (`#projects`) with every project, in `ORDER`.
- Its categories come from each project's `kind` (Mobile app, Website or Web app) and `hackathon: true`.

### Visitor notes wall ("Leave your mark")

Notes are stored by the serverless function in `api/notes.ts` using Upstash Redis.

1. In Vercel → your project → Storage, add **Upstash for Redis** (free tier). It sets `KV_REST_API_URL`
   and `KV_REST_API_TOKEN` automatically.
2. Optional: add a `NOTES_ADMIN_TOKEN` env var to remove notes:
   `curl -X DELETE https://uxforger.live/api/notes -H "x-admin-token: <token>" -d '{"id":"<note id>"}'`
3. Redeploy. Until storage is connected, the wall works in "preview mode" (notes stay on the visitor's device).

Built-in moderation: 140-character limit, no links, 3 notes per minute per visitor.

### Replace the CV

Overwrite `public/Owoade_Opeyemi_CV.pdf` (or change `cvPdfUrl` / `cvFileName` in `PERSONAL_INFO`).

## Project structure

```
src/
  App.tsx                    page composition, deep links (#projects, #work/<slug>), overlays
  entry-server.tsx           build-time pre-render entry
  data/portfolioData.ts      all content
  data/imageSizes.ts         generated image dimensions
  components/
    layout/SiteHeader.tsx    nav, scroll-spy, progress bar, sound toggle, morphing menu icon
    sections/                Hero, Work, Capabilities, About, Playground, ContactFooter
    ui/                      SectionHeader, Reveal, Toast (+ copy helper), SmartImage
    FullScreenCaseStudy.tsx  case-study overlay (lazy-loaded)
    ResumeModal.tsx          résumé overlay (lazy-loaded)
    ProjectTile.tsx          one project tile: the playing prototype and one caption line
    ProjectsPage.tsx         all-projects page with categories (lazy-loaded)
    ProjectVideo.tsx         lazy, on-screen-only prototype video
    NotesWall.tsx            "Leave your mark" visitor notes wall
    FooterBalloons.tsx       poppable balloons in the footer
    InteractivePhotoBook.tsx, CompanyBricks.tsx, TestimonialCarousel.tsx,
    InteractiveChatPhone.tsx, MascotBuddies.tsx
  hooks/                     useFocusTrap, useScrollLock, useScrollSpy, useSoundMuted
  utils/                     motion presets, colour contrast helper, Web Audio sounds
api/notes.ts                 Vercel Function for the notes wall
public/assets/projects       project mockups, screens and full-page captures (WebP)
public/assets/photos         personal photos (WebP)
scripts/                     prerender.mjs, generate-image-sizes.py
source-assets/               original full-size images (not deployed)
design-references/           other designers' portfolios used as inspiration (not deployed — don't publish)
```

## Design system

Tokens live in `src/index.css` under `@theme` (colours, fonts, shadows). Bright brand colours (`sun`, `coral`,
`cobalt`, `mint`, `lavender`) are for large shapes. Their `*-ink` versions are the WCAG-AA-safe shades for
small text. Motion presets (springs, eases, reveal variants) are in `src/utils/motion.ts`. Everything respects
`prefers-reduced-motion`.

## Quality bar (Lighthouse, Dec 2026 build)

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 95 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |
