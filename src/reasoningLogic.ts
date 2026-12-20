import type { ItemResponse, LessonProgress, Progress } from './progress'
import type { Lesson, PracticeItem } from './reasoningData'

/*
 * Checking and reading answers to the reasoning practice items.
 * Kept apart from the components so the checks can be tested on their own
 * (scripts/check-story.mjs) and so stored data is never trusted blindly.
 */

export type Value = ItemResponse['value']

// ───────────────────────────────────────── answers

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x))

export function isRecord(value: unknown): value is Record<string, string> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

/** Is the learner's (unchecked) answer complete enough to check? */
export function ready(item: PracticeItem, value: Value | undefined): boolean {
  if (item.kind === 'build') return true
  if (value === undefined) return false
  switch (item.kind) {
    case 'single':
      return typeof value === 'string' && item.options.some((option) => option.id === value)
    case 'multi':
      return Array.isArray(value) && value.length > 0
    case 'match':
      return isRecord(value) && item.rows.every((row) => item.labels.some((label) => label.id === value[row.id]))
  }
}

export function grade(item: PracticeItem, value: Value): boolean | undefined {
  switch (item.kind) {
    case 'single':
      return value === item.answer
    case 'multi':
      return Array.isArray(value) && sameSet(value, item.answers)
    case 'match':
      return isRecord(value) && item.rows.every((row) => value[row.id] === row.answer)
    case 'build':
      return undefined
  }
}

/** A stored response that still fits the item (old or corrupt data is dropped, never shown wrongly). */
function validResponse(item: PracticeItem, response: unknown): ItemResponse | undefined {
  if (!response || typeof response !== 'object') return undefined
  const r = response as ItemResponse
  if (typeof r.tries !== 'number') return undefined
  if (r.revealed && r.tries === 0) return r
  if (item.kind === 'build') return typeof r.value === 'string' ? r : undefined
  if (!ready(item, r.value)) return undefined
  // recompute instead of trusting what was stored
  return { ...r, correct: grade(item, r.value) }
}

/**
 * The learner's responses for a lesson. Answers saved by the earlier
 * single-choice version are carried over when the item kept its id and the
 * chosen option still exists.
 */
export function responsesOf(lesson: Lesson, lp?: LessonProgress): Record<string, ItemResponse> {
  const out: Record<string, ItemResponse> = {}
  const stored = lp?.responses ?? {}
  const legacy = lp?.answers ?? {}
  for (const item of lesson.items) {
    const current = validResponse(item, stored[item.id])
    if (current) {
      out[item.id] = current
      continue
    }
    const old = legacy[item.id]
    if (item.kind === 'single' && typeof old === 'string' && item.options.some((option) => option.id === old)) {
      const correct = old === item.answer
      out[item.id] = { value: old, correct, firstCorrect: correct, tries: 1 }
    }
  }
  return out
}

export function lessonStatus(lesson: Lesson, progress: Progress) {
  const lp = progress.lessons[lesson.id]
  const responses = responsesOf(lesson, lp)
  const answered = lesson.items.filter((item) => responses[item.id]).length
  return { responses, answered, total: lesson.items.length, complete: answered === lesson.items.length, earlier: !!lp?.done }
}

export type Status = 'first' | 'later' | 'open' | 'shown' | 'self' | 'none'

export function statusOf(item: PracticeItem, response?: ItemResponse): Status {
  if (!response) return 'none'
  if (item.kind === 'build') return 'self'
  if (response.correct && response.firstCorrect) return 'first'
  if (response.correct) return 'later'
  if (response.revealed) return 'shown'
  return 'open'
}


/**
 * The lesson the learner is studying now: one with answers but not finished.
 * If there are several, the one opened most recently (from progress.recent);
 * otherwise the first in order. None when nothing is in progress — no lesson
 * is marked current just to have one.
 */
export function currentLesson(lessonList: Lesson[], progress: Progress): Lesson | undefined {
  const going = lessonList.filter((lesson) => {
    const s = lessonStatus(lesson, progress)
    return s.answered > 0 && !s.complete
  })
  if (going.length < 2) return going[0]
  const opened = (lesson: Lesson) => progress.recent?.find((stamp) => stamp.key === `lesson:${lesson.id}`)?.at ?? 0
  return going.reduce((best, lesson) => (opened(lesson) > opened(best) ? lesson : best))
}
