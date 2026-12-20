import { findPhilosopher } from '../libraryData'
import { T } from '../profiles/text'
import { findQuestion, type Question, type QuestionId } from '../questionData'
import { experimentOf } from './scenes'
import type { ExperimentEntry, Inquiry, PositionEntry, SectionId, ThinkerEntry } from './types'

/*
 * Topics as research pages. Researched topics are loaded when opened; every
 * other topic is built only from what the app already contains (the question
 * record, its thought-experiment scenes, the philosophers' own entries) — no
 * new claim is added — and says plainly what has not been researched yet.
 */
const loaders: Partial<Record<QuestionId, () => Promise<{ inquiry: Inquiry }>>> = {
  freedom: () => import('./freedom'),
  ethics: () => import('./ethics'),
  self: () => import('./self'),
  knowledge: () => import('./knowledge'),
  justice: () => import('./justice'),
  meaning: () => import('./meaning'),
}

/** Topics built from an existing section of the app rather than researched for this page. */
const builders: Partial<Record<QuestionId, () => Promise<{ inquiry: Inquiry }>>> = {
  god: () => import('./god'),
}

const cache = new Map<string, Promise<Inquiry>>()

/** The same promise every time for one topic (for React's use()). */
export function inquiryFor(question: Question): Promise<Inquiry> {
  let p = cache.get(question.id)
  if (!p) {
    const load = loaders[question.id] ?? builders[question.id]
    p = load ? load().then((m) => m.inquiry) : Promise.resolve(fromQuestion(question))
    cache.set(question.id, p)
  }
  return p
}

export function isResearchedTopic(id: string): boolean {
  return id in loaders
}

const GAPS = T(
  'Bu mövzu hələ tam araşdırılmayıb. Səhifədə yalnız tətbiqdə artıq olan material göstərilir: sualın təsviri, əsas mövqelər, düşüncə təcrübələri, filosoflar və anlayışlar. Tarixi inkişaf, arqumentlərin təhlili, etirazlar, elmi perspektivlər və mənbələr yoxlanılmış mənbələr əsasında hazırlandıqdan sonra əlavə olunacaq — o vaxta qədər onların yerinə uydurma mətn qoyulmur.',
  'This topic has not been fully researched yet. The page shows only material the app already has: the question, its main positions, thought experiments, philosophers and concepts. Historical development, argument analysis, objections, scientific perspectives and sources will be added once they are prepared from checked sources — until then no invented text stands in for them.',
)

function positionsOf(question: Question): PositionEntry[] {
  return question.positions.map((p, i) => ({
    id: `p${i + 1}`,
    name: p.name,
    thesis: p.text,
    intro: T('', ''),
    people: p.people,
  }))
}

function thinkersOf(question: Question): ThinkerEntry[] {
  return question.people.flatMap((id): ThinkerEntry[] => {
    const person = findPhilosopher(id)
    if (!person) return []
    const held = question.positions.filter((p) => p.people?.includes(id))
    return [
      {
        person: id,
        stance: held.length ? T(held.map((p) => p.name.az).join('; '), held.map((p) => p.name.en).join('; ')) : T('', ''),
        contribution: person.idea,
        kind: 'direct',
      },
    ]
  })
}

/** A topic made only of the app's existing content. */
export function fromQuestion(question: Question): Inquiry {
  const experiments = question.experiments.map(experimentOf).filter((e): e is ExperimentEntry => !!e)
  return {
    id: question.id,
    researched: false,
    intro: question.lede,
    summary: question.short,
    // the question's own introduction is the hero text; it is not repeated here
    overview: [{ id: 'start', title: T('Haradan başlamalı', 'Where to start'), blocks: [{ type: 'p', text: question.start }] }],
    positions: positionsOf(question),
    thinkers: thinkersOf(question),
    experiments: experiments.length ? experiments : undefined,
    concepts: question.concepts.map((id) => ({ id, glossary: id, context: T('', '') })),
    sources: [],
    gaps: GAPS,
  }
}

/** The sections a topic actually has, in reading order. */
export function sectionsOf(inquiry: Inquiry): SectionId[] {
  const has: Record<SectionId, boolean> = {
    overview: inquiry.overview.length > 0,
    history: !!inquiry.history?.length,
    positions: !!inquiry.positions?.length,
    arguments: !!inquiry.arguments?.length,
    objections: !!inquiry.objections?.length,
    debates: !!inquiry.debates?.length,
    thinkers: !!inquiry.thinkers?.length,
    experiments: !!inquiry.experiments?.length,
    science: !!inquiry.science?.length,
    concepts: !!inquiry.concepts?.length,
    sources: inquiry.sources.length > 0,
  }
  return ORDER.filter((id) => has[id])
}

export const ORDER: SectionId[] = ['overview', 'history', 'positions', 'arguments', 'objections', 'debates', 'thinkers', 'experiments', 'science', 'concepts', 'sources']

/** The four groups of the topic map. */
export const GROUPS: { id: string; sections: SectionId[] }[] = [
  { id: 'intro', sections: ['overview', 'history'] },
  { id: 'debate', sections: ['positions', 'arguments', 'objections', 'debates'] },
  { id: 'people', sections: ['thinkers', 'experiments', 'science'] },
  { id: 'more', sections: ['concepts', 'sources'] },
]

export { findQuestion }
