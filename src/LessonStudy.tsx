import { useState, type ReactNode } from 'react'
import { absolute } from './assetUrl'
import { rz, t } from './copy'
import type { Part, Side, Study } from './lessonContent/types'
import { lessonArt } from './reasoningArt'
import type { Lesson } from './reasoningData'
import { href } from './router'
import { SaveButton } from './SaveButton'
import type { Lang, Text } from './types'

/*
 * The parts of a reasoning lesson page laid out as a textbook chapter:
 * a dark hero, then sections on a parchment page. The content comes from
 * lessonContent/*.ts; nothing here stores progress.
 */

// ───────────────────────────────────────── hero

/** A small laurel drawn around the lesson number (decoration only). */
function Laurel({ n }: { n: number }) {
  // leaves along the left half of a circle, from the bottom up; the right branch is its mirror
  const leaves = Array.from({ length: 8 }, (_, i) => 245 - i * 17)
  return (
    <span className="lp-laurel" aria-hidden="true">
      <svg viewBox="0 0 120 120" width="112" height="112">
        {[1, -1].map((side) => (
          <g key={side} transform={side < 0 ? 'translate(120 0) scale(-1 1)' : undefined}>
            <path d="M58 108 A48 48 0 0 1 22 26" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            {leaves.map((deg) => {
              const a = (deg * Math.PI) / 180
              const x = 60 + Math.cos(a) * 46
              const y = 60 - Math.sin(a) * 46
              // lie along the branch, tipped outwards
              return <ellipse key={deg} cx={x} cy={y} rx="3.4" ry="8.5" transform={`rotate(${-deg + 180 - 28} ${x} ${y})`} fill="currentColor" opacity="0.9" />
            })}
          </g>
        ))}
      </svg>
      <b>{String(n).padStart(2, '0')}</b>
    </span>
  )
}

export function LessonHero({ lesson, n, total, lang }: { lesson: Lesson; n: number; total: number; lang: Lang }) {
  const art = lessonArt[lesson.id]
  return (
    <header className="lp-hero">
      {art && <img className="lp-hero-art" src={absolute(art.src)} alt="" decoding="async" style={{ objectPosition: art.focus }} />}
      <div className="lp-hero-bar">
        <a className="lp-back" href={href.reasoning}>
          <span aria-hidden="true">←</span> {t(lang, rz.title)}
        </a>
        <SaveButton itemKey={`lesson:${lesson.id}`} lang={lang} />
      </div>
      <div className="lp-hero-main">
        <Laurel n={n} />
        <div>
          <p className="lp-kicker">
            {t(lang, rz.title)} · {t(lang, rz.lessonOf(n, total))}
          </p>
          <h1>{t(lang, lesson.title)}</h1>
          <p className="lp-objective">{t(lang, lesson.objective)}</p>
        </div>
      </div>
    </header>
  )
}

// ───────────────────────────────────────── sections

export function EditorialSection({ id, title, icon, children }: { id: string; title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="lp-sec" aria-labelledby={`${id}-h`} id={id}>
      <h2 className="lp-sec-h" id={`${id}-h`}>
        <span className="lp-sec-icon" aria-hidden="true">
          {icon}
        </span>
        <span>{title}</span>
      </h2>
      {children}
    </section>
  )
}

export function Prose({ paragraphs, lang }: { paragraphs: Text[]; lang: Lang }) {
  return (
    <div className="lp-prose">
      {paragraphs.map((p, i) => (
        <p key={i}>{t(lang, p)}</p>
      ))}
    </div>
  )
}

export function DefinitionBlock({ concept, lang }: { concept: Study['concepts'][number]; lang: Lang }) {
  return (
    <div className="lp-def">
      <dt>{t(lang, concept.term)}</dt>
      <dd>
        <p className="lp-def-line">{t(lang, concept.def)}</p>
        {concept.body.map((p, i) => (
          <p key={i}>{t(lang, p)}</p>
        ))}
        {concept.example && <p className="lp-def-ex">{t(lang, concept.example)}</p>}
      </dd>
    </div>
  )
}

function Parts({ parts, lang }: { parts: Part[]; lang: Lang }) {
  return (
    <ol className="lp-parts">
      {parts.map((p, i) => (
        <li key={i} className={`r-${p.role}`}>
          <span className="lp-part-role">{t(lang, p.label)}</span>
          <span>{t(lang, p.text)}</span>
        </li>
      ))}
    </ol>
  )
}

function SideBox({ side, lang }: { side: Side; lang: Lang }) {
  return (
    <div className={`lp-side t-${side.tone}`}>
      <p className="lp-side-label">
        <span className="lp-side-mark" aria-hidden="true">
          {side.tone === 'good' ? '✓' : side.tone === 'bad' ? '✕' : '•'}
        </span>
        {t(lang, side.label)}
      </p>
      <blockquote>{t(lang, side.quote)}</blockquote>
      {side.parts && <Parts parts={side.parts} lang={lang} />}
      <p className="lp-side-note">{t(lang, side.note)}</p>
    </div>
  )
}

export function ExampleComparison({ compare, lang }: { compare: NonNullable<Study['compare']>; lang: Lang }) {
  return (
    <>
      <div className="lp-compare">
        <SideBox side={compare.a} lang={lang} />
        <SideBox side={compare.b} lang={lang} />
      </div>
      <Prose paragraphs={compare.after} lang={lang} />
    </>
  )
}

