import * as THREE from 'three'
import { mergeBufferGeometries } from 'three-stdlib'
import { floorToY, taper, twist, UNIT_PER_FLOOR } from './geometry'

// Builds the tri-lobe tower geometry for a floor range as a SINGLE merged
// BufferGeometry: every band (3 wings + hex core) has its transform baked into
// the vertices, so a whole section renders in ONE draw call instead of dozens.

const WING_W = 1.7
const WING_D = 0.92
const WING_OFFSET = 0.55
const CORE_R = 0.62

export function buildTriLobeGeometry(
  floorStart: number,
  floorEnd: number,
  step = 2,
): THREE.BufferGeometry {
  const geoms: THREE.BufferGeometry[] = []
  const start = floorStart
  const end = Math.max(floorEnd, floorStart + 1)

  const mBand = new THREE.Matrix4()
  const mWing = new THREE.Matrix4()
  const mMesh = new THREE.Matrix4()
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const eu = new THREE.Euler()
  const pos = new THREE.Vector3()
  const sc = new THREE.Vector3()

  for (let f = start; f < end; f += step) {
    const top = Math.min(f + step, end)
    const mid = (f + top) / 2
    const s = taper(mid)
    const h = (top - f) * UNIT_PER_FLOOR * 1.04
    mBand.compose(pos.set(0, floorToY(mid), 0), q.setFromEuler(eu.set(0, twist(mid), 0)), sc.set(s, 1, s))

    for (let k = 0; k < 3; k++) {
      mWing.makeRotationY((k * Math.PI * 2) / 3)
      mMesh.compose(pos.set(WING_W / 2 - WING_OFFSET, 0, 0), q.identity(), sc.set(1, h, 1))
      m.copy(mBand).multiply(mWing).multiply(mMesh)
      const g = new THREE.BoxGeometry(WING_W, 1, WING_D)
      g.applyMatrix4(m)
      geoms.push(g)
    }

    mMesh.compose(pos.set(0, 0, 0), q.identity(), sc.set(1, h, 1))
    m.copy(mBand).multiply(mMesh)
    const c = new THREE.CylinderGeometry(CORE_R, CORE_R, 1, 6)
    c.applyMatrix4(m)
    geoms.push(c)
  }

  const merged = mergeBufferGeometries(geoms, false)
  geoms.forEach((g) => g.dispose())
  return merged ?? new THREE.BufferGeometry()
}
