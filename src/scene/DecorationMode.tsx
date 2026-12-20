import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'
import type { Group } from 'three'
import { config } from '../core/config'
import { decorationsData, getDecoration } from '../core/data'
import { cellCenter, CELL_SIZE, isCursorInBounds } from '../core/decorationGrid'
import { decorationCellStatus, useGameStore } from '../core/gameState'
import { input } from '../core/input'
import { dampAngle, dampFactor, inputToWorld } from '../core/physics'
import type { Planar } from '../core/types'
import { DecorationModel } from './DecorationModels'

const { grid } = decorationsData
const { groundY } = config.island
const cameraYaw = (config.camera.yawDeg * Math.PI) / 180
const RELEASE_GAP_MS = 70
const RING_LIFT = 0.025
const RING_FILL = CELL_SIZE * 0.94
const RING_BORDER = 0.07
const ROTATE_FOLLOW_RATE = 18
const PULSE_SPEED = 5
const PULSE_AMOUNT = 0.025
const BOB_SPEED = 3
const BOB_AMOUNT = 0.02

function CursorController() {
  const cooldown = useRef(0)
  const world = useRef<Planar>({ x: 0, z: 0 })

  useFrame((_, delta) => {
    const store = useGameStore.getState()
    if (!store.isDecorating) {
      cooldown.current = 0
      return
    }
    cooldown.current = Math.max(cooldown.current - delta * 1000, 0)
    const direction = inputToWorld(input.state.move, cameraYaw, world.current)
    if (Math.hypot(direction.x, direction.z) < grid.cursorStickThreshold) {
      cooldown.current = Math.min(cooldown.current, RELEASE_GAP_MS)
      return
    }
    if (cooldown.current > 0) return

    let stepX = 0
    let stepZ = 0
    if (Math.abs(direction.x) >= Math.abs(direction.z)) stepX = Math.sign(direction.x)
    else stepZ = Math.sign(direction.z)

    const { gridX, gridZ } = store.decorationCursor
    const nextX = gridX + stepX
    const nextZ = gridZ + stepZ
    if (!isCursorInBounds(nextX, nextZ)) return
    store.setDecorationCursor(nextX, nextZ)
    cooldown.current = grid.cursorCooldownMs
  })

  return null
}

function ringColor(status: ReturnType<typeof decorationCellStatus>): string {
  if (status === 'valid') return grid.ringColors.valid
  if (status === 'occupied') return grid.ringColors.occupied
  return grid.ringColors.invalid
}

function RingEdge({ x, z, w, d, color }: { x: number; z: number; w: number; d: number; color: string }) {
  return (
    <mesh position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial color={color} toneMapped={false} depthWrite={false} />
    </mesh>
  )
}

function CursorVisual() {
  const selectedId = useGameStore((state) => state.selectedDecorationId)
  const status = useGameStore(decorationCellStatus)
  const groupRef = useRef<Group>(null)
  const bodyRef = useRef<Group>(null)
  const ringRef = useRef<Group>(null)
  const color = ringColor(status)
  const def = getDecoration(selectedId)

  useLayoutEffect(() => {
    const store = useGameStore.getState()
    groupRef.current?.position.set(
      cellCenter(store.decorationCursor.gridX),
      groundY,
      cellCenter(store.decorationCursor.gridZ),
    )
    if (bodyRef.current) bodyRef.current.rotation.y = store.decorationRotation
  }, [])

  useFrame((frame, delta) => {
    const group = groupRef.current
    const body = bodyRef.current
    const ring = ringRef.current
    if (!group || !body || !ring) return
    const dt = Math.min(delta, config.player.maxDelta)
    const store = useGameStore.getState()
    const follow = dampFactor(grid.cursorFollowRate, dt)
    group.position.x += (cellCenter(store.decorationCursor.gridX) - group.position.x) * follow
    group.position.z += (cellCenter(store.decorationCursor.gridZ) - group.position.z) * follow
    body.rotation.y = dampAngle(body.rotation.y, store.decorationRotation, ROTATE_FOLLOW_RATE, dt)
    body.position.y = BOB_AMOUNT + Math.sin(frame.clock.elapsedTime * BOB_SPEED) * BOB_AMOUNT
    ring.scale.setScalar(1 + Math.sin(frame.clock.elapsedTime * PULSE_SPEED) * PULSE_AMOUNT)
  })

  const half = RING_FILL / 2
  return (
    <group ref={groupRef}>
      <group ref={ringRef} position={[0, RING_LIFT, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[RING_FILL, RING_FILL]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.28}
            toneMapped={false}
            depthWrite={false}
          />
        </mesh>
        <RingEdge x={0} z={-half} w={RING_FILL} d={RING_BORDER} color={color} />
        <RingEdge x={0} z={half} w={RING_FILL} d={RING_BORDER} color={color} />
        <RingEdge x={-half} z={0} w={RING_BORDER} d={RING_FILL} color={color} />
        <RingEdge x={half} z={0} w={RING_BORDER} d={RING_FILL} color={color} />
      </group>
      <group ref={bodyRef}>
        {status !== 'occupied' && (
          <DecorationModel def={def} ghost={{ opacity: grid.ghostOpacity, tint: color }} />
        )}
      </group>
    </group>
  )
}

export function DecorationMode() {
  const isDecorating = useGameStore((state) => state.isDecorating)
  return (
    <>
      <CursorController />
      {isDecorating && <CursorVisual />}
    </>
  )
}
