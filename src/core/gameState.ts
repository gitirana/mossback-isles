import { create } from 'zustand'
import { config, GATE_AQUEDUCT_1, islands } from './config'
import { cropsData, decorationsData, getCrop, getDecoration, getNotice, getNote, getNpc } from './data'
import { evaluateCell, findPlacedAt, findStartCell } from './decorationGrid'
import { dayClock, phaseLabelAt, resetDayClock } from './lighting'
import { NO_GATES } from './physics'
import type { GateSet } from './physics'
import { playerTransform } from './playerTransform'
import type { CellStatus, PlacedDecoration } from './types'

export type PlantStage = 0 | 1 | 2

export type GateStep = 0 | 1 | 2 | 3

export type FountainLevel = 0 | 1 | 2 | 3

export const MATURE_STAGE: PlantStage = 2

const QUARTER_TURN = Math.PI / 2

export const SEED_SELLER_ID = 'seed_seller'

export const BOATMAN_ID = 'boatman'

export const NOTE_1_ID = 'note_1'

const AQUEDUCT_1_GATES: GateSet = new Set<string>([GATE_AQUEDUCT_1])

export interface Plot {
  id: number
  cropId: string | null
  stage: PlantStage
  watered: boolean
  daysWatered: number
}

export interface ActiveDialogue {
  npcId: string
  lines: readonly string[]
  currentIndex: number
}

export interface ActiveNote {
  title: string
  body: string[]
}

export interface DaySummary {
  dayEnded: number
  itemsSold: number
  coinsEarned: number
}

export interface GameFlags {
  metBoatman: boolean
  metSeedSeller: boolean
  totalSold: number
}

export interface ShippingBin {
  items: number
  value: number
  byCrop: Record<string, number>
}

export interface Notice {
  id: number
  text: string
}

export interface GameStore {
  day: number
  coins: number
  seeds: Record<string, number>
  harvested: number
  harvestedValue: number
  harvestedByCrop: Record<string, number>
  shippingBin: ShippingBin
  plots: Plot[]
  activeDialogue: ActiveDialogue | null
  activeNote: ActiveNote | null
  daySummary: DaySummary | null
  flags: GameFlags
  sleeping: boolean
  notice: Notice | null
  gateStep: GateStep
  aqueduct1Restored: boolean
  fountainLevel: FountainLevel
  readNote1: boolean
  shopOpen: boolean
  shopIndex: number
  sellOpen: boolean
  sellIndex: number
  selectedSeed: string | null
  dayPhase: string
  isDecorating: boolean
  decorationInventory: Record<string, number>
  placedDecorations: PlacedDecoration[]
  selectedDecorationId: string
  decorationCursor: { gridX: number; gridZ: number }
  decorationRotation: number
  plant: (plotId: number) => boolean
  water: (plotId: number) => boolean
  harvest: (plotId: number) => string | null
  depositCrop: (cropId: string) => boolean
  sleep: () => void
  rotateGate: () => void
  buySeed: (cropId: string) => boolean
  openNote: (noteId: string) => void
  closeNote: () => void
  openShop: () => void
  closeShop: () => void
  openSell: () => void
  closeSell: () => void
  moveMenuCursor: (dx: number, dy: number) => void
  cycleSeed: (direction: 1 | -1) => void
  setDayPhase: (label: string) => void
  openDialogue: (npcId: string) => void
  advanceDialogue: () => void
  closeDialogue: () => void
  closeSummary: () => void
  setSleeping: (value: boolean) => void
  showNotice: (text: string) => void
  toggleDecorateMode: () => void
  exitDecorateMode: () => void
  selectNextDecoration: () => void
  selectPrevDecoration: () => void
  setDecorationCursor: (gridX: number, gridZ: number) => void
  rotateDecorationPreview: () => void
  placeDecoration: (gridX: number, gridZ: number, rotationY: number) => boolean
  removeDecorationAt: (gridX: number, gridZ: number) => string | null
}

