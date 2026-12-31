---
paths:
  - "src/v3/**"
---

# Analytics of version 3

`src/v3/ANALYTICS.md` lists every event and where it is sent from.

When a section of v3 is changed, and always before committing such a change:

1. Look up the events of that section in `ANALYTICS.md` and check that each is still sent at the moment described there. Moving or replacing a button, card, sticker, folder or blank must not lose its `track()` call.
2. A new thing to click or a new section gets its own event: add it to `analytics/events.js`, call `track('name', ...)`, and add it to `ANALYTICS.md`. A new section also goes into `SECTIONS` in `analytics/followSections.js`.
3. Run `npm run check:analytics`.
4. Use the changed section in the browser and look for its `[analytics]` lines in the console (level "Verbose"). The check in step 3 cannot see events that are sent at the wrong moment.
5. Say in the answer which events were checked.

Never send what a visitor typed. Keep `VITE_ANALYTICS=off` in `.env`.
