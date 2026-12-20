import type { Text } from '../types'

/** Azerbaijani first, English second — every visible string has both. */
export const T = (az: string, en: string): Text => ({ az, en })

/** The day the online sources of these profiles were consulted. */
export const ACCESSED = '2026-11-02'
