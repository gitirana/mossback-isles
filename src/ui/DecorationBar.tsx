import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { decorationsData, getDecoration } from '../core/data'
import { decorationCellStatus, isInputLocked, useGameStore } from '../core/gameState'
import type { CellStatus, InputDevice } from '../core/types'
import { seedBarStyle, seedNameStyle, seedRowStyle, slotCountStyle, slotStyle } from './barStyles'
import { DecorationIcon } from './DecorationIcon'
import { keyCapStyle, panelStyle } from './theme'
import {
  cancelGlyph,
  cycleNextGlyph,
  cyclePrevGlyph,
  decorateGlyph,
  deviceLabel,
  interactGlyph,
  navGlyph,
  rotateGlyph,
  useInputDevice,
} from './useInputDevice'

const { colors } = config
const { ringColors } = decorationsData.grid

const FRAME_BORDER = '#D9B58C'

const frameStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 14px 12px',
  borderRadius: 20,
  background: colors.uiBackground,
  border: `3px solid ${FRAME_BORDER}`,
  boxShadow: '0 4px 0 rgba(58, 44, 37, 0.22), 0 10px 22px rgba(58, 44, 37, 0.18)',
}

const emptySlotCountStyle: CSSProperties = {
  ...slotCountStyle,
  background: colors.uiAccent,
  color: colors.uiText,
}

const tipsStyle: CSSProperties = {
  ...panelStyle,
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '4px 14px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  whiteSpace: 'nowrap',
}

const tipStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
}

const deviceTagStyle: CSSProperties = {
  opacity: 0.6,
  fontWeight: 700,
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: 0.6,
}

const sealStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  padding: '4px 14px 4px 8px',
  borderRadius: 999,
  border: '2.5px solid #A66C3E',
  fontSize: 13,
  fontWeight: 800,
  zIndex: 40,
}

const hintStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  bottom: 12,
  right: 12,
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 12px 4px 6px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  opacity: 0.75,
}

function statusLabel(status: CellStatus): string {
  switch (status) {
    case 'valid':
      return 'Colocar'
    case 'occupied':
      return 'Recolher'
    case 'noStock':
      return 'Sem estoque'
    case 'invalid':
      return 'Bloqueado'
  }
}

function statusColor(status: CellStatus): string {
  if (status === 'valid') return ringColors.valid
  if (status === 'occupied') return ringColors.occupied
  return ringColors.invalid
}

function dotStyle(color: string): CSSProperties {
  return {
    width: 9,
    height: 9,
    borderRadius: 999,
    background: color,
    border: '1.5px solid rgba(58, 44, 37, 0.45)',
    boxSizing: 'border-box',
  }
}

interface TipsProps {
  device: InputDevice
  status: CellStatus
}

function DecorationTips({ device, status }: TipsProps) {
  return (
    <div style={tipsStyle}>
      <span style={deviceTagStyle}>{deviceLabel(device)}</span>
      <span style={tipStyle}>
        <span style={keyCapStyle}>{navGlyph(device)}</span>
        <span>Mover</span>
      </span>
      <span style={tipStyle}>
        <span style={keyCapStyle}>{interactGlyph(device)}</span>
        <span style={dotStyle(statusColor(status))} />
        <span>{statusLabel(status)}</span>
      </span>
      <span style={tipStyle}>
        <span style={keyCapStyle}>{rotateGlyph(device)}</span>
        <span>Girar</span>
      </span>
      <span style={tipStyle}>
        <span style={keyCapStyle}>{cancelGlyph(device)}</span>
        <span>Sair</span>
      </span>
    </div>
  )
}

export function DecorationBar() {
  const selectedId = useGameStore((state) => state.selectedDecorationId)
  const inventory = useGameStore((state) => state.decorationInventory)
  const status = useGameStore(decorationCellStatus)
  const device = useInputDevice()
  const selectedName = getDecoration(selectedId).name

  return (
    <div style={seedBarStyle}>
      <DecorationTips device={device} status={status} />
      <div style={seedNameStyle}>{selectedName}</div>
      <div style={frameStyle}>
        <span style={keyCapStyle}>{cyclePrevGlyph(device)}</span>
        <div style={seedRowStyle}>
          {decorationsData.items.map((item) => {
            const stock = inventory[item.id] ?? 0
            return (
              <div
                key={item.id}
                style={{ ...slotStyle(item.id === selectedId), opacity: stock > 0 || item.id === selectedId ? 1 : 0.55 }}
              >
                <DecorationIcon id={item.id} size={34} />
                <span style={stock > 0 ? slotCountStyle : emptySlotCountStyle}>{stock}</span>
              </div>
            )
          })}
        </div>
        <span style={keyCapStyle}>{cycleNextGlyph(device)}</span>
      </div>
    </div>
  )
}

export function DecorationBadge() {
  const isDecorating = useGameStore((state) => state.isDecorating)
  if (!isDecorating) return null
  return (
    <div style={sealStyle}>
      <DecorationIcon id="canteiro_flores" size={22} />
      <span>Modo Decoração</span>
    </div>
  )
}

export function DecorateHint() {
  const visible = useGameStore((state) => !state.isDecorating && !isInputLocked(state))
  const device = useInputDevice()
  if (!visible) return null
  return (
    <div style={hintStyle}>
      <span style={keyCapStyle}>{decorateGlyph(device)}</span>
      <span>Decorar</span>
    </div>
  )
}
