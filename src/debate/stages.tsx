import { useId, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { absolute } from '../assetUrl'
import { counterFor, debateFor, stancePosition, type Challenge, type ChallengePosition, type Stance, type Verdict } from '../challenges'
import { ch, dc, t } from '../copy'
import { MAX_TEXT, type ChallengeRun } from '../progress'
import { findQuestion } from '../questionData'
import { ConceptChips, ExperimentLinks, GodLinks, PeopleRow } from '../Related'
import { href } from '../router'
import { Rich } from '../Rich'
import { challengeArt } from '../sinaArt'
import type { Lang } from '../types'
import { Flourish, LaurelCrest, Manuscript, PlateCorner, Sprig, StageFooter, StageGlyph, StarMark, TornFilter } from './chamber'
import { finalOf } from './reflection'

/*
 * The five stage compositions of "Challenge my thinking", plus the closing reflection.
 *
 * Art direction — "a night in the stoa": each stage is an open scene, not a box.
 * One focal point per stage (the claim, the page, the face-off, the exchange, the balance),
 * pictures bleed from an edge and fade into the dark, text sits on hairline rules.
 * Shared pieces are in chamber.tsx; nothing here is scored, and writing is always optional.
 */

const STANCES: Stance[] = ['agree', 'disagree', 'unsure']
const VERDICTS: Verdict[] = ['changed', 'kept', 'undecided']
const NUMERALS = ['I', 'II', 'III']

type Patch = (patch: Partial<ChallengeRun>) => void

type StageProps = {
  challenge: Challenge
  run: ChallengeRun
  lang: Lang
  update: Patch
}

/** The heading id each stage uses, so the section can be labelled by it. */
const HEADING = 'dc-stage-title'

// ───────────────────────────────────────── 01 · position — the claim, and a king in the dark

export function StagePosition({
  challenge,
  run,
  lang,
  update,
  onNext,
  last,
  onSeeLast,
}: StageProps & { onNext: () => void; last?: ChallengeRun; onSeeLast?: () => void }) {
  const debate = debateFor(challenge.id)
  const question = findQuestion(challenge.question)
  return (
    <section className="dc-stage dc-s1" aria-labelledby={HEADING}>
      <Room />
      <div className="dc-plate">
        {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
          <PlateCorner key={corner} className={`dc-plate-corner dc-plate-${corner}`} />
        ))}

        <figure className="dc-s1-bust" aria-hidden="true">
          <img src={challengeArt.positionBust} alt="" decoding="async" />
        </figure>
        <span className="dc-s1-axis" aria-hidden="true">
          <StarMark className="dc-s1-star" />
        </span>

        <div className="dc-s1-body">
          {question && (
            <a className="dc-pill" href={href.question(question.id)}>
              {t(lang, question.title)}
            </a>
          )}
          <h2 id={HEADING} className="dc-thesis">
            <span className="sr-only">{t(lang, dc.thesisLabel)}: </span>
            {t(lang, debate.thesis)}
          </h2>
          <p className="dc-s1-lede">{t(lang, debate.context)}</p>

          <fieldset className="dc-cards">
            <legend className="sr-only">{t(lang, dc.stanceGroup)}</legend>
            {STANCES.map((stance, index) => {
              const on = run.stance === stance
              return (
                <label key={stance} className={`dc-card${on ? ' is-on' : ''}`}>
                  <input
                    type="radio"
                    name="dc-stance"
                    value={stance}
                    checked={on}
                    onChange={() =>
                      update(
                        stance === run.stance
                          ? {}
                          : { stance, position: debate.stances[stance].position, rebuttal: undefined, verdict: undefined, finalStance: undefined },
                      )
                    }
                  />
                  <span className="dc-card-num" aria-hidden="true">
                    {NUMERALS[index]}
                  </span>
                  <span className="dc-card-mark" aria-hidden="true">
                    <svg viewBox="0 0 16 16" focusable="false">
                      <path d="M4 8.4l2.6 2.6L12 5.6" />
                    </svg>
                  </span>
                  <span className="dc-card-word">{t(lang, dc.stance[stance])}</span>
                  <span className="dc-card-hint">{t(lang, dc.stanceHint[stance])}</span>
                </label>
              )
            })}
          </fieldset>
        </div>

        <footer className="dc-plate-foot">
          <div className="dc-plate-note">
            <span className="dc-info" aria-hidden="true">
              i
            </span>
            <div>
              <p>{t(lang, dc.noRightAnswer)}</p>
              {last?.stance && last.finalStance && onSeeLast && (
                <p>
                  {t(lang, dc.lastTime)}: {t(lang, dc.stance[last.stance])} → {t(lang, dc.stance[last.finalStance])} ·{' '}
                  <button type="button" className="dc-link" onClick={onSeeLast}>
                    {t(lang, dc.seeLast)}
                  </button>
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            className="dc-pill-btn"
            onClick={onNext}
            disabled={!run.stance}
            aria-describedby={run.stance ? undefined : 'dc-s1-hint'}
          >
            {t(lang, ch.next)} <span aria-hidden="true">→</span>
          </button>
          {!run.stance && (
            <span id="dc-s1-hint" className="sr-only">
              {t(lang, dc.pickFirst)}
            </span>
          )}
        </footer>
        <LaurelCrest className="dc-plate-crest" />
      </div>
    </section>
  )
}

/** Stage 1 stands in a dim library: a fixed picture behind the whole page, only while this stage is open. */
function Room() {
  // inside the shell's main column, so the library starts beside the sidebar (left: var(--shell-w))
  const host = typeof document === 'undefined' ? null : (document.querySelector('.shell-main') ?? document.body)
  if (!host) return null
  return createPortal(
    <div className="dc-room" aria-hidden="true" style={{ '--dc-room': `url("${absolute(challengeArt.room)}")` } as CSSProperties} />,
    host,
  )
}

// ───────────────────────────────────────── 02 · reason — the desk, and a torn page to write on

export function StageReason({ challenge, run, lang, update, onBack, onNext }: StageProps & { onBack: () => void; onNext: () => void }) {
  const debate = debateFor(challenge.id)
  const stance = run.stance ?? 'unsure'
  const written = !!run.why?.trim()
  const length = run.why?.length ?? 0
  return (
    <section className="dc-stage dc-s2" aria-labelledby={HEADING}>
      <TornFilter />
      <div className="dc-plate dc-plate-s2">
        {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
          <PlateCorner key={corner} className={`dc-plate-corner dc-plate-${corner}`} />
        ))}
        <div className="dc-s2-left">
          <h2 id={HEADING} className="dc-s2-title">
            {t(lang, dc.reasonTitle)}
          </h2>
          <p className="dc-s2-label">{t(lang, dc.thesisLabel)}</p>
          <p className="dc-s2-thesis">{t(lang, debate.thesis)}</p>
          <span className="dc-s2-rule" aria-hidden="true" />
          <p className="dc-s2-label">{t(lang, dc.yourPosition)}</p>
          <p className="dc-s2-stance">
            <span className="dc-s2-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" focusable="false">
                <path d="M4 8.4l2.6 2.6L12 5.6" />
              </svg>
            </span>
            {t(lang, dc.stance[stance])}
          </p>
          <img className="dc-s2-desk" src={challengeArt.reasonDesk} alt="" decoding="async" aria-hidden="true" />
        </div>
        <span className="dc-s2-axis" aria-hidden="true">
          <span />
        </span>
        <div className="dc-paper">
          <label className="dc-paper-q" htmlFor="dc-why">
            {t(lang, dc.reasonPrompt[stance])}
          </label>
          <ul className="dc-paper-prompts" id="dc-why-prompts">
            <li>{t(lang, dc.reasonAlso)}</li>
            <li>{t(lang, dc.reasonDefend)}</li>
          </ul>
          <textarea
            id="dc-why"
            className="dc-paper-field"
            rows={8}
            maxLength={MAX_TEXT}
            value={run.why ?? ''}
            placeholder={t(lang, dc.reasonPlaceholder)}
            aria-describedby="dc-why-prompts dc-why-count dc-why-optional"
            onChange={(event) => update({ why: event.target.value })}
          />
          <p className="dc-paper-count" id="dc-why-count">
            {t(lang, dc.chars(length, MAX_TEXT))}
          </p>
          <img className="dc-paper-quill" src={challengeArt.reasonQuill} alt="" decoding="async" aria-hidden="true" />
        </div>
      </div>
      <footer className="dc-s2-foot">
        <button type="button" className="dc-btn dc-btn-quiet" onClick={onBack}>
          <span aria-hidden="true">←</span> {t(lang, dc.stageShort[0])}
        </button>
        <p className="dc-s2-optional" id="dc-why-optional">
          <span className="dc-info" aria-hidden="true">
            i
          </span>
          {t(lang, dc.optionalShort)}
        </p>
        <button type="button" className="dc-btn dc-btn-gold" onClick={onNext}>
          {t(lang, written ? ch.next : dc.continueBlank)} <span aria-hidden="true">→</span>
        </button>
      </footer>
    </section>
  )
}

