import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { useGameStore } from '../core/gameState'
import { keyCapStyle, panelStyle, SERIF_FONT } from './theme'
import { cancelGlyph, interactGlyph, useInputDevice } from './useInputDevice'

const { colors } = config

const cardStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'min(88vw, 460px)',
  maxHeight: '86vh',
  overflow: 'hidden',
  boxSizing: 'border-box',
  padding: '28px 32px 16px',
  background: colors.noteSheet,
  color: colors.uiText,
  border: `3px solid ${colors.rim}`,
  zIndex: 60,
}

const titleStyle: CSSProperties = {
  margin: '0 0 6px',
  fontFamily: SERIF_FONT,
  fontSize: 24,
  fontWeight: 700,
  textAlign: 'center',
}

const dividerStyle: CSSProperties = {
  width: 56,
  height: 4,
  margin: '0 auto 16px',
  borderRadius: 999,
  background: colors.uiAccent,
}

const paragraphStyle: CSSProperties = {
  margin: '0 0 12px',
  fontFamily: SERIF_FONT,
  fontSize: 16,
  lineHeight: 1.6,
  fontStyle: 'italic',
}

const hintStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: 6,
  marginTop: 10,
  fontSize: 12,
  opacity: 0.75,
}

export function NoteModal() {
  const note = useGameStore((state) => state.activeNote)
  const device = useInputDevice()
  if (!note) return null

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>{note.title}</h2>
      <div style={dividerStyle} />
      {note.body.map((paragraph) => (
        <p key={paragraph} style={paragraphStyle}>
          {paragraph}
        </p>
      ))}
      <div style={hintStyle}>
        <span style={keyCapStyle}>{interactGlyph(device)}</span>
        <span>ou</span>
        <span style={keyCapStyle}>{cancelGlyph(device)}</span>
        <span>fechar</span>
      </div>
    </div>
  )
}
