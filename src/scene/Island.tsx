import { config } from '../core/config'
import type { BoxCollider, CircleCollider } from '../core/types'

const { island, colors, pier, garden } = config
const { groundY } = island

function Tree({ collider }: { collider: CircleCollider }) {
  const trunkHeight = collider.h * 0.45
  const foliageRadius = collider.h * 0.3
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, trunkHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[collider.r * 0.5, collider.r * 0.65, trunkHeight, 8]} />
        <meshStandardMaterial color={colors.treeTrunk} flatShading />
      </mesh>
      <mesh position={[0, collider.h - foliageRadius, 0]} castShadow receiveShadow>
        <icosahedronGeometry args={[foliageRadius, 1]} />
        <meshStandardMaterial color={colors.treeFoliage} flatShading />
      </mesh>
    </group>
  )
}

function Rock({ collider }: { collider: CircleCollider }) {
  return (
    <mesh
      position={[collider.x, groundY + collider.h / 2, collider.z]}
      scale={[1, collider.h / (collider.r * 2), 1]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[collider.r, 0]} />
      <meshStandardMaterial color={colors.rock} flatShading />
    </mesh>
  )
}

function Fountain({ collider }: { collider: CircleCollider }) {
  return (
    <group position={[collider.x, groundY, collider.z]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[collider.r, collider.r * 1.05, 0.6, 24]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
      <mesh position={[0, 0.58, 0]} receiveShadow>
        <cylinderGeometry args={[collider.r * 0.82, collider.r * 0.82, 0.08, 24]} />
        <meshStandardMaterial color={colors.sea} roughness={0.4} />
      </mesh>
      <mesh position={[0, collider.h / 2 + 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.4, collider.h, 12]} />
        <meshStandardMaterial color={colors.fountainCore} flatShading />
      </mesh>
      <mesh position={[0, collider.h + 0.45, 0]} castShadow>
        <sphereGeometry args={[0.35, 12, 8]} />
        <meshStandardMaterial color={colors.fountainBasin} flatShading />
      </mesh>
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
        return <Rock key={collider.id} collider={collider} />
      })}
      {config.colliders.boxes.map((collider) =>
        collider.kind === 'house' ? (
          <House key={collider.id} collider={collider} />
        ) : (
          <Block key={collider.id} collider={collider} />
        ),
      )}
    </>
  )
}

function Ground() {
  const rimTop = groundY - 0.08
  const rimBottom = -1.5
  const rimHeight = rimTop - rimBottom
  return (
    <>
      <mesh position={[0, rimBottom + rimHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[island.radius + island.rimWidth, island.radius + island.rimWidth + 0.3, rimHeight, island.segments]}
        />
        <meshStandardMaterial color={colors.rim} flatShading />
      </mesh>
      <mesh position={[0, groundY - 0.075, 0]} receiveShadow>
        <cylinderGeometry args={[island.radius, island.radius, 0.15, island.segments]} />
        <meshStandardMaterial color={colors.grass} />
      </mesh>
    </>
  )
}

function GardenPlot() {
  return (
    <group position={[garden.x, groundY, garden.z]}>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[garden.w, 0.06, garden.d]} />
        <meshStandardMaterial color={colors.gardenBorder} />
      </mesh>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[garden.w - 0.4, 0.06, garden.d - 0.4]} />
        <meshStandardMaterial color={colors.gardenSoil} />
      </mesh>
    </group>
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
      <Ground />
      <GardenPlot />
      <Pier />
      <Obstacles />
    </group>
  )
}
