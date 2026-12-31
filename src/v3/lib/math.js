export const clamp = (x) => Math.max(0, Math.min(1, x));

export const between = (x, low, high) => Math.max(low, Math.min(high, x));

export const mix = (a, b, t) => a + (b - a) * t;

/** 0 before `a`, 1 after `b`, eased in between. */
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
