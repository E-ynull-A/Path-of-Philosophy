import type { CSSProperties } from 'react'
import type { BackdropSpec } from './backdrops'

/*
 * The decorative picture behind a section (see backdrops.ts). Rendered once,
 * behind the page; keyed by picture + treatment so moving to another section
 * fades the new picture in. Hidden from assistive technology.
 */
/** A page-relative path made absolute (see backdrops.ts). */
function absolute(path: string): string {
  try {
    return new URL(path, document.baseURI).href
  } catch {
    return path
  }
}

export function Backdrop({ spec }: { spec: BackdropSpec }) {
  const style = {
    '--bd-lg': `url("${absolute(spec.lg)}")`,
    '--bd-sm': `url("${absolute(spec.sm)}")`,
    '--bd-pos': spec.pos,
    '--bd-pos-sm': spec.posSm,
    '--bd-glow': spec.glow,
  } as CSSProperties
  return (
    <div
      className={`backdrop bd-${spec.treatment} bd-${spec.key}${spec.bright ? ' bd-bright' : ''}`}
      style={style}
      aria-hidden="true"
    >
      <div className="backdrop-img" />
    </div>
  )
}
