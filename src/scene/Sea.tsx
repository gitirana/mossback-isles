import { config } from '../core/config'

export function Sea() {
  const { sea, colors } = config

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[sea.size, sea.size]} />
      <meshStandardMaterial color={colors.sea} roughness={0.9} metalness={0} />
    </mesh>
  )
}
