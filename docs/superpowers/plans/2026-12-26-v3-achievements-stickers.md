# v3 achievements stickers: implementation plan

**Goal:** the last section before Contact on `/v3`: ten achievements as stickers on the closed laptop.

**Architecture:** one data file, one section component that knows which sticker is chosen, one sticker component that can peel, one file with the ten drawings. Plain CSS does the movement; an IntersectionObserver starts it once.

**Tech stack:** React 18, plain CSS, inline SVG. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-26-v3-achievements-stickers-design.md`. The look follows demo A, which Akash approved on 2026-12-26.

## Global constraints

- Nothing in `src/v3/` imports from v1, v2 or shared. v1, v2 and the opening laptop are not touched.
- AWS is "Course certificate", never "AWS Certified" or "Associate". The paper is "Under review", with no venue or link.
- Own drawings, no official logos. The only glow is the amber light behind the laptop.
- Phone layout at 820 px wide or less, as in the rest of v3.

## Review focus

- A visitor with a keyboard must reach the "See the code" link of DUHacks, not only the one of AceHack.
- Changing stickers must not change the height of the section.
- A sticker chosen while the others are still landing must stay chosen.
- Leaving and coming back must not play the landing again.
- Small stickers on a phone must still have a 44 px touch area.

## Task 1: the section

**Files**
- Create `src/v3/data/achievements.js`: `achievements`, an array of `{ name, result, about, link?: { label, href }, art, size: [w, h], at: [x, y], upright: [x, y], turn, peel }`. Sizes and places are in % of the lid's width; `upright` is the place on phones.
- Create `src/v3/screens/Achievements/Drawing.jsx`: `Drawing({ name })`, the SVG content of one `art` for a viewBox of 10 x size.
- Create `src/v3/screens/Achievements/Sticker.jsx`: `Sticker({ item, order, picked, onPick, onLanded })`.
- Create `src/v3/screens/Achievements/Achievements.jsx` and `achievements.css`.
- Modify `src/v3/V3Root.jsx`: `<Achievements />` between `<Education />` and `<Contact />`.

**Steps**
- [x] Write the browser check (scratch folder, not in the repo: the project has no test runner). It asserts, on `/v3`: ten buttons in order; AceHack 4.0 shown first; hover, tap and Enter change the details; the DUHacks link is reachable with Tab after Enter; equal section height for all ten; no sticker outside the lid and no two overlapping; touch areas of 44 px; no sideways scroll; landing plays once; reduced motion shows everything at once.
- [x] Run it: it fails, because the section does not exist.
- [x] Build the files above.
- [x] Run it again at 1440x900, 1920x1080, 1366x640, 1024x768, 820x1180 and 390x844: it passes. Look at the screenshots.

## Task 2: notes and final checks

- [x] `src/v3/FEATURES.md`: section table, section 5 Achievements, Contact becomes 6, reduced motion, "Where to change things".
- [x] `state.md`: tick the task.
- [x] `npx eslint src/v3` and `npm run build` pass; `/` and `/v2` still load.
