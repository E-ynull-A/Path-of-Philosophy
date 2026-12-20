import React, { useEffect, useRef, useState, type ReactNode } from 'react'
import { absolute } from './assetUrl'
import { findChallenge } from './challenges'
import { ch, db, home, lib, qs, sn, t } from './copy'
import { dayStamp, questionOfTheDay } from './dailyQuestions'
import { Glyph } from './Glyph'
import { problemMetas } from './problems'
import { MAX_TEXT, withDraftNote, withNote, type Progress, type Stamp } from './progress'
import { questions } from './questionData'
import { lessons } from './reasoningData'
import { lessonStatus } from './reasoningLogic'
import { href } from './router'
import type { GameState, Lang, Mode, Text } from './types'
import type { ItemType } from './catalog'
import { thumbOf } from './thumbs'
import { useCatalog } from './useCatalog'
import { draftStage } from './debate/flow'

/*
 * The personal dashboard (home, #/). Every number and every item comes from
 * what is saved in this browser — the story save (storage.ts) and the
 * thinking progress (progress.ts). Nothing here is invented: with no activity
 * the panels say so and point to a first step.
 */

type SetProgress = (update: (progress: Progress) => Progress) => void
type Games = Partial<Record<Mode, GameState>>

export type DashboardProps = {
  lang: Lang
  progress: Progress
  setProgress: SetProgress
  games: Games
  /** The story's place, as the play cards show it (null when not started). */
  story: { line: string; fraction: number; done: boolean } | null
  notice?: ReactNode
}

// ───────────────────────────────────────── what can be resumed

type Resume = {
  key: string
  kind: keyof typeof db.kinds
  title: string
  line: string
  fraction?: number
  href: string
  /** catalog-style key for the little picture (thumbs.ts) */
  thumb: string
}

/**
 * Open threads, most specific first:
 * an unfinished challenge, the story,
 * a half-done reasoning lesson, the thought experiments.
 */
function resumables(lang: Lang, progress: Progress, games: Games, story: DashboardProps['story']): Resume[] {
  const out: Resume[] = []
  const draft = Object.values(progress.drafts)
    .filter((run) => run && run.step !== 'intro')
    .sort((a, b) => (b?.startedAt ?? 0) - (a?.startedAt ?? 0))[0]
  const challenge = draft ? findChallenge(draft.id) : undefined
  if (draft && challenge) {
    const stage = draftStage(draft)
    out.push({
      key: 'challenge',
      kind: 'challenge',
      title: t(lang, challenge.title),
      line: t(lang, ch.atStage(stage, ch.how[stage - 1])),
      fraction: (stage - 1) / 5,
      href: href.challenge(challenge.id),
      thumb: `challenge:${challenge.id}`,
    })
  }
  if (story && !story.done) {
    out.push({ key: 'story', kind: 'story', title: t(lang, home.story), line: story.line, fraction: Math.min(story.fraction, 1), href: href.story, thumb: 'story:main' })
  }
  for (const lesson of lessons) {
    const s = lessonStatus(lesson, progress)
    if (s.answered > 0 && !s.complete) {
      out.push({
        key: `lesson:${lesson.id}`,
        kind: 'lesson',
        title: t(lang, lesson.title),
        line: t(lang, db.answeredOf(s.answered, s.total)),
        fraction: s.answered / s.total,
        href: href.lesson(lesson.id),
        thumb: `lesson:${lesson.id}`,
      })
      break
    }
  }
  const solved = games.problems?.solvedProblems.length ?? 0
  if (solved > 0 && solved < problemMetas.length) {
    out.push({
      key: 'experiments',
      kind: 'experiments',
      title: t(lang, home.experiments),
      line: t(lang, db.solvedOf(solved, problemMetas.length)),
      fraction: solved / problemMetas.length,
      href: href.experiments,
      thumb: 'experiment:all',
    })
  }
  return out
}

// ───────────────────────────────────────── small parts

/** CSS variable --art for a decorative picture (absolute, see assetUrl.ts). */
function art(path: string, pos?: string) {
  const vars: Record<string, string> = { '--art': `url("${absolute(path)}")` }
  if (pos) vars['--art-pos'] = pos
  return vars as React.CSSProperties
}

function Thumb({ itemKey }: { itemKey: string }) {
  const thumb = thumbOf(itemKey)
  return <span className="dash-thumb" aria-hidden="true" style={art(thumb.src, thumb.pos)} />
}

