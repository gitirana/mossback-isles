import { MeshStandardMaterial } from 'three'
import { getDecoration } from '../core/data'
import { lightingData } from '../core/lighting'

const lanternDef = getDecoration('lanterna_chao')

export const decorationGlobeMaterial = new MeshStandardMaterial({
  color: lanternDef.colors.globe,
  emissive: lightingData.lantern.emissiveColor,
  emissiveIntensity: 0,
  roughness: 0.5,
})
