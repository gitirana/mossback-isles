import { config } from '../core/config'
import { useGameStore } from '../core/gameState'

const { colors, sleep } = config

export function FadeOverlay() {
  const sleeping = useGameStore((state) => state.sleeping)

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: colors.uiText,
        opacity: sleeping ? 1 : 0,
        transition: `opacity ${sleep.fadeMs}ms ease`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  )
}
