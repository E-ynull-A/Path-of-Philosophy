import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SchoolIcon } from './art'
import { eraOrder, MAX_COMPARE } from './atlasData'
import { setCompare, toggleCompare, useCompare } from './compareSelection'
import { at, db, t } from './copy'
import { eras, libSchools, philosophers, type Era, type LibSchoolId, type Philosopher } from './libraryData'
import { personPhotos } from './photos'
import { isSaved, withSavedToggled, type Progress } from './progress'
import { href } from './router'
import type { Lang } from './types'

/*
 * Learn → Philosophers: a gallery of portraits with period, school, region and
 * subject filters; a detail panel beside it (#/learn/people/<id>, so Back
 * closes it); a tray for comparing two or three thinkers (#/learn/compare/…).
 * Everything shown comes from the app's own content (see atlasData.ts).
 */

/*
 * Two ways to browse, no more: the period (the chapters of philosophy's
 * history) and, optionally, one school. Finding a name is the app-wide
 * search's job (Ctrl K); counts and data views are left out on purpose.
 */
type Filters = { period: Era | 'all'; school: LibSchoolId | '' }
const EMPTY: Filters = { period: 'all', school: '' }
const FILTER_KEY = 'path-of-philosophy:atlas-filters'

/** Filters survive a trip to a thinker's page or the comparison and back (this tab only). */
function loadFilters(): Filters {
  try {
    const saved = JSON.parse(sessionStorage.getItem(FILTER_KEY) || 'null')
    if (!saved || typeof saved !== 'object') return EMPTY
    return {
      period: eraOrder.includes(saved.period) ? saved.period : 'all',
      school: libSchools.some((s) => s.id === saved.school) ? saved.school : '',
    }
  } catch {
    return EMPTY
  }
}

function matches(person: Philosopher, f: Filters): boolean {
  if (f.period !== 'all' && person.era !== f.period) return false
  if (f.school && !person.schools.includes(f.school)) return false
  return true
}

// ───────────────────────────────────────── small parts

function Icon({ name }: { name: 'bookmark' | 'scale' | 'close' | 'search' | 'grid' | 'list' | 'arrow' }) {
  const paths: Record<string, ReactNode> = {
    bookmark: <path d="M7 3.5h10v17l-5-4-5 4z" />,
    scale: <path d="M12 4v16M8 20h8M5 8h14M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
    list: <path d="M4 6h16M4 12h16M4 18h16" />,
    arrow: <path d="M5 12h13M13 7l5 5-5 5" />,
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="atlas-icon">
      {paths[name]}
    </svg>
  )
}

/** The licensed portrait (credited on Learn → Sources); a quiet initials plate if it cannot load. */
function Portrait({ person, lang, className = '' }: { person: Philosopher; lang: Lang; className?: string }) {
  const photo = personPhotos[person.id]
  const [failed, setFailed] = useState(false)
  if (photo && !failed) {
    return (
      <span className={`atlas-portrait ${className}`}>
        <img src={photo.src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      </span>
    )
  }
  const words = person.name[lang].replace(/\(.*\)/, '').trim().split(/\s+/)
  const initials = (words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)).toUpperCase()
  return (
    <span className={`atlas-portrait fallback ${className}`}>
      <span className="atlas-initials">{initials}</span>
      <SchoolIcon school={person.schools[0]} size={22} />
    </span>
  )
}

// ───────────────────────────────────────── card

function Card({
  person,
  lang,
  saved,
  comparing,
  compareFull,
  onSave,
  onCompare,
}: {
  person: Philosopher
  lang: Lang
  saved: boolean
  comparing: boolean
  compareFull: boolean
  onSave: () => void
  onCompare: () => void
}) {
  const name = t(lang, person.name)
  return (
    <article className={`atlas-card${comparing ? ' comparing' : ''}`} data-id={person.id}>
      {/* a simple card: portrait, name and years — the idea and the schools are on the profile page */}
      <a className="atlas-open" href={href.person(person.id)} aria-labelledby={`ac-${person.id}-n`} aria-describedby={`ac-${person.id}-y`}>
        <Portrait person={person} lang={lang} />
        <span className="atlas-card-text">
          <strong id={`ac-${person.id}-n`}>{name}</strong>
          <span className="atlas-years" id={`ac-${person.id}-y`}>{t(lang, person.years)}</span>
        </span>
      </a>
      <button
        type="button"
        className={`atlas-save${saved ? ' on' : ''}`}
        aria-pressed={saved}
        aria-label={t(lang, saved ? at.saveRemove(name) : at.saveAdd(name))}
        title={t(lang, saved ? db.savedOn : db.save)}
        onClick={onSave}
      >
        <Icon name="bookmark" />
      </button>
      <button
        type="button"
        className={`atlas-cmp${comparing ? ' on' : ''}`}
        aria-pressed={comparing}
        aria-label={t(lang, comparing ? at.compareRemove(name) : at.compareAdd(name))}
        title={t(lang, !comparing && compareFull ? at.compareFull : at.compareShort)}
        disabled={!comparing && compareFull}
        onClick={onCompare}
      >
        <Icon name="scale" />
      </button>
    </article>
  )
}