export function RealLifeExample({ real, lang }: { real: NonNullable<Study['real']>; lang: Lang }) {
  return (
    <div className="lp-real">
      <p className="lp-real-tag">{t(lang, rz.illustrative)}</p>
      <p className="lp-real-setting">{t(lang, real.setting)}</p>
      <Parts parts={real.parts} lang={lang} />
      <Prose paragraphs={real.notes} lang={lang} />
    </div>
  )
}

export function CommonMistakes({ mistakes, lang }: { mistakes: Study['mistakes']; lang: Lang }) {
  return (
    <ol className="lp-mistakes">
      {mistakes.map((m, i) => (
        <li key={i}>
          <h3>{t(lang, m.title)}</h3>
          <p>{t(lang, m.body)}</p>
          {m.example && <p className="lp-mistake-ex">{t(lang, m.example)}</p>}
        </li>
      ))}
    </ol>
  )
}

/** "Think and check": folded until opened; sort a few statements, each answer appears only after a choice. Nothing is saved. */
export function ReflectionCheck({ check, lang }: { check: NonNullable<Study['check']>; lang: Lang }) {
  const [picked, setPicked] = useState<Record<string, string>>({})
  const label = (id: string) => check.labels.find((l) => l.id === id)!.text
  const answered = check.items.filter((it) => picked[it.id])
  const right = answered.filter((it) => picked[it.id] === it.answer).length
  return (
    <details className="lp-check">
      <summary>
        <span className="lp-check-prompt">{t(lang, check.prompt)}</span>
        <span className="lp-check-meta">
          {answered.length > 0 ? t(lang, rz.checkScore(right, check.items.length)) : t(lang, rz.checkCount(check.items.length))}
          <svg className="lp-check-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </summary>
      <ol className="lp-check-list">
        {check.items.map((it) => {
          const choice = picked[it.id]
          const ok = choice === it.answer
          return (
            <li key={it.id} className={choice ? (ok ? 'ok' : 'no') : ''}>
              <p className="lp-check-text">{t(lang, it.text)}</p>
              <div className="lp-check-opts" role="group" aria-label={t(lang, it.text)}>
                {check.labels.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`lp-chip${choice === l.id ? ' on' : ''}${choice && l.id === it.answer ? ' answer' : ''}`}
                    aria-pressed={choice === l.id}
                    disabled={!!choice}
                    onClick={() => setPicked((p) => ({ ...p, [it.id]: l.id }))}
                  >
                    {t(lang, l.text)}
                  </button>
                ))}
              </div>
              {choice && (
                <p className="lp-check-why" role="status">
                  <strong>{ok ? t(lang, rz.checkRight) : t(lang, rz.checkWrong(label(it.answer)))}</strong> {t(lang, it.why)}
                </p>
              )}
            </li>
          )
        })}
      </ol>
      {answered.length > 0 && (
        <p className="lp-check-foot">
          <span>{t(lang, rz.checkScore(right, check.items.length))}</span>
          <button type="button" className="text-btn" onClick={() => setPicked({})}>
            {t(lang, rz.checkAgain)}
          </button>
        </p>
      )}
    </details>
  )
}

export function LessonSummary({ points, takeaway, lang }: { points: Text[]; takeaway: Text; lang: Lang }) {
  return (
    <div className="lp-summary">
      <ul>
        {points.map((p, i) => (
          <li key={i}>{t(lang, p)}</li>
        ))}
      </ul>
      <p className="lp-takeaway">
        <span>{t(lang, rz.takeaway)}</span>
        {t(lang, takeaway)}
      </p>
    </div>
  )
}

export function NextLessonNavigation({ prev, next, lead, lang }: { prev?: Lesson; next?: Lesson; lead?: Text; lang: Lang }) {
  return (
    <nav className="lp-next" aria-label={t(lang, rz.nextUp)}>
      {next ? (
        <a className="lp-next-main" href={href.lesson(next.id)}>
          {lessonArt[next.id] && <img src={absolute(lessonArt[next.id].src)} alt="" loading="lazy" decoding="async" />}
          <span className="lp-next-text">
            <span className="lp-next-kicker">{t(lang, rz.next)}</span>
            <strong>{t(lang, next.title)}</strong>
            {lead && <span className="lp-next-lead">{t(lang, lead)}</span>}
          </span>
          <span className="lp-next-go" aria-hidden="true">
            →
          </span>
        </a>
      ) : (
        // the last lesson leads on to the challenges, where all six skills are used together
        <a className="lp-next-main no-art" href={href.challenges}>
          <span className="lp-next-text">
            <span className="lp-next-kicker">{t(lang, rz.nextUp)}</span>
            <strong>{t(lang, rz.toChallenges)}</strong>
            {lead && <span className="lp-next-lead">{t(lang, lead)}</span>}
          </span>
          <span className="lp-next-go" aria-hidden="true">
            →
          </span>
        </a>
      )}
      {prev && (
        <a className="lp-prev" href={href.lesson(prev.id)}>
          <span className="lp-prev-go" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16">
              <path d="M13 8H3.5M7.5 4l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {lessonArt[prev.id] && <img src={absolute(lessonArt[prev.id].src)} alt="" loading="lazy" decoding="async" />}
          <span className="lp-prev-text">
            <span className="lp-prev-kicker">{t(lang, rz.prev)}</span>
            <strong>{t(lang, prev.title)}</strong>
          </span>
        </a>
      )}
    </nav>
  )
}
