import type { JourneyStep } from './types'

/**
 * O'rganish yo'li. Holatlar:
 *   done — o'rganilgan
 *   now  — hozir o'rganilmoqda
 *   next — rejada
 * Biror bosqichni tugatsangiz, state ni 'done' ga o'zgartiring.
 */
export const journey: JourneyStep[] = [
  {
    id: 'frontend-foundations',
    state: 'done',
    title: { uz: 'Frontend asoslari', en: 'Frontend foundations' },
    detail: {
      uz: 'IT clubdagi frontend kursi: sahifa tuzilmasi, uslublar va JavaScript mantiqi.',
      en: 'The frontend course at an IT club: page structure, styling and JavaScript logic.',
    },
    topics: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'react',
    state: 'done',
    title: { uz: 'React bilan ishlash', en: 'React development' },
    detail: {
      uz: 'Komponentlar, props va state, routing, API bilan ishlash.',
      en: 'Components, props and state, routing, working with APIs.',
    },
    topics: ['React', 'React Router', 'Axios', 'Tailwind CSS'],
  },
  {
    id: 'advanced-react',
    state: 'done',
    title: { uz: 'Ilg‘or React', en: 'Advanced React' },
    detail: {
      uz: 'Qayta renderlar qachon va nega bo‘ladi; ularni qanday kamaytirish mumkin.',
      en: 'When and why re-renders happen, and how to reduce them.',
    },
    topics: ['useEffect', 'useCallback', 'React.memo', 'Profiler'],
  },
  {
    id: 'typescript',
    state: 'now',
    title: { uz: 'TypeScript', en: 'TypeScript' },
    detail: {
      uz: 'Turlar bilan xatolarni oldindan ushlash.',
      en: 'Catching mistakes early with types.',
    },
  },
  {
    id: 'backend',
    state: 'now',
    title: { uz: 'Backend tizimlar', en: 'Backend systems' },
    detail: {
      uz: 'Node.js, REST API va ma’lumotlar bazasi.',
      en: 'Node.js, REST APIs and databases.',
    },
    topics: ['Node.js', 'REST', 'PostgreSQL'],
  },
  {
    id: 'llm-apis',
    state: 'now',
    title: { uz: 'LLM API', en: 'LLM APIs' },
    detail: {
      uz: 'Modelga so‘rov, javob va xatolarni boshqarish.',
      en: 'Requests, responses and error handling with models.',
    },
  },
  {
    id: 'structured-outputs',
    state: 'now',
    title: { uz: 'Structured outputs', en: 'Structured outputs' },
    detail: {
      uz: 'Model javobini kod o‘qiy oladigan sxemaga solish.',
      en: 'Shaping model output into a schema code can read.',
    },
  },
  {
    id: 'tool-calling',
    state: 'now',
    title: { uz: 'Function va tool calling', en: 'Function and tool calling' },
    detail: {
      uz: 'Model tashqi vositalarni chaqiradi, kod esa natijani tekshiradi.',
      en: 'The model calls external tools and the code checks the result.',
    },
  },
  {
    id: 'agents',
    state: 'now',
    title: { uz: 'Agent arxitekturasi', en: 'Agent architecture' },
    detail: {
      uz: 'Agent loop, tool engineering, holat va xavfsizlik chegaralari.',
      en: 'Agent loops, tool engineering, state and safety boundaries.',
    },
  },
  {
    id: 'context',
    state: 'now',
    title: { uz: 'Context engineering', en: 'Context engineering' },
    detail: {
      uz: 'Modelga to‘g‘ri ma’lumotni to‘g‘ri hajmda berish.',
      en: 'Giving a model the right information in the right amount.',
    },
  },
  {
    id: 'rag-memory',
    state: 'now',
    title: { uz: 'RAG va xotira', en: 'RAG and memory' },
    detail: {
      uz: 'Qidiruv orqali javob va suhbatlar orasidagi xotira.',
      en: 'Retrieval-backed answers and memory across conversations.',
    },
  },
  {
    id: 'mcp',
    state: 'now',
    title: { uz: 'MCP', en: 'MCP' },
    detail: {
      uz: 'AI ilovalarni vositalar va ma’lumotlarga standart ulash.',
      en: 'Connecting AI apps to tools and data in a standard way.',
    },
  },
  {
    id: 'ai-engineering',
    state: 'next',
    title: { uz: 'AI muhandisligi', en: 'AI engineering' },
    detail: {
      uz: 'Baholash (evaluation), guardrails va kuzatuv (observability).',
      en: 'Evaluation, guardrails and observability.',
    },
  },
  {
    id: 'production-ai',
    state: 'next',
    title: { uz: 'Production AI tizimlar', en: 'Production AI systems' },
    detail: {
      uz: 'Haqiqiy foydalanuvchilar uchun barqaror, o‘lchanadigan AI mahsulotlar.',
      en: 'Reliable, measurable AI products for real users.',
    },
  },
]
