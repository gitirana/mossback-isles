import { config, plotLayout } from '../core/config'
import { getCrop } from '../core/data'
import { useGameStore } from '../core/gameState'
import type { PlantStage } from '../core/gameState'
import type { CropDef, PlotLayout } from '../core/types'

const { island, colors, garden, farm } = config
const { groundY } = island
const SOIL_TOP = farm.soilHeight

function SeedMound({ crop }: { crop: CropDef }) {
  return (
    <mesh position={[0, 0.05, 0]} scale={[1, 0.45, 1]} castShadow receiveShadow>
      <sphereGeometry args={[0.2, 12, 8]} />
      <meshStandardMaterial color={crop.colors.seed} flatShading />
    </mesh>
  )
}

function Sprout({ crop }: { crop: CropDef }) {
  return (
    <group>
      <mesh position={[0, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.36, 6]} />
        <meshStandardMaterial color={crop.colors.sprout} flatShading />
      </mesh>
      <mesh position={[0.1, 0.34, 0]} scale={[1.4, 0.55, 0.8]} castShadow>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color={crop.colors.sprout} flatShading />
      </mesh>
      <mesh position={[-0.1, 0.3, 0]} scale={[1.4, 0.55, 0.8]} castShadow>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color={crop.colors.sprout} flatShading />
      </mesh>
    </group>
  )
}

const FRUIT_OFFSETS: readonly (readonly [number, number, number])[] = [
  [0.22, 0.5, 0.05],
  [-0.2, 0.42, 0.12],
  [0.02, 0.62, -0.2],
  [-0.06, 0.38, -0.18],
]

function BushPlant({ crop }: { crop: CropDef }) {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.6, 6]} />
        <meshStandardMaterial color={crop.colors.sprout} flatShading />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial color={crop.colors.mature} flatShading />
      </mesh>
      {FRUIT_OFFSETS.map((offset) => (
        <mesh key={offset.join(',')} position={[offset[0], offset[1], offset[2]]} castShadow>
          <sphereGeometry args={[0.11, 10, 8]} />
          <meshStandardMaterial color={crop.colors.highlight} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

const LEAF_RING: readonly number[] = [0, 1, 2, 3, 4, 5]

function LeafyPlant({ crop }: { crop: CropDef }) {
  return (
    <group>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 0.44, 6]} />
        <meshStandardMaterial color={crop.colors.mature} flatShading />
      </mesh>
      {LEAF_RING.map((index) => {
        const angle = (index / LEAF_RING.length) * Math.PI * 2
        const tier = index % 2
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * 0.2, 0.3 + tier * 0.16, Math.sin(angle) * 0.2]}
            rotation={[0, -angle, 0.5]}
            scale={[1.5, 0.35, 0.9]}
            castShadow
          >
            <sphereGeometry args={[0.13, 8, 6]} />
            <meshStandardMaterial color={crop.colors.highlight} flatShading />
          </mesh>
        )
      })}
      <mesh position={[0, 0.5, 0]} scale={[1.2, 0.5, 1.2]} castShadow>
        <sphereGeometry args={[0.12, 8, 6]} />
        <meshStandardMaterial color={crop.colors.highlight} flatShading />
      </mesh>
    </group>
  )
}

const BERRY_OFFSETS: readonly (readonly [number, number, number])[] = [
  [0.22, 0.12, 0.12],
  [-0.2, 0.1, 0.16],
  [0.04, 0.1, -0.24],
  [-0.14, 0.12, -0.12],
  [0.26, 0.1, -0.1],
]

function BerryPlant({ crop }: { crop: CropDef }) {
  return (
    <group>
      <mesh position={[0, 0.16, 0]} scale={[1, 0.55, 1]} castShadow receiveShadow>
        <icosahedronGeometry args={[0.36, 1]} />
        <meshStandardMaterial color={crop.colors.mature} flatShading />
      </mesh>
      {BERRY_OFFSETS.map((offset) => (
        <mesh
          key={offset.join(',')}
          position={[offset[0], offset[1], offset[2]]}
          rotation={[Math.PI, 0, 0]}
          castShadow
        >
          <coneGeometry args={[0.09, 0.2, 8]} />
          <meshStandardMaterial color={crop.colors.highlight} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

const SPIKE_OFFSETS: readonly (readonly [number, number, number])[] = [
  [0, 0, 0],
  [0.16, 0, 0.1],
  [-0.15, 0, 0.12],
  [0.1, 0, -0.16],
  [-0.12, 0, -0.12],
]

function SpikePlant({ crop }: { crop: CropDef }) {
  return (
    <group>
      <mesh position={[0, 0.14, 0]} scale={[1, 0.6, 1]} castShadow>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial color={crop.colors.mature} flatShading />
      </mesh>
      {SPIKE_OFFSETS.map((offset, index) => {
        const height = 0.62 + (index % 3) * 0.1
        return (
          <group key={offset.join(',')} position={[offset[0], 0, offset[2]]}>
            <mesh position={[0, height / 2, 0]} castShadow>
              <cylinderGeometry args={[0.012, 0.02, height, 5]} />
              <meshStandardMaterial color={crop.colors.mature} flatShading />
            </mesh>
            <mesh position={[0, height + 0.02, 0]} castShadow>
              <capsuleGeometry args={[0.045, 0.2, 4, 8]} />
              <meshStandardMaterial color={crop.colors.highlight} roughness={0.6} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function MaturePlant({ crop }: { crop: CropDef }) {
  const scale = crop.heightScale ?? 1
  return (
    <group scale={[1, scale, 1]}>
      {crop.shape === 'leafy' && <LeafyPlant crop={crop} />}
      {crop.shape === 'berry' && <BerryPlant crop={crop} />}
      {crop.shape === 'spike' && <SpikePlant crop={crop} />}
      {(crop.shape === undefined || crop.shape === 'bush') && <BushPlant crop={crop} />}
    </group>
  )
}

function Plant({ crop, stage }: { crop: CropDef; stage: PlantStage }) {
  if (stage === 0) return <SeedMound crop={crop} />
  if (stage === 1) return <Sprout crop={crop} />
  return <MaturePlant crop={crop} />
}

function PlotView({ layout }: { layout: PlotLayout }) {
  const plot = useGameStore((state) => state.plots[layout.id])
  if (!plot) return null
  const crop = plot.cropId ? getCrop(plot.cropId) : null
  const wet = plot.watered

  return (
    <group position={[layout.x - garden.x, 0, layout.z - garden.z]}>
      <mesh position={[0, SOIL_TOP / 2, 0]} receiveShadow>
        <boxGeometry args={[layout.w, SOIL_TOP, layout.d]} />
        <meshStandardMaterial
          color={wet ? colors.gardenSoilWet : colors.gardenSoil}
          roughness={wet ? 0.35 : 1}
        />
      </mesh>
      {crop && (
        <group position={[0, SOIL_TOP, 0]}>
          <Plant crop={crop} stage={plot.stage} />
        </group>
      )}
    </group>
  )
}

export function Farm() {
  return (
    <group position={[garden.x, groundY, garden.z]}>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[garden.w, 0.06, garden.d]} />
        <meshStandardMaterial color={colors.gardenBorder} />
      </mesh>
      {plotLayout.map((layout) => (
        <PlotView key={layout.id} layout={layout} />
      ))}
    </group>
  )
}
