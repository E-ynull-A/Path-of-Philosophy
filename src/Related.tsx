import { SchoolIcon } from './art'
import { qs, t } from './copy'
import { glossary } from './glossary'
import { findArg, findView } from './godData'
import { Medallion } from './Library'
import { findPhilosopher, findSchool, type LibSchoolId } from './libraryData'
import { problemMetas } from './problems'
import { findQuestion, type QuestionId } from './questionData'
import { href } from './router'
import { GlossaryTerm } from './Rich'
import type { Lang } from './types'

/*
 * Small link blocks shared by the question pages, the challenge summary
 * and the reasoning lessons. Every id is checked by `npm run check`;
 * unknown ids are skipped here rather than rendered as broken links.
 */

export function PeopleRow({ ids, lang }: { ids: string[]; lang: Lang }) {
  const people = ids.map((id) => findPhilosopher(id)).filter((person) => person !== undefined)
  if (people.length === 0) return null
  return (
    <ul className="people-row">
      {people.map((person) => (
        <li key={person.id}>
          <a href={href.person(person.id)}>
            <Medallion person={person} lang={lang} size={40} />
            <span>{t(lang, person.name)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function ConceptChips({ ids, lang }: { ids: string[]; lang: Lang }) {
  const entries = ids.map((id) => glossary.find((entry) => entry.id === id)).filter((entry) => entry !== undefined)
  if (entries.length === 0) return null
  return (
    <div className="chips concept-chips">
      {entries.map((entry) => (
        <span key={entry.id} className="chip concept">
          <GlossaryTerm entry={entry} lang={lang}>
            {entry.term[lang]}
          </GlossaryTerm>
        </span>
      ))}
    </div>
  )
}

export function SchoolChips({ ids, lang }: { ids: string[]; lang: Lang }) {
  const schools = ids.map((id) => findSchool(id)).filter((school) => school !== undefined)
  if (schools.length === 0) return null
  return (
    <div className="chips">
      {schools.map((school) => (
        <a key={school.id} className="chip" href={href.school(school.id)} data-school={school.id}>
          <SchoolIcon school={school.id as LibSchoolId} size={14} />
          {t(lang, school.name)}
        </a>
      ))}
    </div>
  )
}

export function ExperimentLinks({ ids, lang, solved = [] }: { ids: string[]; lang: Lang; solved?: string[] }) {
  const metas = ids.map((id) => problemMetas.find((meta) => meta.id === id)).filter((meta) => meta !== undefined)
  if (metas.length === 0) return null
  return (
    <ul className="link-list">
      {metas.map((meta) => {
        const done = solved.includes(meta.id)
        return (
          <li key={meta.id}>
            <a href={done ? href.experiments : href.experiment(meta.id)} className={done ? 'done' : undefined}>
              <strong>{t(lang, meta.title)}</strong>
              <span className="muted">{t(lang, meta.teaser)}</span>
              {done && <em className="done-tag">✓ {t(lang, qs.seen)}</em>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function GodLinks({ args = [], views = [], lang }: { args?: string[]; views?: string[]; lang: Lang }) {
  const argItems = args.map((id) => findArg(id)).filter((arg) => arg !== undefined)
  const viewItems = views.map((id) => findView(id)).filter((view) => view !== undefined)
  if (argItems.length + viewItems.length === 0) return null
  return (
    <div className="chips">
      {viewItems.map((view) => (
        <a key={view.id} className="chip" href={href.godView(view.id)}>
          {t(lang, view.name)}
        </a>
      ))}
      {argItems.map((arg) => (
        <a key={arg.id} className={`chip arg-chip ${arg.side}`} href={href.godArg(arg.id)}>
          <span className="side-dot" aria-hidden="true">
            {arg.side === 'for' ? '+' : '−'}
          </span>
          {t(lang, arg.name)}
        </a>
      ))}
    </div>
  )
}

export function QuestionChips({ ids, lang }: { ids: QuestionId[] | string[]; lang: Lang }) {
  const items = ids.map((id) => findQuestion(id)).filter((question) => question !== undefined)
  if (items.length === 0) return null
  return (
    <div className="chips question-chips">
      {items.map((question) => (
        <a key={question.id} className="chip question-chip" href={href.question(question.id)}>
          <span aria-hidden="true">?</span>
          {t(lang, question.title)}
        </a>
      ))}
    </div>
  )
}
