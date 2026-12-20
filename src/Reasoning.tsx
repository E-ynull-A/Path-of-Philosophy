import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from './motion'
import { findChallenge } from './challenges'
import { rz, t } from './copy'
import { MAX_TEXT, withLesson, type ItemResponse, type LessonProgress, type Progress } from './progress'
import { lessons, levels, type Lesson, type PracticeItem } from './reasoningData'
import { grade, isRecord, ready, responsesOf, statusOf, type Status, type Value } from './reasoningLogic'
import { ReasoningChain } from './ReasoningChain'
import { icons } from './lessonIcons'
import { studies } from './lessonContent'
import {
  CommonMistakes,
  DefinitionBlock,
  EditorialSection,
  ExampleComparison,
  LessonHero,
  LessonSummary,
  NextLessonNavigation,
  Prose,
  RealLifeExample,
  ReflectionCheck,
} from './LessonStudy'
import { ConceptChips } from './Related'
import { href } from './router'
import { Rich } from './Rich'
import type { Lang } from './types'

/*
 * Reasoning lessons ("Mühakimə").
 *
 * Each lesson: the idea, a worked example, then seven practice items played
 * one at a time — recognition first, transfer to a new case last. An answer
 * is checked only when the learner asks; a wrong answer can be reconsidered;
 * the full solution appears after a right answer or on request. Nothing is
 * required to move on, and the review at the end reports only what the
 * learner actually did.
 */

type SetProgress = (update: (progress: Progress) => Progress) => void

// ───────────────────────────────────────── index

export function ReasoningIndex({ lang, progress }: { lang: Lang; progress: Progress }) {
  return (
    <div className="reasoning-index">
      <ReasoningChain lang={lang} progress={progress} />
      <p className="rz-private">
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 7v4.2M8 4.6v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {t(lang, rz.private)}
      </p>
    </div>
  )
}

// ───────────────────────────────────────── one item

function OptionWhy({ text }: { text: string }) {
  return <span className="opt-why">{text}</span>
}

function ItemControls({
  item,
  value,
  setValue,
  locked,
  solved,
  response,
  lang,
}: {
  item: PracticeItem
  value: Value | undefined
  setValue: (value: Value) => void
  locked: boolean
  /** The full solution is on show. */
  solved: boolean
  response?: ItemResponse
  lang: Lang
}) {
  const checked = locked && response && !response.revealed

  if (item.kind === 'single') {
    return (
      <div className="quiz" role="radiogroup" aria-labelledby={`q-${item.id}`}>
        {item.options.map((option) => {
          const on = value === option.id
          const isAnswer = option.id === item.answer
          let state = ''
          if (solved && isAnswer) state = ' correct'
          else if (checked && on) state = isAnswer ? ' correct' : ' wrong'
          return (
            <label key={option.id} className={`quiz-option${on ? ' on' : ''}${state}`}>
              <input
                type="radio"
                name={`item-${item.id}`}
                checked={on}
                disabled={locked}
                onChange={() => setValue(option.id)}
              />
              <span>
                {t(lang, option.text)}
                {(solved || (checked && on)) && <OptionWhy text={t(lang, option.why)} />}
              </span>
            </label>
          )
        })}
      </div>
    )
  }

  if (item.kind === 'multi') {
    const chosen = Array.isArray(value) ? value : []
    return (
      <div className="quiz multi" role="group" aria-labelledby={`q-${item.id}`}>
        <p className="quiz-note">{t(lang, rz.selectAll)}</p>
        {item.options.map((option) => {
          const on = chosen.includes(option.id)
          const isAnswer = item.answers.includes(option.id)
          let state = ''
          if (solved) state = isAnswer ? ' correct' : on ? ' wrong' : ''
          else if (checked && on) state = isAnswer ? ' correct' : ' wrong'
          return (
            <label key={option.id} className={`quiz-option check${on ? ' on' : ''}${state}`}>
              <input
                type="checkbox"
                checked={on}
                disabled={locked}
                onChange={() => setValue(on ? chosen.filter((id) => id !== option.id) : [...chosen, option.id])}
              />
              <span>
                {t(lang, option.text)}
                {(solved || (checked && on)) && <OptionWhy text={t(lang, option.why)} />}
              </span>
            </label>
          )
        })}
      </div>
    )
  }

  if (item.kind === 'match') {
    const map = isRecord(value) ? value : {}
    return (
      <div className="match" role="group" aria-labelledby={`q-${item.id}`}>
        {item.rows.map((row, index) => {
          const pick = map[row.id]
          const right = pick === row.answer
          const unanswered = pick === undefined
          const state = solved ? (right ? ' correct' : unanswered ? '' : ' wrong') : checked ? (right ? ' correct' : ' wrong') : ''
          const answerLabel = item.labels.find((label) => label.id === row.answer)
          return (
            <fieldset key={row.id} className={`match-row${state}`}>
              <legend>
                <span className="match-n" aria-hidden="true">
                  {index + 1}
                </span>
                {t(lang, row.text)}
                {checked && !solved && (
                  <span className="sr-only">{right ? t(lang, rz.rowRight) : t(lang, rz.rowWrong)}</span>
                )}
              </legend>
              <div className="match-labels">
                {item.labels.map((label) => (
                  <label key={label.id} className={`match-pill${pick === label.id ? ' on' : ''}`}>
                    <input
                      type="radio"
                      name={`row-${item.id}-${row.id}`}
                      checked={pick === label.id}
                      disabled={locked}
                      onChange={() => setValue({ ...map, [row.id]: label.id })}
                    />
                    <span>{t(lang, label.text)}</span>
                  </label>
                ))}
              </div>
              {solved && (
                <p className="match-why">
                  {!right && answerLabel && (
                    <strong>
                      {t(lang, rz.answerIs)}: {t(lang, answerLabel.text)}.{' '}
                    </strong>
                  )}
                  {t(lang, row.why)}
                </p>
              )}
            </fieldset>
          )
        })}
      </div>
    )
  }

  // build
  return (
    <div className="build">
      <label className="build-label" htmlFor={`build-${item.id}`}>
        {t(lang, rz.yourAnswer)} <span className="muted">({t(lang, rz.optional)})</span>
      </label>
      <textarea
        id={`build-${item.id}`}
        rows={4}
        maxLength={MAX_TEXT}
        value={typeof value === 'string' ? value : ''}
        placeholder={t(lang, item.placeholder)}
        disabled={locked}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  )
}

