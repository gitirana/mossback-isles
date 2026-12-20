import { useSyncExternalStore } from 'react'
import { input } from '../core/input'
import type { InputDevice } from '../core/types'

function subscribe(onChange: () => void): () => void {
  return input.subscribe((event) => {
    if (event.type === 'device') onChange()
  })
}

function getSnapshot(): InputDevice {
  return input.state.lastDevice
}

export function useInputDevice(): InputDevice {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function interactGlyph(device: InputDevice): string {
  return device === 'gamepad' ? '✕' : 'E'
}

export function cancelGlyph(device: InputDevice): string {
  return device === 'gamepad' ? '○' : 'Esc'
}

export function cyclePrevGlyph(device: InputDevice): string {
  return device === 'gamepad' ? 'L1' : 'Q'
}

export function cycleNextGlyph(device: InputDevice): string {
  return device === 'gamepad' ? 'R1' : 'R'
}

export function navGlyph(device: InputDevice): string {
  return device === 'gamepad' ? '✥' : '↑↓←→'
}

export function navLabel(device: InputDevice): string {
  return device === 'gamepad' ? 'analógico / D-pad' : 'WASD / setas'
}

export function rotateGlyph(device: InputDevice): string {
  return device === 'gamepad' ? '□' : 'F'
}

export function decorateGlyph(device: InputDevice): string {
  return device === 'gamepad' ? '△' : 'B'
}

export function deviceLabel(device: InputDevice): string {
  return device === 'gamepad' ? 'Controle' : 'Teclado'
}
