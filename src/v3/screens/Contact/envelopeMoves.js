// Moves the envelope. One timeline goes from leaning on the phone stand to the open
// letter; played backwards it puts the envelope back, and it can turn around at any
// moment. On phones, where the letter comes before the table, the envelope lies in its own
// place instead. A second timeline sends it off.
import { HEIGHT, WIDTH } from './Envelope';

const OPENING = 2750; // milliseconds
const BACK = 2.9; // times as fast when it goes back
const LEAVING = 2050;

const EASE = 'cubic-bezier(0.45, 0.05, 0.25, 1)';
const flat = 'perspective(1700px) scale(1) rotateX(0deg) rotateY(0deg) rotateX(0deg) rotateZ(0deg)';
const TUCKED = { transform: 'translateY(24px) scale(0.9, 0.25)', rotate: '0deg' };
const OUT = { transform: 'translateY(0) scale(1, 1)', rotate: '-1.6deg' };
// Its layer changes while it stands on its edge
const flap = (angle, zIndex) => ({ transform: `rotateX(${angle}deg)`, zIndex });
const FLAP_OPEN = flap(0, 1);
const FLAP_SHUT = flap(180, 4);

// steps: [milliseconds, styles, easing to the next step]
function timeline(element, total, steps) {
  const frames = steps.map(([at, styles, easing = 'linear']) => ({
    ...styles,
    offset: at / total,
    easing,
  }));
  const animation = element.animate(frames, { duration: total, fill: 'both' });
  animation.pause();
  animation.persist(); // or the browser drops the opening once the leaving has covered it
  return animation;
}

// The way of the envelope as a whole. spot: where it leans on the stand, not displayed on phones.
function way(place, spot) {
  const end = { translate: '0px 0px', transform: flat };
  if (!spot.offsetWidth) {
    const lying = {
      translate: '0px 20px',
      transform:
        'perspective(1700px) scale(0.66) rotateX(60deg) rotateY(0deg) rotateX(0deg) rotateZ(-9deg)',
    };
    return [[0, lying], [600, lying, EASE], [1350, end], [OPENING, end]];
  }
  const from = place.getBoundingClientRect();
  const to = spot.getBoundingClientRect();
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top - (from.bottom - (from.width * HEIGHT) / WIDTH / 2);
  const scale = to.width / from.width;
  place.style.setProperty('--rest-x', `${x}px`);
  place.style.setProperty('--rest-y', `${y}px`);
  place.style.setProperty('--rest-width', `${to.width}px`);
  const leaning = {
    translate: `${x}px ${y}px`,
    transform: `perspective(1700px) scale(${scale}) rotateX(-26deg) rotateY(28deg) rotateX(17deg) rotateZ(0deg)`,
  };
  const lifted = {
    translate: `${x + 14}px ${y - 46}px`,
    transform: `perspective(1700px) scale(${scale * 1.05}) rotateX(-14deg) rotateY(16deg) rotateX(9deg) rotateZ(-2deg)`,
  };
  return [
    [0, leaning],
    [300, leaning, 'cubic-bezier(0.4, 0, 0.4, 1)'],
    [720, lifted, EASE],
    [1550, end],
    [OPENING, end],
  ];
}

// place: the element around everything. parts: what is moved in it.
export function moveEnvelope(place, { mail, shadow, restShadow, flap: lid, letter }, spot) {
  let opening = [];
  let leaving = [];

  // Again after a change of size, at the moment where it was
  function measure() {
    if (leaving.length) return;
    const before = opening[0];
    const at = before?.currentTime ?? 0;
    const runs = before?.playState === 'running';
    const speed = before?.playbackRate ?? 1;
    opening.forEach((animation) => animation.cancel());
    opening = [
      timeline(mail, OPENING, way(place, spot)),
      timeline(shadow, OPENING, [[0, { opacity: 0 }], [1150, { opacity: 0 }], [1600, { opacity: 1 }], [OPENING, { opacity: 1 }]]),
      timeline(restShadow, OPENING, [[0, { opacity: 1 }], [300, { opacity: 1 }], [720, { opacity: 0 }], [OPENING, { opacity: 0 }]]),
      timeline(lid, OPENING, [
        [0, FLAP_SHUT],
        [1420, FLAP_SHUT],
        [1640, flap(90, 4)],
        [1640, flap(90, 1)],
        [1860, FLAP_OPEN],
        [OPENING, FLAP_OPEN],
      ]),
      timeline(letter, OPENING, [
        [0, TUCKED],
        [1800, TUCKED, 'cubic-bezier(0.2, 0.9, 0.3, 1.06)'],
        [OPENING, OUT],
      ]),
    ];
    opening.forEach((animation) => {
      animation.currentTime = at;
      animation.playbackRate = speed;
      if (runs) animation.play();
    });
  }

  function play(open) {
    opening.forEach((animation) => {
      // At its end already: play() would start again from the other end
      if (open ? animation.currentTime >= OPENING : animation.currentTime <= 0) return;
      animation.playbackRate = open ? 1 : -BACK;
      animation.play();
    });
  }

  // At once, and back from where it was sent
  function jump(open) {
    leaving.forEach((animation) => animation.cancel());
    leaving = [];
    opening.forEach((animation) => {
      animation.pause();
      animation.currentTime = open ? OPENING : 0;
    });
  }

  // The letter slides in, the flap closes, the envelope flies off. Resolves when it is gone.
  async function leave() {
    const here = { transform: `${flat} translate(0vw, 0px) rotate(0deg)` };
    leaving = [
      timeline(letter, LEAVING, [
        [0, OUT],
        [220, { transform: 'translateY(-14px) scale(1, 1)', rotate: '-1.6deg' }, 'cubic-bezier(0.5, 0, 0.3, 1)'],
        [750, TUCKED],
        [LEAVING, TUCKED],
      ]),
      timeline(lid, LEAVING, [
        [0, FLAP_OPEN],
        [750, FLAP_OPEN],
        [950, flap(90, 1)],
        [950, flap(90, 4)],
        [1150, FLAP_SHUT],
        [LEAVING, FLAP_SHUT],
      ]),
      timeline(shadow, LEAVING, [[0, { opacity: 1 }], [1400, { opacity: 1 }], [1700, { opacity: 0 }], [LEAVING, { opacity: 0 }]]),
      timeline(mail, LEAVING, [
        [0, here],
        [1250, here, 'cubic-bezier(0.6, -0.2, 0.8, 0.5)'],
        [LEAVING, { transform: `${flat} translate(110vw, -240px) rotate(14deg)` }],
      ]),
    ];
    leaving.forEach((animation) => animation.play());
    await Promise.all(leaving.map((animation) => animation.finished));
  }

  function stop() {
    [...opening, ...leaving].forEach((animation) => animation.cancel());
    opening = [];
    leaving = [];
  }

  measure();
  return { measure, play, jump, leave, stop };
}
