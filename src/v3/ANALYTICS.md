# Analytics of version 3

Counts visits to version 3 in the Analytics of the Firebase project `portfolio-406af`, which is Google Analytics underneath. The page uses Google's tag directly, without the `firebase` package; `analytics/track.js` says why. v1 and v2 are not measured.

**Keep this file current:** when an event is added, changed or removed, update it in the same change.
Last updated: 2027-01-01

## On and off

| File | Used by | Value |
|---|---|---|
| `.env` | `npm run dev` | `VITE_ANALYTICS=off` |
| `.env.production` | `npm run build`, so the live site | `VITE_ANALYTICS=on` |

Restart `npm run dev` after a change. A variable of the same name in Vercel's settings wins over the file; it needs a new deployment.

Even when it is on, nothing is loaded or sent:

- on a built site at an address that is not in `LIVE_ADDRESSES` in `analytics/config.js`. **A new domain has to be added there.**
- in a browser that opened the page with `?me` once. This keeps Akash's own visits out. `?me=off` counts that browser again.
- for time zones in Europe, because analytics cookies need consent there and the page has no banner.

## Events

"Once" means once per page load. Sending happens in the file named; its folder is `src/v3/`.

| Event | When | Details | Sent from |
|---|---|---|---|
| `section_view` | A section was in the middle of the screen for 1 second, once each | `section` | `analytics/followSections.js` |
| `section_time` | The visitor leaves a section or the tab, after at least 1 second | `section`, `seconds` | the same |
| `project_view` | One of the 12 projects was on the laptop for 1 second, once each | `section` (topic), `item` (project) | the same |
| `project_time` | The visitor leaves that project or the tab | `section`, `item`, `seconds` | the same |
| `contact_from_header` | Contact in the header | | `screens/Showcase/Showcase.jsx` |
| `nav_click` | Any other button that moves the page: header, "See my work", project names, scroll hint, Top | `item` | the same |
| `project_tag` | A project that is far away on the rope is clicked | `item` (topic: project) | the same |
| `resume_open` | The Resume button on the opening. Visits straight to `/resume` are in Google's `page_view` | `place` | the same |
| `resume_mode` | On a phone, the other way of showing the resume is chosen | `item` (page for "Original layout", read for "Larger text") | `screens/Resume/Resume.jsx` |
| `resume_download` | "Download PDF" on `/resume` | | `screens/Resume/Resume.jsx` |
| `profile_open` | GitHub, LinkedIn or LeetCode | `item`, `place` (opening, laptop, contact, resume) | `screens/Showcase/Showcase.jsx`, `components/Laptop/screens/profiles/Profile.jsx`, `screens/Contact/Contact.jsx`, `screens/Resume/Resume.jsx` |
| `education_card` | Every click on a card, also on the front one, or on its command on the laptop | `item`, `place` (card, laptop) | `screens/Education/CardStack.jsx` |
| `education_details` | The details of a school were open for 1 second, once each | `item` | `screens/Education/Place.jsx` |
| `folder_open` | An own project is opened | `item` | `screens/MoreWork/MoreWork.jsx` |
| `project_link` | "See it live" or "Code" in an own project | `item`, `place` | `screens/MoreWork/Page.jsx` |
| `sticker_view` | A sticker is clicked, tapped, or pointed at for 1 second, once each | `item` | `screens/Achievements/Achievements.jsx` |
| `hobby_click` | The phone is clicked, on the hobby it shows then | `item` | `screens/Contact/PhoneStand.jsx` |
| `letter_typed` | First typing in a blank, once each | `item` (name, message, email) | `screens/Contact/Letter.jsx` |
| `letter_send_click` | "Send the letter", or Enter in the letter | | the same |
| `letter_incomplete` | It was pressed, but a blank was missing or wrong | `item` | the same |
| `letter_sent` | splitforms accepted the letter | | the same |
| `letter_failed` | It did not | | the same |
| `email_click` | An email link | `place` (contact, letter, resume) | `screens/Contact/Contact.jsx`, `screens/Contact/Letter.jsx`, `screens/Resume/Resume.jsx` |

Sections: opening, projects, own projects, education, achievements, contact.

Google adds visits, country, device, source and a few events of its own, such as `page_view`, `scroll`, `click` and `form_start`.

## Rules

- Never send anything a visitor typed. Google forbids personal data in Analytics.
- Only what the visitor does counts. The first sticker the page picks, the profiles and hobbies taking turns and the cards coming in do not.
- Write the name in the call, `track('name', { ... })`, or the check cannot find it.
- Use `section`, `item`, `place` and `seconds` for the details. Another name has to be set up in Google Analytics first.
- Time counts while the tab is visible, also when nobody is looking at it. A few very long times are normal.
- `section_time` and `project_time` can come several times per visit. The sum is the time spent.

## Testing a change

1. `npm run check:analytics`: every event in `analytics/events.js` is sent somewhere, is in this file, and nothing else is sent. It cannot tell whether an event is sent at the right moment.
2. `npm run dev`, open the browser console, show "Verbose" messages and use the section. Each event is printed as `[analytics] name {details}`, also with analytics off.
3. Only to test Google Analytics itself: set `VITE_ANALYTICS=on` in `.env`, restart, and look in Google Analytics > Admin > DebugView. Set it back to `off`.

A hook in `.claude/settings.json` runs step 1 before each commit Claude makes and stops the commit if it fails. For commits made by hand, run it yourself.

## Setting up Google Analytics, once

Open the project in Firebase, then Analytics > "View in Google Analytics".

1. Admin > Custom definitions: create the event-scoped dimensions `section`, `item` and `place`, and the metric `seconds` (unit: seconds). Without them the events are counted but their details do not show in reports. They only work from then on.
2. Admin > Data retention: 14 months instead of 2.
3. Admin > Events: mark `resume_open`, `resume_download`, `letter_sent` and `contact_from_header` as key events, once they appear there.

## Reading it

- Who is there now: Reports > Realtime
- How often each thing happened: Reports > Engagement > Events
- How far visitors get: users per `section` for `section_view`, in the order of the page
- Where they come from: Reports > Acquisition. Share links such as `/?utm_source=resume` or `/?utm_source=linkedin` to tell them apart.

Ad blockers hide some visitors, so the real numbers are higher.
