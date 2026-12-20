import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { input } from '../core/input'
import type { ActionName, InputDevice } from '../core/types'

const { colors, hud } = config

const DEVICE_LABEL: Record<InputDevice, string> = {
  gamepad: 'DualShock 4',
  keyboard: 'Teclado',
}

const badgeStyle: CSSProperties = {
  position: 'fixed',
  top: 12,
  left: 12,
  padding: '8px 12px',
  borderRadius: 10,
  background: colors.uiBackground,
  color: colors.uiText,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  fontSize: 12,
  lineHeight: 1.5,
  opacity: 0.92,
  pointerEvents: 'none',
  userSelect: 'none',
  boxShadow: '0 2px 0 rgba(58, 44, 37, 0.25)',
}

const noticeStyle: CSSProperties = {
  position: 'fixed',
  bottom: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  padding: '6px 14px',
  borderRadius: 999,
  background: colors.uiBackground,
  color: colors.uiText,
  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
  fontSize: 12,
  opacity: 0.85,
  pointerEvents: 'none',
  userSelect: 'none',
  whiteSpace: 'nowrap',
}

export function DebugHud() {
  const [device, setDevice] = useState<InputDevice>(input.state.lastDevice)
  const [action, setAction] = useState<ActionName | null>(null)

  useEffect(() => {
    let timer: number | undefined

    const unsubscribe = input.subscribe((event) => {
      if (event.type === 'device') {
        setDevice(event.device)
        return
      }
      setAction(event.action)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setAction(null), hud.actionDisplayMs)
    })

    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <div style={badgeStyle}>
        <div>Dispositivo: {DEVICE_LABEL[device]}</div>
        <div>Ação: {action ?? '—'}</div>
      </div>
      <div style={noticeStyle}>M1 — Greyboxing | Conecte o PS4 ou use WASD</div>
    </>
  )
}
