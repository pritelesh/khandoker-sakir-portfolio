# Khandoker Sakir Hussain — Executive Portfolio

A corporate-modern personal portfolio for **Khandoker Sakir Hussain** — IT Service Management, IT Operations, and Partner & Procurement Operations professional. Built with React, Vite, Tailwind CSS v4, and Lucide icons.

## Highlights

- **Executive Soft UI direction** — a refined neumorphic (tactile) design system: cool alabaster light mode by default (`#E6E9EF`), soft dark mode (`#212529`), dual soft shadows instead of hard borders or glows, generous card padding, and a restrained corporate-orange accent used only for active states, dots, and key highlights.
- **Light / dark theme toggle** — a tactile neumorphic switch (knob slides across a recessed track) with an animated circular reveal where the View Transitions API is supported, a graceful fallback, `localStorage` persistence, and a no-flash inline boot script.
- **Floating navbar** — a raised soft bar with pill links (active link is pressed with an orange dot), a scroll-progress bar, and a CV download button.
- **Responsive, mobile-first layout** — an off-canvas mobile navigation drawer (raised pill links, focus trap, Escape to close, scroll lock, inert background), fluid type, and layout checks from 320px through 1920px.
- **Complete single-page narrative** — Hero with three raised KPI cards (12+ Years, 9+ Years at bKash, Oracle ERP), About & Core Competencies (five raised cards with pressed icon wells), Professional Experience (recessed timeline track with raised nodes and expandable raised panels), Key Projects & Recognition (raised cards with pressed year badges), Education, Tools & Languages, Contact (pressed input wells + raised submit button), and Footer.
- **Recognition & credentials at a glance** — award-badged project cards plus a two-column education, tools, and languages layout.
- **Contact without a backend** — direct contact cards with one-tap copy-to-clipboard (Location, Phone, Email, LinkedIn) and a validated Name / Email / Subject / Message form that hands off to the visitor's email app via `mailto:` and confirms with an accessible, theme-aware toast. Nothing is stored or sent by the site itself.
- **Motion with restraint** — smooth anchor scrolling (with scroll-margin offset for the floating bar) and fade-in-up section reveals via `IntersectionObserver`, with full `prefers-reduced-motion` support.
- **Working downloads** — a one-page A4 CV PDF and social share image are bundled in `public/` (see follow-ups below — both predate the latest content and redesign).
- **Accessibility** — skip link, semantic landmarks, visible focus states, ARIA labelling, a `role="switch"` theme toggle, reduced-motion support, and WCAG AA text contrast in both themes (headings ≥ 7:1, body copy ≥ 6.5:1, orange accent text/icon tone ≥ 4.5:1).
- **Self-hosted fonts** — Inter and Plus Jakarta Sans variable fonts via Fontsource, so no third-party font requests at runtime.

## Soft UI Design System

All surfaces share the exact same base colour in each theme, so depth comes purely from paired light/dark shadows. Tokens and component classes live in `src/index.css`.

| Token / utility | Light | Dark |
| --- | --- | --- |
| Base / surface (`--bg`) | `#E6E9EF` | `#212529` |
| Top-left highlight (`--shadow-light`) | `#FFFFFF` | `#2B3035` |
| Bottom-right depth (`--shadow-dark`) | `#C2C9D6` | `#171A1D` |
| Headings / body (`--text` / `--muted`) | `#1E293B` / `#475569` | `#F1F3F5` / `#ADB5BD` |
| Accent graphics / dots (`--accent`) | `#EA580C` | `#F97316` |
| Accent text & icons (`--accent-ink`) | `#B93F0B` | `#FB923C` |

- `.neu-raised` — convex card surface: `8px 8px 16px var(--shadow-dark), -8px -8px 16px var(--shadow-light)`, 20px radius (cards override to 24–28px).
- `.neu-raised-sm` — subtle raised surface for navbar/pills/buttons/tags: `4px 4px 8px` / `-4px -4px 8px`.
- `.neu-pressed` / `.neu-pressed-sm` — concave inset wells for inputs, icon wells, active nav links, timeline track, year badges: `inset 5px 5px 10px` / `inset -5px -5px 10px`.
- Buttons (`.btn`) transition from raised to pressed on `:active`, as do nav pills, the highlight toggles, copy buttons, and the theme switch.
- `.neu-groove` / `.groove-list` / `.neu-seam-l` — recessed hairline dividers that replace hard 1px borders.
- Accent graphics use `--accent` (`#EA580C` / `#F97316`); orange text and icons use the deeper `--accent-ink` so small text stays above WCAG AA contrast on the base colour.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties |
| Icons | Lucide React |
| Fonts | Inter Variable, Plus Jakarta Sans Variable (Fontsource) |
| Tooling | `playwright-core` for regenerating the CV PDF / OG image |

