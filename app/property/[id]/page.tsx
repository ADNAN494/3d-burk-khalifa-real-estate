import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import FloorPlan from '@/components/FloorPlan'
import EnquiryForm from '@/components/EnquiryForm'
import { getUnit, STATUS_LABEL } from '@/data/units'
import { ZONES } from '@/data/burj'

interface Params {
  params: { id: string }
}

export function generateMetadata({ params }: Params): Metadata {
  const unit = getUnit(decodeURIComponent(params.id))
  if (!unit) return { title: 'Residence · Burj Khalifa' }
  return {
    title: `${unit.typeLabel} № ${unit.number} · Burj Khalifa`,
    description: `${unit.typeLabel} on Level ${unit.floor} of the Burj Khalifa — ${unit.size.toLocaleString()} sq ft, ${unit.view.short}.`,
  }
}

export default function PropertyPage({ params }: Params) {
  const unit = getUnit(decodeURIComponent(params.id))
  if (!unit) notFound()

  const zone = ZONES.find((z) => z.id === unit.zoneId)
  const sectionName = zone?.name ?? 'Burj Khalifa'

  return (
    <main className="pp">
      <header className="pp__bar">
        <Link href="/" className="pp__back">
          ← Burj Khalifa
        </Link>
        <span className="pp__crumb">
          {sectionName} · Level {unit.floor} · № {unit.number}
        </span>
      </header>

      <div className="pp__grid">
        <section className="pp__planwrap">
          <div className="pp__plan">
            <FloorPlan planId={unit.planId} sqft={unit.size} className="pp__plan-svg" />
          </div>
          <p className="pp__plannote">Indicative structure plan · not to scale</p>
        </section>

        <section className="pp__info">
          <span className="pp__eyebrow">{sectionName}</span>
          <h1 className="pp__title">{unit.typeLabel}</h1>

          <div className="pp__statusrow">
            <span className={`pp__status pp__status--${unit.status}`}>{STATUS_LABEL[unit.status]}</span>
            <span className="pp__ref">
              № {unit.number} · Level {unit.floor}
            </span>
          </div>

          <p className="pp__price">{unit.priceDisplay}</p>

          <div className="pp__specs">
            {unit.beds > 0 && (
              <span>
                <span className="pp__spec-value">{unit.beds}</span>
                <span className="pp__spec-label">Bedrooms</span>
              </span>
            )}
            <span>
              <span className="pp__spec-value">{unit.baths}</span>
              <span className="pp__spec-label">Bathrooms</span>
            </span>
            <span>
              <span className="pp__spec-value">{unit.size.toLocaleString()}</span>
              <span className="pp__spec-label">Sq ft</span>
            </span>
            <span>
              <span className="pp__spec-value">{unit.floor}</span>
              <span className="pp__spec-label">Level</span>
            </span>
            <span>
              <span className="pp__spec-value">{unit.view.dir}</span>
              <span className="pp__spec-label">Aspect</span>
            </span>
            <span>
              <span className="pp__spec-value">{unit.view.short}</span>
              <span className="pp__spec-label">Outlook</span>
            </span>
          </div>

          <p className="pp__view">Facing the {unit.view.label}.</p>

          <ul className="pp__features">
            {unit.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <EnquiryForm unitNumber={unit.number} />
        </section>
      </div>
    </main>
  )
}
