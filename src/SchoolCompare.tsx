import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { SchoolIcon } from './art'
import { MAX_COMPARE, regions, subjects } from './atlasData'
import { setSchoolCompare } from './compareSelection'
import { at, sc, t } from './copy'
import { eras, findSchool, libSchools, philosophers, type LibSchool } from './libraryData'
import { href } from './router'
import { compareSchools, conceptsOf, kindLabel, kindOf, periodLabel, regionsOf, representatives, subjectsOfSchool } from './schoolData'
import type { Lang } from './types'

/*
 * #/learn/schools/compare/<a,b,c> — two or three schools side by side, from the
 * school records and the big questions. Where the schools answer the same
 * question, their positions are set next to each other. No scores, no verdict.
 */

function Row({ label, list, lang, cell }: { label: string; list: LibSchool[]; lang: Lang; cell: (s: LibSchool) => ReactNode }) {
  return (
    <div className="cmp-row" role="row">
      <div className="cmp-label" role="rowheader">
        {label}
      </div>
      {list.map((s) => (
        <div className="cmp-cell" role="cell" key={s.id}>
          <span className="cmp-who">{t(lang, s.name)}</span>
          {cell(s)}
        </div>
      ))}
    </div>
  )
}

export default function SchoolCompare({ ids, lang }: { ids: string[]; lang: Lang }) {
  const list = ids.map((id) => findSchool(id)).filter((s): s is LibSchool => !!s).slice(0, MAX_COMPARE)
  const key = list.map((s) => s.id).join(',')

  useEffect(() => {
    if (key) setSchoolCompare(key.split(','))
  }, [key])

  const replaceWith = (next: string[]) => window.location.replace(next.length ? href.compareSchools(next) : href.library)
  const others = libSchools.filter((s) => !list.includes(s))
  const facts = list.length >= 2 ? compareSchools(list) : null
  const eraName = (id: string) => t(lang, eras.find((e) => e.id === id)?.name ?? { az: id, en: id })
  const period = (s: LibSchool) => {
    const p = periodLabel(s)
    return p ? (p.to ? `${t(lang, p.from)} — ${t(lang, p.to)}` : t(lang, p.from)) : '—'
  }
  const personName = (id: string) => t(lang, philosophers.find((p) => p.id === id)?.name ?? { az: id, en: id })
  const names = (who: LibSchool[]) => who.map((s) => t(lang, s.name)).join(t(lang, at.and))

  return (
    <article className="compare-page school-compare">
      <a className="back" href={href.library}>
        {t(lang, sc.back)}
      </a>
      <h1>{t(lang, sc.pageTitle)}</h1>
      <p className="lede-sm">{t(lang, sc.pageLede)}</p>

      <div className="cmp-heads" style={{ '--n': Math.max(list.length, 1) } as CSSProperties}>
        <span className="cmp-corner" aria-hidden="true" />
        {list.map((s) => (
          <div className="cmp-head" key={s.id} data-school={s.id}>
            <span className="cmp-face">
              <SchoolIcon school={s.id} size={28} />
            </span>
            <a href={href.school(s.id)} className="cmp-name">
              {t(lang, s.name)}
            </a>
            <span className="cmp-years">{t(lang, kindLabel[kindOf(s)])}</span>
            <button type="button" className="cmp-remove" onClick={() => replaceWith(list.filter((x) => x !== s).map((x) => x.id))}>
              {t(lang, at.remove)}
              <span className="sr-only">: {t(lang, s.name)}</span>
            </button>
          </div>
        ))}
      </div>

      {list.length < MAX_COMPARE && (
        <label className="cmp-add">
          <span>{t(lang, sc.addMore)}</span>
          <select value="" onChange={(event) => event.target.value && replaceWith([...list.map((s) => s.id), event.target.value])}>
            <option value="">—</option>
            {others.map((s) => (
              <option key={s.id} value={s.id}>
                {t(lang, s.name)}
              </option>
            ))}
          </select>
        </label>
      )}

      {!facts ? (
        <p className="cmp-need" role="status">
          {t(lang, sc.needMore)}
        </p>
      ) : (
        <>
          <section className="cmp-facts" aria-label={t(lang, at.common)}>
            <div>
              <h2>{t(lang, at.common)}</h2>
              <ul>
                {facts.eras.all.length > 0 && (
                  <li>
                    {t(lang, sc.rows.period)}: {facts.eras.all.map(eraName).join(', ')}
                  </li>
                )}
                {facts.subjects.all.length > 0 && (
                  <li>
                    {t(lang, at.sharedSubjects)}: {facts.subjects.all.map((q) => t(lang, subjects[q])).join(', ')}
                  </li>
                )}
                {facts.thinkers.all.length > 0 && (
                  <li>
                    {t(lang, sc.sharedThinkers)}: {facts.thinkers.all.map(personName).join(', ')}
                  </li>
                )}
                {facts.subjects.some.map((x) => (
                  <li key={x.item}>
                    {names(x.who)}: {t(lang, subjects[x.item])}
                  </li>
                ))}
                {facts.thinkers.some.map((x) => (
                  <li key={x.item}>
                    {names(x.who)}: {personName(x.item)}
                  </li>
                ))}
                {facts.eras.all.length + facts.subjects.all.length + facts.subjects.some.length + facts.thinkers.all.length + facts.thinkers.some.length === 0 && (
                  <li>{t(lang, at.nothingShared)}</li>
                )}
              </ul>
            </div>
            <div>
              <h2>{t(lang, at.apart)}</h2>
              <ul>
                {list.map((s, i) => {
                  const own = facts.subjects.own[i].items.map((q) => t(lang, subjects[q]))
                  return own.length ? (
                    <li key={s.id}>
                      <strong>{t(lang, at.only(t(lang, s.name)))}:</strong> {own.join(', ')}
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          </section>

          <div className="cmp-table" role="table" aria-label={t(lang, sc.pageTitle)} style={{ '--n': list.length } as CSSProperties}>
            <Row label={t(lang, sc.rows.kind)} list={list} lang={lang} cell={(s) => <p>{t(lang, kindLabel[kindOf(s)])}</p>} />
            <Row label={t(lang, sc.rows.period)} list={list} lang={lang} cell={(s) => <p>{period(s)}</p>} />
            <Row
              label={t(lang, sc.rows.region)}
              list={list}
              lang={lang}
              cell={(s) => <p>{regionsOf(s).map((id) => t(lang, regions.find((r) => r.id === id)!.name)).join(', ')}</p>}
            />
            <Row label={t(lang, sc.rows.approach)} list={list} lang={lang} cell={(s) => <p>{t(lang, s.tagline)}</p>} />
            <Row label={t(lang, sc.rows.question)} list={list} lang={lang} cell={(s) => <blockquote>“{t(lang, s.question)}”</blockquote>} />
            <Row
              label={t(lang, sc.rows.ideas)}
              list={list}
              lang={lang}
              cell={(s) => (
                <ul className="cmp-list">
                  {s.ideas.map((idea) => (
                    <li key={idea.az}>{t(lang, idea)}</li>
                  ))}
                </ul>
              )}
            />
            <Row label={t(lang, sc.rows.daily)} list={list} lang={lang} cell={(s) => <p>{t(lang, s.daily)}</p>} />
            <Row
              label={t(lang, sc.rows.concepts)}
              list={list}
              lang={lang}
              cell={(s) => {
                const concepts = conceptsOf(s)
                return concepts.length ? (
                  <div className="cmp-chips">
                    {concepts.map((c) => (
                      <a key={c.id} href={href.concept(c.id)}>
                        {t(lang, c.term)}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="muted">—</p>
                )
              }}
            />
            <Row
              label={t(lang, sc.rows.people)}
              list={list}
              lang={lang}
              cell={(s) => (
                <div className="cmp-chips">
                  {representatives(s).map((p) => (
                    <a key={p.id} href={href.person(p.id)} className={facts.thinkers.all.includes(p.id) ? 'shared' : ''}>
                      {t(lang, p.name)}
                    </a>
                  ))}
                </div>
              )}
            />
            <Row
              label={t(lang, sc.rows.subjects)}
              list={list}
              lang={lang}
              cell={(s) => {
                const qs = subjectsOfSchool(s)
                return qs.length ? (
                  <div className="cmp-chips">
                    {qs.map((q) => (
                      <a key={q} href={href.question(q)} className={facts.subjects.all.includes(q) ? 'shared' : ''}>
                        {t(lang, subjects[q])}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="muted">—</p>
                )
              }}
            />
          </div>

          {facts.answers.length > 0 && (
            <section className="cmp-answers">
              <h2>{t(lang, sc.sameQuestionTitle)}</h2>
              <p className="lede-sm">{t(lang, sc.sameQuestionLede)}</p>
              {facts.answers.map((a) => (
                <div className="cmp-table" role="table" key={a.question.id} aria-label={t(lang, a.question.title)} style={{ '--n': list.length } as CSSProperties}>
                  <Row
                    label={t(lang, a.question.title)}
                    list={list}
                    lang={lang}
                    cell={(s) => {
                      const mine = a.bySchool.find((x) => x.school === s)?.stances ?? []
                      return mine.length ? (
                        <ul className="cmp-list">
                          {mine.map((st, i) => (
                            <li key={i}>
                              <strong>{t(lang, st.name)}</strong> — {t(lang, st.text)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="muted">{t(lang, sc.noAnswer)}</p>
                      )
                    }}
                  />
                </div>
              ))}
            </section>
          )}
          <p className="ap-note">{t(lang, sc.contextNote)}</p>
        </>
      )}
    </article>
  )
}
