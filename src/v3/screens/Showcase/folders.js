// The folders of the own projects fly out of the Finder window on the laptop into
// their row, and back. engine.js says how far they are.
import { mix, smooth } from '../../lib/math';

export const LEAVE = 0.3; // before this Finder is simply seen
const FLIGHT = 0.5;
const APART = 0.06; // from one folder to the next

export function createFolders(track) {
  const small = [...track.querySelectorAll('[data-finder-item] .finder-folder')];
  const folders = [...track.querySelectorAll('.more-folders li')];
  let starts = []; // per folder: from its place in the row to its place in Finder
  let bottom = 0;

  return {
    /** `drawAtRest` puts the laptop where it is before the folders leave. */
    measure(drawAtRest) {
      const before = folders.map((folder) => folder.style.transform);
      folders.forEach((folder) => (folder.style.transform = ''));
      drawAtRest();
      starts = folders.map((folder, i) => {
        const from = small[i].getBoundingClientRect();
        const row = folder.getBoundingClientRect();
        const icon = folder.querySelector('.folder-icon').getBoundingClientRect();
        const scale = from.width / icon.width;
        return {
          x: from.left - row.left - (icon.left - row.left) * scale,
          y: from.top - row.top - (icon.top - row.top) * scale,
          scale,
        };
      });
      const last = folders[folders.length - 1].querySelector('.folder-icon');
      bottom = last.getBoundingClientRect().bottom - folders[0].closest('.stage').getBoundingClientRect().top;
      folders.forEach((folder, i) => (folder.style.transform = before[i]));
    },

    /** Where the folders end in the stage. The laptop behind them ends there too, so it
        is not behind their names. */
    bottom: () => bottom,

    /** `out` goes from 0, in Finder, to 1, in the row. */
    draw(out) {
      folders.forEach((folder, i) => {
        const from = LEAVE + i * APART;
        const t = smooth(from, from + FLIGHT, out);
        const { x, y, scale } = starts[i] ?? { x: 0, y: 0, scale: 1 };
        folder.style.transform =
          t < 1 ? `translate(${x * (1 - t)}px, ${y * (1 - t)}px) scale(${mix(scale, 1, t)})` : '';
      });
    },
  };
}
