import { Art } from './art'
import { sn, t } from './copy'
import { experimentNotes } from './experimentNotes'
import { problemMetas } from './problems'
import { href } from './router'
import type { GameState, Lang, Scene } from './types'

/** Play › Thought experiments, front page: your progress (once there is some), then the experiments as a wall of pictures. */
export function ExperimentsShelf({ lang, scene, game, onPick }: { lang: Lang; scene: Scene; game: GameState; onPick: (choiceId: string) => void }) {
  const solved = new Set(game.solvedProblems)
  const finish = scene.choices.find((choice) => choice.id === 'problems-finish')
  return (
    <div className="ex-shelf">
      {/* no intro text: only how far you have come, once you have solved one */}
      {solved.size > 0 && (
        <header className="ex-band">
          <div className="ex-band-text">
            <div className="ex-progress">
              <span>{t(lang, sn.exSeen(solved.size, problemMetas.length))}</span>
              <span className="ex-bar" aria-hidden="true">
                <span style={{ width: `${(solved.size / problemMetas.length) * 100}%` }} />
              </span>
            </div>
          </div>
        </header>
      )}

      <ul className="ex-wall">
        {problemMetas.map((meta) => {
          const done = solved.has(meta.id)
          const field = experimentNotes[meta.id]?.field
          const inner = (
            <>
              <Art name={meta.id} className="ex-art" />
              <span className="ex-body">
                {field && <span className="ex-field">{t(lang, field)}</span>}
                <strong>{t(lang, meta.title)}</strong>
                <span className="ex-teaser">{t(lang, meta.teaser)}</span>
                <span className="ex-go">
                  {done ? (
                    <>
                      <span aria-hidden="true">✓</span> {t(lang, sn.exDone)} · {t(lang, sn.exNotes)} <span aria-hidden="true">→</span>
                    </>
                  ) : (
                    <>
                      {t(lang, sn.exBegin)} <span aria-hidden="true">→</span>
                    </>
                  )}
                </span>
              </span>
            </>
          )
          return (
            <li key={meta.id}>
              {done ? (
                <a className="ex-card card-problem done" href={href.experiment(meta.id)}>
                  {inner}
                </a>
              ) : (
                <button type="button" className="ex-card card-problem" onClick={() => onPick(`open-${meta.id}`)}>
                  {inner}
                </button>
              )}
            </li>
          )
        })}
      </ul>
      {finish && (
        <div className="ex-finish">
          <button type="button" className="ghost finish" onClick={() => onPick(finish.id)}>
            {t(lang, finish.text)}
          </button>
        </div>
      )}
    </div>
  )
}
