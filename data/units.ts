// Individual units (apartments / penthouses / offices / shops) within each
// sellable section of the tower. Generated deterministically from realistic
// per-section "programs" so we get believable inventory without hand-authoring
// ~700 homes. Figures are indicative, informed by public Armani/Emaar listings.

import { ZONES } from './burj'
import { seededRng, lerp } from '@/lib/rng'
import type { PlanId } from '@/lib/floorplans'

export type UnitKind = 'residence' | 'office' | 'shop'
export type UnitStatus = 'available' | 'reserved' | 'sold'

export interface UnitView {
  label: string
  short: string
  dir: string
}

export interface Unit {
  id: string
  zoneId: string
  kind: UnitKind
  floor: number
  wing: number // 0,1,2 — which lobe of the Y-plan
  number: string
  typeLabel: string
  planId: PlanId
  beds: number
  baths: number
  size: number // sq ft
  priceAED: number | null
  priceDisplay: string
  poa: boolean
  view: UnitView
  status: UnitStatus
  features: string[]
}

interface UnitType {
  planId: PlanId
  typeLabel: string
  beds: number
  baths: number
  sizeMin: number
  sizeMax: number
  weight: number
}

interface ZoneProgram {
  zoneId: string
  kind: UnitKind
  unitsPerFloor: number
  basePrice: number // AED, for the smallest unit on the lowest floor
  floorPremium: number // fractional uplift per floor of height
  poa?: boolean // price on application (offices / shops)
  floors?: number[] // explicit; otherwise derived from the zone range
  mix: UnitType[]
  features: string[]
}

const VIEWS: UnitView[] = [
  { label: 'Arabian Gulf & Open Sea', short: 'Sea view', dir: 'West' },
  { label: 'Downtown & The Dubai Fountain', short: 'Fountain view', dir: 'North-East' },
  { label: 'Desert Horizon & Sunset', short: 'Sunset view', dir: 'South' },
]

const PROGRAMS: ZoneProgram[] = [
  {
    zoneId: 'armani-residences',
    kind: 'residence',
    unitsPerFloor: 18,
    basePrice: 2_600_000,
    floorPremium: 0.02,
    features: ['Armani / Casa bespoke interiors', 'Smart-home automation', 'Hotel-grade in-residence service'],
    mix: [
      { planId: '1bed', typeLabel: '1 Bedroom Residence', beds: 1, baths: 2, sizeMin: 986, sizeMax: 1263, weight: 3 },
      { planId: '2bed', typeLabel: '2 Bedroom Residence', beds: 2, baths: 3, sizeMin: 1926, sizeMax: 2237, weight: 2 },
    ],
  },
  {
    zoneId: 'sky-collection',
    kind: 'residence',
    unitsPerFloor: 14,
    basePrice: 2_300_000,
    floorPremium: 0.014,
    features: ['Floor-to-ceiling curtain-wall glazing', 'Private lift lobby access', 'Concierge & valet'],
    mix: [
      { planId: 'studio', typeLabel: 'Studio Suite', beds: 0, baths: 1, sizeMin: 745, sizeMax: 900, weight: 2 },
      { planId: '1bed', typeLabel: '1 Bedroom Suite', beds: 1, baths: 1, sizeMin: 980, sizeMax: 1400, weight: 3 },
      { planId: '2bed', typeLabel: '2 Bedroom Suite', beds: 2, baths: 2, sizeMin: 1500, sizeMax: 2200, weight: 2 },
      { planId: '3bed', typeLabel: '3 Bedroom Suite', beds: 3, baths: 4, sizeMin: 2400, sizeMax: 3100, weight: 1 },
    ],
  },
  {
    zoneId: 'signature',
    kind: 'residence',
    unitsPerFloor: 10,
    basePrice: 6_600_000,
    floorPremium: 0.012,
    features: ['Panoramic Arabian Gulf vistas', 'Private lift lobby per floor', 'Dedicated residents’ concierge'],
    mix: [
      { planId: '1bed', typeLabel: '1 Bedroom Residence', beds: 1, baths: 2, sizeMin: 1200, sizeMax: 1500, weight: 2 },
      { planId: '2bed', typeLabel: '2 Bedroom Residence', beds: 2, baths: 3, sizeMin: 1800, sizeMax: 2600, weight: 3 },
      { planId: '3bed', typeLabel: '3 Bedroom Residence', beds: 3, baths: 4, sizeMin: 2900, sizeMax: 3900, weight: 1 },
    ],
  },
  {
    zoneId: 'penthouse',
    kind: 'residence',
    unitsPerFloor: 3,
    basePrice: 55_000_000,
    floorPremium: 0.01,
    features: ['Full-floor / duplex layout', '360° horizon-to-horizon views', 'Bespoke private interiors & lift'],
    mix: [
      { planId: 'penthouse', typeLabel: 'Half-Floor Penthouse', beds: 4, baths: 5, sizeMin: 5000, sizeMax: 7500, weight: 2 },
      { planId: 'penthouse', typeLabel: 'Full-Floor Penthouse', beds: 5, baths: 6, sizeMin: 8000, sizeMax: 12000, weight: 1 },
    ],
  },
  {
    zoneId: 'corporate-lower',
    kind: 'office',
    unitsPerFloor: 8,
    basePrice: 4_500_000,
    floorPremium: 0.012,
    poa: true,
    features: ['Grade-A fitted office suite', 'Private executive sky lobby', 'Concierge & meeting facilities'],
    mix: [
      { planId: 'office', typeLabel: 'Boutique Office Suite', beds: 0, baths: 2, sizeMin: 1500, sizeMax: 3200, weight: 3 },
      { planId: 'office', typeLabel: 'Executive Floor Office', beds: 0, baths: 3, sizeMin: 3400, sizeMax: 6000, weight: 1 },
    ],
  },
  {
    zoneId: 'corporate-upper',
    kind: 'office',
    unitsPerFloor: 8,
    basePrice: 5_200_000,
    floorPremium: 0.012,
    poa: true,
    features: ['The tower’s highest office floors', 'Dedicated high-speed lift bank', 'Signature corporate address'],
    mix: [
      { planId: 'office', typeLabel: 'Sky Office Suite', beds: 0, baths: 2, sizeMin: 1600, sizeMax: 3400, weight: 3 },
      { planId: 'office', typeLabel: 'Headquarters Floor', beds: 0, baths: 4, sizeMin: 3600, sizeMax: 6500, weight: 1 },
    ],
  },
  {
    zoneId: 'lobby',
    kind: 'shop',
    unitsPerFloor: 12,
    basePrice: 3_800_000,
    floorPremium: 0,
    poa: true,
    floors: [0],
    features: ['Direct Dubai Mall footfall', 'Double-height shopfront glazing', 'Premium flagship positioning'],
    mix: [
      { planId: 'shop', typeLabel: 'Boutique Retail Unit', beds: 0, baths: 1, sizeMin: 650, sizeMax: 1400, weight: 3 },
      { planId: 'shop', typeLabel: 'Flagship Retail Unit', beds: 0, baths: 2, sizeMin: 1600, sizeMax: 3200, weight: 1 },
    ],
  },
]

