import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { cropsData, getCrop } from '../core/data'
import { ownedSeedIds, resolveSeed, useGameStore } from '../core/gameState'
import { BasketIcon, CoinIcon, CropIcon, SunIcon } from './CropIcon'
import { keyCapStyle, panelStyle, SANS_FONT } from './theme'
import { cycleNextGlyph, cyclePrevGlyph, useInputDevice } from './useInputDevice'

const { colors } = config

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

const seedBarStyle: CSSProperties = {
  position: 'fixed',
  bottom: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  fontFamily: SANS_FONT,
  color: colors.uiText,
  userSelect: 'none',
  pointerEvents: 'none',
}

const seedRowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
}

const seedNameStyle: CSSProperties = {
  ...panelStyle,
  padding: '2px 12px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
}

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

function slotStyle(selected: boolean): CSSProperties {
  return {
    position: 'relative',
    width: 54,
    height: 58,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    background: selected ? '#FFFBF2' : '#F1E4CB',
    border: `3px solid ${selected ? '#CC7045' : '#D9B58C'}`,
    boxShadow: selected
      ? '0 3px 0 rgba(166, 108, 62, 0.45), 0 0 0 3px rgba(204, 112, 69, 0.22)'
      : '0 2px 0 rgba(166, 108, 62, 0.25)',
    transform: selected ? 'translateY(-3px) scale(1.05)' : 'scale(1)',
    opacity: selected ? 1 : 0.8,
    transition: 'transform 120ms ease',
  }
}

const slotCountStyle: CSSProperties = {
  position: 'absolute',
  right: -6,
  bottom: -7,
  minWidth: 20,
  height: 20,
  padding: '0 5px',
  boxSizing: 'border-box',
  borderRadius: 999,
  background: colors.uiText,
  color: colors.uiBackground,
  fontSize: 12,
  fontWeight: 800,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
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
      <SeedBar />
      {aqueductLevel > 0 && <div style={irrigationStyle}>Aqueduto {aqueductLevel}/3 • Irrigação ativa</div>}
      {notice && (
        <div key={notice.id} style={noticeStyle}>
          {notice.text}
        </div>
      )}
    </>
  )
}
