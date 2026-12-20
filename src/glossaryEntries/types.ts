import type { Text } from '../types'

/*
 * The long form of a glossary concept — everything the concept page shows
 * beyond the short definition in glossary.ts (which stays the "core
 * definition" and also feeds the tap-to-explain popups).
 *
 * Examples are illustrations made up for teaching. Sources are encyclopedia
 * articles whose addresses were opened and checked when they were added;
 * `people` and `related` point only at pages that exist in the app.
 */

export type GlossCategory = 'ethics' | 'metaphysics' | 'religion' | 'self' | 'existentialism' | 'eastern' | 'method' | 'ancient'

export type GlossSource = { site: 'SEP' | 'IEP'; title: string; url: string }

export type GlossEntry = {
  category: GlossCategory
  /** "Detailed explanation" — what the idea says and how it works. */
  detail: Text[]
  /** "A simple example" — an everyday illustration. */
  example: Text
  /** "Origin and development". */
  history: Text[]
  /** "Why it matters". */
  significance: Text
  /** "Telling it apart" — the ideas it is most often confused with. */
  distinctions: { term: Text; text: Text }[]
  /** Other glossary concepts (ids). */
  related: string[]
  /** Philosophers with a page in the app (ids). */
  people: string[]
  sources: GlossSource[]
  /** Readings that disagree about the concept itself (only where a real interpretive debate exists). */
  interpretations?: { view: Text; text: Text }[]
  /** Learn › Schools pages the concept belongs to (LibSchool ids). */
  schools?: string[]
}

export const SEP = (title: string, slug: string): GlossSource => ({ site: 'SEP', title, url: `https://plato.stanford.edu/entries/${slug}/` })
export const IEP = (title: string, slug: string): GlossSource => ({ site: 'IEP', title, url: `https://iep.utm.edu/${slug}/` })
