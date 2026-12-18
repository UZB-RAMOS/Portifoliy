import { Contact } from '../components/sections/Contact'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'

export function ContactPage() {
  usePageTitle(ui.nav.contact)
  return (
    <div className="flex min-h-[78svh] items-center pt-16">
      <div className="w-full">
        <Contact as="h1" />
      </div>
    </div>
  )
}
