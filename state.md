# State: v2 Redesign — Section by Section

Tracks the section-by-section v2 redesign per `PLAN_V2.md`. Updated after each task.

**Plan files:**
- `/Users/admin/Downloads/portfolio-react/PLAN_V2.md` — section-by-section design
- `/Users/admin/.claude/plans/ok-we-will-do-silly-dolphin.md` — read-only mirror

---

## Status

- **Branch:** `v3/dev` (from `v3/planning`)
- **Current phase:** v2 is frozen as of 2026-12-25: keep `/v2` exactly as it is. Version 3 is being built at `/v3` (see below).
- **Last updated:** 2027-01-01

---

## Version 3 (`/v3`)

Akash approved the laptop design through local prototypes and asked to build it in the repo (2026-12-26). Code is in `src/v3/`, committed on `v3/dev` as the base design.

- [x] Opening + laptop section: 4 topics, 3 projects each, one laptop screen per project, start-up commands, topic colours and icons, quick way back up
- [x] Simple "own time" projects list and contact footer
- [x] Checked: lint clean for v3, build passes, all 12 projects in order at 7 screen sizes, reduced motion, menu and Top button, v1 and v2 load without errors
- [ ] Laptop animation corrections from Akash, in progress. Done: the start-up terminal slides out to the left (mirrored when scrolling back up) instead of up. More may follow.
- [x] Scroll hint (2026-12-26): after 10 seconds on the first project without scrolling, a "Scroll to see the next project" button appears ("Swipe up" on touch screens). Any scroll restarts the wait; after moving past the first project it does not come back until the page is reloaded. Wait time is `HINT_AFTER` in `engine.js`. Checked in Chromium at 7 screen sizes and with reduced motion.
- [x] More realistic laptop (2026-12-26): solid lid and base with rounded sides and ports (`Slab.jsx`), real key layout (`Keyboard.jsx`), hinge, speakers, camera. Light on the metal: topic colour, screen light that is stronger for bright screens, a highlight and a screen glare that slide with the laptop and pointer (moved in `engine.js`), shadow under a lowered lid. The desk is now its own layer (`.floor`) because it was sometimes drawn over the keyboard. Checked in Chromium at 1440x900 and 390x844, and with reduced motion at 1440x900; 60 fps on an M1.
- [x] Opening shows proof of work (2026-12-26): the lid opens nearly upright and GitHub, LinkedIn and LeetCode take turns on the laptop, 4.5 seconds each; pointing at a link on the left holds its profile. The screen itself is a link too: clicking it opens the profile showing, and pointing at it holds that profile. The LinkedIn screen was redone as a profile page after Akash's feedback. Turning is in `opening.js`. GitHub and LeetCode numbers are in `data/profileStats.json`: update them with `npm run refresh:profiles`. LinkedIn "2500+" is in `data/profiles.js`, edited by hand. Design: `docs/superpowers/specs/2026-12-26-v3-opening-profiles-design.md`. Checked in Chromium at 12 screen sizes, reduced motion, keyboard, scroll down and back up.
- [x] Profile screens are modular (2026-12-26): text, links and order in `data/profiles.js`; one folder per site in `components/Laptop/screens/profiles/` (`github`, `linkedin`, `leetcode`), shared parts in `Profile.jsx`. LinkedIn redone again to follow Akash's real page: navy cover, photo over its edge, workplace and university on the right. Alignment fixed after Akash's feedback: everything on the card uses one margin (`--side`) and both columns are equally tall; checked flat and tilted in Brave at 1440x819. Checked in Chromium at 1440x900, 1920x1080 and 390x844, reduced motion, holding, clicking, scroll down and back.
- [x] Profiles beside the laptop (2026-12-26, asked for by Akash): LinkedIn starts on the laptop with small versions of GitHub and LeetCode peeking out from behind the lid, parallel to the laptop's screen, outer quarter faded (a little more than the first 20%, at Akash's request). Clicking one (or pointing at its link) swaps it with the one on the laptop. They still move on by themselves every 4.5 seconds, stop when the visitor points at or clicks a profile or its link, and start again after 8 seconds without that (`SECONDS_EACH`, `SECONDS_STILL` in `opening.js`). They tuck in behind the lid on scroll. The laptop is a little smaller on the opening to make room. Small versions: `Preview` in `Profile.jsx`, `previews.css`, and one per site folder. Described in `src/v3/FEATURES.md`. Checked in Brave at 1440x819, 1280x720, 1024x768, 1920x1080 and 390x844, with touch, keyboard and reduced motion.
- [x] `src/v3/FEATURES.md` (2026-12-26): what the page does, section by section, with a scroll map. Akash asked for it to be kept current with every v3 change; the rule is in `CLAUDE.md`.
- [ ] Try on a real phone and in Safari (not done)
- [ ] Remaining sections, one at a time, in Akash's order (2026-12-26), using v1's content checked against `my-info/`. They go between "own projects" and Contact:
  1. [x] Education (2026-12-26): three stacked cards (College, Class 12, Class 10), Akash's idea; it replaced a line chart he did not like. They come in from the right once when first seen (not tied to the scroll position), a click on a card behind brings it to the front, and one light behind takes the front card's colour. Grades are bars, semesters 7 and 8 lit with "Also working at DianApps". Text in `data/education.js`, code in `screens/Education/`. Semester 8 is 9.36, from Akash (corrected 2026-12-31, was 9.5). No overall CGPA shown until Akash confirms the final one. Checked in Chromium at 8 screen sizes, with keyboard and reduced motion. Later the same day, at Akash's request: school in the bottom right corner of the Class 12 and Class 10 cards, cards tilted with the top-left corner leaning away (`--tilt`), and, as an experiment, stacked with the right edges in line. The light behind is now a slanted beam instead of a round glow (Akash picked it from three previews). Suggested, waiting for Akash: the degree and university in the bottom right corner of the College card too, with the bars above.
     - [x] Card of the school (2026-12-26, Akash's idea): pointing at or tapping the degree or school blows the school's name into fragments that build a small card (photo, line, years, from v1). On leaving, the fragments vanish into thin air and the name comes back. At Akash's request the front card no longer goes to the back when clicked. Fixed: pointing at the line above the name started and stopped it endlessly. The name is in the colour of the light behind the cards (`--b`), at Akash's request. Code in `Place.jsx`, `fragments.js`, `place.css`. Checked in Chromium at 7 screen sizes, touch, keyboard, reduced motion; not on a real phone or in Safari. The Class 10 photo is only 213 px wide: a sharper one is needed from Akash. The Class 12 photo is from a Justdial listing (v1 links to it). Not committed yet
  2. [ ] Languages & Daily Drivers
  3. [ ] Key Subject Mastery
  4. [x] Achievements, with Hackathons merged in (2026-12-26): ten stickers on the closed laptop, picked by Akash from a demo with three designs. At Akash's request the laptop from the projects slides in from the right, turns 180 degrees and closes, all in one single flow (once, when first seen; `--flow-time` at the top of `closingLaptop.css`). It leans towards the mouse (`lean.js`), asked for by Akash. Resting the pointer, tapping or Enter peels a corner and shows the details. Fixed after his feedback: the text flickered while moving over the stickers. Later, the stickers themselves: the browser drew them together with the lid and regrouped them on every hover, so neighbours were redrawn, and everything on the lid was blurred on sharp screens. Once closed, each sticker is now its own piece in the 3D scene (`preserve-3d` in `achievements.css`); measured in Brave, nothing changes on the other stickers any more. Waiting for Akash to confirm on his screen. 60 fps in Brave on an M1. Text and places in `data/achievements.js`, code in `screens/Achievements/`. Design: `docs/superpowers/specs/2026-12-26-v3-achievements-stickers-design.md`. From Akash: AWS SysOps is a course certificate, not the official exam; the paper is under review, not published; he led the WordPress work for TechUtopia. Checked in Chromium at 6 screen sizes, touch, keyboard, reduced motion; not on a real phone or in Safari. Open: v1, v2 and the resume still say the paper is published, v1 and v2 name Springer
  5. [x] Contact (2026-12-26): built with splitforms, chosen by Akash (key in `data/contact.js`). Akash sent a real letter: it arrived in his dashboard and his Gmail. A letter in a cardboard envelope whose blanks are the form, picked by Akash from a demo with three designs; it flies off only after splitforms has accepted it. **Changed the same day, Akash's idea:** the closed laptop from Achievements travels with the scroll to a table at the lower left (`Achievements/travel.js`), and the envelope lies on that table, is picked up and opens. Envelope now in the laptop's grey with amber inside, no stamp. When a letter is sent, the page scrolls to the envelope if it is out of view (phones). Checked in Brave at 11 screen sizes, 60 fps, sending with simulated answers, keyboard, reduced motion, straight jumps; not in Safari or on a real phone. Then, also his idea: the envelope lies flat until the laptop is put down, and past a set scroll point the scene finishes by itself, the same in reverse on the way back (`lib/glide.js`, state shared in `screens/Finale.jsx`). Checked in Brave with wheel, keys, turning around half way, writing and coming back, low windows, phones by script only; trackpad and touch tablets not tried. The laptop lies flatter and is turned more (`--table-tilt`, `--table-yaw`), at Akash's request. Waiting for his opinion, not committed. Code in `screens/Contact/`; `embed.js` of splitforms is loaded in `V3Root.jsx`, not in `index.html`, so v1 and v2 stay as they are. Design: `docs/superpowers/specs/2026-12-26-v3-contact-letter-design.md`. Checked in Chromium at 8 screen sizes with simulated answers (sent, refused, offline), keyboard, reduced motion; not on a real phone or in Safari. In splitforms, for Akash: the allowed domain without `https://` and the last `/`, and strict mode on once v3 is live (it will probably refuse localhost). Separate from this: the Mailjet key and secret in v1's code are public on GitHub, Akash has to revoke them
     - [x] Black envelope and phone stand (2026-12-26): from two pictures Akash sent and his own idea, approved after local demos. A phone on a stand behind the laptop's back right corner shows his hobbies (`data/hobbies.js`); the black envelope with amber lining leans on the stand, is picked up and opens, and the phone lights up. Moves in `Contact/envelopeMoves.js`. Checked in Brave at 8 screen sizes, sending, refused, offline and a second letter with simulated answers, turning around, resizing, touch, keyboard, reduced motion; not in Safari or on a real phone. Suggested, waiting for Akash: his own photo and a picture of his origami in place of the drawings
     - [x] Hobbies on the phone (2027-01-01, asked for by Akash): chess instead of competitive coding, badminton added (`data/hobbies.js`, new drawings in `HobbyDrawing.jsx`, also in `my-info/profile/profile.json`). Neither has a link: none is known. v1 and v2 still show competitive coding
     - [x] Light of the phone's screen (2027-01-01, asked for by Akash): glow in the colour of the hobby on the frame, stand, hooks and in the air (`.phone-light` in `phoneStand.css`). Off while the phone is dark. Reduced to less than half after his first look. Checked in Brave at 1440x819 and 390x844 and with reduced motion; not in Safari or on a real phone.
  - Not in Akash's list, to be decided: work experience, AI learning
- [x] Royal blue instead of orange as the default colour of v3 (2026-12-31): picked by Akash from two demos with eleven blues. Light of the opening and the stickers, edge of the lid, buttons (now white text), highlighted text, lining and name on the envelope, "In use" dot; the Contact table went from warm brown to cool grey. `--amber` is now `--accent` in `v3Root.css`. Orange stays in the stickers, LeetCode, Origami and inside the project pictures. Checked in Brave at 1440x900 and 390x844; not in Safari or on a real phone. Open for Akash: AI topic in orange, because the opening and AI are now both blue
- [x] No border between Achievements and Contact (2027-01-01, asked for by Akash): Contact had its own, slightly cooler grey (`--ground-cool`, now removed); it uses `--ground` like the rest. Checked in Brave with the page held at three places on the way, at 1440x819, 1920x1080, 1280x640 and 390x844. Open for Akash: the page can still rest in the first 30% of this way, unlike the other two
- [x] No line and no resting place between the own projects and Education (2026-12-31, asked by Akash with a screenshot): the beam behind the education cards was cut off at the top of its section and now fades out before it (`--reach` in `education.css`); the page finishes the way to Education or back by itself (`lib/glide.js`, moved from `Achievements/`, shared with Contact). Missing laptop and folders in his screenshot came from editing `engine.js` while the page was open; such an edit now reloads the page. Checked in Brave at 1440x819, 1280x640 and 390x844 with simulated wheel, trackpad swipes, keys and touch; not on a real trackpad, phone or in Safari
- [x] Education in the theme (2026-12-31, asked by Akash): first three shades of royal blue, then, at his request, one colour per card: College royal blue, Class 12 cyan, Class 10 green (`.tone-1` to `.tone-3` in `education.css`), also for beam, lit bars and names. Also fixed: the college name ran off the card on phones and now wraps. Checked in Brave at 1440x819, 390x844 and 320x640
- [x] The same clamp between Education and Achievements (2026-12-31, asked by Akash with a screenshot): `neverRestBetween` in `lib/glide.js`, used in `engine.js` and `Education.jsx`
- [x] Terminal on the laptop in Education (2027-01-01, asked by Akash, picked from a demo with five ideas; drawings per card were tried and dropped at his request): it showed the empty own-projects window. Now the laptop arrives with its lid open and types a command for each card, at the speed of the card, 0.8 s after the last one the lid closes halfway. Pointing at or tapping it opens it, clicking a command brings that card to the front, after 4 s without movement it closes again. On phones the first tap only opens the lid. Letters made 20% smaller at Akash's request (`font` in `screen.css`). The 4 s are Claude's choice (`IDLE`), open for Akash to change. `screens/Education/Screen.jsx`, `opening.js`; `data-lid` in `closingLaptop.css`. Checked in Brave at 1440x819, 1280x640, 1024x768, 390x844 with touch and 1280x720 with reduced motion, wheel down and back up; not in Safari or on a real phone
- [x] Education cards come in faster (2027-01-01, asked for by Akash): all three are there after about 1.5 seconds instead of 3.3, the grade bars after 2 instead of 4.2, and the laptop comes over from the folders in 0.85 instead of 1.4. Times are at the top of `screens/Education/opening.js`, the laptop's in `closingLaptop.css` (`data-from`). Checked in Brave at 1440x819 and 390x844; not in Safari or on a real phone.
- [x] The same clamp between the opening and the first project (2027-01-01, asked by Akash): the page could rest with the laptop halfway to the centre. `CENTRED_AT` and `stopOpening` in `engine.js`. Also: one press of an arrow key now moves on in every clamp (it slid back before). Checked in Brave with wheel, keys, links and touch at 1440x819 and 390x844; not on a real trackpad or phone
- [x] Projects as tags on a rope (2027-01-01, Akash's idea, picked from a demo with three options): his mix of two of them, with the tightest rope. Within a topic a hanging chain, between topics the rope goes behind the laptop to the other side; projects right for Mobile and Backend, left for Web and AI, topic text opposite (`SIDE` in `lib/timeline.js`). `ProjectTags.jsx`, `tags.js` (movement), `tagPlaces.js` (places, `SLACK` is how loose), `rope.js`, `tags.css` in `screens/Showcase/`; the old project text is gone. New event `project_tag`. Checked in Brave at 1440x819, 1920x1080, 1280x640, 1024x768, 768x1024, 390x844, 390x664 and 360x640: all 12 projects, clicks, Tab, touch, resizing, reduced motion, to the folders and back, 60 fps; not in Safari or on a real phone. Open for Akash: keep the list of names under the topic? The tags show the same names. Then, at Akash's request, the laptop turned the other way in every topic, so its screen faces the project (`sway` in `engine.js`). Later the same day, at Akash's wish: the current card stands closer to the laptop's screen (`GAP` in `tagPlaces.js`, measured from the lid) and is about 16% wider (`tags.css`); the far tags are slightly smaller (`FAR`), also on phones, where the current card is unchanged. Then, because Akash found it confusing: the previous project is always up and the next one always down, also between two topics (`onDesktop` in `tagPlaces.js`). The "Own projects" tag at the end is gone, also at his wish: after the last project the rope hangs down freely with a frayed end (`HANGING_END` in `tags.js`; on phones over the side of the card). Open: at about 860 px wide the card slightly covers the corner of the laptop's base.
- [x] No flash of stacked texts when the page loads (2027-01-01, found by Akash on the live site): the class that hides waiting items (`deck-item`) came from JavaScript after the first drawing, and then faded for 0.24 s. It is in the markup now, and the scroll engine starts in `useLayoutEffect`, so the laptop is in place at once. Checked frame by frame on production builds, also with a processor 6 times slower, on a phone size and with reduced motion. No loader or shimmer added: nothing was missing, it was only shown too early.
- [ ] On every load the texts of all four topics show on top of each other for about 0.25 seconds, up to 1 second on a slow device (found 2026-12-31, also in the built site). They are visible until `deck.js` adds `deck-item`, then fade out. Fix: hide them from the start. Waiting for Akash's yes
- [x] Analytics with Firebase (2027-01-01, asked by Akash): 20 events for sections, time, clicks and the letter. Guide `src/v3/ANALYTICS.md`, rule `.claude/rules/analytics.md`, check `npm run check:analytics` (a hook runs it before Claude commits), on and off in `.env` and `.env.production`. Uses Google's tag directly, not the `firebase` package: that lost whole visits when Firebase's server answered without the measurement ID. Checked in Chromium with mouse, touch and keyboard, and as a simulated live site with Google's answers faked; not in Safari, on a real phone or with the real Google Analytics. **For Akash:** the one-time setup in Google Analytics (last part of the guide); a new domain has to be added in `analytics/config.js`. He will deploy v3 as the default page. Open: his yes to put v3 at `/` with the current site at `/v1`
- [x] Resume page at `/resume` (2027-01-01, asked by Akash): the text of the latest resume (PDF of Nov 30, 2026) on a white sheet, reflowing on phones, with "Download PDF". The PDF is served from `public/`, not Google Drive. The Resume button of v3 opens it. New event `resume_download`. Checked in Chromium at 8 widths from 320 to 1920: no overflow, same words as the PDF, download identical. On phones a dark pill floating at the bottom of the screen, with icons and the chosen side in white, chooses between "Original layout" (whole page scaled to fit, first) and "Larger text" (it wraps), asked for by Akash; event `resume_mode`. Not tried on a real phone or in Safari. Waiting for Akash: (1) add the Charter font files, because Windows and Android do not have the font of the PDF and lines can break differently there; (2) v1 and v2 still link to the old resume on Drive.
- [x] `public/robots.txt` (all crawlers, all pages) and a meta description in `index.html`, the same for every page (2027-01-01, asked by Akash). Checked in a production build; not deployed yet
- [ ] Decide when v3 replaces v1 at `/` (Akash is fine with restructuring the codebase)
- [ ] **Remind Akash (asked 2026-12-26):** a switch to turn off the AWS certification, for example from an admin panel, so that it never displays on the site. Nothing built yet. In v3 it is the "AWS SysOps" sticker in `data/achievements.js`; on the live v1 it is "☁️ AWS Certification" in `src/shared/assets/Data/Achievement_Data.jsx`; in v2 it is "AWS — SysOps" in `src/v2/assets/Data/Achievement_Data_V2.jsx` (v2 is frozen, so ask first). To decide: a simple on/off setting in the data file (needs a new deploy), or a real admin panel (the site has no login or database today)
- [x] One laptop from the projects to Contact (2026-12-26, Akash's idea): after the last AI project the laptop types `cd ..` and `open own-projects`, Finder opens, the four folders fly out into their row and the laptop steps back behind them. In Education it stands half closed below the text, then goes to Achievements, turns around and closes. Scrolling up plays it backwards. Design and plan: `docs/superpowers/specs/2026-12-26-v3-one-laptop-design.md`, `docs/superpowers/plans/2026-12-26-v3-one-laptop.md`. Checked in Chromium: folders at 16 window sizes, the journey at 6, one laptop in every frame, turning around, reload, menu, keyboard, reduced motion, 60 fps on the Mac at 1440x900. Reviewed twice, all findings fixed. Not in Safari or on a real phone
- [x] "Things I built on my own time" as folders (2026-12-26): Akash chose design B, four tilted folders on a desk; his idea that clicking one makes a sheet slide out, fly to the front and grow into a page with the details. **Changed the same day:** Akash found the cardboard off next to the Mac, saw a demo and approved blue Mac folders that open into a Mac window; what follows on sizes was checked again for these. Code in `src/v3/screens/MoreWork/`, text in `data/moreWork.js`. Meridian links to the code only: its live page shows signed-out visitors "0/145" and "82.9d behind". Checked at 1440, 1366x640, 820 and 390 px, keyboard, reduced motion; not on a real phone or in Safari. The water saver picture is only 640 px wide: a sharper one is needed from Akash

**Open questions for Akash:** page says "Software engineer", resume says "Software Engineer Trainee"; the Resume button opens the May 2026 PDF; date conflicts in `my-info/_private/open-questions.json`. LinkedIn "2500+ connections" comes from v1 and is not confirmed (his real page shows "500+"). LinkedIn says "Associate Software Engineer" and Kolkata, the page says "Software engineer" and Jaipur.

---

## Implementation queue (per PLAN_V2.md)

Following the recommended order from the plan; user can resequence.

- [x] **0. Global width container** ✅ — `section.v2-section` in `v2Root.css` overrides App.css's 75vw cap; v2 sections now 95vw / 1400px max. v1 unchanged at 75vw.
- [x] **1. Navbar trim** ✅ — reduced to `About | Projects | Contact`. Files: `src/v2/components/Navbar/Navbar.jsx`. Notes below.
- [ ] **2. Education** — no changes (already borrows v1)
- [x] **3. About** ✅ — Frame3D for the profile image + v1-style ToolTip cards for socials. New layout CSS (none existed before). Notes below.
- [x] **4a. Skills · Technical Domain** ✅ — ported v1's card into v2 (`Technical_Domain_Card.jsx`). Card data shape was the wrong fields previously (was reading `title`/`skills`, data actually has `heading`/`elements`); now correct.
- [x] **4c. Skills · Subject Mastery** ✅ — left list / right detail split with `AnimatePresence` transitions; right pane = items + placeholder note per plan default.
- [x] **4b. Skills · Tools/Languages** ✅ — microchip `ChipBoard` with 10 skill chips in a ring, L-shaped connector paths, animated "current pulse" via `stroke-dashoffset`, colored per-path cycling 4 theme accents.
- [x] **5. Projects** ✅ — Snuggly-style cards, 6 desktop / 4 mobile + View More. Notes below.
- [x] **6. Experience** ✅ — accordion expand-cards + v1 hackathon card port. Notes below.
- [x] **7. Achievements** ✅ — pills + works list (left), cert cards (right). New v2-specific data file. Notes below.
- [x] **8. Contact** ✅ — v1 terminal ported, 3D social card dropped. Notes below.
- [x] **9. Final verification** ✅ — desktop 1440px + mobile 375px Playwright pass; `npm run build` clean (467 modules, no errors).

---

## Completed work

### 1. Navbar trim ✅ (2026-05-23)

**File:** `src/v2/components/Navbar/Navbar.jsx`

**Changes:**
- Hoisted `navItems` to module scope so DesktopNavbar and MobileNavbar share one source of truth (previously the mobile menu had a duplicated hardcoded array that would drift).
- Trimmed `navItems` from 6 → 3: `About`, `Projects`, `Contact`.
- IntersectionObserver in both desktop and mobile now guards `setActiveSection` with `navIds.has(entry.target.id)` — without it, scrolling through Skills/Experience/Achievements would set `activeSection` to a non-nav id and the active pill would animate to `findIndex = -1` (off-screen). Pill now stays on the last nav item until the next nav section enters view.
- Mobile menu now closes on link tap (small UX fix while touching the file).

**Verified:**
- `/v2` shows 3 nav links + Resume + LinkedIn action buttons. Pill animation works.
- `/` (v1) still shows all 6 links unchanged.
- No new console errors (15 are pre-existing React SVG-attribute warnings on v1 + v2, present before this work).

### 7. Achievements ✅ (2026-05-23)

**Files:**
- New: `src/v2/assets/Data/Achievement_Data_V2.jsx` — v2-specific data file (decision 4, kept separate from v1's `Achievement_Data.jsx`). Three exports: `pills` (visual filter labels), `works` (4 short entries for the left list — icon + title + date), `cards` (richer right-side entries — title + description + badge + accentColor + icon + optional link). Seeded from v1's items so the section is meaningful out of the box.
- New: `src/v2/screens/Achievements/Achievements.jsx` + `achievements.css` — 2-col split per spec. Left: "Milestones" heading + 4 filter pills (first "All" highlighted as active; visual only per decision 6) + 4 work-list rows (icon + title + date, subtle hover). Right: 2-col card grid (1-col on mobile). Each card has accent-colored top border, icon + category badge top row, title, 4-line clamped description, optional "Open ↗" link pill. Per-card accent color via `--achievement-accent` CSS var. Left column is `position: sticky` on desktop for a nicer scroll feel.
- Modified: `src/v2/V2Root.jsx` — Achievements no longer borrowed from v1. Import now `./screens/Achievements/Achievements`; `borrowed: true` flag dropped from the entry. Education remains borrowed (still no v2 version).

**Verified:**
- `/v2#achievements` renders v2 layout: left "Milestones" + 4 pills (All active) + 4 works list items, right 2x2 card grid (NPTEL purple, AWS red, AceHack orange, Research Paper green) with accent top borders, badges, and AceHack's "Open ↗" link.
- v1 `.dashboard-grid` confirmed not present on `/v2`.

---

### 8. Contact ✅ (2026-05-23)

**Files:**
- Rewrote: `src/v2/screens/Contact/Contact.jsx` — port of v1's terminal-style 3-step form (email → name → description → summary). Uses extracted `StepCheck` for the green-checkmark + value confirmation line. Bug fix vs v1: `handleFormSubmit` no longer references the undefined `setShouldSend` (raised a runtime error on send in v1); now just an `alert` with a TODO marker for wiring a real send endpoint. The 3D social card / glass form / `Soclail_Contact_Card` from the previous v2 are all gone.
- Rewrote: `src/v2/screens/Contact/contact.css` — 2-col grid (terminal on the left, dashed-border reserved placeholder on the right with a subtle radial blue/purple orb + "// reserved" label, per decision 8 — TBD content). Classnames `-v2`-suffixed so they don't collide with v1's terminal CSS. Stacks on mobile (≤900px) with the placeholder hidden.

**User edits during the session:**
- Moved the placeholder `<aside>` from before the terminal to after it (terminal now appears left, placeholder right). CSS updated to match (`grid-template-columns: 1.4fr 1fr` with terminal first).
- Commented out the "V2" dev badge in `V2Root.jsx` for a cleaner look. Left intact in the codebase so it can be re-enabled later by uncommenting one line.

**Verified:**
- `/v2#contact` shows the terminal with red/yellow/green dots, "contact@akash" title, monospace prompts in `>> Enter email:` format, blue input text, gradient highlight on key phrases. Reserved placeholder on the right with the dashed border + soft blue orb glow.
- Old `.glass-form` confirmed not present.
- No `Soclail_Contact_Card` import or reference in v2.

---

### 6. Experience ✅ (2026-05-23)

**Files:**
- New: `src/v2/components/Cards/HackathonCard.jsx` + `hackathonCard.css` — port of v1's hackathon card. v1 had separate `.light`/`.dark` variants gated on a class; v2 is dark-only so the dark styling is the default. All class names suffixed with `-v2` to avoid any collision with v1 if both stylesheets ever sit in the same page. Keeps v1's signature gradient border (blue → purple → green), monospace date, role badge, purple tech tags, green View Project button, hover lift.
- Rewrote: `src/v2/screens/Experience/Experience.jsx` — accordion of vertical expand-cards (one open at a time). Each `ExperienceItem` is a `<motion.article>` with a clickable header (`<button>` semantics + `aria-expanded`). Body height/opacity animated via `AnimatePresence` + framer-motion. Hackathon subsection now uses the new `HackathonCard` instead of the (broken-shape) v2 `ProjectCard`.
- Rewrote: `src/v2/screens/Experience/experience.css` — accordion card styling (subtle glass on collapsed, brighter blue border + glow when open), chevron icon rotates 180° on open, body shown with top divider + tech pills + optional projects list. Hackathon grid wrapper with accent-underlined subtitle. Mobile (≤640px) hides duration in collapsed header for breathing room.

**Behavior:**
- Each `ExperienceItem` renders optional `exp.projects: [{name, work}]` and `exp.technologies: [...]` if present in data. Data doesn't have them yet — flagged with a TODO in the component.

**Verified:**
- `/v2#experience` shows 3 collapsed experience cards (Software Engineer Trainee / AICTE Eduskill / Acehack 3.0) with title + UPPERCASE company in blue + duration + chevron.
- Clicking first card expands it inline with smooth height animation, brighter border + soft blue glow, chevron rotated, description revealed.
- Clicking again collapses. Only one open at a time (accordion semantics).
- Hackathon section renders AceHack 4.0 + Duhacks 2.0 as v1-fidelity cards: gradient border, role badge, bolded description keywords, purple tech pills, green View Project button.
- v1 at `/` Experience untouched.
- No new console errors.

**Flagged for user:**
- For richer expanded content, add `projects: [{name, work}]` and `technologies: [...]` fields per entry in `src/shared/assets/Data/Experience_Data.jsx`. Cards will surface them automatically when present.

---

### 5. Projects ✅ (2026-05-23)

**Files:**
- Rewrote: `src/v2/components/Cards/ProjectCard.jsx` — Snuggly-style card. Reads `proj.name`, `proj.images[0]` (or `proj.logo` fallback), `proj.description`, `proj.techStack` (first 2 → category pills unless data has explicit `categories`), `proj.timeline` (optional), `proj.accentColor` (optional → cycles through 4 defaults by index), and links to `proj.liveDemo` or `proj.githubLink`. The old card was reading wrong field names (`proj.title`, `proj.image`, `proj.github`, `proj.live`) — none of those exist in the data, so it was rendering broken. Now correctly mapped. SpotlightCard wrapper dropped.
- Rewrote: `src/v2/components/Cards/ProjectCard.css` — light cream card on the dark site, 16:10 image at top, tech pills below, brand-color gradient project name (`color-mix` to derive a darker shade for the right side of the gradient — captures the Snuggly two-tone without per-project text splits), 3-line clamped description, footer row with Timeline (or empty placeholder for layout stability) + accent-tinted "View Project →" pill.
- Rewrote: `src/v2/screens/Projects/Projects.jsx` — drops the Modal + SpotlightCard wiring. Limits visible projects to 6 desktop / 4 mobile (≤768px) with a "View More (N)" pill that toggles to "Show Less". Button only renders when there are more projects than the limit (currently hidden since data has exactly 6 active).
- Rewrote: `src/v2/screens/Projects/project.css` — 3-col grid desktop, 2-col tablet (≤1024px), 1-col mobile (≤640px). Glass-styled View More pill.

**Behavior:**
- View Project button currently opens `proj.liveDemo` (or `proj.githubLink` as fallback) in a new tab. Detail modal explicitly deferred per plan; TODO comment in ProjectCard.jsx marks the swap point.
- `accentColor` and `timeline` data fields are optional — cards degrade gracefully when missing.

**Verified:**
- `/v2#projects` shows 6 Snuggly-style cards in a 3-col grid. Each card has correct image, tech pills, brand-color gradient name (YuktiVerse coral, Domestic Water blue, Clode Media purple, etc.), description, and accent-tinted View Project pill.
- View More button is correctly hidden (6 active projects ≤ 6 limit).
- v1 at `/` Projects untouched (still has v1's `.modern-prjt-card`, no v2 `.project-card-cta` leaks in).
- No new console errors.

**Flagged for user (per plan decision 5):**
- Add `accentColor` (hex string) and `timeline` (e.g. `"2 months (2025)"`) fields to each entry in `src/shared/assets/Data/Project_Data.jsx` whenever convenient. Cards will pick them up automatically.

---

### 4. Skills (all three subsections) ✅ (2026-05-23)

**Files:**
- New: `src/v2/components/Cards/Technical_Domain_Card.jsx` + `technicalDomainCard.css` — v1 port re-skinned for v2 dark glass. Same data shape (`heading` / `starting` / `elements[{name, color, prefix, suffix}]` / `ending` / `icon`). Renders centered card with circular icon bubble + uppercase heading + rich description where per-keyword colors come from the data's `color` field.
- New: `src/v2/screens/Skills/SubjectMastery.jsx` + `subjectMastery.css` — 2-col split. Left = scrollable list of all active subjects (icon, title, subject-code badge), highlighted via blue gradient when selected. Right = detail pane with subject header, bulleted `items`, and a "Detailed write-up coming soon." placeholder (TODO per plan decision 7). `AnimatePresence` cross-fades the right pane when active subject changes.
- New: `src/v2/components/Chip/ChipBoard.jsx` + `chipBoard.css` — microchip viz per PLAN_V2.md 4b. Single SVG (viewBox 760×560) holds: central "Powered By" chip group (rect body + pin ticks on all 4 sides + label), 10 skill chips as foreignObjects positioned on an ellipse around the chip, L-shaped connector paths from chip edge → skill chip with two layers (dim static trace + animated colored pulse). Per-path color cycles through 4 theme accents. Pulse uses `stroke-dasharray: 60 480` + animated `stroke-dashoffset` for the "current flowing" effect. Per-chip animation delay + slight per-chip duration variation so pulses don't sync. Respects `prefers-reduced-motion`.
- Rewrote: `src/v2/screens/Skills/Skills.jsx` — now composes the three subsections via the new components. Removed "How I Build" traits block (it's still in About per plan decision 3, no longer duplicated). Removed all imports of `traitsData`, `TraitCard`, `GlassCard`, `Tools_Languages_Data` (the chipboard pulls the data itself).
- Rewrote: `src/v2/screens/Skills/skills.css` — kept the wrapper / header / `.section-label` / `.mastery-grid` rules. Dropped the `.traits-grid`, `.domain-*`, `.tool-*`, `.tools-cloud` rules (those structures are gone).

**Verified:**
- `/v2#skills` Technical Mastery renders cards with circular React/Node/etc. icons, colored keywords (React Native cyan, MongoDB green, etc.), per the data.
- ChipBoard renders central "Powered By" chip with pin ticks, 10 skill chips in a ring (React-Native, Canva, JavaScript, WordPress, GitHub, VS Code, TypeScript, Java, Firebase, +1), L-shaped paths with animated pulses cycling 4 colors. Pulses are subtle but visible (verify by watching on the live page).
- Subject Mastery: 6 subjects listed on the left, clicking switches the active state and cross-fades the right pane (verified by clicking Database Management → detail title updates to "Database Management").
- `/` v1 Skills section is untouched (still has v1 `.skill-card`, none of v2's `.td-card`/`.chip-board`/`.subject-mastery` leak in).
- No new console errors. Existing 15 errors are pre-existing React SVG attribute warnings on data-file icons.

---

### 3. About ✅ (2026-05-23)

**Files:**
- New: `src/v2/components/Frame3D/Frame3D.jsx` + `frame3D.css` — polished tilted-card frame at 3:4 aspect ratio. Accepts `src`, `alt`, optional `accentColor` (currently wired to `activeTheme.primary`). Subtle `rotateY(-8deg)`, hover lifts/un-tilts, layered drop shadow + colored glow + inset highlight + glassy diagonal sheen overlay.
- New: `src/v2/components/Cards/ToolTip_Mini_Card.jsx` + `toolTipMiniCard.css` — port of v1's hover card. Fixes from the v1 original: `class` → `className` typo on the inner span, `target="_blank"` now has `rel="noopener noreferrer"`, inner image wrapper renamed to `tooltip-img-wrap` (v1 reused `.tooltip-img` on both parent and img, breaking sizing), under-icon label class renamed to `.tooltip-label` (v1 reused `.tooltip-text` for both the floating card AND the label). CSS overrides for SVG fills handle the all-black `socialLinks` icons (LinkedIn rect → accent purple, explicit `fill="black"`/empty fills → light) so brand icons render against the dark cube; colored fills like GitHub's `#5865F2` pass through.
- Modified: `src/v2/screens/About/About.jsx` — swapped `.image-glass-wrapper` for `<Frame3D>`; swapped the `.social-pills` row for a flex of `<ToolTip_Mini_Card>` instances driven by `socialLinks`. Greeting / name-image / sub-header / description / Gmail CTA / "How I Build" traits all preserved.
- Rewrote: `src/v2/screens/About/about.css` — the previous file had ~900 lines of dead/legacy CSS from an older v1, with **no actual layout rules** for the v2 classnames (`.about-main`, `.about-layout`, `.about-hero`, etc.). Replaced with focused v2 layout: 2-column grid hero (1.3fr text / 1fr image) collapsing to single column at 900px (photo on top on mobile), gradient-animated sub-header, accent-bordered section title, responsive `auto-fit` traits grid. Total new file ~170 lines.

**Verified:**
- `/v2` About hero renders the polished tilted 3:4 photo on the right, all three brand icons visible (LinkedIn, GitHub, LeetCode) with the layered-cube effect on hover, tooltip popup card on hover shows avatar + name + handle + meta line (matches v1 UX), Gmail "Get in touch" button preserved, "How I Build" traits unchanged.
- `/` (v1) About unchanged.
- No new console errors.

---

### v1 resume links ✅ (2026-12-25)

Pointed the three outdated v1 links (mobile navbar x2, mobile About button) at the May 2026 resume PDF already used by the desktop navbar and v2. Files: `src/v1/components/Navbar/Navbar.jsx`, `src/v1/screens/About/About.jsx`. Build passes. **Not committed or deployed:** `main` still has the old links.

---

### my-info + work review ✅ (2026-12-25)

- New `my-info/`: JSON content source (profile, experience, projects, learning, skills), built from Akash's own git history. See `my-info/README.md`.
- Repo is public, so `my-info/_private/` is git-ignored. TotalGhar confirmed OK to show (2026-12-25); its file is in `my-info/projects/work/`.
- Scroll-driven redesign: Akash approved the **laptop** idea (starts half open on the right, moves to centre, shows mobile > web > backend > AI, text on both sides). Reference copy is local only, in git-ignored `design-reference/laptop-prototype/` (online copy deleted). Theme direction: **Charcoal glow** (Akash's idea: charcoal ground, one warm amber light behind the laptop, no other glows). Landing screen designed in `landing.html` there; waiting for Akash's feedback. Akash's follow-up idea (2026-12-26): the glow changes per topic; built for comparison in `landing-lights.html` (amber opening + Mobile, coral Web, green Backend, blue AI). Latest version is `landing-steps.html` (2026-12-26), all from Akash's feedback: always exactly one topic showing (no empty in-between), 12 steps (3 projects per topic, each with its own laptop screen), Mobile in React Native cyan `#61dafb`, Web in JavaScript yellow, Backend green, AI blue, amber only on the opening, and a quick way back up (Top button, plus a shorter scroll track once the end is seen). Akash said it looks fine but needed too much scrolling per project, so each project now takes about 0.45 of a screen and the small stories play by themselves (whole laptop part 7.3 screens, was 13). Akash then asked for a clearer change of topic: the laptop now crosses to the other side with a dip of the lid, the topic's own command runs in a terminal (`yarn start`, `npm run dev`, `python manage.py runserver`, `uv run main.py`), and each topic has an icon (menu, heading, terminal). Waiting for Akash's OK. No site code changed yet. Next: landing approval, design doc, then plan.
- v2 bugs seen: horizontal overflow (desktop + mobile), unreadable project card text, FoodieRoute image unavailable, title typos.

---

## Decisions log (per PLAN_V2.md "Decisions to confirm")

| # | Decision | Status |
|---|---|---|
| 1 | Navbar links: `About`, `Projects`, `Contact` | ✅ Confirmed (proceeded with default) |
| 2 | About 3D frame: polished tilted card | ✅ Confirmed (built with default style) |
| 3 | "How I Build" placement: keep in About, remove from Skills | Confirmed for About side; Skills removal happens when Skills work starts |
| 4 | Achievements data: new `Achievement_Data_V2.jsx` | ✅ Confirmed (created with pills/works/cards exports, seeded from v1) |
| 5 | Projects `accentColor` + `timeline` fields | Pending |
| 6 | Achievements pills: visual-only | ✅ Confirmed (no click filter wired) |
| 7 | Skills 4c right pane: placeholder | ✅ Confirmed (subject items + "coming soon" placeholder) |
| 8 | Contact left/right placeholder: empty/TBD | ✅ Confirmed (dashed-border placeholder column reserved with subtle orb + "// reserved") |

---

## Notes

- v1 production site is not touched. All v2 work lands under `src/v2/`. Borrowed v1 components are copied (not symlinked).
- Dev server runs on `localhost:3001` (port 3000 was occupied at startup).
- Pre-existing React SVG-attribute warnings in console are not in scope to fix.

## Open questions

_None right now._
