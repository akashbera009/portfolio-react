# Version 3: what the page does

What a visitor sees and what happens on scroll, section by section, for the page at `/v3`.

**Keep this file current:** when a change alters what a visitor sees or can do, update it in the same change.
Last updated: 2026-12-26

## The page from top to bottom

| Section | What it is | On scroll |
|---|---|---|
| 1. Opening | Name, buttons, laptop showing GitHub, LinkedIn and LeetCode | Text leaves, laptop moves to the centre |
| 2. Projects | One laptop, 4 topics, 3 projects each | Laptop stays on screen, its content changes |
| 3. Own projects | List of 4 projects | Scrolls normally, no animation |
| 4. Contact | Email and profile links | Scrolls normally, no animation |

## Scroll map

Sections 1 and 2 share one long scroll while the laptop stays on screen. Distances are in screen heights from the top: 1 means one full screen scrolled.

| From | Topic (colour) | Project | On the laptop |
|---|---|---|---|
| 0 | Opening (amber) | | GitHub, LinkedIn, LeetCode |
| 0.36 | Mobile (cyan) | TotalGhar | Code, with the app on a phone |
| 1.36 | | Wanderobe | React Native upgrade, with the app on a phone |
| 1.81 | | Thousand Greens | Swift and Kotlin code, with the app on a phone |
| 2.26 | Web (yellow) | TotalGhar | Admin panel |
| 2.71 | | Zuumm | Flights and seat map |
| 3.16 | | Loveya | Story editor |
| 3.61 | Backend (green) | TotalGhar | Order code and server log |
| 4.06 | | Zuumm | Payment check |
| 4.51 | | Thousand Greens | Tests |
| 4.96 | AI (blue) | Zuumm | Travel assistant |
| 5.41 | | Noto | Note summary |
| 5.86 | | Learning now | Tool-calling program |
| 6.31 | | | Laptop scrolls away, own projects follow |

There is always exactly one topic showing. A change of project plays to the end by itself, so stopping anywhere looks finished.

## 1. Opening

**When the page loads:** the laptop starts almost closed on the right (below the text on phones). The lid opens in about 2 seconds and the amber light behind it grows.

**Profiles**
- One profile is on the laptop, the other two float small beside it. LinkedIn starts on the laptop, with GitHub on the left and LeetCode on the right.
- A small one shows the site's name, a picture and one number: contributions, connections or questions solved. It peeks out from behind the lid, leans at the same angle as the laptop's screen, and its outer quarter fades into the background.
- They move on every 4.5 seconds: the right one goes onto the laptop, the one on the laptop goes to the left, and the left one passes behind the lid to the right.
- Pointing at or clicking a profile or its link stops this. It starts again after 8 seconds without that, even if the mouse is still resting there. Moving the mouse elsewhere on the page does not stop it.
- Clicking a small one (tapping it on phones) swaps it with the one on the laptop. The new one slides in from the side it was on.
- Pointing at a GitHub, LinkedIn or LeetCode link in the text also brings that profile up. Reaching the link with the keyboard brings it up and keeps it there.
- Clicking the laptop screen, or a link in the text, opens the real profile in a new tab.
- The link of the profile on the laptop is highlighted.

**Buttons:** "See my work" goes to the first project. "Resume" opens the PDF.

**When scrolling starts**
1. The two small profiles go back behind the lid almost at once.
2. The laptop moves to the centre, grows, and its lid opens fully.
3. At 0.36 the text and product names fade out, the profiles slide off the screen to the left, the light turns cyan and the Mobile text comes in.

Scrolling back to the top reverses this, and the profiles start moving again.

## 2. Projects

**New topic**
- The light, the laptop's metal and the text take the topic's colour.
- The laptop crosses to the other side of the centre, and its lid dips on the way. Mobile and Backend sit slightly right, Web and AI slightly left.
- A terminal slides in, types the topic's own command, then slides away to show the project:

| Topic | Command |
|---|---|
| Mobile | `yarn start` |
| Web | `npm run dev` |
| Backend | `python manage.py runserver` |
| AI | `uv run main.py` |

**New project in the same topic:** the laptop screen slides up to the next one, the project text on the right changes, the project's name is marked in the list on the left, and the light pulses.

**Phone:** stands in front of the laptop during Mobile only.

**Small stories:** the first project of each topic plays one, by itself, going down.
- Mobile: the slider goes to 500 bricks and the order is placed.
- Web: the same order arrives in the admin panel.
- Backend: the server saves the order, then sends the alert.
- AI: a travel request is typed, understood and answered with flights.

**Scroll hint:** after 10 seconds without scrolling on the first project, a "Scroll to see the next project" button appears ("Swipe up" on touch screens). It does not come back once the visitor has moved past that project, until the page is reloaded.

**Going back up**
- Screens and terminal move in the opposite direction, and stories are shown already finished.
- After reaching the end of the laptop part, the way back is shorter: 3.36 screens instead of 6.31, without terminals. The full length returns at the top of the page.
- A "Top" button appears while scrolling up.

## 3. Own projects and 4. Contact

- **Things I built on my own time:** Water saver, YuktiVerse, Meridian and Inventory management. Each name opens the project in a new tab.
- **Contact:** the email address opens a mail app. GitHub, LinkedIn and LeetCode open in a new tab.

## Everywhere

- **Menu:** Mobile, Web, Backend and AI jump to the topic without flicking through the projects between. Contact goes to the bottom. The current topic is marked. After the opening, the name appears on the left and goes back to the top.
- **Project names** in the list on the left jump to that project.
- **Pointer:** with a mouse, the laptop turns slightly towards it, most on the opening.
- **Light on the laptop:** a glare on the screen and a highlight on the metal slide as it turns. White screens light up the keys, and the keyboard is darker while the lid is low.
- **Phones (820 px wide or less):** laptop above, text below, menu with icons across the top. Product names are left out on phones 720 px high or less.
- **Reduced motion:** the lid is already open, profiles do not move by themselves (clicking still swaps them), there are no terminals or slides, and stories are shown finished.
- **Screen readers:** the laptop is skipped. They get the full project list and the profile numbers as text.

## Where to change things

| To change | Edit |
|---|---|
| Name, role, intro, resume, email, product names | `data/profile.js` |
| Profiles: links, order, which one starts on the laptop, repositories, LinkedIn connections, the number on the small versions | `data/profiles.js` |
| GitHub and LeetCode numbers | Run `npm run refresh:profiles` |
| Topics, projects, terminal commands | `data/topics.js` |
| Own projects | `data/moreWork.js` |
| Scroll distances | `lib/timeline.js` |
| Profile timing (4.5 and 8 seconds) | `SECONDS_EACH`, `SECONDS_STILL` in `screens/Showcase/opening.js` |
| Lid, terminal, crossing and hint timing | Top of `screens/Showcase/engine.js` |
| Small stories | `screens/Showcase/stories.js` |
| Project screens on the laptop | `components/Laptop/screens/` |
| Profile screens | `components/Laptop/screens/profiles/`, one folder per site |
| Small versions: size, place, fade | `components/Laptop/screens/profiles/previews.css` |
| Laptop body, screen glare, light on the metal | `components/Laptop/laptop.css` |
| Phone apps | `components/Laptop/Phone.jsx` |
| Colours | `v3Root.css` (text), `screens/Showcase/showcase.css` (light) |
