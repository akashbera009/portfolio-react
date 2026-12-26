// The opening: one profile is on the laptop, the others wait beside it. They move
// on by themselves until the visitor does something with them, and again once the
// visitor has been still for a while.
//
// Clicking one beside the laptop, or pointing at its link in the text, swaps it
// with the one on the laptop.
import { createDeck } from './deck';

const SECONDS_EACH = 4.5;
const SECONDS_STILL = 8; // without interaction before they move on again
const MIDDLE = 1; // place in `order` that is on the laptop: left, laptop, right

export function createOpening(track, { still, signal, onChange }) {
  const profiles = [...track.querySelectorAll('.profile')];
  // In the same order as the profiles.
  const links = [...track.querySelectorAll('[data-profile]')];
  const previews = [...track.querySelectorAll('[data-preview]')];
  const holder = track.querySelector('[data-el="previews"]');

  const order = profiles.map((_, i) => i);
  const middle = Math.min(MIDDLE, order.length - 1);
  let from = 1; // side the next one comes from: 1 right, -1 left
  // The deck counts up or down; what matters here is the side.
  const slide = (d, before, after) => `translateX(${d * Math.sign(after - before) * from * 102}%)`;
  const deck = createDeck(profiles, slide, { slideIn: false });

  let current = -1;
  let active = true; // the opening is on screen
  let focused = false; // the keyboard is on a link: stay on its profile
  let timer = 0;

  function show() {
    current = order[middle];
    deck(current);
    previews.forEach((preview, i) => {
      preview.classList.toggle('is-left', i === order[middle - 1]);
      preview.classList.toggle('is-right', i === order[middle + 1]);
    });
    links.forEach((link, i) => link.classList.toggle('is-showing', i === current));
    onChange();
  }

  function moveOn() {
    from = 1;
    order.push(order.shift());
    show();
  }

  function swapIn(profile) {
    const place = order.indexOf(profile);
    if (current < 0 || place === middle) return;
    from = Math.sign(place - middle);
    order[place] = order[middle];
    order[middle] = profile;
    show();
  }

  function moveOnAfter(seconds) {
    clearTimeout(timer);
    if (current < 0 || !active || focused || still.matches || order.length < 2) return;
    timer = setTimeout(() => {
      if (!document.hidden) moveOn();
      moveOnAfter(SECONDS_EACH);
    }, seconds * 1000);
  }

  const interacted = () => moveOnAfter(SECONDS_STILL);
  // Screens that slide under a resting pointer also send pointer events.
  let pointer = '';
  const pointed = ({ type, clientX, clientY }) => {
    const place = `${clientX},${clientY}`;
    if (type !== 'pointerdown' && place === pointer) return;
    pointer = place;
    interacted();
  };
  const on = (item, type, handler) => item.addEventListener(type, handler, { signal, passive: true });

  [...profiles, ...previews, ...links].forEach((item) => {
    ['pointerenter', 'pointermove', 'pointerdown', 'pointerleave'].forEach((type) =>
      on(item, type, pointed)
    );
  });
  previews.forEach((preview, i) => on(preview, 'click', () => swapIn(i)));
  links.forEach((link, i) => {
    on(link, 'pointerenter', () => swapIn(i));
    on(link, 'focus', () => {
      if (!link.matches(':focus-visible')) return;
      focused = true;
      swapIn(i);
      interacted();
    });
    on(link, 'blur', () => {
      focused = false;
      interacted();
    });
  });
  still.addEventListener('change', interacted, { signal });

  return {
    /** The lid is up far enough to see the screen. */
    start() {
      if (current >= 0) return;
      show();
      moveOnAfter(SECONDS_EACH);
    },
    /** Out beside the laptop, or tucked in behind the lid. */
    showSides: (out) => holder.classList.toggle('is-out', out),
    setActive(next) {
      active = next;
      moveOnAfter(SECONDS_EACH);
    },
    /** A white page lights up the keys. */
    isBright: () => current >= 0 && 'bright' in profiles[current].dataset,
  };
}
