import { config } from './config'
import type {
  ActionName,
  InputDevice,
  InputEvent,
  InputListener,
  InputState,
  InputSystem,
  Vec2,
} from './types'

const KEY_ACTIONS: Record<ActionName, readonly string[]> = {
  interact: ['KeyE', 'Space'],
  cancel: ['Escape'],
  cycle_prev: ['KeyQ'],
  cycle_next: ['KeyR'],
  decorate_mode: ['KeyB'],
  rotate: ['KeyF'],
  pause: ['Tab'],
}

const KEY_MOVE = {
  up: ['KeyW', 'ArrowUp'],
  down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
} as const

const PAD_BUTTONS: Record<ActionName, number> = {
  interact: 0,
  cancel: 1,
  rotate: 2,
  decorate_mode: 3,
  cycle_prev: 4,
  cycle_next: 5,
  pause: 9,
}

const PAD_DPAD_UP = 12
const PAD_DPAD_DOWN = 13
const PAD_DPAD_LEFT = 14
const PAD_DPAD_RIGHT = 15

const NAV_THRESHOLD = 0.55
const NAV_REPEAT_MS = 200
const NAV_MIN_GAP_MS = 90

const PAD_AXIS_X = 0
const PAD_AXIS_Y = 1

const ACTION_NAMES = Object.keys(KEY_ACTIONS) as ActionName[]

const CAPTURED_KEYS = new Set<string>([
  ...ACTION_NAMES.flatMap((name) => KEY_ACTIONS[name]),
  ...Object.values(KEY_MOVE).flat(),
])

const keyToAction = new Map<string, ActionName>()
for (const name of ACTION_NAMES) {
  for (const code of KEY_ACTIONS[name]) keyToAction.set(code, name)
}

export function applyRadialDeadzone(x: number, y: number, deadzone: number, out: Vec2): Vec2 {
  const magnitude = Math.hypot(x, y)
  if (magnitude <= deadzone) {
    out.x = 0
    out.y = 0
    return out
  }
  const scaled = (Math.min(magnitude, 1) - deadzone) / (1 - deadzone)
  out.x = (x / magnitude) * scaled
  out.y = (y / magnitude) * scaled
  return out
}

function isHeld(held: ReadonlySet<string>, codes: readonly string[]): boolean {
  return codes.some((code) => held.has(code))
}

function pickGamepad(): Gamepad | null {
  if (typeof navigator === 'undefined' || !navigator.getGamepads) return null
  const pads = Array.from(navigator.getGamepads()).filter(
    (pad): pad is Gamepad => pad !== null && pad.connected,
  )
  return pads.find((pad) => pad.mapping === 'standard') ?? pads[0] ?? null
}

