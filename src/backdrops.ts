import type { Route } from './router'

/*
 * Section backgrounds — one place that decides which picture sits behind
 * which part of the app, where its subject is, and how strongly it shows.
 *
 * Treatments:
 *   band     a wide picture at the top of a section's front page, fading
 *            into the page background (hubs: Questions, Play, Learn…)
 *   quiet    the same picture, lower and dimmer, behind detail and reading
 *            pages, whose parchment surfaces stay in front
 *   ambient  a very dim, fixed picture behind the whole screen, for the story
 *            and the thought experiments, where the scenes carry their own images
 *   frame    the whole screen, fixed: the picture shows at the left and right
 *            edges and goes dark behind the text column (topic articles)
 *
 * The pictures are decorative (CSS backgrounds, hidden from assistive tech).
 * Each has a desktop file (<key>-lg.webp, full picture) and a phone file
 * (<key>-sm.webp, a crop around its subject); only the one for the current
 * section and screen size is fetched.
 * Pictures live in public/photos/bg/ (see README).
 */

export type BackdropKey =
  | 'journal'
  | 'questions'
  | 'play'
  | 'story'
  | 'experiments'
  | 'learn'
  | 'reasoning'
  | 'god'
  | 'timeline'
  | 'glossary'
  | 'topic'
  | 'sina-story'
  | 'sina-experiments'

export type Treatment = 'band' | 'quiet' | 'ambient' | 'frame'

type Picture = {
  /** background-position on wide screens (the subject stays in view) */
  pos: string
  /** background-position of the phone crop */
  posSm: string
  /** where the picture's own light source is, for a faint matching glow */
  glow: string
  /** bright pictures (parchment, sunsets) get a deeper veil behind text */
  bright?: boolean
}

const pictures: Record<BackdropKey, Picture> = {
  'sina-story': { pos: '62% 50%', posSm: '55% 50%', glow: '82% 26%' },
  'sina-experiments': { pos: '30% 60%', posSm: '38% 60%', glow: '84% 34%' },
  journal: { pos: '72% 50%', posSm: '55% 50%', glow: '70% 30%' },
  questions: { pos: '70% 45%', posSm: '50% 45%', glow: '56% 37%', bright: true },
  play: { pos: '76% 40%', posSm: '50% 40%', glow: '82% 40%' },
  story: { pos: '62% 45%', posSm: '50% 45%', glow: '85% 32%' },
  experiments: { pos: '70% 55%', posSm: '60% 60%', glow: '72% 42%' },
  learn: { pos: '80% 42%', posSm: '50% 42%', glow: '76% 60%' },
  reasoning: { pos: '72% 44%', posSm: '50% 44%', glow: '64% 34%', bright: true },
  god: { pos: '78% 45%', posSm: '70% 45%', glow: '74% 28%' },
  timeline: { pos: '55% 50%', posSm: '50% 50%', glow: '95% 22%' },
  glossary: { pos: '50% 55%', posSm: '50% 55%', glow: '72% 20%', bright: true },
  // a library opening onto arches and the Acropolis at sunset (the topic article pages)
  topic: { pos: '62% 40%', posSm: '55% 40%', glow: '80% 28%' },
}

export type BackdropSpec = Picture & { key: BackdropKey; treatment: Treatment; lg: string; sm: string }

// Paths are relative to the page (like every other photo); Backdrop.tsx makes
// them absolute, because a relative url() inside a CSS custom property would
// resolve against the stylesheet's folder instead.
function spec(key: BackdropKey, treatment: Treatment): BackdropSpec {
  // the Play tabs' own pictures live with the section (public/images/sina/)
  const base = key.startsWith('sina-') ? `images/sina/${key.slice(5)}-hero` : `photos/bg/${key}`
  return { key, treatment, lg: `${base}-lg.webp`, sm: `${base}-sm.webp`, ...pictures[key] }
}

/** The background for a route, or null where the page is better without one. */
export function backdropFor(route: Route): BackdropSpec | null {
  switch (route.view) {
    case 'home':
      return null // the dashboard has its own hero
    case 'saved':
    case 'recent':
      return null // plain lists: nothing to compete with
    case 'universe':
      return null // the page draws its own sky
    case 'journal':
      return spec('journal', 'quiet')
    case 'questions':
      return spec('questions', 'band')
    case 'question':
      return spec('questions', 'quiet')
    case 'play':
      if (route.mode === 'main') return spec('story', 'ambient')
      // the experiments tab — its front page, its scenes, its notes pages — sits on its own picture
      if (route.mode === 'problems') return spec('sina-experiments', route.open ? 'quiet' : 'band')
      return spec(route.shelf === 'stories' ? 'sina-story' : 'play', 'band')
    case 'challenge':
      // one challenge is its own lit scene (debate/stages.tsx): no picture behind it
      return route.id ? null : spec('play', 'band')
    case 'lesson':
      return spec('reasoning', 'quiet')
    case 'school':
      return null // the school page has its own hero (schoolVisuals.ts)
    case 'person':
    case 'compare':
    case 'school-compare':
      return spec('learn', 'quiet')
    case 'god-view':
    case 'god-arg':
      return spec('god', 'quiet')
    case 'learn':
      switch (route.tab) {
        case 'god':
          return spec('topic', 'frame') // the God question is a topic article page too
        case 'reasoning':
          return spec('reasoning', 'band')
        case 'glossary':
          // a list to read and scan: the picture stays low and dim
          return spec('glossary', 'quiet')
        case 'credits':
          return null
        case 'schools':
          // the schools front page: a wide ancient landscape (the reference design), not the library
          return spec('questions', 'band')
        case 'topics':
          // one topic's article page gets the library-and-arches picture; the topics list keeps the Learn one
          return route.focus ? spec('topic', 'frame') : spec('learn', 'band')
        default:
          return spec('learn', 'band')
      }
  }
}