// ───────────────────────────────────────── 03 · the other side — two framed leaves, one line between

export function StageOther({ challenge, run, lang, onBack, onNext }: Omit<StageProps, 'update'> & { onBack: () => void; onNext: () => void }) {
  const stance = run.stance ?? 'unsure'
  const counter = counterFor(challenge, stance)
  const why = run.why?.trim()
  const corners = (['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
    <PlateCorner key={corner} className={`dc-plate-corner dc-plate-${corner}`} />
  ))
  return (
    <section className="dc-stage dc-s3" aria-labelledby={HEADING}>
      <img className="dc-s3-laurel" src={challengeArt.otherLaurel} alt="" decoding="async" aria-hidden="true" />
      <header className="dc-s3-head">
        <Flourish className="dc-s3-flourish" />
        <h2 id={HEADING} className="dc-s3-title">
          {t(lang, dc.otherTitle)}
        </h2>
        <span className="dc-s3-diamond" aria-hidden="true" />
        <p className="dc-lede">{t(lang, dc.otherLede)}</p>
      </header>

      <div className="dc-leaves">
        <article className="dc-leaf dc-leaf-you" aria-labelledby="dc-side-you">
          {corners}
          <p className="dc-leaf-label">
            <StageGlyph stage={1} /> {t(lang, dc.yourSide)}
          </p>
          <h3 id="dc-side-you" className="dc-leaf-title">
            {t(lang, dc.stance[stance])}
          </h3>
          <p className="dc-leaf-thesis">{t(lang, debateFor(challenge.id).thesis)}</p>
          <Flourish className="dc-leaf-flourish" />
          <p className="dc-leaf-label">{t(lang, dc.yourReason)}</p>
          {why ? <blockquote className="dc-leaf-own">{why}</blockquote> : <p className="dc-leaf-empty">{t(lang, dc.noReason)}</p>}
        </article>
        <span className="dc-leaves-line" aria-hidden="true">
          <span />
        </span>
        <article className="dc-leaf dc-leaf-other" aria-labelledby="dc-side-other">
          {corners}
          <p className="dc-leaf-label">
            <StageGlyph stage={3} /> {t(lang, dc.anotherView)} · {t(lang, counter.thinker)}
          </p>
          <h3 id="dc-side-other" className="dc-leaf-title">
            {t(lang, counter.title)}
          </h3>
          <Rich className="dc-leaf-argument" text={counter.text} lang={lang} />
        </article>
      </div>

      <div className="dc-s3-why">
        <section>
          <p className="dc-why-num" aria-hidden="true">
            i.
          </p>
          <h3 className="dc-margin-label">{t(lang, dc.principle)}</h3>
          <p className="dc-principle">{t(lang, counter.principle)}</p>
          <p className="dc-principle-note">{t(lang, dc.principleNote)}</p>
        </section>
        <section>
          <p className="dc-why-num" aria-hidden="true">
            ii.
          </p>
          <h3 className="dc-margin-label">{t(lang, dc.pressure)}</h3>
          <p className="dc-pressure">{t(lang, counter.pressure)}</p>
        </section>
      </div>

      <div className="dc-ornament-rule" aria-hidden="true">
        <span />
        <Sprig className="dc-sprig" />
        <span />
      </div>
      <div className="dc-source-row">
        <p className="dc-source-label">
          <StageGlyph stage={3} /> {t(lang, dc.source)}
        </p>
        <p className="dc-source-text">{t(lang, counter.source)}</p>
      </div>
      <StageFooter lang={lang} onBack={onBack} backLabel={t(lang, dc.stageShort[1])} onNext={onNext} nextLabel={t(lang, dc.toRebut)} />
    </section>
  )
}

