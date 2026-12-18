import { AiLab } from '../components/sections/AiLab'
import { markFor } from '../components/ui/marks'
import { PageHeader } from '../components/ui/PageHeader'
import { StatusMark } from '../components/ui/StatusMark'
import { ui } from '../content/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLang } from '../i18n/useLang'

export function LabPage() {
  const { t } = useLang()
  usePageTitle(ui.lab.title)
  return (
    <>
      <PageHeader title={t(ui.lab.title)} lede={t(ui.lab.lede)}>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-2">
          {(['built', 'experiment', 'learning', 'planned'] as const).map((s) => (
            <li key={s} className="inline-flex items-center gap-2">
              <StatusMark kind={markFor.lab(s)} />
              {t(ui.status.lab[s])}
            </li>
          ))}
        </ul>
      </PageHeader>
      <AiLab withHeader={false} />
    </>
  )
}