function createPlots(): Plot[] {
  const count = config.farm.plotCols * config.farm.plotRows
  return Array.from({ length: count }, (_, id) => ({
    id,
    cropId: null,
    stage: 0,
    watered: false,
    daysWatered: 0,
  }))
}

function createSeeds(): Record<string, number> {
  const seeds: Record<string, number> = {}
  for (const crop of cropsData.crops) seeds[crop.id] = crop.startingSeeds
  return seeds
}

function createDecorationInventory(): Record<string, number> {
  const inventory: Record<string, number> = {}
  for (const item of decorationsData.items) inventory[item.id] = item.initialStock
  return inventory
}

function snapQuarterTurns(angle: number): number {
  const quarters = ((Math.round(angle / QUARTER_TURN) % 4) + 4) % 4
  return quarters * QUARTER_TURN
}

function stepDecoration(currentId: string, direction: 1 | -1): string {
  const items = decorationsData.items
  const index = items.findIndex((item) => item.id === currentId)
  const next = items[(index + direction + items.length) % items.length]
  return next ? next.id : currentId
}

export function decorationCellStatus(
  state: Pick<
    GameStore,
    'decorationCursor' | 'placedDecorations' | 'decorationInventory' | 'selectedDecorationId'
  >,
): CellStatus {
  const def = getDecoration(state.selectedDecorationId)
  return evaluateCell(
    state.decorationCursor.gridX,
    state.decorationCursor.gridZ,
    state.placedDecorations,
    state.decorationInventory[def.id] ?? 0,
    def,
    playerTransform.x,
    playerTransform.z,
  )
}

function stageFor(daysWatered: number, growthDays: number): PlantStage {
  if (daysWatered <= 0) return 0
  if (daysWatered >= growthDays) return MATURE_STAGE
  return 1
}

function replacePlot(plots: Plot[], plotId: number, next: Plot): Plot[] {
  return plots.map((plot) => (plot.id === plotId ? next : plot))
}

export function pickSeedCrop(seeds: Record<string, number>): string | null {
  for (const crop of cropsData.crops) {
    if ((seeds[crop.id] ?? 0) > 0) return crop.id
  }
  return null
}

export function ownedSeedIds(seeds: Record<string, number>): string[] {
  return cropsData.crops.filter((crop) => (seeds[crop.id] ?? 0) > 0).map((crop) => crop.id)
}

export function resolveSeed(state: Pick<GameStore, 'seeds' | 'selectedSeed'>): string | null {
  if (state.selectedSeed !== null && (state.seeds[state.selectedSeed] ?? 0) > 0) {
    return state.selectedSeed
  }
  return pickSeedCrop(state.seeds)
}

export const MENU_COLUMNS = 2

export function sellableCropIds(state: Pick<GameStore, 'harvestedByCrop'>): string[] {
  return cropsData.crops.filter((crop) => (state.harvestedByCrop[crop.id] ?? 0) > 0).map((crop) => crop.id)
}

function stepGrid(index: number, total: number, dx: number, dy: number): number {
  if (total <= 0) return 0
  const rows = Math.ceil(total / MENU_COLUMNS)
  const col = Math.min(Math.max((index % MENU_COLUMNS) + dx, 0), MENU_COLUMNS - 1)
  const row = Math.min(Math.max(Math.floor(index / MENU_COLUMNS) + dy, 0), rows - 1)
  const next = row * MENU_COLUMNS + col
  return next < total ? next : index
}

export function totalSeeds(seeds: Record<string, number>): number {
  return Object.values(seeds).reduce((sum, amount) => sum + amount, 0)
}

export function isInputLocked(state: GameStore): boolean {
  return (
    state.activeDialogue !== null ||
    state.activeNote !== null ||
    state.shopOpen ||
    state.sellOpen ||
    state.daySummary !== null ||
    state.sleeping
  )
}

