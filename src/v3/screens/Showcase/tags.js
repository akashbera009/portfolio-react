// The projects as tags on a rope. Each tag is on a spring to its place (tagPlaces.js),
// and the ropes between them (rope.js) are pulled along. Like engine.js it writes styles
// directly. It only runs while something moves.
import { between, clamp, mix } from '../../lib/math';
import { createRope } from './rope';
import { FAR, holesOf, isTucked, placeOf, slackOf } from './tagPlaces';

const STEP = 1 / 120; // seconds, always the same so the ropes behave the same everywhere
const FADE = 3.5; // per second
const LONGEST = 5; // seconds until it stands still, whatever the ropes do
const LOOSE_END = 0.45; // before the first tag, in tag widths
const HANGING_END = 0.25; // after the last tag, in window heights
const HANGING_BESIDE = 0.85; // the same on phones, in tag heights

export function createTags(stage, { still, isSmall }) {
  const tags = [...stage.querySelectorAll('.tag')].map((element) => ({
    element,
    eyes: { in: element.querySelector('.tag-eye-in'), out: element.querySelector('.tag-eye-out') },
    x: 0,
    y: 0,
    size: 0.3,
    turn: 0,
    speedX: 0,
    speedY: 0,
    growth: 0,
    spin: 0,
    shown: 0,
    height: 0,
    holes: null,
  }));
  const topicTexts = [...stage.querySelectorAll('.topic-text')];
  const laptop = stage.querySelector('.laptop');
  const canvas = stage.querySelector('.rope');
  const ink = canvas.getContext('2d');
  // Rope i ends at tag i. The first one has a loose end, and so has one more after the last tag.
  const LAST = tags.length - 1;
  const ropes = [...tags, null].map(() => createRope());

  let room = null;
  let current = -1;
  let shown = 0; // the whole chain
  let pointed = -1;
  let frame = 0;
  let lastTime = 0;
  let left = 0; // seconds not calculated yet
  let awake = 0; // seconds since something happened
  const pointer = { x: -1e4, y: -1e4, speedX: 0, speedY: 0 };

  const at = () => Math.max(0, current);
  const roomOf = (i) => ({ ...room, tall: tags[i].height, tallNow: tags[at()].height });
  const placeNow = (i) => placeOf(i, at(), roomOf(i));
  const isNear = (i) => Math.abs(i - current) <= 1;

  function measure() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const small = isSmall();
    tags.forEach((tag) => {
      tag.height = tag.element.offsetHeight;
    });
    const endOfTexts = () => Math.max(...topicTexts.map((text) => text.offsetTop + text.offsetHeight));
    // On low windows the names of the projects give way to the tag below them
    stage.classList.remove('is-low');
    const tallest = Math.max(...tags.map((tag) => tag.height));
    if (!small && endOfTexts() + 16 > height * 0.83 - (tallest * FAR) / 2) stage.classList.add('is-low');
    room = {
      width,
      height,
      small,
      laptop: laptop.offsetWidth,
      tag: tags[0].element.offsetWidth,
      textEnd: endOfTexts(),
    };

    const sharp = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width === Math.round(width * sharp) && canvas.height === Math.round(height * sharp)) return;
    canvas.width = Math.round(width * sharp);
    canvas.height = Math.round(height * sharp);
    ink.setTransform(sharp, 0, 0, sharp, 0, 0);
  }

  // The knots move along the tag when its place changes
  function tie(i, share) {
    const tag = tags[i];
    const wanted = holesOf(i, at(), roomOf(i));
    const now = tag.holes ?? wanted;
    const move = (which) => now[which].map((value, axis) => mix(value, wanted[which][axis], share));
    tag.holes = { in: move('in'), out: move('out') };
  }

  // Just outside the edge of the tag, over the hole
  function knot(i, which) {
    const tag = tags[i];
    const [holeX, holeY] = tag.holes[which];
    const x = (holeX - 0.5) * room.tag * tag.size;
    const y = ((holeY - 0.5) * tag.height + mix(-7, 7, holeY)) * tag.size;
    const [cos, sin] = [Math.cos(tag.turn), Math.sin(tag.turn)];
    return {
      x: tag.x + x * cos - y * sin,
      y: tag.y + x * sin + y * cos,
      size: tag.size,
      shown: tag.shown,
      tag: { x: tag.x, y: tag.y, width: room.tag, height: tag.height, size: tag.size, below: holeY > 0.5, beside: holeX === 1 },
    };
  }
  const endsOf = (i) => {
    if (i > LAST) return [null, knot(LAST, 'out')];
    return [i > 0 ? knot(i - 1, 'out') : null, knot(i, 'in')];
  };

  // For the places where the tags will be, so a tag on its way pulls on the rope
  function lengthOf(i) {
    if (i === 0) return room.tag * LOOSE_END * tags[0].size;
    if (i > LAST) {
      const long = room.small ? tags[LAST].height * HANGING_BESIDE : room.height * HANGING_END;
      return long * tags[LAST].size;
    }
    const target = (j, which) => {
      const [x, y, size] = placeNow(j);
      const [holeX, holeY] = holesOf(j, at(), roomOf(j))[which];
      return [x + (holeX - 0.5) * room.tag * size, y + (holeY - 0.5) * tags[j].height * size];
    };
    const [x1, y1] = target(i - 1, 'out');
    const [x2, y2] = target(i, 'in');
    return Math.hypot(x2 - x1, y2 - y1) * slackOf(i, room) + 2;
  }

  const isRopeSeen = (i) => tags[i]?.shown > 0 || tags[i - 1]?.shown > 0;

  function pullRopes(dt) {
    let fastest = 0;
    ropes.forEach((rope, i) => {
      if (!isRopeSeen(i)) rope.clear();
      else fastest = Math.max(fastest, rope.pull(...endsOf(i), lengthOf(i), pointer, dt));
    });
    return fastest;
  }

  // One step. Returns whether anything still moves.
  function move(dt) {
    let moving = false;
    tags.forEach((tag, i) => {
      const [x, y, size] = placeNow(i);
      const isCurrent = i === current;
      const [pull, brake] = isCurrent ? [74, 12.5] : [52, 10.5]; // it leads, the others follow
      const wanted = i === pointed && !isCurrent ? size * 1.12 : size;
      const push = (x - tag.x) * pull - tag.speedX * brake;
      tie(i, 1 - Math.exp(-dt * 13));
      tag.speedX += push * dt;
      tag.speedY += ((y - tag.y) * pull - tag.speedY * brake) * dt;
      tag.growth += ((wanted - tag.size) * 80 - tag.growth * 15) * dt;
      tag.x += tag.speedX * dt;
      tag.y += tag.speedY * dt;
      tag.size += tag.growth * dt;
      // It swings, because it hangs
      tag.spin += (-tag.turn * 38 - tag.spin * 3.6 - push * (isCurrent ? 0.0006 : 0.0011)) * dt;
      tag.turn = between(tag.turn + tag.spin * dt, -0.3, 0.3);
      tag.shown = clamp(tag.shown + (isNear(i) ? dt : -dt) * FADE);
      if (tag.shown === 0) return;
      moving ||= Math.abs(tag.speedX) + Math.abs(tag.speedY) > 1.5 || Math.abs(tag.spin) > 0.004;
      moving ||= tag.shown < 1 || Math.abs(tag.growth) > 0.004;
    });
    return pullRopes(dt) > 0.03 || moving;
  }

  function drawTag(tag, i) {
    const { element, size, turn } = tag;
    const visible = tag.shown * shown > 0.01;
    element.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    const isCurrent = i === current;
    const near = clamp((size - 0.57) / 0.36);
    const x = tag.x - room.tag / 2;
    const y = tag.y - tag.height / 2;
    // At rest on whole pixels, so the text is sharp
    const rests = isCurrent && !frame && Math.abs(turn) < 0.003 && Math.abs(size - 1) < 0.003;
    element.style.transform = rests
      ? `translate(${Math.round(x)}px, ${Math.round(y)}px)`
      : `translate(${x}px, ${y}px) scale(${size}) rotate(${turn}rad)`;
    element.style.opacity = tag.shown * shown;
    element.style.setProperty('--near', near.toFixed(3));
    element.style.setProperty('--dim', i === pointed ? 0 : mix(between(0.62 - size * 0.55, 0.2, 0.5), 0, near).toFixed(3));
    // Far away is behind the laptop. On its way there it stays in front while it is large.
    const inFront = size > 0.62;
    element.style.zIndex = isCurrent ? 5 : inFront || room.small ? 4 : -1;
    element.classList.toggle('is-far', !isCurrent);
    ['in', 'out'].forEach((which) => {
      const eye = tag.eyes[which];
      if (!eye) return;
      const [holeX, holeY] = tag.holes[which];
      eye.style.left = `${holeX * 100}%`;
      eye.style.top = `calc(7px + ${holeY} * (100% - 14px))`;
      eye.style.rotate = holeY > 0.5 ? '180deg' : '0deg';
      eye.style.opacity = clamp(Math.abs(holeY - 0.5) * 6 - 2); // not while it crosses the text
    });
  }

  function draw() {
    ink.clearRect(0, 0, room.width, room.height);
    if (shown > 0) ropes.forEach((rope, i) => rope.draw(ink, ...endsOf(i), shown));
    tags.forEach(drawTag);
  }

  function tick(time) {
    const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : STEP;
    lastTime = time;
    awake += dt;
    shown = clamp(shown + (current >= 0 ? dt : -dt) * FADE);
    let moving = shown > 0 && shown < 1;
    for (left += dt; left >= STEP; left -= STEP) moving = move(STEP) || moving;
    pointer.speedX *= 0.9;
    pointer.speedY *= 0.9;
    const goesOn = shown > 0 && (awake < 0.3 || (moving && awake < LONGEST));
    frame = goesOn ? requestAnimationFrame(tick) : 0;
    if (!goesOn) lastTime = 0;
    draw();
  }

  // Reduced motion: only the finished state
  function settle() {
    cancelAnimationFrame(frame);
    frame = lastTime = 0;
    shown = current >= 0 ? 1 : 0;
    tags.forEach((tag, i) => {
      tie(i, 1);
      [tag.x, tag.y, tag.size] = placeNow(i);
      tag.speedX = tag.speedY = tag.growth = tag.spin = tag.turn = 0;
      tag.shown = isNear(i) ? 1 : 0;
    });
    ropes.forEach((rope) => rope.clear());
    for (let n = 0; n < 400; n++) pullRopes(STEP);
    draw();
  }

  function wake() {
    awake = 0;
    if (still.matches) settle();
    else if (!frame) frame = requestAnimationFrame(tick);
  }

  // They come in from a little further away
  function startFromAfar() {
    tags.forEach((tag, i) => {
      tie(i, 1);
      const [x, y, size] = placeNow(i);
      const start = { x, y: y + 40, size: size * 0.7, speedX: 0, speedY: 0, growth: 0, turn: 0, spin: 0 };
      Object.assign(tag, start, { shown: 0 });
    });
    ropes.forEach((rope) => rope.clear());
  }

  const abort = new AbortController();
  const options = { signal: abort.signal, passive: true };

  function point(next) {
    if (pointed === next) return;
    pointed = next;
    if (current >= 0) wake();
  }
  tags.forEach(({ element }, i) => {
    const leave = () => pointed === i && point(-1);
    element.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && point(i), options);
    element.addEventListener('pointerleave', leave, options);
    element.addEventListener('focusin', (event) => event.target.matches(':focus-visible') && point(i), options);
    element.addEventListener('focusout', leave, options);
  });

  function onPointer(event) {
    if (event.pointerType !== 'mouse' || current < 0 || still.matches) return;
    const box = stage.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    pointer.speedX = between((x - pointer.x) * 60, -900, 900);
    pointer.speedY = between((y - pointer.y) * 60, -900, 900);
    Object.assign(pointer, { x, y });
    if (ropes.some((rope) => rope.distance(x, y) < 60)) wake();
  }
  window.addEventListener('pointermove', onPointer, options);

  measure();

  // A new window size, or the fonts have arrived and the tags are higher now
  const observer = new ResizeObserver(() => {
    const before = JSON.stringify([room, tags.map((tag) => tag.height)]);
    measure();
    if (before === JSON.stringify([room, tags.map((tag) => tag.height)])) return;
    stage.classList.toggle('is-tucked', room.small && isTucked(roomOf(0)));
    if (current >= 0) wake();
  });
  [stage, ...topicTexts, ...tags.map((tag) => tag.element)].forEach((element) => observer.observe(element));

  return {
    show(next) {
      if (next === current) return;
      const wasAway = current < 0 && shown === 0;
      current = next;
      stage.classList.toggle('is-tucked', room.small && isTucked(roomOf(0)));
      if (next >= 0 && wasAway) startFromAfar();
      wake();
    },
    destroy() {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
