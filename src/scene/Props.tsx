import { config } from '../core/config'
import type { CircleCollider } from '../core/types'

const { island, colors } = config
const { groundY } = island

export function Tree({ collider }: { collider: CircleCollider }) {
  const trunkHeight = collider.h * 0.45
  const foliageRadius = collider.h * 0.3
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, trunkHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[collider.r * 0.5, collider.r * 0.65, trunkHeight, 8]} />
        <meshStandardMaterial color={colors.treeTrunk} flatShading />
      </mesh>
      <mesh position={[0, collider.h - foliageRadius, 0]} castShadow receiveShadow>
        <icosahedronGeometry args={[foliageRadius, 1]} />
        <meshStandardMaterial color={colors.treeFoliage} flatShading />
      </mesh>
    </group>
  )
}

export function Rock({ collider }: { collider: CircleCollider }) {
  return (
    <mesh
      position={[collider.x, groundY + collider.h / 2, collider.z]}
      scale={[1, collider.h / (collider.r * 2), 1]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[collider.r, 0]} />
      <meshStandardMaterial color={colors.rock} flatShading />
    </mesh>
  )
}

interface IslandGroundProps {
  x: number
  z: number
  radius: number
  rimWidth: number
  segments: number
}

export function IslandGround({ x, z, radius, rimWidth, segments }: IslandGroundProps) {
  const rimTop = groundY - 0.08
  const rimBottom = -1.5
  const rimHeight = rimTop - rimBottom
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, rimBottom + rimHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[radius + rimWidth, radius + rimWidth + 0.3, rimHeight, segments]}
        />
        <meshStandardMaterial color={colors.rim} flatShading />
      </mesh>
      <mesh position={[0, groundY - 0.075, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius, 0.15, segments]} />
        <meshStandardMaterial color={colors.grass} />
      </mesh>
    </group>
  )
}
