import type { ReactNode } from 'react'
import { findChallenge } from './challenges'
import { ch, qs, t } from './copy'
import type { Progress } from './progress'
import { findPhilosopher } from './libraryData'
import { questions, type Question } from './questionData'
import { ConceptChips, ExperimentLinks, GodLinks, PeopleRow, QuestionChips, SchoolChips } from './Related'
import { href } from './router'
import { Rich } from './Rich'
import type { Lang } from './types'
import { SaveButton } from './SaveButton'

/** A small "?" seal used for questions — drawn, not a font glyph, so it looks the same everywhere. */
export function QuestionMark({ size = 22 }: { size?: number }) {
  return (
    <svg className="q-mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" />
      <path d="M9.2 9.3a2.9 2.9 0 1 1 4.1 2.6c-.9.4-1.3 1-1.3 1.9v.6" />
      <circle cx="12" cy="17.4" r=".9" className="q-dot" />
    </svg>
  )
}

/** What the user has already explored around a question — status, not points. */
function trailOf(question: Question, progress?: Progress, solved: string[] = []) {
  const read = progress?.visited?.includes(question.id) ?? false
  const challengeDone = !!question.challenge && (progress?.runs[question.challenge as keyof Progress['runs']]?.length ?? 0) > 0
  const seen = question.experiments.filter((id) => solved.includes(id)).length
  return { read, challengeDone, seen, total: question.experiments.length }
}

export function QuestionCards({
  lang,
  compact = false,
  progress,
  solved,
}: {
  lang: Lang
  compact?: boolean
  progress?: Progress
  solved?: string[]
}) {
  return (
    <ul className={`question-cards${compact ? ' compact' : ''}`}>
      {questions.map((question) => {
        const trail = trailOf(question, progress, solved)
        const any = trail.read || trail.challengeDone || trail.seen > 0
        return (
          <li key={question.id}>
            <a className={`question-card${trail.read ? ' read' : ''}`} href={href.question(question.id)}>
              <QuestionMark />
              <span className="question-card-text">
                <strong>{t(lang, question.title)}</strong>
                {!compact && <span className="muted">{t(lang, question.short)}</span>}
                {!compact && progress && any && (
                  <span className="trail">
                    {trail.read && <span className="trail-item">✓ {t(lang, qs.read)}</span>}
                    {trail.challengeDone && <span className="trail-item">✓ {t(lang, qs.challengeDone)}</span>}
                    {trail.seen > 0 && (
                      <span className="trail-item">
                        {trail.seen} / {trail.total} {t(lang, qs.experimentsSeen)}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function QuestionsIndex({ lang, progress, solved }: { lang: Lang; progress?: Progress; solved?: string[] }) {
  return (
    <section className="questions-index">
      <h1>{t(lang, qs.title)}</h1>
      <p className="lede-sm">{t(lang, qs.lede)}</p>
      <QuestionCards lang={lang} progress={progress} solved={solved} />
    </section>
  )
}

export function QuestionPage({
  question,
  lang,
  progress,
  solved = [],
  crumbs,
}: {
  question: Question
  lang: Lang
  progress?: Progress
  solved?: string[]
  /** Inside Learn the page shows the Learn breadcrumb instead of the link back to the questions. */
  crumbs?: ReactNode
}) {
  const challenge = question.challenge ? findChallenge(question.challenge) : undefined
  const challengeDone = trailOf(question, progress, solved).challengeDone
  return (
    <article className="detail question-page">
      {crumbs ?? (
        <a className="back" href={href.questions}>
          {t(lang, qs.back)}
        </a>
      )}
      <SaveButton itemKey={`question:${question.id}`} lang={lang} />
      <header className="detail-head">
        <span className="detail-icon">
          <QuestionMark size={36} />
        </span>
        <div>
          <h1>{t(lang, question.title)}</h1>
          <p className="lede-sm">{t(lang, question.short)}</p>
        </div>
      </header>

      <Rich className="body" text={question.lede} lang={lang} />

      <h3>{t(lang, qs.positions)}</h3>
      <ol className="q-positions">
        {question.positions.map((position) => {
          const people = (position.people ?? [])
            .map((id) => findPhilosopher(id))
            .filter((person) => person !== undefined)
          return (
            <li key={t('en', position.name)}>
              <strong>{t(lang, position.name)}</strong>
              <Rich text={position.text} lang={lang} />
              {people.length > 0 && (
                <p className="q-defended">
                  <span className="label">{t(lang, qs.defended)}</span>{' '}
                  {people.map((person, index) => (
                    <span key={person.id}>
                      {index > 0 && ', '}
                      <a href={href.person(person.id)}>{t(lang, person.name)}</a>
                    </span>
                  ))}
                </p>
              )}
            </li>
          )
        })}
      </ol>

      <div className="q-start">
        <span className="label">{t(lang, qs.startHere)}</span>
        <p>{t(lang, question.start)}</p>
        {challenge && (
          <a className="primary btn-link" href={href.challenge(challenge.id)}>
            {t(lang, ch.title)}: {t(lang, challengeDone ? qs.againCta : qs.challengeCta)}
          </a>
        )}
        {challengeDone && <p className="trail-note">✓ {t(lang, qs.challengeDone)}</p>}
      </div>

      {question.experiments.length > 0 && (
        <>
          <h3>{t(lang, qs.experiments)}</h3>
          <ExperimentLinks ids={question.experiments} lang={lang} solved={solved} />
        </>
      )}

      {((question.godArgs?.length ?? 0) > 0 || (question.godViews?.length ?? 0) > 0) && (
        <>
          <h3>{t(lang, qs.godArgs)}</h3>
          <GodLinks args={question.godArgs} views={question.godViews} lang={lang} />
        </>
      )}

      <h3>{t(lang, qs.concepts)}</h3>
      <ConceptChips ids={question.concepts} lang={lang} />

      <h3>{t(lang, qs.people)}</h3>
      <PeopleRow ids={question.people} lang={lang} />

      <h3>{t(lang, qs.schools)}</h3>
      <SchoolChips ids={question.schools} lang={lang} />

      <h3>{t(lang, qs.related)}</h3>
      <QuestionChips ids={question.related} lang={lang} />
    </article>
  )
}
