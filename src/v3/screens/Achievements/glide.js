// Finishes a scroll the visitor started: from `start` past DOWN the page goes on to `end`
// by itself, and from there, back up past `up`, it returns to `start`. It waits a moment
// before going back, so the letter is seen closing. It only follows a wheel, touch or key, so links and the menu are left alone. Scrolling the other way
// turns it around.
const DOWN = 0.3; // how far from start to end
const TIME = 1150; // milliseconds
const WAIT = 480; // before going back
const RECENT = 500; // how long ago the visitor may have scrolled
const IDLE = 700; // stopped in the middle for this long: also finished
const KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };

// onWait: called with true when it starts to wait, and with false when the visitor stops it.
// onGo: called when it has waited
export function finishScroll({ range, isActive, onWait, onGo }) {
  let last = window.scrollY;
  let way = 0; // 1 down, -1 up
  let input = -Infinity; // when the visitor last scrolled
  let pushed = -Infinity; // the same, but only wheel and keys: their direction is known
  let touching = false;
  let target = 0; // where it is going: 1, -1 or 0 for nowhere
  let waiting = 0; // a timer
  let frame = 0;
  let idle = 0;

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
    if (to > 0) glide(to);
    else {
      onWait(true);
      waiting = setTimeout(() => {
        waiting = 0;
        onGo();
        glide(to);
      }, WAIT);
    }
  }
  function glide(to) {
    const from = window.scrollY;
    const began = performance.now();
    (function step() {
      const { start, end } = range();
      const t = Math.min(1, (performance.now() - began) / TIME);
      const eased = to > 0 ? 1 - (1 - t) ** 3 : t * t * (3 - 2 * t);
      const top = from + ((to > 0 ? end : start) - from) * eased;
      window.scrollTo({ top, behavior: 'instant' });
      if (t < 1) frame = requestAnimationFrame(step);
      else target = 0;
    })();
  }

  function check(wasIdle) {
    if (!isActive() || touching || target) return;
    const { start: top, end, up } = range();
    const at = (window.scrollY - top) / (end - top);
    if (at <= 0.002 || at >= 0.998) return;
    if (!wasIdle && performance.now() - input > RECENT) return;
    if (way > 0 && at > DOWN) start(1);
    if (way < 0 && at < up && (!wasIdle || at > DOWN)) start(-1);
  }

  function onScroll() {
    const moved = window.scrollY - last;
    last = window.scrollY;
    if (moved && performance.now() - pushed > RECENT) way = Math.sign(moved);
    clearTimeout(idle);
    idle = setTimeout(check, IDLE, true);
    check(false);
  }
  function push(direction, event) {
    input = performance.now();
    pushed = input;
    way = direction;
    if (!target) return;
    if (direction === target) {
      if (event.cancelable) event.preventDefault(); // it is already on its way
    } else stop();
  }
  const onWheel = (event) => !event.ctrlKey && event.deltaY && push(Math.sign(event.deltaY), event);
  function onKey(event) {
    if (event.target.closest('input, textarea, button, a, dialog')) return;
    const direction = event.shiftKey && event.key === ' ' ? -1 : KEYS[event.key];
    if (direction) push(direction, event);
  }
  function onTouch(event) {
    touching = event.touches.length > 0;
    input = performance.now();
    if (touching) stop();
    else check(false);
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
