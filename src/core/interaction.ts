import { config, getIslandBox, islands, plotLayout } from './config'
import { cropsData, getCrop, getDecoration, getNotice } from './data'
import {
  decorationCellStatus,
  isInputLocked,
  pickSeedCrop,
  sellableCropIds,
  SEED_SELLER_ID,
  useGameStore,
} from './gameState'
import type { GameStore } from './gameState'
import { input } from './input'
import { playerTransform } from './playerTransform'
import type { BoxCollider, CircleCollider } from './types'

export type InteractableKind =
  | 'plot'
  | 'door'
  | 'bin'
  | 'boatman'
  | 'gate'
  | 'note'
  | 'stall'
  | 'sign'

export type ActionId =
  | 'plant'
  | 'water'
  | 'harvest'
  | 'sleep'
  | 'sell'
  | 'talk'
  | 'rotateGate'
  | 'readNote'
  | 'stallClosed'
  | 'sign'

export interface Interactable {
  id: string
  kind: InteractableKind
  x: number
  z: number
  halfW: number
  halfD: number
  reach: number
  indicatorHeight: number
  plotId: number | null
  npcId: string | null
  noteId: string | null
}

export interface FocusInfo {
  id: string
  action: ActionId
  label: string
  x: number
  y: number
  z: number
}

interface FocusCandidate {
  interactable: Interactable
  action: ActionId
}

const ACTION_LABEL: Record<ActionId, string> = {
  plant: 'Plantar',
  water: 'Regar',
  harvest: 'Colher',
  sleep: 'Dormir',
  sell: 'Vender',
  talk: 'Falar',
  rotateGate: 'Girar comporta',
  readNote: 'Ler bilhete',
  stallClosed: 'Fechada',
  sign: 'Ilhota 2 (em breve)',
}

const { interaction, island, colliders } = config

function requireBox(id: string): BoxCollider {
  const box = colliders.boxes.find((item) => item.id === id)
  if (!box) throw new Error(`Colisor ausente: ${id}`)
  return box
}

function requireCircle(id: string): CircleCollider {
  const circle = colliders.circles.find((item) => item.id === id)
  if (!circle) throw new Error(`Colisor ausente: ${id}`)
  return circle
}

function buildInteractables(): Interactable[] {
  const house = requireBox('house')
  const bin = requireBox('shipping-bin')
  const boatman = requireCircle('boatman')
  const gate = getIslandBox(islands.gate.colliderId)
  const note = getIslandBox('note-pedestal')
  const stall = getIslandBox('stall')
  const sign = getIslandBox(islands.rootBridge.signId)
  const { indicatorHeights } = islands.interaction

  const plots = plotLayout.map(
    (plot): Interactable => ({
      id: `plot-${plot.id}`,
      kind: 'plot',
      x: plot.x,
      z: plot.z,
      halfW: plot.w / 2,
      halfD: plot.d / 2,
      reach: interaction.plotReach,
      indicatorHeight: interaction.indicatorHeights.plot,
      plotId: plot.id,
      npcId: null,
      noteId: null,
    }),
  )

  return [
    ...plots,
    {
      id: 'door',
      kind: 'door',
      x: house.x,
      z: house.z + house.d / 2,
      halfW: 0,
      halfD: 0,
      reach: interaction.doorReach,
      indicatorHeight: interaction.indicatorHeights.door,
      plotId: null,
      npcId: null,
      noteId: null,
    },
    {
      id: 'shipping-bin',
      kind: 'bin',
      x: bin.x,
      z: bin.z,
      halfW: bin.w / 2,
      halfD: bin.d / 2,
      reach: interaction.binReach,
      indicatorHeight: interaction.indicatorHeights.bin,
      plotId: null,
      npcId: null,
      noteId: null,
    },
    {
      id: 'boatman',
      kind: 'boatman',
      x: boatman.x,
      z: boatman.z,
      halfW: 0,
      halfD: 0,
      reach: interaction.npcReach,
      indicatorHeight: interaction.indicatorHeights.boatman,
      plotId: null,
      npcId: 'boatman',
      noteId: null,
    },
    {
      id: 'gate',
      kind: 'gate',
      x: gate.x,
      z: gate.z,
      halfW: gate.w / 2,
      halfD: gate.d / 2,
      reach: islands.interaction.gateReach,
      indicatorHeight: indicatorHeights.gate,
      plotId: null,
      npcId: null,
      noteId: null,
    },
    {
      id: 'note-1',
      kind: 'note',
      x: note.x,
      z: note.z,
      halfW: note.w / 2,
      halfD: note.d / 2,
      reach: islands.interaction.noteReach,
      indicatorHeight: indicatorHeights.note,
      plotId: null,
      npcId: null,
      noteId: 'note_1',
    },
    {
      id: 'stall',
      kind: 'stall',
      x: stall.x,
      z: stall.z,
      halfW: stall.w / 2,
      halfD: stall.d / 2,
      reach: islands.interaction.stallReach,
      indicatorHeight: indicatorHeights.stall,
      plotId: null,
      npcId: SEED_SELLER_ID,
      noteId: null,
    },
    {
      id: 'island2-sign',
      kind: 'sign',
      x: sign.x,
      z: sign.z,
      halfW: sign.w / 2,
      halfD: sign.d / 2,
      reach: islands.interaction.signReach,
      indicatorHeight: indicatorHeights.sign,
      plotId: null,
      npcId: null,
      noteId: null,
    },
  ]
}

