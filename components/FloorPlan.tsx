'use client'

import { PLANS, planDims, type PlanFixture, type PlanId } from '@/lib/floorplans'

const INK = '#33425e'
const WALL = '#26344f'
const GLASS = '#3f7fb3'
const FURN = '#6b7a96'
const LABEL = '#9a7a2f'
const DIM = '#9aa3b5'

interface Props {
  planId: PlanId
  sqft: number
  className?: string
}

export default function FloorPlan({ planId, sqft, className }: Props) {
  const spec = PLANS[planId]
  const { w, h, rooms, doors, fixtures, glazing, balcony } = spec
  const dims = planDims(planId, sqft)

  const padL = 20
  const padT = 14
  const padR = 14
  const padB = 22
  const bottom = h + (balcony ? balcony.h : 0)
  const vbW = w + padL + padR
  const vbH = bottom + padT + padB

  const glazeLine = (edge: string) => {
    const o = [0, 1.4, 2.8] // three offset lines = glass
    if (edge === 'top') return o.map((d, i) => <line key={i} x1={0} y1={d} x2={w} y2={d} stroke={GLASS} strokeWidth={0.5} />)
    if (edge === 'bottom') return o.map((d, i) => <line key={i} x1={0} y1={h - d} x2={w} y2={h - d} stroke={GLASS} strokeWidth={0.5} />)
    if (edge === 'left') return o.map((d, i) => <line key={i} x1={d} y1={0} x2={d} y2={h} stroke={GLASS} strokeWidth={0.5} />)
    return o.map((d, i) => <line key={i} x1={w - d} y1={0} x2={w - d} y2={h} stroke={GLASS} strokeWidth={0.5} />)
  }

  return (
    <svg
      viewBox={`${-padL} ${-padT} ${vbW} ${vbH}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Floor plan, ${sqft} square feet`}
    >
      {/* drafting grid */}
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e7ddc7" strokeWidth={0.3} />
        </pattern>
      </defs>
      <rect x={-2} y={-2} width={w + 4} height={bottom + 4} fill="url(#grid)" opacity={0.6} />

      {/* balcony / terrace */}
      {balcony && (
        <g>
          <rect
            x={balcony.x}
            y={balcony.y}
            width={balcony.w}
            height={balcony.h}
            fill="none"
            stroke={INK}
            strokeWidth={0.6}
            strokeDasharray="2 1.4"
          />
          <text x={balcony.x + balcony.w / 2} y={balcony.y + balcony.h / 2 + 1} fill={LABEL} fontSize={2.6} textAnchor="middle" letterSpacing="0.5">
            {balcony.name.toUpperCase()}
          </text>
        </g>
      )}

      {/* glazing on exterior facades */}
      {glazing.map((e) => (
        <g key={e}>{glazeLine(e)}</g>
      ))}

      {/* interior partitions */}
      {rooms.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill="rgba(255,255,255,0.35)" stroke={WALL} strokeWidth={0.7} />
      ))}

      {/* fixtures */}
      {fixtures.map((f, i) => (
        <Fixture key={i} f={f} />
      ))}

      {/* door swings */}
      {doors.map((d, i) => (
        <g key={i} transform={`rotate(${d.rot} ${d.x} ${d.y})`}>
          <path d={`M ${d.x} ${d.y} L ${d.x + 7} ${d.y}`} stroke={WALL} strokeWidth={0.6} />
          <path d={`M ${d.x + 7} ${d.y} A 7 7 0 0 0 ${d.x} ${d.y - 7}`} fill="none" stroke={WALL} strokeWidth={0.4} opacity={0.7} />
        </g>
      ))}

      {/* room labels */}
      {rooms.map((r, i) => {
        const fs = Math.max(2.2, Math.min(3.4, r.w / 9))
        return (
          <text key={i} x={r.x + r.w / 2} y={r.y + r.h / 2 + 1} fill={LABEL} fontSize={fs} textAnchor="middle" letterSpacing="0.4" fontWeight={600}>
            {r.name.toUpperCase()}
          </text>
        )
      })}

      {/* outer shell — drawn last, heavier */}
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={WALL} strokeWidth={1.8} />

      {/* dimension lines */}
      <g stroke={DIM} strokeWidth={0.4} fill={DIM}>
        <line x1={0} y1={h + 7} x2={w} y2={h + 7} />
        <line x1={0} y1={h + 5} x2={0} y2={h + 9} />
        <line x1={w} y1={h + 5} x2={w} y2={h + 9} />
        <text x={w / 2} y={h + 13} fontSize={3} textAnchor="middle" stroke="none">
          {dims.w} ft
        </text>
        <line x1={-9} y1={0} x2={-9} y2={h} />
        <line x1={-11} y1={0} x2={-7} y2={0} />
        <line x1={-11} y1={h} x2={-7} y2={h} />
        <text x={-12} y={h / 2} fontSize={3} textAnchor="middle" stroke="none" transform={`rotate(-90 -12 ${h / 2})`}>
          {dims.d} ft
        </text>
      </g>

      {/* north arrow */}
      <g transform={`translate(${w - 6} ${-6})`} stroke={INK} fill={INK}>
        <line x1={0} y1={4} x2={0} y2={-4} strokeWidth={0.5} />
        <path d="M 0 -4 L 1.6 -1 L -1.6 -1 Z" />
        <text x={0} y={-5.5} fontSize={2.6} textAnchor="middle" stroke="none">
          N
        </text>
      </g>
    </svg>
  )
}

