import type { ReactNode } from 'react'
import type { DecorationDef } from '../core/types'
import { decorationGlobeMaterial } from './decorationGlobe'

export interface GhostStyle {
  opacity: number
  tint: string
}

type Vec3 = [number, number, number]

interface MatProps {
  color: string
  ghost: GhostStyle | null
}

function Mat({ color, ghost }: MatProps) {
  if (!ghost) return <meshStandardMaterial color={color} flatShading />
  return (
    <meshStandardMaterial
      color={color}
      flatShading
      transparent
      opacity={ghost.opacity}
      depthWrite={false}
      emissive={ghost.tint}
      emissiveIntensity={0.3}
    />
  )
}

interface PartProps extends MatProps {
  position: Vec3
  rotation?: Vec3
  scale?: Vec3
  children: ReactNode
}

function Part({ color, ghost, position, rotation, scale, children }: PartProps) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow={!ghost}
      receiveShadow={!ghost}
    >
      {children}
      <Mat color={color} ghost={ghost} />
    </mesh>
  )
}

interface ModelProps {
  def: DecorationDef
  ghost: GhostStyle | null
}

function leafRing(count: number, tilt: number, radius: number, y: number, height: number) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    return { angle, tilt, radius, y, height, key: index }
  })
}

function TerracottaPot({ def, ghost }: ModelProps) {
  const { foliage, soil } = def.colors
  const leaves = leafRing(5, 0.42, 0.07, 0.66, 0.34)
  return (
    <>
      <Part color={def.color} ghost={ghost} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.27, 0.19, 0.4, 12]} />
      </Part>
      <Part color={def.color} ghost={ghost} position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.31, 0.29, 0.08, 12]} />
      </Part>
      <Part color={soil ?? def.color} ghost={ghost} position={[0, 0.455, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.02, 12]} />
      </Part>
      <Part color={foliage ?? def.color} ghost={ghost} position={[0, 0.62, 0]}>
        <icosahedronGeometry args={[0.22, 0]} />
      </Part>
      {leaves.map((leaf) => (
        <group key={leaf.key} rotation={[0, leaf.angle, 0]}>
          <Part
            color={foliage ?? def.color}
            ghost={ghost}
            position={[0, leaf.y, leaf.radius + 0.07]}
            rotation={[leaf.tilt, 0, 0]}
          >
            <coneGeometry args={[0.07, leaf.height, 5]} />
          </Part>
        </group>
      ))}
    </>
  )
}

function CeramicPot({ def, ghost }: ModelProps) {
  const { band, foliage, leaf } = def.colors
  const bandColor = band ?? def.color
  const waves = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2
    return {
      key: index,
      x: Math.sin(angle) * 0.246,
      z: Math.cos(angle) * 0.246,
      y: 0.24 + (index % 2 === 0 ? 0.03 : -0.03),
    }
  })
  const leaves = leafRing(5, 0.5, 0.06, 0.7, 0.36)
  return (
    <>
      <Part color={def.color} ghost={ghost} position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.26, 0.18, 0.44, 14]} />
      </Part>
      <Part color={bandColor} ghost={ghost} position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.245, 0.227, 0.1, 14]} />
      </Part>
      <Part color={bandColor} ghost={ghost} position={[0, 0.455, 0]}>
        <cylinderGeometry args={[0.285, 0.27, 0.06, 14]} />
      </Part>
      <Part color={bandColor} ghost={ghost} position={[0, 0.035, 0]}>
        <cylinderGeometry args={[0.2, 0.19, 0.05, 14]} />
      </Part>
      {waves.map((wave) => (
        <Part key={wave.key} color={def.color} ghost={ghost} position={[wave.x, wave.y, wave.z]}>
          <sphereGeometry args={[0.032, 8, 6]} />
        </Part>
      ))}
      <Part color={foliage ?? def.color} ghost={ghost} position={[0, 0.6, 0]}>
        <icosahedronGeometry args={[0.2, 0]} />
      </Part>
      {leaves.map((item, index) => (
        <group key={item.key} rotation={[0, item.angle + 0.3, 0]}>
          <Part
            color={index % 2 === 0 ? (leaf ?? def.color) : (foliage ?? def.color)}
            ghost={ghost}
            position={[0, item.y, item.radius + 0.07]}
            rotation={[item.tilt, 0, 0]}
          >
            <coneGeometry args={[0.065, item.height, 5]} />
          </Part>
        </group>
      ))}
    </>
  )
}

