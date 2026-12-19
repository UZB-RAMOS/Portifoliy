import { useEffect, useState, type ImgHTMLAttributes, type Ref } from 'react'

/** Ko'rinmas 1×1 rasm: yuklanmagan paytda brauzerning "singan rasm" belgisi chiqmasligi uchun. */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
/** Qayta urinishlar orasidagi kutish, soniya */
const WAITS = [1, 2, 4, 8, 15, 30]

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  ref?: Ref<HTMLImageElement>
  /** Yuklanguncha o'rnida kulrang fon turmasin (fonsiz portret uchun) */
  plain?: boolean
}

/**
 * Oddiy <img>, lekin internet uzilib yuklanmay qolsa, o'zi qayta so'raydi: bir necha soniyadan keyin,
 * internet qaytganda va foydalanuvchi varaqqa qaytganda. Brauzer buni o'zi qilmaydi — rasm o'rni bo'sh qolardi.
 */
export function Img({ src, plain = false, className = '', ...rest }: Props) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    if (state !== 'failed') return
    const retry = () => {
      setAttempt((n) => n + 1)
      setState('loading')
    }
    const onVisible = () => {
      if (document.visibilityState === 'visible') retry()
    }
    const timer = attempt < WAITS.length ? setTimeout(retry, WAITS[attempt] * 1000) : undefined
    window.addEventListener('online', retry)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('online', retry)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [state, attempt])

  return (
    <img
      {...rest}
      src={state === 'failed' ? BLANK : attempt ? `${src}?r=${attempt}` : src}
      onLoad={() => setState((s) => (s === 'failed' ? s : 'ready'))}
      onError={() => setState('failed')}
      className={`${className} ${state === 'ready' ? '' : `text-transparent ${plain ? '' : 'bg-ink-3'}`}`}
    />
  )
}
