import { useCallback, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { focusStore, indicatorAnchor } from '../core/interaction'
import { keyCapStyle, SANS_FONT } from './theme'
import { interactGlyph, useInputDevice } from './useInputDevice'

const { colors } = config

const anchorStyle: CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  opacity: 0,
  transition: 'opacity 120ms ease',
  pointerEvents: 'none',
  willChange: 'transform, opacity',
  zIndex: 30,
}

const pillStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '3px 12px 3px 4px',
  borderRadius: 999,
  background: colors.uiBackground,
  color: colors.uiText,
  border: `2px solid ${colors.uiAccent}`,
  fontFamily: SANS_FONT,
  fontSize: 13,
  fontWeight: 600,
  whiteSpace: 'nowrap',
  userSelect: 'none',
  boxShadow: '0 2px 0 rgba(58, 44, 37, 0.25)',
}

export function InteractionPrompt() {
  const focus = useSyncExternalStore(focusStore.subscribe, focusStore.getSnapshot)
  const device = useInputDevice()
  const attach = useCallback((element: HTMLDivElement | null) => {
    indicatorAnchor.element = element
  }, [])

  return (
    <div ref={attach} style={anchorStyle}>
      {focus && (
        <div style={pillStyle}>
          <span style={keyCapStyle}>{interactGlyph(device)}</span>
          <span>{focus.label}</span>
        </div>
      )}
    </div>
  )
}
