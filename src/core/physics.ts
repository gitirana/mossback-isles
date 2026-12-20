import type { BoxCollider, CircleCollider, Planar, Vec2, WalkableArea, WalkableWorld } from './types'

const EPSILON = 1e-6
const RESOLVE_ITERATIONS = 4

export type GateSet = ReadonlySet<string>

export const NO_GATES: GateSet = new Set<string>()

const nearestPoint: Planar = { x: 0, z: 0 }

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

function isOpen(gate: string | undefined, gates: GateSet): boolean {
  return gate === undefined || gates.has(gate)
}

function nearestInArea(pos: Planar, radius: number, area: WalkableArea, out: Planar): number {
  if (area.kind === 'circle') {
    const limit = Math.max(area.r - radius, 0)
    const dx = pos.x - area.x
    const dz = pos.z - area.z
    const distance = Math.hypot(dx, dz)
    if (distance <= limit) {
      out.x = pos.x
      out.z = pos.z
      return 0
    }
    const scale = distance > EPSILON ? limit / distance : 0
    out.x = area.x + dx * scale
    out.z = area.z + dz * scale
    return distance - limit
  }
  const minX = area.x - area.w / 2 + radius
  const maxX = area.x + area.w / 2 - radius
  const minZ = area.z - area.d / 2 + radius
  const maxZ = area.z + area.d / 2 - radius
  out.x = clamp(pos.x, minX, maxX)
  out.z = clamp(pos.z, minZ, maxZ)
  return Math.hypot(pos.x - out.x, pos.z - out.z)
}

function constrainToWalkable(
  pos: Planar,
  radius: number,
  world: WalkableWorld,
  gates: GateSet,
): void {
  let bestDistance = Number.POSITIVE_INFINITY
  let bestX = pos.x
  let bestZ = pos.z
  for (const area of world.areas) {
    if (!isOpen(area.gate, gates)) continue
    const distance = nearestInArea(pos, radius, area, nearestPoint)
    if (distance <= 0) return
    if (distance < bestDistance) {
      bestDistance = distance
      bestX = nearestPoint.x
      bestZ = nearestPoint.z
    }
  }
  if (bestDistance < Number.POSITIVE_INFINITY) {
    pos.x = bestX
    pos.z = bestZ
  }
}

export function resolveCollisions(
  pos: Planar,
  radius: number,
  world: WalkableWorld,
  gates: GateSet = NO_GATES,
): void {
  for (let i = 0; i < RESOLVE_ITERATIONS; i += 1) {
    for (const circle of world.circles) {
      if (isOpen(circle.gate, gates)) pushOutOfCircle(pos, radius, circle)
    }
    for (const box of world.boxes) {
      if (isOpen(box.gate, gates)) pushOutOfBox(pos, radius, box)
    }
    constrainToWalkable(pos, radius, world, gates)
  }
}
