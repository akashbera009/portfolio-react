// Takes the closed laptop from its place in Achievements to the table in Contact, with
// the scroll position, and puts it down there. glide.js finishes the way. The stage holds still on the screen while the page moves past
// (sticky, see achievements.css), so the laptop only has to move a little and never
// shakes. On phones there is text between the two places: there it leaves with the page
// and slides onto the table from the left. With reduced motion it is in one or the other.
import { clamp, mix, smooth } from '../../lib/math';
import { finishScroll } from '../../lib/glide';

const SPEED = 11; // how quickly it follows the scroll
const WAIT = 480; // milliseconds before going back up, so the letter is seen closing
const BACK = 100; // pixels back up from the end of the page before it is lifted again

// stage: its place in Achievements. mover: what is moved in it. spot: its place on the table.
// onAway: called when it is on its way to the table. onPlaced: called with true when it is
// put down and false when it is lifted, or null when the letter does not wait for it.
export function travel({ stage, mover, spot, onAway, onPlaced }) {
  const section = stage.closest('.achievements');
  const contact = spot.closest('.contact');
  const page = section.parentElement;
  const laptop = mover.firstElementChild;
  const parts = laptop.querySelectorAll('.closing-pose, .closing-glow');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 820px)');

  let path = null; // where it goes, worked out once per window size
  let now = null; // 0 in Achievements, 1 on the table
  let placed = false; // put down on the table
  let waiting = false; // the letter closes first, then it is lifted
  let carry = 0; // pixels it was moved by the page while it lay there
  let frame = 0;
  let lastTime = 0;

  const middle = (box) => ({
    x: box.left + box.width / 2,
    y: box.top + box.height / 2,
  });

  function measure() {
    const height = window.innerHeight;
    stage.style.position = '';
    const holds = !still.matches && !narrow.matches;
    page.classList.toggle('laptop-travels', holds);
    page.style.setProperty('--contact-height', `${contact.offsetHeight}px`);

    const padding = parseFloat(getComputedStyle(section).paddingTop);
    const view = section.offsetHeight - (holds ? contact.offsetHeight : 0);
    const hidden = Math.max(0, view - height); // of the section, when its top is at the top
    stage.style.height = holds ? `${view - 2 * padding}px` : '';
    stage.style.top = holds ? `${padding - hidden}px` : '';

    const from = middle(stage.getBoundingClientRect());
    const to = middle(spot.getBoundingClientRect());
    const start = section.getBoundingClientRect().top + window.scrollY + hidden;
    const end = document.documentElement.scrollHeight - height;
    path = {
      holds,
      start,
      end,
      x: to.x - from.x,
      // The stage holds still, the table arrives: both as seen on the screen at the end
      y: holds
        ? to.y + window.scrollY - end - (padding - hidden + (view - 2 * padding) / 2)
        : to.y - from.y,
      scale: spot.offsetWidth / laptop.offsetWidth,
      // On low windows the top of Contact stays in reach
      up: 1 - Math.max(BACK, contact.offsetHeight - height + 24) / (end - start),
      stuck: padding - hidden,
      // Where the stage would be on the screen at the end if it did not hold still
      free: start - hidden + padding - end,
    };
  }

  function wanted() {
    if (path.holds) return clamp((window.scrollY - path.start) / (path.end - path.start));
    const height = window.innerHeight;
    if (contact.getBoundingClientRect().top > height * 0.4) return 0;
    if (still.matches) return 1;
    const box = spot.getBoundingClientRect();
    return Math.max(0.001, smooth(0, 0.8, (height - box.top) / box.height));
  }

  function place(go) {
    const away = path.holds ? go : Number(go > 0);
    const slide = path.holds ? 0 : (go - 1) * window.innerWidth * 0.8;
    // Down and smaller first, then to the left, so it stays clear of the text
    const x = path.x * (path.holds ? smooth(0.12, 1, go) : away) + slide * away;
    const y = path.y * (path.holds ? smooth(0, 0.9, go) : away) + carry;
    const scale = mix(1, path.scale, path.holds ? smooth(0, 0.9, go) : away);
    mover.style.transform = away > 0.0005 ? `translate(${x}px, ${y}px) scale(${scale})` : '';
    mover.classList.toggle('is-away', away > 0.04);
    parts.forEach((part) => part.style.setProperty('--away', smooth(0, 1, away).toFixed(4)));
    contact.style.setProperty('--clear', path.holds ? smooth(0.8, 0.98, go).toFixed(3) : 1);
    if (away > 0.5) onAway();
  }

  // Put down, it belongs to the page: the stage lets go of the screen at the same place
  function put(down) {
    placed = down;
    mover.classList.toggle('is-placed', down);
    if (!path.holds) return;
    if (!down) carry = path.end - window.scrollY;
    stage.style.position = down ? 'relative' : '';
    stage.style.top = `${down ? path.stuck - path.free : path.stuck}px`;
    onPlaced(down);
  }

  function tick(time) {
    let goal = wanted();
    if (placed && path.holds && (waiting || goal > path.up)) goal = 1;
    if (goal > 0.995) goal = 1;
    if (placed && goal < 1) put(false);
    const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0.016;
    lastTime = time;
    // At once when it is out of sight or must not move
    const jumps = now === null || still.matches || (!path.holds && (!goal || !now));
    now = jumps ? goal : mix(now, goal, 1 - Math.exp(-dt * SPEED));
    carry *= Math.exp(-dt * SPEED);
    if (Math.abs(carry) < 0.3) carry = 0;
    if (Math.abs(goal - now) < 0.0015) now = goal;
    place(now);
    if (now === 1 && !placed) put(true);
    frame = now === goal && !carry ? 0 : requestAnimationFrame(tick);
    if (!frame) lastTime = 0;
  }
  function follow() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function resize() {
    measure();
    now = null;
    carry = 0;
    placed = false;
    onPlaced(path.holds ? false : null);
    cancelAnimationFrame(frame);
    tick(0);
  }

  resize();
  const sizes = new ResizeObserver(resize);
  [page, contact, spot].forEach((element) => sizes.observe(element));
  const stopGlide = finishScroll({
    range: () => path,
    isActive: () => path.holds,
    wait: WAIT,
    onWait(waits) {
      waiting = waits && placed;
      if (placed) onPlaced(!waits);
    },
    onGo() {
      waiting = false;
    },
  });
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', resize);
  still.addEventListener('change', resize);
  return {
    isAway: () => wanted() > (path.holds ? 0.5 : 0),
    stop() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      stopGlide();
      window.removeEventListener('scroll', follow);
      window.removeEventListener('resize', resize);
      still.removeEventListener('change', resize);
    },
  };
}
