'use client'

import { useEffect, useMemo, useState } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { floorToY, FLOOR_MAX } from '@/lib/geometry'
import { buildTriLobeGeometry } from '@/lib/towerGeometry'
import { facadeTexture } from '@/lib/facade'
import type { Accent, Zone } from '@/data/burj'

// Uniform reflective glass; sections only reveal their accent colour on hover
// or selection so the tower reads as one cohesive glazed building.
const GLASS_COLOR = '#9fb3cb'

interface AccentSpec {
  color: string
  emissive: string
  metalness: number
  roughness: number
  glass?: boolean
}

const ACCENTS: Record<Accent, AccentSpec> = {
  gold: { color: '#e2c074', emissive: '#caa45a', metalness: 1, roughness: 0.24 },
  glass: { color: '#bcd6ef', emissive: '#6fa6e0', metalness: 0.35, roughness: 0.08, glass: true },
  steel: { color: '#d2d8e1', emissive: '#9aa6b6', metalness: 0.95, roughness: 0.22 },
  emerald: { color: '#5fd0b2', emissive: '#27a586', metalness: 0.55, roughness: 0.2 },
}

interface Props {
  zone: Zone
  selected: boolean
  dimmed: boolean
  onSelect: (id: string | null) => void
}

export default function FloorZone({ zone, selected, dimmed, onSelect }: Props) {
  const [hovered, setHovered] = useState(false)
  const active = hovered || selected
  const accent = ACCENTS[zone.accent]
  const facade = facadeTexture() ?? undefined
  const envIntensity = active ? 1.7 : dimmed ? 0.6 : 1.4

  // One merged geometry for the whole section → a single draw call. Built once.
  const geometry = useMemo(
    () => buildTriLobeGeometry(zone.floorStart, zone.floorEnd),
    [zone.floorStart, zone.floorEnd],
  )
  useEffect(() => () => geometry.dispose(), [geometry])

  // Emissive is reserved purely for the hover/selected glow.
  const emissiveIntensity = active ? 0.95 : 0

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }
  const out = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(false)
    document.body.style.cursor = 'auto'
  }
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    onSelect(selected ? null : zone.id)
  }

  if (zone.category === 'spire') {
    return (
      <Spire
        active={active}
        dimmed={dimmed}
        onPointerOver={over}
        onPointerOut={out}
        onClick={click}
        emissiveIntensity={emissiveIntensity}
      />
    )
  }

  const labelY = floorToY(Math.min(zone.floorEnd, FLOOR_MAX)) + 0.25

  return (
    <group onPointerOver={over} onPointerOut={out} onClick={click}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={GLASS_COLOR}
          emissive={accent.emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={0.92}
          roughness={1}
          roughnessMap={facade}
          envMapIntensity={envIntensity}
        />
      </mesh>

      {active && (
        <Html position={[0, labelY, 0]} center distanceFactor={16} zIndexRange={[40, 0]}>
          <div className="tier-label">
            <span className="tier-label__name">{zone.name}</span>
            <span className="tier-label__floor">{zone.floorLabel}</span>
          </div>
        </Html>
      )}
    </group>
  )
}

interface SpireProps {
  active: boolean
  dimmed: boolean
  emissiveIntensity: number
  onPointerOver: (e: ThreeEvent<PointerEvent>) => void
  onPointerOut: (e: ThreeEvent<PointerEvent>) => void
  onClick: (e: ThreeEvent<MouseEvent>) => void
}

function Spire({ emissiveIntensity, onPointerOver, onPointerOut, onClick }: SpireProps) {
  const baseY = floorToY(FLOOR_MAX)
  const height = 3.5
  return (
    <group onPointerOver={onPointerOver} onPointerOut={onPointerOut} onClick={onClick}>
      <mesh position-y={baseY + height / 2} castShadow>
        <cylinderGeometry args={[0.04, 0.4, height, 12]} />
        {/* Brushed metal — matte enough that the tip never burns into a hot
            specular highlight (no beacon, no bloomed "sun"). */}
        <meshStandardMaterial
          color="#c8bda0"
          emissive="#caa45a"
          emissiveIntensity={emissiveIntensity}
          metalness={0.9}
          roughness={0.55}
          envMapIntensity={0.6}
        />
      </mesh>
    </group>
  )
}
