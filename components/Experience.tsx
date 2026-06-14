'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, AdaptiveDpr, BakeShadows } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import BurjKhalifa from './BurjKhalifa'
import CameraRig from './CameraRig'
import { ZONES } from '@/data/burj'
import { floorToY, FLOOR_MAX } from '@/lib/geometry'

interface Props {
  selected: string | null
  onSelect: (id: string | null) => void
}

export default function Experience({ selected, onSelect }: Props) {
  const zone = selected ? ZONES.find((z) => z.id === selected) : null
  const focusY = zone ? floorToY((zone.floorStart + Math.min(zone.floorEnd, FLOOR_MAX)) / 2) : null
  const span = zone ? Math.min(zone.floorEnd, FLOOR_MAX) - zone.floorStart : 0
  const focusDist = zone ? Math.max(13, Math.min(24, span * 0.12 + 13)) : 21

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [15, 9, 21], fov: 34, near: 0.1, far: 200 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
    >
      {/* Warm dusk haze so the base melts into a golden horizon. */}
      <fog attach="fog" args={['#e7cfa6', 40, 135]} />

      {/* Low, warm key sun for long golden-hour shadows + a cool dusk-sky fill.
          The HDRI environment does most of the ambient + reflection work. */}
      <ambientLight intensity={0.18} color="#ffe6c2" />
      <directionalLight
        position={[22, 8, 14]}
        intensity={2.6}
        color="#ffba6e"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-camera-near={1}
        shadow-camera-far={80}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={32}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-18, 11, -12]} intensity={0.55} color="#86a0cf" />

      <Suspense fallback={null}>
        <BurjKhalifa selected={selected} onSelect={onSelect} />

        {/* Glossy plaza that reflects the warm HDRI sky (no render-target —
            far lighter on the GPU / WebGL context than a live reflector). */}
        <mesh rotation-x={-Math.PI / 2} position-y={-0.6} receiveShadow>
          <circleGeometry args={[60, 80]} />
          <meshStandardMaterial color="#cabfa6" metalness={0.5} roughness={0.5} envMapIntensity={0.9} />
        </mesh>

        {/* frames={1}: the scene is static, so bake the contact shadow once. */}
        <ContactShadows position={[0, -0.58, 0]} opacity={0.4} scale={26} blur={2.6} far={12} frames={1} />

        {/* Golden-hour HDRI — reflections only (downloaded & cached by drei). */}
        <Environment preset="sunset" />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        target={[0, 7, 0]}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={11}
        maxDistance={44}
        autoRotate={selected === null}
        autoRotateSpeed={0.32}
      />

      <CameraRig focusY={focusY} focusDist={focusDist} />
      <AdaptiveDpr pixelated />
      {/* Static tower → render the sun's shadow map once, not every frame. */}
      <BakeShadows />

      <EffectComposer>
        {/* Gentle — only genuinely bright highlights lift slightly; no sun disc. */}
        <Bloom mipmapBlur luminanceThreshold={1.6} luminanceSmoothing={0.3} intensity={0.28} radius={0.5} />
        <Vignette eskil={false} offset={0.22} darkness={0.5} />
      </EffectComposer>
    </Canvas>
  )
}
