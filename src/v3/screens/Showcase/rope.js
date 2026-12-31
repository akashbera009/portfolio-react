// One rope between two project tags: a string of points with weight, pulled together
// again and again. It lies on the tags and hangs down beside them, never in front of them.
import { between, mix } from '../../lib/math';

const POINTS = 22;
const LAST = POINTS - 1;
const GRAVITY = 1500;
const ROUNDS = 16; // of pulling the points together, per step
const WIDTH = 6.6; // on a tag of full size
const GROUND = [27, 27, 29];
const CORD = [168, 154, 134];
const STRAND = [239, 229, 211];
const FRAY = [-0.5, -0.22, 0.05, 0.3, 0.55];

// Moves two points to the wanted distance. With `onlyApart` never closer together.
function hold(p, q, wanted, force, onlyApart) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const now = Math.hypot(dx, dy) || 0.001;
  if (onlyApart && now > wanted) return;
  const share = ((now - wanted) / now) * 0.5 * force;
  p.x += dx * share;
  p.y += dy * share;
  q.x -= dx * share;
  q.y -= dy * share;
}

// Out over the edge it is tied to, unless it is right at the side. So it never gets caught.
// `beside`: tied to the right corner, it always falls down the right side.
function keepOff({ x, y, width, height, size, below, beside }, points) {
  const w = (width / 2 + 5) * size;
  const h = (height / 2 + 5) * size;
  points.slice(1, -1).forEach((p) => {
    const dx = p.x - x;
    const outX = w - Math.abs(dx);
    if (outX <= 0 || Math.abs(p.y - y) >= h) return;
    if (beside) p.x = x + w;
    else if (outX < 9 * size + 2) p.x += dx < 0 ? -outX : outX;
    else p.y = y + (below ? h : -h);
    p.oldX = mix(p.oldX, p.x, 0.3); // it rubs
    p.oldY = mix(p.oldY, p.y, 0.3);
  });
}

// Far away it sinks into the colour of the ground
function shade(color, size) {
  const lit = between(mix(0.42, 1, (size - 0.2) / 0.6), 0.36, 1);
  return `rgb(${color.map((c, i) => Math.round(mix(GROUND[i], c, lit))).join(' ')})`;
}

// A smooth line through the points, in short pieces
function smoothLine(points) {
  const at = (k) => points[between(k, 0, LAST)];
  const line = [];
  for (let k = 0; k < LAST; k++) {
    const [a, b, c, d] = [at(k - 1), at(k), at(k + 1), at(k + 2)];
    const pieces = Math.max(2, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y) / 2.4));
    for (let n = 0; n < pieces; n++) {
      const t = n / pieces;
      const on = (axis) =>
        0.5 *
        (2 * b[axis] +
          (c[axis] - a[axis]) * t +
          (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t +
          (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t * t * t);
      line.push({ x: on('x'), y: on('y'), t: (k + t) / LAST });
    }
  }
  line.push({ x: points[LAST].x, y: points[LAST].y, t: 1 });
  return line;
}

