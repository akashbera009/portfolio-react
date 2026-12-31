// Takes the laptop from behind the folders of the own projects to its spot in Education
// and on to its place in Achievements, and back. From there travel.js goes on to Contact.
//
// The laptop of the projects (Showcase) stays behind the folders. The one with the stickers
// takes over there: at that moment both are dimmed and look the same. How it stands at each
// station is in closingLaptop.css; here is only where. Its whole way scrolls with the page,
// so a station is a fixed distance from its place in Achievements, and CSS transitions do
// the moving. Turning around on the way needs nothing extra.
import { stationAt } from '../../lib/stationAt';

const HURRY = 3; // times as fast, for a visitor who is ahead of it
// Back up at the projects, in screen heights that the stage has held still. After the
// first the laptop hurries, after the second it is swapped at once: the folders fly back
// into it from 0.4 on.
const HURRY_AFTER = 0.05;
const SWAP_AFTER = 0.35;

// In its place in Achievements. An empty value leaves it to closingLaptop.css.
const HOME = { '--at-x': '0px', '--at-y': '0px', '--at-size': 1, '--eye-at': '', '--deep': 1 };

const around = (elements) => {
  const boxes = elements.map((element) => element.getBoundingClientRect());
  const left = Math.min(...boxes.map((box) => box.left));
  const top = Math.min(...boxes.map((box) => box.top));
  return {
    left,
    top,
    width: Math.max(...boxes.map((box) => box.right)) - left,
    height: Math.max(...boxes.map((box) => box.bottom)) - top,
  };
};

