# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Vision
Version 3 (`/v3`) is the current work: a dark charcoal page where one laptop shows Akash's work on scroll, in the order mobile, web, backend, AI. It should not look like a typical AI-made site: no glassmorphism, no purple gradients, no card grids. The only glows are one light behind the laptop, one colour per topic, one slanted beam behind the education cards in the colour of the front card, and the light of the phone's screen in Contact in the colour of the hobby. Objects belong to the Mac: own projects are Mac folders, and the closed laptop ends on the table in Contact, next to a phone on a stand and a black envelope.

v2 (`/v2`) is frozen: leave it exactly as it is. Its glassmorphism direction does not apply to v3.

## Working state: `state.md`

The repo has a `state.md` at the root that tracks the current multi-turn initiative — what's been decided, the task checklist, what's done, what's blocked. **Read it at the start of any session** to pick up where the last one left off. **Update it whenever you complete a task** (check off the box, add a "Last updated" date). A Stop hook in `.claude/settings.json` reminds you to do this after each turn. The detailed approved plan lives at `/Users/admin/.claude/plans/ok-we-will-do-silly-dolphin.md` (read-only reference).

## v3 behaviour: `src/v3/FEATURES.md`

Describes what a visitor sees on `/v3` and what happens to each section on scroll. Read it before changing v3. **When a change alters what a visitor sees or can do, update it in the same change**, including the scroll map and its "Last updated" date.

## v3 analytics: `src/v3/ANALYTICS.md`

Version 3 counts visits with Firebase Analytics. **Each time a section of v3 changes, check before committing that its events still work**: follow `.claude/rules/analytics.md` and run `npm run check:analytics`. `VITE_ANALYTICS` in `.env` is `off` for local work and stays off; `.env.production` turns it on for the live site.

## Common Commands

- Develop: `npm run dev` (Vite serves on `0.0.0.0:3000` — see `vite.config.js`)
- Build: `npm run build`
- Preview build: `npm run preview`
- Check the analytics events of v3: `npm run check:analytics`
- Lint: `npm run lint` (flat ESLint config in `eslint.config.js`)
- Deploy: `npm run deploy` (runs `vite build` then publishes `dist/` to GitHub Pages via `gh-pages`)

There is no test runner configured.

## Architecture

- **Framework**: React 18 + Vite 8 (JSX, no TypeScript). Entry: `src/main.jsx` → `src/App.jsx`.
- **Three coexisting site versions, routed by URL.** `src/App.jsx` is a thin `BrowserRouter` shell: `/` lazy-loads `V1Root` (the production site), `/v2` lazy-loads `V2Root` (frozen redesign), `/v3` lazy-loads `V3Root` (current rebuild). All roots are `React.lazy` imports so visitors on `/` never download v2 code and vice versa (verified via `npm run build` chunk output). Unknown paths redirect to `/`. `Suspense` fallback is the shared `LoadingScreen`.
- **Four top-level source trees:**
  - **`src/v1/`** — the production site. Self-contained: own `Navbar`, `ThemeContext` (exposes `{ isDarkMode, toggleTheme }`), section components, and `Sections_Data.jsx` registry. `V1Root.jsx` runs the loading flow then renders sections from the registry. v1 looks byte-identical to `main`.
  - **`src/v2/`** — the redesign. Self-contained: own `Navbar`, `ThemeContext` (exposes `{ isDarkMode, toggleTheme, activeTheme }` — `activeTheme` comes from `src/v2/theme/theme.js`), v2-specific card components (`GlassCard`, `ProjectCard`, `SpotlightCard`, `TraitCard`), and v2 screen components. `V2Root.jsx` hand-composes the section list (no registry). Visible "V2" dev badge top-right.
  - **`src/v3/`** — the rebuild. Imports nothing from v1, v2 or shared.
    - `data/` — all text: `profile.js`, `topics.js` (topics, projects, start-up commands), `moreWork.js`, `education.js`. Claims must be backed by `my-info/`.
    - `components/Laptop/` — the laptop, the phone, and `screens/` with one screen per project, listed in `screens/index.js` in the same order as `topics.js`.
    - `screens/Showcase/engine.js` — drives everything from the scroll position. It writes styles directly (it runs every frame) and only tells React when the step changes. `lib/timeline.js` holds the scroll distances, `deck.js` the one-at-a-time switching, `tags.js` the projects as tags on a rope (`tagPlaces.js` says where they hang, `rope.js` is the rope), `stories.js` the small animations.
    - The opening shows GitHub, LinkedIn and LeetCode: one on the laptop, the others small beside it, swapping by themselves or on click (`screens/Showcase/opening.js`). Refresh the GitHub and LeetCode numbers with `npm run refresh:profiles`; LinkedIn is set by hand. All their text, links and order are in `data/profiles.js`; each has its own folder (screen and styles) in `components/Laptop/screens/profiles/`.
    - One laptop for the whole page, in two parts: `Showcase` draws it from the opening to the own projects (`MoreWork` is rendered inside its stage, and `folders.js` flies the folders out of Finder). Behind the folders the laptop of `screens/Achievements/` takes over, and `stations.js` takes it to Education and Achievements, `travel.js` to Contact. The two must look the same at that moment. CSS properties registered with `@property` are global: check that nobody else uses the name.
    - `screens/Resume/` — the page at `/resume`, its own lazy route in `App.jsx`. A new resume means replacing `public/Akash-Bera-Resume.pdf` and editing the same text in `data/resume.js`.
    - `analytics/` — `events.js` lists the events, `track.js` sends them (Google's tag loads after the page; the `firebase` package is left out on purpose, see the file), `followSections.js` measures sections and time.
    - The global `section` style in `src/App.css` is undone in `v3Root.css`.
  - **`src/shared/`** — truly cross-version infrastructure imported by both v1 and v2:
    - `components/LoadingScreen/` (Suspense fallback)
    - `components/Modal/`, `components/ImageSlideShow/`
    - `assets/Data/` — portfolio content (About, Experience, Projects, etc.). Editing a Data file updates both v1 and v2 in one place. v2-only data (`Traits_Data.jsx`) lives in `src/v2/assets/Data/`.
- **Section registry is v1-only.** Adding/reordering/hiding a section in v1: edit `src/v1/assets/Data/Sections_Data.jsx`. v2 doesn't use a registry — `V2Root` hand-imports each section. Sections v2 hasn't redesigned yet (Education, Achievements) are borrowed from `src/v1/screens/` and wrapped in v1's `ThemeProvider` inside `V2Root` (marked `borrowed: true` in the section list, with TODO comment).
- **Deploy**: Vercel with `vercel.json` SPA rewrite (`/(.*)` → `/index.html`) so cold-loading `/v2` works. No GH-Pages config (the old `gh-pages` deploy script was removed; `gh-pages` devDep is harmless and can be uninstalled when convenient).
- **Branch flow**: v2 work lands on `v2/dev`. Feature branches off `v2/dev`. When v2 is ready, `v2/dev` merges into `main`, shipping both v1 (at `/`) and v2 (at `/v2`) together.

## Styling

CSS files are colocated with their components (e.g. `Navbar/Navbar.css`). No CSS framework — plain CSS plus inline style overrides driven by `isDarkMode`.

## Key Libraries

- `framer-motion` — section entrance animations in `App.jsx` and elsewhere.
- `react-intersection-observer` — scroll-triggered effects.
- `react-draggable` — interactive draggable elements.
- `react-icons` — icon set.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
