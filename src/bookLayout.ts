import type { Block, ConceptCard, SchoolArticle, Source } from './articles/types'
import type { Text } from './types'

/*
 * The school article as a book: chapters → pages → blocks.
 *
 * The words stay in src/articles/<id>.ts. This file only cuts them into
 * "units" (a paragraph, one concept card, one source …) and fills pages with
 * them, using the heights the page measured in the reader's own layout. So the
 * number of pages is real: it comes from the content and the page size, and
 * differs from school to school.
 *
 * Rules: every chapter starts on a new page; a heading never ends a page (it
 * travels with what follows); a diagram stays with its caption (one unit);
 * long lists are split between items, never inside one.
 */

export type UnitPart =
  | { type: 'contents' }
  | { type: 'contents-line'; index: number }
  | { type: 'chapter'; n: number; title: Text }
  | { type: 'block'; block: Exclude<Block, { type: 'concepts' | 'timeline' | 'people' | 'debate' | 'in-app' }> }
  | { type: 'concept'; item: ConceptCard }
  | { type: 'moment'; item: Extract<Block, { type: 'timeline' }>['items'][number]; first: boolean; last: boolean }
  | { type: 'person'; item: Extract<Block, { type: 'people' }>['items'][number] }
  | { type: 'debate'; item: Extract<Block, { type: 'debate' }>['items'][number] }
  | { type: 'in-app'; part: 'stances-head' | 'related-head' | 'actions' }
  | { type: 'stance'; index: number }
  | { type: 'related'; index: number }
  | { type: 'note-box' }
  | { type: 'sources-intro' }
  | { type: 'sources-head'; kind: Source['kind'] }
  | { type: 'source'; source: Source }
  | { type: 'gaps' }

export type Unit = {
  /** Stable within the article: "concepts/3", "src:sep" … */
  key: string
  chapter: string
  /** Headings travel with the next unit. */
  keepWithNext?: boolean
  /** Space above this unit when it follows another on the page (default: the page's gap). */
  gapBefore?: number
  /** A subsection starts here (for the contents). */
  anchor?: string
  part: UnitPart
}

export type Page = {
  /** Stable for a given layout: "contents", "system-2" … */
  id: string
  chapter: string
  /** 1-based position inside its chapter. */
  inChapter: number
  units: Unit[]
  /** True only if one unit is taller than a page (then the page scrolls inside). */
  overflow: boolean
}

export type Chapter = { id: string; n: number; title: Text; first: number; subsections: { id: string; title: Text; page: number }[] }

export type Book = { pages: Page[]; chapters: Chapter[] }

/** Counts of the app-data parts of "In this app", so they can be split like the rest. */
export type InAppCounts = { stances: number; related: number }

/** Cuts the article into units, chapter by chapter. */
export function unitsOf(article: SchoolArticle, inApp: InAppCounts, sourcesTitle: Text): Unit[] {
  // the title page: a heading, then one line per chapter (so a short page can continue the list overleaf)
  const out: Unit[] = [{ key: 'contents', chapter: 'contents', keepWithNext: true, part: { type: 'contents' } }]
  for (let i = 0; i <= article.sections.length; i++) out.push({ key: `contents/${i}`, chapter: 'contents', gapBefore: i ? 0 : 10, part: { type: 'contents-line', index: i } })
  const sources = [...article.sources.filter((s) => s.kind === 'primary'), ...article.sources.filter((s) => s.kind === 'secondary')]
  const chapters: { id: string; title: Text; blocks: Block[] | 'sources' }[] = [
    ...article.sections.map((s) => ({ id: s.id, title: s.title, blocks: s.blocks })),
    { id: 'sources', title: sourcesTitle, blocks: 'sources' as const },
  ]
  chapters.forEach((ch, ci) => {
    const add = (key: string, part: UnitPart, extra: Partial<Unit> = {}) => out.push({ key: `${ch.id}/${key}`, chapter: ch.id, part, ...extra })
    add('head', { type: 'chapter', n: ci + 1, title: ch.title }, { keepWithNext: true })
    if (ch.blocks === 'sources') {
      add('intro', { type: 'sources-intro' })
      for (const kind of ['primary', 'secondary'] as const) {
        const list = sources.filter((s) => s.kind === kind)
        if (!list.length) continue
        add(`${kind}-head`, { type: 'sources-head', kind }, { keepWithNext: true })
        for (const s of list) out.push({ key: `src:${s.id}`, chapter: ch.id, part: { type: 'source', source: s } })
      }
      if (article.gaps) add('gaps', { type: 'gaps' })
      return
    }
    ch.blocks.forEach((b, bi) => {
      switch (b.type) {
        case 'h3':
          add(`h3:${b.id}`, { type: 'block', block: b }, { keepWithNext: true, anchor: b.id })
          break
        case 'concepts':
          b.items.forEach((item, i) => add(`${bi}.${i}`, { type: 'concept', item }))
          break
        case 'timeline':
          b.items.forEach((item, i) => add(`${bi}.${i}`, { type: 'moment', item, first: i === 0, last: i === b.items.length - 1 }))
          break
        case 'people':
          b.items.forEach((item, i) => add(`${bi}.${i}`, { type: 'person', item }))
          break
        case 'debate':
          b.items.forEach((item, i) => add(`${bi}.${i}`, { type: 'debate', item }))
          break
        case 'in-app':
          if (inApp.stances) {
            add('stances-head', { type: 'in-app', part: 'stances-head' }, { keepWithNext: true })
            for (let i = 0; i < inApp.stances; i++) add(`stance.${i}`, { type: 'stance', index: i })
          }
          if (inApp.related) {
            add('related-head', { type: 'in-app', part: 'related-head' }, { keepWithNext: true })
            for (let i = 0; i < inApp.related; i++) add(`related.${i}`, { type: 'related', index: i })
          }
          add('actions', { type: 'in-app', part: 'actions' })
          break
        default:
          add(String(bi), { type: 'block', block: b })
      }
    })
    if (ch.id === 'summary') add('note', { type: 'note-box' })
  })
  return out
}

