import { counterFor, debateFor, type Challenge, type Stance } from '../challenges'
import { ch, dc, t } from '../copy'
import type { ChallengeRun } from '../progress'
import type { Lang } from '../types'

/** The stance the user ends with, as far as stage 5 has settled it. */
export function finalOf(run: ChallengeRun): Stance | undefined {
  if (run.finalStance) return run.finalStance
  if (run.verdict === 'kept') return run.stance
  if (run.verdict === 'undecided') return 'unsure'
  return undefined
}

/** The reflection as plain text, for copying. */
export function reflectionText(challenge: Challenge, run: ChallengeRun, lang: Lang): string {
  const stance = run.stance
  const final = finalOf(run)
  const counter = stance ? counterFor(challenge, stance) : undefined
  const lines = [`${t(lang, ch.title)} — ${t(lang, challenge.title)}`, `“${t(lang, debateFor(challenge.id).thesis)}”`, '']
  lines.push(`${t(lang, dc.initial)}: ${stance ? t(lang, dc.stance[stance]) : '—'}`)
  lines.push(`${t(lang, dc.final)}: ${final ? t(lang, dc.stance[final]) : '—'}${run.verdict ? ` (${t(lang, dc.verdict[run.verdict])})` : ''}`)
  if (run.why?.trim()) lines.push(`${t(lang, dc.mainReason)}: “${run.why.trim()}”`)
  if (counter) lines.push(`${t(lang, dc.strongest)}: ${t(lang, counter.title)} — ${t(lang, counter.source)}`)
  if (run.rebuttal?.trim()) lines.push(`${t(lang, dc.yourResponse)}: “${run.rebuttal.trim()}”`)
  if (run.finalWhy?.trim()) lines.push(`${t(lang, dc.finalThoughts)}: “${run.finalWhy.trim()}”`)
  lines.push('', `${t(lang, ch.openLabel)}: ${t(lang, challenge.openQuestion)}`)
  return lines.join('\n')
}
