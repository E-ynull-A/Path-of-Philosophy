import { fold, region, regions, subjects, type Region } from './atlasData'
import { glossary } from './glossary'
import { args as godArgs, views as godViews } from './godData'
import { eras, libSchools, philosophers, type Era, type LibSchool, type LibSchoolId, type Philosopher } from './libraryData'
import { questions, type Question, type QuestionId } from './questionData'
import type { Text } from './types'

/*
 * Learn → Schools: what the gallery, the drawer and the school comparison show.
 * All of it is read off existing content — the school records, the
 * philosophers who belong to each school, the big questions that name the
 * school, and the glossary. Nothing here adds new claims about a school.
 */

export const schoolOrder: LibSchoolId[] = libSchools.map((school) => school.id)

/** The six schools scored in the story are schools of thought; the other four records are fields or a regional tradition. */
export function kindOf(school: LibSchool): 'school' | 'tradition' | 'field' {
  if (school.inGame) return 'school'
  return school.id === 'eastern' ? 'tradition' : 'field'
}

export const kindLabel: Record<'school' | 'tradition' | 'field', Text> = {
  school: { az: 'Fikir məktəbi', en: 'School of thought' },
  tradition: { az: 'Regional ənənə', en: 'Regional tradition' },
  field: { az: 'Fəlsəfə sahəsi', en: 'Field of philosophy' },
}

// ───────────────────────────────────────── people

/** The school's own representatives, in the order the record lists them. */
export function representatives(school: LibSchool): Philosopher[] {
  return school.thinkers.map((id) => philosophers.find((p) => p.id === id)).filter((p): p is Philosopher => !!p)
}

/** Everyone the library places in this school (representatives first, then by birth). */
export function members(school: LibSchool): Philosopher[] {
  const reps = representatives(school)
  const rest = philosophers.filter((p) => p.schools.includes(school.id) && !reps.includes(p)).sort((a, b) => a.born - b.born)
  return [...reps, ...rest]
}

/** The face on the card: one representative whose portrait the app has (licensed, see Learn → Sources). */
const faceOf: Record<LibSchoolId, string> = {
  stoic: 'marcus',
  utilitarian: 'bentham',
  kantian: 'kant',
  existential: 'sartre',
  virtue: 'aristotle',
  buddhist: 'buddha',
  knowledge: 'plato',
  justice: 'rawls',
  eastern: 'nizami',
  religion: 'aquinas',
}

export function face(school: LibSchool): Philosopher | undefined {
  return philosophers.find((p) => p.id === faceOf[school.id]) ?? representatives(school)[0]
}

// ───────────────────────────────────────── when and where (from its members)

export function erasOf(school: LibSchool): Era[] {
  const found = new Set(members(school).map((p) => p.era))
  return eras.map((e) => e.id).filter((id) => found.has(id))
}

/** “Ancient” or “Ancient — Contemporary”: the span of the periods its members lived in. */
export function periodLabel(school: LibSchool): { from: Text; to?: Text } | null {
  const list = erasOf(school)
  if (!list.length) return null
  const name = (id: Era) => eras.find((e) => e.id === id)!.name
  return list.length === 1 ? { from: name(list[0]) } : { from: name(list[0]), to: name(list[list.length - 1]) }
}

export function regionsOf(school: LibSchool): Region[] {
  const found = new Set(members(school).map(region))
  return regions.map((r) => r.id).filter((id) => found.has(id))
}

// ───────────────────────────────────────── subjects, concepts, positions

/** The big questions whose page names this school among the answers. */
export function questionsOf(school: LibSchool): Question[] {
  return questions.filter((q) => q.schools.includes(school.id))
}

export function subjectsOfSchool(school: LibSchool): QuestionId[] {
  return questionsOf(school).map((q) => q.id)
}

/** Glossary concepts that belong to the school's own vocabulary. */
const conceptIds: Record<LibSchoolId, string[]> = {
  stoic: ['stoicism'],
  utilitarian: ['utilitarianism'],
  kantian: ['deontology', 'categorical'],
  existential: ['existentialism', 'absurd'],
  virtue: ['virtue', 'golden-mean', 'eudaimonia'],
  buddhist: ['buddhism', 'anatta', 'dana', 'zen'],
  knowledge: [],
  justice: ['pluralism'],
  eastern: ['necessary', 'kalam'],
  religion: ['theism', 'theodicy', 'fideism'],
}

