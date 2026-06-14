'use client'

import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

interface Props {
  focusY: number | null
  focusDist: number
}

const tmp = new Vector3()

// Briefly reframes onto a newly-selected tier, then RELEASES control so the
// user can freely orbit and zoom. It never fights the wheel: any manual
// interaction cancels the in-flight animation immediately.
export default function CameraRig({ focusY, focusDist }: Props) {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls) as
    | { target: Vector3; update: () => void; addEventListener: Function; removeEventListener: Function }
    | null

  const animating = useRef(false)
  const userActive = useRef(false)
  const prevFocus = useRef<number | null>(null)
  const mounted = useRef(false)

  // Cancel the animation the instant the user grabs the camera.
  useEffect(() => {
    if (!controls?.addEventListener) return
    const onStart = () => {
      userActive.current = true
      animating.current = false
    }
    const onEnd = () => {
      userActive.current = false
    }
    controls.addEventListener('start', onStart)
    controls.addEventListener('end', onEnd)
    return () => {
      controls.removeEventListener('start', onStart)
      controls.removeEventListener('end', onEnd)
    }
  }, [controls])

  // Start an animation only when the selection actually changes (never on mount).
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      prevFocus.current = focusY
      return
    }
    if (focusY !== prevFocus.current) {
      prevFocus.current = focusY
      animating.current = true
    }
  }, [focusY])

  useFrame(() => {
    if (!animating.current || userActive.current || !controls) return

    const targetY = focusY ?? 7
    controls.target.y += (targetY - controls.target.y) * 0.09
    let settled = Math.abs(controls.target.y - targetY) < 0.04

    // Only pull the zoom when focusing a tier — deselecting never changes zoom.
    if (focusY != null) {
      tmp.copy(camera.position).sub(controls.target)
      const dist = tmp.length()
      tmp.setLength(dist + (focusDist - dist) * 0.09)
      camera.position.copy(controls.target).add(tmp)
      if (Math.abs(dist - focusDist) > 0.1) settled = false
    }

    controls.update()
    if (settled) animating.current = false
  })

  return null
}