function Feedback({
  item,
  response,
  solved,
  lang,
  onChecks,
}: {
  item: PracticeItem
  response: ItemResponse
  solved: boolean
  lang: Lang
  onChecks: (checks: number[]) => void
}) {
  if (item.kind === 'build') {
    const checks = response.checks ?? []
    return (
      <div className="feedback ex-feedback">
        <p className="fb-verdict">{t(lang, rz.selfCheckTitle)}</p>
        <div className="models">
          <span className="label">{t(lang, rz.models)}</span>
          <ul>
            {item.models.map((model, i) => (
              <li key={i}>{t(lang, model)}</li>
            ))}
          </ul>
        </div>
        {item.trap && (
          <p className="trap">
            <span className="label">{t(lang, rz.trap)}</span> {t(lang, item.trap)}
          </p>
        )}
        <fieldset className="self-check">
          <legend>{t(lang, rz.checkYours)}</legend>
          {item.checklist.map((line, i) => (
            <label key={i} className="self-line">
              <input
                type="checkbox"
                checked={checks.includes(i)}
                onChange={() => onChecks(checks.includes(i) ? checks.filter((x) => x !== i) : [...checks, i].sort())}
              />
              <span>{t(lang, line)}</span>
            </label>
          ))}
        </fieldset>
        <p>{t(lang, item.explain)}</p>
        <p className="fb-principle">
          <span className="label">{t(lang, rz.principle)}</span> {t(lang, item.principle)}
        </p>
      </div>
    )
  }

  if (!solved) {
    // checked and wrong: say what is off without giving the answer away
    let detail = ''
    if (item.kind === 'match' && isRecord(response.value)) {
      const right = item.rows.filter((row) => (response.value as Record<string, string>)[row.id] === row.answer).length
      detail = t(lang, rz.rowsRight(right, item.rows.length))
    } else if (item.kind === 'multi' && Array.isArray(response.value)) {
      const chosen = response.value
      const hits = chosen.filter((id) => item.answers.includes(id)).length
      const extra = chosen.length - hits
      detail = t(lang, rz.multiDetail(hits, item.answers.length, extra))
    }
    return (
      <div className="feedback ex-feedback wrong">
        <p className="fb-verdict">{t(lang, rz.notQuite)}</p>
        {detail && <p>{detail}</p>}
        <p className="muted-ink">{t(lang, rz.reconsiderNudge)}</p>
      </div>
    )
  }

  const answerText =
    item.kind === 'single' ? item.options.find((option) => option.id === item.answer)?.text : undefined
  return (
    <div className={`feedback ex-feedback${response.correct ? ' right' : ''}`}>
      <p className="fb-verdict">
        {response.correct ? (response.firstCorrect ? t(lang, rz.right) : t(lang, rz.rightNow)) : t(lang, rz.solution)}
      </p>
      {!response.correct && answerText && (
        <p>
          <strong>
            {t(lang, rz.answerIs)}: {t(lang, answerText)}.
          </strong>
        </p>
      )}
      <p>{t(lang, item.explain)}</p>
      <p className="fb-principle">
        <span className="label">{t(lang, rz.principle)}</span> {t(lang, item.principle)}
      </p>
    </div>
  )
}

