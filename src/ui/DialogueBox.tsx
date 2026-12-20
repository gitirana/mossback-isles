import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { getNpc } from '../core/data'
import { useGameStore } from '../core/gameState'
import { keyCapStyle, panelStyle } from './theme'
import { interactGlyph, useInputDevice } from './useInputDevice'

const { colors } = config

const boxStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  bottom: 64,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(92vw, 640px)',
  boxSizing: 'border-box',
  padding: '28px 22px 14px',
  border: `3px solid ${colors.uiAccent}`,
  zIndex: 40,
}

const nameStyle: CSSProperties = {
  position: 'absolute',
  top: -16,
  left: 18,
  padding: '3px 14px',
  borderRadius: 999,
  background: colors.uiAccent,
  color: colors.uiText,
  fontWeight: 700,
  fontSize: 14,
}

const textStyle: CSSProperties = {
  margin: 0,
  fontSize: 17,
  lineHeight: 1.5,
  minHeight: 52,
}

const hintStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: 6,
  marginTop: 8,
  fontSize: 12,
  opacity: 0.75,
}

export function DialogueBox() {
  const dialogue = useGameStore((state) => state.activeDialogue)
  const device = useInputDevice()
  if (!dialogue) return null

  const npc = getNpc(dialogue.npcId)
  const isLast = dialogue.currentIndex >= dialogue.lines.length - 1

  return (
    <div style={boxStyle}>
      <div style={nameStyle}>{npc?.name ?? ''}</div>
      <p style={textStyle}>{dialogue.lines[dialogue.currentIndex]}</p>
      <div style={hintStyle}>
        <span style={keyCapStyle}>{interactGlyph(device)}</span>
        <span>{isLast ? 'fechar' : 'continuar'}</span>
      </div>
    </div>
  )
}