/**
 * Fills pages of height `cap` with units of the measured `heights`, `gap`
 * pixels apart. Pure: the same inputs always give the same book.
 */
export function paginate(units: Unit[], heights: Map<string, number>, cap: number, gap: number, titles: Map<string, Text>): Book {
  const pages: Page[] = []
  let current: Unit[] = []
  let used = 0
  let chapter = ''
  let inChapter = 0
  const h = (u: Unit) => heights.get(u.key) ?? 0
  const close = () => {
    if (!current.length) return
    inChapter++
    pages.push({
      id: chapter === 'contents' && inChapter === 1 ? 'contents' : `${chapter}-${inChapter}`,
      chapter,
      inChapter,
      units: current,
      overflow: used > cap + 1,
    })
    current = []
    used = 0
  }
  units.forEach((u, i) => {
    if (u.chapter !== chapter) {
      close()
      chapter = u.chapter
      inChapter = 0
    }
    // what must fit together: this unit, plus the next one if this is a heading
    const next = units[i + 1]
    const space = (x: Unit) => x.gapBefore ?? gap
    const glue = u.keepWithNext && next && next.chapter === u.chapter ? space(next) + h(next) : 0
    const need = (current.length ? space(u) : 0) + h(u)
    if (current.length && used + need + glue > cap) close()
    used += (current.length ? space(u) : 0) + h(u)
    current.push(u)
  })
  close()
  const chapters: Chapter[] = []
  pages.forEach((p, index) => {
    if (p.chapter === 'contents') return
    let ch = chapters.find((c) => c.id === p.chapter)
    if (!ch) {
      const head = p.units.find((u) => u.part.type === 'chapter')
      ch = {
        id: p.chapter,
        n: head && head.part.type === 'chapter' ? head.part.n : chapters.length + 1,
        title: titles.get(p.chapter) ?? { az: p.chapter, en: p.chapter },
        first: index,
        subsections: [],
      }
      chapters.push(ch)
    }
    for (const u of p.units) if (u.anchor && u.part.type === 'block' && u.part.block.type === 'h3') ch.subsections.push({ id: u.anchor, title: u.part.block.title, page: index })
  })
  return { pages, chapters }
}

/** "system#2" — where the reader is: a chapter and the page inside it (survives a different page size). */
export function placeOf(page: Page): string {
  return `${page.chapter}#${page.inChapter}`
}

/** The page for a saved place; older saves held only a chapter id. Falls back to the chapter's last page. */
export function pageForPlace(book: Book, place: string | undefined): number | null {
  if (!place) return null
  const [chapter, k] = place.split('#')
  const inChapter = book.pages.map((p, i) => ({ p, i })).filter((x) => x.p.chapter === chapter)
  if (!inChapter.length) return null
  const n = Number(k) || 1
  return (inChapter.find((x) => x.p.inChapter === n) ?? inChapter[inChapter.length - 1]).i
}
