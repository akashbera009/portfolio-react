// Drives the laptop section from the scroll position.
//
// - Where the laptop is while it travels to the centre follows the scroll.
// - Which topic and project is showing is a whole step (lib/timeline.js); every
//   change of step plays by itself, so stopping anywhere looks finished.
//
// It writes styles directly instead of going through React state, because it
// runs on every frame. React is only told when the step changes (onStep).
import { clamp, mix, smooth } from '../../lib/math';
import { FULL, PER_TOPIC, QUICK, buildMap, stepAt, topicOf } from '../../lib/timeline';
import { createDeck } from './deck';
import { createOpening } from './opening';
import { createStories, flareAt } from './stories';

const PHONE_WIDTH = 820;
const LID_EDGE = ['#ffcf9a', '#a5eaff', '#fff0a0', '#b3ecca', '#c6dcff'];
const SIDE = [1, -1, 1, -1]; // which way the laptop sits per topic: 1 right, -1 left
const OPEN_SECONDS = 2.2;
const BOOT_SECONDS = 1.95;
const BOOT_LEAVES = 0.82; // point in the boot where it slides off and the project behind it appears
const CROSS_SECONDS = 0.85;
const TO_TOP = -1;
const HINT_AFTER = 10_000; // ms on the first project before we show how to move on

const centring = (s) => smooth(0.06, 0.9, s); // 0 on the right, 1 in the centre
const isCentred = (s) => centring(s) > 0.8;
const isFirst = (step) => step >= 0 && step % PER_TOPIC === 0;

