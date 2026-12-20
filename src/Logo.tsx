import { useId } from 'react'

/*
 * The logo: a small classical temple — a pediment on four columns over three
 * steps. Philosophy as a building you walk into. Drawn in gold, no background,
 * so it sits on the dark sidebar and top bar as the mockup shows.
 * Static copies (with a dark tile for icons) live in public/favicon.svg,
 * public/brand/ and the PNG app icons.
 */

/** The temple's shapes in a 64×64 box (the static icon files repeat them). */
const TEMPLE = {
  pediment: 'M5 21.2 32 6.6l27 14.6zM13.6 18.7 32 8.9l18.4 9.8z',
  beams: [
    [5, 22.6, 54, 3.6],
    [7.5, 27.3, 49, 1.7],
  ],
  columns: [14.2, 25.4, 38.6, 49.8],
  steps: [
    [5, 50.3, 54, 2.7],
    [2.5, 54.1, 59, 3.2],
  ],
} as const

function TempleShapes({ fill, flutes = false, shade = '#120f0b' }: { fill: string; flutes?: boolean; shade?: string }) {
  return (
    <g fill={fill}>
      <path d={TEMPLE.pediment} fillRule="evenodd" />
      {TEMPLE.beams.map(([x, y, w, h]) => (
        <rect key={y} x={x} y={y} width={w} height={h} rx=".5" />
      ))}
      {TEMPLE.columns.map((c) => (
        <g key={c}>
          <rect x={c - 4.3} y={30.2} width={8.6} height={2.1} rx=".5" />
          <rect x={c - 2.8} y={32.6} width={5.6} height={14.9} />
          <rect x={c - 4.3} y={47.6} width={8.6} height={1.9} rx=".5" />
          {flutes && <path d={`M${c - 0.95} 33.6v12.9M${c + 0.95} 33.6v12.9`} stroke={shade} strokeWidth=".7" opacity=".55" />}
        </g>
      ))}
      {TEMPLE.steps.map(([x, y, w, h]) => (
        <rect key={y} x={x} y={y} width={w} height={h} rx=".5" />
      ))}
    </g>
  )
}

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={`logo-mark${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="6" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f5dfa6" />
          <stop offset=".55" stopColor="#d6ad66" />
          <stop offset="1" stopColor="#a87d3f" />
        </linearGradient>
      </defs>
      <TempleShapes fill={`url(#${id}-gold)`} flutes={size >= 40} />
    </svg>
  )
}
