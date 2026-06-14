// Architectural floor-plan specs, drawn as our own stylised blueprints (rooms,
// glazing, door swings, fixtures). Coordinates are in arbitrary "plan units";
// the renderer scales each plan to fit its frame. Layouts are informed by real
// Armani / Burj Khalifa unit programmes but are original drawings.

export type PlanId = 'studio' | '1bed' | '2bed' | '3bed' | 'penthouse' | 'office' | 'shop'

export type Edge = 'top' | 'bottom' | 'left' | 'right'

export interface PlanRoom {
  x: number
  y: number
  w: number
  h: number
  name: string
}

export interface PlanDoor {
  x: number
  y: number
  rot: number // degrees; orientation of the swing
}

export type FixtureKind =
  | 'bed'
  | 'sofa'
  | 'dining'
  | 'counter'
  | 'island'
  | 'tub'
  | 'shower'
  | 'wc'
  | 'desk'
  | 'meeting'
  | 'rug'
  | 'display'

export interface PlanFixture {
  kind: FixtureKind
  x: number
  y: number
  w: number
  h: number
}

export interface PlanSpec {
  w: number
  h: number
  rooms: PlanRoom[]
  doors: PlanDoor[]
  fixtures: PlanFixture[]
  glazing: Edge[]
  balcony?: PlanRoom
}

