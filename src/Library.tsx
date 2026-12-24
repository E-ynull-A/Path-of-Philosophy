import { lazy, Suspense, useState } from 'react'
import { SchoolIcon } from './art'
import { at, db, lib, rz, sc, tp, t } from './copy'
import { Glyph } from './Glyph'
import { glossary, isConcept } from './glossary'
import {
  findPhilosopher,
  philosophers,
  type Era,
  type Philosopher,
} from './libraryData'
import { ArgPage, ViewPage } from './God'
import { findArg, findView } from './godData'
import { personPhotos, scenePhotos, type Photo } from './photos'
import { problemMetas } from './problems'
import type { Progress } from './progress'
import { findQuestion } from './questionData'
import { href, type Route } from './router'
import { scenes } from './story'
import type { Lang, School } from './types'
import { TopicPage, TopicsIndex } from './Topics'
import { topicArtCredits } from './topicArt'
import { absolute } from './assetUrl'

// The reasoning lessons are loaded on demand (only needed in Learn → Reasoning).
const ReasoningRoute = lazy(() => import('./Reasoning'))
const PhilosopherAtlas = lazy(() => import('./PhilosopherAtlas'))
const PhilosopherCompare = lazy(() => import('./PhilosopherCompare'))
const SchoolAtlas = lazy(() => import('./SchoolAtlas'))
const SchoolCompare = lazy(() => import('./SchoolCompare'))
const SchoolArticlePage = lazy(() => import('./SchoolArticlePage'))
const PersonProfile = lazy(() => import('./PersonProfile'))
const Glossary = lazy(() => import('./GlossaryPage'))

function Loading({ lang }: { lang: Lang }) {
  return (
    <p className="page-loading" role="status">
      {t(lang, lib.loading)}
    </p>
  )
}

// ───────────────────────────────────────── pieces

const eraClass: Record<Era, string> = {
  ancient: 'era-ancient',
  medieval: 'era-medieval',
  modern: 'era-modern',
  contemporary: 'era-contemporary',
}

