import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ch, home, sn, t } from './copy'
import { href } from './router'
import type { Lang } from './types'

/*
 * Play (Sına) — one section, three independent experiences, each on its own page:
 *   Fikrimə meydan oxu   #/play/challenge     (one challenge: #/play/challenge/<id>)
 *   Hekayə               #/play/stories       (the story itself: #/play/story)
 *   Düşüncə təcrübələri  #/play/experiments
 * Front pages show the tab's title and the tabs, like Learn; pages inside an experience show the compact tabs only.
 */

export type PlayTab = 'challenge' | 'story' | 'experiments'

function TabIcon({ tab }: { tab: PlayTab }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (tab === 'challenge')
    return (
      <svg {...common}>
        <path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6z" />
      </svg>
    )
  if (tab === 'story')
    return (
      <svg {...common}>
        <path d="M12 6.5C9.6 5 6.6 4.6 3.5 5v13.5c3.1-.4 6.1 0 8.5 1.5 2.4-1.5 5.4-1.9 8.5-1.5V5c-3.1-.4-6.1 0-8.5 1.5zM12 6.5V20" />
      </svg>
    )
  return (
    <svg {...common}>
      <path d="M9.5 3h5M10 3v5.5L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 8.5V3" />
      <path d="M7.4 14.5h9.2" />
    </svg>
  )
}

/** “Start again” in two steps: the first press asks, the second restarts. */
export function RestartButton({ lang, onRestart }: { lang: Lang; onRestart: () => void }) {
  const [sure, setSure] = useState(false)
  return (
    <button
      type="button"
      className={`ghost small-btn restart${sure ? ' sure' : ''}`}
      onClick={() => {
        if (!sure) return setSure(true)
        setSure(false)
        onRestart()
      }}
      onBlur={() => setSure(false)}
    >
      {t(lang, sure ? home.restartSure : home.restart)}
    </button>
  )
}

/** The three tabs; `restart` adds the two-step “start again” button used inside the story and the experiments. */
export function PlayNav({
  lang,
  active,
  compact = false,
  restart,
}: {
  lang: Lang
  active: PlayTab
  compact?: boolean
  restart?: { onRestart: () => void }
}) {
  const items: { tab: PlayTab; to: string; label: string }[] = [
    { tab: 'challenge', to: href.challenges, label: t(lang, ch.title) },
    { tab: 'story', to: href.stories, label: t(lang, home.story) },
    { tab: 'experiments', to: href.experiments, label: t(lang, home.experiments) },
  ]
  return (
    <div className={`sina-nav${compact ? ' compact' : ''}`}>
      <nav className="sina-tabs" aria-label={t(lang, sn.tabs)}>
        {items.map((item) => (
          <a key={item.tab} href={item.to} className={item.tab === active ? 'on' : ''} aria-current={item.tab === active ? 'page' : undefined}>
            <TabIcon tab={item.tab} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      {restart && <RestartButton lang={lang} onRestart={restart.onRestart} />}
    </div>
  )
}

/**
 * A tab's front page, built like the Learn pages: the tab's own name as the title, then the
 * three tabs as a plain underlined row (the same .tabs row Learn uses), then the content.
 */
export function PlayFront({ lang, active, title, children }: { lang: Lang; active: PlayTab; title: string; children: ReactNode }) {
  const items: { tab: PlayTab; to: string; label: string }[] = [
    { tab: 'challenge', to: href.challenges, label: t(lang, ch.title) },
    { tab: 'story', to: href.stories, label: t(lang, home.story) },
    { tab: 'experiments', to: href.experiments, label: t(lang, home.experiments) },
  ]
  // on a narrow screen the row scrolls: keep the current tab in view
  const row = useRef<HTMLElement>(null)
  useEffect(() => {
    const nav = row.current
    const on = nav?.querySelector<HTMLElement>('a.on')
    if (nav && on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2
  }, [active])
  return (
    <section className={`sina sina-${active}`}>
      <header className="lib-head sina-lib-head">
        <h1>{title}</h1>
      </header>
      <nav className="tabs sina-front-tabs" ref={row} aria-label={t(lang, sn.tabs)}>
        {items.map((item) => (
          <a key={item.tab} href={item.to} className={item.tab === active ? 'on' : ''} aria-current={item.tab === active ? 'page' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      {children}
    </section>
  )
}
