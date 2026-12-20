import { config } from '../core/config'
import type { BoxCollider, CircleCollider } from '../core/types'

const { colors, island } = config
const { groundY } = island

export function ShippingBin({ collider }: { collider: BoxCollider }) {
  const lidHeight = 0.12
  const bodyHeight = collider.h - lidHeight
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, bodyHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[collider.w, bodyHeight, collider.d]} />
        <meshStandardMaterial color={colors.binWood} flatShading />
      </mesh>
      <mesh position={[0, bodyHeight + lidHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[collider.w + 0.1, lidHeight, collider.d + 0.1]} />
        <meshStandardMaterial color={colors.binLid} flatShading />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (collider.w / 2 - 0.2), bodyHeight / 2, 0]} castShadow>
          <boxGeometry args={[0.1, bodyHeight + 0.02, collider.d + 0.04]} />
          <meshStandardMaterial color={colors.binLid} flatShading />
        </mesh>
      ))}
    </group>
  )
}

export function Boatman({ collider }: { collider: CircleCollider }) {
  const bodyHeight = 1.0
  return (
    <group position={[collider.x, groundY, collider.z]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh position={[0, bodyHeight / 2 + collider.r * 0.6, 0]} castShadow>
        <capsuleGeometry args={[collider.r, bodyHeight - collider.r * 0.4, 8, 16]} />
        <meshStandardMaterial color={colors.boatmanBody} />
      </mesh>
      <mesh position={[0, bodyHeight * 0.95, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[collider.r * 0.95, 0.07, 8, 20]} />
        <meshStandardMaterial color={colors.boatmanDetail} />
      </mesh>
      <mesh position={[0, collider.h - 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.62, 0.06, 16]} />
        <meshStandardMaterial color={colors.boatmanDetail} />
      </mesh>
      <mesh position={[0, collider.h + 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.38, 0.3, 14]} />
        <meshStandardMaterial color={colors.boatmanDetail} />
      </mesh>
      <mesh position={[0, bodyHeight * 0.6, collider.r * 0.95]} castShadow>
        <sphereGeometry args={[0.1, 10, 8]} />
        <meshStandardMaterial color={colors.boatmanDetail} />
      </mesh>
    </group>
  )
}
