import { useSyncExternalStore } from 'react'
import { MAX_COMPARE } from './atlasData'
import { findPhilosopher, findSchool } from './libraryData'

/*
 * What is picked for comparison (at most three): philosophers in the atlas,
 * schools on the Schools tab. A per-browser convenience kept in localStorage —
 * like a remembered filter, not progress — so the tray is still there after
 * visiting another page. Guarded: a private window or blocked storage simply
 * starts empty and keeps the choice for this visit only.
 */

function selection(key: string, exists: (id: string) => boolean) {
  const EVENT = `pp-compare:${key}`
  let cache: string[] = []
  let cacheRaw: string | null | undefined
  let memory: string[] = []
  let storageWorks = true

  const clean = (value: unknown): string[] => {
    if (!Array.isArray(value)) return []
    const ids = value.filter((id): id is string => typeof id === 'string' && exists(id))
    return [...new Set(ids)].slice(0, MAX_COMPARE)
  }

  function snapshot(): string[] {
    if (!storageWorks) return memory
    let raw: string | null
    try {
      raw = localStorage.getItem(key)
    } catch {
      storageWorks = false
      return memory
    }
    if (raw === cacheRaw) return cache
    cacheRaw = raw
    try {
      cache = clean(raw ? JSON.parse(raw) : [])
    } catch {
      cache = []
    }
    return cache
  }

  function set(ids: string[]) {
    memory = clean(ids)
    try {
      localStorage.setItem(key, JSON.stringify(memory))
    } catch {
      storageWorks = false
    }
    window.dispatchEvent(new Event(EVENT))
  }

  function subscribe(onChange: () => void) {
    window.addEventListener(EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }

  const useSelection = () => useSyncExternalStore(subscribe, snapshot, () => [])
  return { set, useSelection }
}

const people = selection('path-of-philosophy:compare:v1', (id) => !!findPhilosopher(id))
const schools = selection('path-of-philosophy:compare-schools:v1', (id) => !!findSchool(id))

export const setCompare = people.set
export const useCompare = people.useSelection
export const setSchoolCompare = schools.set
export const useSchoolCompare = schools.useSelection

export function toggleCompare(current: string[], id: string): string[] {
  if (current.includes(id)) return current.filter((x) => x !== id)
  return current.length >= MAX_COMPARE ? current : [...current, id]
}
