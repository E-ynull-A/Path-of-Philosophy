import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from 'react'
import { SchoolIcon } from './art'
import { findChallenge } from './challenges'
import { ch, home, lib, qs, reflect, rivalQuestion, schoolInfo, ms, schoolName, sn, t, ui } from './copy'
import { ExperimentsShelf } from './PlayExperiments'
import { PlayFront, PlayNav } from './PlaySection'
import { ChoiceArt } from './StoryChoiceArt'
import { Laurel, ManuscriptPaper, StoryCompanion } from './StoryCompanion'
import { StoryShelf } from './PlayStory'
import {
  applyChoice,
  compassPercents,
  createGame,
  dismissInsight,
  dominantSchool,
  getScene,
  resolveEnding,
  rivals,
  SCHOOLS,
  secondSchool,
  undo,
} from './engine'
import { glossary } from './glossary'
import { JournalPage } from './Journal'
import { critiques } from './endingCritique'
import { epilogueFor } from './epilogue'
import { choiceOf, displayName, freshInsight } from './insights'
import { Library } from './Library'
import { CountUp, SceneStage, SceneText } from './Living'
import { prefersReducedMotion, useReveal } from './motion'
import { Backdrop } from './Backdrop'
import { ProgressContext } from './progressContext'
import { SearchOverlay } from './SearchOverlay'
import { backdropFor } from './backdrops'
import { LogoMark } from './Logo'
import { Shell } from './Shell'
import { findPhilosopher } from './libraryData'
import { problemMetas } from './problems'
import { loadProgress, saveProgress, withVisit, type Progress, withOpened } from './progress'
import { findQuestion } from './questionData'
import { QuestionsIndex } from './Questions'
import { momentsFor, reflectionOf } from './reflection'
import { go, href, parse, useRoute, type Route } from './router'
import { Rich, Term } from './Rich'
import { loadSaved, save } from './storage'
import type { GameState, Insight, JournalEntry, Lang, Mode, School, Weights } from './types'

// The challenge flow is loaded on demand.

/** The content page a route opens, as an item key for "recent" and "explored" (see catalog.ts). */
const ExperimentPage = lazy(() => import('./ExperimentPage'))

function openedKey(route: ReturnType<typeof parse>): string | null {
  const ok = (id?: string) => !!id && /^[a-z0-9-]+$/.test(id)
  switch (route.view) {
    case 'person':
    case 'school':
    case 'question':
    case 'lesson':
    case 'god-view':
    case 'god-arg':
      return ok(route.id) ? `${route.view}:${route.id}` : null
    case 'challenge':
      return ok(route.id) ? `challenge:${route.id}` : null
    case 'play':
      return ok(route.open) ? `experiment:${route.open}` : null
    case 'learn':
      if (route.tab === 'people' && ok(route.focus)) return `person:${route.focus}`
      if (route.tab === 'topics' && ok(route.focus)) return `question:${route.focus}`
      return route.tab === 'glossary' && ok(route.focus) ? `concept:${route.focus}` : null
    default:
      return null
  }
}

/**
 * The top bar stays in reach while reading: it gains a background once the
 * page scrolls, and on phones it tucks away while scrolling down and returns
 * on the way up (CSS decides where tucking applies; see design.css §30).
 */
const ChallengeRoute = lazy(() => import('./Challenge'))
const Dashboard = lazy(() => import('./Dashboard'))
const PersonalList = lazy(() => import('./PersonalLists'))
const TopicInquiry = lazy(() => import('./TopicInquiry'))
const UniversePage = lazy(() => import('./Universe'))

// ───────────────────────────────────────── small pieces

function SchoolLabel({ school, lang, compact }: { school: School; lang: Lang; compact?: boolean }) {
  return (
    <Term
      title={t(lang, schoolName[school])}
      def={t(lang, schoolInfo[school])}
      href={href.school(school)}
      more={t(lang, lib.readMore)}
      compact={compact}
    >
      {t(lang, schoolName[school])}
    </Term>
  )
}

/** Philosopher name with a bio popup (if the glossary knows them), then their tradition or school. */
function Who({ insight, lang }: { insight: Insight; lang: Lang }) {
  const raw = insight.philosopher
  const name = displayName(raw, lang)
  const entry = glossary.find(
    (item) => item.caseSensitive && [...item.stems.az, ...item.stems.en].some((stem) => raw.includes(stem)),
  )
  return (
    <>
      {entry ? (
        <Term
          title={entry.term[lang]}
          def={entry.def[lang]}
          href={findPhilosopher(entry.id) ? href.person(entry.id) : undefined}
          more={t(lang, lib.readMore)}
        >
          {name}
        </Term>
      ) : (
        name
      )}
      {' · '}
      {insight.tradition ? (
        <span className="who-tradition">{t(lang, insight.tradition)}</span>
      ) : (
        <SchoolLabel school={insight.school} lang={lang} />
      )}
    </>
  )
}

/** What kind of text the insight line is, and where it comes from. */
function Provenance({ insight, lang }: { insight: Insight; lang: Lang }) {
  if (!insight.kind && !insight.source) return null
  const kind = insight.kind === 'quote' ? ui.kindQuote : insight.kind === 'paraphrase' ? ui.kindParaphrase : ui.kindSummary
  return (
    <p className={`provenance ${insight.kind ?? 'summary'}`}>
      <span className="prov-kind">{t(lang, kind)}</span>
      {insight.source && (
        <>
          {' · '}
          <span className="prov-source">{t(lang, insight.source)}</span>
        </>
      )}
    </p>
  )
}

