import type { Inquiry } from '../types'
import { argumentsList, objections } from './arguments'
import { history } from './history'
import { concepts, intro, overview, summary } from './overview'
import { positions } from './positions'
import { debates, experiments, science, thinkers } from './rest'
import { sources } from './sources'

/** “Azadammı?” — the reference topic, researched in full. */
export const inquiry: Inquiry = {
  id: 'freedom',
  researched: true,
  intro,
  summary,
  overview,
  history,
  positions,
  arguments: argumentsList,
  objections,
  thinkers,
  experiments,
  science,
  debates,
  concepts,
  sources,
  reading: ['sep-freewill', 'strawson-62', 'frankfurt-69', 'vaninwagen', 'kane-96', 'pereboom-01'],
}
