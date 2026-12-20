import { Color, Vector3 } from 'three'
import rawLighting from '../data/lighting.json'
import type { LightingFile, LightingKeyframe } from './types'

export const lightingData: LightingFile = rawLighting

const keyframes: readonly LightingKeyframe[] = [...lightingData.keyframes].sort((a, b) => a.t - b.t)

interface KeyframeColors {
  sun: Color
  sky: Color
  ground: Color
  fog: Color
}

const keyframeColors: readonly KeyframeColors[] = keyframes.map((frame) => ({
  sun: new Color(frame.sunColor),
  sky: new Color(frame.skyColor),
  ground: new Color(frame.groundColor),
  fog: new Color(frame.fogColor),
}))

const keyframePositions: readonly Vector3[] = keyframes.map(
  (frame) => new Vector3(frame.sunPosition[0] ?? 0, frame.sunPosition[1] ?? 0, frame.sunPosition[2] ?? 0),
)

export interface Atmosphere {
  sunColor: Color
  sunIntensity: number
  sunPosition: Vector3
  skyColor: Color
  groundColor: Color
  ambientIntensity: number
  fogColor: Color
  fogNear: number
  fogFar: number
  lanternIntensity: number
  firefliesOpacity: number
}

export const atmosphere: Atmosphere = {
  sunColor: new Color(),
  sunIntensity: 0,
  sunPosition: new Vector3(),
  skyColor: new Color(),
  groundColor: new Color(),
  ambientIntensity: 0,
  fogColor: new Color(),
  fogNear: 0,
  fogFar: 0,
  lanternIntensity: 0,
  firefliesOpacity: 0,
}

function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1)
}

function readInitialTime(): number {
  if (typeof window === 'undefined') return 0
  const raw = new URLSearchParams(window.location.search).get('t')
  if (raw === null) return 0
  const parsed = Number.parseFloat(raw)
  return Number.isFinite(parsed) ? clamp01(parsed) : 0
}

export const dayClock = { time: readInitialTime() }

export function phaseIndexAt(time: number): number {
  let index = 0
  for (let i = 0; i < keyframes.length; i += 1) {
    const frame = keyframes[i]
    if (frame && frame.t <= time) index = i
  }
  return index
}

export function phaseLabelAt(time: number): string {
  return keyframes[phaseIndexAt(time)]?.label ?? ''
}

export function resetDayClock(): void {
  dayClock.time = 0
}

export function advanceDayClock(deltaSeconds: number): void {
  if (dayClock.time >= 1) return
  dayClock.time = clamp01(dayClock.time + deltaSeconds / lightingData.dayDurationSeconds)
}

function smooth(value: number): number {
  return value * value * (3 - 2 * value)
}

export function sampleAtmosphere(time: number): void {
  const last = keyframes.length - 1
  const from = Math.min(phaseIndexAt(time), Math.max(last - 1, 0))
  const to = Math.min(from + 1, last)
  const a = keyframes[from]
  const b = keyframes[to]
  const ca = keyframeColors[from]
  const cb = keyframeColors[to]
  const pa = keyframePositions[from]
  const pb = keyframePositions[to]
  if (!a || !b || !ca || !cb || !pa || !pb) return

  const span = b.t - a.t
  const u = span > 0 ? smooth(clamp01((time - a.t) / span)) : 0
  const mix = (x: number, y: number): number => x + (y - x) * u

  atmosphere.sunColor.lerpColors(ca.sun, cb.sun, u)
  atmosphere.skyColor.lerpColors(ca.sky, cb.sky, u)
  atmosphere.groundColor.lerpColors(ca.ground, cb.ground, u)
  atmosphere.fogColor.lerpColors(ca.fog, cb.fog, u)
  atmosphere.sunPosition.lerpVectors(pa, pb, u)
  atmosphere.sunIntensity = mix(a.sunIntensity, b.sunIntensity)
  atmosphere.ambientIntensity = mix(a.ambientIntensity, b.ambientIntensity)
  atmosphere.fogNear = mix(a.fogNear, b.fogNear)
  atmosphere.fogFar = mix(a.fogFar, b.fogFar)
  atmosphere.lanternIntensity = mix(a.lanternIntensity, b.lanternIntensity)
  atmosphere.firefliesOpacity = mix(a.firefliesOpacity, b.firefliesOpacity)
}

sampleAtmosphere(dayClock.time)