/** Rival pairs the player scored on both sides of, with how strongly each side pulled. */
function Tensions({ scores, lang }: { scores: Record<School, number>; lang: Lang }) {
  const pairs = rivals.filter(([a, b]) => scores[a] > 0 && scores[b] > 0)
  if (pairs.length === 0) return <p className="explain">{t(lang, ui.tensionsNone)}</p>
  return (
    <>
      <p className="explain">{t(lang, ui.tensionsBody)}</p>
      <ul className="tensions">
        {pairs.map(([a, b]) => {
          const total = scores[a] + scores[b]
          const left = Math.round((scores[a] / total) * 100)
          return (
            <li key={`${a}-${b}`} className="tension">
              <span className="tension-q">{t(lang, rivalQuestion[`${a}-${b}`])}</span>
              <span className="tension-row">
                <span className="tension-side" data-school={a}>
                  <SchoolIcon school={a} size={14} />
                  {t(lang, schoolName[a])}
                </span>
                <span
                  className="tension-bar"
                  role="img"
                  aria-label={`${t(lang, schoolName[a])} ${left}% — ${t(lang, schoolName[b])} ${100 - left}%`}
                >
                  <span className="tension-a" data-school={a} style={{ width: `${left}%` }} />
                  <span className="tension-b" data-school={b} style={{ width: `${100 - left}%` }} />
                </span>
                <span className="tension-side right" data-school={b}>
                  {t(lang, schoolName[b])}
                  <SchoolIcon school={b} size={14} />
                </span>
              </span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/**
 * After the ending text: moments from the road, what the decision did to the
 * courtyard a month later, and how the start and the end of the road compare.
 * Every sentence is built from the recorded choices.
 */
function LookBack({ game, ending, lang }: { game: GameState; ending: School | 'fractured'; lang: Lang }) {
  const moments = momentsFor(ending, game.journal, game.scores)
  const after = epilogueFor(game.journal)
  const look = reflectionOf(game.journal)
  const startLine =
    look.start?.school &&
    (ending === 'fractured'
      ? reflect.startSplit(schoolName[look.start.school])
      : look.start.school === ending
        ? reflect.startSame(schoolName[look.start.school])
        : reflect.startDiff(schoolName[look.start.school], schoolName[ending]))
  const finalLine =
    look.final?.school &&
    look.before &&
    (look.final.school === look.before
      ? reflect.finalSame(schoolName[look.final.school])
      : reflect.finalDiff(schoolName[look.final.school], schoolName[look.before]))
  return (
    <>
      {moments.length > 0 && (
        <section className="moments" aria-labelledby="moments-title" data-reveal>
          <h3 id="moments-title">{t(lang, reflect.moments)}</h3>
          <p className="explain">{t(lang, ending === 'fractured' ? reflect.momentsFractured : reflect.momentsBody)}</p>
          <ol className="moment-list">
            {moments.map(({ entry, choice, school }) => {
              const from = getScene(entry.sceneId)
              return (
                <li key={entry.choiceId} className="moment" data-school={school}>
                  <span className="moment-scene">
                    <SchoolIcon school={school} size={14} />
                    {from ? `${t(lang, from.chapter)} — ${t(lang, from.title)}` : ''}
                  </span>
                  <span className="moment-choice">{t(lang, choice.text)}</span>
                  <a className="moment-link" href={href.school(school)}>
                    {t(lang, schoolName[school])} →
                  </a>
                </li>
              )
            })}
          </ol>
        </section>
      )}
      {after.length > 0 && (
        <section className="epilogue" aria-labelledby="epilogue-title" data-reveal>
          <h3 id="epilogue-title">{t(lang, reflect.epilogue)}</h3>
          {after.map((line) => (
            <p key={line.en}>{t(lang, line)}</p>
          ))}
        </section>
      )}
      {(startLine || finalLine) && (
        <section className="look-back" aria-labelledby="look-title" data-reveal>
          <h3 id="look-title">{t(lang, reflect.title)}</h3>
          {look.start && (
            <div className="look-row">
              <span className="label">{t(lang, reflect.start)}</span>
              <p className="look-choice">“{t(lang, look.start.choice.text)}”</p>
              {startLine && <p className="explain">{t(lang, startLine)}</p>}
            </div>
          )}
          {look.final && (
            <div className="look-row">
              <span className="label">{t(lang, reflect.final)}</span>
              <p className="look-choice">“{t(lang, look.final.choice.text)}”</p>
              {finalLine && <p className="explain">{t(lang, finalLine)}</p>}
            </div>
          )}
        </section>
      )}
    </>
  )
}

/** "This choice on the compass: Utilitarianism +2 · Buddhism +1" — read from the choice's weights. */
function Moved({ weights, lang, compact = false }: { weights?: Weights; lang: Lang; compact?: boolean }) {
  const items = SCHOOLS.filter((school) => (weights?.[school] ?? 0) > 0).sort((a, b) => (weights?.[b] ?? 0) - (weights?.[a] ?? 0))
  if (items.length === 0) return null
  return (
    <p className={`moved${compact ? ' compact' : ''}`}>
      {!compact && <span className="label">{t(lang, ui.moved)}</span>}
      <span className="moved-list">
        {items.map((school) => (
          <span key={school} className="moved-item" data-school={school}>
            <SchoolIcon school={school} size={14} />
            {t(lang, schoolName[school])} +{weights?.[school]}
          </span>
        ))}
      </span>
    </p>
  )
}

function lastEntry(game: GameState): JournalEntry | undefined {
  return game.journal[game.journal.length - 1]
}

function Compass({
  lang,
  percents,
  highlight,
  values,
  delta,
  reveal = false,
}: {
  lang: Lang
  /** Bar length, relative to the leading school (0–100). */
  percents: Record<School, number>
  highlight?: School
  /** Optional numbers to show (share of all choices, in %). */
  values?: Record<School, number>
  /** Points the last choice added, shown as "+n" next to those schools. */
  delta?: Weights
  /** On the ending page: the bars grow when the compass scrolls into view. */
  reveal?: boolean
}) {
  return (
    <ul className="compass" data-reveal={reveal ? '' : undefined}>
      {SCHOOLS.map((school) => (
        <li
          className={`compass-row${school === highlight ? ' lead' : ''}${(delta?.[school] ?? 0) > 0 ? ' changed' : ''}`}
          key={school}
          data-school={school}
        >
          <span className="compass-top">
            <SchoolIcon school={school} size={15} />
            <SchoolLabel school={school} lang={lang} compact />
            {school === highlight && <em className="lead-tag">{t(lang, ui.closest)}</em>}
            {(delta?.[school] ?? 0) > 0 && (
              <em className="delta-tag" title={t(lang, ui.lastChange)}>
                +{delta?.[school]}
              </em>
            )}
            {values && (
              <span className="compass-value">
                <CountUp value={values[school]} suffix="%" />
              </span>
            )}
          </span>
          <span className="compass-track" aria-hidden="true">
            <span className="compass-fill" style={{ width: `${percents[school]}%` }} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function minus(scores: Record<School, number>, weights?: Weights): Record<School, number> {
  if (!weights) return scores
  return Object.fromEntries(SCHOOLS.map((school) => [school, scores[school] - (weights[school] ?? 0)])) as Record<School, number>
}

function changeLine(weights: Weights | undefined, lang: Lang): string {
  return SCHOOLS.filter((school) => (weights?.[school] ?? 0) > 0)
    .map((school) => `${t(lang, schoolName[school])} +${weights?.[school]}`)
    .join(', ')
}

/** Each school's share of all points, rounded to whole percents. */
function sharesOf(scores: Record<School, number>): Record<School, number> {
  const total = SCHOOLS.reduce((sum, school) => sum + scores[school], 0) || 1
  return Object.fromEntries(SCHOOLS.map((school) => [school, Math.round((scores[school] / total) * 100)])) as Record<School, number>
}

// ───────────────────────────────────────── home & section pieces

type Games = Partial<Record<Mode, GameState>>

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const STORY_STEPS = ROMAN.length

/** Where a saved road stands, in one short line + a 0..1 fraction. */
function progressOf(game: GameState | undefined, lang: Lang) {
  if (!game || (game.history.length === 0 && game.journal.length === 0 && game.solvedProblems.length === 0)) {
    return null
  }
  if (game.sceneId === 'ending' && !game.pendingInsight) {
    return { done: true, line: t(lang, home.finished) + ' ✓', fraction: 1 }
  }
  if (game.mode === 'problems') {
    const solved = game.solvedProblems.length
    return {
      done: false,
      line: `${solved} / ${problemMetas.length} ${t(lang, home.solvedOf)}`,
      fraction: solved / problemMetas.length,
    }
  }
  const scene = getScene(game.sceneId, game)
  if (!scene) return null
  const chapter = ROMAN.indexOf(scene.chapter.az.split(' ·')[0]) + 1
  return {
    done: false,
    line: `${t(lang, home.youAreAt)}: ${t(lang, scene.chapter)}`,
    fraction: Math.max(chapter - 1, 0) / ROMAN.length + 0.1,
  }
}

// ───────────────────────────────────────── app

function validGames(): { lang?: Lang; games: Games } {
  const data = loadSaved()
  const games: Games = {}
  for (const [mode, game] of Object.entries(data?.games ?? {}) as [Mode, GameState][]) {
    // A save from an older story version may point to a scene that no longer exists.
    if (game.sceneId === 'ending' || getScene(game.sceneId, game)) games[mode] = game
  }
  return { lang: data?.lang, games }
}

type LearnRoute = Exclude<
  Route,
  { view: 'home' | 'play' | 'questions' | 'question' | 'challenge' | 'journal' | 'saved' | 'recent' | 'universe' }
>

function isLearn(route: Route): route is LearnRoute {
  return !['home', 'play', 'questions', 'question', 'challenge', 'journal', 'saved', 'recent', 'universe'].includes(route.view)
}

export default function App() {
  const route = useRoute()
  const [initial] = useState(validGames)
  const [lang, setLang] = useState<Lang>(initial.lang ?? 'az')
  const [games, setGames] = useState<Games>(initial.games)
  const [progress, setProgressState] = useState<Progress>(loadProgress)
  const [journalOpen, setJournalOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  // The choice being recorded: shown as selected for a moment before the insight card opens.
  const [picked, setPicked] = useState<string | null>(null)
  const pickTimer = useRef<number | undefined>(undefined)
  const continueRef = useRef<HTMLButtonElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const lastSceneId = useRef<string | undefined>(undefined)
  const endingRef = useRef<HTMLDivElement>(null)

  // an experiment the reader has already decided opens as its page of notes, not as the game
  const dossierId =
    route.view === 'play' && route.mode === 'problems' && route.open && games.problems?.solvedProblems.includes(route.open) ? route.open : undefined
  const dossierMeta = dossierId ? problemMetas.find((meta) => meta.id === dossierId) : undefined
  const dossierScene = dossierId ? getScene(dossierId) : undefined
  const mode: Mode | undefined = route.view === 'play' && !dossierId ? route.mode : undefined
  const game: GameState | undefined = mode ? (games[mode] ?? createGame(mode)) : undefined
  const scene = game ? getScene(game.sceneId, game) : undefined
  const scores = game?.scores
  const percents = scores ? compassPercents(scores) : null
  const atEnd = !!game && game.sceneId === 'ending' && !game.pendingInsight
  const ending = atEnd && game ? resolveEnding(game) : null
  const isHub = scene?.id === 'problems-hub'
  // the main story reads as a manuscript; the experiments keep the plain reader
  const story = game?.mode === 'main'
  const sheet = game?.mode === 'problems'
  // The insight card shows the current text of the choice just made (saved copies may be older).
  const pendingEntry = game?.pendingInsight ? lastEntry(game) : undefined
  const shown: Insight | null = game?.pendingInsight
    ? pendingEntry
      ? freshInsight(pendingEntry)
      : game.pendingInsight.insight
    : null
  const shownWeights = pendingEntry ? choiceOf(pendingEntry)?.weights : undefined
  const shownChoice = pendingEntry ? choiceOf(pendingEntry) : undefined
  // Side compass: while the insight card is open it still shows the scores *before* this choice,
  // so closing the card lets the bars move — the consequence of the choice, made visible.
  const sideScores = game ? (game.pendingInsight ? minus(game.scores, shownWeights) : game.scores) : undefined
  const sidePercents = sideScores ? compassPercents(sideScores) : null
  const sideJournal = game ? (game.pendingInsight ? game.journal.slice(0, -1) : game.journal) : []
  const sideLead = game && sideJournal.length > 0 && sideScores ? dominantSchool(sideScores, sideJournal) : null
  const lastDone = game && !game.pendingInsight ? lastEntry(game) : undefined
  const lastWeights = lastDone ? choiceOf(lastDone)?.weights : undefined

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Keep the session so a refresh does not wipe the road.
  useEffect(() => {
    save({ lang, games })
  }, [lang, games])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  function setProgress(updateProgress: (current: Progress) => Progress) {
    setProgressState(updateProgress)
  }

  const solvedRef = useRef<string[]>([])
  useEffect(() => {
    solvedRef.current = games.problems?.solvedProblems ?? []
  }, [games.problems])
  const solvedNow = () => solvedRef.current

  // #/play/experiments/<id> (links from questions and challenges): open that experiment
  // from the hub if it is free to open, then continue at #/play/experiments.
  useEffect(() => {
    function openFromHash() {
      const target = parse(window.location.hash)
      if (target.view !== 'play' || !target.open) return
      const id = target.open
      setGames((all) => {
        const current = all.problems ?? createGame('problems')
        const free = current.sceneId === 'problems-hub' && !current.pendingInsight && !current.solvedProblems.includes(id)
        return problemMetas.some((meta) => meta.id === id) && free
          ? { ...all, problems: applyChoice(current, `open-${id}`) }
          : all
      })
      // an experiment already decided keeps its address: that is its page of notes
      if (solvedNow().includes(id)) return
      window.history.replaceState(null, '', href.experiments)
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
    window.addEventListener('hashchange', openFromHash)
    const first = window.setTimeout(openFromHash, 0)
    return () => {
      window.removeEventListener('hashchange', openFromHash)
      window.clearTimeout(first)
    }
  }, [])

  // Remember which big questions were opened (shown as "read" on the questions page).
  useEffect(() => {
    function noteVisit() {
      const target = parse(window.location.hash)
      if (target.view === 'question' && findQuestion(target.id)) setProgressState((p) => withVisit(p, target.id))
      // the same question opened as a topic inside Learn counts the same way
      if (target.view === 'learn' && target.tab === 'topics' && target.focus && findQuestion(target.focus)) {
        const id = target.focus
        setProgressState((p) => withVisit(p, id))
      }
      if (target.view === 'learn' && target.tab === 'god') setProgressState((p) => withOpened(withVisit(p, 'god'), 'question:god'))
      const key = openedKey(target)
      if (key) setProgressState((p) => withOpened(p, key))
    }
    window.addEventListener('hashchange', noteVisit)
    const first = window.setTimeout(noteVisit, 0)
    return () => {
      window.removeEventListener('hashchange', noteVisit)
      window.clearTimeout(first)
    }
  }, [])

  // Ctrl+K / ⌘K opens the universal search from anywhere.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (game?.pendingInsight) continueRef.current?.focus()
  }, [game?.pendingInsight])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [game?.sceneId])

  // A new scene: move focus to its title, so keyboard and screen-reader users start reading there.
  useEffect(() => {
    const id = game?.sceneId
    if (lastSceneId.current && id && id !== lastSceneId.current && !game?.pendingInsight) {
      titleRef.current?.focus({ preventScroll: true })
    }
    lastSceneId.current = id
  }, [game?.sceneId, game?.pendingInsight])

  useEffect(() => () => window.clearTimeout(pickTimer.current), [])

  // Ending page: the sections further down fade in as they scroll into view.
  useReveal(endingRef, [atEnd, ending?.id])

  // a new page starts at the top — but opening or closing a thinker's panel in the
  // philosopher atlas is not a new page: the gallery keeps its place
  const scrollKey = route.view === 'learn' && route.tab === 'people' ? `learn:${route.tab}` : JSON.stringify(route)
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [scrollKey])

  function setGame(next: GameState) {
    setGames((all) => ({ ...all, [next.mode]: next }))
  }

  function start(which: Mode) {
    setGames((all) => ({ ...all, [which]: createGame(which) }))
    setCopied(false)
    go(which === 'main' ? href.story : href.experiments)
    window.scrollTo({ top: 0 })
  }

  /**
   * Record a choice. Story decisions are shown as selected for a short moment first
   * (skipped when the user prefers reduced motion); opening an experiment is immediate.
   */
  function choose(choiceId: string, deliberate = true) {
    if (!game || picked) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!deliberate || reduce) {
      setGame(applyChoice(game, choiceId))
      return
    }
    const from = game
    setPicked(choiceId)
    pickTimer.current = window.setTimeout(() => {
      setPicked(null)
      setGame(applyChoice(from, choiceId))
    }, 320)
  }

  function continueAfterInsight() {
    if (game) setGame(dismissInsight(game))
  }

  function stepBack() {
    if (game) setGame(undo(game))
  }

  async function copyResult() {
    if (!ending || !percents) return
    const lines = [
      `${t(lang, ui.title)} — ${t(lang, ending.title)}`,
      ...SCHOOLS.map((school) => `${t(lang, schoolName[school])}: ${sharesOf(game!.scores)[school]}%`),
    ]
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  // Keyboard (play pages only): number keys pick a choice, Enter / Space closes the insight card.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!game || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
      const target = event.target as HTMLElement | null
      // Never steal keys while typing.
      if (target?.closest('input, textarea')) return
      if (game.pendingInsight) {
        // Let Enter / Space work normally on a focused link, term or toggle.
        const onControl = target?.closest('.term, .tip, summary, a, button, .lang, .tabs')
        if (!onControl && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          continueAfterInsight()
        }
        return
      }
      // the experiments' front page has no numbered choices
      if (atEnd || !scene || picked || isHub) return
      // number keys pick a choice only while focus is in the scene itself, so a stray "2"
      // (speech input, a key pressed elsewhere on the page) never makes a decision (WCAG 2.1.4)
      if (!target?.closest('.scene')) return
      const index = Number(event.key) - 1
      if (Number.isInteger(index) && index >= 0 && index < scene.choices.length) {
        choose(scene.choices[index].id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const lead = ending && ending.school !== 'fractured' ? ending.school : undefined
  const runnerUp =
    ending && game ? secondSchool(game.scores, lead ?? dominantSchool(game.scores, game.journal)) : null
  const picture = scene && !isHub ? (scene.image ?? scene.id) : undefined
  const leanGame = games.main?.journal.length ? games.main : games.problems
  const leanSchool = leanGame && leanGame.journal.length > 0 ? dominantSchool(leanGame.scores, leanGame.journal) : null
  const section =
    route.view === 'home' || route.view === 'saved' || route.view === 'recent'
      ? null
      : route.view === 'journal'
        ? 'journal'
        : route.view === 'play' || route.view === 'challenge'
        ? 'play'
        : route.view === 'questions' || route.view === 'question'
          ? 'questions'
          : 'learn'
  const backdrop = backdropFor(route)
  // Home hero: "continue" once the story has begun and is not finished (display only).
  const storyProgress = progressOf(games.main, lang)
  const canRestart = !!game && (game.history.length > 0 || game.journal.length > 0 || atEnd)
  const store = { progress, setProgress }
  const searchLayer = searchOpen && <SearchOverlay lang={lang} onClose={() => setSearchOpen(false)} />
  // the margin notes (Sual, the compass, the journal): beside a scene, and under the experiments' front page
  const sidePanel =
    game && percents ? (
    <aside className="side">
      <section className="side-block">
        <div className="sual-head">
          <LogoMark size={28} />
          <h2>{t(lang, ui.sual)}</h2>
        </div>
        <p className="sual">{t(lang, ui.sualIntro)}</p>
      </section>
      <section className="side-block">
        <h2>{t(lang, ui.compass)}</h2>
        <p className="hint">{t(lang, ui.compassHint)}</p>
        <Compass
          lang={lang}
          percents={sidePercents ?? percents}
          highlight={sideLead ?? undefined}
          delta={lastWeights}
        />
        {game.journal.length === 0 && <p className="compass-empty">{t(lang, ui.compassEmpty)}</p>}
        <p className="sr-only" aria-live="polite">
          {lastWeights ? `${t(lang, ui.lastChange)}: ${changeLine(lastWeights, lang)}` : ''}
        </p>
      </section>
      <section className="side-block">
        <button
          type="button"
          className="journal-toggle"
          aria-expanded={journalOpen}
          onClick={() => setJournalOpen((open) => !open)}
        >
          <span>
            {t(lang, ui.journal)}
            {game.journal.length > 0 && <span className="count-chip">{game.journal.length}</span>}
          </span>
          <span className={`chev${journalOpen ? ' up' : ''}`} aria-hidden="true" />
        </button>
        {journalOpen && (
          <div className="journal">
            {game.journal.length === 0 && <p className="explain">{t(lang, ui.emptyJournal)}</p>}
            {[...game.journal].reverse().map((entry) => {
              const insight = freshInsight(entry)
              const made = choiceOf(entry)
              return (
                <div className="entry" key={`${entry.sceneId}-${entry.choiceId}`}>
                  {made && (
                    <span className="entry-choice">
                      <span className="label">{t(lang, ui.youChose)}</span>
                      {t(lang, made.text)}
                    </span>
                  )}
                  <strong>
                    <Who insight={insight} lang={lang} />
                  </strong>
                  <span className={`entry-quote${insight.kind === 'summary' ? ' summary' : ''}`}>
                    {insight.kind === 'summary' ? t(lang, insight.quote) : `“${t(lang, insight.quote)}”`}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </aside>
    ) : null
  if (route.view === 'home') {
    return (
      <ProgressContext.Provider value={store}>
        <Shell lang={lang} setLang={setLang} route={route} onSearch={() => setSearchOpen(true)}>
          <Suspense
            fallback={
              <p className="page-loading" role="status">
                {t(lang, lib.loading)}
              </p>
            }
          >
            <Dashboard lang={lang} progress={progress} setProgress={setProgress} games={games} story={storyProgress} />
          </Suspense>
        </Shell>
        {searchLayer}
      </ProgressContext.Provider>
    )
  }

  return (
    <ProgressContext.Provider value={store}>
      <Shell lang={lang} setLang={setLang} route={route} onSearch={() => setSearchOpen(true)}>
      {backdrop && <Backdrop key={`${backdrop.key}-${backdrop.treatment}`} spec={backdrop} />}
      <div className={`app${section ? ` in-${section}` : ''}`} data-backdrop={backdrop?.treatment}>
        {route.view === 'journal' && <JournalPage lang={lang} progress={progress} setProgress={setProgress} />}

        {route.view === 'universe' && (
          <Suspense
            fallback={
              <p className="page-loading" role="status">
                {t(lang, lib.loading)}
              </p>
            }
          >
            <UniversePage lang={lang} progress={progress} />
          </Suspense>
        )}
        {(route.view === 'saved' || route.view === 'recent') && (
          <Suspense
            fallback={
              <p className="page-loading" role="status">
                {t(lang, lib.loading)}
              </p>
            }
          >
            <PersonalList kind={route.view} lang={lang} progress={progress} setProgress={setProgress} />
          </Suspense>
        )}

        {route.view === 'questions' && (
          <QuestionsIndex lang={lang} progress={progress} solved={games.problems?.solvedProblems ?? []} />
        )}
        {route.view === 'question' &&
          (() => {
            const question = findQuestion(route.id)
            return question ? (
              <Suspense
                fallback={
                  <p className="page-loading" role="status">
                    {t(lang, lib.loading)}
                  </p>
                }
              >
                <TopicInquiry
                  key={question.id}
                  question={question}
                  lang={lang}
                  solved={games.problems?.solvedProblems ?? []}
                  crumbs={
                    <a className="back" href={href.questions}>
                      {t(lang, qs.back)}
                    </a>
                  }
                />
              </Suspense>
            ) : (
              <QuestionsIndex lang={lang} progress={progress} solved={games.problems?.solvedProblems ?? []} />
            )
          })()}

        {route.view === 'challenge' && (
          <Suspense
            fallback={
              <p className="page-loading" role="status">
                {t(lang, lib.loading)}
              </p>
            }
          >
            <ChallengeRoute id={route.id} lang={lang} progress={progress} setProgress={setProgress} />
          </Suspense>
        )}

        {isLearn(route) && (
          <Library
            route={route}
            lang={lang}
            solved={games.problems?.solvedProblems ?? []}
            onSearch={() => setSearchOpen(true)}
            progress={progress}
            setProgress={setProgress}
            lean={leanSchool}
            onTry={() => {
              if (!games.main || games.main.sceneId === 'ending') start('main')
              else go(href.story)
            }}
          />
        )}

        {dossierMeta && dossierScene && (
          <Suspense
            fallback={
              <p className="page-loading" role="status">
                {t(lang, lib.loading)}
              </p>
            }
          >
            <ExperimentPage
              key={dossierMeta.id}
              lang={lang}
              meta={dossierMeta}
              scene={dossierScene}
              chosen={games.problems?.journal.find((entry) => entry.sceneId === dossierMeta.id)?.choiceId}
            />
          </Suspense>
        )}

        {route.view === 'play' && route.shelf === 'stories' && (
          <PlayFront lang={lang} active="story" title={t(lang, sn.stHeroTitle)}>
            <StoryShelf lang={lang} game={games.main} at={progressOf(games.main, lang)} onRestart={() => start('main')} />
          </PlayFront>
        )}

        {game && !atEnd && scene && isHub && (
          <PlayFront lang={lang} active="experiments" title={t(lang, sn.exTitle)}>
            <ExperimentsShelf lang={lang} scene={scene} game={game} onPick={(id) => choose(id, false)} />
            {game.journal.length > 0 && <div className="ex-notes">{sidePanel}</div>}
          </PlayFront>
        )}

        {mode && (!isHub || atEnd) && (
          <PlayNav key={mode} lang={lang} active={mode === 'main' ? 'story' : 'experiments'} compact restart={canRestart ? { onRestart: () => start(mode) } : undefined} />
        )}

        {game && !atEnd && scene && percents && !isHub && (
          <div className={`layout mode-${game.mode}`}>
              <article className={`scene reader${story ? ' manuscript' : ''}${sheet ? ' ex-sheet' : ''}`} key={scene.id}>
                {story && <ManuscriptPaper />}
                {sheet && <SheetCorners />}
                {story && scene.step ? (
                  <header className="ms-head">
                    <span className="ms-chapter">
                      <span className="ms-roman">{ROMAN[scene.step - 1]}</span>
                      <span className="ms-chapter-name">{t(lang, scene.chapter).split(' · ').slice(1).join(' · ')}</span>
                    </span>
                    <ol className="steps ms-steps" aria-label={t(lang, ms.chapterOf(scene.step, STORY_STEPS))}>
                      {ROMAN.map((_, i) => i + 1).map((n) => (
                        <li key={n} className={n < scene.step! ? 'done' : n === scene.step ? 'now' : ''} />
                      ))}
                    </ol>
                    <span className="ms-rule" aria-hidden="true" />
                    <span className="ms-ribbon" title={t(lang, ms.kept)}>
                      <span className="sr-only">{t(lang, ms.kept)}</span>
                      <Laurel />
                    </span>
                  </header>
                ) : (
                  <header className="reader-head">
                    <span className="chapter">{t(lang, scene.chapter)}</span>
                    {scene.step && (
                      <ol className="steps" aria-label={`${scene.step} / ${STORY_STEPS}`}>
                        {ROMAN.map((_, i) => i + 1).map((n) => (
                          <li key={n} className={n < scene.step! ? 'done' : n === scene.step ? 'now' : ''} />
                        ))}
                      </ol>
                    )}
                  </header>
                )}
                {picture && <SceneStage picture={picture} />}
                {game.lastEcho && (
                  <p className="echo">
                    <strong>{t(lang, ui.echoLabel)}</strong>
                    {t(lang, game.lastEcho)}
                  </p>
                )}
                <h1 className="scene-title" ref={titleRef} tabIndex={-1}>
                  {t(lang, scene.title)}
                </h1>
                {sheet && <SheetFlourish />}
                <SceneText scene={scene} lang={lang} recallLabel={t(lang, ui.recallLabel)} />
                {scene.prompt && (
                  <div className="prompt-box">
                    {story ? (
                      <>
                        <span className="sr-only">{t(lang, ms.question)}: </span>
                        <Rich className="prompt" text={scene.prompt} lang={lang} />
                        <span className="ms-q-flourish" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span className="prompt-mark" aria-hidden="true">?</span>
                        <Rich className="prompt" text={scene.prompt} lang={lang} />
                      </>
                    )}
                  </div>
                )}
                {story && (
                  <div className="ms-decide">
                    <span className="ms-decide-crest" aria-hidden="true">
                      <span className="ms-decide-line" />
                      <svg className="ms-decide-sprig" viewBox="0 0 16 32" focusable="false">
                        <path d="M14 29c-5.5-1.5-9-6.5-9-13" fill="none" />
                        <path d="M5.6 20.5c-2-.3-3.4-1.6-3.8-3.4 2-.1 3.4.8 3.8 3.4zM6.6 16.6c-1.9-.6-3-2.1-3-3.9 1.9.3 3.1 1.5 3 3.9zM8.6 23.6c-1.6 1.2-3.5 1.3-5 .3 1.4-1.3 3.2-1.4 5-.3zM7.9 13c-1.4-1.1-1.9-2.8-1.4-4.5 1.6.8 2.2 2.4 1.4 4.5z" />
                      </svg>
                      <span className="ms-decide-seal">
                        <svg viewBox="0 0 24 24" focusable="false">
                          <path d="M12 3.5v16M7.5 20h9M4.5 7h15M12 3.5l.8 1.2M6.5 7L3.8 13c.5 1.2 1.6 1.9 2.7 1.9s2.2-.7 2.7-1.9zM17.5 7l-2.7 6c.5 1.2 1.6 1.9 2.7 1.9s2.2-.7 2.7-1.9z" />
                        </svg>
                      </span>
                      <svg className="ms-decide-sprig is-right" viewBox="0 0 16 32" focusable="false">
                        <path d="M14 29c-5.5-1.5-9-6.5-9-13" fill="none" />
                        <path d="M5.6 20.5c-2-.3-3.4-1.6-3.8-3.4 2-.1 3.4.8 3.8 3.4zM6.6 16.6c-1.9-.6-3-2.1-3-3.9 1.9.3 3.1 1.5 3 3.9zM8.6 23.6c-1.6 1.2-3.5 1.3-5 .3 1.4-1.3 3.2-1.4 5-.3zM7.9 13c-1.4-1.1-1.9-2.8-1.4-4.5 1.6.8 2.2 2.4 1.4 4.5z" />
                      </svg>
                      <span className="ms-decide-line" />
                    </span>
                    <strong>{t(lang, ms.decide)}</strong>
                    <span className="ms-decide-hint">{t(lang, ms.decideHint)}</span>
                  </div>
                )}
                <div className={`choices${picked ? ' deciding' : ''}${story ? ' ms-choices' : ''}`}>
                  {scene.choices.map((choice, index) => (
                    <button
                      key={choice.id}
                      type="button"
                      className={`choice${picked === choice.id ? ' chosen' : ''}`}
                      style={{ '--i': index } as CSSProperties}
                      aria-pressed={picked === choice.id}
                      aria-disabled={picked !== null && picked !== choice.id}
                      onClick={() => choose(choice.id)}
                    >
                      <span className="num" aria-hidden="true">
                        {picked === choice.id ? '✓' : index + 1}
                      </span>
                      {story && (
                        <span className="ms-choice-medal" aria-hidden="true">
                          <ChoiceArt id={choice.id} />
                        </span>
                      )}
                      <span className="ms-choice-text">{t(lang, choice.text)}</span>
                      {sheet && (
                        <svg className="ex-choice-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <path d="M4 12h15M13 6l6 6-6 6" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
                <p className="sr-only" aria-live="polite">
                  {picked ? t(lang, ui.choosing) : ''}
                </p>
                {story && scene.step ? (
                  <footer className="ms-foot">
                    {game.history.length > 0 ? (
                      <button type="button" className="undo ms-prev" onClick={stepBack}>
                        {t(lang, ms.prevChapter)}
                      </button>
                    ) : (
                      <span className="ms-first">{t(lang, ms.firstChapter)}</span>
                    )}
                    <span className="ms-foot-status">
                      <span>{t(lang, ms.readSoFar(scene.step - 1, STORY_STEPS))}</span>
                      {game.journal.length > 0 && <span> · {t(lang, ms.decisions(game.journal.length))}</span>}
                    </span>
                    <span className="ms-next">{t(lang, ms.nextBy)} ↑</span>
                    <span className="keys-hint">{t(lang, ui.keysHint)}</span>
                  </footer>
                ) : (
                  <>
                  {sheet && <SheetFlourish />}
                  <footer className="reader-foot">
                    {game.history.length > 0 ? (
                      <button type="button" className="undo" onClick={stepBack}>
                        {t(lang, ui.undo)}
                      </button>
                    ) : (
                      <span />
                    )}
                    <span className="keys-hint">{t(lang, ui.keysHint)}</span>
                  </footer>
                  </>
                )}
              </article>

            {story ? <StoryCompanion lang={lang} game={game} journal={sideJournal} lead={sideLead} last={lastWeights} /> : sidePanel}
          </div>
        )}

        {game?.pendingInsight && shown && (
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="insight-who">
            <div className="card" data-school={shown.school}>
              {shownChoice && (
                <p className="recorded">
                  <span className="recorded-mark" aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    <strong>{t(lang, ui.recorded)}.</strong> <em>{t(lang, shownChoice.text)}</em>
                  </span>
                </p>
              )}
              <div className="card-head">
                <span className="card-icon">
                  <SchoolIcon school={shown.school} size={26} />
                </span>
                <div className="who" id="insight-who">
                  <Who insight={shown} lang={lang} />
                </div>
              </div>
              <blockquote className={shown.kind === 'summary' ? 'summary' : undefined}>{t(lang, shown.quote)}</blockquote>
              <Provenance insight={shown} lang={lang} />
              <div className="label">{t(lang, ui.plain)}</div>
              <Rich className="explain" text={shown.explain} lang={lang} />
              {shown.think && (
                <div className="think">
                  <div className="label">{t(lang, ui.think)}</div>
                  <p>{t(lang, shown.think)}</p>
                </div>
              )}
              <Moved weights={shownWeights} lang={lang} />
              <p className="echo">{t(lang, game.pendingInsight.echo)}</p>
              <button
                type="button"
                className="primary"
                ref={continueRef}
                onClick={continueAfterInsight}
              >
                {t(lang, ui.continue)}
              </button>
            </div>
          </div>
        )}

        {game && ending && percents && (
          <section className={`ending scene ending-${lead ?? 'fractured'}`}>
            <div className="ending-plate">
              <span className="ending-mark" aria-hidden="true">
                {lead ? <SchoolIcon school={lead} size={300} /> : null}
              </span>
              {game.lastEcho && (
                <p className="echo">
                  <strong>{t(lang, ui.lastStep)}. </strong>
                  {t(lang, game.lastEcho)}
                </p>
              )}
              <div className="ending-head">
                <span className="ending-icon">
                  {lead ? (
                    <SchoolIcon school={lead} size={44} />
                  ) : (
                    <span className="crack" aria-hidden="true">
                      ⟡
                    </span>
                  )}
                </span>
                <div>
                  <div className="chapter">{t(lang, ui.yourPath)}</div>
                  <h1>{t(lang, ending.title)}</h1>
                </div>
              </div>
            </div>
            <div className="ending-body" ref={endingRef}>
              <Rich className="body" text={ending.body} lang={lang} />
              {lead && (
                <a className="inline-link" href={href.school(lead)}>
                  {t(lang, lib.openLibrary)}
                </a>
              )}

              {game.mode === 'main' && <LookBack game={game} ending={lead ?? 'fractured'} lang={lang} />}

              <div className="end-question" data-reveal>
                <span className="label">{t(lang, reflect.question)}</span>
                <p>{t(lang, ending.question)}</p>
              </div>

              <h3 data-reveal>{t(lang, ui.yourCompass)}</h3>
              <Compass lang={lang} percents={percents} highlight={lead} values={sharesOf(game.scores)} reveal />
              {runnerUp && (
                <p className="explain near">
                  <strong>{t(lang, ui.alsoNear)}.</strong> {t(lang, ui.alsoNearBody)}{' '}
                  <SchoolLabel school={runnerUp} lang={lang} />
                </p>
              )}
              {lead && runnerUp && game.scores[lead] - game.scores[runnerUp] <= 1 && (
                <p className="close-call">
                  {t(lang, game.scores[lead] === game.scores[runnerUp] ? ui.closeTie : ui.closeNear)}
                </p>
              )}

              <div className="measures" data-reveal>
                <span className="label">{t(lang, ui.measuresTitle)}</span>
                <p>{t(lang, ui.measuresBody)}</p>
              </div>

              <h3 data-reveal>{t(lang, ui.tensionsTitle)}</h3>
              <Tensions scores={game.scores} lang={lang} />

              <h3 data-reveal>{t(lang, ui.critiqueTitle)}</h3>
              {(() => {
                const critique = critiques[lead ?? 'fractured']
                const challenge = critique.challenge ? findChallenge(critique.challenge) : undefined
                return (
                  <div className="critique" data-reveal>
                    <div className="critique-part objection">
                      <span className="label">{t(lang, ui.critiqueObjection)}</span>
                      <p>{t(lang, critique.objection)}</p>
                    </div>
                    <div className="critique-part reply">
                      <span className="label">{t(lang, ui.critiqueReply)}</span>
                      <p>{t(lang, critique.reply)}</p>
                    </div>
                    <a className="challenge-link" href={challenge ? href.challenge(challenge.id) : href.challenges}>
                      <span className="label">{t(lang, ui.critiqueChallenge)}</span>
                      <strong>{challenge ? t(lang, challenge.title) : t(lang, ch.title)}</strong>
                      <span className="muted">{challenge ? t(lang, challenge.short) : t(lang, ch.hint)}</span>
                    </a>
                  </div>
                )
              })()}

              <h3 data-reveal>{t(lang, ui.reading)}</h3>
              <ul className="reads" data-reveal>
                {ending.reading.map((item) => (
                  <li key={t('en', item.work)}>
                    <strong>{t(lang, item.work)}</strong>
                    <div className="explain">{t(lang, item.why)}</div>
                  </li>
                ))}
              </ul>

              {game.journal.length > 0 && (
                <details className="road">
                  <summary>
                    {t(lang, ui.yourRoad)} · {game.journal.length}
                  </summary>
                  <ol>
                    {game.journal.map((entry) => {
                      const from = getScene(entry.sceneId)
                      const insight = freshInsight(entry)
                      const made = choiceOf(entry)
                      return (
                        <li key={`${entry.sceneId}-${entry.choiceId}`}>
                          <span className="road-scene">{from ? t(lang, from.title) : ''}</span>
                          {made && <span className="road-choice">{t(lang, made.text)}</span>}
                          <span className="road-who">
                            {displayName(insight.philosopher, lang)} ·{' '}
                            {insight.tradition ? t(lang, insight.tradition) : t(lang, schoolName[insight.school])}
                          </span>
                          <Moved weights={made?.weights} lang={lang} compact />
                        </li>
                      )
                    })}
                  </ol>
                </details>
              )}

              {game.mode === 'main' && <p className="explain">{t(lang, ui.tryOther)}</p>}
              <div className="ending-actions">
                <button type="button" className="primary" onClick={() => start(game.mode)}>
                  {game.mode === 'main' ? t(lang, ui.playAgainMain) : t(lang, home.restart)}
                </button>
                {game.mode === 'main' ? (
                  <a className="ghost btn-link" href={href.experiments}>
                    {t(lang, ui.openProblems)}
                  </a>
                ) : (
                  <a className="ghost btn-link" href={href.story}>
                    {t(lang, home.story)} →
                  </a>
                )}
                <button type="button" className="ghost" onClick={copyResult}>
                  {copied ? t(lang, ui.copied) : t(lang, ui.copyResult)}
                </button>
                <a className="ghost btn-link" href={href.learn}>
                  {t(lang, home.learnTitle)} →
                </a>
              </div>
            </div>
          </section>
        )}
        <footer className="site-footer">
          <a href={href.credits}>{t(lang, lib.footerCredits)}</a>
        </footer>
      </div>
      </Shell>
      {searchLayer}
    </ProgressContext.Provider>
  )
}

/** The engraved corners of a thought-experiment sheet. */
function SheetCorners() {
  return (
    <>
      {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
        <svg key={corner} className={`ex-corner ex-${corner}`} viewBox="0 0 60 60" aria-hidden="true" focusable="false">
          <path d="M4 56V18C4 10 10 4 18 4h38" />
          <path d="M10 56V22c0-7 5-12 12-12h34" />
          <path d="M18 18c4-6 10-7 14-4-5 1-8 4-9 9-2-4-1-4-5-5zM18 18c-6 4-7 10-4 14 1-5 4-8 9-9-4-2-4-1-5-5z" />
          <circle cx="16" cy="16" r="2" />
        </svg>
      ))}
    </>
  )
}

/** A small centred flourish between the parts of a thought-experiment sheet. */
function SheetFlourish() {
  return (
    <span className="ex-flourish" aria-hidden="true">
      <svg viewBox="0 0 60 16" focusable="false">
        <path d="M30 2c2 3 2 5 0 7-2-2-2-4 0-7zM30 9c3-1 6 0 8 2-3 1-6 1-8-2zM30 9c-3-1-6 0-8 2 3 1 6 1 8-2zM30 9v5" />
        <circle cx="16" cy="9" r="1.3" />
        <circle cx="44" cy="9" r="1.3" />
      </svg>
    </span>
  )
}
