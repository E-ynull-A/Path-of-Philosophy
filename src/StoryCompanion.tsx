import { useState } from 'react'
import { ms, schoolInfo, schoolName, t, ui } from './copy'
import { getScene, SCHOOLS } from './engine'
import { choiceOf } from './insights'
import { LogoMark } from './Logo'
import { href } from './router'
import { sinaArt } from './sinaArt'
import type { GameState, JournalEntry, Lang, School, Weights } from './types'

/** The laurel on the manuscript's bookmark ribbon. */
export function Laurel() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M16 27c-5.5-1.5-9-6.5-9-13" />
      <path d="M16 27c5.5-1.5 9-6.5 9-13" />
      <path d="M7.6 18.5c-2-.3-3.4-1.6-3.8-3.4 2-.1 3.4.8 3.8 3.4zM8.6 14.6c-1.9-.6-3-2.1-3-3.9 1.9.3 3.1 1.5 3 3.9zM10.6 21.6c-1.6 1.2-3.5 1.3-5 .3 1.4-1.3 3.2-1.4 5-.3zM9.9 11c-1.4-1.1-1.9-2.8-1.4-4.5 1.6.8 2.2 2.4 1.4 4.5z" fill="currentColor" stroke="none" />
      <path d="M24.4 18.5c2-.3 3.4-1.6 3.8-3.4-2-.1-3.4.8-3.8 3.4zM23.4 14.6c1.9-.6 3-2.1 3-3.9-1.9.3-3.1 1.5-3 3.9zM21.4 21.6c1.6 1.2 3.5 1.3 5 .3-1.4-1.3-3.2-1.4-5-.3zM22.1 11c1.4-1.1 1.9-2.8 1.4-4.5-1.6.8-2.2 2.4-1.4 4.5z" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * The paper behind the story: a stack of aged sheets with worn edges, and a faint
 * drawing of a temple in the corner. Purely decorative; the text sits above it.
 */
export function ManuscriptPaper() {
  return (
    <span className="ms-paper" aria-hidden="true">
      <svg className="ms-defs" width="0" height="0" focusable="false">
        <filter id="ms-worn" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <span className="ms-sheet ms-sheet-under" />
      <span className="ms-sheet ms-sheet-top" />
      <svg className="ms-temple" viewBox="0 0 220 150" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M20 150c20-22 38-30 60-34 30-6 52 2 72-6 22-9 34-20 54-24" />
        <path d="M58 118h104M62 112h96M66 106h88" />
        <path d="M70 106V70M82 106V70M94 106V70M106 106V70M118 106V70M130 106V70M142 106V70M154 106V70" />
        <path d="M64 70h96M60 64h104L110 40 60 64z" />
        <path d="M86 58l24-12 24 12" />
        <path d="M30 140c6-10 14-16 24-18M168 128c10-4 22-4 34 2" />
        <path d="M40 132l4-14 4 14M180 124l3-12 3 12" />
      </svg>
    </span>
  )
}

/*
 * The story's companion panel, beside the manuscript:
 *   Sual — the narrator, who asks and never tells
 *   Düşüncə kompası — the six traditions as rows; open one for its principle and the
 *                     reader's own decisions that fell near it (no bars, no percentages)
 *   Jurnal — collapsible: each story moment and the reader's choice there, nothing more
 * `journal` is the entries already settled (the insight card for the newest choice may still be open).
 */
