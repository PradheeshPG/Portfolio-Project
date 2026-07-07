# Siddarth V — Portfolio

A cinematic, Sanji-inspired portfolio for a Data Analyst / AI & Data Science engineer. Black-suit dark backgrounds with golden amber as the dominant color and Diable Jambe flame orange as the glow accent.

**Card-based navigation:** the site is not one long scroll — each section is its own page, switched through the floating bottom dock. Only one page is visible (and readable) at a time, with animated blur-fade transitions between them. The current page syncs to the URL hash (`#projects`, `#contact`, …).

## Tech Stack

- **React 19 + TypeScript** on **Vite**
- **Tailwind CSS v4** (CSS-first theme tokens in `src/index.css`)
- **Framer Motion** — page transitions, dock, tilt cards, counters, typing hero
- **Lucide React** icons · **shadcn-style** UI primitives (`src/components/ui`)

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Editing content

Everything shown on the site — name, roles, experience, projects, skills, education, certifications, contact links — lives in **`src/data/resume.ts`**. Edit that one file to update the portfolio.

> **Note:** the LinkedIn URL in `resume.ts` is a best guess (`linkedin.com/in/siddarth-vimalraj`) — verify it matches the actual profile slug.

- Downloadable resume: `public/Siddarth_Resume.pdf` — replace the file to update the Download CV button.
- Hero photo: `src/assets/sid.jpeg` — swap the file (and tweak the `object-[22%_28%]` crop position in `Hero.tsx` if needed).

## Structure

```
src/
├── data/
│   ├── resume.ts           # ← all portfolio content
│   └── pages.ts            # page registry (ids, labels, dock icons)
├── components/
│   ├── ui/                 # shadcn-style Button / Badge / Card
│   ├── sections/           # one component per page
│   ├── Dock.tsx            # floating bottom dock navigation
│   ├── TopBar.tsx          # brand + social links
│   ├── MouseGlow.tsx       # golden spotlight trailing the pointer (native cursor kept)
│   ├── ClickSpark.tsx      # flame-burst animation on every click
│   ├── ParticleField.tsx   # canvas ember particles (hero)
│   ├── TiltCard.tsx        # 3D tilt + glare cards
│   └── ...
├── hooks/                  # typewriter
└── lib/                    # cn(), shared animation variants
```
