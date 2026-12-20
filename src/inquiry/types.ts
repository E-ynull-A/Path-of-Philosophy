import type { Block, Source } from '../profiles/types'
import type { QuestionId } from '../questionData'
import type { Text } from '../types'

/*
 * One philosophical topic as a research page (#/learn/topics/<id>).
 *
 * The page (TopicInquiry.tsx) renders any topic the same way; only the words
 * differ. A topic fills only the sections it has real material for — the
 * navigation shows exactly those. Researched topics live in their own file
 * (src/inquiry/<id>.ts) and are loaded when opened; every other topic is built
 * from what the app already knows (src/inquiry/index.ts) and says so.
 *
 * Inline syntax in any Text: *italic*, [[p:id|label]] a philosopher in the
 * app, [[g:id|label]] a glossary term, [[c:id|label]] a concept of this topic
 * (both explained in place). `cite` lists source ids; they become numbered
 * markers that open the bibliography.
 */

export type { Block, Source }

export type SectionId = 'overview' | 'history' | 'positions' | 'arguments' | 'objections' | 'thinkers' | 'experiments' | 'science' | 'debates' | 'concepts' | 'sources'

/** A subsection of the overview: a heading and its text. */
export type Chapter = { id: string; title: Text; blocks: Block[] }

/** One entry on the timeline; selecting it opens the detail. */
export type Moment = {
  id: string
  /** shown on the axis, e.g. "c. 300 BCE", "1969" */
  when: Text
  /** a year used only to place the entry on the axis (negative = BCE) */
  year: number
  title: Text
  /** a philosopher with a page in the app */
  person?: string
  short: Text
  /** circumstances, contribution, reasoning, relation to earlier and later debate */
  detail: Block[]
  /** a traditional account or a later reconstruction, not a documented fact */
  uncertain?: boolean
  cite?: string[]
}

/** A major position. The detail is opened on demand; nothing essential hides there. */
export type PositionEntry = {
  id: string
  name: Text
  thesis: Text
  intro: Text
  /** central assumptions, one per line */
  assumptions?: Text[]
  people?: string[]
  /** the long view: definition, history, explanation, variants, implications… */
  detail?: Chapter[]
  /** advanced debate, behind "Akademik müzakirə" */
  academic?: Block[]
  /** a fuller page of the app for this position */
  page?: string
  cite?: string[]
}

export type ArgKind = 'deductive' | 'inductive' | 'abductive' | 'probabilistic'

/** A step of an argument map. `from` lists the steps it follows from. */
export type ArgNode = {
  id: string
  role: 'premise' | 'lemma' | 'conclusion'
  text: Text
  from?: string[]
  /** what the step means and why someone would accept or doubt it */
  note?: Text
}

export type ArgumentEntry = {
  id: string
  title: Text
  origin: Text
  /** the position the argument supports */
  supports: Text
  kind: ArgKind
  claim: Text
  nodes: ArgNode[]
  hidden?: Text[]
  limits?: Text[]
  /** further explanation, behind "Daha ətraflı təhlil" */
  more?: Block[]
  /** a fuller page of the app for this argument */
  page?: string
  /** the reader’s own rating of the argument (question of God), by argument id */
  voteId?: string
  cite?: string[]
}

/** One move in a debate chain. Every role gets the same visual weight. */
export type DebateStep = {
  role: 'claim' | 'objection' | 'response' | 'counter' | 'open'
  text: Text
  who?: Text
  cite?: string[]
}

export type ObjectionEntry = {
  id: string
  title: Text
  /** what it challenges and which premise or assumption it targets */
  target: Text
  matters: Text
  chain: DebateStep[]
  /** whether and how the debate remains open */
  status: Text
  cite?: string[]
}

export type ThinkerEntry = {
  /** a philosopher with a page in the app */
  person?: string
  name?: Text
  years?: Text
  /** the stance on this question, in a few words */
  stance: Text
  contribution: Text
  work?: Text
  /** a documented contribution, or a later reading of the thinker */
  kind: 'direct' | 'interpretation'
  cite?: string[]
}

export type ResponseOption = { id: string; label: Text; analysis: Text }

export type ExperimentEntry = {
  id: string
  title: Text
  origin: Text
  author?: Text
  scenario: Text[]
  question: Text
  assumptions?: Text[]
  options: ResponseOption[]
  implications?: Text
  criticisms?: Text[]
  /** an interactive scene of the app (problems.ts) with the same experiment */
  scene?: string
  cite?: string[]
}

export type StudyEntry = {
  id: string
  title: Text
  question: Text
  background: Text
  method: Text
  findings: Text
  limits: Text[]
  interpretations: Text[]
  /** what does and does not follow philosophically */
  philosophy: Text
  cite?: string[]
}

export type OpenDebate = {
  id: string
  title: Text
  disagreement: Text
  sides: { name: Text; text: Text }[]
  uncertain: Text
  cite?: string[]
}

/** A term explained on the page: a glossary entry, or a concept defined here. */
export type ConceptEntry = { id: string; glossary?: string; term?: Text; def?: Text; context: Text }

export type Inquiry = {
  id: QuestionId
  /** the hero paragraph: what is being questioned, not the question again */
  intro: Text
  /** "Qısa icmal" in the research panel */
  summary: Text
  overview: Chapter[]
  history?: Moment[]
  positions?: PositionEntry[]
  arguments?: ArgumentEntry[]
  objections?: ObjectionEntry[]
  thinkers?: ThinkerEntry[]
  experiments?: ExperimentEntry[]
  science?: StudyEntry[]
  debates?: OpenDebate[]
  concepts?: ConceptEntry[]
  sources: Source[]
  /** a few sources for the panel ("Seçilmiş oxu") */
  reading?: string[]
  /** a researched topic, or one built from the app's existing content */
  researched: boolean
  /** what this topic does not cover yet, said plainly */
  gaps?: Text
}
