import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { cropsData, getNpc } from '../core/data'
import { SEED_SELLER_ID, useGameStore } from '../core/gameState'
import { keyCapStyle, panelStyle } from './theme'
import {
  cancelGlyph,
  cycleNextGlyph,
  cyclePrevGlyph,
  interactGlyph,
  useInputDevice,
} from './useInputDevice'

const { colors } = config

const cardStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'min(88vw, 400px)',
  boxSizing: 'border-box',
  padding: '24px 26px 16px',
  border: `3px solid ${colors.uiAccent}`,
  zIndex: 60,
}

const headerStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: 12,
  marginBottom: 16,
}

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
}

const balanceStyle: CSSProperties = {
  fontSize: 15,
  fontWeight: 600,
  whiteSpace: 'nowrap',
}

const rowStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  padding: '10px 14px',
  borderRadius: 10,
  border: `2px solid ${colors.uiAccent}`,
  background: colors.rim,
  fontSize: 16,
  fontWeight: 600,
}

const rowsStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
}

const ownedStyle: CSSProperties = {
  marginTop: 8,
  fontSize: 13,
  opacity: 0.7,
}

const nameStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
}

const dotStyle: CSSProperties = {
  width: 12,
  height: 12,
  borderRadius: 999,
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.uiText}`,
}

const hintsStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: 14,
  marginTop: 14,
  fontSize: 12,
}

const hintStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
}

function plural(amount: number, one: string, many: string): string {
  return amount === 1 ? one : many
}

export function ShopModal() {
  const open = useGameStore((state) => state.shopOpen)
  const coins = useGameStore((state) => state.coins)
  const seeds = useGameStore((state) => state.seeds)
  const shopIndex = useGameStore((state) => state.shopIndex)
  const device = useInputDevice()
  if (!open) return null

  const shopName = getNpc(SEED_SELLER_ID)?.shopName ?? ''
  const focused = cropsData.crops[shopIndex]
  const affordable = focused !== undefined && coins >= focused.buyPrice

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>{shopName}</h2>
        <span style={balanceStyle}>
          {coins} {plural(coins, 'moeda', 'moedas')}
        </span>
      </div>
      <div style={rowsStyle}>
        {cropsData.crops.map((crop, index) => {
          const isFocused = index === shopIndex
          const canBuy = coins >= crop.buyPrice
          return (
            <div
              key={crop.id}
              style={{
                ...rowStyle,
                opacity: canBuy ? 1 : 0.5,
                background: isFocused ? colors.uiBackground : colors.rim,
                borderColor: isFocused ? colors.uiText : colors.uiAccent,
              }}
            >
              <span style={nameStyle}>
                <span style={{ ...dotStyle, background: crop.colors.highlight }} />
                {crop.name}
              </span>
              <span>
                {crop.buyPrice} {plural(crop.buyPrice, 'moeda', 'moedas')}
              </span>
            </div>
          )
        })}
      </div>
      <div style={ownedStyle}>
        {focused ? `Sementes de ${focused.name} que você tem: ${seeds[focused.id] ?? 0}` : ''}
      </div>
      <div style={hintsStyle}>
        <span style={hintStyle}>
          <span style={keyCapStyle}>{cyclePrevGlyph(device)}</span>
          <span style={keyCapStyle}>{cycleNextGlyph(device)}</span>
          <span>escolher</span>
        </span>
        <span style={{ ...hintStyle, opacity: affordable ? 1 : 0.4 }}>
          <span style={keyCapStyle}>{interactGlyph(device)}</span>
          <span>comprar</span>
        </span>
        <span style={hintStyle}>
          <span style={keyCapStyle}>{cancelGlyph(device)}</span>
          <span>fechar</span>
        </span>
      </div>
    </div>
  )
}
