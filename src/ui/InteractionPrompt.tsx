import { useCallback, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { focusStore, indicatorAnchor } from '../core/interaction'
import { ActionIcon } from './ActionIcon'
import { keyCapStyle, SANS_FONT } from './theme'
import { interactGlyph, useInputDevice } from './useInputDevice'

const BALLOON_BG = '#FAF3E6'
const BALLOON_BORDER = '#A66C3E'
const TAIL_SIZE = 10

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

const popStyle: CSSProperties = {
  transformOrigin: '50% 100%',
  animation: 'balloon-pop 220ms cubic-bezier(0.2, 1.4, 0.4, 1) both',
}

const bobStyle: CSSProperties = {
  position: 'relative',
  marginBottom: TAIL_SIZE,
  animation: 'balloon-bob 1.8s ease-in-out 220ms infinite',
}

const balloonStyle: CSSProperties = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  padding: '5px 13px 5px 6px',
  borderRadius: 999,
  background: BALLOON_BG,
  color: '#3A2C25',
  border: `2.5px solid ${BALLOON_BORDER}`,
  fontFamily: SANS_FONT,
  fontSize: 14,
  fontWeight: 700,
  whiteSpace: 'nowrap',
  userSelect: 'none',
  boxShadow: '0 3px 0 rgba(58, 44, 37, 0.18), 0 6px 14px rgba(58, 44, 37, 0.25)',
}

const tailStyle: CSSProperties = {
  position: 'absolute',
  left: '50%',
  bottom: -TAIL_SIZE / 2 - 3,
  width: TAIL_SIZE,
  height: TAIL_SIZE,
  marginLeft: -TAIL_SIZE / 2,
  background: BALLOON_BG,
  borderRight: `2.5px solid ${BALLOON_BORDER}`,
  borderBottom: `2.5px solid ${BALLOON_BORDER}`,
  borderBottomRightRadius: 3,
  transform: 'rotate(45deg)',
  boxSizing: 'border-box',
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
        <div key={`${focus.id}-${focus.action}`} style={popStyle}>
          <div className="balloon-bob" style={bobStyle}>
            <div style={balloonStyle}>
              <span style={keyCapStyle}>{interactGlyph(device)}</span>
              <ActionIcon action={focus.action} size={20} />
              <span>{focus.label}</span>
            </div>
            <span style={tailStyle} />
          </div>
        </div>
      )}
    </div>
  )
}
