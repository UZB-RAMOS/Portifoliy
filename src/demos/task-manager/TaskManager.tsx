import { ArrowLeft, ArrowRight, Plus, RotateCcw, Search, Trash2, Zap } from 'lucide-react'
import { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type DragEvent, type FormEvent } from 'react'
import type { L, Lang } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { prefersReducedMotion, uid, useStoredState } from '../shared'
import { beginAction, bump, getStatsVersion, renderStats, resetStats, subscribeStats, type ActionKind } from './renderStats'

/* ---------------- Ma'lumotlar ---------------- */

type Priority = 'high' | 'mid' | 'low'
type ColumnId = 'todo' | 'doing' | 'done'

interface Task {
  id: string
  title: string
  priority: Priority
  column: ColumnId
}

const COLUMNS: { id: ColumnId; title: L }[] = [
  { id: 'todo', title: { uz: 'Rejada', en: 'To do' } },
  { id: 'doing', title: { uz: 'Jarayonda', en: 'In progress' } },
  { id: 'done', title: { uz: 'Tayyor', en: 'Done' } },
]
const COLUMN_IDS = COLUMNS.map((c) => c.id)

const PRIORITY: Record<Priority, { label: L; color: string }> = {
  high: { label: { uz: 'Yuqori', en: 'High' }, color: '#e6a1a1' },
  mid: { label: { uz: 'O‘rta', en: 'Medium' }, color: '#8fa1b3' },
  low: { label: { uz: 'Past', en: 'Low' }, color: '#6f7883' },
}

const SAMPLE: { title: L; priority: Priority; column: ColumnId }[] = [
  {
    title: {
      uz: 'Socket.IO xonalarini o‘rganish',
      en: 'Learn Socket.IO rooms',
    },
    priority: 'high',
    column: 'todo',
  },
  {
    title: {
      uz: 'README’ga o‘rnatish qo‘llanmasini yozish',
      en: 'Write install steps in the README',
    },
    priority: 'mid',
    column: 'todo',
  },
  {
    title: {
      uz: 'Formalarda xato xabarlarini tekshirish',
      en: 'Check error messages in forms',
    },
    priority: 'low',
    column: 'todo',
  },
  {
    title: {
      uz: 'useCallback va React.memo farqini o‘lchash',
      en: 'Measure useCallback vs React.memo',
    },
    priority: 'high',
    column: 'doing',
  },
  {
    title: {
      uz: 'Telegram bot uchun eslatmalar',
      en: 'Reminders for the Telegram bot',
    },
    priority: 'mid',
    column: 'doing',
  },
  {
    title: { uz: 'Sahifalar orasida routing', en: 'Routing between pages' },
    priority: 'mid',
    column: 'done',
  },
  {
    title: {
      uz: 'Portfolio uchun ranglar palitrasi',
      en: 'Colour palette for the portfolio',
    },
    priority: 'low',
    column: 'done',
  },
]

const BULK_SUBJECTS: L[] = [
  { uz: 'Login sahifasi', en: 'Login page' },
  { uz: 'API xatolari', en: 'API errors' },
  { uz: 'Mobil menyu', en: 'Mobile menu' },
  { uz: 'Kesh', en: 'Cache' },
  { uz: 'Qidiruv', en: 'Search' },
  { uz: 'Rasm yuklash', en: 'Image upload' },
  { uz: 'Bildirishnomalar', en: 'Notifications' },
  { uz: 'Sozlamalar', en: 'Settings' },
  { uz: 'Testlar', en: 'Tests' },
  { uz: 'Hujjatlar', en: 'Docs' },
]
const BULK_VERBS: L[] = [
  { uz: 'tuzatish', en: 'fix' },
  { uz: 'sinash', en: 'test' },
  { uz: 'qayta yozish', en: 'rewrite' },
  { uz: 'tezlashtirish', en: 'speed up' },
  { uz: 'ko‘rib chiqish', en: 'review' },
]

const sampleTasks = (lang: Lang): Task[] =>
  SAMPLE.map((s) => ({
    id: uid(),
    title: s.title[lang],
    priority: s.priority,
    column: s.column,
  }))

const isTaskList = (v: unknown): v is Task[] =>
  Array.isArray(v) &&
  v.every(
    (t) =>
      typeof t === 'object' && t !== null && typeof t.id === 'string' && typeof t.title === 'string' && COLUMN_IDS.includes(t.column) && t.priority in PRIORITY,
  )

