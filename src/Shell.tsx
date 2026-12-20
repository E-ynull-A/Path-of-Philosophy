import { AccountMenu } from './AccountMenu'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { absolute } from './assetUrl'
import { db, t } from './copy'
import { Glyph } from './Glyph'
import { LogoMark } from './Logo'
import { activeNav, focusCapable, navGroups, type NavActive } from './navigation'
import { href, type Route } from './router'
import { SearchButton } from './SearchOverlay'
import type { Lang } from './types'

/*
 * The app shell: one sidebar, one top bar, on every page.
 *  - wide screens (≥1200px): the full sidebar, always there;
 *  - tablets (901–1199px): an icon rail; its ☰ opens the full menu over the page;
 *  - phones (≤900px): no rail; ☰ in the top bar opens the same menu as a drawer.
 * Reading and playing pages offer focus mode: the sidebar steps aside, ☰ and
 * the logo stay in the top bar; on screens with a sidebar ☰ leaves focus mode. Toggling it only changes classes, so the page
 * underneath (a story scene, a half-written answer) is never re-mounted.
 */

const UI_KEY = 'path-of-philosophy:ui:v1'

/** Wider than a phone: the page has a sidebar (or rail) when not in focus mode. */
function hasSidebar(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 901px)').matches
}

type UiPrefs = { focus: boolean; collapsed: boolean }

function readUi(): UiPrefs {
  try {
    const raw = JSON.parse(localStorage.getItem(UI_KEY) || '{}')
    return { focus: raw.focus === true, collapsed: raw.collapsed === true }
  } catch {
    return { focus: false, collapsed: false }
  }
}

function saveUi(patch: Partial<UiPrefs>) {
  try {
    localStorage.setItem(UI_KEY, JSON.stringify({ ...readUi(), ...patch }))
  } catch {
    // private mode / storage off: the choice still holds for this visit
  }
}

/**
 * One key per *page*: opening a thinker's panel in the philosopher atlas keeps
 * you on the same page, so it is not a page change.
 */
function pageKey(route: Route): string {
  if (route.view === 'learn' && route.tab === 'people') return 'learn:people'
  return JSON.stringify(route)
}

/**
 * A hash change re-renders the page but, unlike a real page load, says nothing to
 * a screen reader and leaves focus on the link that was used. So on each new page:
 *  - the tab title names the page (from its <h1>), and
 *  - focus moves to that <h1> (or to <main>), where reading starts.
 * The first page of a visit keeps the browser's own behaviour (focus at the top).
 */
function usePageChange(route: Route, lang: Lang) {
  const key = pageKey(route)
  const lastKey = useRef<string | null>(null)
  useEffect(() => {
    const moved = lastKey.current !== null && lastKey.current !== key
    lastKey.current = key
    const site = db.wordmark[lang].join(' ')
    let frame = 0
    let tries = 0
    // if the reader has already moved on (tabbed, clicked) by the time the page settles, leave focus alone
    const before = document.activeElement
    const settle = () => {
      const main = document.getElementById('main')
      const h1 = main?.querySelector<HTMLElement>('h1') ?? null
      // pages loaded on demand render their heading a few frames later
      if (!h1 && tries++ < 40) {
        frame = requestAnimationFrame(settle)
        return
      }
      const name = h1?.textContent?.replace(/\s+/g, ' ').trim()
      document.title = route.view === 'home' || !name ? `${site} · ${lang === 'az' ? 'Path of Philosophy' : 'Fəlsəfə Yolu'}` : `${name} · ${site}`
      if (!moved || !main) return
      if (document.activeElement !== before && document.activeElement !== document.body) return
      const target = h1 && h1.getClientRects().length > 0 ? h1 : main
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1')
        target.setAttribute('data-route-focus', '')
      }
      target.focus({ preventScroll: true })
    }
    frame = requestAnimationFrame(settle)
    return () => cancelAnimationFrame(frame)
    // route is read through its key; lang re-titles the tab
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lang])
}

