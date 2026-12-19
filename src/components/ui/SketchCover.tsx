import { useId, type ReactNode } from 'react'
import type { L, SketchName } from '../../content/types'
import { useLang } from '../../i18n/useLang'

/*
 * Ekrani yo'q (Telegram bot, g'oya) yoki skrinshoti saqlanmagan loyihalar uchun chizma muqovalar.
 * Har biri loyiha aynan nima qilishini ko'rsatadi. Skrinshot deb adashilmasin: loyiha sahifasida ostiga "Chizma" deb yoziladi.
 */
const C = { deep: '#12161b', panel: '#2b343f', soft: '#3a4552', steel: '#8fa1b3', pale: '#c3ced9', white: '#f2f4f7', ink: '#0e1013' }

const words = {
  incoming: { uz: 'Loyiha qanday ketyapti?', en: 'How’s the project going?' },
  draft: { uz: 'Qoralama', en: 'Draft' },
  reply: { uz: 'Yaxshi, bugun yakunlayman', en: 'Good, I’ll finish it today' },
  send: { uz: 'Yuborish', en: 'Send' },
  edit: { uz: 'Tahrirlash', en: 'Edit' },
  cancel: { uz: 'Bekor', en: 'Cancel' },
  sea: { uz: 'Dengiz', en: 'Sea' },
  mountain: { uz: 'Tog‘', en: 'Mountains' },
  history: { uz: 'Tarix', en: 'History' },
  voice: { uz: 'Ovoz', en: 'Voice' },
  subtitles: { uz: 'Subtitr', en: 'Subtitles' },
  who: { uz: 'Kim kuchliroq?', en: 'Who’s stronger?' },
} satisfies Record<string, L>

const SHIRT = 'M-34-30-14-38Q0-26 14-38L34-30 48-6 31 3 26-5V38H-26V-5L-31 3-48-6Z'

function Approval() {
  const { t } = useLang()
  return (
    <>
      <path d="M96 118v62q0 18 18 18h42" fill="none" stroke={C.steel} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <rect x="56" y="42" width="320" height="68" rx="22" fill={C.panel} />
      <text x="82" y="84" fontSize="23" fill={C.white}>
        {t(words.incoming)}
      </text>
      <rect x="156" y="142" width="428" height="214" rx="26" fill={C.deep} stroke={C.steel} strokeWidth="2" />
      <path d="M196 170q3 14 16 17-13 3-16 17-3-14-16-17 13-3 16-17Z" fill={C.steel} />
      <text x="224" y="194" fontSize="20" fontWeight="600" fill={C.steel}>
        {t(words.draft)}
      </text>
      <text x="182" y="244" fontSize="26" fontWeight="600" fill={C.white}>
        {t(words.reply)}
      </text>
      <rect x="180" y="276" width="132" height="54" rx="27" fill={C.steel} />
      <rect x="324" y="276" width="132" height="54" rx="27" fill={C.panel} />
      <rect x="468" y="276" width="94" height="54" rx="27" fill={C.panel} />
      <g fontSize="20" fontWeight="600" textAnchor="middle">
        <text x="246" y="310" fill={C.ink}>
          {t(words.send)}
        </text>
        <text x="390" y="310" fill={C.white}>
          {t(words.edit)}
        </text>
        <text x="515" y="310" fill={C.white}>
          {t(words.cancel)}
        </text>
      </g>
    </>
  )
}

