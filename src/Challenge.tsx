import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { prefersReducedMotion } from './motion'
import { absolute } from './assetUrl'
import { challenges, type Challenge, type ChallengePosition } from './challenges'
import { StageTrail } from './debate/chamber'
import { draftStage, stageNumber } from './debate/flow'
import { reflectionText } from './debate/reflection'
import { Reflection, StageOther, StagePosition, StageReason, StageRebut, StageReconsider } from './debate/stages'
import { ch, dc, sn, t } from './copy'
import { PlayFront, PlayNav } from './PlaySection'
import { sinaArt } from './sinaArt'
import { findQuestion } from './questionData'
import {
  withDraft,
  withFinished,
  withoutDraft,
  type ChallengeRun,
  type ChallengeStep,
  type Progress,
} from './progress'
import { href } from './router'
import type { Lang } from './types'

/*
 * "Fikrimə meydan oxu" / "Challenge my thinking".
 *
 * Five stages, a "debate chamber": take a position on the challenge's thesis →
 * give your reason → meet the strongest case against it → answer it → reconsider;
 * then a neutral reflection. Nothing is scored and writing is always optional.
 * The stage compositions are in debate/stages.tsx, shared pieces in debate/chamber.tsx,
 * the debate content in challenges/debates.ts.
 */

type SetProgress = (update: (progress: Progress) => Progress) => void

function freshRun(challenge: Challenge): ChallengeRun {
  return { id: challenge.id, step: 'intro', startedAt: Date.now() }
}

function positionOf(challenge: Challenge, id?: string): ChallengePosition | undefined {
  return challenge.positions.find((position) => position.id === id)
}

/** The final position's name — or "suspend judgment", which is not one of the positions. */
function finalName(challenge: Challenge, id: string | undefined, lang: Lang): string | undefined {
  if (id === SUSPEND) return t(lang, ch.suspendName)
  const position = positionOf(challenge, id)
  return position ? t(lang, position.name) : undefined
}

const SUSPEND = 'suspend'


// ───────────────────────────────────────── hub

/** One stage on the path of questions. */
function ChallengeStage({ challenge, index, current, lang, progress }: { challenge: Challenge; index: number; current: boolean; lang: Lang; progress: Progress }) {
  const draft = progress.drafts[challenge.id]
  const runs = progress.runs[challenge.id] ?? []
  const last = runs[runs.length - 1]
  const question = findQuestion(challenge.question)
  const from = positionOf(challenge, last?.position)
  const to = finalName(challenge, last?.finalPosition, lang)
  const inProgress = !!draft && draft.step !== 'intro'
  const stage = inProgress ? draftStage(draft) : 0
  const state = inProgress ? 'progress' : last ? 'done' : 'new'
  const cta = inProgress ? t(lang, ch.resume) : last ? t(lang, ch.again) : t(lang, ch.begin)
  const hasWritten = runs.some((run) => run.why?.trim() || run.finalWhy?.trim())
  const line =
    state === 'progress'
      ? t(lang, ch.atStage(stage, ch.how[stage - 1]))
      : state === 'done'
        ? last?.stance && last.finalStance
          ? `${t(lang, ch.finishedTimes(runs.length))} · ${t(lang, dc.stance[last.stance])} → ${t(lang, dc.stance[last.finalStance])}`
          : from && to
          ? `${t(lang, ch.finishedTimes(runs.length))} · ${t(lang, from.name)} → ${to}`
          : t(lang, ch.finishedTimes(runs.length))
        : t(lang, sn.stateOpen)
  const showJournal = state !== 'progress' && hasWritten

  return (
    <li className={`ch-row theme-${challenge.id} is-${state}${current ? ' is-current' : ''}${showJournal ? ' has-journal' : ''}`}>
      <span className="ch-node" aria-hidden="true" />
      <a className="ch-stage" href={href.challenge(challenge.id)} aria-current={current ? 'step' : undefined}>
        <span className="ch-row-art" aria-hidden="true">
          <img src={sinaArt.challengeMedal[challenge.id]} alt="" decoding="async" loading="lazy" />
        </span>
        <span className="ch-row-text">
          <span className="ch-row-eyebrow">
            {String(index + 1).padStart(2, '0')}
            {question && <> · {t(lang, question.title)}</>}
          </span>
          <strong className="ch-row-title">{t(lang, challenge.title)}</strong>
          <span className={`ch-row-state ${state}`}>{line}</span>
        </span>
        <span className="ch-row-cta">
          <span className="sr-only">{cta}</span>
          <span aria-hidden="true">→</span>
        </span>
      </a>
      {showJournal && (
        <a className="ch-row-journal" href={href.journal}>
          {t(lang, ch.inJournal)}
        </a>
      )}
    </li>
  )
}

