import { noteLocalChange } from './account'
import type { ChallengeId } from './challenges/types'

/*
 * Progress for the reasoning features ("Challenge my thinking" and the
 * reasoning lessons). Kept under its own key so the story save
 * (path-of-philosophy:v3) is never touched or migrated by these features.
 *
 * Everything stays in this browser. Nothing is sent anywhere.
 */

/**
 * The five stages are position → reason → other → rebut → reconsider, then the summary.
 * 'argument' | 'premises' | 'objection' | 'twist' belong to the earlier seven-step flow:
 * they can still be found in older saves and are mapped onto the five stages when a draft is resumed.
 */
export type ChallengeStep =
  | 'intro'
  | 'position'
  | 'reason'
  | 'other'
  | 'rebut'
  | 'reconsider'
  | 'summary'
  | 'argument'
  | 'premises'
  | 'objection'
  | 'twist'

/** One walk through a challenge — saved while in progress, and kept when finished. */
export type ChallengeRun = {
  id: ChallengeId
  step: ChallengeStep
  startedAt: number
  finishedAt?: number
  position?: string
  confidence?: number
  /** The user's own reason, in their words (optional). */
  why?: string
  /** Answer to "if the premises were true, would the conclusion have to be?" */
  validity?: 'must' | 'likely' | 'not'
  weakest?: number
  /** Replies the user looked at, in order; the last one is their answer. */
  replies?: string[]
  /** Did the user accept the cost of their last reply? */
  acceptedCost?: boolean
  twist?: string
  finalPosition?: string
  finalConfidence?: number
  finalWhy?: string
  /** Stage 1: agree / disagree / unsure with the challenge's thesis. */
  stance?: 'agree' | 'disagree' | 'unsure'
  /** Stage 4: the user's answer to the counter-argument, in their words (optional). */
  rebuttal?: string
  /** Stage 5: changed / kept / still undecided. */
  verdict?: 'changed' | 'kept' | 'undecided'
  /** Stage 5: the stance the user ends with. */
  finalStance?: 'agree' | 'disagree' | 'unsure'
}

/** A checked answer to one practice item (reasoning lessons). */
export type ItemResponse = {
  /** single: option id · multi: option ids · match: row id → label id · build: the learner's own text */
  value: string | string[] | Record<string, string>
  /** Result of the latest check. Absent for self-assessed (build) items and for revealed solutions. */
  correct?: boolean
  /** Result of the very first check — kept when the learner reconsiders. */
  firstCorrect?: boolean
  /** How many times the answer was checked. */
  tries: number
  /** The hint was opened before answering. */
  hint?: boolean
  /** The learner asked to see the solution instead of answering. */
  revealed?: boolean
  /** build: indexes of the self-check items the learner ticked. */
  checks?: number[]
}

export type LessonProgress = {
  /**
   * item id → chosen option id. The original (single-choice only) format;
   * still read for items that kept their id and options, never written again.
   */
  answers: Record<string, string>
  /** Set once every item has been answered at least once. Kept after a reset (it marks a completion). */
  done?: boolean
  /** item id → checked answer (current format). */
  responses?: Record<string, ItemResponse>
  /** The item the learner was on, so the lesson reopens there. */
  current?: string
}

export type Progress = {
  version: 1
  /** The run in progress for each challenge, if any. */
  drafts: Partial<Record<ChallengeId, ChallengeRun>>
  /** Finished runs, newest last (at most MAX_RUNS per challenge). */
  runs: Partial<Record<ChallengeId, ChallengeRun[]>>
  lessons: Record<string, LessonProgress>
  /** Big-question pages the user has opened (ids). Added later; older saves simply lack it. */
  visited?: string[]
  /** Journey: steps ever completed (e.g. "exp:p-cave", "story"). Kept even if a game is restarted. */
  steps?: string[]
  /** Journey: chapter id → when it was completed. */
  completed?: Record<string, number>
  /** Journey: completed chapters whose ending the user has opened. */
  seenEndings?: string[]
  /** The user's own written reflections. */
  notes?: Note[]
  /** Unsaved text in a reflection box, by chapter id (or "free"), so nothing typed is lost. */
  noteDrafts?: Record<string, string>
  /**
   * Content pages ever opened, as item keys ("person:avicenna", "school:stoic"…).
   * Added with the dashboard; older saves simply lack it. Used for "explored" counts.
   */
  seen?: string[]
  /** The most recently opened content pages, newest first (at most MAX_RECENT). */
  recent?: Stamp[]
  /** Pages the learner saved with ☆, newest first. */
  saved?: Stamp[]
  /**
   * Long reading pages (school articles): page key → the section the reader
   * last reached, so "Continue reading" can return there. A place, not a score.
   */
  reading?: Record<string, string>
}

/** An item key with the moment it was recorded. */
export type Stamp = { key: string; at: number }

export type Note = {
  id: string
  /** Chapter the note answers, if any. */
  chapter?: string
  /** The question the note answers, copied when it was written. */
  prompt?: { az: string; en: string }
  text: string
  createdAt: number
}

const KEY = 'path-of-philosophy:thinking:v1'
const MAX_RUNS = 10
const MAX_RECENT = 12
const MAX_SAVED = 200
export const MAX_TEXT = 600

