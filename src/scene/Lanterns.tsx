import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { MeshStandardMaterial, PointLight } from 'three'
import { config } from '../core/config'
import { atmosphere, lightingData } from '../core/lighting'
import type { LanternItem } from '../core/types'

const { groundY } = config.island
const lantern = lightingData.lantern

function Lantern({ item }: { item: LanternItem }) {
  const globeRef = useRef<MeshStandardMaterial>(null)
  const lightRef = useRef<PointLight>(null)
  const globeY = lantern.poleHeight + lantern.globeRadius

  useFrame(() => {
    const glow = atmosphere.lanternIntensity
    const globe = globeRef.current
    if (globe) globe.emissiveIntensity = glow * lantern.emissiveMax
    const light = lightRef.current
    if (light) light.intensity = glow * lantern.lightMax
  })

  return (
    <group position={[item.x, groundY, item.z]}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.26, 0.24, 8]} />
        <meshStandardMaterial color={lantern.baseColor} flatShading />
      </mesh>
      <mesh position={[0, lantern.poleHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, lantern.poleHeight, 7]} />
        <meshStandardMaterial color={lantern.poleColor} flatShading />
      </mesh>
      <mesh position={[0, globeY, 0]}>
        <sphereGeometry args={[lantern.globeRadius, 14, 10]} />
        <meshStandardMaterial
          ref={globeRef}
          color={lantern.globeColor}
          emissive={lantern.emissiveColor}
          emissiveIntensity={0}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0, globeY + lantern.globeRadius + 0.05, 0]} castShadow>
        <coneGeometry args={[lantern.globeRadius * 1.25, 0.22, 8]} />
        <meshStandardMaterial color={lantern.capColor} flatShading />
      </mesh>
      {item.light && (
        <pointLight
          ref={lightRef}
          position={[0, globeY, 0]}
          color={lantern.lightColor}
          intensity={0}
          distance={lantern.lightDistance}
          decay={lantern.lightDecay}
        />
      )}
    </group>
  )
}

export function Lanterns() {
  return (
    <>
      {lantern.items.map((item) => (
        <Lantern key={item.id} item={item} />
      ))}
    </>
  )
}
