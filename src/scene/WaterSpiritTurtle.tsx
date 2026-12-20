import type { TurtleConfig } from '../core/types'

interface WaterSpiritTurtleProps {
  config: TurtleConfig
  rimY: number
}

const LEG_OFFSETS: readonly (readonly [number, number])[] = [
  [0.26, 0.2],
  [-0.26, 0.2],
  [0.24, -0.22],
  [-0.24, -0.22],
]

export function WaterSpiritTurtle({ config, rimY }: WaterSpiritTurtleProps) {
  return (
    <group position={[config.x, rimY, config.z]} rotation={[0, config.yaw, 0]}>
      {LEG_OFFSETS.map((offset) => (
        <mesh key={offset.join(',')} position={[offset[0], 0.05, offset[1]]} castShadow>
          <sphereGeometry args={[0.09, 8, 6]} />
          <meshStandardMaterial color={config.skinColor} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 0.17, 0]} scale={[1, 0.62, 1.2]} castShadow receiveShadow>
        <sphereGeometry args={[0.34, 16, 12]} />
        <meshStandardMaterial color={config.shellColor} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.2, 1]} castShadow>
        <torusGeometry args={[0.31, 0.03, 6, 20]} />
        <meshStandardMaterial color={config.bandColor} roughness={0.4} />
      </mesh>
      <mesh position={[0.17, 0.33, -0.06]} scale={[1.2, 0.7, 1]} castShadow>
        <icosahedronGeometry args={[0.08, 0]} />
        <meshStandardMaterial color={config.mossColor} flatShading />
      </mesh>
      <mesh position={[-0.14, 0.31, -0.18]} scale={[1.1, 0.6, 1]} castShadow>
        <icosahedronGeometry args={[0.06, 0]} />
        <meshStandardMaterial color={config.mossColor} flatShading />
      </mesh>
      <mesh position={[0, 0.4, 0.02]} castShadow>
        <cylinderGeometry args={[0.012, 0.018, 0.14, 5]} />
        <meshStandardMaterial color={config.sproutColor} flatShading />
      </mesh>
      <mesh position={[0.05, 0.48, 0.02]} rotation={[0, 0, -0.6]} scale={[1.5, 0.5, 0.9]} castShadow>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshStandardMaterial color={config.sproutColor} flatShading />
      </mesh>
      <mesh position={[-0.05, 0.47, 0.02]} rotation={[0, 0, 0.6]} scale={[1.5, 0.5, 0.9]} castShadow>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshStandardMaterial color={config.sproutColor} flatShading />
      </mesh>
      <mesh position={[0, 0.15, 0.42]} castShadow>
        <sphereGeometry args={[0.13, 12, 10]} />
        <meshStandardMaterial color={config.skinColor} flatShading />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.06, 0.19, 0.53]}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshStandardMaterial color={config.eyeColor} />
        </mesh>
      ))}
    </group>
  )
}
