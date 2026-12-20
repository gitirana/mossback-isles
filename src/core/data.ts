import rawCrops from '../data/crops.json'
import rawDecorations from '../data/decorations.json'
import rawDialogues from '../data/dialogues.json'
import type {
  CropDef,
  CropsFile,
  DecorationDef,
  DecorationsFile,
  DialoguesFile,
  NoteDef,
  NpcDialogues,
} from './types'

export const cropsData = rawCrops as CropsFile
export const dialoguesData: DialoguesFile = rawDialogues
export const decorationsData = rawDecorations as DecorationsFile

const cropIndex = new Map<string, CropDef>(cropsData.crops.map((crop) => [crop.id, crop]))

export function getCrop(id: string): CropDef {
  const crop = cropIndex.get(id)
  if (!crop) throw new Error(`Planta desconhecida: ${id}`)
  return crop
}

export function getNpc(id: string): NpcDialogues | null {
  return dialoguesData.npcs[id] ?? null
}

export function getNote(id: string): NoteDef | null {
  return dialoguesData.notes[id] ?? null
}

export function getNotice(key: string, vars: Record<string, string> = {}): string {
  const template = dialoguesData.notices[key] ?? ''
  return template.replace(/\{(\w+)\}/g, (_match, name: string) => vars[name] ?? '')
}

const decorationIndex = new Map<string, DecorationDef>(decorationsData.items.map((item) => [item.id, item]))

export function getDecoration(id: string): DecorationDef {
  const decoration = decorationIndex.get(id)
  if (!decoration) throw new Error(`Decoração desconhecida: ${id}`)
  return decoration
}
