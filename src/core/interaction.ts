import { config, plotLayout } from './config'
import { getCrop } from './data'
import { isInputLocked, pickSeedCrop, useGameStore } from './gameState'
import type { GameStore } from './gameState'
import { input } from './input'
import { playerTransform } from './playerTransform'
import type { BoxCollider, CircleCollider } from './types'

export type InteractableKind = 'plot' | 'door' | 'bin' | 'boatman'

export type ActionId = 'plant' | 'water' | 'harvest' | 'sleep' | 'sell' | 'sellEmpty' | 'talk'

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
}

export interface FocusInfo {
  id: string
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
  sellEmpty: 'Vender (vazio)',
  talk: 'Falar',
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
      return plot.watered ? null : 'water'
    }
    case 'door':
      return 'sleep'
    case 'bin':
      return state.harvested > 0 ? 'sell' : 'sellEmpty'
    case 'boatman':
      return 'talk'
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
  const candidate = isInputLocked(state) ? null : pickCandidate(state)
  const nextId = candidate?.interactable.id ?? null
  const nextLabel = candidate ? ACTION_LABEL[candidate.action] : null
  if (nextId === (currentFocus?.id ?? null) && nextLabel === (currentFocus?.label ?? null)) return

  currentFocus =
    candidate && nextLabel
      ? {
          id: candidate.interactable.id,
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
    case 'sell': {
      const amount = store.depositHarvest()
      if (amount > 0) {
        store.showNotice(
          `${amount} ${amount === 1 ? 'colheita deixada' : 'colheitas deixadas'} na caixa. O pagamento chega quando você dormir.`,
        )
      }
      break
    }
    case 'sellEmpty':
      store.showNotice('Nada para vender ainda. Colha algo primeiro.')
      break
    case 'sleep':
      beginSleep()
      break
    case 'talk':
      if (interactable.npcId) store.openDialogue(interactable.npcId)
      break
  }
}

function handleAction(action: 'interact' | 'cancel'): void {
  const state = useGameStore.getState()
  if (state.sleeping) return

  if (state.daySummary) {
    state.closeSummary()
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

export function attachInteractionController(): () => void {
  return input.subscribe((event) => {
    if (event.type !== 'action') return
    if (event.action !== 'interact' && event.action !== 'cancel') return
    const action = event.action
    queueMicrotask(() => handleAction(action))
  })
}
