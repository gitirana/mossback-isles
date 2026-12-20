import raw from '../data/config.json'
import type { GameConfig, PlotLayout, WalkableWorld } from './types'

export const config: GameConfig = raw

export const walkableWorld: WalkableWorld = {
  islandRadius: config.island.radius,
  pier: config.pier,
  circles: config.colliders.circles,
  boxes: config.colliders.boxes,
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
