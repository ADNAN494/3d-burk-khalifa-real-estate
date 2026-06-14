'use client'

import FloorZone from './FloorZone'
import TowerSpine from './TowerSpine'
import { ZONES } from '@/data/burj'
import { floorToY, FLOOR_MIN } from '@/lib/geometry'

interface Props {
  selected: string | null
  onSelect: (id: string | null) => void
}

// The tower is intentionally static (no per-frame sway) so its shadow map can be
// baked once. Camera orbit still animates; shadows live in light space and stay valid.
export default function BurjKhalifa({ selected, onSelect }: Props) {
  return (
    <group>
      {/* Podium the tower rises from. */}
      <mesh position-y={floorToY(FLOOR_MIN) - 0.25} receiveShadow>
        <cylinderGeometry args={[4.4, 5.2, 0.5, 48]} />
        <meshStandardMaterial color="#c2cad6" metalness={0.5} roughness={0.55} />
      </mesh>

      <TowerSpine />

      {ZONES.map((zone) => (
        <FloorZone
          key={zone.id}
          zone={zone}
          selected={selected === zone.id}
          dimmed={selected !== null && selected !== zone.id}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}