// `from` and `to` are the knots: { x, y, size, shown, tag }, with `tag` for keepOff().
// Without `from` the rope has a loose, frayed end.
export function createRope() {
  let points = null;
  let length = 0;

  function lay(from, to) {
    const start = from ?? { x: to.x + (to.x > to.tag.x + 1 ? 20 : -20), y: to.y + 40 };
    points = Array.from({ length: POINTS }, (_, k) => {
      const t = k / LAST;
      const x = mix(start.x, to.x, t);
      const y = mix(start.y, to.y, t) + Math.sin(t * Math.PI) * 30;
      return { x, y, oldX: x, oldY: y };
    });
  }

  return {
    clear() {
      points = null;
    },
    /** How far a place is from the rope. */
    distance: (x, y) =>
      points ? Math.min(...points.map((p) => Math.hypot(p.x - x, p.y - y))) : Infinity,

    /** One step. Returns how far the fastest point moved. */
    pull(from, to, wantedLength, pointer, dt) {
      if (!points) {
        lay(from, to);
        length = wantedLength;
      }
      length = mix(length, wantedLength, 1 - Math.exp(-dt * 5));
      const gap = length / LAST;
      const weight = GRAVITY * mix(0.5, 1, from ? (from.size + to.size) / 2 : to.size) * dt * dt;
      const speed = Math.hypot(pointer.speedX, pointer.speedY);
      const before = points.map(({ x, y }) => [x, y]);

      points.forEach((p) => {
        let moveX = (p.x - p.oldX) * 0.988;
        let moveY = (p.y - p.oldY) * 0.988;
        // The pointer brushes it aside
        const dx = p.x - pointer.x;
        const away = Math.hypot(dx, p.y - pointer.y);
        if (away < 46 && speed > 20) {
          moveX += between(pointer.speedX / 900, -1, 1) + (dx / (away + 1)) * 0.25;
          moveY += between(pointer.speedY / 900, -1, 1);
        }
        p.oldX = p.x;
        p.oldY = p.y;
        p.x += moveX;
        p.y += moveY + weight;
      });

      for (let round = 0; round < ROUNDS; round++) {
        for (let k = 0; k < LAST; k++) hold(points[k], points[k + 1], gap, 1);
        // Stiff, so it makes wide bends and no kinks
        for (let k = 0; k < LAST - 1; k++) hold(points[k], points[k + 2], gap * 1.93, 0.22, true);
        for (let k = 0; k < LAST - 3; k++) hold(points[k], points[k + 4], gap * 3.3, 0.12, true);
        if (round % 4 === 3) {
          if (from) keepOff(from.tag, points);
          keepOff(to.tag, points);
        }
        if (from) Object.assign(points[0], { x: from.x, y: from.y });
        Object.assign(points[LAST], { x: to.x, y: to.y });
      }
      return Math.max(...points.map((p, k) => Math.hypot(p.x - before[k][0], p.y - before[k][1])));
    },

    // A twisted cord: a dark edge, the cord, and short slanted strands on it
    draw(ink, from, to, shown) {
      if (!points) return;
      const start = from ?? { size: to.size * 0.9, shown: to.shown };
      const line = smoothLine(points);
      const sizeAt = (t) => mix(start.size, to.size, t);
      const widthAt = (t) => sizeAt(t) * WIDTH + 0.7;
      const alphaAt = (t) => mix(start.shown, to.shown, t) * shown;

      const stroke = (wider, colorAt) => {
        ink.lineCap = wider ? 'butt' : 'round';
        for (let n = 0; n < line.length - 1; n += 3) {
          const p = line[n];
          const middle = line[Math.min(n + 1, line.length - 1)];
          const q = line[Math.min(n + 3, line.length - 1)];
          ink.globalAlpha = alphaAt(p.t);
          ink.strokeStyle = colorAt(p.t);
          ink.lineWidth = widthAt(p.t) + wider;
          ink.beginPath();
          ink.moveTo(p.x, p.y);
          ink.quadraticCurveTo(middle.x, middle.y, q.x, q.y);
          ink.stroke();
        }
      };
      stroke(2.4, () => '#0b0b0ccc');
      stroke(0, (t) => shade(CORD, sizeAt(t)));

      ink.lineCap = 'round';
      let since = 0;
      for (let n = 1; n < line.length; n++) {
        const { x, y, t } = line[n];
        const dx = x - line[n - 1].x;
        const dy = y - line[n - 1].y;
        const long = Math.hypot(dx, dy) || 0.001;
        const w = widthAt(t);
        since += long;
        if (since < w * 0.62) continue;
        since = 0;
        const alongX = (dx / long) * w;
        const alongY = (dy / long) * w;
        const slantX = alongX * 0.34 + alongY * 0.3;
        const slantY = alongY * 0.34 - alongX * 0.3;
        ink.globalAlpha = alphaAt(t);
        ink.strokeStyle = shade(STRAND, sizeAt(t));
        ink.lineWidth = w * 0.34;
        ink.beginPath();
        ink.moveTo(x - slantX, y - slantY);
        ink.lineTo(x + slantX, y + slantY);
        ink.stroke();
      }

      if (from) return;
      const [end, near] = [line[0], line[4]];
      const angle = Math.atan2(end.y - near.y, end.x - near.x);
      const w = widthAt(0);
      ink.globalAlpha = alphaAt(0);
      ink.strokeStyle = shade(STRAND, sizeAt(0));
      ink.lineWidth = w * 0.2;
      FRAY.forEach((spread, n) => {
        const far = w * (1.5 + (n % 2) * 0.5);
        const to = (turn, reach) => [end.x + Math.cos(angle + turn) * reach, end.y + Math.sin(angle + turn) * reach];
        ink.beginPath();
        ink.moveTo(end.x, end.y);
        ink.quadraticCurveTo(...to(0, far * 0.6), ...to(spread, far));
        ink.stroke();
      });
    },
  };
}