export const PLANS: Record<PlanId, PlanSpec> = {
  studio: {
    w: 100,
    h: 72,
    glazing: ['top', 'left'],
    balcony: { x: 38, y: 72, w: 62, h: 14, name: 'Terrace' },
    rooms: [
      { x: 0, y: 0, w: 60, h: 46, name: 'Living & Sleeping' },
      { x: 60, y: 0, w: 40, h: 26, name: 'Kitchen' },
      { x: 60, y: 26, w: 40, h: 20, name: 'Bath' },
      { x: 0, y: 46, w: 38, h: 26, name: 'Foyer' },
      { x: 38, y: 46, w: 62, h: 26, name: 'Dining' },
    ],
    doors: [
      { x: 14, y: 72, rot: 270 },
      { x: 60, y: 8, rot: 180 },
      { x: 66, y: 26, rot: 0 },
    ],
    fixtures: [
      { kind: 'bed', x: 6, y: 6, w: 28, h: 20 },
      { kind: 'sofa', x: 6, y: 30, w: 24, h: 10 },
      { kind: 'counter', x: 63, y: 3, w: 34, h: 8 },
      { kind: 'tub', x: 63, y: 30, w: 20, h: 12 },
      { kind: 'wc', x: 88, y: 30, w: 9, h: 12 },
      { kind: 'dining', x: 56, y: 50, w: 26, h: 18 },
    ],
  },

  '1bed': {
    w: 104,
    h: 72,
    glazing: ['top', 'left'],
    balcony: { x: 0, y: 72, w: 52, h: 14, name: 'Balcony' },
    rooms: [
      { x: 0, y: 0, w: 52, h: 72, name: 'Living / Dining' },
      { x: 52, y: 0, w: 52, h: 26, name: 'Kitchen' },
      { x: 52, y: 26, w: 52, h: 30, name: 'Master Bedroom' },
      { x: 52, y: 56, w: 30, h: 16, name: 'Bath' },
      { x: 82, y: 56, w: 22, h: 16, name: 'Foyer' },
    ],
    doors: [
      { x: 88, y: 72, rot: 270 },
      { x: 52, y: 34, rot: 180 },
      { x: 58, y: 56, rot: 0 },
    ],
    fixtures: [
      { kind: 'sofa', x: 6, y: 8, w: 26, h: 12 },
      { kind: 'rug', x: 8, y: 24, w: 30, h: 14 },
      { kind: 'dining', x: 8, y: 44, w: 24, h: 20 },
      { kind: 'counter', x: 55, y: 3, w: 46, h: 8 },
      { kind: 'bed', x: 58, y: 30, w: 28, h: 20 },
      { kind: 'tub', x: 55, y: 58, w: 18, h: 12 },
    ],
  },

  '2bed': {
    w: 112,
    h: 78,
    glazing: ['top', 'left'],
    balcony: { x: 0, y: 78, w: 52, h: 14, name: 'Balcony' },
    rooms: [
      { x: 0, y: 0, w: 52, h: 46, name: 'Living / Dining' },
      { x: 0, y: 46, w: 52, h: 32, name: 'Kitchen' },
      { x: 52, y: 0, w: 38, h: 40, name: 'Master Bedroom' },
      { x: 90, y: 0, w: 22, h: 22, name: 'Ensuite' },
      { x: 90, y: 22, w: 22, h: 18, name: 'Walk-in' },
      { x: 52, y: 40, w: 38, h: 38, name: 'Bedroom 2' },
      { x: 90, y: 40, w: 22, h: 38, name: 'Bath' },
    ],
    doors: [
      { x: 52, y: 60, rot: 180 },
      { x: 52, y: 10, rot: 180 },
      { x: 52, y: 48, rot: 180 },
      { x: 6, y: 46, rot: 90 },
    ],
    fixtures: [
      { kind: 'sofa', x: 6, y: 8, w: 26, h: 12 },
      { kind: 'dining', x: 8, y: 24, w: 24, h: 18 },
      { kind: 'counter', x: 3, y: 49, w: 46, h: 8 },
      { kind: 'bed', x: 56, y: 6, w: 28, h: 20 },
      { kind: 'bed', x: 56, y: 46, w: 28, h: 20 },
      { kind: 'tub', x: 92, y: 42, w: 18, h: 12 },
    ],
  },

  '3bed': {
    w: 130,
    h: 84,
    glazing: ['top', 'left'],
    balcony: { x: 0, y: 84, w: 54, h: 14, name: 'Balcony' },
    rooms: [
      { x: 0, y: 0, w: 54, h: 50, name: 'Living / Dining' },
      { x: 0, y: 50, w: 34, h: 34, name: 'Kitchen' },
      { x: 34, y: 50, w: 20, h: 34, name: 'Laundry' },
      { x: 54, y: 0, w: 38, h: 46, name: 'Master Bedroom' },
      { x: 92, y: 0, w: 38, h: 24, name: 'Ensuite' },
      { x: 92, y: 24, w: 38, h: 22, name: 'Walk-in' },
      { x: 54, y: 46, w: 38, h: 38, name: 'Bedroom 2' },
      { x: 92, y: 46, w: 38, h: 24, name: 'Bedroom 3' },
      { x: 92, y: 70, w: 38, h: 14, name: 'Bath' },
    ],
    doors: [
      { x: 54, y: 60, rot: 180 },
      { x: 54, y: 10, rot: 180 },
      { x: 54, y: 56, rot: 180 },
      { x: 6, y: 50, rot: 90 },
    ],
    fixtures: [
      { kind: 'sofa', x: 6, y: 8, w: 28, h: 12 },
      { kind: 'dining', x: 8, y: 26, w: 26, h: 18 },
      { kind: 'counter', x: 3, y: 53, w: 28, h: 8 },
      { kind: 'bed', x: 58, y: 6, w: 28, h: 22 },
      { kind: 'bed', x: 58, y: 52, w: 28, h: 22 },
      { kind: 'bed', x: 96, y: 50, w: 28, h: 16 },
    ],
  },

  penthouse: {
    w: 160,
    h: 96,
    glazing: ['top', 'left', 'right'],
    balcony: { x: 0, y: 96, w: 160, h: 16, name: 'Wraparound Terrace' },
    rooms: [
      { x: 0, y: 0, w: 58, h: 58, name: 'Grand Salon' },
      { x: 0, y: 58, w: 58, h: 38, name: 'Study / Library' },
      { x: 58, y: 0, w: 52, h: 30, name: 'Formal Dining' },
      { x: 58, y: 30, w: 52, h: 38, name: 'Master Suite' },
      { x: 58, y: 68, w: 52, h: 28, name: 'Bedroom 2' },
      { x: 110, y: 0, w: 50, h: 30, name: 'Gourmet Kitchen' },
      { x: 110, y: 30, w: 50, h: 22, name: 'Master Bath' },
      { x: 110, y: 52, w: 50, h: 16, name: 'Dressing' },
      { x: 110, y: 68, w: 50, h: 28, name: 'Bedroom 3' },
    ],
    doors: [
      { x: 58, y: 12, rot: 180 },
      { x: 58, y: 40, rot: 180 },
      { x: 58, y: 78, rot: 180 },
      { x: 110, y: 38, rot: 180 },
      { x: 20, y: 58, rot: 90 },
    ],
    fixtures: [
      { kind: 'sofa', x: 8, y: 10, w: 34, h: 14 },
      { kind: 'rug', x: 10, y: 28, w: 40, h: 22 },
      { kind: 'desk', x: 8, y: 64, w: 24, h: 16 },
      { kind: 'dining', x: 64, y: 6, w: 40, h: 18 },
      { kind: 'bed', x: 64, y: 36, w: 30, h: 22 },
      { kind: 'bed', x: 64, y: 72, w: 30, h: 18 },
      { kind: 'bed', x: 116, y: 72, w: 30, h: 18 },
      { kind: 'island', x: 118, y: 6, w: 34, h: 14 },
      { kind: 'tub', x: 114, y: 34, w: 22, h: 13 },
    ],
  },

  office: {
    w: 130,
    h: 82,
    glazing: ['top', 'left'],
    rooms: [
      { x: 0, y: 0, w: 40, h: 30, name: 'Reception' },
      { x: 0, y: 30, w: 84, h: 52, name: 'Open Workspace' },
      { x: 40, y: 0, w: 44, h: 30, name: 'Meeting Room' },
      { x: 84, y: 0, w: 46, h: 30, name: 'Boardroom' },
      { x: 84, y: 30, w: 46, h: 26, name: 'Private Office' },
      { x: 84, y: 56, w: 24, h: 26, name: 'Pantry' },
      { x: 108, y: 56, w: 22, h: 26, name: 'Server' },
    ],
    doors: [
      { x: 6, y: 30, rot: 90 },
      { x: 84, y: 10, rot: 180 },
      { x: 84, y: 40, rot: 180 },
    ],
    fixtures: [
      { kind: 'desk', x: 6, y: 6, w: 24, h: 12 },
      { kind: 'meeting', x: 46, y: 6, w: 32, h: 18 },
      { kind: 'meeting', x: 90, y: 6, w: 34, h: 18 },
      { kind: 'desk', x: 8, y: 36, w: 22, h: 12 },
      { kind: 'desk', x: 8, y: 56, w: 22, h: 12 },
      { kind: 'desk', x: 40, y: 36, w: 22, h: 12 },
      { kind: 'desk', x: 40, y: 56, w: 22, h: 12 },
      { kind: 'desk', x: 90, y: 36, w: 24, h: 14 },
    ],
  },

  shop: {
    w: 96,
    h: 70,
    glazing: ['left', 'bottom'],
    rooms: [
      { x: 0, y: 0, w: 68, h: 70, name: 'Retail Floor' },
      { x: 68, y: 0, w: 28, h: 30, name: 'Stockroom' },
      { x: 68, y: 30, w: 28, h: 20, name: 'Office' },
      { x: 68, y: 50, w: 28, h: 20, name: 'WC' },
    ],
    doors: [
      { x: 68, y: 10, rot: 180 },
      { x: 68, y: 38, rot: 180 },
      { x: 74, y: 50, rot: 0 },
    ],
    fixtures: [
      { kind: 'counter', x: 6, y: 58, w: 36, h: 8 },
      { kind: 'display', x: 8, y: 8, w: 14, h: 40 },
      { kind: 'display', x: 30, y: 8, w: 14, h: 40 },
      { kind: 'display', x: 52, y: 8, w: 12, h: 40 },
      { kind: 'wc', x: 80, y: 54, w: 9, h: 12 },
    ],
  },
}

/** Rough overall feet dimensions from an area, for the dimension lines. */
export function planDims(planId: PlanId, sqft: number): { w: number; d: number } {
  const spec = PLANS[planId]
  const ratio = spec.w / spec.h
  const d = Math.round(Math.sqrt(sqft / ratio))
  const w = Math.round(sqft / d)
  return { w, d }
}
