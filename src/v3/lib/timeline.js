// The scroll map of the laptop section. All distances are in screen heights.
//
// The opening comes first, then 12 steps (4 topics with 3 projects each) and one
// more for the own projects, whose folders come out of the laptop.
// Every scroll position belongs to exactly one step, so there is never a
// position where nothing is showing.

export const PER_TOPIC = 3;
export const STEPS = 13;
export const OWN = 12; // the step of the own projects
export const OWN_TOPIC = 4;
// Which side of the screen the projects of a topic are on: 1 right, -1 left. The laptop
// turns its screen that way, and the text about the topic is on the other side.
export const SIDE = [1, -1, 1, -1, 0];
const OPENING = 0.36;

// Going down: the first step is longer because the laptop is still moving.
export const FULL = Array.from({ length: STEPS }, (_, i) => (i === OWN ? 0.9 : i ? 0.45 : 1));
// Coming back up after the end has been seen: a shorter way to the top.
export const QUICK = FULL.map((_, i) => (i === OWN ? 0.4 : i ? 0.2 : 0.8));

export const topicOf = (step) => (step < 0 ? -1 : Math.floor(step / PER_TOPIC));

export function buildMap(lengths) {
  let end = OPENING;
  const starts = lengths.map((length) => {
    const start = end;
    end += length;
    return start;
  });
  return { starts, lengths, end, height: `${((end + 1) * 100).toFixed(1)}vh` };
}

/** Step at scroll position `s`, or -1 for the opening. */
export function stepAt(map, s) {
  let step = -1;
  map.starts.forEach((start, i) => {
    if (s >= start) step = i;
  });
  return step;
}
