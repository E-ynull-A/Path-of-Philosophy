import type { QuestionId } from '../questionData'
import type { Text } from '../types'

/*
 * "Challenge my thinking" (Fikrimə meydan oxu).
 *
 * A challenge walks one person through one hard question:
 *   position → the best argument for it → which premise is weakest →
 *   is the argument valid? → the strongest objection → a reply (and its cost) →
 *   a twist case → reconsider → a reflection summary.
 *
 * Content rules (checked by `npm run check` where possible):
 *  - every position gets its strongest argument and its strongest objection;
 *  - every premise has a note saying how it is defended or attacked;
 *  - replies always state their cost — no reply is free;
 *  - names, works and dates are real; nothing is presented as a quotation
 *    unless it is one.
 */

export type ChallengeId = 'free-will' | 'harm' | 'self' | 'god'

export type Argument = {
  /** Deductive arguments are valid or invalid; inductive ones are strong or weak. */
  kind?: 'deductive' | 'inductive'
  /** Use the premises and conclusion of an argument in godData.ts. */
  godArg?: string
  premises?: Text[]
  conclusion?: Text
  /** One note per premise: how it is defended, and how it is attacked. */
  notes: Text[]
  /** Index of the premise the debate presses hardest. */
  contested: number
  /** Does the conclusion follow? Explained for this argument (hidden premises, form). */
  validity: Text
  /** Who formulated this version, and where. */
  source: Text
}

/** The four classic ways to answer an objection (taught in the reasoning lessons). */
export type ReplyMove = 'deny' | 'distinguish' | 'revise' | 'accept'

export type Reply = {
  id: string
  move: ReplyMove
  /** The reply, in the user's voice. */
  text: Text
  /** How philosophers have developed this reply. */
  explain: Text
  /** What you commit yourself to if you take it. */
  cost: Text
}

export type ChallengePosition = {
  id: string
  name: Text
  short: Text
  argument: Argument
  objection: { title: Text; text: Text; source: Text }
  replies: Reply[]
}

export type Twist = {
  title: Text
  text: Text
  question: Text
  options: { id: string; text: Text; note: Text }[]
  source?: Text
}

export type Reading = { work: Text; why: Text }

export type Challenge = {
  id: ChallengeId
  question: QuestionId
  title: Text
  short: Text
  intro: Text
  concepts: string[]
  positions: ChallengePosition[]
  twist: Twist
  /** The question a fair critic would still leave you with. */
  openQuestion: Text
  people: string[]
  experiments: string[]
  godArgs?: string[]
  reading: Reading[]
}

/** The three first answers to a challenge’s thesis (stage 1). */
export type Stance = 'agree' | 'disagree' | 'unsure'

/** How the user ends (stage 5). */
export type Verdict = 'changed' | 'kept' | 'undecided'

/** The strongest case against one stance (stage 3). */
export type Counter = {
  title: Text
  /** The argument itself. */
  text: Text
  /** The philosophical assumption it rests on — an assumption, not a settled fact. */
  principle: Text
  /** How it presses on the user’s stance — without saying the user is wrong. */
  pressure: Text
  source: Text
  /** Who is best known for it (shown beside the bust). */
  thinker: Text
}

/**
 * One stance. With `position`, the counter is that position’s objection
 * (title, text, source), and stage 4 offers its replies; `principle`,
 * `pressure` and `thinker` complete it. Without `position`, `counter` is given whole.
 */
export type StanceSide =
  | { position: string; principle: Text; pressure: Text; thinker: Text; counter?: undefined }
  | { position?: string; counter: Counter }

export type Debate = {
  thesis: Text
  context: Text
  stances: Record<Stance, StanceSide>
}
