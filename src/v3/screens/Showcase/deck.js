// A deck shows one item at a time. Changing it starts a short CSS transition
// that always finishes, so scrolling can never leave it halfway. The items have the class
// `deck-item` in the markup already, or all of them would show for a moment on loading.
//
// `offset(direction, from, to)` returns the transform of an item waiting to
// come in (direction 1 = from below or the right) or going out.
export function createDeck(items, offset, { slideIn = true } = {}) {
  let current = -1;

  return function show(next) {
    if (next === current) return;
    const previous = current;
    const direction = next > previous ? 1 : -1;
    current = next;

    if (previous >= 0) {
      items[previous].classList.remove('is-on');
      items[previous].style.transform = offset(-direction, previous, next);
    }
    if (next >= 0) {
      const el = items[next];
      // Still leaving? Then let it turn around from where it is.
      if (getComputedStyle(el).visibility === 'hidden') {
        el.style.transition = 'none';
        el.style.transform = previous < 0 && !slideIn ? 'none' : offset(direction, previous, next);
        el.getBoundingClientRect(); // apply the start position before moving
        el.style.transition = '';
      }
      el.classList.add('is-on');
      el.style.transform = 'none';
    }
  };
}
