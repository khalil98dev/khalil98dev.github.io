/**
 * Phone crop "camera operator" track: where the subject is, horizontally (0..1),
 * in each camera clip, keyframed by hand every 15 frames (0, 15, ... 120 of a
 * 121-frame clip). Read off gridded frame strips of the rendered clips, biased
 * slightly toward the action (the board, the phone). Neighbouring clips share
 * their seam value so the crop never jumps at a join.
 */
export const FOCUS: number[][] = [
  [0.54, 0.54, 0.51, 0.51, 0.46, 0.44, 0.43, 0.4, 0.4], // c0 balcony -> desk, writing
  [0.4, 0.42, 0.45, 0.55, 0.56, 0.56, 0.58, 0.56, 0.56], // c1 stands, walks to the glass board
  [0.56, 0.56, 0.57, 0.59, 0.64, 0.58, 0.55, 0.58, 0.58], // c2 board -> desk, day -> night
  [0.58, 0.6, 0.62, 0.62, 0.6, 0.57, 0.56, 0.56, 0.56], // c3 code -> dashboard, phone up (keep the phone in)
  [0.56, 0.58, 0.59, 0.63, 0.68, 0.66, 0.64, 0.62, 0.6], // c4 walks to the balcony doorway
];

/** Focus x for clip `c` at normalized time `t` (0..1), smoothly interpolated. */
export function focusAt(c: number, t: number): number {
  const k = FOCUS[Math.max(0, Math.min(FOCUS.length - 1, c))];
  const f = Math.max(0, Math.min(1, t)) * (k.length - 1);
  const i = Math.min(k.length - 2, Math.floor(f));
  const u = f - i;
  // Catmull-Rom through the keyframes: smooth, no overshoot at this density.
  const p0 = k[Math.max(0, i - 1)], p1 = k[i], p2 = k[i + 1], p3 = k[Math.min(k.length - 1, i + 2)];
  const u2 = u * u, u3 = u2 * u;
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
}
