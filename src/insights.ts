import { getScene } from './engine'
import type { Choice, Insight, JournalEntry, Lang, Text } from './types'

/*
 * Display helpers for the insight cards (story and thought experiments).
 *
 * Saved games keep a copy of each insight in the journal. Content has been
 * corrected since (sources, attributions), so the UI always prefers the
 * current text from the scene data and falls back to the saved copy only if
 * the choice no longer exists. Scores and endings never depend on this.
 */

/** How philosopher labels in the story data read in each language. */
const NAMES: Record<string, Text> = {
  Aristotel: { az: 'Aristotel', en: 'Aristotle' },
  Budda: { az: 'Budda', en: 'The Buddha' },
  Sartre: { az: 'Sartr', en: 'Sartre' },
  Mill: { az: 'Mill', en: 'Mill' },
  Bentham: { az: 'Bentam', en: 'Bentham' },
  Kant: { az: 'Kant', en: 'Kant' },
  Epiktet: { az: 'Epiktet', en: 'Epictetus' },
  Kierkegaard: { az: 'Kyerkeqor', en: 'Kierkegaard' },
  'Mark Avreli': { az: 'Mark Avreli', en: 'Marcus Aurelius' },
  Camus: { az: 'Kamyu', en: 'Camus' },
  'Isaiah Berlin': { az: 'İsaya Berlin', en: 'Isaiah Berlin' },
  'Bentham / Mill': { az: 'Bentam və Mill', en: 'Bentham and Mill' },
  Hobbs: { az: 'Hobbs', en: 'Hobbes' },
  Heraklit: { az: 'Heraklit', en: 'Heraclitus' },
  Platon: { az: 'Platon', en: 'Plato' },
  'Platon (Glaukon)': { az: 'Platon — Glaukonun dili ilə', en: 'Plato — in Glaucon’s voice' },
  'Ekzistensial baxış': { az: 'Ekzistensial baxış', en: 'The existentialist view' },
  Nozik: { az: 'Robert Nozik', en: 'Robert Nozick' },
  'John Rawls': { az: 'Con Rouls', en: 'John Rawls' },
  'Kant / Rawls': { az: 'Kant və Rouls', en: 'Kant and Rawls' },
  'Peter Singer': { az: 'Piter Sinqer', en: 'Peter Singer' },
  Hierokl: { az: 'Hierokl', en: 'Hierocles' },
  Dhammapada: { az: '“Dhammapada”', en: 'The Dhammapada' },
  'Zen deyimi': { az: 'Zen deyimi', en: 'A Zen saying' },
  Xrisipp: { az: 'Xrisipp', en: 'Chrysippus' },
  Şantideva: { az: 'Şantideva', en: 'Shantideva' },
  Beauvoir: { az: 'Simona de Bovuar', en: 'Simone de Beauvoir' },
}

export function displayName(raw: string, lang: Lang): string {
  return NAMES[raw]?.[lang] ?? raw
}

export function choiceOf(entry: Pick<JournalEntry, 'sceneId' | 'choiceId'>): Choice | undefined {
  return getScene(entry.sceneId)?.choices.find((choice) => choice.id === entry.choiceId)
}

/** The current version of a saved insight. */
export function freshInsight(entry: JournalEntry): Insight {
  return choiceOf(entry)?.insight ?? entry.insight
}
