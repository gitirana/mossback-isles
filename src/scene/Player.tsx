import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { RefObject } from 'react'
import type { Group } from 'three'
import { config } from '../core/config'
import { collisionWorld } from '../core/decorationColliders'
import { isInputLocked, openGates, useGameStore } from '../core/gameState'
import { input } from '../core/input'
import {
  dampAngle,
  dampVelocity,
  inputToWorld,
  resolveCollisions,
} from '../core/physics'
import { playerTransform } from '../core/playerTransform'
import type { Planar, Vec2 } from '../core/types'

const { player, camera, island, colors } = config
const cameraYaw = (camera.yawDeg * Math.PI) / 180
const capsuleLength = Math.max(player.height - player.radius * 2, 0.01)
const INPUT_FACING_THRESHOLD = 0.1
const NO_MOVE: Vec2 = { x: 0, y: 0 }

interface PlayerProps {
  playerRef: RefObject<Group | null>
}

export function Player({ playerRef }: PlayerProps) {
  const bodyRef = useRef<Group>(null)
  const position = useRef<Planar>({ x: player.start.x, z: player.start.z })
  const velocity = useRef<Planar>({ x: 0, z: 0 })
  const direction = useRef<Planar>({ x: 0, z: 0 })
  const target = useRef<Planar>({ x: 0, z: 0 })
  const next = useRef<Planar>({ x: 0, z: 0 })
  const heading = useRef(0)

  useFrame((_, delta) => {
    const root = playerRef.current
    const body = bodyRef.current
    if (!root || !body) return

    const dt = Math.min(delta, player.maxDelta)
    input.update()
    if (dt <= 0) return

    const pos = position.current
    const vel = velocity.current
    const dir = direction.current
    const tgt = target.current
    const nxt = next.current

    const state = useGameStore.getState()
    const locked = isInputLocked(state) || state.isDecorating
    inputToWorld(locked ? NO_MOVE : input.state.move, cameraYaw, dir)
    tgt.x = dir.x * player.maxSpeed
    tgt.z = dir.z * player.maxSpeed

    dampVelocity(
      vel,
      tgt,
      player.accelerationRate,
      player.decelerationRate,
      player.stopEpsilon,
      dt,
    )

    nxt.x = pos.x + vel.x * dt
    nxt.z = pos.z + vel.z * dt
    resolveCollisions(nxt, player.radius, collisionWorld, openGates(state))

    vel.x = (nxt.x - pos.x) / dt
    vel.z = (nxt.z - pos.z) / dt
    pos.x = nxt.x
    pos.z = nxt.z

    if (Math.hypot(dir.x, dir.z) > INPUT_FACING_THRESHOLD) {
      heading.current = dampAngle(
        heading.current,
        Math.atan2(dir.x, dir.z),
        player.rotationRate,
        dt,
      )
    }

    playerTransform.x = pos.x
    playerTransform.z = pos.z
    playerTransform.heading = heading.current

    root.position.set(pos.x, island.groundY, pos.z)
    body.rotation.y = heading.current
  })

  return (
    <group
      ref={playerRef}
      position={[player.start.x, island.groundY, player.start.z]}
    >
      <group ref={bodyRef}>
        <mesh position={[0, player.height / 2, 0]} castShadow>
          <capsuleGeometry args={[player.radius, capsuleLength, 8, 16]} />
          <meshStandardMaterial color={colors.playerTunic} />
        </mesh>
        <mesh position={[0, player.height * 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[player.radius * 1.02, 0.05, 8, 20]} />
          <meshStandardMaterial color={colors.playerDetail} />
        </mesh>
        <mesh position={[0, player.height * 0.58, -player.radius - 0.1]} castShadow>
          <boxGeometry args={[0.45, 0.5, 0.25]} />
          <meshStandardMaterial color={colors.playerBackpack} />
        </mesh>
        <mesh position={[0, player.height * 0.7, player.radius * 0.95]} castShadow>
          <sphereGeometry args={[0.11, 12, 8]} />
          <meshStandardMaterial color={colors.playerDetail} />
        </mesh>
      </group>
    </group>
  )
}
