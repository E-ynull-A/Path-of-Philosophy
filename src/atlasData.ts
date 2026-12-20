import { challengesFor, type Challenge } from './challenges'
import { glossary } from './glossary'
import { args as godArgs, views as godViews } from './godData'
import { libSchools, philosophers, type Era, type LibSchoolId, type Philosopher } from './libraryData'
import { problemScenes } from './problems'
import { questions, type Question, type QuestionId } from './questionData'
import { scenes } from './story'
import type { Lang, Text } from './types'

/*
 * The philosopher atlas (Learn → Philosophers): everything the gallery, the
 * detail panel and the comparison view show, derived from content the app
 * already has. Nothing here is new philosophy; it only gathers what is
 * scattered across the big questions, the God section, the glossary and the
 * story. Where the app has nothing (e.g. lines of influence), nothing is shown.
 */

// ───────────────────────────────────────── regions

/**
 * Where a thinker comes from — read off each philosopher's `place` (birthplace
 * first). A coarse grouping for discovery, not a claim about identity.
 */
export type Region = 'greco-roman' | 'east-asia' | 'south-asia' | 'azerbaijan' | 'islamic' | 'europe' | 'north-africa' | 'americas-oceania'

export const regions: { id: Region; name: Text }[] = [
  { id: 'azerbaijan', name: { az: 'Azərbaycan', en: 'Azerbaijan' } },
  { id: 'islamic', name: { az: 'İslam dünyası (Orta Asiya, İran, Ərəb dünyası)', en: 'Islamic world (Central Asia, Iran, Arab lands)' } },
  { id: 'east-asia', name: { az: 'Çin', en: 'China' } },
  { id: 'south-asia', name: { az: 'Hindistan və Nepal', en: 'India and Nepal' } },
  { id: 'greco-roman', name: { az: 'Antik Yunanıstan və Roma', en: 'Ancient Greece and Rome' } },
  { id: 'europe', name: { az: 'Avropa', en: 'Europe' } },
  { id: 'north-africa', name: { az: 'Şimali Afrika', en: 'North Africa' } },
  { id: 'americas-oceania', name: { az: 'Amerika və Avstraliya', en: 'The Americas and Australia' } },
]

const regionOf: Record<string, Region> = {
  confucius: 'east-asia',
  buddha: 'south-asia',
  socrates: 'greco-roman',
  plato: 'greco-roman',
  aristotle: 'greco-roman',
  seneca: 'greco-roman',
  epictetus: 'greco-roman',
  marcus: 'greco-roman',
  farabi: 'islamic',
  avicenna: 'islamic',
  ghazali: 'islamic',
  tusi: 'islamic',
  bahmanyar: 'azerbaijan',
  nizami: 'azerbaijan',
  anselm: 'europe',
  aquinas: 'europe',
  spinoza: 'europe',
  pascal: 'europe',
  descartes: 'europe',
  hobbes: 'europe',
  hume: 'europe',
  kant: 'europe',
  bentham: 'europe',
  mill: 'europe',
  kierkegaard: 'europe',
  nietzsche: 'europe',
  sartre: 'europe',
  arendt: 'europe',
  beauvoir: 'europe',
  camus: 'north-africa',
  rawls: 'americas-oceania',
  singer: 'americas-oceania',
}

export function region(person: Philosopher): Region {
  return regionOf[person.id] ?? 'europe'
}

// ───────────────────────────────────────── subjects (the seven big questions)

/** A subject name for each big question — the filter is "which big questions this thinker takes part in". */
export const subjects: Record<QuestionId, Text> = {
  ethics: { az: 'Etika', en: 'Ethics' },
  god: { az: 'Din fəlsəfəsi', en: 'Philosophy of religion' },
  self: { az: 'Şəxsiyyət və ağıl', en: 'Self and mind' },
  freedom: { az: 'Azadlıq və iradə', en: 'Freedom and will' },
  knowledge: { az: 'Bilik nəzəriyyəsi', en: 'Theory of knowledge' },
  justice: { az: 'Ədalət və siyasət', en: 'Justice and politics' },
  meaning: { az: 'Həyatın mənası', en: 'Meaning of life' },
}

export function subjectsOf(person: Philosopher): QuestionId[] {
  return questions.filter((question) => question.people.includes(person.id)).map((question) => question.id)
}

// ───────────────────────────────────────── ideas: positions they are named under

