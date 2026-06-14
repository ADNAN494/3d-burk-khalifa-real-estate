'use client'

import { motion } from 'framer-motion'
import { ZONES } from '@/data/burj'

interface Props {
  selected: string | null
  onSelect: (id: string | null) => void
}

// Top → bottom, mirroring the tower's vertical order.
const ORDER = [...ZONES].reverse()

export default function ZoneRail({ selected, onSelect }: Props) {
  return (
    <div className="pointer-events-none absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <motion.ul
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        className="rail"
      >
        {ORDER.map((zone) => {
          const isActive = selected === zone.id
          return (
            <li key={zone.id}>
              <button
                className={`rail__item ${isActive ? 'rail__item--active' : ''}`}
                onClick={() => onSelect(isActive ? null : zone.id)}
              >
                <span className={`rail__dot rail__dot--${zone.accent}`} />
                <span className="rail__name">{zone.name}</span>
                <span className="rail__floor">{zone.floorLabel}</span>
              </button>
            </li>
          )
        })}
      </motion.ul>
    </div>
  )
}
