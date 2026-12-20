import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color } from 'three'
import type { Points, PointsMaterial } from 'three'
import { config } from '../core/config'
import { atmosphere, lightingData } from '../core/lighting'

const settings = lightingData.fireflies
const { groundY } = config.island

interface Seeds {
  baseX: Float32Array
  baseY: Float32Array
  baseZ: Float32Array
  phase: Float32Array
  speed: Float32Array
}

function pseudoRandom(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}

function buildSeeds(): Seeds {
  const count = settings.count
  const seeds: Seeds = {
    baseX: new Float32Array(count),
    baseY: new Float32Array(count),
    baseZ: new Float32Array(count),
    phase: new Float32Array(count),
    speed: new Float32Array(count),
  }
  for (let i = 0; i < count; i += 1) {
    const angle = pseudoRandom(i + 1) * Math.PI * 2
    const radius = Math.sqrt(pseudoRandom(i + 101)) * settings.radius
    seeds.baseX[i] = Math.cos(angle) * radius
    seeds.baseZ[i] = Math.sin(angle) * radius
    seeds.baseY[i] =
      groundY + settings.minHeight + pseudoRandom(i + 201) * (settings.maxHeight - settings.minHeight)
    seeds.phase[i] = pseudoRandom(i + 301) * Math.PI * 2
    seeds.speed[i] = 0.6 + pseudoRandom(i + 401) * 0.8
  }
  return seeds
}

function buildGeometry(): BufferGeometry {
  const geometry = new BufferGeometry()
  const positions = new Float32Array(settings.count * 3)
  const colors = new Float32Array(settings.count * 3)
  const palette = settings.colors.map((hex) => new Color(hex))
  for (let i = 0; i < settings.count; i += 1) {
    const color = palette[i % palette.length]
    if (!color) continue
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  return geometry
}

export function Fireflies() {
  const pointsRef = useRef<Points>(null)
  const materialRef = useRef<PointsMaterial>(null)
  const seeds = useMemo(() => buildSeeds(), [])
  const geometry = useMemo(() => buildGeometry(), [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame(({ clock }) => {
    const points = pointsRef.current
    const material = materialRef.current
    if (!points || !material) return
    const opacity = atmosphere.firefliesOpacity
    points.visible = opacity > 0.01
    if (!points.visible) return
    material.opacity = opacity

    const time = clock.elapsedTime * settings.driftSpeed
    const attribute = geometry.getAttribute('position') as BufferAttribute
    const array = attribute.array as Float32Array
    for (let i = 0; i < settings.count; i += 1) {
      const t = time * (seeds.speed[i] ?? 1) + (seeds.phase[i] ?? 0)
      array[i * 3] = (seeds.baseX[i] ?? 0) + Math.sin(t) * settings.driftAmount
      array[i * 3 + 1] = (seeds.baseY[i] ?? 0) + Math.sin(t * 1.7) * settings.driftAmount * 0.35
      array[i * 3 + 2] = (seeds.baseZ[i] ?? 0) + Math.cos(t * 0.9) * settings.driftAmount
    }
    attribute.needsUpdate = true
  })

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false} visible={false}>
      <pointsMaterial
        ref={materialRef}
        size={settings.size}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}
