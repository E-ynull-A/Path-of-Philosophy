import { db, t } from './copy'
import { withoutRecent, withSavedToggled, type Progress } from './progress'
import { sinaArt } from './sinaArt'
import type { Lang } from './types'
import { useCatalog } from './useCatalog'

type SetProgress = (update: (progress: Progress) => Progress) => void

const locale = (lang: Lang) => (lang === 'az' ? 'az-Latn-AZ' : 'en-GB')

function when(at: number, lang: Lang) {
  return new Date(at).toLocaleDateString(locale(lang), { day: 'numeric', month: 'long' })
}

// Short month names written out: browsers without Azerbaijani data print "M11" for month: 'short'.
const MONTHS = {
  az: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

function whenShort(at: number, lang: Lang) {
  const date = new Date(at)
  return `${date.getDate()} ${MONTHS[lang][date.getMonth()]}`
}

/** The engraved corner of the frame; turned for each corner by CSS. */
function FrameCorner({ className }: { className: string }) {
  return (
    <svg className={`pl-corner ${className}`} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M1 39V12A11 11 0 0 1 12 1h27" />
      <path d="M6 39V15A9 9 0 0 1 15 6h24" />
      <path d="M1 30h5M30 1v5" />
    </svg>
  )
}

/** #/saved and #/recent — the learner's own lists, kept in this browser. */
export default function PersonalList({
  kind,
  lang,
  progress,
  setProgress,
}: {
  kind: 'saved' | 'recent'
  lang: Lang
  progress: Progress
  setProgress: SetProgress
}) {
  const catalog = useCatalog()
  const stamps = (kind === 'saved' ? progress.saved : progress.recent) ?? []
  const rows = catalog
    ? stamps.flatMap((stamp) => {
        const item = catalog.resolve(stamp.key)
        return item ? [{ item, at: stamp.at }] : []
      })
    : []
  return (
    <div className="personal-list pl-frame">
      {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
        <FrameCorner key={corner} className={`pl-${corner}`} />
      ))}
      <header className="pl-head">
        <img className="pl-art" src={sinaArt.recentAcropolis} alt="" decoding="async" aria-hidden="true" />
        <h1>{t(lang, kind === 'saved' ? db.saved : db.recent)}</h1>
        <span className="pl-rule" aria-hidden="true" />
      </header>
      {!stamps.length ? (
        <p className="dash-empty">{t(lang, kind === 'saved' ? db.savedEmpty : db.recentEmpty)}</p>
      ) : !catalog ? (
        <p className="dash-empty" aria-busy="true">
          …
        </p>
      ) : (
        <ol className="plist">
          {rows.map(({ item, at }, index) => (
            <li key={item.key}>
              <a href={item.href}>
                <span className="plist-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="plist-text">
                  <span className="stamp-type">{t(lang, db.types[item.type])}</span>
                  <span className="plist-title">{item.title[lang]}</span>
                </span>
                <time className="plist-when" dateTime={new Date(at).toISOString()} title={when(at, lang)}>
                  {whenShort(at, lang)}
                </time>
                <svg className="plist-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </a>
              {kind === 'saved' && (
                <button type="button" className="text-btn plist-remove" onClick={() => setProgress((p) => withSavedToggled(p, item.key))}>
                  {t(lang, db.remove)}
                  <span className="sr-only">: {item.title[lang]}</span>
                </button>
              )}
            </li>
          ))}
        </ol>
      )}
      <footer className="pl-foot">
        <p>{t(lang, db.listsPrivate)}</p>
        {kind === 'recent' && stamps.length > 0 && (
          <button type="button" className="ghost small-btn" onClick={() => setProgress(withoutRecent)}>
            {t(lang, db.clearRecent)}
          </button>
        )}
      </footer>
    </div>
  )
}
