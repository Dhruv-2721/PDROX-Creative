# PD ROCKS Creative

Editorial black-and-gold 3D portfolio website for **PD ROCKS Creative** — *"We Make Ideas Impossible to Ignore."*

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **Framer Motion** (masked kinetic typography, scroll reveals, transitions)
- **Three.js** / **React Three Fiber** / **Drei** (lazy-loaded interactive metallic gold & obsidian sculpture)
- **Lucide React** icons

## Sections

- **Hero** — Monumental condensed display typography (`Barlow Condensed` + `Cormorant Garamond`), seamless metallic gold monogram emblem, CTAs, and interactive 3D sculpture plate
- **Selected Works** — Asymmetric editorial gallery featuring 6 fictional concept projects (`AURELIA`, `BREW THEORY`, `ASTER ESTATES`, `VELOCITY`, `PUREVA`, `NEXBYTE`), category filters, custom `VIEW PROJECT` cursor, and native `<dialog>` case-study presentations
- **From Sketch to Live** — Interactive wireframe-to-final-render comparison slider and 4-stage scroll-linked process timeline
- **Visual Showreel** — Full-width cinematic parallax strip
- **Services** — Expandable typography-driven list across 8 creative disciplines
- **About** — Studio philosophy and emblem showcase
- **Contact & Footer** — Validated inquiry form (demo mode; connect Formspree/Resend/backend for live delivery), editable contact links, floating chapter dock, and minimal footer

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Netlify)

Configured via `netlify.toml` and `public/_redirects` with `npm run build` publishing `dist/`.
