# Portfolio — React + Vite version

Rebuilt in React, matching the platforms behind the reference link
(https://chaitanyachawda2-afk.github.io/portfolio/).

## What the reference actually uses

Checked live on 2026-12-29:

- **Hosting:** GitHub Pages (`*.github.io/portfolio/`, matching public repo)
- **Framework:** none — it is one self-contained `index.html` of plain
  HTML/CSS/JavaScript (no React, Vite, Tailwind, GSAP or CDN scripts)
- **Fonts:** Google Fonts — Archivo, Geist, Geist Mono, Caveat
- **Effects:** hand-rolled `<canvas>` hero, IntersectionObserver
  scroll-reveals, CSS keyframes, `prefers-reduced-motion` support
- **Links:** LinkedIn, Behance, email, résumé PDF in the same repo

So this project is the proper React equivalent of that setup:

| Reference | This project |
|---|---|
| Plain HTML/CSS/JS in one file | React components + plain CSS variables |
| Inline `<script>` canvas hero | `src/components/Hero.jsx` (canvas + `useRef`/`useEffect`) |
| IntersectionObserver reveals | `src/components/Reveal.jsx` |
| Google Fonts | Same fonts, loaded in `index.html` |
| GitHub Pages, no build step | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) |
| — | Vite as the dev server / bundler |

## Run it in VS Code

1. Unzip `portfolio-react.zip`
2. VS Code → **File → Open Folder…** → select `portfolio-react`
3. If you cloned this from GitHub, `index.html` is already included — skip
   to step 4. If you unzipped the download and `index.html` is missing,
   create it: **New File** → name it `index.html` in the top level of the
   folder, and paste this in:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Portfolio — built with React and Vite, hosted on GitHub Pages." />
    <meta name="theme-color" content="#100e0b" />
    <title>Sayan | Portfolio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Caveat:wght@600&family=Geist:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

4. Open the terminal in VS Code (**Terminal → New Terminal**) and run:

```bash
npm install
npm run dev
```

5. Open the local URL Vite prints (usually http://localhost:5173)

You need Node.js installed first: https://nodejs.org (LTS version).

## Animations included

- Intro sequence: your name's letters rise one by one with a progress
  bar, then the panel slides away (Skip button included)
- Interactive dotted-letter hero canvas: points form your initial,
  scatter from the pointer and spring back; starfield behind it
- Staggered hero entrance, scroll-reveal sections with cascading cards
- Infinite marquee strip (pauses on hover), scroll progress bar,
  soft cursor glow, animated nav underlines
- Project cards: filter entrance animation + 3D pointer tilt
- `prefers-reduced-motion` is respected throughout

## Make it yours

Edit **one file**: `src/data/content.js`

- Your name, role, city, headline, email and social links
- Your story chapters, projects (with categories for the filter buttons)
- Your skill groups

Design colours and fonts: top of `src/index.css`.
Page title and font links: `index.html`.

To add a résumé: put `resume.pdf` in a new `public/` folder and set
`resumeUrl: "resume.pdf"` in `src/data/content.js`.

To add project screenshots: put images in `public/images/` and reference
them from your project entries, or replace the coloured
`.project-media` block in `src/components/Sections.jsx` with an `<img>`.

## Put it online (GitHub Pages, same as the reference)

1. Create a GitHub repo named `portfolio`
2. Push this folder to it:

```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

3. On GitHub: repo → **Settings → Pages** → Source: **GitHub Actions**
4. Every push to `main` now builds and deploys automatically to
   `https://YOUR-USERNAME.github.io/portfolio/`

`vite.config.js` already sets `base: "./"` so asset paths work under the
`/portfolio/` sub-path.

## Project structure

```
portfolio-react/
├── index.html                  ← page shell + Google Fonts
├── package.json                ← React + Vite dependencies
├── vite.config.js
├── .github/workflows/deploy.yml ← GitHub Pages deployment
└── src/
    ├── main.jsx                ← React entry point
    ├── App.jsx                 ← page layout
    ├── index.css               ← design system + all styles
    ├── data/content.js         ← ★ EDIT THIS: all your content
    └── components/
        ├── Intro.jsx           ← opening name animation
        ├── Nav.jsx             ← pill nav + live IST clock
        ├── Hero.jsx            ← canvas starfield hero
        ├── Sections.jsx        ← how I work / story / work / skills / footer
        └── Reveal.jsx          ← scroll-reveal wrapper
```
