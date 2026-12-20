import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { useGameStore } from '../core/gameState'
import { keyCapStyle, panelStyle } from './theme'
import { interactGlyph, useInputDevice } from './useInputDevice'

const { colors } = config

const cardStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'min(86vw, 380px)',
  boxSizing: 'border-box',
  padding: '24px 28px 16px',
  textAlign: 'center',
  border: `3px solid ${colors.uiAccent}`,
  zIndex: 60,
}

const titleStyle: CSSProperties = {
  margin: '0 0 8px',
  fontSize: 26,
  fontWeight: 700,
}

const bodyStyle: CSSProperties = {
  margin: 0,
  fontSize: 17,
  lineHeight: 1.5,
}

const hintStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 6,
  marginTop: 16,
  fontSize: 12,
  opacity: 0.75,
}

function plural(amount: number, one: string, many: string): string {
  return amount === 1 ? one : many
}

export function DaySummaryCard() {
  const summary = useGameStore((state) => state.daySummary)
  const device = useInputDevice()
  if (!summary) return null

  const { dayEnded, itemsSold, coinsEarned } = summary
  const message =
    itemsSold > 0
      ? `Você vendeu ${itemsSold} ${plural(itemsSold, 'item', 'itens')} e ganhou ${coinsEarned} ${plural(coinsEarned, 'moeda', 'moedas')}.`
      : 'Um novo dia começa na ilha.'

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>Dia {dayEnded + 1}</h2>
      <p style={bodyStyle}>{message}</p>
      <div style={hintStyle}>
        <span style={keyCapStyle}>{interactGlyph(device)}</span>
        <span>continuar</span>
      </div>
    </div>
  )
}
