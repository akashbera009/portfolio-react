// Drives the laptop section from the scroll position.
//
// - Where the laptop is while it travels to the centre follows the scroll.
// - Which topic and project is showing is a whole step (lib/timeline.js); every
//   change of step plays by itself, so stopping anywhere looks finished.
//
// It writes styles directly instead of going through React state, because it
// runs on every frame. React is only told when the step changes (onStep).
import { neverRestBetween } from '../../lib/glide';
import { clamp, mix, smooth } from '../../lib/math';
import { FULL, OWN, OWN_TOPIC, PER_TOPIC, QUICK, SIDE, buildMap, stepAt, topicOf } from '../../lib/timeline';
import { createDeck } from './deck';
import { LEAVE, createFolders } from './folders';
import { createOpening } from './opening';
import { createStories, flareAt } from './stories';
import { createTags } from './tags';

const PHONE_WIDTH = 820;
const LID_EDGE = ['#8fb2ff', '#a5eaff', '#fff0a0', '#b3ecca', '#c6dcff'];
const OPEN_SECONDS = 2.2;
const BOOT_SECONDS = 1.95;
const BOOT_LEAVES = 0.82; // point in the boot where it slides off and the project behind it appears
const CROSS_SECONDS = 0.85;
const TO_TOP = -1;
const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
const OUT_SECONDS = 1.6; // the folders leave the laptop
const BACK_SECONDS = 0.7; // and go back into it
const FINDER_ARRIVES = 0.65; // seconds, see .screen in screens.css
const LEND_SECONDS = 0.4;
const DIMMED = 0.5; // the laptop behind the folders
const BASE_SEEN = 0.3; // of the base below the hinge at that angle, in laptop widths
const HINT_AFTER = 10_000; // ms on the first project before we show how to move on

