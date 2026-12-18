import { Check, Copy, Mail, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../content/profile'
import { ui } from '../../content/ui'
import { useLang } from '../../i18n/useLang'
import { Enter, Stage, Words } from '../../motion/Stage'
import { GithubIcon, LinkedinIcon } from '../ui/icons'

type CopyState = 'idle' | 'copied' | 'failed'

interface Props {
  /** Aloqa sahifasida — h1, bosh sahifada — h2 */
  as?: 'h1' | 'h2'
  title?: string
}

export function Contact({ as: Heading = 'h2', title }: Props) {
  const { t } = useLang()
  const { email, telegram, github, linkedin, other } = profile.contact
  const [copy, setCopy] = useState<CopyState>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const id = setTimeout(() => setCopy('idle'), 2400)
    return () => clearTimeout(id)
  }, [copy])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  const telegramUrl = telegram ? `https://t.me/${telegram.replace(/^@/, '')}` : ''
  const hasAny = !!(email || telegram || github || linkedin || other.length)

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`relative overflow-hidden ${Heading === 'h1' ? 'pt-16 md:pt-20' : 'border-t border-accent/10'}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgb(143 161 179 / 0.12), transparent 65%)' }}
      />
      <Stage className="container-site section-pad relative text-center">
        <Heading
          id="contact-title"
          className="mx-auto max-w-[18ch] font-serif text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.04] font-normal tracking-[-0.02em] text-fg"
        >
          <Words text={title ?? t(ui.contact.title)} />
        </Heading>
        <p className="lede mx-auto mt-6">
          <Enter as="span" from="left" beat={3}>
            {t(ui.contact.text)}
          </Enter>
        </p>
        {profile.availability && <p className="mt-4 text-sm font-semibold text-accent">{t(profile.availability)}</p>}

        {hasAny ? (
          <Enter from="bottom" beat={5} className="mt-10 !flex flex-col items-center gap-6">
            {email && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${email}`} className="btn btn-primary">
                  <Mail size={17} aria-hidden="true" />
                  {t(ui.contact.email)}
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-ghost">
                  {copy === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                  {t(ui.contact.copyEmail)}
                </button>
                <p className="w-full text-sm text-muted select-all">{email}</p>
                <p role="status" aria-live="polite" className="h-5 w-full text-sm text-accent">
                  {copy === 'copied' && t(ui.contact.copied)}
                  {copy === 'failed' && t(ui.contact.copyFailed)}
                </p>
              </div>
            )}
            {/* Email bo'lmasa, Telegram asosiy aloqa yo'li: katta tugma va ostida username */}
            {telegramUrl && !email && (
              <div className="flex flex-col items-center gap-3">
                <a href={telegramUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <Send size={17} aria-hidden="true" />
                  {t(ui.contact.telegramCta)}
                </a>
                <p className="text-sm text-muted select-all">{telegram}</p>
              </div>
            )}
            <ul className="flex flex-wrap justify-center gap-2 empty:hidden">
              {telegramUrl && email && (
                <SocialLink
                  href={telegramUrl}
                  label={`${t(ui.contact.telegram)} ${telegram}`}
                  icon={<Send size={16} aria-hidden="true" />}
                />
              )}
              {github && <SocialLink href={github} label={t(ui.contact.github)} icon={<GithubIcon size={16} />} />}
              {linkedin && <SocialLink href={linkedin} label={t(ui.contact.linkedin)} icon={<LinkedinIcon size={16} />} />}
              {other.map((o) => (
                <SocialLink key={o.url} href={o.url} label={o.label} />
              ))}
            </ul>
          </Enter>
        ) : (
          <p className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-accent/25 px-6 py-4 text-sm text-muted">
            {t(ui.contact.pending)}
          </p>
        )}
      </Stage>
    </section>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon?: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/20 px-4 text-sm font-semibold text-fg-2 transition-colors hover:border-accent hover:text-accent"
      >
        {icon}
        {label}
      </a>
    </li>
  )
}
