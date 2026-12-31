// How the cards come in. The laptop types a command for each one, exactly as fast as that
// card moves. All in milliseconds after the stack is first seen.
import { education, educationCommand } from '../../data/education';

const START = 590; // the first command, once the laptop is past the title
export const FIRST = 1150; // the first card, and its command
export const BETWEEN = 650; // from one card to the next
export const CARD = 900; // one card on its way in
const GRADES = 1700; // from the last card setting off until its grades have risen
export const FINISHED = FIRST + (education.length - 1) * BETWEEN + GRADES;

const commands = [
  { text: educationCommand, tone: education[0].tone, at: START, lasts: FIRST - START },
  // The card at the back comes first
  ...education
    .map(({ folder, tone }, card) => ({ text: `open ${folder}`, tone, card }))
    .reverse()
    .map((command, i) => ({ ...command, at: FIRST + i * BETWEEN, lasts: CARD })),
];

// Close to the curve of `card-in` in education.css: fast, then slowly into its place
const ease = (part) => 1 - (1 - Math.min(1, part)) ** 5;

/** The lines on the terminal at that time. `card` is the one that a command opens. */
export const linesAt = (time) =>
  commands
    .filter(({ at }, i) => i === 0 || time >= at)
    .map(({ text, tone, card, at, lasts }) => ({
      text,
      tone,
      card,
      typed: text.slice(0, Math.ceil(text.length * ease(Math.max(0, time - at) / lasts))),
    }));