function Meter({ value, label }: { value: number; label: string }) {
  return (
    <span className="meter dash-meter" role="img" aria-label={label}>
      <span style={{ width: `${Math.round(Math.min(Math.max(value, 0), 1) * 100)}%` }} />
    </span>
  )
}

function Arrow() {
  return (
    <span className="dash-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14">
        <path d="M5 12h13M13 7l5 5-5 5" />
      </svg>
    </span>
  )
}

// ───────────────────────────────────────── hero

function Hero({ lang, primary }: { lang: Lang; primary?: Resume }) {
  // with nothing open yet, the card shows where to begin: the story
  const card: Resume = primary ?? {
    key: 'start',
    kind: 'story',
    title: t(lang, sn.stTitle),
    line: t(lang, db.notStarted),
    href: href.stories,
    thumb: 'story:main',
  }
  const kind = t(lang, db.kinds[card.kind])
  const pct = card.fraction !== undefined ? Math.round(card.fraction * 100) : undefined
  return (
    <section className="dash-hero" aria-labelledby="dash-hello">
      <div className="dash-hero-art" aria-hidden="true" style={art('photos/dash/hero.webp')} />
      <div className="dash-hero-copy">
        <p className="dash-greet">
          {t(lang, db.welcome)} <span aria-hidden="true">👋</span>
        </p>
        <h1 id="dash-hello">{t(lang, primary ? db.heroContinue : db.heroBegin)}</h1>
        <p className="dash-hero-sub">{t(lang, db.heroSub)}</p>
        <a className="dash-cta" href={card.href}>
          <Glyph name="play2" size={18} />
          <span>{t(lang, primary ? db.heroGo : db.begin)}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="dash-glyph">
            <path d="M5 12h13M13 7l5 5-5 5" />
          </svg>
        </a>
      </div>
      <a className="dash-resume" href={card.href} aria-label={`${kind}: ${card.title} — ${card.line}`}>
        <Thumb itemKey={card.thumb} />
        <span className="dash-resume-body">
          <span className="dash-resume-kind">{kind}</span>
          <strong>{card.title}</strong>
          {pct !== undefined ? (
            <span className="dash-resume-meter">
              <Meter value={card.fraction ?? 0} label={card.line} />
              <span>{pct}%</span>
            </span>
          ) : (
            <span className="dash-resume-line">{card.line}</span>
          )}
        </span>
      </a>
    </section>
  )
}

// ───────────────────────────────────────── right column

function Daily({ lang, progress, setProgress }: { lang: Lang; progress: Progress; setProgress: SetProgress }) {
  const q = questionOfTheDay()
  const today = dayStamp()
  const draftKey = `daily:${today}`
  const text = progress.noteDrafts?.[draftKey] ?? ''
  const [writing, setWriting] = useState(text.length > 0)
  const area = useRef<HTMLTextAreaElement>(null)
  const written = (progress.notes ?? []).find(
    (note) => note.prompt?.az === q.text.az && dayStamp(new Date(note.createdAt)) === today,
  )
  const about = questions.find((question) => question.id === q.about)
  useEffect(() => {
    if (writing) area.current?.focus()
  }, [writing])
  return (
    <section className="dash-card dash-daily" aria-labelledby="dash-daily-h">
      <h2 className="dash-card-h" id="dash-daily-h">
        <Glyph name="daily" size={24} />
        {t(lang, db.dailyTitle)}
      </h2>
      <blockquote className="daily-q">“{t(lang, q.text)}”</blockquote>
      {written ? (
        <div className="daily-done" role="status">
          <p className="daily-mine">{written.text}</p>
          <p className="dash-small">{t(lang, db.dailySaved)}</p>
        </div>
      ) : writing ? (
        <form
          className="daily-form"
          onSubmit={(event) => {
            event.preventDefault()
            if (!text.trim()) return
            setProgress((p) =>
              withNote(p, { id: `n${Date.now().toString(36)}`, prompt: q.text, text: text.trim(), createdAt: Date.now() }, draftKey),
            )
          }}
        >
          <label className="sr-only" htmlFor="daily-text">
            {t(lang, q.text)}
          </label>
          <textarea
            id="daily-text"
            ref={area}
            rows={3}
            maxLength={MAX_TEXT}
            value={text}
            placeholder={t(lang, db.dailyPlaceholder)}
            onChange={(event) => setProgress((p) => withDraftNote(p, draftKey, event.target.value))}
          />
          <div className="daily-buttons">
            <button type="submit" className="dash-btn gold" disabled={!text.trim()}>
              {t(lang, db.dailySave)}
            </button>
            <button type="button" className="dash-btn" onClick={() => setWriting(false)}>
              {t(lang, db.dailyCancel)}
            </button>
          </div>
        </form>
      ) : null}
      {!written && !writing && (
        <div className="daily-buttons">
          <button type="button" className="dash-btn gold daily-write" onClick={() => setWriting(true)}>
            {t(lang, db.dailyWrite)} <Glyph name="pen" size={16} />
          </button>
          {about && (
            <a className="dash-btn" href={href.question(about.id)}>
              {t(lang, db.dailyViews)} <Glyph name="people" size={16} />
            </a>
          )}
        </div>
      )}
      {(written || writing) && about && (
        <a className="dash-link" href={href.question(about.id)}>
          {t(lang, db.dailyViews)} →
        </a>
      )}
      <p className="dash-small daily-note">{t(lang, db.dailyNote)}</p>
    </section>
  )
}

