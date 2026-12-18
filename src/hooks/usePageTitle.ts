import { useEffect } from 'react'
import type { L } from '../content/types'
import { ui } from '../content/ui'
import { useLang } from '../i18n/useLang'

/** Brauzer varag'idagi sarlavha: "Sahifa — Javohirbek G‘iyosov". null — bosh sahifa sarlavhasi. */
export function usePageTitle(title: L | string | null) {
  const { lang } = useLang()
  const text = title === null ? null : typeof title === 'string' ? title : title[lang]
  useEffect(() => {
    document.title = text ? `${text} — Javohirbek G‘iyosov` : ui.meta.title[lang]
  }, [text, lang])
}
