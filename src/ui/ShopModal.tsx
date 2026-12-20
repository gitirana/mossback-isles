import { cropsData, getNpc } from '../core/data'
import { SEED_SELLER_ID, useGameStore } from '../core/gameState'
import { CoinIcon, CropIcon, SunIcon } from './CropIcon'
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
    <MenuFrame title={shopName} coins={coins}>
      <div style={gridStyle}>
        {cropsData.crops.map((crop, index) => {
          const selected = index === shopIndex
          const canBuy = coins >= crop.buyPrice
          return (
            <div key={crop.id} style={cardStyle(selected, !canBuy)}>
              <div style={iconBadgeStyle(selected)}>
                <CropIcon id={crop.id} size={40} />
              </div>
              <div style={cardNameStyle}>{crop.name}</div>
              <div style={cardMetaStyle}>
                <SunIcon size={15} />
                <span>
                  {crop.growthDays} {plural(crop.growthDays, 'dia', 'dias')}
                </span>
              </div>
              <div style={cardMetaStyle}>
                <CoinIcon size={16} />
                <span>{crop.buyPrice}</span>
              </div>
              <div style={cardSubStyle}>Você tem: {seeds[crop.id] ?? 0}</div>
            </div>
          )
        })}
      </div>
      <MenuHints device={device} confirmLabel="comprar" confirmEnabled={affordable} />
    </MenuFrame>
  )
}
