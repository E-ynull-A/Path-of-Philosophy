import { useEffect, useRef, useState } from 'react'
import { findChallenge } from './challenges'
import { jr, t } from './copy'
import { NOTE_MAX, withDraftNote, withNote, withoutNote, type Note, type Progress } from './progress'
import { href } from './router'
import type { Lang, Text } from './types'

type SetProgress = (update: (current: Progress) => Progress) => void

/*
 * #/journal — the personal philosophy journal: free notes written here, the
 * notes kept from earlier (grouped by the question they answered), and the
 * reasons given in "Challenge my thinking". Everything is saved in this
 * browser only (progress.ts).
 */

function formatDate(time: number, lang: Lang): string {
  return new Date(time).toLocaleDateString(lang === 'az' ? 'az-Latn-AZ' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function ReflectionBox({
  draftKey,
  chapter,
  prompt,
  lang,
  progress,
  setProgress,
}: {
  draftKey: string
  chapter?: string
  prompt: Text
  lang: Lang
  progress: Progress
  setProgress: SetProgress
}) {
  const [text, setText] = useState(progress.noteDrafts?.[draftKey] ?? '')
  const [state, setState] = useState<'idle' | 'draft' | 'saved'>('idle')
  const timer = useRef<number | undefined>(undefined)

  // Keep typed text as a draft (debounced), so leaving the page never loses it.
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function onChange(value: string) {
    setText(value)
    setState('idle')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setProgress((current) => withDraftNote(current, draftKey, value))
      if (value.trim()) setState('draft')
    }, 400)
  }

  function save() {
    const value = text.trim()
    if (!value) return
    window.clearTimeout(timer.current)
    const note: Note = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      chapter,
      prompt: { az: prompt.az, en: prompt.en },
      text: value.slice(0, NOTE_MAX),
      createdAt: Date.now(),
    }
    setProgress((current) => withNote(current, note, draftKey))
    setText('')
    setState('saved')
  }

  const id = `reflect-${draftKey}`
  return (
    <div className="reflect">
      <label htmlFor={id} className="reflect-prompt">
        {t(lang, prompt)}
      </label>
      <textarea id={id} rows={4} maxLength={NOTE_MAX} value={text} onChange={(event) => onChange(event.target.value)} />
      <div className="reflect-foot">
        <button type="button" className="primary" onClick={save} disabled={!text.trim()}>
          {t(lang, jr.save)}
        </button>
        <span className="reflect-state" role="status" aria-live="polite">
          {state === 'saved' ? t(lang, jr.saved) : state === 'draft' ? t(lang, jr.draftKept) : ''}
        </span>
      </div>
      <p className="hint">{t(lang, jr.reflectNote)}</p>
    </div>
  )
}

function DeleteButton({ onDelete, lang }: { onDelete: () => void; lang: Lang }) {
  const [sure, setSure] = useState(false)
  return (
    <button
      type="button"
      className={`ghost small-btn${sure ? ' sure' : ''}`}
      onClick={() => (sure ? onDelete() : setSure(true))}
      onBlur={() => setSure(false)}
    >
      {t(lang, sure ? jr.delSure : jr.del)}
    </button>
  )
}

export function JournalPage({ lang, progress, setProgress }: { lang: Lang; progress: Progress; setProgress: SetProgress }) {
  const notes = [...(progress.notes ?? [])].sort((a, b) => b.createdAt - a.createdAt)
  // Group by question so answers to the same question can be compared over time.
  const groups = new Map<string, Note[]>()
  for (const note of notes) {
    const key = note.chapter ?? 'free'
    groups.set(key, [...(groups.get(key) ?? []), note])
  }
  const whys = Object.values(progress.runs)
    .flatMap((runs) => runs ?? [])
    .filter((run) => run.why?.trim() || run.finalWhy?.trim())
    .sort((a, b) => (b.finishedAt ?? b.startedAt) - (a.finishedAt ?? a.startedAt))
  return (
    <div className="journal-page detail">
      <h1>{t(lang, jr.journal)}</h1>
      <p className="lede-sm">{t(lang, jr.journalLede)}</p>
      {notes.length === 0 && <p className="journal-empty">{t(lang, jr.journalEmpty)}</p>}
      {[...groups.entries()].map(([key, list]) => {
        // notes written at the end of a (since removed) journey chapter are headed by the question they answered
        const heading = key === 'free' ? jr.freeNote : (list[0].prompt ?? jr.freeNote)
        return (
          <section key={key} className="journal-group">
            <h2>{t(lang, heading)}</h2>
            <ol className="note-list timeline">
              {[...list].reverse().map((note) => (
                <li key={note.id} className="note">
                  <span className="note-meta">{formatDate(note.createdAt, lang)}</span>
                  {note.prompt && <span className="note-prompt">{lang === 'az' ? note.prompt.az : note.prompt.en}</span>}
                  <p>{note.text}</p>
                  <DeleteButton lang={lang} onDelete={() => setProgress((current) => withoutNote(current, note.id))} />
                </li>
              ))}
            </ol>
          </section>
        )
      })}
      <section className="journal-group">
        <h2>{t(lang, jr.freeNote)}</h2>
        <ReflectionBox draftKey="free" prompt={jr.freePrompt} lang={lang} progress={progress} setProgress={setProgress} />
      </section>
      {whys.length > 0 && (
        <section className="journal-group">
          <h2>{t(lang, jr.challengeWhys)}</h2>
          <ul className="note-list">
            {whys.map((run) => {
              const challenge = findChallenge(run.id)
              return (
                <li key={`${run.id}-${run.startedAt}`} className="note">
                  <span className="note-meta">
                    {formatDate(run.finishedAt ?? run.startedAt, lang)}
                    {challenge && (
                      <>
                        {' · '}
                        <a href={href.challenge(challenge.id)}>{t(lang, challenge.title)}</a>
                      </>
                    )}
                  </span>
                  {run.why?.trim() && (
                    <p>
                      <span className="label">{t(lang, jr.before)}</span> {run.why}
                    </p>
                  )}
                  {run.finalWhy?.trim() && (
                    <p>
                      <span className="label">{t(lang, jr.after)}</span> {run.finalWhy}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
