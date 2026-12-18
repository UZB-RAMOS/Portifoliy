import { About } from '../components/sections/About'
import { Journey } from '../components/sections/Journey'
import { Skills } from '../components/sections/Skills'
import { PageHeader } from '../components/ui/PageHeader'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'

export function AboutPage() {
  const { t } = useLang()
  usePageTitle(ui.about.title)
  return (
    <>
      <PageHeader title={t(ui.about.title)} lede={t(ui.about.lede)} />
      <About />
      <Skills />
      <Journey />
    </>
  )
}
