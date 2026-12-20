import type { ChallengeId } from './challenges/types'

/*
 * Small line drawings for the four challenge cards — one idea each, drawn in
 * the same hand (thin gold strokes, a few dots). Purely decorative: hidden
 * from screen readers. Each has one group (`.m-move`) that shifts slightly
 * when the card is hovered or focused (see design.css §27).
 */

/** Free will: one path that splits into several. */
function Branches() {
  return (
    <svg viewBox="0 0 200 140" className="motif" aria-hidden="true" focusable="false">
      <path className="m-faint" d="M10 120 C 50 120, 70 104, 92 84" />
      <g className="m-move m-fan">
        <path d="M92 84 C 120 60, 140 34, 186 22" />
        <path d="M92 84 C 126 76, 150 70, 190 70" />
        <path d="M92 84 C 122 98, 146 114, 184 122" />
        <circle cx="186" cy="22" r="3.2" className="m-dot" />
        <circle cx="190" cy="70" r="3.2" className="m-dot" />
        <circle cx="184" cy="122" r="3.2" className="m-dot" />
      </g>
      <circle cx="92" cy="84" r="5" className="m-node" />
      <circle cx="10" cy="120" r="2.4" className="m-dot" />
    </svg>
  )
}

/** Sacrifice: a beam that has to tip one way or the other. */
function Balance() {
  return (
    <svg viewBox="0 0 200 140" className="motif" aria-hidden="true" focusable="false">
      <path className="m-faint" d="M100 54 L 100 122 M 74 122 L 126 122" />
      <g className="m-move m-tilt">
        <path d="M30 54 L 170 54" />
        <path className="m-faint" d="M40 54 L 26 92 M 40 54 L 54 92 M 160 54 L 146 92 M 160 54 L 174 92" />
        <path d="M22 92 Q 40 104 58 92" />
        <path d="M142 92 Q 160 104 178 92" />
        <circle cx="40" cy="84" r="3.2" className="m-dot" />
        <circle cx="152" cy="85" r="3.2" className="m-dot" />
        <circle cx="160" cy="84" r="3.2" className="m-dot" />
        <circle cx="168" cy="85" r="3.2" className="m-dot" />
      </g>
      <circle cx="100" cy="54" r="5" className="m-node" />
    </svg>
  )
}

/** Identity: the same outline, layered and a little shifted. */
function Layers() {
  return (
    <svg viewBox="0 0 200 140" className="motif" aria-hidden="true" focusable="false">
      <circle cx="100" cy="70" r="38" className="m-faint" />
      <g className="m-move m-drift-a">
        <circle cx="84" cy="66" r="38" />
      </g>
      <g className="m-move m-drift-b">
        <circle cx="116" cy="74" r="38" className="m-soft" />
      </g>
      <circle cx="100" cy="70" r="5" className="m-node" />
    </svg>
  )
}

/** God: an open horizon and orbits that do not close on the page. */
function Horizon() {
  return (
    <svg viewBox="0 0 200 140" className="motif" aria-hidden="true" focusable="false">
      <path d="M8 112 Q 100 92 192 112" />
      <g className="m-move m-orbit">
        <ellipse cx="100" cy="66" rx="70" ry="22" className="m-faint" />
        <ellipse cx="100" cy="66" rx="44" ry="14" className="m-soft" />
        <circle cx="170" cy="66" r="3" className="m-dot" />
        <circle cx="62" cy="74" r="2.4" className="m-dot" />
      </g>
      <circle cx="100" cy="66" r="5" className="m-node" />
      <circle cx="40" cy="24" r="1.6" className="m-dot" />
      <circle cx="152" cy="18" r="1.6" className="m-dot" />
      <circle cx="178" cy="38" r="1.2" className="m-dot" />
    </svg>
  )
}

export function ChallengeMotif({ id }: { id: ChallengeId }) {
  switch (id) {
    case 'free-will':
      return <Branches />
    case 'harm':
      return <Balance />
    case 'self':
      return <Layers />
    case 'god':
      return <Horizon />
  }
}
