'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import FloorPlate from './FloorPlate'
import { floorsForZone, unitsForFloor, zoneKindNoun } from '@/data/units'
import type { Zone } from '@/data/burj'

interface Props {
  zone: Zone
  floor: number
  selectedUnit: string | null
  onFloor: (floor: number) => void
  onSelectUnit: (id: string) => void
  onClose: () => void
}

export default function FloorExplorer({ zone, floor, selectedUnit, onFloor, onSelectUnit, onClose }: Props) {
  const [hoveredUnit, setHoveredUnit] = useState<string | null>(null)
  const floors = floorsForZone(zone.id)
  const units = unitsForFloor(zone.id, floor)
  const noun = zoneKindNoun(zone.id)

  const counts = {
    available: units.filter((u) => u.status === 'available').length,
    reserved: units.filter((u) => u.status === 'reserved').length,
    sold: units.filter((u) => u.status === 'sold').length,
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="explorer pointer-events-auto"
    >
      <div className="explorer__head">
        <div>
          <button className="explorer__back" onClick={onClose}>
            ← Tower
          </button>
          <h2 className="explorer__title">{zone.name}</h2>
          <p className="explorer__sub">
            Select a level, then a {noun} on the floor plate
          </p>
        </div>
      </div>

      <div className="explorer__floors" role="tablist" aria-label="Floors">
        {floors.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={f === floor}
            className={`floorpill ${f === floor ? 'floorpill--active' : ''}`}
            onClick={() => onFloor(f)}
          >
            <span className="floorpill__lvl">Level</span>
            <span className="floorpill__num">{f}</span>
          </button>
        ))}
      </div>

      <div className="explorer__plate">
        <FloorPlate
          units={units}
          selectedUnit={selectedUnit}
          hoveredUnit={hoveredUnit}
          onSelect={onSelectUnit}
          onHover={setHoveredUnit}
        />
        <p className="explorer__platehint">Hover or tap a unit · click to view its plan</p>
      </div>

      <div className="legend">
        <span className="legend__item">
          <i className="legend__dot legend__dot--available" /> Available · {counts.available}
        </span>
        <span className="legend__item">
          <i className="legend__dot legend__dot--reserved" /> Reserved · {counts.reserved}
        </span>
        <span className="legend__item">
          <i className="legend__dot legend__dot--sold" /> Sold · {counts.sold}
        </span>
      </div>

      <p className="explorer__listhead">Level {floor} · {units.length} {noun}s</p>
      <ul className="unitlist">
        {units.map((u) => (
          <li key={u.id}>
            <button
              className={`unitrow ${selectedUnit === u.id ? 'unitrow--active' : ''} ${
                hoveredUnit === u.id ? 'unitrow--hover' : ''
              }`}
              onClick={() => onSelectUnit(u.id)}
              onMouseEnter={() => setHoveredUnit(u.id)}
              onMouseLeave={() => setHoveredUnit(null)}
            >
              <span className={`unitrow__dot unitrow__dot--${u.status}`} />
              <span className="unitrow__main">
                <span className="unitrow__type">{u.typeLabel}</span>
                <span className="unitrow__spec">
                  № {u.number} · {u.beds > 0 ? `${u.beds} bed · ` : ''}
                  {u.baths} bath · {u.size.toLocaleString()} sq ft
                </span>
              </span>
              <span className="unitrow__price">
                {u.poa ? 'POA' : `AED ${(u.priceAED! / 1_000_000).toFixed(1)}M`}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </motion.aside>
  )
}
