import { useRef } from 'react'
import type { Group } from 'three'
import { config, getIslandBox, islands } from '../core/config'
import { smoothstep, useRestoreProgress } from './useRestoreProgress'

const { island, colors } = config
const { groundY } = island
const { islet1, westBridge, rootBridge } = islands

const DECK_THICKNESS = 0.25
const DECK_TOP = groundY - 0.04
const LAND_MARGIN = 0.2
const MIN_SCALE = 0.001

function isOverLand(x: number, z: number): boolean {
  const onCentral = Math.hypot(x, z) < island.radius - LAND_MARGIN
  const onIslet = Math.hypot(x - islet1.x, z - islet1.z) < islet1.radius - LAND_MARGIN
  return onCentral || onIslet
}

export function WestBridge() {
  const { postCount } = westBridge
  const span = westBridge.w - 0.8
  const posts: { x: number; z: number }[] = []
  for (let i = 0; i < postCount; i += 1) {
    const x = westBridge.x - westBridge.w / 2 + 0.4 + (i * span) / (postCount - 1)
    for (const side of [-1, 1]) {
      const z = westBridge.z + side * (westBridge.d / 2 - 0.12)
      if (!isOverLand(x, z)) posts.push({ x, z })
    }
  }
  return (
    <>
      <mesh
        position={[westBridge.x, DECK_TOP - DECK_THICKNESS / 2, westBridge.z]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[westBridge.w, DECK_THICKNESS, westBridge.d]} />
        <meshStandardMaterial color={colors.pier} />
      </mesh>
      {posts.map((post) => (
        <mesh key={`${post.x}-${post.z}`} position={[post.x, groundY - 0.55, post.z]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 1.7, 8]} />
          <meshStandardMaterial color={colors.pier} flatShading />
        </mesh>
      ))}
    </>
  )
}

function Plank({ index, length }: { index: number; length: number }) {
  const z = -(index + 0.5) * length
  const offsetX = Math.sin(index * 2.3) * 0.06
  const twist = Math.sin(index * 1.7) * 0.04
  const mossy = index % 3 === 1
  return (
    <group position={[offsetX, 0, z]} rotation={[0, twist, 0]}>
      <mesh position={[0, DECK_TOP - 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[rootBridge.w, 0.1, length * 0.88]} />
        <meshStandardMaterial color={colors.pier} flatShading />
      </mesh>
      {mossy && (
        <mesh position={[Math.sin(index * 3.1) * 0.35, DECK_TOP + 0.02, 0]} receiveShadow>
          <boxGeometry args={[rootBridge.w * 0.5, 0.05, length * 0.6]} />
          <meshStandardMaterial color={colors.grass} flatShading />
        </mesh>
      )}
    </group>
  )
}

function SideRoot({ side }: { side: number }) {
  const pieces = 6
  const length = rootBridge.d / pieces
  return (
    <>
      {Array.from({ length: pieces }, (_, i) => {
        const z = -(i + 0.5) * length
        const radius = 0.14 + Math.sin(i * 1.9 + side) * 0.03
        const y = DECK_TOP + 0.04 + Math.sin(i * 1.3 + side) * 0.05
        return (
          <group key={i} position={[side * (rootBridge.w / 2), y, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[radius, radius * 1.15, length + 0.25, 7]} />
              <meshStandardMaterial color={colors.pier} flatShading />
            </mesh>
            {i % 2 === 0 && (
              <mesh position={[0, radius * 0.7, 0]} scale={[1, 0.5, 1.8]} castShadow>
                <sphereGeometry args={[radius * 1.1, 8, 6]} />
                <meshStandardMaterial color={colors.grass} flatShading />
              </mesh>
            )}
          </group>
        )
      })}
    </>
  )
}

function SupportRoot({ x, z }: { x: number; z: number }) {
  const height = DECK_TOP + 1.6
  return (
    <mesh position={[x, DECK_TOP - 0.1 - height / 2 + 0.1, z]} castShadow>
      <cylinderGeometry args={[0.12, 0.22, height, 7]} />
      <meshStandardMaterial color={colors.pier} flatShading />
    </mesh>
  )
}

function Island2Sign({ localZ }: { localZ: number }) {
  return (
    <group position={[0, DECK_TOP, localZ]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.07, 1.1, 7]} />
        <meshStandardMaterial color={colors.pier} flatShading />
      </mesh>
      <mesh position={[0, 1.0, 0.05]} rotation={[0, 0, 0.04]} castShadow>
        <boxGeometry args={[1.1, 0.42, 0.06]} />
        <meshStandardMaterial color={colors.canvas} />
      </mesh>
      <mesh position={[0, 0.84, 0.09]} castShadow>
        <boxGeometry args={[1.1, 0.06, 0.04]} />
        <meshStandardMaterial color={colors.uiAccent} />
      </mesh>
      <mesh position={[-0.36, 1.04, 0.1]}>
        <sphereGeometry args={[0.08, 10, 8]} />
        <meshStandardMaterial color={colors.grass} />
      </mesh>
    </group>
  )
}

export function RootBridge() {
  const groupRef = useRef<Group>(null)
  const startZ = rootBridge.z + rootBridge.d / 2
  const sign = getIslandBox(rootBridge.signId)
  const length = rootBridge.d / rootBridge.plankCount

  useRestoreProgress(rootBridge.growthRate, (progress) => {
    const group = groupRef.current
    if (!group) return
    const eased = smoothstep(progress)
    group.visible = progress > MIN_SCALE
    group.scale.set(1, 0.3 + 0.7 * eased, Math.max(eased, MIN_SCALE))
  })

  return (
    <group ref={groupRef} position={[rootBridge.x, 0, startZ]} visible={false}>
      {Array.from({ length: rootBridge.plankCount }, (_, i) => (
        <Plank key={i} index={i} length={length} />
      ))}
      <SideRoot side={-1} />
      <SideRoot side={1} />
      {[2, 6, 10, 14].flatMap((index) =>
        [-1, 1].map((side) => (
          <SupportRoot
            key={`${index}-${side}`}
            x={side * (rootBridge.w / 2 - 0.1)}
            z={-(index + 0.5) * length}
          />
        )),
      )}
      <Island2Sign localZ={sign.z - startZ} />
    </group>
  )
}
