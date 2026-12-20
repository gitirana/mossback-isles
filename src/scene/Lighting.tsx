import { config } from '../core/config'

export function Lighting() {
  const { lighting, colors } = config
  const { dirPosition, shadowExtent, shadowMapSize } = lighting

  return (
    <>
      <hemisphereLight
        args={[colors.hemiSky, colors.hemiGround, lighting.hemiIntensity]}
      />
      <directionalLight
        color={colors.sun}
        intensity={lighting.dirIntensity}
        position={[dirPosition.x, dirPosition.y, dirPosition.z]}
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
