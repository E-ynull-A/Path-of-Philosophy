import type { ReactNode } from 'react'

/*
 * One icon family for the app shell and the dashboard: 24×24, outlined,
 * 1.5px gold strokes (colour from currentColor).
 */

const glyphs: Record<string, ReactNode> = {
  home: <path d="M3.5 11 12 4l8.5 7M6 9.5V20h4.5v-5.5h3V20H18V9.5" />,
  questions: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.4v.6M12 16.8h.01" />
    </>
  ),
  learn: <path d="M3 6.2c3-1.3 6-1.2 9 .8v12.5c-3-2-6-2.1-9-.8zM21 6.2c-3-1.3-6-1.2-9 .8v12.5c3-2 6-2.1 9-.8z" />,
  timeline: (
    <>
      <path d="M12 3v18" />
      <circle cx="12" cy="7" r="2.2" />
      <circle cx="12" cy="17" r="2.2" />
      <path d="M14.2 7H18M9.8 17H6" />
    </>
  ),
  universe: (
    <>
      <circle cx="6" cy="17.5" r="2.2" />
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="18.5" cy="15" r="2.2" />
      <path d="m7 15.5 4-8M13 7.5l4.4 5.6M8.2 17.2l8.1-1.7" />
    </>
  ),
  reasoning: <path d="M12 4v16M8 20h8M5 8h14M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z" />,
  play: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01" strokeWidth="2.6" />
    </>
  ),
  experiments: <path d="M9 3h6M10 3v6l-5 9a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 18l-5-9V3M7.5 14h9" />,
  journal: <path d="M20 4C13.5 5 8.6 9.6 6.6 16.6L5 20l3.3-1.7C15.2 16.3 19.6 11 20 4zM9.3 14.7l4.6-4.6" />,
  glossary: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="m9.4 15.5 2.6-7 2.6 7M10.3 13.2h3.4" />
    </>
  ),
  saved: <path d="M7 3.5h10v17l-5-4-5 4z" />,
  recent: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  // card icons
  daily: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.4v.6M12 16.8h.01" />
    </>
  ),
  bars: <path d="M4 20h16M6.5 20v-5M10.5 20V10M14.5 20v-7M18.5 20V5" />,
  spark: <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  pen: <path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19zM14.5 6.5l3 3" />,
  people: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14.6c1.6.6 2.6 2 3 4.4" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8 12.3 2.7 2.7L16.2 9.4" />
    </>
  ),
  play2: <path d="M8 5.5v13l10.5-6.5z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  expand: <path d="M4 6h10M4 12h16M4 18h10M16 8l3 4-3 4" />,
  focus: (
    <>
      <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  fold: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M9 4.5v15M15.5 9.5 13 12l2.5 2.5" />
    </>
  ),
  unfold: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M9 4.5v15M13 9.5l2.5 2.5-2.5 2.5" />
    </>
  ),
}

export function Glyph({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="dash-glyph">
      {glyphs[name]}
    </svg>
  )
}

