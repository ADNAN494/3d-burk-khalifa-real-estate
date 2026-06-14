# Burj Khalifa Residences — Interactive 3D Experience

A luxury real-estate landing experience built around an interactive 3D model of the
**Burj Khalifa**. Hover or select any tier of the tower to reveal its residences,
amenities, observation decks and guide prices.

![concept](https://img.shields.io/badge/Next.js-14-black) ![r3f](https://img.shields.io/badge/React%20Three%20Fiber-8-blue)

## How it works

The tower is **generated procedurally in code** from real Burj Khalifa floor data —
no external `.glb`/Blender asset is required, so it loads instantly. Each tier is a
named, raycast-enabled mesh:

- The iconic tri-lobe footprint, taper and spiral setbacks are produced from
  `lib/geometry.ts` (`taper()`, `twist()`, `floorToY()`).
- Each floor zone in `data/burj.ts` becomes one hoverable [`FloorZone`](components/FloorZone.tsx).
- `onPointerOver` highlights the tier (emissive glow) and pins an in-scene label via
  drei's `<Html>`; selecting a tier opens a Framer-Motion info panel with price, size,
  views and amenities.

### Swapping in a real Blender model

The data + interaction layer is model-agnostic. To use a modelled `.glb` instead of the
procedural tower, name each mesh per zone id (e.g. `armani-residences`, `penthouse`),
load it with drei's `useGLTF`, and attach the same hover/select handlers used in
`FloorZone`. The info panel and rail will keep working unchanged.

## Tech stack

| Purpose        | Tool                                   |
| -------------- | -------------------------------------- |
| Framework      | Next.js 14 (App Router)                |
| 3D rendering   | Three.js + React Three Fiber           |
| 3D helpers     | @react-three/drei                      |
| UI animation   | Framer Motion                          |
| Styling        | Tailwind CSS + custom luxe theme       |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

## Data sources

Floor layout, amenities and pricing are compiled from public sources (Emaar, Britannica,
Bayut, Driven Properties area guides, and Property Finder / Luxhabitat listings). See the
header comments in [`data/burj.ts`](data/burj.ts). Figures are indicative and for
demonstration only.
