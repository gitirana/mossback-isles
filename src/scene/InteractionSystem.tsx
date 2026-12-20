import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { Vector3 } from 'three'
import {
  attachInteractionController,
  getFocusPosition,
  indicatorAnchor,
  updateFocus,
} from '../core/interaction'

export function InteractionSystem() {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const projected = useMemo(() => new Vector3(), [])

  useEffect(() => attachInteractionController(), [])

  useFrame(() => {
    updateFocus()
    const element = indicatorAnchor.element
    if (!element) return
    const focus = getFocusPosition()
    if (!focus) {
      element.style.opacity = '0'
      return
    }
    projected.set(focus.x, focus.y, focus.z).project(camera)
    const screenX = (projected.x * 0.5 + 0.5) * size.width
    const screenY = (-projected.y * 0.5 + 0.5) * size.height
    element.style.opacity = '1'
    element.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -100%)`
  })

  return null
}
