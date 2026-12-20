import { args, intro, spectrum, views, type GodArg } from '../godData'
import { findPhilosopher } from '../libraryData'
import { T } from '../profiles/text'
import { findQuestion } from '../questionData'
import { href } from '../router'
import type { ArgKind, ArgumentEntry, Inquiry, ObjectionEntry, PositionEntry, ThinkerEntry } from './types'

/*
 * “Tanrı varmı?” as a research page, built only from the app’s own question
 * of God (godData.ts): its introduction, eight views and thirteen arguments
 * with their steps, strengths, objections and replies. Nothing is added or
 * reworded except section headings; the full view and argument pages (where
 * the reader rates an argument) stay where they were.
 */

const question = findQuestion('god')!

/** How each argument reasons — a classification for the reader, not a verdict. */
const KIND: Record<string, ArgKind> = {
  design: 'abductive',
  experience: 'abductive',
  parsimony: 'abductive',
  pascal: 'probabilistic',
  'evil-evidential': 'probabilistic',
}

const sideName = (arg: GodArg) => (arg.side === 'for' ? T('Tanrının varlığı lehinə', 'For the existence of God') : T('Tanrının varlığı əleyhinə', 'Against the existence of God'))

const order = [...spectrum, ...views.filter((v) => !spectrum.includes(v.id)).map((v) => v.id)]

const positions: PositionEntry[] = order.map((id) => {
  const v = views.find((x) => x.id === id)!
  return {
    id: v.id,
    name: v.name,
    thesis: v.short,
    intro: v.def,
    assumptions: v.beliefs,
    people: v.thinkers.map((th) => th.person).filter((p): p is string => !!p && !!findPhilosopher(p)),
    detail: [
      { id: 'traditions', title: T('Ənənələr və nümayəndələr', 'Traditions and representatives'), blocks: [{ type: 'p', text: v.traditions }, { type: 'list', items: v.thinkers.map((th) => th.name) }] },
      { id: 'evil', title: T('Pislik problemi bu mövqedən', 'The problem of evil from this view'), blocks: [{ type: 'p', text: v.evil }] },
      { id: 'strengths', title: T('Güclü tərəflər', 'Strengths'), blocks: [{ type: 'list', items: v.strengths }] },
      { id: 'weaknesses', title: T('Zəif tərəflər', 'Weaknesses'), blocks: [{ type: 'list', items: v.weaknesses }] },
      { id: 'think', title: T('Düşün', 'Think'), blocks: [{ type: 'note', tone: 'context', title: T('Sual', 'Question'), text: v.think }] },
    ],
    page: href.godView(v.id),
  }
})

const argumentsList: ArgumentEntry[] = args.map((a) => ({
  id: a.id,
  title: a.name,
  origin: a.origin,
  supports: sideName(a),
  kind: KIND[a.id] ?? 'deductive',
  claim: a.short,
  nodes: [
    ...a.steps.map((s, i) => ({ id: `p${i + 1}`, role: 'premise' as const, text: s })),
    { id: 'c', role: 'conclusion' as const, text: a.conclusion, from: a.steps.map((_, i) => `p${i + 1}`) },
  ],
  more: [{ type: 'p', text: a.plain }, { type: 'h', title: T('Güclü tərəfləri', 'Strengths') }, { type: 'list', items: a.strengths }, { type: 'note', tone: 'context', title: T('Düşün', 'Think'), text: a.think }],
  page: href.godArg(a.id),
  voteId: a.id,
}))

const objections: ObjectionEntry[] = args.map((a) => ({
  id: a.id,
  title: a.name,
  target: T(`“${a.conclusion.az}”`, `“${a.conclusion.en}”`),
  matters: sideName(a),
  chain: [
    { role: 'claim', text: a.conclusion, who: sideName(a) },
    ...a.objections.map((o) => ({ role: 'objection' as const, text: o })),
    ...a.replies.map((r) => ({ role: 'response' as const, text: r })),
  ],
  status: intro.how[2],
}))

const thinkers: ThinkerEntry[] = question.people.flatMap((id): ThinkerEntry[] => {
  const person = findPhilosopher(id)
  if (!person) return []
  const held = views.filter((v) => v.thinkers.some((th) => th.person === id))
  const argued = args.filter((a) => a.people?.includes(id))
  const stance = [...held.map((v) => v.name), ...argued.map((a) => a.name)]
  return [{ person: id, stance: T(stance.map((s) => s.az).join('; '), stance.map((s) => s.en).join('; ')), contribution: person.idea, kind: 'direct' }]
})

export const inquiry: Inquiry = {
  id: 'god',
  researched: false,
  intro: question.lede,
  summary: question.short,
  overview: [
    { id: 'essence', title: T('Sualın mahiyyəti', 'What is being asked'), blocks: [{ type: 'p', text: intro.lede }] },
    { id: 'fair', title: T('Bu bölmə necə yazılıb', 'How this section is written'), blocks: [{ type: 'p', text: intro.fair }] },
    { id: 'how', title: intro.howTitle, blocks: [{ type: 'list', items: intro.how }] },
    {
      id: 'map',
      title: intro.spectrumTitle,
      blocks: [
        { type: 'p', text: T(`${intro.spectrumLeft.az} → ${intro.spectrumRight.az}`, `${intro.spectrumLeft.en} → ${intro.spectrumRight.en}`) },
        { type: 'table', caption: intro.viewsTitle, head: [T('Mövqe', 'View'), T('Qısaca', 'In short')], rows: order.map((id) => { const v = views.find((x) => x.id === id)!; return [v.name, v.short] }) },
        { type: 'note', tone: 'caution', title: T('Xəritə haqqında', 'About the map'), text: intro.spectrumNote },
      ],
    },
  ],
  positions,
  arguments: argumentsList,
  objections,
  thinkers,
  concepts: question.concepts.map((id) => ({ id, glossary: id, context: T('', '') })),
  sources: [],
  gaps: T(
    'Bu səhifə tətbiqin “Tanrı sualı” bölməsindəki mövqe və arqumentlərdən qurulub — məzmun dəyişdirilməyib. Tarixi inkişaf, açıq mübahisələr və akademik mənbə istinadları hələ yoxlanılmış mənbələr əsasında əlavə olunmayıb. Hər mövqenin və arqumentin tam səhifəsi (arqumenti qiymətləndirmək imkanı ilə) əvvəlki kimi qalır.',
    'This page is built from the views and arguments of the app’s “Question of God” section — the content is unchanged. Historical development, open debates and academic source references have not yet been added from checked sources. Each view’s and argument’s full page (where you can rate an argument) remains as before.',
  ),
}