function JourneyCard({ lang, progress, games }: { lang: Lang; progress: Progress; games: Games }) {
  const answered = lessons.reduce((sum, lesson) => sum + lessonStatus(lesson, progress).answered, 0)
  const totalItems = lessons.reduce((sum, lesson) => sum + lesson.items.length, 0)
  const solved = games.problems?.solvedProblems.length ?? 0
  const challengesDone = Object.values(progress.runs).filter((runs) => runs && runs.length > 0).length
  const rows: { icon: string; n: number; of: number; label: Text; to: string }[] = [
    { icon: 'reasoning', n: answered, of: totalItems, label: db.statShort.lessons, to: href.reasoning },
    { icon: 'experiments', n: solved, of: problemMetas.length, label: db.statShort.experiments, to: href.experiments },
    { icon: 'check', n: challengesDone, of: 4, label: db.statShort.challenges, to: href.challenges },
  ]
  const overall = rows.reduce((sum, row) => sum + Math.min(row.n / row.of, 1), 0) / rows.length
  const pct = Math.round(overall * 100)
  return (
    <section className="dash-card dash-journey" aria-labelledby="dash-journey-h">
      <div className="dash-card-top">
        <h2 className="dash-card-h" id="dash-journey-h">
          <Glyph name="bars" size={24} />
          {t(lang, db.journeyTitle)}
        </h2>
        <span className="dash-overall-label" id="dash-overall-label">
          {t(lang, db.overall)}
        </span>
      </div>
      <div className="dash-overall" title={t(lang, db.overallNote)}>
        <Meter value={overall} label={`${t(lang, db.overall)}: ${pct}%`} />
        <span className="dash-pct">{pct}%</span>
      </div>
      <ul className="dash-stats">
        {rows.map((row) => (
          <li key={row.to}>
            <a href={row.to} aria-label={`${row.n} / ${row.of} ${t(lang, row.label)}`}>
              <Glyph name={row.icon} size={22} />
              <span className="dash-stat-text">
                <strong>
                  {row.n}
                  <small>/{row.of}</small>
                </strong>
                <span>{t(lang, row.label)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="sr-only">{t(lang, db.overallNote)}</p>
    </section>
  )
}

// ───────────────────────────────────────── tiles

function Tile({ img, title, text, to, lang }: { img: string; title: Text; text: Text; to: string; lang: Lang }) {
  return (
    <a className={`dash-tile tile-${img}`} href={to}>
      <span className="dash-tile-art" aria-hidden="true" style={art(`photos/dash/${img}.webp`)} />
      <span className="dash-tile-body">
        <strong>{t(lang, title)}</strong>
        <span className="dash-tile-text">{t(lang, text)}</span>
      </span>
      <Arrow />
    </a>
  )
}

// ───────────────────────────────────────── lists

const sectionOf: Record<ItemType, Text> = {
  person: home.learnTitle,
  school: home.learnTitle,
  concept: lib.tabGlossary,
  'god-view': lib.tabGod,
  'god-arg': lib.tabGod,
  question: qs.nav,
  lesson: db.kinds.lesson,
  experiment: home.experiments,
  challenge: ch.title,
}

type Row = { key: string; title: string; meta: string; to: string }

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="dash-rows">
      {rows.map((row) => (
        <li key={row.key}>
          <a href={row.to}>
            <Thumb itemKey={row.key} />
            <span className="dash-row-text">
              <strong>{row.title}</strong>
              <span>{row.meta}</span>
            </span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  )
}

function ListCard({ id, icon, title, more, lang, children }: { id: string; icon: string; title: Text; more?: string; lang: Lang; children: ReactNode }) {
  return (
    <section className={`dash-card dash-list dash-${id}`} aria-labelledby={`dash-${id}-h`}>
      <div className="dash-card-top">
        <h2 className="dash-card-h" id={`dash-${id}-h`}>
          <Glyph name={icon} size={22} />
          {t(lang, title)}
        </h2>
        {more && (
          <a className="dash-more" href={more}>
            {t(lang, db.seeAll)} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      {children}
    </section>
  )
}

function StampRows({ lang, stamps, empty }: { lang: Lang; stamps: Stamp[]; empty: Text }) {
  const catalog = useCatalog()
  if (!stamps.length) return <p className="dash-empty">{t(lang, empty)}</p>
  if (!catalog) return <p className="dash-empty" aria-busy="true">…</p>
  const rows = stamps
    .map((stamp) => catalog.resolve(stamp.key))
    .filter((item) => item !== undefined)
    .slice(0, 3)
    .map((item) => ({ key: item.key, title: item.title[lang], meta: `${t(lang, sectionOf[item.type])} · ${t(lang, db.types[item.type])}`, to: item.href }))
  return rows.length ? <Rows rows={rows} /> : <p className="dash-empty">{t(lang, empty)}</p>
}

function nextSteps(lang: Lang, progress: Progress, games: Games): Row[] {
  const out: Row[] = []
  const visited = new Set(progress.visited ?? [])
  const question = questions.find((q) => !visited.has(q.id))
  if (question) out.push({ key: `question:${question.id}`, title: t(lang, question.title), meta: t(lang, db.nextWhy.question), to: href.question(question.id) })
  const lesson = lessons.find((l) => !lessonStatus(l, progress).complete)
  if (lesson) out.push({ key: `lesson:${lesson.id}`, title: t(lang, lesson.title), meta: t(lang, db.nextWhy.lesson), to: href.lesson(lesson.id) })
  const solved = new Set(games.problems?.solvedProblems ?? [])
  const experiment = problemMetas.find((m) => !solved.has(m.id))
  if (experiment) out.push({ key: `experiment:${experiment.id}`, title: t(lang, experiment.title), meta: t(lang, db.nextWhy.experiment), to: href.experiment(experiment.id) })
  return out.slice(0, 3)
}

// ───────────────────────────────────────── the page

export default function Dashboard({ lang, progress, setProgress, games, story, notice }: DashboardProps) {
  const list = resumables(lang, progress, games, story)
  const next = nextSteps(lang, progress, games)

  return (
    <div className="dash">
      {notice}

      <div className="dash-grid">
        <Hero lang={lang} primary={list[0]} />
        <div className="dash-right">
          <Daily lang={lang} progress={progress} setProgress={setProgress} />
          <JourneyCard lang={lang} progress={progress} games={games} />
        </div>

        <nav className="dash-tiles" aria-label={t(lang, db.navLabel)}>
          <Tile img="universe" title={db.tiles.universe} text={db.tiles.universeText} to={href.universe} lang={lang} />
          <Tile img="journal" title={db.tiles.journal} text={db.tiles.journalText} to={href.journal} lang={lang} />
          <Tile img="compare" title={db.tiles.compare} text={db.tiles.compareText} to={href.questions} lang={lang} />
        </nav>

        <div className="dash-lists">
          <ListCard id="recent" icon="recent" title={db.recent} more={progress.recent?.length ? href.recent : undefined} lang={lang}>
            <StampRows lang={lang} stamps={progress.recent ?? []} empty={db.recentEmpty} />
          </ListCard>
          <ListCard id="saved" icon="saved" title={db.saved} more={progress.saved?.length ? href.saved : undefined} lang={lang}>
            <StampRows lang={lang} stamps={progress.saved ?? []} empty={db.savedEmpty} />
          </ListCard>
          <ListCard id="next" icon="spark" title={db.nextTitle} lang={lang}>
            {next.length ? <Rows rows={next} /> : <p className="dash-empty">{t(lang, db.nothingNext)}</p>}
          </ListCard>
        </div>
      </div>
      <p className="dash-foot">
        <a href={href.credits}>{t(lang, lib.footerCredits)}</a>
      </p>
    </div>
  )
}
