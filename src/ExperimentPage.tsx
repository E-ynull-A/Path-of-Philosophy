import { Art } from './art'
import { gl, schoolName, sn, t, ui } from './copy'
import { experimentNotes } from './experimentNotes'
import { glossary } from './glossary'
import { displayName } from './insights'
import { Medallion } from './Library'
import { findPhilosopher } from './libraryData'
import { PlayNav } from './PlaySection'
import { href } from './router'
import type { Lang, ProblemMeta, Scene } from './types'

/*
 * One thought experiment after the reader has decided: #/play/experiments/<id>.
 * The scenario and the reading of each choice come from the scene; the rest from experimentNotes.
 */
export default function ExperimentPage({ lang, meta, scene, chosen }: { lang: Lang; meta: ProblemMeta; scene: Scene; chosen?: string }) {
  const note = experimentNotes[meta.id]
  const people = (note?.people ?? []).map((id) => findPhilosopher(id)).filter((p) => p !== undefined)
  const concepts = (note?.concepts ?? []).map((id) => glossary.find((entry) => entry.id === id)).filter((c) => c !== undefined)
  // the reader's own decision first
  const choices = [...scene.choices].sort((a, b) => Number(b.id === chosen) - Number(a.id === chosen))

  return (
    <section className="sina sina-experiments">
      <PlayNav lang={lang} active="experiments" compact />
      <article className="exd">
        <header className="exd-head">
          <div className="exd-head-text">
            <a className="exd-back" href={href.experiments}>
              {t(lang, sn.dBack)}
            </a>
            <p className="exd-kicker">
              {t(lang, sn.dKicker)}
              {note && <> · {t(lang, note.field)}</>}
            </p>
            <h1>{t(lang, meta.title)}</h1>
            <p className="exd-teaser">{t(lang, meta.teaser)}</p>
          </div>
          <Art name={meta.id} className="exd-art" credit />
        </header>

        <div className="exd-body">
          <div className="exd-main">
            {note && (
              <section className="exd-sec">
                <h2>{t(lang, sn.dOrigin)}</h2>
                {note.origin.map((para, i) => (
                  <p key={i}>{t(lang, para)}</p>
                ))}
              </section>
            )}

            <section className="exd-sec exd-scenario">
              <h2>{t(lang, sn.dScenario)}</h2>
              {t(lang, scene.body)
                .split('\n\n')
                .map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
            </section>

            <section className="exd-sec">
              <h2>{t(lang, sn.dChoices)}</h2>
              <p className="exd-note">{t(lang, sn.dChoicesNote)}</p>
              <ol className="exd-choices">
                {choices.map((choice) => {
                  const insight = choice.insight
                  const kind = insight.kind === 'quote' ? ui.kindQuote : insight.kind === 'paraphrase' ? ui.kindParaphrase : ui.kindSummary
                  return (
                    <li key={choice.id} className={choice.id === chosen ? 'mine' : ''}>
                      <span className="exd-choice-tag">{t(lang, choice.id === chosen ? sn.dYours : sn.dOther)}</span>
                      <p className="exd-choice-text">{t(lang, choice.text)}</p>
                      <p className="exd-choice-who">
                        {displayName(insight.philosopher, lang)} · {insight.tradition ? t(lang, insight.tradition) : t(lang, schoolName[insight.school])}
                      </p>
                      <blockquote>{t(lang, insight.quote)}</blockquote>
                      <p className="exd-choice-kind">
                        {t(lang, kind)}
                        {insight.source && <> · {t(lang, insight.source)}</>}
                      </p>
                      <p>{t(lang, insight.explain)}</p>
                    </li>
                  )
                })}
              </ol>
            </section>

            {note && (
              <section className="exd-sec">
                <h2>{t(lang, sn.dCritique)}</h2>
                <dl className="exd-critique">
                  {note.critique.map((item, i) => (
                    <div key={i}>
                      <dt>{t(lang, item.point)}</dt>
                      <dd>{t(lang, item.text)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>

          {note && (
            <aside className="exd-rail">
              <section>
                <h2>{t(lang, sn.dMatters)}</h2>
                <p>{t(lang, note.matters)}</p>
              </section>
              {people.length > 0 && (
                <section>
                  <h2>{t(lang, sn.dPeople)}</h2>
                  <ul className="exd-people">
                    {people.map((person) => (
                      <li key={person.id}>
                        <a href={href.person(person.id)}>
                          <Medallion person={person} lang={lang} size={38} />
                          <span>
                            <strong>{person.name[lang]}</strong>
                            <span>{person.years[lang]}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {concepts.length > 0 && (
                <section>
                  <h2>{t(lang, sn.dConcepts)}</h2>
                  <ul className="exd-chips">
                    {concepts.map((concept) => (
                      <li key={concept.id}>
                        <a href={href.concept(concept.id)}>{concept.term[lang]}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section>
                <h2>{t(lang, sn.dSources)}</h2>
                <ul className="exd-sources">
                  {note.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        <span className="exd-site">{source.site}</span>
                        <span lang="en">{source.title}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="exd-src-note">{t(lang, gl.sourcesNote)}</p>
              </section>
            </aside>
          )}
        </div>
      </article>
    </section>
  )
}
