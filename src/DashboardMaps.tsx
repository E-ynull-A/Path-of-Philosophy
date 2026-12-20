import { db, t } from './copy'
import { libSchools, philosophers } from './libraryData'
import { href } from './router'
import type { Lang } from './types'

/*
 * The philosophy universe (#/universe). Real data, real links; the picture
 * behind it (public/photos/dash/universe.webp) is only atmosphere.
 */

// ───────────────────────────────────────── the philosophy universe

/** Long school names break into two lines at the space nearest the middle. */
function lines(name: string): string[] {
  if (name.length <= 18) return [name]
  const mid = name.length / 2
  let cut = -1
  for (let i = 0; i < name.length; i++) if (name[i] === ' ' && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i
  return cut < 0 ? [name] : [name.slice(0, cut), name.slice(cut + 1)]
}

const W = 720
const H = 380
const CX = W / 2
const CY = H / 2 + 6

/**
 * Ten schools on a ring around one centre; each philosopher a small star near
 * the first school they belong to, with faint threads to any other school.
 * Schools are links. Opened schools and philosophers glow gold.
 */
export function UniverseMap({ lang, seen }: { lang: Lang; seen: Set<string> }) {
  const n = libSchools.length
  const pos = new Map(
    libSchools.map((school, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2
      return [school.id, { a, x: CX + Math.cos(a) * 248, y: CY + Math.sin(a) * 128 }]
    }),
  )
  // place each philosopher in a small fan beyond their first school
  const groups = new Map<string, string[]>()
  for (const person of philosophers) {
    const first = person.schools.find((id) => pos.has(id))
    if (first) groups.set(first, [...(groups.get(first) ?? []), person.id])
  }
  const stars = philosophers.flatMap((person) => {
    const first = person.schools.find((id) => pos.has(id))
    if (!first) return []
    const p = pos.get(first)!
    const group = groups.get(first)!
    const k = group.indexOf(person.id)
    const spread = (k - (group.length - 1) / 2) * 0.24
    // inward, towards the centre, so the school's label outside stays clear
    const a = p.a + Math.PI + spread
    const r = 30 + (k % 2) * 10
    return [{ id: person.id, name: person.name, x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * 0.7, schools: person.schools }]
  })
  const opened = libSchools.filter((s) => seen.has(`school:${s.id}`)).length
  const met = philosophers.filter((p) => seen.has(`person:${p.id}`)).length

  return (
    <figure className="universe">
      <svg viewBox={`-90 0 ${W + 180} ${H}`} className="universe-svg" role="group" aria-label={t(lang, db.universeTitle)}>
        <ellipse cx={CX} cy={CY} rx={248} ry={128} className="u-orbit" />
        <ellipse cx={CX} cy={CY} rx={150} ry={76} className="u-orbit faint" />
        {libSchools.map((school) => {
          const p = pos.get(school.id)!
          return <line key={school.id} x1={CX} y1={CY} x2={p.x} y2={p.y} className="u-ray" />
        })}
        {stars.map((star) =>
          star.schools
            .filter((id) => pos.has(id))
            .map((id) => {
              const p = pos.get(id)!
              return <line key={`${star.id}-${id}`} x1={star.x} y1={star.y} x2={p.x} y2={p.y} className="u-thread" />
            }),
        )}
        {stars.map((star) => (
          <circle key={star.id} cx={star.x} cy={star.y} r={seen.has(`person:${star.id}`) ? 3.4 : 2.4} className={`u-star${seen.has(`person:${star.id}`) ? ' on' : ''}`}>
            <title>{star.name[lang]}</title>
          </circle>
        ))}
        <circle cx={CX} cy={CY} r={22} className="u-core" />
        <text x={CX} y={CY + 5} className="u-core-label" aria-hidden="true">
          ?
        </text>
        {libSchools.map((school) => {
          const p = pos.get(school.id)!
          const count = philosophers.filter((person) => person.schools.includes(school.id)).length
          const on = seen.has(`school:${school.id}`)
          const right = Math.cos(p.a) > 0.25
          const left = Math.cos(p.a) < -0.25
          const below = Math.sin(p.a) > 0
          return (
            <a key={school.id} href={href.school(school.id)} className={`u-school${on ? ' on' : ''}`}>
              <circle cx={p.x} cy={p.y} r={7 + Math.min(count, 8)} className="u-node" />
              <text
                x={p.x + (right ? 20 : left ? -20 : 0)}
                y={p.y + (right || left ? 4 : below ? 30 : -22)}
                textAnchor={right ? 'start' : left ? 'end' : 'middle'}
                className="u-label"
              >
                {lines(school.name[lang]).map((line, i, all) => (
                  <tspan key={i} x={p.x + (right ? 20 : left ? -20 : 0)} dy={i === 0 ? (right || left ? -(all.length - 1) * 8 : below ? 0 : -(all.length - 1) * 16) : 16}>
                    {line}
                  </tspan>
                ))}
              </text>
            </a>
          )
        })}
      </svg>
      <figcaption className="universe-caption">{t(lang, db.universeCount(opened, libSchools.length, met, philosophers.length))}</figcaption>
      {/* the same ten schools as plain links — readable on narrow screens */}
      <ul className="universe-list">
        {libSchools.map((school) => (
          <li key={school.id}>
            <a href={href.school(school.id)} className={seen.has(`school:${school.id}`) ? 'on' : ''}>
              {school.name[lang]}
            </a>
          </li>
        ))}
      </ul>
    </figure>
  )
}
