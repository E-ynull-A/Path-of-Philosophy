import {
  createContext,
  Suspense,
  use,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from 'react'
import { Diagram } from './ArticleDiagrams'
import { Term } from './Rich'
import { articleFor } from './articles'
import type { Block, SchoolArticle, Source } from './articles/types'
import { SchoolIcon } from './art'
import { absolute } from './assetUrl'
import { setSchoolCompare, toggleCompare, useSchoolCompare } from './compareSelection'
import { at, db, sc, sp, t } from './copy'
import { glossary } from './glossary'
import { findPhilosopher, findSchool, type LibSchool } from './libraryData'
import { personPhotos } from './photos'
import { isSaved, NOTE_MAX, withDraftNote, withNote, withReading, withSavedToggled, type Progress } from './progress'
import { href } from './router'
import { kindLabel, kindOf, periodLabel, sameQuestions, sharingThinkers, stancesOfSchool } from './schoolData'
import { schoolVisuals } from './schoolVisuals'
import { pageForPlace, paginate, placeOf, unitsOf, type Book, type Page, type Unit } from './bookLayout'
import type { Lang, Text } from './types'
import { MAX_COMPARE } from './atlasData'

/*
 * #/learn/schools/<id>: one school as a book. A dark hero with the school's
 * own picture, then an open book on the desk: real pages (two facing pages on
 * wide screens, one on phones), turned with buttons, arrow keys, swipes, the
 * contents or the page slider. The words come from src/articles/<id>.ts;
 * bookLayout.ts cuts them into pages measured in the reader's own layout.
 */

type SetProgress = (update: (progress: Progress) => Progress) => void

// ───────────────────────────────────────── inline text

/** *italics*, [[p:id|label]] philosopher links, [[g:id|label]] glossary links. */
function Inline({ text, lang }: { text: Text; lang: Lang }) {
  const raw = t(lang, text)
  const parts: ReactNode[] = []
  const re = /\[\[(p|g):([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\*([^*]+)\*/g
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
          <a key={k++} className="sp-link" href={href.person(person.id)}>
            {label}
          </a>
        ) : (
          label
        ),
      )
    } else {
      // a term explained where it is read: a small definition, the glossary only if asked for
      const entry = glossary.find((g) => g.id === m![2])
      const label = m[3] ?? (entry ? t(lang, entry.term) : m[2])
      parts.push(
        entry ? (
          <Term key={k++} title={t(lang, entry.term)} def={t(lang, entry.def)} href={href.concept(entry.id)} more={t(lang, sp.glossMore)}>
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

const plain = (s: string) =>
  s
    .replace(/\[\[(?:p|g):[a-z0-9-]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[(?:p|g):([a-z0-9-]+)\]\]/g, '$1')
    .replace(/\*/g, '')

// ───────────────────────────────────────── citations

type Numbering = { order: Source[]; num: (id: string) => number }

function numbering(article: SchoolArticle): Numbering {
  const order = [...article.sources.filter((s) => s.kind === 'primary'), ...article.sources.filter((s) => s.kind === 'secondary')]
  return { order, num: (id) => order.findIndex((s) => s.id === id) + 1 }
}

function jumpTo(id: string, flash = false) {
  const el = document.getElementById(id)
  if (!el) return
  const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  if (flash) {
    el.classList.remove('flash')
    void el.offsetWidth
    el.classList.add('flash')
    el.focus({ preventScroll: true })
  }
}

/** Lets a citation marker open the page that holds its source. */
const BookNav = createContext<(unitKey: string, flashId?: string) => void>(() => {})

/** True inside a copy of a page (the measuring room, a turning leaf): copies carry no ids. */
const IsCopy = createContext(false)
function useDomId() {
  const copy = useContext(IsCopy)
  return (id: string) => (copy ? undefined : id)
}

function Cites({ ids, nb, lang }: { ids?: string[]; nb: Numbering; lang: Lang }) {
  const show = useContext(BookNav)
  if (!ids?.length) return null
  return (
    <span className="sp-cites">
      {ids.map((id) => {
        const n = nb.num(id)
        const s = nb.order[n - 1]
        if (!s) return null
        return (
          <button
            key={id}
            type="button"
            className="sp-cite"
            aria-label={t(lang, sp.cite(n, `${s.author}, ${s.title}`))}
            title={`${s.author}, ${s.title}`}
            onClick={() => show(`src:${id}`, `sp-src-${id}`)}
          >
            [{n}]
          </button>
        )
      })}
    </span>
  )
}

// ───────────────────────────────────────── blocks

function Portrait({ id, lang }: { id: string; lang: Lang }) {
  const photo = personPhotos[id]
  const person = findPhilosopher(id)
  const [failed, setFailed] = useState(false)
  return (
    <span className="sp-face">
      {photo && !failed ? <img src={photo.src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} /> : <span>{person ? t(lang, person.name).slice(0, 2) : '?'}</span>}
    </span>
  )
}

function BlockView({ block, nb, lang }: { block: Block; nb: Numbering; lang: Lang }) {
  const domId = useDomId()
  // the measuring copy must load its pictures at once, or their height is not known yet
  const copy = useContext(IsCopy)
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Inline text={block.text} lang={lang} />
          <Cites ids={block.cite} nb={nb} lang={lang} />
        </p>
      )
    case 'h3':
      return (
        <h3 id={domId(`sp-${block.id}`)} className="sp-h3" tabIndex={-1}>
          <Inline text={block.title} lang={lang} />
        </h3>
      )
    case 'list': {
      const L = block.ordered ? 'ol' : 'ul'
      return (
        <L className="sp-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} lang={lang} />
              {i === block.items.length - 1 && <Cites ids={block.cite} nb={nb} lang={lang} />}
            </li>
          ))}
        </L>
      )
    }
    case 'concepts':
      return (
        <div className="sp-concepts">
          {block.items.map((c) => (
            <article className="sp-concept" key={c.term}>
              <header>
                <span className="sp-term" lang="und">
                  {c.term}
                </span>
                <h4>{t(lang, c.name)}</h4>
              </header>
              <dl>
                <dt>{t(lang, sp.concept.definition)}</dt>
                <dd>
                  <Inline text={c.definition} lang={lang} />
                </dd>
                <dt>{t(lang, sp.concept.plain)}</dt>
                <dd>
                  <Inline text={c.plain} lang={lang} />
                </dd>
                <dt>{t(lang, sp.concept.example)}</dt>
                <dd>
                  <Inline text={c.example} lang={lang} />
                </dd>
                <dt>{t(lang, sp.concept.role)}</dt>
                <dd>
                  <Inline text={c.role} lang={lang} />
                  <Cites ids={c.cite} nb={nb} lang={lang} />
                </dd>
              </dl>
              {c.glossary && glossary.some((g) => g.id === c.glossary) && (
                <a className="sp-glossary" href={href.concept(c.glossary)}>
                  {t(lang, sp.concept.glossary)} →
                </a>
              )}
            </article>
          ))}
        </div>
      )
    case 'timeline':
      return (
        <ol className="sp-timeline">
          {block.items.map((item, i) => (
            <li key={i}>
              <span className="sp-when">{t(lang, item.when)}</span>
              <p>
                <Inline text={item.what} lang={lang} />
                <Cites ids={item.cite} nb={nb} lang={lang} />
              </p>
            </li>
          ))}
        </ol>
      )
    case 'people':
      return (
        <ul className="sp-people">
          {block.items.map((item) => {
            const person = findPhilosopher(item.id)
            if (!person) return null
            return (
              <li key={item.id}>
                <a href={href.person(person.id)} className="sp-person">
                  <Portrait id={person.id} lang={lang} />
                  <span>
                    <strong>{t(lang, person.name)}</strong>
                    <span className="sp-years">{t(lang, person.years)}</span>
                  </span>
                </a>
                <p>
                  <Inline text={item.note} lang={lang} />
                  <Cites ids={item.cite} nb={nb} lang={lang} />
                </p>
              </li>
            )
          })}
        </ul>
      )
    case 'debate':
      return (
        <div className="sp-debates">
          {block.items.map((d, i) => (
            <section className="sp-debate" key={i}>
              <h4>
                <Inline text={d.title} lang={lang} />
              </h4>
              <p className="sp-obj">
                <span className="sp-tag">{t(lang, sp.objection)}</span>
                <Inline text={d.objection} lang={lang} />
              </p>
              {d.reply && (
                <p className="sp-rep">
                  <span className="sp-tag">{t(lang, sp.reply)}</span>
                  <Inline text={d.reply} lang={lang} />
                </p>
              )}
              <Cites ids={d.cite} nb={nb} lang={lang} />
            </section>
          ))}
        </div>
      )
    case 'example':
      return (
        <aside className="sp-example">
          <p className="sp-label">{t(lang, sp.exampleLabel)}</p>
          <h4>
            <Inline text={block.title} lang={lang} />
          </h4>
          <p>
            <Inline text={block.text} lang={lang} />
          </p>
        </aside>
      )
    case 'note':
      return (
        <aside className={`sp-note ${block.tone}`}>
          <p className="sp-label">{t(lang, sp.note[block.tone])}</p>
          <h4>
            <Inline text={block.title} lang={lang} />
          </h4>
          <p>
            <Inline text={block.text} lang={lang} />
            <Cites ids={block.cite} nb={nb} lang={lang} />
          </p>
        </aside>
      )
    case 'quote':
      return (
        <figure className="sp-quote">
          <blockquote>
            <p>“{t(lang, block.text)}”</p>
          </blockquote>
          <figcaption>
            — {t(lang, block.by)}
            {block.where && <>, {t(lang, block.where)}</>}
            <Cites ids={[block.source]} nb={nb} lang={lang} />
            {block.translated && lang === 'az' && <span className="sp-small"> {t(lang, sp.translated)}</span>}
          </figcaption>
        </figure>
      )
    case 'table':
      return (
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>
              <Inline text={block.caption} lang={lang} />
              <Cites ids={block.cite} nb={nb} lang={lang} />
            </caption>
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">
                    {t(lang, h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        <Inline text={cell} lang={lang} />
                      </th>
                    ) : (
                      <td key={j}>
                        <Inline text={cell} lang={lang} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'diagram':
      return (
        <figure className="sp-diagram">
          <Diagram name={block.name} lang={lang} />
          <figcaption>
            <Inline text={block.caption} lang={lang} />
            <Cites ids={block.cite} nb={nb} lang={lang} />
          </figcaption>
        </figure>
      )
    case 'figure':
      return (
        <figure className="sp-figure">
          <img src={block.src} alt={t(lang, block.alt)} loading={copy ? 'eager' : 'lazy'} decoding="async" />
          <figcaption>
            <Inline text={block.caption} lang={lang} /> <span className="sp-small">{t(lang, sp.imageNote)}</span>
          </figcaption>
        </figure>
      )
    case 'in-app':
      return null
  }
}

// ───────────────────────────────────────── the book

function sectionWords(section: SchoolArticle['sections'][number], lang: Lang): number {
  let n = 0
  const add = (x?: Text) => {
    if (x) n += plain(x[lang]).split(/\s+/).filter(Boolean).length
  }
  for (const b of section.blocks) {
    if (b.type === 'p' || b.type === 'example' || b.type === 'note') add(b.text)
    if (b.type === 'list') b.items.forEach(add)
    if (b.type === 'concepts') b.items.forEach((c) => [c.definition, c.plain, c.example, c.role].forEach(add))
    if (b.type === 'timeline') b.items.forEach((x) => add(x.what))
    if (b.type === 'people') b.items.forEach((x) => add(x.note))
    if (b.type === 'debate') b.items.forEach((x) => [x.objection, x.reply].forEach(add))
  }
  return n
}

function words(article: SchoolArticle, lang: Lang): number {
  return article.sections.reduce((n, s) => n + sectionWords(s, lang), 0)
}

/** I, II, III … — chapter numbers, as in a printed book. */
function roman(n: number): string {
  const table: [number, string][] = [
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ]
  let out = ''
  for (const [v, r] of table)
    while (n >= v) {
      out += r
      n -= v
    }
  return out
}

const GAP = 14
const TURN_MS = 860
const reduceMotion = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** The schools this one shares a philosopher or a big question with (app data). */
function relatedOf(school: LibSchool, lang: Lang) {
  const sharing = sharingThinkers(school)
  const same = sameQuestions(school)
  return [
    ...sharing.map((x) => ({
      s: x.school,
      why: t(lang, sp.inApp.sharing(x.people.map((p) => t(lang, p.name)).join(', '))),
    })),
    ...same
      .filter((x) => !sharing.some((y) => y.school === x.school))
      .map((x) => ({
        s: x.school,
        why: t(lang, sp.inApp.same(x.questions.length)),
      })),
  ]
}

type BookData = {
  school: LibSchool
  article: SchoolArticle
  nb: Numbering
  lang: Lang
  progress: Progress
  setProgress: SetProgress
  onTry: () => void
  book: Book | null
  go: (index: number) => void
}

function ContentsHead({ data }: { data: BookData }) {
  const { lang, school } = data
  const domId = useDomId()
  return (
    <div className="bk-contents">
      <p className="bk-contents-kicker">{t(lang, school.name)}</p>
      <h2 id={domId('sp-contents')}>{t(lang, sp.contents)}</h2>
      <span className="sp-orn" aria-hidden="true" />
    </div>
  )
}

/** One line of the title page's contents: numeral, title, dotted leader, page number. */
function ContentsLine({ data, index }: { data: BookData; index: number }) {
  const { lang, book, article } = data
  const title = index < article.sections.length ? article.sections[index].title : sp.sources
  const ch = book?.chapters[index]
  return (
    <p className="bk-cline">
      <a
        className="sp-cl"
        href={`#sp-ch-${index}`}
        onClick={(event) => {
          event.preventDefault()
          if (ch) data.go(ch.first)
        }}
      >
        <span className="sp-rn">{roman(index + 1)}</span>
        <span className="sp-ct">{plain(t(lang, title))}</span>
        <span className="sp-leader" aria-hidden="true" />
        <span className="bk-pn">{ch ? ch.first + 1 : '00'}</span>
      </a>
    </p>
  )
}

function UnitView({ unit, data }: { unit: Unit; data: BookData }) {
  const domId = useDomId()
  const { lang, nb, school } = data
  const p = unit.part
  switch (p.type) {
    case 'contents':
      return <ContentsHead data={data} />
    case 'contents-line':
      return <ContentsLine data={data} index={p.index} />
    case 'chapter':
      return (
        <header className="bk-chapter">
          <span className="sp-n">
            {t(lang, sp.section)} {roman(p.n)}
          </span>
          <h2 id={domId(`sp-${unit.chapter}`)} tabIndex={-1}>
            <Inline text={p.title} lang={lang} />
          </h2>
        </header>
      )
    case 'block':
      return <BlockView block={p.block} nb={nb} lang={lang} />
    case 'concept':
      return <BlockView block={{ type: 'concepts', items: [p.item] }} nb={nb} lang={lang} />
    case 'moment':
      return (
        <div className={`bk-moment${p.first ? ' first' : ''}${p.last ? ' last' : ''}`}>
          <BlockView block={{ type: 'timeline', items: [p.item] }} nb={nb} lang={lang} />
        </div>
      )
    case 'person':
      return <BlockView block={{ type: 'people', items: [p.item] }} nb={nb} lang={lang} />
    case 'debate':
      return <BlockView block={{ type: 'debate', items: [p.item] }} nb={nb} lang={lang} />
    case 'in-app':
      if (p.part === 'stances-head') return <h4 className="sp-h4">{t(lang, sp.inApp.stances)}</h4>
      if (p.part === 'related-head') return <h4 className="sp-h4">{t(lang, sp.inApp.related)}</h4>
      return (
        <>
          <p className="sp-small">{t(lang, sp.inApp.relatedNote)}</p>
          <div className="sp-inapp-actions">
            {school.inGame && (
              <button type="button" className="sp-btn" onClick={data.onTry}>
                {t(lang, sp.inApp.tryInGame)}
              </button>
            )}
            <a className="sp-btn ghost" href={href.compareSchools([school.id])}>
              {t(lang, sp.inApp.compare)}
            </a>
          </div>
        </>
      )
    case 'stance': {
      const s = stancesOfSchool(school)[p.index]
      if (!s) return null
      return (
        <div className="sp-stances one">
          <a href={href.question(s.question.id)} className="sp-kick">
            {t(lang, at.bigQuestion)}: {t(lang, s.question.title)}
          </a>
          <strong>{t(lang, s.name)}</strong>
          <span>{plain(t(lang, s.text))}</span>
          <em>{s.people.map((x) => t(lang, x.name)).join(', ')}</em>
        </div>
      )
    }
    case 'related': {
      const x = relatedOf(school, lang)[p.index]
      if (!x) return null
      return (
        <div className="sp-related one">
          <a href={href.school(x.s.id)}>
            <SchoolIcon school={x.s.id} size={16} /> {t(lang, x.s.name)}
          </a>
          <span>{x.why}</span>
        </div>
      )
    }
    case 'note-box':
      return <NoteBox school={school} lang={lang} progress={data.progress} setProgress={data.setProgress} />
    case 'sources-intro':
      return <p className="sp-small">{t(lang, sp.sourcesNote)}</p>
    case 'sources-head':
      return <h3 className="sp-h3 plain">{t(lang, p.kind === 'primary' ? sp.primary : sp.secondary)}</h3>
    case 'source': {
      const s = p.source
      return (
        <p className="sp-source" id={domId(`sp-src-${s.id}`)} tabIndex={-1}>
          <span className="sp-source-n">{nb.num(s.id)}.</span>
          <span>
            <span className="sp-src-author">{s.author}.</span> <cite>{s.title}</cite>. {s.container}
            {s.date ? `. ${s.date}` : ''}. {s.note && <span className="sp-src-note">{t(lang, s.note)} </span>}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="sp-src-url">
              {s.url.replace(/^https?:\/\//, '')}
            </a>{' '}
            <span className="sp-src-date">({t(lang, sp.accessed(s.accessed))})</span>
          </span>
        </p>
      )
    }
    case 'gaps':
      return data.article.gaps ? (
        <aside className="sp-note caution">
          <p className="sp-label">{t(lang, sp.gaps)}</p>
          <p>
            <Inline text={data.article.gaps} lang={lang} />
          </p>
        </aside>
      ) : null
  }
}

/** One page of the book: running head, body, page number. */
function PageView({ page, index, side, data, inert = false }: { page: Page | undefined; index: number; side: 'left' | 'right' | 'single'; data: BookData; inert?: boolean }) {
  const { lang } = data
  if (!page)
    return (
      <div className={`bk-page ${side} blank`} aria-hidden="true">
        <span className="bk-blank-orn" />
      </div>
    )
  const chapterIdx = data.article.sections.findIndex((s) => s.id === page.chapter)
  const chapterTitle = page.chapter === 'sources' ? t(lang, sp.sources) : chapterIdx >= 0 ? plain(t(lang, data.article.sections[chapterIdx].title)) : ''
  const opening = page.units[0]?.part.type === 'chapter' || page.chapter === 'contents'
  const sheet = (
    <section
      className={`bk-page ${side}${opening ? ' opening' : ''}`}
      aria-label={t(lang, sp.book.pageLabel(index + 1))}
      data-page={page.id}
      aria-hidden={inert || undefined}
      inert={inert || undefined}
    >
      <header className="bk-runhead" aria-hidden="true">
        {opening ? '' : side === 'left' ? t(lang, data.school.name) : chapterTitle}
      </header>
      <div className={`bk-body sp-main${page.overflow ? ' overflow' : ''}`}>
        {page.units.map((u) => (
          <div className="bk-unit" key={u.key} data-unit={u.key} style={u.gapBefore !== undefined ? { marginTop: u.gapBefore - GAP } : undefined}>
            <UnitView unit={u} data={data} />
          </div>
        ))}
      </div>
      <footer className="bk-folio">{index + 1}</footer>
    </section>
  )
  return inert ? <IsCopy.Provider value={true}>{sheet}</IsCopy.Provider> : sheet
}

type Turn = { from: number; to: number; dir: 'next' | 'prev'; id: number }

function SchoolBook({
  school,
  article,
  lang,
  progress,
  setProgress,
  onTry,
  request,
  onRequestDone,
}: {
  school: LibSchool
  article: SchoolArticle
  lang: Lang
  progress: Progress
  setProgress: SetProgress
  onTry: () => void
  request: string | null
  onRequestDone: () => void
}) {
  const nb = useMemo(() => numbering(article), [article])
  const readKey = `school:${school.id}`
  const counts = useMemo(
    () => ({
      stances: stancesOfSchool(school).length,
      related: relatedOf(school, 'az').length,
    }),
    [school],
  )
  const units = useMemo(() => unitsOf(article, counts, sp.sources), [article, counts])
  const titles = useMemo(() => new Map([...article.sections.map((s) => [s.id, s.title] as const), ['sources', sp.sources] as const]), [article])

  const wrap = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLDivElement>(null)
  const flow = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState<{
    spread: boolean
    pageW: number
    pageH: number
  } | null>(null)
  const [book, setBook] = useState<Book | null>(null)
  const [page, setPage] = useState(0)
  const [turn, setTurn] = useState<Turn | null>(null)
  // a turn lasts as long as its animation; a newer turn restarts the clock
  useEffect(() => {
    if (!turn) return
    const timer = window.setTimeout(() => setTurn(null), TURN_MS)
    return () => window.clearTimeout(timer)
  }, [turn])
  const [tocOpen, setTocOpen] = useState(false)
  const [moved, setMoved] = useState(false)
  const place = useRef<string | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const flashAfter = useRef<string | null>(null)

  // the page size: two facing pages when there is room, otherwise one
  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const fit = () => {
      const w = el.clientWidth
      const spread = w >= 900
      const topbar = parseFloat(getComputedStyle(el).getPropertyValue('--topbar-h')) || 76
      const pageW = spread ? Math.floor(Math.min(w, 1240) / 2) : w
      const pageH = Math.round(Math.max(spread ? 700 : 600, Math.min(window.innerHeight - topbar - (spread ? 132 : 128), spread ? 880 : 760)))
      setFrame((f) => (f && f.spread === spread && f.pageW === pageW && f.pageH === pageH ? f : { spread, pageW, pageH }))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    window.addEventListener('resize', fit)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [])

  // measure every unit in the real page width, then fill the pages
  const measure = useCallback(() => {
    const body = probe.current
    const list = flow.current
    if (!body || !list || !frame) return
    const cap = body.clientHeight
    const heights = new Map<string, number>()
    list.querySelectorAll<HTMLElement>('[data-unit]').forEach((el) => heights.set(el.dataset.unit!, el.getBoundingClientRect().height))
    const next = paginate(units, heights, cap, GAP, titles)
    // same pages as before → keep the same book (no needless re-render)
    setBook((prev) =>
      prev &&
      JSON.stringify(prev.pages.map((p) => p.units.map((u) => u.key))) === JSON.stringify(next.pages.map((p) => p.units.map((u) => u.key))) &&
      prev.pages.every((p, i) => p.overflow === next.pages[i].overflow)
        ? prev
        : next,
    )
  }, [frame, units, titles])

  useLayoutEffect(() => {
    measure()
    let alive = true
    document.fonts?.ready.then(() => alive && measure())
    // a face first needed by these pages (an italic, a bold) may arrive later: measure again then
    const again = () => alive && measure()
    document.fonts?.addEventListener('loadingdone', again)
    // anything else that changes a unit's height (a picture arriving) re-cuts the pages too
    const ro = new ResizeObserver(() => again())
    if (flow.current) ro.observe(flow.current)
    return () => {
      alive = false
      document.fonts?.removeEventListener('loadingdone', again)
      ro.disconnect()
    }
  }, [measure, lang])

  const total = book?.pages.length ?? 0
  const spread = !!frame?.spread
  const leftOf = useCallback((i: number) => (spread ? i - (i % 2) : i), [spread])
  const shown = Math.min(leftOf(page), Math.max(0, total - 1))

  // keep the reader's place when the book is re-laid out (resize, language)
  useEffect(() => {
    if (!book) return
    if (place.current) {
      const i = pageForPlace(book, place.current)
      if (i !== null) setPage(i)
    }
  }, [book])
  useEffect(() => {
    if (book?.pages[shown]) place.current = placeOf(book.pages[shown])
  }, [book, shown])

  // remember the place (a page, not a score) once the reader has turned a page
  useEffect(() => {
    if (moved && book?.pages[shown]) setProgress((p) => withReading(p, readKey, placeOf(book.pages[shown])))
  }, [moved, book, shown, readKey, setProgress])

  const scrollBookIntoView = () => {
    const el = document.getElementById('bk-book')
    if (!el) return
    const r = el.getBoundingClientRect()
    const topbar = parseFloat(getComputedStyle(el).getPropertyValue('--topbar-h')) || 76
    if (r.top < topbar || r.bottom > window.innerHeight + 4)
      window.scrollTo({
        top: window.scrollY + r.top - topbar - 8,
        behavior: reduceMotion() ? 'auto' : 'smooth',
      })
  }

  const go = useCallback(
    (index: number) => {
      if (!book) return
      const to = leftOf(Math.max(0, Math.min(book.pages.length - 1, index)))
      setTocOpen(false)
      setMoved(true)
      scrollBookIntoView()
      if (to === shown) return
      if (!reduceMotion()) {
        // a new turn replaces one still in the air: it starts from the page now open, with a fresh leaf
        setTurn({ from: shown, to, dir: to > shown ? 'next' : 'prev', id: performance.now() })
      }
      setPage(to)
    },
    [book, leftOf, shown],
  )
  const step = (d: number) => go(shown + d * (spread ? 2 : 1))

  // a citation marker: open the page with that source and light it up
  const show = useCallback(
    (unitKey: string, flashId?: string) => {
      if (!book) return
      const i = book.pages.findIndex((p) => p.units.some((u) => u.key === unitKey))
      if (i < 0) return
      flashAfter.current = flashId ?? null
      go(i)
      if (leftOf(i) === shown && flashId) {
        flashAfter.current = null
        window.setTimeout(() => jumpTo(flashId, true), 30)
      }
    },
    [book, go, leftOf, shown],
  )
  useEffect(() => {
    if (turn || !flashAfter.current) return
    const id = flashAfter.current
    flashAfter.current = null
    const el = document.getElementById(id)
    if (el) {
      el.classList.remove('flash')
      void el.offsetWidth
      el.classList.add('flash')
      el.focus({ preventScroll: true })
    }
  }, [turn, shown])

  // the hero's "continue reading"
  useEffect(() => {
    if (!request || !book) return
    const i = pageForPlace(book, request)
    // after this render: the hero's button is the event that started it
    const timer = window.setTimeout(() => {
      onRequestDone()
      if (i !== null) go(i)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [request, book, go, onRequestDone])

  // Esc and outside clicks close the contents
  const tocRef = useRef<HTMLDivElement>(null)
  const tocBtn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!tocOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setTocOpen(false)
      tocBtn.current?.focus()
    }
    const onDown = (event: PointerEvent) => {
      if (!tocRef.current?.contains(event.target as Node) && !tocBtn.current?.contains(event.target as Node)) setTocOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [tocOpen])

  function onKey(event: ReactKeyboardEvent) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((event.target as HTMLElement).tagName) || event.altKey || event.ctrlKey || event.metaKey) return
    const k = event.key
    if (k === 'ArrowRight' || k === 'PageDown') step(1)
    else if (k === 'ArrowLeft' || k === 'PageUp') step(-1)
    else if (k === 'Home') go(0)
    else if (k === 'End') go(total - 1)
    else return
    event.preventDefault()
  }
  function onTouchStart(event: ReactTouchEvent) {
    const t0 = event.touches[0]
    touch.current = t0 && !(event.target as HTMLElement).closest('textarea, input, .sp-diagram') ? { x: t0.clientX, y: t0.clientY } : null
  }
  function onTouchEnd(event: ReactTouchEvent) {
    const start = touch.current
    const t1 = event.changedTouches[0]
    touch.current = null
    if (!start || !t1) return
    const dx = t1.clientX - start.x
    const dy = t1.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1)
  }

  const data: BookData = {
    school,
    article,
    nb,
    lang,
    progress,
    setProgress,
    onTry,
    book,
    go,
  }
  const pages = book?.pages ?? []
  const pageAt = (i: number) => pages[i]
  const currentChapter = book?.chapters.filter((c) => c.first <= shown + (spread ? 1 : 0)).pop()
  const counter = spread && shown + 1 < total ? t(lang, sp.book.pages(shown + 1, shown + 2, total)) : t(lang, sp.book.page(shown + 1, total))

  // what the two (or one) visible slots hold, and the leaf that is turning
  let base: [number, number | null]
  let leaf: {
    front: number
    back: number | null
    side: 'left' | 'right'
  } | null = null
  if (spread) {
    if (turn?.dir === 'next') {
      base = [turn.from, turn.to + 1]
      leaf = { front: turn.from + 1, back: turn.to, side: 'right' }
    } else if (turn?.dir === 'prev') {
      base = [turn.to, turn.from + 1]
      leaf = { front: turn.from, back: turn.to + 1, side: 'left' }
    } else base = [shown, shown + 1]
  } else base = [turn?.dir === 'prev' ? turn.from : shown, null]
  // the shadow the turning sheet casts: lifting off one half, settling onto the other
  const shades: { kind: 'reveal' | 'cover'; at: 'left' | 'right' | 'full' }[] = !turn
    ? []
    : spread
      ? turn.dir === 'next'
        ? [
            { kind: 'reveal', at: 'right' },
            { kind: 'cover', at: 'left' },
          ]
        : [
            { kind: 'reveal', at: 'left' },
            { kind: 'cover', at: 'right' },
          ]
      : [{ kind: turn.dir === 'next' ? 'reveal' : 'cover', at: 'full' }]

  const style = frame
    ? ({
        '--bk-page-w': `${frame.pageW}px`,
        '--bk-page-h': `${frame.pageH}px`,
        '--bk-done': total > 1 ? shown / (total - 1) : 0,
        '--bk-read': `${total > 1 ? (shown / (total - 1)) * 100 : 0}%`,
      } as CSSProperties)
    : undefined

  return (
    <BookNav.Provider value={show}>
      {/* arrow keys work anywhere in the book area: the pages, the turn buttons, the toolbar */}
      <div className={`bk-desk${spread ? ' spread' : ' single'}`} ref={wrap} style={style} onKeyDown={onKey}>
        {/* measuring room: every unit at the real page width (never shown) */}
        {frame && (
          <IsCopy.Provider value={true}>
            <div className="bk-measure" aria-hidden="true" inert>
              <div className={`bk-page ${spread ? 'left' : 'single'}`}>
                <header className="bk-runhead">·</header>
                <div className="bk-body sp-main" ref={probe} />
                <footer className="bk-folio">0</footer>
              </div>
              <div className={`bk-page ${spread ? 'left' : 'single'} bk-flow`}>
                <div className="bk-body sp-main" ref={flow}>
                  {units.map((u) => (
                    <div className="bk-unit" key={u.key} data-unit={u.key} style={u.gapBefore !== undefined ? { marginTop: u.gapBefore - GAP } : undefined}>
                      <UnitView unit={u} data={data} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </IsCopy.Provider>
        )}

        <div className="bk-toolbar">
          <button type="button" className="bk-tool" ref={tocBtn} aria-expanded={tocOpen} aria-controls="bk-toc" onClick={() => setTocOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
            {t(lang, sp.contents)}
          </button>
          <p className="bk-where" aria-live="polite">
            {currentChapter && (
              <>
                <span className="sp-rn">{roman(currentChapter.n)}</span> {plain(t(lang, currentChapter.title))}
              </>
            )}
          </p>
          <p className="bk-count">{book ? counter : t(lang, sp.loading)}</p>
          <div className="bk-range" title={t(lang, sp.progressNote)}>
            <label className="sr-only" htmlFor="bk-range">
              {t(lang, sp.book.goTo)}
            </label>
            <input id="bk-range" type="range" min={1} max={Math.max(1, total)} value={shown + 1} disabled={!book} onChange={(event) => go(Number(event.target.value) - 1)} aria-valuetext={counter} />
            <span className="bk-ticks" aria-hidden="true">
              {book?.chapters.map((c) => (
                <span
                  key={c.id}
                  style={{
                    left: `${total > 1 ? (c.first / (total - 1)) * 100 : 0}%`,
                  }}
                  title={plain(t(lang, c.title))}
                />
              ))}
            </span>
          </div>
        </div>

        {tocOpen && book && (
          <div className="bk-toc" id="bk-toc" ref={tocRef} role="dialog" aria-label={t(lang, sp.contents)}>
            <p className="bk-toc-title">{t(lang, sp.contents)}</p>
            <ol>
              <li className={shown === 0 ? 'on' : undefined}>
                <button type="button" onClick={() => go(0)}>
                  <span className="sp-rn" />
                  <span className="sp-ct">{t(lang, sp.book.titlePage)}</span>
                  <span className="sp-leader" aria-hidden="true" />
                  <span className="bk-pn">1</span>
                </button>
              </li>
              {book.chapters.map((c) => (
                <li key={c.id} className={currentChapter?.id === c.id ? 'on' : undefined}>
                  <button type="button" onClick={() => go(c.first)}>
                    <span className="sp-rn">{roman(c.n)}</span>
                    <span className="sp-ct">{plain(t(lang, c.title))}</span>
                    <span className="sp-leader" aria-hidden="true" />
                    <span className="bk-pn">{c.first + 1}</span>
                  </button>
                  {c.subsections.length > 0 && (
                    <ol className="bk-toc-sub">
                      {c.subsections.map((x) => (
                        <li key={x.id}>
                          <button type="button" onClick={() => go(x.page)}>
                            <span className="sp-ct">{plain(t(lang, x.title))}</span>
                            <span className="sp-leader" aria-hidden="true" />
                            <span className="bk-pn">{x.page + 1}</span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
            <p className="sp-small">{t(lang, sp.progressNote)}</p>
          </div>
        )}

        <div
          className={`bk-book${turn ? ` turning ${turn.dir}` : ''}`}
          id="bk-book"
          tabIndex={0}
          role="region"
          aria-roledescription={t(lang, sp.book.role)}
          aria-label={`${t(lang, data.school.name)} — ${counter}`}
          aria-describedby="bk-keys"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <p className="sr-only" id="bk-keys">
            {t(lang, sp.book.keys)}
          </p>
          {book ? (
            <>
              <PageView page={pageAt(base[0])} index={base[0]} side={spread ? 'left' : 'single'} data={data} />
              {spread && <PageView page={base[1] !== null ? pageAt(base[1]) : undefined} index={base[1] ?? 0} side="right" data={data} />}
              {spread && <span className="bk-spine" aria-hidden="true" />}
              {turn && shades.map((x) => <span key={`${turn.id}-${x.kind}`} className={`bk-shade ${x.kind} ${x.at}`} aria-hidden="true" />)}
              {leaf && turn && (
                <div key={turn.id} className={`bk-leaf ${leaf.side}`} aria-hidden="true">
                  <div className="bk-face front">
                    <PageView page={pageAt(leaf.front)} index={leaf.front} side={leaf.side} data={data} inert />
                  </div>
                  <div className="bk-face back">
                    <PageView page={leaf.back !== null ? pageAt(leaf.back) : undefined} index={leaf.back ?? 0} side={leaf.side === 'right' ? 'left' : 'right'} data={data} inert />
                  </div>
                </div>
              )}
              {!spread && turn && (
                // next: the old page lifts away from the new one; previous: the earlier page settles back over it
                <div key={turn.id} className={`bk-slip ${turn.dir}`} aria-hidden="true">
                  <PageView page={pageAt(turn.dir === 'next' ? turn.from : turn.to)} index={turn.dir === 'next' ? turn.from : turn.to} side="single" data={data} inert />
                </div>
              )}
              <button type="button" className="bk-corner prev" tabIndex={-1} aria-hidden="true" disabled={shown === 0} onClick={() => step(-1)} />
              <button type="button" className="bk-corner next" tabIndex={-1} aria-hidden="true" disabled={shown + (spread ? 2 : 1) >= total} onClick={() => step(1)} />
            </>
          ) : (
            <div className="bk-page single loading" role="status">
              <p>{t(lang, sp.loading)}</p>
            </div>
          )}
        </div>

        <div className="bk-controls">
          <button type="button" className="bk-turn" onClick={() => step(-1)} disabled={!book || shown === 0}>
            <span aria-hidden="true">‹</span> {t(lang, sp.book.prev)}
          </button>
          <button type="button" className="bk-turn" onClick={() => step(1)} disabled={!book || shown + (spread ? 2 : 1) >= total}>
            {t(lang, sp.book.next)} <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </BookNav.Provider>
  )
}

function NoteBox({ school, lang, progress, setProgress }: { school: LibSchool; lang: Lang; progress: Progress; setProgress: SetProgress }) {
  const key = `school:${school.id}`
  const promptText: Text = {
    az: sp.notePrompt(school.name.az).az,
    en: sp.notePrompt(school.name.en).en,
  }
  const draft = progress.noteDrafts?.[key] ?? ''
  const mine = (progress.notes ?? []).filter((n) => n.prompt?.az === promptText.az)
  const [saved, setSaved] = useState(false)
  const domId = useDomId()
  return (
    <section className="sp-notebox" aria-labelledby={domId('sp-note-h')}>
      <h3 id={domId('sp-note-h')}>{t(lang, sp.noteTitle)}</h3>
      <p className="sp-small">{t(lang, sp.noteHint)}</p>
      <label className="sr-only" htmlFor={domId('sp-note')}>
        {t(lang, promptText)}
      </label>
      <textarea
        id={domId('sp-note')}
        rows={4}
        maxLength={NOTE_MAX}
        value={draft}
        placeholder={t(lang, promptText)}
        onChange={(event) => {
          setSaved(false)
          setProgress((p) => withDraftNote(p, key, event.target.value))
        }}
      />
      <div className="sp-note-actions">
        <button
          type="button"
          className="sp-btn"
          disabled={!draft.trim()}
          onClick={() => {
            setProgress((p) =>
              withNote(
                p,
                {
                  id: `n${Date.now().toString(36)}`,
                  prompt: promptText,
                  text: draft.trim(),
                  createdAt: Date.now(),
                },
                key,
              ),
            )
            setSaved(true)
          }}
        >
          {t(lang, sp.noteSave)}
        </button>
        <p className="sp-small" role="status">
          {saved ? t(lang, sp.noteSaved) : mine.length > 0 ? t(lang, sp.noteMine(mine.length)) : ''}
        </p>
        {(saved || mine.length > 0) && (
          <a className="sp-link" href={href.journal}>
            {t(lang, sp.openJournal)} →
          </a>
        )}
      </div>
    </section>
  )
}

function Reading(
  props: Omit<Parameters<typeof SchoolBook>[0], 'article'> & {
    onReady: (article: SchoolArticle) => void
  },
) {
  const { onReady, ...rest } = props
  const article = use(articleFor(props.school.id))
  useEffect(() => onReady(article), [article, onReady])
  return <SchoolBook {...rest} article={article} />
}

// ───────────────────────────────────────── hero

function Hero({
  school,
  article,
  lang,
  progress,
  setProgress,
  onResume,
}: {
  school: LibSchool
  article: SchoolArticle | null
  lang: Lang
  progress: Progress
  setProgress: SetProgress
  onResume: (place: string) => void
}) {
  const v = schoolVisuals[school.id]
  const saved = isSaved(progress, `school:${school.id}`)
  const name = t(lang, school.name)
  const p = periodLabel(school)
  const period = p ? (p.to ? `${t(lang, p.from)} — ${t(lang, p.to)}` : t(lang, p.from)) : ''
  const minutes = article ? Math.max(1, Math.round(words(article, lang) / 200)) : null
  const resumeAt = progress.reading?.[`school:${school.id}`]
  const resumeChapter = resumeAt?.split('#')[0]
  const resume =
    article && resumeAt && resumeAt !== 'contents#1' && resumeAt !== `${article.sections[0]?.id}#1`
      ? resumeChapter === 'sources'
        ? { id: 'sources', title: sp.sources }
        : article.sections.find((s) => s.id === resumeChapter)
      : undefined
  const style = {
    '--sp-img': v.image ? `url("${absolute(v.image)}")` : undefined,
    '--sp-img-sm': v.image ? `url("${absolute(v.imageSm ?? v.image)}")` : undefined,
    '--sp-pos': v.pos,
    '--sp-pos-sm': v.posSm,
    '--sp-overlay': v.overlay,
    '--sp-accent': v.accent,
  } as CSSProperties
  const kind = t(lang, kindLabel[kindOf(school)])
  return (
    <header className={`sp-hero${v.image ? '' : ' neutral'}`} style={style} data-school={school.id}>
      <span className="sp-hero-img" aria-hidden="true" />
      {!v.image && (
        <span className="sp-hero-emblem" aria-hidden="true">
          <SchoolIcon school={school.id} size={220} />
        </span>
      )}
      <div className="sp-hero-in">
        <nav className="sp-crumbs" aria-label={t(lang, sp.crumbs)}>
          <ol>
            <li>
              <a href={href.learn}>{t(lang, sp.learn)}</a>
            </li>
            <li>
              <a href={href.library}>{t(lang, sp.schools)}</a>
            </li>
            <li aria-current="page">
              <span title={name}>{name}</span>
            </li>
          </ol>
        </nav>
        <p className="sp-kicker">
          {kind}
          {period && (
            <>
              <span aria-hidden="true"> · </span>
              {period}
            </>
          )}
        </p>
        <h1>{name}</h1>
        {minutes && (
          <p className="sp-meta-line" title={t(lang, sp.readTimeNote)}>
            {t(lang, sp.readTime(minutes))}
          </p>
        )}
        <div className="sp-actions">
          {resume && resumeAt ? (
            <button type="button" className="sp-open" onClick={() => onResume(resumeAt)}>
              {t(lang, sp.resume(plain(t(lang, resume.title))))}
              <span aria-hidden="true">↓</span>
            </button>
          ) : (
            <button type="button" className="sp-open" onClick={openBook}>
              {t(lang, sp.openBook)}
              <span aria-hidden="true">↓</span>
            </button>
          )}
          <button
            type="button"
            className={`sp-icon-btn${saved ? ' on' : ''}`}
            aria-pressed={saved}
            aria-label={t(lang, saved ? db.savedOn : db.save)}
            title={t(lang, saved ? db.savedOn : db.save)}
            onClick={() => setProgress((pr) => withSavedToggled(pr, `school:${school.id}`))}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 3.5h12v17l-6-4.2-6 4.2z" />
            </svg>
          </button>
          <MoreMenu school={school} lang={lang} />
        </div>
      </div>
    </header>
  )
}

/** Bring the book into view and give it the keyboard (arrows turn pages). */
function openBook() {
  const el = document.getElementById('bk-book')
  if (!el) return
  const topbar = parseFloat(getComputedStyle(el).getPropertyValue('--topbar-h')) || 76
  const toolbar = el.parentElement?.querySelector('.bk-toolbar')
  const top = (toolbar ?? el).getBoundingClientRect().top + window.scrollY - topbar - 12
  window.scrollTo({ top, behavior: reduceMotion() ? 'auto' : 'smooth' })
  el.focus({ preventScroll: true })
}

/** Secondary actions, out of the way until asked for: the school comparison. */
function MoreMenu({ school, lang }: { school: LibSchool; lang: Lang }) {
  const compare = useSchoolCompare()
  const comparing = compare.includes(school.id)
  const full = compare.length >= MAX_COMPARE
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (event: PointerEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div className="sp-more" ref={wrap}>
      <button
        type="button"
        ref={button}
        className={`sp-icon-btn${open ? ' on' : ''}`}
        aria-expanded={open}
        aria-controls="sp-more-menu"
        aria-label={t(lang, sp.moreActions)}
        title={t(lang, sp.moreActions)}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
      </button>
      {open && (
        <div className="sp-more-menu" id="sp-more-menu">
          <button type="button" aria-pressed={comparing} disabled={!comparing && full} onClick={() => setSchoolCompare(toggleCompare(compare, school.id))}>
            <span aria-hidden="true">⚖</span> {t(lang, comparing ? sc.inCompare : sc.addCompare)}
          </button>
          {!comparing && full && <p className="sp-small">{t(lang, sc.compareFull)}</p>}
          {comparing && compare.length >= 2 && (
            <a href={href.compareSchools(compare)}>
              {t(lang, sc.start)} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}

export default function SchoolArticlePage({ id, lang, progress, setProgress, onTry }: { id: string; lang: Lang; progress: Progress; setProgress: SetProgress; onTry: () => void }) {
  const school = findSchool(id)
  const [article, setArticle] = useState<SchoolArticle | null>(null)
  const [request, setRequest] = useState<string | null>(null)
  const done = useCallback(() => setRequest(null), [])
  if (!school)
    return (
      <article className="detail">
        <a className="back" href={href.library}>
          ← {t(lang, sp.back)}
        </a>
        <p>{t(lang, sp.notFound)}</p>
      </article>
    )
  const shown = article?.id === school.id ? article : null
  return (
    <article className="sp" data-school={school.id} lang={lang}>
      <Hero school={school} article={shown} lang={lang} progress={progress} setProgress={setProgress} onResume={setRequest} />
      <Suspense
        fallback={
          <div className="bk-desk loading" role="status">
            <p>{t(lang, sp.loading)}</p>
          </div>
        }
      >
        <Reading key={school.id} school={school} lang={lang} progress={progress} setProgress={setProgress} onTry={onTry} onReady={setArticle} request={request} onRequestDone={done} />
      </Suspense>
    </article>
  )
}
