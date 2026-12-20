import { rivals, SCHOOLS } from './engine'
import { choiceOf } from './insights'
import type { Choice, JournalEntry, School } from './types'

/*
 * The after-story reflection. Everything here is read from the recorded
 * choices — nothing is guessed about the player. Wording in the UI stays
 * careful: a few choices show a tendency in this story, not who someone is.
 */

/** The school a single choice leans towards most (first one on a tie, in SCHOOLS order). */
export function leanOf(choice: Choice | undefined): School | null {
  if (!choice) return null
  let best: School | null = null
  for (const school of SCHOOLS) {
    const weight = choice.weights[school] ?? 0
    if (weight > 0 && (best === null || weight > (choice.weights[best] ?? 0))) best = school
  }
  return best
}

export type Moment = { entry: JournalEntry; choice: Choice; school: School }

/**
 * One or two recorded moments where the ending's tendency showed most clearly.
 * For the "cracked mirror" ending: one moment from each side of the strongest rival pair.
 */
export function momentsFor(
  ending: School | 'fractured',
  journal: JournalEntry[],
  scores: Record<School, number>,
): Moment[] {
  const made = journal
    .map((entry) => ({ entry, choice: choiceOf(entry) }))
    .filter((item): item is { entry: JournalEntry; choice: Choice } => !!item.choice)
  const strongestFor = (school: School, from: typeof made) => {
    let best: (typeof made)[number] | undefined
    for (const item of from) {
      const weight = item.choice.weights[school] ?? 0
      // Later moments win ties: they are closer to where the road finished.
      if (weight > 0 && (!best || weight >= (best.choice.weights[school] ?? 0))) best = item
    }
    return best
  }
  if (ending === 'fractured') {
    const pair = [...rivals].sort((x, y) => Math.min(scores[y[0]], scores[y[1]]) - Math.min(scores[x[0]], scores[x[1]]))[0]
    if (!pair) return []
    const out: Moment[] = []
    for (const school of pair) {
      const item = strongestFor(school, made.filter((m) => !out.some((o) => o.entry === m.entry)))
      if (item) out.push({ ...item, school })
    }
    return out
  }
  const strong = made.filter((item) => (item.choice.weights[ending] ?? 0) >= 2)
  const pool = strong.length ? strong : made.filter((item) => (item.choice.weights[ending] ?? 0) > 0)
  if (pool.length === 0) return []
  const first = pool[0]
  const last = pool[pool.length - 1]
  return (first === last ? [first] : [first, last]).map((item) => ({ ...item, school: ending }))
}

export type Reflection = {
  /** The answer to the opening question, and the school it leaned to. */
  start?: { choice: Choice; school: School | null }
  /** The final community decision, and the school it leaned to. */
  final?: { choice: Choice; school: School | null }
  /** The leading school over everything *before* the final decision. */
  before: School | null
}

export function reflectionOf(journal: JournalEntry[]): Reflection {
  const first = journal[0]
  const last = journal[journal.length - 1]
  const startChoice = first ? choiceOf(first) : undefined
  const finalChoice = last && last !== first ? choiceOf(last) : undefined
  const totals = Object.fromEntries(SCHOOLS.map((school) => [school, 0])) as Record<School, number>
  let lastLean: School | null = null
  for (const entry of journal.slice(0, -1)) {
    const choice = choiceOf(entry)
    if (!choice) continue
    for (const school of SCHOOLS) totals[school] += choice.weights[school] ?? 0
    lastLean = entry.insight.school
  }
  const top = Math.max(...SCHOOLS.map((school) => totals[school]))
  const tied = SCHOOLS.filter((school) => totals[school] === top && top > 0)
  const before = tied.length === 0 ? null : tied.length === 1 ? tied[0] : (tied.find((s) => s === lastLean) ?? tied[0])
  return {
    start: startChoice ? { choice: startChoice, school: leanOf(startChoice) } : undefined,
    final: finalChoice ? { choice: finalChoice, school: leanOf(finalChoice) } : undefined,
    before,
  }
}
