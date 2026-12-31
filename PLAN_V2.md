# PLAN V2 — Section-by-section Redesign

## Context

The route-separation work is done (`/` → v1, `/v2` → v2). The v2 redesign is partially in place (About hero, Skills, Projects, Experience, Contact) but the user wants targeted reforms section by section before any of it ships. This plan captures the intended shape of each section, what to keep from current v2, what to borrow from v1, and what to build new — so implementation can proceed one section at a time without re-debating scope each time.

Reference visuals provided by the user: Lehar Sindra Product Designer hero (folder + sticker cards, big serif typography), Snuggly mobile project card (white card, brand-color name, View Project pill), Next.js "Powered By" microchip with glowing circuit traces, Next.js "Get started in seconds" pills.

Branch: continues on **`v2/seperation-v2-urls`** (or split into feature branches off `v2/dev` if preferred). All implementation lives under `src/v2/`. Use `git checkout main -- <path>` or import directly from `src/v1/` for v1-borrowed components.

---

## Global decisions

| Item | Decision |
|---|---|
| Color theme | Keep current v2 dark theme (`src/v2/theme/theme.js`). No new tokens for now. |
| Section headings | Keep v1 heading style (script/handwritten font, soft greyed look — "Education Journey" etc.). v2 will use the same heading treatment per section. |
| Horizontal width | **Expand sections from current 75vw → wider** (target 90vw or `min(1400px, 95vw)`). Currently `src/App.css` constrains `.section` to 75vw; change to a wider container so v2 has room to breathe. v1's width stays untouched (no shared CSS edits). |
| Layout container | Add a v2-specific section container class (`.v2-section`) instead of editing v1's `.section`. Set it once in `src/v2/v2Root.css`. |
| Loading screen | Reuse `src/shared/components/LoadingScreen/` (already used in router Suspense). No v2-specific loading. |
| Section IDs | Keep current ids (`about`, `skills`, etc.) so Navbar anchor scroll continues to work. |

---

## Section-by-section plan

### 1. Navbar — small trim

**Current:** 6 nav items + resume dropdown + LinkedIn. Glass-pill island with sliding active indicator, IntersectionObserver-based active section tracking. Mobile = hamburger at 980px.

**Change:**
- Reduce nav links to **3 most important**: `About`, `Projects`, `Contact` *(decision to confirm)*.
- Keep everything else as-is: pill animation, dropdown resume, LinkedIn icon, mobile hamburger, IntersectionObserver, glass styling.
- The dropped sections (Skills, Experience, Achievements) still render in the page; you just scroll to them — they're not in the nav.

**Files:** `src/v2/components/Navbar/Navbar.jsx` (edit `navItems` array; remove handling for removed items if any).

---

### 2. About — major restructure

**Current:** 2-column hero (text left, profile image with glass wrapper + glow on right). Trait cards below ("How I Build" section).

**Change:**
- **Profile image**: replace glass-wrapper+glow with a **3D-framed image at 3:4 aspect ratio**. Frame is a polished tilted card (subtle `rotateY` + drop shadow + inner highlight), not whimsical. Decision to confirm: polished/minimal vs. richer Lehar-style (folder + sticker decorations).
- **Social links**: replace current "social pills" row with **v1's `ToolTip_Mini_Card`** (port from `src/v1/components/Cards/ToolTip_Mini_Card.jsx` and its CSS). Cards hover-reveal profile/bio/platform details — same UX as v1 had. Place these in place of the simple pills.
- **Keep**: greeting line, name-image, sub-header, description, "Get in touch" CTA, traits ("How I Build") section below.
- **Decision to defer**: whether "How I Build" stays in About or moves to Skills (currently duplicated). Default: keep in About, remove from Skills.

**Files:**
- Modify: `src/v2/screens/About/About.jsx`, `about.css`, `grid.css`.
- Borrow: copy `ToolTip_Mini_Card.jsx` + its CSS from `src/v1/components/Cards/` into `src/v2/components/Cards/ToolTip_Mini_Card.jsx` (so v2 owns its copy and can restyle later without touching v1). Wire it to `socialLinks` from `src/shared/assets/Data/About_Section_Data.jsx`.
- New: `src/v2/components/Frame3D/Frame3D.jsx` + CSS — small reusable 3D-framed image component.

---

### 3. Education — borrow v1 verbatim

**Current:** V2Root already borrows v1 Education and wraps it in v1's ThemeProvider.

**Change:** None. Leave as-is. v1's Education has the popup institution cards added earlier — those carry over.

**Files:** No changes.

---

### 4. Skills — three subsections, two redesigns + one fully new

Current Skills has three stacked sections (traits, technical mastery, languages cloud).

#### 4a. Technical Domain (keep as-is)