export const interactables: readonly Interactable[] = buildInteractables()

function resolveAction(target: Interactable, state: GameStore): ActionId | null {
  switch (target.kind) {
    case 'plot': {
      const plot = state.plots.find((item) => item.id === target.plotId)
      if (!plot) return null
      if (plot.cropId === null) return pickSeedCrop(state.seeds) !== null ? 'plant' : null
      if (plot.stage >= 2) return 'harvest'
      if (state.aqueduct1Restored) return null
      return plot.watered ? null : 'water'
    }
    case 'door':
      return 'sleep'
    case 'bin':
      return 'sell'
    case 'boatman':
      return 'talk'
    case 'gate':
      return state.aqueduct1Restored ? null : 'rotateGate'
    case 'note':
      return 'readNote'
    case 'stall':
      return state.aqueduct1Restored ? 'talk' : 'stallClosed'
    case 'sign':
      return state.aqueduct1Restored ? 'sign' : null
  }
}

function distanceToTarget(target: Interactable, px: number, pz: number): number {
  const dx = Math.max(Math.abs(px - target.x) - target.halfW, 0)
  const dz = Math.max(Math.abs(pz - target.z) - target.halfD, 0)
  return Math.hypot(dx, dz)
}

function pickCandidate(state: GameStore): FocusCandidate | null {
  const { x, z, heading } = playerTransform
  const facingX = Math.sin(heading)
  const facingZ = Math.cos(heading)
  let best: FocusCandidate | null = null
  let bestScore = Number.POSITIVE_INFINITY

  for (const interactable of interactables) {
    const distance = distanceToTarget(interactable, x, z)
    if (distance > interactable.reach) continue
    const action = resolveAction(interactable, state)
    if (action === null) continue
    const toX = interactable.x - x
    const toZ = interactable.z - z
    const length = Math.hypot(toX, toZ)
    const facing = length > 1e-3 ? (facingX * toX + facingZ * toZ) / length : 0
    const score = distance - interaction.facingBias * Math.max(facing, 0)
    if (score < bestScore) {
      bestScore = score
      best = { interactable, action }
    }
  }
  return best
}

let currentFocus: FocusInfo | null = null
const focusListeners = new Set<() => void>()

export const focusStore = {
  getSnapshot: (): FocusInfo | null => currentFocus,
  subscribe: (listener: () => void): (() => void) => {
    focusListeners.add(listener)
    return () => {
      focusListeners.delete(listener)
    }
  },
}

export const indicatorAnchor: { element: HTMLElement | null } = { element: null }

export function updateFocus(): void {
  const state = useGameStore.getState()
  const candidate = isInputLocked(state) || state.isDecorating ? null : pickCandidate(state)
  const nextId = candidate?.interactable.id ?? null
  const nextLabel = candidate ? ACTION_LABEL[candidate.action] : null
  if (nextId === (currentFocus?.id ?? null) && nextLabel === (currentFocus?.label ?? null)) return

  currentFocus =
    candidate && nextLabel
      ? {
          id: candidate.interactable.id,
          action: candidate.action,
          label: nextLabel,
          x: candidate.interactable.x,
          y: island.groundY + candidate.interactable.indicatorHeight,
          z: candidate.interactable.z,
        }
      : null
  queueMicrotask(() => focusListeners.forEach((listener) => listener()))
}

export function getFocusPosition(): FocusInfo | null {
  return currentFocus
}

function beginSleep(): void {
  const store = useGameStore.getState()
  store.setSleeping(true)
  window.setTimeout(() => {
    useGameStore.getState().sleep()
    window.setTimeout(() => useGameStore.getState().setSleeping(false), config.sleep.holdMs)
  }, config.sleep.fadeMs)
}

