import type { CSSProperties } from 'react'
import { config } from '../core/config'

const { colors } = config

export const SANS_FONT = 'ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif'

export const panelStyle: CSSProperties = {
  background: colors.uiBackground,
  color: colors.uiText,
  fontFamily: SANS_FONT,
  borderRadius: 14,
  boxShadow: '0 3px 0 rgba(58, 44, 37, 0.25)',
  userSelect: 'none',
  pointerEvents: 'none',
}

export const keyCapStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 22,
  height: 24,
  padding: '0 6px',
  boxSizing: 'border-box',
  borderRadius: 7,
  background: colors.uiAccent,
  color: colors.uiText,
  fontWeight: 700,
  fontSize: 12,
  borderBottom: '3px solid #B8566A',
}

export const SERIF_FONT = 'Georgia, "Times New Roman", serif'
