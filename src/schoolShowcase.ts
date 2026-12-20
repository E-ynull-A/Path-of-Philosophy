import type { LibSchoolId } from './libraryData'

/*
 * Learn → Schools carousel: the pictures each slide is staged with. Only the
 * app's own images — a scene from public/photos (the section backgrounds the
 * app already ships) and the representative's licensed portrait (see
 * schoolData.face and Learn → Sources). Nothing here says anything about the
 * school itself; the words on a slide all come from the school record.
 */

export type Stage = {
  /** The scene behind the portrait (public/photos/…), different for every school. */
  room: string
  /** A smaller crop of the same scene for phones, where the app has one. */
  roomSm?: string
  /** Where to anchor the scene (CSS background-position). */
  roomPos: string
  /** Where to anchor the portrait inside its frame. */
  facePos: string
}

export const stages: Record<LibSchoolId, Stage> = {
  // library at dusk: bust, candle, armillary sphere
  stoic: { room: 'photos/bg/learn-lg.webp', roomSm: 'photos/bg/learn-sm.webp', roomPos: '62% 42%', facePos: '50% 20%' },
  // a lit public square
  utilitarian: { room: 'photos/bg/story-lg.webp', roomSm: 'photos/bg/story-sm.webp', roomPos: '55% 55%', facePos: '52% 18%' },
  // a long formal arcade
  kantian: { room: 'photos/bg/timeline-lg.webp', roomSm: 'photos/bg/timeline-sm.webp', roomPos: '70% 45%', facePos: '50% 22%' },
  // a lone bridge over dark cliffs
  existential: { room: 'photos/bg/experiments-lg.webp', roomSm: 'photos/bg/experiments-sm.webp', roomPos: '40% 50%', facePos: '50% 26%' },
  // Greek columns over a valley at sunrise
  virtue: { room: 'photos/bg/journey-lg.webp', roomSm: 'photos/bg/journey-sm.webp', roomPos: '70% 50%', facePos: '50% 22%' },
  // a warm mountain landscape
  buddhist: { room: 'photos/dash/journey-map.webp', roomPos: '60% 45%', facePos: '52% 14%' },
  // open manuscripts and instruments
  knowledge: { room: 'photos/bg/glossary-lg.webp', roomSm: 'photos/bg/glossary-sm.webp', roomPos: '55% 50%', facePos: '50% 30%' },
  // arches over a city
  justice: { room: 'photos/dash/hero.webp', roomSm: 'photos/dash/hero-sm.webp', roomPos: '75% 50%', facePos: '55% 32%' },
  // a manuscript, candle and armillary sphere
  eastern: { room: 'photos/dash/journal.webp', roomPos: '50% 50%', facePos: '50% 22%' },
  // night sky through a window, armillary sphere
  religion: { room: 'photos/bg/god-lg.webp', roomSm: 'photos/bg/god-sm.webp', roomPos: '70% 50%', facePos: '50% 24%' },
}

/** 144×144 crops of the slide portraits, for the strip under the carousel (public/photos/faces). */
const faces = new Set(['marcus', 'bentham', 'kant', 'sartre', 'aristotle', 'buddha', 'plato', 'rawls', 'nizami', 'aquinas'])

export function faceThumb(personId: string | undefined): string | undefined {
  return personId && faces.has(personId) ? `photos/faces/${personId}.webp` : undefined
}

/** The scene for this screen: the phone crop under 720px wide (the same breakpoint as the CSS). */
export function roomFor(stage: Stage): string {
  const phone = typeof window !== 'undefined' && window.matchMedia?.('(max-width: 720px)').matches
  return phone && stage.roomSm ? stage.roomSm : stage.room
}
