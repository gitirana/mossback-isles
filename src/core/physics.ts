import type { BoxCollider, CircleCollider, Planar, RectArea, Vec2, WalkableWorld } from './types'

const EPSILON = 1e-6
const RESOLVE_ITERATIONS = 4

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function dampFactor(rate: number, dt: number): number {
  return 1 - Math.exp(-rate * dt)
}

export function dampAngle(current: number, target: number, rate: number, dt: number): number {
  const twoPi = Math.PI * 2
  const diff = ((((target - current + Math.PI) % twoPi) + twoPi) % twoPi) - Math.PI
  return current + diff * dampFactor(rate, dt)
}

export function inputToWorld(move: Vec2, yawRad: number, out: Planar): Planar {
  const cos = Math.cos(yawRad)
  const sin = Math.sin(yawRad)
  out.x = cos * move.x - sin * move.y
  out.z = -sin * move.x - cos * move.y
  return out
}

export function dampVelocity(
  velocity: Planar,
  target: Planar,
  accelerationRate: number,
  decelerationRate: number,
  stopEpsilon: number,
  dt: number,
): void {
  const hasInput = target.x !== 0 || target.z !== 0
  const factor = dampFactor(hasInput ? accelerationRate : decelerationRate, dt)
  velocity.x += (target.x - velocity.x) * factor
  velocity.z += (target.z - velocity.z) * factor
  if (!hasInput && Math.hypot(velocity.x, velocity.z) < stopEpsilon) {
    velocity.x = 0
    velocity.z = 0
  }
}

function pushOutOfCircle(pos: Planar, radius: number, circle: CircleCollider): void {
  const dx = pos.x - circle.x
  const dz = pos.z - circle.z
  const distance = Math.hypot(dx, dz)
  const minDistance = circle.r + radius
  if (distance >= minDistance) return
  if (distance < EPSILON) {
    pos.x = circle.x + minDistance
    return
  }
  pos.x = circle.x + (dx / distance) * minDistance
  pos.z = circle.z + (dz / distance) * minDistance
}

function pushOutOfBox(pos: Planar, radius: number, box: BoxCollider): void {
  const halfW = box.w / 2
  const halfD = box.d / 2
  const nearestX = clamp(pos.x, box.x - halfW, box.x + halfW)
  const nearestZ = clamp(pos.z, box.z - halfD, box.z + halfD)
  const dx = pos.x - nearestX
  const dz = pos.z - nearestZ
  const distance = Math.hypot(dx, dz)

  if (distance >= radius) return

  if (distance > EPSILON) {
    pos.x = nearestX + (dx / distance) * radius
    pos.z = nearestZ + (dz / distance) * radius
    return
  }

  const toLeft = pos.x - (box.x - halfW)
  const toRight = box.x + halfW - pos.x
  const toFront = pos.z - (box.z - halfD)
  const toBack = box.z + halfD - pos.z
  const smallest = Math.min(toLeft, toRight, toFront, toBack)
  if (smallest === toLeft) pos.x = box.x - halfW - radius
  else if (smallest === toRight) pos.x = box.x + halfW + radius
  else if (smallest === toFront) pos.z = box.z - halfD - radius
  else pos.z = box.z + halfD + radius
}

function shrinkRect(rect: RectArea, radius: number) {
  return {
    minX: rect.x - rect.w / 2 + radius,
    maxX: rect.x + rect.w / 2 - radius,
    minZ: rect.z - rect.d / 2 + radius,
    maxZ: rect.z + rect.d / 2 - radius,
  }
}

function constrainToWalkable(pos: Planar, radius: number, world: WalkableWorld): void {
  const limit = world.islandRadius - radius
  const fromCenter = Math.hypot(pos.x, pos.z)
  const insideIsland = fromCenter <= limit

  const rect = shrinkRect(world.pier, radius)
  const insidePier =
    pos.x >= rect.minX && pos.x <= rect.maxX && pos.z >= rect.minZ && pos.z <= rect.maxZ

  if (insideIsland || insidePier) return

  const scale = fromCenter > EPSILON ? limit / fromCenter : 0
  const islandX = pos.x * scale
  const islandZ = pos.z * scale
  const pierX = clamp(pos.x, rect.minX, rect.maxX)
  const pierZ = clamp(pos.z, rect.minZ, rect.maxZ)

  const islandDistance = Math.hypot(pos.x - islandX, pos.z - islandZ)
  const pierDistance = Math.hypot(pos.x - pierX, pos.z - pierZ)

  if (islandDistance <= pierDistance) {
    pos.x = islandX
    pos.z = islandZ
  } else {
    pos.x = pierX
    pos.z = pierZ
  }
}

export function resolveCollisions(pos: Planar, radius: number, world: WalkableWorld): void {
  for (let i = 0; i < RESOLVE_ITERATIONS; i += 1) {
    for (const circle of world.circles) pushOutOfCircle(pos, radius, circle)
    for (const box of world.boxes) pushOutOfBox(pos, radius, box)
    constrainToWalkable(pos, radius, world)
  }
}