/* ---------------- Matnlar ---------------- */

const S = {
  heading: {
    uz: 'JAVOHIR Task Manager — demo',
    en: 'JAVOHIR Task Manager — demo',
  },
  newTask: { uz: 'Yangi vazifa', en: 'New task' },
  newTaskPlaceholder: {
    uz: 'Masalan: Kirish sahifasini tuzatish',
    en: 'e.g. Fix the sign-in page',
  },
  priority: { uz: 'Muhimlik', en: 'Priority' },
  add: { uz: 'Qo‘shish', en: 'Add' },
  search: { uz: 'Vazifalardan qidirish', en: 'Search tasks' },
  all: { uz: 'Hammasi', en: 'All' },
  filter: { uz: 'Muhimlik bo‘yicha', en: 'By priority' },
  progress: { uz: 'bajarildi', en: 'done' },
  empty: { uz: 'Bu yerga vazifani sudrab tashlang', en: 'Drop a task here' },
  emptyFiltered: { uz: 'Qidiruvga mos vazifa yo‘q', en: 'No tasks match' },
  moveLeft: { uz: 'Chapdagi ustunga', en: 'Move to the left column' },
  moveRight: { uz: 'O‘ngdagi ustunga', en: 'Move to the right column' },
  remove: { uz: 'O‘chirish', en: 'Delete' },
  edit: { uz: 'Nomini tahrirlash', en: 'Edit the title' },
  renders: {
    uz: 'Bu karta necha marta chizildi',
    en: 'How many times this card has rendered',
  },
  labTitle: { uz: 'Render laboratoriyasi', en: 'Render lab' },
  optimize: { uz: 'Optimizatsiya', en: 'Optimisation' },
  optimizeHint: {
    uz: 'React.memo + useCallback',
    en: 'React.memo + useCallback',
  },
  lastAction: {
    uz: 'oxirgi amalda qayta chizilgan kartalar',
    en: 'cards re-rendered by the last action',
  },
  totalRenders: { uz: 'Jami renderlar', en: 'Total renders' },
  cards: { uz: 'Kartalar', en: 'Cards' },
  tryIt: {
    uz: 'Sinab ko‘ring: optimizatsiya o‘chiq turganda yuqoridagi maydonga yangi vazifa nomini yozing — har bir harfda hamma kartalar qayta chiziladi (raqamlari o‘sadi). Keyin optimizatsiyani yoqib, yana yozing.',
    en: 'Try it: with optimisation off, type a new task name in the box above — every keystroke re-renders every card (watch the numbers climb). Then switch optimisation on and type again.',
  },
  why: {
    uz: 'Nega? Ota komponent qayta chizilganda har bir karta yangi callback oladi. React.memo propslar o‘zgarmagan kartani o‘tkazib yuboradi, useCallback esa callback’ni har safar yangidan yaratmaydi.',
    en: 'Why? When the parent re-renders, every card receives brand-new callbacks. React.memo skips a card whose props didn’t change, and useCallback stops the callbacks from being recreated each time.',
  },
  bulk: { uz: '+50 vazifa', en: '+50 tasks' },
  reset: { uz: 'Boshidan', en: 'Start over' },
  remountNote: {
    uz: 'Kalit almashganda kartalar yangidan yaratiladi, shuning uchun hisob 1 dan boshlanadi.',
    en: 'Switching remounts the cards, so their counts start again from 1.',
  },
  saved: {
    uz: 'Vazifalar shu brauzerda saqlanadi.',
    en: 'Tasks are saved in this browser.',
  },
} satisfies Record<string, L>

const ACTION_LABEL: Record<ActionKind, L> = {
  start: { uz: 'Ochilish', en: 'First load' },
  typing: { uz: 'Yangi vazifa nomini yozish', en: 'Typing a new task name' },
  search: { uz: 'Qidiruv', en: 'Search' },
  filter: { uz: 'Saralash', en: 'Filter' },
  add: { uz: 'Vazifa qo‘shish', en: 'Adding a task' },
  move: { uz: 'Ustun almashtirish', en: 'Moving a task' },
  drag: { uz: 'Sudrash', en: 'Dragging' },
  edit: { uz: 'Tahrirlash', en: 'Editing' },
  remove: { uz: 'O‘chirish', en: 'Deleting' },
  bulk: { uz: '50 ta vazifa qo‘shish', en: 'Adding 50 tasks' },
  reset: { uz: 'Boshidan boshlash', en: 'Starting over' },
  toggle: { uz: 'Optimizatsiyani almashtirish', en: 'Switching optimisation' },
}

