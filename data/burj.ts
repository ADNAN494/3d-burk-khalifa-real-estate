// Burj Khalifa — verified facts compiled from public sources.
// Height & floors: Britannica / SkyscraperCenter. Residence layout & amenities:
// Emaar, Bayut and Driven Properties area guides. Pricing: Property Finder /
// Luxhabitat / Emirates.Estate listings (Armani & penthouse residences).

export type Accent = 'gold' | 'glass' | 'steel' | 'emerald'

export type Category =
  | 'parking'
  | 'lobby'
  | 'hotel'
  | 'armani'
  | 'residential'
  | 'sky'
  | 'penthouse'
  | 'corporate'
  | 'restaurant'
  | 'observation'
  | 'broadcast'
  | 'spire'

export interface Zone {
  id: string
  name: string
  /** Human-readable floor label, e.g. "Levels 9–16". */
  floorLabel: string
  /** Numeric floor range used to place the tier in 3D space. */
  floorStart: number
  floorEnd: number
  category: Category
  accent: Accent
  tag: string
  blurb: string
  price?: string
  size?: string
  highlights: string[]
}

export const BUILDING = {
  name: 'Burj Khalifa',
  tagline: 'The World’s Most Prestigious Address',
  location: 'Downtown Dubai, United Arab Emirates',
  developer: 'Emaar Properties',
  architect: 'Skidmore, Owings & Merrill — Adrian Smith',
  completed: '2010',
  stats: [
    { label: 'Height', value: '828', unit: 'metres' },
    { label: 'Floors', value: '163', unit: 'levels' },
    { label: 'Residences', value: '900', unit: 'private homes' },
    { label: 'Elevators', value: '57', unit: 'high-speed' },
  ],
}

