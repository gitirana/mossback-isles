import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { panelStyle, SANS_FONT } from './theme'

const { colors } = config

export const seedBarStyle: CSSProperties = {
  position: 'fixed',
  bottom: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  fontFamily: SANS_FONT,
  color: colors.uiText,
  userSelect: 'none',
  pointerEvents: 'none',
}

export const seedRowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
}

export const seedNameStyle: CSSProperties = {
  ...panelStyle,
  padding: '2px 12px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
}

export function slotStyle(selected: boolean): CSSProperties {
  return {
    position: 'relative',
    width: 54,
    height: 58,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    background: selected ? '#FFFBF2' : '#F1E4CB',
    border: `3px solid ${selected ? '#CC7045' : '#D9B58C'}`,
    boxShadow: selected
      ? '0 3px 0 rgba(166, 108, 62, 0.45), 0 0 0 3px rgba(204, 112, 69, 0.22)'
      : '0 2px 0 rgba(166, 108, 62, 0.25)',
    transform: selected ? 'translateY(-3px) scale(1.05)' : 'scale(1)',
    opacity: selected ? 1 : 0.8,
    transition: 'transform 120ms ease',
  }
}

export const slotCountStyle: CSSProperties = {
  position: 'absolute',
  right: -6,
  bottom: -7,
  minWidth: 20,
  height: 20,
  padding: '0 5px',
  boxSizing: 'border-box',
  borderRadius: 999,
  background: colors.uiText,
  color: colors.uiBackground,
  fontSize: 12,
  fontWeight: 800,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
