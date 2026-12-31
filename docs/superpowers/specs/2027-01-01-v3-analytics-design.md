# Analytics for version 3

Status: approved by Akash and built on 2027-01-01. He also asked for a file that switches it on and off. What is sent now is in `src/v3/ANALYTICS.md`. One change while building: Google's tag directly instead of the `firebase` package, because that lost whole visits when Firebase's server answered without the measurement ID (about 1 in 7 answers that day).

## Why

Akash wants to know who visits in general terms (how many, from where, on what), how far they get, what they spend time on and what they click. Version 3 becomes the default page, so only version 3 is measured. v1 and v2 are not touched.

## Asked for by Akash

- Firebase Analytics, with his own Firebase project
- How far down visitors go, which sections they see and for how long
- Clicks on the education cards, opened own projects, stickers looked at, hobby clicks
- Typing in the letter and clicks on "Send the letter"
- Clicks on Contact in the header, counted separately
- A Markdown file about it, and a Claude rule that the tracking is checked whenever a section changes and is committed

## What is counted

"Once" means once per page load.

| Event | When | Details |
|---|---|---|
| `page_view`, sessions, country, device, source | Automatic | |
| `section_view` | A section was in the middle of the screen for 1 second, once each | `section` |
| `section_time` | The visitor leaves a section or the tab | `section`, `seconds` |
| `project_view` | One of the 12 laptop projects was showing for 1 second, once each | `section` (topic), `item` (project) |
| `project_time` | The visitor leaves that project or the tab | `section`, `item`, `seconds` |
| `contact_from_header` | Contact in the header | |
| `nav_click` | Any other header button, "See my work", Top | `item` |
| `education_card` | Every click on a card, or on its command on the laptop | `item`, `place` (card or laptop) |
| `education_details` | The school details were open for 1 second, once per card | `item` |
| `folder_open` | An own project is opened | `item` |
| `project_link` | "See it live" or "Code" in an own project | `item`, `place` (the text of the link) |
| `sticker_view` | A sticker is clicked, tapped, or pointed at for 1 second, once each | `item` |
| `hobby_click` | The phone is clicked or tapped | `item` |
| `letter_typed` | First typing in a blank, once per blank | `item` (name, message or email) |
| `letter_send_click` | "Send the letter" is pressed | |
| `letter_incomplete` | It was pressed with a blank missing | `item` |
| `letter_sent`, `letter_failed` | The answer from splitforms | |
| `resume_open`, `email_click` | Those links | `place` |
| `profile_open` | GitHub, LinkedIn, LeetCode | `item`, `place` (opening, laptop or contact) |

Sections: opening, projects, own projects, education, achievements, contact.

## Rules that matter

- **Never what someone typed.** Only that a blank was used. Google forbids personal data in Analytics.
- **Depth is counted in sections and projects, not in percent.** The page gets shorter after the end was seen (`QUICK` in `lib/timeline.js`), so a percentage would change meaning halfway.
- **Passing through does not count.** Contact in the header scrolls past every section; the 1 second limit keeps those out.
- **Things the page does by itself do not count:** the first sticker it picks, profiles and hobbies taking turns, cards coming in.
- **Time counts only while the tab is visible.**
- Chess and Badminton are not links. Taps on them are counted all the same.
- Counted only on the live address. Local pages print events in the console and send nothing; test deployments send nothing. `VITE_ANALYTICS` is `off` in `.env` for local work and `on` in `.env.production` for the live site.
- Opening the site once with `?me` stops counting that browser, so Akash's own visits stay out.
- No ad tracking. Nothing is loaded for visitors whose time zone is in Europe, because analytics cookies need consent there and there is no banner.
- Google's tag loads after the page. If it is blocked or fails, the page behaves the same.

## How it is built

- `src/v3/analytics/events.js`: the only list of events
- `src/v3/analytics/track.js`: `track(event, details)`; loads Google's tag
- `src/v3/analytics/followSections.js`: views and time
- `src/v3/analytics/config.js`: the measurement ID and the live address
- Started in `V3Root.jsx`, so it works at `/v3` now and at `/` later
- Each section calls `track` where the action already happens. Nothing runs on every frame of `engine.js`.

## Keeping it working

- `src/v3/ANALYTICS.md`: every event, where it is sent from, how to test it, how to read it in Firebase
- `.claude/rules/analytics.md`: when something in `src/v3` changes, check its events, test them in the browser, update `ANALYTICS.md` in the same commit
- `npm run check:analytics`: fails if an event in the list is no longer sent anywhere, is sent but not in the list, or is missing from `ANALYTICS.md`
- A hook in `.claude/settings.json` runs that check before a commit made by Claude and stops the commit if it fails. It does not cover commits made by hand.

The check finds removed or renamed events. It cannot tell whether an event still fires at the right moment; the browser test in the rule is for that.

## Approaches

1. **Named events sent by each section (proposed).** Readable reports, and only what matters. Each new part of the page needs its own line, which the rule and the check cover.
2. Google's automatic tracking only. No work, but it sees one page, scrolling to 90% and links to other sites: no sections, cards, stickers, folders or letter.
3. Record every click by its place in the page. Nothing to maintain, but names change with the markup and the reports are hard to read.

## Akash does in Firebase and Google Analytics

1. Create the project with Analytics on, add a Web app, send the `firebaseConfig`
2. In Analytics > Admin > Custom definitions, add `section`, `item` and `place` as dimensions and `seconds` as a metric. Without this the events are counted but their details do not show in reports, and it does not work backwards.
3. In Analytics > Admin > Data retention, choose 14 months instead of 2
4. Mark `resume_open`, `letter_sent` and `contact_from_header` as key events

## Not included

Making version 3 the default at `/`, a consent banner, session recordings, a dashboard on the site.

## Tested by

All events in the browser with mouse, touch and keyboard, at desktop and phone size, with reduced motion and with Firebase blocked; the header jump to Contact; closing the tab. After going live: Realtime in Firebase.
