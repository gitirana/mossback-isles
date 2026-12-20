import raw from '../data/config.json'
import rawIslands from '../data/islands.json'
import rawLighting from '../data/lighting.json'
import type {
  BoxCollider,
  CircleCollider,
  GameConfig,
  IslandsConfig,
  PlotLayout,
  WalkableArea,
  WalkableWorld,
} from './types'

export const config: GameConfig = raw
export const islands: IslandsConfig = rawIslands

export const GATE_AQUEDUCT_1 = 'aqueduct1'

const areas: WalkableArea[] = [
  { kind: 'circle', x: 0, z: 0, r: config.island.radius },
  { kind: 'rect', x: config.pier.x, z: config.pier.z, w: config.pier.w, d: config.pier.d },
  {
    kind: 'rect',
    x: islands.westBridge.x,
    z: islands.westBridge.z,
    w: islands.westBridge.w,
    d: islands.westBridge.d,
  },
  { kind: 'circle', x: islands.islet1.x, z: islands.islet1.z, r: islands.islet1.radius },
  {
    kind: 'rect',
    x: islands.rootBridge.x,
    z: islands.rootBridge.z,
    w: islands.rootBridge.w,
    d: islands.rootBridge.d,
    gate: islands.rootBridge.gate,
  },
]

const lanternColliders: CircleCollider[] = rawLighting.lantern.items.map((item) => ({
  id: `lantern-${item.id}`,
  kind: 'lantern',
  x: item.x,
  z: item.z,
  r: rawLighting.lantern.colliderRadius,
  h: rawLighting.lantern.poleHeight,
}))

export const walkableWorld: WalkableWorld = {
  areas,
  circles: [...config.colliders.circles, ...islands.colliders.circles, ...lanternColliders],
  boxes: [...config.colliders.boxes, ...islands.colliders.boxes],
}

export function getIslandBox(id: string): BoxCollider {
  const box = islands.colliders.boxes.find((item) => item.id === id)
  if (!box) throw new Error(`Colisor ausente: ${id}`)
  return box
}

export function getIslandCircle(id: string): CircleCollider {
  const circle = islands.colliders.circles.find((item) => item.id === id)
  if (!circle) throw new Error(`Colisor ausente: ${id}`)
  return circle
}

function buildPlotLayout(): PlotLayout[] {
  const { plotCols, plotRows, plotW, plotD, gap } = config.farm
  const stepX = plotW + gap
  const stepZ = plotD + gap
  const layout: PlotLayout[] = []
  for (let row = 0; row < plotRows; row += 1) {
    for (let col = 0; col < plotCols; col += 1) {
      layout.push({
        id: row * plotCols + col,
        x: config.garden.x + (col - (plotCols - 1) / 2) * stepX,
        z: config.garden.z + (row - (plotRows - 1) / 2) * stepZ,
        w: plotW,
        d: plotD,
      })
    }
  }
  return layout
}

export const plotLayout: readonly PlotLayout[] = buildPlotLayout()
