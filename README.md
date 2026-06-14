# Burj Khalifa Residences — Interactive 3D Experience

A luxury real-estate web experience built around an **interactive 3D Burj Khalifa**.
Orbit the tower, hover or click any section to reveal its residences and amenities,
drill down **section → floor → individual unit**, view a generated **floor-plan
blueprint** for every apartment/office/shop, and open a full **property detail page**
with an enquiry form.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React Three Fiber](https://img.shields.io/badge/React%20Three%20Fiber-8-blue)
![Three.js](https://img.shields.io/badge/Three.js-0.160-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

Repo: https://github.com/ADNAN494/3d-burk-khalifa-real-estate

---

## Table of contents

1. [Overview](#overview)
2. [Feature checklist — everything built](#feature-checklist--everything-built)
3. [Tech stack](#tech-stack)
4. [How it works](#how-it-works)
5. [Performance optimizations](#performance-optimizations)
6. [Project structure](#project-structure)
7. [Getting started](#getting-started)
8. [Configuration notes](#configuration-notes)
9. [Data & disclaimer](#data--disclaimer)
10. [Roadmap](#roadmap)

---

## Overview

The tower is **generated procedurally in code** from real Burj Khalifa floor data — no
external `.glb`/Blender asset is required, so it loads instantly and stays fully
interactive. The building is rendered as **reflective glass at golden hour**, and every
section maps to real inventory data with clickable floors, units and blueprints.

---

## Feature checklist — everything built

### 3D tower

- [x] Procedural **tri-lobe (Y-shaped) Burj Khalifa** — central hex core + three wings, with
      taper and spiral **setbacks**, generated from real floor numbers.
- [x] **16 named sections** (parking → lobby → Armani Hotel → Armani Residences → Sky
      Collection → sky lobbies → Signature → Penthouses → corporate → At.mosphere →
      observation decks → broadcast → spire), each a hoverable/clickable target.
- [x] A continuous **structural spine** fills the mechanical/skipped floors so the tower
      reads as one solid building (no gaps).
- [x] **Hover / select** highlights a section in its accent colour with an in-scene
      `<Html>` label; the rest of the tower stays uniform glass.
- [x] **Camera rig** that smoothly frames a selected section, then releases control so you
      can freely orbit and zoom (never fights the scroll wheel).
- [x] Orbit controls with auto-rotate when idle.

### Drill-down: section → floor → unit → blueprint

- [x] Selecting a sellable section opens a **Floor & Residence Explorer**.
- [x] **Floor selector** (level pills) for every floor in the section.
- [x] Clickable top-down **floor-plate** (the Y-plan) with each unit colour-coded by
      availability (available / reserved / sold) + hover tooltips.
- [x] **Per-floor unit list** showing each unit's type, beds · baths · sq ft and price.
- [x] Plate ↔ list **hover sync** (hovering one highlights the other).
- [x] **Unit detail panel** with a generated blueprint, stats, price, view, features.

### Floor-plan blueprints ("structure maps")

- [x] **Generated SVG blueprints** (not copyrighted images): rooms, walls, door swings,
      furniture, glazing, dimension lines, north arrow.
- [x] Layout library: studio, 1/2/3-bed, penthouse, office, retail shop.

### Inventory data

- [x] **~1,100 units** generated deterministically (seeded RNG → stable across renders/SSR)
      across apartments, penthouses, offices and retail.
- [x] Realistic per-section programmes, sizes, height-based pricing, and seeded
      availability — informed by public Armani/Emaar listings.

### Property pages & lead capture

- [x] Dynamic **property detail page** at `/property/[id]` (big blueprint, spec grid,
      price, features, status) — server-rendered on demand; unknown IDs return 404.
- [x] **Enquiry form** with a thank-you confirmation state.

### Visual design

- [x] **Golden-hour / dusk render**: reflective glass curtain wall, HDRI sky reflections,
      warm low sun, post-processing (bloom + vignette + ACES tone-mapping).
- [x] Curtain-wall **facade texture** (mullion/spandrel grid) on the glass.
- [x] Luxe UI: serif display type, gold accents, frosted glass panels, Framer-Motion
      transitions, hero, tier rail, building stats.
- [x] Loader screen while the 3D canvas streams in.

---

## Tech stack

| Purpose             | Tool                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| Framework           | **Next.js 14** (App Router)                                                                        |
| 3D rendering        | **Three.js** + **React Three Fiber**                                                               |
| 3D helpers          | **@react-three/drei** (Environment, OrbitControls, Html, ContactShadows, BakeShadows, AdaptiveDpr) |
| Post-processing     | **@react-three/postprocessing** (Bloom, Vignette)                                                  |
| UI animation        | **Framer Motion**                                                                                  |
| Styling             | **Tailwind CSS** + a custom luxe theme in `globals.css`                                            |
| Blueprints / plates | Hand-rolled **SVG** components                                                                     |
| Language            | **TypeScript**                                                                                     |

---

## How it works

### Procedural geometry

`lib/geometry.ts` maps real floor numbers (B4 → 163 + spire) onto world space and defines
the silhouette:

- `floorToY()` — floor → height.
- `taper()` — full mass low, gently stepping back near the crown.
- `twist()` — accumulating spiral so the setbacks fan around the tower.

`lib/towerGeometry.ts` turns a floor range into a **single merged `BufferGeometry`** (see
[Performance](#performance-optimizations)).

### Sections & interaction

- Each section is described once in `data/burj.ts` (floor range, label, accent, blurb,
  highlights, price).
- `components/FloorZone.tsx` renders one merged mesh per section and handles
  hover/select; `components/TowerSpine.tsx` renders the continuous structural core.
- `components/Landing.tsx` is the state machine: `tower → section → floor → unit`.

### Units & blueprints

- `data/units.ts` generates the inventory deterministically with a seeded RNG
  (`lib/rng.ts`) so data never shifts between renders or SSR.
- `lib/floorplans.ts` holds the room/fixture specs; `components/FloorPlan.tsx` renders
  them as an architectural SVG; `components/FloorPlate.tsx` is the clickable top-down plan.

### Swapping in a real Blender model (optional)

The data + interaction layer is model-agnostic. To use a modelled `.glb`, load it with
drei's `useGLTF` and attach the same hover/select handlers (or invisible height proxies);
the explorer, blueprints and property pages keep working unchanged.

---

## Performance optimizations

The app is tuned for a smooth, high-FPS experience. Techniques follow the official
[R3F performance guidance](https://r3f.docs.pmnd.rs/advanced/pitfalls).

| #   | Optimization                          | What & why                                                                                                                                                                                                     | Where                                                     |
| --- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | **Merged geometry (biggest win)**     | Every section's bands are merged into **one** `BufferGeometry` with transforms baked into the vertices, so the whole tower renders in **~17 meshes instead of ~700–900**. Roughly a **45× cut in draw calls**. | `lib/towerGeometry.ts`, `FloorZone.tsx`, `TowerSpine.tsx` |
| 2   | **Baked shadows**                     | The tower is static, so the sun's shadow map is rendered **once** (`<BakeShadows>`) instead of every frame; the soft ground shadow bakes once too (`<ContactShadows frames={1}>`).                             | `Experience.tsx`, `BurjKhalifa.tsx`                       |
| 3   | **DPR cap + adaptive DPR**            | Device pixel ratio capped at `[1, 1.75]` (big saving on Retina) with `<AdaptiveDpr>` dropping resolution further under load.                                                                                   | `Experience.tsx`                                          |
| 4   | **No live reflector**                 | Replaced the heavy `MeshReflectorMaterial` (a per-frame render-target) with a cheap floor that reflects the HDRI env map — less GPU memory and fewer WebGL-context pressures.                                  | `Experience.tsx`                                          |
| 5   | **Lazy-loaded 3D**                    | The entire Canvas is `dynamic(..., { ssr: false })` behind a loader, so Three.js/R3F/drei/post-processing live in a **separate chunk** and stay out of the initial page bundle.                                | `Landing.tsx`                                             |
| 6   | **Single shared facade texture**      | The curtain-wall roughness map is built once as a client-side singleton and reused by every material.                                                                                                          | `lib/facade.ts`                                           |
| 7   | **Deterministic data, computed once** | ~1,100 units are generated at module load with a seeded RNG and cached in lookup maps — no recomputation, no hydration mismatch.                                                                               | `data/units.ts`, `lib/rng.ts`                             |
| 8   | **Memoized handlers & geometry**      | `useCallback` on the state-machine handlers and `useMemo` on per-section geometry stop needless re-renders/rebuilds.                                                                                           | `Landing.tsx`, `FloorZone.tsx`                            |
| 9   | **Lighter post-processing**           | Bloom limited to genuine HDR highlights (high threshold, low intensity); only Bloom + Vignette run.                                                                                                            | `Experience.tsx`                                          |
| 10  | **One WebGL context**                 | React Strict Mode disabled so the Canvas isn't double-mounted (which was leaking a second WebGL context → `Error creating WebGL context`).                                                                     | `next.config.mjs`                                         |
| 11  | **Server-rendered property pages**    | `/property/[id]` is rendered on demand (`ƒ`) instead of pre-building thousands of static pages.                                                                                                                | `app/property/[id]/page.tsx`                              |
| 12  | **Geometry disposal**                 | Merged geometries are disposed on unmount to avoid GPU memory leaks.                                                                                                                                           | `FloorZone.tsx`, `TowerSpine.tsx`                         |

**Net result:** ~45× fewer draw calls, shadow map computed once (not 60×/s), ~23% fewer
pixels on Retina, the heavy 3D bundle code-split out of first load, and no per-frame React
churn.

---

## Project structure

```
app/
  layout.tsx              Root layout + metadata
  page.tsx                Server entry → <Landing/>
  globals.css             Luxe theme + all component styles
  property/[id]/page.tsx  Dynamic property detail page
components/
  Landing.tsx             State machine (tower → section → floor → unit)
  Experience.tsx          R3F Canvas: lights, HDRI, shadows, post-processing
  BurjKhalifa.tsx         Assembles spine + sections + podium
  TowerSpine.tsx          Merged structural core (1 mesh)
  FloorZone.tsx           One merged mesh per section + hover/select + spire
  CameraRig.tsx           Smooth focus-on-select, releases to user
  Hero.tsx / ZoneRail.tsx / InfoPanel.tsx   Overlay UI
  FloorExplorer.tsx       Floor pills + floor-plate + unit list
  FloorPlate.tsx          Clickable top-down Y-plan (SVG)
  FloorPlan.tsx           Architectural blueprint renderer (SVG)
  UnitDetail.tsx          Unit panel (blueprint + stats + CTA)
  EnquiryForm.tsx         Lead capture form
  Loader.tsx              3D loading screen
data/
  burj.ts                 Building stats + 16 sections
  units.ts                Deterministic unit generator (~1,100 units)
lib/
  geometry.ts             Floor→world mapping, taper, twist
  towerGeometry.ts        Merged tri-lobe geometry builder
  facade.ts               Curtain-wall roughness texture (singleton)
  floorplans.ts           Blueprint room/fixture specs
  rng.ts                  Seeded RNG helpers
```

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

Requires Node 18+ (developed on Node 20).

---

## Configuration notes

- **HDRI sky** — golden-hour reflections use drei's `<Environment preset="sunset">`, which
  fetches the HDR map from a CDN on first load (then caches). Offline it won't crash, but
  reflections look flat; bundle a local `.hdr` to make it fully offline.
- **React Strict Mode is off** (`next.config.mjs`) — intentional, to keep a single WebGL
  context (Strict Mode double-mounts the Canvas in dev). Changing `next.config.mjs`
  requires a dev-server restart.
- `.claude/` and `node_modules/` are gitignored.

---

## Data & disclaimer

Floor layout, amenities and pricing are compiled from public sources (Emaar, Britannica,
Bayut, Driven Properties area guides, Property Finder / Luxhabitat listings) — see header
comments in `data/burj.ts` and `data/units.ts`. **All inventory, prices, availability and
blueprints are indicative/generated for demonstration only** and are not affiliated with
Emaar or the Burj Khalifa.

---

## Roadmap

- Bundle the HDRI locally for offline reflections + faster first paint.
- Wire the enquiry form to a real backend (email / Supabase) for lead capture.
- Smoother lofted tri-lobe geometry (true 27-setback silhouette).
- Mobile bottom-sheet layout for the explorer / unit detail.
- `PerformanceMonitor` to auto-scale effects on weak GPUs.

---

🤖 Built with [Claude Code](https://claude.com/claude-code).
