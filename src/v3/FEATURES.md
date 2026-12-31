# Version 3: what the page does

What a visitor sees and what happens on scroll, section by section, for the page at `/v3`.

**Keep this file current:** when a change alters what a visitor sees or can do, update it in the same change.
Last updated: 2027-01-01

## The page from top to bottom

| Section | What it is | On scroll |
|---|---|---|
| 1. Opening | Name, buttons, laptop showing GitHub, LinkedIn and LeetCode | Text leaves, laptop moves to the centre |
| 2. Projects | One laptop, 4 topics, 3 projects each. The projects are tags on a rope | Laptop stays on screen, its content changes, and the next tag is pulled to the front |
| 3. Own projects | Four blue Mac folders that come out of the laptop; each opens into a window | Laptop stays on screen, then steps back behind the folders |
| 4. Education | Three stacked cards: College, Class 12, Class 10, and the half-closed laptop | The page goes on to it by itself from the folders, and never rests in between. The laptop comes over from the folders and types a command for each card, which comes in from the right with it, once. Then its lid closes halfway |
| 5. Achievements | The laptop, now with ten stickers on its lid | The laptop comes over from Education, turns around and closes. Then it leaves for the table in Contact |
| 6. Contact | The closed laptop on a table, a phone with Akash's hobbies, a letter to fill in, email and profile links | Past a set point the page finishes by itself: the laptop is put down, then the envelope opens. Back up, the same in reverse |

## Scroll map

Sections 1 to 3 share one long scroll while the laptop stays on screen. Distances are in screen heights from the top: 1 means one full screen scrolled.

| From | Topic (colour) | Project | On the laptop |
|---|---|---|---|
| 0 | Opening (royal blue) | | GitHub, LinkedIn, LeetCode. Goes on to 0.9 by itself once started |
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
| 6.31 | Own projects (blue) | | Terminal, then Finder with four folders, which fly out |
| 7.21 | | | The folders scroll away and Education comes in, by itself once started |

There is always exactly one topic showing, and exactly one laptop from the opening to the end of the page. A change of project plays to the end by itself, so stopping anywhere looks finished.

## 1. Opening

**When the page loads:** the laptop starts almost closed on the right (below the text on phones). The lid opens in about 2 seconds and the royal blue light behind it grows.

**Profiles**
- One profile is on the laptop, the other two float small beside it. LinkedIn starts on the laptop, with GitHub on the left and LeetCode on the right.
- A small one shows the site's name, a picture and one number: contributions, connections or questions solved. It peeks out from behind the lid, leans at the same angle as the laptop's screen, and its outer quarter fades into the background.
- They move on every 4.5 seconds: the right one goes onto the laptop, the one on the laptop goes to the left, and the left one passes behind the lid to the right.
- Pointing at or clicking a profile or its link stops this. It starts again after 8 seconds without that, even if the mouse is still resting there. Moving the mouse elsewhere on the page does not stop it.
- Clicking a small one (tapping it on phones) swaps it with the one on the laptop. The new one slides in from the side it was on.
- Pointing at a GitHub, LinkedIn or LeetCode link in the text also brings that profile up. Reaching the link with the keyboard brings it up and keeps it there.
- Clicking the laptop screen, or a link in the text, opens the real profile in a new tab.
- The link of the profile on the laptop is highlighted.

**Buttons:** "See my work" goes to the first project. "Resume" opens the page `/resume` in a new tab.

**When scrolling starts**
1. The two small profiles go back behind the lid almost at once.
2. The laptop moves to the centre, grows, and its lid opens fully.
3. At 0.36 the text and product names fade out, the profiles slide off the screen to the left, the light turns cyan and the Mobile text comes in.

Scrolling back to the top reverses this, and the profiles start moving again.

**It never rests in between:** after 30% of the way to the first project the page goes on by itself, in under a second, until the laptop is in the centre (0.9). The same on the way up. It works like the way from the folders to Education, see section 3.

## 2. Projects