- Render using **v1's `Technical_Domain_Card`** (already reusable). Borrow into `src/v2/components/Cards/Technical_Domain_Card.jsx`.
- Data: `src/shared/assets/Data/Technical_Domain_Data.jsx`.
- Wrap in v2 GlassCard if the visual chrome should match other v2 sections; otherwise use v1's own styling.

#### 4b. Tools / Languages — microchip-style chip UI (new build)

**Visual reference:** Next.js "Powered By" microchip. A central microchip-shaped element ("Akash" or "Toolbelt" label). Around it, **tool/language chips** ("React", "Node", "Python", etc.) arranged in a radial/grid layout. SVG paths from the central chip to each surrounding chip, with **animated "current" pulses** in different colors traveling along the paths (CSS or framer-motion animated `pathLength`/`strokeDashoffset`).

**Implementation outline:**
- Central chip: SVG `<rect>` with pin-like ticks on all four sides, label inside, gradient background.
- Surrounding chips: pill components, each with icon + name from `src/shared/assets/Data/Tools_Languages_Data.jsx`.
- Connector paths: SVG `<path d="M…">` from each pin to the corresponding chip. Use `stroke-dasharray` + animation for pulse effect. Color per path varies (cycle through 3-4 theme colors).
- Layout: position chips with absolute positioning OR CSS grid + transform offsets. Up to ~12 chips arranged in a ring (top-priority items by `priorty` field).
- **Replaces** current Tool_Language_Card grid + the languages cloud entirely.

**Files:**
- New: `src/v2/components/Chip/CentralChip.jsx`, `Chip/SkillChip.jsx`, `Chip/ChipBoard.jsx` (the assembly), `Chip/chipBoard.css` (handles the radial layout + animation).
- Delete from v2 Skills: current Tool_Language rendering block.

#### 4c. Subject Mastery — left subjects / right content split

**Current v1:** horizontal scrolling carousel of subject cards (ThreeD_Hover_Card style) with arrows.

**New:** left column = scrollable/clickable **list of subjects** (from `src/shared/assets/Data/Subject_Mastery_Data.jsx`), each item showing `title` + `subCode` + small `iconSource`. Right column = **content area** that updates based on the selected subject. **Right content is TBD** — user said "I will decide later." For now scaffold the right column as a placeholder showing the subject's `items` array (3 bullet points) until the user defines what should live there.

**Implementation outline:**
- Two-column flex layout (left ~280px, right fills remaining).
- Selected subject state (`useState`); first item active by default.
- Left items have hover + selected styles; on click, set active.
- Right panel: animated transition on subject change (framer-motion `AnimatePresence` + `key={selected.id}`).

**Files:**
- New: `src/v2/screens/Skills/SubjectMastery.jsx` + CSS (or inline in Skills.jsx).
- Modify: `src/v2/screens/Skills/Skills.jsx`, `skills.css` to compose the three subsections in order: 4a, 4b, 4c.

---

### 5. Projects — major reform (Snuggly-style cards)

**Current:** SpotlightCard-wrapped ProjectCards in an auto-fill grid, "Explore All Works" expand button.

**Change:** match the Snuggly project card reference:
- Full-bleed project image / hero at top of card.
- Category pills below image (e.g. "Mobile App Design", "Personal Project").
- Project name large + bold + brand color (different per project — could pull from `Project_Data` or define a per-project accent color).
- Short description.
- Footer: `Timeline: 1 month (2023)` text on left, **"View Project →" pill button** on right.
- Card on white/light background internally (even in dark theme — looks like a card prop on the dark site).

**Limits:** show **6 projects** by default. If `Project_Data` has more, render a **"View More" button** that expands the grid. On mobile (≤768px), show **4 projects** + View More.

**Files:**
- Replace: `src/v2/components/Cards/ProjectCard.jsx` + `ProjectCard.css` with the new Snuggly-style design.
- Modify: `src/v2/screens/Projects/Projects.jsx` to enforce 6/4 limits, View More behavior, and the new card layout.
- **Modals** for "View Project" are explicitly deferred — wire the button as a no-op or `console.log` placeholder for now, with a TODO comment.
- Data: `src/shared/assets/Data/Project_Data.jsx` — may need an extra `accentColor` and `timeline` field per project; flag this to fill in.

---

### 6. Experience — vertical cards with click-to-expand + keep v1 hackathon cards

**Current:** Vertical list of experience items (collapsed). Hackathon section reuses v2 ProjectCard.

