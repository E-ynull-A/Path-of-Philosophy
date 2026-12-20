/*
 * The site's small server: optional accounts and saved progress.
 *
 * Everything else (the app itself) is served straight from the static assets;
 * wrangler.jsonc sends only /api/* here. Sign-in is Google only (OpenID
 * Connect, authorization code + PKCE): no passwords are ever stored. A session
 * is a random token in an HttpOnly, Secure, SameSite=Lax cookie; the database
 * keeps only its SHA-256 hash. Writes are accepted only from this site's own
 * origin, as JSON.
 */

type Env = {
  DB: D1Database
  GOOGLE_CLIENT_ID: string
  GOOGLE_CLIENT_SECRET: string
}

// Minimal D1 types (the Workers runtime provides the real objects).
interface D1Result<T> {
  results: T[]
}
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement
  first<T = Record<string, unknown>>(): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>
  run(): Promise<unknown>
}
interface D1Database {
  prepare(query: string): D1PreparedStatement
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>
}

const SESSION_COOKIE = '__Host-pp_session'
const STATE_COOKIE = '__Host-pp_oauth'
const SESSION_DAYS = 30
const STATE_MINUTES = 10
/** Saved progress is a few small JSON strings; this is far above real use. */
const MAX_PROGRESS_CHARS = 1_000_000
const SYNC_KEY = /^path-of-philosophy:[a-z0-9:-]{1,40}$/
const MAX_SYNC_KEYS = 8

const GOOGLE_AUTH = 'https://accounts.google.com/o/oauth2/v2/auth'
const GOOGLE_TOKEN = 'https://oauth2.googleapis.com/token'

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      return withApiHeaders(await route(request, env))
    } catch (error) {
      console.error('api error', error instanceof Error ? error.message : error)
      return withApiHeaders(json({ error: 'server_error' }, 500))
    }
  },
}

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  const { pathname } = url
  const method = request.method

  if (method !== 'GET' && method !== 'HEAD' && !sameOrigin(request, url)) return json({ error: 'forbidden' }, 403)

  if (pathname === '/api/auth/google' && method === 'GET') return startGoogle(request, env, url)
  if (pathname === '/api/auth/google/callback' && method === 'GET') return finishGoogle(request, env, url)
  if (pathname === '/api/auth/logout' && method === 'POST') return logout(request, env)
  if (pathname === '/api/me' && method === 'GET') return me(request, env)
  if (pathname === '/api/progress' && method === 'GET') return getProgress(request, env)
  if (pathname === '/api/progress' && method === 'PUT') return putProgress(request, env)
  if (pathname === '/api/account' && method === 'DELETE') return deleteAccount(request, env)
  return json({ error: 'not_found' }, 404)
}

// ───────────────────────────────────────── sign-in with Google

