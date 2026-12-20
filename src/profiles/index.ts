import { conceptsNaming, sameSchool, stancesOf, worksOf } from '../atlasData'
import { pf } from '../copy'
import { eras, findSchool, type Philosopher } from '../libraryData'
import { T } from './text'
import type { Block, Idea, Profile, Relation, Work } from './types'

/*
 * Researched profiles, one file each, loaded only when opened. Every other
 * philosopher gets a profile built from what the app already knows — in the
 * same shape, so the page is the same for everyone — and says plainly that it
 * has not been researched yet.
 */
const loaders: Record<string, () => Promise<{ profile: Profile }>> = {
  confucius: () => import('./confucius'),
  socrates: () => import('./socrates'),
  plato: () => import('./plato'),
  aristotle: () => import('./aristotle'),
  seneca: () => import('./seneca'),
  avicenna: () => import('./avicenna'),
  nietzsche: () => import('./nietzsche'),
  buddha: () => import('./buddha'),
  epictetus: () => import('./epictetus'),
  marcus: () => import('./marcus'),
  farabi: () => import('./farabi'),
  bahmanyar: () => import('./bahmanyar'),
  anselm: () => import('./anselm'),
  ghazali: () => import('./ghazali'),
  nizami: () => import('./nizami'),
  tusi: () => import('./tusi'),
  aquinas: () => import('./aquinas'),
  hobbes: () => import('./hobbes'),
  descartes: () => import('./descartes'),
  pascal: () => import('./pascal'),
  spinoza: () => import('./spinoza'),
  hume: () => import('./hume'),
  kant: () => import('./kant'),
  bentham: () => import('./bentham'),
  mill: () => import('./mill'),
  kierkegaard: () => import('./kierkegaard'),
  sartre: () => import('./sartre'),
  arendt: () => import('./arendt'),
  beauvoir: () => import('./beauvoir'),
  camus: () => import('./camus'),
  rawls: () => import('./rawls'),
  singer: () => import('./singer'),
}

export const researched = Object.keys(loaders)

const cache = new Map<string, Promise<Profile>>()

/** The same promise every time for one philosopher (for React's use()). */
export function profileFor(person: Philosopher): Promise<Profile> {
  let p = cache.get(person.id)
  if (!p) {
    const load = loaders[person.id]
    p = load ? load().then((m) => m.profile) : Promise.resolve(fromAppData(person))
    cache.set(person.id, p)
  }
  return p
}

const blank = T('', '')

/** A profile made only of the app's existing content — nothing new is claimed. */
export function fromAppData(person: Philosopher): Profile {
  const era = eras.find((e) => e.id === person.era)
  const overview: Block[] = [{ type: 'p', text: person.idea }]
  if (person.hook.az) overview.push({ type: 'note', tone: 'context', title: pf.draft.hook, text: person.hook })
  const biography: Block[] = [
    {
      type: 'table',
      caption: T('Əsas məlumatlar', 'Key facts'),
      head: [T('', ''), T('', '')],
      rows: [[pf.draft.years, person.years], [pf.draft.place, person.place], ...(era ? [[pf.draft.era, T(`${era.name.az} (${era.span.az})`, `${era.name.en} (${era.span.en})`)]] : [])],
    },
  ]
  const stances = stancesOf(person)
  const philosophy: Block[] = stances.length ? [{ type: 'h', title: pf.draft.positions }, ...stances.map((s): Block => ({ type: 'note', tone: 'context', title: s.name, text: s.text }))] : []
  const ideas: Idea[] = conceptsNaming(person).map((g) => ({
    id: g.id,
    term: g.term.en,
    name: g.term,
    short: g.def,
    detail: blank,
    context: blank,
    example: blank,
    role: blank,
    related: [`g:${g.id}`],
    cite: [],
  }))
  const own = worksOf(person)
  const works: Work[] = own.authored.map((w) => ({
    title: w.title,
    kind: 'written',
    subject: blank,
    about: T(`${pf.draft.cited.az}: ${w.passages.map((p) => p.az).join('; ')}`, `${pf.draft.cited.en}: ${w.passages.map((p) => p.en).join('; ')}`),
  }))
  const relations: Relation[] = sameSchool(person).flatMap((group) => {
    const school = findSchool(group.school)
    return group.people.map((p) => ({
      kind: 'similar' as const,
      person: p.id,
      why: T(`${school?.name.az ?? ''}. ${pf.draft.sameSchool.az}`, `${school?.name.en ?? ''}. ${pf.draft.sameSchool.en}`),
    }))
  })
  return {
    id: person.id,
    intro: person.idea,
    tradition: T(person.schools.map((id) => findSchool(id)?.name.az ?? id).join(' · '), person.schools.map((id) => findSchool(id)?.name.en ?? id).join(' · ')),
    overview,
    biography,
    philosophy,
    ideas,
    works,
    worksNote: person.read.az ? T(`${pf.draft.start.az}: ${person.read.az}`, `${pf.draft.start.en}: ${person.read.en}`) : undefined,
    relations,
    critiques: [],
    sources: [],
    gaps: pf.draft.text,
  }
}

export function isResearched(id: string): boolean {
  return id in loaders
}
