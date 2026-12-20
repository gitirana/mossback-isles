import { config, islands, plotLayout, walkableWorld } from './config'
import { decorationsData } from './data'
import type { CellStatus, ChannelSegment, DecorationDef, PlacedDecoration } from './types'

const { grid } = decorationsData

interface Rect {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface GridCell {
  gridX: number
  gridZ: number
}

export const CELL_SIZE = grid.cellSize

const START_SEARCH_RADIUS = 4
const TIE_BREAK = 0.001

export function cellCenter(index: number): number {
  return (index + 0.5) * CELL_SIZE
}

export function cellIndex(value: number): number {
  return Math.floor(value / CELL_SIZE)
}

function cellKey(gridX: number, gridZ: number): string {
  return `${gridX},${gridZ}`
}

function cellRect(gridX: number, gridZ: number): Rect {
  return {
    minX: gridX * CELL_SIZE,
    maxX: (gridX + 1) * CELL_SIZE,
    minZ: gridZ * CELL_SIZE,
    maxZ: (gridZ + 1) * CELL_SIZE,
  }
}

function circleHitsRect(x: number, z: number, radius: number, rect: Rect): boolean {
  const nearestX = Math.min(Math.max(x, rect.minX), rect.maxX)
  const nearestZ = Math.min(Math.max(z, rect.minZ), rect.maxZ)
  return Math.hypot(x - nearestX, z - nearestZ) < radius
}

function boxHitsRect(x: number, z: number, w: number, d: number, margin: number, rect: Rect): boolean {
  return (
    x - w / 2 - margin < rect.maxX &&
    x + w / 2 + margin > rect.minX &&
    z - d / 2 - margin < rect.maxZ &&
    z + d / 2 + margin > rect.minZ
  )
}

function segmentHitsRect(
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  halfWidth: number,
  rect: Rect,
): boolean {
  const length = Math.hypot(x2 - x1, z2 - z1)
  const steps = Math.max(Math.ceil(length / 0.1), 1)
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    if (circleHitsRect(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, halfWidth, rect)) return true
  }
  return false
}

function cornersInsideIsland(rect: Rect): boolean {
  const limit = config.island.radius - grid.edgeMargin
  return (
    Math.hypot(rect.minX, rect.minZ) <= limit &&
    Math.hypot(rect.minX, rect.maxZ) <= limit &&
    Math.hypot(rect.maxX, rect.minZ) <= limit &&
    Math.hypot(rect.maxX, rect.maxZ) <= limit
  )
}

function hitsFixedStructure(rect: Rect): boolean {
  const { clearance } = grid
  for (const circle of walkableWorld.circles) {
    if (circleHitsRect(circle.x, circle.z, circle.r + clearance, rect)) return true
  }
  for (const box of walkableWorld.boxes) {
    if (boxHitsRect(box.x, box.z, box.w, box.d, clearance, rect)) return true
  }
  for (const area of walkableWorld.areas) {
    if (area.kind === 'rect' && boxHitsRect(area.x, area.z, area.w, area.d, clearance, rect)) {
      return true
    }
  }
  if (boxHitsRect(config.garden.x, config.garden.z, config.garden.w, config.garden.d, clearance, rect)) {
    return true
  }
  for (const plot of plotLayout) {
    if (boxHitsRect(plot.x, plot.z, plot.w, plot.d, clearance, rect)) return true
  }
  return false
}

function buildFreeCells(channels: readonly ChannelSegment[]): Set<string> {
  const free = new Set<string>()
  const reach = Math.ceil(config.island.radius / CELL_SIZE) + 1
  for (let gridX = -reach; gridX <= reach; gridX += 1) {
    for (let gridZ = -reach; gridZ <= reach; gridZ += 1) {
      const rect = cellRect(gridX, gridZ)
      if (!cornersInsideIsland(rect)) continue
      if (hitsFixedStructure(rect)) continue
      const onChannel = channels.some((channel) =>
        segmentHitsRect(
          channel.x1,
          channel.z1,
          channel.x2,
          channel.z2,
          channel.w / 2 + grid.clearance,
          rect,
        ),
      )
      if (onChannel) continue
      free.add(cellKey(gridX, gridZ))
    }
  }
  return free
}

const freeCells = buildFreeCells(islands.channels)

export function isCellBuildable(gridX: number, gridZ: number): boolean {
  return freeCells.has(cellKey(gridX, gridZ))
}

export function isCursorInBounds(gridX: number, gridZ: number): boolean {
  return Math.hypot(cellCenter(gridX), cellCenter(gridZ)) <= config.island.radius
}

export function findPlacedAt(
  placed: readonly PlacedDecoration[],
  gridX: number,
  gridZ: number,
): PlacedDecoration | undefined {
  return placed.find((item) => item.gridX === gridX && item.gridZ === gridZ)
}

function playerBlocksCell(
  gridX: number,
  gridZ: number,
  playerX: number,
  playerZ: number,
  blocksMovement: boolean,
): boolean {
  const rect = cellRect(gridX, gridZ)
  if (blocksMovement) return circleHitsRect(playerX, playerZ, config.player.radius, rect)
  return playerX >= rect.minX && playerX <= rect.maxX && playerZ >= rect.minZ && playerZ <= rect.maxZ
}

export function evaluateCell(
  gridX: number,
  gridZ: number,
  placed: readonly PlacedDecoration[],
  stock: number,
  def: DecorationDef,
  playerX: number,
  playerZ: number,
): CellStatus {
  if (findPlacedAt(placed, gridX, gridZ)) return 'occupied'
  if (!isCellBuildable(gridX, gridZ)) return 'invalid'
  if (playerBlocksCell(gridX, gridZ, playerX, playerZ, def.blocksMovement)) return 'invalid'
  if (stock <= 0) return 'noStock'
  return 'valid'
}

export function findStartCell(
  playerX: number,
  playerZ: number,
  heading: number,
  placed: readonly PlacedDecoration[],
  def: DecorationDef,
): GridCell {
  const frontX = playerX + Math.sin(heading) * CELL_SIZE
  const frontZ = playerZ + Math.cos(heading) * CELL_SIZE
  const baseX = cellIndex(frontX)
  const baseZ = cellIndex(frontZ)
  let best: GridCell | null = null
  let bestDistance = Number.POSITIVE_INFINITY
  for (let dx = -START_SEARCH_RADIUS; dx <= START_SEARCH_RADIUS; dx += 1) {
    for (let dz = -START_SEARCH_RADIUS; dz <= START_SEARCH_RADIUS; dz += 1) {
      const gridX = baseX + dx
      const gridZ = baseZ + dz
      if (findPlacedAt(placed, gridX, gridZ)) continue
      if (!isCellBuildable(gridX, gridZ)) continue
      if (playerBlocksCell(gridX, gridZ, playerX, playerZ, def.blocksMovement)) continue
      const offBase = dx !== 0 || dz !== 0 ? TIE_BREAK : 0
      const distance = Math.hypot(cellCenter(gridX) - frontX, cellCenter(gridZ) - frontZ) + offBase
      if (distance < bestDistance) {
        bestDistance = distance
        best = { gridX, gridZ }
      }
    }
  }
  return best ?? { gridX: baseX, gridZ: baseZ }
}