const CENTRED_AT = 0.9; // screen heights: the opening is over and the first project stands
const centring = (s) => smooth(0.06, CENTRED_AT, s); // 0 on the right, 1 in the centre
const isCentred = (s) => centring(s) > 0.8;
// `step` is null until the first frame
const isFirst = (step) => step !== null && step >= 0 && step < OWN && step % PER_TOPIC === 0;
// 0 for the opening, 1 to 4 for the topics. The own projects keep the last one.
const lightOf = (topic) => Math.min(topic, OWN_TOPIC - 1) + 1;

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
  const veil = el('veil');
  const folders = createFolders(track);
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

  const isSmall = () => stage.clientWidth <= PHONE_WIDTH;
  const tags = createTags(stage, { still, isSmall });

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

  let out = 0; // the folders: 0 in Finder on the laptop, 1 in their row
  let leaving = false; // going back up: they return before Finder goes away
  let shown = 0; // seconds since Finder came on
  let ownReady = false;
  let whenBack = null; // called once the laptop is back behind the folders
  let lent = false; // the laptop of Achievements has taken over, see stations.js
  let gone = 0; // how much of the light and the veil has gone with it

  const abort = new AbortController();
  let frame = 0;
  let lastTime = 0;
  let idleTimer = 0;
  let releaseTimer = 0;
  let hintTimer = 0;
  let movedOn = false; // has been past the first project, so needs no hint
  let lastY = window.scrollY;

  const side = () => mix(cross.from, cross.to, smooth(0, 1, cross.t));

  function changeTopic(next) {
    if (topic === OWN_TOPIC && booting.topic === topic && booting.t < BOOT_LEAVES) {
      booting.t = BOOT_LEAVES; // turned back while it types: it slides out, see drawBoot
      booting.direction = -1;
    }
    if (next < 0) {
      booting.t = 1;
      booting.waiting = false;
    } else {
      const jumpsIn = topic < 0 || still.matches;
      cross.from = jumpsIn ? SIDE[next] : side();
      cross.to = SIDE[next];
      cross.t = jumpsIn ? 1 : 0;
      // Not on the way back, or when the page was loaded with the folders out
      booting.waiting = !quick && !still.matches && topic !== OWN_TOPIC && out === 0;
    }
    topic = next;
  }

  function changeStep(next) {
    const previous = step;
    step = next;
    leaving = false;
    shown = 0;
    out = next === OWN && (previous === null || still.matches) ? 1 : 0;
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
    showTopic(next === OWN ? -1 : topic);
    if (topic === 0) showApp(next);

    lightSets.forEach((set) =>
      set.forEach((light, i) => {
        light.style.opacity = i === lightOf(topic) ? 1 : 0;
      })
    );
    stage.style.setProperty('--lid-edge', LID_EDGE[lightOf(topic)]);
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
    const slidesOut = booting.topic === OWN_TOPIC && topic === OWN_TOPIC - 1;
    const visible = t < 1 && (booting.topic === topic || slidesOut);
    boot.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    // In from the right, out to the left. Mirrored when scrolling back up.
    const x = direction * (1 - smooth(0, 0.14, t) - smooth(BOOT_LEAVES, 1, t)) * 102;
    boot.style.transform = `translateX(${x}%)`;
    if (slidesOut) return;
    const item = bootTopics[topic];
    const commands = [...item.querySelectorAll('[data-command]')];
    const typing = commands.length > 1 ? [[0.14, 0.26], [0.36, 0.6]] : [[0.14, 0.44]];
    commands.forEach((command, i) => {
      const text = command.dataset.command;
      const [from, to] = typing[i];
      command.textContent = text.slice(0, Math.round(clamp((t - from) / (to - from)) * text.length));
    });
    item.querySelectorAll('.boot-prompt').forEach((prompt) => {
      prompt.style.opacity = t > 0.32 ? 1 : 0;
    });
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
    const small = isSmall();

    let next = stepAt(map, s);
    if (target !== null) {
      if (next === target) target = null;
      else if (target === TO_TOP) next = s > 0.55 ? 0 : -1;
      else next = target;
    }
    leaving = step === OWN && next !== OWN && out > 0 && !still.matches;
    if (next !== step && !leaving) changeStep(next);
    if (step === OWN && s === map.end && booting.t < BOOT_LEAVES) {
      // Already scrolling past: no time for the terminal
      booting.waiting = false;
      booting.t = BOOT_LEAVES;
    }

    // Laptop: on the right showing the profiles, then in the centre.
    const lift = smooth(0, 0.62, opened);
    const centred = centring(s);
    const arrived = isCentred(s);
    // On wide screens the first project waits until the laptop has moved off its place.
    tags.show(step === OWN || (step === 0 && !arrived && !small) ? -1 : step);
    if (booting.waiting && (topic > 0 || centred > 0.55)) startBoot();
    drawBoot();

    const ready = !booting.waiting && booting.t >= BOOT_LEAVES;
    ownReady = step === OWN && ready && shown >= FINDER_ARRIVES;
    // Its folders wait for the terminal, so they are never seen if the visitor turns back
    if (step === OWN) stage.classList.toggle('has-finder', ready);
    phone.classList.toggle('is-up', topic === 0 && arrived && ready);
    if (lift > 0.4) opening.start();
    opening.showSides(lift > 0.9 && s < 0.08);
    const bright = step < 0 ? opening.isBright() : ready && brightScreens[step];
    laptop.classList.toggle('is-bright', bright); // lights up the keys
    telling = isFirst(step) && (step > 0 || arrived) && ready && told[topic] < 1 ? topic : -1;
    stories.forEach((story, i) => {
      if (drawn[i] !== told[i]) story.draw((drawn[i] = told[i]));
    });

    placeLaptop(s);
    folders.draw(out);
    stage.classList.toggle('has-folders', out > LEAVE);
    stage.classList.toggle('is-own', out > 0.55);
    note.style.opacity = smooth(0.9, 1.2, s) * 0.8 * (1 - smooth(0, LEAVE, out));
  }

  const backSize = () => (isSmall() ? 0.8 : 0.54); // behind the folders

  // The laptop and its light. Behind the folders it is further away and dimmed.
  function placeLaptop(s) {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const small = isSmall();
    const lift = smooth(0, 0.62, opened);
    const centred = centring(s);
    const back = smooth(0.35, 1, out);
    const tiltX = tilt.x * (1 - back);
    const tiltY = tilt.y * (1 - back);

    const sway = -side(); // it makes room for the project and turns its screen to it
    const dip = Math.sin(cross.t * Math.PI); // the lid dips while the laptop crosses
    const beside = mix(small ? width * 0.015 : width * 0.198, sway * width * (small ? 0.012 : 0.03), centred);
    const x = beside * (1 - back);
    // On short phones it sits lower, clear of the links above it.
    const opening = small ? height * 0.27 + Math.max(0, 844 - height) * 0.3 : -height * 0.085;
    // From its middle to the front of its base. It turns around a point at 80%.
    const below = laptop.offsetHeight * (0.3 + 0.2 * backSize()) + laptop.offsetWidth * BASE_SEEN * backSize();
    const y = mix(mix(opening, 0, centred), folders.bottom() - laptop.offsetTop - below, back);
    const size = mix(mix(small ? 0.64 : 0.62, small ? 1 : 0.88, centred) * (1 - dip * 0.05), backSize(), back);
    const turnX = mix(mix(-15, -8, centred), -9, back) - tiltY * (2.4 - centred * 1.4);
    const turnY = mix(mix(-20, -sway * (small ? 5 : 8), centred), 0, back) + tiltX * (4 - centred * 2.4);
    const place = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${size}) rotateX(${turnX}deg) rotateY(${turnY}deg)`;
    laptop.style.transform = floor.style.transform = place;

    const lidAngle = mix(mix(-86, -11, lift), 6, smooth(0, 0.85, s)) - dip * 26;
    lid.style.transform = `rotateX(${lidAngle}deg)`;
    // The small profiles lean with the lid, around the same hinge (its lower edge).
    previews.style.transform = `${place} translateY(20%) rotateX(${lidAngle}deg) translateY(-20%)`;

    // Reflections slide the way they do on a real one: with the turn of the
    // laptop, the lid and the pointer. The base is darker under a lowered lid.
    const gleam = mix(16 - (1 - lift) * 90, sway * -20, centred) - dip * 14 + tiltX * 16;
    glare.style.transform = `translateX(${gleam}%)`;
    glare.style.opacity = 0.6; // soft, so the text stays readable
    sheen.style.transform = `translateX(${-gleam * 1.5}%)`;
    lidShadow.style.opacity = smooth(-10, -86, lidAngle) * 0.85;

    // Light: grows as the lid opens, flares when something happens.
    const storyFlare = isFirst(step) ? flareAt(stories[topic], told[topic]) : 0;
    const flare = Math.max(storyFlare, Math.sin(pulse * Math.PI) * 0.6);
    const glowX = x - tiltX * 14 * (1 - centred);
    const glowY =
      y - laptop.offsetWidth * mix(mix(-0.2, 0.02, lift), 0.06, centred) - tiltY * 8 * (1 - centred);
    const glowSize = mix(mix(0.4, 0.74, lift), 0.9, centred) + flare * 0.12;
    glow.style.transform = `translate(-50%, -50%) translate(${glowX}px, ${glowY}px) scale(${glowSize})`;
    // Softer on phones, where the heading sits right in the light.
    const glowing = mix(mix(0.12, 0.62, lift), small ? 0.5 : 0.72, centred) + flare * (small ? 0.14 : 0.28);
    glow.style.opacity = glowing * mix(1, 0.4, back) * (1 - gone);
    desk.style.opacity = mix(mix(0.25, 1, lift), small ? 0 : 0.75, centred) * (1 - back);
    veil.style.opacity = back * DIMMED * (1 - gone);
  }

  // Where the folders are in Finder, seen with the laptop still in front
  function measureFolders() {
    folders.measure(() => {
      const now = out;
      out = 0;
      placeLaptop(scroll ?? 0);
      out = now;
    });
    placeLaptop(scroll ?? 0);
  }

  function moveFolders(dt) {
    if (step !== OWN) return;
    if (still.matches) {
      out = 1; // also when it is switched on halfway
      booting.t = 1;
      booting.waiting = false;
      return;
    }
    shown += dt;
    if (leaving) {
      if (out === 1) measureFolders();
      out = Math.max(0, out - dt / BACK_SECONDS);
    } else if (ownReady && out < 1) {
      const hurry = scroll === map.end ? 3 : 1;
      const next = Math.min(1, out + (dt * hurry) / OUT_SECONDS);
      if (out <= LEAVE && next > LEAVE) measureFolders(); // the laptop stands still by now
      out = next;
    }
  }

  const isBack = () => step === OWN && out === 1 && !leaving;

  // The lid as it is behind the folders, once the page has scrolled to the end of the track
  function restingLid() {
    measureFolders();
    const now = [out, opened, cross.t];
    [out, opened, cross.t] = [1, 1, 1];
    placeLaptop(map.end);
    const box = lid.getBoundingClientRect();
    [out, opened, cross.t] = now;
    placeLaptop(scroll ?? 0);
    return {
      lid: {
        left: box.left,
        top: box.top - stage.getBoundingClientRect().top + track.getBoundingClientRect().bottom - stage.offsetHeight,
        width: box.width,
        height: box.height,
      },
      size: backSize(),
      // How far away the eye is, in widths of the laptop as it is there
      view: parseFloat(getComputedStyle(stage).perspective) / laptop.offsetWidth / backSize(),
    };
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
    gone = still.matches ? Number(lent) : clamp(gone + ((lent ? 1 : -1) * dt) / LEND_SECONDS);

    const goal = scrollPosition();
    const follow = 1 - Math.exp(-dt * 10.5);
    scroll = scroll === null || still.matches ? goal : mix(scroll, goal, follow);
    if (Math.abs(goal - scroll) < 0.0008) scroll = goal;
    const turn = 1 - Math.exp(-dt * 4.4);
    tilt.x = mix(tilt.x, tilt.toX, turn);
    tilt.y = mix(tilt.y, tilt.toY, turn);

    moveFolders(dt);
    if (step === null) {
      draw(scroll); // sets the first step, which the measuring needs
      measureFolders();
    }
    draw(scroll);
    if (whenBack && isBack()) {
      const call = whenBack;
      whenBack = null;
      call();
    }

    const moving =
      (step === OWN && (leaving || out < 1)) ||
      gone !== Number(lent) ||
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
    if (!frame && !abort.signal.aborted) frame = requestAnimationFrame(tick);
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

  const on = (type, handler) =>
    window.addEventListener(type, handler, { passive: true, signal: abort.signal });
  on('scroll', onScroll);
  const remeasure = () => {
    if (scroll !== null) measureFolders();
    wake();
  };
  on('resize', remeasure);
  document.fonts.ready.then(() => !abort.signal.aborted && remeasure());
  on('wheel', release);
  on('touchmove', release);
  // Not on Tab: a folder that gets the focus starts a jump, and Tab goes on to the next
  on('keydown', (event) => SCROLL_KEYS.includes(event.key) && release());
  on('scrollend', releaseSoon);
  on('pointermove', onPointer);
  on('visibilitychange', waitForHint);
  still.addEventListener('change', wake, { signal: abort.signal });

  const scrollTo = (top) => {
    clearTimeout(releaseTimer);
    window.scrollTo({ top, behavior: still.matches ? 'instant' : 'smooth' });
    wake();
  };

  // From the opening to the first project
  const stopOpening = neverRestBetween(
    () => {
      const start = track.getBoundingClientRect().top + window.scrollY;
      return { start, end: start + CENTRED_AT * window.innerHeight };
    },
    () => target === null
  );
  // From the folders to Education
  const stopFinishing = neverRestBetween(
    () => {
      const end = track.getBoundingClientRect().bottom + window.scrollY;
      return { start: end - stage.offsetHeight, end };
    },
    () => target === null
  );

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
    // For stations.js
    restingLid,
    isBack,
    stageHeight: () => stage.offsetHeight,
    foldersEnd: folders.bottom,
    /** The end of the track, from the top of the window. */
    end: () => track.getBoundingClientRect().bottom,
    onBack(callback) {
      whenBack = callback;
      wake();
    },
    lend(next) {
      lent = next;
      stage.classList.toggle('is-lent', lent);
      wake();
    },
    destroy() {
      abort.abort();
      tags.destroy();
      stopOpening();
      stopFinishing();
      opening.setActive(false);
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
      clearTimeout(releaseTimer);
      clearTimeout(hintTimer);
    },
  };
}

// While developing: a new engine cannot go on from the state the old one left on the page
if (import.meta.hot) import.meta.hot.accept(() => window.location.reload());