export function createInputSystem(deadzone: number): InputSystem {
  const pressed = new Set<ActionName>()
  const state: InputState = {
    move: { x: 0, y: 0 },
    pressed,
    lastDevice: 'keyboard',
  }

  const listeners = new Set<InputListener>()
  const heldKeys = new Set<string>()
  const pendingActions: ActionName[] = []
  const previousPadButtons = new Map<ActionName, boolean>()
  const padVector: Vec2 = { x: 0, y: 0 }
  let navDx = 0
  let navDy = 0
  let navRepeatAt = 0
  let navMinAt = 0

  const emit = (event: InputEvent): void => {
    listeners.forEach((listener) => listener(event))
  }

  const setDevice = (device: InputDevice): void => {
    if (state.lastDevice === device) return
    state.lastDevice = device
    emit({ type: 'device', device })
  }

  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (!CAPTURED_KEYS.has(event.code)) return
    event.preventDefault()
    setDevice('keyboard')
    if (event.repeat) return
    heldKeys.add(event.code)
    const action = keyToAction.get(event.code)
    if (action) pendingActions.push(action)
  }

  const onKeyUp = (event: KeyboardEvent): void => {
    if (!CAPTURED_KEYS.has(event.code)) return
    event.preventDefault()
    heldKeys.delete(event.code)
  }

  const onBlur = (): void => {
    heldKeys.clear()
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onBlur)

  const update = (): void => {
    pressed.clear()

    let keyX = 0
    let keyY = 0
    if (isHeld(heldKeys, KEY_MOVE.right)) keyX += 1
    if (isHeld(heldKeys, KEY_MOVE.left)) keyX -= 1
    if (isHeld(heldKeys, KEY_MOVE.up)) keyY += 1
    if (isHeld(heldKeys, KEY_MOVE.down)) keyY -= 1
    const keyLength = Math.hypot(keyX, keyY)
    if (keyLength > 1) {
      keyX /= keyLength
      keyY /= keyLength
    }

    const pad = pickGamepad()
    let padActive = false
    padVector.x = 0
    padVector.y = 0

    if (pad) {
      const rawX = pad.axes[PAD_AXIS_X] ?? 0
      const rawY = -(pad.axes[PAD_AXIS_Y] ?? 0)
      applyRadialDeadzone(rawX, rawY, deadzone, padVector)
      if (padVector.x !== 0 || padVector.y !== 0) padActive = true

      let dpadX = 0
      let dpadY = 0
      if (pad.buttons[PAD_DPAD_RIGHT]?.pressed) dpadX += 1
      if (pad.buttons[PAD_DPAD_LEFT]?.pressed) dpadX -= 1
      if (pad.buttons[PAD_DPAD_UP]?.pressed) dpadY += 1
      if (pad.buttons[PAD_DPAD_DOWN]?.pressed) dpadY -= 1
      if (dpadX !== 0 || dpadY !== 0) {
        padVector.x += dpadX
        padVector.y += dpadY
        padActive = true
      }

      for (const name of ACTION_NAMES) {
        const down = pad.buttons[PAD_BUTTONS[name]]?.pressed ?? false
        const wasDown = previousPadButtons.get(name) ?? false
        previousPadButtons.set(name, down)
        if (down && !wasDown) {
          pendingActions.push(name)
          padActive = true
        }
      }
    } else {
      previousPadButtons.clear()
    }

    if (padActive) setDevice('gamepad')

    let moveX = keyX + padVector.x
    let moveY = keyY + padVector.y
    const moveLength = Math.hypot(moveX, moveY)
    if (moveLength > 1) {
      moveX /= moveLength
      moveY /= moveLength
    }
    state.move.x = moveX
    state.move.y = moveY

    let wantDx = 0
    let wantDy = 0
    if (Math.abs(moveX) >= Math.abs(moveY)) {
      if (moveX > NAV_THRESHOLD) wantDx = 1
      else if (moveX < -NAV_THRESHOLD) wantDx = -1
    } else if (moveY > NAV_THRESHOLD) wantDy = -1
    else if (moveY < -NAV_THRESHOLD) wantDy = 1

    if (wantDx === 0 && wantDy === 0) {
      navDx = 0
      navDy = 0
    } else {
      const now = performance.now()
      const changed = wantDx !== navDx || wantDy !== navDy
      const ready = changed ? now >= navMinAt : now >= navRepeatAt
      if (ready) {
        navDx = wantDx
        navDy = wantDy
        navRepeatAt = now + NAV_REPEAT_MS
        navMinAt = now + NAV_MIN_GAP_MS
        emit({ type: 'nav', dx: wantDx, dy: wantDy })
      }
    }

    for (const action of pendingActions) {
      pressed.add(action)
      emit({ type: 'action', action })
    }
    pendingActions.length = 0
  }

  const subscribe = (listener: InputListener): (() => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  const dispose = (): void => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('blur', onBlur)
    listeners.clear()
  }

  return { state, update, subscribe, dispose }
}

export const input: InputSystem = createInputSystem(config.input.deadzone)

if (import.meta.hot) {
  import.meta.hot.dispose(() => input.dispose())
}
