import type { LibSchoolId } from './libraryData'

/*
 * The hero picture of each school's article page (#/learn/schools/<id>),
 * keyed by stable school id. The images are decorative art direction only —
 * never evidence for anything the article says.
 *
 * Stoicism keeps the app's existing library scene. The School Hero Image Kit
 * supplied scenes for utilitarianism, deontology, existentialism, virtue
 * ethics, Buddhism and the rationalism/empiricism pair (used for "Knowledge
 * and reality"). Three records have no fitting scene yet — justice, the
 * Eastern and Azerbaijani thinkers, philosophy of religion — so they get a
 * deliberate neutral hero rather than another school's picture.
 */

export type SchoolVisual = {
  /** Wide picture (public/photos/…); absent → the neutral hero. */
  image?: string
  /** Lighter picture for phones. */
  imageSm?: string
  /** Focal point on wide screens (CSS background-position). */
  pos: string
  /** Focal point on phones, where the picture is cropped narrower. */
  posSm: string
  /** How dark the left-hand reading side is, 0–1. */
  overlay: number
  /** A tint for the hero's rule and kicker, matched to the picture. */
  accent: string
}

const kit = (name: string) => ({ image: `photos/schools/${name}.webp`, imageSm: `photos/schools/${name}-sm.webp` })

export const schoolVisuals: Record<LibSchoolId, SchoolVisual> = {
  stoic: { image: 'photos/bg/learn-lg.webp', imageSm: 'photos/bg/learn-sm.webp', pos: '70% 40%', posSm: '78% 40%', overlay: 0.92, accent: '#e2bd78' },
  utilitarian: { ...kit('utilitarianism'), pos: '70% 50%', posSm: '78% 55%', overlay: 0.9, accent: '#e8c27a' },
  kantian: { ...kit('deontology'), pos: '72% 45%', posSm: '80% 50%', overlay: 0.9, accent: '#e0c08a' },
  existential: { ...kit('existentialism'), pos: '70% 45%', posSm: '80% 45%', overlay: 0.88, accent: '#e9b46a' },
  virtue: { ...kit('virtue-ethics'), pos: '75% 40%', posSm: '84% 40%', overlay: 0.9, accent: '#dcc185' },
  buddhist: { ...kit('buddhism'), pos: '75% 40%', posSm: '86% 40%', overlay: 0.9, accent: '#e8bf6e' },
  knowledge: { ...kit('rationalism'), pos: '72% 45%', posSm: '84% 45%', overlay: 0.9, accent: '#d9be86' },
  justice: { pos: '50% 50%', posSm: '50% 50%', overlay: 0.9, accent: '#d6ad66' },
  eastern: { pos: '50% 50%', posSm: '50% 50%', overlay: 0.9, accent: '#d6ad66' },
  religion: { pos: '50% 50%', posSm: '50% 50%', overlay: 0.9, accent: '#d6ad66' },
}
