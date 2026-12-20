import type { Text } from '../types'

/*
 * The study material of a reasoning lesson — the "textbook" part of the page,
 * kept apart from the practice items (reasoningData.ts) and from the
 * components that lay it out (LessonStudy.tsx). Every field is optional
 * except the overview, intro and summary: a lesson uses only the sections
 * that fit it.
 *
 * Examples are illustrations made up for teaching unless a field says
 * otherwise; nothing here quotes or cites anyone.
 */

/** A part of an example sentence and the job it does in the reasoning. */
export type Part = { role: 'conclusion' | 'premise' | 'hidden' | 'objection' | 'reply' | 'other'; label: Text; text: Text }

export type Side = {
  label: Text
  /** good: what the lesson teaches; bad: the weaker or mistaken form; neutral: neither. */
  tone: 'good' | 'bad' | 'neutral'
  quote: Text
  note: Text
  parts?: Part[]
}

export type Study = {
  /** One sentence for "Lesson overview": what the learner will be able to do. */
  overview: Text
  /** "What will we learn?" — why the skill matters, in a few paragraphs. */
  intro: Text[]
  /** "The main idea" — the central point, developed in prose. */
  idea: Text[]
  /** "Key concepts" — a precise definition, then what it means in practice. */
  concepts: { term: Text; def: Text; body: Text[]; example?: Text }[]
  /** "Compare two examples" — side by side, then what the comparison shows. */
  compare?: { title: Text; a: Side; b: Side; after: Text[] }
  /** "An everyday example" — an illustrative case worked through step by step. */
  real?: { title: Text; setting: Text; parts: Part[]; notes: Text[] }
  /** "Common mistakes" — each with a short example. */
  mistakes: { title: Text; body: Text; example?: Text }[]
  /** "Think and check" — sort short statements; the answer shows only after a choice. */
  check?: { prompt: Text; labels: { id: string; text: Text }[]; items: { id: string; text: Text; answer: string; why: Text }[] }
  /** "Lesson summary" — the points to keep. */
  summary: Text[]
  /** How this lesson leads into the next one. */
  next?: Text
}
