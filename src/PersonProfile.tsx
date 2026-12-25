import { createContext, Suspense, use, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { SchoolIcon } from './art'
import { challengesFor } from './challenges'
import { ch, db, pf, t } from './copy'
import { glossary } from './glossary'
import { findPhilosopher, findSchool, philosophers, type Philosopher } from './libraryData'
import { personPhotos } from './photos'
import { isResearched, profileFor } from './profiles'
import { questionsFor } from './questionData'
import type { Block, Idea, Profile, Relation, Source, Work, WorkKind } from './profiles/types'
import { isSaved, withSavedToggled } from './progress'
import { useProgressStore } from './progressContext'
import { Term } from './Rich'
import { href } from './router'
import type { Lang, Text } from './types'
import { Icon, type IconName } from './InquiryIcon'

/*
 * #/learn/p/<id>[/<category>] — one philosopher, one shared layout.
 * Every profile has the same hero, the same seven categories and the same
 * reading surface; only the words (src/profiles/<id>.ts) differ. A category is
 * part of the address, so it survives a language switch, Back and a link.
 */

const CATS = ['overview', 'biography', 'philosophy', 'ideas', 'works', 'links', 'critique'] as const
type Cat = (typeof CATS)[number]
const CAT_ICONS: Record<Cat, IconName> = { overview: 'book', biography: 'person', philosophy: 'columns', ideas: 'bulb', works: 'quill', links: 'link', critique: 'scales' }

const asCat = (value?: string): Cat => ((CATS as readonly string[]).includes(value ?? '') ? (value as Cat) : 'overview')

// ───────────────────────────────────────── inline text and citations

type Ctx = { person: Philosopher; profile: Profile; lang: Lang; numbers: Map<string, number> }
const ProfileCtx = createContext<Ctx | null>(null)
const useCtx = () => useContext(ProfileCtx)!

/** A source the reader asked to see: the sources list scrolls to it once it is on screen. */
let pendingSource: string | null = null

/** *italic*, [[p:id|label]] a philosopher page, [[g:id|label]] a term explained in place. */
function Inline({ text }: { text: Text }) {
  const { lang } = useCtx()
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
          <a key={k++} className="pp-link" href={href.person(person.id)}>
            {label}
          </a>
        ) : (
          label
        ),
      )
    } else {
      const entry = glossary.find((g) => g.id === m![2])
      const label = m[3] ?? (entry ? t(lang, entry.term) : m[2])
      parts.push(
        entry ? (
          <Term key={k++} title={t(lang, entry.term)} def={t(lang, entry.def)} href={href.concept(entry.id)} more={t(lang, { az: 'Lüğətdə daha ətraflı', en: 'More in the glossary' })}>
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
  const { person, profile, lang, numbers } = useCtx()
  if (!ids?.length) return null
  return (
    <span className="pp-cites">
      {ids.map((id) => {
        const n = numbers.get(id)
        const s = profile.sources.find((x) => x.id === id)
        if (!n || !s) return null
        const label = `${s.author}, ${s.title}`
        return (
          <a key={id} className="pp-cite" href={href.personCat(person.id, 'critique')} aria-label={t(lang, pf.cite(n, label))} title={label} onClick={() => (pendingSource = id)}>
            [{n}]
          </a>
        )
      })}
    </span>
  )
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
              <h3 key={i} className="pp-h">
                <Inline text={b.title} />
              </h3>
            )
          case 'list':
            return (
              <ul key={i} className="pp-list">
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
                {b.cite && <Cites ids={b.cite} />}
              </ul>
            )
          case 'timeline':
            return (
              <ol key={i} className="pp-timeline">
                {b.items.map((item, j) => (
                  <li key={j} className={item.uncertain ? 'uncertain' : undefined}>
                    <span className="pp-when">
                      {t(lang, item.when)}
                      {item.uncertain && <span className="pp-unc"> · {t(lang, pf.uncertain)}</span>}
                    </span>
                    <p>
                      <Inline text={item.what} /> <Cites ids={item.cite} />
                    </p>
                  </li>
                ))}
              </ol>
            )
          case 'note':
            return (
              <aside key={i} className={`pp-note ${b.tone}`}>
                <p className="pp-note-title">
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
              <div key={i} className="pp-table-wrap">
                <table className="pp-table">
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

function Empty() {
  const { lang } = useCtx()
  return <p className="pp-empty">{t(lang, pf.draft.none)}</p>
}

// ───────────────────────────────────────── categories

function Overview() {
  const { profile, person, lang } = useCtx()
  return (
    <>
      <Blocks blocks={profile.overview} />
      {profile.ideas.length > 0 && (
        <section className="pp-themes" aria-labelledby="pp-themes-h">
          <h3 id="pp-themes-h" className="pp-h">
            {t(lang, pf.themes)}
          </h3>
          <ul>
            {profile.ideas.map((idea) => (
              <li key={idea.id}>
                <a href={`${href.personCat(person.id, 'ideas')}`} onClick={() => (pendingIdea = idea.id)}>
                  <span className="pp-term">{idea.term}</span>
                  <strong>{t(lang, idea.name)}</strong>
                  {t(lang, idea.short) && <span className="pp-short">{t(lang, idea.short)}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

/** An idea the reader picked on the overview: open it once the ideas are on screen. */
let pendingIdea: string | null = null

function IdeaEntry({ idea, open }: { idea: Idea; open: boolean }) {
  const { profile, lang } = useCtx()
  const has = (x: Text) => !!t(lang, x)
  const fields: [Text, Text][] = (
    [
      [pf.idea.detail, idea.detail],
      [pf.idea.context, idea.context],
      [pf.idea.example, idea.example],
      [pf.idea.role, idea.role],
    ] as [Text, Text][]
  ).filter(([, v]) => has(v))
  const related = (idea.related ?? [])
    .map((r) => {
      if (r.startsWith('g:')) {
        const g = glossary.find((x) => x.id === r.slice(2))
        return g
          ? {
              key: r,
              node: (
                <Term title={t(lang, g.term)} def={t(lang, g.def)} href={href.concept(g.id)} more={t(lang, { az: 'Lüğətdə daha ətraflı', en: 'More in the glossary' })}>
                  {t(lang, g.term)}
                </Term>
              ),
            }
          : null
      }
      const other = profile.ideas.find((x) => x.id === r)
      return other
        ? {
            key: r,
            node: (
              <a
                href={`#pp-idea-${other.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(`pp-idea-${other.id}`) as HTMLDetailsElement | null
                  if (el) {
                    el.open = true
                    el.scrollIntoView({ block: 'start' })
                    el.querySelector('summary')?.focus({ preventScroll: true })
                  }
                }}
              >
                {t(lang, other.name)}
              </a>
            ),
          }
        : null
    })
    .filter((x) => x !== null)
  return (
    <details className="pp-idea" id={`pp-idea-${idea.id}`} open={open}>
      <summary>
        <span className="pp-term">{idea.term}</span>
        <strong>{t(lang, idea.name)}</strong>
        <span className="pp-short">
          <Inline text={idea.short} />
        </span>
      </summary>
      {(fields.length > 0 || related.length > 0 || idea.cite.length > 0) && (
        <dl>
          {fields.map(([label, value]) => (
            <div key={t('en', label)}>
              <dt>{t(lang, label)}</dt>
              <dd>
                <Inline text={value} />
              </dd>
            </div>
          ))}
          {related.length > 0 && (
            <div>
              <dt>{t(lang, pf.idea.related)}</dt>
              <dd className="pp-related">
                {related.map((r, i) => (
                  <span key={r.key}>
                    {i > 0 && ' · '}
                    {r.node}
                  </span>
                ))}
              </dd>
            </div>
          )}
          {idea.cite.length > 0 && (
            <div>
              <dt>{t(lang, pf.idea.sources)}</dt>
              <dd>
                <Cites ids={idea.cite} />
              </dd>
            </div>
          )}
        </dl>
      )}
    </details>
  )
}

function Ideas() {
  const { profile } = useCtx()
  const [first] = useState(() => pendingIdea ?? profile.ideas[0]?.id)
  useEffect(() => {
    if (!pendingIdea) return
    const id = pendingIdea
    pendingIdea = null
    document.getElementById(`pp-idea-${id}`)?.scrollIntoView({ block: 'start' })
  }, [])
  if (!profile.ideas.length) return <Empty />
  return (
    <div className="pp-ideas">
      {profile.ideas.map((idea) => (
        <IdeaEntry key={idea.id} idea={idea} open={idea.id === first} />
      ))}
    </div>
  )
}

const KIND_ORDER: WorkKind[] = ['written', 'letters', 'lectures', 'records', 'compiled', 'attributed', 'about']

function WorkEntry({ work }: { work: Work }) {
  const { lang } = useCtx()
  return (
    <article className="pp-work">
      <header>
        <h4>
          <Inline text={work.title} />
        </h4>
        {(work.original || work.date) && (
          <p className="pp-work-meta">
            {work.original && <span lang="und">{work.original}</span>}
            {work.original && work.date && ' · '}
            {work.date && t(lang, work.date)}
          </p>
        )}
      </header>
      {t(lang, work.subject) && (
        <p className="pp-work-subject">
          <span>{t(lang, pf.work.subject)}:</span> {t(lang, work.subject)}
        </p>
      )}
      <p>
        <Inline text={work.about} /> <Cites ids={work.cite} />
      </p>
      {work.status && (
        <p className="pp-work-status">
          <span>{t(lang, pf.work.status)}:</span> <Inline text={work.status} />
        </p>
      )}
      {work.editions && (
        <p className="pp-work-status">
          <span>{t(lang, pf.work.editions)}:</span> <Inline text={work.editions} />
        </p>
      )}
    </article>
  )
}

function Works() {
  const { profile, lang } = useCtx()
  if (!profile.works.length && !profile.worksNote) return <Empty />
  return (
    <>
      {profile.worksNote && (
        <aside className="pp-note context">
          <p>
            <Inline text={profile.worksNote} />
          </p>
        </aside>
      )}
      {KIND_ORDER.map((kind) => {
        const list = profile.works.filter((w) => w.kind === kind)
        if (!list.length) return null
        return (
          <section key={kind} className="pp-works">
            <h3 className="pp-h">{t(lang, pf.workKinds[kind])}</h3>
            {list.map((w, i) => (
              <WorkEntry key={i} work={w} />
            ))}
          </section>
        )
      })}
    </>
  )
}

const DIRECT: Relation['kind'][] = ['teacher', 'student', 'predecessor', 'influence', 'influenced']

function RelationEntry({ rel }: { rel: Relation }) {
  const { lang } = useCtx()
  const person = rel.person ? findPhilosopher(rel.person) : undefined
  const name = person ? t(lang, person.name) : rel.name ? t(lang, rel.name) : ''
  const photo = person ? personPhotos[person.id] : undefined
  return (
    <li className="pp-rel">
      <span className="pp-rel-face" aria-hidden="true">
        {photo ? <img src={photo.src} alt="" loading="lazy" decoding="async" /> : <span>{name.slice(0, 1)}</span>}
      </span>
      <div>
        <p className="pp-rel-name">
          {person ? <a href={href.person(person.id)}>{name}</a> : <strong>{name}</strong>}
          <span className="pp-rel-kind">{t(lang, pf.relKinds[rel.kind])}</span>
        </p>
        <p>
          <Inline text={rel.why} /> <Cites ids={rel.cite} />
        </p>
      </div>
    </li>
  )
}

/** The big questions and challenges of the app this thinker appears in. */
function InApp() {
  const { person, lang } = useCtx()
  const list = questionsFor('people', person.id)
  const related = challengesFor('people', person.id)
  if (list.length === 0 && related.length === 0) return null
  return (
    <section>
      <h3 className="pp-h">{t(lang, pf.inApp)}</h3>
      <ul className="pp-inapp">
        {list.map((q) => (
          <li key={q.id}>
            <a href={q.id === 'god' ? href.god : href.topic(q.id)}>{t(lang, q.title)}</a>
          </li>
        ))}
        {related.map((c) => (
          <li key={c.id}>
            <a href={href.challenge(c.id)}>
              {t(lang, ch.title)}: {t(lang, c.title)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Links() {
  const { profile, lang } = useCtx()
  const direct = profile.relations.filter((r) => DIRECT.includes(r.kind)).sort((a, b) => DIRECT.indexOf(a.kind) - DIRECT.indexOf(b.kind))
  const similar = profile.relations.filter((r) => r.kind === 'similar')
  return (
    <>
      {!direct.length && !similar.length && <Empty />}
      {direct.length > 0 && (
        <section>
          <h3 className="pp-h">{t(lang, pf.direct)}</h3>
          <ul className="pp-rels">
            {direct.map((r, i) => (
              <RelationEntry key={i} rel={r} />
            ))}
          </ul>
        </section>
      )}
      {similar.length > 0 && (
        <section>
          <h3 className="pp-h">{t(lang, pf.likeness)}</h3>
          <p className="pp-small">{t(lang, pf.likenessNote)}</p>
          <ul className="pp-rels">
            {similar.map((r, i) => (
              <RelationEntry key={i} rel={r} />
            ))}
          </ul>
        </section>
      )}
      <InApp />
    </>
  )
}

function SourceEntry({ s, n }: { s: Source; n: number }) {
  const { lang } = useCtx()
  return (
    <li id={`pp-src-${s.id}`} tabIndex={-1} className="pp-source">
      <span className="pp-src-n">[{n}]</span>
      <span>
        <span className="pp-src-form">{t(lang, pf.forms[s.form])}</span> <strong>{s.author}.</strong> <cite>{s.title}</cite>
        {s.container ? `. ${s.container}` : ''}
        {s.date ? `, ${s.date}` : ''}.{s.locator ? ` ${t(lang, s.locator)}.` : ''}{' '}
        {s.url && (
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="pp-src-url">
            {s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </a>
        )}
        {s.accessed && <span className="pp-src-date"> ({t(lang, pf.accessed(s.accessed))})</span>}
      </span>
    </li>
  )
}

function Critique() {
  const { profile, lang, numbers } = useCtx()
  useEffect(() => {
    if (!pendingSource) return
    const el = document.getElementById(`pp-src-${pendingSource}`)
    pendingSource = null
    if (!el) return
    el.scrollIntoView({ block: 'center' })
    el.focus({ preventScroll: true })
    el.classList.add('flash')
  }, [])
  const primary = profile.sources.filter((s) => s.kind === 'primary')
  const secondary = profile.sources.filter((s) => s.kind === 'secondary')
  return (
    <>
      <section>
        <h3 className="pp-h">{t(lang, pf.critiques)}</h3>
        {profile.critiques.length === 0 ? (
          <Empty />
        ) : (
          profile.critiques.map((c, i) => (
            <article key={i} className="pp-critique">
              <h4>
                <Inline text={c.title} />
              </h4>
              <div className="pp-obj">
                <span className="pp-tag">{t(lang, pf.objection)}</span>
                <p>
                  <Inline text={c.objection} /> {!c.reply && <Cites ids={c.cite} />}
                </p>
              </div>
              {c.reply && (
                <div className="pp-rep">
                  <span className="pp-tag">{t(lang, pf.reply)}</span>
                  <p>
                    <Inline text={c.reply} /> <Cites ids={c.cite} />
                  </p>
                </div>
              )}
            </article>
          ))
        )}
      </section>
      <section>
        <h3 className="pp-h">{t(lang, pf.sources)}</h3>
        {profile.sources.length === 0 ? (
          <Empty />
        ) : (
          <>
            {primary.length > 0 && (
              <>
                <h4 className="pp-h4">{t(lang, pf.primary)}</h4>
                <ol className="pp-sources">
                  {primary.map((s) => (
                    <SourceEntry key={s.id} s={s} n={numbers.get(s.id)!} />
                  ))}
                </ol>
              </>
            )}
            {secondary.length > 0 && (
              <>
                <h4 className="pp-h4">{t(lang, pf.secondary)}</h4>
                <ol className="pp-sources">
                  {secondary.map((s) => (
                    <SourceEntry key={s.id} s={s} n={numbers.get(s.id)!} />
                  ))}
                </ol>
              </>
            )}
          </>
        )}
      </section>
      {profile.gaps && (
        <aside className="pp-note caution">
          <p className="pp-note-title">{t(lang, pf.limits)}</p>
          <p>{t(lang, profile.gaps)}</p>
        </aside>
      )}
    </>
  )
}

// ───────────────────────────────────────── the page

function Portrait({ person, lang }: { person: Philosopher; lang: Lang }) {
  const photo = personPhotos[person.id]
  const [failed, setFailed] = useState(false)
  if (photo && !failed) return <img src={photo.src} alt={t(lang, person.name)} decoding="async" onError={() => setFailed(true)} />
  const words = person.name[lang]
    .replace(/\(.*\)/, '')
    .trim()
    .split(/\s+/)
  const initials = (words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)).toUpperCase()
  return (
    <span className="pp-initials" role="img" aria-label={t(lang, person.name)}>
      {initials}
    </span>
  )
}

function SaveIcon({ itemKey, lang }: { itemKey: string; lang: Lang }) {
  const store = useProgressStore()
  if (!store) return null
  const on = isSaved(store.progress, itemKey)
  return (
    <button
      type="button"
      className={`pp-save${on ? ' on' : ''}`}
      aria-pressed={on}
      aria-label={t(lang, on ? db.savedOn : db.save)}
      title={t(lang, on ? db.savedOn : db.save)}
      onClick={() => store.setProgress((p) => withSavedToggled(p, itemKey))}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M6 3.5h12v17l-6-4.2-6 4.2z" />
      </svg>
      <span>{t(lang, on ? db.savedOn : db.save)}</span>
    </button>
  )
}

function Body({ person, cat, lang }: { person: Philosopher; cat: Cat; lang: Lang }) {
  const profile = use(profileFor(person))
  const numbers = new Map([...profile.sources.filter((s) => s.kind === 'primary'), ...profile.sources.filter((s) => s.kind === 'secondary')].map((s, i) => [s.id, i + 1]))
  const ctx: Ctx = { person, profile, lang, numbers }
  return (
    <ProfileCtx.Provider value={ctx}>
      <Hero person={person} profile={profile} lang={lang} />
      <nav className="pp-cats" aria-label={t(lang, pf.catNav)}>
        <ol>
          {CATS.map((c) => (
            <li key={c}>
              <a href={href.personCat(person.id, c)} className={c === cat ? 'on' : undefined} aria-current={c === cat ? 'page' : undefined}>
                <Icon name={CAT_ICONS[c]} />
                <span className="pp-cat-long">{t(lang, pf.cats[c])}</span>
                <span className="pp-cat-short" aria-hidden="true">
                  {t(lang, pf.catsShort[c])}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <section className="pp-paper" aria-labelledby="pp-cat-title">
        <div className="pp-col">
          <h2 id="pp-cat-title" tabIndex={-1}>
            {t(lang, pf.cats[cat])}
          </h2>
          {!isResearched(person.id) && (
            <aside className="pp-note caution pp-draft">
              <p className="pp-note-title">{t(lang, pf.draft.title)}</p>
              <p>{t(lang, pf.draft.text)}</p>
            </aside>
          )}
          {cat === 'overview' && <Overview />}
          {cat === 'biography' && (profile.biography.length ? <Blocks blocks={profile.biography} /> : <Empty />)}
          {cat === 'philosophy' && (profile.philosophy.length ? <Blocks blocks={profile.philosophy} /> : <Empty />)}
          {cat === 'ideas' && <Ideas />}
          {cat === 'works' && <Works />}
          {cat === 'links' && <Links />}
          {cat === 'critique' && <Critique />}
        </div>
      </section>
      <Pager person={person} lang={lang} />
    </ProfileCtx.Provider>
  )
}

function Hero({ person, profile, lang }: { person: Philosopher; profile: Profile; lang: Lang }) {
  return (
    <header className="pp-hero">
      <div className="pp-hero-in">
        <nav className="pp-crumbs" aria-label={t(lang, pf.crumbs)}>
          <ol>
            <li>
              <a href={href.learn}>{t(lang, { az: 'Öyrən', en: 'Learn' })}</a>
            </li>
            <li>
              <a href={href.people}>{t(lang, pf.people)}</a>
            </li>
            <li aria-current="page">{t(lang, person.name)}</li>
          </ol>
        </nav>
        <div className="pp-id">
          <figure className="pp-portrait">
            <Portrait person={person} lang={lang} />
          </figure>
          <div className="pp-id-text">
            <p className="pp-kicker">
              <Inline text={profile.tradition} />
            </p>
            <h1>{t(lang, person.name)}</h1>
            <p className="pp-meta">
              {t(lang, person.years)} · {t(lang, person.place)}
            </p>
            <p className="pp-intro">
              <Inline text={profile.intro} />
            </p>
            <div className="pp-actions">
              <SaveIcon itemKey={`person:${person.id}`} lang={lang} />
              {person.schools.map((id) => {
                const school = findSchool(id)
                return school ? (
                  <a key={id} className="pp-school" href={href.school(id)}>
                    <SchoolIcon school={id} size={14} />
                    {t(lang, school.name)}
                  </a>
                ) : null
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function Pager({ person, lang }: { person: Philosopher; lang: Lang }) {
  const sorted = [...philosophers].sort((a, b) => a.born - b.born)
  const i = sorted.findIndex((p) => p.id === person.id)
  const prev = sorted[i - 1]
  const next = sorted[i + 1]
  return (
    <nav className="pp-pager" aria-label={t(lang, pf.people)}>
      {prev ? (
        <a href={href.person(prev.id)}>
          <span>←</span> {t(lang, prev.name)}
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={href.person(next.id)} className="right">
          {t(lang, next.name)} <span>→</span>
        </a>
      )}
    </nav>
  )
}

export default function PersonProfile({ person, cat, lang }: { person: Philosopher; cat?: string; lang: Lang }) {
  const current = asCat(cat)
  // a new category of the same person: start reading at its title, not at the portrait again
  const shown = useRef({ id: person.id, cat: current })
  useEffect(() => {
    const before = shown.current
    shown.current = { id: person.id, cat: current }
    if (before.id !== person.id || before.cat === current || pendingSource || pendingIdea) return
    // after the app has put the new route at the top of the page
    const frame = requestAnimationFrame(() => {
      const paper = document.querySelector<HTMLElement>('.pp-paper')
      const nav = document.querySelector<HTMLElement>('.pp-cats')
      if (!paper || !nav) return
      // room for the top bar too: it may be showing after the jump
      const bar = parseFloat(getComputedStyle(nav).getPropertyValue('--topbar-h')) || 76
      window.scrollTo({ top: window.scrollY + paper.getBoundingClientRect().top - nav.offsetHeight - bar - 12, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [person.id, current])
  return (
    <article className="pp" data-person={person.id} lang={lang}>
      <Suspense
        fallback={
          <p className="page-loading" role="status">
            {t(lang, { az: 'Yüklənir…', en: 'Loading…' })}
          </p>
        }
      >
        <Body person={person} cat={current} lang={lang} />
      </Suspense>
    </article>
  )
}
