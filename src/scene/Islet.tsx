import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { config, getIslandBox, getIslandCircle, islands } from '../core/config'
import { useGameStore } from '../core/gameState'
import { dampAngle } from '../core/physics'
import type { BoxCollider, CircleCollider } from '../core/types'
import { IslandGround, Rock, Tree } from './Props'
import { useWaterReveal } from './useRestoreProgress'

const { island, colors } = config
const { groundY } = island
const { islet1, trough, gate } = islands

function TroughSegment({ box }: { box: BoxCollider }) {
  const waterRef = useWaterReveal(trough.fillRate)
  const innerWidth = box.d - trough.wallThickness * 2
  return (
    <group position={[box.x, groundY, box.z]}>
      <mesh position={[0, trough.floorThickness / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[box.w, trough.floorThickness, box.d]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, trough.wallHeight / 2, side * (box.d / 2 - trough.wallThickness / 2)]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[box.w, trough.wallHeight, trough.wallThickness]} />
          <meshStandardMaterial color={colors.fountainBasin} flatShading />
        </mesh>
      ))}
      <group ref={waterRef} position={[0, trough.floorThickness, 0]}>
        <mesh position={[0, trough.waterHeight / 2, 0]} receiveShadow>
          <boxGeometry args={[box.w - 0.02, trough.waterHeight, innerWidth - 0.02]} />
          <meshStandardMaterial color={colors.water} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function Trough() {
  const segments = trough.segments.map((id) => getIslandBox(id))
  const zLine = segments[0]?.z ?? 0
  const pillarHeight = groundY + 1.4
  return (
    <>
      {segments.map((box) => (
        <TroughSegment key={box.id} box={box} />
      ))}
      {trough.pillarXs.map((x) => (
        <mesh key={x} position={[x, groundY - pillarHeight / 2 + 0.05, zLine]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, pillarHeight, 8]} />
          <meshStandardMaterial color={colors.pier} flatShading />
        </mesh>
      ))}
    </>
  )
}

function Spring({ collider }: { collider: CircleCollider }) {
  const waterRef = useWaterReveal(trough.fillRate)
  const inner = collider.r * 0.76
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, collider.h / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[collider.r * 0.92, collider.r, collider.h, 12]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      <mesh position={[0, collider.h + 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[inner, inner, 0.04, 16]} />
        <meshStandardMaterial color={colors.rock} roughness={1} flatShading />
      </mesh>
      <group ref={waterRef} position={[0, collider.h, 0]}>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[inner * 0.92, inner * 0.92, 0.12, 16]} />
          <meshStandardMaterial color={colors.water} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function GateValve() {
  const box = getIslandBox(gate.colliderId)
  const handRef = useRef<Group>(null)
  const angle = useRef((useGameStore.getState().gateStep * Math.PI) / 2)

  useFrame((_, delta) => {
    const hand = handRef.current
    if (!hand) return
    const dt = Math.min(delta, config.player.maxDelta)
    const target = (useGameStore.getState().gateStep * Math.PI) / 2
    angle.current = dampAngle(angle.current, target, gate.turnRate, dt)
    hand.rotation.y = angle.current
  })

  const slabTop = box.h + 0.06
  return (
    <group position={[box.x, groundY, box.z]}>
      <mesh position={[0, box.h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[box.w, box.h, box.d]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
      <mesh position={[0, box.h + 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[box.w + 0.12, 0.06, box.d + 0.12]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      <mesh position={[box.w / 2 - 0.12, slabTop + 0.1, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.1, 0.22, 4]} />
        <meshStandardMaterial color={colors.uiAccent} flatShading />
      </mesh>
      <group position={[0, slabTop, 0]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 0.14, 12]} />
          <meshStandardMaterial color={colors.fountainCore} flatShading />
        </mesh>
        <group ref={handRef} position={[0, 0.2, 0]}>
          <mesh position={[-0.24, 0, 0]} castShadow>
            <boxGeometry args={[0.48, 0.1, 0.14]} />
            <meshStandardMaterial color={colors.pier} flatShading />
          </mesh>
          <mesh position={[-0.5, 0, 0]} castShadow>
            <sphereGeometry args={[0.13, 12, 8]} />
            <meshStandardMaterial color={colors.uiAccent} />
          </mesh>
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.14, 10]} />
            <meshStandardMaterial color={colors.pier} flatShading />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function NotePedestal({ box }: { box: BoxCollider }) {
  const markerRef = useRef<Group>(null)

  useFrame((state, delta) => {
    const marker = markerRef.current
    if (!marker) return
    const unread = !useGameStore.getState().readNote1
    marker.visible = unread
    if (!unread) return
    marker.position.y = box.h + 0.75 + Math.sin(state.clock.elapsedTime * 2.2) * 0.08
    marker.rotation.y += Math.min(delta, config.player.maxDelta) * 1.6
  })

  return (
    <group position={[box.x, groundY, box.z]}>
      <mesh position={[0, box.h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[box.w, box.h, box.d]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
      <mesh position={[0, box.h + 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[box.w + 0.12, 0.06, box.d + 0.12]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      <group position={[0, box.h + 0.1, 0]} rotation={[-0.3, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.03, 0.66]} />
          <meshStandardMaterial color={colors.noteSheet} />
        </mesh>
        <mesh position={[0, 0.02, 0.24]}>
          <boxGeometry args={[0.52, 0.015, 0.08]} />
          <meshStandardMaterial color={colors.uiAccent} />
        </mesh>
        <mesh position={[0.14, 0.04, -0.12]} castShadow>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={colors.uiAccent} />
        </mesh>
      </group>
      <group ref={markerRef} position={[0, box.h + 0.75, 0]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial color={colors.uiAccent} flatShading />
        </mesh>
      </group>
    </group>
  )
}

export function Islet1() {
  const trees = islands.colliders.circles.filter((collider) => collider.kind === 'tree')
  const rocks = islands.colliders.circles.filter((collider) => collider.kind === 'rock')
  return (
    <group>
      <IslandGround
        x={islet1.x}
        z={islet1.z}
        radius={islet1.radius}
        rimWidth={islet1.rimWidth}
        segments={islet1.segments}
      />
      {trees.map((collider) => (
        <Tree key={collider.id} collider={collider} />
      ))}
      {rocks.map((collider) => (
        <Rock key={collider.id} collider={collider} />
      ))}
      <Spring collider={getIslandCircle('spring')} />
      <Trough />
      <GateValve />
      <NotePedestal box={getIslandBox('note-pedestal')} />
    </group>
  )
}
