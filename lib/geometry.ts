// Maps real Burj Khalifa floor numbers onto the procedural tower geometry.
// The tower is intentionally slender (tall : narrow) like the real building,
// and tapers + twists with height to evoke its spiralling setbacks.

export const FLOOR_MIN = -4
export const FLOOR_MAX = 163

/** Vertical world units per floor. */
export const UNIT_PER_FLOOR = 0.085

/** World-space Y for a given floor number. */
export function floorToY(floor: number): number {
  return (floor - FLOOR_MIN) * UNIT_PER_FLOOR
}

/** Normalised height 0..1 across the occupied tower (clamped). */
export function norm(floor: number): number {
  const n = (floor - FLOOR_MIN) / (FLOOR_MAX - FLOOR_MIN)
  return Math.min(Math.max(n, 0), 1)
}

/** Horizontal taper factor (full mass low, gently stepping back to the crown). */
export function taper(floor: number): number {
  const n = norm(floor)
  // Exponent > 1 keeps the lower/mid body broad, then tapers near the top —
  // closer to the Burj's real silhouette than a constant spike.
  const t = Math.pow(n, 1.45)
  return 1 - 0.7 * t
}

/** Accumulated spiral twist (radians) used to fan the setbacks. */
export function twist(floor: number): number {
  return norm(floor) * Math.PI * 0.6
}

export const TOTAL_HEIGHT = floorToY(FLOOR_MAX)