export function emptyProgress(): Progress {
  return { version: 1, drafts: {}, runs: {}, lessons: {} }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function stamps(value: unknown): Stamp[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  return value.filter((item): item is Stamp => {
    if (!isObject(item) || typeof item.key !== 'string' || typeof item.at !== 'number' || seen.has(item.key)) return false
    seen.add(item.key)
    return true
  })
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyProgress()
    const data: unknown = JSON.parse(raw)
    if (!isObject(data) || data.version !== 1) return emptyProgress()
    return {
      version: 1,
      drafts: isObject(data.drafts) ? (data.drafts as Progress['drafts']) : {},
      runs: isObject(data.runs) ? (data.runs as Progress['runs']) : {},
      lessons: isObject(data.lessons) ? (data.lessons as Progress['lessons']) : {},
      visited: strings(data.visited),
      steps: strings(data.steps),
      completed: isObject(data.completed)
        ? Object.fromEntries(Object.entries(data.completed).filter((entry): entry is [string, number] => typeof entry[1] === 'number'))
        : {},
      seenEndings: strings(data.seenEndings),
      notes: Array.isArray(data.notes)
        ? data.notes.filter(
            (note): note is Note =>
              isObject(note) && typeof note.id === 'string' && typeof note.text === 'string' && typeof note.createdAt === 'number',
          )
        : [],
      noteDrafts: isObject(data.noteDrafts)
        ? Object.fromEntries(Object.entries(data.noteDrafts).filter((entry): entry is [string, string] => typeof entry[1] === 'string'))
        : {},
      seen: strings(data.seen),
      recent: stamps(data.recent).slice(0, MAX_RECENT),
      saved: stamps(data.saved).slice(0, MAX_SAVED),
      reading: isObject(data.reading)
        ? Object.fromEntries(Object.entries(data.reading).filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].length <= 80))
        : {},
    }
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress))
    noteLocalChange()
  } catch {
    // Private mode or blocked storage: everything still works for this visit.
  }
}

export function withDraft(progress: Progress, run: ChallengeRun): Progress {
  return { ...progress, drafts: { ...progress.drafts, [run.id]: run } }
}

export function withoutDraft(progress: Progress, id: ChallengeId): Progress {
  const drafts = { ...progress.drafts }
  delete drafts[id]
  return { ...progress, drafts }
}

/** Moves a finished run from drafts into the history. */
export function withFinished(progress: Progress, run: ChallengeRun): Progress {
  const previous = progress.runs[run.id] ?? []
  const runs = { ...progress.runs, [run.id]: [...previous, run].slice(-MAX_RUNS) }
  return withoutDraft({ ...progress, runs }, run.id)
}

export function withVisit(progress: Progress, id: string): Progress {
  const visited = progress.visited ?? []
  return visited.includes(id) ? progress : { ...progress, visited: [...visited, id] }
}

export function withLesson(progress: Progress, id: string, lesson: LessonProgress): Progress {
  return { ...progress, lessons: { ...progress.lessons, [id]: lesson } }
}

/** Adds journey steps; returns the same object when nothing is new (so React can skip the update). */
export function withSteps(progress: Progress, keys: string[]): Progress {
  const have = new Set(progress.steps ?? [])
  const fresh = keys.filter((key) => !have.has(key))
  return fresh.length ? { ...progress, steps: [...(progress.steps ?? []), ...fresh] } : progress
}

export function withCompleted(progress: Progress, ids: string[], now = Date.now()): Progress {
  const done = progress.completed ?? {}
  const fresh = ids.filter((id) => !(id in done))
  if (!fresh.length) return progress
  return { ...progress, completed: { ...done, ...Object.fromEntries(fresh.map((id) => [id, now])) } }
}

export function withSeenEnding(progress: Progress, id: string): Progress {
  const seen = progress.seenEndings ?? []
  return seen.includes(id) ? progress : { ...progress, seenEndings: [...seen, id] }
}

export function withNote(progress: Progress, note: Note, draftKey?: string): Progress {
  const drafts = { ...(progress.noteDrafts ?? {}) }
  if (draftKey) delete drafts[draftKey]
  return { ...progress, notes: [...(progress.notes ?? []), note], noteDrafts: drafts }
}

export function withoutNote(progress: Progress, id: string): Progress {
  return { ...progress, notes: (progress.notes ?? []).filter((note) => note.id !== id) }
}

export function withDraftNote(progress: Progress, key: string, text: string): Progress {
  const drafts = { ...(progress.noteDrafts ?? {}) }
  if (text.trim()) drafts[key] = text.slice(0, NOTE_MAX)
  else delete drafts[key]
  return { ...progress, noteDrafts: drafts }
}

export const NOTE_MAX = 2000

/** Records that a content page was opened (for "recent" and "explored"). Same object back if nothing changes. */
export function withOpened(progress: Progress, key: string, now = Date.now()): Progress {
  const recent = progress.recent ?? []
  const seen = progress.seen ?? []
  if (recent[0]?.key === key && seen.includes(key)) return progress
  return {
    ...progress,
    seen: seen.includes(key) ? seen : [...seen, key],
    recent: [{ key, at: now }, ...recent.filter((item) => item.key !== key)].slice(0, MAX_RECENT),
  }
}

/** Clears the "recently opened" list (the explored counts stay). */
export function withoutRecent(progress: Progress): Progress {
  return { ...progress, recent: [] }
}

export function isSaved(progress: Progress, key: string): boolean {
  return (progress.saved ?? []).some((item) => item.key === key)
}

/** Saves or un-saves a page. */
export function withSavedToggled(progress: Progress, key: string, now = Date.now()): Progress {
  const saved = progress.saved ?? []
  return isSaved(progress, key)
    ? { ...progress, saved: saved.filter((item) => item.key !== key) }
    : { ...progress, saved: [{ key, at: now }, ...saved].slice(0, MAX_SAVED) }
}

/** Remembers where the reader is in a long page. Same object back if nothing changes. */
export function withReading(progress: Progress, key: string, section: string): Progress {
  if (progress.reading?.[key] === section) return progress
  return { ...progress, reading: { ...(progress.reading ?? {}), [key]: section } }
}
