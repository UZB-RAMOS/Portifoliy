import { Check, CheckCheck, ExternalLink, Pencil, Radio, SendHorizontal, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import type { L } from '../../content/types'
import { useLang } from '../../i18n/useLang'
import { uid } from '../shared'

/* ---------------- Turlar ---------------- */

interface Me {
  id: string
  name: string
  color: string
}

interface Msg {
  id: string
  from: string
  name: string
  color: string
  text: string
  ts: number
}

interface SystemNote {
  id: string
  kind: 'join' | 'leave' | 'clear'
  name: string
  ts: number
}

/** Varaqlar orasida yuradigan hodisalar */
type ChannelEvent =
  | { type: 'hello'; me: Me }
  | { type: 'here'; me: Me }
  | { type: 'bye'; id: string }
  | { type: 'conflict'; id: string }
  | { type: 'msg'; msg: Msg }
  | { type: 'typing'; me: Me }
  | { type: 'seen'; ids: string[]; by: Me }
  | { type: 'clear'; by: Me }

const CHANNEL = 'jovo-lite'
const STORE_MESSAGES = 'demo:jovo-lite:messages'
const STORE_ME = 'demo:jovo-lite:me'
const HEARTBEAT_MS = 3000
const PEER_TIMEOUT_MS = 8000
const TYPING_MS = 3000
const MAX_MESSAGES = 200

const NAMES = ['Lochin', 'Burgut', 'Turna', 'Laylak', 'Qaldirg‘och', 'Bulbul', 'Kaptar', 'Qarchig‘ay', 'Chumchuq', 'Kakku']
const COLORS = ['#8fa1b3', '#93c2ad', '#c9b38f', '#b29dcc', '#8fbbd0', '#d09c9c']

function randomMe(): Me {
  return {
    id: uid(),
    name: `${NAMES[Math.floor(Math.random() * NAMES.length)]} ${10 + Math.floor(Math.random() * 90)}`,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }
}

function loadMe(): Me {
  try {
    const raw = sessionStorage.getItem(STORE_ME)
    if (raw) {
      const v = JSON.parse(raw) as Me
      if (v && typeof v.id === 'string' && typeof v.name === 'string' && typeof v.color === 'string') return v
    }
  } catch {
    // yangi kimlik
  }
  return randomMe()
}

function loadMessages(): Msg[] {
  try {
    const raw = localStorage.getItem(STORE_MESSAGES)
    const v: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(v) ? (v as Msg[]).filter((m) => m && typeof m.id === 'string' && typeof m.text === 'string') : []
  } catch {
    return []
  }
}

function saveMessages(list: Msg[]) {
  try {
    localStorage.setItem(STORE_MESSAGES, JSON.stringify(list.slice(-MAX_MESSAGES)))
  } catch {
    // saqlab bo'lmadi
  }
}

/* ---------------- Matnlar ---------------- */

const S = {
  heading: { uz: 'JOVO Lite — varaqlar orasidagi chat (demo)', en: 'JOVO Lite — chat between tabs (demo)' },
  you: { uz: 'Siz', en: 'You' },
  rename: { uz: 'Ismni o‘zgartirish', en: 'Change name' },
  save: { uz: 'Saqlash', en: 'Save' },
  online: { uz: 'Onlayn', en: 'Online' },
  onlyYou: { uz: 'Hozircha faqat siz. Ikkinchi varaqni oching.', en: 'Just you for now. Open a second tab.' },
  openTab: { uz: 'Yangi varaqda ochish', en: 'Open in a new tab' },
  openTabHint: {
    uz: 'Yangi varaqda boshqa ism bilan kirasiz. Oynalarni yonma-yon qo‘ying va yozishib ko‘ring.',
    en: 'The new tab joins under a different name. Put the windows side by side and chat.',
  },
  room: { uz: 'Umumiy xona', en: 'Shared room' },
  emptyTitle: { uz: 'Hali xabar yo‘q', en: 'No messages yet' },
  emptyText: {
    uz: 'Bu sahifani ikkinchi varaqda oching va ikki oyna orasida yozishing: xabar, “yozmoqda…” va “o‘qildi” belgilari sahifa yangilanmasdan keladi.',
    en: 'Open this page in a second tab and chat between the two windows: messages, “typing…” and read receipts arrive without a reload.',
  },
  placeholder: { uz: 'Xabar yozing…', en: 'Write a message…' },
  send: { uz: 'Yuborish', en: 'Send' },
  typingOne: { uz: 'yozmoqda…', en: 'is typing…' },
  typingMany: { uz: 'yozishmoqda…', en: 'are typing…' },
  sent: { uz: 'Yuborildi', en: 'Sent' },
  readBy: { uz: 'O‘qidi', en: 'Read by' },
  joined: { uz: 'qo‘shildi', en: 'joined' },
  left: { uz: 'chiqib ketdi', en: 'left' },
  cleared: { uz: 'yozishmani tozaladi', en: 'cleared the chat' },
  clear: { uz: 'Yozishmani tozalash', en: 'Clear the chat' },
  howTitle: { uz: 'Qanday ishlaydi', en: 'How it works' },
  how: {
    uz: 'Server yo‘q. Varaqlar brauzerning BroadcastChannel API’si orqali gaplashadi, tarix localStorage’da turadi. Har bir varaq har 3 soniyada “tirikman” signalini yuboradi — signal to‘xtasa, u onlayn ro‘yxatidan chiqadi.',
    en: 'There’s no server. Tabs talk through the browser’s BroadcastChannel API and history lives in localStorage. Every tab sends a heartbeat every 3 seconds; when it stops, the tab drops off the online list.',
  },
  limit: {
    uz: 'Faqat shu brauzer ichida ishlaydi. Boshqa kompyuterga xabar yuborish uchun server kerak — JOVO Messenger’da Socket.IO shu vazifani bajaradi.',
    en: 'It only works inside this browser. Messaging another computer needs a server — in JOVO Messenger, Socket.IO does that job.',
  },
  unsupported: {
    uz: 'Bu brauzer BroadcastChannel’ni qo‘llamaydi, shuning uchun varaqlar bir-birini ko‘rmaydi. Chrome, Edge, Firefox yoki Safari’ning yangi versiyasida oching.',
    en: 'This browser doesn’t support BroadcastChannel, so tabs can’t see each other. Open it in a recent Chrome, Edge, Firefox or Safari.',
  },
} satisfies Record<string, L>

/* ---------------- Komponent ---------------- */

interface Peer {
  me: Me
  lastSeen: number
}

export default function JovoLite() {
  const { t, lang } = useLang()
  const supported = typeof BroadcastChannel !== 'undefined'
  const [me, setMe] = useState<Me>(loadMe)
  const [messages, setMessages] = useState<Msg[]>(loadMessages)
  const [notes, setNotes] = useState<SystemNote[]>([])
  const [peers, setPeers] = useState<Record<string, Peer>>({})
  const [typing, setTyping] = useState<Record<string, { me: Me; at: number }>>({})
  const [seenBy, setSeenBy] = useState<Record<string, Me[]>>({})
  const [draft, setDraft] = useState('')
  const [editingName, setEditingName] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  const peersRef = useRef<Record<string, Peer>>({})
  const channel = useRef<BroadcastChannel | null>(null)
  const meRef = useRef(me)
  const messagesRef = useRef(messages)
  const ackedRef = useRef(new Set<string>())
  const lastTypingSent = useRef(0)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    meRef.current = me
    try {
      sessionStorage.setItem(STORE_ME, JSON.stringify(me))
    } catch {
      // saqlanmasa ham ishlaydi
    }
  }, [me])

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  const post = useCallback((event: ChannelEvent) => channel.current?.postMessage(event), [])

  /** Boshqalarning hali "o'qildi" deyilmagan xabarlarini tasdiqlash (varaq ko'rinib turgan bo'lsa) */
  const ackVisible = useCallback(() => {
    if (document.visibilityState !== 'visible') return
    const ids = messagesRef.current.filter((m) => m.from !== meRef.current.id && !ackedRef.current.has(m.id)).map((m) => m.id)
    if (ids.length === 0) return
    ids.forEach((id) => ackedRef.current.add(id))
    post({ type: 'seen', ids, by: meRef.current })
  }, [post])

  const addNote = useCallback((kind: SystemNote['kind'], name: string) => {
    setNotes((list) => [...list.slice(-30), { id: uid(), kind, name, ts: Date.now() }])
  }, [])

  /** Onlayn ro'yxati ref'da yuritiladi (hodisalar ketma-ket kelsa ham to'g'ri), holatga esa nusxasi */
  const updatePeers = useCallback((change: (map: Record<string, Peer>) => Record<string, Peer>) => {
    peersRef.current = change(peersRef.current)
    setPeers(peersRef.current)
  }, [])

  /* Kanal: ulanish, hodisalarni qabul qilish, heartbeat */
  useEffect(() => {
    if (!supported) return
    const ch = new BroadcastChannel(CHANNEL)
    channel.current = ch

    const touchPeer = (peer: Me, announce: boolean) => {
      if (!peersRef.current[peer.id] && announce) addNote('join', peer.name)
      updatePeers((map) => ({ ...map, [peer.id]: { me: peer, lastSeen: Date.now() } }))
    }

    ch.onmessage = (e: MessageEvent<ChannelEvent>) => {
      const ev = e.data
      const mine = meRef.current
      switch (ev.type) {
        case 'hello':
          if (ev.me.id === mine.id) {
            // Varaq nusxalangan (sessionStorage ko'chgan) — yangi varaq o'ziga boshqa kimlik oladi
            ch.postMessage({ type: 'conflict', id: mine.id } satisfies ChannelEvent)
            return
          }
          touchPeer(ev.me, true)
          ch.postMessage({ type: 'here', me: mine } satisfies ChannelEvent)
          return
        case 'conflict':
          if (ev.id === mine.id) {
            const fresh = randomMe()
            setMe(fresh)
            meRef.current = fresh
            ch.postMessage({ type: 'hello', me: fresh } satisfies ChannelEvent)
          }
          return
        case 'here':
          if (ev.me.id !== mine.id) touchPeer(ev.me, false)
          return
        case 'bye': {
          const gone = peersRef.current[ev.id]
          if (!gone) return
          addNote('leave', gone.me.name)
          updatePeers((map) => {
            const next = { ...map }
            delete next[ev.id]
            return next
          })
          return
        }
        case 'msg':
          setMessages((list) => (list.some((m) => m.id === ev.msg.id) ? list : [...list, ev.msg].slice(-MAX_MESSAGES)))
          setTyping((map) => {
            const next = { ...map }
            delete next[ev.msg.from]
            return next
          })
          // Xabar holatiga tushgach tasdiqlaymiz
          setTimeout(ackVisible, 0)
          return
        case 'typing':
          setTyping((map) => ({ ...map, [ev.me.id]: { me: ev.me, at: Date.now() } }))
          return
        case 'seen':
          setSeenBy((map) => {
            const next = { ...map }
            for (const id of ev.ids) {
              const list = next[id] ?? []
              if (!list.some((p) => p.id === ev.by.id)) next[id] = [...list, ev.by]
            }
            return next
          })
          return
        case 'clear':
          setMessages([])
          setSeenBy({})
          addNote('clear', ev.by.name)
          return
      }
    }

    ch.postMessage({ type: 'hello', me: meRef.current } satisfies ChannelEvent)
    const heartbeat = setInterval(() => ch.postMessage({ type: 'here', me: meRef.current } satisfies ChannelEvent), HEARTBEAT_MS)
    const sayBye = () => ch.postMessage({ type: 'bye', id: meRef.current.id } satisfies ChannelEvent)
    window.addEventListener('pagehide', sayBye)
    document.addEventListener('visibilitychange', ackVisible)
    ackVisible()

    return () => {
      sayBye()
      clearInterval(heartbeat)
      window.removeEventListener('pagehide', sayBye)
      document.removeEventListener('visibilitychange', ackVisible)
      ch.close()
      channel.current = null
    }
  }, [supported, addNote, ackVisible, updatePeers])

  /* Vaqt: jim qolgan varaqlarni va eskirgan "yozmoqda"ni olib tashlash */
  useEffect(() => {
    const id = setInterval(() => {
      const ts = Date.now()
      setNow(ts)
      const stale = Object.values(peersRef.current).filter((p) => ts - p.lastSeen > PEER_TIMEOUT_MS)
      if (stale.length === 0) return
      stale.forEach((p) => addNote('leave', p.me.name))
      updatePeers((map) => {
        const next = { ...map }
        stale.forEach((p) => delete next[p.me.id])
        return next
      })
    }, 1000)
    return () => clearInterval(id)
  }, [addNote, updatePeers])

  /* Ism o'zgarsa — boshqalarga darhol bildirish */
  useEffect(() => {
    post({ type: 'here', me })
  }, [me, post])

  /* Yangi xabar kelganda pastga aylantirish (foydalanuvchi yuqorini o'qimayotgan bo'lsa) */
  const timeline = useMemo(() => {
    const items: ({ kind: 'msg'; ts: number; msg: Msg } | { kind: 'note'; ts: number; note: SystemNote })[] = [
      ...messages.map((msg) => ({ kind: 'msg' as const, ts: msg.ts, msg })),
      ...notes.map((note) => ({ kind: 'note' as const, ts: note.ts, note })),
    ]
    return items.sort((a, b) => a.ts - b.ts)
  }, [messages, notes])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 160
    if (nearBottom) el.scrollTo({ top: el.scrollHeight })
  }, [timeline.length])

  const send = (e?: FormEvent) => {
    e?.preventDefault()
    const text = draft.trim()
    if (!text) return
    const msg: Msg = { id: uid(), from: me.id, name: me.name, color: me.color, text: text.slice(0, 2000), ts: Date.now() }
    setMessages((list) => {
      const next = [...list, msg].slice(-MAX_MESSAGES)
      saveMessages(next)
      return next
    })
    post({ type: 'msg', msg })
    setDraft('')
    lastTypingSent.current = 0
    requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight }))
  }

  const onDraft = (value: string) => {
    setDraft(value)
    const ts = Date.now()
    if (value.trim() && ts - lastTypingSent.current > 1200) {
      lastTypingSent.current = ts
      post({ type: 'typing', me })
    }
  }

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      send()
    }
  }

  const clearAll = () => {
    setMessages([])
    setSeenBy({})
    saveMessages([])
    post({ type: 'clear', by: me })
    addNote('clear', me.name)
  }

  const openTab = () => {
    // noopener: yangi varaq sessionStorage'dan nusxa olmaydi va o'ziga yangi ism oladi
    window.open(window.location.href, '_blank', 'noopener')
  }

  const online = Object.values(peers).sort((a, b) => a.me.name.localeCompare(b.me.name))
  const typingNow = Object.values(typing).filter((x) => now - x.at < TYPING_MS && peers[x.me.id])
  const time = useMemo(() => new Intl.DateTimeFormat(lang === 'uz' ? 'uz-Latn-UZ' : 'en-GB', { hour: '2-digit', minute: '2-digit' }), [lang])

  return (
    <div className="mx-auto grid w-full grid-cols-1 max-w-[84rem] flex-1 gap-3 px-3 py-4 sm:px-5 lg:grid-cols-[19rem_minmax(0,1fr)] lg:py-6">
      <h1 className="sr-only">{t(S.heading)}</h1>

      {/* Yon panel */}
      <aside className="flex flex-col gap-3">
        <section aria-label={t(S.you)} className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <p className="text-[0.78rem] font-semibold text-muted">{t(S.you)}</p>
          {editingName ? (
            <form
              className="mt-2 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                const value = new FormData(e.currentTarget).get('name')?.toString().trim()
                if (value) setMe((m) => ({ ...m, name: value.slice(0, 24) }))
                setEditingName(false)
              }}
            >
              <input
                name="name"
                autoFocus
                defaultValue={me.name}
                maxLength={24}
                aria-label={t(S.rename)}
                className="min-h-10 min-w-0 flex-1 rounded-lg border border-accent/30 bg-ink px-3 text-fg focus:border-accent focus:outline-none"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                {t(S.save)}
              </button>
            </form>
          ) : (
            <div className="mt-2 flex items-center gap-3">
              <Avatar me={me} />
              <span className="min-w-0 flex-1 truncate font-semibold text-fg">{me.name}</span>
              <button
                type="button"
                onClick={() => setEditingName(true)}
                aria-label={t(S.rename)}
                title={t(S.rename)}
                className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-ink-3 hover:text-fg pointer-coarse:h-10 pointer-coarse:w-10"
              >
                <Pencil size={15} aria-hidden="true" />
              </button>
            </div>
          )}
        </section>

        <section aria-labelledby="jl-online" className="rounded-2xl border border-accent/10 bg-ink-2 p-4">
          <h2 id="jl-online" className="flex items-center gap-2 text-[0.78rem] font-semibold text-muted">
            <Radio size={14} aria-hidden="true" className="text-accent" />
            {t(S.online)} · {online.length + 1}
          </h2>
          {online.length === 0 ? (
            <p className="mt-2 text-[0.85rem] text-faint">{t(S.onlyYou)}</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {online.map((p) => (
                <li key={p.me.id} className="flex items-center gap-3">
                  <Avatar me={p.me} online />
                  <span className="min-w-0 flex-1 truncate text-[0.92rem] text-fg-2">{p.me.name}</span>
                  {typingNow.some((x) => x.me.id === p.me.id) && <span className="text-[0.75rem] text-accent-2">{t(S.typingOne)}</span>}
                </li>
              ))}
            </ul>
          )}
          <button type="button" onClick={openTab} className="btn btn-primary btn-sm mt-4 w-full" disabled={!supported}>
            <ExternalLink size={15} aria-hidden="true" />
            {t(S.openTab)}
          </button>
          <p className="mt-2 text-[0.78rem] leading-snug text-faint">{t(S.openTabHint)}</p>
        </section>

        <section aria-labelledby="jl-how" className="hidden rounded-2xl border border-accent/10 p-4 text-[0.82rem] leading-relaxed lg:block">
          <h2 id="jl-how" className="font-semibold text-fg-2">
            {t(S.howTitle)}
          </h2>
          <p className="mt-1.5 text-muted">{t(S.how)}</p>
          <p className="mt-2 text-faint">{t(S.limit)}</p>
        </section>
      </aside>

      {/* Chat */}
      <section
        aria-labelledby="jl-room"
        className="flex h-[78svh] min-h-[28rem] flex-col overflow-hidden rounded-2xl border border-accent/15 bg-ink-2 lg:h-[calc(100svh-6.5rem)]"
      >
        <header className="flex items-center justify-between gap-3 border-b border-accent/10 px-4 py-3">
          <div>
            <h2 id="jl-room" className="font-semibold text-fg">
              {t(S.room)}
            </h2>
            <p className="text-[0.78rem] text-muted" aria-live="polite">
              {typingNow.length > 0
                ? `${typingNow.map((x) => x.me.name).join(', ')} ${typingNow.length > 1 ? t(S.typingMany) : t(S.typingOne)}`
                : `${online.length + 1} ${t(S.online).toLowerCase()}`}
            </p>
          </div>
          <button
            type="button"
            onClick={clearAll}
            disabled={messages.length === 0}
            aria-label={t(S.clear)}
            title={t(S.clear)}
            className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-ink-3 hover:text-fg disabled:opacity-30"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </header>

        {!supported && <p className="m-4 rounded-xl border border-accent/30 p-4 text-[0.9rem] text-fg-2">{t(S.unsupported)}</p>}

        <div ref={listRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-4 sm:px-5" role="log" aria-live="polite" aria-relevant="additions">
          {timeline.length === 0 && (
            <div className="mx-auto mt-[12%] max-w-sm text-center">
              <p className="font-serif text-[1.4rem] text-fg">{t(S.emptyTitle)}</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{t(S.emptyText)}</p>
              <button type="button" onClick={openTab} className="btn btn-ghost btn-sm mt-5" disabled={!supported}>
                <ExternalLink size={15} aria-hidden="true" />
                {t(S.openTab)}
              </button>
            </div>
          )}
          {timeline.map((item) => {
            if (item.kind === 'note') {
              const verb = item.note.kind === 'join' ? S.joined : item.note.kind === 'leave' ? S.left : S.cleared
              return (
                <p key={item.note.id} className="py-1 text-center text-[0.76rem] text-faint">
                  {item.note.name} {t(verb)} · {time.format(item.note.ts)}
                </p>
              )
            }
            const m = item.msg
            const own = m.from === me.id
            const readers = seenBy[m.id] ?? []
            return (
              <div key={m.id} className={`flex items-end gap-2 ${own ? 'justify-end' : ''}`}>
                {!own && <Avatar me={{ id: m.from, name: m.name, color: m.color }} small />}
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2 ${
                    own ? 'rounded-br-md bg-accent text-ink' : 'rounded-bl-md border border-accent/10 bg-ink-3 text-fg'
                  }`}
                >
                  {!own && (
                    <p className="text-[0.75rem] font-semibold" style={{ color: m.color }}>
                      {m.name}
                    </p>
                  )}
                  <p className="text-[0.95rem] leading-snug break-words whitespace-pre-wrap">{m.text}</p>
                  <p className={`mt-0.5 flex items-center justify-end gap-1 text-[0.68rem] ${own ? 'text-ink/65' : 'text-faint'}`}>
                    {time.format(m.ts)}
                    {own &&
                      (readers.length > 0 ? (
                        <span title={`${t(S.readBy)}: ${readers.map((r) => r.name).join(', ')}`} className="inline-flex">
                          <CheckCheck size={14} aria-label={`${t(S.readBy)}: ${readers.map((r) => r.name).join(', ')}`} />
                        </span>
                      ) : (
                        <span title={t(S.sent)} className="inline-flex">
                          <Check size={14} aria-label={t(S.sent)} />
                        </span>
                      ))}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <form onSubmit={send} className="flex items-end gap-2 border-t border-accent/10 p-3">
          <textarea
            ref={inputRef}
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            onKeyDown={onKey}
            rows={1}
            placeholder={t(S.placeholder)}
            aria-label={t(S.placeholder)}
            maxLength={2000}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-accent/15 bg-ink px-3.5 py-2.5 text-[0.95rem] text-fg [field-sizing:content] placeholder:text-faint focus:border-accent/60 focus:outline-none"
          />
          <button type="submit" disabled={!draft.trim()} className="btn btn-primary min-h-11 px-4" aria-label={t(S.send)}>
            <SendHorizontal size={18} aria-hidden="true" />
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-accent/10 p-4 text-[0.82rem] leading-relaxed lg:hidden">
        <h2 className="font-semibold text-fg-2">{t(S.howTitle)}</h2>
        <p className="mt-1.5 text-muted">{t(S.how)}</p>
        <p className="mt-2 text-faint">{t(S.limit)}</p>
      </section>
    </div>
  )
}

function Avatar({ me, online = false, small = false }: { me: Me; online?: boolean; small?: boolean }) {
  const initial = me.name.trim()[0]?.toUpperCase() ?? '?'
  return (
    <span
      aria-hidden="true"
      className={`relative grid flex-none place-items-center rounded-full font-bold text-ink ${small ? 'h-7 w-7 text-[0.75rem]' : 'h-9 w-9 text-[0.9rem]'}`}
      style={{ background: me.color }}
    >
      {initial}
      {online && <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-ink-2 bg-[#93c2ad]" />}
    </span>
  )
}
