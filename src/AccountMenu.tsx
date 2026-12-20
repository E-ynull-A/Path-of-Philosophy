import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import {
  consumeSigninFlag,
  deleteAccount,
  getAccountState,
  resolveConflict,
  signInHref,
  signOut,
  subscribeAccount,
} from './account'
import { acct, t } from './copy'
import type { Lang } from './types'

/*
 * The account control in the top bar. Hidden entirely where the site runs
 * without its server. Signed out: one button that explains, then sends the
 * person to Google. Signed in: their initial, sync status, sign out, delete.
 */

function initialOf(name: string, email: string): string {
  return (name.trim() || email).charAt(0).toLocaleUpperCase() || '·'
}

export function AccountMenu({ lang }: { lang: Lang }) {
  const account = useSyncExternalStore(subscribeAccount, getAccountState)
  const [open, setOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const panelId = useId()

  // The result of a sign-in that just came back from Google.
  useEffect(() => {
    if (!account.available) return
    const flag = consumeSigninFlag()
    if (flag && acct.flags[flag]) setToast(t(lang, acct.flags[flag]))
  }, [account.available, lang])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(id)
  }, [toast])

  // Close on a click outside or Escape.
  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(event.target as Node)) close()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function close() {
    setOpen(false)
    setConfirming(false)
  }

  if (!account.available) return null
  const { user } = account

  return (
    <div className="acct" ref={wrap}>
      <button
        type="button"
        className={`acct-btn${user ? ' is-in' : ''}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {user ? (
          <>
            <span className="acct-initial" aria-hidden="true">
              {initialOf(user.name, user.email)}
            </span>
            <span className="sr-only">
              {t(lang, acct.account)}: {user.name || user.email}
            </span>
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8.5" r="3.6" />
              <path d="M4.8 19.5c1.3-3.4 4-5.2 7.2-5.2s5.9 1.8 7.2 5.2" />
            </svg>
            <span className="acct-btn-label">{t(lang, acct.signIn)}</span>
          </>
        )}
      </button>

      {open && (
        <div className="acct-panel" id={panelId} role="dialog" aria-label={t(lang, user ? acct.account : acct.signIn)}>
          {!user ? (
            <>
              <p className="acct-why">{t(lang, acct.why)}</p>
              <a className="acct-google" href={signInHref()}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.3-1.6 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.6-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
                </svg>
                {t(lang, acct.google)}
              </a>
              <p className="acct-small">{t(lang, acct.privacy)}</p>
            </>
          ) : (
            <>
              <div className="acct-who">
                <span className="acct-initial is-big" aria-hidden="true">
                  {initialOf(user.name, user.email)}
                </span>
                <span>
                  {user.name && <strong>{user.name}</strong>}
                  <span className="acct-email">{user.email}</span>
                </span>
              </div>
              {account.status !== 'idle' && (
                <p className={`acct-status is-${account.status}`} role="status">
                  {t(lang, acct.status[account.status])}
                </p>
              )}
              {!confirming ? (
                <div className="acct-actions">
                  <button
                    type="button"
                    className="acct-link"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true)
                      await signOut()
                      setBusy(false)
                      close()
                    }}
                  >
                    {t(lang, acct.signOut)}
                  </button>
                  <button type="button" className="acct-link is-danger" onClick={() => setConfirming(true)}>
                    {t(lang, acct.deleteAccount)}
                  </button>
                </div>
              ) : (
                <div className="acct-confirm">
                  <p>{t(lang, acct.deleteConfirm)}</p>
                  <div className="acct-actions">
                    <button type="button" className="acct-link" onClick={() => setConfirming(false)}>
                      {t(lang, acct.cancel)}
                    </button>
                    <button
                      type="button"
                      className="acct-danger-btn"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true)
                        const ok = await deleteAccount()
                        setBusy(false)
                        setToast(t(lang, ok ? acct.deleted : acct.deleteFailed))
                        if (ok) close()
                      }}
                    >
                      {t(lang, acct.deleteYes)}
                    </button>
                  </div>
                </div>
              )}
              <p className="acct-small">{t(lang, acct.signOutNote)}</p>
            </>
          )}
        </div>
      )}

      {account.conflict && <ConflictDialog lang={lang} updatedAt={account.conflict.updatedAt} />}

      {toast && (
        <p className="acct-toast" role="status">
          {toast}
        </p>
      )}
    </div>
  )
}

// Month names written out: browsers without Azerbaijani locale data print "M12".
const MONTHS = {
  az: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

function formatWhen(at: number, lang: Lang): string {
  const d = new Date(at)
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  return `${d.getDate()} ${MONTHS[lang][d.getMonth()]} ${d.getFullYear()}, ${time}`
}

/** Shown when this browser and the account both hold progress and neither is clearly newer. */
function ConflictDialog({ lang, updatedAt }: { lang: Lang; updatedAt: number }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])
  const date = updatedAt ? formatWhen(updatedAt, lang) : ''
  async function choose(keep: 'device' | 'account') {
    setBusy(true)
    await resolveConflict(keep)
    setBusy(false)
  }
  return (
    <dialog className="acct-dialog" ref={ref} aria-labelledby="acct-conflict-title" onCancel={(event) => event.preventDefault()}>
      <h2 id="acct-conflict-title">{t(lang, acct.conflictTitle)}</h2>
      <p>{t(lang, acct.conflictText)}</p>
      {date && <p className="acct-small">{t(lang, acct.accountChanged(date))}</p>}
      <div className="acct-dialog-actions">
        <button type="button" className="acct-choice" disabled={busy} onClick={() => choose('device')}>
          {t(lang, acct.keepDevice)}
        </button>
        <button type="button" className="acct-choice" disabled={busy} onClick={() => choose('account')}>
          {t(lang, acct.keepAccount)}
        </button>
      </div>
    </dialog>
  )
}
