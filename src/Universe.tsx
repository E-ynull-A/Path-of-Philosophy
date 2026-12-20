import type { CSSProperties } from 'react'
import { db, t } from './copy'
import { UniverseMap } from './DashboardMaps'
import { absolute } from './assetUrl'
import type { Progress } from './progress'
import type { Lang } from './types'

/** #/universe — the ten schools and their philosophers, drawn as a sky. Opened pages glow gold. */
export default function UniversePage({ lang, progress }: { lang: Lang; progress: Progress }) {
  return (
    <div className="universe-page">
      <h1>{t(lang, db.universeTitle)}</h1>
      <p className="lede-sm">{t(lang, db.universeText)}</p>
      <section className="universe-sky" style={{ '--art': `url("${absolute('photos/dash/universe.webp')}")` } as CSSProperties}>
        <UniverseMap lang={lang} seen={new Set(progress.seen ?? [])} />
      </section>
    </div>
  )
}
