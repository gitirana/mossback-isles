import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { RefObject } from 'react'
import type { Group } from 'three'
import { config } from '../core/config'
import { dampFactor } from '../core/physics'
import { useGameStore } from '../core/gameState'

const SETTLE_EPSILON = 0.001

export function smoothstep(value: number): number {
  return value * value * (3 - 2 * value)
}

export function useRestoreProgress(rate: number, apply: (progress: number) => void): void {
  const progress = useRef(useGameStore.getState().aqueduct1Restored ? 1 : 0)
  const applied = useRef(Number.NaN)

  useFrame((_, delta) => {
    const target = useGameStore.getState().aqueduct1Restored ? 1 : 0
    const dt = Math.min(delta, config.player.maxDelta)
    let next = progress.current + (target - progress.current) * dampFactor(rate, dt)
    if (Math.abs(target - next) < SETTLE_EPSILON) next = target
    progress.current = next
    if (applied.current === next) return
    applied.current = next
    apply(next)
  })
}

export function useWaterReveal(rate: number): RefObject<Group | null> {
  const ref = useRef<Group>(null)
  useRestoreProgress(rate, (progress) => {
    const group = ref.current
    if (!group) return
    group.visible = progress > SETTLE_EPSILON
    group.scale.y = Math.max(smoothstep(progress), SETTLE_EPSILON)
  })
  return ref
}