async function startGoogle(_request: Request, env: Env, url: URL): Promise<Response> {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return json({ error: 'not_configured' }, 503)
  const state = randomToken()
  const verifier = randomToken()
  const challenge = base64url(await sha256(verifier))
  const now = Date.now()
  await env.DB.batch([
    env.DB.prepare('DELETE FROM oauth_states WHERE created_at < ?').bind(now - STATE_MINUTES * 60_000),
    env.DB.prepare('INSERT INTO oauth_states (state, verifier, return_to, created_at) VALUES (?, ?, ?, ?)').bind(
      state,
      verifier,
      safeReturn(url.searchParams.get('return')),
      now,
    ),
  ])
  const auth = new URL(GOOGLE_AUTH)
  auth.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: `${url.origin}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  }).toString()
  return new Response(null, {
    status: 302,
    headers: { Location: auth.toString(), 'Set-Cookie': cookie(STATE_COOKIE, state, STATE_MINUTES * 60) },
  })
}

async function finishGoogle(request: Request, env: Env, url: URL): Promise<Response> {
  const state = url.searchParams.get('state') ?? ''
  const code = url.searchParams.get('code') ?? ''
  const fail = (reason: string) => redirect(`/#/?signin=${reason}`, [cookie(STATE_COOKIE, '', 0)])

  // The state must match the cookie this browser got when it started, so a sign-in cannot be forced on someone else.
  if (!state || state !== readCookie(request, STATE_COOKIE)) return fail('failed')
  const row = await env.DB.prepare('SELECT verifier, return_to, created_at FROM oauth_states WHERE state = ?')
    .bind(state)
    .first<{ verifier: string; return_to: string; created_at: number }>()
  await env.DB.prepare('DELETE FROM oauth_states WHERE state = ?').bind(state).run()
  if (!row || Date.now() - row.created_at > STATE_MINUTES * 60_000) return fail('expired')
  if (url.searchParams.get('error') || !code) return fail('cancelled')

  const tokenResponse = await fetch(GOOGLE_TOKEN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: `${url.origin}/api/auth/google/callback`,
      grant_type: 'authorization_code',
      code_verifier: row.verifier,
    }),
  })
  if (!tokenResponse.ok) return fail('failed')
  const tokens = (await tokenResponse.json()) as { id_token?: string }
  // The ID token came straight from Google's token endpoint over TLS, so its claims are checked
  // (issuer, audience, expiry, verified email) without a separate signature check (OpenID Connect Core 3.1.3.7).
  const claims = tokens.id_token ? decodeJwtPayload(tokens.id_token) : null
  if (
    !claims ||
    !['https://accounts.google.com', 'accounts.google.com'].includes(String(claims.iss)) ||
    claims.aud !== env.GOOGLE_CLIENT_ID ||
    typeof claims.exp !== 'number' ||
    claims.exp * 1000 < Date.now() ||
    typeof claims.sub !== 'string' ||
    typeof claims.email !== 'string' ||
    claims.email_verified !== true
  )
    return fail('failed')

  const now = Date.now()
  const name = typeof claims.name === 'string' ? claims.name.slice(0, 120) : ''
  const existing = await env.DB.prepare('SELECT id FROM users WHERE google_sub = ?').bind(claims.sub).first<{ id: string }>()
  const userId = existing?.id ?? crypto.randomUUID()
  if (existing)
    await env.DB.prepare('UPDATE users SET email = ?, name = ?, last_login_at = ? WHERE id = ?').bind(claims.email, name, now, userId).run()
  else
    await env.DB.prepare('INSERT INTO users (id, google_sub, email, name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(userId, claims.sub, claims.email, name, now, now)
      .run()

  const token = randomToken()
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now),
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)').bind(
      hex(await sha256(token)),
      userId,
      now,
      now + SESSION_DAYS * 86_400_000,
    ),
  ])
  return redirect(withFlag(row.return_to, 'signin=ok'), [cookie(SESSION_COOKIE, token, SESSION_DAYS * 86_400), cookie(STATE_COOKIE, '', 0)])
}

async function logout(request: Request, env: Env): Promise<Response> {
  const token = readCookie(request, SESSION_COOKIE)
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(hex(await sha256(token))).run()
  return json({ ok: true }, 200, [cookie(SESSION_COOKIE, '', 0)])
}

// ───────────────────────────────────────── the signed-in user

type User = { id: string; email: string; name: string }

async function currentUser(request: Request, env: Env): Promise<User | null> {
  const token = readCookie(request, SESSION_COOKIE)
  if (!token || token.length > 100) return null
  return env.DB.prepare(
    'SELECT users.id AS id, users.email AS email, users.name AS name FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?',
  )
    .bind(hex(await sha256(token)), Date.now())
    .first<User>()
}

async function me(request: Request, env: Env): Promise<Response> {
  const user = await currentUser(request, env)
  return json({ user: user ? { name: user.name, email: user.email } : null, configured: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) })
}

async function getProgress(request: Request, env: Env): Promise<Response> {
  const user = await currentUser(request, env)
  if (!user) return json({ error: 'signed_out' }, 401)
  const row = await env.DB.prepare('SELECT data, revision, updated_at FROM progress WHERE user_id = ?')
    .bind(user.id)
    .first<{ data: string; revision: number; updated_at: number }>()
  return json(row ? { data: JSON.parse(row.data), revision: row.revision, updatedAt: row.updated_at } : { data: null, revision: 0, updatedAt: 0 })
}

