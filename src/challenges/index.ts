import { args as godArgs } from '../godData'
import type { Text } from '../types'
import { freeWill } from './freeWill'
import { godQuestion } from './godQuestion'
import { harm } from './harm'
import { self } from './self'
import { debates } from './debates'
import type { Argument, Challenge, ChallengeId, ChallengePosition, Counter, Debate, Stance } from './types'

export type { Challenge, ChallengeId, ChallengePosition, Counter, Debate, Reply, ReplyMove, Stance, Twist, Verdict } from './types'

/** In the order they are offered. */
export const challenges: Challenge[] = [freeWill, harm, self, godQuestion]

export function findChallenge(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id)
}

export function isChallengeId(id: string): id is ChallengeId {
  return challenges.some((c) => c.id === id)
}

export type ResolvedArgument = {
  kind: 'deductive' | 'inductive'
  premises: Text[]
  conclusion: Text
  notes: Text[]
  contested: number
  validity: Text
  source: Text
  /** Set when the argument is shared with the God section. */
  godArg?: string
}

/** Fills in premises and conclusion from godData when the argument points there. */
export function resolveArgument(a: Argument): ResolvedArgument {
  const g = a.godArg ? godArgs.find((x) => x.id === a.godArg) : undefined
  return {
    kind: a.kind ?? 'deductive',
    premises: a.premises ?? g?.steps ?? [],
    conclusion: a.conclusion ?? g?.conclusion ?? { az: '', en: '' },
    notes: a.notes,
    contested: a.contested,
    validity: a.validity,
    source: a.source,
    godArg: a.godArg,
  }
}

/** Challenges that touch a philosopher, a thought experiment or a God argument. */
export function challengesFor(kind: 'people' | 'experiments' | 'godArgs', id: string): Challenge[] {
  return challenges.filter((c) => (c[kind] ?? []).includes(id))
}

export function debateFor(id: ChallengeId): Debate {
  return debates[id]
}

/** The position a stance stands for, if any (its replies are offered in stage 4). */
export function stancePosition(challenge: Challenge, stance: Stance): ChallengePosition | undefined {
  const side = debates[challenge.id].stances[stance]
  return side.position ? challenge.positions.find((p) => p.id === side.position) : undefined
}

/** The strongest case against a stance, filled in from the position’s objection where the stance has one. */
export function counterFor(challenge: Challenge, stance: Stance): Counter {
  const side = debates[challenge.id].stances[stance]
  if (side.counter) return side.counter
  const position = challenge.positions.find((p) => p.id === side.position)
  if (!position) throw new Error(`debate ${challenge.id}/${stance}: unknown position ${side.position}`)
  return {
    title: position.objection.title,
    text: position.objection.text,
    source: position.objection.source,
    principle: side.principle,
    pressure: side.pressure,
    thinker: side.thinker,
  }
}
