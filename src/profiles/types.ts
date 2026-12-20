import type { Text } from '../types'

/*
 * One shape for every philosopher's profile. The page (PersonProfile.tsx)
 * renders any profile the same way; only the words differ.
 *
 * Inline syntax in any Text: *italic*, [[p:id|label]] a philosopher in the
 * app, [[g:id|label]] a glossary term (explained in place).
 * `cite` lists source ids of this profile; they become numbered markers.
 */

export type Source = {
  id: string
  kind: 'primary' | 'secondary'
  /** what sort of source it is (shown as a small label) */
  form: 'text' | 'translation' | 'encyclopedia' | 'book' | 'article'
  author: string
  title: string
  /** publisher, encyclopedia, series… */
  container?: string
  date?: string
  url?: string
  /** a chapter, section or passage system, only where known */
  locator?: Text
  note?: Text
  /** when the online source was consulted (YYYY-MM-DD) */
  accessed?: string
  /** recommended further reading rather than a source the text rests on */
  further?: boolean
}

export type Block =
  | { type: 'p'; text: Text; cite?: string[] }
  | { type: 'h'; title: Text }
  | { type: 'list'; items: Text[]; cite?: string[] }
  | { type: 'timeline'; items: { when: Text; what: Text; uncertain?: boolean; cite?: string[] }[] }
  | { type: 'note'; tone: 'context' | 'caution'; title: Text; text: Text; cite?: string[] }
  | { type: 'table'; caption: Text; head: Text[]; rows: Text[][]; cite?: string[] }

/** A concept, argument or position, explained step by step. */
export type Idea = {
  id: string
  /** the original or standard term, e.g. 仁 rén, eudaimonia */
  term: string
  /** its name in the reader's language */
  name: Text
  short: Text
  detail: Text
  context: Text
  example: Text
  role: Text
  /** other ideas of this profile (by id) or glossary entries ('g:id') */
  related?: string[]
  cite: string[]
}

/**
 * How a text relates to the thinker. Kept apart on purpose: a dialogue
 * written by a student is not the teacher's book.
 */
export type WorkKind = 'written' | 'letters' | 'lectures' | 'records' | 'compiled' | 'attributed' | 'about'

export type Work = {
  title: Text
  original?: string
  date?: Text
  kind: WorkKind
  subject: Text
  about: Text
  /** authorship and textual status, in plain words */
  status?: Text
  /** recognised editions or translations, only real ones */
  editions?: Text
  cite?: string[]
}

/**
 * A relationship. Direct links (teacher, student, influence) are historical
 * claims; 'similar' is only a likeness of ideas and says so.
 */
export type RelationKind = 'teacher' | 'student' | 'predecessor' | 'influence' | 'influenced' | 'similar'

export type Relation = {
  kind: RelationKind
  /** a philosopher with a page in the app */
  person?: string
  /** anyone else */
  name?: Text
  why: Text
  cite?: string[]
}

export type Critique = { title: Text; objection: Text; reply?: Text; cite?: string[] }

export type Profile = {
  id: string
  /** one concise academic introduction (hero) */
  intro: Text
  /** primary tradition or field (hero) */
  tradition: Text
  overview: Block[]
  biography: Block[]
  philosophy: Block[]
  ideas: Idea[]
  works: Work[]
  /** said once above the list of works, if needed (e.g. "wrote nothing") */
  worksNote?: Text
  relations: Relation[]
  critiques: Critique[]
  sources: Source[]
  /** what this profile does not cover yet, said plainly */
  gaps?: Text
}
