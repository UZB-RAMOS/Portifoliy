import type { LabEntry } from './types'

/**
 * AI Lab — tajribalar jurnali.
 * Har bir yo'nalishning holati ochiq yozilgan:
 *   built      — kodda qurilgan (loyihada bor)
 *   experiment — tajriba
 *   learning   — o'rganilmoqda
 *   planned    — reja
 */
export const labEntries: LabEntry[] = [
  {
    id: 'telegram-assistants',
    icon: 'bot',
    status: 'built',
    title: { uz: 'Telegram AI yordamchilar', en: 'Telegram AI assistants' },
    question: {
      uz: 'AI egasining nomidan gapirganda nazoratni qanday saqlab qolish mumkin?',
      en: 'How do you keep control when an AI speaks on its owner’s behalf?',
    },
    done: {
      uz: 'Ikki bot: biri javob qoralamasini faqat men tasdiqlagandan keyin yuboradi, ikkinchisi ingliz tilini o‘zbekcha tushuntiradi.',
      en: 'Two bots: one sends reply drafts only after I approve them, the other explains English in Uzbek.',
    },
    next: {
      uz: 'Haqiqiy API kalitlari bilan sinov va serverga joylash.',
      en: 'Testing with real API keys and deploying to a server.',
    },
    projects: ['javohirbek-ai', 'professor-lingo'],
  },
  {
    id: 'llm-integration',
    icon: 'sparkles',
    status: 'built',
    title: { uz: 'LLM integratsiyasi', en: 'LLM integration' },
    question: {
      uz: 'Model javob bermasa, limitga yetsa yoki bo‘sh javob qaytarsa, ilova o‘zini qanday tutishi kerak?',
      en: 'What should an app do when the model times out, hits a limit or returns nothing?',
    },
    done: {
      uz: 'OpenAI Responses API orqali qoralama tayyorlash; limit, timeout va “[SKIP]” javoblari uchun alohida xatti-harakat.',
      en: 'Drafting through the OpenAI Responses API, with separate handling for limits, timeouts and “[SKIP]” replies.',
    },
    next: {
      uz: 'Structured outputs: javobni aniq sxemaga solish.',
      en: 'Structured outputs: forcing replies into a strict schema.',
    },
    projects: ['javohirbek-ai', 'token-lab'],
  },
  {
    id: 'tools-permissions',
    icon: 'wrench',
    status: 'built',
    title: { uz: 'Vositalar va ruxsatlar', en: 'Tools and permissions' },
    question: {
      uz: 'AI tashqi vositalardan foydalanganda kim nimaga ruxsatli ekanini qayerda tekshirish kerak?',
      en: 'When an AI uses external tools, where should permissions be checked?',
    },
    done: {
      uz: 'Futbol natijalari va veb-qidiruv adapterlari; tashqi manbalar “ishonchsiz ma’lumot” sifatida uzatiladi, ruxsatni server tomoni tekshiradi.',
      en: 'Football-fixture and web-search adapters; external sources are passed as untrusted data and the server checks permissions.',
    },
    next: {
      uz: 'Function calling sxemalari va agent loop’ni chuqurroq o‘rganish.',
      en: 'Going deeper into function-calling schemas and the agent loop.',
    },
    projects: ['javohirbek-ai'],
  },
  {
    id: 'memory',
    icon: 'database',
    status: 'built',
    title: { uz: 'AI xotira', en: 'AI memory' },
    question: {
      uz: 'Agent nimani eslab qolishi kerak, nimani — yo‘q, va kimning xotirasi kimga ko‘rinadi?',
      en: 'What should an agent remember, what not, and whose memory can whom see?',
    },
    done: {
      uz: 'Har bir foydalanuvchi uchun alohida uzoq muddatli xotira; SQLite asosidagi takrorlash (spaced repetition) xotirasi.',
      en: 'Separate long-term memory per user; SQLite-based spaced-repetition memory.',
    },
    next: {
      uz: 'RAG: hujjatlardan qidirib javob berish.',
      en: 'RAG: answering from retrieved documents.',
    },
    projects: ['javohirbek-ai', 'professor-lingo'],
  },
  {
    id: 'agent-instructions',
    icon: 'file-text',
    status: 'experiment',
    title: { uz: 'Agent ko‘rsatmalari', en: 'Agent instructions' },
    question: {
      uz: 'Agentning qoidalari, shaxsiyati va ko‘nikmalarini qanday tartibda yozish kerak?',
      en: 'How should an agent’s rules, persona and skills be written and organised?',
    },
    done: {
      uz: 'AGENTS.md (qoidalar), SOUL.md (shaxsiyat) va SKILL.md (dars berish) — Hermes Agent uchun alohida fayllar.',
      en: 'AGENTS.md (rules), SOUL.md (persona) and SKILL.md (teaching) as separate files for Hermes Agent.',
    },
    next: {
      uz: 'Context engineering: modelga beriladigan ma’lumotni o‘lchab, qisqartirish.',
      en: 'Context engineering: measuring and trimming what the model receives.',
    },
    projects: ['professor-lingo'],
  },
  {
    id: 'ai-video',
    icon: 'clapperboard',
    status: 'experiment',
    title: { uz: 'AI bilan video jarayoni', en: 'AI video workflow' },
    question: {
      uz: 'Ssenariydan tayyor qisqa videogacha bo‘lgan yo‘lni qanchalik avtomatlashtirish mumkin?',
      en: 'How much of the path from script to finished short video can be automated?',
    },
    done: {
      uz: 'Ovozli va subtitrli futbol Reels videolari; kod bilan render qilinadigan kinematik qisqa videolar.',
      en: 'Football Reels with voice-over and subtitles; cinematic shorts rendered from code.',
    },
    next: {
      uz: 'Takrorlanuvchi qadamlarni bitta skriptga yig‘ish.',
      en: 'Collecting the repeated steps into a single script.',
    },
    projects: ['football-ai'],
  },
  {
    id: 'mcp',
    icon: 'plug',
    status: 'learning',
    title: { uz: 'MCP', en: 'MCP' },
    question: {
      uz: 'AI ilovani tashqi vositalarga qachon MCP orqali, qachon oddiy REST orqali ulash kerak?',
      en: 'When should an AI app connect to tools through MCP, and when is plain REST enough?',
    },
    done: {
      uz: 'Protokol tuzilmasini o‘rganyapman; MCP serverlaridan AI agentlar orqali foydalanaman.',
      en: 'Studying how the protocol is structured; using MCP servers through AI agents.',
    },
    next: {
      uz: 'Yordamchi bot uchun REST yetmaydigan joyda birinchi MCP adapter.',
      en: 'A first MCP adapter for the assistant where REST falls short.',
    },
  },
  {
    id: 'rag',
    icon: 'search',
    status: 'planned',
    title: { uz: 'RAG', en: 'RAG' },
    question: {
      uz: 'Model o‘zi bilmagan ma’lumotga qanday qilib ishonchli tayanishi mumkin?',
      en: 'How can a model reliably lean on information it doesn’t know itself?',
    },
    done: {
      uz: 'Hali qurilmagan: yordamchi botning keyingi bosqichlari ro‘yxatida.',
      en: 'Not built yet: it’s on the assistant’s list of next phases.',
    },
    next: {
      uz: 'Hujjatlarni yuklash va vektor qidiruv.',
      en: 'Document ingestion and vector search.',
    },
  },
  {
    id: 'multi-agent',
    icon: 'network',
    status: 'planned',
    title: { uz: 'Multi-agent tizimlar', en: 'Multi-agent systems' },
    question: {
      uz: 'Bir nechta agent vazifani bo‘lishganda kim nazorat qiladi?',
      en: 'When several agents split a task, who stays in control?',
    },
    done: {
      uz: 'Hali qurilmagan: nazariy o‘rganish bosqichi.',
      en: 'Not built yet: still at the reading stage.',
    },
    next: {
      uz: 'Ikki agentli kichik tajriba: rejalashtiruvchi va bajaruvchi.',
      en: 'A small two-agent experiment: a planner and an executor.',
    },
  },
]
