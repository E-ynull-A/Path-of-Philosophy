import type { LibSchoolId } from '../libraryData'
import type { SchoolArticle } from './types'

/*
 * One file per school, loaded only when that school's page is opened.
 */
const loaders: Record<LibSchoolId, () => Promise<{ article: SchoolArticle }>> = {
  stoic: () => import('./stoic'),
  utilitarian: () => import('./utilitarian'),
  kantian: () => import('./kantian'),
  existential: () => import('./existential'),
  virtue: () => import('./virtue'),
  buddhist: () => import('./buddhist'),
  knowledge: () => import('./knowledge'),
  justice: () => import('./justice'),
  eastern: () => import('./eastern'),
  religion: () => import('./religion'),
}

const cache = new Map<string, Promise<SchoolArticle>>()

/** The same promise every time for one school (for React's use()). */
export function articleFor(id: LibSchoolId): Promise<SchoolArticle> {
  let p = cache.get(id)
  if (!p) {
    p = loaders[id]().then((m) => m.article)
    cache.set(id, p)
  }
  return p
}
