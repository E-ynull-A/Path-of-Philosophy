import { useEffect, useState, type ReactNode } from 'react'
import { SchoolIcon } from './art'
import { MAX_COMPARE, overlap, shortPlace, stancesOf, subjects, subjectsOf, worksOf } from './atlasData'
import { setCompare } from './compareSelection'
import { at, t } from './copy'
import { eras, findPhilosopher, findSchool, philosophers, type Philosopher } from './libraryData'
import { personPhotos } from './photos'
import { href } from './router'
import type { Lang } from './types'

/*
 * #/learn/compare/<a,b,c> — two or three thinkers side by side. Facts from the
 * app's content only: period, place, schools, main idea, the positions the
 * app names them for, big questions, works. No scores, no verdict.
 */

function Face({ person }: { person: Philosopher }) {
  const photo = personPhotos[person.id]
  const [failed, setFailed] = useState(false)
  return (
    <span className="cmp-face">
      {photo && !failed ? (
        <img src={photo.src} alt="" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <SchoolIcon school={person.schools[0]} size={28} />
      )}
    </span>
  )
}

function Row({ label, people, lang, cell }: { label: string; people: Philosopher[]; lang: Lang; cell: (person: Philosopher) => ReactNode }) {
  return (
    <div className="cmp-row" role="row">
      <div className="cmp-label" role="rowheader">
        {label}
      </div>
      {people.map((person) => (
        <div className="cmp-cell" role="cell" key={person.id}>
          <span className="cmp-who">{t(lang, person.name)}</span>
          {cell(person)}
        </div>
      ))}
    </div>
  )
}

