'use client'

import { useEffect, useMemo } from 'react'
import { FLOOR_MIN, FLOOR_MAX } from '@/lib/geometry'
import { buildTriLobeGeometry } from '@/lib/towerGeometry'
import { facadeTexture } from '@/lib/facade'

const GLASS_COLOR = '#9fb3cb'
const noRaycast = () => null

// A continuous neutral tri-lobe structure spanning the full occupied height,
// merged into a single mesh. The coloured FloorZones sit just outside it; in the
// gaps between sections (mechanical / skipped levels) this spine keeps the tower
// solid. Inset slightly so the section meshes always sit in front of it.

export default function TowerSpine() {
  const facade = facadeTexture() ?? undefined
  const geometry = useMemo(() => {
    const geo = buildTriLobeGeometry(FLOOR_MIN, FLOOR_MAX)
    geo.scale(0.965, 1, 0.965)
    return geo
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} castShadow receiveShadow raycast={noRaycast}>
      <meshStandardMaterial color={GLASS_COLOR} metalness={0.92} roughness={1} roughnessMap={facade} envMapIntensity={1.4} />
    </mesh>
  )
}
