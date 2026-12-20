import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Art } from './art'
import { prefersReducedMotion } from './motion'
import { Rich } from './Rich'
import type { Lang, Scene, Text } from './types'

/*
 * Small pieces that make the story pages feel alive without slowing anyone
 * down: a picture that breathes (weather, a flickering lamp, a slow drift),
 * the chapter name rising over it, scene text arriving paragraph by
 * paragraph, remembered lines marked as such, numbers that count up.
 *
 * Nothing here blocks reading or clicking, and all of it is switched off
 * when the user prefers reduced motion (CSS section 9 plus the checks below).
 */

/** Light weather over a scene's picture, chosen to fit the scene. */
const WEATHER: Record<string, 'snow' | 'dust' | 'flicker'> = {
  meeting: 'snow',
  eve: 'dust',
  ledger: 'dust',
  owner: 'dust',
  stairs: 'flicker',
  night: 'flicker',
}

function Weather({ kind }: { kind: 'snow' | 'dust' | 'flicker' }) {
  if (kind === 'flicker') return <span className="weather flicker" aria-hidden="true" />
  const count = kind === 'snow' ? 40 : 14
  return (
    <span className={`weather ${kind}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={
            {
              '--x': `${(i * 37) % 100}%`,
              '--d': `${(i * 0.73) % 9}s`,
              '--s': `${7 + ((i * 5) % 7)}s`,
              '--z': `${0.6 + ((i * 3) % 5) / 6}`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}

/** The scene picture, with its weather and the chapter name rising over it once. */
export function SceneStage({ picture, chapter }: { picture: string; chapter?: string }) {
  return (
    <div className="scene-stage">
      <Art name={picture} className="scene-art" fill />
      {WEATHER[picture] && <Weather kind={WEATHER[picture]} />}
      {chapter && (
        <span className="chapter-flash" aria-hidden="true">
          {chapter}
        </span>
      )}
    </div>
  )
}

/**
 * The scene text: remembered lines (from earlier choices) marked as such,
 * then the body, one paragraph at a time.
 */
export function SceneText({ scene, lang, recallLabel }: { scene: Scene; lang: Lang; recallLabel: string }) {
  const before = scene.recall?.before ?? []
  const after = scene.recall?.after ?? []
  const paragraphs = scene.body[lang].split(/\n{2,}/)
  let i = 0
  const line = (text: Text, key: string) => (
    <p key={key} className="recall" style={{ '--i': i++ } as CSSProperties}>
      <span className="recall-label">
        <span aria-hidden="true">↺ </span>
        {recallLabel}
      </span>
      <Rich as="span" text={text} lang={lang} />
    </p>
  )
  return (
    <div className="body scene-text">
      {before.map((text, n) => line(text, `b${n}`))}
      {paragraphs.map((piece, n) => (
        <Rich key={`p${n}`} as="p" className="para" text={{ az: piece, en: piece }} lang={lang} style={{ '--i': i++ } as CSSProperties} />
      ))}
      {after.map((text, n) => line(text, `a${n}`))}
    </div>
  )
}

/** A number that counts up to its value once it scrolls into view (instantly with reduced motion). */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0))
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let frame = 0
    let timer = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 900)
        setShown(Math.round(value * (1 - Math.pow(1 - k, 3))))
        if (k < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined' || !ref.current) {
      timer = window.setTimeout(() => setShown(value), 0)
      return () => window.clearTimeout(timer)
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        run()
      }
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  )
}
