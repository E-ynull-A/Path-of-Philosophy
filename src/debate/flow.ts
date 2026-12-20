import type { ChallengeStep } from '../progress'

/* The order of the five stages, shared by the page, the hub and the dashboard. */

/** The five stages, in order. */
export const STAGES = ['position', 'reason', 'other', 'rebut', 'reconsider'] as const
export type Stage = (typeof STAGES)[number]

/** Which of the five stages a saved step belongs to (1–5); the summary counts as stage 5. Older step names map onto the new five. */
export function stageNumber(step: ChallengeStep): number {
  switch (step) {
    case 'intro':
    case 'position':
      return 1
    case 'reason':
    case 'argument':
    case 'premises':
      return 2
    case 'other':
    case 'objection':
      return 3
    case 'rebut':
    case 'twist':
      return 4
    default:
      return 5
  }
}

/** The stage an unfinished run reopens at: drafts from the earlier flow have no stance and reopen at stage 1. */
export function draftStage(run: { step: ChallengeStep; stance?: string }): number {
  return run.stance ? stageNumber(run.step) : 1
}