const KIND_NOUN: Record<UnitKind, string> = {
  residence: 'residence',
  office: 'office',
  shop: 'retail unit',
}

function deriveFloors(zoneId: string, explicit?: number[]): number[] {
  if (explicit) return explicit
  const zone = ZONES.find((z) => z.id === zoneId)!
  const floors: number[] = []
  for (let f = zone.floorStart; f <= zone.floorEnd; f++) {
    if (f === 13) continue // the tower has no 13th floor
    if (f < 1) continue
    floors.push(f)
  }
  return floors
}

function buildBag(mix: UnitType[]): UnitType[] {
  const bag: UnitType[] = []
  mix.forEach((t) => {
    for (let i = 0; i < t.weight; i++) bag.push(t)
  })
  return bag
}

export function formatAED(aed: number): string {
  const usd = aed / 3.6725
  const fmt = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}K`)
  return `AED ${fmt(aed)} · USD ${fmt(usd)}`
}

function generate(): Unit[] {
  const units: Unit[] = []
  for (const program of PROGRAMS) {
    const floors = deriveFloors(program.zoneId, program.floors)
    const bag = buildBag(program.mix)
    floors.forEach((floor, floorIdx) => {
      for (let i = 0; i < program.unitsPerFloor; i++) {
        const id = `${program.zoneId}-L${floor}-${i}`
        const rand = seededRng(id)
        const type = bag[(floorIdx * program.unitsPerFloor + i) % bag.length]
        const wing = i % 3
        const size = Math.round(lerp(type.sizeMin, type.sizeMax, rand()) / 10) * 10

        const sizeFactor = size / type.sizeMin
        const heightFactor = 1 + program.floorPremium * floorIdx
        const rawPrice = program.basePrice * sizeFactor * heightFactor
        const priceAED = Math.round(rawPrice / 50000) * 50000

        const r = rand()
        const status: UnitStatus = r < 0.55 ? 'available' : r < 0.8 ? 'reserved' : 'sold'

        units.push({
          id,
          zoneId: program.zoneId,
          kind: program.kind,
          floor,
          wing,
          number: `${floor}${String.fromCharCode(65 + i)}`,
          typeLabel: type.typeLabel,
          planId: type.planId,
          beds: type.beds,
          baths: type.baths,
          size,
          priceAED: program.poa ? null : priceAED,
          priceDisplay: program.poa ? 'Price on application' : formatAED(priceAED),
          poa: !!program.poa,
          view: VIEWS[wing],
          status,
          features: program.features,
        })
      }
    })
  }
  return units
}

// Computed once at module load — fully deterministic.
export const UNITS: Unit[] = generate()

const BY_ZONE = new Map<string, Unit[]>()
for (const u of UNITS) {
  const arr = BY_ZONE.get(u.zoneId) ?? []
  arr.push(u)
  BY_ZONE.set(u.zoneId, arr)
}

export function isSellable(zoneId: string): boolean {
  return BY_ZONE.has(zoneId)
}

export function zoneKind(zoneId: string): UnitKind | null {
  return BY_ZONE.get(zoneId)?.[0]?.kind ?? null
}

export function zoneKindNoun(zoneId: string): string {
  const k = zoneKind(zoneId)
  return k ? KIND_NOUN[k] : 'unit'
}

export function unitsForZone(zoneId: string): Unit[] {
  return BY_ZONE.get(zoneId) ?? []
}

export function zoneUnitCount(zoneId: string): number {
  return unitsForZone(zoneId).length
}

export function floorsForZone(zoneId: string): number[] {
  const set = new Set<number>()
  unitsForZone(zoneId).forEach((u) => set.add(u.floor))
  return [...set].sort((a, b) => a - b)
}

export function unitsForFloor(zoneId: string, floor: number): Unit[] {
  return unitsForZone(zoneId)
    .filter((u) => u.floor === floor)
    .sort((a, b) => a.wing - b.wing || a.number.localeCompare(b.number))
}

export function getUnit(id: string): Unit | undefined {
  return UNITS.find((u) => u.id === id)
}

export const STATUS_LABEL: Record<UnitStatus, string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
}