// ───────────────────────────────────────── the player

function Practice({
  lesson,
  lang,
  lp,
  setProgress,
  onReset,
}: {
  lesson: Lesson
  lang: Lang
  lp?: LessonProgress
  setProgress: SetProgress
  onReset: () => void
}) {
  const responses = responsesOf(lesson, lp)
  const firstOpen = lesson.items.findIndex((item) => !responses[item.id])
  const saved = lesson.items.findIndex((item) => item.id === lp?.current)
  const [index, setIndex] = useState(saved >= 0 ? saved : firstOpen >= 0 ? firstOpen : 0)
  const [drafts, setDrafts] = useState<Record<string, Value>>({})
  const [editing, setEditing] = useState<Record<string, boolean>>({})
  const [hints, setHints] = useState<Record<string, boolean>>({})
  const [askSolution, setAskSolution] = useState<string | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  const item = lesson.items[index]
  const response = responses[item.id]
  const isEditing = !!editing[item.id]
  const locked = !!response && !isEditing
  const solved = !!response && !isEditing && (response.correct === true || !!response.revealed)
  const value = isEditing || !response ? (drafts[item.id] ?? (isEditing ? response?.value : undefined)) : response.value
  const hintOpen = !!hints[item.id] || !!response?.hint
  const allDone = lesson.items.every((x) => responses[x.id])

  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [index])

  function write(update: (lp: LessonProgress) => LessonProgress) {
    setProgress((p) => {
      const current: LessonProgress = p.lessons[lesson.id] ?? { answers: {} }
      const next = update(current)
      const all = responsesOf(lesson, next)
      const done = !!current.done || lesson.items.every((x) => all[x.id])
      return withLesson(p, lesson.id, { ...next, done })
    })
  }

  function setResponse(id: string, r: ItemResponse) {
    write((current) => ({ ...current, responses: { ...responsesOf(lesson, current), [id]: r } }))
  }

  function go(to: number) {
    moved.current = true
    setAskSolution(null)
    setIndex(to)
    write((current) => ({ ...current, current: lesson.items[to].id }))
  }

  function check() {
    const v = value ?? (item.kind === 'build' ? '' : undefined)
    if (!ready(item, v) || v === undefined) return
    const correct = grade(item, v)
    const previous = responses[item.id]
    setResponse(item.id, {
      value: v,
      correct,
      firstCorrect: previous && !previous.revealed ? previous.firstCorrect : correct,
      tries: (previous?.tries ?? 0) + 1,
      hint: hintOpen || undefined,
      checks: previous?.checks,
    })
    setEditing((e) => ({ ...e, [item.id]: false }))
    setDrafts((d) => {
      const next = { ...d }
      delete next[item.id]
      return next
    })
    requestAnimationFrame(() => feedback.current?.focus())
  }

  function reveal() {
    const previous = responses[item.id]
    setResponse(item.id, {
      value: previous?.value ?? (item.kind === 'build' ? '' : item.kind === 'multi' ? [] : item.kind === 'match' ? {} : ''),
      correct: previous?.correct,
      firstCorrect: previous?.firstCorrect ?? false,
      tries: previous?.tries ?? 0,
      hint: hintOpen || undefined,
      revealed: true,
    })
    setAskSolution(null)
    setEditing((e) => ({ ...e, [item.id]: false }))
    requestAnimationFrame(() => feedback.current?.focus())
  }

  function reconsider() {
    setEditing((e) => ({ ...e, [item.id]: true }))
    setDrafts((d) => ({ ...d, [item.id]: response?.value as Value }))
    requestAnimationFrame(() => heading.current?.focus())
  }

  const statusLabel = (s: Status) => t(lang, rz.status[s])

  return (
    <section className="practice" id="practice" aria-label={t(lang, rz.practice)}>
      <ol className="ex-rail" aria-label={t(lang, rz.questionList)}>
        {lesson.items.map((x, i) => {
          const s = statusOf(x, responses[x.id])
          return (
            <li key={x.id}>
              <button
                type="button"
                className={`ex-dot s-${s}${i === index ? ' now' : ''}`}
                aria-current={i === index ? 'step' : undefined}
                aria-label={`${t(lang, rz.question)} ${i + 1}: ${t(lang, levels[x.level])} — ${statusLabel(s)}`}
                onClick={() => go(i)}
              >
                <span aria-hidden="true">{i + 1}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <article className="ex" key={item.id} aria-labelledby={`q-${item.id}`}>
        <header className="ex-head">
          <span className="ex-count">
            {t(lang, rz.question)} {index + 1} / {lesson.items.length}
          </span>
          <span className="ex-level">
            <span className="ex-steps" aria-hidden="true">
              {lesson.items.map((x, i) => (
                <i key={x.id} className={i <= index ? 'on' : ''} />
              ))}
            </span>
            {t(lang, levels[item.level])}
          </span>
        </header>
        {item.passage && <Rich className="passage" text={item.passage} lang={lang} />}
        <h3 className="ex-q" id={`q-${item.id}`} ref={heading} tabIndex={-1}>
          {t(lang, item.question)}
        </h3>

        <ItemControls
          item={item}
          value={value}
          setValue={(v) => setDrafts((d) => ({ ...d, [item.id]: v }))}
          locked={locked}
          solved={solved}
          response={response}
          lang={lang}
        />

        {hintOpen && !solved && (
          <p className="ex-hint" role="note">
            <span className="label">{t(lang, rz.hint)}</span> {t(lang, item.hint)}
          </p>
        )}

        {response && !isEditing && (
          <div ref={feedback} tabIndex={-1} role="status" className="ex-feedback-wrap">
            <Feedback
              item={item}
              response={response}
              solved={solved || item.kind === 'build'}
              lang={lang}
              onChecks={(checks) => setResponse(item.id, { ...response, checks })}
            />
          </div>
        )}

        <div className="ex-actions">
          {!locked && (
            <>
              <button type="button" className="primary" disabled={!ready(item, value)} onClick={check}>
                {item.kind === 'build' ? t(lang, rz.compare) : t(lang, rz.check)}
              </button>
              {!hintOpen && item.kind !== 'build' && (
                <button type="button" className="ghost" onClick={() => setHints((h) => ({ ...h, [item.id]: true }))}>
                  {t(lang, rz.showHint)}
                </button>
              )}
              {hintOpen && item.kind !== 'build' && !isEditing && askSolution !== item.id && (
                <button type="button" className="text-btn" onClick={() => setAskSolution(item.id)}>
                  {t(lang, rz.showSolution)}
                </button>
              )}
            </>
          )}
          {locked && !solved && item.kind !== 'build' && (
            <>
              <button type="button" className="primary" onClick={reconsider}>
                {t(lang, rz.reconsider)}
              </button>
              <button type="button" className="ghost" onClick={reveal}>
                {t(lang, rz.showSolution)}
              </button>
            </>
          )}
          {isEditing && (
            <button type="button" className="text-btn" onClick={() => setEditing((e) => ({ ...e, [item.id]: false }))}>
              {t(lang, rz.cancel)}
            </button>
          )}
          <span className="ex-spacer" />
          {index > 0 && (
            <button type="button" className="ghost" onClick={() => go(index - 1)}>
              ← {t(lang, rz.prevQ)}
            </button>
          )}
          {index < lesson.items.length - 1 ? (
            <button type="button" className={locked ? 'primary' : 'ghost'} onClick={() => go(index + 1)}>
              {response ? t(lang, rz.nextQ) : t(lang, rz.skip)} →
            </button>
          ) : (
            allDone && (
              <button
                type="button"
                className="primary"
                onClick={() => document.getElementById('lesson-review')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })}
              >
                {t(lang, rz.toReview)} ↓
              </button>
            )
          )}
        </div>
        {askSolution === item.id && !locked && (
          <div className="ex-confirm" role="group" aria-label={t(lang, rz.showSolution)}>
            <p>{t(lang, rz.solutionConfirm)}</p>
            <button type="button" className="primary small-btn" onClick={reveal}>
              {t(lang, rz.showSolution)}
            </button>
            <button type="button" className="ghost small-btn" onClick={() => setAskSolution(null)}>
              {t(lang, rz.keepTrying)}
            </button>
          </div>
        )}
      </article>

      {allDone && <Review lesson={lesson} responses={responses} lang={lang} onOpen={go} onReset={onReset} />}
    </section>
  )
}

function Review({
  lesson,
  responses,
  lang,
  onOpen,
  onReset,
}: {
  lesson: Lesson
  responses: Record<string, ItemResponse>
  lang: Lang
  onOpen: (index: number) => void
  onReset: () => void
}) {
  const graded = lesson.items.filter((item) => item.kind !== 'build')
  const first = graded.filter((item) => statusOf(item, responses[item.id]) === 'first').length
  const revisit = lesson.items
    .map((item, index) => ({ item, index, s: statusOf(item, responses[item.id]) }))
    .filter(({ s }) => s === 'later' || s === 'open' || s === 'shown')
  const hinted = lesson.items.filter((item) => responses[item.id]?.hint).length

  return (
    <section className="lesson-review" id="lesson-review" aria-labelledby="review-h">
      <h3 id="review-h">{t(lang, rz.reviewTitle)}</h3>
      <p className="review-facts">
        {t(lang, rz.reviewFacts(first, graded.length, hinted))}
      </p>
      <ol className="review-list">
        {lesson.items.map((item, index) => {
          const s = statusOf(item, responses[item.id])
          return (
            <li key={item.id} className={`s-${s}`}>
              <span className="review-level">
                {index + 1} · {t(lang, levels[item.level])}
              </span>
              <span className="review-principle">{t(lang, item.principle)}</span>
              <span className="review-status">
                {s === 'self' ? t(lang, rz.selfChecked(responses[item.id]?.checks?.length ?? 0, item.kind === 'build' ? item.checklist.length : 0)) : t(lang, rz.status[s])}
              </span>
            </li>
          )
        })}
      </ol>
      {revisit.length > 0 && (
        <div className="revisit">
          <p className="label">{t(lang, rz.revisitTitle)}</p>
          <ul>
            {revisit.map(({ item, index }) => (
              <li key={item.id}>
                <button type="button" className="text-btn" onClick={() => onOpen(index)}>
                  {t(lang, rz.question)} {index + 1}: {t(lang, item.principle)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="review-note">{t(lang, rz.notMastery)}</p>
      <button type="button" className="text-btn" onClick={onReset}>
        {t(lang, rz.reset)}
      </button>
    </section>
  )
}

// ───────────────────────────────────────── the lesson page

export function LessonPage({
  lesson,
  lang,
  progress,
  setProgress,
}: {
  lesson: Lesson
  lang: Lang
  progress: Progress
  setProgress: SetProgress
}) {
  const index = lessons.findIndex((item) => item.id === lesson.id)
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  const lp = progress.lessons[lesson.id]
  const challenge = lesson.challenge ? findChallenge(lesson.challenge) : undefined
  // bumped on reset, so the player remounts at question 1
  const [run, setRun] = useState(0)

  function reset() {
    setProgress((p) => {
      const current = p.lessons[lesson.id] ?? { answers: {} }
      // a completion stays recorded (`done`); only the answers are cleared
      return withLesson(p, lesson.id, { answers: {}, responses: {}, done: current.done, current: lesson.items[0].id })
    })
    setRun((r) => r + 1)
    requestAnimationFrame(() => document.getElementById('practice')?.scrollIntoView({ block: 'start' }))
  }

  const study = studies[lesson.id]
  const n = index + 1
  return (
    <article className="lesson-page lp">
      <LessonHero lesson={lesson} n={n} total={lessons.length} lang={lang} />
      <div className="detail lp-paper">
        {study ? (
          <>
            <EditorialSection id="lp-intro" title={t(lang, rz.secIntro)} icon={icons.temple}>
              <Prose paragraphs={study.intro} lang={lang} />
            </EditorialSection>
            <EditorialSection id="lp-idea" title={t(lang, rz.secIdea)} icon={icons.idea}>
              <Prose paragraphs={study.idea} lang={lang} />
            </EditorialSection>
            <EditorialSection id="lp-concepts" title={t(lang, rz.secConcepts)} icon={icons.layers}>
              <dl className="lp-defs">
                {study.concepts.map((c, i) => (
                  <DefinitionBlock key={i} concept={c} lang={lang} />
                ))}
              </dl>
            </EditorialSection>
            {study.compare && (
              <EditorialSection id="lp-compare" title={t(lang, study.compare.title)} icon={icons.compare}>
                <ExampleComparison compare={study.compare} lang={lang} />
              </EditorialSection>
            )}
            {study.real && (
              <EditorialSection id="lp-real" title={t(lang, study.real.title)} icon={icons.road}>
                <RealLifeExample real={study.real} lang={lang} />
              </EditorialSection>
            )}
            <EditorialSection id="lp-mistakes" title={t(lang, rz.secMistakes)} icon={icons.warn}>
              <CommonMistakes mistakes={study.mistakes} lang={lang} />
            </EditorialSection>
            {study.check && (
              <EditorialSection id="lp-check" title={t(lang, rz.secCheck)} icon={icons.check}>
                <ReflectionCheck check={study.check} lang={lang} />
              </EditorialSection>
            )}
          </>
        ) : (
          <>
            <EditorialSection id="lp-idea" title={t(lang, rz.idea)} icon={icons.idea}>
              {lesson.explain.map((paragraph, i) => (
                <Rich key={i} className="body" text={paragraph} lang={lang} />
              ))}
            </EditorialSection>
            <div className="example-box">
              <span className="label">
                {t(lang, rz.example)} · {t(lang, lesson.example.title)}
              </span>
              {lesson.example.lines.map((line, i) => (
                <p key={i} className="example-line">
                  {t(lang, line)}
                </p>
              ))}
              <p className="example-note">{t(lang, lesson.example.note)}</p>
            </div>
          </>
        )}

        <EditorialSection id="lp-practice" title={t(lang, rz.secPractice(lesson.items.length))} icon={icons.practice}>
          <Practice key={run} lesson={lesson} lang={lang} lp={lp} setProgress={setProgress} onReset={reset} />
        </EditorialSection>

        <EditorialSection id="lp-summary" title={t(lang, rz.secSummary)} icon={icons.laurel}>
          <LessonSummary points={study?.summary ?? []} takeaway={lesson.takeaway} lang={lang} />
          {(challenge || lesson.godArg) && (
            <p className="lesson-links">
              {challenge && (
                <a className="inline-link" href={href.challenge(challenge.id)}>
                  {t(lang, rz.tryChallenge)} <em>{t(lang, challenge.title)}</em>
                </a>
              )}
              {lesson.godArg && (
                <a className="inline-link" href={href.godArg(lesson.godArg)}>
                  {t(lang, rz.seeGod)}
                </a>
              )}
            </p>
          )}
          {lesson.concepts.length > 0 && <ConceptChips ids={lesson.concepts} lang={lang} />}
        </EditorialSection>

        <NextLessonNavigation prev={prev} next={next} lead={study?.next} lang={lang} />
      </div>
    </article>
  )
}

/**
 * Entry point for lazy loading (the lessons are only needed in Learn → Reasoning).
 * Renders a lesson, or the index when `id` is missing; `fallback` is shown for an unknown id.
 */
export default function ReasoningRoute({
  id,
  lang,
  progress,
  setProgress,
  fallback,
}: {
  id?: string
  lang: Lang
  progress: Progress
  setProgress: SetProgress
  fallback?: ReactNode
}) {
  if (!id) return <ReasoningIndex lang={lang} progress={progress} />
  const lesson = lessons.find((item) => item.id === id)
  if (!lesson) return <>{fallback}</>
  return <LessonPage key={lesson.id} lesson={lesson} lang={lang} progress={progress} setProgress={setProgress} />
}
