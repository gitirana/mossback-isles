import rawCrops from '../data/crops.json'
import rawDialogues from '../data/dialogues.json'
import type { CropDef, CropsFile, DialoguesFile, NpcDialogues } from './types'

export const cropsData: CropsFile = rawCrops
export const dialoguesData: DialoguesFile = rawDialogues

const cropIndex = new Map<string, CropDef>(cropsData.crops.map((crop) => [crop.id, crop]))

export function getCrop(id: string): CropDef {
  const crop = cropIndex.get(id)
  if (!crop) throw new Error(`Planta desconhecida: ${id}`)
  return crop
}

export function getNpc(id: string): NpcDialogues | null {
  return dialoguesData.npcs[id] ?? null
}
