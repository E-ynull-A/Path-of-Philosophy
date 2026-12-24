import { createContext, use, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { absolute } from './assetUrl'
import { findChallenge } from './challenges'
import { gl, god, iq, pf, qs, t } from './copy'
import { glossary } from './glossary'
import { glossEntries } from './glossaryEntries'
import { inquiryFor, sectionsOf } from './inquiry'
import type { ArgumentEntry, Block, Chapter, ConceptEntry, ExperimentEntry, Inquiry, Moment, ObjectionEntry, OpenDebate, PositionEntry, SectionId, Source, StudyEntry, ThinkerEntry } from './inquiry/types'
import { Medallion } from './Library'
import { findPhilosopher } from './libraryData'
import { personPhotos, scenePhotos } from './photos'
import { NOTE_MAX, withDraftNote, withNote, withReading } from './progress'
import { useProgressStore } from './progressContext'
import { findQuestion, type Question } from './questionData'
import { Term } from './Rich'
import { href } from './router'
import { SaveButton } from './SaveButton'
import { loadVotes } from './storage'
import { artOf } from './topicArt'
import { groupOf } from './topicsData'
import type { Lang, Text } from './types'

/*
 * One philosophical topic as a research page: a shared hero, one topic map
 * (left), the article (centre) and a research panel (right). Every topic uses
 * this page; only the data (src/inquiry/) differs, and a topic shows only the
 * sections it has material for.
 */

type Ctx = { inquiry: Inquiry; question: Question; lang: Lang; numbers: Map<string, number>; solved: string[]; order: SectionId[] }
const InquiryCtx = createContext<Ctx | null>(null)
const useCtx = () => useContext(InquiryCtx)!

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * The article shows one part (section) at a time; the others stay in the page, hidden,
 * so every link into them still works: this opens the part that holds an element.
 */
let openPartOf: ((el: HTMLElement) => void) | null = null
/** The overview shows one chapter at a time, in the same way. */
let openChapterOf: ((el: HTMLElement) => void) | null = null

/** The timeline and the arguments show one entry at a time; these put a given entry on show. */
const pickers: Partial<Record<SectionId, (id: string) => void>> = {}
function usePicker(section: SectionId, pick: (id: string) => void) {
  useEffect(() => {
    pickers[section] = (id) => flushSync(() => pick(id))
    return () => {
      delete pickers[section]
    }
  }, [section, pick])
}

/** Whether the map and the research panel are open: a per-browser layout preference. */
type SideUi = { map: boolean; panel: boolean }
const SIDE_KEY = 'path-of-philosophy:iq-sides'
function readSides(): SideUi {
  try {
    const raw = JSON.parse(localStorage.getItem(SIDE_KEY) ?? '{}') as Partial<SideUi>
    return { map: raw.map !== false, panel: raw.panel === true }
  } catch {
    return { map: true, panel: false }
  }
}
function saveSides(ui: SideUi) {
  try {
    localStorage.setItem(SIDE_KEY, JSON.stringify(ui))
  } catch {
    /* private mode: the choice lasts for this page only */
  }
}

/** A small chevron button that folds a side column away or back. */
function SideToggle({ open, side, label, onClick }: { open: boolean; side: 'left' | 'right'; label: string; onClick: () => void }) {
  // the chevron points the way the column will move
  const left = side === 'left' ? open : !open
  return (
    <button type="button" className="iq-side-toggle" aria-expanded={open} aria-label={label} title={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d={left ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} />
      </svg>
    </button>
  )
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV']
const roman = (n: number) => ROMAN[n - 1] ?? String(n)

/** Scroll to an element of this page and move focus there, without changing the route. */
function jump(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  openPartOf?.(el)
  openChapterOf?.(el)
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  const focusable = el.matches('h2, h3, li, article, section') ? el : el.querySelector<HTMLElement>('h2, h3')
  if (focusable) {
    if (!focusable.hasAttribute('tabindex')) focusable.setAttribute('tabindex', '-1')
    focusable.focus({ preventScroll: true })
  }
}

// ───────────────────────────────────────── inline text and citations

/** *italic*, [[p:id|label]] a philosopher, [[g:id|label]] a glossary term, [[c:id|label]] a concept of this topic. */
function Inline({ text }: { text: Text }) {
  const { lang, inquiry } = useCtx()
  const raw = t(lang, text)
  const parts: ReactNode[] = []
  const re = /\[\[(p|g|c):([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\*([^*]+)\*/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(raw))) {
    if (m.index > last) parts.push(raw.slice(last, m.index))
    if (m[4] !== undefined) parts.push(<em key={k++}>{m[4]}</em>)
    else if (m[1] === 'p') {
      const person = findPhilosopher(m[2])
      const label = m[3] ?? (person ? t(lang, person.name) : m[2])
      parts.push(
        person ? (
          <a key={k++} className="iq-link" href={href.person(person.id)}>
            {label}
          </a>
        ) : (
          label
        ),
      )
    } else {
      const concept = m[1] === 'c' ? inquiry.concepts?.find((c) => c.id === m![2]) : undefined
      const entry = glossary.find((g) => g.id === (concept?.glossary ?? m![2]))
      const title = concept?.term ? t(lang, concept.term) : entry ? t(lang, entry.term) : ''
      const def = concept?.def ? t(lang, concept.def) : entry ? t(lang, entry.def) : ''
      const label = m[3] ?? title ?? m[2]
      parts.push(
        def ? (
          <Term key={k++} title={title} def={def} href={entry ? href.concept(entry.id) : undefined} more={entry ? t(lang, { az: 'Lüğətdə daha ətraflı', en: 'More in the glossary' }) : undefined}>
            {label}
          </Term>
        ) : (
          label
        ),
      )
    }
    last = m.index + m[0].length
  }
  if (last < raw.length) parts.push(raw.slice(last))
  return <>{parts}</>
}

function Cites({ ids }: { ids?: string[] }) {
  const { inquiry, lang, numbers } = useCtx()
  if (!ids?.length) return null
  return (
    <span className="iq-cites">
      {ids.map((id) => {
        const n = numbers.get(id)
        const s = inquiry.sources.find((x) => x.id === id)
        if (!n || !s) return null
        const label = `${s.author}, ${s.title}`
        return (
          <button key={id} type="button" className="iq-cite" aria-label={t(lang, pf.cite(n, label))} title={label} onClick={() => jumpToSource(id)}>
            [{n}]
          </button>
        )
      })}
    </span>
  )
}

function jumpToSource(id: string) {
  const el = document.getElementById(`iq-src-${id}`)
  if (!el) return
  jump(`iq-src-${id}`)
  el.classList.remove('flash')
  void el.offsetWidth
  el.classList.add('flash')
}

function Blocks({ blocks }: { blocks: Block[] }) {
  const { lang } = useCtx()
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <Inline text={b.text} /> <Cites ids={b.cite} />
              </p>
            )
          case 'h':
            return (
              <h4 key={i} className="iq-h4">
                <Inline text={b.title} />
              </h4>
            )
          case 'list':
            return (
              <div key={i}>
                <ul className="iq-list">
                  {b.items.map((item, j) => (
                    <li key={j}>
                      <Inline text={item} />
                    </li>
                  ))}
                </ul>
                <Cites ids={b.cite} />
              </div>
            )
          case 'timeline':
            return (
              <ol key={i} className="iq-list">
                {b.items.map((item, j) => (
                  <li key={j}>
                    <strong>{t(lang, item.when)}</strong> — <Inline text={item.what} /> <Cites ids={item.cite} />
                  </li>
                ))}
              </ol>
            )
          case 'note':
            return (
              <aside key={i} className={`iq-note ${b.tone}`}>
                <p className="iq-note-title">
                  <Inline text={b.title} />
                </p>
                <p>
                  <Inline text={b.text} /> <Cites ids={b.cite} />
                </p>
              </aside>
            )
          case 'table': {
            const hasHead = b.head.some((h) => t(lang, h))
            return (
              <div key={i} className="iq-table-wrap">
                <table className="iq-table">
                  <caption>{t(lang, b.caption)}</caption>
                  {hasHead && (
                    <thead>
                      <tr>
                        {b.head.map((h, j) => (
                          <th key={j} scope="col">
                            {t(lang, h)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              <Inline text={cell} />
                            </th>
                          ) : (
                            <td key={c}>
                              <Inline text={cell} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Cites ids={b.cite} />
              </div>
            )
          }
        }
      })}
    </>
  )
}

const filled = (text: Text | undefined, lang: Lang) => !!text && t(lang, text).trim().length > 0

const ART = (name: string) => `images/topic-art/${name}.webp`

/** The picture at the right end of each section heading (see topicArt.ts for its origin). */
const BANDS: Record<SectionId, string> = {
  overview: ART('band-overview'),
  history: ART('band-history'),
  positions: ART('band-concepts'),
  arguments: ART('band-arguments'),
  objections: ART('band-objections'),
  debates: ART('band-concepts'),
  thinkers: ART('hero-statue'),
  experiments: ART('band-experiments'),
  science: ART('band-arguments'),
  concepts: ART('band-concepts'),
  sources: ART('band-overview'),
}

/** One section of the article, with its own visual treatment. */
function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { lang, order, question } = useCtx()
  const n = order.indexOf(id) + 1
  const lede = iq.ledes[id]
  // never the picture the hero above is already showing
  const band = BANDS[id] === heroOf(question.id) ? (id === 'overview' || id === 'sources' ? BANDS.positions : BANDS.overview) : BANDS[id]
  return (
    <section
      id={`iq-${id}`}
      className={`iq-sec iq-sec-${id}`}
      data-iq-target={id}
      aria-labelledby={`iq-${id}-h`}
      style={{ '--iq-band': `url("${absolute(band)}")` } as CSSProperties}
    >
      <header className="iq-sec-head">
        {n > 0 && (
          <p className="iq-sec-kicker">
            <span>{t(lang, iq.part).replace('{n}', roman(n))}</span>
            <span className="iq-sec-kicker-rule" aria-hidden="true" />
          </p>
        )}
        <h2 id={`iq-${id}-h`}>
          {t(lang, iq.sections[id])}
          <span className="iq-sec-orn" aria-hidden="true" />
        </h2>
        {lede && <p className="iq-sec-lede">{t(lang, lede)}</p>}
      </header>
      {children}
    </section>
  )
}

// ───────────────────────────────────────── A. overview — editorial reading

const CHAPTER_ICONS = ['scales', 'book', 'scroll', 'columns', 'target', 'layers'] as const

/** Inline markup as plain words: [[p:id|label]] → label, *x* → x. */
const plainText = (text: string) => text.replace(/\[\[[a-z]:[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/\*([^*]+)\*/g, '$1')

/** The opening words of a chapter's own text, for its card (nothing written for the card). */
function teaserOf(chapter: Chapter, lang: Lang): string {
  for (const b of chapter.blocks) {
    const raw = b.type === 'p' ? t(lang, b.text) : b.type === 'table' ? t(lang, b.caption) : b.type === 'list' ? t(lang, b.items[0] ?? { az: '', en: '' }) : b.type === 'note' ? t(lang, b.text) : ''
    if (raw) {
      const text = plainText(raw)
      return text.length > 150 ? `${text.slice(0, text.lastIndexOf(' ', 150))}…` : text
    }
  }
  return ''
}

const OV_PICTURE = 'images/topic-art/globe-books.webp'

function Overview() {
  const { inquiry, lang } = useCtx()
  const chapters = inquiry.overview
  const [open, setOpen] = useState(0)
  useEffect(() => {
    openChapterOf = (el) => {
      const host = el.closest<HTMLElement>('[data-iq-chapter]')
      if (host?.hidden) flushSync(() => setOpen(Number(host.dataset.iqChapter)))
    }
    return () => {
      openChapterOf = null
    }
  }, [])
  const choose = (i: number) => {
    setOpen(i)
    requestAnimationFrame(() => {
      document.getElementById('iq-ch-panel')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' })
    })
  }
  return (
    <Section id="overview">
      <p className="iq-ov-intro">
        <Inline text={inquiry.intro} />
      </p>
      {chapters.length > 1 && (
        <ol className="iq-ch-cards" data-n={chapters.length}>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button type="button" className={`iq-ch-card${i === open ? ' on' : ''}`} aria-pressed={i === open} aria-controls={`iq-overview-${c.id}`} onClick={() => choose(i)}>
                <span className="iq-ch-top">
                  <span className="iq-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="iq-ch-icon" aria-hidden="true">
                    <Icon name={CHAPTER_ICONS[i % CHAPTER_ICONS.length]} />
                  </span>
                </span>
                <strong className="iq-ch-title">{t(lang, c.title)}</strong>
                <span className="iq-ch-teaser">{teaserOf(c, lang)}</span>
                <span className="iq-ch-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
      <div id="iq-ch-panel" className="iq-ch-panel" style={{ '--iq-ch-img': `url("${absolute(OV_PICTURE)}")` } as CSSProperties}>
        {chapters.map((chapter: Chapter, index) => (
          <div key={chapter.id} id={`iq-overview-${chapter.id}`} className="iq-chapter" data-iq-target={`overview-${chapter.id}`} data-iq-chapter={index} hidden={index !== open}>
            <ChapterTitle chapter={chapter} n={index + 1} />
            <Blocks blocks={chapter.blocks} />
          </div>
        ))}
      </div>
    </Section>
  )
}

/** A chapter heading with a classical section number (01, 02 …) in a small gilt octagon. */
function ChapterTitle({ chapter, n }: { chapter: Chapter; n: number }) {
  const { lang } = useCtx()
  return (
    <h3 className="iq-h3">
      <span className="iq-num" aria-hidden="true">
        {String(n).padStart(2, '0')}
      </span>
      <span>{t(lang, chapter.title)}</span>
    </h3>
  )
}

/** Small engraved icons for the topic map and the reading companion. */
function Icon({ name }: { name: 'book' | 'scales' | 'columns' | 'scroll' | 'target' | 'layers' | 'people' | 'quill' | 'link' | 'spark' | 'bolt' | 'shield' | 'dots' | 'globe' }) {
  const paths: Record<string, string[]> = {
    book: ['M12 6.5C9.6 5 6.6 4.8 3.5 5.6v13c3.1-.8 6.1-.6 8.5.9 2.4-1.5 5.4-1.7 8.5-.9v-13c-3.1-.8-6.1-.6-8.5.9zM12 6.5v13'],
    scales: ['M12 4v15.5M7.5 20h9M5 7.5h14', 'M5 7.5L2.6 13c.5 1.1 1.4 1.7 2.4 1.7s1.9-.6 2.4-1.7zM19 7.5L16.6 13c.5 1.1 1.4 1.7 2.4 1.7s1.9-.6 2.4-1.7z'],
    columns: ['M3.5 9h17M4.5 9L12 4.5 19.5 9M6 9v9M10 9v9M14 9v9M18 9v9M3.5 20h17'],
    scroll: ['M7 4.5h10a2 2 0 0 1 2 2V18a1.5 1.5 0 0 1-3 0v-1.5H5V6.5a2 2 0 0 1 2-2zM16 18a1.5 1.5 0 0 0 1.5 1.5H7', 'M8.5 8.5h7M8.5 11.5h7'],
    target: ['M12 4a8 8 0 1 0 8 8', 'M12 8a4 4 0 1 0 4 4', 'M12 12l7-7M16.5 4.5H19.5V7.5'],
    layers: ['M12 4l8.5 4.5L12 13 3.5 8.5z', 'M3.5 12.5L12 17l8.5-4.5M3.5 16L12 20.5l8.5-4.5'],
    people: ['M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19.5c.8-3 2.9-4.8 5.5-4.8s4.7 1.8 5.5 4.8', 'M15.5 5.3a3 3 0 0 1 0 5.4M17 14.9c1.8.5 3 2 3.5 4.6'],
    quill: ['M19.5 4.5C13 5.5 8.5 10 6.5 17l-1 2.5 2.5-1.5c7-2 11-7 11.5-13.5z', 'M6.5 17L14 9.5'],
    link: ['M10 14l4-4', 'M8.5 11.5l-2 2a3 3 0 0 0 4.2 4.2l2-2M15.5 12.5l2-2a3 3 0 0 0-4.2-4.2l-2 2'],
    spark: ['M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z'],
    bolt: ['M13.5 3L6 13.5h5.5L10 21l8-11h-5.5z'],
    shield: ['M12 3.5l7 2.6v5.4c0 4.4-2.9 7.7-7 9-4.1-1.3-7-4.6-7-9V6.1z', 'M8.8 12.2l2.2 2.2 4.2-4.4'],
    globe: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M3.5 12h17M12 3.5c5 4.7 5 12.3 0 17M12 3.5c-5 4.7-5 12.3 0 17'],
    dots: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M8 12h.01M12 12h.01M16 12h.01'],
  }
  return (
    <svg className="iq-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

// ───────────────────────────────────────── B. history — interactive timeline

function eraOf(year: number): Text {
  if (year < 500) return { az: 'Qədim dövr', en: 'Antiquity' }
  if (year < 1500) return { az: 'Orta əsrlər', en: 'Middle Ages' }
  if (year < 1900) return { az: 'Yeni dövr', en: 'Early modern and modern' }
  return { az: 'Müasir dövr', en: 'Contemporary' }
}

const ERA_ICONS: Record<string, Parameters<typeof Icon>[0]['name']> = { Antiquity: 'columns', 'Middle Ages': 'book', 'Early modern and modern': 'spark', Contemporary: 'target' }

function History() {
  const { inquiry, lang } = useCtx()
  const items = inquiry.history ?? []
  const [current, setCurrent] = useState(items[0]?.id)
  const index = Math.max(0, items.findIndex((m) => m.id === current))
  const moment: Moment | undefined = items[index]
  const axis = useRef<HTMLOListElement>(null)
  usePicker('history', setCurrent)
  if (!moment) return null
  // the periods the timeline actually reaches, in order
  const eras = [...new Map(items.map((m) => [t('en', eraOf(m.year)), eraOf(m.year)])).entries()]
  const eraKey = t('en', eraOf(moment.year))
  const shown = items.map((m, i) => ({ m, i })).filter(({ m }) => t('en', eraOf(m.year)) === eraKey)
  const choose = (i: number) => {
    const next = items[(i + items.length) % items.length]
    setCurrent(next.id)
    requestAnimationFrame(() => axis.current?.querySelector<HTMLElement>(`[data-moment="${next.id}"]`)?.focus({ preventScroll: true }))
  }
  const person = moment.person ? findPhilosopher(moment.person) : undefined
  const photo = person ? personPhotos[person.id] : undefined
  return (
    <Section id="history">
      <div className="iq-tl">
        {eras.length > 1 && (
          <div className="iq-eras" role="group" aria-label={t(lang, iq.sections.history)}>
            {eras.map(([key, era]) => (
              <button key={key} type="button" className={`iq-era${key === eraKey ? ' on' : ''}`} aria-pressed={key === eraKey} onClick={() => choose(items.findIndex((m) => t('en', eraOf(m.year)) === key))}>
                <Icon name={ERA_ICONS[key] ?? 'scroll'} />
                <span>{t(lang, era)}</span>
              </button>
            ))}
          </div>
        )}
        <ol className="iq-tl-axis" ref={axis} aria-label={t(lang, eraOf(moment.year))}>
          {shown.map(({ m, i }) => (
            <li key={m.id}>
              <button
                type="button"
                data-moment={m.id}
                className={`iq-tl-dot${m.id === moment.id ? ' on' : ''}${m.uncertain ? ' unc' : ''}`}
                aria-pressed={m.id === moment.id}
                aria-controls="iq-tl-detail"
                onClick={() => setCurrent(m.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    choose(i + 1)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    choose(i - 1)
                  }
                }}
              >
                <span className="iq-tl-when">{t(lang, m.when)}</span>
                <span className="iq-tl-title">{t(lang, m.title)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div id="iq-tl-detail" className={`iq-tl-detail${photo ? ' has-photo' : ''}`} aria-live="polite">
          {photo && (
            <figure className="iq-tl-photo">
              <img src={photo.src} alt="" loading="lazy" decoding="async" />
            </figure>
          )}
          <div className="iq-tl-body">
            <p className="iq-tl-crumb">
              {t(lang, moment.when)} <span aria-hidden="true">›</span> {t(lang, eraOf(moment.year))}
              {moment.uncertain && <span className="iq-unc"> · {t(lang, iq.uncertain)}</span>}
            </p>
            <h3 className="iq-tl-h">{t(lang, moment.title)}</h3>
            <p className="iq-tl-short">
              <Inline text={moment.short} />
            </p>
            <Blocks blocks={moment.detail} />
            {person && (
              <p className="iq-small">
                <a className="iq-link" href={href.person(person.id)}>
                  {t(lang, person.name)} — {t(lang, iq.profile)} →
                </a>
              </p>
            )}
          </div>
        </div>
        <div className="iq-tl-nav">
          <button type="button" className="iq-tl-step" onClick={() => choose(index - 1)}>
            <span aria-hidden="true">← </span>
            {t(lang, iq.prev)}
          </button>
          <span className="iq-pager-mid">
            <span className="iq-pager-n">
              {index + 1} / {items.length}
            </span>
            <span className="iq-dots">
              {items.map((m, i) => (
                <button key={m.id} type="button" className={`iq-dot${i === index ? ' on' : ''}`} aria-label={`${t(lang, m.when)} — ${t(lang, m.title)}`} title={t(lang, m.title)} aria-current={i === index ? 'step' : undefined} onClick={() => choose(i)} />
              ))}
            </span>
          </span>
          <button type="button" className="iq-tl-step next" onClick={() => choose(index + 1)}>
            {t(lang, iq.next)}
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </div>
    </Section>
  )
}

// ───────────────────────────────────────── C. positions — explorer

function People({ ids }: { ids?: string[] }) {
  const { lang } = useCtx()
  const people = (ids ?? []).map((id) => findPhilosopher(id)).filter((p) => p !== undefined)
  if (!people.length) return null
  return (
    <p className="iq-defended">
      <span className="iq-label">{t(lang, iq.defended)}</span>{' '}
      {people.map((person, i) => (
        <span key={person.id}>
          {i > 0 && ', '}
          <a className="iq-link" href={href.person(person.id)}>
            {t(lang, person.name)}
          </a>
        </span>
      ))}
    </p>
  )
}

function PositionView({ position }: { position: PositionEntry }) {
  const { lang, question } = useCtx()
  const art = artOf(question.id, 'positions', position.id)
  const [open, setOpen] = useState(false)
  const bodyId = useId()
  const name = t(lang, position.name)
  const hasBody = filled(position.intro, lang) || !!position.assumptions?.length || !!position.people?.length || !!position.page || !!position.detail?.length || !!position.academic?.length
  return (
    <article id={`iq-pos-${position.id}`} className={`iq-pos${open ? ' open' : ''}`} data-iq-target={`pos-${position.id}`}>
      <div className="iq-pos-row">
        <span className={art ? 'iq-pos-art' : 'iq-pos-medal'} aria-hidden="true">
          {art ? <img src={absolute(art)} alt="" loading="lazy" decoding="async" /> : name.trim().charAt(0).toLocaleUpperCase(lang === 'az' ? 'az' : 'en')}
        </span>
        <div className="iq-pos-head">
          <h3 className="iq-pos-name">{name}</h3>
          <p className="iq-pos-thesis">
            <Inline text={position.thesis} /> <Cites ids={position.cite} />
          </p>
        </div>
        {hasBody && (
          <button type="button" className="iq-pos-more" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen((v) => !v)}>
            {t(lang, open ? iq.closeDetail : iq.openDetail)} <span aria-hidden="true">{open ? '↑' : '→'}</span>
          </button>
        )}
      </div>
      {hasBody && (
        <div id={bodyId} className="iq-pos-body" hidden={!open}>
          {filled(position.intro, lang) && (
            <p>
              <Inline text={position.intro} />
            </p>
          )}
          {!!position.assumptions?.length && (
            <div className="iq-assume">
              <p className="iq-label">{t(lang, iq.assumptions)}</p>
              <ul className="iq-list">
                {position.assumptions.map((a, i) => (
                  <li key={i}>
                    <Inline text={a} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <People ids={position.people} />
          {position.detail?.map((c) => (
            <div key={c.id} className="iq-pos-chapter">
              <h4 className="iq-h4">{t(lang, c.title)}</h4>
              <Blocks blocks={c.blocks} />
            </div>
          ))}
          {!!position.academic?.length && (
            <details className="iq-academic">
              <summary>{t(lang, iq.academic)}</summary>
              <Blocks blocks={position.academic} />
            </details>
          )}
          {position.page && (
            <p className="iq-small">
              <a className="iq-link iq-page-link" href={position.page}>
                {t(lang, iq.fullPage)} →
              </a>
            </p>
          )}
        </div>
      )}
    </article>
  )
}

function Positions() {
  const { inquiry } = useCtx()
  return (
    <Section id="positions">
      <div className="iq-positions">
        {(inquiry.positions ?? []).map((p) => (
          <PositionView key={p.id} position={p} />
        ))}
      </div>
    </Section>
  )
}

// ───────────────────────────────────────── D. arguments — analysis workspace

/** Level of each step: premises at 0, a derived step one below its deepest source. */
function levels(arg: ArgumentEntry): string[][] {
  const depth = new Map<string, number>()
  const of = (id: string, seen = new Set<string>()): number => {
    if (depth.has(id)) return depth.get(id)!
    const node = arg.nodes.find((n) => n.id === id)
    if (!node?.from?.length || seen.has(id)) return 0
    seen.add(id)
    const d = 1 + Math.max(...node.from.map((f) => of(f, seen)))
    depth.set(id, d)
    return d
  }
  const rows: string[][] = []
  for (const n of arg.nodes) {
    const d = n.from?.length ? of(n.id) : 0
    ;(rows[d] ??= []).push(n.id)
  }
  return rows.filter(Boolean)
}

function ArgumentMap({ arg }: { arg: ArgumentEntry }) {
  const { lang } = useCtx()
  const rows = levels(arg)
  const [sel, setSel] = useState<string | null>(null)
  const label = (id: string) => {
    const idx = arg.nodes.filter((n) => n.role === 'premise').findIndex((n) => n.id === id)
    const node = arg.nodes.find((n) => n.id === id)
    if (node?.role === 'premise') return `P${idx + 1}`
    if (node?.role === 'lemma') return `L${arg.nodes.filter((n) => n.role === 'lemma').findIndex((n) => n.id === id) + 1}`
    return 'C'
  }
  const node = sel ? arg.nodes.find((n) => n.id === sel) : undefined
  const noteId = useId()
  return (
    <div className="iq-amap">
      <div className="iq-amap-head">
        <Icon name="layers" />
        <div>
          <p className="iq-label">{t(lang, iq.map2)}</p>
          <p className="iq-small">{t(lang, iq.stepHint)}</p>
        </div>
      </div>
      {rows.map((row, r) => {
        const next = rows[r + 1]
        return (
          <div key={r}>
            <ul className={`iq-amap-row n${row.length}`}>
              {row.map((id) => {
                const n = arg.nodes.find((x) => x.id === id)!
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className={`iq-node ${n.role}${sel === id ? ' on' : ''}`}
                      aria-pressed={sel === id}
                      aria-controls={noteId}
                      onClick={() => setSel(sel === id ? null : id)}
                    >
                      {n.role !== 'premise' && (
                        <span className="iq-node-check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                      <span className="iq-node-tag">
                        {label(id)} · {t(lang, iq.roles[n.role])}
                      </span>
                      <span className="iq-node-text">
                        <Inline text={n.text} />
                      </span>
                      {!!n.from?.length && (
                        <span className="iq-node-from">
                          {t(lang, iq.from)}: {n.from.map(label).join(', ')}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
            {next && <Connectors upper={row} lower={next} arg={arg} />}
          </div>
        )
      })}
      <div id={noteId} className="iq-node-note" aria-live="polite">
        {node && (
          <>
            <p className="iq-label">
              {label(node.id)} · {t(lang, iq.roles[node.role])}
            </p>
            <p>{node.note ? <Inline text={node.note} /> : t(lang, iq.noNote)}</p>
          </>
        )}
      </div>
    </div>
  )
}

/** Lines between two rows of the map, only for real "follows from" links. */
function Connectors({ upper, lower, arg }: { upper: string[]; lower: string[]; arg: ArgumentEntry }) {
  const lines: { x1: number; x2: number }[] = []
  const wraps = upper.length > 2
  // rows of more than two steps wrap onto two columns; then one joining line stands for the links,
  // and each step's "follows from" names them exactly
  if (upper.length > 2 || lower.length > 2) lines.push({ x1: 50, x2: 50 })
  else lower.forEach((id, j) => {
    const n = arg.nodes.find((x) => x.id === id)
    for (const f of n?.from ?? []) {
      const i = upper.indexOf(f)
      if (i >= 0) lines.push({ x1: ((i + 0.5) / upper.length) * 100, x2: ((j + 0.5) / lower.length) * 100 })
    }
  })
  if (wraps)
    return (
      <span className="iq-amap-join" aria-hidden="true">
        <i />
      </span>
    )
  return (
    <svg className="iq-amap-links" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      {lines.map((l, k) => (
        <line key={k} x1={l.x1} y1={0} x2={l.x2} y2={28} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

function ArgumentView({ arg }: { arg: ArgumentEntry }) {
  const { lang } = useCtx()
  // the reader's own rating, kept by the full argument page (question of God)
  const [votes] = useState(() => (arg.voteId ? loadVotes() : {}))
  const vote = arg.voteId ? votes[arg.voteId] : undefined
  return (
    <article id={`iq-arg-${arg.id}`} className="iq-arg" data-iq-target={`arg-${arg.id}`}>
      <h3 className="iq-arg-title">
        <span className="iq-arg-medal" aria-hidden="true">
          <Icon name="scales" />
        </span>
        {t(lang, arg.title)}
      </h3>
      <dl className="iq-facts iq-arg-facts">
        <div>
          <Icon name="quill" />
          <dt>{t(lang, iq.origin)}</dt>
          <dd>
            <Inline text={arg.origin} />
          </dd>
        </div>
        <div>
          <Icon name="layers" />
          <dt>{t(lang, iq.supports)}</dt>
          <dd>
            <Inline text={arg.supports} />
          </dd>
        </div>
        <div>
          <Icon name="target" />
          <dt>{t(lang, iq.argKind)}</dt>
          <dd>
            {t(lang, iq.kinds[arg.kind])} — <span className="iq-muted">{t(lang, iq.kindNote[arg.kind])}</span>
          </dd>
        </div>
      </dl>
      <p className="iq-thesis">
        <span className="iq-label">{t(lang, iq.claim)}</span>
        <Inline text={arg.claim} /> <Cites ids={arg.cite} />
      </p>
      <ArgumentMap arg={arg} />
      <div className="iq-two iq-arg-sides">
        {!!arg.hidden?.length && (
          <div className="iq-arg-side hidden">
            <h4 className="iq-h4">
              <span className="iq-side-mark" aria-hidden="true">
                ?
              </span>
              {t(lang, iq.hidden)}
            </h4>
            <ul className="iq-list">
              {arg.hidden.map((h, i) => (
                <li key={i}>
                  <Inline text={h} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {!!arg.limits?.length && (
          <div className="iq-arg-side limits">
            <h4 className="iq-h4">
              <span className="iq-side-mark" aria-hidden="true">
                −
              </span>
              {t(lang, iq.limits)}
            </h4>
            <ul className="iq-list">
              {arg.limits.map((h, i) => (
                <li key={i}>
                  <Inline text={h} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {!!arg.more?.length && (
        <details className="iq-academic">
          <summary>{t(lang, iq.more)}</summary>
          <Blocks blocks={arg.more} />
        </details>
      )}
      {arg.page && (
        <p className="iq-small iq-arg-page">
          <a className="iq-link iq-page-link" href={arg.page}>
            {t(lang, iq.fullArg)} →
          </a>
          {vote && (
            <span className={`iq-vote ${vote}`}>
              {t(lang, iq.yourVote)}: {t(lang, god.vote[vote])}
            </span>
          )}
        </p>
      )}
    </article>
  )
}

function Arguments() {
  const { inquiry, lang } = useCtx()
  const list = inquiry.arguments ?? []
  const [current, setCurrent] = useState(list[0]?.id)
  // the reader's own ratings (question of God), named in the chooser
  const [votes] = useState(() => (list.some((a) => a.voteId) ? loadVotes() : {}))
  const arg = list.find((a) => a.id === current) ?? list[0]
  const selectId = useId()
  usePicker('arguments', setCurrent)
  if (!arg) return null
  const i = list.findIndex((a) => a.id === arg.id)
  const move = (dir: number) => setCurrent(list[(i + dir + list.length) % list.length].id)
  return (
    <Section id="arguments">
      {list.length > 1 && (
        <div className="iq-arg-bar">
          <label className="iq-arg-pick" htmlFor={selectId}>
            <Icon name="layers" />
            <span className="sr-only">{t(lang, iq.chooseArg)}</span>
            <select id={selectId} value={arg.id} onChange={(e) => setCurrent(e.target.value)}>
              {list.map((a) => {
                const v = a.voteId ? votes[a.voteId] : undefined
                return (
                  <option key={a.id} value={a.id}>
                    {t(lang, a.title)}
                    {v ? ` — ${t(lang, iq.yourVote)}: ${t(lang, god.vote[v])}` : ''}
                  </option>
                )
              })}
            </select>
          </label>
          <div className="iq-arg-steps">
            <button type="button" className="iq-round" aria-label={t(lang, iq.prevArg)} title={t(lang, iq.prevArg)} onClick={() => move(-1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <span className="iq-pager-n">
              {i + 1} / {list.length}
            </span>
            <button type="button" className="iq-round" aria-label={t(lang, iq.nextArg)} title={t(lang, iq.nextArg)} onClick={() => move(1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      )}
      <div aria-live="polite">
        <ArgumentView key={arg.id} arg={arg} />
      </div>
    </Section>
  )
}

// ───────────────────────────────────────── E. objections — debate room

const STEP_ICONS: Record<string, Parameters<typeof Icon>[0]['name']> = { claim: 'book', objection: 'bolt', response: 'shield', counter: 'scales', open: 'dots' }

function ObjectionView({ o, n }: { o: ObjectionEntry; n: number }) {
  const { lang, question } = useCtx()
  const art = artOf(question.id, 'objections', o.id)
  return (
    <article id={`iq-obj-${o.id}`} className="iq-obj" data-iq-target={`obj-${o.id}`}>
      <div className="iq-obj-side">
        <span className="iq-num" aria-hidden="true">
          {String(n).padStart(2, '0')}
        </span>
        <h3 className="iq-obj-title">{t(lang, o.title)}</h3>
        <dl className="iq-obj-facts">
          <div>
            <Icon name="target" />
            <dt>{t(lang, iq.target)}?</dt>
            <dd>
              <Inline text={o.target} />
            </dd>
          </div>
          <div>
            <Icon name="scales" />
            <dt>{t(lang, iq.matters)}?</dt>
            <dd>
              <Inline text={o.matters} />
            </dd>
          </div>
        </dl>
        {art && <img className="iq-obj-art" src={absolute(art)} alt="" loading="lazy" decoding="async" />}
      </div>
      <div className="iq-obj-main">
        <ol className="iq-chain">
          {o.chain.map((step, i) => (
            <li key={i} className={`iq-step ${step.role}`}>
              <span className="iq-step-icon" aria-hidden="true">
                <Icon name={STEP_ICONS[step.role] ?? 'dots'} />
              </span>
              <div>
                <p className="iq-step-role">
                  {t(lang, iq.steps[step.role])}
                  {step.who && <span className="iq-step-who"> · {t(lang, step.who)}</span>}
                </p>
                <p>
                  <Inline text={step.text} /> <Cites ids={step.cite} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="iq-status">
          <Icon name="quill" />
          <span className="iq-status-label">{t(lang, iq.status)}:</span>
          <span>
            <Inline text={o.status} /> <Cites ids={o.cite} />
          </span>
        </p>
      </div>
    </article>
  )
}

function Objections() {
  const { inquiry } = useCtx()
  return (
    <Section id="objections">
      <div className="iq-objs">
        {(inquiry.objections ?? []).map((o, i) => (
          <ObjectionView key={o.id} o={o} n={i + 1} />
        ))}
      </div>
    </Section>
  )
}

// ───────────────────────────────────────── I. open debates — dossier

function DebateView({ d }: { d: OpenDebate }) {
  const { lang } = useCtx()
  return (
    <article id={`iq-debate-${d.id}`} className="iq-debate">
      <h3 className="iq-h3">{t(lang, d.title)}</h3>
      <p>
        <span className="iq-label">{t(lang, iq.disagreement)}</span> <Inline text={d.disagreement} />
      </p>
      <div className={`iq-sides n${d.sides.length}`}>
        {d.sides.map((s, i) => (
          <div key={i} className="iq-side">
            <p className="iq-side-name">{t(lang, s.name)}</p>
            <p>
              <Inline text={s.text} />
            </p>
          </div>
        ))}
      </div>
      <p className="iq-status">
        <span className="iq-label">{t(lang, iq.stillOpen)}</span> <Inline text={d.uncertain} /> <Cites ids={d.cite} />
      </p>
    </article>
  )
}

function Debates() {
  const { inquiry } = useCtx()
  return (
    <Section id="debates">
      {(inquiry.debates ?? []).map((d) => (
        <DebateView key={d.id} d={d} />
      ))}
    </Section>
  )
}

// ───────────────────────────────────────── F. thinkers — gallery

function ThinkerView({ th }: { th: ThinkerEntry }) {
  const { lang } = useCtx()
  const person = th.person ? findPhilosopher(th.person) : undefined
  const name = person ? t(lang, person.name) : th.name ? t(lang, th.name) : ''
  const years = person ? t(lang, person.years) : th.years ? t(lang, th.years) : ''
  return (
    <li className="iq-thinker">
      <div className="iq-thinker-head">
        {person ? <Medallion person={person} lang={lang} size={60} /> : <span className="iq-initial" aria-hidden="true">{name.slice(0, 1)}</span>}
        <div>
          <h3 className="iq-thinker-name">{person ? <a href={href.person(person.id)}>{name}</a> : name}</h3>
          {years && <p className="iq-small">{years}</p>}
          <p className={`iq-kind ${th.kind}`}>{t(lang, th.kind === 'direct' ? iq.direct : iq.interpretation)}</p>
        </div>
      </div>
      {filled(th.stance, lang) && (
        <p className="iq-thinker-stance">
          <Inline text={th.stance} />
        </p>
      )}
      <p>
        <Inline text={th.contribution} /> <Cites ids={th.cite} />
      </p>
      {th.work && (
        <p className="iq-small">
          <span className="iq-label">{t(lang, iq.work)}</span> <Inline text={th.work} />
        </p>
      )}
      {person && (
        <a className="iq-more" href={href.person(person.id)}>
          {t(lang, iq.profile)} <span aria-hidden="true">→</span>
        </a>
      )}
    </li>
  )
}

function Thinkers() {
  const { inquiry } = useCtx()
  return (
    <Section id="thinkers">
      <ul className="iq-thinkers">
        {(inquiry.thinkers ?? []).map((th, i) => (
          <ThinkerView key={th.person ?? i} th={th} />
        ))}
      </ul>
    </Section>
  )
}

// ───────────────────────────────────────── G. thought experiments — interactive

function ExperimentView({ ex, n }: { ex: ExperimentEntry; n: number }) {
  const { lang, question, solved } = useCtx()
  const store = useProgressStore()
  const [choice, setChoice] = useState<string | null>(null)
  const [shown, setShown] = useState(false)
  const [saved, setSaved] = useState(false)
  const name = useId()
  const draftKey = `topic:${question.id}:${ex.id}`
  const draft = store?.progress.noteDrafts?.[draftKey] ?? ''
  const prompt: Text = { az: `${t('az', ex.title)} — ${t('az', ex.question)}`, en: `${t('en', ex.title)} — ${t('en', ex.question)}` }
  const picked = ex.options.find((o) => o.id === choice)
  const others = ex.options.filter((o) => o.id !== choice && filled(o.analysis, lang))
  const canReveal = !!choice || draft.trim().length > 0
  // its own picture, or that of the app's interactive scene with the same experiment
  const own = artOf(question.id, 'experiments', ex.id)
  const photo = own ? absolute(own) : ex.scene ? scenePhotos[ex.scene]?.src : undefined
  const reveal = (
    <button type="button" className="iq-btn ghost" disabled={!canReveal} aria-expanded={shown} onClick={() => setShown(true)}>
      {t(lang, iq.reveal)}
    </button>
  )
  return (
    <article id={`iq-exp-${ex.id}`} className="iq-exp" data-iq-target={`exp-${ex.id}`}>
      <div className={`iq-exp-art${photo ? ' has-photo' : ''}`} aria-hidden="true">
        {photo ? <img src={photo} alt="" loading="lazy" decoding="async" /> : <Icon name="spark" />}
        <span className="iq-exp-n">{String(n).padStart(2, '0')}</span>
      </div>
      <div className="iq-exp-body">
        <h3 className="iq-exp-title">
          <Icon name="scroll" />
          {t(lang, ex.title)}
        </h3>
        {(filled(ex.origin, lang) || ex.author) && (
          <p className="iq-kicker">
            {ex.author && <>{t(lang, ex.author)} · </>}
            {t(lang, ex.origin)}
          </p>
        )}
        <div className="iq-scenario">
          {ex.scenario.map((p, i) => (
            <p key={i}>
              <Inline text={p} />
            </p>
          ))}
        </div>
        <p className="iq-exp-q">
          <span className="iq-exp-q-mark" aria-hidden="true">
            ?
          </span>
          <span>
            <strong>{t(lang, iq.question)}:</strong> {t(lang, ex.question)}
          </span>
        </p>
        <div className={`iq-exp-grid${ex.assumptions?.length ? '' : ' solo'}`}>
          {!!ex.assumptions?.length && (
            <div className="iq-assume iq-exp-assume">
              <p className="iq-label">
                <Icon name="layers" />
                {t(lang, iq.assumptions)}
              </p>
              <ul className="iq-list">
                {ex.assumptions.map((a, i) => (
                  <li key={i}>
                    <Inline text={a} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <fieldset className="iq-answer">
            <legend className="sr-only">{t(lang, ex.question)}</legend>
            {ex.options.map((o) => (
              <label key={o.id} className={`iq-option${choice === o.id ? ' on' : ''}`}>
                <input type="radio" name={name} value={o.id} checked={choice === o.id} onChange={() => setChoice(o.id)} />
                <span>
                  <Inline text={o.label} />
                </span>
              </label>
            ))}
            {store ? (
              <div className="iq-write">
                <label className="iq-small" htmlFor={`${name}-text`}>
                  {t(lang, iq.writeOwn)}
                </label>
                <textarea
                  id={`${name}-text`}
                  rows={3}
                  maxLength={NOTE_MAX}
                  value={draft}
                  placeholder={t(lang, iq.writePlaceholder)}
                  onChange={(e) => {
                    setSaved(false)
                    store.setProgress((p) => withDraftNote(p, draftKey, e.target.value))
                  }}
                />
                <div className="iq-write-actions">
                  <button
                    type="button"
                    className="iq-btn"
                    disabled={!draft.trim()}
                    onClick={() => {
                      store.setProgress((p) => withNote(p, { id: `n${Date.now().toString(36)}`, prompt, text: draft.trim(), createdAt: Date.now() }, draftKey))
                      setSaved(true)
                    }}
                  >
                    {t(lang, iq.saveNote)}
                  </button>
                  {reveal}
                  <span className="iq-small" role="status">
                    {saved && (
                      <>
                        {t(lang, iq.noteSaved)}{' '}
                        <a className="iq-link" href={href.journal}>
                          {t(lang, iq.openJournal)}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              </div>
            ) : (
              reveal
            )}
          </fieldset>
        </div>
      {shown && (
        <div className="iq-analysis" aria-live="polite">
          {picked && filled(picked.analysis, lang) && (
            <div className="iq-analysis-main">
              <p className="iq-label">
                {t(lang, iq.analysis)}: <Inline text={picked.label} />
              </p>
              <p>
                <Inline text={picked.analysis} />
              </p>
            </div>
          )}
          {others.length > 0 && (
            <div>
              <h4 className="iq-h4">{t(lang, iq.others)}</h4>
              <ul className="iq-others">
                {others.map((o) => (
                  <li key={o.id}>
                    <p className="iq-other-label">
                      <Inline text={o.label} />
                    </p>
                    <p>
                      <Inline text={o.analysis} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {ex.implications && (
            <p>
              <span className="iq-label">{t(lang, iq.implications)}</span> <Inline text={ex.implications} />
            </p>
          )}
          {!!ex.criticisms?.length && (
            <div>
              <p className="iq-label">{t(lang, iq.criticisms)}</p>
              <ul className="iq-list">
                {ex.criticisms.map((c, i) => (
                  <li key={i}>
                    <Inline text={c} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Cites ids={ex.cite} />
        </div>
      )}
      {ex.scene && (
        <p className="iq-small">
          <a className="iq-link" href={solved.includes(ex.scene) ? href.experiments : href.experiment(ex.scene)}>
            {t(lang, iq.openScene)} →
          </a>
          {solved.includes(ex.scene) && <span className="iq-done"> ✓ {t(lang, qs.seen)}</span>}
        </p>
      )}
      </div>
    </article>
  )
}

function Experiments() {
  const { inquiry } = useCtx()
  return (
    <Section id="experiments">
      <div className="iq-exps">
        {(inquiry.experiments ?? []).map((ex, i) => (
          <ExperimentView key={ex.id} ex={ex} n={i + 1} />
        ))}
      </div>
    </Section>
  )
}

// ───────────────────────────────────────── H. science — research dossier

function StudyView({ s }: { s: StudyEntry }) {
  const { lang } = useCtx()
  return (
    <article id={`iq-study-${s.id}`} className="iq-study" data-iq-target={`study-${s.id}`}>
      <h3 className="iq-h3">{t(lang, s.title)}</h3>
      <p className="iq-thesis">
        <span className="iq-label">{t(lang, iq.research)}</span>
        <Inline text={s.question} />
      </p>
      <div className="iq-dossier">
        <div className="iq-dossier-col">
          <p className="iq-col-tag">{t(lang, iq.empirical)}</p>
          <dl>
            <dt>{t(lang, iq.background)}</dt>
            <dd>
              <Inline text={s.background} />
            </dd>
            <dt>{t(lang, iq.method)}</dt>
            <dd>
              <Inline text={s.method} />
            </dd>
            <dt>{t(lang, iq.findings)}</dt>
            <dd>
              <Inline text={s.findings} /> <Cites ids={s.cite} />
            </dd>
            <dt>{t(lang, iq.studyLimits)}</dt>
            <dd>
              <ul className="iq-list">
                {s.limits.map((l, i) => (
                  <li key={i}>
                    <Inline text={l} />
                  </li>
                ))}
              </ul>
            </dd>
          </dl>
        </div>
        <div className="iq-dossier-col">
          <p className="iq-col-tag">{t(lang, iq.philosophical)}</p>
          <dl>
            <dt>{t(lang, iq.interpretations)}</dt>
            <dd>
              <ul className="iq-list">
                {s.interpretations.map((l, i) => (
                  <li key={i}>
                    <Inline text={l} />
                  </li>
                ))}
              </ul>
            </dd>
            <dt>{t(lang, iq.philosophy)}</dt>
            <dd>
              <Inline text={s.philosophy} />
            </dd>
          </dl>
        </div>
      </div>
    </article>
  )
}

function Science() {
  const { inquiry } = useCtx()
  return (
    <Section id="science">
      {(inquiry.science ?? []).map((s) => (
        <StudyView key={s.id} s={s} />
      ))}
    </Section>
  )
}

// ───────────────────────────────────────── concepts and sources

function conceptText(c: ConceptEntry, lang: Lang) {
  const entry = c.glossary ? glossary.find((g) => g.id === c.glossary) : undefined
  return { entry, term: c.term ? t(lang, c.term) : entry ? t(lang, entry.term) : c.id, def: c.def ? t(lang, c.def) : entry ? t(lang, entry.def) : '' }
}

const CATEGORY_ICON: Record<string, Parameters<typeof Icon>[0]['name']> = {
  religion: 'columns',
  ancient: 'columns',
  ethics: 'scales',
  metaphysics: 'layers',
  method: 'target',
  self: 'people',
  existentialism: 'quill',
  eastern: 'spark',
}

function Concepts() {
  const { inquiry, question, lang } = useCtx()
  const cards = (inquiry.concepts ?? []).map((c) => ({
    c,
    category: glossEntries[c.glossary ?? c.id]?.category,
    pic: artOf(question.id, 'concepts', c.id) ?? (personPhotos[c.glossary ?? ''] ?? personPhotos[c.id])?.src,
  }))
  return (
    <Section id="concepts">
      <ul className="iq-concept-cards">
        {cards.map(({ c, category, pic }) => {
          const { entry, term, def } = conceptText(c, lang)
          return (
            <li key={c.id} id={`iq-concept-${c.id}`} className="iq-concept-card">
              <span className={`iq-cc-img${pic?.startsWith('photos/people/') ? ' portrait' : ''}`} aria-hidden="true">
                {pic ? <img src={absolute(pic)} alt="" loading="lazy" decoding="async" /> : <Icon name={(category && CATEGORY_ICON[category]) || 'book'} />}
              </span>
              <div className="iq-cc-body">
                <h3 className="iq-cc-title">
                  <Icon name={(category && CATEGORY_ICON[category]) || 'book'} />
                  {term}
                </h3>
                {def && <p className="iq-cc-def">{def}</p>}
                {filled(c.context, lang) && (
                  <p className="iq-cc-ctx">
                    <Inline text={c.context} />
                  </p>
                )}
                {category && <span className="iq-cc-chip">{t(lang, gl.category[category])}</span>}
              </div>
              {entry && (
                <a className="iq-cc-go" href={href.concept(entry.id)} aria-label={`${term} — ${t(lang, { az: 'Lüğətdə', en: 'In the glossary' })}`} title={t(lang, { az: 'Lüğətdə', en: 'In the glossary' })}>
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

type Use = { section: SectionId; id: string; label: string }

/** Every entry of the article that cites a source, in reading order — read from the text itself. */
function usesOf(inquiry: Inquiry, lang: Lang, id: string): Use[] {
  const cites = (value: unknown): boolean =>
    Array.isArray(value) ? value.some(cites) : !!value && typeof value === 'object' && Object.entries(value).some(([k, v]) => (k === 'cite' && Array.isArray(v) ? v.includes(id) : cites(v)))
  const from = <E,>(section: SectionId, list: E[] | undefined, key: (e: E) => string, label: (e: E) => Text): Use[] => (list ?? []).filter(cites).map((e) => ({ section, id: key(e), label: t(lang, label(e)) }))
  const thinker = (th: ThinkerEntry): Text => (th.person ? findPhilosopher(th.person)?.name : undefined) ?? th.name ?? th.stance
  return [
    ...from('overview', inquiry.overview, (e) => `overview-${e.id}`, (e) => e.title),
    ...from('history', inquiry.history, (e) => e.id, (e) => e.title),
    ...from('positions', inquiry.positions, (e) => `pos-${e.id}`, (e) => e.name),
    ...from('arguments', inquiry.arguments, (e) => e.id, (e) => e.title),
    ...from('objections', inquiry.objections, (e) => `obj-${e.id}`, (e) => e.title),
    ...from('debates', inquiry.debates, (e) => `debate-${e.id}`, (e) => e.title),
    ...from('thinkers', inquiry.thinkers, () => 'thinkers', thinker),
    ...from('experiments', inquiry.experiments, (e) => `exp-${e.id}`, (e) => e.title),
    ...from('science', inquiry.science, (e) => `study-${e.id}`, (e) => e.title),
  ]
}

function jumpToUse(u: Use) {
  const pick = pickers[u.section]
  if (pick) {
    pick(u.id)
    jump(u.section === 'arguments' ? `iq-arg-${u.id}` : `iq-${u.section}`)
  } else jump(`iq-${u.id}`)
}

function SourceEntry({ s, n }: { s: Source; n: number }) {
  const { inquiry, lang, order } = useCtx()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<'' | 'yes' | 'no'>('')
  const uses = open ? usesOf(inquiry, lang, s.id) : []
  const sections = order.filter((id) => uses.some((u) => u.section === id))
  const plain = `${s.author}, ${s.title}${s.container ? `, ${s.container}` : ''}${s.date ? ` (${s.date})` : ''}${s.locator ? ` — ${t(lang, s.locator)}` : ''}${s.url ? `. ${s.url}` : ''}`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plain)
      setCopied('yes')
    } catch {
      setCopied('no')
    }
  }
  return (
    <li id={`iq-src-${s.id}`} className={`iq-src${open ? ' open' : ''}`} tabIndex={-1}>
      <span className="iq-src-n">{String(n).padStart(2, '0')}</span>
      <p className="iq-src-form">{t(lang, pf.forms[s.form])}</p>
      <div className="iq-src-body">
        <p className="iq-src-main">
          {s.author}, <cite>{s.title}</cite>
          {s.container && <>, {s.container}</>}
          {s.date && <> ({s.date})</>}
          {s.locator && <> — {t(lang, s.locator)}</>}
        </p>
        {s.note && (
          <p className="iq-src-note">
            <span className="iq-src-why">{t(lang, iq.why)}:</span> {t(lang, s.note)}
          </p>
        )}
        {(s.url || s.accessed) && (
          <p className="iq-src-web">
            {s.url && (
              <a className="iq-link" href={s.url} target="_blank" rel="noopener noreferrer">
                {s.url.replace(/^https?:\/\//, '')}
              </a>
            )}
            {s.accessed && (
              <span>
                <span aria-hidden="true"> • </span>
                {t(lang, pf.accessed(s.accessed))}
              </span>
            )}
          </p>
        )}
      </div>
      <button type="button" className="iq-src-more" aria-expanded={open} aria-controls={`iq-src-${s.id}-d`} aria-label={`${t(lang, open ? iq.srcLess : iq.srcMore)}: ${s.title}`} onClick={() => setOpen(!open)}>
        {t(lang, open ? iq.srcLess : iq.srcMore)}
        <span aria-hidden="true">{open ? '↑' : '→'}</span>
      </button>
      {open && (
        <div id={`iq-src-${s.id}-d`} className="iq-src-detail">
          <p className="iq-src-used">{t(lang, uses.length ? iq.srcUsed : iq.srcUnused)}</p>
          {sections.map((id) => (
            <div key={id} className="iq-src-row">
              <span className="iq-src-where">{t(lang, iq.sections[id])}</span>
              <span className="iq-src-links">
                {uses
                  .filter((u) => u.section === id)
                  .map((u, i) => (
                    <button key={i} type="button" onClick={() => jumpToUse(u)}>
                      {u.label}
                    </button>
                  ))}
              </span>
            </div>
          ))}
          <div className="iq-src-acts">
            <button type="button" className="iq-src-act" onClick={copy}>
              {t(lang, iq.srcCopy)}
            </button>
            {s.url && (
              <a className="iq-src-act" href={s.url} target="_blank" rel="noopener noreferrer">
                {t(lang, iq.srcOpen)} <span aria-hidden="true">↗</span>
              </a>
            )}
            <span className="iq-small" role="status">
              {copied === 'yes' ? t(lang, iq.srcCopied) : copied === 'no' ? t(lang, iq.copyFailed) : ''}
            </span>
          </div>
        </div>
      )}
    </li>
  )
}

function Sources() {
  const { inquiry, lang, numbers } = useCtx()
  const groups: { title: Text; lede: Text; icon: Parameters<typeof Icon>[0]['name']; items: Source[] }[] = [
    { title: iq.srcTitles.primary, lede: iq.srcLedes.primary, icon: 'book', items: inquiry.sources.filter((s) => s.kind === 'primary' && !s.further) },
    { title: iq.srcTitles.secondary, lede: iq.srcLedes.secondary, icon: 'globe', items: inquiry.sources.filter((s) => s.kind === 'secondary' && !s.further) },
    { title: iq.further, lede: iq.srcLedes.further, icon: 'layers', items: inquiry.sources.filter((s) => s.further) },
  ]
  return (
    <Section id="sources">
      {groups
        .filter((g) => g.items.length)
        .map((g) => (
          <div key={t('en', g.title)} className="iq-src-group">
            <header className="iq-src-head">
              <Icon name={g.icon} />
              <h3>{t(lang, g.title)}</h3>
              <p>{t(lang, g.lede)}</p>
            </header>
            <ol className="iq-srcs">
              {g.items.map((s) => (
                <SourceEntry key={s.id} s={s} n={numbers.get(s.id) ?? 0} />
              ))}
            </ol>
          </div>
        ))}
    </Section>
  )
}

// ───────────────────────────────────────── map, panel, hero

type Target = { id: string; label: Text; sub?: Target[] }

function targetsOf(inquiry: Inquiry, sections: SectionId[]): Target[] {
  return sections.map((id) => {
    const sub: Target[] | undefined =
      id === 'overview' && inquiry.overview.length > 1
        ? inquiry.overview.map((c) => ({ id: `overview-${c.id}`, label: c.title }))
        : id === 'positions' && inquiry.researched
          ? inquiry.positions?.map((p) => ({ id: `pos-${p.id}`, label: p.name }))
          : id === 'objections'
            ? inquiry.objections?.map((o) => ({ id: `obj-${o.id}`, label: o.title }))
            : id === 'experiments' && (inquiry.experiments?.length ?? 0) > 1
              ? inquiry.experiments?.map((e) => ({ id: `exp-${e.id}`, label: e.title }))
              : undefined
    return { id, label: iq.sections[id], sub }
  })
}

const domIdOf = (target: string) => `iq-${target}`

/** The parts of the topic as one row of tabs under the hero; "⋯" lists them all when they do not fit. */
function PartTabs({ targets, part, lang }: { targets: Target[]; part: number; lang: Lang }) {
  const track = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState(false)
  // keep the open part in view in the row
  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>('.iq-tab.on')
    const row = track.current
    if (el && row) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: reduced() ? 'auto' : 'smooth' })
  }, [part])
  useEffect(() => {
    if (!menu) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !menuRef.current?.contains(event.target as Node)) setMenu(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [menu])
  const go = (id: string) => {
    setMenu(false)
    jump(domIdOf(id))
  }
  return (
    <nav className="iq-tabs" aria-label={t(lang, iq.map)}>
      <div className="iq-tabs-track" ref={track}>
        {targets.map((item, i) => (
          <button key={item.id} type="button" className={`iq-tab${i === part ? ' on' : ''}`} aria-current={i === part ? 'location' : undefined} onClick={() => go(item.id)}>
            <span className="iq-tab-n" aria-hidden="true">
              {roman(i + 1)}
            </span>
            <span>{t(lang, item.label)}</span>
          </button>
        ))}
      </div>
      <div className="iq-tabs-more" ref={menuRef}>
        <button type="button" className="iq-tabs-more-btn" aria-expanded={menu} aria-haspopup="true" aria-label={t(lang, iq.allParts)} title={t(lang, iq.allParts)} onClick={() => setMenu((v) => !v)}>
          <span aria-hidden="true">⋯</span>
        </button>
        {menu && (
          <ol className="iq-tabs-menu">
            {targets.map((item, i) => (
              <li key={item.id}>
                <button type="button" className={i === part ? 'on' : undefined} aria-current={i === part ? 'location' : undefined} onClick={() => go(item.id)}>
                  <span className="iq-tab-n" aria-hidden="true">
                    {roman(i + 1)}
                  </span>
                  {t(lang, item.label)}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </nav>
  )
}

function Panel({ activeSection, mini, onToggle }: { activeSection: SectionId; mini: boolean; onToggle: () => void }) {
  const { inquiry, question, lang, numbers } = useCtx()
  const concepts = (inquiry.concepts ?? []).slice(0, 6)
  const people = [...new Set((inquiry.thinkers ?? []).map((th) => th.person).filter((p): p is string => !!p))]
    .slice(0, 6)
    .map((id) => findPhilosopher(id))
    .filter((p) => p !== undefined)
  const reading = (inquiry.reading ?? []).map((id) => inquiry.sources.find((s) => s.id === id)).filter((s) => s !== undefined)
  const related = question.related.map((id) => findQuestion(id)).filter((q) => q !== undefined)
  const challenge = question.challenge ? findChallenge(question.challenge) : undefined
  const context = iq.contexts[activeSection]
  if (mini) {
    // folded: one small icon per box; any of them opens the panel
    const boxes: [Parameters<typeof Icon>[0]['name'], Text, boolean][] = [
      ['book', iq.summary, true],
      ['target', iq.context, !!context],
      ['layers', iq.keyConcepts, concepts.length > 0],
      ['people', iq.people, people.length > 0],
      ['quill', iq.reading, reading.length > 0],
      ['link', iq.related, related.length > 0],
      ['spark', iq.challenge, !!challenge],
    ]
    return (
      <aside className="iq-panel mini" aria-label={t(lang, iq.panel)}>
        <SideToggle open={false} side="right" label={t(lang, iq.panelShow)} onClick={onToggle} />
        {boxes
          .filter(([, , shown]) => shown)
          .map(([icon, label]) => (
            <button key={icon} type="button" className="iq-panel-icon" aria-label={`${t(lang, iq.panelShow)}: ${t(lang, label)}`} title={t(lang, label)} onClick={onToggle}>
              <Icon name={icon} />
            </button>
          ))}
      </aside>
    )
  }
  return (
    <aside className="iq-panel" aria-label={t(lang, iq.panel)}>
      <div className="iq-panel-head">
        <span>{t(lang, iq.panel)}</span>
        <SideToggle open side="right" label={t(lang, iq.panelHide)} onClick={onToggle} />
      </div>
      <section className="iq-box">
        <h2 className="iq-box-title">
          <Icon name="book" />
          {t(lang, iq.summary)}
        </h2>
        <p>
          <Inline text={inquiry.summary} />
        </p>
      </section>
      {context && (
        <section className="iq-box context" aria-live="polite">
          <h2 className="iq-box-title">
            <Icon name="target" />
            {t(lang, iq.context)}
            <span className="iq-box-tag">{t(lang, iq.sections[activeSection])}</span>
          </h2>
          <p>{t(lang, context)}</p>
        </section>
      )}
      {concepts.length > 0 && (
        <section className="iq-box">
          <h2 className="iq-box-title">
            <Icon name="layers" />
            {t(lang, iq.keyConcepts)}
          </h2>
          <ul className="iq-chips">
            {concepts.map((c) => {
              const { entry, term, def } = conceptText(c, lang)
              return (
                <li key={c.id}>
                  {def ? (
                    <Term title={term} def={def} href={entry ? href.concept(entry.id) : undefined} more={entry ? t(lang, { az: 'Lüğətdə daha ətraflı', en: 'More in the glossary' }) : undefined}>
                      {term}
                    </Term>
                  ) : (
                    term
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
      {people.length > 0 && (
        <section className="iq-box">
          <h2 className="iq-box-title">
            <Icon name="people" />
            {t(lang, iq.people)}
          </h2>
          <ul className="iq-people">
            {people.map((p) => (
              <li key={p.id}>
                <a href={href.person(p.id)}>
                  <Medallion person={p} lang={lang} size={34} />
                  <span>
                    <strong>{t(lang, p.name)}</strong>
                    <span className="iq-small">{t(lang, p.years)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {reading.length > 0 && (
        <section className="iq-box">
          <h2 className="iq-box-title">
            <Icon name="quill" />
            {t(lang, iq.reading)}
          </h2>
          <ol className="iq-reading">
            {reading.map((s) => (
              <li key={s.id}>
                <button type="button" className="iq-reading-item" onClick={() => jumpToSource(s.id)}>
                  <span className="iq-src-n sm">{numbers.get(s.id)}</span>
                  <span>
                    <cite>{s.title}</cite>
                    <span className="iq-small">
                      {s.author}
                      {s.date ? ` · ${s.date.split(';')[0]}` : ''}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="iq-more" onClick={() => jump('iq-sources')}>
            {t(lang, iq.allSources)} <span aria-hidden="true">→</span>
          </button>
        </section>
      )}
      {related.length > 0 && (
        <section className="iq-box">
          <h2 className="iq-box-title">
            <Icon name="link" />
            {t(lang, iq.related)}
          </h2>
          <ul className="iq-related">
            {related.map((q) => (
              <li key={q.id}>
                <a href={q.id === 'god' ? href.god : href.topic(q.id)}>
                  {t(lang, q.title)} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {challenge && (
        <section className="iq-box">
          <h2 className="iq-box-title">
            <Icon name="spark" />
            {t(lang, iq.challenge)}
          </h2>
          <a className="iq-btn" href={href.challenge(challenge.id)}>
            {t(lang, challenge.title)} <span aria-hidden="true">→</span>
          </a>
        </section>
      )}
    </aside>
  )
}

function ShareButton({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<'' | 'copied' | 'failed'>('')
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch (error) {
      if ((error as DOMException)?.name === 'AbortError') return
      setStatus('failed')
    }
  }
  return (
    <>
      <button type="button" className="iq-icon-btn" onClick={share} aria-label={t(lang, iq.share)} title={t(lang, iq.share)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
        </svg>
      </button>
      <span className="iq-share-status" role="status">
        {status === 'copied' ? t(lang, iq.copied) : status === 'failed' ? t(lang, iq.copyFailed) : ''}
      </span>
    </>
  )
}

/** The picture each topic opens on. */
const HEROES: Record<string, string> = {
  ethics: 'hero-statue',
  god: 'hero-god',
  self: 'band-experiments',
  freedom: 'band-history',
  knowledge: 'band-arguments',
  justice: 'band-overview',
  meaning: 'band-objections',
}
const heroOf = (topic: string) => ART(HEROES[topic] ?? 'hero-statue')

function Hero({ crumbs, part, parts, hasOverview }: { crumbs: ReactNode; part: number; parts: number; hasOverview: boolean }) {
  const { inquiry, question, lang } = useCtx()
  const group = groupOf(question.id)
  return (
    <header className="iq-hero" style={{ '--iq-img': `url("${absolute(heroOf(question.id))}")` } as CSSProperties}>
      <div className="iq-hero-top">
        {crumbs}
        <div className="iq-actions">
          <SaveButton itemKey={`question:${question.id}`} lang={lang} />
          <ShareButton lang={lang} />
        </div>
      </div>
      <div className="iq-hero-text">
        {group && <p className="iq-domain">{t(lang, group.title)}</p>}
        <h1>{t(lang, question.title)}</h1>
        <p className="iq-sub">{t(lang, question.short)}</p>
        {!hasOverview && (
          <p className="iq-intro">
            <Inline text={inquiry.intro} />
          </p>
        )}
        {parts > 1 && (
          <div className="iq-place">
            <Icon name="book" />
            <span className="iq-place-label">{t(lang, iq.place)}</span>
            <span className="iq-place-bar" aria-hidden="true">
              <span style={{ width: `${(part / parts) * 100}%` }} />
            </span>
            <span className="iq-place-n">
              {part} / {parts}
            </span>
          </div>
        )}
      </div>
    </header>
  )
}

function Body({ inquiry, question, lang, crumbs, solved }: { inquiry: Inquiry; question: Question; lang: Lang; crumbs: ReactNode; solved: string[] }) {
  const store = useProgressStore()
  const sections = sectionsOf(inquiry)
  const targets = targetsOf(inquiry, sections)
  // open at the part the reader last reached (a place, not a score)
  const [part, setPart] = useState(() => Math.max(0, sections.indexOf(store?.progress.reading?.[`topic:${question.id}`] as SectionId)))
  const [sides, setSides] = useState(readSides)
  const toggleSide = (key: keyof SideUi) =>
    setSides((ui) => {
      const next = { ...ui, [key]: !ui[key] }
      saveSides(next)
      return next
    })
  const current = targets[part] ?? targets[0]
  const activeSection = (current?.id ?? 'overview') as SectionId
  useEffect(() => {
    openPartOf = (el) => {
      const host = el.closest<HTMLElement>('[data-iq-part]')
      if (host?.hidden) flushSync(() => setPart(Number(host.dataset.iqPart)))
    }
    return () => {
      openPartOf = null
    }
  }, [])
  const goPart = (i: number) => {
    const id = sections[i]
    if (id) jump(`iq-${id}`)
  }
  // numbered in the order the bibliography shows them: primary, secondary, further reading
  const ordered = [...inquiry.sources.filter((s) => s.kind === 'primary' && !s.further), ...inquiry.sources.filter((s) => s.kind === 'secondary' && !s.further), ...inquiry.sources.filter((s) => s.further)]
  const numbers = new Map(ordered.map((s, i) => [s.id, i + 1]))
  const setProgress = store?.setProgress
  // remember where the reader is, so “continue reading” can return here (a place, not a score)
  useEffect(() => {
    if (setProgress) setProgress((p) => withReading(p, `topic:${question.id}`, activeSection))
  }, [activeSection, question.id, setProgress])
  const view: Record<SectionId, () => ReactNode> = {
    overview: () => <Overview />,
    history: () => <History />,
    positions: () => <Positions />,
    arguments: () => <Arguments />,
    objections: () => <Objections />,
    debates: () => <Debates />,
    thinkers: () => <Thinkers />,
    experiments: () => <Experiments />,
    science: () => <Science />,
    concepts: () => <Concepts />,
    sources: () => <Sources />,
  }
  return (
    <InquiryCtx value={{ inquiry, question, lang, numbers, solved, order: sections }}>
      <article className={`iq${inquiry.researched ? ' researched' : ''}`}>
        <Hero crumbs={crumbs} part={part + 1} parts={sections.length} hasOverview={sections.includes('overview')} />
        <PartTabs targets={targets} part={part} lang={lang} />
        <div className={`iq-layout no-map${sides.panel ? '' : ' panel-min'}`}>
          <div className="iq-main">
            {!inquiry.researched && inquiry.gaps && part === 0 && (
              <aside className="iq-note caution iq-gaps">
                <p className="iq-note-title">{t(lang, iq.gaps)}</p>
                <p>{t(lang, inquiry.gaps)}</p>
              </aside>
            )}
            {sections.map((id, i) => (
              <div key={id} data-iq-part={i} hidden={i !== part}>
                {view[id]()}
              </div>
            ))}
            {sections.length > 1 && (
              <nav className="iq-pager" aria-label={t(lang, iq.pager)}>
                {part > 0 ? (
                  <button type="button" className="iq-pager-btn prev" onClick={() => goPart(part - 1)}>
                    <span className="iq-pager-arrow" aria-hidden="true">
                      ←
                    </span>
                    <span className="iq-pager-dir">{t(lang, iq.prevPart)}</span>
                    <span className="iq-pager-name">{t(lang, iq.sections[sections[part - 1]])}</span>
                  </button>
                ) : (
                  <span />
                )}
                <span className="iq-pager-mid">
                  <span className="iq-pager-n">
                    {part + 1} / {sections.length}
                  </span>
                  <span className="iq-dots">
                    {sections.map((id, i) => (
                      <button key={id} type="button" className={`iq-dot${i === part ? ' on' : ''}`} aria-label={t(lang, iq.sections[id])} title={t(lang, iq.sections[id])} aria-current={i === part ? 'step' : undefined} onClick={() => goPart(i)} />
                    ))}
                  </span>
                </span>
                {part < sections.length - 1 ? (
                  <button type="button" className="iq-pager-btn next" onClick={() => goPart(part + 1)}>
                    <span className="iq-pager-arrow" aria-hidden="true">
                      →
                    </span>
                    <span className="iq-pager-dir">{t(lang, iq.nextPart)}</span>
                    <span className="iq-pager-name">{t(lang, iq.sections[sections[part + 1]])}</span>
                  </button>
                ) : (
                  <span className="iq-pager-btn next end">
                    <span className="iq-pager-arrow" aria-hidden="true">
                      ✓
                    </span>
                    <span className="iq-pager-dir">{t(lang, iq.lastPart)}</span>
                    <span className="iq-pager-name">{t(lang, iq.noMoreParts)}</span>
                  </span>
                )}
              </nav>
            )}
          </div>
          <Panel activeSection={activeSection} mini={!sides.panel} onToggle={() => toggleSide('panel')} />
        </div>
      </article>
    </InquiryCtx>
  )
}

function Loaded({ question, lang, crumbs, solved }: { question: Question; lang: Lang; crumbs: ReactNode; solved: string[] }) {
  const inquiry = use(inquiryFor(question))
  return <Body inquiry={inquiry} question={question} lang={lang} crumbs={crumbs} solved={solved} />
}

export default function TopicInquiry({ question, lang, crumbs, solved = [] }: { question: Question; lang: Lang; crumbs: ReactNode; solved?: string[] }) {
  return <Loaded key={question.id} question={question} lang={lang} crumbs={crumbs} solved={solved} />
}

