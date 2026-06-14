'use client'

import type { Unit, UnitStatus } from '@/data/units'

const STATUS_FILL: Record<UnitStatus, string> = {
  available: 'rgba(31,158,125,0.34)',
  reserved: 'rgba(202,164,90,0.4)',
  sold: 'rgba(120,131,148,0.28)',
}
const STATUS_STROKE: Record<UnitStatus, string> = {
  available: '#1f9e7d',
  reserved: '#b0892f',
  sold: '#8a93a3',
}

interface Props {
  units: Unit[]
  selectedUnit: string | null
  hoveredUnit?: string | null
  onSelect: (id: string) => void
  onHover?: (id: string | null) => void
}

const CORE_EDGE = 40 // distance from centre to core/wing junction
const WING_LEN = 88
const HALF_BASE = 34
const HALF_TIP = 24
const CORRIDOR = 7

export default function FloorPlate({ units, selectedUnit, hoveredUnit, onSelect, onHover }: Props) {
  // hexagonal core
  const hex = Array.from({ length: 6 }, (_, k) => {
    const a = ((60 * k + 30) * Math.PI) / 180
    return `${(32 * Math.cos(a)).toFixed(1)},${(32 * Math.sin(a)).toFixed(1)}`
  }).join(' ')

  return (
    <svg viewBox="-150 -150 300 300" className="floorplate" role="img" aria-label="Floor plate">
      {/* core */}
      <polygon points={hex} fill="rgba(255,255,255,0.4)" stroke="#26344f" strokeWidth={1} />
      {[-10, 10].map((dx) => (
        <rect key={dx} x={dx - 6} y={-8} width={12} height={16} fill="none" stroke="#26344f" strokeWidth={0.7} />
      ))}
      <text y={2} fill="#7c5f24" fontSize={6} textAnchor="middle" letterSpacing="1">
        CORE
      </text>

      {[0, 1, 2].map((wing) => {
        const angle = wing * 120
        const wingUnits = units.filter((u) => u.wing === wing)
        const rows = Math.max(1, Math.ceil(wingUnits.length / 2))
        const cellH = WING_LEN / rows
        const colW = HALF_BASE - CORRIDOR

        return (
          <g key={wing} transform={`rotate(${angle})`}>
            {/* tapered wing shell */}
            <polygon
              points={`${-HALF_BASE},${-CORE_EDGE} ${HALF_BASE},${-CORE_EDGE} ${HALF_TIP},${-CORE_EDGE - WING_LEN} ${-HALF_TIP},${-CORE_EDGE - WING_LEN}`}
              fill="none"
              stroke="#26344f"
              strokeWidth={1.4}
            />
            {wingUnits.map((u, j) => {
              const col = j % 2
              const row = Math.floor(j / 2)
              const yTop = -CORE_EDGE - (row + 1) * cellH + 1
              const x = col === 0 ? -HALF_BASE + 2 : CORRIDOR + 1
              const cx = x + colW / 2
              const cy = yTop + cellH / 2
              const isSel = selectedUnit === u.id
              const isHov = hoveredUnit === u.id
              const price = u.poa ? 'POA' : `AED ${(u.priceAED! / 1_000_000).toFixed(1)}M`
              return (
                <g
                  key={u.id}
                  className="plate-unit"
                  onClick={() => onSelect(u.id)}
                  onPointerEnter={() => onHover?.(u.id)}
                  onPointerLeave={() => onHover?.(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <title>{`№ ${u.number} · ${u.typeLabel} · ${price} · ${u.status}`}</title>
                  <rect
                    x={x}
                    y={yTop}
                    width={colW}
                    height={cellH - 2}
                    rx={1.5}
                    fill={isSel || isHov ? 'rgba(176,137,47,0.55)' : STATUS_FILL[u.status]}
                    stroke={isSel ? '#7c5f24' : isHov ? '#b0892f' : STATUS_STROKE[u.status]}
                    strokeWidth={isSel ? 2 : isHov ? 1.6 : 0.9}
                  />
                  <text
                    x={cx}
                    y={cy + 2}
                    fill="#26344f"
                    fontSize={6}
                    textAnchor="middle"
                    fontWeight={600}
                    transform={`rotate(${-angle} ${cx} ${cy})`}
                  >
                    {u.number}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}
