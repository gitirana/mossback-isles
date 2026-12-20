import raw from '../data/config.json'
import type { GameConfig, WalkableWorld } from './types'

export const config: GameConfig = raw

export const walkableWorld: WalkableWorld = {
  islandRadius: config.island.radius,
  pier: config.pier,
  circles: config.colliders.circles,
  boxes: config.colliders.boxes,
}