export function conceptsOf(school: LibSchool) {
  return (conceptIds[school.id] ?? []).map((id) => glossary.find((g) => g.id === id)).filter((g) => g !== undefined)
}

export type SchoolStance = { question: Question; name: Text; text: Text; people: Philosopher[] }

/**
 * Positions in the big questions defended by this school's members — the
 * school's place in each question, as the question page states it.
 */
export function stancesOfSchool(school: LibSchool): SchoolStance[] {
  const ids = new Set(members(school).map((p) => p.id))
  const out: SchoolStance[] = []
  for (const question of questionsOf(school)) {
    for (const position of question.positions) {
      const people = (position.people ?? []).filter((id) => ids.has(id))
      if (people.length) out.push({ question, name: position.name, text: position.text, people: people.map((id) => philosophers.find((p) => p.id === id)!) })
    }
  }
  return out
}

/** Arguments about God put forward by the school's members. */
export function godArgsOf(school: LibSchool) {
  const ids = new Set(members(school).map((p) => p.id))
  return godArgs.filter((arg) => (arg.people ?? []).some((id) => ids.has(id)))
}

export function godViewsOf(school: LibSchool) {
  const ids = new Set(members(school).map((p) => p.id))
  return godViews.filter((view) => view.thinkers.some((th) => th.person && ids.has(th.person)))
}

// ───────────────────────────────────────── related schools (facts only)

/** Schools that share a thinker with this one — a shared member, not a claim of influence. */
export function sharingThinkers(school: LibSchool) {
  const mine = members(school)
  return libSchools
    .filter((other) => other.id !== school.id)
    .map((other) => ({ school: other, people: mine.filter((p) => p.schools.includes(other.id)) }))
    .filter((x) => x.people.length > 0)
}

/** Schools that answer the same big questions — the same question, often different answers. */
export function sameQuestions(school: LibSchool) {
  const mine = questionsOf(school)
  return libSchools
    .filter((other) => other.id !== school.id)
    .map((other) => ({ school: other, questions: mine.filter((q) => q.schools.includes(other.id)) }))
    .filter((x) => x.questions.length > 0)
    .sort((a, b) => b.questions.length - a.questions.length)
}

// ───────────────────────────────────────── search

const hay = new Map<string, string>()

export function schoolHaystack(school: LibSchool): string {
  let text = hay.get(school.id)
  if (!text) {
    const both = (t: Text) => `${t.az} ${t.en}`
    text = fold(
      [
        both(school.name),
        both(school.tagline),
        both(school.question),
        both(school.daily),
        ...school.ideas.map(both),
        ...members(school).map((p) => both(p.name)),
        ...subjectsOfSchool(school).map((id) => both(subjects[id])),
        ...conceptsOf(school).map((c) => both(c.term)),
        both(kindLabel[kindOf(school)]),
      ].join(' '),
    )
    hay.set(school.id, text)
  }
  return text
}

// ───────────────────────────────────────── comparison

/** For two or three schools: periods and big questions shared by all, by some, or only one. No scores. */
export function compareSchools(list: LibSchool[]) {
  const n = list.length
  const group = <T extends string>(itemsOf: (s: LibSchool) => T[]) => {
    const owners = new Map<T, LibSchool[]>()
    for (const s of list) for (const item of itemsOf(s)) owners.set(item, [...(owners.get(item) ?? []), s])
    const entries = [...owners.entries()]
    return {
      all: entries.filter(([, who]) => who.length === n).map(([item]) => item),
      some: entries.filter(([, who]) => who.length > 1 && who.length < n).map(([item, who]) => ({ item, who })),
      own: list.map((s) => ({ school: s, items: entries.filter(([, who]) => who.length === 1 && who[0] === s).map(([item]) => item) })),
    }
  }
  const subjectsGroup = group(subjectsOfSchool)
  /** For each big question they all (or some) answer: each school's position(s) there. */
  const shared = [...subjectsGroup.all, ...subjectsGroup.some.map((x) => x.item)]
  const answers = shared.map((qid) => ({
    question: questions.find((q) => q.id === qid)!,
    bySchool: list.map((s) => ({ school: s, stances: stancesOfSchool(s).filter((st) => st.question.id === qid) })),
  }))
  return {
    eras: group(erasOf),
    subjects: subjectsGroup,
    thinkers: group((s) => members(s).map((p) => p.id)),
    answers,
  }
}
