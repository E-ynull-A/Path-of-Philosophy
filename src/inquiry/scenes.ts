import { problemScenes } from '../problems'
import { T } from '../profiles/text'
import type { ExperimentEntry } from './types'

/** A thought experiment of the app, with its own answers and their explanations. */
export function experimentOf(id: string): ExperimentEntry | undefined {
  const scene = problemScenes.find((s) => s.id === id)
  if (!scene || !scene.prompt) return undefined
  const strip = (s: string) => s.replace(/^(Sual|Question):\s*/u, '')
  return {
    id,
    title: scene.title ?? T(id, id),
    origin: scene.chapter ?? T('', ''),
    scenario: scene.body.az.split('\n\n').map((az, i) => T(az, scene.body.en.split('\n\n')[i] ?? '')),
    question: T(strip(scene.prompt.az), strip(scene.prompt.en)),
    options: (scene.choices ?? []).map((c) => ({ id: c.id, label: c.text, analysis: c.insight?.explain ?? T('', '') })),
    scene: id,
  }
}

/** The same scene for a researched topic, with the topic's own notes and sources added. */
export function sceneWith(id: string, extra: Partial<ExperimentEntry>): ExperimentEntry {
  const base = experimentOf(id)
  if (!base) throw new Error(`no thought-experiment scene "${id}"`)
  return { ...base, ...extra }
}