const BLADES: ReadonlyArray<readonly [number, number, number, number]> = [
  [-0.18, 0.1, 0.24, 0.2],
  [0.05, 0.18, 0.2, -0.15],
  [0.2, 0.02, 0.26, 0.25],
  [-0.08, -0.12, 0.22, -0.3],
  [0.14, -0.16, 0.2, 0.1],
  [-0.24, -0.1, 0.18, 0.35],
  [0.02, 0.0, 0.28, 0],
]

const BLOOMS: ReadonlyArray<readonly [number, number, number]> = [
  [-0.14, 0.06, 0.3],
  [0.12, 0.12, 0.34],
  [0.05, -0.12, 0.28],
  [-0.1, -0.16, 0.24],
  [0.2, -0.04, 0.26],
]

function FlowerBed({ def, ghost }: ModelProps) {
  const { flower, center } = def.colors
  return (
    <>
      <Part color={def.color} ghost={ghost} position={[0, 0.05, 0]} scale={[1, 0.4, 1]}>
        <sphereGeometry args={[0.3, 10, 8]} />
      </Part>
      {BLADES.map(([x, z, height, tilt], index) => (
        <Part
          key={index}
          color={def.color}
          ghost={ghost}
          position={[x, 0.08 + height / 2, z]}
          rotation={[tilt, 0, -tilt]}
        >
          <coneGeometry args={[0.045, height, 4]} />
        </Part>
      ))}
      {BLOOMS.map(([x, z, height], index) => (
        <group key={index} position={[x, 0, z]}>
          <Part color={def.color} ghost={ghost} position={[0, height / 2 + 0.05, 0]}>
            <cylinderGeometry args={[0.012, 0.016, height, 5]} />
          </Part>
          <Part color={flower ?? def.color} ghost={ghost} position={[0, height + 0.07, 0]}>
            <icosahedronGeometry args={[0.07, 0]} />
          </Part>
          <Part color={center ?? def.color} ghost={ghost} position={[0, height + 0.12, 0]}>
            <sphereGeometry args={[0.028, 8, 6]} />
          </Part>
        </group>
      ))}
    </>
  )
}

function GardenStone({ def, ghost }: ModelProps) {
  const accent = def.colors.accent ?? def.color
  return (
    <>
      <Part color={def.color} ghost={ghost} position={[0, 0.045, 0]} scale={[1.08, 1, 0.9]}>
        <cylinderGeometry args={[0.4, 0.44, 0.08, 9]} />
      </Part>
      <Part color={accent} ghost={ghost} position={[0.24, 0.04, -0.2]}>
        <cylinderGeometry args={[0.15, 0.17, 0.07, 7]} />
      </Part>
      <Part color={accent} ghost={ghost} position={[-0.26, 0.035, 0.2]}>
        <cylinderGeometry args={[0.11, 0.13, 0.06, 6]} />
      </Part>
    </>
  )
}

const PICKETS = [-0.27, -0.09, 0.09, 0.27] as const

