// Blows the name of a place away in small fragments that build its card. Every
// fragment starts on a letter and is one tile of the finished card. When the card
// closes, the fragments drift off and vanish while the name comes back in its place.
// All of it is drawn from two numbers, so it can turn round at any moment:
// `time` is 0 for the name and 1 for the card, `vanished` is 1 when all are gone.
import { clamp } from '../../lib/math';

const BUILD = 1500; // milliseconds
const VANISH = 900;
const RETURN = 350; // when the pointer comes back while they vanish
const TILE = 6; // pixels
const FLIGHT = 0.55; // how much of the time one fragment is in the air
const SPACE = { x: 190, y: 90 }; // room around the card and the name to fly in

const between = (low, high) => low + Math.random() * (high - low);
const smooth = (t) => t * t * (3 - 2 * t);
const curve = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

// Layout position inside `root`. getBoundingClientRect would include the tilt.
function boxIn(root, element) {
  let x = 0;
  let y = 0;
  for (let at = element; at !== root; at = at.offsetParent) {
    x += at.offsetLeft + (at === element ? 0 : at.clientLeft);
    y += at.offsetTop + (at === element ? 0 : at.clientTop);
  }
  return { x, y, width: element.offsetWidth, height: element.offsetHeight };
}

function newCanvas(width, height, scale) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.scale(scale, scale);
  return { canvas, context };
}

function drawWords(context, root, text, origin) {
  const { font, color } = getComputedStyle(text);
  context.font = font;
  context.fillStyle = color;
  for (const word of text.querySelectorAll('span')) {
    const { x, y } = boxIn(root, word);
    const { fontBoundingBoxAscent } = context.measureText(word.textContent);
    context.fillText(word.textContent, x - origin.x, y - origin.y + fontBoundingBoxAscent);
  }
}

function drawPhoto(context, photo, x, y, width, height) {
  if (!photo.complete || !photo.naturalWidth) return;
  const zoom = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
  const w = width / zoom;
  const h = height / zoom;
  context.drawImage(
    photo,
    (photo.naturalWidth - w) / 2,
    (photo.naturalHeight - h) / 2,
    w,
    h,
    x,
    y,
    width,
    height
  );
}

