/*
 * Optional accounts: the browser's saved progress, kept in step with the
 * signed-in user's copy on the server (worker/index.ts).
 *
 * The app keeps working exactly as before from localStorage; this module only
 * copies those few keys up after a change and, on sign-in, brings the account's
 * copy down. When the two sides differ and neither is clearly newer, the
 * person chooses which to keep — nothing is overwritten silently.
 */

/** The localStorage keys that hold a person's own progress (and nothing else). */
export const SYNC_KEYS = ['path-of-philosophy:thinking:v1', 'path-of-philosophy:v3', 'path-of-philosophy:god-votes'] as const

const META_KEY = 'path-of-philosophy:account-sync'
const FLAG_KEY = 'path-of-philosophy:signin-flag'
const PUSH_DELAY = 2500

export type Snapshot = Partial<Record<string, string>>
export type AccountUser = { name: string; email: string }
export type SyncStatus = 'idle' | 'saving' | 'saved' | 'offline' | 'conflict'
export type AccountState = {
  /** false when the site runs without the server (e.g. a static copy): the account control is hidden. */
  available: boolean
  user: AccountUser | null
  status: SyncStatus
  conflict: { server: Snapshot; revision: number; updatedAt: number } | null
}

type Meta = { email: string; revision: number; hash: string }

let state: AccountState = { available: false, user: null, status: 'idle', conflict: null }
const listeners = new Set<() => void>()
let timer: ReturnType<typeof setTimeout> | undefined
let pushing = false

export function getAccountState(): AccountState {
  return state
}

export function subscribeAccount(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function set(patch: Partial<AccountState>) {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

// ───────────────────────────────────────── local snapshot

function readSnapshot(): Snapshot {
  const snapshot: Snapshot = {}
  try {
    for (const key of SYNC_KEYS) {
      const value = localStorage.getItem(key)
      if (value !== null) snapshot[key] = value
    }
  } catch {
    // storage blocked: nothing to sync
  }
  return snapshot
}

function isEmpty(snapshot: Snapshot | null | undefined): boolean {
  return !snapshot || Object.keys(snapshot).length === 0
}

/** True when a value holds nothing a person made: no keys, or only empty lists, maps and the version/language fields. */
function blankValue(value: unknown): boolean {
  if (value === null || value === undefined || value === '' || value === 0 || value === false) return true
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object')
    return Object.entries(value as Record<string, unknown>).every(([key, inner]) => key === 'version' || key === 'lang' || blankValue(inner))
  return false
}

/** A browser that has only opened the site (language chosen, nothing done yet) counts as blank. */
function isBlank(snapshot: Snapshot): boolean {
  return Object.values(snapshot).every((raw) => {
    try {
      return blankValue(JSON.parse(raw ?? 'null'))
    } catch {
      return false
    }
  })
}

/** A stable fingerprint of a snapshot (FNV-1a over its sorted entries). */
function fingerprint(snapshot: Snapshot): string {
  let hash = 0x811c9dc5
  for (const key of Object.keys(snapshot).sort()) {
    const text = `${key}\u0000${snapshot[key]}\u0001`
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i)
      hash = Math.imul(hash, 0x01000193) >>> 0
    }
  }
  return hash.toString(16)
}

function readMeta(): Meta | null {
  try {
    const data = JSON.parse(localStorage.getItem(META_KEY) ?? 'null') as Meta | null
    return data && typeof data.email === 'string' && typeof data.revision === 'number' ? data : null
  } catch {
    return null
  }
}

function writeMeta(meta: Meta | null) {
  try {
    if (meta) localStorage.setItem(META_KEY, JSON.stringify(meta))
    else localStorage.removeItem(META_KEY)
  } catch {
    // ignore
  }
}

/** Replaces this browser's progress with the account's copy and restarts the app on it. */
function applyServer(server: Snapshot, revision: number, email: string) {
  try {
    for (const key of SYNC_KEYS) {
      const value = server[key]
      if (typeof value === 'string') localStorage.setItem(key, value)
      else localStorage.removeItem(key)
    }
  } catch {
    return
  }
  writeMeta({ email, revision, hash: fingerprint(readSnapshot()) })
  window.location.reload()
}

// ───────────────────────────────────────── server calls

async function api<T>(path: string, init?: RequestInit): Promise<{ status: number; body: T | null }> {
  const response = await fetch(path, { credentials: 'same-origin', ...init })
  let body: T | null = null
  try {
    body = (await response.json()) as T
  } catch {
    body = null
  }
  return { status: response.status, body }
}

type ServerProgress = { data: Snapshot | null; revision: number; updatedAt: number }

async function upload(baseRevision: number, snapshot: Snapshot) {
  return api<{ revision?: number; updatedAt?: number; error?: string } & Partial<ServerProgress>>('api/progress', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ baseRevision, data: snapshot }),
  })
}

// ───────────────────────────────────────── the flow

let signinFlag: string | null = null

/** The sign-in result read at start ('ok', 'failed', 'cancelled', 'expired'), handed out once. */
export function consumeSigninFlag(): string | null {
  const flag = signinFlag
  signinFlag = null
  return flag
}

/**
 * Called once at start. Reads (and removes) the sign-in result the server put on the
 * address, so the router never sees it. Returns 'ok', a failure reason, or null.
 */
