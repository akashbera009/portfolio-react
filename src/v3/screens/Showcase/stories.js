// The first project of each topic tells a short story on the laptop.
// Each function draws its story at progress t, from 0 to 1.
import { clamp, mix, smooth } from '../../lib/math';
import { REQUEST } from '../../components/Laptop/screens/AiScreens';

const place = (el, opacity, y) => {
  el.style.opacity = opacity;
  el.style.transform = y ? `translateY(${y}px)` : '';
};

export function createStories(root) {
  const one = (name) => root.querySelector(`[data-story="${name}"]`);
  const many = (name) => [...root.querySelectorAll(`[data-story="${name}"]`)];

  const bricks = many('brick');
  const log = many('log');
  const chips = many('chip');
  const results = many('result');
  const [count, total, slider, orderButton, placed] = ['count', 'total', 'slider', 'order-button', 'placed'].map(one);
  const [newOrder, toast, ask, summary] = ['new-order', 'toast', 'ask', 'summary'].map(one);

  return [
    // Phone: drag to 500 bricks, place the order
    {
      seconds: 2.6,
      flare: 0.84,
      draw(t) {
        const quantity = Math.round(mix(1, 10, smooth(0.05, 0.55, t))) * 50;
        count.textContent = quantity;
        total.textContent = `₹${(quantity * 8).toLocaleString('en-IN')}`;
        slider.style.width = `${mix(4, 50, (quantity - 50) / 450)}%`;
        bricks.forEach((brick, i) => {
          const fromBottom = (5 - Math.floor(i / 8)) * 8 + (i % 8);
          brick.style.opacity = fromBottom < (quantity / 500) * 48 ? 1 : 0;
        });
        orderButton.style.transform = `scale(${t > 0.66 && t < 0.74 ? 0.94 : 1})`;
        placed.style.clipPath = `circle(${smooth(0.74, 0.88, t) * 125}% at 50% 88%)`;
      },
    },
    // Admin panel: the same order arrives
    {
      seconds: 2.2,
      flare: 0.36,
      draw(t) {
        const arrived = smooth(0.22, 0.42, t);
        newOrder.style.height = `${arrived * 3}em`;
        newOrder.style.marginBottom = `${arrived * 0.5}em`;
        newOrder.style.opacity = arrived;
        const told = smooth(0.3, 0.42, t);
        place(toast, told, (1 - told) * -16);
      },
    },
    // Server: the order is saved, then announced
    {
      seconds: 2.2,
      flare: 0.76,
      draw(t) {
        log.forEach((line, i) => {
          line.style.opacity = t > 0.1 + i * 0.16 ? 1 : 0;
        });
      },
    },
    // Assistant: request, what was understood, results, summary
    {
      seconds: 2.8,
      flare: 0.9,
      draw(t) {
        ask.textContent = REQUEST.slice(0, Math.max(1, Math.round(smooth(0, 0.34, t) * REQUEST.length)));
        const stagger = (els, from, step, length, y) =>
          els.forEach((el, i) => {
            const shown = smooth(from + i * step, from + i * step + length, t);
            place(el, shown, (1 - shown) * y);
          });
        stagger(chips, 0.38, 0.04, 0.08, 14);
        stagger(results, 0.56, 0.06, 0.1, 22);
        place(summary, smooth(0.84, 0.94, t), 0);
      },
    },
  ];
}

/** 1 at the story's key moment, fading to 0 around it. */
export const flareAt = (story, t) => clamp(1 - Math.abs(t - story.flare) / 0.13);
