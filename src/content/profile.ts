import type { Profile } from './types'

/**
 * ============================================================
 *  ASOSIY SOZLAMA FAYLI — shaxsiy ma'lumotlaringiz shu yerda.
 * ============================================================
 *
 * Har bir matn ikki tilda: { uz: '...', en: '...' }.
 * Aloqa maydonlari (contact) bo'sh bo'lsa, saytda o'sha tugma umuman chiqmaydi —
 * soxta yoki bo'sh havola ko'rsatilmaydi. To'ldirish uchun README.md ga qarang.
 */
export const profile: Profile = {
  name: 'Javohirbek G‘iyosov',
  shortName: 'Javohirbek',

  roles: [
    { uz: 'Frontend dasturchi', en: 'Frontend Developer' },
    { uz: 'React dasturchi', en: 'React Developer' },
    { uz: 'AI muhandisligini o‘rganuvchi', en: 'AI Engineering Learner' },
  ],

  headline: {
    uz: 'Kodni ko‘chirmayman. Avval uning ichini tushunaman, keyin quraman.',
    en: 'I don’t copy code. I take it apart, understand it, then build.',
  },

  intro: {
    uz: 'React va JavaScript bilan zamonaviy interfeyslar yarataman, hozir esa AI agentlar va LLM tizimlari ichidan qanday ishlashini o‘rganyapman. Telegram yordamchi, real-time messenjer va 3D o‘yin — shu qiziqishdan o‘sib chiqqan loyihalarim.',
    en: 'I build modern interfaces with React and JavaScript, and I’m now learning how AI agents and LLM systems work from the inside. A Telegram assistant, a real-time messenger and a 3D game grew out of that curiosity.',
  },

  location: { uz: 'O‘zbekiston', en: 'Uzbekistan' },

  // Masalan: { uz: 'Amaliyot va hamkorlik takliflariga ochiqman', en: 'Open to internships and collaboration' }
  availability: null,

  about: {
    heading: {
      uz: 'Tizim qanday ishlashini bilmagunimcha tinchimayman.',
      en: 'I don’t settle until I know how a system works.',
    },
    paragraphs: [
      {
        uz: 'Dasturlashni IT clubdagi frontend kursidan boshladim: HTML, CSS, JavaScript, keyin React. Komponentlar, hooklar, routing va API bilan ishlash bugun har bir interfeysimning asosi.',
        en: 'I started with the frontend course at an IT club: HTML, CSS, JavaScript, then React. Components, hooks, routing and working with APIs are now the foundation of every interface I build.',
      },
      {
        uz: 'Keyin savolim o‘zgardi: bu aslida qanday ishlaydi? React.memo nega qayta renderni to‘xtatadi, useCallback qachon kerak, server xabarni qanday yetkazadi. Hozir AI clubda xuddi shu savolni sun’iy intellektga beryapman: LLM API, tool calling, agent sikli, xotira va MCP.',
        en: 'Then my question changed: how does this actually work? Why React.memo skips a re-render, when useCallback matters, how a server delivers a message. Now, at an AI club, I’m asking the same question of AI: LLM APIs, tool calling, agent loops, memory and MCP.',
      },
      {
        uz: 'Maqsadim — foydali mahsulotlar: odamning vaqtini tejaydigan AI yordamchilar va tez, tushunarli web ilovalar. AI dasturlash agentlari bilan ham ishlayman, lekin har bir qarorni o‘qib, sinab va tushunib qabul qilaman.',
        en: 'My goal is useful products: AI assistants that save people time, and fast, clear web apps. I work with AI coding agents too, but I read, test and understand every decision before I keep it.',
      },
    ],
    process: [
      {
        title: { uz: 'Kuzataman', en: 'Observe' },
        text: {
          uz: 'Tayyor yechimni olishdan oldin u qaysi muammoni hal qilishini aniqlayman.',
          en: 'Before reaching for a ready-made solution, I pin down which problem it solves.',
        },
      },
      {
        title: { uz: 'Qismlarga ajrataman', en: 'Take apart' },
        text: {
          uz: 'Ma’lumot qayerdan keladi, qayerga ketadi, qaysi qism nimaga javob beradi.',
          en: 'Where data comes from, where it goes, and which part is responsible for what.',
        },
      },
      {
        title: { uz: 'Sinab ko‘raman', en: 'Test' },
        text: {
          uz: 'Har bir qismni kichik tajriba bilan tekshiraman, taxminga tayanmayman.',
          en: 'I check each piece with a small experiment instead of relying on guesses.',
        },
      },
      {
        title: { uz: 'Quraman', en: 'Build' },
        text: {
          uz: 'Shundan keyingina mahsulotga aylantiraman va natijani o‘lchayman.',
          en: 'Only then do I turn it into a product and measure the result.',
        },
      },
    ],
    facts: [
      {
        label: { uz: 'Ta’lim', en: 'Education' },
        value: {
          uz: 'IT club — frontend kursi (tugatganman), AI club — davom etmoqda',
          en: 'IT club — frontend course (completed), AI club — ongoing',
        },
      },
      {
        label: { uz: 'Hozirgi fokus', en: 'Current focus' },
        value: {
          uz: 'TypeScript, Node.js, LLM API va AI agentlar',
          en: 'TypeScript, Node.js, LLM APIs and AI agents',
        },
      },
      {
        label: { uz: 'Joylashuv', en: 'Location' },
        value: { uz: 'O‘zbekiston', en: 'Uzbekistan' },
      },
    ],
  },

  // ⚠️ Haqiqiy ma'lumot bilan to'ldiring. Bo'sh maydon saytda ko'rinmaydi.
  contact: {
    email: '',
    telegram: '@Javohirbek_10_03',
    github: '',
    linkedin: '',
    other: [],
  },

  siteUrl: '',
}