function runAction(candidate: FocusCandidate): void {
  const store = useGameStore.getState()
  const { interactable, action } = candidate

  switch (action) {
    case 'plant':
      if (interactable.plotId !== null) store.plant(interactable.plotId)
      break
    case 'water':
      if (interactable.plotId !== null) store.water(interactable.plotId)
      break
    case 'harvest': {
      if (interactable.plotId === null) break
      const cropId = store.harvest(interactable.plotId)
      if (cropId) store.showNotice(`+1 ${getCrop(cropId).name}`)
      break
    }
    case 'sell':
      store.openSell()
      break
    case 'sleep':
      beginSleep()
      break
    case 'talk':
      if (interactable.npcId) store.openDialogue(interactable.npcId)
      break
    case 'rotateGate':
      store.rotateGate()
      break
    case 'readNote':
      if (interactable.noteId) store.openNote(interactable.noteId)
      break
    case 'stallClosed':
      store.showNotice(getNotice('stallClosed'))
      break
    case 'sign':
      store.showNotice(getNotice('island2Soon'))
      break
  }
}

function buySelectedSeed(): void {
  const store = useGameStore.getState()
  const selected = cropsData.crops[store.shopIndex]
  if (!selected) return
  const crop = getCrop(selected.id)
  if (store.buySeed(crop.id)) store.showNotice(getNotice('seedBought', { crop: crop.name }))
  else store.showNotice(getNotice('notEnoughCoins'))
}

function depositSelectedCrop(): void {
  const store = useGameStore.getState()
  const ids = sellableCropIds(store)
  const id = ids[Math.min(store.sellIndex, ids.length - 1)]
  if (id === undefined) return
  const crop = getCrop(id)
  if (store.depositCrop(id)) {
    store.showNotice(getNotice('binDeposit', { crop: crop.name, value: String(crop.sellPrice) }))
  }
}

function runDecorationInteract(): void {
  const store = useGameStore.getState()
  const { gridX, gridZ } = store.decorationCursor
  const status = decorationCellStatus(store)
  if (status === 'occupied') {
    const removedId = store.removeDecorationAt(gridX, gridZ)
    if (removedId) store.showNotice(getNotice('decorRemoved', { item: getDecoration(removedId).name }))
    return
  }
  if (status === 'noStock') {
    store.showNotice(getNotice('decorNoStock'))
    return
  }
  if (status === 'invalid') {
    store.showNotice(getNotice('decorBlocked'))
    return
  }
  const placedId = store.selectedDecorationId
  if (store.placeDecoration(gridX, gridZ, store.decorationRotation)) {
    store.showNotice(getNotice('decorPlaced', { item: getDecoration(placedId).name }))
  }
}

function handleAction(action: 'interact' | 'cancel'): void {
  const state = useGameStore.getState()
  if (state.sleeping) return

  if (state.isDecorating) {
    if (action === 'interact') runDecorationInteract()
    else state.exitDecorateMode()
    return
  }

  if (state.daySummary) {
    state.closeSummary()
    return
  }
  if (state.activeNote) {
    state.closeNote()
    return
  }
  if (state.shopOpen) {
    if (action === 'interact') buySelectedSeed()
    else state.closeShop()
    return
  }
  if (state.sellOpen) {
    if (action === 'interact') depositSelectedCrop()
    else state.closeSell()
    return
  }
  if (state.activeDialogue) {
    if (action === 'interact') state.advanceDialogue()
    else state.closeDialogue()
    return
  }
  if (action !== 'interact') return

  const candidate = pickCandidate(state)
  if (candidate) runAction(candidate)
}

function handleCycle(direction: 1 | -1): void {
  const state = useGameStore.getState()
  if (state.isDecorating) {
    if (direction === 1) state.selectNextDecoration()
    else state.selectPrevDecoration()
    return
  }
  if (isInputLocked(state)) return
  state.cycleSeed(direction)
}

function handleNav(dx: number, dy: number): void {
  const state = useGameStore.getState()
  if (state.sleeping || state.daySummary) return
  if (state.shopOpen || state.sellOpen) state.moveMenuCursor(dx, dy)
}

export function attachInteractionController(): () => void {
  return input.subscribe((event) => {
    if (event.type === 'nav') {
      const { dx, dy } = event
      queueMicrotask(() => handleNav(dx, dy))
      return
    }
    if (event.type !== 'action') return
    if (event.action === 'cycle_prev' || event.action === 'cycle_next') {
      const direction = event.action === 'cycle_next' ? 1 : -1
      queueMicrotask(() => handleCycle(direction))
      return
    }
    if (event.action === 'decorate_mode') {
      queueMicrotask(() => useGameStore.getState().toggleDecorateMode())
      return
    }
    if (event.action === 'rotate') {
      queueMicrotask(() => {
        const state = useGameStore.getState()
        if (state.isDecorating) state.rotateDecorationPreview()
      })
      return
    }
    if (event.action !== 'interact' && event.action !== 'cancel') return
    const action = event.action
    queueMicrotask(() => handleAction(action))
  })
}
