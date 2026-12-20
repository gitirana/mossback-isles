import { config, islands } from '../core/config'
import { useGameStore } from '../core/gameState'
import { lightingData } from '../core/lighting'
import type { BoxCollider, CircleCollider } from '../core/types'
import { Boatman, ShippingBin } from './Dock'
import { Farm } from './Farm'
import { RootBridge, WestBridge } from './Bridges'
import { Islet1 } from './Islet'
import { IslandGround, Rock, Tree } from './Props'
import { WaterSpiritTurtle } from './WaterSpiritTurtle'
import { Stall, WaterChannels } from './Village'

const { island, colors, pier } = config
const { groundY } = island

function Fountain({ collider }: { collider: CircleCollider }) {
  const level = useGameStore((state) => state.fountainLevel)
  const waterHeight = islands.fountain.waterHeightPerLevel * level
  const waterRadius = collider.r * islands.fountain.waterRadiusRatio
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[collider.r, collider.r * 1.05, 0.6, 24]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
      <mesh position={[0, 0.58, 0]} receiveShadow>
        <cylinderGeometry args={[collider.r * 0.82, collider.r * 0.82, 0.08, 24]} />
        <meshStandardMaterial color={colors.fountainFloor} roughness={1} flatShading />
      </mesh>
      {level > 0 && (
        <mesh position={[0, 0.62 + waterHeight / 2, 0]} receiveShadow>
          <cylinderGeometry args={[waterRadius, waterRadius, waterHeight, 24]} />
          <meshStandardMaterial color={colors.water} roughness={0.3} />
        </mesh>
      )}
      <mesh position={[0, collider.h / 2 + 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.4, collider.h, 12]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      <mesh position={[0, collider.h + 0.45, 0]} castShadow>
        <sphereGeometry args={[0.35, 12, 8]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
      <WaterSpiritTurtle config={lightingData.turtle} rimY={0.6} />
    </group>
  )
}

function House({ collider }: { collider: BoxCollider }) {
  const roofHeight = 1.7
  const roofRadius = (collider.w / 2 + 0.35) * Math.SQRT2
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, collider.h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[collider.w, collider.h, collider.d]} />
        <meshStandardMaterial color={colors.houseWall} />
      </mesh>
      <mesh
        position={[0, collider.h + roofHeight / 2, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      >
        <coneGeometry args={[roofRadius, roofHeight, 4]} />
        <meshStandardMaterial color={colors.houseRoof} flatShading />
      </mesh>
      <mesh position={[0, 0.75, collider.d / 2 + 0.02]} castShadow>
        <boxGeometry args={[0.95, 1.5, 0.08]} />
        <meshStandardMaterial color={colors.pier} />
      </mesh>
    </group>
  )
}

function Block({ collider }: { collider: BoxCollider }) {
  return (
    <mesh position={[collider.x, groundY + collider.h / 2, collider.z]} castShadow receiveShadow>
      <boxGeometry args={[collider.w, collider.h, collider.d]} />
      <meshStandardMaterial color={colors.block} />
    </mesh>
  )
}

function Obstacles() {
  return (
    <>
      {config.colliders.circles.map((collider) => {
        if (collider.kind === 'tree') return <Tree key={collider.id} collider={collider} />
        if (collider.kind === 'fountain') return <Fountain key={collider.id} collider={collider} />
        if (collider.kind === 'boatman') return <Boatman key={collider.id} collider={collider} />
        return <Rock key={collider.id} collider={collider} />
      })}
      {config.colliders.boxes.map((collider) => {
        if (collider.kind === 'house') return <House key={collider.id} collider={collider} />
        if (collider.kind === 'shippingBin') {
          return <ShippingBin key={collider.id} collider={collider} />
        }
        return <Block key={collider.id} collider={collider} />
      })}
    </>
  )
}

function Pier() {
  const deckThickness = 0.25
  const deckTop = groundY - 0.04
  const postCount = 6
  const span = pier.w - 0.8
  const posts: { x: number; z: number }[] = []
  for (let i = 0; i < postCount; i += 1) {
    const x = pier.x - pier.w / 2 + 0.4 + (i * span) / (postCount - 1)
    posts.push({ x, z: pier.z - (pier.d / 2 - 0.12) })
    posts.push({ x, z: pier.z + (pier.d / 2 - 0.12) })
  }
  return (
    <>
      <mesh position={[pier.x, deckTop - deckThickness / 2, pier.z]} castShadow receiveShadow>
        <boxGeometry args={[pier.w, deckThickness, pier.d]} />
        <meshStandardMaterial color={colors.pier} />
      </mesh>
      {posts.map((post) => (
        <mesh key={`${post.x}-${post.z}`} position={[post.x, groundY - 0.55, post.z]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 1.7, 8]} />
          <meshStandardMaterial color={colors.pier} flatShading />
        </mesh>
      ))}
    </>
  )
}

export function Island() {
  return (
    <group>
      <IslandGround
        x={0}
        z={0}
        radius={island.radius}
        rimWidth={island.rimWidth}
        segments={island.segments}
      />
      <WaterChannels />
      <Farm />
      <Pier />
      <WestBridge />
      <Islet1 />
      <RootBridge />
      <Stall />
      <Obstacles />
    </group>
  )
}
