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
  | 'rotate'
  | 'pause'

export type InputDevice = 'gamepad' | 'keyboard'

export interface InputState {
  move: Vec2
  pressed: ReadonlySet<ActionName>
  lastDevice: InputDevice
}

export type InputEvent =
  | { type: 'action'; action: ActionName }
  | { type: 'nav'; dx: number; dy: number }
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
  gate?: string
}

export interface BoxCollider {
  id: string
  kind: string
  x: number
  z: number
  w: number
  d: number
  h: number
  gate?: string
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
  water: string
  canvas: string
  sellerBody: string
  sellerDetail: string
  noteSheet: string
  gardenBorder: string
  treeTrunk: string
  treeFoliage: string
  rock: string
  block: string
  playerTunic: string
  playerBackpack: string
  playerDetail: string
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
  sea: { size: number }
  lighting: LightingConfig
  hud: { actionDisplayMs: number; noticeMs: number }
  farm: FarmConfig
  interaction: InteractionConfig
  sleep: { fadeMs: number; holdMs: number }
  colors: Palette
}

export type WalkableArea =
  | { kind: 'circle'; x: number; z: number; r: number; gate?: string }
  | { kind: 'rect'; x: number; z: number; w: number; d: number; gate?: string }

export interface WalkableWorld {
  areas: readonly WalkableArea[]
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

export type CropShape = 'bush' | 'leafy' | 'berry' | 'spike'

export interface CropDef {
  id: string
  name: string
  growthDays: number
  sellPrice: number
  buyPrice: number
  startingSeeds: number
  shape?: CropShape
  heightScale?: number
  colors: CropColors
}

export interface CropsFile {
  startingCrop: string
  crops: CropDef[]
}

export interface NpcDialogues {
  name: string
  shopName?: string
  first: string[]
  again: string[]
  afterSale?: string[]
}

export interface NoteDef {
  title: string
  body: string[]
}

export interface DialoguesFile {
  npcs: Record<string, NpcDialogues>
  notes: Record<string, NoteDef>
  notices: Record<string, string>
}

export interface IsletConfig {
  x: number
  z: number
  radius: number
  rimWidth: number
  segments: number
}

export interface BridgeConfig extends RectArea {
  postCount: number
}

export interface RootBridgeConfig extends RectArea {
  plankCount: number
  growthRate: number
  gate: string
  signId: string
}

export interface TroughConfig {
  width: number
  wallHeight: number
  wallThickness: number
  floorThickness: number
  waterHeight: number
  pillarXs: number[]
  fillRate: number
  segments: string[]
}

export interface ChannelSegment {
  x1: number
  z1: number
  x2: number
  z2: number
  w: number
}

export interface IslandsInteraction {
  gateReach: number
  noteReach: number
  stallReach: number
  signReach: number
  indicatorHeights: { gate: number; note: number; stall: number; sign: number }
}

export interface IslandsConfig {
  islet1: IsletConfig
  westBridge: BridgeConfig
  rootBridge: RootBridgeConfig
  trough: TroughConfig
  gate: { colliderId: string; alignedStep: number; turnRate: number }
  fountain: { waterHeightPerLevel: number; waterRadiusRatio: number }
  channels: ChannelSegment[]
  interaction: IslandsInteraction
  colliders: { circles: CircleCollider[]; boxes: BoxCollider[] }
}

export interface LightingKeyframe {
  id: string
  label: string
  t: number
  sunColor: string
  sunIntensity: number
  sunPosition: number[]
  skyColor: string
  groundColor: string
  ambientIntensity: number
  fogColor: string
  fogNear: number
  fogFar: number
  lanternIntensity: number
  firefliesOpacity: number
}

export interface LanternItem {
  id: string
  x: number
  z: number
  light: boolean
}

export interface LanternConfig {
  poleColor: string
  baseColor: string
  capColor: string
  globeColor: string
  emissiveColor: string
  lightColor: string
  poleHeight: number
  globeRadius: number
  emissiveMax: number
  colliderRadius: number
  lightMax: number
  lightDistance: number
  lightDecay: number
  items: LanternItem[]
}

export interface FirefliesConfig {
  count: number
  radius: number
  minHeight: number
  maxHeight: number
  size: number
  driftSpeed: number
  driftAmount: number
  colors: string[]
}

export interface TurtleConfig {
  x: number
  z: number
  yaw: number
  scale: number
  shellColor: string
  bandColor: string
  mossColor: string
  sproutColor: string
  skinColor: string
  eyeColor: string
  cushionColor: string
  cushionRadius: number
  cushionHeight: number
  glowColor: string
  glowMax: number
}

export interface LightingFile {
  dayDurationSeconds: number
  keyframes: LightingKeyframe[]
  lantern: LanternConfig
  fireflies: FirefliesConfig
  turtle: TurtleConfig
}

export interface DecorationFootprintCircle {
  kind: 'circle'
  r: number
  h: number
}

export interface DecorationFootprintBox {
  kind: 'box'
  w: number
  d: number
  h: number
}

export type DecorationFootprint = DecorationFootprintCircle | DecorationFootprintBox

export interface DecorationDef {
  id: string
  name: string
  price: number
  initialStock: number
  blocksMovement: boolean
  color: string
  colors: Partial<Record<string, string>>
  glow?: number
  footprint: DecorationFootprint
}

export interface DecorationGridConfig {
  cellSize: number
  cursorCooldownMs: number
  cursorStickThreshold: number
  edgeMargin: number
  clearance: number
  cameraViewMargin: number
  cursorFollowRate: number
  ringColors: { valid: string; invalid: string; occupied: string }
  ghostOpacity: number
}

export interface DecorationsFile {
  grid: DecorationGridConfig
  items: DecorationDef[]
}

export interface PlacedDecoration {
  uid: string
  id: string
  gridX: number
  gridZ: number
  rotationY: number
}

export type CellStatus = 'valid' | 'invalid' | 'occupied' | 'noStock'