// ───────────────────────────────────────── 04 · rebuttal — the argument on a framed plate, your answer on a torn page

/** The work named in a source line: the last title set in curly quotes, if there is one. */
function workTitle(source: string): string | undefined {
  const titles = [...source.matchAll(/[“"]([^”"]+)[”"]/g)].map((match) => match[1])
  return titles[titles.length - 1]
}

export function StageRebut({ challenge, run, lang, update, onBack, onNext }: StageProps & { onBack: () => void; onNext: () => void }) {
  const stance = run.stance ?? 'unsure'
  const counter = counterFor(challenge, stance)
  const position = stancePosition(challenge, stance)
  const written = !!run.rebuttal?.trim()
  const length = run.rebuttal?.length ?? 0
  const work = workTitle(t(lang, counter.source))
  const corners = (['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
    <PlateCorner key={corner} className={`dc-plate-corner dc-plate-${corner}`} />
  ))
  return (
    <section className="dc-stage dc-s4" aria-labelledby={HEADING}>
      <TornFilter />
      <header className="dc-s4-head">
        <img className="dc-s4-desk" src={challengeArt.rebutDesk} alt="" decoding="async" aria-hidden="true" />
        <h2 id={HEADING} className="dc-s4-title">
          {t(lang, dc.rebutTitle)}
        </h2>
        <Flourish className="dc-s4-flourish" />
      </header>

      <section className="dc-s4-arg" aria-label={t(lang, dc.theArgument)}>
        {corners}
        <div className="dc-s4-who">
          <StageGlyph stage={3} />
          <p className="dc-s4-thinker">{t(lang, counter.thinker)}</p>
          {work && <p className="dc-s4-work">{work}</p>}
        </div>
        <span className="dc-s4-rule" aria-hidden="true" />
        <div>
          <h3 className="dc-s4-arg-title">{t(lang, counter.title)}</h3>
          <Rich className="dc-s4-arg-text" text={counter.text} lang={lang} />
        </div>
      </section>

      <div className="dc-s4-write">
        <aside className="dc-s4-you" aria-label={t(lang, dc.yourAnswer)}>
          {corners}
          <p className="dc-s4-you-label">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="dc-glyph">
              <circle cx="12" cy="12" r="6.5" />
              <circle cx="12" cy="12" r="2" />
              <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" />
            </svg>
            {t(lang, dc.yourAnswer)}
          </p>
          <p className="dc-s2-stance">
            <span className="dc-s2-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" focusable="false">
                <path d="M4 8.4l2.6 2.6L12 5.6" />
              </svg>
            </span>
            {t(lang, dc.stance[stance])}
          </p>
          <img className="dc-s4-sprig" src={challengeArt.rebutSprig} alt="" decoding="async" aria-hidden="true" />
        </aside>
        <div className="dc-paper dc-paper-s4">
          <label className="sr-only" htmlFor="dc-rebut">
            {t(lang, dc.rebutTitle)}
          </label>
          <ul className="dc-paper-prompts" id="dc-rebut-prompts">
            {dc.rebutPrompts.map((prompt) => (
              <li key={prompt.en}>{t(lang, prompt)}</li>
            ))}
          </ul>
          <textarea
            id="dc-rebut"
            className="dc-paper-field"
            rows={6}
            maxLength={MAX_TEXT}
            value={run.rebuttal ?? ''}
            placeholder={t(lang, dc.rebutPlaceholder)}
            aria-describedby="dc-rebut-prompts dc-rebut-note"
            onChange={(event) => update({ rebuttal: event.target.value })}
          />
          <p className="dc-paper-foot" id="dc-rebut-note">
            <span>{t(lang, dc.optional)}</span>
            <span>{t(lang, dc.chars(length, MAX_TEXT))}</span>
          </p>
        </div>
      </div>

      {position && <Moves position={position} lang={lang} answer={run.rebuttal} onUse={(text) => update({ rebuttal: [run.rebuttal?.trim(), text].filter(Boolean).join('\n\n') })} />}
      <StageFooter
        lang={lang}
        onBack={onBack}
        backLabel={t(lang, dc.stageShort[2])}
        onNext={onNext}
        nextLabel={t(lang, written ? ch.next : dc.continueBlank)}
        ornament
      />
    </section>
  )
}

/** An engraved emblem for each kind of reply (the medallions in the archive of replies). */
function MoveEmblem({ move }: { move: ChallengePosition['replies'][number]['move'] }) {
  const p = { viewBox: '0 0 32 32', 'aria-hidden': true, focusable: false, className: 'dc-arch-emblem' } as const
  switch (move) {
    case 'deny':
      return (
        <svg {...p}>
          <path d="M9 9l14 14M23 9L9 23" />
          <circle cx="16" cy="16" r="10.5" />
        </svg>
      )
    case 'distinguish':
      return (
        <svg {...p}>
          <path d="M16 26V15M16 15l-7-8M16 15l7-8M6.5 9.5L9 7l2.5 2.5M20.5 9.5L23 7l2.5 2.5" />
          <circle cx="16" cy="26" r="1.6" />
        </svg>
      )
    case 'revise':
      return (
        <svg {...p}>
          <path d="M24.5 6.5c-7 1.4-12 6.8-14 15M24.5 6.5c-.6 5.4-4 9.9-9.6 11.6M10.5 21.5L9 25.5M7 26h12" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <circle cx="16" cy="14" r="7.5" />
          <path d="M12.6 14.2l2.4 2.4 4.6-4.8M11.5 20.5L9.5 27l6.5-3 6.5 3-2-6.5" />
        </svg>
      )
  }
}

/** The classic replies to this objection, each with its cost — offered, never required. Kept as an archive of perspectives. */
function Moves({ position, lang, answer, onUse }: { position: ChallengePosition; lang: Lang; answer?: string; onUse: (text: string) => void }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <section className={`dc-arch${open ? ' is-open' : ''}`} aria-labelledby={`${panelId}-title`}>
      <h3 className="dc-arch-heading">
        <button type="button" className="dc-arch-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
          <img className="dc-arch-seal" src={challengeArt.movesMedallion} alt="" decoding="async" aria-hidden="true" />
          <span className="dc-arch-title" id={`${panelId}-title`}>
            {t(lang, dc.movesTitle)}
          </span>
          <span className="dc-arch-sub">{t(lang, dc.movesHint)}</span>
          <span className="dc-arch-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div className="dc-arch-body" id={panelId} inert={!open}>
        <ol className="dc-arch-list">
          {position.replies.map((reply, index) => {
            const text = t(lang, reply.text)
            const added = !!answer?.includes(text)
            return (
              <li key={reply.id} className={`dc-arch-card${added ? ' is-added' : ''}`} style={{ '--dc-i': index } as CSSProperties}>
                <span className="dc-arch-medal" aria-hidden="true">
                  <MoveEmblem move={reply.move} />
                </span>
                <span className="dc-arch-divider" aria-hidden="true" />
                <div className="dc-arch-text">
                  <p className="dc-arch-kind">{t(lang, ch.moves[reply.move])}</p>
                  <p className="dc-arch-claim">{text}</p>
                  <Rich className="dc-arch-explain" text={reply.explain} lang={lang} />
                  <p className="dc-arch-cost">
                    <span>{t(lang, ch.cost)}</span> {t(lang, reply.cost)}
                  </p>
                </div>
                <button type="button" className="dc-arch-add" disabled={added} aria-pressed={added} onClick={() => onUse(text)}>
                  <span aria-hidden="true">{added ? '✓' : '+'}</span> {t(lang, added ? dc.moveAdded : dc.useMove)}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// ───────────────────────────────────────── 05 · reconsider — an open book: where you began, where you are now

function VerdictIcon({ verdict }: { verdict: Verdict }) {
  const p = { viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false, className: 'dc-vcard-icon' } as const
  if (verdict === 'changed')
    return (
      <svg {...p}>
        <path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1M17.5 3.5v3.4h-3.4M6.5 20.5v-3.4h3.4" />
      </svg>
    )
  if (verdict === 'kept')
    return (
      <svg {...p}>
        <path d="M12 3l7 2.6v5.6c0 4.6-3 8-7 9.8-4-1.8-7-5.2-7-9.8V5.6z" />
        <path d="M12 3v18" />
        <path d="M12 7l-3.5 1.4v3.4c0 2.6 1.4 4.6 3.5 5.8z" fill="currentColor" stroke="none" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M12 3v17M7.5 20.5h9M4.5 6.5h15M6.5 6.5l-3 6.5c.6 1.3 1.8 2 3 2s2.4-.7 3-2zM17.5 6.5l-3 6.5c.6 1.3 1.8 2 3 2s2.4-.7 3-2z" />
    </svg>
  )
}

export function StageReconsider({ run, lang, update, onBack, onFinish }: StageProps & { onBack: () => void; onFinish: () => void }) {
  const stance = run.stance ?? 'unsure'
  const others = STANCES.filter((s) => s !== stance)
  const canFinish = !!run.verdict && (run.verdict !== 'changed' || (!!run.finalStance && run.finalStance !== stance))
  const finalStance = finalOf(run)

  function pick(verdict: Verdict) {
    if (verdict === run.verdict) return
    update({ verdict, finalStance: verdict === 'kept' ? stance : verdict === 'undecided' ? 'unsure' : undefined })
  }

  return (
    <section className="dc-stage dc-s5" aria-labelledby={HEADING}>
      <header className="dc-s5-head">
        <div className="dc-s5-titlerow">
          <img className="dc-s5-laurel" src={challengeArt.reconsiderLaurelLeft} alt="" decoding="async" aria-hidden="true" />
          <h2 id={HEADING} className="dc-s5-title">
            {t(lang, dc.reconTitle)}
          </h2>
          <img className="dc-s5-laurel" src={challengeArt.reconsiderLaurelRight} alt="" decoding="async" aria-hidden="true" />
        </div>
        <p className="dc-s5-lede">{t(lang, dc.reconLede)}</p>
      </header>

      <div className={`dc-book${finalStance ? ' is-weighed' : ''}`}>
        <img className="dc-book-art" src={challengeArt.reconsiderBook} alt="" decoding="async" aria-hidden="true" />
        <div className="dc-book-page dc-book-before">
          <p className="dc-book-kicker">{t(lang, dc.pageBegan)}</p>
          <p className="dc-book-sub">{t(lang, dc.pagePosition)}</p>
          <p className="dc-book-stance">{t(lang, dc.stance[stance])}</p>
        </div>
        <div className="dc-book-page dc-book-after" aria-live="polite">
          <p className="dc-book-kicker">{t(lang, dc.pageNow)}</p>
          <p className="dc-book-sub">{t(lang, dc.pagePosition)}</p>
          <p className="dc-book-stance">{finalStance ? t(lang, dc.stance[finalStance]) : <span className="dc-book-dash" aria-label="—" />}</p>
        </div>
      </div>

      <fieldset className="dc-vcards">
        <legend className="dc-s5-ask">
          <span aria-hidden="true" />
          {t(lang, dc.verdictGroup)}
          <span aria-hidden="true" />
        </legend>
        <div className="dc-vcard-row">
          {VERDICTS.map((verdict) => (
            <label key={verdict} className={`dc-vcard${run.verdict === verdict ? ' is-on' : ''}`}>
              <input type="radio" name="dc-verdict" value={verdict} checked={run.verdict === verdict} onChange={() => pick(verdict)} />
              <VerdictIcon verdict={verdict} />
              <span className="dc-vcard-mark" aria-hidden="true">
                <svg viewBox="0 0 16 16" focusable="false">
                  <path d="M4 8.4l2.6 2.6L12 5.6" />
                </svg>
              </span>
              <span className="dc-vcard-title">{t(lang, dc.verdict[verdict])}</span>
              <span className="dc-vcard-note">{t(lang, dc.verdictNote[verdict])}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {run.verdict === 'changed' && (
        <fieldset className="dc-verdicts dc-newstance">
          <legend className="dc-margin-label">{t(lang, dc.newStance)}</legend>
          <div className="dc-verdict-row">
            {others.map((other) => (
              <label key={other} className={`dc-verdict dc-verdict-sm${run.finalStance === other ? ' is-on' : ''}`}>
                <input type="radio" name="dc-final" value={other} checked={run.finalStance === other} onChange={() => update({ finalStance: other })} />
                <span>{t(lang, dc.stance[other])}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {run.verdict && (
        <div className="dc-s5-write">
          <Manuscript
            label={dc.reflectPrompts[run.verdict][0]}
            prompts={[dc.reflectPrompts[run.verdict][1]]}
            value={run.finalWhy}
            onChange={(value) => update({ finalWhy: value })}
            placeholder={dc.finalPlaceholder}
            lang={lang}
            tone="open"
            rows={4}
          />
        </div>
      )}

      <StageFooter
        lang={lang}
        onBack={onBack}
        backLabel={t(lang, dc.stageShort[3])}
        onNext={onFinish}
        nextLabel={t(lang, dc.seeResult)}
        canNext={canFinish}
        hint={t(lang, dc.chooseVerdict)}
        ornament
      />
    </section>
  )
}

// ───────────────────────────────────────── the reflection — a single sheet

export function Reflection({
  challenge,
  run,
  lang,
  copied,
  onCopy,
  onAgain,
}: Omit<StageProps, 'update'> & { copied: boolean; onCopy: () => void; onAgain: () => void }) {
  const question = findQuestion(challenge.question)
  const stance = run.stance
  const legacy = !stance
  const counter = stance ? counterFor(challenge, stance) : undefined
  const legacyPosition = legacy ? challenge.positions.find((p) => p.id === run.position) : undefined
  const legacyFinal = legacy ? challenge.positions.find((p) => p.id === run.finalPosition) : undefined
  const final = finalOf(run)
  const why = run.why?.trim()
  const rebuttal = run.rebuttal?.trim()
  const written = [why, rebuttal].filter(Boolean).length
  const process = written === 2 ? dc.wroteBoth : written === 1 ? dc.wroteOne : dc.wroteNone
  const strongestTitle = counter ? counter.title : legacyPosition?.objection.title
  const strongestSource = counter ? counter.source : legacyPosition?.objection.source

  return (
    <section className="dc-stage dc-result" aria-labelledby={HEADING}>
      <div className="dc-sheet">
        <header className="dc-sheet-head">
          <p className="dc-margin-label">{t(lang, challenge.title)}</p>
          <h2 id={HEADING} className="dc-h">
            {t(lang, dc.resultTitle)}
          </h2>
          <p className="dc-quote">{t(lang, debateFor(challenge.id).thesis)}</p>
        </header>

        <div className="dc-sheet-shift">
          <div>
            <p className="dc-margin-label">{t(lang, dc.initial)}</p>
            <p className="dc-shift-word">{stance ? t(lang, dc.stance[stance]) : legacyPosition ? t(lang, legacyPosition.name) : '—'}</p>
          </div>
          <span className="dc-shift-arrow" aria-hidden="true" />
          <div>
            <p className="dc-margin-label">{t(lang, dc.final)}</p>
            <p className="dc-shift-word">
              {final ? t(lang, dc.stance[final]) : legacyFinal ? t(lang, legacyFinal.name) : run.finalPosition === 'suspend' ? t(lang, ch.suspendName) : '—'}
            </p>
            {run.verdict && <p className="dc-faint small">{t(lang, dc.verdict[run.verdict])}</p>}
          </div>
        </div>

        <dl className="dc-sheet-list">
          <div>
            <dt>{t(lang, dc.mainReason)}</dt>
            <dd>{why ? <blockquote className="dc-own">{why}</blockquote> : <span className="dc-faint">{t(lang, dc.notWritten)}</span>}</dd>
          </div>
          {strongestTitle && (
            <div>
              <dt>{t(lang, dc.strongest)}</dt>
              <dd>
                <strong>{t(lang, strongestTitle)}</strong>
                {strongestSource && <span className="dc-faint small block">{t(lang, strongestSource)}</span>}
              </dd>
            </div>
          )}
          {!legacy && (
            <div>
              <dt>{t(lang, dc.yourResponse)}</dt>
              <dd>{rebuttal ? <blockquote className="dc-own">{rebuttal}</blockquote> : <span className="dc-faint">{t(lang, dc.notWritten)}</span>}</dd>
            </div>
          )}
          {run.finalWhy?.trim() && (
            <div>
              <dt>{t(lang, dc.finalThoughts)}</dt>
              <dd>
                <blockquote className="dc-own">{run.finalWhy.trim()}</blockquote>
              </dd>
            </div>
          )}
        </dl>

        <section className="dc-process">
          <h3 className="dc-margin-label">{t(lang, dc.process)}</h3>
          {run.verdict && <p>{t(lang, dc.reflection[run.verdict])}</p>}
          {!legacy && <p>{t(lang, process)}</p>}
          {legacy && <p className="dc-faint">{t(lang, dc.legacy)}</p>}
          <p className="dc-faint small">{t(lang, dc.resultLede)}</p>
        </section>
      </div>

      <div className="dc-after">
        <section className="dc-open">
          <p className="dc-margin-label">{t(lang, ch.openLabel)}</p>
          <p className="dc-open-q">{t(lang, challenge.openQuestion)}</p>
        </section>

        <details className="dc-folio">
          <summary>
            <span className="dc-folio-title">{t(lang, dc.twistTitle)}</span>
            <span className="dc-folio-hint">{t(lang, challenge.twist.title)}</span>
          </summary>
          <div className="dc-folio-body">
            <Rich text={challenge.twist.text} lang={lang} />
            <p className="dc-principle">{t(lang, challenge.twist.question)}</p>
            {challenge.twist.source && <p className="dc-source">{t(lang, challenge.twist.source)}</p>}
          </div>
        </details>

        <div className="dc-after-grid">
          <section>
            <h3 className="dc-margin-label">{t(lang, ch.whereNext)}</h3>
            <ul className="dc-index">
              {question && (
                <li>
                  <a href={href.question(question.id)}>
                    <span>{t(lang, ch.questionPage)}</span>
                    <strong>{t(lang, question.title)}</strong>
                  </a>
                </li>
              )}
              <li>
                <a href={href.reasoning}>
                  <span>{t(lang, ch.practise)}</span>
                  <strong>{t(lang, ch.practiseTitle)}</strong>
                </a>
              </li>
            </ul>
            <ConceptChips ids={challenge.concepts} lang={lang} />
            <PeopleRow ids={challenge.people} lang={lang} />
            <ExperimentLinks ids={challenge.experiments} lang={lang} />
            <GodLinks args={challenge.godArgs} lang={lang} />
          </section>
          <section>
            <h3 className="dc-margin-label">{t(lang, ch.reading)}</h3>
            <ul className="dc-reading">
              {challenge.reading.map((item) => (
                <li key={t('en', item.work)}>
                  <strong>{t(lang, item.work)}</strong>
                  <span>{t(lang, item.why)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="dc-after-actions">
          <button type="button" className="dc-btn dc-btn-gold" onClick={onAgain}>
            {t(lang, ch.again)}
          </button>
          <button type="button" className="dc-btn dc-btn-quiet" onClick={onCopy}>
            {copied ? t(lang, ch.copied) : t(lang, ch.copy)}
          </button>
          <a className="dc-btn dc-btn-quiet" href={href.challenges}>
            {t(lang, ch.allChallenges)}
          </a>
        </div>
        <p className="dc-faint small">{t(lang, ch.savedNote)}</p>
      </div>
    </section>
  )
}
