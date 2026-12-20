import { useFrame } from '@react-three/fiber'
import { config } from '../core/config'
import { getDecoration } from '../core/data'
import { cellCenter } from '../core/decorationGrid'
import { useGameStore } from '../core/gameState'
import { atmosphere, lightingData } from '../core/lighting'
import { DecorationModel } from './DecorationModels'
import { decorationGlobeMaterial } from './decorationGlobe'

const { groundY } = config.island
const lantern = lightingData.lantern
const lanternDef = getDecoration('lanterna_chao')
const globeGlow = (lanternDef.glow ?? 1) * lantern.emissiveMax

export function PlacedDecorations() {
  const placed = useGameStore((state) => state.placedDecorations)

  useFrame(() => {
    decorationGlobeMaterial.emissiveIntensity = atmosphere.lanternIntensity * globeGlow
  })

  return (
    <>
      {placed.map((item) => (
        <group
          key={item.uid}
          position={[cellCenter(item.gridX), groundY, cellCenter(item.gridZ)]}
          rotation={[0, item.rotationY, 0]}
        >
          <DecorationModel def={getDecoration(item.id)} ghost={null} />
        </group>
      ))}
    </>
  )
}
