import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { prefersReducedMotion } from './motion'
import { gl, lib, t } from './copy'
import { fold } from './fold'
import { glossary, isConcept, type GlossaryEntry } from './glossary'
import { glossEntries, type GlossEntry } from './glossaryEntries'
import { Medallion } from './Library'
import { findPhilosopher, libSchools, philosophers } from './libraryData'
import { href } from './router'
import { SaveButton } from './SaveButton'
import type { Lang } from './types'

/*
 * Learn › Glossary — two separate states on the hash router:
 *   #/learn/glossary        the catalog: concept cards (or a list), search, pages
 *   #/learn/glossary/<id>   one concept as a full-width article (no catalog beside it)
 */

const PER_PAGE = 12

// ───────────────────────────────────────── catalog state (this tab only)

type CatalogState = { query: string; view: 'grid' | 'list'; page: number; scroll: number }
const STATE_KEY = 'path-of-philosophy:glossary-catalog'

function readState(): CatalogState {
  const fallback: CatalogState = { query: '', view: 'grid', page: 1, scroll: 0 }
  try {
    const raw = JSON.parse(sessionStorage.getItem(STATE_KEY) ?? 'null')
    if (!raw || typeof raw !== 'object') return fallback
    return {
      query: typeof raw.query === 'string' ? raw.query.slice(0, 80) : '',
      view: raw.view === 'list' ? 'list' : 'grid',
      page: Number.isInteger(raw.page) && raw.page > 0 ? raw.page : 1,
      scroll: typeof raw.scroll === 'number' && raw.scroll > 0 ? raw.scroll : 0,
    }
  } catch {
    return fallback
  }
}

let catalog: CatalogState = readState()
/** True once a concept page has been shown: going back to the catalog then restores where the reader was. */
let returning = false

function remember(patch: Partial<CatalogState>, store = true) {
  catalog = { ...catalog, ...patch }
  if (!store) return
  try {
    sessionStorage.setItem(STATE_KEY, JSON.stringify(catalog))
  } catch {
    // storage unavailable: the state still lives for this page load
  }
}

// ───────────────────────────────────────── concepts and search

type Concept = { entry: GlossaryEntry; full: GlossEntry }

function useConcepts(lang: Lang): Concept[] {
  return useMemo(() => {
    const people = new Set(philosophers.map((person) => person.id))
    return glossary
      .filter((entry) => isConcept(entry, people) && glossEntries[entry.id])
      .sort((a, b) => a.term[lang].localeCompare(b.term[lang], lang))
      .map((entry) => ({ entry, full: glossEntries[entry.id] }))
  }, [lang])
}

/**
 * One search for the catalog and the concept page: both term names (AZ and EN), the definition,
 * and the popup stems — so "utilitarizmdir" still finds Utilitarizm. Returns a score (0 = no match).
 */
function score(concept: Concept, q: string, lang: Lang): number {
  const { entry } = concept
  const terms = [fold(entry.term[lang]), fold(entry.term[lang === 'az' ? 'en' : 'az'])]
  if (terms.some((term) => term.startsWith(q))) return 4
  if (terms.some((term) => term.includes(q))) return 3
  const words = q.split(/\s+/).filter(Boolean)
  const stems = [...entry.stems.az, ...entry.stems.en].map(fold)
  if (stems.some((stem) => words.some((word) => word.startsWith(stem)))) return 2
  if (fold(entry.def[lang]).includes(q)) return 1
  return 0
}

function matches(concepts: Concept[], query: string, lang: Lang, ranked: boolean): Concept[] {
  const q = fold(query.trim())
  if (!q) return concepts
  const scored = concepts.map((concept, i) => ({ concept, s: score(concept, q, lang), i })).filter((row) => row.s > 0)
  if (ranked) scored.sort((a, b) => b.s - a.s || a.i - b.i)
  return scored.map((row) => row.concept)
}

// ───────────────────────────────────────── shared pieces

function Pill({ concept, lang }: { concept: Concept; lang: Lang }) {
  return <span className={`gloss-pill cat-${concept.full.category}`}>{t(lang, gl.category[concept.full.category])}</span>
}

function Pager({ page, pages, onPage, lang }: { page: number; pages: number; onPage: (n: number) => void; lang: Lang }) {
  if (pages < 2) return null
  return (
    <nav className="gloss-pager" aria-label={t(lang, gl.pages)}>
      <button type="button" className="gloss-pg arrow" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label={t(lang, gl.prevPage)}>
        <span aria-hidden="true">‹</span>
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={`gloss-pg${n === page ? ' on' : ''}`}
          aria-current={n === page ? 'page' : undefined}
          aria-label={t(lang, gl.page(n))}
          onClick={() => onPage(n)}
        >
          {n}
        </button>
      ))}
      <button type="button" className="gloss-pg arrow" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label={t(lang, gl.nextPage)}>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  )
}

