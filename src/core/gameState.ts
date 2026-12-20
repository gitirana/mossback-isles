import { create } from 'zustand'
import { config, GATE_AQUEDUCT_1, islands } from './config'
import { cropsData, getCrop, getNotice, getNote, getNpc } from './data'
import { dayClock, phaseLabelAt, resetDayClock } from './lighting'
import { NO_GATES } from './physics'
import type { GateSet } from './physics'

export type PlantStage = 0 | 1 | 2

export type GateStep = 0 | 1 | 2 | 3

export type FountainLevel = 0 | 1 | 2 | 3

export const MATURE_STAGE: PlantStage = 2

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
  selectedSeed: string | null
  dayPhase: string
  plant: (plotId: number) => boolean
  water: (plotId: number) => boolean
  harvest: (plotId: number) => string | null
  depositHarvest: () => number
  sleep: () => void
  rotateGate: () => void
  buySeed: (cropId: string) => boolean
  openNote: (noteId: string) => void
  closeNote: () => void
  openShop: () => void
  closeShop: () => void
  moveShopCursor: (direction: 1 | -1) => void
  cycleSeed: (direction: 1 | -1) => void
  setDayPhase: (label: string) => void
  openDialogue: (npcId: string) => void
  advanceDialogue: () => void
  closeDialogue: () => void
  closeSummary: () => void
  setSleeping: (value: boolean) => void
  showNotice: (text: string) => void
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

export function totalSeeds(seeds: Record<string, number>): number {
  return Object.values(seeds).reduce((sum, amount) => sum + amount, 0)
}

export function isInputLocked(state: GameStore): boolean {
  return (
    state.activeDialogue !== null ||
    state.activeNote !== null ||
    state.shopOpen ||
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

export const useGameStore = create<GameStore>()((set, get) => ({
  day: 1,
  coins: 0,
  seeds: createSeeds(),
  harvested: 0,
  harvestedValue: 0,
  shippingBin: { items: 0, value: 0 },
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
  selectedSeed: pickSeedCrop(createSeeds()),
  dayPhase: phaseLabelAt(dayClock.time),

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

  depositHarvest: () => {
    const state = get()
    if (state.harvested <= 0) return 0
    const amount = state.harvested
    set({
      harvested: 0,
      harvestedValue: 0,
      shippingBin: {
        items: state.shippingBin.items + amount,
        value: state.shippingBin.value + state.harvestedValue,
      },
    })
    return amount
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
      shippingBin: { items: 0, value: 0 },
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

  moveShopCursor: (direction) => {
    const total = cropsData.crops.length
    if (total === 0) return
    set({ shopIndex: (get().shopIndex + direction + total) % total })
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
}))
