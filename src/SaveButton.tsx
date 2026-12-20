import { db, t } from './copy'
import { isSaved, withSavedToggled } from './progress'
import { useProgressStore } from './progressContext'
import type { Lang } from './types'

/** ☆ Save / ★ Saved — keeps a page in "Saved" (this browser only). */
export function SaveButton({ itemKey, lang }: { itemKey: string; lang: Lang }) {
  const store = useProgressStore()
  if (!store) return null
  const on = isSaved(store.progress, itemKey)
  return (
    <button
      type="button"
      className={`save-btn${on ? ' on' : ''}`}
      aria-pressed={on}
      onClick={() => store.setProgress((p) => withSavedToggled(p, itemKey))}
    >
      <span aria-hidden="true">{on ? '★' : '☆'}</span> {t(lang, on ? db.savedOn : db.save)}
    </button>
  )
}
