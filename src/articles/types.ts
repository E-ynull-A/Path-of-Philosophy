import type { LibSchoolId } from '../libraryData'
import type { Text } from '../types'

/*
 * The textbook article behind each school page (#/learn/schools/<id>).
 * Content only — the page (SchoolArticlePage.tsx) decides how it looks.
 *
 * Inline markup inside any Text:
 *   *words*              italics (titles of works, foreign terms)
 *   [[p:id]]             a philosopher of the app, linked to their page
 *   [[p:id|label]]       the same, with other words
 *   [[g:id|label]]       a glossary concept, linked to its entry
 *
 * `cite` lists source ids (from `sources`); the page turns them into
 * numbered markers that jump to the bibliography. A source must support the
 * sentence it is attached to.
 */

export type SourceKind = 'primary' | 'secondary'

export type Source = {
  id: string
  kind: SourceKind
  /** Author(s) or institution, as the source names them. */
  author: string
  title: string
  /** Encyclopedia, publisher or site. */
  container: string
  /** Publication / revision details exactly as the source gives them. */
  date?: string
  url: string
  /** Translator, edition or the section the article relies on (only when known). */
  note?: Text
  /** When the page was consulted for this article (YYYY-MM-DD). */
  accessed: string
}

export type ConceptCard = {
  /** The original or standard term, e.g. "oikeiôsis". */
  term: string
  /** Azerbaijani / English name. */
  name: Text
  definition: Text
  plain: Text
  example: Text
  role: Text
  /** Glossary entry id, when the app has one. */
  glossary?: string
  cite?: string[]
}

export type DiagramName = 'stoic-parts' | 'utility' | 'kant-formulas' | 'existence' | 'mean' | 'four-truths' | 'reason-experience' | 'veil' | 'transmission' | 'god-arguments'

export type Block =
  | { type: 'p'; text: Text; cite?: string[] }
  /** A numbered subsection inside a section (shows in the contents). */
  | { type: 'h3'; id: string; title: Text }
  | { type: 'list'; items: Text[]; ordered?: boolean; cite?: string[] }
  | { type: 'concepts'; items: ConceptCard[] }
  | { type: 'timeline'; items: { when: Text; what: Text; cite?: string[] }[] }
  /** Philosophers of the app; `note` says what they contributed. */
  | { type: 'people'; items: { id: string; note: Text; cite?: string[] }[] }
  /** Objection and, where a source gives one, the reply. */
  | { type: 'debate'; items: { title: Text; objection: Text; reply?: Text; cite?: string[] }[] }
  /** An illustrative scenario written for this page — labelled as such. */
  | { type: 'example'; title: Text; text: Text }
  | { type: 'note'; tone: 'history' | 'modern' | 'caution'; title: Text; text: Text; cite?: string[] }
  /** A verified quotation: exact words, the source they come from, where in it. */
  | { type: 'quote'; text: Text; by: Text; source: string; where?: Text; translated?: boolean }
  | { type: 'table'; caption: Text; head: Text[]; rows: Text[][]; cite?: string[] }
  | { type: 'diagram'; name: DiagramName; caption: Text; cite?: string[] }
  | { type: 'figure'; src: string; alt: Text; caption: Text }
  /** From the app's own data: this school's positions in the big questions and its related schools. */
  | { type: 'in-app' }

export type Section = {
  id: string
  title: Text
  blocks: Block[]
}

export type SchoolArticle = {
  id: LibSchoolId
  /** The hero's two-sentence introduction. */
  lead: Text
  /** Glossary ids shown as tags in the hero (two or three). */
  tags: string[]
  sections: Section[]
  sources: Source[]
  /** What could not be verified, said plainly on the page. */
  gaps?: Text
}