**Change:**
- **Experience cards**: keep vertical orientation. Each card collapsed shows title, company, duration. **Click expands** to reveal details (description, projects worked on, technologies). Use framer-motion `AnimatePresence` + `layout` for smooth expansion. Arrow icon rotates.
- **Hackathon section**: replace v2 ProjectCard usage with **v1's hackathon card style** (from `src/v1/screens/Experience/Experience.jsx` — the grid with title/date/role/description/tech tags/View Project link). Port the hackathon card markup + CSS into v2.

**Files:**
- Modify: `src/v2/screens/Experience/Experience.jsx`, `experience.css`.
- Add v1 hackathon card styles into v2 experience.css (or extract into `src/v2/components/Cards/HackathonCard.jsx`).
- Data: `src/shared/assets/Data/Experience_Data.jsx` already has experience + hackathons; may need additional fields per experience entry (`projects: [{name, work}]`) — flag to fill in.

---

### 7. Achievements — major reform (pills + works list on left, cert cards on right)

**Current v1:** Masonry grid of variable-sized cards (each with emoji, title, subtitle, pattern background, accent color).

**New layout** (per user description + reference image):
- **Left column**: section heading on top; below it **filter pills** (e.g. "All", "Certifications", "Awards") — pills are visual only for now, no click filter behavior unless requested later. Under the pills, a **list of 4 works** (top achievements summarised in 1-2 lines each, with a small icon or date).
- **Right column**: **cards grid** (2-column on desktop, 1 on mobile) showing certifications/notable works. Each card: image or icon, title, short description, optional link/badge.

**Files:**
- New: `src/v2/screens/Achievements/Achievements.jsx` + `achievements.css` (currently V2Root borrows v1 Achievements; replace with this v2 version).
- Update `src/v2/V2Root.jsx`: drop the `borrowed: true` flag on Achievements; import from `./screens/Achievements/Achievements`.
- Data: `src/shared/assets/Data/Achievement_Data.jsx` likely needs a shape adjustment (split into `pills`, `works`, `cards`) or a new v2-specific data file. Recommend a **v2 data file** at `src/v2/assets/Data/Achievement_Data_V2.jsx` so v1's data isn't disturbed.

---

### 8. Contact — keep v1 terminal, remove the left social card

**Current v2:** Glass form (left) + 3D social card (right) split.

**New:**
- **Reuse v1's terminal-style contact** (`src/v1/screens/Contact/Contact.jsx`'s terminal UI — frosted-glass dark bg, red/yellow/green window dots, monospace `>> Enter field:` prompts, blue input text, green checkmarks per step). Port that into `src/v2/screens/Contact/Contact.jsx`.
- **Remove** the v2 3D social card on the right entirely (and v1's `Soclail_Contact_Card` if any reference sneaks in).
- The terminal sits on the right (or center) of the section. The **left side is intentionally empty for now** — user said "will think later." Reserve the column with a comment/placeholder.

**Files:**
- Modify: `src/v2/screens/Contact/Contact.jsx`, `contact.css` — replace existing layout with terminal-only.
- Borrow terminal markup + styles from `src/v1/screens/Contact/Contact.jsx` and `src/v1/screens/Contact/contact.css`.
- Confirm no reference to `Soclail_Contact_Card` remains.

---

## File-by-file summary

### Modify
- `src/App.css` *(maybe)* — only if width change is done globally; preferred: do it in `src/v2/v2Root.css` so v1 isn't affected.
- `src/v2/v2Root.css` — add wider section container (`.v2-section`) and apply to V2Root.
- `src/v2/V2Root.jsx` — update Achievements import (drop borrowed flag) once Achievements v2 exists; optionally wrap each section in `.v2-section`.
- `src/v2/components/Navbar/Navbar.jsx` — trim navItems to 3.
- `src/v2/screens/About/About.jsx`, `about.css`, `grid.css` — restructure hero + image frame + tooltip social cards.
- `src/v2/screens/Skills/Skills.jsx`, `skills.css` — three new subsections (Technical Domain, ChipBoard, SubjectMastery).
- `src/v2/screens/Projects/Projects.jsx`, `project.css` — Snuggly card style, 6/4 limit + View More.
- `src/v2/screens/Experience/Experience.jsx`, `experience.css` — expandable vertical cards + v1 hackathon card port.
- `src/v2/screens/Contact/Contact.jsx`, `contact.css` — terminal style, drop social card.
- `src/v2/components/Cards/ProjectCard.jsx`, `ProjectCard.css` — Snuggly redesign.

### Create
- `src/v2/components/Frame3D/Frame3D.jsx` + CSS — 3:4 framed image with 3D depth.
- `src/v2/components/Cards/ToolTip_Mini_Card.jsx` (+ CSS) — port from v1 for About socials.
- `src/v2/components/Cards/Technical_Domain_Card.jsx` (+ CSS) — port from v1 for Skills 4a.
- `src/v2/components/Cards/HackathonCard.jsx` (+ CSS) — extracted from v1 Experience for v2 Experience.
- `src/v2/components/Chip/CentralChip.jsx`, `SkillChip.jsx`, `ChipBoard.jsx`, `chipBoard.css` — microchip skill viz.
- `src/v2/screens/Skills/SubjectMastery.jsx` — left/right subject split.
- `src/v2/screens/Achievements/Achievements.jsx` + `achievements.css` — v2 achievements layout.
- `src/v2/assets/Data/Achievement_Data_V2.jsx` *(maybe)* — restructured for pills + works + cards.

### Delete / supersede in v2
- Old v2 Tool_Language rendering in Skills (replaced by ChipBoard).
- v2 Contact's right-side 3D social card.
- v2 Projects' SpotlightCard wrapper (Snuggly cards don't need spotlight).