export function createShowcase(track, { onStep }) {
  const el = (name) => track.querySelector(`[data-el="${name}"]`);
  const all = (selector) => [...track.querySelectorAll(selector)];

  const stage = el('stage');
  const laptop = el('laptop');
  const floor = el('floor');
  const previews = el('previews');
  const lid = el('lid');
  const phone = el('phone');
  const glow = el('glow');
  const desk = el('desk');
  const note = el('note');
  const boot = el('boot');
  const glare = el('glare');
  const sheen = el('sheen');
  const lidShadow = el('lid-shadow');
  const topButton = el('top');
  const lightSets = [glow, desk, el('base-tint')].map((parent) => [...parent.querySelectorAll('.light')]);
  const bootTopics = all('.boot-topic');
  const brightScreens = all('.screen').map((screen) => screen.querySelector('.browser') !== null);
  const stories = createStories(track);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(hover: hover)');

  const slide = (d, from, to) =>
    topicOf(from) === topicOf(to) ? `translateY(${d * 102}%)` : `translateX(${d * 102}%)`;
  const showScreen = createDeck(all('.screen'), slide, { slideIn: false });
  const showApp = createDeck(all('.app'), (d) => `translateY(${d * 102}%)`, { slideIn: false });
  const showTopic = createDeck(all('.topic-text'), (d) => `translateX(${d * 80}px)`);
  const showProject = createDeck(all('.project-text'), (d) => `translateY(${d * 34}px)`);

  let map = buildMap(FULL);
  let quick = false; // the end has been seen, so the track is short
  let target = null; // step we are jumping to, skipping those between
  let step = null;
  let topic = -1;

  let scroll = null; // smoothed position, in screen heights
  let opened = still.matches ? 1 : 0;
  let openDelay = 0.25;
  let pulse = 0;
  const tilt = { x: 0, y: 0, toX: 0, toY: 0 };
  const cross = { from: SIDE[0], to: SIDE[0], t: 1 };
  const booting = { topic: -1, t: 1, direction: 1, waiting: false };
  const told = [0, 0, 0, 0]; // progress of each story
  const drawn = [];
  let telling = -1;

  let frame = 0;
  let lastTime = 0;
  let idleTimer = 0;
  let releaseTimer = 0;
  let hintTimer = 0;
  let movedOn = false; // has been past the first project, so needs no hint
  let lastY = window.scrollY;

  const side = () => mix(cross.from, cross.to, smooth(0, 1, cross.t));

  function changeTopic(next) {
    if (next < 0) {
      booting.t = 1;
      booting.waiting = false;
    } else {
      const jumpsIn = topic < 0 || still.matches;
      cross.from = jumpsIn ? SIDE[next] : side();
      cross.to = SIDE[next];
      cross.t = jumpsIn ? 1 : 0;
      booting.waiting = !quick && !still.matches;
    }
    topic = next;
  }

  function changeStep(next) {
    const previous = step;
    step = next;
    if (topicOf(next) !== topic) changeTopic(topicOf(next));
    else if (booting.t < 1) booting.t = Math.max(booting.t, BOOT_LEAVES); // moved on: clear the terminal

    // Stories play on the way down and are already told on the way up.
    if (isFirst(next)) told[topic] = quick || still.matches || next < previous ? 1 : 0;
    if (previous !== null && previous >= 0 && next >= 0 && !still.matches) pulse = 1;

    if (next > 0) movedOn = true;
    if (next !== 0) stage.classList.remove('is-hinting');
    stage.classList.toggle('is-past', next >= 0);
    opening.setActive(next < 0);
    showScreen(Math.max(0, next));
    showTopic(topic);
    if (topic === 0) showApp(next);

    lightSets.forEach((set) =>
      set.forEach((light, i) => {
        light.style.opacity = i === topic + 1 ? 1 : 0;
      })
    );
    stage.style.setProperty('--lid-edge', LID_EDGE[topic + 1]);
    onStep(next);
  }

  function startBoot() {
    booting.waiting = false;
    booting.direction = topic >= booting.topic ? 1 : -1;
    booting.topic = topic;
    booting.t = 0;
    bootTopics.forEach((item, i) => item.classList.toggle('is-on', i === topic));
  }

  function drawBoot() {
    const { t, direction } = booting;
    const visible = t < 1 && booting.topic === topic;
    boot.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    // In from the right, out to the left. Mirrored when scrolling back up.
    const x = direction * (1 - smooth(0, 0.14, t) - smooth(BOOT_LEAVES, 1, t)) * 102;
    boot.style.transform = `translateX(${x}%)`;
    const item = bootTopics[topic];
    const command = item.querySelector('[data-command]');
    const text = command.dataset.command;
    command.textContent = text.slice(0, Math.round(clamp((t - 0.14) / 0.3) * text.length));
    item.querySelectorAll('.boot-line').forEach((line, i) => {
      line.style.opacity = t > 0.5 + i * 0.09 ? 1 : 0;
    });
  }

  // Someone who stays on the first project may not know that scrolling shows the
  // next one. Any scroll starts the wait again; once they move on it never returns.
  function waitForHint() {
    clearTimeout(hintTimer);
    if (movedOn) return;
    hintTimer = setTimeout(() => {
      if (step === 0 && isCentred(scroll) && !document.hidden) stage.classList.add('is-hinting');
    }, HINT_AFTER);
  }

  function draw(s) {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const small = width <= PHONE_WIDTH;

    let next = stepAt(map, s);
    if (target !== null) {
      if (next === target) target = null;
      else if (target === TO_TOP) next = s > 0.55 ? 0 : -1;
      else next = target;
    }
    if (next !== step) changeStep(next);

    // Laptop: on the right showing the profiles, then in the centre.
    const lift = smooth(0, 0.62, opened);
    const centred = centring(s);
    const arrived = isCentred(s);
    // On wide screens the right text waits until the laptop has moved off it.
    showProject(step === 0 && !arrived && !small ? -1 : step);
    if (booting.waiting && (topic > 0 || centred > 0.55)) startBoot();
    drawBoot();

    const ready = !booting.waiting && booting.t >= BOOT_LEAVES;
    phone.classList.toggle('is-up', topic === 0 && arrived && ready);
    if (lift > 0.4) opening.start();
    opening.showSides(lift > 0.9 && s < 0.08);
    const bright = step < 0 ? opening.isBright() : ready && brightScreens[step];
    laptop.classList.toggle('is-bright', bright); // lights up the keys
    telling = isFirst(step) && (step > 0 || arrived) && ready && told[topic] < 1 ? topic : -1;
    stories.forEach((story, i) => {
      if (drawn[i] !== told[i]) story.draw((drawn[i] = told[i]));
    });

    const sway = side();
    const dip = Math.sin(cross.t * Math.PI); // the lid dips while the laptop crosses
    const x = mix(small ? width * 0.015 : width * 0.198, sway * width * (small ? 0.012 : 0.03), centred);
    // On short phones it sits lower, clear of the links above it.
    const y = mix(small ? height * 0.27 + Math.max(0, 844 - height) * 0.3 : -height * 0.085, 0, centred);
    const size = mix(small ? 0.64 : 0.62, small ? 1 : 0.88, centred) * (1 - dip * 0.05);
    const turnX = mix(-15, -8, centred) - tilt.y * (2.4 - centred * 1.4);
    const turnY = mix(-20, -sway * (small ? 5 : 8), centred) + tilt.x * (4 - centred * 2.4);
    const place = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${size}) rotateX(${turnX}deg) rotateY(${turnY}deg)`;
    laptop.style.transform = floor.style.transform = place;

    const lidAngle = mix(mix(-86, -11, lift), 6, smooth(0, 0.85, s)) - dip * 26;
    lid.style.transform = `rotateX(${lidAngle}deg)`;
    // The small profiles lean with the lid, around the same hinge (its lower edge).
    previews.style.transform = `${place} translateY(20%) rotateX(${lidAngle}deg) translateY(-20%)`;

    // Reflections slide the way they do on a real one: with the turn of the
    // laptop, the lid and the pointer. The base is darker under a lowered lid.
    const gleam = mix(16 - (1 - lift) * 90, sway * -20, centred) - dip * 14 + tilt.x * 16;
    glare.style.transform = `translateX(${gleam}%)`;
    glare.style.opacity = 0.6; // soft, so the text stays readable
    sheen.style.transform = `translateX(${-gleam * 1.5}%)`;
    lidShadow.style.opacity = smooth(-10, -86, lidAngle) * 0.85;

    // Light: grows as the lid opens, flares when something happens.
    const storyFlare = isFirst(step) ? flareAt(stories[topic], told[topic]) : 0;
    const flare = Math.max(storyFlare, Math.sin(pulse * Math.PI) * 0.6);
    const glowX = x - tilt.x * 14 * (1 - centred);
    const glowY =
      y - laptop.offsetWidth * mix(mix(-0.2, 0.02, lift), 0.06, centred) - tilt.y * 8 * (1 - centred);
    const glowSize = mix(mix(0.4, 0.74, lift), 0.9, centred) + flare * 0.12;
    glow.style.transform = `translate(-50%, -50%) translate(${glowX}px, ${glowY}px) scale(${glowSize})`;
    // Softer on phones, where the heading sits right in the light.
    glow.style.opacity = mix(mix(0.12, 0.62, lift), small ? 0.5 : 0.72, centred) + flare * (small ? 0.14 : 0.28);
    desk.style.opacity = mix(mix(0.25, 1, lift), small ? 0 : 0.75, centred);
    note.style.opacity = smooth(0.9, 1.2, s) * 0.8;
  }

  function scrollPosition() {
    const s = Math.max(0, Math.min(map.end, -track.getBoundingClientRect().top / window.innerHeight));
    if (!still.matches) return s;
    // Reduced motion: only finished states.
    const at = stepAt(map, s);
    return at < 0 ? 0 : map.starts[at] + map.lengths[at] * 0.97;
  }

  function tick(time) {
    const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0;
    lastTime = time;
    const run = (value, seconds) => Math.min(1, value + dt / seconds);

    if (telling >= 0) told[telling] = run(told[telling], stories[telling].seconds);
    if (booting.t < 1) booting.t = run(booting.t, BOOT_SECONDS);
    if (cross.t < 1) cross.t = run(cross.t, CROSS_SECONDS);
    if (openDelay > 0) openDelay -= dt;
    else if (opened < 1) opened = run(opened, OPEN_SECONDS);
    pulse = Math.max(0, pulse - dt / 0.75);

    const goal = scrollPosition();
    const follow = 1 - Math.exp(-dt * 10.5);
    scroll = scroll === null || still.matches ? goal : mix(scroll, goal, follow);
    if (Math.abs(goal - scroll) < 0.0008) scroll = goal;
    const turn = 1 - Math.exp(-dt * 4.4);
    tilt.x = mix(tilt.x, tilt.toX, turn);
    tilt.y = mix(tilt.y, tilt.toY, turn);

    draw(scroll);

    const moving =
      scroll !== goal ||
      opened < 1 ||
      pulse > 0 ||
      telling >= 0 ||
      booting.t < 1 ||
      cross.t < 1 ||
      Math.abs(tilt.toX - tilt.x) + Math.abs(tilt.toY - tilt.y) > 0.004;
    if (moving) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      lastTime = 0;
    }
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  // Once the end has been seen, the way back up is shorter. The track is only
  // resized while the laptop is off screen or at the very top, so nothing jumps.
  function resizeTrack() {
    const box = track.getBoundingClientRect();
    const wanted = box.bottom <= 0 ? true : box.top > -20 ? false : quick;
    if (wanted === quick) return;
    const y = window.scrollY;
    const before = track.offsetHeight;
    quick = wanted;
    map = buildMap(quick ? QUICK : FULL);
    track.style.height = map.height;
    if (quick) {
      window.scrollTo({ top: y - (before - track.offsetHeight), behavior: 'instant' });
      lastY = window.scrollY;
      scroll = scrollPosition();
    }
    wake();
  }

  function onScroll() {
    wake();
    waitForHint();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(resizeTrack, 140);
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 6) {
      topButton.classList.toggle('is-on', y < lastY && y > window.innerHeight * 1.2);
      lastY = y;
    }
  }

  // The visitor takes over: stop jumping.
  const release = () => {
    if (target === null) return;
    target = null;
    wake();
  };
  const releaseSoon = () => {
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(release, 400);
  };
  const onPointer = (event) => {
    if (!canHover.matches || still.matches) return;
    tilt.toX = (event.clientX / window.innerWidth) * 2 - 1;
    tilt.toY = (event.clientY / window.innerHeight) * 2 - 1;
    wake();
  };

  const abort = new AbortController();
  const on = (type, handler) =>
    window.addEventListener(type, handler, { passive: true, signal: abort.signal });
  on('scroll', onScroll);
  on('resize', wake);
  on('wheel', release);
  on('touchmove', release);
  on('keydown', release);
  on('scrollend', releaseSoon);
  on('pointermove', onPointer);
  on('visibilitychange', waitForHint);
  still.addEventListener('change', wake, { signal: abort.signal });

  const scrollTo = (top) => {
    clearTimeout(releaseTimer);
    window.scrollTo({ top, behavior: still.matches ? 'instant' : 'smooth' });
    wake();
  };

  const opening = createOpening(track, { still, signal: abort.signal, onChange: wake });

  wake();
  waitForHint();

  return {
    /** Go straight to a step without flicking through the ones between. */
    goTo(next) {
      target = next;
      const into = next === 0 ? 0.66 : 0.12;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      scrollTo(trackTop + (map.starts[next] + into) * window.innerHeight);
    },
    goToTop() {
      target = TO_TOP;
      scrollTo(0);
    },
    destroy() {
      abort.abort();
      opening.setActive(false);
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
      clearTimeout(releaseTimer);
      clearTimeout(hintTimer);
    },
  };
}
