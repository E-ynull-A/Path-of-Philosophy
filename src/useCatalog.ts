import { useEffect, useState } from 'react'

type Catalog = typeof import('./catalog')

let cached: Catalog | null = null
let pending: Promise<Catalog> | null = null

/** Loads the content catalog (search, recent, saved) on first use; null until it arrives. */
export function useCatalog(): Catalog | null {
  const [catalog, setCatalog] = useState<Catalog | null>(cached)
  useEffect(() => {
    if (cached) return
    let alive = true
    pending ??= import('./catalog').then((module) => (cached = module))
    pending.then((module) => alive && setCatalog(module)).catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])
  return catalog
}