/** A round "coin" with initials — a portrait stand-in that never pretends to be a likeness. */
export function Medallion({ person, lang, size = 56 }: { person: Philosopher; lang: Lang; size?: number }) {
  const words = person.name[lang].replace(/\(.*\)/, '').trim().split(/\s+/)
  const initials = (words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)).toUpperCase()
  const photo = personPhotos[person.id]
  const [failed, setFailed] = useState(false)
  if (photo && !failed) {
    return (
      <span className={`medallion has-photo ${eraClass[person.era]}`} style={{ width: size, height: size }} aria-hidden="true">
        <img src={photo.src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
        <span className="med-badge">
          <SchoolIcon school={person.schools[0]} size={Math.max(12, size * 0.26)} />
        </span>
      </span>
    )
  }
  return (
    <span className={`medallion ${eraClass[person.era]}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 60 60" width={size} height={size}>
        <circle cx="30" cy="30" r="28" className="med-ring" />
        <circle cx="30" cy="30" r="23" className="med-face" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * Math.PI) / 12
          return <circle key={i} cx={30 + Math.cos(a) * 25.6} cy={30 + Math.sin(a) * 25.6} r={0.7} className="med-dot" />
        })}
        <text x="30" y="36" textAnchor="middle" className="med-text">
          {initials}
        </text>
      </svg>
      <span className="med-badge">
        <SchoolIcon school={person.schools[0]} size={Math.max(12, size * 0.26)} />
      </span>
    </span>
  )
}

/*
 * Learn's own navigation, in three kinds of thing:
 *   philosophical knowledge (schools, philosophers, topics),
 *   a thinking skill (logic and reasoning),
 *   research tools (timeline, glossary).
 * One row with quiet group labels; on narrow screens it scrolls sideways.
 */
const tabGroups = [
  {
    id: 'knowledge',
    label: lib.groupKnowledge,
    items: [
      { id: 'schools', href: href.library, label: lib.tabSchools },
      { id: 'people', href: href.people, label: lib.tabPeople },
      { id: 'topics', href: href.topics, label: lib.tabTopics },
    ],
  },
  { id: 'skills', label: lib.groupSkills, items: [{ id: 'reasoning', href: href.reasoning, label: lib.tabReasoning }] },
  {
    id: 'tools',
    label: lib.groupTools,
    items: [
      { id: 'glossary', href: href.glossary, label: lib.tabGlossary },
    ],
  },
] as const

function Tabs({ tab, lang }: { tab: string; lang: Lang }) {
  // the question of God is one of the topics
  const active = tab === 'god' ? 'topics' : tab
  const [open, setOpen] = useState(false)
  const current = tabGroups.flatMap((g) => g.items.map((item) => ({ group: g, item }))).find((x) => x.item.id === active)
  return (
    <>
      {/* phones: one compact control that opens the three groups */}
      <nav className="lt-mobile" aria-label={t(lang, lib.sections)}>
        <button type="button" className="lt-current" aria-expanded={open} aria-controls="lt-menu" onClick={() => setOpen((o) => !o)}>
          <span>
            <strong>{current ? t(lang, current.item.label) : t(lang, lib.title)}</strong>
          </span>
          <span className="lt-chev" aria-hidden="true" />
        </button>
        {open && (
          <div className="lt-menu" id="lt-menu">
            {tabGroups.map((group) => (
              <div key={group.id} className="lt-menu-group" role="group" aria-label={t(lang, group.label)}>
                {group.items.map((item) => (
                  <a key={item.id} href={item.href} className={active === item.id ? 'on' : ''} aria-current={active === item.id ? 'page' : undefined} onClick={() => setOpen(false)}>
                    {t(lang, item.label)}
                  </a>
                ))}
              </div>
            ))}
            <a className="lt-universe" href={href.universe} onClick={() => setOpen(false)}>
              <Glyph name="universe" size={18} />
              {t(lang, db.universeNav)}
            </a>
          </div>
        )}
      </nav>
      <nav className="tabs lt" aria-label={t(lang, lib.sections)}>
      {tabGroups.map((group) => (
        // the three kinds stay as groups for assistive tech; on screen only a quiet divider separates them
        <div key={group.id} className="lt-group" role="group" aria-label={t(lang, group.label)}>
          <span className="lt-items">
            {group.items.map((item) => (
              <a key={item.id} href={item.href} className={active === item.id ? 'on' : ''} aria-current={active === item.id ? 'page' : undefined}>
                {t(lang, item.label)}
              </a>
            ))}
          </span>
        </div>
      ))}
      {/* the universe is Learn's map of schools and philosophers */}
      <a className="lt-universe" href={href.universe}>
        <Glyph name="universe" size={18} />
        {t(lang, db.universeNav)}
      </a>
      </nav>
    </>
  )
}

// ───────────────────────────────────────── tabs

function CreditRow({ photo, label, lang }: { photo: Photo; label: string; lang: Lang }) {
  if (photo.generated) {
    return (
      <li className="credit-row">
        <img src={photo.src} alt="" loading="lazy" decoding="async" />
        <span className="credit-text">
          <strong>{label}</strong>
          <span className="muted small">{t(lang, photo.artist === 'Google Flow' ? lib.creditsGenerated : lib.creditsProvided)}</span>
        </span>
      </li>
    )
  }
  return (
    <li className="credit-row">
      <img src={photo.src} alt="" loading="lazy" decoding="async" />
      <span className="credit-text">
        <strong>{label}</strong>
        <span className="muted small">
          {photo.artist} ·{' '}
          {photo.licenseUrl ? (
            <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
              {photo.license}
            </a>
          ) : (
            photo.license
          )}{' '}
          ·{' '}
          <a href={photo.page} target="_blank" rel="noopener noreferrer">
            Wikimedia Commons
          </a>
        </span>
      </span>
    </li>
  )
}

function CreditsTab({ lang }: { lang: Lang }) {
  const sceneName = (key: string) => {
    if (key === 'hero') return t(lang, lib.creditsTitleScreen)
    const scene = scenes.find((item) => (item.image ?? item.id) === key)
    if (scene) return `${t(lang, scene.chapter)} — ${t(lang, scene.title)}`
    const meta = problemMetas.find((item) => item.id === key)
    return meta ? t(lang, meta.title) : key
  }
  return (
    <div className="credits">
      <p className="lede-sm">{t(lang, lib.creditsIntro)}</p>
      <h3>{t(lang, lib.creditsScenes)}</h3>
      <ul>
        {/* 'hero' (Yeddi Gümbəz) was the old home background; the dashboard no longer shows it */}
        {Object.entries(scenePhotos)
          .filter(([key]) => key !== 'hero')
          .map(([key, photo]) => (
            <CreditRow key={key} photo={photo} label={sceneName(key)} lang={lang} />
          ))}
      </ul>
      <h3>{t(lang, lib.creditsPeople)}</h3>
      <ul>
        {philosophers
          .filter((person) => personPhotos[person.id])
          .map((person) => (
            <CreditRow key={person.id} photo={personPhotos[person.id]} label={t(lang, person.name)} lang={lang} />
          ))}
      </ul>
      <h3>{t(lang, lib.creditsTopics)}</h3>
      {([['provided', lib.creditsProvidedMany], ['rendered', lib.creditsRendered]] as const).map(([kind, note]) => (
        <figure key={kind} className="credit-strip">
          <figcaption className="muted small">{t(lang, note)}</figcaption>
          <div>
            {topicArtCredits[kind].map((src) => (
              <img key={src} src={absolute(src)} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        </figure>
      ))}
      <p className="muted small">{t(lang, lib.creditsDrawings)}</p>
    </div>
  )
}

// ───────────────────────────────────────── detail pages

// ───────────────────────────────────────── page

export function Library({
  route,
  lang,
  lean,
  onTry,
  progress,
  setProgress,
  onSearch,
  solved = [],
}: {
  route: Exclude<Route, { view: 'home' | 'play' | 'questions' | 'question' | 'challenge' }>
  lang: Lang
  lean: School | null
  onTry: () => void
  progress: Progress
  setProgress: (update: (progress: Progress) => Progress) => void
  /** opens the app-wide search (Ctrl+K) */
  onSearch?: () => void
  /** thought experiments already done (shown on topic pages) */
  solved?: string[]
}) {
  if (route.view === 'school-compare') {
    return (
      <Suspense fallback={<Loading lang={lang} />}>
        <SchoolCompare ids={route.ids} lang={lang} />
      </Suspense>
    )
  }
  if (route.view === 'compare') {
    return (
      <Suspense fallback={<Loading lang={lang} />}>
        <PhilosopherCompare ids={route.ids} lang={lang} />
      </Suspense>
    )
  }
  if (route.view === 'school') {
    return (
      <Suspense fallback={<Loading lang={lang} />}>
        <SchoolArticlePage id={route.id} lang={lang} progress={progress} setProgress={setProgress} onTry={onTry} />
      </Suspense>
    )
  }
  if (route.view === 'person') {
    const person = findPhilosopher(route.id)
    if (person)
      return (
        <Suspense fallback={<Loading lang={lang} />}>
          <PersonProfile person={person} cat={route.cat} lang={lang} />
        </Suspense>
      )
  }
  if (route.view === 'god-view') {
    const view = findView(route.id)
    if (view) return <ViewPage view={view} lang={lang} />
  }
  if (route.view === 'god-arg') {
    const arg = findArg(route.id)
    if (arg) return <ArgPage arg={arg} lang={lang} />
  }
  // the question of God is a topic: the same research page as the others
  if (route.view === 'learn' && route.tab === 'god') {
    return <TopicPage id="god" lang={lang} progress={progress} solved={solved} />
  }
  if (route.view === 'learn' && route.tab === 'topics' && route.focus && findQuestion(route.focus)) {
    return <TopicPage id={route.focus} lang={lang} progress={progress} solved={solved} />
  }
  if (route.view === 'lesson') {
    return (
      <Suspense fallback={<Loading lang={lang} />}>
        <ReasoningRoute
          id={route.id}
          lang={lang}
          progress={progress}
          setProgress={setProgress}
          fallback={
            <Library
              route={{ view: 'learn', tab: 'reasoning' }}
              lang={lang}
              lean={lean}
              onTry={onTry}
              progress={progress}
              setProgress={setProgress}
            />
          }
        />
      </Suspense>
    )
  }
  const tab =
    route.view === 'learn'
      ? route.tab
      : route.view === 'god-view' || route.view === 'god-arg'
        ? 'god'
        : 'schools'
  // a glossary concept is its own full-width page: no Learn header or tabs above it
  const focus = route.view === 'learn' ? route.focus : undefined
  const conceptPage =
    tab === 'glossary' && !!focus && glossary.some((entry) => entry.id === focus && isConcept(entry, new Set(philosophers.map((p) => p.id))))
  if (conceptPage) {
    return (
      <section className="library gloss-route">
        <Suspense fallback={<Loading lang={lang} />}>
          <Glossary lang={lang} focus={focus} />
        </Suspense>
      </section>
    )
  }
  return (
    <section className="library">
      <header className="lib-head">
        <div>
          <h1>{t(lang, tab === 'schools' ? sc.title : tab === 'people' ? at.title : tab === 'topics' ? tp.title : tab === 'reasoning' ? rz.title : tab === 'glossary' ? lib.tabGlossary : lib.title)}</h1>
        </div>
      </header>
      <Tabs tab={tab} lang={lang} />
      {tab === 'schools' && (
        <Suspense fallback={<Loading lang={lang} />}>
          <SchoolAtlas lang={lang} lean={lean} progress={progress} setProgress={setProgress} />
        </Suspense>
      )}
      {tab === 'people' && (
        <Suspense fallback={<Loading lang={lang} />}>
          <PhilosopherAtlas
            lang={lang}
            focus={route.view === 'learn' ? route.focus : undefined}
            onSearch={onSearch}
            progress={progress}
            setProgress={setProgress}
          />
        </Suspense>
      )}
      {tab === 'topics' && <TopicsIndex lang={lang} />}
      {tab === 'reasoning' && (
        <Suspense fallback={<Loading lang={lang} />}>
          <ReasoningRoute lang={lang} progress={progress} setProgress={setProgress} />
        </Suspense>
      )}
      {tab === 'glossary' && (
        <Suspense fallback={<Loading lang={lang} />}>
          <Glossary lang={lang} focus={route.view === 'learn' ? route.focus : undefined} />
        </Suspense>
      )}
      {tab === 'credits' && <CreditsTab lang={lang} />}
    </section>
  )
}