export function createFragments(root, wind) {
  const name = root.querySelector('.place-name');
  const card = root.querySelector('.place-card');
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  let time = 0;
  let vanished = 0;
  let forward = false;
  let frame = 0;
  let last = 0;
  let scene = null;

  // A picture of the finished card, to cut the tiles from
  function pictureOfCard(box, scale) {
    const picture = newCanvas(box.width, box.height, scale);
    const { backgroundColor, borderTopLeftRadius } = getComputedStyle(card);
    const paint = picture.context;
    paint.beginPath();
    paint.roundRect(0, 0, box.width, box.height, parseFloat(borderTopLeftRadius));
    paint.clip();
    paint.fillStyle = backgroundColor;
    paint.fillRect(0, 0, box.width, box.height);
    const photo = card.querySelector('img');
    const at = boxIn(root, photo);
    drawPhoto(paint, photo, at.x - box.x, at.y - box.y, at.width, at.height);
    card.querySelectorAll('p').forEach((text) => drawWords(paint, root, text, box));
    return picture.canvas;
  }

  // Points on the letters of the name
  function pointsOnName(box) {
    const { canvas: letters, context: paint } = newCanvas(box.width, box.height, 1);
    drawWords(paint, root, name, box);
    const { data, width } = paint.getImageData(0, 0, letters.width, letters.height);
    const points = [];
    for (let i = 3; i < data.length; i += 4) {
      const pixel = (i - 3) / 4;
      if (data[i] > 90) points.push({ x: box.x + (pixel % width), y: box.y + Math.floor(pixel / width) });
    }
    return points;
  }

  function measure() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const nameBox = boxIn(root, name);
    const cardBox = boxIn(root, card);
    const left = Math.min(nameBox.x, cardBox.x) - SPACE.x;
    const top = Math.min(nameBox.y, cardBox.y) - SPACE.y;
    const right = Math.max(nameBox.x + nameBox.width, cardBox.x + cardBox.width) + SPACE.x;
    const bottom = Math.max(nameBox.y + nameBox.height, cardBox.y + cardBox.height) + SPACE.y;
    canvas.width = Math.round((right - left) * scale);
    canvas.height = Math.round((bottom - top) * scale);
    Object.assign(canvas.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${right - left}px`,
      height: `${bottom - top}px`,
    });

    const points = pointsOnName(nameBox);
    if (!points.length) return null;

    // The side of the name that the wind blows towards goes first, and the tiles
    // closest to the name are laid first.
    const below = cardBox.y > nameBox.y;
    const tiles = [];
    for (let y = 0; y < cardBox.height; y += TILE) {
      for (let x = 0; x < cardBox.width; x += TILE) {
        const distance = below ? y : cardBox.height - y;
        tiles.push({ x, y, turn: distance / cardBox.height + between(0, 0.45) });
      }
    }
    tiles.sort((a, b) => a.turn - b.turn);
    const starts = tiles
      .map(() => {
        const point = points[Math.floor(Math.random() * points.length)];
        return { ...point, turn: -wind * point.x + between(0, nameBox.width * 0.16) };
      })
      .sort((a, b) => a.turn - b.turn);

    const towardsName = below ? -1 : 1;
    const fragments = tiles.map((tile, i) => {
      const from = starts[i];
      const to = { x: cardBox.x + tile.x, y: cardBox.y + tile.y };
      return {
        tile,
        from,
        to,
        // Blown sideways off the letters, then curling back onto the card
        bend1: { x: from.x + wind * between(70, 210), y: from.y + between(-26, 18) },
        bend2: { x: to.x + wind * between(20, 150), y: to.y + towardsName * between(0, 70) },
        start: (i / tiles.length) * (1 - FLIGHT),
        flutter: between(3, 11),
        phase: between(0, 6.3),
        spin: between(-5, 5),
        size: between(1.3, 3.2),
        isLit: Math.random() < 0.45,
        // Vanishing: the side that the wind blows towards goes first
        vanishAt:
          0.4 * between(0.55, 1) * (wind > 0 ? 1 - tile.x / cardBox.width : tile.x / cardBox.width) +
          between(0, 0.2),
        driftX: wind * between(30, 150),
        driftY: between(-75, 12),
      };
    });

    return {
      fragments,
      scale,
      left,
      top,
      picture: pictureOfCard(cardBox, scale),
      width: cardBox.width,
      height: cardBox.height,
      plain: getComputedStyle(name).color,
      lit: getComputedStyle(card).borderTopColor,
    };
  }

  function drawFragment(fragment, picture) {
    const { tile, from, to, bend1, bend2, size } = fragment;
    const flown = clamp((time - fragment.start) / FLIGHT);
    const lost = clamp((vanished - fragment.vanishAt) / 0.4);
    if (flown === 0 || lost === 1) return; // still part of the name, or gone
    const { scale, left, top, width, height } = scene;
    const w = Math.min(TILE, width - tile.x);
    const h = Math.min(TILE, height - tile.y);

    const t = smooth(flown);
    const air = Math.sin(Math.PI * t);
    const away = lost * lost;
    const x = curve(from.x, bend1.x, bend2.x, to.x, t) + fragment.driftX * away;
    const y =
      fragment.driftY * away +
      curve(from.y, bend1.y, bend2.y, to.y, t) + Math.sin(t * 9 + fragment.phase) * fragment.flutter * air;
    const landing = clamp((t - 0.72) / 0.28);
    const turn = fragment.spin * ((1 - t) * air + away * 0.5);
    const shrink = 1 - 0.75 * Math.sqrt(lost); // the card falls into specks first
    const drawnW = (size + (w - size) * landing) * shrink;
    const drawnH = (size + (h - size) * landing) * shrink;
    const seen = 1 - away;

    const cos = Math.cos(turn) * scale;
    const sin = Math.sin(turn) * scale;
    context.setTransform(cos, sin, -sin, cos, (x + w / 2 - left) * scale, (y + h / 2 - top) * scale);
    if (landing < 1) {
      context.globalAlpha = (1 - landing) * seen;
      context.fillStyle = fragment.isLit ? scene.lit : scene.plain;
      context.fillRect(-drawnW / 2, -drawnH / 2, drawnW, drawnH);
    }
    if (landing > 0) {
      context.globalAlpha = landing * seen;
      context.drawImage(
        picture,
        tile.x * scale,
        tile.y * scale,
        w * scale,
        h * scale,
        -drawnW / 2,
        -drawnH / 2,
        drawnW,
        drawnH
      );
    }
  }

  function draw() {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const isBuilt = time === 1 && vanished === 0;
    card.classList.toggle('is-built', isBuilt);
    if (scene && !isBuilt && time > 0) {
      scene.fragments.forEach((fragment) => drawFragment(fragment, scene.picture));
    }
    name.classList.toggle('is-eroding', time > 0 && !still.matches);
    name.style.setProperty('--gone', (clamp(time / (1 - FLIGHT)) * (1 - smooth(vanished))).toFixed(3));
  }

  function tick(now) {
    const passed = Math.min(now - last, 50); // a slow frame does not skip ahead
    last = now;
    if (!forward) vanished = clamp(vanished + passed / VANISH);
    else if (vanished > 0) vanished = clamp(vanished - passed / RETURN);
    else time = clamp(time + passed / BUILD);
    if (vanished === 1) {
      time = 0;
      vanished = 0;
    }
    draw();
    const isDone = forward ? time === 1 && vanished === 0 : time === 0;
    frame = isDone ? 0 : requestAnimationFrame(tick);
  }

  return {
    play(open) {
      forward = open;
      const end = open ? 1 : 0;
      if (time === end) return;
      if (still.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        time = end;
        vanished = 0;
        draw();
        return;
      }
      if (frame) return; // it turns round on its way
      scene = measure();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    destroy() {
      cancelAnimationFrame(frame);
    },
  };
}