async function putProgress(request: Request, env: Env): Promise<Response> {
  const user = await currentUser(request, env)
  if (!user) return json({ error: 'signed_out' }, 401)
  if (!(request.headers.get('Content-Type') ?? '').startsWith('application/json')) return json({ error: 'bad_request' }, 415)
  const text = await request.text()
  if (text.length > MAX_PROGRESS_CHARS + 1000) return json({ error: 'too_large' }, 413)
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return json({ error: 'bad_request' }, 400)
  }
  const { baseRevision, data } = (body ?? {}) as { baseRevision?: unknown; data?: unknown }
  if (typeof baseRevision !== 'number' || !validSnapshot(data)) return json({ error: 'bad_request' }, 400)

  const stored = JSON.stringify(data)
  const now = Date.now()
  // Optimistic concurrency: only write over the revision this device last saw.
  const current = await env.DB.prepare('SELECT data, revision, updated_at FROM progress WHERE user_id = ?')
    .bind(user.id)
    .first<{ data: string; revision: number; updated_at: number }>()
  const currentRevision = current?.revision ?? 0
  if (currentRevision !== baseRevision)
    return json({ error: 'conflict', data: current ? JSON.parse(current.data) : null, revision: currentRevision, updatedAt: current?.updated_at ?? 0 }, 409)
  const revision = currentRevision + 1
  const result = (await env.DB.prepare(
    current
      ? 'UPDATE progress SET data = ?, revision = ?, updated_at = ? WHERE user_id = ? AND revision = ?'
      : 'INSERT INTO progress (data, revision, updated_at, user_id) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO NOTHING',
  )
    .bind(...(current ? [stored, revision, now, user.id, currentRevision] : [stored, revision, now, user.id]))
    .run()) as { meta?: { changes?: number } }
  if (result.meta?.changes === 0) return json({ error: 'conflict', revision: currentRevision }, 409)
  return json({ revision, updatedAt: now })
}

async function deleteAccount(request: Request, env: Env): Promise<Response> {
  const user = await currentUser(request, env)
  if (!user) return json({ error: 'signed_out' }, 401)
  await env.DB.batch([
    env.DB.prepare('DELETE FROM progress WHERE user_id = ?').bind(user.id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
    env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id),
  ])
  return json({ ok: true }, 200, [cookie(SESSION_COOKIE, '', 0)])
}

/** A snapshot is a small map of this site's own storage keys to the strings stored under them. */
function validSnapshot(data: unknown): data is Record<string, string> {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false
  const entries = Object.entries(data)
  if (entries.length > MAX_SYNC_KEYS) return false
  let size = 0
  for (const [key, value] of entries) {
    if (!SYNC_KEY.test(key) || typeof value !== 'string') return false
    size += key.length + value.length
  }
  return size <= MAX_PROGRESS_CHARS
}

// ───────────────────────────────────────── helpers

/** Writes must come from this site's own pages (CSRF protection on top of SameSite cookies). */
function sameOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get('Origin')
  return origin === url.origin
}

/** Only a path inside this site ("/#/..."), never another host. */
function safeReturn(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\') || value.length > 300) return '/'
  return value
}

function withFlag(path: string, flag: string): string {
  const [base, hash = '#/'] = path.split('#')
  return `${base || '/'}#${hash}${hash.includes('?') ? '&' : '?'}${flag}`
}

function json(body: unknown, status = 200, cookies: string[] = []): Response {
  const headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8' })
  for (const value of cookies) headers.append('Set-Cookie', value)
  return new Response(JSON.stringify(body), { status, headers })
}

function redirect(location: string, cookies: string[]): Response {
  const headers = new Headers({ Location: location })
  for (const value of cookies) headers.append('Set-Cookie', value)
  return new Response(null, { status: 302, headers })
}

function withApiHeaders(response: Response): Response {
  const headers = new Headers(response.headers)
  headers.set('Cache-Control', 'no-store')
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('Referrer-Policy', 'no-referrer')
  headers.set('X-Frame-Options', 'DENY')
  return new Response(response.body, { status: response.status, headers })
}

function cookie(name: string, value: string, maxAge: number): string {
  return `${name}=${value}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`
}

function readCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get('Cookie') ?? '').split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=') || null
  }
  return null
}

function randomToken(): string {
  return base64url(crypto.getRandomValues(new Uint8Array(32)))
}

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
}

function base64url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function hex(bytes: Uint8Array): string {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const part = token.split('.')[1]
  if (!part) return null
  try {
    const padded = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=')
    const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>
  } catch {
    return null
  }
}