// place: its place in Achievements. mover: moved by travel.js. laptop: the .closing in it.
// spot: its spot in Education. showcase: see useImperativeHandle in Showcase.jsx.
// onArrived: called with the station it has reached, onLeave when it leaves one.
export function followStations({ place, mover, laptop, spot, showcase, onArrived, onLeave }) {
  const education = spot.closest('section');
  const achievements = place.closest('section');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lid = laptop.querySelector('.lid');
  const base = laptop.querySelector('.base');
  const parts = [...laptop.querySelectorAll('.closing-pose, .closing-glow')]; // see travel.js

  let station = null; // where it is, or is going
  let isHere = false; // it has taken over from the laptop of the projects
  let arrived = false;
  let goals = {};
  let middle = 0; // of its place, from the top of the section
  let measured = ''; // the layout they were worked out for
  let trip = 0; // counts the trips, so that only the last one arrives
  let frame = 0;
  let stopped = false;

  function set(next, goal) {
    laptop.dataset.station = next;
    Object.entries(goal).forEach(([name, value]) => laptop.style.setProperty(name, value));
  }

  // From here on values count at once. Transitions that are running would go on otherwise.
  function stopMoving() {
    laptop.dataset.instant = '';
    laptop.getAnimations().forEach((move) => move.cancel());
  }
  const hurry = () => laptop.getAnimations().forEach((move) => move.updatePlaybackRate(HURRY));

  // The values that put it on `target`, standing the way it does at `next`
  function fit(next, target, parts, extra = {}) {
    set(next, { ...HOME, ...extra });
    const box = around(parts);
    const own = laptop.getBoundingClientRect();
    const size = Math.min(target.width / box.width, target.height / box.height);
    const away = (start, length) => target[start] + target[length] / 2 - own[start] - own[length] / 2;
    const off = (start, length) => box[start] + box[length] / 2 - own[start] - own[length] / 2;
    return {
      ...HOME,
      ...extra,
      '--at-x': `${(away('left', 'width') - off('left', 'width') * size).toFixed(2)}px`,
      '--at-y': `${(away('top', 'height') - off('top', 'height') * size).toFixed(2)}px`,
      '--at-size': size.toFixed(5),
    };
  }

  // Works out the goals from the page as it is, wherever the laptop is just now
  function measure() {
    const kept = [place.style.position, mover.style.transform];
    const away = parts.map((part) => part.style.getPropertyValue('--away'));
    place.style.position = 'static'; // where it is without holding still for travel.js
    mover.style.transform = '';
    laptop.style.translate = 'none';
    laptop.style.setProperty('--held', '0px'); // decide() sets it again
    parts.forEach((part) => part.style.setProperty('--away', 0));
    const lidNow = laptop.dataset.lid;
    laptop.dataset.lid = 'open'; // it needs the most room like that
    stopMoving();
    const box = place.getBoundingClientRect();
    middle = box.top + box.height / 2 - achievements.getBoundingClientRect().top;

    // Seen from as far away and as deep as the other one. The hinge is 0.32 behind the
    // middle, see .closing-pose.
    const { lid: behind, view, size } = showcase.restingLid();
    const open = parseFloat(getComputedStyle(laptop).getPropertyValue('--open-size'));
    const deep = open / size;
    const eye = (view * open - 0.32 * deep) * laptop.querySelector('.closing-pose').offsetWidth;
    goals = {
      folders: fit('folders', behind, [lid], { '--eye-at': `${eye}px`, '--deep': deep }),
      education: fit('education', spot.getBoundingClientRect(), [lid, base]),
      achievements: HOME,
    };
    [place.style.position, mover.style.transform] = kept;
    laptop.style.translate = '';
    parts.forEach((part, i) => part.style.setProperty('--away', away[i]));
    laptop.dataset.lid = lidNow;
    measured = layout();
  }

  function arrive() {
    arrived = true;
    // From now on its lid moves alone, see Education/Screen.jsx
    if (station === 'education') laptop.style.setProperty('--lid-time', '0.8s');
    place.classList.toggle('is-visiting', station !== 'achievements');
    if (station === 'folders') giveBack();
    onArrived(station);
  }
  function giveBack() {
    isHere = false;
    delete laptop.dataset.here;
    showcase.lend(false);
  }

  function go(next, instant) {
    const turn = ++trip;
    laptop.style.removeProperty('--lid-time');
    if (arrived) onLeave();
    arrived = false;
    laptop.dataset.from = station;
    station = next;
    place.classList.add('is-visiting');
    if (instant) stopMoving();
    else {
      laptop.getBoundingClientRect(); // from where it stands now
      delete laptop.dataset.instant;
    }
    set(next, goals[next]);
    const moves = instant ? [] : laptop.getAnimations();
    if (!moves.length) {
      laptop.getBoundingClientRect(); // applied before transitions are on again
      delete laptop.dataset.instant;
      arrive();
      return;
    }
    Promise.allSettled(moves.map((move) => move.finished)).then(() => turn === trip && arrive());
  }

  function takeOver(next, instant) {
    isHere = true;
    laptop.dataset.here = '';
    showcase.lend(true);
    if (instant) return;
    // Behind the folders. If those are out of sight already, from Education
    laptop.dataset.instant = '';
    const from = next === 'achievements' && showcase.end() <= 0 ? 'education' : 'folders';
    set(from, goals[from]);
  }

  const wanted = () =>
    stationAt(station, {
      educationTop: education.getBoundingClientRect().top,
      placeMiddle: achievements.getBoundingClientRect().top + middle,
      height: window.innerHeight,
    });

  function decide(atOnce) {
    const next = wanted();
    const first = station === null;
    const instant = first || atOnce || still.matches;
    // The stage of the projects holds still on the screen before its end, and the place
    // behind the folders with it
    const held = Math.max(0, showcase.end() - showcase.stageHeight());
    laptop.style.setProperty('--held', `${-held}px`);
    if (!isHere) {
      if (next === 'folders') {
        station = next;
        return;
      }
      // The folders are still on their way out: the other laptop has to be back first
      if (!first && showcase.end() > 0 && !showcase.isBack()) {
        showcase.onBack(follow);
        return;
      }
      takeOver(next, instant);
      go(next, instant);
      return;
    }
    const late = next === 'folders' ? held / showcase.stageHeight() : 0;
    if (next !== station || late > SWAP_AFTER) go(next, instant || late > SWAP_AFTER);
    if (isHere && late > HURRY_AFTER) hurry();
  }
  function follow() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      decide(false);
    });
  }

  // Everything the goals depend on. The address bar of a phone also resizes the window,
  // on every scroll, and must not end a movement.
  const layout = () =>
    [
      window.innerWidth,
      showcase.stageHeight(),
      showcase.foldersEnd(),
      laptop.offsetWidth,
      spot.offsetWidth,
      spot.getBoundingClientRect().top - education.getBoundingClientRect().top,
      education.offsetHeight,
      achievements.offsetHeight,
    ].join();

  // The page has changed: straight to where it belongs
  function refresh() {
    if (layout() === measured) return;
    measure();
    if (isHere) go(station, true);
    decide(true); // it may be another section that is on the screen now
  }

  measure();
  decide(true);
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', refresh);
  document.fonts.ready.then(() => !stopped && refresh());
  const sizes = new ResizeObserver(refresh);
  [education, achievements].forEach((section) => sizes.observe(section));

  return {
    isAt: (name) => station === name && arrived,
    /** It is on its way to Contact: it has to be closed when it is put down there. */
    finishNow() {
      // On the way back up travel.js is still moving it when it goes on from here
      if (wanted() !== 'achievements') return;
      if (station === 'achievements') {
        if (!arrived) hurry();
        return;
      }
      if (!isHere) takeOver('achievements', true);
      go('achievements', true);
    },
    stop() {
      stopped = true;
      trip++;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', follow);
      window.removeEventListener('resize', refresh);
      sizes.disconnect();
      giveBack();
    },
  };
}
