# Tip Dalin — Developer Portfolio

A modern, animated personal portfolio built with **Next.js 16 (App Router)**, **TypeScript (strict)**, **Tailwind CSS 4**, and **Motion** (Framer Motion's successor). Dark/light themes, English/Korean language toggle, glassmorphism design system, and scroll-driven animations.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript (no emit)
npm run format     # Prettier
npm run build      # Production build
npm start          # Serve the production build
```

## Customizing content

All portfolio content is data-driven — you should rarely need to touch components:

| File                 | What it holds                                                    |
| -------------------- | ---------------------------------------------------------------- |
| `data/personal.ts`   | Name, title, bio, philosophy, interests, email, social links     |
| `data/skills.ts`     | Skill categories and technologies                                |
| `data/projects.ts`   | Project cards (title, description, tech, category, links, image) |
| `data/experience.ts` | Education / work / milestone timeline                            |
| `data/journey.ts`    | Development journey cards                                        |
| `data/ui.ts`         | UI labels and form strings (English + Korean)                    |
| `lib/site.ts`        | **Production URL** (used by metadata, sitemap, robots)           |

Every string is bilingual: `{ en: "...", ko: "..." }`.

### Placeholders to replace

- **`lib/site.ts`** — `siteUrl` (required before deploying; metadata/sitemap use it)
- **`data/personal.ts`** — email, social URLs, location
- **`public/profile.jpg`** — profile photo in About (square crop)
- **`public/gallery/`** — real activity photos for the "Activities & Moments" strip in About; add/remove entries in `data/gallery.ts` (src, alt, caption, tag)
- **`public/projects/`** — real project screenshots, ~16:10 works best (currently `apilens.png` and `insighthub.png`)
- **`public/resume.pdf`** — your real resume
- **`public/audio/jazz-sax-slow.wav`** — synthesized placeholder slow saxophone jazz loop (the navbar sound toggle plays it); replace with a licensed track and update `TRACK_SRC` in `components/layout/sound-toggle.tsx` if the filename changes
- **`data/projects.ts`** — real projects; set `github` / `demo` URLs (while `null`, cards show an honest "links coming soon" state)
- **`data/experience.ts`** — real education/work history (current entries are labeled samples)

### Contact form

The form validates input client-side and composes a `mailto:` draft — no email service is configured, and the UI says so honestly. To wire real delivery, POST the form data to a route handler or a service (Resend, Formspree, …) in `components/sections/contact.tsx` (`handleSubmit`).

### Design tokens

All colors, fonts, and shadows are CSS variables in `app/globals.css` (`:root` = dark, `[data-theme="light"]` = light), exposed to Tailwind via `@theme inline`. Change the palette in one place.

## Architecture

```text
app/              layout (fonts, metadata, theme script), page, sitemap, robots
components/
  layout/         navbar (scroll-spy), footer, scroll progress
  sections/       hero, about, skills, experience, projects, journey, contact
  ui/             glass card, button, badge, section heading, social icons
  animations/     reveal/stagger, magnetic hover, ambient background
  providers/      theme, locale (EN/KO), MotionConfig (reduced motion)
data/             all editable content
hooks/            useActiveSection (IntersectionObserver)
lib/              utils, site config
types/            content types
```

## Accessibility & performance notes

- Animations are `transform`/`opacity` only; `prefers-reduced-motion` is respected app-wide (`MotionConfig reducedMotion="user"`) and in CSS.
- Semantic landmarks, skip link, focus-visible rings, ARIA labels on icon buttons, modal focus management.
- Dark theme is the default; the toggle persists to `localStorage` with a no-flash inline script.

## Known advisory

`npm audit` reports a **moderate** `minimatch` advisory inside `@typescript-eslint` (dev-only lint tooling, not shipped to the browser). It resolves upstream when `eslint-config-next` bumps its `@typescript-eslint` majors.
