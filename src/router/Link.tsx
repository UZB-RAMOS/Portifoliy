import type { AnchorHTMLAttributes, MouseEvent, Ref } from 'react'
import { navigate, useLocation, withBase } from './router'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  ref?: Ref<HTMLAnchorElement>
  /** Faol sahifada aria-current="page" qo'yiladi */
  activeMatch?: 'exact' | 'prefix'
}

/** Sahifani qayta yuklamasdan o'tadigan havola. Ctrl/Cmd+bosish yangi varaqda ochadi, xuddi oddiy havoladek. */
export function Link({ to, onClick, activeMatch, target, ...rest }: Props) {
  const { pathname } = useLocation()
  const path = to.split('#')[0] || '/'
  const active =
    activeMatch === 'exact' ? pathname === path : activeMatch === 'prefix' ? pathname === path || pathname.startsWith(`${path}/`) : false

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (target && target !== '_self') return
    e.preventDefault()
    navigate(to)
  }

  return <a href={withBase(to)} target={target} onClick={handleClick} aria-current={active ? 'page' : undefined} {...rest} />
}
