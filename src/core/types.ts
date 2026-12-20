export interface Vec2 {
  x: number
  y: number
}

export interface Planar {
  x: number
  z: number
}

export type ActionName =
  | 'interact'
  | 'cancel'
  | 'cycle_prev'
  | 'cycle_next'
  | 'decorate_mode'
  | 'pause'

export type InputDevice = 'gamepad' | 'keyboard'

export interface InputState {
  move: Vec2
  pressed: ReadonlySet<ActionName>
  lastDevice: InputDevice
}

export type InputEvent =
  | { type: 'action'; action: ActionName }
  | { type: 'device'; device: InputDevice }

export type InputListener = (event: InputEvent) => void

export interface InputSystem {
  readonly state: InputState
  update: () => void
  subscribe: (listener: InputListener) => () => void
  dispose: () => void
}

export interface CircleCollider {
  id: string
  kind: string
  x: number
  z: number
  r: number
  h: number
}

export interface BoxCollider {
  id: string
  kind: string
  x: number
  z: number
  w: number
  d: number
  h: number
}

export interface RectArea {
  x: number
  z: number
  w: number
  d: number
}

export interface PlayerConfig {
  maxSpeed: number
  accelerationRate: number
  decelerationRate: number
  rotationRate: number
  radius: number
  height: number
  stopEpsilon: number
  maxDelta: number
  start: Planar
}

export interface CameraConfig {
  fov: number
  elevationDeg: number
  yawDeg: number
  distance: number
  smoothing: number
  near: number
  far: number
  lookAtHeight: number
}

export interface IslandConfig {
  radius: number
  groundY: number
  rimWidth: number
  segments: number
}

export interface LightingConfig {
  hemiIntensity: number
  dirIntensity: number
  dirPosition: { x: number; y: number; z: number }
  shadowMapSize: number
  shadowExtent: number
  shadowBias: number
  shadowNormalBias: number
}

export interface Palette {
  sea: string
  seaDeep: string
  grass: string
  rim: string
  houseWall: string
  houseRoof: string
  pier: string
  fountainBasin: string
  fountainCore: string
  gardenSoil: string
  gardenSoilWet: string
  fountainFloor: string
  boatmanBody: string
  boatmanDetail: string
  binWood: string
  binLid: string
  uiAccent: string
  gardenBorder: string
  treeTrunk: string
  treeFoliage: string
  rock: string
  block: string
  playerTunic: string
  playerBackpack: string
  playerDetail: string
  hemiSky: string
  hemiGround: string
  sun: string
  uiText: string
  uiBackground: string
}

export interface GameConfig {
  player: PlayerConfig
  input: { deadzone: number }
  camera: CameraConfig
  island: IslandConfig
  pier: RectArea
  garden: RectArea
  colliders: { circles: CircleCollider[]; boxes: BoxCollider[] }
  sea: { size: number; fogNear: number; fogFar: number }
  lighting: LightingConfig
  hud: { actionDisplayMs: number; noticeMs: number }
  farm: FarmConfig
  interaction: InteractionConfig
  sleep: { fadeMs: number; holdMs: number }
  colors: Palette
}

export interface WalkableWorld {
  islandRadius: number
  pier: RectArea
  circles: readonly CircleCollider[]
  boxes: readonly BoxCollider[]
}

export interface FarmConfig {
  plotCols: number
  plotRows: number
  plotW: number
  plotD: number
  gap: number
  soilHeight: number
}

export interface InteractionConfig {
  plotReach: number
  doorReach: number
  binReach: number
  npcReach: number
  facingBias: number
  indicatorHeights: { plot: number; door: number; bin: number; boatman: number }
}

export interface PlotLayout {
  id: number
  x: number
  z: number
  w: number
  d: number
}

export interface CropColors {
  seed: string
  sprout: string
  mature: string
  highlight: string
}

export interface CropDef {
  id: string
  name: string
  growthDays: number
  sellPrice: number
  startingSeeds: number
  colors: CropColors
}

export interface CropsFile {
  startingCrop: string
  crops: CropDef[]
}

export interface NpcDialogues {
  name: string
  first: string[]
  again: string[]
  afterSale: string[]
}

export interface DialoguesFile {
  npcs: Record<string, NpcDialogues>
}
