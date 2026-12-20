import { useRef } from 'react'
import type { Group } from 'three'
import { config, getIslandBox, getIslandCircle, islands } from '../core/config'
import { useGameStore } from '../core/gameState'
import type { BoxCollider, ChannelSegment, CircleCollider } from '../core/types'
import { useRestoreProgress } from './useRestoreProgress'

const { island, colors } = config
const { groundY } = island

const ROOF_HEIGHT = 2.3
const ROOF_TILT = 0.12
const STRIPE_COUNT = 7
const CHANNEL_THICKNESS = 0.03
const CHANNEL_BORDER = 0.18

function StallFrame({ collider }: { collider: BoxCollider }) {
  const halfW = collider.w / 2
  const halfD = collider.d / 2
  return (
    <>
      <mesh position={[0, 0.45, halfD - 0.35]} castShadow receiveShadow>
        <boxGeometry args={[collider.w, 0.9, 0.7]} />
        <meshStandardMaterial color={colors.binWood} flatShading />
      </mesh>
      <mesh position={[0, 0.93, halfD - 0.35]} castShadow receiveShadow>
        <boxGeometry args={[collider.w + 0.1, 0.08, 0.82]} />
        <meshStandardMaterial color={colors.binLid} flatShading />
      </mesh>
      <mesh position={[0, 0.95, -halfD + 0.05]} castShadow receiveShadow>
        <boxGeometry args={[collider.w - 0.2, 1.9, 0.08]} />
        <meshStandardMaterial color={colors.binWood} flatShading />
      </mesh>
      {[-1, 1].flatMap((sx) =>
        [-1, 1].map((sz) => (
          <mesh
            key={`${sx}-${sz}`}
            position={[sx * (halfW - 0.1), ROOF_HEIGHT / 2, sz * (halfD - 0.1)]}
            castShadow
          >
            <cylinderGeometry args={[0.07, 0.08, ROOF_HEIGHT, 7]} />
            <meshStandardMaterial color={colors.pier} flatShading />
          </mesh>
        )),
      )}
    </>
  )
}

function ClosedCover({ collider }: { collider: BoxCollider }) {
  const halfD = collider.d / 2
  return (
    <>
      <mesh position={[0, ROOF_HEIGHT + 0.04, 0]} rotation={[ROOF_TILT, 0, 0]} castShadow>
        <boxGeometry args={[collider.w + 0.3, 0.07, collider.d + 0.3]} />
        <meshStandardMaterial color={colors.canvas} />
      </mesh>
      <mesh position={[0, 1.5, halfD + 0.02]} castShadow>
        <boxGeometry args={[collider.w - 0.1, 1.15, 0.05]} />
        <meshStandardMaterial color={colors.canvas} />
      </mesh>
    </>
  )
}

function OpenAwning({ collider }: { collider: BoxCollider }) {
  const stripeWidth = (collider.w + 0.3) / STRIPE_COUNT
  return (
    <>
      <group position={[0, ROOF_HEIGHT + 0.04, 0]} rotation={[ROOF_TILT, 0, 0]}>
        {Array.from({ length: STRIPE_COUNT }, (_, i) => (
          <mesh
            key={i}
            position={[-(collider.w + 0.3) / 2 + stripeWidth * (i + 0.5), 0, 0]}
            castShadow
          >
            <boxGeometry args={[stripeWidth, 0.07, collider.d + 0.3]} />
            <meshStandardMaterial color={i % 2 === 0 ? colors.houseRoof : colors.canvas} />
          </mesh>
        ))}
      </group>
      {[
        { x: -0.9, color: colors.uiAccent },
        { x: 0, color: colors.grass },
        { x: 0.9, color: colors.canvas },
      ].map((sack) => (
        <mesh
          key={sack.x}
          position={[sack.x, 1.2, collider.d / 2 - 0.35]}
          castShadow
        >
          <cylinderGeometry args={[0.2, 0.26, 0.42, 8]} />
          <meshStandardMaterial color={sack.color} flatShading />
        </mesh>
      ))}
    </>
  )
}

function SeedSeller({ collider }: { collider: CircleCollider }) {
  const bodyHeight = 1.0
  return (
    <group position={[collider.x, groundY, collider.z]} rotation={[0, 1.0, 0]}>
      <mesh position={[0, bodyHeight / 2 + collider.r * 0.6, 0]} castShadow>
        <capsuleGeometry args={[collider.r, bodyHeight - collider.r * 0.4, 8, 16]} />
        <meshStandardMaterial color={colors.sellerBody} />
      </mesh>
      <mesh position={[0, bodyHeight * 0.95, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[collider.r * 0.95, 0.07, 8, 20]} />
        <meshStandardMaterial color={colors.sellerDetail} />
      </mesh>
      <mesh position={[0, collider.h - 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.05, 18]} />
        <meshStandardMaterial color={colors.sellerDetail} />
      </mesh>
      <mesh position={[0, collider.h + 0.1, 0]} castShadow>
        <coneGeometry args={[0.34, 0.42, 12]} />
        <meshStandardMaterial color={colors.sellerDetail} flatShading />
      </mesh>
      <mesh position={[0, bodyHeight * 0.55, -collider.r - 0.08]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.2]} />
        <meshStandardMaterial color={colors.canvas} />
      </mesh>
    </group>
  )
}

export function Stall() {
  const restored = useGameStore((state) => state.aqueduct1Restored)
  const collider = getIslandBox('stall')
  return (
    <>
      <group position={[collider.x, groundY, collider.z]}>
        <StallFrame collider={collider} />
        {restored ? <OpenAwning collider={collider} /> : <ClosedCover collider={collider} />}
      </group>
      {restored && <SeedSeller collider={getIslandCircle('seed-seller')} />}
    </>
  )
}

function ChannelPiece({ segment }: { segment: ChannelSegment }) {
  const dx = segment.x2 - segment.x1
  const dz = segment.z2 - segment.z1
  const length = Math.hypot(dx, dz)
  const centerX = (segment.x1 + segment.x2) / 2
  const centerZ = (segment.z1 + segment.z2) / 2
  const angle = -Math.atan2(dz, dx)
  return (
    <group position={[centerX, groundY, centerZ]} rotation={[0, angle, 0]}>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[length + CHANNEL_BORDER, 0.024, segment.w + CHANNEL_BORDER]} />
        <meshStandardMaterial color={colors.gardenSoilWet} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.012 + CHANNEL_THICKNESS / 2, 0]} receiveShadow>
        <boxGeometry args={[length, CHANNEL_THICKNESS, segment.w]} />
        <meshStandardMaterial color={colors.water} roughness={0.3} />
      </mesh>
    </group>
  )
}

export function WaterChannels() {
  const groupRef = useRef<Group>(null)
  useRestoreProgress(islands.trough.fillRate, (progress) => {
    const group = groupRef.current
    if (!group) return
    group.visible = progress > 0.6
  })
  return (
    <group ref={groupRef} visible={false}>
      {islands.channels.map((segment) => (
        <ChannelPiece key={`${segment.x1}-${segment.z1}-${segment.x2}-${segment.z2}`} segment={segment} />
      ))}
    </group>
  )
}
