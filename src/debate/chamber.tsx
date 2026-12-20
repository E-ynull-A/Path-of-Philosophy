import { useId, type CSSProperties, type ReactNode } from 'react'
import { dc, t } from '../copy'
import { MAX_TEXT } from '../progress'
import { STAGES } from './flow'
import type { Lang, Text } from '../types'

/*
 * Reusable pieces of the "Challenge my thinking" debate chamber:
 * the five-stage trail, the stage glyphs, the stage header,
 * the writing surface and the footer controls.
 * Stage-specific compositions live in stages.tsx.
 */

// ───────────────────────────────────────── glyphs

/** One small line symbol per stage: a chess king, a quill, two faces, an exchange, a balance. */
export function StageGlyph({ stage }: { stage: number }) {
  const p = { viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false, className: 'dc-glyph' } as const
  switch (stage) {
    case 1:
      return (
        <svg {...p}>
          <path d="M12 2.5v4M10 4.5h4M9 8.5c0-1.7 1.3-2.5 3-2.5s3 .8 3 2.5c0 1-.6 1.8-1.4 2.2l.9 5.3H9.5l.9-5.3C9.6 10.3 9 9.5 9 8.5zM8 16h8M7 20.5h10M7.6 18.2h8.8" />
        </svg>
      )
    case 2:
      return (
        <svg {...p}>
          <path d="M19.5 3.5C13 5 8.5 10 6.5 17.5M19.5 3.5c-.4 4.6-3.3 8.8-8.4 10.6M6.5 17.5l-1.5 3M10 14.5c1.4-.2 2.6-.5 3.7-1" />
        </svg>
      )
    case 3:
      return (
        <svg {...p}>
          <path d="M12 6.5c-2-1.6-5-2.2-8.5-2v13c3.5-.2 6.5.4 8.5 2 2-1.6 5-2.2 8.5-2v-13c-3.5-.2-6.5.4-8.5 2zM12 6.5v13" />
        </svg>
      )
    case 4:
      return (
        <svg {...p}>
          <path d="M3.5 8.5h11M11 5l3.5 3.5L11 12M20.5 15.5h-11M13 12l-3.5 3.5L13 19" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <path d="M12 3v17M7.5 20.5h9M4.5 6.5h15M6.5 6.5l-3 6.5c.6 1.3 1.8 2 3 2s2.4-.7 3-2zM17.5 6.5l-3 6.5c.6 1.3 1.8 2 3 2s2.4-.7 3-2z" />
          <circle cx="12" cy="3.5" r="1" />
        </svg>
      )
  }
}

// ───────────────────────────────────────── the trail

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

/**
 * The five stages as illuminated symbols on a fine gold line.
 * Earlier stages can be revisited; later ones are muted and not clickable.
 */