export type Stance = { kind: 'question'; question: Question; name: Text; text: Text } | { kind: 'god-view'; id: string; name: Text; text: Text } | { kind: 'god-arg'; id: string; name: Text; text: Text }

export function stancesOf(person: Philosopher): Stance[] {
  const out: Stance[] = []
  for (const question of questions) {
    for (const position of question.positions) {
      if (position.people?.includes(person.id)) out.push({ kind: 'question', question, name: position.name, text: position.text })
    }
  }
  for (const view of godViews) {
    if (view.thinkers.some((thinker) => thinker.person === person.id)) out.push({ kind: 'god-view', id: view.id, name: view.name, text: view.short })
  }
  for (const arg of godArgs) {
    if (arg.people?.includes(person.id)) out.push({ kind: 'god-arg', id: arg.id, name: arg.name, text: arg.short })
  }
  return out
}

// ───────────────────────────────────────── works

/** The story and the experiments quote these thinkers; display names there → library ids. */
const insightName: Record<string, string> = {
  Aristotel: 'aristotle',
  Kant: 'kant',
  Bentham: 'bentham',
  Sartre: 'sartre',
  Budda: 'buddha',
  Mill: 'mill',
  Epiktet: 'epictetus',
  Platon: 'plato',
  'Platon (Glaukon)': 'plato',
  'Mark Avreli': 'marcus',
  'Peter Singer': 'singer',
  Kierkegaard: 'kierkegaard',
  'John Rawls': 'rawls',
  Hobbs: 'hobbes',
  Camus: 'camus',
  Beauvoir: 'beauvoir',
}

/** A cited work: its title and the passages the app quotes from it. */
export type Work = { title: Text; passages: Text[] }

type Cited = { authored: Work[]; mentions: Text[] }
let worksIndex: Map<string, Cited> | undefined

/**
 * The title inside a source line: the “quoted” part when there is one (the
 * Azerbaijani lines), otherwise what follows the author's name up to the next
 * comma — “Kant, Groundwork of the Metaphysics of Morals (1785), 4:434”.
 */
