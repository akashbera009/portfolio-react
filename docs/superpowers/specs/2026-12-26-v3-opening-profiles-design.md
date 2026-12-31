# v3 opening: profiles on the laptop

Approved by Akash on 2026-12-26.

**Why:** a visitor should see proof of work before scrolling. The opening laptop showed a still code editor.

**What**
- The lid opens to nearly upright and the laptop turns slightly towards the visitor.
- The screen shows one profile at a time, about 4 seconds each: GitHub, LinkedIn, LeetCode.
  - GitHub: repositories, contributions in the last year, contribution graph filling in, repository names.
  - LinkedIn: photo, name, role, "2500+ connections" (from v1, not verified; Akash may change it).
  - LeetCode: total solved, ring, easy / medium / hard bars.
- Hovering or focusing a profile link on the left shows that profile. Clicking still opens the real page.
- On scroll the profiles slide away and the first mobile project plays as before.
- Reduced motion: stays on GitHub.

**Not included:** GitHub followers (0), LeetCode ranking, any change to v1, v2 or the 12 projects.

**Approaches**
1. One profile at a time, full screen. Chosen: readable on a tilted screen and on phones.
2. All three side by side. Too small to read, and a card grid.
3. Numbers loaded live. LeetCode blocks other websites and GitHub limits requests, so they could be blank.
   Chosen instead: numbers saved in the site, with a command to refresh GitHub and LeetCode.
