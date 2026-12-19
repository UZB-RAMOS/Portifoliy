import type { JourneyState, L, LabStatus, ProjectCategory, ProjectStatus, SkillState } from './types'

/** Interfeys matnlari (tugmalar, sarlavhalar, yorliqlar). */
export const ui = {
  meta: {
    title: {
      uz: 'Javohirbek G‘iyosov — Frontend dasturchi va AI muhandisligi o‘rganuvchisi',
      en: 'Javohirbek G‘iyosov — Frontend Developer and AI Engineering Learner',
    },
    description: {
      uz: 'Javohirbek G‘iyosov — React va JavaScript bilan interfeyslar yaratadigan, AI agentlar va LLM tizimlarini o‘rganayotgan frontend dasturchi. Loyihalar, ko‘nikmalar va o‘rganish yo‘li.',
      en: 'Javohirbek G‘iyosov — a frontend developer who builds interfaces with React and JavaScript and is learning how AI agents and LLM systems work. Projects, skills and learning path.',
    },
  },

  skipLink: { uz: 'Asosiy kontentga o‘tish', en: 'Skip to main content' },

  nav: {
    home: { uz: 'Bosh sahifa', en: 'Home' },
    about: { uz: 'Men haqimda', en: 'About' },
    skills: { uz: 'Ko‘nikmalar', en: 'Skills' },
    projects: { uz: 'Loyihalar', en: 'Projects' },
    lab: { uz: 'AI Lab', en: 'AI Lab' },
    journey: { uz: 'Yo‘l', en: 'Journey' },
    contact: { uz: 'Aloqa', en: 'Contact' },
    cta: { uz: 'Bog‘lanish', en: 'Get in touch' },
    menuOpen: { uz: 'Menyuni ochish', en: 'Open menu' },
    menuClose: { uz: 'Menyuni yopish', en: 'Close menu' },
    primary: { uz: 'Asosiy navigatsiya', en: 'Main navigation' },
    homeLink: { uz: 'Bosh sahifaga qaytish', en: 'Back to home' },
  },

  lang: {
    label: { uz: 'Til', en: 'Language' },
    switchTo: { uz: 'Switch to English', en: 'O‘zbek tiliga o‘tish' },
  },

  hero: {
    primaryCta: { uz: 'Ishlarimni ko‘rish', en: 'Explore my work' },
    secondaryCta: { uz: 'Bog‘lanish', en: 'Contact me' },
    showcaseTitle: { uz: 'Jonli demolar', en: 'Live demos' },
    showcaseHint: {
      uz: 'Hammasi shu saytning ichida ishlaydi — tanlang va oching.',
      en: 'They all run right inside this site — pick one and open it.',
    },
    showcaseOpen: { uz: 'Demoni ochish', en: 'Open demo' },
    showcaseList: { uz: 'Demolar ro‘yxati', en: 'List of demos' },
  },

  home: {
    selectedTitle: { uz: 'Katta loyihalarim', en: 'Larger projects' },
    selectedLede: {
      uz: 'Bular sayt tashqarisida yashaydi: lokal kompyuterda ishlaydi yoki hali qurilmoqda. Holati har birida ochiq yozilgan.',
      en: 'These live outside this site: they run locally or are still being built. Each one states where it really is.',
    },
    allProjects: { uz: 'Barcha loyihalar', en: 'All projects' },
    processTitle: { uz: 'Qanday ishlayman', en: 'How I work' },
    aboutLink: { uz: 'Men haqimda batafsil', en: 'More about me' },
    contactTitle: { uz: 'G‘oyangiz bormi? Yozing.', en: 'Have an idea? Write to me.' },
  },

  about: {
    title: { uz: 'Men haqimda', en: 'About me' },
    lede: {
      uz: 'Kimman, qanday ishlayman, nimani bilaman va hozir nimani o‘rganyapman.',
      en: 'Who I am, how I work, what I know and what I’m learning right now.',
    },
    processTitle: { uz: 'Qanday ishlayman', en: 'How I work' },
    photoAlt: {
      uz: 'Javohirbek G‘iyosov: to‘q kostyum, oq ko‘ylak va to‘q qizil galstukda',
      en: 'Javohirbek G‘iyosov in a dark suit, white shirt and burgundy tie',
    },
  },

  skills: {
    title: { uz: 'Bilganlarim va o‘rganayotganlarim', en: 'What I know, and what I’m learning' },
    lede: {
      uz: 'Foizlar yo‘q. Har bir texnologiya yonida uni qanday ishlatganim yoki hozir nimani o‘rganayotganim yozilgan.',
      en: 'No percentages. Each technology says how I’ve used it or what I’m learning about it right now.',
    },
    showNotes: { uz: 'Izohlarni ko‘rsatish', en: 'Show notes' },
    hideNotes: { uz: 'Izohlarni yashirish', en: 'Hide notes' },
  },

  projects: {
    title: { uz: 'Qurganlarim va qurayotganlarim', en: 'What I’ve built, and what I’m building' },
    lede: {
      uz: 'Har bir loyihaning holati ochiq yozilgan: ishlaydigan MVP, jarayonda, o‘quv loyiha yoki hali g‘oya.',
      en: 'Every project states where it really is: a working MVP, in progress, a learning project or still an idea.',
    },
    filterLabel: { uz: 'Loyihalarni saralash', en: 'Filter projects' },
    filters: {
      all: { uz: 'Hammasi', en: 'All' },
      web: { uz: 'Web', en: 'Web' },
      ai: { uz: 'AI', en: 'AI' },
      creative: { uz: 'O‘yin va kontent', en: 'Games and content' },
    } satisfies Record<'all' | ProjectCategory, L>,
    open: { uz: 'Batafsil', en: 'Details' },
    github: { uz: 'GitHub', en: 'GitHub' },
    demo: { uz: 'Demoni ochish', en: 'Open demo' },
    sketchNote: { uz: 'Chizma, skrinshot emas', en: 'A drawing, not a screenshot' },
    count: { uz: 'ta loyiha', en: 'projects' },
    pageTitle: { uz: 'Loyihalar', en: 'Projects' },
    demosTitle: { uz: 'Brauzerda hoziroq sinab ko‘ring', en: 'Try them in your browser right now' },
    demosLede: {
      uz: 'Bu oltita loyiha shu saytning ichida ishlaydi: o‘rnatish ham, ro‘yxatdan o‘tish ham shart emas. Ma’lumotlaringiz faqat sizning brauzeringizda qoladi.',
      en: 'These six projects run inside this site: nothing to install, no sign-up. Your data stays in your own browser.',
    },
    otherTitle: { uz: 'Katta loyihalar', en: 'Larger projects' },
    otherLede: {
      uz: 'Bular sayt tashqarisida: ba’zilari lokal kompyuterda ishlaydi, ba’zilari hali reja yoki g‘oya.',
      en: 'These live outside this site: some run locally, others are still a plan or an idea.',
    },
    back: { uz: 'Barcha loyihalar', en: 'All projects' },
    next: { uz: 'Keyingi loyiha', en: 'Next project' },
    notFound: { uz: 'Bunday loyiha topilmadi.', en: 'There’s no project with that address.' },
  },

  demo: {
    back: { uz: 'Loyiha haqida', en: 'About this project' },
    home: { uz: 'Saytga qaytish', en: 'Back to the site' },
    loading: { uz: 'Demo yuklanmoqda…', en: 'Loading the demo…' },
    failed: {
      uz: 'Demo yuklanmadi. Internet aloqasini tekshirib, sahifani yangilang.',
      en: 'The demo didn’t load. Check your connection and reload the page.',
    },
    reload: { uz: 'Sahifani yangilash', en: 'Reload the page' },
  },

  notFound: {
    title: { uz: 'Bu sahifa topilmadi', en: 'This page doesn’t exist' },
    text: {
      uz: 'Manzilda xato bo‘lishi mumkin yoki sahifa ko‘chirilgan.',
      en: 'The address may be mistyped, or the page has moved.',
    },
    home: { uz: 'Bosh sahifaga', en: 'Go to the home page' },
  },

  caseStudy: {
    close: { uz: 'Yopish', en: 'Close' },
    idea: { uz: 'G‘oya', en: 'The idea' },
    goal: { uz: 'Maqsad', en: 'The goal' },
    approach: { uz: 'Yondashuv', en: 'Approach' },
    stack: { uz: 'Texnologiyalar', en: 'Technologies' },
    features: { uz: 'Asosiy imkoniyatlar', en: 'Main features' },
    decisions: { uz: 'Muhim qarorlar', en: 'Key decisions' },
    challenges: { uz: 'Qiyinchiliklar', en: 'Challenges' },
    learned: { uz: 'Nimani o‘rgandim', en: 'What I learned' },
    metrics: { uz: 'O‘lchov natijasi', en: 'Measured result' },
    before: { uz: 'Oldin', en: 'Before' },
    after: { uz: 'Keyin', en: 'After' },
    status: { uz: 'Hozirgi holati', en: 'Current status' },
    gallery: { uz: 'Skrinshotlar', en: 'Screenshots' },
    aiAssisted: {
      uz: 'AI dasturlash agentlari yordamida qurilgan',
      en: 'Built with AI coding agents',
    },
    noLinks: {
      uz: 'Ochiq kod yoki demo havolasi hali yo‘q.',
      en: 'No public code or demo link yet.',
    },
  },

  lab: {
    title: { uz: 'AI laboratoriya', en: 'AI lab' },
    lede: {
      uz: 'Bu yerda tayyor mahsulotlar emas, tajribalar turadi. Har bir yo‘nalish yonida nima qilinganini va keyingi qadamni ko‘rasiz.',
      en: 'This is where experiments live, not finished products. Each area shows what has been done and the next step.',
    },
    question: { uz: 'Savol', en: 'The question' },
    done: { uz: 'Nima qilindi', en: 'What exists' },
    next: { uz: 'Keyingi qadam', en: 'Next step' },
    related: { uz: 'Bog‘liq loyiha', en: 'Related project' },
    listLabel: { uz: 'Tajriba yo‘nalishlari', en: 'Experiment areas' },
  },

  journey: {
    title: { uz: 'O‘rganish yo‘li', en: 'Learning path' },
    lede: {
      uz: 'Qayerdan boshladim, hozir nima ustida ishlayapman va keyingi bekat qaysi.',
      en: 'Where I started, what I’m working on now, and what comes next.',
    },
  },

  contact: {
    title: { uz: 'Keling, birga foydali narsa quraylik.', en: 'Let’s build something useful together.' },
    text: {
      uz: 'Frontend loyiha, AI yordamchi g‘oyasi yoki shunchaki texnologiya haqida suhbat — yozing, javob beraman.',
      en: 'A frontend project, an AI assistant idea, or just a conversation about technology — write to me and I’ll reply.',
    },
    email: { uz: 'Email yozish', en: 'Send an email' },
    copyEmail: { uz: 'Emailni nusxalash', en: 'Copy email' },
    copied: { uz: 'Nusxalandi', en: 'Copied' },
    copyFailed: { uz: 'Nusxalab bo‘lmadi — manzilni qo‘lda belgilang', en: 'Couldn’t copy — select the address manually' },
    telegram: { uz: 'Telegram', en: 'Telegram' },
    telegramCta: { uz: 'Telegram’da yozish', en: 'Message me on Telegram' },
    github: { uz: 'GitHub', en: 'GitHub' },
    linkedin: { uz: 'LinkedIn', en: 'LinkedIn' },
    pending: {
      uz: 'Aloqa havolalari tez orada shu yerda paydo bo‘ladi.',
      en: 'Contact links will appear here soon.',
    },
  },

  footer: {
    built: { uz: 'React va TypeScript bilan qurilgan.', en: 'Built with React and TypeScript.' },
  },

  status: {
    project: {
      demo: { uz: 'Jonli demo', en: 'Live demo' },
      mvp: { uz: 'Ishlaydigan MVP', en: 'Working MVP' },
      'in-progress': { uz: 'Jarayonda', en: 'In progress' },
      learning: { uz: 'O‘quv loyiha', en: 'Learning project' },
      concept: { uz: 'Konsepsiya', en: 'Concept' },
      planned: { uz: 'Reja', en: 'Planned' },
      experiment: { uz: 'Tajriba', en: 'Experiment' },
    } satisfies Record<ProjectStatus, L>,
    skill: {
      know: { uz: 'Bilaman', en: 'I know' },
      learning: { uz: 'O‘rganyapman', en: 'Learning' },
    } satisfies Record<SkillState, L>,
    lab: {
      built: { uz: 'Kodda qurilgan', en: 'Built in code' },
      experiment: { uz: 'Tajriba', en: 'Experiment' },
      learning: { uz: 'O‘rganilmoqda', en: 'Learning' },
      planned: { uz: 'Reja', en: 'Planned' },
    } satisfies Record<LabStatus, L>,
    journey: {
      done: { uz: 'O‘rganilgan', en: 'Completed' },
      now: { uz: 'Hozir o‘rganyapman', en: 'Learning now' },
      next: { uz: 'Rejada', en: 'Planned' },
    } satisfies Record<JourneyState, L>,
  },
}
