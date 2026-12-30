# Khandoker Sakir Hussain — Executive Portfolio

A corporate-modern personal portfolio for **Khandoker Sakir Hussain** — IT Service Management, IT Operations, and Partner & Procurement Operations professional. Built with React, Vite, Tailwind CSS v4, and Lucide icons.

## Highlights

- **Executive visual direction** — deep slate/charcoal dark mode by default, crisp warm-light alternative, glassmorphism KPI cards, and restrained orange/amber highlights.
- **Dark / light theme toggle** — animated circular reveal where the View Transitions API is supported, with graceful fallback, `localStorage` persistence, and a no-flash inline boot script.
- **Responsive, mobile-first layout** — an off-canvas mobile navigation drawer (focus trap, Escape to close, scroll lock, inert background), fluid type, and layout checks from 320px through 1440px+.
- **Complete single-page narrative** — Hero, About & Core Competencies, Professional Experience (expandable timeline), Key Projects & Recognition, Education, Tools & Languages, Contact, and Footer.
- **Recognition & credentials at a glance** — award-badged project cards plus a two-column education, tools, and languages layout.
- **Contact without a backend** — direct contact cards with one-tap copy-to-clipboard (Location, Phone, Email, LinkedIn) and a validated Name / Email / Subject / Message form that hands off to the visitor's email app via `mailto:` and confirms with an accessible toast. Nothing is stored or sent by the site itself.
- **Motion with restraint** — smooth anchor scrolling and fade-in-up section reveals via `IntersectionObserver`, with full `prefers-reduced-motion` support.
- **Working downloads** — a one-page A4 CV PDF and social share image are bundled in `public/`.
- **Accessibility** — skip link, semantic landmarks, visible focus states, ARIA labelling, reduced-motion support, and a clean axe-core audit (0 WCAG A/AA violations on desktop and mobile in both themes).
- **Self-hosted fonts** — Inter and Plus Jakarta Sans variable fonts via Fontsource, so no third-party font requests at runtime.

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
- **`src/index.css`** — theme tokens, glass surfaces, buttons, and motion.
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

1. **Downloadable CV / OG image are out of date** — `cv/cv.html` and `public/Khandoker-Sakir-Hussain-CV.pdf` still reflect the earlier brief: they show the old placeholder email `hello@kshussain.com`, an older LinkedIn URL, and earlier role wording. `scripts/build-og.mjs` / `public/og-image.png` also carry earlier framing (e.g. the "Migrate · Control · Assure" chips) but contain no contact details. Align them with the final content, then run `npm run build:cv` and `npm run build:og`.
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
