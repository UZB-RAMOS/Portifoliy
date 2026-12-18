import { MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ui } from './content/ui'
import { useLang } from './i18n/useLang'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { DemoPage } from './pages/DemoPage'
import { HomePage } from './pages/HomePage'
import { LabPage } from './pages/LabPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectPage } from './pages/ProjectPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { useRoute, type Route } from './router/router'
import { ScrollManager } from './router/ScrollManager'

function Page({ route }: { route: Route }) {
  switch (route.name) {
    case 'home':
      return <HomePage />
    case 'projects':
      return <ProjectsPage />
    case 'project':
      return <ProjectPage id={route.id} />
    case 'about':
      return <AboutPage />
    case 'lab':
      return <LabPage />
    case 'contact':
      return <ContactPage />
    default:
      return <NotFoundPage />
  }
}

export default function App() {
  const { t } = useLang()
  const route = useRoute()

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        {t(ui.skipLink)}
      </a>
      {route.name === 'demo' ? (
        <DemoPage key={route.id} id={route.id} />
      ) : (
        <>
          <Header />
          {/* clip-x: ekran chetidan kelayotgan narsalar telefonda sahifani kengaytirib yubormasin */}
          <main id="main" tabIndex={-1} className="clip-x outline-none">
            <Page route={route} />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}