function Lesson() {
  const levels = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  return (
    <>
      {levels.map((name, i) => {
        const height = 62 + i * 37
        return (
          <g key={name}>
            <rect x={56 + i * 76} y={400 - height} width="70" height={height + 20} rx="10" fill={C.steel} fillOpacity={0.28 + i * 0.12} />
            <text x={91 + i * 76} y={400 - height + 31} textAnchor="middle" fontSize={i ? 22 : 18} fontWeight="700" fill={i > 3 ? C.ink : C.white}>
              {name}
            </text>
          </g>
        )
      })}
      <rect x="56" y="42" width="284" height="116" rx="22" fill={C.deep} stroke={C.steel} strokeWidth="2" />
      <text x="82" y="96" fontSize="34" fill={C.white} className="font-serif">
        to remember
      </text>
      <text x="82" y="131" fontSize="22" fill={C.pale}>
        eslab qolmoq
      </text>
      <rect x="56" y="176" width="126" height="46" rx="23" fill={C.panel} />
      <circle cx="82" cy="199" r="10" fill="none" stroke={C.pale} strokeWidth="3" />
      <path d="M82 193v6l5 3" fill="none" stroke={C.pale} strokeWidth="3" strokeLinecap="round" />
      <text x="104" y="207" fontSize="22" fontWeight="600" fill={C.white}>
        19:00
      </text>
    </>
  )
}

function Store() {
  const goods: ReactNode[] = [
    <path key="shirt" d={SHIRT} fill={C.pale} />,
    <g key="screen">
      <rect x="-46" y="-36" width="92" height="60" rx="7" fill={C.pale} />
      <rect x="-39" y="-29" width="78" height="46" rx="3" fill={C.soft} />
      <path d="M-8 24h16l4 13h-24Z" fill={C.pale} />
    </g>,
    <g key="ring">
      <circle cy="13" r="25" fill="none" stroke={C.pale} strokeWidth="8" />
      <path d="M-15-30H15L23-19 0 0-23-19Z" fill={C.white} />
    </g>,
  ]
  return (
    <>
      <rect x="52" y="38" width="536" height="420" rx="24" fill={C.deep} stroke={C.steel} strokeWidth="2" />
      <circle cx="90" cy="74" r="13" fill={C.steel} />
      <rect x="120" y="56" width="344" height="36" rx="18" fill={C.panel} />
      <circle cx="143" cy="73" r="7" fill="none" stroke={C.steel} strokeWidth="3" />
      <path d="m148 78 6 6M518 62h9l7 24h26l6-17h-29" fill="none" stroke={C.pale} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="537" cy="95" r="3.5" fill={C.pale} />
      <circle cx="557" cy="95" r="3.5" fill={C.pale} />
      {goods.map((item, i) => (
        <g key={i} transform={`translate(${76 + i * 168} 116)`}>
          <rect width="152" height="206" rx="16" fill={C.panel} />
          <rect width="152" height="126" rx="16" fill={C.soft} />
          <g transform="translate(76 63)">{item}</g>
          <rect x="14" y="142" width="108" height="11" rx="5.5" fill={C.pale} />
          <rect x="14" y="162" width="70" height="9" rx="4.5" fill={C.steel} fillOpacity="0.6" />
          <rect x="14" y="182" width="50" height="12" rx="6" fill={C.white} />
          <rect y="222" width="152" height="120" rx="16" fill={C.soft} fillOpacity="0.75" />
        </g>
      ))}
    </>
  )
}

