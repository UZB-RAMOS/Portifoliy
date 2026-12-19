import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { DemoId } from '../content/projectGroups'
import { withBase } from '../router/router'

/** Serverda saytning yangi versiyasi turibdimi: bosh sahifada hozir ishlayotgan skript nomi yo'q bo'lsa — ha. */
async function newVersionOut() {
  const script = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src.split('/').pop()
  if (!script) return false
  try {
    const response = await fetch(withBase('/'), { cache: 'no-store' })
    return response.ok && !(await response.text()).includes(script)
  } catch {
    return false
  }
}

/**
 * Sayt yangilanganda demolarning eski fayllari serverdan o'chadi. Sahifani oldinroq ochib qo'ygan odam demoni bossa,
 * xato o'rniga sahifa o'zi bir marta yangilanadi va demo ochiladi. Internet yo'q bo'lsa — odatdagi "yuklanmadi" yozuvi.
 */
async function load<T>(importing: Promise<T>): Promise<T> {
  try {
    return await importing
  } catch (error) {
    const KEY = 'reloaded-for-update'
    const last = Number(sessionStorage.getItem(KEY) ?? 0)
    if (Date.now() - last > 30_000 && (await newVersionOut())) {
      sessionStorage.setItem(KEY, String(Date.now()))
      window.location.reload()
      return new Promise<T>(() => {})
    }
    throw error
  }
}

/** Har bir demo alohida bo'lak (chunk) bo'lib yuklanadi — bosh sahifa yengil qoladi. */
export const demoComponents: Record<DemoId, LazyExoticComponent<ComponentType>> = {
  'task-manager': lazy(() => load(import('./task-manager/TaskManager'))),
  'lotin-kirill': lazy(() => load(import('./lotin-kirill/LotinKirill'))),
  'jovo-lite': lazy(() => load(import('./jovo-lite/JovoLite'))),
  tarkib: lazy(() => load(import('./tarkib/Tarkib'))),
  algoritmlar: lazy(() => load(import('./algoritmlar/Algoritmlar'))),
  'token-lab': lazy(() => load(import('./token-lab/TokenLab'))),
}

export const isDemoId = (id: string): id is DemoId => id in demoComponents
