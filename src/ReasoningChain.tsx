import { useLayoutEffect, useRef, useState } from 'react'
import { absolute } from './assetUrl'
import { rz, t } from './copy'
import type { Progress } from './progress'
import { lessonArt, lessonStages } from './reasoningArt'
import { lessons } from './reasoningData'
import { currentLesson, lessonStatus } from './reasoningLogic'
import { href } from './router'
import type { Lang } from './types'

/*
 * The six reasoning lessons as one chain. Each row is a stage (recognise →
 * check → test) holding its two lessons side by side; a short line with a
 * node joins the pair, and a wide curve on the outer side carries the road
 * down to the next row — right side, then left. On phones the cards stack
 * and short lines join them one under another.
 *
 * The lines are measured from the cards as laid out, so they follow every
 * screen size and never run over a card. Cards carry only a picture, a
 * number, a title and an arrow; done and current come from saved answers.
 */

type Box = { left: number; right: number; top: number; bottom: number }
type Link = { key: string; row: string; d: string; node?: [number, number]; walked: boolean }

const NARROW = '(max-width: 720px)'
/** The lessons in reading order, stage by stage. */
const order = lessonStages.flatMap((s) => s.lessons)
const rowOf = (id: string) => lessonStages.find((s) => s.lessons.includes(id))!.id

export function ReasoningChain({ lang, progress }: { lang: Lang; progress: Progress }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<[number, number]>([0, 0])
  const [links, setLinks] = useState<Omit<Link, 'walked'>[]>([])
  const now = currentLesson(lessons, progress)
  const done = (id: string) => {
    const lesson = lessons.find((l) => l.id === id)
    return !!lesson && lessonStatus(lesson, progress).complete
  }

  useLayoutEffect(() => {
    const root = box.current
    if (!root) return
    const measure = () => {
      const o = root.getBoundingClientRect()
      const rel = (id: string): Box | undefined => {
        const r = root.querySelector<HTMLElement>(`[data-lesson="${id}"]`)?.getBoundingClientRect()
        return r && { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top }
      }
      const midY = (b: Box) => (b.top + b.bottom) / 2
      const next: Omit<Link, 'walked'>[] = []
      if (window.matchMedia(NARROW).matches) {
        // stacked: a short line with a node between each card and the next
        for (let i = 0; i < order.length - 1; i++) {
          const a = rel(order[i])
          const b = rel(order[i + 1])
          if (!a || !b) continue
          const x = (a.left + a.right) / 2
          next.push({ key: order[i], row: rowOf(order[i]), d: `M${x} ${a.bottom} V${b.top}`, node: [x, (a.bottom + b.top) / 2] })
        }
      } else {
        lessonStages.forEach((stage, si) => {
          const a = rel(stage.lessons[0])
          const b = rel(stage.lessons[1])
          if (!a || !b) return
          // the pair: straight across the gutter, a node in the middle
          next.push({ key: stage.id, row: stage.id, d: `M${a.right} ${midY(a)} H${b.left}`, node: [(a.right + b.left) / 2, midY(a)] })
          const below = lessonStages[si + 1]
          if (!below) return
          // down to the next row on the outer side: right after odd rows, left after even ones
          if (si % 2 === 0) {
            const c = rel(below.lessons[1])
            if (!c) return
            const k = Math.max(24, Math.min(90, (o.width - b.right) * 1.25))
            next.push({ key: `${stage.id}-down`, row: stage.id, d: `M${b.right} ${midY(b)} C${b.right + k} ${midY(b)} ${c.right + k} ${midY(c)} ${c.right} ${midY(c)}` })
          } else {
            const c = rel(below.lessons[0])
            if (!c) return
            const k = Math.max(24, Math.min(90, a.left * 1.25))
            next.push({ key: `${stage.id}-down`, row: stage.id, d: `M${a.left} ${midY(a)} C${a.left - k} ${midY(a)} ${c.left - k} ${midY(c)} ${c.left} ${midY(c)}` })
          }
        })
      }
      setLinks(next)
      setSize([o.width, o.height])
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    root.querySelectorAll('[data-lesson]').forEach((el) => ro.observe(el))
    const mq = window.matchMedia(NARROW)
    mq.addEventListener('change', measure)
    return () => {
      ro.disconnect()
      mq.removeEventListener('change', measure)
    }
  }, [])

  // a line is "walked" once the lesson(s) it leaves from are finished
  const walked = (l: Omit<Link, 'walked'>) => {
    if (order.includes(l.key)) return done(l.key)
    const stage = lessonStages.find((s) => s.id === l.row)!
    return l.key.endsWith('-down') ? stage.lessons.every(done) : done(stage.lessons[0])
  }

  return (
    <div className="rz-flow" ref={box}>
      <svg className="rz-links" width={size[0]} height={size[1]} aria-hidden="true">
        {links.map((l) => (
          <g key={l.key} className={`rz-link${walked(l) ? ' walked' : ''}`} data-row={l.row} data-from={l.key}>
            <path d={l.d} />
            {l.node && <circle cx={l.node[0]} cy={l.node[1]} r="8" />}
          </g>
        ))}
      </svg>
      <ol className="rz-stages" aria-label={t(lang, rz.lessonsLabel)}>
        {lessonStages.map((stage, si) => (
          <li key={stage.id} className={`rz-stage s-${stage.id}`}>
            <h2 className="sr-only">
              {String(si + 1).padStart(2, '0')} {t(lang, rz.stage[stage.id])}
            </h2>
            <ol className="rz-stage-lessons">
              {stage.lessons.map((id) => {
                const lesson = lessons.find((l) => l.id === id)
                if (!lesson) return null
                const n = order.indexOf(id) + 1
                const active = now?.id === id
                const art = lessonArt[id]
                return (
                  <li key={id}>
                    <a
                      className={`lesson-card${done(id) ? ' done' : ''}${active ? ' active' : ''}`}
                      href={href.lesson(id)}
                      data-lesson={id}
                      data-row={stage.id}
                      aria-current={active ? 'step' : undefined}
                    >
                      <span className="lesson-pic" aria-hidden="true">
                        {art && <img src={absolute(art.src)} alt="" loading="lazy" decoding="async" style={{ objectPosition: art.focus }} />}
                      </span>
                      <span className="lesson-num" aria-hidden="true">
                        {String(n).padStart(2, '0')}
                      </span>
                      <span className="lesson-label">
                        {/* a non-breaking hyphen keeps “Əks-nümunələr” on one line */}
                        <strong className="lesson-title">{t(lang, lesson.title).replace(/-/g, '‑')}</strong>
                      </span>
                      <span className="lesson-go" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="16" height="16">
                          <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  )
}
