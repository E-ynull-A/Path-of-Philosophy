import { Art } from './art'
import { sn, t } from './copy'
import { RestartButton } from './PlaySection'
import { href } from './router'
import { scenes } from './story'
import type { GameState, Lang, Scene } from './types'

const STEPS = [1, 2, 3, 4, 5, 6, 7]
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

type Chapter = { step: number; state: 'read' | 'here' | 'ahead'; scene?: Scene }

/** The seven chapters as this reader has met them: which scene they saw in each, and where they are now. */
function chaptersOf(game: GameState | undefined): Chapter[] {
  const visited = new Set<string>()
  if (game) {
    for (const past of game.history) visited.add(past.sceneId)
    for (const entry of game.journal) visited.add(entry.sceneId)
    visited.add(game.sceneId)
  }
  const current = game ? scenes.find((scene) => scene.id === game.sceneId) : undefined
  const ended = game?.sceneId === 'ending'
  return STEPS.map((step) => {
    const options = scenes.filter((scene) => scene.step === step)
    const seen = options.find((scene) => visited.has(scene.id))
    if (current?.step === step) return { step, state: 'here', scene: current }
    if (seen && (ended || (current?.step ?? 0) > step)) return { step, state: 'read', scene: seen }
    // a chapter with one possible scene can be named in advance; a branching one cannot
    return { step, state: 'ahead', scene: options.length === 1 ? options[0] : undefined }
  })
}

/** “III · Ofis” → “Ofis” */
function chapterName(scene: Scene, lang: Lang) {
  return t(lang, scene.chapter).split(' · ').slice(1).join(' · ') || t(lang, scene.title)
}

/** Play › Story, front page: an intro band, the story as a book spread, then its seven chapters. */
export function StoryShelf({
  lang,
  game,
  at,
  onRestart,
}: {
  lang: Lang
  game: GameState | undefined
  at: { done: boolean; line: string; fraction: number } | null
  onRestart: () => void
}) {
  const chapters = chaptersOf(at ? game : undefined)
  return (
    <div className="st-shelf">
      <article className="st-feature">
        <a className="st-cover" href={href.story} tabIndex={-1} aria-hidden="true">
          <Art name="morning" />
        </a>
        <div className="st-body">
          <p className="st-eyebrow">{t(lang, sn.stEyebrow)}</p>
          <h2>{t(lang, sn.stTitle)}</h2>
          <p className="st-intro">{t(lang, sn.stIntro)}</p>
          <p className="st-shape">{t(lang, sn.stTheme)}</p>
          {at && !at.done && (
            <div className="st-progress">
              <span>{at.line}</span>
              <span className="st-bar" aria-hidden="true">
                <span style={{ width: `${Math.min(at.fraction, 1) * 100}%` }} />
              </span>
            </div>
          )}
          {at?.done && <p className="st-progress done">✓ {t(lang, sn.stFinished)}</p>}
          <div className="st-actions">
            <a className="st-cta" href={href.story}>
              {t(lang, !at ? sn.stRead : at.done ? sn.stResult : sn.stContinue)} <span aria-hidden="true">→</span>
            </a>
            {at && <RestartButton lang={lang} onRestart={onRestart} />}
          </div>
        </div>
      </article>

      <section className="st-chapters" aria-labelledby="st-chapters-title">
        <h2 id="st-chapters-title">{t(lang, sn.stChapters)}</h2>
        <ol>
          {chapters.map((chapter) => (
            <li key={chapter.step} className={`st-ch is-${chapter.state}${chapter.scene ? '' : ' open-end'}`} aria-current={chapter.state === 'here' ? 'step' : undefined}>
              <span className="st-ch-art" aria-hidden="true">
                {chapter.scene?.image && chapter.state !== 'ahead' ? <Art name={chapter.scene.image} /> : <span className="st-ch-blank">{ROMAN[chapter.step - 1]}</span>}
              </span>
              <span className="st-ch-num">{ROMAN[chapter.step - 1]}</span>
              <strong>{chapter.scene ? chapterName(chapter.scene, lang) : t(lang, sn.stChDepends)}</strong>
              <span className="st-ch-state">{t(lang, chapter.state === 'read' ? sn.stChRead : chapter.state === 'here' ? sn.stChHere : sn.stChAhead)}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
