// Finishes a scroll the visitor started: from `start` past DOWN the page goes on to `end`
// by itself, and from there, back up past `up`, it returns to `start`. It only follows a
// wheel, touch or key, so links and the menu are left alone. Scrolling the other way turns
// it around. Used for the way to Contact (travel.js), and by neverRestBetween() below.
const DOWN = 0.3; // how far from start to end
const RECENT = 500; // milliseconds; how long ago the visitor may have scrolled
const IDLE = 700; // stopped in the middle for this long: also finished
const KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };
// With `neverBetween`
const TIME_BETWEEN = 850; // milliseconds
const IDLE_BETWEEN = 260;
const NUDGE = 0.06; // moved less than this: back to where it was. Not after a key.
const TAIL = 900; // a trackpad goes on by itself after the page has arrived; ignored this long
const TAIL_GAP = 120; // a longer pause is a new movement of the visitor

/** The page never rests between two sections: it goes on to one of them. Not with reduced
    motion. `range` gives the scroll positions of both, `isFree` is false while something
    else is scrolling the page. */
export function neverRestBetween(range, isFree = () => true) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  return finishScroll({
    range() {
      const { start, end } = range();
      return { start: Math.floor(start), end: Math.ceil(end), up: 1 - DOWN };
    },
    isActive: () => !still.matches && isFree(),
    time: TIME_BETWEEN,
    neverBetween: true,
  });
}

// time: how long it takes, in milliseconds.
// wait: before going back, so that something can be seen closing first.
// neverBetween: it also finishes from below DOWN, so the page never rests between the two.
//   After a touch it lets the page come to rest first.
// onWait: called with true when it starts to wait, and with false when the visitor stops it.
// onGo: called when it has waited
export function finishScroll({ range, isActive, time = 1150, wait = 0, neverBetween = false, onWait, onGo }) {
  let last = window.scrollY;
  let way = 0; // 1 down, -1 up
  let input = -Infinity; // when the visitor last scrolled
  let pushed = -Infinity; // the same, but only wheel and keys: their direction is known
  let byKey = false; // the last push was a key, which nobody presses by accident
  let touching = false;
  let target = 0; // where it is going: 1, -1 or 0 for nowhere
  let waiting = 0; // a timer
  let frame = 0;
  let idle = 0;
  let arrived = { way: 0, time: -Infinity };
  let wheel = { time: -Infinity, size: 0 }; // the last one

  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(waiting);
    target = 0;
    if (waiting) onWait(false);
    waiting = 0;
  }
  function start(to) {
    stop();
    target = to;
    if (to > 0 || !wait) glide(to);
    else {
      onWait(true);
      waiting = setTimeout(() => {
        waiting = 0;
        onGo();
        glide(to);
      }, wait);
    }
  }
  function glide(to) {
    const from = window.scrollY;
    const began = performance.now();
    (function step() {
      const { start, end } = range();
      const t = Math.min(1, (performance.now() - began) / time);
      // It carries on from a scroll, or starts from rest after waiting
      const eased = to > 0 || !wait ? 1 - (1 - t) ** 3 : t * t * (3 - 2 * t);
      const goal = to > 0 ? end : start;
      const top = from + (goal - from) * eased;
      // A hard swipe can still be ahead of it for a moment: never back
      const ahead = (window.scrollY - top) * to > 0 && (goal - window.scrollY) * to > 0;
      if (!ahead || t === 1) window.scrollTo({ top, behavior: 'instant' });
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        target = 0;
        arrived = { way: to, time: performance.now() };
      }
    })();
  }

  function check(wasIdle) {
    if (!isActive() || touching || target) return;
    const { start: top, end, up } = range();
    const at = (window.scrollY - top) / (end - top);
    if (at <= 0.002 || at >= 0.998) return;
    if (neverBetween && wasIdle) {
      const moved = way > 0 ? at : 1 - at;
      start(moved > NUDGE || byKey ? way || 1 : -way);
      return;
    }
    if (!wasIdle && performance.now() - input > RECENT) return;
    if (way > 0 && at > DOWN) start(1);
    if (way < 0 && at < up && (!wasIdle || at > DOWN)) start(-1);
  }
  function checkSoon() {
    clearTimeout(idle);
    idle = setTimeout(check, neverBetween ? IDLE_BETWEEN : IDLE, true);
  }

  function onScroll() {
    const moved = window.scrollY - last;
    last = window.scrollY;
    if (moved && performance.now() - pushed > RECENT) way = Math.sign(moved);
    checkSoon();
    check(false);
  }
  function push(direction, event) {
    input = performance.now();
    pushed = input;
    byKey = event.type === 'keydown';
    way = direction;
    if (!target) return;
    if (direction === target) {
      if (event.cancelable) event.preventDefault(); // it is already on its way
    } else stop();
  }
  function onWheel(event) {
    if (event.ctrlKey || !event.deltaY) return;
    const direction = Math.sign(event.deltaY);
    const now = performance.now();
    const size = Math.abs(event.deltaY);
    const isTail =
      neverBetween &&
      !target &&
      direction === arrived.way &&
      now - arrived.time < TAIL &&
      now - wheel.time < TAIL_GAP &&
      size <= wheel.size;
    wheel = { time: now, size };
    if (isTail) {
      if (event.cancelable) event.preventDefault();
    } else push(direction, event);
  }
  function onKey(event) {
    if (event.target.closest('input, textarea, button, a, dialog')) return;
    const direction = event.shiftKey && event.key === ' ' ? -1 : KEYS[event.key];
    if (direction) push(direction, event);
  }
  function onTouch(event) {
    touching = event.touches.length > 0;
    if (touching) stop();
    byKey = false;
    if (neverBetween) {
      checkSoon();
      return;
    }
    input = performance.now();
    if (!touching) check(false);
  }

  const listeners = [
    ['scroll', onScroll, { passive: true }],
    ['wheel', onWheel, { passive: false }],
    ['keydown', onKey],
    ['touchstart', onTouch, { passive: true }],
    ['touchend', onTouch, { passive: true }],
    ['touchcancel', onTouch, { passive: true }],
  ];
  listeners.forEach((listener) => window.addEventListener(...listener));
  return () => {
    stop();
    clearTimeout(idle);
    listeners.forEach((listener) => window.removeEventListener(...listener));
  };
}