export default function PhilosopherCompare({ ids, lang }: { ids: string[]; lang: Lang }) {
  const people = ids.map((id) => findPhilosopher(id)).filter((p): p is Philosopher => !!p).slice(0, MAX_COMPARE)
  const key = people.map((p) => p.id).join(',')

  // keep the tray in step with what is being compared
  useEffect(() => {
    if (key) setCompare(key.split(','))
  }, [key])

  function replaceWith(next: string[]) {
    window.location.replace(next.length ? href.compare(next) : href.people)
  }

  const others = philosophers.filter((p) => !people.some((q) => q.id === p.id)).sort((a, b) => a.born - b.born)
  const facts = people.length >= 2 ? overlap(people) : null
  const eraName = (id: string) => t(lang, eras.find((e) => e.id === id)?.name ?? { az: id, en: id })
  const schoolName = (id: string) => t(lang, findSchool(id)?.name ?? { az: id, en: id })

  return (
    <article className="compare-page">
      <a className="back" href={href.people}>
        {t(lang, at.back)}
      </a>
      <h1>{t(lang, at.compareTitle)}</h1>
      <p className="lede-sm">{t(lang, at.compareLede)}</p>

      <div className="cmp-heads" style={{ '--n': Math.max(people.length, 1) } as React.CSSProperties}>
        <span className="cmp-corner" aria-hidden="true" />
        {people.map((person) => (
          <div className="cmp-head" key={person.id}>
            <Face person={person} />
            <a href={href.person(person.id)} className="cmp-name">
              {t(lang, person.name)}
            </a>
            <span className="cmp-years">{t(lang, person.years)}</span>
            <button type="button" className="cmp-remove" onClick={() => replaceWith(people.filter((p) => p.id !== person.id).map((p) => p.id))}>
              {t(lang, at.remove)}
              <span className="sr-only">: {t(lang, person.name)}</span>
            </button>
          </div>
        ))}
      </div>

      {people.length < MAX_COMPARE && (
        <label className="cmp-add">
          <span>{t(lang, at.addMore)}</span>
          <select value="" onChange={(event) => event.target.value && replaceWith([...people.map((p) => p.id), event.target.value])}>
            <option value="">—</option>
            {others.map((p) => (
              <option key={p.id} value={p.id}>
                {t(lang, p.name)} ({t(lang, p.years)})
              </option>
            ))}
          </select>
        </label>
      )}

      {!facts ? (
        <p className="cmp-need" role="status">
          {t(lang, at.needMore)}
        </p>
      ) : (
        <>
          <section className="cmp-facts" aria-label={t(lang, at.common)}>
            <div>
              <h2>{t(lang, at.common)}</h2>
              <ul>
                <li>{facts.sameEra ? t(lang, at.sameEra(eraName(facts.sameEra))) : t(lang, at.diffEra)}</li>
                {facts.schools.all.length > 0 && (
                  <li>
                    {t(lang, at.sharedSchools)}: {facts.schools.all.map(schoolName).join(', ')}
                  </li>
                )}
                {facts.subjects.all.length > 0 && (
                  <li>
                    {t(lang, at.sharedSubjects)}: {facts.subjects.all.map((s) => t(lang, subjects[s])).join(', ')}
                  </li>
                )}
                {[...facts.schools.some.map((x) => ({ who: x.who, label: schoolName(x.item) })), ...facts.subjects.some.map((x) => ({ who: x.who, label: t(lang, subjects[x.item]) }))].map(
                  (x) => (
                    <li key={x.label}>
                      {x.who.map((p) => t(lang, p.name)).join(t(lang, at.and))}: {x.label}
                    </li>
                  ),
                )}
                {facts.schools.all.length + facts.subjects.all.length + facts.schools.some.length + facts.subjects.some.length === 0 && (
                  <li>{t(lang, at.nothingShared)}</li>
                )}
              </ul>
            </div>
            <div>
              <h2>{t(lang, at.apart)}</h2>
              <ul>
                {people.map((person, i) => {
                  const own = [...facts.schools.own[i].items.map(schoolName), ...facts.subjects.own[i].items.map((s) => t(lang, subjects[s]))]
                  return own.length ? (
                    <li key={person.id}>
                      <strong>{t(lang, at.only(t(lang, person.name)))}:</strong> {own.join(', ')}
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          </section>

          <div className="cmp-table" role="table" aria-label={t(lang, at.compareTitle)} style={{ '--n': people.length } as React.CSSProperties}>
            <Row
              label={t(lang, at.rows.period)}
              people={people}
              lang={lang}
              cell={(p) => (
                <p>
                  <strong>{eraName(p.era)}</strong>
                  <br />
                  {t(lang, p.years)}
                </p>
              )}
            />
            <Row label={t(lang, at.rows.place)} people={people} lang={lang} cell={(p) => <p>{shortPlace(p, lang)}</p>} />
            <Row
              label={t(lang, at.rows.schools)}
              people={people}
              lang={lang}
              cell={(p) => (
                <div className="cmp-chips">
                  {p.schools.map((id) => (
                    <a key={id} href={href.school(id)} className={facts.schools.all.includes(id) ? 'shared' : ''}>
                      <SchoolIcon school={id} size={13} />
                      {schoolName(id)}
                    </a>
                  ))}
                </div>
              )}
            />
            <Row label={t(lang, at.rows.idea)} people={people} lang={lang} cell={(p) => <p>{t(lang, p.idea)}</p>} />
            <Row
              label={t(lang, at.rows.stances)}
              people={people}
              lang={lang}
              cell={(p) => {
                const stances = stancesOf(p)
                return stances.length ? (
                  <ul className="cmp-list">
                    {stances.map((s, i) => (
                      <li key={i}>
                        <strong>{t(lang, s.name)}</strong>
                        {s.kind === 'question' && <span className="muted"> — {t(lang, s.question.title)}</span>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">{t(lang, at.noStancesShort)}</p>
                )
              }}
            />
            <Row
              label={t(lang, at.rows.subjects)}
              people={people}
              lang={lang}
              cell={(p) => {
                const list = subjectsOf(p)
                return list.length ? (
                  <div className="cmp-chips">
                    {list.map((s) => (
                      <a key={s} href={href.question(s)} className={facts.subjects.all.includes(s) ? 'shared' : ''}>
                        {t(lang, subjects[s])}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="muted">—</p>
                )
              }}
            />
            <Row
              label={t(lang, at.rows.works)}
              people={people}
              lang={lang}
              cell={(p) => {
                const works = worksOf(p)
                return (
                  <ul className="cmp-list">
                    <li>
                      <strong>{t(lang, works.start)}</strong> <span className="muted">({t(lang, at.startWith).toLocaleLowerCase(lang)})</span>
                    </li>
                    {works.authored.map((w) => (
                      <li key={w.title.az}>{t(lang, w.title)}</li>
                    ))}
                  </ul>
                )
              }}
            />
            <Row
              label={t(lang, at.rows.quote)}
              people={people}
              lang={lang}
              cell={(p) => (p.quote ? <blockquote>“{t(lang, p.quote)}”</blockquote> : <p className="muted">—</p>)}
            />
          </div>
        </>
      )}
    </article>
  )
}