// ───────────────────────────────────────── state 1: the catalog

function GlossaryCatalog({ lang, concepts }: { lang: Lang; concepts: Concept[] }) {
  // coming back from a concept: the same search, page and place; otherwise a fresh start (the view is kept)
  const [restore] = useState(() => returning)
  const [query, setQuery] = useState(restore ? catalog.query : '')
  const [view, setView] = useState(catalog.view)
  const [page, setPage] = useState(restore ? catalog.page : 1)
  const list = matches(concepts, query, lang, false)
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const current = Math.min(page, pages)
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE)
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => {
    returning = false
    if (!restore) remember({ query: '', page: 1, scroll: 0 })
    const y = restore ? catalog.scroll : 0
    // after the app's own scroll-to-top for a new route
    const timer = window.setTimeout(() => {
      if (y > 0) window.scrollTo({ top: y })
    }, 40)
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => remember({ scroll: Math.round(window.scrollY) }, false))
    }
    const armed = window.setTimeout(() => window.addEventListener('scroll', onScroll, { passive: true }), 120)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(armed)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      remember({})
    }
  }, [restore])

  function goPage(n: number) {
    setPage(n)
    remember({ page: n })
    top.current?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  function pickView(next: 'grid' | 'list') {
    setView(next)
    remember({ view: next })
  }

  return (
    <div className="gloss-panel" ref={top}>
      <div className="gloss-top">
        <div className="gloss-tools">
          <input
            type="search"
            className="search gloss-search"
            value={query}
            placeholder={t(lang, lib.searchGlossary)}
            aria-label={t(lang, lib.searchGlossary)}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
              remember({ query: event.target.value, page: 1 })
            }}
          />
          <div className="gloss-views" role="group" aria-label={t(lang, gl.view)}>
            <button type="button" className={view === 'grid' ? 'on' : ''} aria-pressed={view === 'grid'} onClick={() => pickView('grid')} title={t(lang, gl.grid)}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <rect x="2" y="2" width="7" height="7" rx="1.5" />
                <rect x="11" y="2" width="7" height="7" rx="1.5" />
                <rect x="2" y="11" width="7" height="7" rx="1.5" />
                <rect x="11" y="11" width="7" height="7" rx="1.5" />
              </svg>
              <span className="sr-only">{t(lang, gl.grid)}</span>
            </button>
            <button type="button" className={view === 'list' ? 'on' : ''} aria-pressed={view === 'list'} onClick={() => pickView('list')} title={t(lang, gl.list)}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <rect x="2" y="3" width="16" height="3" rx="1.2" />
                <rect x="2" y="8.5" width="16" height="3" rx="1.2" />
                <rect x="2" y="14" width="16" height="3" rx="1.2" />
              </svg>
              <span className="sr-only">{t(lang, gl.list)}</span>
            </button>
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="muted empty">{t(lang, lib.nothing)}</p>
      ) : (
        <ul className={`gloss-cards ${view}`}>
          {shown.map((concept) => (
            <li key={concept.entry.id}>
              {/* named by the term as shown, described by its definition (an aria-label used to hide the definition) */}
              <a
                className="gloss-card"
                href={href.concept(concept.entry.id)}
                aria-labelledby={`gc-${concept.entry.id}-t`}
                aria-describedby={`gc-${concept.entry.id}-d`}
              >
                <span className="gloss-card-head">
                  <span className="gloss-term" id={`gc-${concept.entry.id}-t`}>{concept.entry.term[lang]}</span>
                  <Pill concept={concept} lang={lang} />
                </span>
                <span className="gloss-def" id={`gc-${concept.entry.id}-d`}>{concept.entry.def[lang]}</span>
                <span className="gloss-go" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {list.length > 0 && (
        <div className="gloss-foot">
          <p className="gloss-count" aria-live="polite">
            {t(lang, gl.count((current - 1) * PER_PAGE + 1, (current - 1) * PER_PAGE + shown.length, list.length))}
          </p>
          <Pager page={current} pages={pages} onPage={goPage} lang={lang} />
        </div>
      )}
    </div>
  )
}

// ───────────────────────────────────────── state 2: one concept

/** The catalog's search, in a compact field on the concept page: pick a match to open it here. */
function ConceptFinder({ lang, concepts, current }: { lang: Lang; concepts: Concept[]; current: string }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const found = query.trim() ? matches(concepts, query, lang, true).slice(0, 8) : []
  const showing = open && query.trim().length > 0

  function links() {
    return [...(list.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])]
  }
  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' && found.length) {
      event.preventDefault()
      links()[0]?.focus()
    } else if (event.key === 'Enter' && found.length) {
      event.preventDefault()
      window.location.hash = href.concept(found[0].entry.id)
    } else if (event.key === 'Escape') {
      setQuery('')
      setOpen(false)
    }
  }
  function onListKey(event: KeyboardEvent<HTMLUListElement>) {
    const all = links()
    const i = all.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      all[Math.min(i + 1, all.length - 1)]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (i <= 0) input.current?.focus()
      else all[i - 1]?.focus()
    } else if (event.key === 'Escape') {
      setOpen(false)
      input.current?.focus()
    }
  }

  return (
    <div
      className="gloss-finder"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <input
        ref={input}
        type="search"
        className="search gloss-search"
        value={query}
        placeholder={t(lang, gl.searchOther)}
        aria-label={t(lang, gl.searchOther)}
        aria-expanded={showing}
        aria-controls="gloss-finder-list"
        autoComplete="off"
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        onKeyDown={onInputKey}
      />
      {showing && (
        <div className="gloss-finder-pop">
          <p className="sr-only" role="status">
            {t(lang, found.length ? gl.matches(found.length) : gl.noMatch)}
          </p>
          {found.length === 0 ? (
            <p className="gloss-finder-none">{t(lang, gl.noMatch)}</p>
          ) : (
            <ul id="gloss-finder-list" ref={list} onKeyDown={onListKey}>
              {found.map((concept) => (
                <li key={concept.entry.id}>
                  <a href={href.concept(concept.entry.id)} aria-current={concept.entry.id === current ? 'page' : undefined}>
                    <span className="gloss-finder-term">{concept.entry.term[lang]}</span>
                    <Pill concept={concept} lang={lang} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

function ShareButton({ id, lang }: { id: string; lang: Lang }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  async function copy() {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}${href.concept(id)}`
    try {
      if (!navigator.clipboard) throw new Error('no clipboard')
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2400)
  }
  return (
    <>
      <button type="button" className="gloss-share" onClick={copy}>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-1 1" />
          <path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1-1" />
        </svg>
        {t(lang, gl.share)}
      </button>
      <span className="gloss-share-note" role="status">
        {state === 'copied' ? t(lang, gl.copied) : state === 'failed' ? t(lang, gl.copyFailed) : ''}
      </span>
    </>
  )
}

function GlossaryArticle({ lang, concepts, concept }: { lang: Lang; concepts: Concept[]; concept: Concept }) {
  const { entry, full } = concept
  useEffect(() => {
    returning = true
  }, [])
  const index = concepts.findIndex((c) => c.entry.id === entry.id)
  const prev = index > 0 ? concepts[index - 1] : undefined
  const next = index < concepts.length - 1 ? concepts[index + 1] : undefined
  const other: Lang = lang === 'az' ? 'en' : 'az'
  const byId = new Map(concepts.map((c) => [c.entry.id, c]))
  const people = full.people.map((id) => findPhilosopher(id)).filter((p) => p !== undefined)
  const schools = (full.schools ?? []).map((id) => libSchools.find((school) => school.id === id)).filter((s) => s !== undefined)

  return (
    <article className="gloss-article">
      <div className="gloss-bar">
        <nav className="gloss-crumbs" aria-label={t(lang, gl.breadcrumb)}>
          <ol>
            <li>
              <a href={href.learn}>{t(lang, lib.title)}</a>
            </li>
            <li>
              <a href={href.glossary}>{t(lang, lib.tabGlossary)}</a>
            </li>
            <li aria-current="page">{entry.term[lang]}</li>
          </ol>
        </nav>
        <ConceptFinder lang={lang} concepts={concepts} current={entry.id} />
      </div>

      <header className="gloss-entry-head">
        <a className="gloss-back" href={href.glossary}>
          {t(lang, gl.back)}
        </a>
        <Pill concept={concept} lang={lang} />
        <h1 className="gloss-entry-title">{entry.term[lang]}</h1>
        {entry.term[other] !== entry.term[lang] && (
          <p className="gloss-other" lang={other}>
            {entry.term[other]}
          </p>
        )}
        <div className="gloss-actions">
          <SaveButton itemKey={`concept:${entry.id}`} lang={lang} />
          <ShareButton id={entry.id} lang={lang} />
        </div>
      </header>

      <div className="gloss-body">
        <div className="gloss-main">
          <section className="gloss-sec gloss-core">
            <h2>{t(lang, gl.core)}</h2>
            <p>{entry.def[lang]}</p>
          </section>
          <section className="gloss-sec">
            <h2>{t(lang, gl.detail)}</h2>
            {full.detail.map((para, i) => (
              <p key={i}>{para[lang]}</p>
            ))}
          </section>
          <section className="gloss-sec">
            <h2>{t(lang, gl.history)}</h2>
            {full.history.map((para, i) => (
              <p key={i}>{para[lang]}</p>
            ))}
          </section>
          <section className="gloss-sec gloss-example">
            <h2>{t(lang, gl.example)}</h2>
            <p>{full.example[lang]}</p>
          </section>
          <section className="gloss-sec">
            <h2>{t(lang, gl.distinctions)}</h2>
            <dl className="gloss-dist">
              {full.distinctions.map((d, i) => (
                <div key={i}>
                  <dt>{d.term[lang]}</dt>
                  <dd>{d.text[lang]}</dd>
                </div>
              ))}
            </dl>
          </section>
          {full.interpretations && (
            <section className="gloss-sec">
              <h2>{t(lang, gl.interpretations)}</h2>
              <dl className="gloss-dist gloss-readings">
                {full.interpretations.map((d, i) => (
                  <div key={i}>
                    <dt>{d.view[lang]}</dt>
                    <dd>{d.text[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        <aside className="gloss-rail">
          <section className="gloss-sec">
            <h2>{t(lang, gl.significance)}</h2>
            <p>{full.significance[lang]}</p>
          </section>
          <section className="gloss-sec">
            <h2>{t(lang, gl.related)}</h2>
            <ul className="gloss-chips">
              {full.related.map((id) => {
                const c = byId.get(id)
                return c ? (
                  <li key={id}>
                    <a href={href.concept(id)}>{c.entry.term[lang]}</a>
                  </li>
                ) : null
              })}
            </ul>
          </section>
          {people.length > 0 && (
            <section className="gloss-sec">
              <h2>{t(lang, gl.people)}</h2>
              <ul className="gloss-people">
                {people.map((person) => (
                  <li key={person.id}>
                    <a href={href.person(person.id)}>
                      <Medallion person={person} lang={lang} size={40} />
                      <span>
                        <strong>{person.name[lang]}</strong>
                        <span className="muted small">{person.years[lang]}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {schools.length > 0 && (
            <section className="gloss-sec">
              <h2>{t(lang, gl.schools)}</h2>
              <ul className="gloss-schools">
                {schools.map((school) => (
                  <li key={school.id}>
                    <a href={href.school(school.id)}>
                      <strong>{school.name[lang]}</strong>
                      <span>{school.tagline[lang]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {full.sources.length > 0 && (
            <section className="gloss-sec">
              <h2>{t(lang, gl.sources)}</h2>
              <ul className="gloss-sources">
                {full.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <span className="gloss-site">{source.site}</span>
                      <span lang="en">{source.title}</span>
                      <span className="gloss-ext" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="gloss-src-note">{t(lang, gl.sourcesNote)}</p>
            </section>
          )}
        </aside>
      </div>

      {(prev || next) && (
        <nav className="gloss-pn" aria-label={t(lang, gl.termNav)}>
          {prev ? (
            <a className="gloss-pn-link prev" href={href.concept(prev.entry.id)} rel="prev">
              <span className="gloss-pn-kicker">← {t(lang, gl.prevTerm)}</span>
              <span className="gloss-pn-term">{prev.entry.term[lang]}</span>
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a className="gloss-pn-link next" href={href.concept(next.entry.id)} rel="next">
              <span className="gloss-pn-kicker">{t(lang, gl.nextTerm)} →</span>
              <span className="gloss-pn-term">{next.entry.term[lang]}</span>
            </a>
          )}
        </nav>
      )}
    </article>
  )
}

export default function Glossary({ lang, focus }: { lang: Lang; focus?: string }) {
  const concepts = useConcepts(lang)
  const concept = focus ? concepts.find((c) => c.entry.id === focus) : undefined
  // leaving the glossary for another page: the next visit starts with a fresh catalog
  useEffect(
    () => () => {
      if (!window.location.hash.startsWith('#/learn/glossary')) returning = false
    },
    [],
  )
  return (
    <div className="gloss">
      {concept ? <GlossaryArticle key={concept.entry.id} lang={lang} concepts={concepts} concept={concept} /> : <GlossaryCatalog lang={lang} concepts={concepts} />}
    </div>
  )
}
