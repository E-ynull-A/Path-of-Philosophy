import { useEffect, useId, useRef, useState } from 'react'
import { db, t } from './copy'
import { go } from './router'
import type { Lang } from './types'
import { useCatalog } from './useCatalog'

/*
 * Universal search: a dialog over the page, opened with Ctrl+K / ⌘K or a
 * search button. Searches the local catalog only (no network). Arrow keys
 * move through results, Enter opens, Escape closes; focus returns to where it was.
 */
export function SearchOverlay({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const catalog = useCatalog()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const listId = useId()
  const results = catalog ? catalog.search(query, lang) : []

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    input.current?.focus()
    return () => before?.focus?.()
  }, [])

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  function open(to: string) {
    onClose()
    go(to)
  }

  function onKey(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      open(results[active].href)
    } else if (event.key === 'Tab') {
      // keep focus inside the dialog: the input is its only control
      event.preventDefault()
    }
  }

  const q = query.trim()
  return (
    <div className="search-scrim" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label={t(lang, db.search)} onKeyDown={onKey}>
        <div className="search-field">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            type="search"
            value={query}
            placeholder={t(lang, db.searchPlaceholder)}
            aria-label={t(lang, db.search)}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
          />
          <kbd className="search-esc">Esc</kbd>
        </div>
        <p className="search-status" role="status">
          {q.length < 2 ? t(lang, db.searchHint) : !catalog ? '…' : results.length ? t(lang, db.searchResults(results.length)) : t(lang, db.searchNone)}
        </p>
        {results.length > 0 && (
          <ul className="search-results" id={listId} role="listbox" ref={list}>
            {results.map((item, i) => (
              <li
                key={item.key}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={i === active ? 'on' : ''}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(event) => {
                  event.preventDefault()
                  open(item.href)
                }}
              >
                <span className={`search-type t-${item.type}`}>{t(lang, db.types[item.type])}</span>
                <span className="search-title">{item.title[lang]}</span>
                {item.sub && <span className="search-sub">{item.sub[lang]}</span>}
              </li>
            ))}
          </ul>
        )}
        <p className="search-keys" aria-hidden="true">
          {t(lang, db.searchKeys)}
        </p>
      </div>
    </div>
  )
}

/** The little search button with its keyboard hint. */
export function SearchButton({ lang, onOpen, wide = false }: { lang: Lang; onOpen: () => void; wide?: boolean }) {
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  return (
    <button type="button" className={`search-btn${wide ? ' wide' : ''}`} onClick={onOpen} aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="search-btn-label">{wide ? t(lang, db.searchPlaceholder) : t(lang, db.search)}</span>
      <kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd>
    </button>
  )
}
