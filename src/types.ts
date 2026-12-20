export type Lang = 'az' | 'en'

export type School =
  | 'stoic'
  | 'utilitarian'
  | 'kantian'
  | 'existential'
  | 'virtue'
  | 'buddhist'

export type Mode = 'main' | 'problems'

export type Text = { az: string; en: string }

export type Weights = Partial<Record<School, number>>

export type Insight = {
  /** The school this choice is shown under; also breaks ties in the ending (see engine.ts). */
  school: School
  philosopher: string
  quote: Text
  /**
   * How `quote` relates to the source:
   *  - 'quote'      an authentic quotation (in translation);
   *  - 'paraphrase' a close paraphrase of a real passage;
   *  - 'summary'    our own short statement of the idea — not a quotation.
   */
  kind?: 'quote' | 'paraphrase' | 'summary'
  /** Work and passage the idea comes from. */
  source?: Text
  /** The thinker's own tradition, when it differs from `school` (shown instead of the school label). */
  tradition?: Text
  explain: Text
  /** Optional question for the reader to keep thinking about. */
  think?: Text
}

export type Choice = {
  id: string
  text: Text
  next: string
  weights: Weights
  insight: Insight
  echo: Text
  skipInsight?: boolean
  /** Offered only if one of these choices (ids) was picked earlier on this road. */
  when?: string[]
  /** Not offered if one of these choices (ids) was picked earlier. */
  unless?: string[]
}

/**
 * A line that appears in a scene only if one of `when` (choice ids) was picked earlier
 * (and, if given, also one of `also`, and none of `unless`).
 */
export type Memory = {
  when: string[]
  also?: string[]
  unless?: string[]
  /** Where the line goes: in front of the scene text (default) or after it. */
  at?: 'start' | 'end'
  text: Text
}

export type Scene = {
  id: string
  chapter: Text
  title: Text
  body: Text
  /** Chapter number in the main story (1–7), for the progress dots. */
  step?: number
  /** Key of an illustration in src/art.tsx */
  image?: string
  memory?: Memory[]
  /** Set by the engine: the memory lines this player earned, before and after the body. */
  recall?: { before: Text[]; after: Text[] }
  prompt?: Text
  choices: Choice[]
}

export type JournalEntry = {
  sceneId: string
  choiceId: string
  insight: Insight
  echo: Text
}

export type GameState = {
  mode: Mode
  sceneId: string
  scores: Record<School, number>
  journal: JournalEntry[]
  lastEcho: Text | null
  pendingInsight: { insight: Insight; echo: Text; next: string } | null
  solvedProblems: string[]
  /** Earlier states, for undo. Never nested. */
  history: Snapshot[]
}

export type Snapshot = Omit<GameState, 'history'>

export type Ending = {
  id: string
  school: School | 'fractured'
  title: Text
  body: Text
  /** A question to keep thinking about after the road ends. */
  question: Text
  reading: { work: Text; why: Text }[]
}

export type ProblemMeta = {
  id: string
  title: Text
  teaser: Text
}
