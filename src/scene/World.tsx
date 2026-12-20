import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { config } from '../core/config'
import { DecorationMode } from './DecorationMode'
import { DioramaCamera } from './DioramaCamera'
import { Fireflies } from './Fireflies'
import { InteractionSystem } from './InteractionSystem'
import { Island } from './Island'
import { Lanterns } from './Lanterns'
import { Lighting } from './Lighting'
import { PlacedDecorations } from './PlacedDecorations'
import { Player } from './Player'
import { Sea } from './Sea'

const { camera } = config

function WorldContents() {
  const playerRef = useRef<Group>(null)

  return (
    <>
      <Lighting />
      <Sea />
      <Island />
      <Lanterns />
      <Fireflies />
      <PlacedDecorations />
      <Player playerRef={playerRef} />
      <DecorationMode />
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
