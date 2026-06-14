import * as THREE from 'three'

// A procedural curtain-wall roughness map: smooth (mirror) glass with matte
// mullion/spandrel lines, so the tower reflects the sky like real glazing but
// still shows a faint floor/window grid. Built lazily on the client only.

let tex: THREE.Texture | null = null

export function facadeTexture(): THREE.Texture | null {
  if (typeof document === 'undefined') return null
  if (tex) return tex

  const c = document.createElement('canvas')
  c.width = 64
  c.height = 128
  const g = c.getContext('2d')
  if (!g) return null

  // Black = smooth (roughness 0 → mirror glass)
  g.fillStyle = '#000000'
  g.fillRect(0, 0, c.width, c.height)

  // Horizontal spandrel lines (floor edges) — matte
  g.strokeStyle = 'rgba(150,150,150,0.95)'
  g.lineWidth = 1.4
  for (let y = 0; y <= c.height; y += 9) {
    g.beginPath()
    g.moveTo(0, y + 0.5)
    g.lineTo(c.width, y + 0.5)
    g.stroke()
  }

  // Vertical mullions — fainter
  g.strokeStyle = 'rgba(90,90,90,0.7)'
  g.lineWidth = 1
  for (let x = 0; x <= c.width; x += 8) {
    g.beginPath()
    g.moveTo(x + 0.5, 0)
    g.lineTo(x + 0.5, c.height)
    g.stroke()
  }

  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(2, 3)
  t.anisotropy = 4
  tex = t
  return t
}
