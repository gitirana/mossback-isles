import type { CSSProperties } from 'react'
import { totalSeeds, useGameStore } from '../core/gameState'
import { panelStyle } from './theme'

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

export function Hud() {
  const day = useGameStore((state) => state.day)
  const coins = useGameStore((state) => state.coins)
  const seeds = useGameStore((state) => totalSeeds(state.seeds))
  const harvested = useGameStore((state) => state.harvested)
  const binItems = useGameStore((state) => state.shippingBin.items)
  const notice = useGameStore((state) => state.notice)
  const aqueductLevel = useGameStore((state) => (state.aqueduct1Restored ? state.fountainLevel : 0))

  return (
    <>
      <div style={topRightStyle}>
        <span>Dia {day}</span>
        <span>Moedas {coins}</span>
      </div>
      <div style={bottomLeftStyle}>
        <span>Sementes {seeds}</span>
        <span>Colheitas {harvested}</span>
        {binItems > 0 && <span style={mutedStyle}>Na caixa: {binItems}</span>}
      </div>
      {aqueductLevel > 0 && <div style={irrigationStyle}>Aqueduto {aqueductLevel}/3 • Irrigação ativa</div>}
      {notice && (
        <div key={notice.id} style={noticeStyle}>
          {notice.text}
        </div>
      )}
    </>
  )
}