// Ordered bottom → top. floorStart/floorEnd drive the procedural geometry;
// the spire intentionally extends beyond level 163 to form the pinnacle.
export const ZONES: Zone[] = [
  {
    id: 'parking',
    name: 'Arrival & Parking',
    floorLabel: 'Levels B4–B1',
    floorStart: -4,
    floorEnd: 0,
    category: 'parking',
    accent: 'steel',
    tag: 'Arrival',
    blurb:
      'A chauffeured arrival sequence with valet and more than 3,000 secured parking bays beneath the tower.',
    highlights: [
      '3,000+ secured parking spaces',
      'Dedicated valet & EV charging',
      'Private resident arrival lobby',
    ],
  },
  {
    id: 'lobby',
    name: 'Grand Lobby & Boutiques',
    floorLabel: 'Ground & Concourse',
    floorStart: 0,
    floorEnd: 1,
    category: 'lobby',
    accent: 'gold',
    tag: 'Arrival',
    blurb:
      'A triple-height lobby in gold travertine and onyx, linked directly to The Dubai Mall and the Armani / Galleria.',
    highlights: [
      'Direct access to The Dubai Mall',
      '24-hour concierge & reception',
      'Armani / Galleria boutiques',
    ],
  },
  {
    id: 'armani-hotel',
    name: 'Armani Hotel Dubai',
    floorLabel: 'Concourse – Level 8',
    floorStart: 1,
    floorEnd: 8,
    category: 'hotel',
    accent: 'gold',
    tag: 'Hospitality',
    blurb:
      'The first hotel personally designed by Giorgio Armani — 160 rooms and suites with “Stay with Armani” lifestyle service.',
    highlights: [
      '160 rooms & suites by Giorgio Armani',
      'Armani / Amal & 7 signature restaurants',
      'Armani / SPA wellness sanctuary',
    ],
  },
  {
    id: 'armani-residences',
    name: 'Armani Residences',
    floorLabel: 'Levels 9–16',
    floorStart: 9,
    floorEnd: 16,
    category: 'armani',
    accent: 'gold',
    tag: 'Signature Collection',
    blurb:
      '144 private homes entirely furnished and styled by the Armani / Casa atelier, served by the Armani Hotel.',
    price: 'From AED 2.6M · USD 735K',
    size: '900 – 2,050 sq ft · 1–2 bed',
    highlights: [
      '144 fully Armani-furnished residences',
      'Private residents’ entrance & lift core',
      'Hotel-grade in-residence service',
    ],
  },
  {
    id: 'sky-collection',
    name: 'Sky Collection Residences',
    floorLabel: 'Levels 19–37',
    floorStart: 19,
    floorEnd: 37,
    category: 'residential',
    accent: 'glass',
    tag: 'Residences',
    blurb:
      'Studios through four-bedroom suites wrapped in floor-to-ceiling glass with framed views of the Dubai Fountain.',
    price: 'From AED 4.0M · USD 1.1M',
    size: '745 – 3,100 sq ft · Studio–4 bed',
    highlights: [
      'Fountain & Downtown skyline views',
      'Floor-to-ceiling curtain-wall glass',
      'Studios to four-bedroom suites',
    ],
  },
  {
    id: 'sky-lobby-43',
    name: 'Sky Lobby & Spa',
    floorLabel: 'Level 43',
    floorStart: 43,
    floorEnd: 44,
    category: 'sky',
    accent: 'emerald',
    tag: 'Amenity Deck',
    blurb:
      'A residents-only sky lobby with an indoor pool, gymnasium, jacuzzis and a private library lounge.',
    highlights: [
      'Indoor temperature-controlled pool',
      'State-of-the-art fitness suite',
      'Jacuzzis, library & residents’ lounge',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Residences',
    floorLabel: 'Levels 44–72',
    floorStart: 44,
    floorEnd: 72,
    category: 'residential',
    accent: 'glass',
    tag: 'Residences',
    blurb:
      'Higher-floor homes with panoramic Arabian Gulf views and a heightened sense of seclusion above the city.',
    price: 'From AED 6.6M · USD 1.8M',
    size: '1,200 – 3,900 sq ft · 1–4 bed',
    highlights: [
      'Panoramic Arabian Gulf vistas',
      'Private lift lobbies per floor',
      'One to four-bedroom layouts',
    ],
  },
  {
    id: 'sky-lobby-76',
    name: 'Sky Pool Deck',
    floorLabel: 'Level 76',
    floorStart: 76,
    floorEnd: 77,
    category: 'sky',
    accent: 'emerald',
    tag: 'Amenity Deck',
    blurb:
      'Among the highest residential swimming pools in the world, with an open-air terrace 285 metres in the sky.',
    highlights: [
      'One of the world’s highest pools',
      'Open-air sky terrace at 285m',
      'Sunset lounge & cabanas',
    ],
  },
  {
    id: 'penthouse',
    name: 'The Penthouse Collection',
    floorLabel: 'Levels 77–108',
    floorStart: 77,
    floorEnd: 108,
    category: 'penthouse',
    accent: 'gold',
    tag: 'Trophy Residences',
    blurb:
      'Full-floor and duplex trophy homes occupying the upper residential reaches of the tower — the rarest addresses on earth.',
    price: 'From AED 55M · USD 15M',
    size: '5,000 – 12,000 sq ft · 4–5 bed',
    highlights: [
      'Full-floor & duplex penthouses',
      '360° horizon-to-horizon views',
      'Bespoke private interiors',
    ],
  },
  {
    id: 'corporate-lower',
    name: 'Corporate Suites',
    floorLabel: 'Levels 112–121',
    floorStart: 112,
    floorEnd: 121,
    category: 'corporate',
    accent: 'steel',
    tag: 'Commercial',
    blurb:
      'Premium corporate suites and boutique offices for the world’s most discerning enterprises.',
    price: 'On application',
    size: 'Configurable floor plates',
    highlights: [
      'Grade-A boutique office suites',
      'Private executive sky lobbies',
      'Concierge & meeting facilities',
    ],
  },
  {
    id: 'atmosphere',
    name: 'At.mosphere',
    floorLabel: 'Levels 122–123',
    floorStart: 122,
    floorEnd: 123,
    category: 'restaurant',
    accent: 'gold',
    tag: 'Fine Dining',
    blurb:
      'One of the highest restaurants in the world at 442 metres — grill, lounge and a sky-lobby threshold.',
    highlights: [
      'Fine dining at 442 metres',
      'Grill, lounge & private dining',
      'Floor-to-ceiling skyline views',
    ],
  },
  {
    id: 'attop',
    name: 'At The Top',
    floorLabel: 'Levels 124–125',
    floorStart: 124,
    floorEnd: 125,
    category: 'observation',
    accent: 'glass',
    tag: 'Observation',
    blurb:
      'The celebrated observation decks at 452 metres, with indoor and open-air terraces over Downtown Dubai.',
    highlights: [
      'Observation decks at 452 metres',
      'Indoor & outdoor viewing terraces',
      'Interactive telescopes & exhibits',
    ],
  },
  {
    id: 'corporate-upper',
    name: 'Sky Corporate Suites',
    floorLabel: 'Levels 126–147',
    floorStart: 126,
    floorEnd: 147,
    category: 'corporate',
    accent: 'steel',
    tag: 'Commercial',
    blurb:
      'The highest commercial floors in the tower, reserved for global headquarters and private offices.',
    price: 'On application',
    size: 'Configurable floor plates',
    highlights: [
      'The tower’s highest office floors',
      'Dedicated high-speed lift banks',
      'Signature address & branding',
    ],
  },
  {
    id: 'attop-sky',
    name: 'At The Top SKY',
    floorLabel: 'Level 148',
    floorStart: 148,
    floorEnd: 149,
    category: 'observation',
    accent: 'glass',
    tag: 'Observation',
    blurb:
      'The world’s highest observation deck at the time of opening — 555 metres above Dubai.',
    highlights: [
      'Observation deck at 555 metres',
      'Premium lounge & guided experience',
      'Among the highest decks on earth',
    ],
  },
  {
    id: 'broadcast',
    name: 'Broadcast & Mechanical Crown',
    floorLabel: 'Levels 156–163',
    floorStart: 156,
    floorEnd: 163,
    category: 'broadcast',
    accent: 'steel',
    tag: 'Technical',
    blurb:
      'Communications, broadcast and the mechanical crown that services the upper reaches of the tower.',
    highlights: [
      'Broadcast & telecommunications',
      'Mechanical & life-safety systems',
      'Window-washing track machinery',
    ],
  },
  {
    id: 'spire',
    name: 'The Spire & Pinnacle',
    floorLabel: 'Above Level 163',
    floorStart: 163,
    floorEnd: 250,
    category: 'spire',
    accent: 'gold',
    tag: 'The Pinnacle',
    blurb:
      'A 200-metre structural spire crowns the tower, carrying its beacon to the record height of 828 metres.',
    highlights: [
      '200-metre tuned structural spire',
      'Aviation beacon at 828 metres',
      'Visible across the entire emirate',
    ],
  },
]

export const CATEGORY_LABEL: Record<Category, string> = {
  parking: 'Arrival',
  lobby: 'Arrival',
  hotel: 'Hospitality',
  armani: 'Signature Residences',
  residential: 'Residences',
  sky: 'Amenities',
  penthouse: 'Trophy Residences',
  corporate: 'Commercial',
  restaurant: 'Dining',
  observation: 'Observation',
  broadcast: 'Technical',
  spire: 'Pinnacle',
}