function Fixture({ f }: { f: PlanFixture }) {
  const { kind, x, y, w, h } = f
  const s = { stroke: FURN, strokeWidth: 0.5, fill: 'none' } as const
  switch (kind) {
    case 'bed':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} rx={1.2} />
          <rect x={x + 1.5} y={y + 1.5} width={w - 3} height={h * 0.28} rx={1} />
          <line x1={x + w / 2} y1={y + h * 0.34} x2={x + w / 2} y2={y + h} />
        </g>
      )
    case 'sofa':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} rx={2} />
          <rect x={x} y={y} width={w} height={h * 0.32} rx={1.5} />
        </g>
      )
    case 'dining':
    case 'meeting':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} rx={kind === 'dining' ? h / 2 : 1.5} />
          {[0.2, 0.5, 0.8].map((p, i) => (
            <circle key={`t${i}`} cx={x + w * p} cy={y - 2} r={1.4} />
          ))}
          {[0.2, 0.5, 0.8].map((p, i) => (
            <circle key={`b${i}`} cx={x + w * p} cy={y + h + 2} r={1.4} />
          ))}
        </g>
      )
    case 'counter':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} rx={0.6} />
          <circle cx={x + w * 0.3} cy={y + h / 2} r={1.4} />
          <rect x={x + w * 0.6} y={y + h * 0.25} width={w * 0.18} height={h * 0.5} rx={0.6} />
        </g>
      )
    case 'island':
      return <rect x={x} y={y} width={w} height={h} rx={1.5} {...s} />
    case 'tub':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} rx={2} />
          <rect x={x + 1.6} y={y + 1.6} width={w - 3.2} height={h - 3.2} rx={2.5} />
        </g>
      )
    case 'shower':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h} />
          <line x1={x} y1={y} x2={x + w} y2={y + h} />
        </g>
      )
    case 'wc':
      return (
        <g {...s}>
          <rect x={x + w * 0.2} y={y} width={w * 0.6} height={h * 0.3} rx={0.6} />
          <ellipse cx={x + w / 2} cy={y + h * 0.62} rx={w * 0.42} ry={h * 0.34} />
        </g>
      )
    case 'desk':
      return (
        <g {...s}>
          <rect x={x} y={y} width={w} height={h * 0.6} rx={0.6} />
          <circle cx={x + w / 2} cy={y + h * 0.85} r={2} />
        </g>
      )
    case 'rug':
      return <rect x={x} y={y} width={w} height={h} rx={1} stroke={FURN} strokeWidth={0.4} fill="none" strokeDasharray="1.6 1.2" opacity={0.7} />
    case 'display':
      return <rect x={x} y={y} width={w} height={h} rx={0.6} {...s} />
    default:
      return null
  }
}