export function takeSigninFlag(): string | null {
  const match = /[?&]signin=([a-z]+)/.exec(window.location.hash)
  if (match) {
    const hash = window.location.hash.replace(/[?&]signin=[a-z]+/, '').replace(/\?$/, '')
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash || '#/'}`)
    try {
      sessionStorage.setItem(FLAG_KEY, match[1])
    } catch {
      // ignore
    }
  }
  try {
    signinFlag = sessionStorage.getItem(FLAG_KEY)
    sessionStorage.removeItem(FLAG_KEY)
  } catch {
    signinFlag = match?.[1] ?? null
  }
  return signinFlag
}

/** Finds out whether accounts are available here and who is signed in, then syncs. */
export async function startAccount(): Promise<void> {
  let me: { status: number; body: { user: AccountUser | null; configured?: boolean } | null }
  try {
    me = await api('api/me')
  } catch {
    return // no server (a static copy of the site): accounts stay hidden
  }
  if (me.status !== 200 || !me.body || me.body.configured === false) return
  set({ available: true, user: me.body.user })
  if (me.body.user) await reconcile(me.body.user)
}

async function reconcile(user: AccountUser) {
  const got = await api<ServerProgress>('api/progress').catch(() => null)
  if (!got || got.status !== 200 || !got.body) {
    set({ status: got?.status === 401 ? 'idle' : 'offline', user: got?.status === 401 ? null : user })
    return
  }
  const server = got.body
  const local = readSnapshot()
  const localHash = fingerprint(local)
  const meta = readMeta()
  const linked = meta?.email === user.email

  if (isEmpty(server.data)) {
    if (!isBlank(local)) await push(server.revision, local)
    else writeMeta({ email: user.email, revision: server.revision, hash: localHash })
    return
  }
  const serverData = server.data as Snapshot
  if (fingerprint(serverData) === localHash) {
    writeMeta({ email: user.email, revision: server.revision, hash: localHash })
    set({ status: 'saved' })
    return
  }
  if (isBlank(local)) return applyServer(serverData, server.revision, user.email)
  if (linked) {
    const changedHere = meta.hash !== localHash
    const changedThere = server.revision !== meta.revision
    if (changedThere && !changedHere) return applyServer(serverData, server.revision, user.email)
    if (changedHere && !changedThere) {
      await push(server.revision, local)
      return
    }
  }
  // A device new to this account with its own progress, or both sides changed: ask.
  set({ conflict: { server: serverData, revision: server.revision, updatedAt: server.updatedAt }, status: 'conflict' })
}

async function push(baseRevision: number, snapshot: Snapshot) {
  const user = state.user
  if (!user) return
  pushing = true
  set({ status: 'saving' })
  try {
    const result = await upload(baseRevision, snapshot)
    if (result.status === 200 && typeof result.body?.revision === 'number') {
      writeMeta({ email: user.email, revision: result.body.revision, hash: fingerprint(snapshot) })
      set({ status: 'saved' })
    } else if (result.status === 409 && result.body) {
      // The account changed elsewhere since this device last synced.
      set({
        status: 'conflict',
        conflict: { server: result.body.data ?? {}, revision: result.body.revision ?? 0, updatedAt: result.body.updatedAt ?? 0 },
      })
    } else if (result.status === 401) {
      writeMeta(null)
      set({ user: null, status: 'idle' })
    } else set({ status: 'offline' })
  } catch {
    set({ status: 'offline' })
  } finally {
    pushing = false
  }
}

/** Called after the app saves progress locally: uploads it shortly after, if signed in. */
export function noteLocalChange(): void {
  if (!state.user || state.conflict) return
  clearTimeout(timer)
  timer = setTimeout(() => {
    if (pushing || !state.user || state.conflict) return
    const meta = readMeta()
    const snapshot = readSnapshot()
    if (meta && meta.email === state.user.email && meta.hash === fingerprint(snapshot)) return
    void push(meta?.email === state.user.email ? meta.revision : 0, snapshot)
  }, PUSH_DELAY)
}

/** Resolves a difference between this browser and the account. */
export async function resolveConflict(keep: 'device' | 'account'): Promise<void> {
  const { conflict, user } = state
  if (!conflict || !user) return
  if (keep === 'account') return applyServer(conflict.server, conflict.revision, user.email)
  set({ conflict: null })
  await push(conflict.revision, readSnapshot())
}

/** Where the Google sign-in starts; it comes back to the page the person was on. */
export function signInHref(): string {
  const back = `/${window.location.hash || '#/'}`
  return `api/auth/google?return=${encodeURIComponent(back)}`
}

/** Signs out on this browser. The progress saved here stays here. */
export async function signOut(): Promise<void> {
  await api('api/auth/logout', { method: 'POST' }).catch(() => null)
  writeMeta(null)
  set({ user: null, status: 'idle', conflict: null })
}

/** Deletes the account and everything stored with it on the server. */
export async function deleteAccount(): Promise<boolean> {
  const result = await api('api/account', { method: 'DELETE' }).catch(() => null)
  if (result?.status !== 200) return false
  writeMeta(null)
  set({ user: null, status: 'idle', conflict: null })
  return true
}