/** The challenge to put first: the one under way, else the first not yet done, else the first. */
function featured(progress: Progress) {
  const open = challenges
    .map((challenge) => ({ challenge, draft: progress.drafts[challenge.id] }))
    .filter((row) => row.draft && row.draft.step !== 'intro')
    .sort((a, b) => (b.draft!.startedAt ?? 0) - (a.draft!.startedAt ?? 0))[0]
  if (open) return { challenge: open.challenge, state: 'progress' as const, step: open.draft!.step }
  const fresh = challenges.find((challenge) => !(progress.runs[challenge.id]?.length ?? 0))
  if (fresh) return { challenge: fresh, state: 'new' as const }
  return { challenge: challenges[0], state: 'done' as const }
}

/** The winding line behind the stages: one node per stage, alternating right (x 40) and left (x 20). */
function pathLine(count: number) {
  let d = 'M40 50'
  for (let i = 1; i < count; i++) {
    const from = i % 2 === 1 ? 40 : 20
    const to = i % 2 === 1 ? 20 : 40
    const y = 50 + i * 100
    d += ` C${from} ${y - 50} ${to} ${y - 50} ${to} ${y}`
  }
  return d
}

export function ChallengeHub({ lang, progress }: { lang: Lang; progress: Progress }) {
  const lead = featured(progress)
  const pathArt = { '--sn-img': `url("${absolute(sinaArt.challengePath)}")`, '--sn-img-sm': `url("${absolute(sinaArt.challengePathSm)}")` } as CSSProperties
  return (
    <PlayFront lang={lang} active="challenge" title={t(lang, ch.title)}>
      <div className="ch-hero">
        <div className="ch-hero-figure" aria-hidden="true">
          <img className="ch-hero-art" src={sinaArt.challengeHero} alt="" decoding="async" />
        </div>
        <div className="ch-hero-body">
          <p className="ch-hero-eyebrow">{t(lang, sn.chKicker)}</p>
          <h2 className="ch-hero-title">{t(lang, sn.chTitle)}</h2>
        </div>
      </div>

      <section className="ch-journey" aria-labelledby="ch-list-title">
        <div className="ch-journey-intro" style={pathArt}>
          <span className="sina-rule" aria-hidden="true" />
          <h2 id="ch-list-title">{t(lang, sn.pathTitle)}</h2>
        </div>
        <div className="ch-list">
          <svg className="ch-path-line" viewBox={`0 0 60 ${challenges.length * 100}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={pathLine(challenges.length)} />
          </svg>
          <ol>
            {challenges.map((challenge, index) => (
              <ChallengeStage key={challenge.id} challenge={challenge} index={index} current={challenge.id === lead.challenge.id} lang={lang} progress={progress} />
            ))}
          </ol>
        </div>
      </section>
      <p className="muted small fair-note">{t(lang, ch.fair)}</p>
    </PlayFront>
  )
}

// ───────────────────────────────────────── the five-stage page

const STAGE_STEPS: ChallengeStep[] = ['position', 'reason', 'other', 'rebut', 'reconsider']

/**
 * A saved run, ready to resume in the five-stage flow. Drafts from the earlier
 * seven-step flow have no stance: they reopen at stage 1, keeping what was written.
 */
function resumable(run: ChallengeRun): ChallengeRun {
  if (run.step === 'intro' || run.step === 'summary') return run
  if (!run.stance) return { ...run, step: 'position' }
  return { ...run, step: STAGE_STEPS[stageNumber(run.step) - 1] }
}

export function ChallengePage({
  challenge,
  lang,
  progress,
  setProgress,
}: {
  challenge: Challenge
  lang: Lang
  progress: Progress
  setProgress: SetProgress
}) {
  const draft = progress.drafts[challenge.id]
  const runs = progress.runs[challenge.id] ?? []
  const last = runs[runs.length - 1]
  const [run, setRun] = useState<ChallengeRun>(() => {
    const start = draft && draft.step !== 'intro' ? resumable(draft) : { ...freshRun(challenge), step: 'position' as const }
    return start
  })
  const [copied, setCopied] = useState(false)
  // Offer "start from the beginning" only when an unfinished run was resumed.
  const [resumed, setResumed] = useState(() => !!draft && draft.step !== 'intro')
  const top = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  // Move focus and scroll to the top of each new stage (keyboard and screen-reader friendly).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    top.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [run.step])

  function update(patch: Partial<ChallengeRun>) {
    setRun((current) => {
      const next = { ...current, ...patch }
      if (next.step !== 'intro' && next.step !== 'summary') setProgress((p) => withDraft(p, next))
      return next
    })
  }

  function goTo(step: ChallengeStep) {
    update({ step })
  }

  function begin() {
    const next: ChallengeRun = { ...freshRun(challenge), step: 'position' }
    setCopied(false)
    setResumed(false)
    setRun(next)
  }

  function finish() {
    const done: ChallengeRun = { ...run, step: 'summary', finishedAt: Date.now() }
    setRun(done)
    setProgress((p) => withFinished(p, done))
  }

  function startOver() {
    setProgress((p) => withoutDraft(p, challenge.id))
    begin()
  }

  const stage = run.step === 'summary' ? 6 : stageNumber(run.step)

  return (
    <article className={`dc-chamber dc-at-${run.step}`} data-step={run.step}>
      <div className="dc-top" ref={top} tabIndex={-1}>
        <div className="dc-top-row">
          <a className="dc-back" href={href.challenges}>
            {t(lang, ch.allChallenges)}
          </a>
          {resumed && run.step !== 'summary' && (
            <button type="button" className="dc-link" onClick={startOver}>
              {t(lang, ch.startOver)}
            </button>
          )}
        </div>
        <StageTrail current={stage} lang={lang} onGo={run.step === 'summary' ? undefined : (n) => goTo(STAGE_STEPS[n - 1])} />
        <p className="sr-only" aria-live="polite">
          {run.step === 'summary' ? t(lang, dc.resultTitle) : `${t(lang, dc.stageOf(stage))}: ${t(lang, ch.how[stage - 1])}`}
        </p>
      </div>

      <div className="dc-scene" key={run.step}>
        {run.step === 'position' && (
          <StagePosition
            challenge={challenge}
            run={run}
            lang={lang}
            update={update}
            last={last}
            onSeeLast={last?.stance ? () => setRun(last) : undefined}
            onNext={() => goTo('reason')}
          />
        )}
        {run.step === 'reason' && (
          <StageReason challenge={challenge} run={run} lang={lang} update={update} onBack={() => goTo('position')} onNext={() => goTo('other')} />
        )}
        {run.step === 'other' && <StageOther challenge={challenge} run={run} lang={lang} onBack={() => goTo('reason')} onNext={() => goTo('rebut')} />}
        {run.step === 'rebut' && (
          <StageRebut challenge={challenge} run={run} lang={lang} update={update} onBack={() => goTo('other')} onNext={() => goTo('reconsider')} />
        )}
        {run.step === 'reconsider' && (
          <StageReconsider challenge={challenge} run={run} lang={lang} update={update} onBack={() => goTo('rebut')} onFinish={finish} />
        )}
        {run.step === 'summary' && (
          <Reflection
            challenge={challenge}
            run={run}
            lang={lang}
            copied={copied}
            onCopy={async () => {
              try {
                await navigator.clipboard.writeText(reflectionText(challenge, run, lang))
                setCopied(true)
              } catch {
                setCopied(false)
              }
            }}
            onAgain={begin}
          />
        )}
      </div>
    </article>
  )
}

/** Entry point for lazy loading: the hub, or one challenge (unknown ids fall back to the hub). */
export default function ChallengeRoute({
  id,
  lang,
  progress,
  setProgress,
}: {
  id?: string
  lang: Lang
  progress: Progress
  setProgress: SetProgress
}) {
  const challenge = id ? challenges.find((item) => item.id === id) : undefined
  if (!challenge) return <ChallengeHub lang={lang} progress={progress} />
  return (
    <>
      <PlayNav lang={lang} active="challenge" compact />
      <ChallengePage key={challenge.id} challenge={challenge} lang={lang} progress={progress} setProgress={setProgress} />
    </>
  )
}