### v1: untouched
v1 production site is not changed. Borrowed components (Technical_Domain_Card, ToolTip_Mini_Card, terminal Contact, hackathon styles) are **copied** into v2's tree so v1 stays independent. The borrowed v1 sections in V2Root (Education) stay.

---

## Implementation order (recommended)

Sequence so visual progress is visible early and each step is testable:

1. Global width container (`.v2-section` in v2Root.css) — entire v2 immediately feels wider.
2. Navbar trim (low risk, fast win).
3. Education — already done; verify rendering after width change.
4. About — frame + tooltip cards (medium effort, high visual impact).
5. Skills 4a (Technical Domain port).
6. Skills 4c (Subject Mastery split with placeholder right pane).
7. Skills 4b (ChipBoard — most complex; do last in Skills).
8. Projects — Snuggly card + 6/4 limit.
9. Experience — expandable cards + hackathon port.
10. Achievements — full new layout.
11. Contact — terminal port, drop social card.
12. Final pass: verify each section on desktop + mobile via Playwright.

---

## Decisions to confirm before implementing

These have proposed defaults in the plan; user can override at any point:

1. **Navbar links to keep**: defaulting to `About`, `Projects`, `Contact`. Confirm or substitute.
2. **About 3D frame style**: defaulting to a polished, tilted-card look (subtle perspective, drop shadow, inner highlight). Lehar-style folder + stickers is whimsy — not chosen by default.
3. **About "How I Build" placement**: defaulting to "keep in About, remove from Skills" so it's not duplicated.
4. **Achievements data shape**: defaulting to a v2-specific data file (`Achievement_Data_V2.jsx`) so v1's data isn't disturbed.
5. **Projects per-card accent color + timeline**: needs added fields in `Project_Data.jsx`. To fill in after the card UI lands.
6. **Achievements pills + filter behavior**: defaulting to visual-only pills (no click filter) unless click-to-filter is wanted.
7. **Skills 4c right-pane content**: deferred. Scaffold shows subject's `items` array as placeholder until content is defined.
8. **Contact left column**: deferred. Reserved as empty space with TODO comment.

---

## Verification

Each section is verifiable independently at `localhost:3001/v2#<section-id>` after implementation:

- After global width change: section content visibly wider than before, no overflow on desktop or mobile breakpoints (768px, 980px, 1280px).
- After Navbar trim: only 3 items + resume/LinkedIn icons visible.
- About: 3:4 framed image renders with depth; hovering a social tooltip card reveals profile details (matches v1 UX).
- Skills 4a: Technical Domain Cards render with same fidelity as v1.
- Skills 4b: chip board renders with animated current pulses; chips reflect Tools_Languages_Data; responsive collapse on mobile.
- Skills 4c: clicking left subjects updates right pane with animation; first subject active by default.
- Projects: 6 cards desktop / 4 mobile by default; "View More" expands the grid; cards match Snuggly visual (image, pills, name, description, timeline + View Project).
- Experience: clicking a card expands it inline with smooth animation; hackathon cards match v1 visual.
- Achievements: left column shows pills + 4 works list; right column shows cert/work cards in grid; responsive collapse.
- Contact: terminal-style form, 3-step prompts, green checkmarks; no left-side card; left column empty/reserved.

End-to-end: `npm run build` succeeds (Linux case-sensitivity passes); `/` v1 unchanged; `/v2` reflects all changes; mobile (≤768px) layouts adapt correctly.

---

## Out of scope / explicitly deferred

- "View Project" modals on Project cards.
- Final content for Skills 4c right pane.
- Final content for Contact left column.
- v2 Loading screen (uses shared LoadingScreen).
- v2-specific Footer.
- v2 Hobbies (currently inactive in v1's registry; not in V2Root either).
- Animation polish/sound design beyond what framer-motion gives for free.
- Accessibility audit (do separately once visuals settle).