function WoodFence({ def, ghost }: ModelProps) {
  const cap = def.colors.cap ?? def.color
  return (
    <>
      {[-0.46, 0.46].map((x) => (
        <group key={x}>
          <Part color={def.color} ghost={ghost} position={[x, 0.26, 0]}>
            <boxGeometry args={[0.1, 0.52, 0.1]} />
          </Part>
          <Part color={cap} ghost={ghost} position={[x, 0.54, 0]}>
            <boxGeometry args={[0.14, 0.05, 0.14]} />
          </Part>
        </group>
      ))}
      <Part color={def.color} ghost={ghost} position={[0, 0.17, 0]}>
        <boxGeometry args={[1, 0.07, 0.05]} />
      </Part>
      <Part color={def.color} ghost={ghost} position={[0, 0.38, 0]}>
        <boxGeometry args={[1, 0.07, 0.05]} />
      </Part>
      {PICKETS.map((x) => (
        <Part key={x} color={def.color} ghost={ghost} position={[x, 0.22, 0.045]}>
          <boxGeometry args={[0.09, 0.44, 0.035]} />
        </Part>
      ))}
    </>
  )
}

function ParkBench({ def, ghost }: ModelProps) {
  const stone = def.colors.stone ?? def.color
  return (
    <>
      {[-0.34, 0.34].map((x) => (
        <group key={x}>
          <Part color={stone} ghost={ghost} position={[x, 0.18, 0]}>
            <boxGeometry args={[0.12, 0.36, 0.36]} />
          </Part>
          <Part color={stone} ghost={ghost} position={[x, 0.5, -0.17]}>
            <boxGeometry args={[0.07, 0.36, 0.06]} />
          </Part>
        </group>
      ))}
      <Part color={def.color} ghost={ghost} position={[0, 0.39, 0.02]}>
        <boxGeometry args={[0.92, 0.07, 0.4]} />
      </Part>
      <Part color={def.color} ghost={ghost} position={[0, 0.56, -0.18]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[0.92, 0.09, 0.04]} />
      </Part>
      <Part color={def.color} ghost={ghost} position={[0, 0.7, -0.2]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[0.92, 0.09, 0.04]} />
      </Part>
    </>
  )
}

const CAGE_POSTS: ReadonlyArray<readonly [number, number]> = [
  [-0.12, -0.12],
  [0.12, -0.12],
  [-0.12, 0.12],
  [0.12, 0.12],
]

function GroundLantern({ def, ghost }: ModelProps) {
  const terracotta = def.colors.terracotta ?? def.color
  const stone = def.colors.stone ?? def.color
  return (
    <>
      <Part color={def.color} ghost={ghost} position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.2, 0.26, 0.18, 8]} />
      </Part>
      <Part color={stone} ghost={ghost} position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.13, 0.26, 8]} />
      </Part>
      <Part color={terracotta} ghost={ghost} position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.035, 8]} />
      </Part>
      {CAGE_POSTS.map(([x, z]) => (
        <Part key={`${x}-${z}`} color={terracotta} ghost={ghost} position={[x, 0.6, z]}>
          <boxGeometry args={[0.035, 0.3, 0.035]} />
        </Part>
      ))}
      {ghost ? (
        <Part color={def.colors.globe ?? def.color} ghost={ghost} position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.15, 14, 10]} />
        </Part>
      ) : (
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.15, 14, 10]} />
          <primitive object={decorationGlobeMaterial} attach="material" />
        </mesh>
      )}
      <Part color={terracotta} ghost={ghost} position={[0, 0.84, 0]}>
        <coneGeometry args={[0.22, 0.17, 8]} />
      </Part>
    </>
  )
}

export function DecorationModel({ def, ghost }: ModelProps) {
  switch (def.id) {
    case 'vaso_terracota':
      return <TerracottaPot def={def} ghost={ghost} />
    case 'vaso_ceramica':
      return <CeramicPot def={def} ghost={ghost} />
    case 'canteiro_flores':
      return <FlowerBed def={def} ghost={ghost} />
    case 'pedra_jardim':
      return <GardenStone def={def} ghost={ghost} />
    case 'cerca_madeira':
      return <WoodFence def={def} ghost={ghost} />
    case 'banco_praca':
      return <ParkBench def={def} ghost={ghost} />
    case 'lanterna_chao':
      return <GroundLantern def={def} ghost={ghost} />
    default:
      return null
  }
}