## Getting Started

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev
```

Open the printed local URL (normally `http://localhost:5173`).

```bash
npm run build     # production bundle in dist/
npm run preview   # preview the production build
```

## Customise Before Publishing

Most site copy lives in a single file:

- **`src/data/content.js`** — profile, navigation, about summary, five core competency cards, experience timeline, key projects & recognition, education, tools, languages, and contact copy.
- **`src/components/*`** — section layouts and animation wrappers.
- **`src/index.css`** — theme tokens, Soft UI surface utilities (`.neu-raised`, `.neu-raised-sm`, `.neu-pressed`, `.neu-pressed-sm`, grooves), component classes, and motion.
- **`cv/cv.html`** — editable source for the downloadable CV.
- **`public/Khandoker-Sakir-Hussain-CV.pdf`** — the file served by every **Download CV** button.
- **`public/og-image.png`** — social share preview (1200×630).
- **`index.html`** — metadata, theme boot script, and JSON-LD.

### Contact details and remaining follow-ups

The site contact details are live and defined once in `src/data/content.js` (`profile` and `contactMethods`) and mirrored in the JSON-LD block in `index.html`:

- **Email** — `kh.sakir@gmail.com` (also used by the contact form's `mailto:` handoff, the footer, and the mobile drawer)
- **Phone** — `+60 17 648 1160` (`tel:+60176481160`)
- **Location** — Kuala Lumpur, Malaysia
- **LinkedIn** — `https://linkedin.com/in/khandoker-sakir-hussain`

Still to review before publishing:

1. **Downloadable CV / OG image are out of date** — `cv/cv.html` and `public/Khandoker-Sakir-Hussain-CV.pdf` still reflect the earlier brief: they show the old placeholder email `hello@kshussain.com`, an older LinkedIn URL, and earlier role wording (and still use the previous dark, bordered styling rather than the Soft UI palette). `scripts/build-og.mjs` / `public/og-image.png` also carry earlier framing (e.g. the "Migrate · Control · Assure" chips) and the previous dark palette, but contain no contact details. Align them with the final content and design, then run `npm run build:cv` and `npm run build:og`.
2. **Contact form is a static handoff** — submitting a valid form opens the visitor's default email app with the subject and message pre-filled and addresses it to `kh.sakir@gmail.com`; the site does not send or store anything. If you want in-page delivery later, connect the form to a form service (Formspree, Web3Forms, Netlify Forms, etc.) in `src/components/Contact.jsx`.
3. **Canonical URL / OG image URL** — add your real domain in `index.html` and make `og:image` / `twitter:image` absolute URLs for best social preview support.

The experience timeline, key projects & recognition, education, tools, and languages now reflect the details supplied for the site. The Invoice Process Upgrade & Partner Meet Event card intentionally carries no year because none was provided; add a `year` value in `src/data/content.js` if you want one shown.

## Regenerating the CV and OG Image

Both scripts use a locally installed Chrome or Edge (set `CHROME_PATH` to override auto-detection).

```bash
npm run build:cv   # writes public/Khandoker-Sakir-Hussain-CV.pdf (one A4 page)
npm run build:og   # writes public/og-image.png (1200×630)
```

`build:cv` embeds the same Inter and Plus Jakarta Sans variable fonts used by the site, so the PDF stays self-contained. A preview screenshot can be produced with `CV_PREVIEW=1 npm run build:cv` (PowerShell: `$env:CV_PREVIEW='1'; npm run build:cv`).

## Project Structure

```text
.
├─ cv/
│  └─ cv.html                  # CV source (A4 print layout)
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png
│  └─ Khandoker-Sakir-Hussain-CV.pdf
├─ scripts/
│  ├─ build-cv.mjs
│  ├─ build-og.mjs
│  └─ chrome-path.mjs
├─ src/
│  ├─ components/              # Navbar, Hero, HeroVisual, About (profile + core competencies), Experience, Projects (key projects & recognition), EducationTools, Contact, Footer
│  ├─ data/content.js          # single source of truth for site content
│  ├─ hooks/useTheme.js        # persisted theme + View Transitions toggle
│  ├─ App.jsx
│  ├─ index.css                # Tailwind entry + design system
│  └─ main.jsx
├─ index.html
└─ vite.config.js
```

## Deployment

`npm run build` outputs a fully static site to `dist/`. Deploy it to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or an S3/CDN bucket). No environment variables or server runtime are required.

For single-page anchor navigation, no SPA rewrite rule is necessary — all navigation is hash-based on one page.
