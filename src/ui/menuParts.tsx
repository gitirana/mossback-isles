import type { CSSProperties, ReactNode } from 'react'
import { config } from '../core/config'
import { CoinIcon } from './CropIcon'
import { menuFrameStyle, plural, TERRACOTTA } from './menuStyles'
import { keyCapStyle } from './theme'
import { cancelGlyph, interactGlyph, navGlyph, navLabel } from './useInputDevice'
import type { InputDevice } from '../core/types'

const { colors } = config

const AWNING_STRIPES = 8


const awningStyle: CSSProperties = {
  display: 'flex',
  height: 30,
  margin: '-3px -3px 0',
  borderRadius: '16px 16px 0 0',
  overflow: 'hidden',
}

const bodyStyle: CSSProperties = {
  padding: '14px 20px 0',
}

const headerStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  marginBottom: 14,
}

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: 20,
  fontWeight: 800,
}

const balanceStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '3px 10px 3px 6px',
  borderRadius: 999,
  background: '#F1E4CB',
  border: '2px solid #D9B58C',
  fontSize: 15,
  fontWeight: 700,
  whiteSpace: 'nowrap',
}


const hintsStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '6px 16px',
  marginTop: 14,
  fontSize: 12,
}

const hintStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
}


function Awning() {
  return (
    <div style={awningStyle}>
      {Array.from({ length: AWNING_STRIPES }, (_, index) => (
        <div
          key={index}
          style={{
            flex: 1,
            background: index % 2 === 0 ? TERRACOTTA : colors.uiBackground,
            borderRadius: '0 0 14px 14px',
            borderBottom: '3px solid rgba(166, 108, 62, 0.45)',
            boxSizing: 'border-box',
          }}
        />
      ))}
    </div>
  )
}

interface MenuFrameProps {
  title: string
  coins: number
  children: ReactNode
}

export function MenuFrame({ title, coins, children }: MenuFrameProps) {
  return (
    <div style={menuFrameStyle}>
      <Awning />
      <div style={bodyStyle}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>{title}</h2>
          <span style={balanceStyle}>
            <CoinIcon size={18} />
            {coins} {plural(coins, 'moeda', 'moedas')}
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

interface MenuHintsProps {
  device: InputDevice
  confirmLabel: string
  confirmEnabled: boolean
}

export function MenuHints({ device, confirmLabel, confirmEnabled }: MenuHintsProps) {
  return (
    <div style={hintsStyle}>
      <span style={hintStyle}>
        <span style={keyCapStyle}>{navGlyph(device)}</span>
        <span>{navLabel(device)}</span>
      </span>
      <span style={{ ...hintStyle, opacity: confirmEnabled ? 1 : 0.4 }}>
        <span style={keyCapStyle}>{interactGlyph(device)}</span>
        <span>{confirmLabel}</span>
      </span>
      <span style={hintStyle}>
        <span style={keyCapStyle}>{cancelGlyph(device)}</span>
        <span>fechar</span>
      </span>
    </div>
  )
}





