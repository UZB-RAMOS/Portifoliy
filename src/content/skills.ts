import type { SkillGroup } from './types'

/**
 * Ko'nikmalar. Foiz yoki "daraja" yo'q — faqat ikki holat:
 *   know     — amalda ishlatganman
 *   learning — hozir o'rganyapman
 * Yangi texnologiya qo'shish uchun kerakli guruhning items ro'yxatiga bitta obyekt qo'shing.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    icon: 'code',
    title: { uz: 'Frontend asoslari', en: 'Frontend foundations' },
    summary: {
      uz: 'Har qanday interfeysning poydevori: tuzilma, ko‘rinish va xatti-harakat.',
      en: 'The groundwork of every interface: structure, styling and behaviour.',
    },
    items: [
      {
        name: 'HTML5',
        state: 'know',
        note: {
          uz: 'Semantik teglar va to‘g‘ri sarlavha ierarxiyasi bilan sahifa tuzaman.',
          en: 'I structure pages with semantic tags and a correct heading hierarchy.',
        },
      },
      {
        name: 'CSS3',
        state: 'know',
        note: {
          uz: 'Flexbox, Grid va media query bilan maket yig‘aman.',
          en: 'I build layouts with Flexbox, Grid and media queries.',
        },
      },
      {
        name: 'JavaScript',
        state: 'know',
        note: {
          uz: 'DOM, hodisalar, massivlar bilan ishlash va asinxron kod (Promise, async/await).',
          en: 'DOM, events, array methods and asynchronous code (Promise, async/await).',
        },
      },
      {
        name: 'Responsive dizayn',
        state: 'know',
        note: {
          uz: 'Avval mobil, keyin katta ekran: interfeys har qanday o‘lchamda ishlashi kerak.',
          en: 'Mobile first, then larger screens: an interface has to work at every size.',
        },
      },
      {
        name: 'Tailwind CSS',
        state: 'know',
        note: {
          uz: 'Utility klasslar bilan tez va izchil UI yasayman.',
          en: 'I build fast, consistent UI with utility classes.',
        },
      },
    ],
  },
  {
    id: 'react',
    icon: 'layers',
    title: { uz: 'React ekotizimi', en: 'React ecosystem' },
    summary: {
      uz: 'Komponentlar, holat va ma’lumot oqimi — React bilan fikrlash usuli.',
      en: 'Components, state and data flow — the React way of thinking.',
    },
    items: [
      {
        name: 'React',
        state: 'know',
        note: {
          uz: 'Komponentlarga asoslangan arxitektura, qayta ishlatiladigan UI bloklari.',
          en: 'Component-based architecture and reusable UI blocks.',
        },
      },
      {
        name: 'Props va State',
        state: 'know',
        note: {
          uz: 'Ma’lumot qaysi komponentda yashashi va qanday uzatilishini rejalashtiraman.',
          en: 'I plan which component owns the data and how it flows down.',
        },
      },
      {
        name: 'React Hooks',
        state: 'know',
        note: {
          uz: 'useState va useEffect: holat, yon ta’sirlar va tozalash funksiyalari.',
          en: 'useState and useEffect: state, side effects and cleanup functions.',
        },
      },
      {
        name: 'useCallback va React.memo',
        state: 'know',
        note: {
          uz: 'Keraksiz qayta renderlarni kamaytirish va uni React Profiler bilan tekshirish asoslari.',
          en: 'Cutting unnecessary re-renders and checking it with the React Profiler (basics).',
        },
      },
      {
        name: 'React Router',
        state: 'know',
        note: {
          uz: 'Sahifalar orasida routing va dinamik marshrutlar.',
          en: 'Routing between pages and dynamic routes.',
        },
      },
      {
        name: 'Fetch va Axios',
        state: 'know',
        note: {
          uz: 'REST API dan ma’lumot olish, yuklanish va xato holatlarini ko‘rsatish (Fake Store API bilan amaliyot).',
          en: 'Fetching from REST APIs and handling loading and error states (practised with the Fake Store API).',
        },
      },
    ],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { uz: 'Backend', en: 'Backend' },
    summary: {
      uz: 'Hozir o‘rganyapman: interfeys ortida nima bo‘layotganini tushunish uchun.',
      en: 'Learning now, to understand what happens behind the interface.',
    },
    items: [
      {
        name: 'TypeScript',
        state: 'learning',
        note: {
          uz: 'Turlar xatoni kod ishga tushmasdan oldin ushlashini o‘rganyapman.',
          en: 'Learning how types catch mistakes before the code ever runs.',
        },
      },
      {
        name: 'Node.js',
        state: 'learning',
        note: {
          uz: 'Server tomonidagi JavaScript: modullar, fayllar, HTTP.',
          en: 'Server-side JavaScript: modules, files and HTTP.',
        },
      },
      {
        name: 'REST API dizayni',
        state: 'learning',
        note: {
          uz: 'Endpointlar, so‘rov va javob tuzilmasi, xatolarni qaytarish.',
          en: 'Endpoints, request and response shapes, returning errors.',
        },
      },
      {
        name: 'Ma’lumotlar bazasi',
        state: 'learning',
        note: {
          uz: 'PostgreSQL va Prisma bilan tanishuv (JOVO Messenger loyihasi orqali).',
          en: 'Getting to know PostgreSQL and Prisma through the JOVO Messenger project.',
        },
      },
    ],
  },
  {
    id: 'ai',
    icon: 'brain',
    title: { uz: 'AI muhandisligi', en: 'AI engineering' },
    summary: {
      uz: 'LLM bilan ishlaydigan tizimlarni ichidan tushunishga yo‘naltirilgan o‘qish.',
      en: 'Study aimed at understanding LLM-powered systems from the inside.',
    },
    items: [
      {
        name: 'LLM API',
        state: 'learning',
        note: {
          uz: 'Modelga so‘rov yuborish, javobni qayta ishlash, limit va timeout holatlari.',
          en: 'Calling a model, handling the response, rate limits and timeouts.',
        },
      },
      {
        name: 'Structured outputs',
        state: 'learning',
        note: {
          uz: 'Model javobini aniq sxemaga solish, toki kod uni ishonchli o‘qisin.',
          en: 'Forcing model output into a schema so code can read it reliably.',
        },
      },
      {
        name: 'Function / tool calling',
        state: 'learning',
        note: {
          uz: 'Model tashqi vositani qachon va qanday chaqirishi.',
          en: 'When and how a model calls an external tool.',
        },
      },
      {
        name: 'Agent loop',
        state: 'learning',
        note: {
          uz: 'Fikrlash, vosita chaqirish va natijani tekshirish sikli.',
          en: 'The cycle of reasoning, calling tools and checking results.',
        },
      },
      {
        name: 'Context engineering',
        state: 'learning',
        note: {
          uz: 'Modelga qaysi ma’lumot, qay tartibda va qancha berilishi.',
          en: 'Which information a model gets, in what order and how much.',
        },
      },
      {
        name: 'RAG va AI xotira',
        state: 'learning',
        note: {
          uz: 'Hujjatlardan qidirib javob berish va suhbatlar orasida xotira saqlash.',
          en: 'Answering from retrieved documents and keeping memory across conversations.',
        },
      },
      {
        name: 'MCP',
        state: 'learning',
        note: {
          uz: 'AI ilovalarni tashqi vositalar va ma’lumotlarga standart usulda ulash.',
          en: 'Connecting AI apps to tools and data in a standard way.',
        },
      },
      {
        name: 'Multi-agent tizimlar',
        state: 'learning',
        note: {
          uz: 'Bir nechta agent vazifani qanday bo‘lishib bajarishi.',
          en: 'How several agents can split and share a task.',
        },
      },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: { uz: 'Ish vositalari', en: 'Tools' },
    summary: {
      uz: 'Har kuni ishlatadigan muhit va yordamchi vositalar.',
      en: 'The environment and helpers I use every day.',
    },
    items: [
      {
        name: 'VS Code',
        state: 'know',
        note: {
          uz: 'Asosiy kod muharriri.',
          en: 'My main code editor.',
        },
      },
      {
        name: 'Claude Code va AI agentlar',
        state: 'know',
        note: {
          uz: 'AI dasturlash agentlariga vazifa qo‘yaman, natijasini o‘qiyman va sinab ko‘raman.',
          en: 'I brief AI coding agents, then read and test what they produce.',
        },
      },
      {
        name: 'Prompt engineering',
        state: 'know',
        note: {
          uz: 'Aniq vazifa, cheklov va kutilgan natijani yozish (asoslari).',
          en: 'Writing a clear task, constraints and expected result (the basics).',
        },
      },
      {
        name: 'Telegram Bot API',
        state: 'learning',
        note: {
          uz: 'Long polling, buyruqlar va tugmalar — AI yordamchi loyihalarim orqali.',
          en: 'Long polling, commands and buttons — through my AI assistant projects.',
        },
      },
    ],
  },
  {
    id: 'creative',
    icon: 'palette',
    title: { uz: 'Kreativ texnologiyalar', en: 'Creative technology' },
    summary: {
      uz: 'Kod va vizual hikoya kesishgan joy.',
      en: 'Where code meets visual storytelling.',
    },
    items: [
      {
        name: 'UI/UX dizayn',
        state: 'learning',
        note: {
          uz: 'Ierarxiya, bo‘shliq va tipografika orqali tushunarli interfeys.',
          en: 'Clear interfaces through hierarchy, spacing and typography.',
        },
      },
      {
        name: 'Three.js / WebGL',
        state: 'learning',
        note: {
          uz: 'Interaktiv 3D sahnalar, shaderlar va brauzerdagi grafika asoslari.',
          en: 'Interactive 3D scenes, shaders and the basics of graphics in the browser.',
        },
      },
      {
        name: 'Godot',
        state: 'learning',
        note: {
          uz: '3D o‘yin prototipi orqali sahna, fizika va unumdorlikni o‘rganish.',
          en: 'Learning scenes, physics and performance through a 3D game prototype.',
        },
      },
      {
        name: 'AI bilan video',
        state: 'learning',
        note: {
          uz: 'Instagram Reels va YouTube Shorts uchun AI yordamida qisqa video.',
          en: 'Short-form video for Instagram Reels and YouTube Shorts, made with AI tools.',
        },
      },
    ],
  },
]
