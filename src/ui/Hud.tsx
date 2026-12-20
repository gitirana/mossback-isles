import type { CSSProperties } from 'react'
import { cropsData, getCrop } from '../core/data'
import { ownedSeedIds, resolveSeed, useGameStore } from '../core/gameState'
import { BasketIcon, CoinIcon, CropIcon, SunIcon } from './CropIcon'
import { DecorationBar, DecorationBadge, DecorateHint } from './DecorationBar'
import { seedBarStyle, seedNameStyle, seedRowStyle, slotCountStyle, slotStyle } from './barStyles'
import { keyCapStyle, panelStyle } from './theme'
import { cycleNextGlyph, cyclePrevGlyph, useInputDevice } from './useInputDevice'

const topRightStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: 12,
  right: 12,
  display: 'flex',
  gap: 16,
  padding: '8px 16px',
  fontSize: 15,
  fontWeight: 600,
}

const bottomLeftStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  bottom: 12,
  left: 12,
  display: 'flex',
  gap: 14,
  padding: '8px 14px',
  fontSize: 14,
}

const noticeStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  top: 64,
  left: '50%',
  transform: 'translateX(-50%)',
  maxWidth: 'min(92vw, 520px)',
  padding: '8px 16px',
  borderRadius: 999,
  fontSize: 14,
  textAlign: 'center',
  zIndex: 70,
}

const irrigationStyle: CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  bottom: 56,
  left: 12,
  padding: '4px 12px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  opacity: 0.9,
}

const mutedStyle: CSSProperties = { opacity: 0.7 }

const phaseStyle: CSSProperties = { opacity: 0.7, fontWeight: 500 }

const emptyBarStyle: CSSProperties = {
  ...panelStyle,
  padding: '6px 14px',
  fontSize: 14,
}

const iconTextStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
}

function SeedBar() {
  const seeds = useGameStore((state) => state.seeds)
  const selectedSeed = useGameStore((state) => state.selectedSeed)
  const device = useInputDevice()
  const owned = ownedSeedIds(seeds)
  const current = resolveSeed({ seeds, selectedSeed })

  if (owned.length === 0) {
    return (
      <div style={seedBarStyle}>
        <div style={emptyBarStyle}>
          <span style={mutedStyle}>Sem sementes</span>
        </div>
      </div>
    )
  }

  const currentName = current === null ? '' : getCrop(current).name

  return (
    <div style={seedBarStyle}>
      {currentName && <div style={seedNameStyle}>{currentName}</div>}
      <div style={seedRowStyle}>
        {owned.length > 1 && <span style={keyCapStyle}>{cyclePrevGlyph(device)}</span>}
        {cropsData.crops
          .filter((crop) => owned.includes(crop.id))
          .map((crop) => (
            <div key={crop.id} style={slotStyle(crop.id === current)}>
              <CropIcon id={crop.id} size={32} />
              <span style={slotCountStyle}>{seeds[crop.id] ?? 0}</span>
            </div>
          ))}
        {owned.length > 1 && <span style={keyCapStyle}>{cycleNextGlyph(device)}</span>}
      </div>
    </div>
  )
}

export function Hud() {
  const day = useGameStore((state) => state.day)
  const coins = useGameStore((state) => state.coins)
  const dayPhase = useGameStore((state) => state.dayPhase)
  const harvested = useGameStore((state) => state.harvested)
  const binItems = useGameStore((state) => state.shippingBin.items)
  const notice = useGameStore((state) => state.notice)
  const isDecorating = useGameStore((state) => state.isDecorating)
  const aqueductLevel = useGameStore((state) => (state.aqueduct1Restored ? state.fountainLevel : 0))

  return (
    <>
      <div style={topRightStyle}>
        <span style={iconTextStyle}>
          <SunIcon size={18} />
          <span>
            Dia {day} <span style={phaseStyle}>· {dayPhase}</span>
          </span>
        </span>
        <span style={iconTextStyle}>
          <CoinIcon size={18} />
          <span>{coins}</span>
        </span>
      </div>
      <div style={bottomLeftStyle}>
        <span style={iconTextStyle}>
          <BasketIcon size={18} />
          <span>{harvested}</span>
        </span>
        {binItems > 0 && <span style={mutedStyle}>Na caixa: {binItems}</span>}
      </div>
      {isDecorating ? <DecorationBar /> : <SeedBar />}
      <DecorationBadge />
      <DecorateHint />
      {aqueductLevel > 0 && <div style={irrigationStyle}>Aqueduto {aqueductLevel}/3 • Irrigação ativa</div>}
      {notice && (
        <div key={notice.id} style={noticeStyle}>
          {notice.text}
        </div>
      )}
    </>
  )
}
