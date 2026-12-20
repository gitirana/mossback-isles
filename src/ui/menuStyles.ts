import type { CSSProperties } from 'react'
import { panelStyle } from './theme'


export const TERRACOTTA = '#CC7045'

export const menuFrameStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'min(92vw, 470px)',
  boxSizing: 'border-box',
  padding: '0 0 14px',
  border: '3px solid #A66C3E',
  borderRadius: 18,
  boxShadow: '0 5px 0 rgba(58, 44, 37, 0.25), 0 14px 30px rgba(58, 44, 37, 0.3)',
  zIndex: 60,
  overflow: 'visible',
}

export const gridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 10,
}

export function plural(amount: number, one: string, many: string): string {
  return amount === 1 ? one : many
}

export function cardStyle(selected: boolean, dimmed: boolean): CSSProperties {
  return {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '12px 8px 10px',
    borderRadius: 14,
    boxSizing: 'border-box',
    border: `3px solid ${selected ? TERRACOTTA : '#D9B58C'}`,
    background: selected ? '#FFFBF2' : '#F1E4CB',
    boxShadow: selected
      ? `0 3px 0 rgba(166, 108, 62, 0.45), 0 0 0 4px rgba(204, 112, 69, 0.22)`
      : '0 2px 0 rgba(166, 108, 62, 0.25)',
    transform: selected ? 'scale(1.03)' : 'scale(1)',
    transition: 'transform 120ms ease, background 120ms ease, box-shadow 120ms ease',
    opacity: dimmed ? 0.55 : 1,
    textAlign: 'center',
  }
}

export function iconBadgeStyle(selected: boolean): CSSProperties {
  return {
    width: 58,
    height: 58,
    borderRadius: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: selected ? '#FBE3D2' : '#F8EBD5',
    border: `2.5px solid ${selected ? '#E9A27C' : '#E5CBA6'}`,
    boxSizing: 'border-box',
  }
}

export const cardNameStyle: CSSProperties = {
  fontSize: 15,
  fontWeight: 800,
  lineHeight: 1.15,
}

export const cardMetaStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 5,
  fontSize: 13,
  fontWeight: 700,
}

export const cardSubStyle: CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  opacity: 0.7,
}
