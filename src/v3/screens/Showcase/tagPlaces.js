// Where the project tags hang, seen from the one that is showing (`current`).
//
// - The previous one is always above, the next one always below.
// - Within a topic they hang below each other.
// - Between two topics the rope goes behind the laptop, because each topic has its own side
//   (SIDE in lib/timeline.js): the previous one looks out above the lid over there, the next
//   one waits at the bottom.
// - On phones there is one column: the two others are side by side above the current one.
import { OWN, SIDE, topicOf } from '../../lib/timeline';

export const FAR = 0.42; // size of the ones that are not showing
const HIDDEN = 0.3;
const TOP = [0.5, 0];
const BOTTOM = [0.5, 1];

const GAP = 0.032; // between the lid and the current one, in window widths

// Rope length compared with the straight way
export const SLACK = { chain: 1.07, around: 1.02, phone: 1.06 };

const LAST = OWN - 1; // the last project: after it the rope just hangs down
const sideOf = (i) => SIDE[topicOf(i)];
const sameTopic = (i, j) => topicOf(i) === topicOf(j);

/** The rope between tag i - 1 and tag i. */
export const slackOf = (i, { small }) => {
  if (small) return SLACK.phone;
  return sameTopic(i - 1, i) ? SLACK.chain : SLACK.around;
};

// room: { width, height, laptop: its width, tag: width of a tag, tall: height of this tag, tallNow: of the current
// one, textEnd: where the text of the topics ends, small: phones }
// Returns the middle of the tag and its size.
export function placeOf(i, current, room) {
  const d = i - current;
  return room.small ? onPhone(d, room) : onDesktop(i, d, current, room);
}

function onDesktop(i, d, current, { width, height, laptop, tag, tall }) {
  const half = (tall * FAR) / 2;
  const side = sideOf(i);
  const from = (x) => (side > 0 ? width - x : x); // x from the edge of its side
  // Next to the lid, which stands a little off the middle of the window (engine.js)
  const lid = width * 0.47 + laptop * 0.42;
  const column = Math.max(width - lid - width * GAP, tag + 14) - tag / 2;
  const highest = 66 + half; // below the menu
  const lowest = height - 78 - half; // above the Top button

  if (d === 0) return [from(column), height * 0.5, 1];
  if (sameTopic(i, current)) {
    if (d === -1) return [from(column + tag * 0.22), Math.max(height * 0.155, highest), FAR];
    if (d === 1) return [from(column - tag * 0.16), Math.min(height * 0.86, lowest), FAR];
    return [from(column), d < 0 ? -height * 0.2 : height * 1.2, HIDDEN];
  }
  const above = from(width * 0.26);
  const below = from(width * 0.1);
  if (d === -1) return [above, Math.max(height * 0.155, highest), FAR];
  if (d === 1) return [below, Math.min(height * 0.83, lowest), FAR];
  if (d < 0) return [above, -height * 0.2, HIDDEN];
  // Below the next one, or still behind the laptop
  return sameTopic(i, current + 1) ? [below, height * 1.2, HIDDEN] : [width / 2, height * 0.6, HIDDEN];
}

// Without much height the two others are tucked behind the current one, with their names out
export const isTucked = ({ height, tallNow, textEnd }) => height - 14 - tallNow - textEnd < tallNow * FAR + 34;

function onPhone(d, room) {
  const { width, height, tag, tall, tallNow, textEnd } = room;
  const topNow = Math.max(height - 14 - tallNow, textEnd + 24);
  if (d === 0) return [width / 2, topNow + tall / 2, 1];
  const top = isTucked(room) ? Math.max(textEnd + 6, topNow - 64) : textEnd + 8;
  const x = Math.min(width * 0.31, tag * 0.41);
  const y = top + (tall * FAR) / 2;
  if (d === -1) return [width / 2 - x, y, FAR];
  if (d === 1) return [width / 2 + x, y, FAR];
  return [d < 0 ? -width * 0.3 : width * 1.3, y, HIDDEN];
}

/** Where the rope from the previous one and to the next one is tied, from 0 to 1. */
export function holesOf(i, current, room) {
  const d = i - current;
  if (room.small) {
    // Nothing fits below it, so the end of the rope falls over its side
    const end = i === LAST ? { out: [1, 0] } : {};
    if (isTucked(room)) {
      return { in: d > 0 ? [0.1, 0] : [0.36, 0], out: d < 0 ? [0.9, 0] : [0.64, 0], ...end };
    }
    return { in: d > 0 ? BOTTOM : [0.12, 0], out: d < 0 ? BOTTOM : [0.88, 0], ...end };
  }
  const firstOfTopic = i > 0 && !sameTopic(i - 1, i);
  const lastOfTopic = i !== LAST && !sameTopic(i, i + 1);
  const inner = sideOf(i) > 0 ? 0.14 : 0.86; // the edge next to the laptop
  return {
    // To and from behind the laptop: at the corner next to it
    in: firstOfTopic ? [inner, 0] : TOP,
    out: lastOfTopic ? [inner, 1] : BOTTOM,
  };
}