**New topic**
- The light, the laptop's metal and the text take the topic's colour.
- The laptop crosses to the other side of the centre, and its lid dips on the way. It turns its screen to the project and makes room for it: in Mobile and Backend it faces right and stands slightly left, in Web and AI the other way round.
- A terminal slides in, types the topic's own command, then slides away to show the project:

| Topic | Command |
|---|---|
| Mobile | `yarn start` |
| Web | `npm run dev` |
| Backend | `python manage.py runserver` |
| AI | `uv run main.py` |

**New project in the same topic:** the laptop screen slides up to the next one, the next tag on the rope comes to the front (see below), the project's name is marked in the list under the topic, and the light pulses.

**The rope with the projects**
- Every project is a tag on one long rope, in the order of the page. The current one is large and has the project's text. On a computer it stands right next to the laptop's screen, at any window size. Only the one before and the one after it are seen as well: small, dark and far away, with topic and name.
- Mobile and Backend have their projects on the right and the text about the topic on the left. Web and AI have them the other way round.
- On a computer the previous one is always above and the next one always below, also when the topic changes. Within a topic they hang below each other.
- Between two topics the rope goes behind the laptop. The first project of the next topic waits at the bottom of the other side and is pulled up from there. The last project of the topic before goes up on its own side and looks out above the lid.
- Clicking a tag that is far away goes to that project. Pointing at it, or reaching it with Tab, makes it brighter and a little larger.
- The rope is slightly loose. It is pulled along, swings, and the mouse brushes it aside. After about 5 seconds everything is still.
- The rope starts with a frayed end at the first project. After the last one it just hangs down and swings, with a frayed end too. On phones it falls over the side of the last card.
- Phones: the two others are side by side above the current one, on every topic, and the list of names is left out. On phones 720 px high or less they are partly behind it, and the sentence about the topic is left out.
- Low windows: the list of names is left out when the tag at the bottom needs its place.
- Reduced motion: tags and rope are at their places at once.

**Phone:** stands in front of the laptop during Mobile only.

**Small stories:** the first project of each topic plays one, by itself, going down.
- Mobile: the slider goes to 500 bricks and the order is placed.
- Web: the same order arrives in the admin panel.
- Backend: the server saves the order, then sends the alert.
- AI: a travel request is typed, understood and answered with flights.

**Scroll hint:** after 10 seconds without scrolling on the first project, a "Scroll to see the next project" button appears ("Swipe up" on touch screens). It does not come back once the visitor has moved past that project, until the page is reloaded.

**Going back up**
- Screens and terminal move in the opposite direction, and stories are shown already finished.
- After reaching the end of the laptop part, the way back is shorter: 3.76 screens instead of 7.21, without terminals. The full length returns at the top of the page.
- A "Top" button appears while scrolling up.

## 3. Own projects

- **Coming in:** after the last AI project a terminal slides in on the laptop and types `cd ..`, then `open own-projects`. A Finder window with four small folders opens. After about half a second the folders fly out of the screen one after another and land in a row, while the laptop moves back behind them and gets darker, and its light gets weaker. About 3.5 seconds in all. It plays by itself.
- **The laptop behind them:** its Finder window is empty now, because the folders have left it.
- **On to Education:** the page never rests between the folders and Education. After 30% of the way it goes on by itself, in under a second. Stopped earlier, it also finishes in the direction of the last scroll after a quarter of a second; a tiny move goes back, but one press of an arrow key is enough. The same on the way up. Scrolling the other way turns it around at any moment. On touch screens it waits until the finger is off and the page has come to rest. Not with reduced motion.
- **Scrolling on quickly:** the terminal is skipped and the folders come out faster.
- **Going back up:** the folders fly back into Finder first (0.7 seconds), then the last AI project returns. No terminal.
- **Things I built on my own time:** four blue folders like the ones on a Mac, straight in a row: Water saver, YuktiVerse, Meridian and Inventory management. Each has its own icon pressed into the front. Under it are its name, one line and a tag with a coloured dot (Live, In use, Code only). On phones they stand two by two, without the line. On low windows they are smaller, so all four always fit.
- **Pointing at a folder:** its front tips open, a small window peeks out, and the name gets a blue background, like a chosen file in Finder.
- **Clicking a folder:** the small window slides up out of it, flies to the front and grows into a dark Mac window: picture, what it does, the hard part, tools and links. About 1 second in all. The page behind is dimmed and does not scroll.
- **Closing:** the red button, Esc or a click outside sends the window back into its folder. The two grey buttons do nothing.
- **Links** in the window open in a new tab and stay in view while its text scrolls. Meridian has no live link, because signed-out visitors would see an empty plan that looks far behind.
- **Keyboard:** Tab goes to each folder, Enter or Space opens it. If the folders are not out yet, the page goes there. After closing, the same folder has the focus again.

