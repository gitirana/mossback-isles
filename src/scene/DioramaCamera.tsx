import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo } from 'react'
import type { RefObject } from 'react'
import { PerspectiveCamera, Vector3 } from 'three'
import type { Group } from 'three'
import { config } from '../core/config'
import { decorationsData } from '../core/data'
import { cellCenter } from '../core/decorationGrid'
import { useGameStore } from '../core/gameState'
import { clamp, dampFactor } from '../core/physics'

const { camera: cameraConfig, player, island } = config

const yaw = (cameraConfig.yawDeg * Math.PI) / 180
const elevation = (cameraConfig.elevationDeg * Math.PI) / 180
const rightX = Math.cos(yaw)
const rightZ = -Math.sin(yaw)
const forwardX = -Math.sin(yaw)
const forwardZ = -Math.cos(yaw)
const halfViewHeight = cameraConfig.distance * Math.tan((cameraConfig.fov * Math.PI) / 360)
const groundHeightScale = 1 / Math.sin(elevation)

interface DioramaCameraProps {
  targetRef: RefObject<Group | null>
}

export function DioramaCamera({ targetRef }: DioramaCameraProps) {
  const camera = useThree((state) => state.camera)

  const offset = useMemo(() => {
    const elevation = (cameraConfig.elevationDeg * Math.PI) / 180
    const yaw = (cameraConfig.yawDeg * Math.PI) / 180
    const horizontal = cameraConfig.distance * Math.cos(elevation)
    return new Vector3(
      horizontal * Math.sin(yaw),
      cameraConfig.distance * Math.sin(elevation),
      horizontal * Math.cos(yaw),
    )
  }, [])

  const focus = useMemo(
    () =>
      new Vector3(
        player.start.x,
        island.groundY + cameraConfig.lookAtHeight,
        player.start.z,
      ),
    [],
  )
  const desired = useMemo(() => new Vector3(), [])

  useLayoutEffect(() => {
    if (camera instanceof PerspectiveCamera) {
      camera.fov = cameraConfig.fov
      camera.near = cameraConfig.near
      camera.far = cameraConfig.far
      camera.updateProjectionMatrix()
    }
    camera.position.copy(focus).add(offset)
    camera.lookAt(focus)
  }, [camera, focus, offset])

  useFrame((frame, delta) => {
    const target = targetRef.current
    if (!target) return
    const dt = Math.min(delta, player.maxDelta)
    desired.set(
      target.position.x,
      island.groundY + cameraConfig.lookAtHeight,
      target.position.z,
    )
    const store = useGameStore.getState()
    if (store.isDecorating) {
      const aspect = frame.size.width / Math.max(frame.size.height, 1)
      const margin = decorationsData.grid.cameraViewMargin
      const limitSide = margin * halfViewHeight * aspect
      const limitForward = margin * halfViewHeight * groundHeightScale
      const dx = cellCenter(store.decorationCursor.gridX) - target.position.x
      const dz = cellCenter(store.decorationCursor.gridZ) - target.position.z
      const side = dx * rightX + dz * rightZ
      const ahead = dx * forwardX + dz * forwardZ
      const overSide = side - clamp(side, -limitSide, limitSide)
      const overAhead = ahead - clamp(ahead, -limitForward, limitForward)
      desired.set(
        desired.x + overSide * rightX + overAhead * forwardX,
        desired.y,
        desired.z + overSide * rightZ + overAhead * forwardZ,
      )
    }
    focus.lerp(desired, dampFactor(cameraConfig.smoothing, dt))
    camera.position.copy(focus).add(offset)
    camera.lookAt(focus)
  })

  return null
}
