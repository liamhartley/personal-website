# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start        # Start dev server at http://localhost:3000
npm run build    # Production build to /build
npm test         # Run tests in watch mode
npm test -- --watchAll=false  # Run tests once (CI mode)
```

There is no linting command configured beyond the default Create React App ESLint rules (react-app preset), which run automatically during `npm start` and `npm run build`.

## Architecture

This is a **Create React App** personal website using React 18, React Router v6, and plain JavaScript (no TypeScript). There are no UI component libraries — all styling is hand-written.

### Routing

All routes are declared in `src/App.js`. The publicly navigable pages are `/`, `/about`, and `/writing`. The routes `/football`, `/hireme`, `/bettingguide`, and `/datadrivendecisions` are legacy pages that exist in the router but are not linked from the main navigation.

### Styling

All CSS lives in a single file: `src/App.css`. There are no CSS modules or per-component stylesheets. Class names use underscore convention (`thesis_block`, `about_header`, `index_image`). The `.line` class renders the site's characteristic thick black horizontal rule dividers.

### Component pattern

The three main pages (Home, About, Writing) share a consistent structure:

1. Import and render `<Header />` at the top
2. A `.line` divider
3. Page content
4. A `.line` divider
5. `<Footer>` containing `<SocialIcons />`

The legacy pages (Football, HireMe, BettingGuide, DataDrivenDecisions) do **not** use the shared `Header` component — they each render their own inline header and navigation `<div>` with a different set of links.

### Key components

- **`Header.js`** — Sticky top nav with desktop links and a burger menu for mobile. The mobile menu animates via CSS class toggling (`active`). Only links to `/about`, `/writing`, and the external `systematicsports.co.uk`.
- **`SocialIcons.js`** — Reusable row of inline SVG social icons (GitHub, LinkedIn, Instagram, YouTube, TikTok, Medium, Systematic Sports). Used in page footers.
- **`Writing.js`** — The most complex component. Articles are hardcoded as a JavaScript array with `tagMapping` for category normalisation. Client-side filtering uses `useState`. Adding a new article means appending to the `articles` array; updating categories means updating `tagMapping`.

### Static assets

Images are served from `public/images/` and referenced in JSX as `/images/filename.png` (no import needed — CRA serves the `public/` directory at the root).
