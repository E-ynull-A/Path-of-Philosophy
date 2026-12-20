import { challenges } from './challenges'
import { glossary, isConcept } from './glossary'
import { args as godArgs, views as godViews } from './godData'
import { fold } from './fold'
import { libSchools, philosophers } from './libraryData'
import { problemMetas } from './problems'
import { questions } from './questionData'
import { lessons } from './reasoningData'
import { href } from './router'
import type { Lang, Text } from './types'

/*
 * Everything a learner can open, as one flat list of records:
 * the universal search, "recently opened" and "saved" all read from here,
 * so a key always resolves to a real title and a working link.
 *
 * Keys look like "person:avicenna". Loaded lazily (it pulls in most content).
 */

export type ItemType =
  | 'person'
  | 'school'
  | 'question'
  | 'lesson'
  | 'god-view'
  | 'god-arg'
  | 'experiment'
  | 'challenge'
  | 'concept'

export type Item = {
  key: string
  type: ItemType
  title: Text
  /** A short second line (dates, the question, a one-line summary). */
  sub?: Text
  href: string
}

const people = new Set(philosophers.map((person) => person.id))

export const items: Item[] = [
  ...questions.map((q): Item => ({ key: `question:${q.id}`, type: 'question', title: q.title, sub: q.short, href: href.question(q.id) })),
  ...philosophers.map((p): Item => ({ key: `person:${p.id}`, type: 'person', title: p.name, sub: p.years, href: href.person(p.id) })),
  ...libSchools.map((s): Item => ({ key: `school:${s.id}`, type: 'school', title: s.name, sub: s.tagline, href: href.school(s.id) })),
  ...lessons.map((l): Item => ({ key: `lesson:${l.id}`, type: 'lesson', title: l.title, sub: l.short, href: href.lesson(l.id) })),
  ...godViews.map((v): Item => ({ key: `god-view:${v.id}`, type: 'god-view', title: v.name, sub: v.short, href: href.godView(v.id) })),
  ...godArgs.map((a): Item => ({ key: `god-arg:${a.id}`, type: 'god-arg', title: a.name, sub: a.short, href: href.godArg(a.id) })),
  ...problemMetas.map((m): Item => ({ key: `experiment:${m.id}`, type: 'experiment', title: m.title, sub: m.teaser, href: href.experiment(m.id) })),
  ...challenges.map((c): Item => ({ key: `challenge:${c.id}`, type: 'challenge', title: c.title, sub: c.short, href: href.challenge(c.id) })),
  // the glossary as its tab shows it: concepts, not people
  ...glossary
    .filter((entry) => isConcept(entry, people))
    .map((g): Item => ({ key: `concept:${g.id}`, type: 'concept', title: g.term, sub: g.def, href: href.concept(g.id) })),
]

export { fold }

const byKey = new Map(items.map((item) => [item.key, item]))

/** The record for a stored key, or undefined if that content no longer exists. */
export function resolve(key: string): Item | undefined {
  return byKey.get(key)
}

const order: ItemType[] = ['question', 'person', 'school', 'concept', 'lesson', 'god-view', 'god-arg', 'experiment', 'challenge']

/**
 * Local search over titles (both languages) and, more weakly, the second line.
 * Title prefix > title word > title anywhere > second line.
 */
export function search(query: string, lang: Lang, limit = 24): Item[] {
  const q = fold(query.trim())
  if (q.length < 2) return []
  const scored: { item: Item; score: number }[] = []
  for (const item of items) {
    const title = fold(item.title[lang])
    const other = fold(item.title[lang === 'az' ? 'en' : 'az'])
    let score = 0
    if (title.startsWith(q)) score = 100
    else if (title.split(/[\s—–\-(),.:]+/).some((word) => word.startsWith(q))) score = 80
    else if (title.includes(q)) score = 60
    else if (other.includes(q)) score = 40
    else if (item.sub && fold(item.sub[lang]).includes(q)) score = 20
    if (score) scored.push({ item, score: score - order.indexOf(item.type) * 0.1 })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((entry) => entry.item)
}