function titleOf(source: string): string {
  const match = source.match(/[“"]([^”"]+)[”"]/)
  if (match) return match[1].trim()
  const parts = source.split(', ')
  return (parts.length > 1 ? parts[1] : source).replace(/\s*\(\d{4}\)\s*$/, '').trim()
}

/** Does this source line begin with the thinker's name — i.e. is it their own text? */
function byThem(id: string, source: Text): boolean {
  const person = philosophers.find((p) => p.id === id)
  if (!person) return false
  const names = person.name.en
    .replace(/[()]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 3 && !/^(the|of|al-)$/i.test(word))
  return names.some((name) => source.en.startsWith(name))
}

/**
 * The story and the thought experiments cite their sources line by line.
 * A line that begins with the thinker's name is their own work (grouped by
 * title); any other line that quotes them (a collection, someone citing them)
 * is kept as it is written, so nothing is attributed by mistake.
 */
function cited(id: string): Cited {
  if (!worksIndex) {
    worksIndex = new Map()
    for (const scene of [...scenes, ...problemScenes]) {
      for (const choice of scene.choices) {
        const insight = choice.insight
        const who = insightName[insight.philosopher]
        const source = insight.source
        if (!who || !source) continue
        const entry = worksIndex.get(who) ?? { authored: [], mentions: [] }
        if (byThem(who, source)) {
          const key = titleOf(source.az)
          let work = entry.authored.find((item) => fold(item.title.az) === fold(key))
          if (!work) {
            const upper = (text: string) => text.charAt(0).toLocaleUpperCase('az') + text.slice(1)
            work = { title: { az: upper(key), en: upper(titleOf(source.en)) }, passages: [] }
            entry.authored.push(work)
          }
          if (!work.passages.some((p) => p.az === source.az)) work.passages.push(source)
        } else if (!entry.mentions.some((m) => m.az === source.az)) {
          entry.mentions.push(source)
        }
        worksIndex.set(who, entry)
      }
    }
  }
  return worksIndex.get(id) ?? { authored: [], mentions: [] }
}

/** Where to start (the library's pick), their own works the app quotes, and other cited texts. */
export function worksOf(person: Philosopher): { start: Text; authored: Work[]; mentions: Text[] } {
  const { authored, mentions } = cited(person.id)
  const start = person.read
  // the same book can be named a little differently (translations, sub-titles): compare loosely, in both languages
  const bare = (text: string) => fold(text.replace(/\(.*?\)/g, '')).replace(/[^\p{L}\p{N} ]/gu, '').trim()
  const key = (text: string) => bare(text).replace(/^the /, '')
  const isStart = (work: Work) => key(work.title.en) === key(start.en)
  return { start, authored: authored.filter((work) => !isStart(work)), mentions }
}

// ───────────────────────────────────────── relationships

/** Thinkers who share at least one school — kinship of ideas, not a claim of influence. */
export function sameSchool(person: Philosopher): { school: LibSchoolId; people: Philosopher[] }[] {
  return person.schools
    .map((school) => ({ school, people: philosophers.filter((other) => other.id !== person.id && other.schools.includes(school)) }))
    .filter((group) => group.people.length > 0)
}

/** Glossary concepts whose definition names this thinker (using the glossary's own name stems). */
export function conceptsNaming(person: Philosopher): typeof glossary {
  const entry = glossary.find((item) => item.id === person.id)
  if (!entry) return []
  const people = new Set(philosophers.map((p) => p.id))
  const matches = (text: string, stems: string[]) =>
    stems.some((stem) => {
      const flags = entry.caseSensitive ? 'u' : 'iu'
      return new RegExp(`(^|[^\\p{L}])${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, flags).test(text)
    })
  return glossary.filter(
    (item) => !people.has(item.id) && (matches(item.def.az, entry.stems.az) || matches(item.def.en, entry.stems.en)),
  )
}

export function challengesOf(person: Philosopher): Challenge[] {
  return challengesFor('people', person.id)
}

// ───────────────────────────────────────── search

/** Lower case with Azerbaijani letters folded, so “Qezali” finds “Qəzali”. */
export function fold(value: string): string {
  return value
    .toLocaleLowerCase('az')
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/[öô]/g, 'o')
    .replace(/[üû]/g, 'u')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

const haystacks = new Map<string, string>()

/** Name, place, schools, subjects, works and named concepts — in both languages. */
export function haystack(person: Philosopher): string {
  let hay = haystacks.get(person.id)
  if (!hay) {
    const both = (text: Text) => `${text.az} ${text.en}`
    const parts = [
      both(person.name),
      both(person.place),
      both(person.years),
      ...person.schools.map((id) => both(libSchools.find((school) => school.id === id)?.name ?? { az: '', en: '' })),
      ...subjectsOf(person).map((id) => both(subjects[id])),
      both(person.read),
      ...cited(person.id).authored.map((work) => both(work.title)),
      ...conceptsNaming(person).map((concept) => both(concept.term)),
      ...stancesOf(person).map((stance) => both(stance.name)),
    ]
    hay = fold(parts.join(' '))
    haystacks.set(person.id, hay)
  }
  return hay
}

// ───────────────────────────────────────── small helpers

/** The first part of a place line (“Tus; taught in Baghdad” → “Tus”), for cards. */
export function shortPlace(person: Philosopher, lang: Lang): string {
  return person.place[lang].split(';')[0].trim()
}

export const eraOrder: Era[] = ['ancient', 'medieval', 'modern', 'contemporary']

// ───────────────────────────────────────── comparison

export const MAX_COMPARE = 3

/**
 * What two or three thinkers have in common and what is theirs alone — facts
 * only, no scores. Each school and big question is sorted by who has it: all
 * of them, some of them (with three), or just one.
 */
export function overlap(people: Philosopher[]) {
  const n = people.length
  const sort = <T extends string>(listOf: (p: Philosopher) => T[]) => {
    const owners = new Map<T, Philosopher[]>()
    for (const person of people) for (const item of listOf(person)) owners.set(item, [...(owners.get(item) ?? []), person])
    const entries = [...owners.entries()]
    return {
      all: entries.filter(([, who]) => who.length === n).map(([item]) => item),
      some: entries.filter(([, who]) => who.length > 1 && who.length < n).map(([item, who]) => ({ item, who })),
      own: people.map((person) => ({ person, items: entries.filter(([, who]) => who.length === 1 && who[0] === person).map(([item]) => item) })),
    }
  }
  const schools = sort((p) => p.schools as LibSchoolId[])
  const subjectsBy = sort((p) => subjectsOf(p))
  return {
    sameEra: people.every((p) => p.era === people[0].era) ? people[0].era : null,
    schools,
    subjects: subjectsBy,
  }
}
