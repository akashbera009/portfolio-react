// Which section and which laptop project the visitor is at, and for how long. Time only
// counts while the tab is visible, and passing through does not count.
import { topics } from '../data/topics';
import { OWN, PER_TOPIC, topicOf } from '../lib/timeline';
import { track } from './track';

const PASSING = 1000; // milliseconds; shorter is passing through

// In the order of the page. The first one holds the opening, the projects and the own projects.
const SECTIONS = [
  ['.track', null],
  ['.education', 'education'],
  ['.achievements', 'achievements'],
  ['.contact', 'contact'],
];

let step = -1; // of the laptop section, see lib/timeline.js
let onStep = null;

/** Called by Showcase.jsx when another project shows. */
export function stepChanged(next) {
  step = next;
  onStep?.();
}

function sectionOfStep() {
  if (step < 0) return 'opening';
  return step === OWN ? 'own projects' : 'projects';
}

function projectOfStep() {
  if (step < 0 || step === OWN) return null;
  const { id, projects } = topics[topicOf(step)];
  return { section: id, item: projects[step % PER_TOPIC].name };
}

// Follows one thing at a time. `details` say what it is, null is nothing.
function createStopwatch(onView, onTime) {
  const viewed = new Set();
  let key = 'null';
  let details = null;
  let since = null; // null while it stands still
  let timer = 0;

  function start() {
    if (since !== null || !details || document.hidden) return;
    since = performance.now();
    if (viewed.has(key)) return;
    timer = setTimeout(() => {
      viewed.add(key);
      onView(details);
    }, PASSING);
  }
  function stop() {
    clearTimeout(timer);
    if (since === null) return;
    const spent = performance.now() - since;
    since = null;
    if (spent >= PASSING) onTime({ ...details, seconds: Math.round(spent / 1000) });
  }
  return {
    start,
    stop,
    change(next) {
      const nextKey = JSON.stringify(next);
      if (nextKey === key) return;
      stop();
      key = nextKey;
      details = next;
      start();
    },
  };
}

export function followSections() {
  const sections = createStopwatch(
    (details) => track('section_view', details),
    (details) => track('section_time', details)
  );
  const projects = createStopwatch(
    (details) => track('project_view', details),
    (details) => track('project_time', details)
  );

  const elements = SECTIONS.map(([selector]) => document.querySelector(`.v3 ${selector}`));
  const inMiddle = SECTIONS.map(() => false);
  let at = 0;

  function update() {
    const [, name] = SECTIONS[at];
    sections.change({ section: name ?? sectionOfStep() });
    projects.change(name ? null : projectOfStep());
  }

  // A thin line across the middle of the screen
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        inMiddle[elements.indexOf(target)] = isIntersecting;
      });
      if (inMiddle.includes(true)) at = inMiddle.lastIndexOf(true);
      update();
    },
    { rootMargin: '-50% 0px -49% 0px' }
  );
  elements.forEach((element) => observer.observe(element));
  onStep = update;

  const stopwatches = [sections, projects];
  const pause = () => stopwatches.forEach((stopwatch) => stopwatch.stop());
  const onVisibility = () =>
    document.hidden ? pause() : stopwatches.forEach((stopwatch) => stopwatch.start());
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', pause);

  return () => {
    onStep = null;
    observer.disconnect();
    pause();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', pause);
  };
}
