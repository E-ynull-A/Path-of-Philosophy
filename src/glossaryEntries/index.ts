import { ethics } from './ethics'
import { nature } from './nature'
import { interpretations, schools } from './readings'
import { religion } from './religion'
import { schools as schoolEntries } from './schools'
import type { GlossEntry } from './types'

export type { GlossCategory, GlossEntry, GlossSource } from './types'

const base: Record<string, GlossEntry> = { ...ethics, ...schoolEntries, ...religion, ...nature }

/** Full study entries for the concepts shown in the Learn › Glossary tab, keyed by glossary id. */
export const glossEntries: Record<string, GlossEntry> = Object.fromEntries(
  Object.entries(base).map(([id, entry]) => [id, { ...entry, interpretations: interpretations[id], schools: schools[id] }]),
)
