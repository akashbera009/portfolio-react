# v3 one laptop: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** the laptop on `/v3` stays with the visitor from the last AI project, through own projects and education, to Achievements.

**Architecture:** own projects become step 13 of the sticky laptop section, driven by `engine.js`, which also flies the folders out of Finder. From there on the laptop of Achievements (`ClosingLaptop`) carries on: it takes over behind the folders and has three stations (folders, education, achievements). A station is a set of CSS values, and CSS transitions play the way between them, so turning around needs no extra code.

**Tech stack:** React 18, plain CSS, plain JS. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-26-v3-one-laptop-design.md`

## Global constraints

- Nothing in `src/v3/` imports from v1, v2 or shared. v1 and v2 are not touched.
- Commands exactly: `cd ..`, then `open own-projects`. Heading stays "Things I built on my own time".
- Phone layout at 820 px wide or less.
- No new glow. No light of its own for the laptop in Education.
- Reduced motion: only finished states, no transitions.
- The working tree holds uncommitted work by Akash in many of these files. Build on it; never restore, stash or discard it. Commit only if Akash has said so.
- No test runner in the repo: pure functions are checked with `node`, the rest with a Playwright script in the session's scratch folder against `npm run dev` (port 3000).

## Review focus

- Scrolling quickly from AI to Education: the terminal is skipped, the folders still land, one laptop at all times (Task 2, 4).
- Reloading in the middle of Education or Contact: the laptop is at its station at once, without flying across the page (Task 4).
- Resizing or turning a phone while folders are out or the laptop is in Education: everything stays in place (Task 2, 4).
- Tab from the menu to a folder that is not out yet: the page goes to own projects and the folder has the focus (Task 2).
- Low windows (1366x640, 844x390, 375x667): heading, all four folders and their names fit under the menu (Task 2).

## Task 1: the step, its terminal and Finder

**Files**
- Modify `src/v3/lib/timeline.js`, `src/v3/data/moreWork.js`, `src/v3/components/Laptop/Boot.jsx`, `src/v3/components/Laptop/screens/index.js`, `src/v3/components/Laptop/screens.css`, `src/v3/components/Icon/Icon.jsx`, `src/v3/screens/Showcase/engine.js`, `src/v3/screens/MoreWork/Folder.jsx`
- Create `src/v3/components/Laptop/screens/Finder.jsx`

**Interfaces, produces**
- `timeline.js`: `STEPS = 13`, `OWN = 12` (the step), `OWN_TOPIC = 4`. `FULL[12] = 0.9`, `QUICK[12] = 0.4`; other lengths unchanged. `topicOf(12) === 4`.
- `moreWork.js`: `export const ownTerminal = { commands: ['cd ..', 'open own-projects'] }`
- `Folder.jsx`: `export const ICONS` (used by Finder too).
- `Finder.jsx`: default export without props. One `<span className="finder-item" data-finder-item>` per project in `moreWork` order: a small blue folder with its icon, and the name. Title "own-projects". Added last to `screens`.

**Steps**
- [ ] Check with `node --input-type=module`: `buildMap(FULL)` has 13 starts, `starts[11]` is 5.86, `starts[12]` is 6.31 and `end` is 7.21 (within 0.001); `stepAt(map, 6.4) === 12`; `topicOf(11) === 3`; `topicOf(12) === 4`. It fails.
- [ ] Change `timeline.js`; the check passes.
- [ ] `Boot.jsx`: a fifth `.boot-topic` (class `topic-3`, so it is blue) with prompts `~/ai $` and `~ $`, one per command, and a new `folder` icon in `Icon.jsx`. The second prompt is a `.boot-line` holding a `[data-command]`.
- [ ] `drawBoot`: type every `[data-command]` of the topic. One command: as today (0.14 to 0.44). Two: 0.14 to 0.26 and 0.36 to 0.6; the second prompt shows from 0.32.
- [ ] `engine.js` with a fifth topic: `LID_EDGE` and the lights use `Math.min(topic, 3) + 1`; `SIDE[4] = 0` (centre); `showTopic(-1)` and `showProject(-1)` during `OWN`; no story for it (`isFirst(OWN)` is false).
- [ ] Going from `OWN` back to AI never starts a terminal.
- [ ] Finder CSS in `screens.css`: dark Mac window, four folders in a row, sizes in em.
- [ ] Browser check at 1440x900 and 390x844: at scroll 6.6 the terminal text is `cd ..` and `open own-projects`, then Finder shows four items; the first 12 steps show the same screens and texts as before.

## Task 2: the folders fly out

**Files**
- Modify `src/v3/screens/Showcase/Showcase.jsx`, `showcase.css`, `engine.js`, `src/v3/screens/MoreWork/MoreWork.jsx`, `moreWork.css`, `src/v3/V3Root.jsx`
- Create `src/v3/screens/Showcase/folders.js`

**Interfaces**
- Consumes: `OWN`, `[data-finder-item]`.
- Produces:
  - `<MoreWork onReach={() => void} />`, rendered by `Showcase` inside `.stage` instead of by `V3Root`. `onReach` is called when a folder gets the focus; `Showcase` answers with `goTo(OWN)`.
  - `folders.js`: `createFolders(track)` returns `{ measure(drawAtRest), draw(out) }`. `measure` calls `drawAtRest()` (laptop in front, `out = 0`), reads the four Finder items and the four `.more-folders li`, and keeps the offsets. `draw(out)` places each `li` for `out` 0 (on its Finder item) to 1 (in the row, `transform: ''`).
  - The engine value `out` (0 to 1) and `goTo(OWN)`.

**Steps**
- [ ] Browser check, failing first: at scroll 7.0 after 4 s all four folders are in the row, opaque, not overlapping each other, the heading or the menu, and inside the window, at 1440x900, 1920x1080, 1366x640, 1024x768, 844x390, 820x1180, 390x844 and 375x667.
- [ ] Lay out `.more` as an absolute layer over the stage (no background, `pointer-events: none` except on folders that are out). Folder width also depends on `svh`, so the row fits; under 500 px height the line under the name is left out.
- [ ] `engine.js`: `out` runs to 1 in 1.6 s once `step === OWN` and Finder is showing, and back to 0 in 0.7 s. In it: 0 to 0.3 Finder is simply seen, each folder flies for 0.5 starting at `0.3 + 0.06 * i`, the laptop moves back from 0.35 to 1.
- [ ] Laptop moved back (`out = 1`): centred, size 0.62, `rotateX(-9deg) rotateY(0deg)`, lid at 6 degrees, no pointer tilt, desk light 0, glow at 40%.
- [ ] Dimming: a `.veil` in the colour of the ground between laptop and folders, up to 0.62. Not `opacity` on `.laptop`: that flattens its 3D.
- [ ] The Finder items are hidden as soon as the real folders leave them (`out > 0.3`).
- [ ] Leaving `OWN` upwards: the step changes only once `out` is back at 0, so the folders return to a Finder that is still there. Menu and Top jumps too.
- [ ] Past the end of the track with the terminal still running: go straight to Finder and run `out` at three times the speed.
- [ ] `measure` runs before the first flight and again on resize; reduced motion or a first draw at `OWN` sets `out` to 1 at once.
- [ ] Folders keep `visibility: visible` with `opacity: 0` until they are out, so Tab reaches them; focus calls `onReach`.
- [ ] Browser checks: the one above passes; reversing at `out` about 0.5 and scrolling back to AI leaves "Learning now" on the laptop with no folder visible; Tab to the first folder from the top of the page lands on own projects; opening and closing a folder window works with mouse, Enter and Esc; resizing at `out = 1` leaves the folders in the row.

## Task 3: the laptop's values as stations

Prepares `ClosingLaptop`. Afterwards Achievements looks as before, except that the laptop starts from given values instead of from the right edge.

**Files**
- Modify `src/v3/screens/Achievements/closingLaptop.css`, `ClosingLaptop.jsx`, `Achievements.jsx`

**Interfaces, produces**
- `ClosingLaptop({ station, instant, closed, onArrived, children })`. `station` is `'folders' | 'education' | 'achievements'`, set as `data-station`. `instant` turns transitions off. `onArrived(station)` fires when the slowest transition (`--lid`) ends.
- Registered properties with transitions on `.closing`: `--x`, `--y` (length), `--size` (number), `--turn` (angle), `--shut` (number: view from above, lean, amber light), `--lid` (number: 0 open, 1 closed).

| Station | `--x --y --size` | `--turn` | `--shut` | `--lid` | Time |
|---|---|---|---|---|---|
| folders | written by JS | 0deg | 0 | 0 | 1.4s |
| education | written by JS | 22deg | 0 | 0.55 | 1.4s |
| achievements | 0, 0, 1 | 185deg, phones 273deg | 1 | 1 | 2.4s |

**Steps**
- [ ] Replace the keyframes and `--slid`, `--turned` with these. `--x --y --size` go on `.closing` itself (`transform`), not on `.closing-pose`, so the perspective moves along. Keep the three existing curves: slide for `--x --y --size`, turn for `--turn`, shut for `--shut` and `--lid`.
- [ ] Remove the blue `.closing-glow`; the amber one stays.
- [ ] `closed` is true only at `achievements` after arriving; it goes false when the station changes, so the lid front and base are drawn again.
- [ ] Hide `.finder-item` inside `.closing`: its Finder is empty.
- [ ] Browser check: forcing `education` then `achievements` ends with the lid and stickers in the same place as before the change (within 1 px at 1440x900 and 390x844), and all ten stickers can be chosen.

## Task 4: the journey

**Files**
- Create `src/v3/lib/stationAt.js`, `src/v3/screens/Achievements/stations.js`
- Modify `src/v3/V3Root.jsx`, `src/v3/screens/Finale.jsx`, `Achievements.jsx`, `achievements.css`, `src/v3/screens/Education/Education.jsx`, `education.css`, `src/v3/screens/Showcase/Showcase.jsx`, `engine.js`, `showcase.css`

**Interfaces**
- Consumes: `ClosingLaptop` from Task 3, engine value `out`.
- Produces:
  - `stationAt(now, { educationTop, placeMiddle, height })` returns a station. All from the top of the window. Achievements from `placeMiddle < 0.95 * height`, left again above `1.1 * height`; otherwise education from `educationTop < 0.6 * height`, left again above `0.75 * height`; otherwise folders. `now` is the present station or `null` on load, which uses the entering limits.
  - `Showcase` handle (`forwardRef`, `useImperativeHandle`): `restingLid()` returns `{ x, y, width }` of the lid at `out = 1`, measured from the top left of the stage at the end of the track; `isBack()` is `out === 1`; `lend(lent)` hides or shows its laptop and fades the veil out or in (0.4 s); `onBack(callback)` runs once when `out` reaches 1.
  - `stations.js`: `followStations({ place, closing, spot, showcase, onStation })` returns `{ finishNow(), stop() }`. `onStation(station, instant)`.
  - `Education({ laptopSpot })`: an empty `.education-laptop` under the text gets this ref.

**Steps**
- [ ] `node` check for `stationAt`, failing first: height 1000 with `(educationTop, placeMiddle)`: from `null`, (700, 1900) is folders, (500, 1700) is education, (-300, 900) is achievements. From education, (700, 1900) stays education and (800, 2000) is folders. From achievements, (-100, 1050) stays and (0, 1150) is education.
- [ ] `.education-laptop`: 16 / 10.2, width `min(100%, 420px)` below the text; phones `min(56vw, 240px)`, centred, between text and cards. The space is always there, so nothing shifts.
- [ ] `stations.js` writes `--x --y --size` for a station from the offset between the laptop's own place and its goal. Both scroll with the page, so this is done once per station and on resize. For `folders`, correct once by comparing the two lids' boxes.
- [ ] Handover down: wait for `isBack()`, `lend(true)`, show the closing laptop at `folders`, then set `education`. Handover up: set `folders`, and on `onArrived('folders')` hide it and `lend(false)`. If the visitor turns around in between, only the goal changes.
- [ ] Layers: `.stage` gets `z-index: 5` so the laptop passes behind the folders; `.achievements-laptop` has 4 while travelling or in Education (above Education's 3) and its usual 2 once it has arrived in Achievements.
- [ ] `travel.js` `onAway` calls `finishNow()`: straight to `achievements`, closed. This replaces `seen` and `skipped` in `Achievements.jsx`, together with its IntersectionObserver.
- [ ] On load, on resize and with reduced motion, `instant` is true.
- [ ] Browser checks at 1440x900, 1920x1080, 1366x640, 1024x768, 820x1180 and 390x844:
  - at every 0.1 screen from AI to Contact, going down slowly, going up slowly, and in fast jumps, exactly one laptop is visible
  - at the handover the two lids differ by at most 2 px
  - in Education the laptop is inside its spot and overlaps neither text nor cards
  - turning around in the middle of each way ends in the right station
  - reload in Education, Achievements and Contact: at its station in the first frame
  - the menu's Contact link from the opening: closed laptop on the table, letter opens
  - Achievements to Contact and back works as before
  - reduced motion: no transition runs
- [ ] Look at screenshots of each station and halfway between them. Record frame times from own projects to Achievements: no long run above 17 ms.

## Task 5: notes and final checks

- [ ] `src/v3/FEATURES.md`: section table (3, 4, 5), scroll map (6.31 own projects, 7.21 end; way back up 3.76), sections 2 to 5, reduced motion, "Where to change things", date.
- [ ] `CLAUDE.md`: the laptop now carries on through own projects and education; `MoreWork` is rendered inside `Showcase`.
- [ ] `state.md`: new ticked entry with what was checked and what was not (Safari, real phone).
- [ ] `npx eslint src/v3` and `npm run build` pass; `/` and `/v2` load without new errors.