export function StoryCompanion({
  lang,
  game,
  journal,
  lead,
  last,
}: {
  lang: Lang
  game: GameState
  journal: JournalEntry[]
  lead: School | null
  /** The points the latest settled choice added: those rows are marked as just moved. */
  last?: Weights
}) {
  const [open, setOpen] = useState<School | null>(null)
  const [journalOpen, setJournalOpen] = useState(false)

  /** The reader's decisions that leaned towards a school, newest first. */
  const leanedTo = (school: School) =>
    [...journal].reverse().filter((entry) => (choiceOf(entry)?.weights[school] ?? 0) > 0)

  return (
    <aside className="side companion" aria-label={t(lang, ms.companion)}>
      <div className="cp-panel">
        <section className="side-block cp-sual">
          <img className="cp-bust" src={sinaArt.storyBust} alt="" decoding="async" />
          <div className="sual-head">
            <LogoMark size={30} />
            <h2>{t(lang, ui.sual)}</h2>
          </div>
          <p className="sual">{t(lang, ui.sualIntro)}</p>
        </section>

        <span className="cp-divider" aria-hidden="true" />

        <section className="side-block cp-compass">
          <img className="cp-compass-art" src={sinaArt.storyCompass} alt="" decoding="async" />
          <h2>{t(lang, ui.compass)}</h2>
          <ul className="cp-rows">
            {SCHOOLS.map((school) => {
              const isOpen = open === school
              const mine = leanedTo(school)
              const moved = (last?.[school] ?? 0) > 0
              return (
                <li key={school} className={`cp-row${isOpen ? ' open' : ''}${school === lead ? ' lead' : ''}${moved ? ' changed' : ''}`} data-school={school}>
                  <button type="button" className="cp-row-btn" aria-expanded={isOpen} aria-controls={`cp-${school}`} onClick={() => setOpen(isOpen ? null : school)}>
                    <img className="cp-row-icon" src={sinaArt.storySchool[school]} alt="" decoding="async" aria-hidden="true" />
                    <span className="cp-row-name">{t(lang, schoolName[school])}</span>
                    <svg className="cp-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3.5 10.5 8 6 12.5" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="cp-row-body" id={`cp-${school}`}>
                      <p className="cp-label">{t(lang, ms.principle)}</p>
                      <p className="cp-principle">{t(lang, schoolInfo[school])}</p>
                      <p className="cp-label">{t(lang, ms.yourLink)}</p>
                      {mine.length === 0 ? (
                        <p className="cp-none">{t(lang, ms.notYet)}</p>
                      ) : (
                        <>
                          <p className="cp-leaned">{t(lang, ms.leaned(mine.length))}</p>
                          <ul className="cp-mine">
                            {mine.map((entry) => {
                              const made = choiceOf(entry)
                              return made ? <li key={`${entry.sceneId}-${entry.choiceId}`}>{t(lang, made.text)}</li> : null
                            })}
                          </ul>
                        </>
                      )}
                      <p className="cp-caveat">{t(lang, ms.notLabel)}</p>
                      <a className="cp-more" href={href.school(school)}>
                        {t(lang, ms.readMore)}
                      </a>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="sr-only" aria-live="polite">
            {last ? `${t(lang, ui.lastChange)}: ${SCHOOLS.filter((school) => (last[school] ?? 0) > 0).map((school) => t(lang, schoolName[school])).join(', ')}` : ''}
          </p>
        </section>
      </div>

      <div className="cp-panel cp-journal-panel">
      <section className="side-block cp-journal">
        <button type="button" className="journal-toggle" aria-expanded={journalOpen} onClick={() => setJournalOpen((on) => !on)}>
          <span>
            <svg className="cp-book" viewBox="0 0 28 22" width="30" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
              <path d="M14 4.5C11 2.6 6.8 2 2.5 2.6v15.2c4.3-.6 8.5 0 11.5 1.9 3-1.9 7.2-2.5 11.5-1.9V2.6C21.2 2 17 2.6 14 4.5zM14 4.5v15.2" />
              <path d="M5 6.5c2.2-.2 4.3.2 6 1M5 10c2.2-.2 4.3.2 6 1M17 7.5c1.7-.8 3.8-1.2 6-1M17 11c1.7-.8 3.8-1.2 6-1" />
            </svg>
            {t(lang, ui.journal)}
            {game.journal.length > 0 && <span className="count-chip">{game.journal.length}</span>}
          </span>
          <span className={`chev${journalOpen ? ' up' : ''}`} aria-hidden="true" />
        </button>
        {journalOpen && (
          <div className="journal">
            {journal.length === 0 && <p className="explain">{t(lang, ms.journalEmpty)}</p>}
            {[...journal].reverse().map((entry) => {
              const scene = getScene(entry.sceneId)
              const made = choiceOf(entry)
              if (!made) return null
              return (
                <div className="entry" key={`${entry.sceneId}-${entry.choiceId}`}>
                  {scene && (
                    <span className="entry-scene">
                      <span className="label">{t(lang, scene.chapter)}</span>
                      {t(lang, scene.title)}
                    </span>
                  )}
                  <span className="entry-choice">
                    <span className="label">{t(lang, ui.youChose)}</span>
                    {t(lang, made.text)}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>
      </div>
    </aside>
  )
}
