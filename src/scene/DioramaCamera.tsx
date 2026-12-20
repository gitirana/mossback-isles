import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo } from 'react'
import type { RefObject } from 'react'
import { PerspectiveCamera, Vector3 } from 'three'
import type { Group } from 'three'
import { config } from '../core/config'
import { dampFactor } from '../core/physics'

const { camera: cameraConfig, player, island } = config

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

  useFrame((_, delta) => {
    const target = targetRef.current
    if (!target) return
    const dt = Math.min(delta, player.maxDelta)
    desired.set(
      target.position.x,
      island.groundY + cameraConfig.lookAtHeight,
      target.position.z,
    )
    focus.lerp(desired, dampFactor(cameraConfig.smoothing, dt))
    camera.position.copy(focus).add(offset)
    camera.lookAt(focus)
  })

  return null
}
