'use client'

import { motion } from 'framer-motion'
import { BUILDING } from '@/data/burj'

const fade = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero({ showStats = true }: { showStats?: boolean }) {
  return (
    <>
      <header className="pointer-events-none absolute left-6 top-6 z-30 max-w-xl">
        <motion.p
          {...fade}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hero__eyebrow"
        >
          {BUILDING.developer} · {BUILDING.location}
        </motion.p>
        <motion.h1
          {...fade}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="hero__title"
        >
          {BUILDING.name}
        </motion.h1>
        <motion.p
          {...fade}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
          className="hero__tagline"
        >
          {BUILDING.tagline}
        </motion.p>
      </header>

      {showStats && (
        <motion.div
          {...fade}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="hero__stats pointer-events-none absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 gap-7 xl:flex"
        >
          {BUILDING.stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
              <span className="hero__stat-unit">{s.unit}</span>
            </div>
          ))}
        </motion.div>
      )}
    </>
  )
}
