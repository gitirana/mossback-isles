import type { CSSProperties } from 'react'
import { config } from '../core/config'
import { cropsData } from '../core/data'
import { ownedSeedIds, resolveSeed, useGameStore } from '../core/gameState'
import { keyCapStyle, panelStyle } from './theme'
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
  ...panelStyle,
  position: 'fixed',
  bottom: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '6px 10px',
  fontSize: 14,
}

const seedChipStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 10px',
  borderRadius: 999,
  border: '2px solid transparent',
  fontWeight: 600,
}

const seedChipSelectedStyle: CSSProperties = {
  ...seedChipStyle,
  border: `2px solid ${colors.uiAccent}`,
  background: colors.rim,
}

const seedDotStyle: CSSProperties = {
  width: 10,
  height: 10,
  borderRadius: 999,
  boxSizing: 'border-box',
  border: `1.5px solid ${colors.uiText}`,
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
        <span style={mutedStyle}>Sem sementes</span>
      </div>
    )
  }

  return (
    <div style={seedBarStyle}>
      {owned.length > 1 && <span style={keyCapStyle}>{cyclePrevGlyph(device)}</span>}
      {cropsData.crops
        .filter((crop) => owned.includes(crop.id))
        .map((crop) => (
          <span key={crop.id} style={crop.id === current ? seedChipSelectedStyle : { ...seedChipStyle, opacity: 0.6 }}>
            <span style={{ ...seedDotStyle, background: crop.colors.highlight }} />
            <span>{crop.name}</span>
            <span>{seeds[crop.id] ?? 0}</span>
          </span>
        ))}
      {owned.length > 1 && <span style={keyCapStyle}>{cycleNextGlyph(device)}</span>}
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
        <span>
          Dia {day} <span style={phaseStyle}>· {dayPhase}</span>
        </span>
        <span>Moedas {coins}</span>
      </div>
      <div style={bottomLeftStyle}>
        <span>Colheitas {harvested}</span>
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
