'use client'

import { useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence } from 'framer-motion'
import Hero from '@/components/Hero'
import InfoPanel from '@/components/InfoPanel'
import ZoneRail from '@/components/ZoneRail'
import Loader from '@/components/Loader'
import FloorExplorer from '@/components/FloorExplorer'
import UnitDetail from '@/components/UnitDetail'
import { ZONES } from '@/data/burj'
import { floorsForZone, getUnit } from '@/data/units'

// The 3D canvas is client-only and lazily loaded behind a luxe loader.
const Experience = dynamic(() => import('@/components/Experience'), {
  ssr: false,
  loading: () => <Loader />,
})

export default function Landing() {
  const [zoneId, setZoneId] = useState<string | null>(null)
  const [explorerOpen, setExplorerOpen] = useState(false)
  const [floor, setFloor] = useState<number | null>(null)
  const [unitId, setUnitId] = useState<string | null>(null)

  const zone = ZONES.find((z) => z.id === zoneId) ?? null
  const unit = unitId ? getUnit(unitId) ?? null : null

  // Selecting a section (from 3D or the rail) focuses it but stays at tier level.
  const selectZone = useCallback((id: string | null) => {
    setZoneId(id)
    setExplorerOpen(false)
    setFloor(null)
    setUnitId(null)
  }, [])

  const openExplorer = useCallback((id: string) => {
    const floors = floorsForZone(id)
    setZoneId(id)
    setExplorerOpen(true)
    setFloor(floors[0] ?? null)
    setUnitId(null)
  }, [])

  const closeExplorer = useCallback(() => {
    setExplorerOpen(false)
    setFloor(null)
    setUnitId(null)
  }, [])

  return (
    <main className="app-bg relative h-screen w-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Experience selected={zoneId} onSelect={selectZone} />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-vignette" />

      <Hero showStats={!explorerOpen} />

      {!explorerOpen && (
        <>
          <ZoneRail selected={zoneId} onSelect={selectZone} />
          <InfoPanel selected={zoneId} onSelect={selectZone} onExplore={openExplorer} />
        </>
      )}

      {/* Floor-plate explorer (right) */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 md:block">
        <AnimatePresence>
          {explorerOpen && zone && floor != null && (
            <FloorExplorer
              zone={zone}
              floor={floor}
              selectedUnit={unitId}
              onFloor={(f) => {
                setFloor(f)
                setUnitId(null)
              }}
              onSelectUnit={setUnitId}
              onClose={closeExplorer}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Unit detail + blueprint (left) */}
      <div className="pointer-events-none absolute left-6 top-24 z-40 hidden md:block">
        {explorerOpen && zone && <UnitDetail zone={zone} unit={unit} onClose={() => setUnitId(null)} />}
      </div>
    </main>
  )
}
