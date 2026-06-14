'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import FloorPlan from './FloorPlan'
import { STATUS_LABEL, type Unit } from '@/data/units'
import type { Zone } from '@/data/burj'

interface Props {
  zone: Zone
  unit: Unit | null
  onClose: () => void
}

export default function UnitDetail({ zone, unit, onClose }: Props) {
  return (
    <AnimatePresence mode="wait">
      {unit && (
        <motion.aside
          key={unit.id}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="unit pointer-events-auto"
        >
          <div className="unit__head">
            <div>
              <p className="unit__crumb">
                {zone.name} · Level {unit.floor}
              </p>
              <h2 className="unit__title">
                {unit.typeLabel} <span className="unit__num">№ {unit.number}</span>
              </h2>
            </div>
            <button className="unit__close" onClick={onClose} aria-label="Back to floor">
              ×
            </button>
          </div>

          <span className={`unit__status unit__status--${unit.status}`}>{STATUS_LABEL[unit.status]}</span>

          <div className="unit__plan">
            <FloorPlan planId={unit.planId} sqft={unit.size} className="unit__plan-svg" />
            <span className="unit__plan-tag">Structure plan · indicative</span>
          </div>

          <div className="unit__stats">
            {unit.beds > 0 && <Stat label="Bedrooms" value={String(unit.beds)} />}
            <Stat label="Bathrooms" value={String(unit.baths)} />
            <Stat label="Internal" value={`${unit.size.toLocaleString()} sq ft`} />
            <Stat label="Aspect" value={unit.view.short} />
          </div>

          <div className="unit__price-row">
            <div>
              <span className="unit__price-label">Guide price</span>
              <span className="unit__price">{unit.priceDisplay}</span>
            </div>
            <span className="unit__view" title={unit.view.label}>
              {unit.view.dir} facing
            </span>
          </div>

          <ul className="unit__features">
            {unit.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <Link href={`/property/${encodeURIComponent(unit.id)}`} className="unit__cta unit__cta--link">
            View details & enquire →
          </Link>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="unit__stat">
      <span className="unit__stat-value">{value}</span>
      <span className="unit__stat-label">{label}</span>
    </div>
  )
}
