import type { CSSProperties } from 'react'
import { getCrop } from '../core/data'
import { sellableCropIds, useGameStore } from '../core/gameState'
import { BasketIcon, CoinIcon, CropIcon } from './CropIcon'
import {
  cardMetaStyle,
  cardNameStyle,
  cardStyle,
  cardSubStyle,
  gridStyle,
  iconBadgeStyle,
  plural,
} from './menuStyles'
import { MenuFrame, MenuHints } from './menuParts'
import { useInputDevice } from './useInputDevice'

const emptyStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  padding: '18px 12px',
  borderRadius: 14,
  border: '3px dashed #D9B58C',
  background: '#F8EBD5',
  textAlign: 'center',
  fontSize: 14,
  fontWeight: 600,
  lineHeight: 1.4,
}

const totalStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  marginTop: 12,
  padding: '7px 12px',
  borderRadius: 12,
  background: '#F1E4CB',
  border: '2px solid #D9B58C',
  fontSize: 13,
  fontWeight: 700,
}

export function SellModal() {
  const open = useGameStore((state) => state.sellOpen)
  const coins = useGameStore((state) => state.coins)
  const harvestedByCrop = useGameStore((state) => state.harvestedByCrop)
  const bin = useGameStore((state) => state.shippingBin)
  const sellIndex = useGameStore((state) => state.sellIndex)
  const device = useInputDevice()
  if (!open) return null

  const ids = sellableCropIds({ harvestedByCrop })
  const current = Math.min(sellIndex, Math.max(ids.length - 1, 0))
  const empty = ids.length === 0

  return (
    <MenuFrame title="Caixa de venda" coins={coins}>
      {empty ? (
        <div style={emptyStyle}>
          <BasketIcon size={40} />
          <span>
            {bin.items > 0
              ? 'A mochila está vazia. Tudo o que você colheu já está na caixa!'
              : 'Sua mochila está vazia. Colha algo no canteiro e volte aqui.'}
          </span>
        </div>
      ) : (
        <div style={gridStyle}>
          {ids.map((id, index) => {
            const crop = getCrop(id)
            const selected = index === current
            return (
              <div key={id} style={cardStyle(selected, false)}>
                <div style={iconBadgeStyle(selected)}>
                  <CropIcon id={id} size={40} />
                </div>
                <div style={cardNameStyle}>{crop.name}</div>
                <div style={cardMetaStyle}>
                  <CoinIcon size={16} />
                  <span>{crop.sellPrice} cada</span>
                </div>
                <div style={cardSubStyle}>Na mochila: {harvestedByCrop[id] ?? 0}</div>
                <div style={cardSubStyle}>Na caixa: {bin.byCrop[id] ?? 0}</div>
              </div>
            )
          })}
        </div>
      )}
      <div style={totalStyle}>
        <CoinIcon size={18} />
        <span>
          {bin.items > 0
            ? `${bin.items} ${plural(bin.items, 'item', 'itens')} na caixa · +${bin.value} ${plural(bin.value, 'moeda', 'moedas')} ao dormir`
            : 'Nada na caixa ainda'}
        </span>
      </div>
      <MenuHints device={device} confirmLabel="depositar 1" confirmEnabled={!empty} />
    </MenuFrame>
  )
}
