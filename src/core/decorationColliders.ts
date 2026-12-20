import { walkableWorld } from './config'
import { getDecoration } from './data'
import { cellCenter } from './decorationGrid'
import { useGameStore } from './gameState'
import type { BoxCollider, CircleCollider, PlacedDecoration, WalkableWorld } from './types'

const QUARTER_TURN = Math.PI / 2

const dynamicCircles: CircleCollider[] = []
const dynamicBoxes: BoxCollider[] = []
const circles: CircleCollider[] = [...walkableWorld.circles]
const boxes: BoxCollider[] = [...walkableWorld.boxes]
const staticCircleCount = circles.length
const staticBoxCount = boxes.length

export const collisionWorld: WalkableWorld = {
  areas: walkableWorld.areas,
  circles,
  boxes,
}

function rebuild(placed: readonly PlacedDecoration[]): void {
  dynamicCircles.length = 0
  dynamicBoxes.length = 0
  for (const item of placed) {
    const def = getDecoration(item.id)
    if (!def.blocksMovement) continue
    const x = cellCenter(item.gridX)
    const z = cellCenter(item.gridZ)
    const footprint = def.footprint
    if (footprint.kind === 'circle') {
      dynamicCircles.push({ id: item.uid, kind: 'decoration', x, z, r: footprint.r, h: footprint.h })
      continue
    }
    const quarters = ((Math.round(item.rotationY / QUARTER_TURN) % 4) + 4) % 4
    const swapped = quarters % 2 === 1
    dynamicBoxes.push({
      id: item.uid,
      kind: 'decoration',
      x,
      z,
      w: swapped ? footprint.d : footprint.w,
      d: swapped ? footprint.w : footprint.d,
      h: footprint.h,
    })
  }
  circles.length = staticCircleCount
  boxes.length = staticBoxCount
  circles.push(...dynamicCircles)
  boxes.push(...dynamicBoxes)
}

rebuild(useGameStore.getState().placedDecorations)

useGameStore.subscribe((state, previous) => {
  if (state.placedDecorations !== previous.placedDecorations) rebuild(state.placedDecorations)
})