/* ---------------- Karta ---------------- */

interface CardProps {
  task: Task
  onMove: (id: string, dir: -1 | 1) => void
  onRemove: (id: string) => void
  onRename: (id: string, title: string) => void
  onDragStart: (id: string) => void
}

function TaskCardImpl({ task, onMove, onRemove, onRename, onDragStart }: CardProps) {
  const { t } = useLang()
  const [editing, setEditing] = useState(false)
  const badge = useRef<HTMLSpanElement>(null)
  const count = useRef(0)

  // Har bir chizilishdan keyin: hisobni oshirish va raqamni yoritish (DOM'ga to'g'ridan-to'g'ri — qayta render chaqirmaydi)
  useEffect(() => {
    count.current += 1
    bump()
    const el = badge.current
    if (!el) return
    el.textContent = String(count.current)
    if (count.current > 1 && !prefersReducedMotion()) {
      el.animate([{ backgroundColor: 'rgb(143 161 179 / 0.55)', color: '#0e1013' }, { backgroundColor: 'transparent' }], {
        duration: 700,
        easing: 'ease-out',
      })
    }
  })

  const colIndex = COLUMN_IDS.indexOf(task.column)
  const p = PRIORITY[task.priority]

  const commit = (value: string) => {
    const title = value.trim()
    setEditing(false)
    if (title && title !== task.title) onRename(task.id, title)
  }

  return (
    <li
      data-task-id={task.id}
      draggable={!editing}
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id)
        e.dataTransfer.effectAllowed = 'move'
        onDragStart(task.id)
      }}
      className="group/card cursor-grab rounded-xl border border-accent/10 bg-ink-3/70 p-3.5 transition-colors hover:border-accent/30 active:cursor-grabbing"
    >
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-[0.45rem] h-2 w-2 flex-none rounded-full" style={{ background: p.color }} />
        {editing ? (
          <input
            autoFocus
            defaultValue={task.title}
            aria-label={t(S.edit)}
            onBlur={(e) => commit(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit(e.currentTarget.value)
              if (e.key === 'Escape') setEditing(false)
            }}
            className="min-w-0 flex-1 rounded-md border border-accent/40 bg-ink px-2 py-1 text-[0.92rem] text-fg outline-none"
          />
        ) : (
          <button
            type="button"
            title={t(S.edit)}
            onClick={() => {
              beginAction('edit')
              setEditing(true)
            }}
            className={`min-w-0 flex-1 text-left text-[0.92rem] leading-snug break-words pointer-coarse:-my-2 pointer-coarse:min-h-10 pointer-coarse:py-2 ${task.column === 'done' ? 'text-muted line-through decoration-accent/40' : 'text-fg'}`}
          >
            {task.title}
          </button>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[0.75rem] text-muted">{t(p.label)}</span>
        <div className="flex items-center gap-0.5">
          <span
            title={t(S.renders)}
            className="mr-1 inline-flex min-w-7 items-center justify-center rounded-md border border-accent/25 px-1.5 py-0.5 font-mono text-[0.75rem] text-accent-2 tabular-nums"
          >
            <span ref={badge}>0</span>
          </span>
          <button
            type="button"
            aria-label={t(S.moveLeft)}
            disabled={colIndex === 0}
            onClick={() => onMove(task.id, -1)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted pointer-coarse:h-10 pointer-coarse:w-10 hover:bg-ink hover:text-fg disabled:opacity-25"
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={t(S.moveRight)}
            disabled={colIndex === COLUMN_IDS.length - 1}
            onClick={() => onMove(task.id, 1)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted pointer-coarse:h-10 pointer-coarse:w-10 hover:bg-ink hover:text-fg disabled:opacity-25"
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={t(S.remove)}
            onClick={() => onRemove(task.id)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted pointer-coarse:h-10 pointer-coarse:w-10 hover:bg-ink hover:text-[#e6a1a1]"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  )
}

const TaskCardMemo = memo(TaskCardImpl)

/* ---------------- Laboratoriya paneli ---------------- */

function RenderLab({
  optimized,
  onToggle,
  onBulk,
  onReset,
  cardCount,
}: {
  optimized: boolean
  onToggle: () => void
  onBulk: () => void
  onReset: () => void
  cardCount: number
}) {
  const { t } = useLang()
  useSyncExternalStore(subscribeStats, getStatsVersion)
  const last = renderStats.lastAction

  return (
    <section aria-labelledby="lab-title" className="rounded-2xl border border-accent/15 bg-ink-2 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 id="lab-title" className="flex items-center gap-2 font-semibold text-fg">
          <Zap size={16} aria-hidden="true" className="text-accent" />
          {t(S.labTitle)}
        </h2>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={optimized}
        onClick={onToggle}
        className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl border border-accent/15 bg-ink px-4 py-3 text-left hover:border-accent/40"
      >
        <span>
          <span className="block text-[0.92rem] font-semibold text-fg">{t(S.optimize)}</span>
          <span className="block font-mono text-[0.72rem] text-muted">{t(S.optimizeHint)}</span>
        </span>
        <span aria-hidden="true" className={`relative h-6 w-11 flex-none rounded-full transition-colors ${optimized ? 'bg-accent' : 'bg-ink-3'}`}>
          <span className={`absolute top-1 h-4 w-4 rounded-full transition-transform ${optimized ? 'translate-x-6 bg-ink' : 'translate-x-1 bg-muted'}`} />
        </span>
      </button>

      <div className="mt-5" aria-live="polite">
        <p className="flex items-baseline gap-2">
          <span className={`font-serif text-[3rem] leading-none tabular-nums ${last === 0 ? 'text-accent-2' : 'text-fg'}`}>{last}</span>
          <span className="text-[0.85rem] leading-snug text-muted">{t(S.lastAction)}</span>
        </p>
        <p className="mt-2 text-[0.82rem] text-fg-2">{t(ACTION_LABEL[renderStats.action])}</p>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-accent/10 pt-4 text-[0.82rem]">
        <div>
          <dt className="text-muted">{t(S.totalRenders)}</dt>
          <dd className="mt-0.5 font-semibold text-fg tabular-nums">{renderStats.total}</dd>
        </div>
        <div>
          <dt className="text-muted">{t(S.cards)}</dt>
          <dd className="mt-0.5 font-semibold text-fg tabular-nums">{cardCount}</dd>
        </div>
      </dl>

      <p className="mt-5 text-[0.85rem] leading-relaxed text-fg-2">{t(S.tryIt)}</p>
      <p className="mt-3 text-[0.8rem] leading-relaxed text-muted">{t(S.why)}</p>
      <p className="mt-3 text-[0.75rem] text-faint">{t(S.remountNote)}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={onBulk} className="btn btn-ghost btn-sm">
          <Plus size={15} aria-hidden="true" />
          {t(S.bulk)}
        </button>
        <button type="button" onClick={onReset} className="btn btn-ghost btn-sm">
          <RotateCcw size={15} aria-hidden="true" />
          {t(S.reset)}
        </button>
      </div>
    </section>
  )
}

/* ---------------- Asosiy komponent ---------------- */

export default function TaskManager() {
  const { t, lang } = useLang()
  const [tasks, setTasks] = useStoredState<Task[]>('demo:task-manager:tasks', () => sampleTasks(lang), isTaskList)
  const [optimized, setOptimized] = useStoredState<boolean>(
    'demo:task-manager:optimized',
    () => false,
    (v): v is boolean => typeof v === 'boolean',
  )
  const [draft, setDraft] = useState('')
  const [draftPriority, setDraftPriority] = useState<Priority>('mid')
  const [query, setQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all')
  const [dragOver, setDragOver] = useState<ColumnId | null>(null)
  const dragId = useRef<string | null>(null)
  const bulkCounter = useRef(1)

  useEffect(() => {
    resetStats()
  }, [])

  /* Amallar — useCallback bilan barqaror (optimizatsiya rejimida kartalarga shu funksiyalar beriladi) */
  const moveTo = useCallback(
    (id: string, column: ColumnId, beforeId?: string) => {
      setTasks((list) => {
        const task = list.find((x) => x.id === id)
        if (!task) return list
        const rest = list.filter((x) => x.id !== id)
        const moved = task.column === column ? task : { ...task, column }
        let index = beforeId ? rest.findIndex((x) => x.id === beforeId) : -1
        if (index === -1) {
          // Ustunning oxiriga
          const lastInColumn = rest.reduce((acc, x, i) => (x.column === column ? i : acc), -1)
          index = lastInColumn + 1
        }
        return [...rest.slice(0, index), moved, ...rest.slice(index)]
      })
    },
    [setTasks],
  )

  const move = useCallback(
    (id: string, dir: -1 | 1) => {
      beginAction('move')
      setTasks((list) => {
        const task = list.find((x) => x.id === id)
        if (!task) return list
        const next = COLUMN_IDS[COLUMN_IDS.indexOf(task.column) + dir]
        if (!next) return list
        const rest = list.filter((x) => x.id !== id)
        const lastInColumn = rest.reduce((acc, x, i) => (x.column === next ? i : acc), -1)
        return [...rest.slice(0, lastInColumn + 1), { ...task, column: next }, ...rest.slice(lastInColumn + 1)]
      })
    },
    [setTasks],
  )

  const remove = useCallback(
    (id: string) => {
      beginAction('remove')
      setTasks((list) => list.filter((x) => x.id !== id))
    },
    [setTasks],
  )

  const rename = useCallback(
    (id: string, title: string) => {
      beginAction('edit')
      setTasks((list) => list.map((x) => (x.id === id ? { ...x, title } : x)))
    },
    [setTasks],
  )

  const startDrag = useCallback((id: string) => {
    beginAction('drag')
    dragId.current = id
  }, [])

  const add = (e: FormEvent) => {
    e.preventDefault()
    const title = draft.trim()
    if (!title) return
    beginAction('add')
    setTasks((list) => [{ id: uid(), title, priority: draftPriority, column: 'todo' }, ...list])
    setDraft('')
  }

  const addBulk = () => {
    beginAction('bulk')
    const created: Task[] = Array.from({ length: 50 }, (_, i) => {
      const n = bulkCounter.current++
      const subject = BULK_SUBJECTS[(n * 7) % BULK_SUBJECTS.length]
      const verb = BULK_VERBS[(n * 3 + i) % BULK_VERBS.length]
      const priorities: Priority[] = ['low', 'mid', 'high']
      return {
        id: uid(),
        title: `#${n} ${subject[lang]}: ${verb[lang]}`,
        priority: priorities[n % 3],
        column: COLUMN_IDS[n % 3],
      }
    })
    setTasks((list) => [...list, ...created])
  }

  const resetAll = () => {
    beginAction('reset')
    bulkCounter.current = 1
    setTasks(sampleTasks(lang))
    setQuery('')
    setPriorityFilter('all')
  }

  const toggleOptimized = () => {
    beginAction('toggle')
    setOptimized((v) => !v)
  }

  const onDrop = (e: DragEvent<HTMLElement>, column: ColumnId) => {
    e.preventDefault()
    setDragOver(null)
    const id = e.dataTransfer.getData('text/plain') || dragId.current
    dragId.current = null
    if (!id) return
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-task-id]')?.dataset.taskId
    if (target === id) return
    moveTo(id, column, target)
  }

  const q = query.trim().toLocaleLowerCase()
  const visible = useMemo(
    () => tasks.filter((x) => (priorityFilter === 'all' || x.priority === priorityFilter) && (!q || x.title.toLocaleLowerCase().includes(q))),
    [tasks, priorityFilter, q],
  )
  const doneCount = tasks.filter((x) => x.column === 'done').length
  const progress = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  // Optimizatsiya o'chiq: har renderda yangi funksiyalar va oddiy (memo'siz) karta
  const Card = optimized ? TaskCardMemo : TaskCardImpl
  const handlers = optimized
    ? {
        onMove: move,
        onRemove: remove,
        onRename: rename,
        onDragStart: startDrag,
      }
    : {
        onMove: (id: string, dir: -1 | 1) => move(id, dir),
        onRemove: (id: string) => remove(id),
        onRename: (id: string, title: string) => rename(id, title),
        onDragStart: (id: string) => startDrag(id),
      }

  return (
    <div className="mx-auto w-full max-w-[90rem] px-3 py-5 sm:px-5 lg:py-7">
      <h1 className="sr-only">{t(S.heading)}</h1>

      {/* Asboblar paneli */}
      <div className="flex flex-col gap-3 rounded-2xl border border-accent/10 bg-ink-2 p-3 lg:flex-row lg:items-center">
        <form onSubmit={add} className="flex min-w-0 flex-1 flex-wrap gap-2 sm:flex-nowrap">
          <label className="sr-only" htmlFor="tm-new">
            {t(S.newTask)}
          </label>
          <input
            id="tm-new"
            value={draft}
            onChange={(e) => {
              beginAction('typing')
              setDraft(e.target.value)
            }}
            placeholder={t(S.newTaskPlaceholder)}
            maxLength={120}
            className="min-h-11 min-w-0 flex-1 basis-full rounded-xl border border-accent/15 bg-ink px-3.5 text-[0.95rem] sm:basis-0 text-fg placeholder:text-faint focus:border-accent/60 focus:outline-none"
          />
          <label className="sr-only" htmlFor="tm-priority">
            {t(S.priority)}
          </label>
          <select
            id="tm-priority"
            value={draftPriority}
            onChange={(e) => setDraftPriority(e.target.value as Priority)}
            className="min-h-11 flex-1 rounded-xl border border-accent/15 bg-ink px-3 text-[0.9rem] text-fg-2 focus:border-accent/60 focus:outline-none sm:flex-none"
          >
            {(Object.keys(PRIORITY) as Priority[]).map((p) => (
              <option key={p} value={p}>
                {t(PRIORITY[p].label)}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary btn-sm min-h-11" disabled={!draft.trim()}>
            <Plus size={16} aria-hidden="true" />
            {t(S.add)}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1 basis-full sm:w-56 sm:flex-none sm:basis-auto">
            <Search size={15} aria-hidden="true" className="absolute top-1/2 left-3 -translate-y-1/2 text-faint" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                beginAction('search')
                setQuery(e.target.value)
              }}
              aria-label={t(S.search)}
              placeholder={t(S.search)}
              className="min-h-11 w-full rounded-xl border border-accent/15 bg-ink pr-3 pl-9 text-[0.9rem] text-fg placeholder:text-faint focus:border-accent/60 focus:outline-none"
            />
          </div>
          <div role="group" aria-label={t(S.filter)} className="flex w-full rounded-xl border border-accent/15 bg-ink p-1 sm:w-auto">
            {(['all', 'high', 'mid', 'low'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={priorityFilter === f}
                onClick={() => {
                  beginAction('filter')
                  setPriorityFilter(f)
                }}
                className={`min-h-9 flex-1 rounded-lg px-2.5 text-[0.8rem] font-semibold sm:flex-none pointer-coarse:min-h-10 ${
                  priorityFilter === f ? 'bg-accent text-ink' : 'text-muted hover:text-fg'
                }`}
              >
                {f === 'all' ? t(S.all) : t(PRIORITY[f].label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bajarilish */}
      <div className="mt-4 flex items-center gap-3 px-1 text-[0.82rem] text-muted">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-3" aria-hidden="true">
          <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
        <span className="tabular-nums">
          {doneCount}/{tasks.length} {t(S.progress)} · {progress}%
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const items = visible.filter((x) => x.column === col.id)
            const total = tasks.filter((x) => x.column === col.id).length
            return (
              <section
                key={col.id}
                aria-labelledby={`col-${col.id}`}
                onDragOver={(e) => {
                  e.preventDefault()
                  e.dataTransfer.dropEffect = 'move'
                  if (dragOver !== col.id) setDragOver(col.id)
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragOver(null)
                }}
                onDrop={(e) => onDrop(e, col.id)}
                className={`flex min-h-[16rem] flex-col rounded-2xl border p-3 transition-colors ${
                  dragOver === col.id ? 'border-accent/60 bg-accent/[0.06]' : 'border-accent/10 bg-ink-2/60'
                }`}
              >
                <h2 id={`col-${col.id}`} className="flex items-center justify-between px-1.5 pt-1 pb-3 text-[0.9rem] font-semibold text-fg">
                  {t(col.title)}
                  <span className="rounded-full bg-ink-3 px-2 py-0.5 text-[0.75rem] text-muted tabular-nums">
                    {items.length === total ? total : `${items.length}/${total}`}
                  </span>
                </h2>
                <ul className="flex flex-1 flex-col gap-2.5">
                  {items.map((task) => (
                    <Card key={task.id} task={task} {...handlers} />
                  ))}
                </ul>
                {items.length === 0 && <p className="m-auto px-4 py-8 text-center text-[0.82rem] text-faint">{total > 0 ? t(S.emptyFiltered) : t(S.empty)}</p>}
              </section>
            )
          })}
        </div>

        <aside>
          <div className="lg:sticky lg:top-20">
            <RenderLab optimized={optimized} onToggle={toggleOptimized} onBulk={addBulk} onReset={resetAll} cardCount={visible.length} />
            <p className="mt-3 px-1 text-[0.75rem] text-faint">{t(S.saved)}</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
