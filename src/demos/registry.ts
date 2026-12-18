import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { DemoId } from '../content/projectGroups'

/** Har bir demo alohida bo'lak (chunk) bo'lib yuklanadi — bosh sahifa yengil qoladi. */
export const demoComponents: Record<DemoId, LazyExoticComponent<ComponentType>> = {
  'task-manager': lazy(() => import('./task-manager/TaskManager')),
  'lotin-kirill': lazy(() => import('./lotin-kirill/LotinKirill')),
  'jovo-lite': lazy(() => import('./jovo-lite/JovoLite')),
  tarkib: lazy(() => import('./tarkib/Tarkib')),
  algoritmlar: lazy(() => import('./algoritmlar/Algoritmlar')),
  'token-lab': lazy(() => import('./token-lab/TokenLab')),
}

export const isDemoId = (id: string): id is DemoId => id in demoComponents