export function StageTrail({ current, lang, onGo }: { current: number; lang: Lang; onGo?: (stage: number) => void }) {
  return (
    <nav className="dc-trail" aria-label={t(lang, dc.progressLabel)}>
      {current <= 5 && (
        <p className="dc-trail-now" aria-hidden="true">
          <span className="dc-trail-roman">{ROMAN[current - 1]}</span>
          <span className="dc-trail-of">/ V</span>
          <span className="dc-trail-title">{t(lang, dc.trailTitle[current - 1])}</span>
        </p>
      )}
      <ol style={{ '--dc-fill': String((Math.min(current, 5) - 1) / 4) } as CSSProperties}>
        {STAGES.map((stage, index) => {
          const n = index + 1
          const state = n < current ? 'done' : n === current ? 'now' : 'next'
          const name = t(lang, dc.stageShort[index])
          const label = `${String(n).padStart(2, '0')} · ${name}${state === 'done' ? ` (${t(lang, dc.done)})` : ''}`
          return (
            <li key={stage} className={`dc-trail-item is-${state}`} aria-current={state === 'now' ? 'step' : undefined}>
              {state === 'done' && onGo ? (
                <button type="button" className="dc-trail-mark" onClick={() => onGo(n)} aria-label={label} title={name}>
                  <StageGlyph stage={n} />
                  <span className="dc-trail-tick" aria-hidden="true">
                    <svg viewBox="0 0 12 12" focusable="false">
                      <path d="M3 6.3l2 2 4-4.4" />
                    </svg>
                  </span>
                </button>
              ) : (
                <span className="dc-trail-mark" role="img" aria-label={label} title={name}>
                  <StageGlyph stage={n} />
                </span>
              )}
              <span className="dc-trail-name" aria-hidden="true">
                {name}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

// ───────────────────────────────────────── writing surface

/** A parchment writing surface: one prompt, optional further prompts, a ruled page. Writing is always optional. */
export function Manuscript({
  label,
  prompts,
  value,
  onChange,
  placeholder,
  lang,
  tone = 'parchment',
  rows = 7,
}: {
  label: Text
  prompts?: Text[]
  value?: string
  onChange: (value: string) => void
  placeholder: Text
  lang: Lang
  /** parchment: the journal page of stage 2; open: ruled lines straight on the dark stage (stages 4–5). */
  tone?: 'parchment' | 'open'
  rows?: number
}) {
  const id = useId()
  const length = value?.length ?? 0
  return (
    <div className={`dc-ms dc-ms-${tone}`}>
      <label className="dc-ms-label" htmlFor={id}>
        {t(lang, label)}
      </label>
      {prompts && prompts.length > 0 && (
        <ul className="dc-ms-prompts" id={`${id}-p`}>
          {prompts.map((prompt) => (
            <li key={prompt.en}>{t(lang, prompt)}</li>
          ))}
        </ul>
      )}
      <textarea
        id={id}
        className="dc-ms-field"
        rows={rows}
        maxLength={MAX_TEXT}
        value={value ?? ''}
        placeholder={t(lang, placeholder)}
        aria-describedby={`${id}-n${prompts?.length ? ` ${id}-p` : ''}`}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="dc-ms-foot" id={`${id}-n`}>
        <span>{t(lang, dc.optional)}</span>
        <span className="dc-ms-count">{t(lang, dc.chars(length, MAX_TEXT))}</span>
      </p>
    </div>
  )
}

// ───────────────────────────────────────── controls

export function StageFooter({
  lang,
  onBack,
  backLabel,
  onNext,
  nextLabel,
  canNext = true,
  hint,
  ornament = false,
}: {
  lang: Lang
  onBack?: () => void
  backLabel?: string
  onNext?: () => void
  nextLabel: string
  canNext?: boolean
  /** Said when the next button is not yet available. */
  hint?: string
  /** A small flourish between the two buttons (stages 4 and 5). */
  ornament?: boolean
}) {
  const hintId = useId()
  return (
    <footer className={`dc-footer${ornament ? ' has-ornament' : ''}`}>
      {ornament && <Flourish className="dc-footer-ornament" />}
      {onBack ? (
        <button type="button" className="dc-btn dc-btn-quiet" onClick={onBack}>
          <span aria-hidden="true">←</span> {backLabel ?? t(lang, dc.stageShort[0])}
        </button>
      ) : (
        <span />
      )}
      <div className="dc-footer-next">
        {!canNext && hint && (
          <span className="dc-footer-hint" id={hintId}>
            {hint}
          </span>
        )}
        {onNext && (
          <button
            type="button"
            className="dc-btn dc-btn-gold"
            onClick={onNext}
            disabled={!canNext}
            aria-describedby={!canNext && hint ? hintId : undefined}
          >
            {nextLabel} <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </footer>
  )
}

/** A framed picture that supports the stage without competing with it. */
export function StageArt({ src, className, position, children }: { src?: string; className?: string; position?: string; children?: ReactNode }) {
  return (
    <figure className={`dc-art${className ? ` ${className}` : ''}`} aria-hidden="true">
      {src && <img src={src} alt="" decoding="async" loading="lazy" style={position ? { objectPosition: position } : undefined} />}
      {children}
    </figure>
  )
}

/** Two small crossed laurel sprigs: the crest at the foot of the stage-1 plate. */
export function LaurelCrest({ className }: { className?: string }) {
  const sprig = (
    <g>
      <path d="M50 30 C 40 24, 26 16, 10 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${44 - i * 10} ${26 - i * 6.5})`}>
          <path d="M0 0 C 2 -6, 8 -9, 13 -9 C 10 -4, 5 -1, 0 0 Z" fill="currentColor" />
          <path d="M0 0 C 6 1, 10 5, 11 10 C 6 8, 2 4, 0 0 Z" fill="currentColor" opacity="0.8" />
        </g>
      ))}
    </g>
  )
  return (
    <svg className={className} viewBox="0 0 100 40" aria-hidden="true" focusable="false">
      {sprig}
      <g transform="translate(100 0) scale(-1 1)">{sprig}</g>
      <circle cx="50" cy="31" r="2" fill="currentColor" />
    </svg>
  )
}

/** A four-pointed star on the line between the bust and the text. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 0 C 10.8 7, 13 9.2, 20 10 C 13 10.8, 10.8 13, 10 20 C 9.2 13, 7 10.8, 0 10 C 7 9.2, 9.2 7, 10 0 Z" fill="currentColor" />
    </svg>
  )
}

/** One ornamental corner of the stage-1 plate (drawn for the top left; rotated in CSS for the others). */
export function PlateCorner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M0 28 L 0 14 C 8 14, 14 8, 14 0 L 28 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 34 L 6 20 C 14 20, 20 14, 20 6 L 34 6" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
    </svg>
  )
}

/**
 * An SVG filter that roughens the edge of whatever uses it: the torn parchment of stage 2.
 * Rendered once inside the page; referenced in CSS as url(#dc-torn).
 */
export function TornFilter() {
  return (
    <svg className="dc-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="dc-torn" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}

/** A thin rule with a small flourish in the middle (stage 3 heading). */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 12" aria-hidden="true" focusable="false">
      <path d="M0 6h46M74 6h46" stroke="currentColor" strokeWidth="1" />
      <path d="M48 6c4-4 8-4 12 0c4 4 8 4 12 0M48 6c4 4 8 4 12 0c4-4 8-4 12 0" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M60 2.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" />
    </svg>
  )
}

/** A small sprig of leaves between two rules (stage 3, above the source). */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 24" aria-hidden="true" focusable="false">
      <path d="M18 22V9M18 22c-1-6-6-9-12-9 1 6 6 9 12 9zM18 22c1-6 6-9 12-9-1 6-6 9-12 9zM18 13c-3-3-3-7 0-11 3 4 3 8 0 11z" fill="currentColor" />
    </svg>
  )
}
