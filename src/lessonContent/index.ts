import type { LessonId } from '../reasoningData'
import { argument } from './argument'
import { assumptions } from './assumptions'
import { counterexamples } from './counterexamples'
import { objections } from './objections'
import { structure } from './structure'
import type { Study } from './types'
import { validity } from './validity'

/** Study material by lesson (every lesson has one; the type allows a lesson without, which then keeps its short explanation). */
export const studies: Partial<Record<LessonId, Study>> = {
  argument,
  structure,
  validity,
  assumptions,
  counterexamples,
  objections,
}

export type { Study } from './types'
