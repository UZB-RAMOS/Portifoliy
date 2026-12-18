/**
 * Saralash algoritmlari qadamlarni yozib chiqadi: pleyer ularni istalgan tezlikda o'ynatadi.
 *   cmp   — ikki element taqqoslandi
 *   swap  — ikki element joy almashdi
 *   set   — elementga qiymat yozildi (merge sort yordamchi massivdan qaytaradi)
 *   pivot — tayanch element (quick sort) yoki joriy eng kichik (selection sort)
 *   done  — element o'z joyiga tushdi
 */
export type Op =
  | { t: 'cmp'; a: number; b: number }
  | { t: 'swap'; a: number; b: number }
  | { t: 'set'; i: number; v: number }
  | { t: 'pivot'; i: number }
  | { t: 'done'; i: number }

export type AlgoId = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'
export const ALGO_IDS: AlgoId[] = ['bubble', 'selection', 'insertion', 'merge', 'quick']

export type DatasetId = 'random' | 'nearly' | 'reversed' | 'few'
export const DATASET_IDS: DatasetId[] = ['random', 'nearly', 'reversed', 'few']

function recorder(input: number[]) {
  const a = input.slice()
  const ops: Op[] = []
  return {
    a,
    ops,
    cmp(i: number, j: number) {
      ops.push({ t: 'cmp', a: i, b: j })
    },
    swap(i: number, j: number) {
      if (i === j) return
      ;[a[i], a[j]] = [a[j], a[i]]
      ops.push({ t: 'swap', a: i, b: j })
    },
    set(i: number, v: number) {
      a[i] = v
      ops.push({ t: 'set', i, v })
    },
    pivot(i: number) {
      ops.push({ t: 'pivot', i })
    },
    done(i: number) {
      ops.push({ t: 'done', i })
    },
  }
}

type Rec = ReturnType<typeof recorder>

function bubble(r: Rec) {
  const n = r.a.length
  for (let i = 0; i < n; i++) {
    let swapped = false
    for (let j = 0; j < n - i - 1; j++) {
      r.cmp(j, j + 1)
      if (r.a[j] > r.a[j + 1]) {
        r.swap(j, j + 1)
        swapped = true
      }
    }
    r.done(n - i - 1)
    if (!swapped) {
      // Bitta ham almashtirish bo'lmadi — qolgani allaqachon saralangan
      for (let k = 0; k < n - i - 1; k++) r.done(k)
      return
    }
  }
}

function selection(r: Rec) {
  const n = r.a.length
  for (let i = 0; i < n; i++) {
    let min = i
    r.pivot(min)
    for (let j = i + 1; j < n; j++) {
      r.cmp(min, j)
      if (r.a[j] < r.a[min]) {
        min = j
        r.pivot(min)
      }
    }
    r.swap(i, min)
    r.done(i)
  }
}

function insertion(r: Rec) {
  const n = r.a.length
  for (let i = 1; i < n; i++) {
    for (let j = i; j > 0; j--) {
      r.cmp(j - 1, j)
      if (r.a[j - 1] > r.a[j]) r.swap(j - 1, j)
      else break
    }
  }
  for (let k = 0; k < n; k++) r.done(k)
}

function merge(r: Rec) {
  const n = r.a.length
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return
    const mid = (lo + hi) >> 1
    sort(lo, mid)
    sort(mid + 1, hi)
    const aux = r.a.slice(lo, hi + 1)
    let i = 0
    let j = mid + 1 - lo
    for (let k = lo; k <= hi; k++) {
      if (i > mid - lo) r.set(k, aux[j++])
      else if (j > hi - lo) r.set(k, aux[i++])
      else {
        r.cmp(lo + i, lo + j)
        if (aux[j] < aux[i]) r.set(k, aux[j++])
        else r.set(k, aux[i++])
      }
    }
    if (lo === 0 && hi === n - 1) for (let k = 0; k < n; k++) r.done(k)
  }
  sort(0, n - 1)
}

function quick(r: Rec) {
  // Lomuto bo'linishi, tayanch — oxirgi element. Saralangan ma'lumotda eng yomon holat (n²) ko'rinadi.
  const sort = (lo: number, hi: number) => {
    if (lo > hi) return
    if (lo === hi) {
      r.done(lo)
      return
    }
    r.pivot(hi)
    let i = lo
    for (let j = lo; j < hi; j++) {
      r.cmp(j, hi)
      if (r.a[j] < r.a[hi]) {
        r.swap(i, j)
        i++
      }
    }
    r.swap(i, hi)
    r.done(i)
    sort(lo, i - 1)
    sort(i + 1, hi)
  }
  sort(0, r.a.length - 1)
}

const IMPL: Record<AlgoId, (r: Rec) => void> = {
  bubble,
  selection,
  insertion,
  merge,
  quick,
}

export function record(id: AlgoId, input: number[]) {
  const r = recorder(input)
  IMPL[id](r)
  let comparisons = 0
  let writes = 0
  for (const op of r.ops) {
    if (op.t === 'cmp') comparisons++
    else if (op.t === 'swap' || op.t === 'set') writes++
  }
  return { ops: r.ops, comparisons, writes, sorted: r.a }
}

/** Takrorlanadigan tasodifiy sonlar: bir xil urug' — bir xil ma'lumot */
function rng(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) / 4294967296
  }
}

export function makeData(kind: DatasetId, n: number, seed: number): number[] {
  const rand = rng(seed)
  const base = Array.from({ length: n }, (_, i) => Math.round(((i + 1) / n) * 100))
  switch (kind) {
    case 'random': {
      const a = base.slice()
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1))
        ;[a[i], a[j]] = [a[j], a[i]]
      }
      return a
    }
    case 'nearly': {
      const a = base.slice()
      const swaps = Math.max(1, Math.round(n / 12))
      for (let k = 0; k < swaps; k++) {
        const i = Math.floor(rand() * (n - 1))
        ;[a[i], a[i + 1]] = [a[i + 1], a[i]]
      }
      return a
    }
    case 'reversed':
      return base.slice().reverse()
    case 'few': {
      const levels = [20, 45, 70, 95]
      return Array.from({ length: n }, () => levels[Math.floor(rand() * levels.length)])
    }
  }
}

/** Qadam k gacha holatni boshidan qayta hisoblash (orqaga qadam uchun) */
export function stateAt(input: number[], ops: Op[], k: number) {
  const a = input.slice()
  const done = new Uint8Array(a.length)
  for (let i = 0; i < k; i++) applyOp(a, done, ops[i])
  return { a, done }
}

export function applyOp(a: number[], done: Uint8Array, op: Op) {
  if (op.t === 'swap') [a[op.a], a[op.b]] = [a[op.b], a[op.a]]
  else if (op.t === 'set') a[op.i] = op.v
  else if (op.t === 'done') done[op.i] = 1
}