function Tray({ ids, lang, onRemove }: { ids: string[]; lang: Lang; onRemove: (id: string) => void }) {
  const people = ids.map((id) => philosophers.find((p) => p.id === id)).filter((p) => p !== undefined)
  if (!people.length) return null
  return (
    <section className="atlas-tray" aria-label={t(lang, at.trayTitle)}>
      <div className="tray-label">
        <Icon name="scale" />
        <span>
          <strong>{t(lang, at.trayTitle)}</strong>
          <span>{t(lang, at.traySub)}</span>
        </span>
      </div>
      <ul className="tray-people">
        {people.map((person) => (
          <li key={person.id}>
            <Portrait person={person} lang={lang} className="mini" />
            <span>{t(lang, person.name)}</span>
            <button type="button" onClick={() => onRemove(person.id)} aria-label={t(lang, at.compareRemove(t(lang, person.name)))}>
              <Icon name="close" />
            </button>
          </li>
        ))}
      </ul>
      <span className="tray-count" aria-live="polite">
        {t(lang, at.trayCount(people.length))}
      </span>
      <div className="tray-actions">
        <button type="button" className="tray-clear" onClick={() => setCompare([])}>
          {t(lang, at.trayClear)}
        </button>
        {people.length >= 2 ? (
          <a className="tray-go" href={href.compare(people.map((p) => p.id))}>
            {t(lang, at.trayOpen)} <Icon name="arrow" />
          </a>
        ) : (
          <span className="tray-go off" aria-disabled="true">
            {t(lang, at.trayNeedTwo)}
          </span>
        )}
      </div>
    </section>
  )
}

// ───────────────────────────────────────── the page

export default function PhilosopherAtlas({
  lang,
  progress,
  setProgress,
}: {
  lang: Lang
  /** (no longer used: a card opens the full profile) */
  focus?: string
  /** (no longer used here: the app-wide search finds names) */
  onSearch?: () => void
  progress: Progress
  setProgress: (update: (progress: Progress) => Progress) => void
}) {
  const [filters, setFilters] = useState<Filters>(loadFilters)
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null)
  const compare = useCompare()

  useEffect(() => {
    try {
      sessionStorage.setItem(FILTER_KEY, JSON.stringify(filters))
    } catch {
      // fine: filters just won't survive a reload
    }
  }, [filters])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const list = useMemo(() => philosophers.filter((p) => matches(p, filters)).sort((a, b) => a.born - b.born), [filters])
  // the gallery reads as history: one chapter per period
  const chapters = eraOrder.map((id) => ({ era: eras.find((e) => e.id === id)!, people: list.filter((p) => p.era === id) })).filter((c) => c.people.length > 0)

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }))
  const top = useRef<HTMLDivElement>(null)
  function toggleSave(person: Philosopher) {
    const key = `person:${person.id}`
    const was = isSaved(progress, key)
    setProgress((p) => withSavedToggled(p, key))
    const name = t(lang, person.name)
    setToast((old) => ({ text: t(lang, was ? at.unsavedToast(name) : at.savedToast(name)), n: (old?.n ?? 0) + 1 }))
  }

  return (
    <section className={`atlas${compare.length ? ' with-tray' : ''}`} aria-label={t(lang, at.title)}>
      <div className="atlas-controls" ref={top}>
        <nav className="atlas-periods" aria-label={t(lang, at.periods)}>
          {(['all', ...eraOrder] as const).map((id) => {
            const label = id === 'all' ? t(lang, at.allPeriods) : t(lang, eras.find((e) => e.id === id)!.name)
            return (
              <button key={id} type="button" className={filters.period === id ? 'on' : ''} aria-pressed={filters.period === id} onClick={() => set({ period: id })}>
                {/* phones show the short form; screen readers always hear the full one */}
                <span className="pd-full">{label}</span>
                <span className="pd-short" aria-hidden="true">
                  {t(lang, at.periodShort[id])}
                </span>
              </button>
            )
          })}
        </nav>
        <div className={`atlas-schoolpick${filters.school ? ' active' : ''}`}>
          <label htmlFor="atlas-school">{t(lang, at.bySchool)}</label>
          <span className="atlas-select">
            <select id="atlas-school" value={filters.school} onChange={(event) => set({ school: event.target.value as LibSchoolId | '' })}>
              <option value="">{t(lang, at.anySchool)}</option>
              {libSchools.map((school) => (
                <option key={school.id} value={school.id}>
                  {t(lang, school.name)}
                </option>
              ))}
            </select>
          </span>
          {filters.school && (
            <button type="button" className="atlas-reset" onClick={() => set({ school: '' })} aria-label={t(lang, at.resetSchool)}>
              <Icon name="close" />
              <span className="lbl">{t(lang, at.resetSchool)}</span>
            </button>
          )}
        </div>
      </div>

      <div className="atlas-body">
        <div className="atlas-eras">
          {chapters.length === 0 ? (
            <div className="atlas-empty" role="status">
              <p>{t(lang, at.none)}</p>
              <button type="button" className="atlas-reset" onClick={() => setFilters(EMPTY)}>
                {t(lang, at.reset)}
              </button>
            </div>
          ) : (
            chapters.map(({ era, people }) => (
              <section key={era.id} className="atlas-era" aria-labelledby={`era-${era.id}`}>
                <header className="atlas-era-head">
                  <h2 id={`era-${era.id}`}>{t(lang, era.name)}</h2>
                  <span>{t(lang, era.span)}</span>
                </header>
                <div className="atlas-gallery grid">
                  {people.map((person) => (
                    <Card
                      key={person.id}
                      person={person}
                      lang={lang}
                      saved={isSaved(progress, `person:${person.id}`)}
                      comparing={compare.includes(person.id)}
                      compareFull={compare.length >= MAX_COMPARE}
                      onSave={() => toggleSave(person)}
                      onCompare={() => setCompare(toggleCompare(compare, person.id))}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <Tray ids={compare} lang={lang} onRemove={(id) => setCompare(compare.filter((x) => x !== id))} />
      <p className={`atlas-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast?.text}
      </p>
    </section>
  )
}

