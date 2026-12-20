import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { config } from '../core/config'
import { DioramaCamera } from './DioramaCamera'
import { InteractionSystem } from './InteractionSystem'
import { Island } from './Island'
import { Lighting } from './Lighting'
import { Player } from './Player'
import { Sea } from './Sea'

const { camera, colors, sea } = config

function WorldContents() {
  const playerRef = useRef<Group>(null)

  return (
    <>
      <color attach="background" args={[colors.seaDeep]} />
      <fog attach="fog" args={[colors.seaDeep, sea.fogNear, sea.fogFar]} />
      <Lighting />
      <Sea />
      <Island />
      <Player playerRef={playerRef} />
      <InteractionSystem />
      <DioramaCamera targetRef={playerRef} />
    </>
  )
}

export function World() {
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      camera={{
        fov: camera.fov,
        near: camera.near,
        far: camera.far,
        position: [0, 30, 40],
      }}
    >
      <WorldContents />
    </Canvas>
  )
}
