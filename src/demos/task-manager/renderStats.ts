/**
 * Render hisoblagichi. Kartalar har bir chizilishdan keyin bump() chaqiradi;
 * panel esa useSyncExternalStore orqali o'qiydi — panelning o'zi kartalarni qayta chizdirmaydi.
 */
export type ActionKind = 'start' | 'typing' | 'search' | 'filter' | 'add' | 'move' | 'drag' | 'edit' | 'remove' | 'bulk' | 'reset' | 'toggle'

const listeners = new Set<() => void>()
let version = 0
let frame = 0

export const renderStats = {
  total: 0,
  lastAction: 0,
  action: 'start' as ActionKind,
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    version++
    listeners.forEach((l) => l())
  })
}

/** Har bir foydalanuvchi amalining boshida: "oxirgi amal" hisobi noldan boshlanadi. */
export function beginAction(kind: ActionKind) {
  renderStats.action = kind
  renderStats.lastAction = 0
  schedule()
}

/** Karta chizildi */
export function bump() {
  renderStats.total++
  renderStats.lastAction++
  schedule()
}

export function resetStats() {
  renderStats.total = 0
  renderStats.lastAction = 0
  renderStats.action = 'start'
  schedule()
}

export function subscribeStats(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const getStatsVersion = () => version