## 4. Education

- **Where I studied:** three cards on top of each other: College in front, then Class 12, then Class 10. The cards behind still show their name, result and years.
- **The laptop:** when the section is a little less than half on screen, the laptop leaves its place behind the folders, brightens, passes behind the text and stands below it, turned towards the cards, with its lid open. About 0.85 seconds (1.4 when it comes back up from Achievements). On phones it is small, between the text and the cards. It has no light of its own here. A terminal slides over the empty Finder window on its screen on the way, and off it again on the way back. Scrolling back up takes it behind the folders again, faster if the visitor is already back at them.
- **Shape:** the right edges line up, so the cards behind step in from the left only. Every card is tilted, with its top-left corner leaning away.
- **Coming in:** when about a third of the stack is on screen, the laptop types `cd education`, then `open class-10`, `open class-12` and `open college`. Each command is typed as fast as its card moves: the card slides in from the right and lands on the others, about 1.5 seconds in all. The grade bars rise as the last one lands, and 0.8 seconds later the lid closes halfway. Scrolling only starts this; it does not control it. It plays once per page load.
- **Clicking a card behind:** it lifts out and lands in front, the others move back.
- **Clicking the front card:** nothing happens, so nobody changes cards by mistake.
- **Light:** one slanted beam crossing behind the stack, from the upper right to the lower left, in the colour of the front card. College is royal blue like the opening, Class 12 cyan, Class 10 green. The edges, names, % signs and lit bars of the cards have the same colours. It fades out before the top and bottom of the section, so there is no line between the sections.
- **College:** the grade of each of the 8 semesters as bars. Semesters 7 and 8 are lit, with "Also working at DianApps" under them.
- **Class 12 and Class 10:** the percentage in very large type on the left, the school in the bottom right corner.
- **Pointing at the degree or the school under it** (the school is in the card's colour, underlined with dots): the wind blows the letters of the school away in small fragments, and those build a small card with a photo, the name, a line about it and the years. About 1.5 seconds. Only a faint trace of the name stays. On Class 12 and Class 10 the percentage gets smaller to make room.
- **Moving away:** the card falls into fragments that drift off and vanish into thin air, while the name comes back in its place. About 0.9 seconds. This also works halfway. The card stays while the pointer is on it. Esc closes it too.
- **Phones:** heading above, the same stack below. Tapping the name builds the small card; tapping the name again or anywhere else takes it apart.
- **Keyboard:** Tab goes to each card, Enter or Space brings it to the front. On the front card, Tab then goes to the name of the place, and Enter or Space builds its small card.

- **Pointing at the laptop** (tapping it on phones) opens the lid again; that first tap changes nothing else. Clicking `open class-12` or another command brings that card to the front, like clicking the card. The line of the front card is bright and has the cursor. After 4 seconds without moving the pointer on the laptop, the lid closes halfway again.
- **On to Achievements:** the page does not rest between Education and Achievements either. It works like the way from the folders, see section 3. If the section is taller than the window, as on phones, it can be scrolled to its end first.

## 5. Achievements

- **What I picked up along the way:** the laptop turns around and closes. On its lid is one sticker per achievement: hackathons, a college fest, certificates, a test score and a paper.
- **Coming in:** when half of the laptop's place is on screen, it leaves its spot in Education. In one movement it goes to the right, turns its back, which shows the stickers, and closes its lid, while the view moves above it. All of it starts and stops together, in about 2.4 seconds. The royal blue light of the opening comes up behind it. Scrolling only starts this. Then the corner of the first sticker, AceHack 4.0, peels up.
- **Going back up:** the same in reverse: it opens halfway, turns to the front and returns to its spot in Education. Turning around works at any moment.
- **Resting the pointer on a sticker** (tapping it on phones): its corner peels up, and the text on the left shows the name, the result, a line about it and a link to the code if there is one. It stays until another sticker is chosen. Passing over a sticker on the way to another one changes nothing.
- **Moving the mouse:** the laptop leans softly towards the pointer, up to 8 degrees sideways and 6 up or down. It starts as the lid closes. Not on touch screens or with reduced motion.
- **Leaving:** scrolling on takes the closed laptop to the table in Contact, see there. Scrolling back up brings it back, and the stickers can be chosen again.
- **AceHack 4.0 sticker:** 300 small dots, one per team, with the 15th lit.
- **Phones:** title, then the laptop, then the text. The laptop turns a quarter further, so the closed lid stands upright.
- **Keyboard:** Tab goes to each sticker, Enter or Space chooses it. Tab after the last sticker goes to the link.

## 6. Contact

- **Have something to build?:** a table fills the lower part of the section. On the left the closed laptop with its stickers lies flat on it, seen from low above the table with one front corner towards the visitor, below the title, the email address, which opens a mail app, and GitHub, LinkedIn and LeetCode, which open in a new tab. On the right a letter stands in an open envelope. The envelope is black, with thin royal blue lines inside, and Akash's name, role and email address are printed on it. The blanks of the letter are the form: name, what it is about, email address.
- **No border above it:** Contact has the same background as Achievements, so on the way the two look like one page. The first thing that sets it apart is the edge of the table.
- **The laptop arrives:** it follows the scroll position at first. After 30% of the way the page goes on to the end by itself, in about 1 second: the laptop sinks, gets smaller and goes to the left, and the table comes up under it. The royal blue light goes out on the way. The title and links become visible at the end, once the laptop has passed. Then the laptop is put down on the table.
- **The phone on the stand:** it stands behind the back right corner of the laptop, which covers part of its foot. It is dark at first and lights up when the envelope is picked up. Its screen is then at full brightness: soft light in the colour of the hobby falls on its frame, the stand and the air around it, and changes with the hobby. It shows Akash's hobbies one at a time, 3.2 seconds each: origami, photography, chess, badminton. Clicking origami or photography opens Instagram in a new tab; chess and badminton have no link. Pointing at the phone holds the one showing.
- **The envelope opens:** until then it stands closed on the table, leaning against the phone stand with its top-right corner furthest in. The laptop being put down starts it: a short rest, then it is lifted, comes over to the right, turns to the visitor and opens, and the letter rises out of it, in under 3 seconds. Clicking it or reaching it with Tab opens it too.
- **Scrolling back up** plays the same backwards. After about 100 pixels (more on low windows, where the title has to stay in reach) the letter goes back in, the envelope closes and leans on the stand again, the phone goes dark, and the page returns to Achievements by itself with the laptop. What was written in the letter is kept.
- **The visitor stays in charge:** scrolling the other way turns it around at any moment. Left in the middle, it finishes in the last direction after 0.7 seconds. The menu and links are not affected.
- **Going straight to Contact:** if the visitor never saw the laptop close, it is already closed.
- **Sending:** the button says "Sending" until the letter is accepted. Then the letter slides into the envelope, the flap closes and the envelope flies off to the right, in about 2 seconds. If the envelope is below the screen, as on phones, the page scrolls to it. "On its way." and "Write another" take its place. "Write another" picks up a new envelope from the stand.
- **Not sent:** the letter stays with everything in it, the reason is next to the button, and a link opens a mail app with the same text. This also happens after 15 seconds without an answer.
- **Something missing:** the first blank that is empty or wrong gets the focus and a red line, and a short text says what is needed.
- **Where letters go:** splitforms keeps them in Akash's dashboard and emails them to him. Replying to that email answers the visitor. A small "Powered by splitforms" line is under the envelope.
- **Phones:** title and links, the letter, then the laptop with the phone stand behind its corner. The envelope lies closed in its own place first, not on the stand. There is text between its two places, so the laptop leaves with the page and slides onto the table from the left. The envelope opens when it comes into view, and is closed again once it is below the screen. The page never scrolls by itself there, except to show a letter that is being sent.
- **Keyboard:** Tab goes to each hobby that has a link, which then shows on the phone, and on through the blanks to the button. Enter in the name or email sends. After sending, "Write another" has the focus.

## Resume, at `/resume`

- **A page of its own:** the resume on a white sheet, on the dark background, with the same wording as the PDF. It is real text, so it can be selected and searched.
- **Bar at the top**, always in reach: the name on the left goes to version 3, "Download PDF" on the right saves the PDF, which is on the site itself and not on Google Drive.
- **Links:** email and phone number open the mail and phone app, LinkedIn and GitHub open in a new tab.
- **Phones (600 px wide or less):** a dark pill that floats at the bottom of the screen switches between two modes; the chosen side is white. Switching keeps the part being read in view. "Original layout", which is on first, shows the whole page with the same layout as on a computer, scaled to the width of the screen; pinching zooms in. "Larger text" shows large text that wraps, with dates and results under the names.
- **Printing** leaves out the bar and the dark background.

## Everywhere

- **Menu:** Mobile, Web, Backend and AI jump to the topic without flicking through the projects between. Contact goes to the bottom. The current topic is marked. After the opening, the name appears on the left and goes back to the top.
- **Project names** in the list under the topic, and the tags on the rope, jump to that project.
- **Pointer:** with a mouse, the laptop turns slightly towards it, most on the opening and in Achievements.
- **Light on the laptop:** a glare on the screen and a highlight on the metal slide as it turns. White screens light up the keys, and the keyboard is darker while the lid is low.
- **Phones (820 px wide or less):** laptop above, text below, menu with icons across the top. Product names are left out on phones 720 px high or less.
- **Reduced motion:** the lid is already open, profiles do not move by themselves (clicking still swaps them), there are no terminals or slides, stories are shown finished, the project folders open and close without the flying window, the education cards are already stacked and swap without moving, the commands are already typed on a half-closed laptop, whose lid opens and closes without moving, the card of a school appears without fragments, the folders are out as soon as own projects is reached, the laptop is at once in its place in each section, half closed in Education and closed from Achievements on, the page never scrolls by itself, the hobbies on the phone do not change by themselves, and the letter is already out and changes to "On its way." without flying.
- **Screen readers:** the laptop is skipped. They get the full project list and the profile numbers as text.

## Where to change things

| To change | Edit |
|---|---|
| Name, role, intro, email, product names | `data/profile.js` |
| Resume | Both: replace `public/Akash-Bera-Resume.pdf`, and edit the text in `data/resume.js` |
| Resume: look of the page | `screens/Resume/resume.css` |
| Profiles: links, order, which one starts on the laptop, repositories, LinkedIn connections, the number on the small versions | `data/profiles.js` |
| GitHub and LeetCode numbers | Run `npm run refresh:profiles` |
| Topics, projects, terminal commands | `data/topics.js` |
| Own projects: text, order, tags, links | `data/moreWork.js` |
| Own projects: pictures | `screens/MoreWork/Picture.jsx` |
| Own projects: opening and closing speed | Top of `screens/MoreWork/MoreWork.jsx` |
| Own projects: icons on the folders | `screens/MoreWork/icons.js` |
| Own projects: what the terminal types | `ownTerminal` in `data/moreWork.js` |
| Own projects: how fast the folders come out, how dark and small the laptop behind them is | `OUT_SECONDS`, `BACK_SECONDS`, `DIMMED`, `backSize` in `screens/Showcase/engine.js` |
| Own projects: path of each folder | `screens/Showcase/folders.js` |
| Own projects: the Finder window | `components/Laptop/screens/Finder.jsx` |
| Own projects: look of the folders and the window | `screens/MoreWork/moreWork.css` |
| Education cards: text, grades, order, colour | `data/education.js` |
| Education cards: tilt, coming in, size | `--tilt`, `--card-height`, `card-in` in `screens/Education/education.css` |
| Education: when each card comes in with its command, and how fast | `screens/Education/opening.js` |
| Education: when the lid closes halfway | `REST` and `IDLE` in `screens/Education/Screen.jsx` |
| Education: what the laptop types | `educationCommand` and `folder` in `data/education.js` |
| Education: photo and text of a school's small card | `photo` and `about` in `data/education.js` |
| Education: speed, size and path of the fragments | Top of `screens/Education/fragments.js` |
| Education: look of the small card | `screens/Education/place.css` |
| Education cards: swapping | `SWAP` and `pick` in `screens/Education/CardStack.jsx` |
| Achievements: text, links, order, size and place of the stickers | `data/achievements.js` |
| Achievements: the drawings on the stickers | `screens/Achievements/Drawing.jsx` |
| Laptop from own projects to Achievements: angle, how far closed, speed (`--station-time`) | Top of `screens/Achievements/closingLaptop.css` |
| Laptop from own projects to Achievements: when it leaves for the next section | `lib/stationAt.js` |
| Laptop in Education: size and place | `.education-laptop` in `screens/Education/education.css` |
| Achievements: leaning towards the pointer | How far: `--lean` in `screens/Achievements/closingLaptop.css`. How quickly: `SPEED` in `lean.js` next to it |
| Achievements: peeling, layout | `screens/Achievements/achievements.css` |
| Scroll distances | `lib/timeline.js` |
| Profile timing (4.5 and 8 seconds) | `SECONDS_EACH`, `SECONDS_STILL` in `screens/Showcase/opening.js` |
| Lid, terminal, crossing and hint timing | Top of `screens/Showcase/engine.js` |
| Small stories | `screens/Showcase/stories.js` |
| Project screens on the laptop | `components/Laptop/screens/` |
| Profile screens | `components/Laptop/screens/profiles/`, one folder per site |
| Small versions: size, place, fade | `components/Laptop/screens/profiles/previews.css` |
| Laptop body, screen glare, light on the metal | `components/Laptop/laptop.css` |
| Phone apps | `components/Laptop/Phone.jsx` |
| Education cards: beam of light | `.education-glow` in `screens/Education/education.css` |
| Contact: splitforms key, title and line, print on the envelope | `data/contact.js` |
| Contact: hobbies, their links and colours | `data/hobbies.js`, drawings in `screens/Contact/HobbyDrawing.jsx` |
| Contact: the stand and the phone | `screens/Contact/phoneStand.css`. Their place, and where the envelope leans: `.stand` and `.envelope-spot` in `contact.css` |
| Contact: light of the phone's screen | `.phone-light` in `screens/Contact/phoneStand.css`; its colour is the hobby's in `data/hobbies.js` |
| Contact: look of the envelope | `screens/Contact/Envelope.jsx` |
| Contact: moves and speed of the envelope | `screens/Contact/envelopeMoves.js` |
| Contact: where the page starts to finish by itself, and how fast | Top of `lib/glide.js`, `BACK` and `WAIT` in `screens/Achievements/travel.js` |
| From the folders to Education and on to Achievements: when and how fast the page goes on by itself | Top of `lib/glide.js` |
| Contact: path and speed of the laptop | `place` and `SPEED` in `screens/Achievements/travel.js` |
| Contact: the laptop's place and size on the table, the table | `.contact-laptop`, `.contact-table` in `screens/Contact/contact.css` |
| Contact: angle of the laptop on the table | `--table-tilt` (how flat) and `--table-yaw` (how far turned) in `screens/Achievements/closingLaptop.css` |
| Contact: text of the letter and its messages | `screens/Contact/Letter.jsx` |
| Contact: how a letter is sent | `screens/Contact/sendLetter.js` |
| Contact: look of the letter | `screens/Contact/letter.css` |
| Colours of text and light | `v3Root.css`: `--accent` is the default colour, royal blue. The edge of the lid is `LID_EDGE` in `screens/Showcase/engine.js` |

## Analytics

Visits are counted without anything showing on the page: sections, time and clicks, never what someone typed. Opening the page once with `?me` leaves that browser out. Not counted in Europe, on test deployments or locally. Everything else is in `ANALYTICS.md`.
