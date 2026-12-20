import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Color, DirectionalLight, Fog, HemisphereLight } from 'three'
import { config } from '../core/config'
import { isInputLocked, useGameStore } from '../core/gameState'
import {
  advanceDayClock,
  atmosphere,
  dayClock,
  phaseLabelAt,
  sampleAtmosphere,
} from '../core/lighting'

export function Lighting() {
  const { lighting } = config
  const { shadowExtent, shadowMapSize } = lighting
  const hemiRef = useRef<HemisphereLight>(null)
  const sunRef = useRef<DirectionalLight>(null)
  const fogRef = useRef<Fog>(null)
  const backgroundRef = useRef<Color>(null)

  useFrame((_, delta) => {
    const store = useGameStore.getState()
    if (!isInputLocked(store)) advanceDayClock(Math.min(delta, config.player.maxDelta))
    sampleAtmosphere(dayClock.time)
    store.setDayPhase(phaseLabelAt(dayClock.time))

    const hemi = hemiRef.current
    if (hemi) {
      hemi.color.copy(atmosphere.skyColor)
      hemi.groundColor.copy(atmosphere.groundColor)
      hemi.intensity = atmosphere.ambientIntensity
    }
    const sun = sunRef.current
    if (sun) {
      sun.color.copy(atmosphere.sunColor)
      sun.intensity = atmosphere.sunIntensity
      sun.position.copy(atmosphere.sunPosition)
    }
    const fog = fogRef.current
    if (fog) {
      fog.color.copy(atmosphere.fogColor)
      fog.near = atmosphere.fogNear
      fog.far = atmosphere.fogFar
    }
    backgroundRef.current?.copy(atmosphere.fogColor)
  })

  return (
    <>
      <color ref={backgroundRef} attach="background" args={[atmosphere.fogColor]} />
      <fog
        ref={fogRef}
        attach="fog"
        args={[atmosphere.fogColor, atmosphere.fogNear, atmosphere.fogFar]}
      />
      <hemisphereLight
        ref={hemiRef}
        args={[atmosphere.skyColor, atmosphere.groundColor, atmosphere.ambientIntensity]}
      />
      <directionalLight
        ref={sunRef}
        color={atmosphere.sunColor}
        intensity={atmosphere.sunIntensity}
        position={atmosphere.sunPosition}
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-bias={lighting.shadowBias}
        shadow-normalBias={lighting.shadowNormalBias}
        shadow-camera-left={-shadowExtent}
        shadow-camera-right={shadowExtent}
        shadow-camera-top={shadowExtent}
        shadow-camera-bottom={-shadowExtent}
        shadow-camera-near={1}
        shadow-camera-far={130}
      />
    </>
  )
}
