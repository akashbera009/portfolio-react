// Where the laptop belongs after the projects, from what is on the screen. Leaving a
// station takes a bit more scrolling than reaching it, so it never goes back and forth.
//
// `now` is the present station, or null on load. All distances are from the top of the
// window: `educationTop` of the section, `placeMiddle` of the laptop's place in Achievements.
export function stationAt(now, { educationTop, placeMiddle, height }) {
  if (placeMiddle < height * (now === 'achievements' ? 1.1 : 0.95)) return 'achievements';
  const isPast = now === 'education' || now === 'achievements';
  return educationTop < height * (isPast ? 0.75 : 0.6) ? 'education' : 'folders';
}
