/**
 * Sxemalar: har bir o'yinchi joyi foizda. x: 0 (chap) → 100 (o'ng),
 * y: 0 (raqib darvozasi, tepada) → 100 (o'z darvozamiz, pastda).
 * Tartib har doim bir xil: darvozabon, himoya (chapdan o'ngga), yarim himoya, hujum.
 */
export type FormationId = '4-3-3' | '4-4-2' | '4-2-3-1' | '3-5-2' | '3-4-3' | '5-3-2'

export interface Slot {
  role: string
  x: number
  y: number
}

const GK: Slot = { role: 'GK', x: 50, y: 91 }

export const FORMATIONS: Record<FormationId, Slot[]> = {
  '4-3-3': [
    GK,
    { role: 'LB', x: 14, y: 72 },
    { role: 'CB', x: 37, y: 76 },
    { role: 'CB', x: 63, y: 76 },
    { role: 'RB', x: 86, y: 72 },
    { role: 'CM', x: 27, y: 52 },
    { role: 'CM', x: 50, y: 57 },
    { role: 'CM', x: 73, y: 52 },
    { role: 'LW', x: 18, y: 27 },
    { role: 'ST', x: 50, y: 20 },
    { role: 'RW', x: 82, y: 27 },
  ],
  '4-4-2': [
    GK,
    { role: 'LB', x: 14, y: 72 },
    { role: 'CB', x: 37, y: 76 },
    { role: 'CB', x: 63, y: 76 },
    { role: 'RB', x: 86, y: 72 },
    { role: 'LM', x: 14, y: 47 },
    { role: 'CM', x: 38, y: 53 },
    { role: 'CM', x: 62, y: 53 },
    { role: 'RM', x: 86, y: 47 },
    { role: 'ST', x: 37, y: 23 },
    { role: 'ST', x: 63, y: 23 },
  ],
  '4-2-3-1': [
    GK,
    { role: 'LB', x: 14, y: 72 },
    { role: 'CB', x: 37, y: 76 },
    { role: 'CB', x: 63, y: 76 },
    { role: 'RB', x: 86, y: 72 },
    { role: 'DM', x: 37, y: 58 },
    { role: 'DM', x: 63, y: 58 },
    { role: 'LW', x: 17, y: 36 },
    { role: 'AM', x: 50, y: 39 },
    { role: 'RW', x: 83, y: 36 },
    { role: 'ST', x: 50, y: 18 },
  ],
  '3-5-2': [
    GK,
    { role: 'CB', x: 27, y: 75 },
    { role: 'CB', x: 50, y: 78 },
    { role: 'CB', x: 73, y: 75 },
    { role: 'LWB', x: 10, y: 50 },
    { role: 'CM', x: 31, y: 55 },
    { role: 'DM', x: 50, y: 60 },
    { role: 'CM', x: 69, y: 55 },
    { role: 'RWB', x: 90, y: 50 },
    { role: 'ST', x: 37, y: 23 },
    { role: 'ST', x: 63, y: 23 },
  ],
  '3-4-3': [
    GK,
    { role: 'CB', x: 27, y: 75 },
    { role: 'CB', x: 50, y: 78 },
    { role: 'CB', x: 73, y: 75 },
    { role: 'LM', x: 13, y: 51 },
    { role: 'CM', x: 38, y: 55 },
    { role: 'CM', x: 62, y: 55 },
    { role: 'RM', x: 87, y: 51 },
    { role: 'LW', x: 20, y: 26 },
    { role: 'ST', x: 50, y: 20 },
    { role: 'RW', x: 80, y: 26 },
  ],
  '5-3-2': [
    GK,
    { role: 'LWB', x: 9, y: 66 },
    { role: 'CB', x: 30, y: 76 },
    { role: 'CB', x: 50, y: 79 },
    { role: 'CB', x: 70, y: 76 },
    { role: 'RWB', x: 91, y: 66 },
    { role: 'CM', x: 27, y: 50 },
    { role: 'CM', x: 50, y: 54 },
    { role: 'CM', x: 73, y: 50 },
    { role: 'ST', x: 37, y: 23 },
    { role: 'ST', x: 63, y: 23 },
  ],
}

export const FORMATION_IDS = Object.keys(FORMATIONS) as FormationId[]

export type KitId = 'white' | 'navy' | 'red' | 'yellow' | 'green' | 'steel'

export const KITS: Record<KitId, { fill: string; text: string; ring: string }> = {
  white: { fill: '#f2f4f7', text: '#0e1013', ring: '#c8ced6' },
  navy: { fill: '#1f3b63', text: '#f2f4f7', ring: '#6e8fb8' },
  red: { fill: '#b83a3a', text: '#f2f4f7', ring: '#e08a8a' },
  yellow: { fill: '#e6c34a', text: '#0e1013', ring: '#f3dc8b' },
  green: { fill: '#2f7d4f', text: '#f2f4f7', ring: '#7cc29a' },
  steel: { fill: '#8fa1b3', text: '#0e1013', ring: '#c4d0dc' },
}

export type PitchId = 'grass' | 'night'

export const PITCHES: Record<PitchId, { a: string; b: string; line: string; bg: string }> = {
  grass: { a: '#2f6b40', b: '#2a613a', line: 'rgba(255,255,255,0.72)', bg: '#1d4529' },
  night: { a: '#171b21', b: '#1b2027', line: 'rgba(143,161,179,0.55)', bg: '#101317' },
}