/** Sticky top bar: gets a background once the page scrolls; on phones it tucks away while reading down. */
function useTopbar() {
  const [bar, setBar] = useState({ scrolled: false, hidden: false })
  useEffect(() => {
    let last = window.scrollY
    let queued = false
    const update = () => {
      queued = false
      const y = window.scrollY
      const down = y > last + 6
      const up = y < last - 6
      if (down || up) last = y
      setBar((current) => {
        const scrolled = y > 8
        const hidden = y > 160 && (down ? true : up ? false : current.hidden)
        return current.scrolled === scrolled && current.hidden === hidden ? current : { scrolled, hidden }
      })
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return bar
}

function Brand({ lang }: { lang: Lang }) {
  const [a, b] = db.wordmark[lang]
  return (
    <a className="shell-brand" href={href.home} aria-label={`${a} ${b}`}>
      <LogoMark size={42} />
      <span className="shell-wordmark" aria-hidden="true">
        <span>{a}</span>
        <span>{b}</span>
      </span>
    </a>
  )
}

/**
 * The grouped links — the same in the sidebar, the rail and the drawer.
 * Learn and Play show their children only while that section is open.
 */
function NavList({ lang, active, onNavigate }: { lang: Lang; active: NavActive; onNavigate?: () => void }) {
  const suffix = onNavigate ? '-d' : ''
  return (
    <nav className="shell-nav" aria-label={t(lang, db.navGlobal)}>
      {navGroups.map((group) => (
        <div className={`nav-group nav-${group.id}`} key={group.id}>
          <p className="nav-group-label" id={`nav-${group.id}${suffix}`}>
            {t(lang, group.label)}
          </p>
          <ul aria-labelledby={`nav-${group.id}${suffix}`}>
            {group.items.map((item) => {
              const inside = item.id === active.parent
              // the parent is "the page" only when no child is; otherwise it marks where the page is
              const current = inside ? (item.children && active.child ? 'true' : 'page') : undefined
              const label = t(lang, item.label)
              const open = inside && !!item.children
              return (
                <li key={item.id} className={open ? 'nav-open' : undefined}>
                  <a
                    href={item.href}
                    className={inside ? (current === 'page' ? 'on' : 'on parent') : ''}
                    aria-current={current}
                    aria-expanded={item.children ? open : undefined}
                    title={label}
                    onClick={onNavigate}
                  >
                    <Glyph name={item.id} size={21} />
                    <span className="nav-label">{label}</span>
                  </a>
                  {open && (
                    <ul className="nav-children" aria-label={label}>
                      {item.children!.map((child) => {
                        const on = child.id === active.child
                        return (
                          <li key={child.id}>
                            <a href={child.href} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined} onClick={onNavigate}>
                              {t(lang, child.label)}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function NavDrawer({ lang, active, onClose }: { lang: Lang; active: NavActive; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    // start on the current page's link, so the menu opens "where you are"
    const current = panel.current?.querySelector<HTMLElement>('a[aria-current="page"]')
    const first = current ?? panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
      if (event.key === 'Tab' && panel.current) {
        const focusable = [...panel.current.querySelectorAll<HTMLElement>('a, button')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
      before?.focus?.()
    }
  }, [onClose])
  return (
    <div className="shell-drawer-scrim" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="shell-drawer" role="dialog" aria-modal="true" aria-label={t(lang, db.menu)} ref={panel}>
        <div className="shell-drawer-head">
          <Brand lang={lang} />
          <button type="button" className="shell-icon-btn" onClick={onClose} aria-label={t(lang, db.closeMenu)}>
            <Glyph name="close" size={20} />
          </button>
        </div>
        <NavList lang={lang} active={active} onNavigate={onClose} />
      </div>
    </div>
  )
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  return (
    <div className="lang" role="group" aria-label="Language">
      {(['az', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? 'on' : ''}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          // each code is read in its own language's voice
          lang={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Shell({
  lang,
  setLang,
  route,
  onSearch,
  children,
}: {
  lang: Lang
  setLang: (lang: Lang) => void
  route: Route
  onSearch: () => void
  children: ReactNode
}) {
  const [drawer, setDrawer] = useState(false)
  const [focusPref, setFocusPref] = useState(() => readUi().focus)
  const [collapsed, setCollapsed] = useState(() => readUi().collapsed)
  const bar = useTopbar()
  usePageChange(route, lang)
  const active = activeNav(route)
  const capable = focusCapable(route)
  const focusing = capable && focusPref

  function toggleFocus() {
    setFocusPref((on) => {
      saveUi({ focus: !on })
      return !on
    })
  }

  function toggleCollapsed() {
    setCollapsed((on) => {
      saveUi({ collapsed: !on })
      return !on
    })
  }

  return (
    <div className={`shell${route.view === 'home' ? ' shell-home' : ''}${focusing ? ' focusing' : ''}${collapsed ? ' collapsed' : ''}`}>
      {/* first stop for keyboard users; a plain #main link would be read as a route by the hash router */}
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        {t(lang, db.skipToContent)}
      </a>
      <aside className="shell-side" aria-label={t(lang, db.menu)}>
        <Brand lang={lang} />
        <button
          type="button"
          className="shell-icon-btn shell-rail-btn"
          onClick={() => setDrawer(true)}
          aria-label={t(lang, db.railExpand)}
          aria-haspopup="dialog"
          title={t(lang, db.railExpand)}
        >
          <Glyph name="expand" size={20} />
        </button>
        <NavList lang={lang} active={active} />
        <span className="shell-side-art" aria-hidden="true" style={{ '--art': `url("${absolute('photos/dash/hero-sm.webp')}")` } as CSSProperties} />
        {/* wide screens: the sidebar can fold to an icon rail and back */}
        <button
          type="button"
          className="shell-collapse-btn"
          onClick={toggleCollapsed}
          aria-pressed={collapsed}
          aria-label={t(lang, collapsed ? db.navUnfold : db.navFold)}
          title={t(lang, collapsed ? db.navUnfold : db.navFold)}
        >
          <Glyph name={collapsed ? 'unfold' : 'fold'} size={18} />
          <span className="nav-label">{t(lang, db.navFold)}</span>
        </button>
      </aside>

      <div className="shell-main">
        <header className={`topbar shell-top${bar.scrolled ? ' scrolled' : ''}${bar.hidden ? ' tucked' : ''}`}>
          <div className="shell-top-left">
            {/* focus mode on a screen with a sidebar: ☰ simply brings the sidebar back */}
            <button
              type="button"
              className="shell-icon-btn shell-menu-btn"
              onClick={() => (focusing && hasSidebar() ? toggleFocus() : setDrawer(true))}
              aria-label={t(lang, db.menu)}
              aria-haspopup="dialog"
              aria-expanded={drawer}
            >
              <Glyph name="menu" size={22} />
            </button>
            <a className="brand shell-top-brand" href={href.home} aria-label={db.wordmark[lang].join(' ')}>
              <LogoMark size={32} />
            </a>
          </div>
          <SearchButton lang={lang} onOpen={onSearch} wide />
          <div className="top-actions">
            {capable && (
              <button
                type="button"
                className={`focus-btn${focusing ? ' on' : ''}`}
                // the label itself says what a press will do, so no pressed state on top of it
                onClick={toggleFocus}
                title={t(lang, db.focusHint)}
              >
                <Glyph name="focus" size={18} />
                <span className="focus-btn-label">{t(lang, focusing ? db.focusOff : db.focusOn)}</span>
              </button>
            )}
            <AccountMenu lang={lang} />
            <LangSwitch lang={lang} setLang={setLang} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </div>

      {drawer && <NavDrawer lang={lang} active={active} onClose={() => setDrawer(false)} />}
    </div>
  )
}