export function openGates(state: GameStore): GateSet {
  return state.aqueduct1Restored ? AQUEDUCT_1_GATES : NO_GATES
}

function selectLines(npcId: string, flags: GameFlags): readonly string[] {
  const npc = getNpc(npcId)
  if (!npc) return []
  if (npcId === SEED_SELLER_ID) return flags.metSeedSeller ? npc.again : npc.first
  if (flags.totalSold > 0 && npc.afterSale) return npc.afterSale
  return flags.metBoatman ? npc.again : npc.first
}

let noticeTimer: number | undefined
let noticeSequence = 0
let decorationSequence = 0

export const useGameStore = create<GameStore>()((set, get) => ({
  day: 1,
  coins: 0,
  seeds: createSeeds(),
  harvested: 0,
  harvestedValue: 0,
  harvestedByCrop: {},
  shippingBin: { items: 0, value: 0, byCrop: {} },
  plots: createPlots(),
  activeDialogue: null,
  activeNote: null,
  daySummary: null,
  flags: { metBoatman: false, metSeedSeller: false, totalSold: 0 },
  sleeping: false,
  notice: null,
  gateStep: 0,
  aqueduct1Restored: false,
  fountainLevel: 0,
  readNote1: false,
  shopOpen: false,
  shopIndex: 0,
  sellOpen: false,
  sellIndex: 0,
  selectedSeed: pickSeedCrop(createSeeds()),
  dayPhase: phaseLabelAt(dayClock.time),
  isDecorating: false,
  decorationInventory: createDecorationInventory(),
  placedDecorations: [],
  selectedDecorationId: decorationsData.items[0]?.id ?? '',
  decorationCursor: { gridX: 0, gridZ: 0 },
  decorationRotation: 0,

  plant: (plotId) => {
    const state = get()
    const plot = state.plots.find((item) => item.id === plotId)
    const cropId = resolveSeed(state)
    if (!plot || plot.cropId !== null || cropId === null) return false
    const nextSeeds = { ...state.seeds, [cropId]: (state.seeds[cropId] ?? 0) - 1 }
    set({
      seeds: nextSeeds,
      selectedSeed: (nextSeeds[cropId] ?? 0) > 0 ? cropId : pickSeedCrop(nextSeeds),
      plots: replacePlot(state.plots, plotId, {
        ...plot,
        cropId,
        stage: 0,
        watered: state.aqueduct1Restored,
        daysWatered: 0,
      }),
    })
    return true
  },

  water: (plotId) => {
    const state = get()
    const plot = state.plots.find((item) => item.id === plotId)
    if (!plot || plot.cropId === null || plot.stage >= MATURE_STAGE || plot.watered) return false
    set({ plots: replacePlot(state.plots, plotId, { ...plot, watered: true }) })
    return true
  },

  harvest: (plotId) => {
    const state = get()
    const plot = state.plots.find((item) => item.id === plotId)
    if (!plot || plot.cropId === null || plot.stage < MATURE_STAGE) return null
    const crop = getCrop(plot.cropId)
    set({
      harvested: state.harvested + 1,
      harvestedValue: state.harvestedValue + crop.sellPrice,
      harvestedByCrop: {
        ...state.harvestedByCrop,
        [crop.id]: (state.harvestedByCrop[crop.id] ?? 0) + 1,
      },
      plots: replacePlot(state.plots, plotId, {
        ...plot,
        cropId: null,
        stage: 0,
        watered: state.aqueduct1Restored,
        daysWatered: 0,
      }),
    })
    return crop.id
  },

  depositCrop: (cropId) => {
    const state = get()
    const available = state.harvestedByCrop[cropId] ?? 0
    if (available <= 0) return false
    const crop = getCrop(cropId)
    const harvestedByCrop = { ...state.harvestedByCrop, [cropId]: available - 1 }
    const remaining = sellableCropIds({ harvestedByCrop })
    set({
      harvested: Math.max(state.harvested - 1, 0),
      harvestedValue: Math.max(state.harvestedValue - crop.sellPrice, 0),
      harvestedByCrop,
      shippingBin: {
        items: state.shippingBin.items + 1,
        value: state.shippingBin.value + crop.sellPrice,
        byCrop: {
          ...state.shippingBin.byCrop,
          [cropId]: (state.shippingBin.byCrop[cropId] ?? 0) + 1,
        },
      },
      sellIndex: Math.min(state.sellIndex, Math.max(remaining.length - 1, 0)),
    })
    return true
  },

  sleep: () => {
    const state = get()
    const keepWet = state.aqueduct1Restored
    const plots = state.plots.map((plot): Plot => {
      if (plot.cropId === null) return { ...plot, watered: keepWet }
      if (plot.watered && plot.stage < MATURE_STAGE) {
        const daysWatered = plot.daysWatered + 1
        return {
          ...plot,
          daysWatered,
          stage: stageFor(daysWatered, getCrop(plot.cropId).growthDays),
          watered: keepWet,
        }
      }
      return { ...plot, watered: keepWet }
    })
    const itemsSold = state.shippingBin.items
    const coinsEarned = state.shippingBin.value
    resetDayClock()
    set({
      dayPhase: phaseLabelAt(0),
      day: state.day + 1,
      coins: state.coins + coinsEarned,
      plots,
      shippingBin: { items: 0, value: 0, byCrop: {} },
      daySummary: { dayEnded: state.day, itemsSold, coinsEarned },
      flags: { ...state.flags, totalSold: state.flags.totalSold + itemsSold },
    })
  },

  rotateGate: () => {
    const state = get()
    if (state.aqueduct1Restored) return
    const nextStep = ((state.gateStep + 1) % 4) as GateStep
    if (nextStep !== islands.gate.alignedStep) {
      set({ gateStep: nextStep })
      return
    }
    set({
      gateStep: nextStep,
      aqueduct1Restored: true,
      fountainLevel: 1,
      plots: state.plots.map((plot) => ({ ...plot, watered: true })),
    })
    get().showNotice(getNotice('aqueductRestored'))
  },

  buySeed: (cropId) => {
    const state = get()
    const crop = getCrop(cropId)
    if (state.coins < crop.buyPrice) return false
    set({
      coins: state.coins - crop.buyPrice,
      seeds: { ...state.seeds, [cropId]: (state.seeds[cropId] ?? 0) + 1 },
      selectedSeed: resolveSeed(state) ?? cropId,
    })
    return true
  },

  openNote: (noteId) => {
    const note = getNote(noteId)
    if (!note) return
    set({
      activeNote: { title: note.title, body: note.body },
      readNote1: noteId === NOTE_1_ID ? true : get().readNote1,
    })
  },

  closeNote: () => set({ activeNote: null }),

  openShop: () => set({ shopOpen: true, shopIndex: 0 }),

  closeShop: () => set({ shopOpen: false }),

  openSell: () => set({ sellOpen: true, sellIndex: 0 }),

  closeSell: () => set({ sellOpen: false }),

  moveMenuCursor: (dx, dy) => {
    const state = get()
    if (state.shopOpen) {
      const next = stepGrid(state.shopIndex, cropsData.crops.length, dx, dy)
      if (next !== state.shopIndex) set({ shopIndex: next })
      return
    }
    if (state.sellOpen) {
      const next = stepGrid(state.sellIndex, sellableCropIds(state).length, dx, dy)
      if (next !== state.sellIndex) set({ sellIndex: next })
    }
  },

  cycleSeed: (direction) => {
    const state = get()
    const owned = ownedSeedIds(state.seeds)
    if (owned.length < 2) return
    const current = resolveSeed(state)
    const index = current === null ? -1 : owned.indexOf(current)
    const next = owned[(index + direction + owned.length) % owned.length]
    if (next !== undefined) set({ selectedSeed: next })
  },

  setDayPhase: (label) => {
    if (get().dayPhase !== label) set({ dayPhase: label })
  },

  openDialogue: (npcId) => {
    const { flags } = get()
    const lines = selectLines(npcId, flags)
    if (lines.length === 0) return
    set({
      activeDialogue: { npcId, lines, currentIndex: 0 },
      flags:
        npcId === BOATMAN_ID
          ? { ...flags, metBoatman: true }
          : npcId === SEED_SELLER_ID
            ? { ...flags, metSeedSeller: true }
            : flags,
    })
  },

  advanceDialogue: () => {
    const dialogue = get().activeDialogue
    if (!dialogue) return
    const nextIndex = dialogue.currentIndex + 1
    if (nextIndex >= dialogue.lines.length) {
      set({ activeDialogue: null, shopOpen: dialogue.npcId === SEED_SELLER_ID })
      return
    }
    set({ activeDialogue: { ...dialogue, currentIndex: nextIndex } })
  },

  closeDialogue: () => set({ activeDialogue: null }),

  closeSummary: () => set({ daySummary: null }),

  setSleeping: (value) => set({ sleeping: value }),

  showNotice: (text) => {
    window.clearTimeout(noticeTimer)
    noticeSequence += 1
    set({ notice: { id: noticeSequence, text } })
    noticeTimer = window.setTimeout(() => set({ notice: null }), config.hud.noticeMs)
  },

  toggleDecorateMode: () => {
    const state = get()
    if (state.isDecorating) {
      get().exitDecorateMode()
      return
    }
    if (isInputLocked(state)) return
    const def = getDecoration(state.selectedDecorationId)
    const cell = findStartCell(
      playerTransform.x,
      playerTransform.z,
      playerTransform.heading,
      state.placedDecorations,
      def,
    )
    set({ isDecorating: true, decorationCursor: cell })
  },

  exitDecorateMode: () => {
    if (get().isDecorating) set({ isDecorating: false })
  },

  selectNextDecoration: () => {
    const state = get()
    set({ selectedDecorationId: stepDecoration(state.selectedDecorationId, 1) })
  },

  selectPrevDecoration: () => {
    const state = get()
    set({ selectedDecorationId: stepDecoration(state.selectedDecorationId, -1) })
  },

  setDecorationCursor: (gridX, gridZ) => {
    const current = get().decorationCursor
    if (current.gridX === gridX && current.gridZ === gridZ) return
    set({ decorationCursor: { gridX, gridZ } })
  },

  rotateDecorationPreview: () => {
    set({ decorationRotation: get().decorationRotation + QUARTER_TURN })
  },

  placeDecoration: (gridX, gridZ, rotationY) => {
    const state = get()
    const def = getDecoration(state.selectedDecorationId)
    const stock = state.decorationInventory[def.id] ?? 0
    const status = evaluateCell(
      gridX,
      gridZ,
      state.placedDecorations,
      stock,
      def,
      playerTransform.x,
      playerTransform.z,
    )
    if (status !== 'valid') return false
    decorationSequence += 1
    set({
      decorationInventory: { ...state.decorationInventory, [def.id]: stock - 1 },
      placedDecorations: [
        ...state.placedDecorations,
        {
          uid: `deco-${decorationSequence}`,
          id: def.id,
          gridX,
          gridZ,
          rotationY: snapQuarterTurns(rotationY),
        },
      ],
    })
    return true
  },

  removeDecorationAt: (gridX, gridZ) => {
    const state = get()
    const target = findPlacedAt(state.placedDecorations, gridX, gridZ)
    if (!target) return null
    set({
      placedDecorations: state.placedDecorations.filter((item) => item.uid !== target.uid),
      decorationInventory: {
        ...state.decorationInventory,
        [target.id]: (state.decorationInventory[target.id] ?? 0) + 1,
      },
    })
    return target.id
  },
}))