function Travel({ id }: { id: string }) {
  const { t } = useLang()
  const scenes: [L, ReactNode][] = [
    [
      words.sea,
      <>
        <rect width="164" height="300" fill="#9fb2c5" />
        <circle cx="112" cy="70" r="25" fill={C.white} />
        <path d="M0 138q21-15 41 0t41 0 41 0 41 0v170H0Z" fill="#5f7890" />
        <path d="M0 176q21-15 41 0t41 0 41 0 41 0v130H0Z" fill="#455b70" />
        <path d="M34 128h56l-12 21H46Zm27-58v51H36Zm6 14 22 37H67Z" fill={C.white} />
      </>,
    ],
    [
      words.mountain,
      <>
        <rect width="164" height="300" fill="#7f93a8" />
        <path d="m-20 220 78-142 78 142Z" fill="#43566a" />
        <path d="m58 78-23 42 13-6 10 10 11-11 12 6Z" fill={C.white} />
        <path d="m50 230 70-104 70 104Z" fill="#2f3f50" />
        <path d="m120 126-19 28 11-4 9 8 9-9 10 5Z" fill={C.white} />
      </>,
    ],
    [
      words.history,
      <>
        <rect width="164" height="300" fill="#b0becc" />
        <path d="M22 72h16l3 160H19Zm-3-12h22v10H19Zm11-20 9 18H21Z" fill="#5a6e83" />
        <path d="M60 124q-4-36 37-60 41 24 37 60Z" fill="#4c6178" />
        <path d="M97 48v18" stroke="#4c6178" strokeWidth="4" strokeLinecap="round" />
        <rect x="66" y="122" width="62" height="20" fill="#6b8098" />
        <path d="M50 140h94v100H50Z" fill="#3c4f63" />
        <path d="M76 240v-52q0-18 21-32 21 14 21 32v52Z" fill="#1d2833" />
      </>,
    ],
  ]
  return (
    <>
      <defs>
        <clipPath id={id}>
          <rect width="164" height="288" rx="22" />
        </clipPath>
      </defs>
      {scenes.map(([name, art], i) => (
        <g key={name.en} transform={`translate(${52 + i * 186} ${i === 1 ? 40 : 66})`} clipPath={`url(#${id})`}>
          {art}
          <rect y="218" width="164" height="80" fill={C.deep} />
          <text x="18" y="251" fontSize="23" fontWeight="600" fill={C.white}>
            {t(name)}
          </text>
          <rect x="18" y="264" width="66" height="8" rx="4" fill={C.steel} />
        </g>
      ))}
    </>
  )
}

function Video() {
  const { t } = useLang()
  const wave = [22, 46, 78, 54, 96, 66, 110, 48, 72, 30]
  return (
    <>
      {wave.map((h, i) => (
        <rect key={i} x={58 + i * 14} y={190 - h / 2} width="8" height={h} rx="4" fill={C.steel} />
      ))}
      <rect x="456" y="150" width="128" height="14" rx="7" fill={C.pale} />
      <rect x="456" y="178" width="96" height="14" rx="7" fill={C.steel} />
      <rect x="456" y="206" width="112" height="14" rx="7" fill={C.soft} />
      <g fontSize="22" fontWeight="600" fill={C.white} textAnchor="middle">
        <text x="124" y="286">
          {t(words.voice)}
        </text>
        <text x="520" y="286">
          {t(words.subtitles)}
        </text>
      </g>
      <rect x="218" y="20" width="204" height="360" rx="28" fill={C.deep} stroke={C.steel} strokeWidth="3" />
      <path d={SHIRT} transform="translate(272 92) scale(.82)" fill={C.white} />
      <path d={SHIRT} transform="translate(368 92) scale(.82)" fill="#5f7890" />
      <text x="320" y="152" textAnchor="middle" fontSize="26" fill={C.pale} className="font-serif">
        VS
      </text>
      <g fill="none" stroke={C.steel} strokeWidth="2.5">
        <rect x="240" y="168" width="160" height="134" rx="8" fill={C.panel} />
        <path d="M320 168v134M240 212h24v46h-24M400 212h-24v46h24" />
        <circle cx="320" cy="235" r="20" />
      </g>
      {[
        [256, 235],
        [282, 192],
        [282, 278],
        [302, 235],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6.5" fill={C.white} />
          <circle cx={640 - x} cy={y} r="6.5" fill="#7d97b1" />
        </g>
      ))}
      <rect x="236" y="318" width="168" height="38" rx="10" fill={C.white} />
      <text x="320" y="344" textAnchor="middle" fontSize="19" fontWeight="700" fill={C.ink}>
        {t(words.who)}
      </text>
    </>
  )
}

export function SketchCover({ name, label }: { name: SketchName; label: string }) {
  const id = useId()
  return (
    <div className="sketch h-full w-full">
      <svg viewBox="0 0 640 400" role="img" aria-label={label} className="block h-full w-full">
        {name === 'approval' && <Approval />}
        {name === 'lesson' && <Lesson />}
        {name === 'store' && <Store />}
        {name === 'travel' && <Travel id={id} />}
        {name === 'video' && <Video />}
      </svg>
    </div>
  )
}
