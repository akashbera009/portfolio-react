// The laptop leans towards the pointer, like the one on the opening. Writes --lean-x
// and --lean-y (-1 to 1) on the `parts`; closingLaptop.css turns them into degrees.
import { mix } from '../../lib/math';

const SPEED = 5; // how quickly it follows

export function leanToPointer(place, parts) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(hover: hover)');
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };
  let frame = 0;
  let lastTime = 0;

  function tick(time) {
    const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0;
    lastTime = time;
    const follow = 1 - Math.exp(-dt * SPEED);
    lean.x = mix(lean.x, lean.toX, follow);
    lean.y = mix(lean.y, lean.toY, follow);
    const arrived = Math.abs(lean.toX - lean.x) + Math.abs(lean.toY - lean.y) < 0.002;
    parts.forEach((part) => {
      part.style.setProperty('--lean-x', lean.x.toFixed(4));
      part.style.setProperty('--lean-y', lean.y.toFixed(4));
    });
    frame = arrived ? 0 : requestAnimationFrame(tick);
    if (arrived) lastTime = 0;
  }

  function onPointer(event) {
    if (event.pointerType !== 'mouse' || !canHover.matches || still.matches) return;
    const box = place.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    const from = (at, middle, reach) => Math.max(-1, Math.min(1, (at - middle) / reach));
    lean.toX = from(event.clientX, box.left + box.width / 2, window.innerWidth / 2);
    lean.toY = from(event.clientY, box.top + box.height / 2, window.innerHeight / 2);
    if (!frame) frame = requestAnimationFrame(tick);
  }

  window.addEventListener('pointermove', onPointer, { passive: true });
  return () => {
    window.removeEventListener('pointermove', onPointer);
    cancelAnimationFrame(frame);
  };
}
