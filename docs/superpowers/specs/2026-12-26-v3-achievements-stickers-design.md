# v3 achievements: stickers on the closed laptop

Approved by Akash on 2026-12-26, after a demo with two alternatives (event passes, 300 dots). Built the same day.

**Why:** the last thing a visitor sees before Contact should be proof from outside Akash's own projects. The page opens with the laptop's lid rising; it ends with the same laptop closed.

## What a visitor sees

- One section between the other sections and Contact, titled "What I picked up along the way". It replaces both Hackathons and Achievements in the list of sections.
- **Right:** the closed laptop from above, slightly tilted: same metal and "AB" as the lid on the opening. Its lid carries one sticker per achievement, at different sizes and angles.
- **Left:** the title, then the details of one sticker: name, result, one or two lines, and a link if there is one. AceHack 4.0 is shown first.
- **Light:** the amber light of the opening behind the laptop. No other glow.
- **Arriving** (changed by Akash after the first build; the stickers used to land one by one): the laptop as last seen in the projects slides in from the right, turns 180 degrees and closes its lid, which shows the stickers. He asked for one single flow, so all three start and stop together, in about 2.5 seconds. Once per page load, not tied to the scroll position.
- **Pointing at or tapping a sticker, or pressing Enter on it:** its corner peels up and the text on the left changes to it. It stays until another one is chosen.
- **Phones (820 px wide or less):** title, then the lid turned upright, then the details below. The details keep a fixed height, so the page does not jump. Every sticker is at least 44 px in both directions.
- **Reduced motion:** stickers are already in place and the text changes without movement.
- **Screen readers and keyboard:** every sticker is a button named after its achievement, and the changed details are read out. Tab alone does not choose a sticker (changed while building): otherwise the link of a sticker could not be reached with the keyboard.

## Stickers

Drawn for this page in its existing colours (amber, cyan, yellow, green, blue, white, black). No official logos.

| Sticker | Size | Details | Link |
|---|---|---|---|
| AceHack 4.0 | Largest | 15th of 300+ teams, with the water saver. Team lead and backend developer | Code |
| DUHacks 2.0 | Medium | A web app for booking doctors, built in 12 hours | Code |
| AceHack 3.0 crew | Medium | On the organizing team; designed and maintained the event website | |
| TechUtopia | Medium | Led the work on the college fest's website, built with WordPress | |
| NPTEL C | Medium | Programming in C, Elite + Gold, IIT Kharagpur | |
| Research paper | Medium | "Under review" on the sticker itself. Paper on an IoT system that prevents water wastage | None until it is published |
| NPTEL Python | Small | The Joy of Computing using Python, IIT Madras | |
| AWS | Small | Course certificate in AWS SysOps. Never worded as "AWS Certified" or "Associate" | |
| Claude Code | Small | Certificate from Anthropic | |
| eLitmus | Small | 99.63 percentile in Verbal | |

## Facts from Akash (2026-12-26)

- AWS: the certificate is from a course, not the official exam.
- Paper: under review, not published, no link yet.
- TechUtopia: he worked on the WordPress site and was leading. v1's "led the backend team" is not used.

## Not included

- Springer, or any other venue, until the paper is accepted.
- Dates of the hackathons: the site and the resume disagree.
- NPTEL Data Science and the "80% average": in v1 but not in `my-info/`.
- AceHack 2.0 as organizer: the resume and `my-info/` only have 3.0.
- Cambridge Linguaskill: no result is recorded.
- Dragging stickers, a menu entry for this section, any change to v1, v2 or the opening laptop.

## Approaches

1. **Stickers on the closed laptop.** Chosen by Akash: it closes the story the opening starts, and suits hackathons and certificates alike. Costs the most drawing.
2. Certificates pinned to a wall. Easy to read, but it ends up as a card grid, which v3 avoids.
3. 300 dots with the 15th lit. Striking, but only tells the AceHack story.

Separate Hackathons and Achievements sections were also considered. Akash chose one: AceHack would otherwise appear twice.

## How it is built (Claude's calls)

- Text, order, size, place and angle of the stickers in `src/v3/data/achievements.js`; the section in `src/v3/screens/Achievements/`.
- It is the same 3D laptop as in the projects: `Base.jsx`, `Slab.jsx` and the last project screen are shared. The scroll engine is not involved. The three moves are three CSS animations with the same time and their own curves.
- Plain CSS and one IntersectionObserver, as in Education. No new packages.
- `src/v3/FEATURES.md` and `state.md` are updated in the same change.

## Done when

- Lint is clean for v3 and the build passes.
- Checked in Chromium at 1440x900, 1920x1080, 1366x640, 1024x768, 820x1180 and 390x844: no sticker covers another's text or hangs off the lid, and nothing scrolls sideways.
- Pointer, touch, keyboard and reduced motion all work. v1 and v2 still load.
