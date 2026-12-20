import { createContext, useContext } from 'react'
import type { Progress } from './progress'

/*
 * The reasoning-progress store (progress.ts), shared through context so small
 * controls deep in a page — the ☆ save button — need no props threaded down.
 * App provides it; pages that already take progress as props keep doing so.
 */

export type ProgressStore = {
  progress: Progress
  setProgress: (update: (progress: Progress) => Progress) => void
}

export const ProgressContext = createContext<ProgressStore | null>(null)

export function useProgressStore(): ProgressStore | null {
  return useContext(ProgressContext)
}
