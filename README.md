# Portfolio OS — Linux Mint Edition

A personal portfolio styled as a Linux Mint (Cinnamon) desktop: boot sequence,
post-boot lock screen, draggable windows, desktop icons, animated wallpaper,
right-click menu, dock Control Center, and a working mini terminal. Falls back
to a simple home-screen layout on mobile.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

This outputs static files to `dist/`, which you can deploy anywhere that
serves static sites (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

## Making it yours

Almost everything lives in `src/App.jsx`. At the top of the file:

- **`PROFILE`** — your name, title, bio, location, email
- **`PROJECTS`** — project summaries, technology tags, case-study challenge,
  approach, illustrative workflow steps, highlights, and optional
  live/repository links. Replace illustrative previews with verified product
  screenshots when available.
- **`SKILL_CATEGORIES`** — grouped skill summaries shown in About and Resume
- **`ACHIEVEMENTS`** — session-only exploration rewards and their descriptions

Also worth editing:

- **Resume window** (`AppContent`, `app === "resume"`) and
  `public/donnelly-nyagoha-amaitsa-cv.html` — keep the on-screen and printable
  CV versions in sync. The HTML CV can be downloaded or printed/saved as PDF.
- **Contact links** — update `PROFILE.email`, `GITHUB_URL`, and `LINKEDIN_URL`
- **Terminal commands** (`Terminal` component's `run` function) — add or
  change commands as you like
- **Favicon** — `public/favicon.svg`
- **Page title / meta description** — `index.html`

## Notes

- Icons are from [lucide-react](https://lucide.dev/)
- Font is [Ubuntu](https://fonts.google.com/specimen/Ubuntu) via Google Fonts,
  loaded in `src/index.css`
- Window dragging and resizing use browser pointer events (no external drag
  library), so there are no extra runtime dependencies beyond React and
  lucide-react
- On screens narrower than 720px, the desktop UI is replaced by
  `MobileHome`, a simplified tap-to-open home screen
- The fourth desktop wallpaper is Arcade: its ambient glow follows the pointer
  and empty-desktop clicks produce a brief pixel burst. Motion is disabled for
  reduced-motion preferences; the mobile home screen remains static.
- Project case studies intentionally avoid fabricated metrics; add verified
  outcomes and real screenshots when those assets are available

## Deploying

**Vercel / Netlify:** connect the repo, build command `npm run build`,
output directory `dist`.

**GitHub Pages:** run `npm run build`, then push the contents of `dist/`
to a `gh-pages` branch (or use an action like
`peaceiris/actions-gh-pages`). You may need to set `base` in
`vite.config.js` to your repo name if deploying to a project page.
