'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { BUILDING, CATEGORY_LABEL, ZONES } from '@/data/burj'
import { isSellable, zoneUnitCount, zoneKindNoun } from '@/data/units'

interface Props {
  selected: string | null
  onSelect: (id: string | null) => void
  onExplore: (id: string) => void
}

function plural(noun: string, n: number) {
  if (n === 1) return noun
  if (noun.endsWith('unit')) return noun + 's'
  return noun.endsWith('e') ? noun + 's' : noun + 's'
}

export default function InfoPanel({ selected, onSelect, onExplore }: Props) {
  const zone = ZONES.find((z) => z.id === selected) ?? null
  const sellable = zone ? isSellable(zone.id) : false

  return (
    <div className="pointer-events-none absolute bottom-6 left-6 z-30 w-[min(90vw,380px)]">
      <AnimatePresence mode="wait">
        {zone ? (
          <motion.aside
            key={zone.id}
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="panel pointer-events-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="panel__eyebrow">{CATEGORY_LABEL[zone.category]}</span>
                <h2 className="panel__title">{zone.name}</h2>
                <p className="panel__floor">{zone.floorLabel}</p>
              </div>
              <button className="panel__close" onClick={() => onSelect(null)} aria-label="Close">
                ×
              </button>
            </div>

            <p className="panel__blurb">{zone.blurb}</p>

            {(zone.price || zone.size) && (
              <div className="panel__meta">
                {zone.price && (
                  <div>
                    <span className="panel__meta-label">Guide price</span>
                    <span className="panel__meta-value">{zone.price}</span>
                  </div>
                )}
                {zone.size && (
                  <div>
                    <span className="panel__meta-label">Residence</span>
                    <span className="panel__meta-value">{zone.size}</span>
                  </div>
                )}
              </div>
            )}

            <ul className="panel__list">
              {zone.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            {sellable ? (
              <button className="panel__cta" onClick={() => onExplore(zone.id)}>
                Explore the {zoneUnitCount(zone.id)} {plural(zoneKindNoun(zone.id), zoneUnitCount(zone.id))} →
              </button>
            ) : (
              <button className="panel__cta panel__cta--ghost" disabled>
                Not available for private sale
              </button>
            )}
          </motion.aside>
        ) : (
          <motion.aside
            key="overview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="panel pointer-events-auto"
          >
            <span className="panel__eyebrow">{BUILDING.location}</span>
            <h2 className="panel__title">A residence above the world</h2>
            <p className="panel__blurb">
              Hover any tier of the tower to reveal its character, or select a level to explore its
              residences, amenities and views. Designed by {BUILDING.architect}, delivered by{' '}
              {BUILDING.developer} in {BUILDING.completed}.
            </p>
            <div className="panel__hint">
              <span className="panel__hint-dot" /> Drag to orbit · scroll to zoom · hover a tier
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
